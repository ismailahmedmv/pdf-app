// Built by tool/build_engine_worker.dart. Source f4074f3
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
if(a[b]!==s){A.Cd(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.tB(b)
return new s(c,this)}:function(){if(s===null)s=A.tB(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.tB(a).prototype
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
tO(a,b,c,d){return{i:a,p:b,e:c,x:d}},
qy(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.tI==null){A.BF()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.v4("Return interceptor for "+A.M(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.lf
if(o==null)o=$.lf=A.qx(n)
p=q[o]}if(p!=null)return p
p=A.BM(a)
if(p!=null)return p
if(typeof a=="function")return B.c7
s=Object.getPrototypeOf(a)
if(s==null)return B.bb
if(s===Object.prototype)return B.bb
if(typeof q=="function"){o=$.lf
if(o==null)o=$.lf=A.qx(n)
Object.defineProperty(q,o,{value:B.aA,enumerable:false,writable:true,configurable:true})
return B.aA}return B.aA},
um(a,b){if(a<0||a>4294967295)throw A.f(A.am(a,0,4294967295,"length",null))
return J.xS(new Array(a),b)},
jl(a,b){if(a<0)throw A.f(A.b2("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("y<0>"))},
jk(a,b){if(a<0)throw A.f(A.b2("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("y<0>"))},
xS(a,b){var s=A.b(a,b.i("y<0>"))
s.$flags=1
return s},
xT(a,b){var s=t.bP
return J.u4(s.a(a),s.a(b))},
un(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
xU(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.un(r))break;++b}return b},
xV(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.un(q))break}return b},
cY(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dX.prototype
return J.eW.prototype}if(typeof a=="string")return J.cF.prototype
if(a==null)return J.eV.prototype
if(typeof a=="boolean")return J.hK.prototype
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ca.prototype
if(typeof a=="symbol")return J.dZ.prototype
if(typeof a=="bigint")return J.dY.prototype
return a}if(a instanceof A.p)return a
return J.qy(a)},
t(a){if(typeof a=="string")return J.cF.prototype
if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ca.prototype
if(typeof a=="symbol")return J.dZ.prototype
if(typeof a=="bigint")return J.dY.prototype
return a}if(a instanceof A.p)return a
return J.qy(a)},
a7(a){if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ca.prototype
if(typeof a=="symbol")return J.dZ.prototype
if(typeof a=="bigint")return J.dY.prototype
return a}if(a instanceof A.p)return a
return J.qy(a)},
By(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dX.prototype
return J.eW.prototype}if(a==null)return a
if(!(a instanceof A.p))return J.cj.prototype
return a},
tG(a){if(typeof a=="number")return J.d8.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.cj.prototype
return a},
Bz(a){if(typeof a=="number")return J.d8.prototype
if(typeof a=="string")return J.cF.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.cj.prototype
return a},
BA(a){if(typeof a=="string")return J.cF.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.cj.prototype
return a},
cv(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.ca.prototype
if(typeof a=="symbol")return J.dZ.prototype
if(typeof a=="bigint")return J.dY.prototype
return a}if(a instanceof A.p)return a
return J.qy(a)},
G(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cY(a).U(a,b)},
ep(a){if(typeof a=="number")return-a
return J.By(a).h1(a)},
Y(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.BK(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.t(a).h(a,b)},
d0(a,b,c){return J.a7(a).m(a,b,c)},
b1(a,b){return J.a7(a).p(a,b)},
xh(a,b){return J.a7(a).C(a,b)},
rM(a,b){return J.BA(a).cv(a,b)},
bB(a,b){return J.a7(a).P(a,b)},
iM(a){return J.cv(a).fk(a)},
u0(a,b,c){return J.cv(a).cA(a,b,c)},
xi(a){return J.cv(a).fm(a)},
xj(a,b,c){return J.cv(a).cB(a,b,c)},
xk(a){return J.cv(a).fn(a)},
xl(a,b,c){return J.cv(a).fo(a,b,c)},
u1(a){return J.cv(a).fp(a)},
rN(a,b,c){return J.cv(a).cC(a,b,c)},
bC(a){return J.cv(a).fq(a)},
bD(a,b,c){return J.cv(a).cD(a,b,c)},
u2(a,b){return J.a7(a).cE(a,b)},
u3(a){return J.tG(a).aR(a)},
u4(a,b){return J.Bz(a).ad(a,b)},
rO(a,b){return J.t(a).v(a,b)},
iN(a,b){return J.a7(a).a1(a,b)},
hc(a,b){return J.a7(a).a9(a,b)},
xm(a,b,c){return J.a7(a).cF(a,b,c)},
u5(a){return J.tG(a).bw(a)},
rP(a,b,c,d){return J.a7(a).bM(a,b,c,d)},
u6(a,b){return J.a7(a).aa(a,b)},
xn(a){return J.t(a).gaS(a)},
d1(a){return J.a7(a).gM(a)},
bd(a){return J.cY(a).gG(a)},
iO(a){return J.t(a).gJ(a)},
iP(a){return J.t(a).gab(a)},
u(a){return J.a7(a).gq(a)},
rQ(a){return J.a7(a).gK(a)},
aa(a){return J.t(a).gk(a)},
xo(a){return J.a7(a).gfR(a)},
xp(a){return J.cY(a).gap(a)},
xq(a,b,c){return J.a7(a).ci(a,b,c)},
hd(a,b,c){return J.a7(a).aT(a,b,c)},
xr(a,b){return J.a7(a).W(a,b)},
xs(a,b){return J.t(a).sk(a,b)},
xt(a,b,c,d,e){return J.a7(a).ai(a,b,c,d,e)},
dN(a,b){return J.a7(a).au(a,b)},
u7(a,b){return J.a7(a).a7(a,b)},
xu(a,b,c){return J.a7(a).ah(a,b,c)},
xv(a,b){return J.a7(a).cW(a,b)},
rR(a){return J.tG(a).A(a)},
cw(a){return J.cY(a).B(a)},
rS(a,b){return J.a7(a).bl(a,b)},
hI:function hI(){},
hK:function hK(){},
eV:function eV(){},
eX:function eX(){},
cH:function cH(){},
hY:function hY(){},
cj:function cj(){},
ca:function ca(){},
dY:function dY(){},
dZ:function dZ(){},
y:function y(a){this.$ti=a},
hJ:function hJ(){},
jm:function jm(a){this.$ti=a},
d3:function d3(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
d8:function d8(){},
dX:function dX(){},
eW:function eW(){},
cF:function cF(){}},A={t_:function t_(){},
dR(a,b,c){if(t.V.b(a))return new A.fp(a,b.i("@<0>").L(c).i("fp<1,2>"))
return new A.d4(a,b.i("@<0>").L(c).i("d4<1,2>"))},
up(a){return new A.cG("Field '"+a+"' has been assigned during initialization.")},
jp(a){return new A.cG("Field '"+a+"' has not been initialized.")},
xX(a){return new A.cG("Field '"+a+"' has already been initialized.")},
cg(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
jX(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
iE(a,b,c){return a},
tK(a){var s,r
for(s=$.bo.length,r=0;r<s;++r)if(a===$.bo[r])return!0
return!1},
aM(a,b,c,d){A.aD(b,"start")
if(c!=null){A.aD(c,"end")
if(b>c)A.r(A.am(b,0,c,"start",null))}return new A.cf(a,b,c,d.i("cf<0>"))},
jv(a,b,c,d){if(t.V.b(a))return new A.c3(a,b,c.i("@<0>").L(d).i("c3<1,2>"))
return new A.bG(a,b,c.i("@<0>").L(d).i("bG<1,2>"))},
t9(a,b,c){var s="takeCount"
A.dP(b,s,t.S)
A.aD(b,s)
if(t.V.b(a))return new A.eJ(a,b,c.i("eJ<0>"))
return new A.du(a,b,c.i("du<0>"))},
v_(a,b,c){var s="count"
if(t.V.b(a)){A.dP(b,s,t.S)
A.aD(b,s)
return new A.dV(a,b,c.i("dV<0>"))}A.dP(b,s,t.S)
A.aD(b,s)
return new A.ce(a,b,c.i("ce<0>"))},
a6(a,b,c){return new A.dU(a,b,c.i("dU<0>"))},
N(){return new A.dt("No element")},
xP(){return new A.dt("Too many elements")},
uk(){return new A.dt("Too few elements")},
i4(a,b,c,d,e){if(c-b<=32)A.yn(a,b,c,d,e)
else A.ym(a,b,c,d,e)},
yn(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.t(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.al()
o=o>0}else o=!1
if(!o)break
n=p-1
r.m(a,p,r.h(a,n))
p=n}r.m(a,p,q)}},
ym(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.b.a3(a5-a4+1,6),i=a4+j,h=a5-j,g=B.b.a3(a4+a5,2),f=g-j,e=g+j,d=J.t(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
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
A.i4(a3,a4,r-2,a6,a7)
A.i4(a3,q+2,a5,a6,a7)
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
break}}A.i4(a3,r,q,a6,a7)}else A.i4(a3,r,q,a6,a7)},
dx:function dx(a){this.a=0
this.b=a},
cP:function cP(a){this.a=0
this.b=a},
ck:function ck(){},
et:function et(a,b){this.a=a
this.$ti=b},
d4:function d4(a,b){this.a=a
this.$ti=b},
fp:function fp(a,b){this.a=a
this.$ti=b},
fo:function fo(){},
kQ:function kQ(a,b){this.a=a
this.b=b},
c1:function c1(a,b){this.a=a
this.$ti=b},
bS:function bS(a,b){this.a=a
this.$ti=b},
iX:function iX(a,b){this.a=a
this.b=b},
iW:function iW(a){this.a=a},
cG:function cG(a){this.a=a},
av:function av(a){this.a=a},
jS:function jS(){},
H:function H(){},
a_:function a_(){},
cf:function cf(a,b,c,d){var _=this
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
bG:function bG(a,b,c){this.a=a
this.b=b
this.$ti=c},
c3:function c3(a,b,c){this.a=a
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
bL:function bL(a,b,c){this.a=a
this.b=b
this.$ti=c},
bh:function bh(a,b,c){this.a=a
this.b=b
this.$ti=c},
eN:function eN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
du:function du(a,b,c){this.a=a
this.b=b
this.$ti=c},
eJ:function eJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
fk:function fk(a,b,c){this.a=a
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
ce:function ce(a,b,c){this.a=a
this.b=b
this.$ti=c},
dV:function dV(a,b,c){this.a=a
this.b=b
this.$ti=c},
fh:function fh(a,b,c){this.a=a
this.b=b
this.$ti=c},
c4:function c4(a){this.$ti=a},
eK:function eK(a){this.$ti=a},
d7:function d7(a,b,c){this.a=a
this.b=b
this.$ti=c},
dU:function dU(a,b,c){this.a=a
this.b=b
this.$ti=c},
C:function C(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
aj:function aj(){},
bK:function bK(){},
e7:function e7(){},
b5:function b5(a,b){this.a=a
this.$ti=b},
h0:function h0(){},
rX(){throw A.f(A.aK("Cannot modify unmodifiable Map"))},
xG(){throw A.f(A.aK("Cannot modify constant Set"))},
wN(a){var s=A.wM(a)
if(s!=null)return s
return"minified:"+a},
BK(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
M(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cw(a)
return s},
fb(a){var s,r=$.uK
if(r==null)r=$.uK=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
e5(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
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
fc(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.h.cd(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
i_(a){var s,r,q,p
if(a instanceof A.p)return A.b7(A.af(a),null)
s=J.cY(a)
if(s===B.c6||s===B.c8||t.cx.b(a)){r=B.aC(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.b7(A.af(a),null)},
uR(a){var s,r,q
if(a==null||typeof a=="number"||A.o3(a))return J.cw(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.b3)return a.B(0)
if(a instanceof A.a5)return a.fc(!0)
s=$.xd()
for(r=0;r<1;++r){q=s[r].jB(a)
if(q!=null)return q}return"Instance of '"+A.i_(a)+"'"},
yb(){return Date.now()},
yd(){var s,r
if($.jL!==0)return
$.jL=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.jL=1e6
$.t6=new A.jK(r)},
uJ(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
ye(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.z)(a),++r){q=a[r]
if(!A.dI(q))throw A.f(A.cX(q))
if(q<=65535)B.a.p(p,q)
else if(q<=1114111){B.a.p(p,55296+(B.b.D(q-65536,10)&1023))
B.a.p(p,56320+(q&1023))}else throw A.f(A.cX(q))}return A.uJ(p)},
uS(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.dI(q))throw A.f(A.cX(q))
if(q<0)throw A.f(A.cX(q))
if(q>65535)return A.ye(a)}return A.uJ(a)},
yf(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
bX(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.D(s,10)|55296)>>>0,s&1023|56320)}}throw A.f(A.am(a,0,1114111,null,null))},
uU(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.b.ag(h,1000)
g+=B.b.a3(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
bn(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
hZ(a){return a.c?A.bn(a).getUTCFullYear()+0:A.bn(a).getFullYear()+0},
uP(a){return a.c?A.bn(a).getUTCMonth()+1:A.bn(a).getMonth()+1},
uL(a){return a.c?A.bn(a).getUTCDate()+0:A.bn(a).getDate()+0},
uM(a){return a.c?A.bn(a).getUTCHours()+0:A.bn(a).getHours()+0},
uO(a){return a.c?A.bn(a).getUTCMinutes()+0:A.bn(a).getMinutes()+0},
uQ(a){return a.c?A.bn(a).getUTCSeconds()+0:A.bn(a).getSeconds()+0},
uN(a){return a.c?A.bn(a).getUTCMilliseconds()+0:A.bn(a).getMilliseconds()+0},
yc(a){var s=a.$thrownJsError
if(s==null)return null
return A.dK(s)},
uT(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.at(a,s)
a.$thrownJsError=s
s.stack=b.B(0)}},
B(a){throw A.f(A.cX(a))},
a(a,b){if(a==null)J.aa(a)
throw A.f(A.iF(a,b))},
iF(a,b){var s,r="index"
if(!A.dI(b))return new A.bE(!0,b,r,null)
s=A.m(J.aa(a))
if(b<0||b>=s)return A.hE(b,s,a,null,r)
return A.jP(b,r)},
Bo(a,b,c){if(a>c)return A.am(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.am(b,a,c,"end",null)
return new A.bE(!0,b,"end",null)},
cX(a){return new A.bE(!0,a,null,null)},
aQ(a){return a},
f(a){return A.at(a,new Error())},
at(a,b){var s
if(a==null)a=new A.ch()
b.dartException=a
s=A.Ce
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
Ce(){return J.cw(this.dartException)},
r(a,b){throw A.at(a,b==null?new Error():b)},
k(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.r(A.zw(a,b,c),s)},
zw(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.fl("'"+s+"': Cannot "+o+" "+l+k+n)},
z(a){throw A.f(A.ab(a))},
ci(a){var s,r,q,p,o,n
a=A.tQ(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.kb(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
kc(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
v3(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
t0(a,b){var s=b==null,r=s?null:b.method
return new A.hM(a,r,s?null:b.receiver)},
aF(a){var s
if(a==null)return new A.jy(a)
if(a instanceof A.eM){s=a.a
return A.d_(a,s==null?A.h1(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.d_(a,a.dartException)
return A.B2(a)},
d_(a,b){if(t.W.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
B2(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.D(r,16)&8191)===10)switch(q){case 438:return A.d_(a,A.t0(A.M(s)+" (Error "+q+")",null))
case 445:case 5007:A.M(s)
return A.d_(a,new A.f9())}}if(a instanceof TypeError){p=$.wW()
o=$.wX()
n=$.wY()
m=$.wZ()
l=$.x1()
k=$.x2()
j=$.x0()
$.x_()
i=$.x4()
h=$.x3()
g=p.b5(s)
if(g!=null)return A.d_(a,A.t0(A.ao(s),g))
else{g=o.b5(s)
if(g!=null){g.method="call"
return A.d_(a,A.t0(A.ao(s),g))}else if(n.b5(s)!=null||m.b5(s)!=null||l.b5(s)!=null||k.b5(s)!=null||j.b5(s)!=null||m.b5(s)!=null||i.b5(s)!=null||h.b5(s)!=null){A.ao(s)
return A.d_(a,new A.f9())}}return A.d_(a,new A.i8(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.fi()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.d_(a,new A.bE(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.fi()
return a},
dK(a){var s
if(a instanceof A.eM)return a.b
if(a==null)return new A.fV(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.fV(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
hb(a){if(a==null)return J.bd(a)
if(typeof a=="object")return A.fb(a)
return J.bd(a)},
Bi(a){if(typeof a=="number")return B.c.gG(a)
if(a instanceof A.iu)return A.fb(a)
if(a instanceof A.a5)return a.gG(a)
return A.hb(a)},
wk(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
Bu(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
zZ(a,b,c,d,e,f){t.Z.a(a)
switch(A.m(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.kU("Unsupported number of arguments for wrapped closure"))},
el(a,b){var s=a.$identity
if(!!s)return s
s=A.Bj(a,b)
a.$identity=s
return s},
Bj(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.zZ)},
xE(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.i5().constructor.prototype):Object.create(new A.dQ(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.ud(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.xA(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.ud(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
xA(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.xx)}throw A.f("Error in functionType of tearoff")},
xB(a,b,c,d){var s=A.uc
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
ud(a,b,c,d){if(c)return A.xD(a,b,d)
return A.xB(b.length,d,a,b)},
xC(a,b,c,d){var s=A.uc,r=A.xy
switch(b?-1:a){case 0:throw A.f(new A.i1("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
xD(a,b,c){var s,r
if($.ua==null)$.ua=A.u9("interceptor")
if($.ub==null)$.ub=A.u9("receiver")
s=b.length
r=A.xC(s,c,a,b)
return r},
tB(a){return A.xE(a)},
xx(a,b){return A.fZ(v.typeUniverse,A.af(a.a),b)},
uc(a){return a.a},
xy(a){return a.b},
u9(a){var s,r,q,p=new A.dQ("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.b2("Field name "+a+" not found.",null))},
qx(a){return v.getIsolateTag(a)},
D2(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
BM(a){var s,r,q,p,o,n=A.ao($.wn.$1(a)),m=$.pX[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.qK[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.eh($.wb.$2(a,n))
if(q!=null){m=$.pX[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.qK[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.qZ(s)
$.pX[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.qK[n]=s
return s}if(p==="-"){o=A.qZ(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.wF(a,s)
if(p==="*")throw A.f(A.v4(n))
if(v.leafTags[n]===true){o=A.qZ(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.wF(a,s)},
wF(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.tO(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
qZ(a){return J.tO(a,!1,null,!!a.$ibk)},
BN(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.qZ(s)
else return J.tO(s,c,null,null)},
BF(){if(!0===$.tI)return
$.tI=!0
A.BG()},
BG(){var s,r,q,p,o,n,m,l
$.pX=Object.create(null)
$.qK=Object.create(null)
A.BE()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.wJ.$1(o)
if(n!=null){m=A.BN(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
BE(){var s,r,q,p,o,n,m=B.bm()
m=A.ek(B.bn,A.ek(B.bo,A.ek(B.aD,A.ek(B.aD,A.ek(B.bp,A.ek(B.bq,A.ek(B.br(B.aC),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.wn=new A.qC(p)
$.wb=new A.qD(o)
$.wJ=new A.qE(n)},
ek(a,b){return a(b)||b},
yP(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.G(r,b[s]))return!1}return!0},
Bl(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
uo(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.j9("Illegal RegExp pattern ("+String(o)+")",a,null))},
C5(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.d9){s=B.h.aA(a,c)
return b.b.test(s)}else return!J.rM(b,B.h.aA(a,c)).gJ(0)},
tE(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
C9(a,b,c,d){var s=b.eE(a,d)
if(s==null)return a
return A.Cb(a,s.b.index,s.gbK(),c)},
tQ(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bq(a,b,c){var s
if(typeof b=="string")return A.C8(a,b,c)
if(b instanceof A.d9){s=b.geR()
s.lastIndex=0
return a.replace(s,A.tE(c))}return A.C7(a,b,c)},
C7(a,b,c){var s,r,q,p
for(s=J.rM(b,a),s=s.gq(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gd2())+c
r=p.gbK()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
C8(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.tQ(b),"g"),A.tE(c))},
As(a){var s=a.h(0,0)
s.toString
return s},
w3(a){return a},
C6(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.Ai()
for(s=b.cv(0,a),s=new A.e8(s.a,s.b,s.c),r=t.lu,q=0,p="";s.l();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.M(A.w3(B.h.b9(a,q,m)))+A.M(c.$1(o))
q=m+n[0].length}s=p+A.M(A.w3(B.h.aA(a,q)))
return s.charCodeAt(0)==0?s:s},
Ca(a,b,c,d){return d===0?a.replace(b.b,A.tE(c)):A.C9(a,b,c,d)},
Cb(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
v:function v(a,b){this.a=a
this.b=b},
fz:function fz(a,b){this.a=a
this.b=b},
fA:function fA(a,b){this.a=a
this.b=b},
cR:function cR(a,b){this.a=a
this.b=b},
co:function co(a,b){this.a=a
this.b=b},
fB:function fB(a,b){this.a=a
this.b=b},
fC:function fC(a,b){this.a=a
this.b=b},
fD:function fD(a,b){this.a=a
this.b=b},
dC:function dC(a,b){this.a=a
this.b=b},
ed:function ed(a,b){this.a=a
this.b=b},
fE:function fE(a,b){this.a=a
this.b=b},
dD:function dD(a,b,c){this.a=a
this.b=b
this.c=c},
fF:function fF(a,b,c){this.a=a
this.b=b
this.c=c},
dE:function dE(a,b,c){this.a=a
this.b=b
this.c=c},
ee:function ee(a,b,c){this.a=a
this.b=b
this.c=c},
fG:function fG(a,b,c){this.a=a
this.b=b
this.c=c},
cp:function cp(a,b,c){this.a=a
this.b=b
this.c=c},
dF:function dF(a,b,c){this.a=a
this.b=b
this.c=c},
dG:function dG(a,b,c){this.a=a
this.b=b
this.c=c},
fH:function fH(a,b,c){this.a=a
this.b=b
this.c=c},
fI:function fI(a,b,c){this.a=a
this.b=b
this.c=c},
fJ:function fJ(a,b,c){this.a=a
this.b=b
this.c=c},
fK:function fK(a){this.a=a},
fL:function fL(a){this.a=a},
fM:function fM(a){this.a=a},
fN:function fN(a){this.a=a},
fO:function fO(a){this.a=a},
fP:function fP(a){this.a=a},
fQ:function fQ(a){this.a=a},
ef:function ef(a){this.a=a},
fR:function fR(a){this.a=a},
dS:function dS(){},
j2:function j2(a,b,c){this.a=a
this.b=b
this.c=c},
aw:function aw(a,b,c){this.a=a
this.b=b
this.$ti=c},
dA:function dA(a,b){this.a=a
this.$ti=b},
cl:function cl(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bU:function bU(a,b){this.a=a
this.$ti=b},
dT:function dT(){},
aT:function aT(a,b,c){this.a=a
this.b=b
this.$ti=c},
bi:function bi(a,b){this.a=a
this.$ti=b},
hH:function hH(){},
c9:function c9(a,b){this.a=a
this.$ti=b},
jK:function jK(a){this.a=a},
ff:function ff(){},
kb:function kb(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
f9:function f9(){},
hM:function hM(a,b,c){this.a=a
this.b=b
this.c=c},
i8:function i8(a){this.a=a},
jy:function jy(a){this.a=a},
eM:function eM(a,b){this.a=a
this.b=b},
fV:function fV(a){this.a=a
this.b=null},
b3:function b3(){},
hj:function hj(){},
hk:function hk(){},
i6:function i6(){},
i5:function i5(){},
dQ:function dQ(a,b){this.a=a
this.b=b},
i1:function i1(a){this.a=a},
bt:function bt(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jo:function jo(a){this.a=a},
jr:function jr(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a8:function a8(a,b){this.a=a
this.$ti=b},
a0:function a0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aI:function aI(a,b){this.a=a
this.$ti=b},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aH:function aH(a,b){this.a=a
this.$ti=b},
eY:function eY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
da:function da(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
qC:function qC(a){this.a=a},
qD:function qD(a){this.a=a},
qE:function qE(a){this.a=a},
a5:function a5(){},
b_:function b_(){},
b0:function b0(){},
bb:function bb(){},
d9:function d9(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
fu:function fu(a){this.b=a},
ia:function ia(a,b,c){this.a=a
this.b=b
this.c=c},
e8:function e8(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fj:function fj(a,b){this.a=a
this.c=b},
iq:function iq(a,b,c){this.a=a
this.b=b
this.c=c},
ir:function ir(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
Cd(a){throw A.at(A.up(a),new Error())},
i(){throw A.at(A.jp(""),new Error())},
eo(){throw A.at(A.xX(""),new Error())},
aB(){throw A.at(A.up(""),new Error())},
ta(){var s=new A.kR()
return s.b=s},
kR:function kR(){this.b=null},
zr(a){return a},
bO(a,b,c){},
P(a){var s,r,q
if(t.iy.b(a))return a
s=J.t(a)
r=A.bV(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.a.m(r,q,s.h(a,q))
return r},
y1(a,b,c){A.bO(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
y2(a){return new Float32Array(a)},
y3(a,b,c){A.bO(a,b,c)
c=B.b.a3(a.byteLength-b,4)
return new Float32Array(a,b,c)},
y4(a,b,c){A.bO(a,b,c)
c=B.b.a3(a.byteLength-b,8)
return new Float64Array(a,b,c)},
hS(a){return new Uint16Array(A.P(a))},
y5(a,b,c){A.bO(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
uu(a){return new Uint32Array(A.P(a))},
y6(a,b,c){A.bO(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
y7(a){return new Uint8Array(a)},
f8(a){return new Uint8Array(A.P(a))},
uv(a,b,c){A.bO(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
cr(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.iF(b,a))},
c0(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.Bo(a,b,c))
if(b==null)return c
return b},
cI:function cI(){},
e_:function e_(){},
f4:function f4(){},
ix:function ix(a){this.a=a},
eZ:function eZ(){},
aP:function aP(){},
cJ:function cJ(){},
bl:function bl(){},
f_:function f_(){},
f0:function f0(){},
f1:function f1(){},
f2:function f2(){},
f3:function f3(){},
f5:function f5(){},
f6:function f6(){},
f7:function f7(){},
dd:function dd(){},
fv:function fv(){},
fw:function fw(){},
fx:function fx(){},
fy:function fy(){},
t7(a,b){var s=b.c
return s==null?b.c=A.fX(a,"d5",[b.x]):s},
uY(a){var s=a.w
if(s===6||s===7)return A.uY(a.x)
return s===11||s===12},
yk(a){return a.as},
cZ(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aR(a){return A.m1(v.typeUniverse,a,!1)},
BJ(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cW(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cW(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cW(a1,s,a3,a4)
if(r===s)return a2
return A.vl(a1,r,!0)
case 7:s=a2.x
r=A.cW(a1,s,a3,a4)
if(r===s)return a2
return A.vk(a1,r,!0)
case 8:q=a2.y
p=A.ej(a1,q,a3,a4)
if(p===q)return a2
return A.fX(a1,a2.x,p)
case 9:o=a2.x
n=A.cW(a1,o,a3,a4)
m=a2.y
l=A.ej(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.ti(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.ej(a1,j,a3,a4)
if(i===j)return a2
return A.vm(a1,k,i)
case 11:h=a2.x
g=A.cW(a1,h,a3,a4)
f=a2.y
e=A.AY(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.vj(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.ej(a1,d,a3,a4)
o=a2.x
n=A.cW(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.tj(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.hh("Attempted to substitute unexpected RTI kind "+a0))}},
ej(a,b,c,d){var s,r,q,p,o=b.length,n=A.m3(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cW(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
AZ(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.m3(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cW(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
AY(a,b,c,d){var s,r=b.a,q=A.ej(a,r,c,d),p=b.b,o=A.ej(a,p,c,d),n=b.c,m=A.AZ(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.ig()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
pN(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.BC(s)
return a.$S()}return null},
BI(a,b){var s
if(A.uY(b))if(a instanceof A.b3){s=A.pN(a)
if(s!=null)return s}return A.af(a)},
af(a){if(a instanceof A.p)return A.h(a)
if(Array.isArray(a))return A.I(a)
return A.tp(J.cY(a))},
I(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
h(a){var s=a.$ti
return s!=null?s:A.tp(a)},
tp(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.zV(a,s)},
zV(a,b){var s=a instanceof A.b3?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.z0(v.typeUniverse,s.name)
b.$ccache=r
return r},
BC(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.m1(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
BB(a){return A.cu(A.h(a))},
tH(a){var s=A.pN(a)
return A.cu(s==null?A.af(a):s)},
tx(a){var s
if(a instanceof A.a5)return A.Bs(a.$r,a.cq())
s=a instanceof A.b3?A.pN(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.xp(a).a
if(Array.isArray(a))return A.I(a)
return A.af(a)},
cu(a){var s=a.r
return s==null?a.r=new A.iu(a):s},
Bs(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.fZ(v.typeUniverse,A.tx(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.vo(v.typeUniverse,s,A.tx(q[r]))}return A.fZ(v.typeUniverse,s,a)},
bR(a){return A.cu(A.m1(v.typeUniverse,a,!1))},
zU(a){var s=this
s.b=A.AT(s)
return s.b(a)},
AT(a){var s,r,q,p,o
if(a===t.K)return A.A7
if(A.dL(a))return A.Ad
s=a.w
if(s===6)return A.zN
if(s===1)return A.vN
if(s===7)return A.A2
r=A.AR(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dL)){a.f="$i"+q
if(q==="j")return A.A5
if(a===t.bp)return A.A4
return A.Ac}}else if(s===10){p=A.Bl(a.x,a.y)
o=p==null?A.vN:p
return o==null?A.h1(o):o}return A.zL},
AR(a){if(a.w===8){if(a===t.S)return A.dI
if(a===t.i||a===t.q)return A.A6
if(a===t.N)return A.Ab
if(a===t.y)return A.o3}return null},
zT(a){var s=this,r=A.zK
if(A.dL(s))r=A.zb
else if(s===t.K)r=A.h1
else if(A.en(s)){r=A.zM
if(s===t.I)r=A.z9
else if(s===t.jv)r=A.eh
else if(s===t.o9)r=A.vt
else if(s===t.n)r=A.iy
else if(s===t.jX)r=A.vu
else if(s===t.mU)r=A.za}else if(s===t.S)r=A.m
else if(s===t.N)r=A.ao
else if(s===t.y)r=A.cT
else if(s===t.q)r=A.an
else if(s===t.i)r=A.a3
else if(s===t.bp)r=A.cU
s.a=r
return s.a(a)},
zL(a){var s=this
if(a==null)return A.en(s)
return A.ws(v.typeUniverse,A.BI(a,s),s)},
zN(a){if(a==null)return!0
return this.x.b(a)},
Ac(a){var s,r=this
if(a==null)return A.en(r)
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.cY(a)[s]},
A5(a){var s,r=this
if(a==null)return A.en(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.cY(a)[s]},
A4(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.p)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
vL(a){if(typeof a=="object"){if(a instanceof A.p)return t.bp.b(a)
return!0}if(typeof a=="function")return!0
return!1},
zK(a){var s=this
if(a==null){if(A.en(s))return a}else if(s.b(a))return a
throw A.at(A.vB(a,s),new Error())},
zM(a){var s=this
if(a==null||s.b(a))return a
throw A.at(A.vB(a,s),new Error())},
vB(a,b){return new A.eg("TypeError: "+A.v8(a,A.b7(b,null)))},
tA(a,b,c,d){if(A.ws(v.typeUniverse,a,b))return a
throw A.at(A.yT("The type argument '"+A.b7(a,null)+"' is not a subtype of the type variable bound '"+A.b7(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
v8(a,b){return A.j6(a)+": type '"+A.b7(A.tx(a),null)+"' is not a subtype of type '"+b+"'"},
yT(a){return new A.eg("TypeError: "+a)},
bz(a,b){return new A.eg("TypeError: "+A.v8(a,b))},
A2(a){var s=this
return s.x.b(a)||A.t7(v.typeUniverse,s).b(a)},
A7(a){return a!=null},
h1(a){if(a!=null)return a
throw A.at(A.bz(a,"Object"),new Error())},
Ad(a){return!0},
zb(a){return a},
vN(a){return!1},
o3(a){return!0===a||!1===a},
cT(a){if(!0===a)return!0
if(!1===a)return!1
throw A.at(A.bz(a,"bool"),new Error())},
vt(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.at(A.bz(a,"bool?"),new Error())},
a3(a){if(typeof a=="number")return a
throw A.at(A.bz(a,"double"),new Error())},
vu(a){if(typeof a=="number")return a
if(a==null)return a
throw A.at(A.bz(a,"double?"),new Error())},
dI(a){return typeof a=="number"&&Math.floor(a)===a},
m(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.at(A.bz(a,"int"),new Error())},
z9(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.at(A.bz(a,"int?"),new Error())},
A6(a){return typeof a=="number"},
an(a){if(typeof a=="number")return a
throw A.at(A.bz(a,"num"),new Error())},
iy(a){if(typeof a=="number")return a
if(a==null)return a
throw A.at(A.bz(a,"num?"),new Error())},
Ab(a){return typeof a=="string"},
ao(a){if(typeof a=="string")return a
throw A.at(A.bz(a,"String"),new Error())},
eh(a){if(typeof a=="string")return a
if(a==null)return a
throw A.at(A.bz(a,"String?"),new Error())},
cU(a){if(A.vL(a))return a
throw A.at(A.bz(a,"JSObject"),new Error())},
za(a){if(a==null)return a
if(A.vL(a))return a
throw A.at(A.bz(a,"JSObject?"),new Error())},
w0(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.b7(a[q],b)
return s},
AF(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.w0(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.b7(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
vE(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(l===8){p=A.B1(a.x)
o=a.y
return o.length>0?p+("<"+A.w0(o,b)+">"):p}if(l===10)return A.AF(a,b)
if(l===11)return A.vE(a,b,null)
if(l===12)return A.vE(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
B1(a){var s=A.wM(a)
if(s!=null)return s
return"minified:"+a},
z1(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
z0(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.m1(a,b,!1)
else if(typeof m=="number"){s=m
r=A.fY(a,5,"#")
q=A.m3(s)
for(p=0;p<s;++p)q[p]=r
o=A.fX(a,b,q)
n[b]=o
return o}else return m},
z_(a,b){return A.vp(a.tR,b)},
yZ(a,b){return A.vp(a.eT,b)},
m1(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.vn(a,null,b,!1)
r.set(b,s)
return s},
fZ(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.vn(a,b,c,!0)
q.set(c,r)
return r},
vo(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.ti(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
vn(a,b,c,d){return A.yK(A.yE(a,b,c,d))},
cS(a,b){b.a=A.zT
b.b=A.zU
return b},
fY(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bI(null,null)
s.w=b
s.as=c
r=A.cS(a,s)
a.eC.set(c,r)
return r},
vl(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.yX(a,b,r,c)
a.eC.set(r,s)
return s},
yX(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dL(b))if(!(b===t.P||b===t.D))if(s!==6)r=s===7&&A.en(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bI(null,null)
q.w=6
q.x=b
q.as=c
return A.cS(a,q)},
vk(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.yV(a,b,r,c)
a.eC.set(r,s)
return s},
yV(a,b,c,d){var s,r
if(d){s=b.w
if(A.dL(b)||b===t.K)return b
else if(s===1)return A.fX(a,"d5",[b])
else if(b===t.P||b===t.D)return t.gK}r=new A.bI(null,null)
r.w=7
r.x=b
r.as=c
return A.cS(a,r)},
yY(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bI(null,null)
s.w=13
s.x=b
s.as=q
r=A.cS(a,s)
a.eC.set(q,r)
return r},
fW(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
yU(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
fX(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.fW(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bI(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cS(a,r)
a.eC.set(p,q)
return q},
ti(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.fW(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bI(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cS(a,o)
a.eC.set(q,n)
return n},
vm(a,b,c){var s,r,q="+"+(b+"("+A.fW(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bI(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cS(a,s)
a.eC.set(q,r)
return r},
vj(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.fW(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.fW(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.yU(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bI(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cS(a,p)
a.eC.set(r,o)
return o},
tj(a,b,c,d){var s,r=b.as+("<"+A.fW(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.yW(a,b,c,r,d)
a.eC.set(r,s)
return s},
yW(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.m3(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cW(a,b,r,0)
m=A.ej(a,c,r,0)
return A.tj(a,n,m,c!==m)}}l=new A.bI(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cS(a,l)},
yE(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
yK(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.yG(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.vb(a,r,l,k,!1)
else if(q===46)r=A.vb(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dB(a.u,a.e,k.pop()))
break
case 94:k.push(A.yY(a.u,k.pop()))
break
case 35:k.push(A.fY(a.u,5,"#"))
break
case 64:k.push(A.fY(a.u,2,"@"))
break
case 126:k.push(A.fY(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.yI(a,k)
break
case 38:A.yH(a,k)
break
case 63:p=a.u
k.push(A.vl(p,A.dB(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.vk(p,A.dB(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.yF(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.vc(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.yL(a.u,a.e,o)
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
yG(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
vb(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.z1(s,o.x)[p]
if(n==null)A.r('No "'+p+'" in "'+A.yk(o)+'"')
d.push(A.fZ(s,o,n))}else d.push(p)
return m},
yI(a,b){var s,r=a.u,q=A.va(a,b),p=b.pop()
if(typeof p=="string")b.push(A.fX(r,p,q))
else{s=A.dB(r,a.e,p)
switch(s.w){case 11:b.push(A.tj(r,s,q,a.n))
break
default:b.push(A.ti(r,s,q))
break}}},
yF(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.va(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dB(p,a.e,o)
q=new A.ig()
q.a=s
q.b=n
q.c=m
b.push(A.vj(p,r,q))
return
case-4:b.push(A.vm(p,b.pop(),s))
return
default:throw A.f(A.hh("Unexpected state under `()`: "+A.M(o)))}},
yH(a,b){var s=b.pop()
if(0===s){b.push(A.fY(a.u,1,"0&"))
return}if(1===s){b.push(A.fY(a.u,4,"1&"))
return}throw A.f(A.hh("Unexpected extended operation "+A.M(s)))},
va(a,b){var s=b.splice(a.p)
A.vc(a.u,a.e,s)
a.p=b.pop()
return s},
dB(a,b,c){if(typeof c=="string")return A.fX(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.yJ(a,b,c)}else return c},
vc(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dB(a,b,c[s])},
yL(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dB(a,b,c[s])},
yJ(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.hh("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.hh("Bad index "+c+" for "+b.B(0)))},
ws(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.aE(a,b,null,c,null)
r.set(c,s)}return s},
aE(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dL(d))return!0
s=b.w
if(s===4)return!0
if(A.dL(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.aE(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.D){if(q===7)return A.aE(a,b,c,d.x,e)
return d===p||d===t.D||q===6}if(d===t.K){if(s===7)return A.aE(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.aE(a,b.x,c,d,e))return!1
return A.aE(a,A.t7(a,b),c,d,e)}if(s===6)return A.aE(a,p,c,d,e)&&A.aE(a,b.x,c,d,e)
if(q===7){if(A.aE(a,b,c,d.x,e))return!0
return A.aE(a,b,c,A.t7(a,d),e)}if(q===6)return A.aE(a,b,c,p,e)||A.aE(a,b,c,d.x,e)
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
if(!A.aE(a,j,c,i,e)||!A.aE(a,i,e,j,c))return!1}return A.vK(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.vK(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.A3(a,b,c,d,e)}if(o&&q===10)return A.A9(a,b,c,d,e)
return!1},
vK(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.aE(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.aE(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.aE(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.aE(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.aE(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
A3(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.fZ(a,b,r[o])
return A.vs(a,p,null,c,d.y,e)}return A.vs(a,b.y,null,c,d.y,e)},
vs(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.aE(a,b[s],d,e[s],f))return!1
return!0},
A9(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.aE(a,r[s],c,q[s],e))return!1
return!0},
en(a){var s=a.w,r=!0
if(!(a===t.P||a===t.D))if(!A.dL(a))if(s!==6)r=s===7&&A.en(a.x)
return r},
dL(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
vp(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
m3(a){return a>0?new Array(a):v.typeUniverse.sEA},
bI:function bI(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ig:function ig(){this.c=this.b=this.a=null},
iu:function iu(a){this.a=a},
ie:function ie(){},
eg:function eg(a){this.a=a},
yv(){var s,r,q
if(self.scheduleImmediate!=null)return A.Bb()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.el(new A.kN(s),1)).observe(r,{childList:true})
return new A.kM(s,r,q)}else if(self.setImmediate!=null)return A.Bc()
return A.Bd()},
yw(a){self.scheduleImmediate(A.el(new A.kO(t.M.a(a)),0))},
yx(a){self.setImmediate(A.el(new A.kP(t.M.a(a)),0))},
yy(a){A.v2(B.bw,t.M.a(a))},
v2(a,b){var s=B.b.a3(a.a,1000)
return A.yS(s<0?0:s,b)},
yS(a,b){var s=new A.m_()
s.hg(a,b)
return s},
Ap(a){return new A.ib(new A.aL($.ap,a.i("aL<0>")),a.i("ib<0>"))},
zf(a,b){a.$2(0,null)
b.b=!0
return b.a},
zc(a,b){A.zg(a,b)},
ze(a,b){b.dS(a)},
zd(a,b){b.dT(A.aF(a),A.dK(a))},
zg(a,b){var s,r,q=new A.mF(b),p=new A.mG(b)
if(a instanceof A.aL)a.fb(q,p,t.z)
else{s=t.z
if(a instanceof A.aL)a.fS(q,p,s)
else{r=new A.aL($.ap,t.j_)
r.a=8
r.c=a
r.fb(q,p,s)}}},
B7(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.ap
return r.eZ(r,t.m0.a(new A.pC(s)),t.o,t.S,t.z)},
vi(a,b,c){return 0},
iV(a){var s
if(t.W.b(a)){s=a.gbV()
if(s!=null)return s}return B.a8},
zW(a,b){var s=$.ap
if(s===B.G)return null
s.hL(s,a,b)
return null},
zX(a,b){if($.ap!==B.G)A.zW(a,b)
if(b==null)if(t.W.b(a)){b=a.gbV()
if(b==null){A.uT(a,B.a8)
b=B.a8}}else b=B.a8
else if(t.W.b(a))A.uT(a,b)
return new A.br(a,b)},
tb(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.j_;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.yo()
b.dc(new A.br(new A.bE(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.eW(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.ct()
b.cn(n.a)
A.ea(b,p)
return}b.a^=2
o=b.b
o.c3(o,new A.kY(n,b))},
ea(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.w,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.dr(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.ea(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.ap
if(h!==i)$.ap=i
else h=null
d=d.c
if((d&15)===8)new A.l1(q,e,n).$0()
else if(o){if((d&1)!==0)new A.l0(q,j).$0()}else if((d&2)!==0)new A.l_(e,q).$0()
if(h!=null)$.ap=h
d=q.c
if(d instanceof A.aL){p=q.a.$ti
p=p.i("d5<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.cu(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.tb(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.cu(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
AH(a,b){var s=t.ng
if(s.b(a))return b.eZ(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.f0(b,s.a(a),t.z,t.K)
throw A.f(A.d2(a,"onError",u.c))},
At(){var s,r
for(s=$.ei;s!=null;s=$.ei){$.h4=null
r=s.b
$.ei=r
if(r==null)$.h3=null
s.a.$0()}},
AW(){$.tq=!0
try{A.At()}finally{$.h4=null
$.tq=!1
if($.ei!=null)$.tT().$1(A.wc())}},
w2(a){var s=new A.ic(a),r=$.h3
if(r==null){$.ei=$.h3=s
if(!$.tq)$.tT().$1(A.wc())}else $.h3=r.b=s},
AO(a){var s,r,q,p=$.ei
if(p==null){A.w2(a)
$.h4=$.h3
return}s=new A.ic(a)
r=$.h4
if(r==null){s.b=p
$.ei=$.h4=s}else{q=r.b
s.b=q
$.h4=r.b=s
if(q==null)$.h3=s}},
Cv(a,b){A.iE(a,"stream",t.K)
return new A.ip(b.i("ip<0>"))},
yr(a,b){var s=$.ap
if(s===B.G)return s.eA(s,a,t.M.a(b))
return s.eA(s,a,t.M.a(s.iF(b)))},
AL(a,b){A.AO(new A.oQ(a,b))},
AM(a,b){if(B.G!==a)b=a.fu(b,t.o)
A.w2(b)},
kN:function kN(a){this.a=a},
kM:function kM(a,b,c){this.a=a
this.b=b
this.c=c},
kO:function kO(a){this.a=a},
kP:function kP(a){this.a=a},
m_:function m_(){this.b=null},
m0:function m0(a,b){this.a=a
this.b=b},
ib:function ib(a,b){this.a=a
this.b=!1
this.$ti=b},
mF:function mF(a){this.a=a},
mG:function mG(a){this.a=a},
pC:function pC(a){this.a=a},
cq:function cq(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
c_:function c_(a,b){this.a=a
this.$ti=b},
br:function br(a,b){this.a=a
this.b=b},
id:function id(){},
fn:function fn(a,b){this.a=a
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
kV:function kV(a,b){this.a=a
this.b=b},
kZ:function kZ(a,b){this.a=a
this.b=b},
kY:function kY(a,b){this.a=a
this.b=b},
kX:function kX(a,b){this.a=a
this.b=b},
kW:function kW(a,b){this.a=a
this.b=b},
l1:function l1(a,b,c){this.a=a
this.b=b
this.c=c},
l2:function l2(a,b){this.a=a
this.b=b},
l3:function l3(a){this.a=a},
l0:function l0(a,b){this.a=a
this.b=b},
l_:function l_(a,b){this.a=a
this.b=b},
ic:function ic(a){this.a=a
this.b=null},
ip:function ip(a){this.$ti=a},
kw:function kw(){},
ky:function ky(a,b,c){this.a=a
this.b=b
this.c=c},
kx:function kx(a,b){this.a=a
this.b=b},
oQ:function oQ(a,b){this.a=a
this.b=b},
tc(a,b){var s=a[b]
return s===a?null:s},
te(a,b,c){if(c==null)a[b]=a
else a[b]=c},
td(){var s=Object.create(null)
A.te(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
db(a,b){return new A.bt(a.i("@<0>").L(b).i("bt<1,2>"))},
ah(a,b,c){return b.i("@<0>").L(c).i("t1<1,2>").a(A.wk(a,new A.bt(b.i("@<0>").L(c).i("bt<1,2>"))))},
x(a,b){return new A.bt(a.i("@<0>").L(b).i("bt<1,2>"))},
ur(a){return new A.by(a.i("by<0>"))},
Z(a){return new A.by(a.i("by<0>"))},
us(a,b){return b.i("uq<0>").a(A.Bu(a,new A.by(b.i("by<0>"))))},
tg(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aA(a,b,c){var s=new A.cm(a,b,c.i("cm<0>"))
s.c=a.e
return s},
ul(a,b){var s=J.u(a.a)
if(new A.bL(s,a.b,a.$ti.i("bL<1>")).l())return s.gn()
return null},
jj(a,b){if(a.length===0)return null
return B.a.gK(a)},
xQ(a,b,c){var s
A.aD(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
bF(a,b,c){var s=A.db(b,c)
s.C(0,a)
return s},
hR(a,b){var s,r,q=A.ur(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.z)(a),++r)q.p(0,b.a(a[r]))
return q},
aX(a,b){var s=A.ur(b)
s.C(0,a)
return s},
xY(a,b){var s=t.bP
return J.u4(s.a(a),s.a(b))},
t2(a){var s,r
if(A.tK(a))return"{...}"
s=new A.b8("")
try{r={}
B.a.p($.bo,a)
s.a+="{"
r.a=!0
a.aa(0,new A.ju(r,s))
s.a+="}"}finally{if(0>=$.bo.length)return A.a($.bo,-1)
$.bo.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
y0(a,b,c){var s,r,q,p,o,n=b.a,m=new A.a0(n,n.r,n.e,b.$ti.i("a0<1>"))
n=A.I(c)
s=new J.d3(c,c.length,n.i("d3<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.f(A.b2("Iterables do not have same length.",null))},
eb:function eb(){},
lb:function lb(a){this.a=a},
la:function la(a){this.a=a},
ec:function ec(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
dz:function dz(a,b){this.a=a
this.$ti=b},
fr:function fr(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
by:function by(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ih:function ih(a){this.a=a
this.c=this.b=null},
cm:function cm(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
F:function F(){},
S:function S(){},
js:function js(a){this.a=a},
jt:function jt(a){this.a=a},
ju:function ju(a,b){this.a=a
this.b=b},
fs:function fs(a,b){this.a=a
this.$ti=b},
ft:function ft(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cd:function cd(){},
fT:function fT(){},
iw:function iw(){},
iv:function iv(){},
hi:function hi(){},
eu:function eu(){},
ax:function ax(){},
hp:function hp(){},
jb:function jb(){},
hv:function hv(){},
hN:function hN(){},
hP:function hP(){},
hO:function hO(a){this.a=a},
i9:function i9(){},
m2:function m2(a){this.b=0
this.c=a},
bp(a,b){var s=A.e5(a,b)
if(s!=null)return s
throw A.f(A.j9(a,null,null))},
Bp(a){var s=A.fc(a)
if(s!=null)return s
throw A.f(A.j9("Invalid double",a,null))},
xL(a,b){a=A.at(a,new Error())
if(a==null)a=A.h1(a)
a.stack=b.B(0)
throw a},
bV(a,b,c,d){var s,r=c?J.jl(a,d):J.um(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
xZ(a,b,c){var s,r,q=A.b([],c.i("y<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.z)(a),++r)B.a.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
y_(a,b,c){var s
if(b)s=A.q(a,c)
else{s=A.q(a,c)
s.$flags=1
s=s}return s},
q(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("y<0>"))
s=A.b([],b.i("y<0>"))
for(r=J.u(a);r.l();)B.a.p(s,r.gn())
return s},
bJ(a,b,c){var s,r,q,p,o
A.aD(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.f(A.am(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.uS(b>0||c<o?p.slice(b,c):p)}if(t.hp.b(a))return A.yq(a,b,c)
if(r)a=J.xv(a,c)
if(b>0)a=J.dN(a,b)
s=A.q(a,t.S)
return A.uS(s)},
yq(a,b,c){var s=a.length
if(b>=s)return""
return A.yf(a,b,c==null||c>s?s:c)},
ae(a,b,c,d){return new A.d9(a,A.uo(a,!1,b,d,c,""))},
yj(a){return A.tQ(A.ao(a))},
t8(a,b,c){var s=J.u(b)
if(!s.l())return a
if(c.length===0){do a+=A.M(s.gn())
while(s.l())}else{a+=A.M(s.gn())
while(s.l())a=a+c+A.M(s.gn())}return a},
yo(){return A.dK(new Error())},
uf(a,b){var s="microsecond"
if(b>999)throw A.f(A.am(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.f(A.am(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.f(A.d2(b,s,"Time including microseconds is outside valid range"))
return a},
xH(a,b,c,d,e,f){var s=A.uU(a,b,c,d,e,f,0,0,!1)
return new A.bf(s==null?new A.ho(a,b,c,d,e,f,0,0).$0():s,0,!1)},
xI(a,b,c,d,e,f){var s=A.uU(a,b,c,d,e,f,0,0,!0)
return new A.bf(s==null?new A.ho(a,b,c,d,e,f,0,0).$0():s,0,!0)},
ue(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
xJ(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
j3(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
c2(a){if(a>=10)return""+a
return"0"+a},
j6(a){if(typeof a=="number"||A.o3(a)||a==null)return J.cw(a)
if(typeof a=="string")return JSON.stringify(a)
return A.uR(a)},
xM(a,b){A.iE(a,"error",t.K)
A.iE(b,"stackTrace",t.l)
A.xL(a,b)},
hh(a){return new A.hg(a)},
b2(a,b){return new A.bE(!1,null,b,a)},
d2(a,b,c){return new A.bE(!0,a,b,c)},
dP(a,b,c){return a},
yh(a){var s=null
return new A.cc(s,s,!1,s,s,a)},
jP(a,b){return new A.cc(null,null,!0,a,b,"Value not in range")},
am(a,b,c,d,e){return new A.cc(b,c,!0,a,d,"Invalid value")},
uX(a,b,c,d){if(a<b||a>c)throw A.f(A.am(a,b,c,d,null))
return a},
bv(a,b,c){if(0>a||a>c)throw A.f(A.am(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.am(b,a,c,"end",null))
return b}return c},
aD(a,b){if(a<0)throw A.f(A.am(a,0,null,b,null))
return a},
hE(a,b,c,d,e){return new A.hD(b,!0,a,e,"Index out of range")},
aK(a){return new A.fl(a)},
v4(a){return new A.i7(a)},
L(a){return new A.dt(a)},
ab(a){return new A.hm(a)},
j9(a,b,c){return new A.c6(a,b,c)},
cE(a,b){if(a<=0)return new A.c4(b.i("c4<0>"))
if(!b.i("0(c)").b(A.we()))throw A.f(A.b2("Generator must be supplied or element type must allow integers","generator"))
return new A.fq(a,A.we(),b.i("fq<0>"))},
xR(a,b,c){var s,r
if(A.tK(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.p($.bo,a)
try{A.Ae(a,s)}finally{if(0>=$.bo.length)return A.a($.bo,-1)
$.bo.pop()}r=A.t8(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
rZ(a,b,c){var s,r
if(A.tK(a))return b+"..."+c
s=new A.b8(b)
B.a.p($.bo,a)
try{r=s
r.a=A.t8(r.a,a,", ")}finally{if(0>=$.bo.length)return A.a($.bo,-1)
$.bo.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
yz(a){return A.m(a)},
Ae(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.M(l.gn())
B.a.p(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.a.p(b,A.M(p))
return}r=A.M(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.p(b,"...")
return}}q=A.M(p)
r=A.M(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.p(b,m)
B.a.p(b,q)
B.a.p(b,r)},
ut(a,b,c,d,e){return new A.bS(a,b.i("@<0>").L(c).L(d).L(e).i("bS<1,2,3,4>"))},
hT(a,b,c,d){var s
if(B.A===c){s=J.bd(a)
b=J.bd(b)
return A.jX(A.cg(A.cg($.iL(),s),b))}if(B.A===d){s=J.bd(a)
b=J.bd(b)
c=J.bd(c)
return A.jX(A.cg(A.cg(A.cg($.iL(),s),b),c))}s=J.bd(a)
b=J.bd(b)
c=J.bd(c)
d=J.bd(d)
d=A.jX(A.cg(A.cg(A.cg(A.cg($.iL(),s),b),c),d))
return d},
J(a){var s,r,q=$.iL()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.z)(a),++r)q=A.cg(q,J.bd(a[r]))
return A.jX(q)},
vw(a,b){return 65536+((a&1023)<<10)+(b&1023)},
ho:function ho(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
bf:function bf(a,b,c){this.a=a
this.b=b
this.c=c},
cz:function cz(a){this.a=a},
kT:function kT(){},
ag:function ag(){},
hg:function hg(a){this.a=a},
ch:function ch(){},
bE:function bE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cc:function cc(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
hD:function hD(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
fl:function fl(a){this.a=a},
i7:function i7(a){this.a=a},
dt:function dt(a){this.a=a},
hm:function hm(a){this.a=a},
hU:function hU(){},
fi:function fi(){},
kU:function kU(a){this.a=a},
c6:function c6(a,b,c){this.a=a
this.b=b
this.c=c},
e:function e(){},
fq:function fq(a,b,c){this.a=a
this.b=b
this.$ti=c},
a2:function a2(a,b,c){this.a=a
this.b=b
this.$ti=c},
az:function az(){},
p:function p(){},
is:function is(){},
jW:function jW(){this.b=this.a=0},
cN:function cN(a){this.a=a},
fe:function fe(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
b8:function b8(a){this.a=a},
jx:function jx(a){this.a=a},
zj(a,b,c){t.Z.a(a)
if(A.m(c)>=1)return a.$1(b)
return a.$0()},
zk(a,b,c,d,e){t.Z.a(a)
A.m(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
zl(a,b,c,d,e,f){t.Z.a(a)
A.m(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
vW(a){return a==null||A.o3(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.p3.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
tL(a){if(A.vW(a))return a
return new A.qV(new A.ec(t.mp)).$1(a)},
wI(a,b){var s=new A.aL($.ap,b.i("aL<0>")),r=new A.fn(s,b.i("fn<0>"))
a.then(A.el(new A.r7(r,b),1),A.el(new A.r8(r),1))
return s},
vV(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
wg(a){if(A.vV(a))return a
return new A.pW(new A.ec(t.mp)).$1(a)},
qV:function qV(a){this.a=a},
r7:function r7(a,b){this.a=a
this.b=b},
r8:function r8(a){this.a=a},
pW:function pW(a){this.a=a},
wz(a,b,c){A.tA(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
wy(a,b,c){A.tA(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
le:function le(a){this.a=a},
xz(a,b,c){return J.u0(a,b,c)},
a1(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bv(b,c,B.b.d7(a.byteLength,s))
return J.bD(B.e.gH(a),a.byteOffset+b*s,(c-b)*s)},
ys(a,b,c){return J.rN(a,b,c)},
hq:function hq(){},
rY(a,b){var s=new A.jc()
s.h9(a,b)
return s},
jc:function jc(){this.a=$
this.b=0
this.c=2147483647},
kt:function kt(){},
Ci(a){return B.es},
mk:function mk(a){this.a=a},
ml:function ml(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kv:function kv(){},
mm:function mm(a){this.a=a},
xK(a,b,c,d,e,f){var s=A.tf(),r=A.tf(),q=A.tf(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.j4(a,e,s,r,q,p,o,n)
s.hZ(d,b,c,f)
s.hG(B.a5)
return s},
ug(a,b,c,d){var s,r=b*2,q=a.length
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
tf(){return new A.ld()},
yB(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.yC(n,m)
a.$flags&2&&A.k(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
yC(a,b){var s,r=0
do{s=A.bc(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.bc(r,1)},
v9(a){var s,r
if(a<256){s=$.tU()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.tU()
r=256+A.bc(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
th(a,b,c,d,e){return new A.lZ(a,b,c,d,e)},
bc(a,b){if(a>=0)return B.b.bU(a,b)
else return B.b.bU(a,b)+B.b.bE(2,(~b>>>0)+65536&65535)},
e9:function e9(a,b){this.a=a
this.b=b},
j4:function j4(a,b,c,d,e,f,g,h){var _=this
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
_.aK=_.aJ=_.c6=_.cH=_.bL=_.b3=_.cG=_.y2=_.y1=_.xr=$},
bx:function bx(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ld:function ld(){this.c=this.b=this.a=$},
lZ:function lZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
je:function je(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
ks:function ks(){},
ku:function ku(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
Bn(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b<0)throw A.f(A.d2(b,"maxOutputSize","is negative"))
s=new A.hQ(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.f(A.rU(p+b+" bytes allowed"))
throw q}if(s.e)throw A.f(A.rU(p+b+" bytes allowed"))
return r},
hQ:function hQ(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
iU(a){return new A.dO(a,null,null)},
rU(a){return new A.hf(a,null,null)},
dO:function dO(a,b,c){this.a=a
this.b=b
this.c=c},
he:function he(){},
hf:function hf(a,b,c){this.a=a
this.b=b
this.c=c},
es:function es(a,b){this.a=a
this.b=b},
BD(a,b,c,d){var s,r,q,p=!1,o=new A.kS($.tk)
$.tk=o
try{if(d.$0())return!0
if(p){r=A.iU("Invalid "+a+" data")
throw A.f(r)}return!1}catch(q){s=A.aF(q)
r=s
if(!(r instanceof A.dO||r instanceof A.he||r instanceof A.c6||t.b0.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.hf
if(r)throw q
if(s instanceof A.he)return!1
if(s instanceof A.dO){if(p)throw q
return!1}if(p){r=A.iU("Invalid "+a+" data: "+A.M(s))
throw A.f(r)}return!1}finally{$.tk=o.a}},
kS:function kS(a){this.a=a},
jf(a,b,c,d){var s,r,q,p,o=new A.hF(b)
if(d==null)d=0
A.aD(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.P(a))
p=J.bD(B.e.gH(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
hF:function hF(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
hG:function hG(){},
jD(a,b){var s=b==null?32768:b
return new A.cL(new Uint8Array(s),a)},
cL:function cL(a,b){this.b=0
this.c=a
this.a=b},
de:function de(){},
zP(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.bJ(l,0,null)},
bg:function bg(a){this.a=a},
eI:function eI(){this.a=null},
d6:function d6(){},
hu:function hu(){},
ii:function ii(){},
ik:function ik(){},
ij:function ij(a,b,c,d,e,f,g,h){var _=this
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
il:function il(){},
im:function im(){},
io:function io(){},
i2:function i2(a,b,c,d,e,f,g,h,i){var _=this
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
i3:function i3(a,b,c,d,e,f,g,h,i){var _=this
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
ad:function ad(a){this.a=-1
this.b=a},
bT:function bT(a,b){this.a=a
this.b=b},
ev:function ev(a){this.a=a},
ew:function ew(a){this.a=a},
ex:function ex(a){this.a=a},
ey:function ey(a){this.a=a},
ez:function ez(a){this.a=a},
eA:function eA(a){this.a=a},
eB:function eB(a,b){this.a=a
this.b=b},
eC:function eC(a){this.a=a},
eD:function eD(a,b){this.a=a
this.b=b},
eE:function eE(a){this.a=a},
eF:function eF(a,b){this.a=a
this.b=b},
eG:function eG(a){this.a=a},
eH:function eH(a){this.a=a},
hn:function hn(a){this.a=a},
em(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cH.h(0,c)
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
hr:function hr(a){this.b=null
this.a=a},
o(a,b,c){return new A.hs(a,b)},
hs:function hs(a,b){this.a=a
this.b=b},
c8:function c8(a){this.a=a},
cB:function cB(a,b){this.a=a
this.b=b},
ui(a){var s=new Uint32Array(1)
s[0]=a
return new A.cC(s)},
cD:function cD(a,b){this.a=a
this.b=b},
dW:function dW(){},
cC:function cC(a){this.a=a},
j5:function j5(){},
xW(a,b){return a>0?a:a+B.b.a0(1,b)-1},
hL:function hL(a,b){this.a=a
this.b=b},
jn:function jn(a,b,c,d,e,f,g){var _=this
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
lc:function lc(a,b){this.a=a
this.b=b},
ja:function ja(a,b){this.a=a
this.b=b},
eP:function eP(){var _=this
_.e=_.c=_.a=null
_.x=$},
aW:function aW(){},
hw:function hw(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hx:function hx(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hy:function hy(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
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
eQ:function eQ(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eR:function eR(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
eS:function eS(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
hC:function hC(a,b,c,d){var _=this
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
ux(a){return new A.dg(-1,0,-a.c,a)},
dg:function dg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uy(a){return new A.dh(-1,0,-a.c,a)},
dh:function dh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uz(a){return new A.di(-1,0,-a.c,a)},
di:function di(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uA(a){return new A.dj(-1,0,-a.c,a)},
dj:function dj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uB(a){return new A.dk(-1,0,-a.c,a)},
dk:function dk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uC(a){return new A.dl(-1,0,-a.c,a)},
dl:function dl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uD(a){return new A.dm(-1,0,0,-1,0,a)},
dm:function dm(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
uE(a){return new A.dn(-1,0,-a.c,a)},
dn:function dn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uF(a){return new A.dp(-1,0,0,-2,0,a)},
dp:function dp(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
uG(a){return new A.dq(-1,0,-a.c,a)},
dq:function dq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
uH(a){return new A.dr(-1,0,0,-(a.c<<2>>>0),a)},
dr:function dr(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
uI(a){return new A.ds(-1,0,-a.c,a)},
ds:function ds(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
e4:function e4(){},
uj(a){return new A.jd(a)},
jd:function jd(a){this.a=a},
uw(a){return new A.jC(a,new Uint8Array(8192))},
jC:function jC(a,b){this.a=0
this.b=a
this.c=b},
T:function T(a,b){this.a=a
this.b=b},
cx(a,b){var s,r,q,p,o=a.length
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
iR(a,b,c){var s,r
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
rT(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.f(A.d2(l,"key length",null))
s=new A.iQ()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.cx(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.b.ag(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.cl()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.b.ag(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
u8(a){return(a<<1^B.b.D(a,7)*283)&255},
xw(a,b){return(B.b.bF(a,b)|B.b.a0(a,32-b))>>>0},
eq:function eq(a){this.a=a},
iT:function iT(a){this.a=a},
iQ:function iQ(){},
iS:function iS(){},
xF(a){var s=B.b.D(a,16),r=B.b.D(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.ar(s)<<16|B.c.ar(r*0.3)<<8|B.c.ar(q*0.3))>>>0},
iY(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.aD((B.b.D(a,B.ce[s])&255)/255,3))
return B.a.ao(r," ")},
hl:function hl(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
j1:function j1(){},
j0:function j0(){},
iZ:function iZ(a){this.a=a},
j_:function j_(a){this.a=a},
BW(a,b){return A.ai(A.au(a,b),new A.rb(a),t.fS)},
Be(a,b,c,d,e){return A.ai(A.au(a,b),new A.pG(c,e,d),t.p)},
vX(a){var s,r,q,p,o,n,m,l,k=A.b([],t.kN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.e5(s[q],null))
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
break A}k=A.r(B.a9)}return k},
iD(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.G(r,0))return!1
try{d.$1(new A.bM(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(r)],s),t.n)}return!0},
AD(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.cu
s=A.aS(a,b)
r=t.G
q=A.x(h,r)
p=A.x(h,h)
for(o=0;o<g;++o)A.iD(a,b,o,new A.oz(p,o,q,c,s))
for(n=q.$ti,m=new A.aH(q,n.i("aH<1,2>")).gq(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.us([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.u(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.q(new A.aI(q,n.i("aI<2>")),r)
return h},
zo(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.ta()
a.a_(b,new A.mO(r,a.a,s),t.P)
if(B.a.P(r.c,new A.mP())){r=s.b
if(r===s)A.r(new A.cG("Local '' has not been initialized."))
A.zz(a,b,r)}},
AI(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.Z(m))
for(s=0;s<l;++s)A.iD(a,b,s,new A.oL(k,s))
r=A.aX(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].P(0,r.gaS(r)))r.p(0,s)}}while(r.a>q)
k=A.q(r,A.h(r).c)
B.a.a7(k,new A.oM())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.z)(k),++p){o=k[p]
A.iD(a,b,o,new A.oN())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.f(B.bD)}},
z2(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.ao(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.A(A.an(c4))
q=A.tt(c8.h(0,"rect"))
c4=t.b
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.u(a2.a(a1))
while(a1.l())a0.push(A.tt(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.u(a2.a(a0))
while(a0.l()){a3=A.tt(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.an(c4)
a4=A.iy(c8.h(0,"changedAt"))
m=A.w9(a4==null?new A.bf(Date.now(),0,!1):new A.bf(A.uf(B.c.A(a4),0),0,!1))
switch(s){case"note":c4=A.vI(q)
break
case"drawing":if(J.aa(o)!==0){c4=n
if(typeof c4!=="number")return c4.al()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.aa(p)!==0&&J.hc(p,A.Bh())
break}if(!c4)throw A.f(B.bN)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.au.ga5().iW(0,new A.mr(s),new A.ms())],c4),a0)
if(J.G(l,0))throw A.f(B.x)
try{k=new A.bM(c5,c6,l)
if(J.G(s,"note")){a1=J.Y(q,0)
a2=J.Y(q,1)
a3=c7.bj(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.hl(new A.bH(a5,a6,a5,a6,0),new A.b8(""),B.bc)}else a7=new A.hl(c7,new A.b8(""),B.bc)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.iP(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.iQ(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.z)(h),++a8){i=h[a8]
if(A.cb(c5,J.bC(B.B.gH(new Float32Array(A.P(A.w6(c7,i))))),new A.mt(c5,l,i),a0)===0)A.r(B.x)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.m(l),0,0,A.a3(n)],c4),a0)===0)A.r(B.x)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.G(s,c3)){a1=J.G(s,"underline")?0.92:0.56
j.iO(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.z)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.aa(c)===4
if(b0){g=J.Y(c,0)
f=J.Y(c,1)
e=J.Y(c,2)
d=J.Y(c,3)}if(!b0){h=A.L("Pattern matching error")
throw A.f(h)}b0=j
b0.cS(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.N()
if(typeof b2!=="number")return A.B(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.N()
if(typeof b4!=="number")return A.B(b4)
b0.cS(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.N()
if(typeof b1!=="number")return A.B(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.N()
if(typeof b7!=="number")return A.B(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.N()
if(typeof b9!=="number")return A.B(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.N()
if(typeof c1!=="number")return A.B(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.cb(c5,J.bC(B.B.gH(new Float32Array(A.P(A.w6(c7,b))))),new A.mu(c5,l),a0)===0)A.r(B.x)}}h=r
if(typeof h!=="number")return h.bU()
h=B.c.D(h,16)
a1=r
if(typeof a1!=="number")return a1.bU()
a1=B.c.D(a1,8)
a2=r
if(typeof a2!=="number")return a2.jC()
if(c5.j("FPDFAnnot_SetColor",A.b([A.m(l),0,h&255,a1&255,a2&255,255],c4),a0)===0)A.r(B.x)
h=j
a1=h.d
a1.toString
a2=h.r
a2.toString
a9=h.f
a9.toString
h=h.e
h.toString
if(A.hX(c5,A.b([a1,a2,a9,h],t.u),new A.mv(c5,l),a0)===0)A.r(B.x)
h=c8.h(0,"text")
h.toString
A.ao(h)
a1=A.ae("\\r\\n|\\n",!0,!1,!1)
h=A.bq(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ah(["Contents",h,"T",A.ao(a1),"CreationDate",m,"M",m],a2,a2)
J.u6(a,new A.mw(k))
if(!J.G(s,c3))if(A.t4(c5,A.M(j),new A.mx(c5,l),a0)===0)A.r(B.x)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.m(l)],c4),t.n)}},
tt(a){var s,r,q=A.b([],t.u)
a.toString
s=J.u(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.an(r)
q.push(isFinite(r)?r:A.r(B.bM))}return q},
vI(a){var s
t.H.a(a)
s=J.t(a)
return s.h(a,2)>0&&s.h(a,3)>0},
w6(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.t(b),r=0;r<s.gk(b);r+=2){q=a.bj(s.h(b,r),s.h(b,r+1))
B.a.C(o,A.b([q.a,q.b],p))}return o},
zz(a,b,c){var s=t.S,r=A.x(s,s)
s=new A.ny(a,b,a.a)
s.$1(new A.nw(c,r))
A.h5(a,b,!1)
s.$1(new A.nx(r,c))},
w9(a){var s=B.h.b9(a.jA().jz(),0,19),r=A.ae("[-T:]",!0,!1,!1)
return"D:"+A.bq(s,r,"")+"+00'00'"},
w_(a){var s,r,q,p,o,n,m,l,k,j=A.ae("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?",!0,!1,!1).cJ(a)
if(j==null)return null
s=new A.oy(j)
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
if(k)return A.xH(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.a2()
s=s.$2(10,0)
if(typeof s!=="number")return A.B(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.xI(r,q,p,o,n-(k*60+s)*l,m).a},
rb:function rb(a){this.a=a},
ra:function ra(a,b){this.a=a
this.b=b},
pG:function pG(a,b,c){this.a=a
this.b=b
this.c=c},
pH:function pH(a,b){this.a=a
this.b=b},
pF:function pF(a){this.a=a},
cQ:function cQ(a,b,c){this.a=a
this.b=b
this.c=c},
bM:function bM(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
kz:function kz(a){this.a=a},
kL:function kL(a){this.a=a},
kK:function kK(a,b){this.a=a
this.b=b},
kF:function kF(a,b){this.a=a
this.b=b},
kE:function kE(a,b){this.a=a
this.b=b},
kC:function kC(a){this.a=a},
kB:function kB(a){this.a=a},
kD:function kD(a){this.a=a},
kA:function kA(a,b,c){this.a=a
this.b=b
this.c=c},
kH:function kH(a,b){this.a=a
this.b=b},
kI:function kI(a,b,c){this.a=a
this.b=b
this.c=c},
kG:function kG(a){this.a=a},
kJ:function kJ(a){this.a=a},
oz:function oz(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mO:function mO(a,b,c){this.a=a
this.b=b
this.c=c},
mJ:function mJ(a,b){this.a=a
this.b=b},
mP:function mP(){},
oL:function oL(a,b){this.a=a
this.b=b},
oM:function oM(){},
oN:function oN(){},
mr:function mr(a){this.a=a},
ms:function ms(){},
mt:function mt(a,b,c){this.a=a
this.b=b
this.c=c},
mu:function mu(a,b){this.a=a
this.b=b},
mv:function mv(a,b){this.a=a
this.b=b},
mw:function mw(a){this.a=a},
mx:function mx(a,b){this.a=a
this.b=b},
ny:function ny(a,b,c){this.a=a
this.b=b
this.c=c},
nA:function nA(a,b){this.a=a
this.b=b},
nz:function nz(a,b){this.a=a
this.b=b},
nw:function nw(a,b){this.a=a
this.b=b},
nx:function nx(a,b){this.a=a
this.b=b},
oy:function oy(a){this.a=a},
Bv(a){var s,r,q,p,o,n,m=new A.jW()
$.tS()
s=$.t6.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.giR()<2e5))break
if(!a.cM(n))s.push(n);++n}return s},
A1(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.iG(a,"xref",s)))q=116===r&&A.iG(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.iG(a,"endobj",s))return!0}return!1},
zO(a){var s,r,q,p=new A.nW(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
nW:function nW(a){this.a=a},
Ba(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.f(B.bY)
s=A.vg(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.z)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.Y(s,q)
h=A.m(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.r(A.eL("There is no page "+(h+1)+"."))
n=i
m=d&&J.G(q,0)
if(!m){h=n
h=A.iA(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.f(B.aN)}r=d?A.AE(s,c):A.tm(s,c)
return r}finally{s.br()}},
Bk(a,b){var s,r,q,p,o,n,m,l=A.vg(a,A.b([b],t.gy))
try{s=J.Y(l,0)
if(!A.wa(s))throw A.f(B.aN)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.bz()
if(!(n<m))break
J.b1(r,new A.e1(0,q,0))
n=q
if(typeof n!=="number")return n.N()
q=n+1}r=A.tm(l,r)
return r}finally{l.br()}},
vg(a,b){return new A.lU(a,b,A.x(t.S,t.nP),A.b([],t.e1),A.x(t.m,t.R))},
vx(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.m,a2=A.x(a1,t.mV),a3=t.S,a4=A.x(a1,a3)
for(a1=J.u(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.v(q,a4.fV(new A.v(q,p),new A.nf(),new A.ng()))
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
for(n=k.ga5(),n=n.gq(n);n.l();)a5.d0(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.zy(j,l.a.ga5()):B.R
g=new A.nj(l,a5,j,a8,m)
f=A.Z(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.z)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.nm()
a=new A.nn(new A.ni(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.ga5())
continue}a0=A.b([],a1)
b.$2(l.a.ga5(),new A.nh(j,a0,g))
a.$1(a0)}return m},
B4(a,b,c,d,e){var s=a.a,r=new A.pu(s)
r.$1$3(b,c,new A.pt(c,e,s,r,b,a,d),t.o)},
B6(a,b){return A.ai(A.e0(a.a),new A.py(a,b),t.L)},
vy(a){var s,r,q,p,o=a.aw()
for(s=0,r=0;r<2;++r){q=B.cz[r]
for(p=A.h7(o,q,0);p>=0;p=A.h7(o,q,p+1))++s}return s},
h2(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.jI(q,b,new A.nY(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.aa(b))throw A.f(B.aO)
for(p=A.a6(b,0,n),o=J.u(p.a),n=p.b,p=new A.C(o,n,A.h(p).i("C<1>"));p.l();){s=p.c
s=s>=0?new A.v(n+s,o.gn()):A.r(A.N())
A.AK(a,s.b,c,l+s.a)}},
AK(a,b,c,d){return c.a_(d,new A.oP(c,a,b),t.o)},
zy(a,b){var s,r,q,p=A.Z(t.S)
for(s=b.gq(b),r=t.P;s.l();){q=s.gn()
a.a_(q,new A.nt(a,p,q),r)}return p},
vD(a,b,c,d){return a.a_(b,new A.nL(a,c,d),t.o)},
AE(a,b){return A.ai(A.au(a.a,B.a.gM(a.b)),new A.oI(a,b),t.p)},
vY(a,b){var s,r,q,p,o,n,m=a.a,l=A.Am(b),k=A.hR(b,A.I(b).c).bt(l),j=A.q(k,A.h(k).c)
B.a.b0(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.z)(j),++q){p=j[q]
o=B.a.bx(b,p)
B.a.jq(b,o)
n=p===0?0:B.a.bx(b,p-1)+1
B.a.dY(b,n,p)
if(o===n)continue
if(A.cb(m,J.bC(B.a4.gH(new Int32Array(A.P(A.b([o],s))))),new A.ot(m,a,n),r)===0)throw A.f(B.bB)}return A.hR(j,A.I(j).c)},
Am(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.bV(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.b.a3(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.a.m(h,s,k[r])}if(o===k.length)B.a.p(k,s)
else B.a.m(k,o,s)}l=A.Z(i)
s=k.length===0?-1:B.a.gK(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.p(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
tm(a,b){return A.ai(A.e0(a.a),new A.nC(a,b),t.p)},
e1:function e1(a,b,c){this.a=a
this.b=b
this.c=c},
lU:function lU(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lV:function lV(a){this.a=a},
nf:function nf(){},
ng:function ng(){},
ni:function ni(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
no:function no(a){this.a=a},
nj:function nj(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nk:function nk(a,b){this.a=a
this.b=b},
nl:function nl(a){this.a=a},
nm:function nm(){},
nn:function nn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nh:function nh(a,b,c){this.a=a
this.b=b
this.c=c},
ne:function ne(a){this.a=a},
pu:function pu(a){this.a=a},
pv:function pv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pt:function pt(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
pq:function pq(a){this.a=a},
pr:function pr(a,b,c){this.a=a
this.b=b
this.c=c},
pp:function pp(){},
ps:function ps(a,b,c){this.a=a
this.b=b
this.c=c},
py:function py(a,b){this.a=a
this.b=b},
px:function px(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nY:function nY(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
oP:function oP(a,b,c){this.a=a
this.b=b
this.c=c},
oO:function oO(a){this.a=a},
nt:function nt(a,b,c){this.a=a
this.b=b
this.c=c},
nL:function nL(a,b,c){this.a=a
this.b=b
this.c=c},
nK:function nK(a,b,c){this.a=a
this.b=b
this.c=c},
oI:function oI(a,b){this.a=a
this.b=b},
oG:function oG(){},
oH:function oH(a){this.a=a},
oF:function oF(){},
ot:function ot(a,b,c){this.a=a
this.b=b
this.c=c},
nC:function nC(a,b){this.a=a
this.b=b},
yp(a,b){var s,r=A.b([],t.cY)
for(s=J.u(b);s.l();)r.push(A.t5(s.gn()))
r=J.hd(a,new A.jT(r),t.fb)
r=A.q(r,r.$ti.i("a_.E"))
return r},
tn(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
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
if(o===0){o=a.e=n.cT(g)
if(o===0)A.r(B.W)}r=new A.h_(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.l.u(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.m(s)],l),h)}}q=i
if(typeof q!=="number")return q.N()
i=q+1}},
ty(a,b,c){return a.a_(b,new A.pw(a,c),t.o)},
BX(a,b){return A.ai(A.au(a,b),new A.rg(a),t.fS)},
Bt(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.x(t.S,t.jK)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.z)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.a.a9(o,new A.q8())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.f(B.bU)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.a.p(o,p)}s=new A.qb(a,b,a0,c)
r=new A.qe(c)
o=new A.qh(s,r,c,a1)
n=new A.qf(a,b,r)
d.a=null
l=o.$1$onTop(B.R)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("a8<1>")
j=new A.qd(d,n.$2(k,new A.a8(c,m)),c)
i=m.i("U<e.E>")
h=A.q(new A.U(new A.a8(c,m),m.i("l(e.E)").a(j),i),i.i("e.E"))
if(h.length===0)return k
d.a.C(0,s.$1$1(new A.q9(r,h),t.e5))
s=A.I(h)
r=s.i("U<1>")
g=A.aX(new A.U(h,s.i("l(1)").a(j),r),r.i("e.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.u6(n.$2(e,g),new A.qa(d,c))
return e},
yD(a,b,c){var s=new A.aN(A.b([],t.t))
s.hd(a,b,c)
return s},
z3(a,b,c){var s,r=A.x(t.C,t.S)
try{b.aa(0,new A.mn(r,a,c))}finally{s=r
new A.aI(s,A.h(s).i("aI<2>")).aa(0,a.a.giI())}},
zm(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.f(B.bS)
s=t.N
r=A.x(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.z)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.Z(t.I)
for(n=new A.a0(r,r.r,r.e,r.$ti.i("a0<1>"));n.l();)q.p(0,A.e5(B.a.gM(n.d.split(":")),null))
m=A.x(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.v(0,j))continue
A.ty(a,j,new A.mI(a,j,r,k,m))}}if(r.a!==0)throw A.f(B.bR)
if(m.a!==0)throw A.f(m.gaN().gM(0).fs(A.y_(m.ga5(),!0,s)))},
z5(a,b,c,d,e){var s=A.zt(a,b,c,d)
if(s.gab(s))if(e)A.wf(a,b,a,b,s)
else A.wl(a,b,s)
a.a_(b,new A.mq(a,c,e,d),t.P)},
zt(a,b,c,d){return a.a_(b,new A.nq(a,c,d),t.nO)},
vr(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
if(a8){if(0>=a7)return A.a(b2,0)
a3=b2[0]
if(1>=a7)return A.a(b2,1)
a4=b2[1]
if(2>=a7)return A.a(b2,2)
a5=b2[2]
if(3>=a7)return A.a(b2,3)
a6=b2[3]}if(!a8)throw A.f(A.L(a2))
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
k=A.tz(a9,q,b1)
d=J.aa(k)===4
if(d){o=J.Y(k,0)
n=J.Y(k,1)
m=J.Y(k,2)
l=J.Y(k,3)}if(!d){d=A.L(a2)
throw A.f(d)}d=a3
c=o
c=Math.max(A.aQ(d),A.aQ(c))
d=a4
b=n
j=A.b([c,Math.max(A.aQ(d),A.aQ(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.N()
if(typeof d!=="number")return A.B(d)
c=o
a=m
if(typeof c!=="number")return c.N()
if(typeof a!=="number")return A.B(a)
a=Math.min(b+d,c+a)
c=J.Y(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.N()
if(typeof b!=="number")return A.B(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.N()
if(typeof a1!=="number")return A.B(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.Y(j,1)],f)
if(J.Y(i,0)>0&&J.Y(i,1)>0){d=r
c=A.q(j,e)
h=c
J.xh(h,i)
J.b1(s,new A.v(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.m(q)],a7),g)}}d=r
if(typeof d!=="number")return d.N()
r=d+1}return s},
tv(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.t(b),h=i.gk(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.f(A.L("Pattern matching error"))
r=600/a.gbv()
q=600/a.gbg()
p=new A.oR()
if(typeof s!=="number")return s.a2()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.B(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.a2()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.B(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.hD)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.v((h+o)*4,(h+n)*4))}return i},
Aa(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
eO:function eO(a,b,c){this.a=a
this.b=b
this.c=c},
bZ:function bZ(a,b,c){this.a=a
this.b=b
this.c=c},
jT:function jT(a){this.a=a},
jU:function jU(a,b){this.a=a
this.b=b},
jV:function jV(a,b){this.a=a
this.b=b},
h_:function h_(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
mg:function mg(a){this.a=a},
mi:function mi(a){this.a=a},
mh:function mh(a,b){this.a=a
this.b=b},
mj:function mj(a){this.a=a},
mf:function mf(a){this.a=a},
ma:function ma(a){this.a=a},
mc:function mc(a){this.a=a},
mb:function mb(a,b){this.a=a
this.b=b},
md:function md(a){this.a=a},
me:function me(a){this.a=a},
m9:function m9(){},
m4:function m4(a){this.a=a},
m5:function m5(a){this.a=a},
m7:function m7(a){this.a=a},
m8:function m8(a){this.a=a},
m6:function m6(a,b){this.a=a
this.b=b},
pw:function pw(a,b){this.a=a
this.b=b},
rg:function rg(a){this.a=a},
re:function re(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rd:function rd(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rf:function rf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rc:function rc(a,b){this.a=a
this.b=b},
q8:function q8(){},
qb:function qb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qc:function qc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qe:function qe(a){this.a=a},
qh:function qh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qj:function qj(a,b,c){this.a=a
this.b=b
this.c=c},
qk:function qk(a){this.a=a},
qi:function qi(){},
qf:function qf(a,b,c){this.a=a
this.b=b
this.c=c},
qg:function qg(a,b){this.a=a
this.b=b},
qd:function qd(a,b,c){this.a=a
this.b=b
this.c=c},
q9:function q9(a,b){this.a=a
this.b=b},
qa:function qa(a,b){this.a=a
this.b=b},
aN:function aN(a){this.a=a
this.b=$},
lg:function lg(a){this.a=a},
lh:function lh(a,b,c){this.a=a
this.b=b
this.c=c},
mn:function mn(a,b,c){this.a=a
this.b=b
this.c=c},
mI:function mI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mH:function mH(a,b,c){this.a=a
this.b=b
this.c=c},
mq:function mq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nq:function nq(a,b,c){this.a=a
this.b=b
this.c=c},
np:function np(a,b){this.a=a
this.b=b},
oR:function oR(){},
tM(a){var s,r,q,p
a.toString
t.f.a(a)
s=a.h(0,"number")
s.toString
r=B.c.A(A.an(s))
q=a.h(0,"bytes")
if(t.p.b(q)){A.qw()
$.nJ=new A.fC(q,r)}p=$.nJ
if(p==null||p.b!==r)throw A.f(B.bk)
s=$.nR
if(s!=null)s.fA()
$.nR=A.yr(B.bx,A.BL())
return new A.bm(p.a,A.eh(a.h(0,"password")))},
qw(){var s=$.nR
if(s!=null)s.fA()
$.os=$.nJ=$.nR=null},
wH(a,b){var s,r,q,p=b.a,o=b.b,n=$.os,m=!1
if(n!=null){m=n.a
m=m[0]===p&&m[3]==o
s=n}else s=null
if(m){m=s.a
return new A.v(m[1],m[2])}$.os=null
r=A.bw(a.bR(!0))
q=A.wC(r)
m=$.nJ
if(p===(m==null?null:m.a))$.os=new A.fM([p,r,q,o])
return new A.v(r,q)},
ht:function ht(){},
wO(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.h7(b2,"/Type/OCG",0)<0)return b2
s=A.bw(b2)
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
l=A.oj(s,m.h(0,b1))
k=A.vS(s)
j=k.$ti
i=j.i("U<e.E>")
h=A.q(new A.U(k,j.i("l(e.E)").a(new A.rA(l)),i),i.i("e.E"))
if(h.length===0)return b2
k=t.N
g=A.Z(k)
f=A.Z(k)
for(j=b4.a,j=new A.aC(j,j.r,j.e,b4.$ti.i("aC<1>"));j.l();){e=A.bw(j.d.bR(!0))
i=e.d
i===$&&A.i()
i=i.h(0,"Root")
if(i instanceof A.w){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a4(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9}i=(q.b(i)?i:B.z).h(0,b0)
if(i instanceof A.w){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a4(e.a,i)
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
i=new A.a4(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.z
a=A.oj(e,b.h(0,"ON"))
a0=A.oj(e,b.h(0,"OFF"))
for(i=A.vS(e),d=J.u(i.a),i=new A.bL(d,i.b,i.$ti.i("bL<1>")),a1=e.b,a2=e.a;i.l();){a3=d.gn()
if(!a0.v(0,a3))a4=!J.G(b.h(0,"BaseState"),"/OFF")||a.v(0,a3)
else a4=!1
a5=a4?g:f
if(a1.u(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a4(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.V()}else a3=a9
a5.p(0,A.ct(a3))}}j=t.S
i=new A.rC(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.bw(b3.bR(!0)):s)
d=t.X
a6=A.x(j,d)
a1=new A.rz(a6)
a2=new A.rD(s)
a3=m.h(0,"D")
b=a3 instanceof A.w?s.h(0,a3.a):a3
b=q.b(b)?b:B.z
q=m.h(0,"D")
a3=A.bF(b,k,d)
a5=A.I(h)
a7=a5.i("l(1)")
a5=a5.i("U<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.U(h,a7.a(new A.rB(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.U(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.bF(o,k,d)
d=A.bF(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.c5(A.x(j,t._))
j.fj(0,s,a6)
return j.aU(r)},
vS(a){var s=a.b,r=A.h(s).i("a8<1>")
return new A.U(new A.a8(s,r),r.i("l(e.E)").a(new A.o6(a)),r.i("U<e.E>"))},
oj(a,b){var s,r,q=A.Z(t.S),p=b instanceof A.w?a.h(0,b.a):b
if(t.j.b(p))for(s=J.u(p);s.l();){r=s.gn()
if(r instanceof A.w)q.p(0,r.a)}return q},
rA:function rA(a){this.a=a},
rC:function rC(a,b,c){this.a=a
this.b=b
this.c=c},
rz:function rz(a){this.a=a},
rD:function rD(a){this.a=a},
rB:function rB(a){this.a=a},
o6:function o6(a){this.a=a},
bs(a,b,c,d,e,f){return new A.O(a,f,c,e,d,b)},
eL(a){return new A.O(B.w,null,null,null,B.f,a)},
cM(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.bm(t.p.a(s),A.eh(a.h(0,"password")))},
e0(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.f(B.c_)
return new A.W(a,s,0,null)},
au(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.f(B.bA)
s=a.cw(k)
B.e.bA(a.am(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.e3(a,r,new A.jz(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.d3:B.dd
break
case 5:k=B.ba
break
default:k=B.dz
break}throw A.f(A.bs(k,m,m,B.f,m,m))}return new A.W(a,o,s,r)},
zQ(a){var s,r,q,p,o,n,m
for(s=A.h7(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.h7(a,"/XFA",p)){p=s+4
if(p<r){o=new A.av(" [<")
if(!(p<r))return A.a(a,p)
o=!o.v(o,a[p])}else o=!0
if(o)continue
n=A.Aj(a," obj",s)
m=n<0?-1:A.h7(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.k(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
h7(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.iG(a,b,r))return r
return-1},
Aj(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.iG(a,b,s))return s
return-1},
iG(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
ai(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.br()}},
aS(a,b){return A.al(a,16,new A.rh(a,b),t.R)},
iA(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
wa(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
Aw(a,b){var s
try{A.au(a,new A.bm(b.a,null)).br()
return!1}catch(s){if(A.aF(s) instanceof A.O)return!0
else throw s}},
BH(a,b){return A.ai(A.au(a,b),new A.qI(a,b),t.G)},
O:function O(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bm:function bm(a,b){this.a=a
this.b=b},
W:function W(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
jz:function jz(a,b,c){this.a=a
this.b=b
this.c=c},
jB:function jB(a,b){this.a=a
this.b=b},
jA:function jA(a){this.a=a},
rh:function rh(a,b){this.a=a
this.b=b},
qI:function qI(a,b){this.a=a
this.b=b},
qJ:function qJ(a,b){this.a=a
this.b=b},
t5(a){var s,r,q
a.toString
t.f.a(a)
s=a.h(0,"pixels")
s.toString
t.p.a(s)
r=a.h(0,"width")
r.toString
r=B.c.A(A.an(r))
q=a.h(0,"height")
q.toString
return new A.b4(s,r,B.c.A(A.an(q)))},
wq(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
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
try{A.al(j,s,new A.qG(k,j,s,r),t.P)
A.hX(j,d,new A.qH(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.m(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.m(r)],m),t.n)}},
wB(a,b){return A.ai(A.e0(a.a),new A.r1(a,b),t.S)},
oh(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.hX(a,c,new A.oi(a,r),s)
return r},
wp(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.G(a6,0))throw A.f(B.V)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.aa(m)===6
if(h){s=J.Y(m,0)
r=J.Y(m,1)
q=J.Y(m,2)
p=J.Y(m,3)
o=J.Y(m,4)
n=J.Y(m,5)}if(!h){a5=A.L("Pattern matching error")
throw A.f(a5)}h=o
g=o
f=s
if(typeof g!=="number")return g.N()
if(typeof f!=="number")return A.B(f)
e=o
d=q
if(typeof e!=="number")return e.N()
if(typeof d!=="number")return A.B(d)
c=o
b=s
if(typeof c!=="number")return c.N()
if(typeof b!=="number")return A.B(b)
a=q
if(typeof a!=="number")return A.B(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.a.b0(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.N()
if(typeof c!=="number")return A.B(c)
d=n
e=p
if(typeof d!=="number")return d.N()
if(typeof e!=="number")return A.B(e)
f=n
g=r
if(typeof f!=="number")return f.N()
if(typeof g!=="number")return A.B(g)
h=p
if(typeof h!=="number")return A.B(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.a.b0(a2)
k=a2
j=!J.G(A.hX(a3,A.b([J.d1(l),J.rQ(k),J.rQ(l),J.d1(k)],a0),new A.qF(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.m(a6),196],a4),a5)!==0
if(!j)throw A.f(B.V)
i=A.oh(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.m(a6),A.m(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.m(i)],a4),t.n)
throw A.f(B.V)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.m(a6)],a4),t.n)}},
iH(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.G(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.m(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(q)],s),t.n)}},
tz(a,b,c){var s,r=null,q=A.al(a,16,new A.pD(a,b),t.H),p=J.t(q),o=p.gk(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.f(A.L("Pattern matching error"))
return c.bu(s,l,m,n)},
qA(a,b){var s=t.S
return A.cE(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).P(0,new A.qB(a,b))},
tu(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
vH(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.l();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
wl(a,b,c){var s=a.a
if(!a.a_(b,new A.qs(s),t.y))return
A.ai(A.e0(s),new A.qt(s,b,a,c),t.P)},
wf(a,b,c,d,e){var s=c.a
c.a_(d,new A.pQ(e,s,a.a_(b,new A.pR(s,a,e),t.iU),c),t.P)},
wi(a,b){a.a_(b,new A.q5(a.a),t.P)},
wL(a,b){var s=a.length
return s===b.length&&A.cE(s,t.S).a9(0,new A.rr(a,b))},
tC(a,b,c,d,e){var s=b*c*4
return A.al(a,s,new A.pY(e,a,s,b,c,d),t.C)},
tN(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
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
wr(a,b){return A.cE(1e4,t.S).a9(0,new A.qL(a,b))},
h5(a,b,c){return a.a_(b,new A.q_(a,0,c),t.p)},
tD(a,b,c,d){return A.wh(a,new A.pZ(a,b,B.b.ag(-c,4),d))},
wh(a,b){var s=a.a
return A.al(s,144e4,new A.q0(s,b),t.p)},
b4:function b4(a,b,c){this.a=a
this.b=b
this.c=c},
jJ:function jJ(a){this.a=a},
qG:function qG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qH:function qH(a,b){this.a=a
this.b=b},
r1:function r1(a,b){this.a=a
this.b=b},
r0:function r0(a,b,c){this.a=a
this.b=b
this.c=c},
oi:function oi(a,b){this.a=a
this.b=b},
qF:function qF(a,b){this.a=a
this.b=b},
pD:function pD(a,b){this.a=a
this.b=b},
qB:function qB(a,b){this.a=a
this.b=b},
qs:function qs(a){this.a=a},
qt:function qt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qo:function qo(a,b,c){this.a=a
this.b=b
this.c=c},
qp:function qp(a,b){this.a=a
this.b=b},
qn:function qn(a,b,c){this.a=a
this.b=b
this.c=c},
qq:function qq(a){this.a=a},
qr:function qr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ql:function ql(a,b){this.a=a
this.b=b},
qm:function qm(a,b){this.a=a
this.b=b},
pR:function pR(a,b,c){this.a=a
this.b=b
this.c=c},
pS:function pS(a){this.a=a},
pP:function pP(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
pQ:function pQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pO:function pO(a,b){this.a=a
this.b=b},
q5:function q5(a){this.a=a},
rr:function rr(a,b){this.a=a
this.b=b},
pY:function pY(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
qL:function qL(a,b){this.a=a
this.b=b},
q_:function q_(a,b,c){this.a=a
this.b=b
this.c=c},
pZ:function pZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
q0:function q0(a,b){this.a=a
this.b=b},
Bm(a,b,c){return A.ai(A.au(a,b),new A.pV(c,a),t.p)},
pV:function pV(a,b){this.a=a
this.b=b},
pU:function pU(a,b,c){this.a=a
this.b=b
this.c=c},
pT:function pT(a,b,c){this.a=a
this.b=b
this.c=c},
y8(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
a.toString
s=t.j
s.a(a)
r=J.t(a)
q=r.gk(a)===3
p=d
o=d
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=d
if(!q)throw A.f(A.L("Pattern matching error"))
n.toString
r=B.c.A(A.an(n))
q=A.Z(t.S)
p.toString
m=J.u(s.a(p))
while(m.l()){l=m.gn()
l.toString
q.p(0,B.c.A(A.an(l)))}m=A.b([],t.nQ)
o.toString
k=J.u(s.a(o))
j=t.u
while(k.l()){i=k.gn()
h=A.b([],j)
i.toString
s.a(i)
g=J.t(i)
f=g.h(i,0)
f.toString
f=J.u(s.a(f))
while(f.l()){e=f.gn()
e.toString
h.push(A.an(e))}f=A.t5(g.h(i,1))
m.push(new A.fI(g.h(i,2)==null?d:A.yu(g.h(i,2)),f,h))}return new A.fa(r,q,m)},
Br(a,b,c){var s=A.b([],t.jY),r=t.S,q=t.gi,p=new A.li(s,A.x(r,t.X),new A.jq(A.x(r,q),A.Z(r),A.Z(r),A.Z(r),A.x(r,q),A.x(r,q))),o=A.x(r,t.db),n=A.ai(A.au(a,b),new A.q7(b,c,o,a,p),t.eu),m=n.a,l=A.B8(m,p,n.b?A.Al(a,b,m,s):A.Ax(m,s))
A.zq(a,new A.bm(l,b.b),o)
return l},
cs(a){return new A.O(B.az,null,null,null,B.f,a)},
AC(a,b){var s,r,q
try{r=A.t3(a,b,null)
return r}catch(q){r=A.aF(q)
if(r instanceof A.ac){s=r
throw A.f(A.cs(s.a))}else throw q}},
zn(d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Properties",d0="Font",d1="FPDF_GetSecurityHandlerRevision",d2="Resources",d3="Its lists hold locked text.",d4={},d5=d9.a,d6=d5,d7=A.h9(d6,e0),d8=e5.b
if(d8.a!==0&&!A.tJ(d6,e1,d7))throw A.f(A.cs("The page is drawn in another way than its instructions say."))
if(d8.P(0,new A.mK(d7)))throw A.f(B.aP)
l=A.B5(d6,e2,e1,d7,d8)
k=e3.h(0,e4)
k.toString
j=t.G
j.a(k)
i=t.N
h=t.X
s=A.bF(k,i,h)
if(d8.a!==0){g=s
f=J.a7(g)
f.af(g,"Thumb")
f.af(g,"PieceInfo")}g=A.x(i,h)
f=e1.c
e=f.h(0,"XObject")
if(e instanceof A.w)e=e2.h(0,e.a)
if(j.b(e))g.C(0,e)
d=A.ww(e3,k)
c=new A.mQ(e3,d)
b=c.$1(c9)
a=c.$1(d0)
a0=A.Au(e2,e1,d8)
a1=A.wA(e1,d8).bt(a0)
j=e6.c
j.e.m(0,e4,a1)
a2=!A.wo(e2,f)
f=A.Z(i)
for(a3=A.aA(d8,d8.r,A.h(d8).c),a4=e1.b,a5=a3.$ti.c;a3.l();){a6=a3.d
if(a6==null)a6=a5.a(a6)
if(a6>>>0!==a6||a6>=a4.length)return A.a(a4,a6)
a7=a4[a6].x
if(a7!=null){a6=a2&&!a1.v(0,a7)
a8=a7}else{a8=c8
a6=!1}if(a6)f.p(0,a8)}for(a3=A.aA(f,f.r,f.$ti.c),a4=a3.$ti.c,a5=j.b;a3.l();){a6=a3.d
a9=g.af(0,a6==null?a4.a(a6):a6)
if(a9 instanceof A.w)a5.p(0,a9.a)}for(a3=A.aA(a0,a0.r,A.h(a0).c),a4=a3.$ti.c,a5=j.c;a3.l();){a6=a3.d
b0=b.af(0,a6==null?a4.a(a6):a6)
if(b0 instanceof A.w)a5.p(0,b0.a)}b1=A.Ay(e1,d8)
for(a3=A.aA(b1,b1.r,A.h(b1).c),a4=a3.$ti.c,a5=j.d;a3.l();){a6=a3.d
b2=A.wu(d0,a.af(0,a6==null?a4.a(a6):a6))
if(b2!=null)a5.p(0,b2)}j.f.m(0,e4,A.tF(e1,d8))
d4.a=b1.a!==0
j.a.m(0,e4,A.Ar(e2,e1,d8))
b3=new A.dx($.dM())
j=e5.c
if(j.length===0)b3.p(0,l)
else{b4={}
b5=A.aS(d6,e0)
b3.p(0,B.o.ae(e1.d))
b3.p(0,l)
b3.p(0,B.o.ae(e1.e))
b4.a=0
for(a3=j.length,b6=0;b6<j.length;j.length===a3||(0,A.z)(j),++b6){a4=j[b6]
b7=a4.c
b8=a4.a
do a8="New"+b4.a++
while(g.u(a8))
g.m(0,a8,A.z4(e6,a4.b))
a4=J.t(b7)
a5=a4.gk(b7)===4
b9=c8
c0=c8
c1=c8
if(a5){c2=a4.h(b7,0)
b9=a4.h(b7,1)
c0=a4.h(b7,2)
c1=a4.h(b7,3)}else c2=c8
if(!a5)throw A.f(A.L("Pattern matching error"))
a4=b5.by(c2,b9,c0,c1)
a5=A.I(a4)
a6=a5.i("n(1)").a(new A.mL())
c3=b8==null||b8.z.length===0?c8:A.Ch(b8,b7,b5,new A.mM(b4,d4,a,e6))
c4=c3==null
c5=c4?c8:c3.b
if(c5==null)c5=""
a5=new A.V(a4,a6,a5.i("V<1,n>")).ao(0," ")
a4=c4?c8:c3.a
if(a4==null)a4=""
b3.p(0,B.o.ae(c5+"q "+a5+" cm /"+a8+" Do Q\n"+a4))}}J.d0(s,"Contents",e6.aY(0,A.x(i,h),b3.bi()))
if(j.length!==0||f.a!==0||a0.a!==0||b1.a!==0){f=d9.b
a3=t.a
a4=t.S
if(d5.j(d1,A.b([f],a3),a4)>=0&&!k.u(d2)||k.h(0,d2) instanceof A.w)if(d5.j(d1,A.b([f],a3),a4)>=0&&A.to(d))throw A.f(A.cs(d3))
for(k=[new A.v(d0,d4.a),new A.v(c9,a0.a!==0)],a5=k.length,b6=0;b6<a5;++b6){a6=k[b6]
c6=a6.a
if(a6.b&&d5.j(d1,A.b([f],a3),a4)>=0&&d.h(0,c6) instanceof A.w&&A.to(c.$1(c6)))throw A.f(A.cs(d3))}k=A.bF(d,i,h)
k.m(0,"XObject",g)
if(d4.a)k.m(0,d0,a)
if(a0.a!==0)k.m(0,c9,b)
J.d0(s,d2,k)}if(d8.a!==0)try{d8=A.aS(d6,e0)
r=A.b([],t.nk)
for(k=j.length,b6=0;b6<j.length;j.length===k||(0,A.z)(j),++b6){q=j[b6]
p=null
o=q
p=o.a
n=p
if(n!=null)J.b1(r,n)}A.Bf(e6.b,e3,d8,r,e4,s,e2,new A.mN(d6,e0,e5,e1))}catch(c7){r=A.aF(c7)
if(r instanceof A.ac){m=r
throw A.f(A.cs(m.a))}else throw c7}e6.b.m(0,e4,s)},
to(a){var s
A:{if(t.f.b(a)){s=a.gaN()
s=s.P(s,A.wD())
break A}if(t.j.b(a)){s=J.bB(a,A.wD())
break A}if(typeof a=="string"){s=B.h.d3(a,"(")||B.h.d3(a,"<")
break A}s=!1
break A}return s},
Ay(a,b){var s,r,q,p,o,n,m,l,k=A.Z(t.N)
for(s=A.aA(b,b.r,A.h(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o=r[p]
n=o.gcb()
m=null
p=!1
l=o.y
if(l!=null){m=l==null?A.ao(l):l
p=n.P(0,new A.ok(a))}if(p)k.p(0,m)}return k.a===0?k:k.bt(A.tF(a,b))},
vU(a,b){var s,r,q,p,o=A.Z(t.S)
for(s=A.aA(b,b.r,A.h(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o.C(0,r[p].gcb())}s=o.$ti
r=s.i("c3<1,bj>")
return new A.U(new A.c3(o,s.i("bj(1)").a(new A.od(a)),r),r.i("l(e.E)").a(new A.oe()),r.i("U<e.E>"))},
Ar(a,b,c){var s,r,q,p,o,n,m,l,k=t.N,j=A.Z(k)
for(s=A.vU(b,c),r=J.u(s.a),s=new A.bL(r,s.b,s.$ti.i("bL<1>")),q=b.a.a;s.l();){p=r.gn().b
if(B.a.gK(p).a===B.J){o=A.vC(a,b,B.a.gK(p)).h(0,"MCID")
if(typeof o=="string")j.p(0,o)
else j.C(0,A.Z(k))}else for(n=0;m=n+1,m<B.a.gK(p).d.length;n+=2){l=B.a.gK(p).d
if(!(n<l.length))return A.a(l,n)
l=l[n]
if(B.j.ac(A.a1(q,l.b,l.c))==="/MCID"){l=B.a.gK(p).d
if(!(m<l.length))return A.a(l,m)
m=l[m]
j.p(0,B.j.ac(A.a1(q,m.b,m.c)))}}}return j},
Au(a,b,c){var s,r,q,p,o,n,m,l=A.aX(A.vU(b,c),t.a7),k=new A.of(b),j=t.N,i=A.Z(j)
for(s=b.a.gb4(),r=s.length,q=0;q<s.length;s.length===r||(0,A.z)(s),++q){p=s[q]
if(!l.v(0,p)){o=k.$1(p)
if(o!=null)i.p(0,o)}}j=A.Z(j)
for(l=A.aA(l,l.r,A.h(l).c),s=l.$ti.c;l.l();){r=l.d
if(r==null)r=s.a(r)
if(A.w8(a,b,r)!=null){n=k.$1(r)
if(n!=null){r=!i.v(0,n)
m=n}else{m=null
r=!1}if(r)j.p(0,m)}}return j},
vC(a,b,c){var s,r,q,p=b.c.h(0,"Properties")
if(p instanceof A.w)p=a.h(0,p.a)
s=t.f
if(s.b(p)){r=p.h(0,B.h.aA(B.j.ac(A.a1(b.a.a,c.b,c.c)),1))
q=r instanceof A.w?a.h(0,r.a):r}else q=null
return s.b(q)?q:B.cD},
z4(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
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
m[k]=s[i]}p=new A.mp(e)
f=B.e.P(m,new A.mo())?a.aY(0,p.$1("/DeviceGray"),m):null
p=A.bF(p.$1("/DeviceRGB"),t.N,t.X)
if(f!=null)p.m(0,"SMask",f)
return a.aY(0,p,n)},
B5(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a9.a,a2=a9.b,a3=A.b([],t.hR),a4=t.S,a5=A.Z(a4),a6=A.Z(a4)
for(a4=A.rH(a9),s=a4.length,r=0;r<a4.length;a4.length===s||(0,A.z)(a4),++r){q={}
p=a4[r]
q.a=null
p=p.a
o=p[1]
q.a=p[3]
n=p[4]
m=p[0]
if(!b1.iK(o))continue
a6.C(0,o)
p=B.a.h(a2,J.d1(o)).gcb()
a5.C(0,p.ee(0,p.$ti.i("l(a_.E)").a(new A.pA(q))))
B.a.p(a3,new A.cp(m,n," "))}for(a4=b1.bt(a6),a4=A.aA(a4,a4.r,A.h(a4).c),s=t.s,p=a4.$ti.c,l=a1.a;a4.l();){k=a4.d
if(k==null)k=p.a(k)
if(k>>>0!==k||k>=a2.length)return A.a(a2,k)
j=a2[k]
i=j.a
h=i.a
g=i.b
a5.C(0,j.gcb())
f=A.b([],s)
if(h==="'")f.push("T*")
if(h==='"'&&g.length>=3){e=g.length
d=e-3
if(!(d>=0))return A.a(g,d)
d=g[d]
d=B.j.ac(A.a1(l,d.b,d.c))
e=g.length
c=e-2
if(!(c>=0))return A.a(g,c)
c=g[c]
f.push(d+" Tw "+B.j.ac(A.a1(l,c.b,c.c))+" Tc T*")}if(j.b&&j.f)f.push(A.B3(a7,b0,a2,k))
B.a.p(a3,new A.cp(i.d,i.c," "+B.a.ao(f," ")+" "))}for(a4=A.aA(a5,a5.r,a5.$ti.c),s=a4.$ti.c;a4.l();){p=a4.d
if(p==null)p=s.a(p)
k=a1.gb4()
if(p>>>0!==p||p>=k.length)return A.a(k,p)
b=A.w8(a8,a9,k[p])
if(b!=null)B.a.p(a3,b)}B.a.a7(a3,new A.pB())
a=new A.dx($.dM())
for(a4=a3.length,a0=0,r=0;r<a3.length;a3.length===a4||(0,A.z)(a3),++r,a0=m){s=a3[r]
m=s.a
a.p(0,A.a1(l,a0,s.b))
a.p(0,B.o.ae(s.c))}a.p(0,A.a1(l,a0,null))
return a.bi()},
B3(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.f(B.bJ)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.ha(a,b[a0])
d=J.t(r)
s=d.gk(r)===6
q=g
p=g
o=g
if(s){n=d.h(r,0)
q=d.h(r,1)
p=d.h(r,4)
o=d.h(r,5)}else n=g
if(!s)throw A.f(A.L(f))
if(!(e>=0&&e<b.length))return A.a(b,e)
m=A.ha(a,b[e])
d=J.t(m)
s=d.gk(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.f(A.L(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.qu(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.qu(a,b[e])
if(typeof n!=="number")return n.a2()
if(typeof q!=="number")return q.a2()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.f(A.cs("The text has no size."))
if(typeof l!=="number")return l.aB()
if(typeof p!=="number")return A.B(p)
if(typeof k!=="number")return k.aB()
if(typeof o!=="number")return A.B(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.aD(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
w8(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(c.a!=="BDC"||c.b.length<2)return null
s=b.a
r=B.a.gK(c.b)
if(A.wt(s,c))return new A.cp(r.c,r.b,"<<>>")
if(r.a===B.J){q=A.vC(a,b,r)
if(!B.bh.P(0,new A.pz(q)))return null
p=q.h(0,"MCID")
o=typeof p=="string"?"<</MCID "+p+">>":"<<>>"
return new A.cp(r.c,r.b,o)}o=A.b([],t.s)
for(n=r.d,m=s.a,l=0;k=l+1,j=n.length,k<j;l+=2){if(!(l<j))return A.a(n,l)
j=n[l]
if(!B.bh.v(0,B.j.ac(A.a1(m,j.b,j.c)))){if(!(l<n.length))return A.a(n,l)
j=n[l]
j=B.j.ac(A.a1(m,j.b,j.c))
if(!(k<n.length))return A.a(n,k)
k=n[k]
o.push(j+" "+B.j.ac(A.a1(m,k.b,k.c)))}}if(o.length===(j/2|0))return null
return new A.cp(r.c,r.b,"<<"+B.a.ao(o," ")+">>")},
Ax(a,b){var s,r,q,p,o=a.b,n=new A.a8(o,A.h(o).i("a8<1>")).W(0,B.ag)+1
o=A.b([],t.gY)
for(s=A.a6(b,0,t.du),r=J.u(s.a),q=s.b,s=new A.C(r,q,A.h(s).i("C<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.N())
o.push(new A.ee(p.b.a,"/FlateDecode",n+p.a))}return o},
Al(a,b,c,d){return A.ai(A.au(a,b),new A.ob(a,d,c),t.jZ)},
z8(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.j.ac(m)},
B8(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.x(a0,a0)
for(s=t.jT,r=A.a6(a4,0,s),q=J.u(r.a),p=r.b,r=new A.C(q,p,A.h(r).i("C<1>"));r.l();){o=r.c
o=o>=0?new A.v(p+o,q.gn()):A.r(A.N())
a1.m(0,-o.a-1,o.b.c)}r=t.X
q=A.x(a0,r)
for(p=a3.b,p=new A.aH(p,A.h(p).i("aH<1,2>")).gq(0);p.l();){o=p.d
q.m(0,o.a,A.iJ(o.b,a1))}p=t.G
o=A.x(a0,p)
for(s=A.a6(a4,0,s),n=J.u(s.a),m=s.b,s=new A.C(n,m,A.h(s).i("C<1>")),l=a3.a,k=t.N;s.l();){j=s.c
j=j>=0?new A.v(m+j,n.gn()):A.r(A.N())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.iJ(l[i].b,a1)
j.toString
p.a(j)
g=A.db(k,r)
g.C(0,j)
g.m(0,"Filter",h.b)
g.m(0,"Length",""+h.a.length)
o.m(0,h.c,g)}a1=A.x(a0,t._)
f=new A.c5(a1)
e=A.Z(a0)
a0=a2.d
a0===$&&A.i()
d=[a0]
for(s=t.j,r=t.f,p=a2.b,n=a2.a;m=d.length,m!==0;){if(0>=m)return A.a(d,-1)
c=d.pop()
if(r.b(c))B.a.C(d,c.gaN())
else if(s.b(c))B.a.C(d,c)
else if(c instanceof A.w&&e.p(0,c.a)){b=c.a
m=o.h(0,b)
if(m==null)if(q.u(b))m=q.h(0,b)
else if(p.u(b)){m=p.h(0,b)
m.toString
m=new A.a4(n,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null
d.push(m)}}for(s=new A.a0(p,p.r,p.e,A.h(p).i("a0<1>")),r=a2.c,m=t.h;s.l();){l=s.d
if(!e.v(0,l))continue
if(q.u(l))f.aY(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.m(0,l,A.b([A.a1(n,k,j)],m))}}for(a1=J.u(a4);a1.l();){s=a1.gn()
b=s.c
a=s.a
if(e.v(0,b))f.bq(0,b,o.h(0,b),a)}return f.aU(a0)},
zD(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.S,a0=A.Z(a)
for(s=A.a6(A.h9(a1,a2),0,a),r=J.u(s.a),q=s.b,s=new A.C(r,q,A.h(s).i("C<1>")),p=a3.b;s.l();){o=s.c
o=o>=0?new A.v(q+o,r.gn()):A.r(A.N())
if(p.v(0,o.a))a0.p(0,o.b)}n=A.aS(a1,a2).gjn()
s=t.cR
r=A.b([],s)
for(q=t.a,m=0;m<a1.j("FPDFPage_CountObjects",A.b([a2],q),a);++m){l=a1.j("FPDFPage_GetObject",A.b([a2,m],q),a)
p=a0.v(0,l)
if(!p){p=a1.j("FPDFPageObj_GetType",A.b([l],q),a)
r.push(new A.cR(A.bA(a1,l),p))}}for(a=a3.c,a0=a.length,q=t.u,k=0;k<a.length;a.length===a0||(0,A.z)(a),++k){p=a[k]
j=p.c
i=p.a
p=A.b([],s)
o=J.t(j)
h=n.$4(o.h(j,0),o.h(j,1),o.h(j,2),o.h(j,3))
o=J.t(h)
if(o.gk(h)===6){g=o.h(h,0)
f=o.h(h,1)
e=o.h(h,2)
d=o.h(h,3)
c=o.h(h,4)
b=o.h(h,5)
p.push(new A.cR(A.b([c+Math.min(g,0)+Math.min(e,0),b+Math.min(f,0)+Math.min(d,0),c+Math.max(g,0)+Math.max(e,0),b+Math.max(f,0)+Math.max(d,0)],q),3))}if(i!=null)for(m=0;m<B.c.aR(A.vv(i).length/255);++m)p.push(new A.cR(null,1))
B.a.C(r,p)}return r},
zq(a,b,c){return A.ai(A.au(a,b),new A.n5(c,a),t.o)},
Bq(a,b,c,d,e,f){return A.ai(A.au(a,b),new A.q4(c,a,d,e,f),t.C)},
fa:function fa(a,b,c){this.a=a
this.b=b
this.c=c},
q7:function q7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
q6:function q6(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
li:function li(a,b,c){this.a=a
this.b=b
this.c=c},
mK:function mK(a){this.a=a},
mQ:function mQ(a,b){this.a=a
this.b=b},
mL:function mL(){},
mM:function mM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mN:function mN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ok:function ok(a){this.a=a},
od:function od(a){this.a=a},
oe:function oe(){},
of:function of(a){this.a=a},
mp:function mp(a){this.a=a},
mo:function mo(){},
pA:function pA(a){this.a=a},
pB:function pB(){},
pz:function pz(a){this.a=a},
ob:function ob(a,b,c){this.a=a
this.b=b
this.c=c},
oa:function oa(a,b){this.a=a
this.b=b},
o8:function o8(a,b){this.a=a
this.b=b},
o9:function o9(a,b){this.a=a
this.b=b},
n5:function n5(a,b){this.a=a
this.b=b},
n4:function n4(a,b){this.a=a
this.b=b},
n3:function n3(a,b){this.a=a
this.b=b},
n2:function n2(a,b){this.a=a
this.b=b},
q4:function q4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
q2:function q2(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
q3:function q3(a){this.a=a},
q1:function q1(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bH:function bH(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
h9(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.dM.v(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
bA(a,b){return A.al(a,16,new A.pE(a,b),t.H)},
ha(a,b){return A.al(a,24,new A.r_(a,b),t.H)},
qu(a,b){return A.al(a,4,new A.qv(a,b),t.i)},
Cg(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="FPDFPageObj_GetType"
if(a1.a===0||!A.tJ(a,a2,a0))return a1
s=A.rH(a2)
r=t.S
q=A.Z(r)
for(p=s.length,o=0;o<s.length;s.length===p||(0,A.z)(s),++o)q.C(0,s[o].a[1])
p=A.Z(r)
for(n=A.aA(a1,a1.r,A.h(a1).c),m=n.$ti.c;n.l();){l=n.d
if(l==null)l=m.a(l)
if(l>=0&&l<a0.length)p.p(0,l)}for(n=s.length,o=0;o<s.length;s.length===n||(0,A.z)(s),++o){m=s[o].a
if(J.bB(m[1],a1.gaS(a1)))p.C(0,m[1])}k=A.aS(a,b)
n=A.b([],t.t)
for(m=A.a6(a0,0,r),l=J.u(m.a),j=m.b,m=new A.C(l,j,A.h(m).i("C<1>")),i=t.a;m.l();){h=m.c
h=h>=0?new A.v(j+h,l.gn()):A.r(A.N())
g=h.a
f=h.b
if(!p.v(0,g)&&!q.v(0,g)&&a.j(c,A.b([f],i),r)===1)if(A.iC(a,k,f)===B.a6)n.push(g)}if(n.length===0){r=A.aX(a1,r)
r.C(0,p)
return r}m=A.aX(a1,r)
m.C(0,p)
l=A.Z(r)
for(j=A.aA(p,p.r,p.$ti.c),h=j.$ti.c;j.l();){e=j.d
if(e==null)e=h.a(e)
if(!q.v(0,e)){if(e>>>0!==e||e>=a0.length)return A.a(a0,e)
d=a.j(c,A.b([a0[e]],i),r)!==1}else d=!1
if(d)l.p(0,e)}m.C(0,A.B0(a,a0,n,l))
m.C(0,A.zs(a,b,k,a0,n,p,q))
return m},
B0(a,b,c,d){var s,r,q,p=A.b([],t.b)
for(s=A.aA(d,d.r,A.h(d).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(q>>>0!==q||q>=b.length)return A.a(b,q)
p.push(A.bA(a,b[q]))}s=A.I(c)
return new A.U(c,s.i("l(1)").a(new A.po(a,b,p)),s.i("U<1>"))},
zs(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null
if(!a7.P(0,new A.na(a2,a5)))return B.R
s=A.tr(a2,a3,a4)
r=A.hR(a6,A.I(a6).c)
q=r.gaS(r)
r=t.T
p=A.b([],r)
o=A.b([],r)
for(r=t.S,n=A.a6(a5,0,r),m=J.u(n.a),l=n.b,n=new A.C(m,l,A.h(n).i("C<1>")),k=s==null,j=t.a;n.l();){i=n.c
i=i>=0?new A.v(l+i,m.gn()):A.r(A.N())
h=i.a
g=i.b
if(a2.j("FPDFPageObj_GetType",A.b([g],j),r)!==1)f=a1
else if(q.$1(h))f=o
else{i=a7.v(0,h)||a8.v(0,h)||A.iC(a2,a4,g)===B.af?p:a1
f=i}if(f!=null)B.a.p(f,A.iB(a2,a4,h,g,k?a1:s.h(0,g),!0))}e=A.iI(p,A.w1(a2,a3,a4))
d=new A.nd(e)
c=A.v6(o,d.$1(new A.nb(a7)))
if(k||e==null)b=a1
else{n=A.b([],t.bz)
for(m=d.$1(new A.nc(a7)),l=m.length,a=0;a<m.length;m.length===l||(0,A.z)(m),++a)n.push(c.fC(m[a]))
b=n}if(b==null||B.a.v(b,a1))throw A.f(B.bL)
r=A.Z(r)
for(n=b.length,a=0;a<b.length;b.length===n||(0,A.z)(b),++a){a0=b[a]
if(a0!=null)r.C(0,a0)}return r},
C2(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="FPDFPageObj_GetType",a=A.aS(a2,a3),a0=A.h9(a2,a3),a1=A.tr(a2,a3,a)
if(a1==null)throw A.f(B.e9)
s=t.S
r=A.Z(s)
for(q=A.rH(a5),p=q.length,o=0;o<q.length;q.length===p||(0,A.z)(q),++o)r.C(0,q[o].a[1])
n=A.b([],t.T)
m=A.b([],t.cI)
q=t.b
l=A.b([],q)
k=A.b([],q)
for(q=A.a6(a0,0,s),p=J.u(q.a),j=q.b,q=new A.C(p,j,A.h(q).i("C<1>")),i=t.a;q.l();){h=q.c
h=h>=0?new A.v(j+h,p.gn()):A.r(A.N())
g=h.a
f=h.b
if(a2.j(b,A.b([f],i),s)!==1){if(r.v(0,g))continue
e=A.dJ(a,A.bA(a2,f))
if(e!=null)B.a.p(a4.v(0,g)?l:k,e)}else if(r.v(0,g)||A.iC(a2,a,f)!==B.a6)if(a4.v(0,g))B.a.p(n,A.iB(a2,a,g,f,a1.h(0,f),!0))
else{h=a1.h(0,f)
B.a.p(m,h==null?B.aq:h)}}a1.aa(0,new A.rs(A.hR(a0,A.I(a0).c),a2,m))
for(d=0;d<a2.j("FPDFPage_CountObjects",A.b([a3],i),s);++d){f=a2.j("FPDFPage_GetObject",A.b([a3,d],i),s)
if(a2.j(b,A.b([f],i),s)!==5)continue
c=A.dJ(a,A.bA(a2,f))
if(c!=null)B.a.p(k,c)}return A.yl(l,n,k,m)},
tJ(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cE(r,t.S).a9(0,new A.qM(b,a,c))},
vG(a,b,c){return B.a.P(c,new A.nX(a,b,b.gbv()*b.gbg()))},
BY(a,b,c){return A.ai(A.au(a,b),new A.rl(c,b,a),t.G)},
B9(d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Pattern matching error",d0=A.x(t.S,t.G)
for(s=A.rH(d4),r=s.length,q=t.N,p=t.X,o=d2.d-d2.b,n=(d2.e&1)===0,m=d2.c-d2.a,l=0;l<s.length;s.length===r||(0,A.z)(s),++l){k=s[l].a
j=k[1]
i=k[2]
k=J.a7(j)
h=A.bA(d1,B.a.h(d3,k.gM(j)))
g=A.dJ(d2,h)
if(g==null)continue
f=A.ha(d1,B.a.h(d3,k.gM(j)))
e=J.t(f)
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
if(!d)throw A.f(A.L(c9))
a3=d2.aM(a0,a1)
a4=a3.a
a5=a3.b
if(typeof a0!=="number")return a0.N()
if(typeof a2!=="number")return A.B(a2)
if(typeof a1!=="number")return a1.N()
if(typeof c!=="number")return A.B(c)
a6=d2.aM(a0+a2,a1+c)
a7=a6.a
if(typeof b!=="number")return A.B(b)
if(typeof a!=="number")return A.B(a)
a8=d2.aM(a0+b,a1+a)
a9=a8.b
e=J.t(h)
d=e.gk(h)===4
b0=c8
b1=c8
b2=c8
if(d){b3=e.h(h,0)
b0=e.h(h,1)
b1=e.h(h,2)
b2=e.h(h,3)}else b3=c8
if(!d)throw A.f(A.L(c9))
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
if(!d)throw A.f(A.L(c9))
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
if(!d)throw A.f(A.L(c9))
e=n?m:o
if(typeof c3!=="number")return c3.aB()
if(typeof b9!=="number")return b9.al()
c4=!1
if(b9>c3-e){e=n?o:m
if(typeof c0!=="number")return c0.aB()
if(typeof b6!=="number")return b6.al()
if(b6>c0-e){if(typeof b7!=="number")return A.B(b7)
if(typeof c1!=="number")return A.B(c1)
e=n?m:o
if(b9+b7<c3+c1+e){if(typeof b8!=="number")return A.B(b8)
if(typeof c2!=="number")return A.B(c2)
e=n?o:m
if(b6+b8<c0+c2+e){e=b4.d
e=e>=0.1&&e<2000}else e=c4}else e=c4
c4=e}}c5=c4&&a7>a4&&a9<a5&&Math.abs(a6.b-a5)<0.01*(a7-a4)&&Math.abs(a8.a-a4)<0.01*(a5-a9)
k=k.gM(j)
e=b4.a
d=b4.x
c6=b4.y
c7=c5?b5:g
d0.m(0,k,A.ah(["ids",j,"text",e,"isRightToLeft",d,"isRightAligned",c6,"box",c7,"area",g,"baseline",b4.c,"isLevel",c5,"size",b4.d,"color",b4.e,"isBold",b4.r,"isItalic",b4.w,"family",b4.f],q,p))}return d0},
zA(a,b,c){var s,r,q=null,p=null,o=A.wH(a,b)
q=o.a
p=o.b
if(J.aa(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.t3(q,J.Y(p,c),null)
return s}catch(r){if(A.aF(r) instanceof A.ac)return null
else throw r}},
dJ(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.t(b),f=g.gk(b)===4,e=i,d=i,c=i
if(f){s=g.h(b,0)
e=g.h(b,1)
d=g.h(b,2)
c=g.h(b,3)}else s=i
if(!f)throw A.f(A.L(h))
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
if(!f)throw A.f(A.L(h))
m=Math.max(A.aQ(n),0)
l=Math.max(A.aQ(q),0)
if(typeof n!=="number")return n.N()
if(typeof p!=="number")return A.B(p)
k=Math.min(n+p,a.gbv())
if(typeof q!=="number")return q.N()
if(typeof o!=="number")return A.B(o)
j=Math.min(q+o,a.gbg())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
Ak(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=A.b([],t.T)
for(s=t.S,r=A.a6(d,0,s),q=J.u(r.a),p=r.b,r=new A.C(q,p,A.h(r).i("C<1>")),o=t.a,n=e.b;r.l();){m=r.c
m=m>=0?new A.v(p+m,q.gn()):A.r(A.N())
l=m.a
k=m.b
if(a.j("FPDFPageObj_GetType",A.b([k],o),s)===1){if(!(l>=0&&l<n.length))return A.a(n,l)
m=!n[l].r}else m=!1
if(m)if(A.iC(a,c,k)===B.af)j.push(A.iB(a,c,l,k,f.h(0,k),!1))}return A.iI(j,A.w1(a,b,c))},
w1(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3="Pattern matching error",b4=A.b([],t.kd),b5=t.a,b6=t.S,b7=t.H,b8=t.y,b9=1e5,c0=0
for(;;){if(!(c0<c1.j("FPDFPage_CountObjects",A.b([c2],b5),b6)&&b9>0))break
A:{s=c1.j("FPDFPage_GetObject",A.b([c2,c0],b5),b6)
if(c1.j("FPDFPageObj_GetType",A.b([s],b5),b6)!==2)break A;--b9
r=A.bA(c1,s)
q=J.t(r)
p=q.gk(r)===4
o=b2
n=b2
m=b2
if(p){l=q.h(r,0)
o=q.h(r,1)
n=q.h(r,2)
m=q.h(r,3)}else l=b2
if(!p)throw A.f(A.L(b3))
if(typeof n!=="number")return n.aB()
if(typeof l!=="number")return A.B(l)
k=n-l
if(typeof m!=="number")return m.aB()
if(typeof o!=="number")return A.B(o)
j=m-o
if(Math.max(k,j)<4)break A
i=new A.oT(c3,b4)
if(k<=3){q=(l+n)/2
i.$5$isLine(q,o,q,m,!0)
break A}else if(j<=3){q=(o+m)/2
i.$5$isLine(l,q,n,q,!0)
break A}h=A.al(c1,8,new A.oU(c1,s),b8)
g=A.ha(c1,s)
q=J.t(g)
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
if(!p)throw A.f(A.L(b3))
a0=Math.min(b9,c1.j("FPDFPath_CountSegments",A.b([s],b5),b6))
b9-=a0
for(a1=b2,a2=a1,a3=0;a3<a0;++a3,a1=a9,a2=a8){a4=c1.j("FPDFPath_GetPathSegment",A.b([s,a3],b5),b6)
a5=A.al(c1,8,new A.oV(c1,a4),b7)
q=J.t(a5)
p=q.gk(a5)===2
if(p){a6=q.h(a5,0)
a7=q.h(a5,1)}else{a7=b2
a6=a7}if(!p)throw A.f(A.L(b3))
if(typeof a!=="number")return a.a2()
if(typeof a6!=="number")return A.B(a6)
if(typeof e!=="number")return e.a2()
if(typeof a7!=="number")return A.B(a7)
if(typeof c!=="number")return A.B(c)
a8=a*a6+e*a7+c
if(typeof f!=="number")return f.a2()
if(typeof d!=="number")return d.a2()
if(typeof b!=="number")return A.B(b)
a9=f*a6+d*a7+b
if(a2!=null&&a1!=null&&c1.j("FPDFPathSegment_GetType",A.b([a4],b5),b6)===0){b0=Math.abs(a8-a2)
b1=Math.abs(a9-a1)
if(Math.min(b0,b1)<0.5&&Math.max(b0,b1)>=4)i.$5$isLine(a2,a1,a8,a9,h)}}}++c0}return b4},
zF(a,b,c,d){var s,r,q,p,o,n,m,l="FPDFTextObj_GetTextRenderMode",k=A.hR(c,A.I(c).c),j=A.b([],t.T)
for(s=t.S,r=A.a6(c,0,s),q=J.u(r.a),p=r.b,r=new A.C(q,p,A.h(r).i("C<1>")),o=t.a;r.l();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.r(A.N())
m=n.b
if(a.j("FPDFPageObj_GetType",A.b([m],o),s)===1&&a.j(l,A.b([m],o),s)===7)j.push(A.iB(a,b,n.a,m,d.h(0,m),!0))}for(r=d.gaI(),r=r.gq(r);r.l();){q=r.gn()
m=q.a
d=q.b
if(!k.v(0,m))if(B.bg.v(0,a.j(l,A.b([m],o),s))||A.n8(a,m)>>>24===0||J.hc(d,new A.nM(b)))j.push(A.Az(m,d))}return j},
A0(a,b){return B.bg.v(0,a.j("FPDFTextObj_GetTextRenderMode",A.b([b],t.a),t.S))||A.n8(a,b)>>>24===0},
Az(a,b){var s,r,q,p,o,n,m=J.a7(b),l=m.gM(b),k=l.c,j=l.d,i=m.gK(b).c-k,h=m.gK(b).d-j
if(i<0){i=-i
h=-h}s=A.b([],t.b)
for(m=m.gq(b);m.l();)s.push(m.gn().e)
m=t.lg
r=t.nE
q=new A.V(s,m.a(new A.ol()),r).W(0,B.r)
p=new A.V(s,m.a(new A.om()),r).W(0,B.r)
o=new A.V(s,m.a(new A.on()),r).W(0,B.n)-q
n=new A.V(s,m.a(new A.oo()),r).W(0,B.n)-p
r=Math.atan2(h,i)
m=i>=Math.abs(h)?n:o
s=o>0&&n>0?A.b([q,p,o,n],t.u):null
return A.v0(r,s,0,a,!1,b,new A.dF("plain",!1,!1),m,k,j)},
iC(a,b,c){var s,r,q,p,o,n,m,l,k=null,j=a.j("FPDFTextObj_GetTextRenderMode",A.b([c],t.a),t.S)
if(j!==3)s=j===0&&A.n8(a,c)>>>24===0
else s=!0
if(s)return B.a6
if(j>3)return B.er
r=A.ha(a,c)
s=J.t(r)
q=s.gk(r)===6
p=k
o=k
n=k
if(q){m=s.h(r,0)
p=s.h(r,1)
o=s.h(r,2)
n=s.h(r,3)}else m=k
if(!q)throw A.f(A.L("Pattern matching error"))
if(!(Math.sqrt(m*m+p*p)>0&&Math.abs(A.qu(a,c))*Math.sqrt(o*o+n*n)>0.5))return B.a6
l=A.bA(a,c)
s=J.t(l)
return s.h(l,2)<=s.h(l,0)||s.h(l,3)<=s.h(l,1)||A.dJ(b,l)!=null?B.af:B.a6},
iB(b7,b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="Pattern matching error",a9=A.ha(b7,c0),b0=J.t(a9),b1=b0.gk(a9)===6,b2=a7,b3=a7,b4=a7,b5=a7,b6=a7
if(b1){s=b0.h(a9,0)
b2=b0.h(a9,1)
b3=b0.h(a9,2)
b4=b0.h(a9,3)
b5=b0.h(a9,4)
b6=b0.h(a9,5)}else s=a7
if(!b1)throw A.f(A.L(a8))
r=A.qu(b7,c0)
q=b8.aM(b5,b6)
p=q.a
o=q.b
if(typeof b5!=="number")return b5.N()
if(typeof s!=="number")return A.B(s)
if(typeof b6!=="number")return b6.N()
if(typeof b2!=="number")return A.B(b2)
n=b8.aM(b5+s,b6+b2)
if(typeof b3!=="number")return A.B(b3)
if(typeof b4!=="number")return A.B(b4)
m=b8.aM(b5+b3,b6+b4)
l=r<0?-1:1
k=A.bA(b7,c0)
b0=J.t(k)
b1=b0.gk(k)===4
j=a7
i=a7
h=a7
if(b1){g=b0.h(k,0)
j=b0.h(k,1)
i=b0.h(k,2)
h=b0.h(k,3)}else g=a7
if(!b1)throw A.f(A.L(a8))
b0=t.a
b1=t.S
f=b7.j("FPDFTextObj_GetFont",A.b([c0],b0),b1)
e=A.zG(b7,f)
d=n.b-o
c=n.a-p
b=Math.atan2(d*l,c*l)
a=m.b-o
a0=m.a-p
a1=Math.sqrt(a0*a0+a*a)
if(!c2)a2=A.dJ(b8,k)
else{if(typeof i!=="number")return i.al()
if(typeof g!=="number")return A.B(g)
if(i>g){if(typeof h!=="number")return h.al()
if(typeof j!=="number")return A.B(j)
a2=h>j}else a2=!1
a2=a2?b8.bu(g,j,i,h):a7}a3=$.xe()
if(!a3.b.test(e))a3=c1==null?B.aq:c1
else{a3=A.b([],t.k5)
a4=J.u(c1==null?B.aq:c1)
while(a4.l()){a5=a4.gn()
a6=a5.a
a3.push(a6>32&&a6<256?new A.ay(0,a5.b,a5.c,a5.d,a5.e,a5.f):a5)}}return A.v0(b,a2,A.n8(b7,c0),b9,c*a-d*a0>0,a3,A.An(b7,f,e,b7.j("FPDFTextObj_GetTextRenderMode",A.b([c0],b0),b1)===2),Math.abs(r)*a1,p,o)},
n8(a,b){return A.al(a,16,new A.n9(a,b),t.S)},
zG(a,b){var s=b===0?0:a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],t.a),t.S)
if(s<=1)return""
return A.al(a,s,new A.nN(a,b,s),t.N)},
An(a,b,c,d){var s,r,q,p
if(b===0)return new A.dF("plain",d,!1)
s=new A.oc(a.j("FPDFFont_GetFlags",A.b([b],t.a),t.S))
r=B.h.v(c,A.ae("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe",!0,!1,!1))
q=d||s.$1(262144)||B.h.v(c,A.ae("bold|black|heavy",!0,!1,!1))
p=s.$1(64)||B.h.v(c,A.ae("italic|oblique",!0,!1,!1))
if(s.$1(1)||B.h.v(c,A.ae("mono|courier|consolas|menlo",!0,!1,!1)))s="fixed"
else{if(!r)s=s.$1(2)||B.h.v(c,A.ae("serif|times|georgia|garamond|cambria|palatino|roman|bookman",!0,!1,!1))
else s=!1
s=s?"serif":"plain"}return new A.dF(s,q,p)},
tr(a,b,c){var s,r,q,p=t.a,o=t.S,n=a.j("FPDFText_LoadPage",A.b([b],p),o)
if(J.G(n,0))return B.cC
s=A.x(o,t.ov)
try{q={}
r=a.j("FPDFText_CountChars",A.b([A.m(n)],p),o)
o=r
if(typeof o!=="number")return o.al()
if(o>2e5)return null
q.a=!1
q.b=0
A.al(a,48,new A.o7(q,r,a,n,c,s),t.P)}finally{a.j("FPDFText_ClosePage",A.b([A.m(n)],p),t.n)}return s},
pE:function pE(a,b){this.a=a
this.b=b},
r_:function r_(a,b){this.a=a
this.b=b},
qv:function qv(a,b){this.a=a
this.b=b},
po:function po(a,b,c){this.a=a
this.b=b
this.c=c},
pn:function pn(a,b){this.a=a
this.b=b},
na:function na(a,b){this.a=a
this.b=b},
nd:function nd(a){this.a=a},
nb:function nb(a){this.a=a},
nc:function nc(a){this.a=a},
rs:function rs(a,b,c){this.a=a
this.b=b
this.c=c},
qM:function qM(a,b,c){this.a=a
this.b=b
this.c=c},
nX:function nX(a,b,c){this.a=a
this.b=b
this.c=c},
rl:function rl(a,b,c){this.a=a
this.b=b
this.c=c},
rk:function rk(a,b){this.a=a
this.b=b},
ri:function ri(a,b){this.a=a
this.b=b},
rj:function rj(){},
oT:function oT(a,b){this.a=a
this.b=b},
oU:function oU(a,b){this.a=a
this.b=b},
oS:function oS(){},
oV:function oV(a,b){this.a=a
this.b=b},
nM:function nM(a){this.a=a},
ol:function ol(){},
om:function om(){},
on:function on(){},
oo:function oo(){},
fU:function fU(a,b){this.a=a
this.b=b},
n9:function n9(a,b){this.a=a
this.b=b},
nN:function nN(a,b,c){this.a=a
this.b=b
this.c=c},
oc:function oc(a){this.a=a},
o7:function o7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
wu(a,b){var s,r,q,p,o,n="ToUnicode"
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
tF(a,b){var s,r,q,p,o=A.Z(t.N)
for(s=A.a6(a.b,0,t.bJ),r=J.u(s.a),q=s.b,s=new A.C(r,q,A.h(s).i("C<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.N())
if(!b.v(0,p.a)){p=p.b.y
if(p!=null)o.p(0,p)}}return o},
wA(a,b){var s,r,q,p,o,n,m,l=A.Z(t.N)
for(s=A.a6(a.b,0,t.bJ),r=J.u(s.a),q=s.b,s=new A.C(r,q,A.h(s).i("C<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.N())
if(!b.v(0,p.a)){p=p.b.x
if(p!=null)l.p(0,p)}}for(s=a.a,r=s.gb4(),q=r.length,p=t.v,s=s.a,o=0;o<r.length;r.length===q||(0,A.z)(r),++o){n=r[o]
m=n.b
if(n.a==="BDC"){n=A.jj(m,p)
n=(n==null?null:n.a)===B.J}else n=!1
if(n){n=B.a.gK(m)
l.p(0,B.h.aA(B.j.ac(A.a1(s,n.b,n.c)),1))}}return l},
BZ(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=a.a
if(new A.aI(j,A.h(j).i("aI<2>")).P(0,new A.rn()))A.AJ(j,e,c,b)
for(j=[new A.v("XObject",a.b),new A.v("Properties",a.c),new A.v("Font",a.d)],s=j.length,r=a.e,q=a.f,p=0;p<s;++p){o=j[p]
n=o.a
m=o.b
if(m.gJ(m))continue
for(o=m.bt(A.AX(n,m,n==="Font"?q:r,e,d,b)),l=A.h(o),k=new A.cm(o,o.r,l.i("cm<1>")),k.c=o.e,l=l.c;k.l();){o=k.d
b.m(0,o==null?l.a(o):o,null)}}},
AJ(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a6.d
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
p=A.Z(a4)
o=A.Z(a4)
a4=t.i5
n=A.b([new A.dE(-1,a3,r.h(0,"K"))],a4)
for(m=t.j,l=a6.b,k=a6.a;j=n.length,j!==0;){i={}
i.a=null
if(0>=j)return A.a(n,-1)
h=n.pop()
g=h.c
f=h.b
i.a=h.a
e=new A.oK(i,a5,q,p)
if(typeof g=="string"){e.$2(f,g)
continue}j=g instanceof A.w
if(j&&!o.p(0,g.a))continue
if(j){d=g.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a4(k,d)
d.t()
d.t()
d.t()
d=d.V()
c=d}else c=a3}else c=g
if(m.b(c)){j=A.b([],a4)
for(d=J.u(c);d.l();){b=d.gn()
j.push(new A.dE(i.a,f,b))}B.a.C(n,j)}else if(s.b(c))if(c.u("MCID")){j=c.h(0,"Pg")
if(j==null)j=f
d=c.h(0,"MCID")
if(d instanceof A.w){d=d.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a4(k,d)
d.t()
d.t()
d.t()
d=d.V()}else d=a3}e.$2(j,d)}else if(c.u("K")){j=j?g.a:a3
B.a.p(q,new A.fF(i.a,j,c))
j=c.h(0,"K")
d=c.h(0,"Pg")
if(d==null)d=f
B.a.p(n,new A.dE(q.length-1,d,j))}}for(a4=A.aA(p,p.r,p.$ti.c),s=t.G,m=t.N,l=t.X,k=a7.b,j=a4.$ti.c,d=a7.a;a4.l();){a=a4.d
if(a==null)a=j.a(a)
if(a>>>0!==a||a>=q.length)return A.a(q,a)
a0=q[a]
a1=a0.b
if(!B.be.P(0,a0.c.gbs()))continue
if(a1==null)throw A.f(B.e6)
if(k.u(a1)){a=k.h(0,a1)
a.toString
a=new A.a4(d,a)
a.t()
a.t()
a.t()
a=a.V()}else a=a3
a.toString
s.a(a)
a2=A.db(m,l)
a2.C(0,a)
a2.cc(0,new A.oJ())
a8.m(0,a1,a2)}},
AX(c9,d0,d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=new A.pg(d4,d2),c3=t.S,c4=A.Z(c3),c5=A.aX(d3,c3),c6=A.Z(c3),c7=new A.pd(new A.ph(),A.x(c3,t.dV),c9,new A.pc(c2),d0,A.x(c3,t.y),d2),c8=A.x(c3,t.X)
c3=t.K
s=A.x(c3,t.hC)
r=A.x(c3,t.gi)
q=A.Z(c3)
for(c3=d3.length,p=t.t,o=t.f,n=d2.b,m=t.G,l=d2.a,k=0;k<d3.length;d3.length===c3||(0,A.z)(d3),++k){j=d3[k]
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
if(a4.gJ(a4))continue
if(n.u(j)){d=n.h(0,j)
d.toString
d=new A.a4(l,d)
d.t()
d.t()
d.t()
d=d.V()}else d=null
d.toString
a6=A.ct(o.a(d).h(0,"Contents"))
a7=d1.h(0,j)
if(a7==null)if(a5)a7=null
else{d=i.a
d=new A.v(a6,f?d:A.ct(d))
b=r.h(0,d)
if(b==null){b=new A.pi(i,d2,j,c9).$0()
r.m(0,d,b)
d=b}else d=b
a7=d}if(!q.p(0,new A.v(i.b,a7)))continue
d=A.b([],p)
for(b=i.b.gaI(),b=b.gq(b),a0=!a5;b.l();){a8=b.gn()
a9=a8.a
e=a8.b
if(!a0||a7.v(0,a9))d.push(e)}c4.C(0,d)}for(c3=new A.a0(n,n.r,n.e,A.h(n).i("a0<1>")),p=t.j,n=c9==="Font",m=t.N,l=t.aA;c3.l();){d=c3.d
b0=A.b([new A.v(c2.$1(d),B.f)],l)
while(b=b0.length,b!==0){if(0>=b)return A.a(b0,-1)
b1=b0.pop()
b2=b1.a
b3=b1.b
if(n){b=J.t(b3)
b4=b.gk(b3)>1&&J.G(b.gK(b3),"ToUnicode")}else b4=!1
if(b4){b=J.t(b3)
b5=b.ah(b3,0,b.gk(b3)-1)}else b5=b3
if(o.b(b2)){b=A.b([],l)
for(a0=b2.gaI(),a0=a0.gq(a0);a0.l();){a8=a0.gn()
b6=a8.a
b2=a8.b
a8=A.q(b3,m)
a8.push(A.M(b6))
b.push(new A.v(b2,a8))}B.a.C(b0,b)}else if(p.b(b2)){b=A.b([],l)
for(a0=J.u(b2);a0.l();){b7=a0.gn()
a8=A.q(b3,m)
a8.push("")
b.push(new A.v(b7,a8))}B.a.C(b0,b)}else if(b2 instanceof A.w){b8=c5.v(0,d)
b9=c6.v(0,d)
b=b2.a
if(d0.v(0,b)){if(b8){a0=J.t(b5)
a0=a0.gk(b5)===3&&a0.h(b5,0)==="Resources"&&a0.h(b5,1)===c9}else a0=!1
c0=!0
if(!a0)if(b9){a0=J.t(b5)
if(a0.gk(b5)!==1)a0=a0.gk(b5)===2&&a0.h(b5,0)===c9
else a0=c0
c0=a0}else c0=!1
if(!c0)c4.p(0,b)}else if(c6.v(0,b)){b=!1
if(b8){a0=J.t(b5)
if(a0.h(b5,0)==="Resources")if(a0.gk(b5)!==1)b=a0.gk(b5)===2&&a0.h(b5,1)===c9
else b=!0}if(!b)if(b9){b=J.t(b5)
b=b.gk(b5)===1&&b.h(b5,0)===c9
c1=b}else c1=!1
else c1=!0
if(!c1)return d0}}}}return c4},
wo(a,b){var s,r=b.h(0,"XObject")
if(r instanceof A.w)r=a.h(0,r.a)
A:{if(t.f.b(r)){s=r.gaN()
s=s.aT(s,a.giX(),t.X).P(0,new A.qz())
break A}s=!1
break A}return s},
jq:function jq(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
rn:function rn(){},
oK:function oK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oJ:function oJ(){},
pg:function pg(a,b){this.a=a
this.b=b},
pc:function pc(a){this.a=a},
ph:function ph(){},
pd:function pd(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
pe:function pe(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pf:function pf(a,b){this.a=a
this.b=b},
pi:function pi(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qz:function qz(){},
v0(a,b,c,d,e,f,g,h,i,j){return new A.R(d,i,j,a,e,h,b,f,c,g)},
v1(a){var s,r,q
t.U.a(a)
s=a.e
r=s.length
if(2>=r)return A.a(s,2)
q=!1
if(s[2]>0){if(3>=r)return A.a(s,3)
if(s[3]>0){s=a.a
s=s!==32&&s!==160}else s=q}else s=q
return s},
r9(a,b){var s,r,q,p,o,n,m,l,k,j=null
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
if(!r)throw A.f(A.L("Pattern matching error"))
s=b.$2(n,q)
if(typeof n!=="number")return n.N()
if(typeof p!=="number")return A.B(p)
r=n+p
m=b.$2(r,q)
if(typeof q!=="number")return q.N()
if(typeof o!=="number")return A.B(o)
l=q+o
k=A.b([s,m,b.$2(n,l),b.$2(r,l)],t.u)
return new A.v(B.a.W(k,B.r),B.a.W(k,B.n))},
iI(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=A.b([],t.r),b=t.T,a=A.b([],b)
for(s=a0.length,r=0;r<a0.length;a0.length===s||(0,A.z)(a0),++r){q=a0[r]
if(!q.gc9()&&!q.gfK())a.push(q)}s=t.B
p=t.S
o=A.x(s,p)
for(B.a.a7(a,new A.qO()),s=A.a6(a,0,s),n=J.u(s.a),m=s.b,s=new A.C(n,m,A.h(s).i("C<1>"));s.l();){l=s.c
l=l>=0?new A.v(m+l,n.gn()):A.r(A.N())
o.m(0,l.b,l.a)}k=new A.qU()
B.a.a7(a,new A.qP(k))
j=A.b([],t.cU)
i=new A.lR(a1,A.x(p,t.fL))
for(h=0;h<a.length;h=g){g=h+1
for(;;){s=a.length
n=!1
if(g<s){if(!(g>=0))return A.a(a,g)
s=k.$1(a[g])
if(!(h>=0&&h<a.length))return A.a(a,h)
if(J.G(s,k.$1(a[h]))){s=a.length
if(!(g<s))return A.a(a,g)
m=a[g]
if(!(h<s))return A.a(a,h)
if(m.e===a[h].e){s=m.gan()
if(!(h<a.length))return A.a(a,h)
n=a[h].gan()
m=a.length
if(!(h<m))return A.a(a,h)
l=a[h]
if(!(g<m))return A.a(a,g)
l=s-n<0.15*Math.min(l.f,a[g].f)
s=l}else s=n}else s=n}else s=n
if(!s)break;++g}s=B.a.ah(a,h,g)
B.a.a7(s,new A.qQ())
B.a.p(j,A.yQ(s,o))}for(a=A.cE(j.length,p),a=a.gq(a);a.l();)B.a.C(c,A.Af(j,a.gn(),i))
if(c.length>5000)return null
f=A.b([],b)
e=A.yA(c)
for(b=a0.length,r=0;r<a0.length;a0.length===b||(0,A.z)(a0),++r){q=a0[r]
if(!q.gc9()&&!q.gfK())continue
d=e.jl(q)
if(d!=null)J.b1(d,q)
else if(!q.gc9()&&q.r!=null)B.a.p(f,q)}B.a.C(c,A.Ag(f))
if(c.length>5000||B.a.P(c,new A.qR()))return null
b=A.b([],t.A)
for(a=c.length,r=0;r<c.length;c.length===a||(0,A.z)(c),++r){d=c[r]
J.u7(d,new A.qS())
b.push(new A.b6(d))}B.a.a7(b,new A.qT())
return b},
yQ(a,b){var s=t.aE,r=t.B
r=new A.fS(a,A.b([],s),A.b([],s),A.x(r,t.c),A.b([],t.u),A.x(r,t.S))
r.he(a,b,{})
return r},
vf(a,b,c){var s=a.a,r=b.a,q=c*0.2
return Math.abs(s[4]-r[4])>q||Math.abs(s[0]-r[0])>q},
yR(a){var s=new A.lw(a)
return s.$1(A.BS())&&!s.$1(A.BR())&&!s.$1(A.BQ())},
Af(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=t.ho
q=A.b([],r)
p=A.b([],r)
for(r=s.a,o=r.length,n=t.T,m=t.o1,l=p.$flags|0,k=t.dL,j=t.cL,i=0;i<r.length;r.length===o||(0,A.z)(r),++i){h=r[i]
g=m.a(new A.o4(h))
l&1&&A.k(p,16)
B.a.f2(p,g,!0)
f=A.ul(new A.U(p,m.a(new A.o5(h)),k),j)
if(f!=null&&!A.A8(a,b,f,h,c)){B.a.p(f.b,h)
f.c=Math.max(f.c,h.gbh())}else{B.a.af(p,f)
B.a.p(q,new A.cn(s,A.b([h],n),h.gbh()))
B.a.p(p,B.a.gK(q))}}r=A.b([],t.r)
for(o=q.length,i=0;i<q.length;q.length===o||(0,A.z)(q),++i)B.a.C(r,A.AU(s,q[i].b))
return r},
A8(a,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(!(a0>=0&&a0<a.length))return A.a(a,a0)
s=a[a0]
r=B.a.gK(a1.b)
q=Math.max(r.f,a2.f)
p=s.cV(r,a2,a1.c)
if(a3.jc(a2,a1.c,p>=0.45))return!0
if(A.A_(a,a0,a1.c,a2))return!0
o=p>=0.35
if(o){n=s.r
m=n.h(0,r)
m.toString
n=n.h(0,a2)
n.toString
l=p>=0.6?0:5
if(Math.abs(m-n)>l)return!0
if(p<0.6&&s.je(p))return!1}k=s.e.h(0,a2)
if(k==null)return!1
for(n=q*12,m=a2.d,j=0,i=0,h=0,g=0;g<2;++g){f=B.b1[g]
e=a0+f
for(;;){if(!(e>=0&&e<a.length&&Math.abs(e-a0)<=3))break
if(!(e>=0&&e<a.length))return A.a(a,e)
d=a[e]
l=d.a
if(Math.abs(B.a.gM(l).d-m)>0.02)break
if(Math.abs(B.a.gM(l).gan()-a2.gan())>n)break
c=d.j4(k,q)
b=d.j2(k,q)
if(c)++j
if(b)++i
if(c||b)++h
if(o)l=j===2||i===2
else l=h===3
if(l)return!0
e+=f}}return!1},
A_(a,b,c,d){var s,r,q,p,o,n,m,l=d.f,k=l*0.1
for(s=c-k,l*=0.6,r=d.d,q=0;q<2;++q){p=B.b1[q]
o=b+p
for(;;){if(!(o>=0&&o<a.length&&Math.abs(o-b)<=20))break
if(!(o>=0&&o<a.length))return A.a(a,o)
n=a[o]
m=n.a
if(Math.abs(B.a.gM(m).d-r)>0.02)break
if(Math.abs(B.a.gM(m).gan()-d.gan())>l)break
if(n.j1(s,d.gaZ()+k))return!0
o+=p}}return!1},
AU(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.b([],t.u),a1=B.a.gM(a3).gbh()
for(s=A.a6(a3,0,t.B).au(0,1),r=J.u(s.a),q=s.b,s=new A.C(r,q,A.h(s).i("C<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.N())
o=p.b
p=p.a-1
if(!(p>=0&&p<a3.length))return A.a(a3,p)
B.a.p(a0,a2.cV(a3[p],o,a1))
a1=Math.max(a1,o.gbh())}if(B.a.a9(a0,new A.p8()))return A.b([a3],t.r)
n=new A.p6()
m=n.$1(a0)
s=A.I(a3)
l=n.$1(new A.bh(a3,s.i("e<d>(1)").a(a2.gjr()),s.i("bh<1,d>")))
k=new A.p9()
s=t.T
j=A.b([A.b([B.a.gM(a3)],s)],t.r)
for(r=A.a6(a0,0,t.i),q=J.u(r.a),p=r.b,r=new A.C(q,p,A.h(r).i("C<1>")),i=J.t(m),h=J.t(l);r.l();){g=r.c
g=g>=0?new A.v(p+g,q.gn()):A.r(A.N())
f=g.b
e=i.gk(m)+h.gk(l)-1
d=f*0.7
c=k.$2(l,d)
d=k.$2(m,d)
if(typeof d!=="number")return d.N()
b=d+c-1
if(!(e>=2&&i.gM(m)>f*0.9&&i.gK(m)<f*1.1&&h.gk(l)===0))a=(b>=3||c>0)&&b*3>=e*2
else a=!0
d=f<0.6||a
g=g.a+1
if(d){d=B.a.gK(j)
if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(d,a3[g])}else{if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(j,A.b([a3[g]],s))}}return j},
cV(a,b,c){var s,r,q=a.length
for(s=0;s<q;){r=B.b.a3(s+q,2)
if(!(r<a.length))return A.a(a,r)
if(b.$1(a[r]))s=r+1
else q=r}return s},
yA(a){var s,r,q,p,o,n,m,l=A.b([],t.iP)
for(s=a.length,r=t.i,q=0;q<a.length;a.length===s||(0,A.z)(a),++q){p=a[q]
o=J.a7(p)
n=o.gM(p)
m=o.aT(p,new A.l5(),r).W(0,B.r)
l.push(new A.fN([o.aT(p,new A.l6(),r).W(0,B.n),n,p,m]))}B.a.a7(l,new A.l7())
return new A.l4(l,B.a.bM(a,0,new A.l8(),r))},
Ag(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.r)
for(s=a.length,r=t.T,q=t.hI,p=0;p<a.length;a.length===s||(0,A.z)(a),++p){o=a[p]
n=A.jj(i,q)
m=!1
if(n!=null){l=J.a7(n)
if(Math.abs(l.gK(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gK(n).gan()-o.gan())<0.15*k){j=o.gaW()
k=Math.max(j.a,l.gK(n).gaW().a)-Math.min(j.b,l.gK(n).gaW().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.b1(n,o)
else B.a.p(i,A.b([o],r))}return i},
h8(a){var s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
nU(a){var s
A.m(a)
s=!0
if(!(a>=1424&&a<=2303&&!A.vJ(a)))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
vJ(a){var s=!0
if(!(a>=48&&a<=57))if(!(a>=1632&&a<=1641))s=a>=1776&&a<=1785
return s},
iz(a){var s
A.m(a)
s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.h8(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
ve(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.r9(o,b.gcz())
s.toString
break A}s=a.c
r=a.d
r=new A.v(b.bf(s,r),b.bf(s,r))
s=r
break A}return s},
tl(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
vM(a){var s
A.m(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
Cc(a){var s,r,q,p,o,n,m,l,k,j=A.vZ(a),i=j.c,h=j.b
if(!j.a)return new A.v("",h)
s=new A.rw()
r=A.I(i)
q=r.i("U<1>")
r=A.q(new A.U(i,r.i("l(1)").a(new A.rv(s)),q),q.i("e.E"))
p=A.AS(r,a)
o=new A.b8("")
for(r=i.length,n=!1,m=0,l=0;l<i.length;i.length===r||(0,A.z)(i),++l){k=i[l]
n=n||k.w||s.$1(k)
if(s.$1(k))continue
if(m>0){q=p.h(0,m)
if(q==null)q=n?1:0
q=B.h.a2(" ",q)
o.a+=q}q=A.bJ(k.x,0,null)
o.a+=q;++m
n=!1}return new A.v(B.h.cd(o.B(0)),h)},
AS(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5
if(a6.length===0)return B.b5
s=a7.a
r=t.i
q=J.a7(s)
p=q.aT(s,new A.p3(),r).W(0,B.n)
o=t.cb
n=A.q(A.a6(a6,0,t.x),o)
B.a.a7(n,new A.p4())
m=A.b([0],t.u)
l=B.a.gM(n).b.c
for(k=A.aM(n,1,null,A.I(n).c),j=k.$ti,k=new A.as(k,k.gk(0),j.i("as<a_.E>")),j=j.i("a_.E");k.l();){i=k.d
h=(i==null?j.a(i):i).b
B.a.p(m,(h.b-l)/p)
l=Math.max(l,h.c)}if(!B.a.P(m,new A.p5()))return B.b5
k=a6.length
j=t.S
g=A.bV(k,0,!1,j)
for(o=A.a6(n,0,o),n=J.u(o.a),i=o.b,o=new A.C(n,i,A.h(o).i("C<1>"));o.l();){f=o.c
f=f>=0?new A.v(i+f,n.gn()):A.r(A.N())
B.a.m(g,f.b.a,f.a)}o=a6.length+1
e=A.bV(o,0,!1,j)
n=a6.length+1
d=A.bV(n,0,!1,j)
for(c=1;c<a6.length;++c){i=c-1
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
B.a.m(d,a,d[a]-c)}a0=q.gM(s).y.a==="fixed"?0.6:0.25
a1=A.x(j,j)
for(s=A.a6(m,0,r),r=J.u(s.a),q=s.b,s=new A.C(r,q,A.h(s).i("C<1>")),a2=0,a3=0;s.l();){k=s.c
k=k>=0?new A.v(q+k,r.gn()):A.r(A.N())
a4=k.a
a5=k.b
if(!(a4>=0&&a4<o))return A.a(e,a4)
a2+=e[a4]
if(!(a4<n))return A.a(d,a4)
a3+=d[a4]
if(a5>1.3&&a2===1)a1.m(0,a3,B.c.ar(a5/a0))}return a1},
wv(a){var s=A.vZ(a).c,r=A.I(s)
return new A.V(s,r.i("+box,ids,isAfterGap,text(j<d>,j<c>,l,n)(1)").a(new A.qW()),r.i("V<1,+box,ids,isAfterGap,text(j<d>,j<c>,l,n)>"))},
vZ(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.a,a3=A.q(a2,t.B)
B.a.a7(a3,new A.oA())
s=t.jN
r=A.b([],s)
for(q=a3.length,p=t.t,o=0;o<a3.length;a3.length===q||(0,A.z)(a3),++o){n=a3[o]
for(m=J.u(n.w),l=n.a,k=null;m.l();k=j){j=m.gn()
if(k!=null&&k.c===j.c&&k.d===j.d&&k.b===j.b-1)B.a.gK(r).jf(0,j,n)
else{i=A.ve(j,n)
h=A.b([l],p)
g=j.b
B.a.p(r,new A.aq(j,i.a,i.b,h,g,g,j.f,A.b([A.tl(j.a)],p)))}}}a3=t.gx
q=t.ar
f=new A.U(r,a3.a(new A.oB()),q).gk(0)
e=new A.U(r,a3.a(new A.oC()),q).gk(0)
d=e>f
s=A.b([],s)
for(a3=r.length,o=0;q=r.length,o<q;r.length===a3||(0,A.z)(r),++o){c=r[o]
if(B.a.a9(c.x,A.BT()))s.push(c)}b=q!==0&&!J.bB(a2,new A.oD())
a=J.hd(a2,new A.oE(),t.i).W(0,B.n)
if(e===0){for(a0=1;a0<s.length;++a0){a2=s[a0]
a2.w=A.vF(s[a0-1],a2,a,!1)}a1=s}else a1=A.zR(s,a,d)
return new A.fH(b,d,a1)},
vF(a,b,c,d){var s,r,q
if(a.gcQ()||b.gcQ())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.e<b.e?new A.v(a,b):new A.v(b,a)
q=r.b
if(q.e!==r.a.f+1)return s>c*0.25
if(B.a.P(A.b([a,b],t.jN),new A.nV())&&d)return s>c*0.2
return q.r&&s>c*0.05},
tR(a){var s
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
zi(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.ad((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.e-b.e},
Av(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.cV(a,new A.og(b),t.x),i=j-1,h=a.length,g=c/2,f=null,e=1/0,d=1/0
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
zR(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.jN,a2=A.b([],a1)
for(s=a3.length,r=0;r<a3.length;a3.length===s||(0,A.z)(a3),++r){q=a3[r]
if(!A.h8(q.a.a))a2.push(q)}s=A.b([],a1)
for(p=a3.length,r=0;r<a3.length;a3.length===p||(0,A.z)(a3),++r){q=a3[r]
if(A.h8(q.a.a))s.push(q)}p=t.ar
o=A.q(new A.U(a2,t.gx.a(new A.nZ()),p),p.i("e.E"))
B.a.a7(o,A.wE())
if(o.length===0)return a3
p=A.I(o)
n=new A.V(o,p.i("d(1)").a(new A.o_()),p.i("V<1,d>")).W(0,B.n)
B.a.a7(s,new A.o0())
for(p=s.length,r=0;r<s.length;s.length===p||(0,A.z)(s),++r){m=s[r]
l=A.Av(o,(m.b+m.c)/2,n)
B.a.C(l.x,m.x)
B.a.C(l.d,m.d)}B.a.a7(a2,A.wE())
s=A.b([],t.oa)
for(p=a2.length,r=0;k=a2.length,r<k;a2.length===p||(0,A.z)(a2),++r){k=a2[r].a.a
if(A.nU(k))k=!0
else{j=!0
if(!A.iz(k))if(!(k>=48&&k<=57))if(!(k>=1632&&k<=1641))k=k>=1776&&k<=1785
else k=j
else k=j
else k=j
k=k?!1:null}s.push(k)}i=A.bV(k,!1,!1,t.y)
h=0
for(;;){p=s.length
if(!(h<p&&a5))break
g=h
for(;;){if(g<p){if(!(g>=0))return A.a(s,g)
j=s[g]!==!0}else j=!1
if(!j)break;++g}if(!B.a.P(B.a.ah(a2,h,g),new A.o1()))B.a.aC(i,h,g,!0)
h=g+1}for(h=0;p=s.length,h<p;++h){if(!(h>=0))return A.a(s,h)
if(s[h]!=null)continue
g=h
for(;;){j=g<p
if(!(j&&s[g]==null))break;++g}f=h>0?s[h-1]:a5
e=j?s[g]:a5
if(!(h<k))return A.a(i,h)
d=i[h]&&B.a.P(B.a.ah(a2,h,g),new A.o2())
B.a.aC(s,h,g,f==e&&!d?f:a5)
h=g-1}c=A.b([],t.iX)
for(h=0;h<a2.length;++h){if(!(h<s.length))return A.a(s,h)
p=s[h]
p.toString
if(p){j=a2[h].x
if(0>=j.length)return A.a(j,0)
B.a.m(j,0,A.tR(j[0]))}if(h>0){j=h-1
b=a2.length
if(!(j<b))return A.a(a2,j)
j=a2[j]
if(!(h<b))return A.a(a2,h)
a=A.vF(j,a2[h],a4,!0)}else a=!1
if(h!==0){j=s.length
if(!(h<j))return A.a(s,h)
b=s[h]
a0=h-1
if(!(a0>=0&&a0<j))return A.a(s,a0)
if(b==s[a0]){j=!1
if(a)if(!p){if(!(h<k))return A.a(i,h)
j=i[h]}}else j=!0}else j=!0
if(j){if(!(h<a2.length))return A.a(a2,h)
B.a.p(c,new A.fE(a,A.b([a2[h]],a1)))}else{j=a2.length
if(p){b=h-1
if(!(b>=0&&b<j))return A.a(a2,b)
b=a2[b]
j=b}else{if(!(h<j))return A.a(a2,h)
j=a2[h]}j.w=a
if(p){p=B.a.gK(c)
if(!(h<a2.length))return A.a(a2,h)
B.a.dY(p.b,0,a2[h])}else{p=B.a.gK(c)
if(!(h<a2.length))return A.a(a2,h)
B.a.p(p.b,a2[h])}}}for(h=1;h<c.length;++h){a2=B.a.gM(c[a5?h-1:h].b)
if(!(h<c.length))return A.a(c,h)
a2.w=c[h].a}a1=A.b([],a1)
a2=J.u(a5?new A.b5(c,t.l_):c)
while(a2.l())B.a.C(a1,a2.gn().b)
return a1},
ay:function ay(a,b,c,d,e,f){var _=this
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
_.ay=_.ax=_.at=_.as=_.Q=_.z=$},
k7:function k7(a){this.a=a},
k5:function k5(){},
k6:function k6(a){this.a=a},
k8:function k8(){},
ka:function ka(){},
k9:function k9(){},
b6:function b6(a){this.a=a},
jY:function jY(a){this.a=a},
jZ:function jZ(a){this.a=a},
k_:function k_(){},
k0:function k0(){},
k1:function k1(){},
k2:function k2(){},
k3:function k3(){},
k4:function k4(){},
qO:function qO(){},
qU:function qU(){},
qP:function qP(a){this.a=a},
qQ:function qQ(){},
qR:function qR(){},
qN:function qN(){},
qS:function qS(){},
qT:function qT(){},
fS:function fS(a,b,c,d,e,f){var _=this
_.a=a
_.b=$
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f},
lA:function lA(){},
lB:function lB(){},
lz:function lz(a){this.a=a},
lC:function lC(){},
lD:function lD(){},
lE:function lE(a){this.a=a},
lL:function lL(a,b){this.a=a
this.b=b},
lM:function lM(a,b){this.a=a
this.b=b},
lN:function lN(a,b){this.a=a
this.b=b},
lI:function lI(a,b){this.a=a
this.b=b},
lJ:function lJ(a,b){this.a=a
this.b=b},
lK:function lK(a,b){this.a=a
this.b=b},
lw:function lw(a){this.a=a},
ly:function ly(a){this.a=a},
lx:function lx(a){this.a=a},
lF:function lF(a){this.a=a},
lG:function lG(a){this.a=a},
lH:function lH(a){this.a=a},
lO:function lO(a){this.a=a},
lP:function lP(a){this.a=a},
lQ:function lQ(a,b){this.a=a
this.b=b},
o4:function o4(a){this.a=a},
o5:function o5(a){this.a=a},
p8:function p8(){},
p6:function p6(){},
p7:function p7(){},
p9:function p9(){},
pa:function pa(a){this.a=a},
cn:function cn(a,b,c){this.a=a
this.b=b
this.c=c},
lR:function lR(a,b){this.a=a
this.b=b
this.c=0},
lS:function lS(){},
lT:function lT(a){this.a=a},
l4:function l4(a,b){this.a=a
this.b=b},
l5:function l5(){},
l6:function l6(){},
l7:function l7(){},
l8:function l8(){},
l9:function l9(a,b,c){this.a=a
this.b=b
this.c=c},
aq:function aq(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=!1
_.x=h},
rw:function rw(){},
rx:function rx(){},
rv:function rv(a){this.a=a},
p3:function p3(){},
p4:function p4(){},
p5:function p5(){},
qW:function qW(){},
oA:function oA(){},
oB:function oB(){},
oC:function oC(){},
oD:function oD(){},
oE:function oE(){},
nV:function nV(){},
og:function og(a){this.a=a},
nZ:function nZ(){},
o_:function o_(){},
o0:function o0(){},
o1:function o1(){},
o2:function o2(){},
yl(a,b,c,d){var s,r=A.iI(b,B.ar)
if(r==null)r=B.a3
s=A.I(b)
return new A.fg(r,A.uZ(new A.V(b,s.i("j<ay>(1)").a(new A.jR()),s.i("V<1,j<ay>>"))),a,A.uZ(d),c)},
uZ(a){var s,r,q,p,o=A.b([],t.b)
for(s=J.u(a);s.l();)for(r=J.u(s.gn());r.l();){q=r.gn().e
p=q.length
if(2>=p)return A.a(q,2)
if(q[2]>0){if(3>=p)return A.a(q,3)
p=q[3]>0}else p=!1
if(p)o.push(q)}return o},
Bf(a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="Annots",e={},d=a5.h(0,f),c=d instanceof A.w,b=c?a1.h(0,d.a):d,a=t.j
if(!a.b(b))return
s=a6.h(0,a4)
s.toString
s=t.f.a(s).h(0,f)
if(s instanceof A.w)s=a6.h(0,s.a)
s.toString
a.a(s)
a=A.x(t.S,t.hv)
for(r=A.a6(s,0,t.z),q=J.u(r.a),p=r.b,r=new A.C(q,p,A.h(r).i("C<1>")),o=t.G,n=a6.b,m=a6.a;r.l();){l=r.c
l=l>=0?new A.v(p+l,q.gn()):A.r(A.N())
k=l.b
if(k instanceof A.w){j=k.a
if(n.u(j)){j=n.h(0,j)
j.toString
j=new A.a4(m,j)
j.t()
j.t()
j.t()
j=j.V()
i=j}else i=null}else i=k
if(o.b(i)){j=J.G(i.h(0,"Subtype"),"/Link")
h=i}else{h=null
j=!1}if(j)a.m(0,l.a,A.AB(a6,h,a2))}a.cc(0,new A.pJ())
if(a.a===0)return
g=a7.$0()
e.a=0
r=A.q(b,t.X)
e.b=!0
a.aa(0,new A.pK(e,a1,b,a6,s,g,a3,new A.pM(e),a2,a0,r))
if(e.b)return
B.a.cc(r,new A.pL())
if(c)a0.m(0,d.a,r)
else a5.m(0,f,r)},
AB(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h="QuadPoints",g={},f=new A.ow(a),e=new A.ou(c),d=f.$1(b.h(0,"Rect"))
if(d==null||J.aa(d)!==4)return B.a2
s=e.$1(d)
r=f.$1(b.h(0,h))
if(r!=null){q=J.t(r)
q=q.gk(r)===0||B.b.ag(q.gk(r),8)!==0}else q=!0
if(q)return A.b([new A.co(s,null)],t.J)
q=A.b([],t.kJ)
for(p=J.t(r),o=t.j,n=a.b,m=a.a,l=0;l<p.gk(r);l=k){k=l+8
j=e.$1(p.ah(r,l,k))
i=b.h(0,h)
if(i instanceof A.w){i=i.a
if(n.u(i)){i=n.h(0,i)
i.toString
i=new A.a4(m,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null}i.toString
q.push(new A.co(j,J.xu(o.a(i),l,k)))}g.a=g.b=g.c=g.d=null
p=J.t(s)
o=p.gk(s)===4
if(o){g.d=p.h(s,0)
g.c=p.h(s,1)
g.b=p.h(s,2)
g.a=p.h(s,3)}if(!o)throw A.f(A.L("Pattern matching error"))
return B.a.a9(q,new A.ov(g))?q:A.b([new A.co(s,null)],t.J)},
zp(a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=J.t(a9),a5=a4.gk(a9),a6=b0.r
if(a6===$)a6=b0.r=b0.c.length+b0.e.length+(b0.d.length+b0.f.length+b0.a.length)*5
b2.$1(a5*a6+b1.length)
s=new A.n0(a9)
a5=b0.c
r=A.I(a5)
q=r.i("U<1>")
p=A.q(new A.U(a5,r.i("l(1)").a(s),q),q.i("e.E"))
a5=b0.d
r=A.I(a5)
o=new A.U(a5,r.i("l(1)").a(new A.mV(a9)),r.i("U<1>"))
n=B.a.P(a5,new A.mW(a9))
if(p.length===0&&!o.gq(0).l()&&!n)return a3
a5=b0.e
r=A.I(a5)
q=r.i("U<1>")
m=A.q(new A.U(a5,r.i("l(1)").a(s),q),q.i("e.E"))
a5=t.b
r=A.b([],a5)
for(q=b0.f,l=q.length,k=0;k<q.length;q.length===l||(0,A.z)(q),++k){j=q[k]
if(a4.P(a9,new A.mX(j)))r.push(j)}if(r.length===0){a4=m.length
a4=a4*10>p.length+a4}else a4=!0
if(a4){if(!o.gq(0).l()){a4=p.length
a4=a4*10<=a4+m.length}else a4=!1
if(a4)return a3
a4=A.q(m,t.H)
B.a.C(a4,r)
return A.zv(a9,a4)}if(p.length===0)return B.a2
a4=A.b([],t.A)
for(r=b0.a,q=r.length,k=0;k<r.length;r.length===q||(0,A.z)(r),++k){i=r[k]
if(J.bB(i.a,new A.mY(s)))a4.push(i)}a5=A.b([],a5)
for(r=a4.length,k=0;k<a4.length;a4.length===r||(0,A.z)(a4),++k)for(q=J.u(a4[k].a);q.l();){l=q.gn().r
if(l!=null)a5.push(l)}if(a5.length===0)return B.a2
h=A.mA(a5)
a5=A.b([],t.nk)
for(r=b1.length,k=0;k<b1.length;b1.length===r||(0,A.z)(b1),++k){i=b1[k]
if(A.mz(i.b,h)>0)a5.push(i)}B.a.a7(a5,new A.mZ(h))
if(a5.length===0)return B.a2
g=a8.h(0,"A")
if(g instanceof A.w)g=a7.h(0,g.a)
r=t.f.b(g)
if(r?J.G(g.h(0,"S"),"/GoTo"):a8.u("Dest"))return a3
if(r){r=g.h(0,"URI")
f=A.z6(r instanceof A.w?a7.h(0,r.a):r)}else f=a3
if(B.a.P(a4,new A.n_()))e=""
else{r=A.b([],t.s)
for(q=a4.length,k=0;k<a4.length;a4.length===q||(0,A.z)(a4),++k){i=a4[k]
for(l=b0.giu().h(0,i),d=l.length,c=0;c<l.length;l.length===d||(0,A.z)(l),++c){b=l[c].a
a=b[3]
a0=b[2]
if(s.$1(b[0]))r.push((a0?" ":"")+a)}}e=B.a.cR(r)}a4=A.b([e],t.s)
if(f!=null)a4.push(f)
r=a4.length
k=0
for(;k<a4.length;a4.length===r||(0,A.z)(a4),++k){a1=a4[k]
b2.$1(a1.length*B.a.gM(a5).z.length)
a2=A.AA(a1,B.a.gM(a5))
if(a2!=null)return A.b([new A.co(a2,a3)],t.J)}return B.a2},
zv(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=t.J,a=A.b([],b)
for(s=J.a7(a0),r=s.gq(a0);r.l();){q=r.gn()
if(B.a.P(a1,new A.nr(q)))a.push(q)}if(s.gk(a0)>1&&a.length!==0)return a.length<s.gk(a0)?a:c
p=A.mA(a1)
o=c
n=c
m=c
l=p[0]
o=p[1]
n=p[2]
m=p[3]
a=A.b([],t.b)
for(s=s.gq(a0);s.l();)a.push(s.gn().a)
k=A.mA(a)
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
if(typeof n!=="number")return A.B(n)
if(typeof g!=="number")return g.N()
if(typeof i!=="number")return A.B(i)
d=Math.min(l+n+1,g+i)
if(typeof m!=="number")return A.B(m)
if(typeof j!=="number")return j.N()
if(typeof h!=="number")return A.B(h)
return A.b([new A.co(A.b([f,e,d-f,Math.min(o+m+1,j+h)-e],t.u),c)],b)},
AA(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=B.h.ed(B.h.cd(a),A.ae("\\s+",!0,!1,!1)),f=A.I(g)
g=new A.U(g,f.i("l(1)").a(new A.op()),f.i("U<1>"))
f.i("n(1)").a(A.wd())
if(g.gJ(0))return null
s=new A.b8("")
r=A.b([],t.t)
for(q=b.z,p=A.a6(q,0,t.ce),o=J.u(p.a),n=p.b,p=new A.C(o,n,A.h(p).i("C<1>")),m=t.S;p.l();){l=p.c
l=l>=0?new A.v(n+l,o.gn()):A.r(A.N())
k=l.b.a[3]
s.a+=k
B.a.C(r,A.bV(k.length,l.a,!1,m))}j=A.ae("(?<![\\p{L}\\p{N}\\p{M}@/_.%+=&?#~-])(?:https?://|mailto:)?"+new A.bG(g,A.wd(),f.i("bG<1,n>")).ao(0,"\\s*")+"(?!/?[\\p{L}\\p{N}\\p{M}@_%+=&#~-]|[.:?][\\p{L}\\p{N}])",!1,!1,!0).cJ(s.B(0))
if(j==null)return null
g=j.b.index
f=r.length
if(!(g>=0&&g<f))return A.a(r,g)
g=r[g]
p=j.gbK()-1
if(!(p>=0&&p<f))return A.a(r,p)
i=B.a.ah(q,g,r[p]+1)
p=A.I(i)
g=p.i("d(1)")
p=p.i("V<1,d>")
h=new A.V(i,g.a(new A.oq()),p).W(0,B.r)
q=b.b
if(1>=q.length)return A.a(q,1)
f=q[1]
p=new A.V(i,g.a(new A.or()),p).W(0,B.n)
if(3>=q.length)return A.a(q,3)
return A.b([h,f,p-h,q[3]],t.u)},
z6(a){var s,r,q,p,o,n,m
if(typeof a!="string"||a.length<2)return null
s=B.h.b9(a,1,a.length-1)
if(B.h.d3(a,"<")){r=A.b([],t.t)
for(q=A.ae("[0-9a-fA-F]{2}",!0,!1,!1).cv(0,s),q=new A.e8(q.a,q.b,q.c),p=t.lu;q.l();){o=q.d
n=(o==null?p.a(o):o).b
if(0>=n.length)return A.a(n,0)
n=n[0]
n.toString
r.push(A.bp(n,16))}m=A.bJ(r,0,null)}else m=A.C6(s,A.ae("\\\\([0-7]{1,3}|.)",!0,!0,!1),t.jt.a(t.po.a(new A.my())),null)
return B.h.fQ(B.h.fQ(m,A.ae("^(https?://|mailto:)",!1,!1,!1),""),A.ae("/$",!0,!1,!1),"")},
AG(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=A.b([],t.b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.z)(a),++r)d.push(a[r].a)
q=A.mA(d)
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
if(typeof o!=="number")return A.B(o)
if(typeof p!=="number")return p.N()
if(typeof n!=="number")return A.B(n)
i=b.bj(m+o,p+n)
h=i.a
g=i.b
d=A.b([],t.s)
for(s=[Math.min(k,h),Math.min(j,g),Math.max(k,h),Math.max(j,g)],f=s.length,r=0;r<f;++r)d.push(B.c.aD(s[r],3))
return d},
vO(a,b){var s=J.t(b),r=J.t(a),q=s.h(b,0)+s.h(b,2)/2-r.h(a,0),p=s.h(b,1)+s.h(b,3)/2-r.h(a,1)
return q>=0&&p>=0&&q<=r.h(a,2)&&p<=r.h(a,3)},
mz(a,b){var s=J.t(a),r=J.t(b)
return Math.max(0,Math.min(s.h(a,0)+s.h(a,2),r.h(b,0)+r.h(b,2))-Math.max(s.h(a,0),r.h(b,0)))*Math.max(0,Math.min(s.h(a,1)+s.h(a,3),r.h(b,1)+r.h(b,3))-Math.max(s.h(a,1),r.h(b,1)))},
oY(a,b){var s=J.t(a),r=s.h(a,2)*s.h(a,3)
return r===0?0:A.mz(a,b)/r},
mA(a){var s,r,q=A.I(a),p=q.i("d(1)")
q=q.i("V<1,d>")
s=new A.V(a,p.a(new A.mB()),q).W(0,B.r)
r=new A.V(a,p.a(new A.mC()),q).W(0,B.r)
return A.b([s,r,new A.V(a,p.a(new A.mD()),q).W(0,B.n)-s,new A.V(a,p.a(new A.mE()),q).W(0,B.n)-r],t.u)},
fg:function fg(a,b,c,d,e){var _=this
_.a=a
_.b=$
_.c=b
_.d=c
_.e=d
_.f=e
_.r=$},
jR:function jR(){},
pJ:function pJ(){},
pM:function pM(a){this.a=a},
pK:function pK(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
pI:function pI(){},
pL:function pL(){},
ow:function ow(a){this.a=a},
ox:function ox(){},
ou:function ou(a){this.a=a},
ov:function ov(a){this.a=a},
n0:function n0(a){this.a=a},
n1:function n1(a){this.a=a},
mV:function mV(a){this.a=a},
mU:function mU(a){this.a=a},
mW:function mW(a){this.a=a},
mT:function mT(a){this.a=a},
mX:function mX(a){this.a=a},
mY:function mY(a){this.a=a},
mS:function mS(a){this.a=a},
mZ:function mZ(a){this.a=a},
n_:function n_(){},
mR:function mR(){},
nr:function nr(a){this.a=a},
op:function op(){},
oq:function oq(){},
or:function or(){},
my:function my(){},
mB:function mB(){},
mC:function mC(){},
mD:function mD(){},
mE:function mE(){},
wK(a,b,c){var s,r,q,p,o,n,m,l,k=A.bw(a),j=A.Z(t.S)
for(s=k.b,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=t.G,p=k.a;r.l();){o=r.d
if(s.u(o)){n=s.h(0,o)
n.toString
n=new A.a4(p,n)
n.t()
n.t()
n.t()
m=n.V()}else m=null
if(q.b(m)&&B.dL.v(0,m.h(0,"Subtype"))&&!m.u("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.bw(b.$0())
return A.w7(k,l,new A.rq(k,j,c,l))},
C_(a,b){var s=A.bw(a),r=s.b
if(!new A.a8(r,A.h(r).i("a8<1>")).P(0,new A.ro(s)))return a
return A.w7(s,A.bw(b.$0()),new A.rp())},
w7(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.x(d,c),a=A.Z(d)
for(s=a0.b,r=A.h(s),q=new A.a0(s,s.r,s.e,r.i("a0<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.l();){k=q.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a4(m,j)
j.t()
j.t()
j.t()
i=j.V()}else i=null
if(n.u(k)){j=n.h(0,k)
j.toString
j=new A.a4(l,j)
j.t()
j.t()
j.t()
h=j.V()}else h=null
if(!o.b(i)||!J.G(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.vT(a0,i)
f=a2.$3(i,g,A.vT(a1,h))
if(A.ct(f)===A.ct(g))continue
j=A.db(p,c)
j.C(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.cI(f,a)}if(b.a===0)return m
d=A.x(d,t._)
e=new A.c5(d)
e.fj(0,a0,b)
for(c=r.i("a8<1>"),c=a.bt(A.aX(new A.a8(s,c),c.i("e.E"))),c=A.aA(c,c.r,A.h(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.l();){p=c.d
if(p==null)p=s.a(p)
if(n.u(p)){o=n.h(0,p)
o.toString
o=new A.a4(l,o)
o.t()
o.t()
o.t()
o=o.V()}else o=null
if(o!=null){o=n.h(0,p)
o.toString
m=r.h(0,p)
m.toString
d.m(0,p,A.b([A.a1(l,o,m)],q))}}d=a0.d
d===$&&A.i()
return e.aU(d)},
vT(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.w){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a4(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.w){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a4(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.z},
Ao(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.w)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.u(k),r=t.G,q=a.b,p=a.a;s.l();){o=s.gn()
if(o instanceof A.w){n=o.a
if(q.u(n)){n=q.h(0,n)
n.toString
n=new A.a4(p,n)
n.t()
n.t()
n.t()
n=n.V()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
rq:function rq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ro:function ro(a){this.a=a},
rp:function rp(){},
wC(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.Z(t.S),h=a.d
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
m=new A.a4(p,m)
m.t()
m.t()
m.t()
l=m.V()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.w){m=k.a
if(q.u(m)){m=q.h(0,m)
m.toString
m=new A.a4(p,m)
m.t()
m.t()
m.t()
m=m.V()
k=m}else k=null}if(h.b(k))B.a.C(r,J.xo(k))
else B.a.p(j,o)}return j},
ww(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.w){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a4(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.w){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a4(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.z},
t3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.w)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.u(r),o=a.b,n=a.a;p.l();){m=p.gn()
if(m instanceof A.w){l=m.a
if(o.u(l)){l=o.h(0,l)
l.toString
l=new A.a4(n,l)
l.t()
l.t()
l.t()
l=l.V()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.r(B.el))}else{k=f.h(0,g)
if(k instanceof A.w){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.dx($.dM())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.z)(q),++h){i.p(0,A.Cf(a,q[h],Math.max(0,33554432-i.gk(0))))
i.iD(10)}f=c==null?A.ww(a,f):c
s=t.N
q=t.y
return new A.lr(a,f,new A.hV(i.bi()),A.x(s,q),A.x(s,q)).jo()},
jw:function jw(a,b,c){this.a=a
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
jE:function jE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lr:function lr(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$
_.f=d
_.r=e},
ls:function ls(a,b){this.a=a
this.b=b},
lt:function lt(a){this.a=a},
lu:function lu(a){this.a=a},
v5(a){return new A.ac(a)},
ya(a){return a===32||a===10||a===13||a===9||a===12||a===0},
y9(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.ya(a)
break A}return s},
Cf(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.f(B.ef)
s=new A.ry(a,g)
if(g.u("F"))throw A.f(B.ed)
r=s.$1("DecodeParms")
q=a.bH(b)
for(p=t.X,o=A.a6(s.$1("Filter"),0,p),n=J.u(o.a),m=o.b,o=new A.C(n,m,A.h(o).i("C<1>")),l=a.b,k=a.a;o.l();q=j){j=o.c
j=j>=0?new A.v(m+j,n.gn()):A.r(A.N())
i=j.b
h=A.xQ(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.w){j=j.a
if(l.u(j)){j=l.h(0,j)
j.toString
j=new A.a4(k,j)
j.t()
j.t()
j.t()
j=j.V()}else j=null}j=!B.dQ.v(0,j)}else j=!1
if(j)throw A.f(B.en)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.zS(q,c)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.zJ(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.zI(q)
break A}j=A.r(A.v5("It is packed with "+A.M(i)+"."))}}if(q.length>c)throw A.f(B.e8)
return q},
zS(a,b){var s,r,q,p
try{s=B.bt.iL(a,b)
if(J.aa(s)===0&&a.length>16)throw A.f(B.eg)
return s}catch(q){p=A.aF(q)
if(p instanceof A.ac)throw q
else{r=p
p=A.v5("It is damaged: "+A.M(r))
throw A.f(p)}}},
zJ(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.af(a),r=s.i("l(F.E)").a(new A.nT()),s=new A.dw(B.e.gq(a),r,s.i("dw<F.E>"));s.l();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.e5(A.bX(r),16)
n.push(r==null?A.r(B.em):r)}}if((n.length&1)===1)B.a.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.P(o))},
zI(a){var s,r,q,p=new A.dx($.dM()),o=A.b([],t.t),n=new A.nS(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.cd)
else if(q<33||q>117)throw A.f(B.ea)
else{B.a.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.bi()},
ac:function ac(a){this.a=a},
cK:function cK(a,b){this.a=a
this.b=b},
aY:function aY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bj:function bj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hV:function hV(a){var _=this
_.a=a
_.b=0
_.c=$
_.d=0},
ry:function ry(a,b){this.a=a
this.b=b},
nT:function nT(){},
nS:function nS(a,b){this.a=a
this.b=b},
C3(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.r(B.bH)
s=$.u_()
if(!s.b.test(c))A.r(B.bE)
if(B.a7.ae(c).length>127)A.r(B.bz)}q.a=null
q.b=-4
r=A.ai(A.au(a,b),new A.rt(q,c,b,a),t.nh)
if(r==null)throw A.f(B.H)
q=p?null:A.yg(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.lj(r,q,new A.cP(p),A.x(s,s),A.b([],t.eL)).jt()},
rt:function rt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
yM(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.a.C(n,p)}n.push(41)
return new Uint8Array(A.P(n))},
vd(){return A.r(B.bX)},
ba(){return A.r(B.H)},
lj:function lj(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
lm:function lm(a,b){this.a=a
this.b=b},
ln:function ln(){},
lk:function lk(a){this.a=a},
ll:function ll(){},
al(a,b,c,d){var s,r=a.cw(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.m(r)],t.a),t.n)}},
cb(a,b,c,d){return A.al(a,b.length,new A.jH(a,b,c,d),d)},
jI(a,b,c,d){return A.cb(a,J.bC(B.a4.gH(new Int32Array(A.P(b)))),c,d)},
hX(a,b,c,d){return A.cb(a,J.bC(B.B.gH(new Float32Array(A.P(b)))),c,d)},
e3(a,b,c,d){var s=A.q(B.a7.ae(b),t.S)
s.push(0)
return A.cb(a,new Uint8Array(A.P(s)),c,d)},
t4(a,b,c,d){var s=A.q(new A.av(b),t.S)
s.push(0)
return A.cb(a,J.bC(B.t.gH(new Uint16Array(A.P(s)))),c,d)},
bu(a,b,c){return B.B.bG(J.xi(B.e.gH(new Uint8Array(A.P(a.am(b,c*4))))))},
e2(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.al(a,s,new A.jG(b,s,a),t.N)},
hW:function hW(){},
jH:function jH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jG:function jG(a,b,c){this.a=a
this.b=b
this.c=c},
fm:function fm(a,b){this.a=a
this.b=b},
kq:function kq(a,b){this.a=a
this.b=b},
kp:function kp(a,b,c){this.a=a
this.b=b
this.c=c},
ko:function ko(a,b){this.a=a
this.b=b},
kn:function kn(a,b){this.a=a
this.b=b},
BV(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(d==null)d=e
if(c==null)c=b
if(!(e>0&&b>0&&d>=e&&c>=b)||!isFinite(d)||!isFinite(c))throw A.f(B.c0)
s=A.wj(a,B.an,88)
r=new A.r2()
q=B.o.ae("q "+new A.V(A.b([e,0,0,b,(d-e)/2,(c-b)/2],t.u),t.n4.a(r),t.mK).ao(0," ")+" cm /P Do Q")
p=new A.cP(A.b([],t.h))
o=A.b([],t.t)
n=new A.r4(p)
m=new A.r3(o,p,n)
n.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
m.$1("<</Type/Catalog/Pages 2 0 R>>")
m.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
m.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+A.M(r.$1(d))+" "+A.M(r.$1(c))+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
m.$2("<</Length "+q.length+">>",q)
m.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
l=p.gk(0)
n.$1("xref\n0 "+(o.length+1)+"\n0000000000 65535 f \n")
for(k=o.length,j=0;i=o.length,j<i;o.length===k||(0,A.z)(o),++j)n.$1(B.h.bP(B.b.B(o[j]),10,"0")+" 00000 n \n")
n.$1("trailer\n<</Size "+(i+1)+"/Root 1 0 R>>\nstartxref\n"+l+"\n%%EOF\n")
return p.bi()},
wj(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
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
r[o]=j}}s=new A.eP()
s.ha(e,B.e.gH(r),0,e,B.q,0,0,B.c5,b,e,0,3,e,e,B.q,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.jn(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.co(B.b4,B.aa)
q.f=q.co(B.aZ,B.aa)
q.r=q.co(B.aS,B.aV)
q.w=q.co(B.aW,B.b_)
q.i0()
q.h3(a1)
return q.iS(s,a0)},
r2:function r2(){},
r4:function r4(a){this.a=a},
r3:function r3(a,b,c){this.a=a
this.b=b
this.c=c},
C4(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.cG.h(0,c)
h.toString
s=A.ai(A.au(a,b),new A.ru(a),t.iR)
r=s.a
q=s.b
p=A.x(t.S,t.gk)
for(o=A.AP(a,r).gaI(),o=o.gq(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.yN(r,l)
i=j==null?null:A.AQ(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.w4(r,p):A.B_(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
w4(a,b){var s,r,q,p,o,n,m,l,k,j=A.x(t.S,t._),i=new A.c5(j)
for(s=a.b,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.a1(q,l,k)],o))}else i.bq(0,n,m.a,m.b)}j=a.d
j===$&&A.i()
return i.aU(j)},
B_(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.w4(c,B.cE)
s=A.ai(A.au(a,b),new A.pl(a,a0),t.m5)
r=c.b
q=A.h(r)
p=new A.a8(r,q.i("a8<1>")).W(0,B.ag)
o=A.b([],t.t)
for(n=s.b,m=new A.a0(n,n.r,n.e,A.h(n).i("a0<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.u(j)){i=n.h(0,j)
i.toString
i=new A.a4(k,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null
i=l.b(i)&&J.G(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.a.b0(o)
if(o.length!==a0.a)throw A.f(B.H)
n=t.S
h=A.db(n,n)
A.y0(h,new A.a8(a0,A.h(a0).i("a8<1>")),o)
n=A.x(n,t._)
g=new A.c5(n)
for(q=new A.a0(r,r.r,r.e,q.i("a0<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.u(j))continue
if(r.u(j)){i=r.h(0,j)
i.toString
i=new A.a4(o,i)
i.t()
i.t()
i.t()
f=i.V()}else f=null
if(!A.tP(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.a1(o,i,e)],k))}else{d=l.b(f)&&f.u("Length")
i=A.iJ(f,h)
g.bq(0,j,i,d?c.bH(j):null)}}h.aa(0,new A.pm(s,g,a0))
r=c.d
r===$&&A.i()
return g.aU(r)},
AP(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.x(a,t._),a1=new A.c5(a0),a2=A.Z(a),a3=b.a=1
for(s=a5.b,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a4(q,j)
j.t()
j.t()
j.t()
i=j.V()}else i=null
if(n.b(i)&&J.G(i.h(0,"Subtype"),"/Image")){j=A.ah(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.M(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.bq(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.a1(q,j,h)],o))}for(k=A.ts(i),j=k.$ti,k=new A.cq(k.a(),j.i("cq<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.zC(a5,h))return B.cF
for(h=h.gaI(),h=h.gq(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.dN.v(0,f))a5.cI(e,a2)
if(f==="UserUnit"){g=b.a
d=A.fc(A.M(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.x(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.i()
A.ai(A.au(a4,new A.bm(a1.aU(a),null)),new A.p_(b,a4,new A.p0(a4,a2,c)),t.P)
return c},
zC(a,b){return!b.u("G")&&B.a.P(A.b(["TR","TR2"],t.s),new A.nB(a,b))},
ts(a){return new A.c_(A.Aq(a),t.n3)},
Aq(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$ts(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaN()
r=6
return b.fh(o.cF(o,A.wG(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.fh(J.xm(s,A.wG(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
yN(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.lp(a5,a4)
r=new A.lq(s)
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
if(j){h=J.t(o)
m=h.gk(o)===2
if(m){l=h.h(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.aa(o)===2){f="/ICCBased"===(k?l:J.Y(o,0))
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
a2=new A.lo(a5,a6,a4,a0,a1,p)
if(a2.dt("/JPXDecode"))return a4.u("Decode")?a3:a2
return B.a.v(B.ck,r.$1("BitsPerComponent"))?a2:a3},
AQ(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bH(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.ar(s*q)):s
n=p?Math.max(1,B.c.ar(r*q)):r
if((b.c.u("SMask")?s*r:o*n)>25e6)return j
m=A.zx(a,b,o,n)
if(m==null)return j
l=A.wj(m,p?B.c9:B.an,e)
k=!b.dt("/DCTDecode")&&!b.dt("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.h8(o,n,l)},
zx(a,b,c,d){var s,r
if(b.c.u("SMask")){s=A.vA(a,b.fl(!0),b.d,b.e)
if(!A.vP(s)){if(!A.AV(s))return null
return c===s.b&&d===s.c?s:A.AN(a,s,c,d)}}r=A.vA(a,b.fl(!1),c,d)
return A.vP(r)?r:null},
vA(a,b,c,d){return A.ai(A.au(a,new A.bm(b,null)),new A.nv(a,c,d),t.C)},
AN(a,b,c,d){return A.ai(A.e0(a),new A.oX(a,b,c,d),t.C)},
vz(a,b,c,d){return A.tC(a,c,d,new A.ns(a,b,c,d),!1)},
vP(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
AV(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bv(0,null,B.b.d7(s.byteLength,q))*q
if(B.b.ag(p,4)!==0)A.r(A.b2("The number of bytes to view must be a multiple of 4",null))
o=J.rN(B.e.gH(s),s.byteOffset+0*q,B.b.a3(p,4))
n=new A.pb(c)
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
ru:function ru(a){this.a=a},
pl:function pl(a,b){this.a=a
this.b=b},
pk:function pk(a,b,c){this.a=a
this.b=b
this.c=c},
pj:function pj(a,b,c){this.a=a
this.b=b
this.c=c},
pm:function pm(a,b,c){this.a=a
this.b=b
this.c=c},
p0:function p0(a,b,c){this.a=a
this.b=b
this.c=c},
p1:function p1(a,b,c){this.a=a
this.b=b
this.c=c},
p2:function p2(a,b){this.a=a
this.b=b},
p_:function p_(a,b,c){this.a=a
this.b=b
this.c=c},
oZ:function oZ(a,b,c){this.a=a
this.b=b
this.c=c},
nB:function nB(a,b){this.a=a
this.b=b},
lo:function lo(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
lp:function lp(a,b){this.a=a
this.b=b},
lq:function lq(a){this.a=a},
nv:function nv(a,b,c){this.a=a
this.b=b
this.c=c},
nu:function nu(a,b,c){this.a=a
this.b=b
this.c=c},
oX:function oX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oW:function oW(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ns:function ns(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pb:function pb(a){this.a=a},
yg(a,b,c){var s,r,q,p,o,n=A.i0(32),m=new A.jN(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.eq(A.rT(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.b.D(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.a.C(e,new A.av("Tadb"))
B.a.C(e,A.i0(4))
r=A.h6(k)
q=A.h6(j)
p=A.h6(h)
o=A.h6(g)
return new A.jM(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.h6(A.uV(f,new Uint8Array(16),e))+">>")},
uV(a,b,c){var s,r=A.q(b,t.S)
B.a.C(r,c)
s=new Uint8Array(A.P(r))
a.dV(s)
return B.e.ck(s,16)},
uW(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.q(a,f)
B.a.C(e,b)
B.a.C(e,c)
s=new Uint8Array(A.P(B.aE.ae(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.q(a,f)
B.a.C(p,s)
B.a.C(p,c)
o=A.rT(A.a1(s,0,16))
n=A.a1(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.a.C(m,p)
p=A.q(n,f)
B.a.C(p,m)
k=new Uint8Array(A.P(p))
new A.eq(o).dV(k)
j=new Uint8Array(k.subarray(16,A.c0(16,null,k.length)))
p=A.af(j)
o=new A.cf(j,0,16,p.i("cf<F.E>"))
o.eg(j,0,16,p.i("F.E"))
i=B.b.ag(o.W(0,new A.jO()),3)
o=[B.aE,B.bu,B.bv]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.eI()
g=o.bW(h)
if(g.w)A.r(A.L("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.ej(j,0,p)
g.br()
s=new Uint8Array(A.P(h.a.a))
if(q>=64){if(p===0)A.r(A.N())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.c0(0,32,s.length)))}},
i0(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.wU().jm(4294967296))
return J.bC(B.v.gH(new Uint32Array(A.P(r))))},
h6(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
jM:function jM(a,b){this.a=a
this.b=b},
jN:function jN(a){this.a=a},
jO:function jO(){},
bw(a){var s=t.S
s=new A.aZ(a,A.x(s,s),A.x(s,s))
s.hb(a)
return s},
ct(a){var s,r,q,p
A:{if(a instanceof A.w){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaI(),r=r.gq(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.M(p)+" "+A.ct(a))}s="<<"+B.a.cR(s)+">>"
break A}if(t.j.b(a)){s="["+J.hd(a,A.C1(),t.N).ao(0," ")+"]"
break A}s=A.M(a)
break A}return s},
tP(a,b){var s
A:{if(a instanceof A.w){s=b.u(a.a)
break A}if(t.f.b(a)){s=a.gaN()
s=s.P(s,new A.r5(b))
break A}if(t.j.b(a)){s=J.bB(a,new A.r6(b))
break A}s=!1
break A}return s},
iJ(a,b){var s,r,q
A:{if(a instanceof A.w){s=a.a
r=b.h(0,s)
r=new A.w(r==null?s:r)
break A}if(t.f.b(a)){r=a.fO(0,new A.rm(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.u(a);q.l();)r.push(A.iJ(q.gn(),b))
break A}r=a
break A}return r},
yO(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
w:function w(a){this.a=a},
aZ:function aZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jQ:function jQ(){},
c5:function c5(a){this.a=a},
r5:function r5(a){this.a=a},
r6:function r6(a){this.a=a},
rm:function rm(a){this.a=a},
a4:function a4(a,b){this.a=a
this.b=b},
v6(a,b){var s,r,q=A.b([],t.oO)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.z)(b),++r)q.push(A.vh(b[r]))
return new A.kf(a,q,A.x(t.B,t.eN))},
v7(a){return J.rP(a,0,new A.kl(),t.S)},
yt(a,b){var s,r,q,p,o,n,m,l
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
vh(a){var s=new A.bN(a,J.xr(a.a,new A.lY()))
s.hf(a)
return s},
vQ(a){var s=$.vR.h(0,a)
if(s==null){s=$.xf()
s=s.b.test(a)
$.vR.m(0,a,s)}return s},
vq(a){var s=new A.dH(A.b([],t.df),A.b([],t.fC))
s.d8(a)
return s},
kf:function kf(a,b,c){var _=this
_.a=a
_.b=b
_.w=_.r=_.f=_.e=_.d=_.c=$
_.x=c
_.y=0},
kl:function kl(){},
km:function km(a){this.a=a},
kj:function kj(a,b){this.a=a
this.b=b},
kk:function kk(a,b){this.a=a
this.b=b},
ki:function ki(a){this.a=a},
kh:function kh(a,b){this.a=a
this.b=b},
kg:function kg(a){this.a=a},
it:function it(){},
bN:function bN(a,b){var _=this
_.a=a
_.b=b
_.c=1/0
_.d=-1/0
_.f=_.e=$},
lY:function lY(){},
lX:function lX(a){this.a=a},
lW:function lW(a,b){this.a=a
this.b=b},
dH:function dH(a,b){this.a=$
this.b=a
this.c=b},
qX(){var s=0,r=A.Ap(t.o),q,p,o
var $async$qX=A.B7(function(a,b){if(a===1)return A.zd(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.zc(A.wI(A.cU(o.pdfAppStartPdfium()),t.X),$async$qX)
case 2:q=t.S
q=new A.qY(new A.fm(A.cU(o.pdfAppPdfium),A.x(q,q)))
if(typeof q=="function")A.r(A.b2("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.zj,q)
p[$.iK()]=q
o.onmessage=p
o.postMessage(A.tL(A.ah(["isReady",!0],t.N,t.y)),A.b([],t.kG))
return A.ze(null,r)}})
return A.zf($async$qX,r)},
qY:function qY(a){this.a=a},
yu(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a0.toString
t.f.a(a0)
s=new A.kr()
r=a0.h(0,"text")
r.toString
A.ao(r)
q=A.b([],t.u)
p=a0.h(0,"box")
p.toString
o=t.j
p=J.u(o.a(p))
while(p.l())q.push(s.$1(p.gn()))
p=s.$1(a0.h(0,"baseline"))
n=s.$1(a0.h(0,"size"))
m=a0.h(0,"color")
m.toString
m=B.c.A(A.an(m))
l=a0.h(0,"family")
l.toString
A.ao(l)
k=a0.h(0,"isBold")
k.toString
A.cT(k)
j=a0.h(0,"isItalic")
j.toString
A.cT(j)
i=a0.h(0,"isRightToLeft")
i.toString
A.cT(i)
h=a0.h(0,"isRightAligned")
h.toString
A.cT(h)
g=A.b([],t.ip)
f=a0.h(0,"letters")
f.toString
f=J.u(o.a(f))
while(f.l()){e=f.gn()
e.toString
o.a(e)
d=J.t(e)
c=d.h(e,0)
c.toString
A.ao(c)
b=s.$1(d.h(e,1))
a=s.$1(d.h(e,2))
d=d.h(e,3)
d.toString
g.push(new A.fP([A.cT(d),b,a,c]))}return new A.b9(r,q,p,n,m,l,k,j,i,h,g)},
Ch(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="Pattern matching error",a4=J.t(b0),a5=a4.gk(b0)===4,a6=a2,a7=a2,a8=a2
if(a5){s=a4.h(b0,0)
a6=a4.h(b0,1)
a7=a4.h(b0,2)
a8=a4.h(b0,3)}else s=a2
if(!a5)throw A.f(A.L(a3))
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
if(!a5)throw A.f(A.L(a3))
m=new A.rG()
a4=new A.av(A.tw(a9.a))
a4=a4.ao(a4," ")
if(typeof n!=="number")return n.aB()
if(typeof s!=="number")return A.B(s)
if(typeof a7!=="number")return A.B(a7)
if(typeof q!=="number")return q.aB()
if(typeof a6!=="number")return A.B(a6)
if(typeof a8!=="number")return A.B(a8)
if(typeof p!=="number")return p.fY()
if(typeof o!=="number")return o.fY()
a5=a9.c
l=a9.d
k=t.s
j=A.b(["/Text ["+a4+"]","/Box ["+new A.V(A.b([(n-s)/a7,(q-a6)/a8,p/a7,o/a8],t.u),t.n4.a(m),t.mK).ao(0," ")+"]","/Baseline "+A.M(m.$1((a5-a6)/a8)),"/Size "+A.M(m.$1(l/a8)),"/Color "+(a9.e>>>0),"/Look ["+B.a.bx(B.at,a9.f)+" "+new A.V(A.b([a9.r,a9.w,a9.x,a9.y],t.df),t.nZ.a(new A.rE()),t.iS).ao(0," ")+"]"],k)
i=new A.b8("")
h=A.vv(a9)
for(a4=a5-1,g=0;a5=h.length,g<a5;g=f){f=g+255
e=B.a.ah(h,g,Math.min(f,a5))
d=b2.$1(A.zH(a9,e))
a5=b1.by(B.a.gM(e).a,a4,1,1)
c=A.I(a5)
b=c.i("n(1)").a(new A.rF())
a=A.b([],k)
for(a0=1;a0<=e.length;++a0)a.push(B.h.bP(B.b.fT(a0,16),2,"0"))
a1=B.a.cR(a)
a5="q BT 3 Tr /"+d+" "+B.c.aD(l,4)+" Tf "+new A.V(a5,b,c.i("V<1,n>")).ao(0," ")+" Tm <"+a1+"> Tj ET Q\n"
i.a+=a5}a4=B.a.ao(j," ")
return new A.fz(i.B(0)+"EMC\n","/EditedLine <<"+a4+">> BDC\n")},
tw(a){var s,r,q,p=A.b([],t.t)
for(s=new A.fe(a);s.l();){r=s.d
if(r>=55296&&r<=57343)p.push(65533)
else{if(r>=32)q=r>=127&&r<=159||r===8232||r===8233
else q=!0
if(!q)p.push(r)}}return A.bJ(p,0,null)},
vv(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.cy,a0=A.q(A.a6(a1.z,0,t.ce),a)
B.a.a7(a0,new A.n6())
s=A.b([],t.lr)
for(a=A.a6(a0,0,a),r=J.u(a.a),q=a.b,a=new A.C(r,q,A.h(a).i("C<1>")),p=t.S,o=t.t;a.l();){n=a.c
n=n>=0?new A.v(q+n,r.gn()):A.r(A.N())
m=n.b.b
n=n.a+1
l=a0.length
if(n<l){if(!(n>=0))return A.a(a0,n)
k=a0[n].b.a[1]}else k=m.a[2]
n=m.a
j=Math.max(k-n[1],0)
l=A.q(new A.cN(A.tw(n[3])),p)
i=n[0]&&B.a.P(l,new A.n7())?A.b([32],o):l
if(n[0]){l=A.I(i).i("b5<1>")
h=l.i("V<a_.E,c>")
g=A.q(new A.V(new A.b5(i,l),l.i("c(a_.E)").a(A.BU()),h),h.i("a_.E"))}else g=i
f=n[0]?g.length-1:0
e=n[1]
for(n=A.a6(g,0,p),l=J.u(n.a),h=n.b,n=new A.C(l,h,A.h(n).i("C<1>"));n.l();){d=n.c
d=d>=0?new A.v(h+d,l.gn()):A.r(A.N())
c=d.a===f
b=c?j:0
B.a.p(s,new A.fJ(e,d.b,b))
if(c)e+=j}}return s},
zH(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n",a3=new A.nQ(a7),a4=a7.b,a5=a4.length,a6=a5===4
if(a6){if(1>=a5)return A.a(a4,1)
s=a4[1]
if(3>=a5)return A.a(a4,3)
r=a4[3]}else{s=null
r=null}if(!a6)throw A.f(A.L("Pattern matching error"))
if(typeof s!=="number")return A.B(s)
a5=a7.c-s
if(typeof r!=="number")return A.B(r)
q=a3.$1(a5-r)
p=a3.$1(a5)
a5=A.I(a8)
a6=t.s
a5=A.b(["0",q,a3.$1(new A.V(a8,a5.i("d(1)").a(new A.nO()),a5.i("V<1,d>")).W(0,B.n)),p],a6)
o=A.b(["1"],a6)
for(n=1;n<=a8.length;++n)o.push("/u"+n)
m=t.N
l=t.K
o=A.ah(["Type","/Encoding","Differences",o],m,l)
k=a8.length
j=A.b([],a6)
for(i=a8.length,h=0;h<a8.length;a8.length===i||(0,A.z)(a8),++h)j.push(a3.$1(a8[h].c))
g=A.ah(["Type","/Font","Subtype","/Type3","FontBBox",a5,"FontMatrix",B.cg,"Resources",B.z,"Encoding",o,"FirstChar","1","LastChar",""+k,"Widths",j],m,l)
f=new A.nP()
a5=A.b([],a6)
for(o=A.a6(a8,0,t.iH),m=J.u(o.a),l=o.b,o=new A.C(m,l,A.h(o).i("C<1>")),k=t.gS,j=k.i("as<F.E>"),k=k.i("F.E");o.l();){i=o.c
i=i>=0?new A.v(l+i,m.gn()):A.r(A.N())
e=A.M(f.$2(i.a+1,2))
d=A.b([],a6)
for(i=new A.av(A.bX(i.b.b)),i=new A.as(i,i.gk(0),j);i.l();){c=i.d
d.push(f.$2(c==null?k.a(c):c,4))}a5.push("<"+e+"> <"+B.a.cR(d)+">")}b=new A.b8(a2)
for(o=a2,a=0;m=a5.length,a<m;a=a0){a0=a+100
a1=B.a.ah(a5,a,Math.min(a0,m))
o=""+a1.length+" beginbfchar\n"+B.a.ao(a1,"\n")+"\nendbfchar\n"
o=b.a+=o}b.a=o+"endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n"
a5=B.o.ae(b.B(0))
a6=A.b([],a6)
for(o=a8.length,m=a7.d,h=0;h<a8.length;a8.length===o||(0,A.z)(a8),++h){l=A.M(Math.max(1,B.c.ar(a8[h].c/m*1000)))
a6.push(l+" 0 0 "+q+" "+l+" "+p+" d1")}return new A.fG(g,a5,a6)},
wt(a,b){var s,r=!1
if(b.a==="BDC"){s=b.b
if(s.length>1){r=B.a.gM(s)
r=B.j.ac(A.a1(a.a,r.b,r.c))==="/EditedLine"}}return r},
rH(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0={}
a0.a=null
s=a1.a
r=a1.b
a0.a=r
q=t.S
p=A.x(q,t.L)
o=A.x(q,t.y)
for(q=A.a6(r,0,t.bJ),n=J.u(q.a),m=q.b,q=new A.C(n,m,A.h(q).i("C<1>")),l=s.a,k=t.t;q.l();){j=q.c
j=j>=0?new A.v(m+j,n.gn()):A.r(A.N())
i=j.a
for(j=j.b.gcb(),h=j.$ti,j=new A.as(j,j.gk(0),h.i("as<a_.E>")),h=h.i("a_.E");j.l();){g=j.d
if(g==null)g=h.a(g)
f=o.h(0,g)
if(f==null){f=s.gb4()
if(g>>>0!==g||g>=f.length)return A.a(f,g)
f=f[g]
e=!1
if(f.a==="BDC"){f=f.b
if(f.length>1){f=B.a.gM(f)
f=B.j.ac(A.a1(l,f.b,f.c))==="/EditedLine"}else f=e}else f=e
o.m(0,g,f)}if(f){f=p.h(0,g)
if(f==null){f=A.b([],k)
p.m(0,g,f)
g=f}else g=f
J.b1(g,i)}}}q=A.b([],t.gC)
for(n=new A.aH(p,p.$ti.i("aH<1,2>")).gq(0);n.l();){m=n.d
d=m.a
c=m.b
m=J.a7(c)
if(!B.a.h(a0.a,m.gM(c)).b&&m.au(c,1).a9(0,new A.rI(a0))){m=s.gb4()
if(!(d>=0&&d<m.length))return A.a(m,d)
b=A.zE(s,B.a.gK(m[d].b))
if(b!=null){a=A.zB(s,d)
if(a!=null){if(!(d<m.length))return A.a(m,d)
q.push(new A.fQ([a,c,b,d,m[d].c]))}}}}return q},
zB(a,b){var s,r,q,p,o,n,m,l=null
for(s=a.gb4(),s=A.aM(s,b+1,l,A.I(s).c),r=s.$ti,s=new A.as(s,s.gk(0),r.i("as<a_.E>")),r=r.i("a_.E"),q=0,p=!1;s.l();){o=s.d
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
zE(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
if(a0.a!==B.b6)return b
s=A.x(t.N,t.v)
for(r=a0.d,q=a.a,p=0;o=p+1,n=r.length,o<n;p+=2){if(!(p<n))return A.a(r,p)
n=r[p]
n=B.j.ac(A.a1(q,n.b,n.c))
if(!(o<r.length))return A.a(r,o)
s.m(0,n,r[o])}m=new A.nH(s,a)
l=new A.nG(s,a)
k=m.$1("/Text")
j=m.$1("/Box")
i=m.$1("/Look")
h=l.$1("/Baseline")
g=l.$1("/Size")
f=l.$1("/Color")
s=J.t(k)
e=!1
if(s.gk(k)!==0)if(s.a9(k,new A.nD())){s=J.t(j)
if(s.gk(j)===4)if(s.a9(j,new A.nE()))if(s.h(j,2)>0)if(s.h(j,3)>0)if(h>-2)if(h<2)if(g>0)if(g<1000)if(f>=0)if(f<=4294967295){s=J.t(i)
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
for(r=k.length,d=0;d<k.length;k.length===r||(0,A.z)(k),++d)s.push(B.c.A(k[d]))
c=A.bJ(s,0,b)
if(c!==A.tw(c))return b
return new A.nF(c,j,h,new A.nI(),g,f,i)},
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
kr:function kr(){},
rG:function rG(){},
rE:function rE(){},
rF:function rF(){},
n6:function n6(){},
n7:function n7(){},
nQ:function nQ(a){this.a=a},
nO:function nO(){},
nP:function nP(){},
rI:function rI(a){this.a=a},
nH:function nH(a,b){this.a=a
this.b=b},
nG:function nG(a,b){this.a=a
this.b=b},
nD:function nD(){},
nE:function nE(){},
nI:function nI(){},
nF:function nF(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
wM(a){return v.mangledGlobalNames[a]},
Bw(a){var s=A.wm(a.e5(a.gk(0)).fU(),1)
return s},
wm(a,b){var s=A.z7(a,b)
return s},
z7(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
Bx(a,b){var s,r,q,p=a.length
if(p>=32)return A.zu(a,b)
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
zh(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
zu(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.w5
if(c7==null)c7=$.w5=A.zh(B.y)
s=c8.length
r=J.u0(B.e.gH(c8),c8.byteOffset,s)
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
if(n===1){r=a.gk(a)>2?a.ga6():a.h(0,0)
b.m(0,0,A.em(!B.bf.v(0,k)?B.c.bw(r):r,k,m))}else if(n===2){r=s>2?a.ga6():a.h(0,0)
b.m(0,0,A.em(!B.bf.v(0,k)?B.c.bw(r):r,k,m))
b.m(0,1,A.em(s===2?a.h(0,1):a.gF(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.em(a.h(0,q),k,m))
else if(s===2){p=A.em(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.em(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.em(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
bQ(a,b,c,d){var s,r=null,q=a.gX(),p=q==null?r:q.gR()
if(p==null)p=a.gR()
if(c==null)c=a.gR()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.a8()
return q}switch(c.a){case 3:s=new A.eG(new Uint8Array(d))
return A.bP(a,s,0)
case 0:return A.bP(a,new A.eB(d,0),0)
case 1:return A.bP(a,new A.eD(d,0),0)
case 2:q=d<3?1:2
s=new A.eF(d,new Uint8Array(q))
return A.bP(a,s,0)
case 4:s=new A.eC(new Uint16Array(d))
return A.bP(a,s,0)
case 5:s=new A.eE(new Uint32Array(d))
return A.bP(a,s,0)
case 6:s=new A.eA(new Int8Array(d))
return A.bP(a,s,0)
case 7:s=new A.ey(new Int16Array(d))
return A.bP(a,s,0)
case 8:s=new A.ez(new Int32Array(d))
return A.bP(a,s,0)
case 9:s=new A.ev(new Uint16Array(d))
return A.bP(a,s,0)
case 10:s=new A.ew(new Float32Array(d))
return A.bP(a,s,0)
case 11:s=new A.ex(new Float64Array(d))
return A.bP(a,s,0)}},
ar(a){return a.gk(a)<3?a.gI():0.299*a.gI()+0.587*a.gT()+0.114*a.gS()},
cA(a){var s,r,q,p=$.tZ()
p.$flags&2&&A.k(p)
p[0]=a
p=$.xb()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.aG==null)A.aU()
r=s>>>23&511
p=$.uh.c2()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.xN(s)},
xN(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.b.bU(o+(B.b.a0(1,s-1)-1)+(B.b.bb(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
aU(){var s,r,q,p,o,n=$.aG
if(n!=null)return n
s=new Uint32Array(65536)
$.aG=J.xj(B.v.gH(s),0,null)
n=new Uint16Array(512)
$.uh.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.xO(r)
n=$.aG
n.toString
return n},
xO(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
C0(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
if(!B.dO.v(0,b4))A.qw()
try{s=null
switch(b4){case"inspect":s=A.BH(b3,A.cM(b5.h(0,b0)))
break
case"arrange":r=A.b([],t.gy)
n=b5.h(0,"sources")
n.toString
l=t.j
n=J.u(l.a(n))
j=t.f
i=t.p
while(n.l()){q=n.gn()
g=q
g.toString
j.a(g)
e=g.h(0,"bytes")
e.toString
J.b1(r,new A.bm(i.a(e),A.eh(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.u(l.a(n))
j=t.q
while(n.l()){o=n.gn()
i=o
i.toString
a3=J.u2(l.a(i),j)
i=a3.a
g=J.t(i)
e=g.gk(i)===3
a4=a9
a5=a9
if(e){c=a3.$ti.y[1]
q=c.a(g.h(i,0))
a4=c.a(g.h(i,1))
a5=c.a(g.h(i,2))
a5=a5}else q=a9
if(!e)A.r(A.L(b2))
J.b1(p,new A.e1(J.rR(q),J.rR(a4),J.rR(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.Ba(b3,r,p,A.cT(n))
break
case"copyForPrinter":s=A.Bk(b3,A.cM(b5.h(0,b0)))
break
case"pictureToPdf":r=A.t5(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.an(p)
n=b5.h(0,"height")
n.toString
A.an(n)
l=A.iy(b5.h(0,"pageWidth"))
if(l==null)l=a9
j=A.iy(b5.h(0,"pageHeight"))
s=A.BV(r,n,j==null?a9:j,l,p)
break
case"readFields":s=A.BX(b3,A.cM(b5.h(0,b0)))
break
case"fill":r=A.cM(b5.h(0,b0))
n=A.b([],t.fT)
p=b5.h(0,"values")
p.toString
l=t.j
p=J.u(l.a(p))
while(p.l()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.t(j)
g=i.gk(j)===3
a6=a9
a7=a9
if(g){b=i.h(j,0)
a6=i.h(j,1)
a7=i.h(j,2)}else b=a9
if(!g)A.r(A.L(b2))
b.toString
J.b1(n,new A.eO(A.ao(b),A.eh(a6),A.vt(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.Bt(b3,r,n,A.yp(p,l.a(j)))
break
case"readComments":s=A.BW(b3,A.cM(b5.h(0,b0)))
break
case"changeComments":r=A.cM(b5.h(0,b0))
l=A.b([],t.hd)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.u(n.a(p))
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
j=A.aX(J.u2(n.a(i),g),g)
s=A.Be(b3,r,l,j,p)
break
case"shrink":r=A.cM(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.C4(b3,r,A.ao(p))
break
case"crop":r=A.cM(b5.h(0,b0))
i=A.x(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.u(n.a(p))
l=t.u
while(p.l()){h=p.gn()
j=h
j.toString
j=J.Y(n.a(j),0)
j.toString
j=B.c.A(A.an(j))
g=A.b([],l)
e=J.Y(h,1)
e.toString
e=J.u(n.a(e))
while(e.l()){f=e.gn()
c=f
c.toString
J.b1(g,A.an(c))}J.d0(i,j,g)}s=A.Bm(b3,r,i)
break
case"readPageItems":r=A.tM(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.BY(b3,r,B.c.A(A.an(p)))
break
case"editPages":r=A.tM(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.u(t.j.a(p))
while(p.l()){d=p.gn()
J.b1(e,A.y8(d))}s=A.Br(b3,r,e)
break
case"drawWithout":r=A.tM(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.A(A.an(p))
c=A.Z(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.u(l.a(n))
while(n.l()){b=n.gn()
j=b
j.toString
J.b1(c,B.c.A(A.an(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.u(l.a(n))
while(n.l()){a0=n.gn()
l=a0
l.toString
J.b1(a,A.an(l))}n=b5.h(0,"scale")
n.toString
n=A.Bq(b3,r,p,c,a,A.an(n))
s=A.ah(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.cM(b5.h(0,b0))
p=A.eh(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.C3(b3,r,p,A.cT(n))
break
default:r=A.d2(b4,"method",a9)
s=A.r(r)}a1=s
s=A.ah(["value",a1],t.N,t.X)
return s}catch(a8){s=A.aF(a8)
if(s instanceof A.O){a2=s
s=a2
return A.ah(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else if(s instanceof A.ht)return A.ah(["isFileGone",!0],t.N,t.X)
else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.t_.prototype={}
J.hI.prototype={
U(a,b){return a===b},
gG(a){return A.fb(a)},
B(a){return"Instance of '"+A.i_(a)+"'"},
gap(a){return A.cu(A.tp(this))}}
J.hK.prototype={
B(a){return String(a)},
gG(a){return a?519018:218159},
gap(a){return A.cu(t.y)},
$ia9:1,
$il:1}
J.eV.prototype={
U(a,b){return null==b},
B(a){return"null"},
gG(a){return 0},
$ia9:1,
$iaz:1}
J.eX.prototype={$iak:1}
J.cH.prototype={
gG(a){return 0},
B(a){return String(a)}}
J.hY.prototype={}
J.cj.prototype={}
J.ca.prototype={
B(a){var s=a[$.wQ()]
if(s==null)s=a[$.iK()]
if(s==null)return this.h7(a)
return"JavaScript function for "+J.cw(s)},
$ic7:1}
J.dY.prototype={
gG(a){return 0},
B(a){return String(a)}}
J.dZ.prototype={
gG(a){return 0},
B(a){return String(a)}}
J.y.prototype={
cE(a,b){return new A.c1(a,A.I(a).i("@<1>").L(b).i("c1<1,2>"))},
p(a,b){A.I(a).c.a(b)
a.$flags&1&&A.k(a,29)
a.push(b)},
jq(a,b){a.$flags&1&&A.k(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.jP(b,null))
return a.splice(b,1)[0]},
dY(a,b,c){A.I(a).c.a(c)
a.$flags&1&&A.k(a,"insert",2)
if(b<0||b>a.length)throw A.f(A.jP(b,null))
a.splice(b,0,c)},
bA(a,b,c){var s,r,q
A.I(a).i("e<1>").a(c)
a.$flags&2&&A.k(a,"setAll")
A.uX(b,0,a.length,"index")
for(s=J.u(c);s.l();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
af(a,b){var s
a.$flags&1&&A.k(a,"remove",1)
for(s=0;s<a.length;++s)if(J.G(a[s],b)){a.splice(s,1)
return!0}return!1},
cc(a,b){A.I(a).i("l(1)").a(b)
a.$flags&1&&A.k(a,16)
this.f2(a,b,!0)},
f2(a,b,c){var s,r,q,p,o
A.I(a).i("l(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.f(A.ab(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
bl(a,b){var s=A.I(a)
return new A.U(a,s.i("l(1)").a(b),s.i("U<1>"))},
cF(a,b,c){var s=A.I(a)
return new A.bh(a,s.L(c).i("e<1>(2)").a(b),s.i("@<1>").L(c).i("bh<1,2>"))},
C(a,b){var s
A.I(a).i("e<1>").a(b)
a.$flags&1&&A.k(a,"addAll",2)
if(Array.isArray(b)){this.hi(a,b)
return}for(s=J.u(b);s.l();)a.push(s.gn())},
hi(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.ab(a))
for(r=0;r<s;++r)a.push(b[r])},
bJ(a){a.$flags&1&&A.k(a,"clear","clear")
a.length=0},
aa(a,b){var s,r
A.I(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.f(A.ab(a))}},
aT(a,b,c){var s=A.I(a)
return new A.V(a,s.L(c).i("1(2)").a(b),s.i("@<1>").L(c).i("V<1,2>"))},
ao(a,b){var s,r=A.bV(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.M(a[s]))
return r.join(b)},
cR(a){return this.ao(a,"")},
cW(a,b){return A.aM(a,0,A.iE(b,"count",t.S),A.I(a).c)},
au(a,b){return A.aM(a,b,null,A.I(a).c)},
W(a,b){var s,r,q
A.I(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.f(A.N())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.f(A.ab(a))}return r},
bM(a,b,c,d){var s,r,q
d.a(b)
A.I(a).L(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.f(A.ab(a))}return r},
a1(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ah(a,b,c){if(b<0||b>a.length)throw A.f(A.am(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.f(A.am(c,b,a.length,"end",null))
if(b===c)return A.b([],A.I(a))
return A.b(a.slice(b,c),A.I(a))},
ck(a,b){return this.ah(a,b,null)},
ci(a,b,c){A.bv(b,c,a.length)
return A.aM(a,b,c,A.I(a).c)},
gM(a){if(a.length>0)return a[0]
throw A.f(A.N())},
gK(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.N())},
gd1(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.N())
throw A.f(A.xP())},
ai(a,b,c,d,e){var s,r,q,p
A.I(a).i("e<1>").a(d)
a.$flags&2&&A.k(a,5)
A.bv(b,c,a.length)
s=c-b
if(s===0)return
A.aD(e,"skipCount")
r=A.h(d)
r=A.dR(J.dN(d.a,e),r.c,r.y[1])
r=A.q(r,A.h(r).i("e.E"))
r.$flags=1
q=r
if(s>q.length)throw A.f(A.uk())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
aC(a,b,c,d){var s,r,q=A.I(a)
q.i("1?").a(d)
a.$flags&2&&A.k(a,"fillRange")
A.bv(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
P(a,b){var s,r
A.I(a).i("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.ab(a))}return!1},
a9(a,b){var s,r
A.I(a).i("l(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.ab(a))}return!0},
gfR(a){return new A.b5(a,A.I(a).i("b5<1>"))},
a7(a,b){var s,r,q,p,o,n=A.I(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.k(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.zY()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.al()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.el(b,2))
if(p>0)this.ig(a,p)},
b0(a){return this.a7(a,null)},
ig(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bx(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.G(a[s],b))return s}return-1},
v(a,b){var s
for(s=0;s<a.length;++s)if(J.G(a[s],b))return!0
return!1},
gJ(a){return a.length===0},
gab(a){return a.length!==0},
B(a){return A.rZ(a,"[","]")},
gq(a){return new J.d3(a,a.length,A.I(a).i("d3<1>"))},
gG(a){return A.fb(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.k(a,"set length","change the length of")
if(b<0)throw A.f(A.am(b,0,null,"newLength",null))
if(b>a.length)A.I(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.f(A.iF(a,b))
return a[b]},
m(a,b,c){A.I(a).c.a(c)
a.$flags&2&&A.k(a)
if(!(b>=0&&b<a.length))throw A.f(A.iF(a,b))
a[b]=c},
$iaO:1,
$iH:1,
$ie:1,
$ij:1}
J.hJ.prototype={
jB(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.i_(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.jm.prototype={}
J.d3.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.z(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iE:1}
J.d8.prototype={
ad(a,b){var s
A.an(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcP(b)
if(this.gcP(a)===s)return 0
if(this.gcP(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcP(a){return a===0?1/a<0:a<0},
A(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.f(A.aK(""+a+".toInt()"))},
aR(a){var s,r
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
js(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
Y(a,b,c){if(this.ad(b,c)>0)throw A.f(A.cX(b))
if(this.ad(a,b)<0)return b
if(this.ad(a,c)>0)return c
return a},
aD(a,b){var s
if(b>20)throw A.f(A.am(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcP(a))return"-"+s
return s},
fT(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.f(A.am(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.r(A.aK("Unexpected toString result: "+s))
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
d7(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.fa(a,b)},
a3(a,b){return(a|0)===a?a/b|0:this.fa(a,b)},
fa(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.aK("Result of truncating division is "+A.M(s)+": "+A.M(a)+" ~/ "+b))},
a0(a,b){if(b<0)throw A.f(A.cX(b))
return b>31?0:a<<b>>>0},
bE(a,b){return b>31?0:a<<b>>>0},
bU(a,b){var s
if(b<0)throw A.f(A.cX(b))
if(a>0)s=this.bF(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
D(a,b){var s
if(a>0)s=this.bF(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bb(a,b){if(0>b)throw A.f(A.cX(b))
return this.bF(a,b)},
bF(a,b){return b>31?0:a>>>b},
gap(a){return A.cu(t.q)},
$ibe:1,
$id:1,
$iD:1}
J.dX.prototype={
h1(a){return-a},
gfv(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a3(q,4294967296)
s+=32}return s-Math.clz32(q)},
gap(a){return A.cu(t.S)},
$ia9:1,
$ic:1}
J.eW.prototype={
gap(a){return A.cu(t.i)},
$ia9:1}
J.cF.prototype={
dP(a,b,c){var s=b.length
if(c>s)throw A.f(A.am(c,0,s,null,null))
return new A.iq(b,a,c)},
cv(a,b){return this.dP(a,b,0)},
fE(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.aA(a,r-s)},
fQ(a,b,c){A.uX(0,0,a.length,"startIndex")
return A.Ca(a,b,c,0)},
ed(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.d9){s=b.e
s=!(s==null?b.e=b.hu():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.hF(a,b)}},
hF(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.rM(b,a),s=s.gq(s),r=0,q=1;s.l();){p=s.gn()
o=p.gd2()
n=p.gbK()
q=n-o
if(q===0&&r===o)continue
B.a.p(m,this.b9(a,r,o))
r=n}if(r<a.length||q>0)B.a.p(m,this.aA(a,r))
return m},
d3(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
b9(a,b,c){return a.substring(b,A.bv(b,c,a.length))},
aA(a,b){return this.b9(a,b,null)},
cd(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.xU(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.xV(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
a2(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.bs)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
bP(a,b,c){var s=b-a.length
if(s<=0)return a
return this.a2(c,s)+a},
bN(a,b,c){var s
if(c<0||c>a.length)throw A.f(A.am(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
bx(a,b){return this.bN(a,b,0)},
jg(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
v(a,b){return A.C5(a,b,0)},
ad(a,b){var s
A.ao(b)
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
gap(a){return A.cu(t.N)},
gk(a){return a.length},
h(a,b){if(b>=a.length)throw A.f(A.iF(a,b))
return a[b]},
$iaO:1,
$ia9:1,
$ibe:1,
$ijF:1,
$in:1}
A.dx.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.t(b)
r=s.gk(b)
if(r===0)return
q=l.a+r
if(l.b.length<q)l.eG(q)
if(t.p.b(b))B.e.az(l.b,l.a,q,b)
else for(p=0;p<r;++p){o=l.b
n=l.a+p
m=s.h(b,p)
o.$flags&2&&A.k(o)
if(!(n>=0&&n<o.length))return A.a(o,n)
o[n]=m}l.a=q},
iD(a){var s=this,r=s.b,q=s.a
if(r.length===q)s.eG(q)
r=s.b
q=s.a
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=a
s.a=q+1},
eG(a){var s,r,q,p=a*2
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
if(r.a===0)return $.dM()
s=J.bD(B.e.gH(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dM()
return s},
gk(a){return this.a},
$irW:1}
A.cP.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.P(b))
B.a.p(this.b,s)
this.a=this.a+s.length},
bi(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dM()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.bJ(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.z)(s),++o,p=m){n=s[o]
m=p+n.length
B.e.az(q,p,m,n)}l.a=0
B.a.bJ(s)
return q},
gk(a){return this.a},
$irW:1}
A.ck.prototype={
gq(a){return new A.et(J.u(this.gaX()),A.h(this).i("et<1,2>"))},
gk(a){return J.aa(this.gaX())},
gJ(a){return J.iO(this.gaX())},
gab(a){return J.iP(this.gaX())},
au(a,b){var s=A.h(this)
return A.dR(J.dN(this.gaX(),b),s.c,s.y[1])},
a1(a,b){return A.h(this).y[1].a(J.iN(this.gaX(),b))},
gM(a){return A.h(this).y[1].a(J.d1(this.gaX()))},
gK(a){return A.h(this).y[1].a(J.rQ(this.gaX()))},
v(a,b){return J.rO(this.gaX(),b)},
B(a){return J.cw(this.gaX())}}
A.et.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iE:1}
A.d4.prototype={
gaX(){return this.a}}
A.fp.prototype={$iH:1}
A.fo.prototype={
h(a,b){return this.$ti.y[1].a(J.Y(this.a,b))},
m(a,b,c){var s=this.$ti
J.d0(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.xs(this.a,b)},
p(a,b){var s=this.$ti
J.b1(this.a,s.c.a(s.y[1].a(b)))},
a7(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.kQ(this,b)
J.u7(this.a,s)},
ci(a,b,c){var s=this.$ti
return A.dR(J.xq(this.a,b,c),s.c,s.y[1])},
ai(a,b,c,d,e){var s=this.$ti
J.xt(this.a,b,c,A.dR(s.i("e<2>").a(d),s.y[1],s.c),e)},
az(a,b,c,d){return this.ai(0,b,c,d,0)},
$iH:1,
$ij:1}
A.kQ.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.c1.prototype={
cE(a,b){return new A.c1(this.a,this.$ti.i("@<1>").L(b).i("c1<1,2>"))},
gaX(){return this.a}}
A.bS.prototype={
dR(a,b,c){return new A.bS(this.a,this.$ti.i("@<1,2>").L(b).L(c).i("bS<1,2,3,4>"))},
u(a){return this.a.u(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
C(a,b){var s=this.$ti
this.a.C(0,new A.bS(s.i("A<3,4>").a(b),s.i("bS<3,4,1,2>")))},
af(a,b){return this.$ti.i("4?").a(this.a.af(0,b))},
aa(a,b){this.a.aa(0,new A.iX(this,this.$ti.i("~(3,4)").a(b)))},
ga5(){var s=this.$ti
return A.dR(this.a.ga5(),s.c,s.y[2])},
gaN(){var s=this.$ti
return A.dR(this.a.gaN(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gab(a){var s=this.a
return s.gab(s)},
gaI(){var s=this.a.gaI(),r=this.$ti.i("a2<3,4>"),q=A.h(s)
return A.jv(s,q.L(r).i("1(e.E)").a(new A.iW(this)),q.i("e.E"),r)}}
A.iX.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.iW.prototype={
$1(a){var s=this.a.$ti
s.i("a2<1,2>").a(a)
return new A.a2(s.y[2].a(a.a),s.y[3].a(a.b),s.i("a2<3,4>"))},
$S(){return this.a.$ti.i("a2<3,4>(a2<1,2>)")}}
A.cG.prototype={
B(a){return"LateInitializationError: "+this.a}}
A.av.prototype={
gk(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.jS.prototype={}
A.H.prototype={}
A.a_.prototype={
gq(a){var s=this
return new A.as(s,s.gk(s),A.h(s).i("as<a_.E>"))},
gJ(a){return this.gk(this)===0},
gM(a){if(this.gk(this)===0)throw A.f(A.N())
return this.a1(0,0)},
gK(a){var s=this
if(s.gk(s)===0)throw A.f(A.N())
return s.a1(0,s.gk(s)-1)},
v(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.G(r.a1(0,s),b))return!0
if(q!==r.gk(r))throw A.f(A.ab(r))}return!1},
a9(a,b){var s,r,q=this
A.h(q).i("l(a_.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.a1(0,r)))return!1
if(s!==q.gk(q))throw A.f(A.ab(q))}return!0},
P(a,b){var s,r,q=this
A.h(q).i("l(a_.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.a1(0,r)))return!0
if(s!==q.gk(q))throw A.f(A.ab(q))}return!1},
ao(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.M(p.a1(0,0))
if(o!==p.gk(p))throw A.f(A.ab(p))
for(r=s,q=1;q<o;++q){r=r+b+A.M(p.a1(0,q))
if(o!==p.gk(p))throw A.f(A.ab(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.M(p.a1(0,q))
if(o!==p.gk(p))throw A.f(A.ab(p))}return r.charCodeAt(0)==0?r:r}},
bl(a,b){return this.ee(0,A.h(this).i("l(a_.E)").a(b))},
aT(a,b,c){var s=A.h(this)
return new A.V(this,s.L(c).i("1(a_.E)").a(b),s.i("@<a_.E>").L(c).i("V<1,2>"))},
W(a,b){var s,r,q,p=this
A.h(p).i("a_.E(a_.E,a_.E)").a(b)
s=p.gk(p)
if(s===0)throw A.f(A.N())
r=p.a1(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.a1(0,q))
if(s!==p.gk(p))throw A.f(A.ab(p))}return r},
au(a,b){return A.aM(this,b,null,A.h(this).i("a_.E"))},
b6(a,b){var s=A.q(this,A.h(this).i("a_.E"))
return s},
bG(a){return this.b6(0,!0)}}
A.cf.prototype={
eg(a,b,c,d){var s,r=this.b
A.aD(r,"start")
s=this.c
if(s!=null){A.aD(s,"end")
if(r>s)throw A.f(A.am(r,0,s,"start",null))}},
ghK(){var s=J.aa(this.a),r=this.c
if(r==null||r>s)return s
return r},
gir(){var s=J.aa(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.aa(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a1(a,b){var s=this,r=s.gir()+b
if(b<0||r>=s.ghK())throw A.f(A.hE(b,s.gk(0),s,null,"index"))
return J.iN(s.a,r)},
au(a,b){var s,r,q=this
A.aD(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.c4(q.$ti.i("c4<1>"))
return A.aM(q.a,s,r,q.$ti.c)},
cW(a,b){var s,r,q,p=this
A.aD(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.aM(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.aM(p.a,r,q,p.$ti.c)}},
b6(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.t(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.jl(0,n):J.um(0,n)}r=A.bV(s,m.a1(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.m(r,q,m.a1(n,o+q))
if(m.gk(n)<l)throw A.f(A.ab(p))}return r},
bG(a){return this.b6(0,!0)}}
A.as.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.t(q),o=p.gk(q)
if(r.b!==o)throw A.f(A.ab(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a1(q,s);++r.c
return!0},
$iE:1}
A.bG.prototype={
gq(a){var s=this.a
return new A.dc(s.gq(s),this.b,A.h(this).i("dc<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gM(a){var s=this.a
return this.b.$1(s.gM(s))},
gK(a){var s=this.a
return this.b.$1(s.gK(s))},
a1(a,b){var s=this.a
return this.b.$1(s.a1(s,b))}}
A.c3.prototype={$iH:1}
A.dc.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iE:1}
A.V.prototype={
gk(a){return J.aa(this.a)},
a1(a,b){return this.b.$1(J.iN(this.a,b))}}
A.U.prototype={
gq(a){return new A.bL(J.u(this.a),this.b,this.$ti.i("bL<1>"))},
aT(a,b,c){var s=this.$ti
return new A.bG(this,s.L(c).i("1(2)").a(b),s.i("@<1>").L(c).i("bG<1,2>"))}}
A.bL.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iE:1}
A.bh.prototype={
gq(a){return new A.eN(J.u(this.a),this.b,B.aB,this.$ti.i("eN<1,2>"))}}
A.eN.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.u(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iE:1}
A.du.prototype={
gq(a){var s=this.a
return new A.fk(s.gq(s),this.b,A.h(this).i("fk<1>"))}}
A.eJ.prototype={
gk(a){var s=this.a,r=s.gk(s)
s=this.b
if(r>s)return s
return r},
$iH:1}
A.fk.prototype={
l(){if(--this.b>=0)return this.a.l()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iE:1}
A.dv.prototype={
gq(a){return new A.dw(J.u(this.a),this.b,this.$ti.i("dw<1>"))}}
A.dw.prototype={
l(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.l()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iE:1}
A.ce.prototype={
au(a,b){A.dP(b,"count",t.S)
A.aD(b,"count")
return new A.ce(this.a,this.b+b,A.h(this).i("ce<1>"))},
gq(a){var s=this.a
return new A.fh(s.gq(s),this.b,A.h(this).i("fh<1>"))}}
A.dV.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
au(a,b){A.dP(b,"count",t.S)
A.aD(b,"count")
return new A.dV(this.a,this.b+b,this.$ti)},
$iH:1}
A.fh.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iE:1}
A.c4.prototype={
gq(a){return B.aB},
gJ(a){return!0},
gk(a){return 0},
gM(a){throw A.f(A.N())},
gK(a){throw A.f(A.N())},
a1(a,b){throw A.f(A.am(b,0,0,"index",null))},
v(a,b){return!1},
a9(a,b){this.$ti.i("l(1)").a(b)
return!0},
P(a,b){this.$ti.i("l(1)").a(b)
return!1},
bl(a,b){this.$ti.i("l(1)").a(b)
return this},
aT(a,b,c){this.$ti.L(c).i("1(2)").a(b)
return new A.c4(c.i("c4<0>"))},
au(a,b){A.aD(b,"count")
return this},
b6(a,b){var s=J.jl(0,this.$ti.c)
return s},
bG(a){return this.b6(0,!0)}}
A.eK.prototype={
l(){return!1},
gn(){throw A.f(A.N())},
$iE:1}
A.d7.prototype={
gk(a){return J.aa(this.a)},
gJ(a){return J.iO(this.a)},
gab(a){return J.iP(this.a)},
gM(a){return new A.v(this.b,J.d1(this.a))},
a1(a,b){return new A.v(b+this.b,J.iN(this.a,b))},
v(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.dI(s)){A.m(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.aB()
n=J.dN(this.a,p-this.b)
q=n.gq(n)
return q.l()&&J.G(q.gn(),o)}return!1},
au(a,b){A.dP(b,"count",t.S)
A.aD(b,"count")
return new A.d7(J.dN(this.a,b),b+this.b,A.h(this).i("d7<1>"))},
gq(a){return new A.C(J.u(this.a),this.b,A.h(this).i("C<1>"))}}
A.dU.prototype={
gK(a){var s,r=this.a,q=J.t(r),p=q.gk(r)
if(p<=0)throw A.f(A.N())
s=q.gK(r)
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
p=J.t(m)
return q<p.gk(m)&&J.G(p.a1(m,q),n)}return!1},
au(a,b){A.dP(b,"count",t.S)
A.aD(b,"count")
return new A.dU(J.dN(this.a,b),this.b+b,this.$ti)},
$iH:1}
A.C.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.v(this.b+s,this.a.gn()):A.r(A.N())},
$iE:1}
A.aj.prototype={
sk(a,b){throw A.f(A.aK("Cannot change the length of a fixed-length list"))},
p(a,b){A.af(a).i("aj.E").a(b)
throw A.f(A.aK("Cannot add to a fixed-length list"))}}
A.bK.prototype={
m(a,b,c){A.h(this).i("bK.E").a(c)
throw A.f(A.aK("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.f(A.aK("Cannot change the length of an unmodifiable list"))},
p(a,b){A.h(this).i("bK.E").a(b)
throw A.f(A.aK("Cannot add to an unmodifiable list"))},
a7(a,b){A.h(this).i("c(bK.E,bK.E)?").a(b)
throw A.f(A.aK("Cannot modify an unmodifiable list"))},
ai(a,b,c,d,e){A.h(this).i("e<bK.E>").a(d)
throw A.f(A.aK("Cannot modify an unmodifiable list"))},
az(a,b,c,d){return this.ai(0,b,c,d,0)}}
A.e7.prototype={}
A.b5.prototype={
gk(a){return J.aa(this.a)},
a1(a,b){var s=this.a,r=J.t(s)
return r.a1(s,r.gk(s)-1-b)}}
A.h0.prototype={}
A.v.prototype={$r:"+(1,2)",$s:1}
A.fz.prototype={$r:"+after,before(1,2)",$s:2}
A.fA.prototype={$r:"+borrows,here(1,2)",$s:3}
A.cR.prototype={$r:"+bounds,type(1,2)",$s:4}
A.co.prototype={$r:"+box,points(1,2)",$s:5}
A.fB.prototype={$r:"+bytes,dictionary(1,2)",$s:6}
A.fC.prototype={$r:"+bytes,number(1,2)",$s:7}
A.fD.prototype={$r:"+dictionary,jpeg(1,2)",$s:8}
A.dC.prototype={$r:"+dots,jpeg(1,2)",$s:9}
A.ed.prototype={$r:"+height,width(1,2)",$s:10}
A.fE.prototype={$r:"+isAfterGap,places(1,2)",$s:11}
A.dD.prototype={$r:"+(1,2,3)",$s:12}
A.fF.prototype={$r:"+above,number,object(1,2,3)",$s:13}
A.dE.prototype={$r:"+above,page,value(1,2,3)",$s:14}
A.ee.prototype={$r:"+bytes,filter,number(1,2,3)",$s:15}
A.fG.prototype={$r:"+dictionary,names,shapes(1,2,3)",$s:16}
A.cp.prototype={$r:"+end,start,text(1,2,3)",$s:17}
A.dF.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:18}
A.dG.prototype={$r:"+font,isDownward,scale(1,2,3)",$s:19}
A.fH.prototype={$r:"+isKnown,isRightToLeft,places(1,2,3)",$s:20}
A.fI.prototype={$r:"+line,picture,rect(1,2,3)",$s:21}
A.fJ.prototype={$r:"+start,unicode,width(1,2,3)",$s:22}
A.fK.prototype={$r:"+at,bottom,isLine,top(1,2,3,4)",$s:23}
A.fL.prototype={$r:"+box,ids,isAfterGap,text(1,2,3,4)",$s:24}
A.fM.prototype={$r:"+bytes,file,pages,password(1,2,3,4)",$s:25}
A.fN.prototype={$r:"+end,first,pieces,start(1,2,3,4)",$s:26}
A.fO.prototype={$r:"+end,gaps,origin,start(1,2,3,4)",$s:27}
A.fP.prototype={$r:"+isRightToLeft,left,right,text(1,2,3,4)",$s:28}
A.fQ.prototype={$r:"+end,ids,line,mark,start(1,2,3,4,5)",$s:29}
A.ef.prototype={$r:"+end,isNumber,room,start,word(1,2,3,4,5)",$s:30}
A.fR.prototype={$r:"+isLine,x1,x2,y1,y2(1,2,3,4,5)",$s:31}
A.dS.prototype={
dR(a,b,c){var s=A.h(this)
return A.ut(this,s.c,s.y[1],b,c)},
gJ(a){return this.gk(this)===0},
gab(a){return this.gk(this)!==0},
B(a){return A.t2(this)},
m(a,b,c){var s=A.h(this)
s.c.a(b)
s.y[1].a(c)
A.rX()},
af(a,b){A.rX()},
C(a,b){A.h(this).i("A<1,2>").a(b)
A.rX()},
gaI(){return new A.c_(this.iU(),A.h(this).i("c_<a2<1,2>>"))},
iU(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaI(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga5(),o=o.gq(o),n=A.h(s),m=n.y[1],n=n.i("a2<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.a2(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
fO(a,b,c,d){var s=A.x(c,d)
this.aa(0,new A.j2(this,A.h(this).L(c).L(d).i("a2<1,2>(3,4)").a(b),s))
return s},
$iA:1}
A.j2.prototype={
$2(a,b){var s=A.h(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.h(this.a).i("~(1,2)")}}
A.aw.prototype={
gk(a){return this.b.length},
geM(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
u(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.u(b))return null
return this.b[this.a[b]]},
aa(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.geM()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga5(){return new A.dA(this.geM(),this.$ti.i("dA<1>"))},
gaN(){return new A.dA(this.b,this.$ti.i("dA<2>"))}}
A.dA.prototype={
gk(a){return this.a.length},
gJ(a){return 0===this.a.length},
gab(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.cl(s,s.length,this.$ti.i("cl<1>"))}}
A.cl.prototype={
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
if(r==null){r=new A.da(s.$ti.i("da<1,2>"))
A.wk(s.a,r)
s.$map=r}return r},
u(a){return this.bo().u(a)},
h(a,b){return this.bo().h(0,b)},
aa(a,b){this.$ti.i("~(1,2)").a(b)
this.bo().aa(0,b)},
ga5(){var s=this.bo()
return new A.a8(s,A.h(s).i("a8<1>"))},
gaN(){var s=this.bo()
return new A.aI(s,A.h(s).i("aI<2>"))},
gk(a){return this.bo().a}}
A.dT.prototype={
p(a,b){A.h(this).c.a(b)
A.xG()}}
A.aT.prototype={
gk(a){return this.b},
gJ(a){return this.b===0},
gab(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.cl(s,s.length,r.$ti.i("cl<1>"))},
v(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
e8(a){return A.aX(this,this.$ti.c)}}
A.bi.prototype={
gk(a){return this.a.length},
gJ(a){return this.a.length===0},
gab(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.cl(s,s.length,this.$ti.i("cl<1>"))},
bo(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.da(o.$ti.i("da<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.z)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
v(a,b){return this.bo().u(b)},
e8(a){return A.aX(this,this.$ti.c)}}
A.hH.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.c9&&this.a.U(0,b.a)&&A.tH(this)===A.tH(b)},
gG(a){return A.hT(this.a,A.tH(this),B.A,B.A)},
B(a){var s=B.a.ao([A.cu(this.$ti.c)],", ")
return this.a.B(0)+" with "+("<"+s+">")}}
A.c9.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.BJ(A.pN(this.a),this.$ti)}}
A.jK.prototype={
$0(){return B.c.bw(1000*this.a.now())},
$S:21}
A.ff.prototype={}
A.kb.prototype={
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
A.f9.prototype={
B(a){return"Null check operator used on a null value"}}
A.hM.prototype={
B(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.i8.prototype={
B(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.jy.prototype={
B(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.eM.prototype={}
A.fV.prototype={
B(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$icO:1}
A.b3.prototype={
B(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.wN(r==null?"unknown":r)+"'"},
$ic7:1,
gjD(){return this},
$C:"$1",
$R:1,
$D:null}
A.hj.prototype={$C:"$0",$R:0}
A.hk.prototype={$C:"$2",$R:2}
A.i6.prototype={}
A.i5.prototype={
B(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.wN(s)+"'"}}
A.dQ.prototype={
U(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dQ))return!1
return this.$_target===b.$_target&&this.a===b.a},
gG(a){return(A.hb(this.a)^A.fb(this.$_target))>>>0},
B(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.i_(this.a)+"'")}}
A.i1.prototype={
B(a){return"RuntimeError: "+this.a}}
A.bt.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
gab(a){return this.a!==0},
ga5(){return new A.a8(this,A.h(this).i("a8<1>"))},
gaN(){return new A.aI(this,A.h(this).i("aI<2>"))},
gaI(){return new A.aH(this,A.h(this).i("aH<1,2>"))},
u(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.j8(a)},
j8(a){var s=this.d
if(s==null)return!1
return this.c8(this.ei(s,a),a)>=0},
C(a,b){A.h(this).i("A<1,2>").a(b).aa(0,new A.jo(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.j9(b)},
j9(a){var s,r,q=this.d
if(q==null)return null
s=this.ei(q,a)
r=this.c8(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.h(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.eh(s==null?q.b=q.dv():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.eh(r==null?q.c=q.dv():r,b,c)}else q.jb(b,c)},
jb(a,b){var s,r,q,p,o=this,n=A.h(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.dv()
r=o.cO(a)
q=s[r]
if(q==null)s[r]=[o.dw(a,b)]
else{p=o.c8(q,a)
if(p>=0)q[p].b=b
else q.push(o.dw(a,b))}},
af(a,b){var s=this
if(typeof b=="string")return s.f1(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.f1(s.c,b)
else return s.ja(b)},
ja(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cO(a)
r=n[s]
q=o.c8(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.fe(p)
if(r.length===0)delete n[s]
return p.b},
aa(a,b){var s,r,q=this
A.h(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.ab(q))
s=s.c}},
eh(a,b,c){var s,r=A.h(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.dw(b,c)
else s.b=c},
f1(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.fe(s)
delete a[b]
return s.b},
eQ(){this.r=this.r+1&1073741823},
dw(a,b){var s=this,r=A.h(s),q=new A.jr(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.eQ()
return q},
fe(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.eQ()},
cO(a){return J.bd(a)&1073741823},
ei(a,b){return a[this.cO(b)]},
c8(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.G(a[r].a,b))return r
return-1},
B(a){return A.t2(this)},
dv(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$it1:1}
A.jo.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.h(this.a).i("~(1,2)")}}
A.jr.prototype={}
A.a8.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.a0(s,s.r,s.e,this.$ti.i("a0<1>"))},
v(a,b){return this.a.u(b)},
aa(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.f(A.ab(s))
r=r.c}}}
A.a0.prototype={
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
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aC(s,s.r,s.e,this.$ti.i("aC<1>"))},
aa(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.f(A.ab(s))
r=r.c}}}
A.aC.prototype={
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
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.eY(s,s.r,s.e,this.$ti.i("eY<1,2>"))}}
A.eY.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ab(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a2(s.a,s.b,r.$ti.i("a2<1,2>"))
r.c=s.c
return!0}},
$iE:1}
A.da.prototype={
cO(a){return A.Bi(a)&1073741823},
c8(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.G(a[r].a,b))return r
return-1}}
A.qC.prototype={
$1(a){return this.a(a)},
$S:179}
A.qD.prototype={
$2(a,b){return this.a(a,b)},
$S:153}
A.qE.prototype={
$1(a){return this.a(A.ao(a))},
$S:149}
A.a5.prototype={
B(a){return this.fc(!1)},
fc(a){var s,r,q,p,o,n=this.hP(),m=this.cq(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.uR(o):l+A.M(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
hP(){var s,r=this.$s
while($.lv.length<=r)B.a.p($.lv,null)
s=$.lv[r]
if(s==null){s=this.ht()
B.a.m($.lv,r,s)}return s},
ht(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.jk(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(j,q,r[s])}}j=A.xZ(j,!1,k)
j.$flags=3
return j}}
A.b_.prototype={
cq(){return[this.a,this.b]},
U(a,b){if(b==null)return!1
return b instanceof A.b_&&this.$s===b.$s&&J.G(this.a,b.a)&&J.G(this.b,b.b)},
gG(a){return A.hT(this.$s,this.a,this.b,B.A)}}
A.b0.prototype={
cq(){return[this.a,this.b,this.c]},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.b0&&s.$s===b.$s&&J.G(s.a,b.a)&&J.G(s.b,b.b)&&J.G(s.c,b.c)},
gG(a){var s=this
return A.hT(s.$s,s.a,s.b,s.c)}}
A.bb.prototype={
cq(){return this.a},
U(a,b){if(b==null)return!1
return b instanceof A.bb&&this.$s===b.$s&&A.yP(this.a,b.a)},
gG(a){return A.hT(this.$s,A.J(this.a),B.A,B.A)}}
A.d9.prototype={
B(a){return"RegExp/"+this.a+"/"+this.b.flags},
geR(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.uo(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
hu(){var s,r=this.a
if(!B.h.v(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cJ(a){var s=this.b.exec(a)
if(s==null)return null
return new A.fu(s)},
dP(a,b,c){var s=b.length
if(c>s)throw A.f(A.am(c,0,s,null,null))
return new A.ia(this,b,c)},
cv(a,b){return this.dP(0,b,0)},
eE(a,b){var s,r=this.geR()
if(r==null)r=A.h1(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.fu(s)},
$ijF:1,
$iyi:1}
A.fu.prototype={
gd2(){return this.b.index},
gbK(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$ibW:1,
$ifd:1}
A.ia.prototype={
gq(a){return new A.e8(this.a,this.b,this.c)}}
A.e8.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.eE(l,s)
if(p!=null){m.d=p
o=p.gbK()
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
A.fj.prototype={
gbK(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.f(A.jP(b,null))
return this.c},
$ibW:1,
gd2(){return this.a}}
A.iq.prototype={
gq(a){return new A.ir(this.a,this.b,this.c)},
gM(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.fj(r,s)
throw A.f(A.N())}}
A.ir.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fj(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iE:1}
A.kR.prototype={
c2(){var s=this.b
if(s===this)throw A.f(A.jp(""))
return s}}
A.cI.prototype={
gap(a){return B.dV},
cD(a,b,c){A.bO(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
fq(a){return this.cD(a,0,null)},
fo(a,b,c){A.bO(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cC(a,b,c){A.bO(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
fp(a){return this.cC(a,0,null)},
cB(a,b,c){A.bO(a,b,c)
c=B.b.a3(a.byteLength-b,4)
return new Float32Array(a,b,c)},
fm(a){return this.cB(a,0,null)},
iE(a,b,c){A.bO(a,b,c)
c=B.b.a3(a.byteLength-b,8)
return new Float64Array(a,b,c)},
fn(a){return this.iE(a,0,null)},
cA(a,b,c){A.bO(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
fk(a){return this.cA(a,0,null)},
$ia9:1,
$icI:1,
$ier:1}
A.e_.prototype={$ie_:1}
A.f4.prototype={
gH(a){if(((a.$flags|0)&2)!==0)return new A.ix(a.buffer)
else return a.buffer},
i1(a,b,c,d){var s=A.am(b,0,c,d,null)
throw A.f(s)},
er(a,b,c,d){if(b>>>0!==b||b>c)this.i1(a,b,c,d)}}
A.ix.prototype={
cD(a,b,c){var s=A.uv(this.a,b,c)
s.$flags=3
return s},
fq(a){return this.cD(0,0,null)},
fo(a,b,c){var s=A.y5(this.a,b,c)
s.$flags=3
return s},
cC(a,b,c){var s=A.y6(this.a,b,c)
s.$flags=3
return s},
fp(a){return this.cC(0,0,null)},
cB(a,b,c){var s=A.y3(this.a,b,c)
s.$flags=3
return s},
fm(a){return this.cB(0,0,null)},
fn(a){var s=A.y4(this.a,0,null)
s.$flags=3
return s},
cA(a,b,c){var s=A.y1(this.a,b,c)
s.$flags=3
return s},
fk(a){return this.cA(0,0,null)},
$ier:1}
A.eZ.prototype={
gap(a){return B.dW},
$ia9:1,
$irV:1}
A.aP.prototype={
gk(a){return a.length},
f5(a,b,c,d,e){var s,r,q=a.length
this.er(a,b,q,"start")
this.er(a,c,q,"end")
if(b>c)throw A.f(A.am(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.b2(e,null))
r=d.length
if(r-e<s)throw A.f(A.L("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaO:1,
$ibk:1}
A.cJ.prototype={
h(a,b){A.cr(b,a,a.length)
return a[b]},
m(a,b,c){A.a3(c)
a.$flags&2&&A.k(a)
A.cr(b,a,a.length)
a[b]=c},
ai(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.k(a,5)
if(t.dQ.b(d)){this.f5(a,b,c,d,e)
return}this.ef(a,b,c,d,e)},
az(a,b,c,d){return this.ai(a,b,c,d,0)},
$iH:1,
$ie:1,
$ij:1}
A.bl.prototype={
m(a,b,c){A.m(c)
a.$flags&2&&A.k(a)
A.cr(b,a,a.length)
a[b]=c},
ai(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.k(a,5)
if(t.aj.b(d)){this.f5(a,b,c,d,e)
return}this.ef(a,b,c,d,e)},
az(a,b,c,d){return this.ai(a,b,c,d,0)},
$iH:1,
$ie:1,
$ij:1}
A.f_.prototype={
gap(a){return B.dX},
ah(a,b,c){return new Float32Array(a.subarray(b,A.c0(b,c,a.length)))},
$ia9:1,
$ij7:1}
A.f0.prototype={
gap(a){return B.dY},
ah(a,b,c){return new Float64Array(a.subarray(b,A.c0(b,c,a.length)))},
$ia9:1,
$ij8:1}
A.f1.prototype={
gap(a){return B.dZ},
h(a,b){A.cr(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int16Array(a.subarray(b,A.c0(b,c,a.length)))},
$ia9:1,
$ijg:1}
A.f2.prototype={
gap(a){return B.e_},
h(a,b){A.cr(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int32Array(a.subarray(b,A.c0(b,c,a.length)))},
$ia9:1,
$ijh:1}
A.f3.prototype={
gap(a){return B.e0},
h(a,b){A.cr(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int8Array(a.subarray(b,A.c0(b,c,a.length)))},
$ia9:1,
$iji:1}
A.f5.prototype={
gap(a){return B.e2},
h(a,b){A.cr(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint16Array(a.subarray(b,A.c0(b,c,a.length)))},
$ia9:1,
$ikd:1}
A.f6.prototype={
gap(a){return B.e3},
h(a,b){A.cr(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint32Array(a.subarray(b,A.c0(b,c,a.length)))},
$ia9:1,
$ie6:1}
A.f7.prototype={
gap(a){return B.e4},
gk(a){return a.length},
h(a,b){A.cr(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.c0(b,c,a.length)))},
$ia9:1,
$ike:1}
A.dd.prototype={
gap(a){return B.e5},
gk(a){return a.length},
h(a,b){A.cr(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8Array(a.subarray(b,A.c0(b,c,a.length)))},
ck(a,b){return this.ah(a,b,null)},
$ia9:1,
$idd:1,
$iX:1}
A.fv.prototype={}
A.fw.prototype={}
A.fx.prototype={}
A.fy.prototype={}
A.bI.prototype={
i(a){return A.fZ(v.typeUniverse,this,a)},
L(a){return A.vo(v.typeUniverse,this,a)}}
A.ig.prototype={}
A.iu.prototype={
B(a){return A.b7(this.a,null)}}
A.ie.prototype={
B(a){return this.a}}
A.eg.prototype={$ich:1}
A.kN.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:45}
A.kM.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:147}
A.kO.prototype={
$0(){this.a.$0()},
$S:39}
A.kP.prototype={
$0(){this.a.$0()},
$S:39}
A.m_.prototype={
hg(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.el(new A.m0(this,b),0),a)
else throw A.f(A.aK("`setTimeout()` not found."))},
fA(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.f(A.aK("Canceling a timer."))}}
A.m0.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:5}
A.ib.prototype={
dS(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.em(a)
else{s=r.a
if(q.i("d5<1>").b(a))s.eq(a)
else s.ev(a)}},
dT(a,b){var s
if(b==null)b=A.iV(a)
s=this.a
if(this.b)s.dg(new A.br(a,b))
else s.dc(new A.br(a,b))}}
A.mF.prototype={
$1(a){return this.a.$2(0,a)},
$S:27}
A.mG.prototype={
$2(a,b){this.a.$2(1,new A.eM(a,t.l.a(b)))},
$S:93}
A.pC.prototype={
$2(a,b){this.a(A.m(a),b)},
$S:98}
A.cq.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
ih(a,b){var s,r,q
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
o.d=null}q=o.ih(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.vi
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
o.a=A.vi
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.f(A.L("sync*"))}return!1},
fh(a){var s,r,q=this
if(a instanceof A.c_){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.p(r,q.a)
q.a=s
return 2}else{q.d=J.u(a)
return 2}},
$iE:1}
A.c_.prototype={
gq(a){return new A.cq(this.a(),this.$ti.i("cq<1>"))}}
A.br.prototype={
B(a){return A.M(this.a)},
$iag:1,
gbV(){return this.b}}
A.id.prototype={
dT(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.L("Future already completed"))
s.dc(A.zX(a,b))},
fB(a){return this.dT(a,null)}}
A.fn.prototype={
dS(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.L("Future already completed"))
s.em(r.i("1/").a(a))}}
A.dy.prototype={
jk(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.dJ(s,t.iW.a(this.d),a.a,t.y,t.K)},
j0(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.ii(l,q,m,a.b,o,n,t.l)
else p=l.dJ(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.aF(s))){if((r.c&1)!==0)throw A.f(A.b2("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.b2("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.aL.prototype={
fS(a,b,c){var s,r,q,p=this.$ti
p.L(c).i("1/(2)").a(a)
s=$.ap
if(s===B.G){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.f(A.d2(b,"onError",u.c))}else{r=p.c
a=s.f0(s,c.i("@<0/>").L(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.AH(b,s)}q=new A.aL(s,c.i("aL<0>"))
r=b==null?1:3
this.da(new A.dy(q,r,a,b,p.i("@<1>").L(c).i("dy<1,2>")))
return q},
fb(a,b,c){var s,r=this.$ti
r.L(c).i("1/(2)").a(a)
s=new A.aL($.ap,c.i("aL<0>"))
this.da(new A.dy(s,19,a,b,r.i("@<1>").L(c).i("dy<1,2>")))
return s},
io(a){this.a=this.a&1|16
this.c=a},
cn(a){this.a=a.a&30|this.a&1
this.c=a.c},
da(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.j_.a(r.c)
if((s.a&24)===0){s.da(a)
return}r.cn(s)}q=r.b
q.c3(q,new A.kV(r,a))}},
eW(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.j_.a(m.c)
if((n.a&24)===0){n.eW(a)
return}m.cn(n)}l.a=m.cu(a)
s=m.b
s.c3(s,new A.kZ(l,m))}},
ct(){var s=t.F.a(this.c)
this.c=null
return this.cu(s)},
cu(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
ev(a){var s,r=this
r.$ti.c.a(a)
s=r.ct()
r.a=8
r.c=a
A.ea(r,s)},
hs(a){var s=this.ct()
this.cn(a)
A.ea(this,s)},
dg(a){var s=this.ct()
this.io(a)
A.ea(this,s)},
em(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("d5<1>").b(a)){this.eq(a)
return}this.hj(a)},
hj(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.c3(s,new A.kX(r,a))},
eq(a){A.tb(this.$ti.i("d5<1>").a(a),this,!1)
return},
dc(a){var s
this.a^=2
s=this.b
s.c3(s,new A.kW(this,a))},
$id5:1}
A.kV.prototype={
$0(){A.ea(this.a,this.b)},
$S:5}
A.kZ.prototype={
$0(){A.ea(this.b,this.a.a)},
$S:5}
A.kY.prototype={
$0(){A.tb(this.a.a,this.b,!0)},
$S:5}
A.kX.prototype={
$0(){this.a.ev(this.b)},
$S:5}
A.kW.prototype={
$0(){this.a.dg(this.b)},
$S:5}
A.l1.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dK(p,t.mY.a(q.d),t.z)}catch(o){s=A.aF(o)
r=A.dK(o)
if(k.c&&t.w.a(k.b.a.c).a===s){q=k.a
q.c=t.w.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.iV(q)
n=k.a
n.c=new A.br(q,p)
q=n}q.b=!0
return}if(j instanceof A.aL&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.w.a(j.c)
q.b=!0}return}if(j instanceof A.aL){m=k.b.a
l=new A.aL(m.b,m.$ti)
j.fS(new A.l2(l,m),new A.l3(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:5}
A.l2.prototype={
$1(a){this.a.hs(this.b)},
$S:45}
A.l3.prototype={
$2(a,b){A.h1(a)
t.l.a(b)
this.a.dg(new A.br(a,b))},
$S:99}
A.l0.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.dJ(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.aF(k)
r=A.dK(k)
q=s
p=r
if(p==null)p=A.iV(q)
o=this.a
o.c=new A.br(q,p)
o.b=!0}},
$S:5}
A.l_.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.w.a(l.a.a.c)
p=l.b
if(p.a.jk(s)&&p.a.e!=null){p.c=p.a.j0(s)
p.b=!1}}catch(o){r=A.aF(o)
q=A.dK(o)
p=t.w.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.iV(p)
m=l.b
m.c=new A.br(p,n)
p=m}p.b=!0}},
$S:5}
A.ic.prototype={}
A.ip.prototype={}
A.kw.prototype={
ju(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.dK(o,a,t.o)
return q}catch(p){s=A.aF(p)
r=A.dK(p)
o.dr(o,s,r)}},
fu(a,b){return new A.ky(this,this.f_(this,b.i("0()").a(a),b),b)},
iF(a){return new A.kx(this,this.f_(this,t.M.a(a),t.o))},
h(a,b){var s,r
while(!1){s=null.gjK(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
dr(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.AL(b,c)
return}r=s.gea()
q=r.gjH()
p=$.ap
try{$.ap=q
s.j_(r,r.gdB(),a,b,c)
$.ap=p}catch(m){o=A.aF(m)
n=A.dK(m)
$.ap=p
l=b===o?c:n
q.dr(r,o,l)}},
dK(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.ap
if(r===a)return b.$0()
s=r
$.ap=a
try{r=b.$0()
return r}finally{$.ap=s}q=null.gea()
return null.jI(q,q.gdB(),a,b)},
dJ(a,b,c,d,e){var s,r,q
d.i("@<0>").L(e).i("1(2)").a(b)
e.a(c)
r=$.ap
if(r===a)return b.$1(c)
s=r
$.ap=a
try{r=b.$1(c)
return r}finally{$.ap=s}q=null.gea()
return null.j_(q,q.gdB(),a,b,c)},
ii(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").L(f).L(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.ap
if(r===a)return b.$2(c,d)
s=r
$.ap=a
try{r=b.$2(c,d)
return r}finally{$.ap=s}q=null.gea()
return null.jJ(q,q.gdB(),a,b,c,d)},
f_(a,b,c){c.i("0()").a(b)
return b},
f0(a,b,c,d){c.i("@<0>").L(d).i("1(2)").a(b)
return b},
eZ(a,b,c,d,e){c.i("@<0>").L(d).L(e).i("1(2,3)").a(b)
return b},
hL(a,b,c){return null},
c3(a,b){A.AM(a,t.M.a(b))
return},
eA(a,b,c){t.M.a(c)
return A.v2(b,B.G!==a?a.fu(c,t.o):c)}}
A.ky.prototype={
$0(){var s=this.a
return s.dK(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.kx.prototype={
$0(){return this.a.ju(this.b)},
$S:5}
A.oQ.prototype={
$0(){A.xM(this.a,this.b)},
$S:5}
A.eb.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
gab(a){return this.a!==0},
ga5(){return new A.dz(this,this.$ti.i("dz<1>"))},
gaN(){var s=this.$ti
return A.jv(new A.dz(this,s.i("dz<1>")),new A.lb(this),s.c,s.y[1])},
u(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.hw(a)},
hw(a){var s=this.d
if(s==null)return!1
return this.bm(this.eF(s,a),a)>=0},
C(a,b){this.$ti.i("A<1,2>").a(b).aa(0,new A.la(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.tc(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.tc(q,b)
return r}else return this.hT(b)},
hT(a){var s,r,q=this.d
if(q==null)return null
s=this.eF(q,a)
r=this.bm(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.el(s==null?m.b=A.td():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.el(r==null?m.c=A.td():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.td()
p=A.hb(b)&1073741823
o=q[p]
if(o==null){A.te(q,p,[b,c]);++m.a
m.e=null}else{n=m.bm(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.bY(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.bY(s.c,b)
else return s.dI(b)},
dI(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=A.hb(a)&1073741823
r=n[s]
q=o.bm(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
aa(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.ex()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.f(A.ab(m))}},
ex(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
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
el(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.te(a,b,c)},
bY(a,b){var s
if(a!=null&&a[b]!=null){s=this.$ti.y[1].a(A.tc(a,b))
delete a[b];--this.a
this.e=null
return s}else return null},
eF(a,b){return a[A.hb(b)&1073741823]}}
A.lb.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.la.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.ec.prototype={
bm(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.dz.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gab(a){return this.a.a!==0},
gq(a){var s=this.a
return new A.fr(s,s.ex(),this.$ti.i("fr<1>"))},
v(a,b){return this.a.u(b)}}
A.fr.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.f(A.ab(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iE:1}
A.by.prototype={
eS(){return new A.by(A.h(this).i("by<1>"))},
gq(a){var s=this,r=new A.cm(s,s.r,A.h(s).i("cm<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gJ(a){return this.a===0},
gab(a){return this.a!==0},
v(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.hv(b)},
hv(a){var s=this.d
if(s==null)return!1
return this.bm(s[this.dh(a)],a)>=0},
gM(a){var s=this.e
if(s==null)throw A.f(A.L("No elements"))
return A.h(this).c.a(s.a)},
gK(a){var s=this.f
if(s==null)throw A.f(A.L("No elements"))
return A.h(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.h(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.ek(s==null?q.b=A.tg():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.ek(r==null?q.c=A.tg():r,b)}else return q.hh(b)},
hh(a){var s,r,q,p=this
A.h(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.tg()
r=p.dh(a)
q=s[r]
if(q==null)s[r]=[p.df(a)]
else{if(p.bm(q,a)>=0)return!1
q.push(p.df(a))}return!0},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.bY(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.bY(s.c,b)
else return s.dI(b)},
dI(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.dh(a)
r=n[s]
q=o.bm(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.eu(p)
return!0},
ek(a,b){A.h(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.df(b)
return!0},
bY(a,b){var s
if(a==null)return!1
s=t.g.a(a[b])
if(s==null)return!1
this.eu(s)
delete a[b]
return!0},
es(){this.r=this.r+1&1073741823},
df(a){var s,r=this,q=new A.ih(A.h(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.es()
return q},
eu(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.es()},
dh(a){return J.bd(a)&1073741823},
bm(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.G(a[r].a,b))return r
return-1},
$iuq:1}
A.ih.prototype={}
A.cm.prototype={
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
gq(a){return new A.as(a,this.gk(a),A.af(a).i("as<F.E>"))},
a1(a,b){return this.h(a,b)},
gJ(a){return this.gk(a)===0},
gab(a){return!this.gJ(a)},
gM(a){if(this.gk(a)===0)throw A.f(A.N())
return this.h(a,0)},
gK(a){if(this.gk(a)===0)throw A.f(A.N())
return this.h(a,this.gk(a)-1)},
v(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.G(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.f(A.ab(a))}return!1},
a9(a,b){var s,r
A.af(a).i("l(F.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(!b.$1(this.h(a,r)))return!1
if(s!==this.gk(a))throw A.f(A.ab(a))}return!0},
P(a,b){var s,r
A.af(a).i("l(F.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.f(A.ab(a))}return!1},
ao(a,b){var s
if(this.gk(a)===0)return""
s=A.t8("",a,b)
return s.charCodeAt(0)==0?s:s},
bl(a,b){var s=A.af(a)
return new A.U(a,s.i("l(F.E)").a(b),s.i("U<F.E>"))},
aT(a,b,c){var s=A.af(a)
return new A.V(a,s.L(c).i("1(F.E)").a(b),s.i("@<F.E>").L(c).i("V<1,2>"))},
cF(a,b,c){var s=A.af(a)
return new A.bh(a,s.L(c).i("e<1>(F.E)").a(b),s.i("@<F.E>").L(c).i("bh<1,2>"))},
W(a,b){var s,r,q,p=this
A.af(a).i("F.E(F.E,F.E)").a(b)
s=p.gk(a)
if(s===0)throw A.f(A.N())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gk(a))throw A.f(A.ab(a))}return r},
bM(a,b,c,d){var s,r,q
d.a(b)
A.af(a).L(d).i("1(1,F.E)").a(c)
s=this.gk(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.h(a,q))
if(s!==this.gk(a))throw A.f(A.ab(a))}return r},
au(a,b){return A.aM(a,b,null,A.af(a).i("F.E"))},
cW(a,b){return A.aM(a,0,A.iE(b,"count",t.S),A.af(a).i("F.E"))},
b6(a,b){var s,r,q,p,o=this
if(o.gJ(a)){s=J.jl(0,A.af(a).i("F.E"))
return s}r=o.h(a,0)
q=A.bV(o.gk(a),r,!0,A.af(a).i("F.E"))
for(p=1;p<o.gk(a);++p)B.a.m(q,p,o.h(a,p))
return q},
bG(a){return this.b6(a,!0)},
p(a,b){var s
A.af(a).i("F.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.m(a,s,b)},
cE(a,b){return new A.c1(a,A.af(a).i("@<F.E>").L(b).i("c1<1,2>"))},
a7(a,b){var s,r=A.af(a)
r.i("c(F.E,F.E)?").a(b)
s=b==null?A.Bg():b
A.i4(a,0,this.gk(a)-1,s,r.i("F.E"))},
ah(a,b,c){var s,r=this.gk(a)
if(c==null)c=r
A.bv(b,c,r)
s=A.q(this.ci(a,b,c),A.af(a).i("F.E"))
return s},
ci(a,b,c){A.bv(b,c,this.gk(a))
return A.aM(a,b,c,A.af(a).i("F.E"))},
aC(a,b,c,d){var s,r,q=A.af(a)
q.i("F.E?").a(d)
s=d==null?q.i("F.E").a(d):d
A.bv(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
ai(a,b,c,d,e){var s,r,q,p,o
A.af(a).i("e<F.E>").a(d)
A.bv(b,c,this.gk(a))
s=c-b
if(s===0)return
A.aD(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dN(d,e).b6(0,!1)
r=0}p=J.t(q)
if(r+s>p.gk(q))throw A.f(A.uk())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
az(a,b,c,d){return this.ai(a,b,c,d,0)},
bN(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.G(this.h(a,s),b))return s
return-1},
bx(a,b){return this.bN(a,b,0)},
bA(a,b,c){var s,r
A.af(a).i("e<F.E>").a(c)
if(t.j.b(c))this.az(a,b,b+c.length,c)
else for(s=J.u(c);s.l();b=r){r=b+1
this.m(a,b,s.gn())}},
gfR(a){return new A.b5(a,A.af(a).i("b5<F.E>"))},
B(a){return A.rZ(a,"[","]")},
$iH:1,
$ie:1,
$ij:1}
A.S.prototype={
dR(a,b,c){var s=A.h(this)
return A.ut(this,s.i("S.K"),s.i("S.V"),b,c)},
aa(a,b){var s,r,q,p=A.h(this)
p.i("~(S.K,S.V)").a(b)
for(s=this.ga5(),s=s.gq(s),p=p.i("S.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
C(a,b){A.h(this).i("A<S.K,S.V>").a(b).aa(0,new A.js(this))},
fV(a,b,c){var s,r=this,q=A.h(r)
q.i("S.K").a(a)
q.i("S.V(S.V)").a(b)
q.i("S.V()?").a(c)
if(r.u(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("S.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.f(A.d2(a,"key","Key not in map."))},
gaI(){var s=this.ga5(),r=A.h(this).i("a2<S.K,S.V>"),q=A.h(s)
return A.jv(s,q.L(r).i("1(e.E)").a(new A.jt(this)),q.i("e.E"),r)},
fO(a,b,c,d){var s,r,q,p,o,n=A.h(this)
n.L(c).L(d).i("a2<1,2>(S.K,S.V)").a(b)
s=A.x(c,d)
for(r=this.ga5(),r=r.gq(r),n=n.i("S.V");r.l();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
cc(a,b){var s,r,q,p,o,n=this,m=A.h(n)
m.i("l(S.K,S.V)").a(b)
s=A.b([],m.i("y<S.K>"))
for(r=n.ga5(),r=r.gq(r),m=m.i("S.V");r.l();){q=r.gn()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.p(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.z)(s),++o)n.af(0,s[o])},
u(a){return this.ga5().v(0,a)},
gk(a){var s=this.ga5()
return s.gk(s)},
gJ(a){var s=this.ga5()
return s.gJ(s)},
gab(a){var s=this.ga5()
return s.gab(s)},
gaN(){return new A.fs(this,A.h(this).i("fs<S.K,S.V>"))},
B(a){return A.t2(this)},
$iA:1}
A.js.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.i("S.K").a(a),r.i("S.V").a(b))},
$S(){return A.h(this.a).i("~(S.K,S.V)")}}
A.jt.prototype={
$1(a){var s=this.a,r=A.h(s)
r.i("S.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("S.V").a(s)
return new A.a2(a,s,r.i("a2<S.K,S.V>"))},
$S(){return A.h(this.a).i("a2<S.K,S.V>(S.K)")}}
A.ju.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.M(a)
r.a=(r.a+=s)+": "
s=A.M(b)
r.a+=s},
$S:44}
A.fs.prototype={
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gab(a){var s=this.a
return s.gab(s)},
gM(a){var s=this.a,r=s.ga5()
r=s.h(0,r.gM(r))
return r==null?this.$ti.y[1].a(r):r},
gK(a){var s=this.a,r=s.ga5()
r=s.h(0,r.gK(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.ga5()
return new A.ft(r.gq(r),s,this.$ti.i("ft<1,2>"))}}
A.ft.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iE:1}
A.cd.prototype={
gJ(a){return this.gk(this)===0},
gab(a){return this.gk(this)!==0},
C(a,b){var s
for(s=J.u(A.h(this).i("e<1>").a(b));s.l();)this.p(0,s.gn())},
iK(a){var s
for(s=J.u(a);s.l();)if(!this.v(0,s.gn()))return!1
return!0},
bt(a){var s,r,q=this.e8(0)
for(s=this.gq(this);s.l();){r=s.gn()
if(a.v(0,r))q.af(0,r)}return q},
aT(a,b,c){var s=A.h(this)
return new A.c3(this,s.L(c).i("1(2)").a(b),s.i("@<1>").L(c).i("c3<1,2>"))},
B(a){return A.rZ(this,"{","}")},
bl(a,b){var s=A.h(this)
return new A.U(this,s.i("l(1)").a(b),s.i("U<1>"))},
W(a,b){var s,r
A.h(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.l())throw A.f(A.N())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
a9(a,b){var s
A.h(this).i("l(1)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
P(a,b){var s
A.h(this).i("l(1)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
au(a,b){return A.v_(this,b,A.h(this).c)},
gM(a){var s=this.gq(this)
if(!s.l())throw A.f(A.N())
return s.gn()},
gK(a){var s,r=this.gq(this)
if(!r.l())throw A.f(A.N())
do s=r.gn()
while(r.l())
return s},
a1(a,b){var s,r
A.aD(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.f(A.hE(b,b-r,this,null,"index"))},
$iH:1,
$ie:1,
$iaJ:1}
A.fT.prototype={
bt(a){var s,r,q,p=this,o=p.eS()
for(s=A.aA(p,p.r,A.h(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.v(0,q))o.p(0,q)}return o},
e8(a){var s=this.eS()
s.C(0,this)
return s}}
A.iw.prototype={
ae(a){var s,r,q=a.length,p=A.bv(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.f(A.d2(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.iv.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bv(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.f(A.j9("Invalid value in input: "+p,null,null))
return this.hy(a,0,r)}}return A.bJ(a,0,r)},
hy(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.bX((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.hi.prototype={$ibY:1}
A.eu.prototype={}
A.ax.prototype={
bW(a){A.h(this).i("bY<ax.T>").a(a)
throw A.f(A.aK("This converter does not support chunked conversions: "+this.B(0)))}}
A.hp.prototype={}
A.jb.prototype={
B(a){return"element"}}
A.hv.prototype={
hx(a,b,c){var s,r,q,p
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
A.hN.prototype={
ac(a){var s
t.L.a(a)
s=B.ca.ae(a)
return s}}
A.hP.prototype={}
A.hO.prototype={}
A.i9.prototype={
ae(a){var s,r,q,p=a.length,o=A.bv(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.m2(s)
if(r.hQ(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.dO()}return B.e.ah(s,0,r.b)}}
A.m2.prototype={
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
iA(a,b){var s,r,q,p,o,n=this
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
hQ(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.iA(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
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
A.ho.prototype={
$0(){var s=this
return A.r(A.b2("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:62}
A.bf.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.bf&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gG(a){return A.hT(this.a,this.b,B.A,B.A)},
ad(a,b){var s
t.cs.a(b)
s=B.b.ad(this.a,b.a)
if(s!==0)return s
return B.b.ad(this.b,b.b)},
jA(){var s=this
if(s.c)return s
return new A.bf(s.a,s.b,!0)},
B(a){var s=this,r=A.ue(A.hZ(s)),q=A.c2(A.uP(s)),p=A.c2(A.uL(s)),o=A.c2(A.uM(s)),n=A.c2(A.uO(s)),m=A.c2(A.uQ(s)),l=A.j3(A.uN(s)),k=s.b,j=k===0?"":A.j3(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
jz(){var s=this,r=A.hZ(s)>=-9999&&A.hZ(s)<=9999?A.ue(A.hZ(s)):A.xJ(A.hZ(s)),q=A.c2(A.uP(s)),p=A.c2(A.uL(s)),o=A.c2(A.uM(s)),n=A.c2(A.uO(s)),m=A.c2(A.uQ(s)),l=A.j3(A.uN(s)),k=s.b,j=k===0?"":A.j3(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ibe:1}
A.cz.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.cz&&this.a===b.a},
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
return s+m+":"+q+r+":"+o+p+"."+B.h.bP(B.b.B(n%1e6),6,"0")},
$ibe:1}
A.kT.prototype={
B(a){return this.b1()}}
A.ag.prototype={
gbV(){return A.yc(this)}}
A.hg.prototype={
B(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.j6(s)
return"Assertion failed"}}
A.ch.prototype={}
A.bE.prototype={
gdl(){return"Invalid argument"+(!this.a?"(s)":"")},
gdk(){return""},
B(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.M(p),n=s.gdl()+q+o
if(!s.a)return n
return n+s.gdk()+": "+A.j6(s.gdZ())},
gdZ(){return this.b}}
A.cc.prototype={
gdZ(){return A.iy(this.b)},
gdl(){return"RangeError"},
gdk(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.M(q):""
else if(q==null)s=": Not greater than or equal to "+A.M(r)
else if(q>r)s=": Not in inclusive range "+A.M(r)+".."+A.M(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.M(r)
return s}}
A.hD.prototype={
gdZ(){return A.m(this.b)},
gdl(){return"RangeError"},
gdk(){if(A.m(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$icc:1,
gk(a){return this.f}}
A.fl.prototype={
B(a){return"Unsupported operation: "+this.a}}
A.i7.prototype={
B(a){return"UnimplementedError: "+this.a}}
A.dt.prototype={
B(a){return"Bad state: "+this.a}}
A.hm.prototype={
B(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.j6(s)+"."}}
A.hU.prototype={
B(a){return"Out of Memory"},
gbV(){return null},
$iag:1}
A.fi.prototype={
B(a){return"Stack Overflow"},
gbV(){return null},
$iag:1}
A.kU.prototype={
B(a){return"Exception: "+this.a}}
A.c6.prototype={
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
k=""}return g+l+B.h.b9(e,i,j)+k+"\n"+B.h.a2(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.M(f)+")"):g}}
A.e.prototype={
cE(a,b){return A.dR(this,A.h(this).i("e.E"),b)},
aT(a,b,c){var s=A.h(this)
return A.jv(this,s.L(c).i("1(e.E)").a(b),s.i("e.E"),c)},
bl(a,b){var s=A.h(this)
return new A.U(this,s.i("l(e.E)").a(b),s.i("U<e.E>"))},
cF(a,b,c){var s=A.h(this)
return new A.bh(this,s.L(c).i("e<1>(e.E)").a(b),s.i("@<e.E>").L(c).i("bh<1,2>"))},
v(a,b){var s
for(s=this.gq(this);s.l();)if(J.G(s.gn(),b))return!0
return!1},
W(a,b){var s,r
A.h(this).i("e.E(e.E,e.E)").a(b)
s=this.gq(this)
if(!s.l())throw A.f(A.N())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
bM(a,b,c,d){var s,r
d.a(b)
A.h(this).L(d).i("1(1,e.E)").a(c)
for(s=this.gq(this),r=b;s.l();)r=c.$2(r,s.gn())
return r},
a9(a,b){var s
A.h(this).i("l(e.E)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
ao(a,b){var s,r,q=this.gq(this)
if(!q.l())return""
s=J.cw(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.cw(q.gn())
while(q.l())}else{r=s
do r=r+b+J.cw(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
P(a,b){var s
A.h(this).i("l(e.E)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
b6(a,b){var s=A.h(this).i("e.E")
if(b)s=A.q(this,s)
else{s=A.q(this,s)
s.$flags=1
s=s}return s},
bG(a){return this.b6(0,!0)},
gk(a){var s,r=this.gq(this)
for(s=0;r.l();)++s
return s},
gJ(a){return!this.gq(this).l()},
gab(a){return!this.gJ(this)},
jw(a,b){var s=A.h(this)
return new A.dv(this,s.i("l(e.E)").a(b),s.i("dv<e.E>"))},
au(a,b){return A.v_(this,b,A.h(this).i("e.E"))},
gM(a){var s=this.gq(this)
if(!s.l())throw A.f(A.N())
return s.gn()},
gK(a){var s,r=this.gq(this)
if(!r.l())throw A.f(A.N())
do s=r.gn()
while(r.l())
return s},
iW(a,b,c){var s,r=A.h(this)
r.i("l(e.E)").a(b)
r.i("e.E()?").a(c)
for(r=this.gq(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
a1(a,b){var s,r
A.aD(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.f(A.hE(b,b-r,this,null,"index"))},
B(a){return A.xR(this,"(",")")}}
A.fq.prototype={
a1(a,b){var s=this.a
if(0>b||b>=s)A.r(A.hE(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.a2.prototype={
B(a){return"MapEntry("+A.M(this.a)+": "+A.M(this.b)+")"}}
A.az.prototype={
gG(a){return A.p.prototype.gG.call(this,0)},
B(a){return"null"}}
A.p.prototype={$ip:1,
U(a,b){return this===b},
gG(a){return A.fb(this)},
B(a){return"Instance of '"+A.i_(this)+"'"},
gap(a){return A.BB(this)},
toString(){return this.B(this)}}
A.is.prototype={
B(a){return""},
$icO:1}
A.jW.prototype={
giR(){var s,r=this.b
if(r==null)r=$.t6.$0()
s=r-this.a
if($.tS()===1e6)return s
return s*1000}}
A.cN.prototype={
gq(a){return new A.fe(this.a)},
gK(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.f(A.L("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.vw(q,r)}return r}}
A.fe.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.vw(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iE:1}
A.b8.prototype={
gk(a){return this.a.length},
B(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.jx.prototype={
B(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.qV.prototype={
$1(a){var s,r,q,p
if(A.vW(a))return a
s=this.a
if(s.u(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga5(),s=s.gq(s);s.l();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.m(0,a,p)
B.a.C(p,J.hd(a,this,t.z))
return p}else return a},
$S:24}
A.r7.prototype={
$1(a){return this.a.dS(this.b.i("0/?").a(a))},
$S:27}
A.r8.prototype={
$1(a){if(a==null)return this.a.fB(new A.jx(a===undefined))
return this.a.fB(a)},
$S:27}
A.pW.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.vV(a))return a
s=this.a
a.toString
if(s.u(a))return s.h(0,a)
if(a instanceof Date)return new A.bf(A.uf(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.f(A.b2("structured clone of RegExp",null))
if(a instanceof Promise)return A.wI(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.x(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.a7(o),q=s.gq(o);q.l();)n.push(A.wg(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.m(a.length)
for(s=J.t(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:24}
A.le.prototype={
hc(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.f(A.aK("No source of cryptographically secure random numbers available."))},
jm(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.f(A.yh("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.k(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.m(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bD(B.cJ.gH(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.hq.prototype={}
A.jc.prototype={
h9(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.f(B.c2)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.f(B.c4)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.f(B.c3)
j=B.b.a0(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.kt.prototype={}
A.mk.prototype={
iM(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.S
try{s=A.BD("zlib",!1,r,new A.ml(this,a,b,!1,!1))
return s}finally{a.sdQ(q)}},
hE(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=a.c,h=a.d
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
i=a.e6()
r=this.a
A.r(A.iU("zlib stream needs a preset dictionary"))
if(A.wm(r,1)!==i)A.r(A.iU("zlib stream needs another preset dictionary"))}m=b instanceof A.cL&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cL(new Uint8Array(i),B.F)}l=new A.je(a,i,!0)
l.im(r)
l.hX()
k=l.c.bQ()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.e6()
break A}if(!l.f){b.b7(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.b7(k)
return!1}a.e6()
s=k
break A}if(s!=null)b.b7(s)
return!0}}
A.ml.prototype={
$0(){var s=this
return s.a.hE(s.b,s.c,s.d,s.e)},
$S:28}
A.kv.prototype={}
A.mm.prototype={
iT(a,b,c,d,e){var s=b.a
b.a=B.S
try{this.iB(a,b,c,e)}finally{b.sdQ(s)}},
iB(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.E(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.b.ag(q+o,31)!==0;)++p
b.E(o)
n=a.c
m=A.Bw(a)
a.c=n
o=d==null?15:d
l=a.gk(0)
A.xK(a,this.a,l,6,b,o)
b.b8(m)}}
A.e9.prototype={
b1(){return"_DeflateFlushMode."+this.b}}
A.j4.prototype={
hZ(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.f(A.b2("Invalid Deflate parameters",null))
r=m.hU(a)
if(r==null)return!1
$.cy.b=r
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
m.cG=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.xa()
s=m.R8
s.a=m.p2
s.c=$.x9()
s=m.RG
s.a=m.p3
s.c=$.x8()
m.aK=m.aJ=0
m.c6=8
m.eI()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
hG(a){var s,r,q,p,o=this,n=o.x
n===$&&A.i()
if(n!==0)o.dn()
n=o.a
s=n.c
n=n.d
n===$&&A.i()
r=!0
if(s>=n){n=o.k2
n===$&&A.i()
if(n===0)n=a!==B.ae&&o.c!==666
else n=r}else n=r
if(n){switch($.cy.c2().e){case 0:q=o.hJ(a)
break
case 1:q=o.hH(a)
break
case 2:q=o.hI(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.ep){o.aj(2,3)
n=$.rL()
o.bI(256,n)
o.ft()
s=o.c6
s===$&&A.i()
r=o.aK
r===$&&A.i()
if(1+s+10-r<9){o.aj(2,3)
o.bI(256,n)
o.ft()}o.c6=7}else{o.fd(0,0,!1)
if(a===B.eq){n=o.cy
n===$&&A.i()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.i()
s.$flags&2&&A.k(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.dn()}}if(a!==B.a5)return 0
return 1},
eI(){var s=this,r=s.p1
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
s.y2=s.cH=s.b3=s.bL=0},
dF(a,b){var s,r,q,p,o,n,m=this.ry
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
o=A.ug(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.ug(a,s,m[r],p))break
o=m[r]
q&2&&A.k(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.k(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
f3(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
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
hk(){var s,r,q=this,p=q.p1
p===$&&A.i()
s=q.p4.b
s===$&&A.i()
q.f3(p,s)
s=q.p2
s===$&&A.i()
p=q.R8.b
p===$&&A.i()
q.f3(s,p)
q.RG.de(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.i()
s=$.tV()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.b3
p===$&&A.i()
q.b3=p+(3*(r+1)+5+5+4)
return r},
ij(a,b,c){var s,r,q,p,o=this
o.aj(a-257,5)
s=b-1
o.aj(s,5)
o.aj(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.i()
p=$.tV()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.aj(q[p],3)}q=o.p1
q===$&&A.i()
o.f4(q,a-1)
q=o.p2
q===$&&A.i()
o.f4(q,s)},
f4(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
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
ia(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.i()
r=q.x
r===$&&A.i()
B.e.ai(s,r,r+c,a,b)
q.x=q.x+c},
aP(a){var s,r=this.f
r===$&&A.i()
s=this.x
s===$&&A.i()
this.x=s+1
r.$flags&2&&A.k(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bI(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.aj(s&65535,b[r]&65535)},
aj(a,b){var s,r=this,q=r.aK
q===$&&A.i()
s=r.aJ
if(q>16-b){s===$&&A.i()
q=r.aJ=(s|B.b.a0(a,q)&65535)>>>0
r.aP(q)
r.aP(A.bc(q,8))
r.aJ=A.bc(a,16-r.aK)
r.aK=r.aK+(b-16)}else{s===$&&A.i()
r.aJ=(s|B.b.a0(a,q)&65535)>>>0
r.aK=q+b}},
c4(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.i()
s=n.cG
s===$&&A.i()
r=n.y2
r===$&&A.i()
r=s+r*2
s=A.bc(a,8)
m.$flags&2&&A.k(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cG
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
m[s]=r+1}else{m=n.cH
m===$&&A.i()
n.cH=m+1
m=n.p1
m===$&&A.i()
s=$.tX()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.k(m)
m[s]=r+1
r=n.p2
r===$&&A.i()
s=A.v9(a-1)*2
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
r=$.rK()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.bc(p,3)
r=n.cH
r===$&&A.i()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.i()
return m===s-1},
ew(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.i()
if(j!==0){s=0
do{j=k.f
j===$&&A.i()
r=k.cG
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
if(o===0)k.bI(n,a)
else{j=$.tX()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bI(m+256+1,a)
j=$.tW()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.x6()
if(!(m<j.length))return A.a(j,m)
k.aj(n-j[m],l)}--o
m=A.v9(o)
k.bI(m,b)
j=$.rK()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.x5()
if(!(m<j.length))return A.a(j,m)
k.aj(o-j[m],l)}}}while(s<k.y2)}k.bI(256,a)
if(513>=a.length)return A.a(a,513)
k.c6=a[513]},
h2(){var s,r,q,p,o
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
ft(){var s=this,r=s.aK
r===$&&A.i()
if(r===16){r=s.aJ
r===$&&A.i()
s.aP(r)
s.aP(A.bc(r,8))
s.aK=s.aJ=0}else if(r>=8){r=s.aJ
r===$&&A.i()
s.aP(r)
s.aJ=A.bc(s.aJ,8)
s.aK=s.aK-8}},
eo(){var s=this,r=s.aK
r===$&&A.i()
if(r>8){r=s.aJ
r===$&&A.i()
s.aP(r)
s.aP(A.bc(r,8))}else if(r>0){r=s.aJ
r===$&&A.i()
s.aP(r)}s.aK=s.aJ=0},
bn(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.i()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.i()
m=r-m
r=n.k4
r===$&&A.i()
if(r>0){if(n.y===2)n.h2()
n.p4.de(n)
n.R8.de(n)
q=n.hk()
r=n.b3
r===$&&A.i()
p=A.bc(r+3+7,3)
r=n.bL
r===$&&A.i()
o=A.bc(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.fd(s,m,a)
else if(o===p){n.aj(2+(a?1:0),3)
n.ew($.rL(),$.tY())}else{n.aj(4+(a?1:0),3)
m=n.p4.b
m===$&&A.i()
s=n.R8.b
s===$&&A.i()
n.ij(m+1,s+1,q+1)
s=n.p1
s===$&&A.i()
m=n.p2
m===$&&A.i()
n.ew(s,m)}n.eI()
if(a)n.eo()
n.fr=n.id
n.dn()},
hJ(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.i()
s=m-5
s=65535>s?s:65535
for(m=a===B.ae;;){r=n.k2
r===$&&A.i()
if(r<=1){n.dm()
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
if(r-q>=o-262)n.bn(!1)}m=a===B.a5
n.bn(m)
return m?3:1},
fd(a,b,c){var s,r=this
r.aj(c?1:0,3)
r.eo()
r.c6=8
r.aP(b)
r.aP(A.bc(b,8))
s=(~b>>>0)+65536&65535
r.aP(s)
r.aP(A.bc(s,8))
s=r.ax
s===$&&A.i()
r.ia(s,a,b)},
dm(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=h.ic(s,h.id+h.k2,p)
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
hH(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a===B.ae,r=0;;){q=i.k2
q===$&&A.i()
if(q<262){i.dm()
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
if(q!==2)i.fx=i.eP(r)}q=i.fx
q===$&&A.i()
p=i.id
if(q>=3){p===$&&A.i()
k=i.c4(p-i.k1,q-3)
q=i.k2
p=i.fx
q-=p
i.k2=q
o=$.cy.b
if(o===$.cy)A.r(A.jp(""))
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
k=i.c4(0,q[p]&255)
i.k2=i.k2-1
i.id=i.id+1}if(k)i.bn(!1)}s=a===B.a5
i.bn(s)
return s?3:1},
hI(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.ae,r=0;;){q=h.k2
q===$&&A.i()
if(q<262){h.dm()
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
if(r!==0){o=$.cy.b
if(o===$.cy)A.r(A.jp(""))
if(q<o.b){q=h.id
q===$&&A.i()
p=h.Q
p===$&&A.i()
p=(q-r&65535)<=p-262
q=p}else q=p}else q=p
p=2
if(q){q=h.ok
q===$&&A.i()
if(q!==2){q=h.eP(r)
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
j=h.c4(q-1-h.fy,p-3)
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
if(h.c4(0,q[p]&255))h.bn(!1)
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
h.c4(0,s[q]&255)
h.go=0}s=a===B.a5
h.bn(s)
return s?3:1},
eP(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.cy.c2().d,a0=b.id
a0===$&&A.i()
s=b.k3
s===$&&A.i()
r=b.Q
r===$&&A.i()
r-=262
q=a0>r?a0-r:0
p=$.cy.c2().c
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
if(b.k3>=$.cy.c2().a)a=a>>>2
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
ic(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.i()
s=r>=s}else s=!0
if(s)return 0
q=m.a.e5(c)
p=q.gk(0)
if(p===0)return 0
o=q.fU()
n=o.length
if(p>n)p=n
B.e.az(a,b,b+p,o)
m.e+=p
m.d=A.Bx(o,m.d)
return p},
dn(){var s,r=this,q=r.x
q===$&&A.i()
s=r.f
s===$&&A.i()
r.b.ce(s,q)
s=r.w
s===$&&A.i()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
hU(a){switch(a){case 0:return new A.bx(0,0,0,0,0)
case 1:return new A.bx(4,4,8,4,1)
case 2:return new A.bx(4,5,16,8,1)
case 3:return new A.bx(4,6,32,32,1)
case 4:return new A.bx(4,4,16,16,2)
case 5:return new A.bx(8,16,32,32,2)
case 6:return new A.bx(8,16,128,128,2)
case 7:return new A.bx(8,32,128,256,2)
case 8:return new A.bx(32,128,258,1024,2)
case 9:return new A.bx(32,258,258,4096,2)}return null}}
A.bx.prototype={}
A.ld.prototype={
hS(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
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
if(k){e=a4.bL
e===$&&A.i()
if(!(d<r.length))return A.a(r,d)
a4.bL=e+a*(r[d]+b)}}if(g===0)return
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
de(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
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
if(i){f=a1.bL
f===$&&A.i();++h
if(!(h<r.length))return A.a(r,h)
a1.bL=f-r[h]}}a.b=j
for(k=B.b.a3(h,2);k>=1;--k)a1.dF(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.k(p)
p[1]=i
a1.dF(a0,1)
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
a1.dF(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.hS(a1)
A.yB(a0,j,a1.rx)}}
A.lZ.prototype={}
A.je.prototype={
im(a){return},
hA(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gk(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.b7(A.a1(p,s,s+r))
if(b>r)q.c.d_(a,b-r)
return!0},
gb2(){var s=this.a
if(s==null)return s
s.d===$&&A.i()
return s},
hX(){var s,r,q,p=this
p.y=p.x=0
if(p.gb2()==null)return
s=p.c
if(!(s instanceof A.cL)){p.d=s
p.c=A.jD(B.F,32768)
p.w=0}try{for(;;){r=p.gb2()
q=r.c
r=r.d
r===$&&A.i()
if(!(q<r))break
if(!p.i6())return
p.eD(32768)}}finally{p.eD(0)
p.c=s
p.d=null}},
eD(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.lC.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.bQ()
o.b7(A.a1(q,0,r))
p=A.jD(B.F,2097152)
p.b7(A.a1(q,r,null))
this.c=p},
i6(){var s,r,q,p=this,o=p.gb2()
if(o!=null){s=o.c
r=o.d
r===$&&A.i()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aQ(3)
s=(q&1)===0
switch(B.b.D(q,1)){case 0:if(p.i8()===-1)return!1
break
case 1:if(p.eB($.wT(),$.wS())===-1)return!1
break
case 2:if(p.i7()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
aQ(a){var s,r,q,p,o=this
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
dH(a){var s,r,q,p,o,n,m=this,l=a.a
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
i8(){var s,r,q=this
q.y=q.x=0
s=q.aQ(16)
if(s!==(q.aQ(16)^65535)>>>0)return-1
if(s>q.gb2().gk(0))return-1
r=q.gb2().e5(s)
q.c.e9(r)
return 0},
i7(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aQ(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.aQ(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.aQ(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.aQ(3)
if(o===-1)return-1
n=B.b0[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.f9(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bD(B.e.gH(l),0,f)
j=J.bD(B.e.gH(l),f,s)
if(g.hY(n,m,l)===-1)return-1
i=g.f8(k)
n=i==null
h=n?null:g.f8(j)
if(n||h==null)return-1
return g.eB(i,h)},
f9(a,b){var s,r
t.L.a(a)
try{s=A.rY(a,b)
return s}catch(r){if(A.aF(r) instanceof A.c6)throw r
else throw r}},
f8(a){return this.f9(a,!1)},
eB(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.dH(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.E(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.b3,r)
q=i.aQ(B.b3[r])
if(q<0)return-1
if(!(r<29))return A.a(B.b2,r)
p=B.b2[r]+q
o=i.dH(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.ao,o)
n=i.aQ(B.ao[o])
if(n<0)return-1
m=B.cy[o]+n
if(m>=1){l=i.c
l=m>l.gk(l)-i.w}else l=!0
if(l){if(!i.hA(m,p))return-1
continue}i.c.d_(m,p)}while(l=i.y,l>=8){i.y=l-8
l=i.gb2()
k=l.c
if(1>=k)l.c=0
else{j=l.d
j===$&&A.i()
if(1<=k-j)l.c=j
else l.c=k-1}}return 0},
hY(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.dH(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.aQ(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.k(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aQ(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.k(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aQ(7)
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
A.ks.prototype={
iL(a,b){var s,r=null
t.L.a(a)
s=A.jD(B.F,b>=0&&b<32768?b:r)
this.iN(A.jf(a,B.F,r,r),s,b,!1,r,!1)
return s.bQ()},
iN(a,b,c,d,e,f){return A.Bn(b,c,new A.ku(this,a,!1,!1,e))}}
A.ku.prototype={
$1(a){var s=this
return A.Ci(null).iM(s.b,a,s.d,s.e,s.c)},
$S:182}
A.hQ.prototype={
cm(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.f(A.rU("The decoded data is larger than the "+s+" bytes allowed"))}},
gk(a){return this.b.b},
E(a){this.cm(1)
this.b.E(a)},
ce(a,b){t.L.a(a)
this.cm(a.length)
this.b.ce(a,b)},
b7(a){return this.ce(a,null)},
e9(a){this.cm(a.gk(0))
this.b.e9(a)},
d_(a,b){this.cm(b)
this.b.d_(a,b)},
d4(a,b){return this.b.d4(a,b)}}
A.dO.prototype={}
A.he.prototype={}
A.hf.prototype={}
A.es.prototype={
b1(){return"ByteOrder."+this.b}}
A.kS.prototype={}
A.hF.prototype={
gk(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
h6(a,b){var s,r=this,q=r.b
if(q==null)return A.jf(A.b([],t.t),B.F,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.i()
a=s-b}return A.jf(q,r.a,a,b)},
cU(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
fU(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gk(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.f(A.am(q,0,r,"position",null))
return J.bD(B.e.gH(n),o.b.byteOffset+o.c,s)}}
A.hG.prototype={
e6(){var s=this,r=s.cU(),q=s.cU(),p=s.cU(),o=s.cU()
if(s.a===B.S)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
e5(a){var s=this,r=s.h6(a,s.c)
s.c=s.c+r.gk(0)
return r},
sdQ(a){this.a=t.aO.a(a)}}
A.cL.prototype={
bQ(){return J.bD(B.e.gH(this.c),this.c.byteOffset,this.b)},
E(a){var s,r,q=this
if(q.b===q.c.length)q.hN()
s=q.c
r=q.b++
s.$flags&2&&A.k(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
ce(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.cp(r-p)
B.e.az(q,s,r,a)
o.b+=b},
b7(a){return this.ce(a,null)},
e9(a){var s,r,q,p,o=this,n=a.gk(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.cp(r-p)
p=a.b
if(p!=null)B.e.ai(q,s,r,p,a.c)
o.b+=n
return},
d_(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.cp(r-p)
o=s-a
if(a>=b)B.e.ai(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.k(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
d4(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.bD(B.e.gH(s.c),s.c.byteOffset+a,b-a)},
cp(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.e.az(s,0,this.b,r)
this.c=s},
hN(){return this.cp(null)},
gk(a){return this.b}}
A.de.prototype={
b8(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.S){s.E(q)
s.E(p)
s.E(o)
s.E(r)}else{s.E(r)
s.E(o)
s.E(p)
s.E(q)}},
bQ(){return this.d4(0,this.gk(this))},
sdQ(a){this.a=t.aO.a(a)}}
A.bg.prototype={
U(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.bg){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gG(a){return A.J(this.a)},
B(a){return A.zP(this.a)}}
A.eI.prototype={$ibY:1}
A.d6.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=new A.eI()
r=this.bW(s)
if(r.w)A.r(A.L("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.ej(a,0,p)
r.br()
p=s.a
p.toString
return p}}
A.hu.prototype={
ej(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.e.ai(r,s,o,a,p)
n.e=o
return}B.e.ai(r,s,q,a,p)
p+=q-s
n.dG()}},
dG(){var s,r=this,q=r.f,p=r.c,o=B.ah===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.k(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.fW(q)},
br(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.r(A.aK("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.k(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.e.aC(s,q,p,0)
j.dG()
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
if(s===B.T){k&2&&A.k(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.k(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.dG()
j.e=0
s=j.a
r=j.hl()
if(s.a!=null)A.r(A.L("add may only be called once."))
s.a=new A.bg(r)},
hl(){var s,r,q,p,o,n,m
if(this.b===$.wR())return J.bC(B.v.gH(this.gdU()))
s=this.gdU()
r=s.byteLength
q=new Uint8Array(r)
p=J.iM(B.e.gH(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.k(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.ii.prototype={
bW(a){var s,r,q,p
t.bL.a(a)
s=new Uint32Array(A.P(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.ij(s,r,a,B.T,J.iM(B.e.gH(q)),q,p,8)}}
A.ik.prototype={
fW(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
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
A.ij.prototype={
gdU(){return this.y}}
A.il.prototype={
bW(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.P(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.i2(s,r,q,a,B.T,J.iM(B.e.gH(p)),p,o,16)}}
A.im.prototype={
bW(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.P(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.i3(s,r,q,a,B.T,J.iM(B.e.gH(p)),p,o,16)}}
A.io.prototype={
gdU(){return J.rN(B.v.gH(this.y),0,this.gfD())},
fW(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
i=$.xc()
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
A.i2.prototype={
gfD(){return 12}}
A.i3.prototype={
gfD(){return 16}}
A.ad.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.h(0,this.a)},
$iE:1}
A.bT.prototype={
b1(){return"ChannelOrder."+this.b}}
A.ev.prototype={
a8(){return new A.ev(new Uint16Array(A.P(this.a)))},
gR(){return B.P},
gk(a){return this.a.length},
gO(){return 1},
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
if(b<q){s=A.cA(c)
r.$flags&2&&A.k(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s,r=this.a
if(!B.t.gJ(r)){if(0>=r.length)return A.a(r,0)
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
ga6(){return this.a.length===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.ew.prototype={
a8(){return new A.ew(new Float32Array(A.P(this.a)))},
gR(){return B.M},
gk(a){return this.a.length},
gO(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.k(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gI(){var s=this.a
if(!B.B.gJ(s)){if(0>=s.length)return A.a(s,0)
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
ga6(){var s=this.a,r=s.length
if(r===2)if(!B.B.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.ex.prototype={
a8(){return new A.ex(new Float64Array(A.P(this.a)))},
gR(){return B.N},
gk(a){return this.a.length},
gO(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.k(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gI(){var s=this.a
if(!B.av.gJ(s)){if(0>=s.length)return A.a(s,0)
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
ga6(){var s=this.a,r=s.length
if(r===2)if(!B.av.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.ey.prototype={
a8(){return new A.ey(new Int16Array(A.P(this.a)))},
gR(){return B.a_},
gk(a){return this.a.length},
gO(){return 32767},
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
gI(){var s=this.a
if(!B.aw.gJ(s)){if(0>=s.length)return A.a(s,0)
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
ga6(){var s=this.a,r=s.length
if(r===2)if(!B.aw.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.ez.prototype={
a8(){return new A.ez(new Int32Array(A.P(this.a)))},
gR(){return B.a0},
gk(a){return this.a.length},
gO(){return 2147483647},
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
gI(){var s=this.a
if(!B.a4.gJ(s)){if(0>=s.length)return A.a(s,0)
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
ga6(){var s=this.a,r=s.length
if(r===2)if(!B.a4.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.eA.prototype={
a8(){return new A.eA(new Int8Array(A.P(this.a)))},
gR(){return B.Z},
gk(a){return this.a.length},
gO(){return 127},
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
gI(){var s=this.a
if(!B.ax.gJ(s)){if(0>=s.length)return A.a(s,0)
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
ga6(){var s=this.a,r=s.length
if(r===2)if(!B.ax.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.eB.prototype={
a8(){var s=this.b
s===$&&A.i()
return new A.eB(this.a,s)},
gR(){return B.K},
gO(){return 1},
gX(){return null},
bB(a){var s
if(a<this.a){s=this.b
s===$&&A.i()
s=B.b.bb(s,7-a)&1}else s=0
return s},
hq(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.i()
this.b=b!==0?(s|B.b.a0(1,a))>>>0:(s&~(B.b.a0(1,a)&255))>>>0},
h(a,b){return this.bB(b)},
m(a,b,c){return this.hq(b,c)},
gI(){return this.bB(0)},
gT(){return this.bB(this.a===2?0:1)},
gS(){return this.bB(this.a===2?0:2)},
gF(){return this.bB(this.a===2?1:3)},
ga4(){return this.bB(this.a===2?1:3)/1},
ga6(){return this.a===2?this.bB(0):A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1,
gk(a){return this.a}}
A.eC.prototype={
a8(){return new A.eC(new Uint16Array(A.P(this.a)))},
gR(){return B.X},
gk(a){return this.a.length},
gO(){return 65535},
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
gI(){var s=this.a
if(!B.t.gJ(s)){if(0>=s.length)return A.a(s,0)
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
ga6(){var s=this.a,r=s.length
if(r===2)if(!B.t.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.eD.prototype={
a8(){var s=this.b
s===$&&A.i()
return new A.eD(this.a,s)},
gR(){return B.L},
gO(){return 3},
gX(){return null},
bC(a){var s
if(a<this.a){s=this.b
s===$&&A.i()
s=B.b.bb(s,6-(a<<1>>>0))&3}else s=0
return s},
hr(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.aT,a)
s=B.aT[a]
r=B.c.A(b)
q=this.b
q===$&&A.i()
this.b=(q&s|B.b.a0(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.bC(b)},
m(a,b,c){return this.hr(b,c)},
gI(){return this.bC(0)},
gT(){return this.bC(this.a===2?0:1)},
gS(){return this.bC(this.a===2?0:2)},
gF(){return this.bC(this.a===2?1:3)},
ga4(){return this.bC(this.a===2?1:3)/3},
ga6(){return this.a===2?this.bC(0):A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1,
gk(a){return this.a}}
A.eE.prototype={
a8(){return new A.eE(new Uint32Array(A.P(this.a)))},
gR(){return B.Y},
gk(a){return this.a.length},
gO(){return 4294967295},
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
gI(){var s=this.a
if(!B.v.gJ(s)){if(0>=s.length)return A.a(s,0)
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
ga6(){var s=this.a,r=s.length
if(r===2)if(!B.v.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.eF.prototype={
a8(){return new A.eF(this.a,new Uint8Array(A.P(this.b)))},
gR(){return B.O},
gO(){return 15},
gX(){return null},
bD(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.b.bb(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.b.bb(s[1],4-((a&1)<<2))&15}}return s},
ik(a,b){var s,r,q,p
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
m(a,b,c){return this.ik(b,c)},
gI(){return this.bD(0)},
gT(){return this.bD(this.a===2?0:1)},
gS(){return this.bD(this.a===2?0:2)},
gF(){return this.bD(this.a===2?1:3)},
ga4(){return this.bD(this.a===2?1:3)/15},
ga6(){return this.a===2?this.bD(0):A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1,
gk(a){return this.a}}
A.eG.prototype={
a8(){return new A.eG(new Uint8Array(A.P(this.a)))},
gR(){return B.q},
gk(a){return this.a.length},
gO(){return 255},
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
gI(){var s=this.a
if(!B.e.gJ(s)){if(0>=s.length)return A.a(s,0)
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
ga6(){var s=this.a,r=s.length
if(r===2)if(!B.e.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ar(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.h(this).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.eH.prototype={
a8(){return new A.eH(this.a)},
gR(){return B.q},
gk(a){return 4},
gO(){return 255},
gX(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.b.bF((this.a&B.b.bE(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gI(){return this.h(0,0)},
gT(){return this.h(0,1)},
gS(){return this.h(0,2)},
gF(){return this.h(0,3)},
ga4(){return this.gF()/255},
ga6(){return A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===q.gk(q)){s=b.gG(b)
r=A.q(q,A.h(q).i("e.E"))
s=s===A.J(r)}return s},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
$iQ:1}
A.hn.prototype={
gF(){return 255},
ga4(){return 1},
gk(a){return 3}}
A.aV.prototype={
b1(){return"Format."+this.b}}
A.hr.prototype={
cj(a){var s=$.xg()
if(!s.u(a))return"<unknown>"
return s.h(0,a).a},
B(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=t.S,p=t.E,o=t.N,n=t.d,m="";r.l();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.a0(l,l.r,l.e,A.h(l).i("a0<1>"));l.l();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.cj(j)+"\n"):m+("\t"+e.cj(j)+": "+i.B(0)+"\n")}for(l=k.b.a,j=new A.a0(l,l.r,l.e,A.h(l).i("a0<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.u(h))l.m(0,h,new A.cB(A.x(q,p),new A.c8(A.x(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.a0(h,h.r,h.e,A.h(h).i("a0<1>"));h.l();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.cj(f)+"\n"):m+("\t"+e.cj(f)+": "+i.B(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aU(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.av(19789)
a8.av(42)
a8.b8(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.cB(A.x(t.S,t.E),new A.c8(A.x(t.N,t.d))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.e.gJ(q)&&r!=null
if(p){r.m(0,513,A.ui(0))
r.m(0,514,A.ui(q.length))}else if(r!=null){o=r.a
o.af(0,513)
o.af(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>"));o.l();){m=o.d
if(m!=="ifd0")B.a.p(n,m)}o=t.N
m=t.S
l=A.x(o,m)
for(k=n.length,j=t.E,i=t.d,h=8,g=0;g<n.length;n.length===k||(0,A.z)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.u("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.cC(c))}else e.a.af(0,34665)
if(d.u("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.cC(c))}else e.a.af(0,40965)
if(d.u("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.cC(c))}else e.a.af(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aC(e,e.r,e.e,A.h(e).i("aC<2>"));e.l();){c=e.d
b=c.gbk().a
if(!(b<14))return A.a(B.D,b)
a=B.D[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.a0(d,d.r,d.e,A.h(d).i("a0<1>")),c=f+".";e.l();){b=e.d
if(!d.u(b))d.m(0,b,new A.cB(A.x(m,j),new A.c8(A.x(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aC(a0,a0.r,a0.e,A.h(a0).i("aC<2>"));b.l();){a0=b.d
a2=a0.gbk().a
if(!(a2<14))return A.a(B.D,a2)
a=B.D[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).bS(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.u("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.bS(c)}if(e.u("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.bS(c)}if(e.u("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.bS(c)}d=l.h(0,f)
d.toString
a6.ff(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.b8(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.b8(d)}a6.fg(a8,a5)
for(d=new A.a0(e,e.r,e.e,A.h(e).i("a0<1>")),c=f+".";d.l();){b=d.d
if(!e.u(b))e.m(0,b,new A.cB(A.x(m,j),new A.c8(A.x(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.ff(a8,a0,b+2+12*a0.a.a+4)
a8.b8(0)
a6.fg(a8,a0)}}if(p)a8.b7(q)
a8.b=a7},
ff(a,b,c){var s,r,q,p,o,n,m=b.a
a.av(m.a)
for(m=new A.a0(m,m.r,m.e,A.h(m).i("a0<1>"));m.l();){s=m.d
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
if(n<=4){r.aU(a)
while(n<4){a.E(0);++n}}else{a.b8(c)
c+=n}}return c},
fg(a,b){var s,r,q
for(s=b.a,s=new A.aC(s,s.r,s.e,A.h(s).i("aC<2>"));s.l();){r=s.d
q=r.gbk().a
if(!(q<14))return A.a(B.D,q)
if(B.D[q]*r.gk(r)>4)r.aU(a)}}}
A.hs.prototype={}
A.c8.prototype={
gJ(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aC(r,r.r,r.e,A.h(r).i("aC<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gJ(0)))return!1}return!0},
h(a,b){var s
A.ao(b)
s=this.a
if(!s.u(b))s.m(0,b,new A.cB(A.x(t.S,t.E),new A.c8(A.x(t.N,t.d))))
s=s.h(0,b)
s.toString
return s}}
A.cB.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.cD.prototype={
b1(){return"IfdValueType."+this.b}}
A.dW.prototype={
B(a){return""},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.dW&&s.gbk()===b.gbk()&&s.gk(s)===b.gk(b)&&s.gG(s)===b.gG(b)},
gG(a){return 0},
bS(a){}}
A.cC.prototype={
gbk(){return B.m},
gk(a){return this.a.length},
U(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cC){s=this.a
r=b.a
s=s.length===r.length&&A.J(s)===A.J(r)}else s=!1
return s},
gG(a){return A.J(this.a)},
bS(a){var s=this.a
s.$flags&2&&A.k(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aU(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.b8(r[s])},
B(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.M(s)
return s}}
A.j5.prototype={}
A.hL.prototype={
b1(){return"JpegChroma."+this.b}}
A.jn.prototype={
h3(a){a=B.b.A(B.b.Y(a,1,100))
if(this.Q===a)return
this.i_(a<50?B.c.bw(5000/a):B.b.bw(200-a*2))
this.Q=a},
iS(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gcZ()<1||b3.gcN()<1||b3.a==null)A.r(A.uj("Cannot encode an empty image"))
s=A.uw(!0)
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
b2.iy(s,r==null?b3.e=new A.hr(A.x(t.N,t.d)):r)
b2.ix(s)
r=b3.gcZ()
q=b3.gcN()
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
b2.iw(s)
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
p=b3.gcZ()
o=b3.gcN()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.bX(b3,g,h,p,o,n,m,l,B.U)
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
i=b2.ba(s,l,q,i,b2.f,b2.w)}}else{r=t.p3
n=J.jk(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.jk(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.jk(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.bX(b3,g,h,p,o,e,a,a0,B.U)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.bX(b3,a1,h,p,o,a2,a3,a4,B.U)
a5=n[2]
a6=m[2]
a7=l[2]
b2.bX(b3,g,f,p,o,a5,a6,a7,B.U)
a8=n[3]
a9=m[3]
b0=l[3]
b2.bX(b3,a1,f,p,o,a8,a9,b0,B.U)
b2.eC(c,a,a3,a6,a9)
b2.eC(b,a0,a4,a7,b0)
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
return J.bD(B.e.gH(s.c),0,s.a)},
bX(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gR()===B.q){s=a.a
s=(s==null?c:s.gX())==null&&a.ge2()>=3}else s=!1
if(s){s=a.a
this.hm(J.bC(s.gH(s)),a.a.gaL(),a.ge2(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aO(m,n,q)
if(q==null)q=new A.e4()
l=q.gX()
l=l==null?c:l.gR()
k=(l==null?q.gR():l)!==B.q?q.aH(B.q):q
j=B.c.A(k.gI())
i=k.gk(k)<3?j:B.c.A(k.gT())
h=k.gk(k)<3?j:B.c.A(k.gS())
if(k.gk(k)===2||k.gk(k)>3){g=k.gk(k)===2?k.h(0,1)/k.gO():k.ga4()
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
hm(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.h(0,0),a2=b4.h(0,1),a3=b4.h(0,2)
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
eC(a,b,c,d,e){var s,r,q,p,o,n,m,l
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
i_(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.c.bw((B.cr[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a1[q]
r&2&&A.k(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.c.bw((B.cj[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a1[n]
o&2&&A.k(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a1,i)
f=B.a1[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.aU[h]
c=B.aU[g]
l&2&&A.k(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.k(k)
k[i]=1/(f*d*c*8);++i}},
co(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.lc(l,s)},
i0(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.k(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
hO(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
iy(a,b){var s,r
if(b.gJ(0))return
s=A.uw(!1)
b.aU(s)
r=J.bD(B.e.gH(s.c),0,s.a)
this.bp(a,225)
a.av(r.length+8)
a.b8(1165519206)
a.av(0)
a.b7(r)},
ix(a){var s,r,q
this.bp(a,219)
a.av(132)
a.E(0)
for(s=this.a,r=0;r<64;++r)a.E(s[r])
a.E(1)
for(s=this.b,q=0;q<64;++q)a.E(s[q])},
iw(a){var s,r,q,p,o,n,m,l
this.bp(a,196)
a.av(418)
a.E(0)
for(s=0;s<16;){++s
a.E(B.b4[s])}for(r=0;r<=11;++r)a.E(B.aa[r])
a.E(16)
for(q=0;q<16;){++q
a.E(B.aS[q])}for(p=0;p<=161;++p)a.E(B.aV[p])
a.E(1)
for(o=0;o<16;){++o
a.E(B.aZ[o])}for(n=0;n<=11;++n)a.E(B.aa[n])
a.E(17)
for(m=0;m<16;){++m
a.E(B.aW[m])}for(l=0;l<=161;++l)a.E(B.b_[l])},
ba(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.hO(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a1[r]
p=d[r]
s&2&&A.k(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.be(a,a2.a[0],a2.b[0])
else{n=B.b.gfv(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.be(a,q[n],a2.b[n])
e.be(a,A.xW(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.be(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.b.D(j,4)
for(h=1;h<=i;++h)e.be(a,q[240],p[240])
j&=15}g=c[k]
n=B.b.gfv(g<0?-g:g)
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
A.lc.prototype={
gk(a){return this.b}}
A.ja.prototype={
b1(){return"FrameType."+this.b}}
A.eP.prototype={
ha(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.a.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.f(A.uj("An Image can only have 1-4 channels."))
if(a8===3)a9=B.aj
else if(a8===4)a9=B.ai
else{s=a8===1?B.aL:B.aK
a9=s}if(a8===1)a9=B.aL
else if(a8===2)a9=B.aK
else if(a8===3){if(a9!==B.aj&&a9!==B.aJ)a9=B.aj}else if(a8===4)if(a9!==B.aG&&a9!==B.ai&&a9!==B.aH&&a9!==B.aI)a9=B.ai
if(b4<0||a5<0)A.r(A.b2("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.hD(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bC(s.gH(s))
q=J.bD(b,c,null)
if(a1===B.K)b2=B.c.aR(b4*a8/8)
else if(a1===B.L){s=B.c.aR(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.O)s=B.c.aR(s/2)
else{p=B.cI.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaL()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.e.az(r,m,m+n,A.a1(q,l,l+n))
if(a8===3&&a9===B.aJ)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
j.sI(j.gS())
j.sS(i)}else{s=a8===4
if(s&&a9===B.aH)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
h=j.gT()
g=j.gS()
j.sI(j.gF())
j.sT(g)
j.sS(h)
j.sF(i)}else if(s&&a9===B.aI)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
h=j.gT()
g=j.gS()
j.sI(j.gF())
j.sT(i)
j.sS(h)
j.sF(g)}else if(s&&a9===B.aG)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
h=j.gT()
g=j.gS()
f=j.gF()
j.sI(g)
j.sT(h)
j.sS(i)
j.sF(f)}}},
hD(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.c.aR(a*d/8)
r=new A.eQ(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aR(a/8)
r=new A.eQ(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aR(a*(d<<1>>>0)/8)
r=new A.eS(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aR(a/4)
r=new A.eS(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aR(a*1.5):B.c.aR(a/2)
r=new A.eT(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aR(a/2)
r=new A.eT(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.eU(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.eU(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.eR(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.eR(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.hC(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.hB(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.hz(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.hA(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.hw(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.hx(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.hy(new Float64Array(a*b*4*d),a,b,d)
break}},
B(a){var s=this
return"Image("+s.gcZ()+", "+s.gcN()+", "+s.gR().b+", "+s.ge2()+")"},
gcZ(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gcN(){var s=this.a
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
A.hw.prototype={
gR(){return B.P},
gH(a){return B.t.gH(this.d)},
gaL(){return this.a*this.c*2},
gq(a){return A.ux(this)},
gk(a){return this.d.byteLength},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.dg)||c.d!==this)c=A.ux(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.hx.prototype={
gR(){return B.M},
gH(a){return B.B.gH(this.d)},
gq(a){return A.uy(this)},
gk(a){return this.d.byteLength},
gaL(){return this.a*this.c*4},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.dh)||c.d!==this)c=A.uy(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.hy.prototype={
gR(){return B.N},
gH(a){return B.av.gH(this.d)},
gk(a){return this.d.byteLength},
gq(a){return A.uz(this)},
gaL(){return this.a*this.c*8},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.di)||c.d!==this)c=A.uz(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.hz.prototype={
gR(){return B.a_},
gH(a){return B.aw.gH(this.d)},
gq(a){return A.uA(this)},
gk(a){return this.d.byteLength},
gaL(){return this.a*this.c*2},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.dj)||c.d!==this)c=A.uA(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.hA.prototype={
gR(){return B.a0},
gH(a){return B.a4.gH(this.d)},
gaL(){return this.a*this.c*4},
gq(a){return A.uB(this)},
gk(a){return this.d.byteLength},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.dk)||c.d!==this)c=A.uB(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.hB.prototype={
gR(){return B.Z},
gH(a){return B.ax.gH(this.d)},
gaL(){return this.a*this.c},
gq(a){return A.uC(this)},
gk(a){return this.d.byteLength},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.dl)||c.d!==this)c=A.uC(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.eQ.prototype={
jE(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.eo()
this.d=s},
gR(){return B.K},
gk(a){var s=this.d
s===$&&A.i()
return s.byteLength},
gO(){var s=this.f
s=s==null?null:s.gO()
return s==null?1:s},
gH(a){var s=this.d
s===$&&A.i()
return B.e.gH(s)},
gq(a){return A.uD(this)},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.dm)||c.f!==this)c=A.uD(this)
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
gaL(){return this.e},
gX(){return this.f}}
A.eR.prototype={
gR(){return B.X},
gH(a){return B.t.gH(this.d)},
gO(){var s=this.e
s=s==null?null:s.gO()
return s==null?65535:s},
gaL(){return this.a*this.c*2},
gq(a){return A.uE(this)},
gk(a){return this.d.byteLength},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.dn)||c.d!==this)c=A.uE(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.eS.prototype={
jF(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.eo()
this.d=s},
gR(){return B.L},
gH(a){var s=this.d
s===$&&A.i()
return B.e.gH(s)},
gq(a){return A.uF(this)},
gk(a){var s=this.d
s===$&&A.i()
return s.byteLength},
gO(){var s=this.f
s=s==null?null:s.gO()
return s==null?3:s},
aO(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dp)||c.f!==this)c=A.uF(this)
c.a=a
c.b=b
s=c.gfw()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.b.D(q,3)
c.d=q&7
return c},
B(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gaL(){return this.e},
gX(){return this.f}}
A.hC.prototype={
gR(){return B.Y},
gH(a){return B.v.gH(this.d)},
gaL(){return this.a*this.c*4},
gq(a){return A.uG(this)},
gk(a){return this.d.byteLength},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.dq)||c.d!==this)c=A.uG(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.eT.prototype={
jG(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.eo()
this.d=s},
gR(){return B.O},
gH(a){var s=this.d
s===$&&A.i()
return B.e.gH(s)},
gq(a){return A.uH(this)},
gk(a){var s=this.d
s===$&&A.i()
return s.byteLength},
gO(){var s=this.f
s=s==null?null:s.gO()
return s==null?15:s},
aO(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dr)||c.e!==this)c=A.uH(this)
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
gaL(){return this.e},
gX(){return this.f}}
A.eU.prototype={
gR(){return B.q},
gH(a){return B.e.gH(this.d)},
gaL(){return this.a*this.c},
gq(a){return A.uI(this)},
gk(a){return this.d.byteLength},
gO(){var s=this.e
s=s==null?null:s.gO()
return s==null?255:s},
aO(a,b,c){var s,r
if(c==null||!(c instanceof A.ds)||c.d!==this)c=A.uI(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.dg.prototype={
a8(){var s=this
return new A.dg(s.a,s.b,s.c,s.d)},
gR(){return B.P},
gk(a){return this.d.c},
gX(){return null},
gO(){return 1},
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
r=A.cA(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gI(){var s,r=this.d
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
sI(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.cA(a)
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
s=A.cA(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.cA(a)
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
s=A.cA(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.cA(a)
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
s=A.cA(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.cA(a)
r.$flags&2&&A.k(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga4(){return this.gF()/1},
ga6(){return this.d.c===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dg){s=A.q(n,A.h(n).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.t(b)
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
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dh.prototype={
a8(){var s=this
return new A.dh(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gO(){return 1},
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
gI(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sI(a){var s,r=this.d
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
ga6(){return this.d.c===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dh){s=A.q(n,A.h(n).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.t(b)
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
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.di.prototype={
a8(){var s=this
return new A.di(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gO(){return 1},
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
gI(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sI(a){var s,r=this.d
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
ga6(){return this.d.c===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.di){s=A.q(n,A.h(n).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.t(b)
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
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dj.prototype={
a8(){var s=this
return new A.dj(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gO(){return 32767},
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
gI(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sI(a){var s,r,q=this.d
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
ga6(){return this.d.c===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dj){s=A.q(n,A.h(n).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.t(b)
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
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dk.prototype={
a8(){var s=this
return new A.dk(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gO(){return 2147483647},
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
gI(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sI(a){var s,r,q=this.d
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
ga6(){return this.d.c===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dk){s=A.q(n,A.h(n).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.t(b)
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
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dl.prototype={
a8(){var s=this
return new A.dl(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gO(){return 127},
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
gI(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sI(a){var s,r,q=this.d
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
ga6(){return this.d.c===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dl){s=A.q(n,A.h(n).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.t(b)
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
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dm.prototype={
a8(){var s=this
return new A.dm(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gO(){var s=this.f.f
s=s==null?null:s.gO()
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
dC(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.i()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.b.bb(s[q],p)&1},
aE(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dC(a):0
else s=r.cf(this.dC(0),a)
return s},
c_(a,b){var s,r,q,p,o,n,m=this.f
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
h(a,b){return this.aE(b)},
m(a,b,c){return this.c_(b,c)},
gI(){return this.aE(0)},
sI(a){this.c_(0,a)},
gT(){return this.f.c===2?this.aE(0):this.aE(1)},
sT(a){this.c_(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aE(0):this.aE(2)},
sS(a){this.c_(this.f.c===2?0:2,a)},
gF(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.cg(s.dC(0))
else{q=r.c
if(q===2)r=s.aE(1)
else r=q<4?r.gO():s.aE(3)}return r},
sF(a){this.c_(this.f.c===2?1:3,a)},
ga4(){return this.gF()/this.f.gO()},
ga6(){return this.f.c===2?this.aE(0):A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dm){s=A.q(p,A.h(p).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.t(b)
if(s.gk(b)!==q)return!1
if(p.aE(0)!==s.h(b,0))return!1
if(q>1){if(p.aE(1)!==s.h(b,1))return!1
if(q>2){if(p.aE(2)!==s.h(b,2))return!1
if(q>3)if(p.aE(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dn.prototype={
a8(){var s=this
return new A.dn(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gO(){var s=this.d.e
s=s==null?null:s.gO()
return s==null?65535:s},
gR(){return B.X},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aV(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cf(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aV(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.A(c)
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gI(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.h0(r[s])
r=s}return r},
sI(a){var s,r,q=this.d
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
s=p.h_(q[s])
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
s=p.fZ(q[s])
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
q=p}else q=q.gO()}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.cg(q[s])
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
ga4(){return this.gF()/this.d.gO()},
ga6(){return this.d.c===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dn){s=A.q(p,A.h(p).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.t(b)
if(s.gk(b)!==q)return!1
if(p.aV(0)!==s.h(b,0))return!1
if(q>1){if(p.aV(1)!==s.h(b,1))return!1
if(q>2){if(p.aV(2)!==s.h(b,2))return!1
if(q>3)if(p.aV(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dp.prototype={
a8(){var s=this
return new A.dp(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gO(){var s=this.f.f
s=s==null?null:s.gO()
return s==null?3:s},
gR(){return B.L},
gfw(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gfw()
s.d=r&7
s.c=s.e+B.b.D(r,3)}r=s.c
q=q.d
q===$&&A.i()
return r<q.length},
dD(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.i()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bb(s[r],q)&3},
aF(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dD(a):0
else s=r.cf(this.dD(0),a)
return s},
c0(a,b){var s,r,q,p,o,n,m=this.f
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
h(a,b){return this.aF(b)},
m(a,b,c){return this.c0(b,c)},
gI(){return this.aF(0)},
sI(a){this.c0(0,a)},
gT(){return this.f.c===2?this.aF(0):this.aF(1)},
sT(a){this.c0(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aF(0):this.aF(2)},
sS(a){this.c0(this.f.c===2?0:2,a)},
gF(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.cg(s.dD(0))
else{q=r.c
if(q===2)r=s.aF(1)
else r=q<4?r.gO():s.aF(3)}return r},
sF(a){this.c0(this.f.c===2?1:3,a)},
ga4(){return this.gF()/this.f.gO()},
ga6(){return this.f.c===2?this.aF(0):A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dp){s=A.q(p,A.h(p).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.t(b)
if(s.gk(b)!==q)return!1
if(p.aF(0)!==s.h(b,0))return!1
if(q>1){if(p.aF(1)!==s.h(b,1))return!1
if(q>2){if(p.aF(2)!==s.h(b,2))return!1
if(q>3)if(p.aF(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dq.prototype={
a8(){var s=this
return new A.dq(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gO(){return 4294967295},
gR(){return B.Y},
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
gI(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sI(a){var s,r,q=this.d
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
ga6(){return this.d.c===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dq){s=A.q(n,A.h(n).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=J.t(b)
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
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.dr.prototype={
a8(){var s=this
return new A.dr(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.e.f},
gO(){var s=this.e.f
s=s==null?null:s.gO()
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
dE(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.i()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bb(s[r],q)&15},
aG(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.dE(a):0
else s=r.cf(this.dE(0),a)
return s},
c1(a,b){var s,r,q,p,o,n,m=this.e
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
h(a,b){return this.aG(b)},
m(a,b,c){return this.c1(b,c)},
gI(){return this.aG(0)},
sI(a){this.c1(0,a)},
gT(){return this.e.c===2?this.aG(0):this.aG(1)},
sT(a){this.c1(this.e.c===2?0:1,a)},
gS(){return this.e.c===2?this.aG(0):this.aG(2)},
sS(a){this.c1(this.e.c===2?0:2,a)},
gF(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.cg(s.dE(0))
else{q=r.c
if(q===2)r=s.aG(1)
else r=q<4?r.gO():s.aG(3)}return r},
sF(a){this.c1(this.e.c===2?1:3,a)},
ga4(){return this.gF()/this.e.gO()},
ga6(){return this.e.c===2?this.aG(0):A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dr){s=A.q(p,A.h(p).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){q=p.e.c
s=J.t(b)
if(s.gk(b)!==q)return!1
if(p.aG(0)!==s.h(b,0))return!1
if(q>1){if(p.aG(1)!==s.h(b,1))return!1
if(q>2){if(p.aG(2)!==s.h(b,2))return!1
if(q>3)if(p.aG(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.ds.prototype={
a8(){var s=this
return new A.ds(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gO(){var s=this.d.e
s=s==null?null:s.gO()
return s==null?255:s},
gR(){return B.q},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aV(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cf(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aV(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.A(B.c.Y(c,0,255))
q.$flags&2&&A.k(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gI(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.h0(r[s])
r=s}return r},
sI(a){var s,r,q=this.d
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
s=p.h_(q[s])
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
s=p.fZ(q[s])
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
s=p.cg(q[s])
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
ga4(){return this.gF()/this.d.gO()},
ga6(){return this.d.c===2?this.gI():A.ar(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.ds){s=A.q(p,A.h(p).i("e.E"))
s=A.J(s)
r=A.q(b,A.h(b).i("e.E"))
return s===A.J(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.t(b)
if(s.gk(b)!==q)return!1
if(p.aV(0)!==s.h(b,0))return!1
if(q>1){if(p.aV(1)!==s.h(b,1))return!1
if(q>2){if(p.aV(2)!==s.h(b,2))return!1
if(q>3)if(p.aV(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.h(this).i("e.E"))
return A.J(s)},
aH(a){return A.bQ(this,null,a,null)},
$iE:1,
$iQ:1,
$iK:1}
A.e4.prototype={
a8(){return new A.e4()},
gk(a){return 0},
gO(){return 0},
gR(){return B.q},
gX(){return null},
h(a,b){return 0},
m(a,b,c){},
gI(){return 0},
sI(a){},
gT(){return 0},
sT(a){},
gS(){return 0},
sS(a){},
gF(){return 0},
sF(a){},
ga4(){return 0},
ga6(){return 0},
gn(){return this},
l(){return!1},
U(a,b){if(b==null)return!1
return b instanceof A.e4},
gG(a){return 0},
gq(a){return new A.ad(this)},
aH(a){return this},
$iE:1,
$iQ:1,
$iK:1}
A.jd.prototype={
B(a){return"ImageException: "+this.a}}
A.jC.prototype={
E(a){var s,r=this,q=r.a
if(q===r.c.length)r.eT(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.k(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
b7(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.eT(r)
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
eT(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.e.az(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.T.prototype={
b1(){return"PdfEditReason."+this.b}}
A.eq.prototype={
dV(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.rJ(),b0=$.wP(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.f(A.L("Pattern matching error"))
r=A.cx(b6,0)
q=A.cx(b6,4)
p=A.cx(b6,8)
o=A.cx(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.cx(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.cx(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.cx(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.cx(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.iT(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.cl()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.cl()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.cl()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.cl()
o=(g^d)>>>0
A.iR(b6,k,a2)
A.iR(b6,j,a3)
A.iR(b6,i,a4)
A.iR(b6,h,o)}}}
A.iT.prototype={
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
$S:66}
A.iQ.prototype={
$1(a){var s,r,q,p=$.rJ(),o=a>>>24,n=p.length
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
A.iS.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:22}
A.hl.prototype={
B(a){return this.b.B(0)},
fN(a,b,c){var s=this,r=s.a.bj(a,b),q=r.a,p=r.b,o=new A.j1(),n=new A.j0()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cS(a,b){return this.fN(a,b,0)},
iQ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.iY(b)+" RG "+B.c.aD(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.z)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.fN(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.aq(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.a.ck(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.f(A.L("Pattern matching error"))
if(typeof f!=="number")return f.N()
if(typeof h!=="number")return A.B(h)
if(typeof i!=="number")return i.N()
if(typeof g!=="number")return A.B(g)
e.bZ(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.aq(o[l],B.a.gK(o),"l")
s.a+="S\n"}},
iO(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.iY(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.z)(a),++q){p=a[q]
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
if(!n)throw A.f(A.L("Pattern matching error"))
if(typeof k!=="number")return k.a2()
p=B.c.aD(B.c.Y(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.N()
p=m+k*c
A.a3(j)
this.aq(j,p,"m")
if(typeof l!=="number")return A.B(l)
this.aq(j+l,p,"l")
s.a+="S\n"}},
iP(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
if(!r)throw A.f(A.L("Pattern matching error"))
n=new A.iZ(f)
m=new A.j_(f)
h.cS(s,q)
h.cS(f.d+f.b,f.c+f.a)
s=h.b
r=A.iY(b)+" rg "+A.iY(A.xF(b))+" RG "+B.c.aD(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.aq(A.a3(r),A.a3(q),"m")
q=n.$1(16)
r=m.$1(1)
h.aq(A.a3(q),A.a3(r),g)
h.bZ(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.aq(A.a3(r),A.a3(q),g)
h.bZ(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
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
h.bZ(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.aq(A.a3(q),A.a3(r),g)
h.bZ(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.dF,B.dG,B.dE],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.aq(A.a3(j),A.a3(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.aq(A.a3(p),A.a3(i),g)}s.a+="S\n"},
bZ(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.aq(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.aq(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.aq(c,d,"c")},
aq(a,b,c){var s,r,q
this.c=new A.v(a,b)
s=this.a.bj(a,b)
r=this.b
q=B.c.aD(s.a,3)+" "+B.c.aD(s.b,3)+" "+c+"\n"
r.a+=q}}
A.j1.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:65}
A.j0.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:65}
A.iZ.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:15}
A.j_.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:15}
A.rb.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.ke)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cM(m))B.a.C(l,a.a_(m,new A.ra(o,m),n))
return l},
$S:59}
A.ra.prototype={
$1(a){return A.AD(this.a,a,this.b)},
$S:180}
A.pG.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.f(B.bW)
s=A.x(h,t.hW)
r=new A.pH(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.z)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.a.p(r.$1(B.c.A(A.an(n))).a,o)}for(h=this.b.gaI(),q=h.a,n=A.h(h),h=new A.dc(q.gq(q),h.b,n.i("dc<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.vX(l)
if(!q.v(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.aA(q,q.r,A.h(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.vX(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.aa(0,new A.pF(a))
return a.aw()},
$S:13}
A.pH.prototype={
$1(a){var s,r
this.a.c5(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.cQ(A.b([],t.hd),A.x(r,t.N),A.Z(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:168}
A.pF.prototype={
$2(a,b){return A.zo(this.a,A.m(a),t.hW.a(b))},
$S:166}
A.cQ.prototype={}
A.bM.prototype={
gd5(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.aB()
r.d=s
q=s}return q},
gca(){var s=this.gd5(),r=B.au.h(0,s)
if(r==null)s=B.dP.v(0,s)?"other":null
else s=r
return s},
gfz(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gd5()!==3&&!s.cK("Cap")},
cK(a){return!J.G(A.e3(this.a,a,new A.kz(this),t.S),0)},
cX(a){return A.e3(this.a,a,new A.kL(this),t.N)},
bT(a,b){return!J.G(A.e3(this.a,a,new A.kF(this,b),t.S),0)},
gfG(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gjj(){return A.e2(this.a,new A.kC(this))},
e1(a){var s,r=this.a,q=t.S,p=A.e3(r,a,new A.kB(this),q)
if(J.G(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.m(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bz()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.m(p)],t.a),t.n)}},
jp(a){var s,r,q=null,p=this.a,o=A.al(p,16,new A.kD(this),t.H),n=J.t(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.f(A.L("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bu(s,l,k,j)
r=a.aM(Math.min(A.aQ(s),A.aQ(k)),Math.max(A.aQ(l),A.aQ(j)))
if(typeof s!=="number")return s.aB()
if(typeof k!=="number")return A.B(k)
if(typeof l!=="number")return l.aB()
if(typeof j!=="number")return A.B(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
jh(a){var s,r,q,p,o,n,m=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.al(s,32,new A.kA(this,n,a),o))
return m},
h5(a){var s,r,q,p,o,n,m,l=new A.kH(this,a),k=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.aa(n)
if(m!==0)k.push(n)}return k},
gh4(){return A.al(this.a,12,new A.kG(this),t.i)},
jv(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.al(s,16,new A.kJ(this),r)},
bJ(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.cK(p))o.bT(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.kz.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.kL.prototype={
$1(a){var s=this.a
return A.e2(s.a,new A.kK(s,a))},
$S:32}
A.kK.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:8}
A.kF.prototype={
$1(a){var s=this.a
return A.t4(s.a,this.b,new A.kE(s,a),t.S)},
$S:1}
A.kE.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.kC.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:8}
A.kB.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.kD.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bu(r,a,4)},
$S:11}
A.kA.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bu(f,a,8)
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
if(!f)throw A.f(A.L("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.a.b0(j)
i=A.b([r,p,n,l],g)
B.a.b0(i)
return this.c.bu(B.a.gM(j),B.a.gM(i),B.a.gK(j),B.a.gK(i))},
$S:11}
A.kH.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.al(n,m*8,new A.kI(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.t(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.aM(s.h(l,q),s.h(l,q+1))
B.a.C(n,A.b([p.a,p.b],o))}return n},
$S:11}
A.kI.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bu(r,a,q*2)},
$S:11}
A.kG.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.a.gK(A.bu(q,a,3))
r=A.ae("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s",!0,!1,!1).cJ(r.gjj())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.Bp(s)},
$S:47}
A.kJ.prototype={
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
A.oz.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gca()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.cK("IRT")
r=a.e1("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.cX("Contents")
p=A.ae("\\r\\n|\\r",!0,!1,!1)
o=A.bq(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.jp(n)
l=a.jh(n)
n=a.h5(n)
k=e==="drawing"?a.gh4():1
j=a.jv()
i=a.cX("T")
h=A.w_(a.cX("M"))
if(h==null)h=A.w_(a.cX("CreationDate"))
g.c.m(0,q,A.ah(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gfz(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:18}
A.mO.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.aX(new A.a8(r,A.h(r).i("a8<1>")),j),r.C(0,s.a),r=A.aA(r,r.r,A.h(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.f(B.a9)
if(!A.iD(l,a,p,new A.mJ(s,p)))throw A.f(B.a9)}r=s.a
if(r.a!==0)A.AI(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.r(new A.cG("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.aS(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.z)(k),++n)A.z2(l,a,o,k[n])},
$S:4}
A.mJ.prototype={
$1(a){var s,r,q,p
if(a.gca()==null)throw A.f(B.a9)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gfz())A.r(B.bT)
r=A.ae("\\r\\n|\\n",!0,!1,!1)
q=!1
if(a.bT("Contents",A.bq(s,r,"\r")))if(a.bT("M",A.w9(new A.bf(Date.now(),0,!1)))){if(a.cK("RC")){p=B.bl.hx(s,0,s.length)
r=p==null?s:p
r=a.bT("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.bq(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.r(B.bO)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.f(B.bC)},
$S:18}
A.mP.prototype={
$1(a){return J.G(t.d2.a(a).h(0,"kind"),"highlight")},
$S:148}
A.oL.prototype={
$1(a){var s,r,q,p=this,o=a.e1(a.gd5()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.e1("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:18}
A.oM.prototype={
$2(a,b){A.m(a)
return A.m(b)-a},
$S:8}
A.oN.prototype={
$1(a){return a.bJ(0)},
$S:18}
A.mr.prototype={
$1(a){return B.au.h(0,A.m(a))===this.a},
$S:0}
A.ms.prototype={
$0(){return A.r(B.x)},
$S:62}
A.mt.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.b.a3(J.aa(this.c),2)],t.a),t.S)+1},
$S:1}
A.mu.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mv.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mw.prototype={
$2(a,b){A.ao(a)
A.ao(b)
if(b.length!==0&&!this.a.bT(a,b))throw A.f(B.x)},
$S:146}
A.mx.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.ny.prototype={
$1(a){return this.a.a_(this.b,new A.nA(this.c,t.aG.a(a)),t.o)},
$S:140}
A.nA.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.iD(s,a,o,new A.nz(p,o))},
$S:2}
A.nz.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:18}
A.nw.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gca()==null||b.gfG())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:40}
A.nx.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gfG())throw A.f(B.x)},
$S:40}
A.oy.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.bp(s==null?""+b:s,null)},
$S:8}
A.nW.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.e1.prototype={}
A.lU.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.f(B.bF)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.au(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
d0(a,b){var s=this.e,r=new A.v(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).a_(b,new A.lV(this),t.R)
s.m(0,r,q)
s=q}else s=q
return s},
br(){var s,r,q,p,o,n,m,l,k=this.c
k=A.q(new A.aI(k,A.h(k).i("aI<2>")),t.nP)
B.a.C(k,this.d)
s=k.length
r=t.a
q=t.n
p=0
for(;p<k.length;k.length===s||(0,A.z)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.af(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.lV.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.aS(s,a)},
$S:26}
A.nf.prototype={
$1(a){return A.m(a)+1},
$S:1}
A.ng.prototype={
$0(){return 0},
$S:21}
A.ni.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.h2(r.b,a,r.c,null)
s=A.I(a)
B.a.C(r.d,new A.V(a,s.i("c(1)").a(new A.no(r.a)),s.i("V<1,c>")))},
$S:31}
A.no.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.nj.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.t(a)
if(s.gJ(a))return
A.B4(r.b,r.c,a,new A.nk(a,r.d),b)
B.a.C(r.e,s.aT(a,new A.nl(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:137}
A.nk.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.t(s),q=0;q<r.gk(s);++q)p.push(q)
A.h2(a,p,this.b,null)},
$S:36}
A.nl.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.nm.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.bG(a)
for(r=A.I(s),q=r.c,r=r.i("cf<1>"),p=0;p<s.length;p+=20){o=new A.cf(s,p,null,r)
o.eg(s,p,null,q)
b.$1(o.cW(0,20).bG(0))}},
$S:133}
A.nn.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.a7(a),q=r.gq(a),p=n.b;q.l();){o=q.gn()
if(!p.v(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.bl(a,p.gaS(p)),n.d)},
$S:129}
A.nh.prototype={
$1(a){var s,r
t.L.a(a)
s=A.B6(this.a,a)
r=A.I(a)
B.a.C(this.b,new A.U(a,r.i("l(1)").a(new A.ne(s)),r.i("U<1>")))
this.c.$2$isTidy(s,!0)},
$S:31}
A.ne.prototype={
$1(a){return!J.rO(this.a,A.m(a))},
$S:0}
A.pu.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(W)").a(c)
return A.ai(A.e0(this.a),new A.pv(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:124}
A.pv.prototype={
$1(a){A.h2(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(W)")}}
A.pt.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.t(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gk(s);++n){if(o)A.wi(a,n)
if(a.a_(n,new A.pq(q),p))B.a.p(c,n)
A.wl(a,n,null)}m=a.aw()
p=e.d
l=e.e
k=A.wK(m,new A.pr(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.au(o.a,new A.bm(k,null))
B.a.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.u(p.$1$3(j,c,new A.ps(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.l();){f=p.gn()
A.h2(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.wf(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:36}
A.pq.prototype={
$1(a){return A.qA(this.a,a)},
$S:0}
A.pr.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.pp(),t.p)},
$S:22}
A.pp.prototype={
$1(a){return a.aw()},
$S:13}
A.ps.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.a6(this.a,0,t.S),r=J.u(s.a),q=s.b,s=new A.C(r,q,A.h(s).i("C<1>")),p=this.b,o=this.c,n=J.t(o);s.l();){m=s.c
m=m>=0?new A.v(q+m,r.gn()):A.r(A.N())
l=m.b
m=A.h5(a,m.a,!1)
k=A.h5(p,n.h(o,l),!0)
if(!A.wr(A.tN(m),A.tN(k)))j.push(l)}return j},
$S:35}
A.py.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.h2(p,o,a,null)
s=A.vy(a)
if(s===0)return B.as
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.h5(a,q,!1))
for(q=0;q<o.length;++q)A.wi(a,q)
return A.ai(A.e0(p.a),new A.px(a,o,s,r),t.L)},
$S:35}
A.px.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.h2(m.a,k,a,null)
if(A.vy(a)===m.c)return B.as
l=A.b([],l)
for(k=A.a6(s,0,t.S),s=J.u(k.a),q=k.b,k=new A.C(s,q,A.h(k).i("C<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.v(q+o,s.gn()):A.r(A.N())
r=o.a
n=A.h5(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.wL(n,p[r]))l.push(o.b)}return l},
$S:35}
A.nY.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.aa(s.d),s.e],t.a),t.S)},
$S:1}
A.oP.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.a_(p,new A.oO(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.G(r,0))throw A.f(B.aO)
try{n.j("FPDFPage_InsertObject",A.b([a,A.oh(n,r,s.by(0,s.gbg()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.r(B.C)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],l),t.n)}},
$S:2}
A.oO.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.aS(s,a)},
$S:121}
A.nt.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.qA(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gZ()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gZ()],s),r)
this.b.p(0,this.c)},
$S:4}
A.nL.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.al(q,16,new A.nK(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.b.ag(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.nK.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:4}
A.oI.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.f(B.al)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.x(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.a6(m,0,l),j=J.u(k.a),i=k.b,k=new A.C(j,i,A.h(k).i("C<1>"));k.l();){h=k.c
h=h>=0?new A.v(i+h,j.gn()):A.r(A.N())
g=h.a
f=h.b
if(f.a===0&&!p.u(f.b))p.m(0,f.b,g)
else B.a.p(n,g)}if(!(m.length===q&&new A.aH(p,p.$ti.i("aH<1,2>")).a9(0,new A.oG()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.iG(e))k.push(e)
d=A.ul(new A.U(k,t.gw.a(p.gbs()),t.o4),a6)
if(d!=null)throw A.f(A.bs(B.dm,a2,a2,B.f,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.f(A.bs(B.dn,a2,a2,B.f,a2,B.a.gM(k)+1))
if(k.length!==0)return A.tm(s,m)}c=A.vx(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.u(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.a.C(a3,c)
b=A.vY(a7,a3)
a3=A.aX(n,a6)
a3.C(0,b)
for(a4=A.a6(m,0,l),a5=J.u(a4.a),a6=a4.b,a4=new A.C(a5,a6,A.h(a4).i("C<1>"));a4.l();){o=a4.c
o=o>=0?new A.v(a6+o,a5.gn()):A.r(A.N())
a=o.a
f=o.b
a0=f.c
if(!a3.v(0,a)&&B.b.ag(a0,4)===0)continue
A.vD(a7,a,s.d0(f.a,f.b),a0)}a1=b.a===0?a7.aw():A.C_(a7.aw(),new A.oH(s))
a3=s.c
return A.wO(a1,a7,new A.aI(a3,A.h(a3).i("aI<2>")))},
$S:13}
A.oG.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:119}
A.oH.prototype={
$0(){var s=this.a
return A.ai(A.au(s.a,B.a.gM(s.b)),new A.oF(),t.p)},
$S:22}
A.oF.prototype={
$1(a){return a.aw()},
$S:13}
A.ot.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.nC.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.vY(a,A.vx(o,n,A.cE(n.length,t.S),a,!0))
for(n=A.a6(n,0,t.aK),s=J.u(n.a),r=n.b,n=new A.C(s,r,A.h(n).i("C<1>"));n.l();){q=n.c
q=q>=0?new A.v(r+q,s.gn()):A.r(A.N())
p=q.b
A.vD(a,q.a,o.d0(p.a,p.b),p.c)}o=o.c
return A.wO(a.aw(),a,new A.aI(o,A.h(o).i("aI<2>")))},
$S:13}
A.eO.prototype={}
A.bZ.prototype={
j3(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.jU(e,this)
p=new A.jV(e,this)
o=J.t(a)
n=Math.max(J.u5(q.$1(o.h(a,0))),0)
m=Math.min(J.u3(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.u5(p.$1(o.h(a,1))),0)
k=Math.min(J.u3(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.jT.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.t(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.f(A.L("Pattern matching error"))
n.toString
r=B.c.A(A.an(n))
q=A.b([],t.u)
p.toString
s=J.u(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.an(m))}s=this.a
o.toString
l=B.c.A(A.an(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.bZ(r,q,s[l])},
$S:116}
A.jU.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:15}
A.jV.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:15}
A.h_.prototype={
gj7(){return""+this.c+":"+this.d},
gca(){var s=B.l.h(0,this.f)
s.toString
return s},
gjd(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="comboBox"){s=B.l.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gc7(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gZ(),q.e],t.a),t.S)
q.r!==$&&A.aB()
q.r=r
p=r}return p},
ge0(){return(this.gc7()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gfL(){var s=B.l.h(0,this.f)
s.toString
return s==="text"&&(this.gc7()&4096)!==0},
ge_(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gZ(),this.e],t.a),t.S)!==0},
gb_(){var s,r=this,q=r.w
if(q===$){s=A.e2(r.a.a,new A.mg(r))
r.w!==$&&A.aB()
r.w=s
q=s}return q},
gjx(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.e2(this.a.a,new A.mi(this)):""},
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
if(k===0){k=r.e=q.cT(m)
if(k===0)A.r(B.W)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.e2(q,new A.mh(i,l)));++l}j=s}else j=B.f
i.x!==$&&A.aB()
h=i.x=j}return h},
gcY(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.ge3(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cT(n)
if(k===0)A.r(B.W)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.e2(o,new A.mj(j))},
giZ(){return A.al(this.a.a,4,new A.mf(this),t.jX)},
hV(a){return!J.G(A.e3(this.a.a,a,new A.ma(this),t.S),0)},
geU(){return A.e3(this.a.a,"MaxLen",new A.mc(this),t.I)},
i9(){var s,r,q,p=this
if(p.ge0()||(p.gc7()&8388608)!==0)return null
p.dM(B.h.a2("i",5000))
s=p.a
r=s.a
q=A.e2(r,new A.md(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gZ()],t.a),t.S)
return q>0&&q<5000?q:null},
dq(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gZ(),this.e],t.a),t.S)===0)throw A.f(A.bs(B.d0,null,this.gb_(),B.f,null,null))},
dM(a){var s,r,q=this
q.dq()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gZ(),q.b],t.a),t.S)
A.t4(r,a,new A.me(q),t.o)},
il(a){var s,r,q,p,o=this
if(o.ge_()===a)return
o.dq()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gZ(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gZ()],q),p)
if(o.ge_()===a)return
s=o.gca()==="radioButton"&&!a?B.d2:B.b8
throw A.f(A.bs(s,null,o.gb_(),B.f,null,null))},
hp(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.ge3(),h=B.a.bx(i,a)
if(h<0){i=B.l.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gc7()&262144)===0)throw A.f(A.eL('"'+a+'" is not one of the choices of "'+k.gb_()+'".'))
return k.f6(a)}k.dq()
if((k.gc7()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cT(n)
if(l===0)A.r(B.W)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gZ(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gZ()],r),q)
if(k.gcY()!==a)throw A.f(A.bs(B.b8,null,k.gb_(),B.f,null,null))},
f6(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.ae("[\u2018\u2019\u201a\u2032]",!0,!1,!1)
l=A.bq(a,l,"'")
s=A.ae("[\u201c\u201d\u201e\u2033]",!0,!1,!1)
l=A.bq(l,s,'"')
s=A.ae("[\u2010-\u2015\u2212]",!0,!1,!1)
l=A.bq(l,s,"-")
s=A.ae("[\xa0\u2000-\u200a\u202f]",!0,!1,!1)
l=A.bq(l,s," ")
s=A.ae("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]",!0,!1,!1)
l=A.bq(l,s,"")
l=A.bq(l,"\u2026","...")
s=A.ae(m,!0,!1,!1)
r=o.gfL()?"\r":" "
q=A.bq(l,s,r)
if(o.gcY()===q)return
if(!o.hn(q)){l=o.gjd()?B.d4:B.b9
throw A.f(A.bs(l,n,o.gb_(),B.f,n,n))}p=o.geU()
if(p!=null&&new A.cN(q).gk(0)>p)throw A.f(A.bs(B.d5,n,o.gb_(),B.f,p,n))
o.dM(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gZ()],t.a),t.S)
l=o.gcY()
s=A.ae(m,!0,!1,!1)
l=A.bq(l,s,"\n")
s=A.ae(m,!0,!1,!1)
if(l!==A.bq(q,s,"\n"))throw A.f(A.bs(B.d6,n,o.gb_(),B.f,n,n))},
hn(a){var s,r,q,p=new A.m9()
if(new A.cN(a).P(0,new A.m4(p)))return!1
s=t.mO
r=s.i("U<e.E>")
q=A.aX(new A.U(new A.cN(a),s.i("l(e.E)").a(new A.m5(p)),r),r.i("e.E"))
if(q.a===0)return!0
p=new A.m7(this)
return q.a9(0,new A.m6(p.$1(" "),p))}}
A.mg.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gZ(),s.e,a,b],t.a),t.S)},
$S:8}
A.mi.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gZ(),s.e,a,b],t.a),t.S)},
$S:8}
A.mh.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gZ(),s.e,this.b,a,b],t.a),t.S)},
$S:8}
A.mj.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gZ(),s.e,a,b],t.a),t.S)},
$S:8}
A.mf.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gZ(),r.e,a],t.a),t.S)===0)return null
s=B.a.gd1(A.bu(p,a,1))
return s>0?s:null},
$S:113}
A.ma.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.mc.prototype={
$1(a){var s=this.a
return A.al(s.a.a,4,new A.mb(s,a),t.I)},
$S:52}
A.mb.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.A(B.a.gd1(A.bu(q,a,1)))
return s>0?s:null},
$S:52}
A.md.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gZ(),s.b,a,b],t.a),t.S)},
$S:8}
A.me.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gZ(),s.b,a],t.a),t.n)},
$S:2}
A.m9.prototype={
$1(a){return a<127},
$S:0}
A.m4.prototype={
$1(a){var s
A.m(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.m5.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.m7.prototype={
$1(a){var s,r=this.a
r.dM(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gZ()],t.a),t.S)
return A.wh(s,new A.m8(r))},
$S:112}
A.m8.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gZ(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.m6.prototype={
$1(a){return!A.wL(this.a,this.b.$1(A.bX(A.m(a))))},
$S:0}
A.pw.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.qA(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gZ()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gZ()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gZ()],s),r)}},
$S:2}
A.rg.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.ke),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cM(r))continue
A.ty(a,r,new A.re(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.G(o[s].h(0,"page"),r))break A
A.ty(a,r,new A.rf(p,a,r,o))}++r}return o},
$S:59}
A.re.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.tn(s.b,a,q,new A.rd(s.d,q,r,A.aS(r,a)))},
$S:2}
A.rd.prototype={
$1(a){var s,r,q,p=this,o=a.gb_(),n=a.f,m=B.l.h(0,n)
m.toString
s=A.tz(p.c,a.e,p.d)
r=a.gcY()
q=B.l.h(0,n)
q.toString
if(q!=="checkBox"){n=B.l.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.ge_()
B.a.p(p.a,A.ah(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.gjx(),"options",a.ge3(),"isReadOnly",a.ge0(),"isMultiline",a.gfL(),"fontSize",a.giZ()],t.N,t.X))},
$S:33}
A.rf.prototype={
$1(a){var s=this
A.tn(s.b,a,s.c,new A.rc(s.a,s.d))},
$S:2}
A.rc.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.l.h(0,a.f)
s.toString
if(s==="text"){s=a.geU()
if(s==null)s=a.hV("T")?null:a.i9()}else s=null
r.m(0,"maxLength",s)
return s},
$S:33}
A.q8.prototype={
$1(a){return isFinite(A.a3(a))},
$S:9}
A.qb.prototype={
$1$1(a,b){var s=this
b.i("0(W)").a(a)
return A.ai(A.au(s.a,s.b),new A.qc(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:91}
A.qc.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.bQ)
s=this.a
if(s.length!==0)A.zm(a,s)
a.dW()
s=this.b
new A.a8(s,A.h(s).i("a8<1>")).aa(0,a.giH())
return this.c.$1(a)},
$S(){return this.d.i("0(W)")}}
A.qe.prototype={
$2(a,b){var s,r,q,p,o=A.x(t.S,t.fu)
for(s=J.u(t.Y.a(b)),r=this.a;s.l();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.yD(a,q,p))}return o},
$S:89}
A.qh.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.qj(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.v(s.d.length===0?p:A.wK(p,new A.qk(r),!1),o)},
$S:86}
A.qj.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gJ(p)){s=q.c
s=new A.a8(s,A.h(s).i("a8<1>"))}else s=p
r=q.a.$2(a,s)
A.z3(a,q.c,p)
a.dW()
return new A.v(a.aw(),r)},
$S:79}
A.qk.prototype={
$0(){return this.a.$1$1(new A.qi(),t.p)},
$S:22}
A.qi.prototype={
$1(a){return a.aw()},
$S:13}
A.qf.prototype={
$2(a,b){t.Y.a(b)
return A.ai(A.au(this.a,new A.bm(a,this.b.b)),new A.qg(this.c,b),t.e5)},
$S:78}
A.qg.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:61}
A.qd.prototype={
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
if(A.wr(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.fI(r,q)
s=q}else s=!0
return s},
$S:0}
A.q9.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:61}
A.qa.prototype={
$2(a,b){var s,r
A.m(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.fI(s,r))throw A.f(A.bs(B.d7,null,null,B.f,null,a+1))},
$S:92}
A.aN.prototype={
hd(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.a_(b,new A.lg(a),t.R),f=A.h5(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.z)(c),++p){for(o=A.tv(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.a.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.z)(c),++p)for(s=A.tv(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.z)(s),++l){q=s[l]
B.e.aC(f,q.a,q.b,0)}s=A.tN(f)
this.b!==$&&A.eo()
this.b=s},
fI(a,b){t.jK.a(a)
return A.cE(a.length,t.S).P(0,new A.lh(this,a,b))}}
A.lg.prototype={
$1(a){return A.aS(this.a.a,a)},
$S:26}
A.lh.prototype={
$1(a){var s,r
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
if(!s[a].c.gfJ()){s=this.a.a
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=this.c.a
if(!(a<r.length))return A.a(r,a)
r=s===r[a]
s=r}else s=!1
return s},
$S:0}
A.mn.prototype={
$2(a,b){var s,r,q,p,o,n
A.m(a)
t.jK.a(b)
for(p=J.u(b),o=this.a,n=this.b;p.l();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.wB(n,r))}A.z5(n,a,b,o,this.c.v(0,a))},
$S:75}
A.mI.prototype={
$1(a){var s=this
A.tn(s.a,a,s.b,new A.mH(s.c,s.d,s.e))},
$S:2}
A.mH.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.ge0())A.r(A.bs(B.d1,null,a.gb_(),B.f,null,null))
q=r.b
p=r.c
r=a.f
o=B.l.h(0,r)
o.toString
if(o!=="checkBox"){o=B.l.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.r(A.eL('"'+a.gb_()+'" can only be ticked or not.'))
a.il(p)}else{if(q==null)A.r(A.eL('"'+a.gb_()+'" needs text.'))
o=B.l.h(0,r)
o.toString
if(o!=="comboBox"){r=B.l.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.hp(q)
else a.f6(q)}}catch(n){r=A.aF(n)
if(r instanceof A.O){s=r
if(s.a!==B.b9)throw A.f(s.fs(A.b([a.gj7()],t.s)))
this.c.m(0,l,s)}else throw n}m.af(0,l)},
$S:33}
A.mq.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.aS(a,a1)
for(s=J.u(d.b),r=d.d,q=t.a,p=t.n,o=!d.c,n=!0;s.l();){m=s.gn()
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
if(!j)throw A.f(A.L("Pattern matching error"))
e=a0.by(f,i,h,g)
if(!o||A.vr(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.wp(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.oh(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.r(B.C)},
$S:4}
A.nq.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.aS(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.a7(s),q=r.gq(s);q.l();){p=q.gn()
for(o=A.vr(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.z)(o),++m){l=o[m]
k=l.b
if(p.j3(k))a3.push(new A.v(l.a,k))}}if(a3.length===0)return B.R
j=A.tD(a0,a4,0,!0)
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
if(!n)throw A.f(A.L("Pattern matching error"))
o=r.h(0,h)
o.toString
a1.j("FPDFPage_InsertObject",A.b([a4,A.oh(a1,o,a2.by(d,g,f,e))],q),p)}c=A.tD(a0,a4,0,!0)
a0=A.Z(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.z)(a3),++m){s=a3[m]
b=A.tv(a2,s.b,-1)
if(b.length!==0&&B.a.a9(b,new A.np(j,c)))a0.p(0,s.a)}return a0},
$S:74}
A.np.prototype={
$1(a){return A.Aa(this.a,this.b,t.m.a(a))},
$S:73}
A.oR.prototype={
$1(a){return B.c.A(B.c.Y(a,0,600))},
$S:38}
A.ht.prototype={}
A.rA.prototype={
$1(a){return!this.a.v(0,A.m(a))},
$S:0}
A.rC.prototype={
$1(a){A.m(a)
return this.a.bt(this.b).v(0,A.ct(this.c.h(0,a)))},
$S:0}
A.rz.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.w))return b
this.a.m(0,a.a,b)
return a},
$S:71}
A.rD.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.aX(A.oj(this.a,a),t.S),r.C(0,b),r=A.aA(r,r.r,A.h(r).c),q=r.$ti.c;r.l();){p=r.d
s.push(new A.w(p==null?q.a(p):p))}return s},
$S:70}
A.rB.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.o6.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return J.G((t.G.b(s)?s:B.z).h(0,"Type"),"/OCG")},
$S:0}
A.O.prototype={
fs(a){var s=this
return new A.O(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
B(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.M(r==null?"":r)}}
A.bm.prototype={}
A.W.prototype={
gZ(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.cw(512)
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
if(p)throw A.f(B.W)
n=q}return n},
dW(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.af(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
c5(a){A.m(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.f(A.eL("There is no page "+(a+1)+"."))},
a_(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.G(s,0))throw A.f(A.bs(B.dA,null,null,B.f,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.m(s)],q),t.n)}},
cM(a){return A.al(this.a,8,new A.jB(this,a),t.y)},
iG(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bR(a){var s,r,q=this.a,p=this.b,o=q.ec(p,a)
if(o==null)throw A.f(B.H)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.zQ(o))throw A.f(B.by)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.ho(o)
return o},
aw(){return this.bR(!1)},
ho(a){var s,r=this,q=null
try{q=A.ai(A.au(r.a,new A.bm(a,r.d)),new A.jA(r),t.I)}catch(s){if(!(A.aF(s) instanceof A.O))throw s}if(J.G(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.f(B.bV)},
br(){var s,r,q,p,o=this
o.dW()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.jz.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.jB.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.jA.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:51}
A.rh.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.f(B.bP)
s=A.bu(k,a,4)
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
if(!q)throw A.f(A.L("Pattern matching error"))
return new A.bH(m,n,o,p,B.b.ag(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:26}
A.qI.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.qJ(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.b.Y(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.wa(a0),b=l.$1(16),a=A.iA(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.iA(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.Aw(r,q)}else r=!1
q=A.Bv(a0)
p=this.b.a
p=A.A1(p)||A.zO(p)
return A.ah(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:68}
A.qJ.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.b4.prototype={
gfJ(){return A.cE(this.b*this.c,t.S).a9(0,new A.jJ(this))}}
A.jJ.prototype={
$1(a){var s=this.a.a,r=A.m(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.qG.prototype={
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
J.d0(k,r,q[p])
p=i
if(typeof p!=="number")return p.N()
q=h.c
r=i
if(typeof r!=="number")return r.N();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.d0(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.N()
J.d0(k,r+2,B.e.h(h.c,i))
r=i
if(typeof r!=="number")return r.N()
q=h.c
p=i
if(typeof p!=="number")return p.N()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.d0(k,r+3,q[p])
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
if(J.G(s,0))throw A.f(B.bK)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.m(s)],q),p)===0)throw A.f(B.V)}finally{m.j("FPDFBitmap_Destroy",A.b([A.m(s)],q),t.n)}},
$S:4}
A.qH.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.r1.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.a_(0,new A.r0(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.f(B.V)
return s},
$S:51}
A.r0.prototype={
$1(a){A.wq(this.a,a,this.b,B.aX)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.r(B.C)},
$S:4}
A.oi.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.qF.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.pD.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bu(s,a,4)},
$S:11}
A.qB.prototype={
$1(a){return A.iH(this.a,this.b,A.m(a))},
$S:0}
A.qs.prototype={
$1(a){return A.qA(this.a,a)},
$S:0}
A.qt.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.jI(m,A.b([l],t.t),new A.qo(m,a,k),j)
q=n.d
p=t.P
a.a_(0,new A.qp(m,q),p)
s=a.a_(0,new A.qq(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.G(r,0))throw A.f(B.aM)
try{k.a_(l,new A.qr(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],o),t.n)}},
$S:67}
A.qo.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.qp.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.tu(n,a,new A.qn(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.r(B.C)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.f(B.aM)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:4}
A.qn.prototype={
$1(a){var s=this.a
return s==null?!A.iH(this.b,this.c,a):!s.v(0,a)},
$S:0}
A.qq.prototype={
$1(a){return A.aS(this.a,a)},
$S:26}
A.qr.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.tu(n,a,new A.ql(n,a))
else A.vH(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.hX(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.qm(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.m(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.r(B.C)},
$S:4}
A.ql.prototype={
$1(a){return A.iH(this.a,this.b,a)},
$S:0}
A.qm.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.pR.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.aS(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.gZ()],d),c)
s=A.b([],t.lU)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.iH(g,a,p)){n=q==null?null:q.v(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.tz(g,m,f)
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
i=l[3]}if(!k)throw A.f(A.L("Pattern matching error"))
g.j("FPDFPage_CloseAnnot",A.b([m],d),c)
n=new A.pS(Math.min(4,4000/Math.max(A.aQ(j),A.aQ(i))))
k=n.$1(j)
if(typeof k!=="number")return k.bz()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.bz()
k=k<1}else k=!0
if(k)continue
h=A.tC(g,n.$1(j),n.$1(i),new A.pP(o,n,f,g,e,a),!1)
if(!h.gfJ())B.a.p(s,new A.v(h,f.by(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.gZ()],d),c)
return s},
$S:72}
A.pS.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:38}
A.pP.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gbv()),o=r.$1(q.gbg())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.gZ(),a,s.f,J.ep(r.$1(q.b)),J.ep(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.pQ.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.tu(j,a,new A.pO(j,a))
else A.vH(j,a,k)
for(k=J.u(l.c),q=t.a,p=t.n,o=l.d;k.l();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.wB(o,m)
try{A.wp(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.m(r)],q),p)}}},
$S:4}
A.pO.prototype={
$1(a){return A.iH(this.a,this.b,a)},
$S:0}
A.q5.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.C)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.C)},
$S:4}
A.rr.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.pY.prototype={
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
$S:23}
A.qL.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.q_.prototype={
$1(a){return A.tD(this.a,a,this.b,this.c)},
$S:64}
A.pZ.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gZ()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gZ(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gZ()],n),m)}},
$S:2}
A.q0.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.e.aC(p.am(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.G(s,0))throw A.f(B.ak)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.m(s)],r),t.n)}return new Uint8Array(A.P(p.am(a,q)))},
$S:64}
A.pV.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.al)
s=this.a
s.aa(0,new A.pU(a,s,this.b))
return a.aw()},
$S:13}
A.pU.prototype={
$2(a,b){var s
A.m(a)
t.H.a(b)
s=this.a
s.c5(a)
if(this.b.a>1&&!s.cM(a))return
s.a_(a,new A.pT(this.c,a,b),t.o)},
$S:63}
A.pT.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.aS(c,a5),a0=J.t(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.r(A.L(d))
r=Math.max(A.aQ(s),0)
q=Math.max(A.aQ(a2),0)
if(typeof s!=="number")return s.N()
if(typeof a3!=="number")return A.B(a3)
p=Math.min(s+a3,a.gbv())
if(typeof a2!=="number")return a2.N()
if(typeof a4!=="number")return A.B(a4)
o=Math.min(a2+a4,a.gbg())
a0=p-r
if(!(a0>=3&&o-q>=3))A.r(A.bs(B.dq,e,e,B.f,e,this.b+1))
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
if(!a1)A.r(A.L(d))
if(typeof j!=="number")return j.N()
if(typeof h!=="number")return A.B(h)
if(typeof l!=="number")return A.B(l)
g=j+h+l
if(typeof i!=="number")return i.N()
if(typeof m!=="number")return A.B(m)
if(typeof k!=="number")return A.B(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.fa.prototype={}
A.q7.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="FPDF_GetPageCount",a0={},a1=a5.a,a2=a5.b,a3=t.a,a4=t.S
if(a1.j("FPDF_GetFormType",A.b([a2],a3),a4)===2)throw A.f(B.al)
a0.a=a0.b=null
q=A.wH(a5,b.a)
p=a0.b=q.a
a0.a=q.b
A.qw()
o=a1.j("FPDF_GetSecurityHandlerRevision",A.b([a2],a3),a4)>=0
s=o?A.bw(a5.aw()):p
for(n=b.b,m=n.length,l=b.c,k=b.d,j=b.e,i=t.db,h=0;h<n.length;n.length===m||(0,A.z)(n),++h){g=n[h]
f=g.a
if(f<0||f>=a1.j(a,A.b([a2],a3),a4))A.r(A.eL("There is no page "+(f+1)+"."))
if(a0.a.length!==a1.j(a,A.b([a2],a3),a4))throw A.f(A.cs("The pages are not in order."))
e=a0.b
d=a0.a
if(!(f>=0&&f<d.length))return A.a(d,f)
l.m(0,f,a5.a_(f,new A.q6(a0,k,g,A.AC(e,d[f]),f,a5,s,j),i))}try{a1=a0.b
A.BZ(j.c,j.b,s,a0.a,a1)}catch(c){a1=A.aF(c)
if(a1 instanceof A.ac){r=a1
throw A.f(A.cs(r.a))}else throw c}return new A.v(s,o)},
$S:76}
A.q6.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=new A.fa(n,A.Cg(q,a,A.h9(q,a),p.b,o),p.c)
p=r.a
s=p.b
p=p.a
if(!(n>=0&&n<p.length))return A.a(p,n)
A.zn(r.f,a,o,s,r.r,p[n],m,r.w)
return A.zD(q,a,m)},
$S:77}
A.li.prototype={
aY(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.jD(B.S,r<32768?r+64:p)
B.et.iT(A.jf(c,B.F,p,p),q,p,!1,15)
B.a.p(s,new A.fB(q.bQ(),b))
return new A.w(-s.length)}}
A.mK.prototype={
$1(a){A.m(a)
return a<0||a>=this.a.length},
$S:0}
A.mQ.prototype={
$1(a){var s=A.x(t.N,t.X),r=this.b.h(0,a)
if(r instanceof A.w)r=this.a.h(0,r.a)
if(t.G.b(r))s.C(0,r)
return s},
$S:60}
A.mL.prototype={
$1(a){return B.c.aD(A.a3(a),4)},
$S:20}
A.mM.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.ms.a(a)
s=g.a
r=g.c
do q="NewText"+s.a++
while(r.u(q))
s=t.N
p=A.x(s,t.a4)
for(o=a.c,n=A.aX(o,s),n=A.aA(n,n.r,A.h(n).c),m=g.d,l=t.X,k=n.$ti.c;n.l();){j=n.d
if(j==null)j=k.a(j)
p.m(0,j,m.aY(0,A.x(s,l),B.o.ae(j)))}g.b.a=!0
n=A.bF(a.a,s,l)
k=A.x(s,t.ls)
for(o=A.a6(o,0,s),j=J.u(o.a),i=o.b,o=new A.C(j,i,A.h(o).i("C<1>"));o.l();){h=o.c
h=h>=0?new A.v(i+h,j.gn()):A.r(A.N())
k.m(0,"u"+(h.a+1),p.h(0,h.b))}n.m(0,"CharProcs",k)
n.m(0,"ToUnicode",m.aY(0,A.x(s,l),a.b))
r.m(0,q,n)
return q},
$S:80}
A.mN.prototype={
$0(){var s=this
return A.C2(s.a,s.b,s.c.b,s.d)},
$S:81}
A.ok.prototype={
$1(a){var s,r
A.m(a)
s=this.a.a
r=s.gb4()
if(!(a>=0&&a<r.length))return A.a(r,a)
return A.wt(s,r[a])},
$S:0}
A.od.prototype={
$1(a){var s
A.m(a)
s=this.a.a.gb4()
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:82}
A.oe.prototype={
$1(a){t.a7.a(a)
return a.a==="BDC"&&a.b.length>1},
$S:83}
A.of.prototype={
$1(a){var s
if(a.a==="BDC"){s=A.jj(a.b,t.v)
s=(s==null?null:s.a)===B.J}else s=!1
if(s){s=B.a.gK(a.b)
s=B.h.aA(B.j.ac(A.a1(this.a.a.a,s.b,s.c)),1)}else s=null
return s},
$S:84}
A.mp.prototype={
$1(a){var s=this.a
return A.ah(["Type","/XObject","Subtype","/Image","Width",""+s.b,"Height",""+s.a,"BitsPerComponent","8","ColorSpace",a],t.N,t.X)},
$S:60}
A.mo.prototype={
$1(a){return A.m(a)<255},
$S:0}
A.pA.prototype={
$1(a){return A.m(a)!==this.a.a},
$S:0}
A.pB.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:85}
A.pz.prototype={
$1(a){return this.a.u(B.h.aA(A.ao(a),1))},
$S:29}
A.ob.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.a_(0,new A.oa(s,o),t.P)
m=A.bw(a.aw())
o=m.h(0,B.a.gM(A.wC(m)))
o.toString
r=t.f
o=r.a(o).h(0,"Annots")
q=o instanceof A.w?m.h(0,o.a):o
q.toString
o=t.j
o.a(q)
n=this.c.b
l=A.h(n).i("a8<1>")
k=A.aX(new A.a8(n,l),l.i("e.E"))
l=A.b([],t.gY)
for(q=J.u(q),n=m.b,j=m.a;q.l();){i=q.gn()
if(i instanceof A.w){h=i.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a4(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.w){h=g.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a4(j,h)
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
h=new A.a4(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.w){h=c.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a4(j,h)
h.t()
h.t()
h.t()
h=h.V()
c=h}else c=b}h=m.bH(f)
d=[]
if(o.b(c))B.a.C(d,c)
else if(c!=null)d.push(c)
d.push("/ASCIIHexDecode")
d.push("/FlateDecode")
l.push(new A.ee(h,d,f))}}if(l.length!==s.length)throw A.f(B.H)
return l},
$S:87}
A.oa.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.z)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.G(r,0))throw A.f(B.H)
try{if(!J.G(A.cb(n,J.bC(B.B.gH(new Float32Array(A.P(A.b([0,1,1,0],k))))),new A.o8(n,r),j),0)){h=A.q(new A.av(A.z8(s.a)),j)
h.push(0)
g=!J.G(A.cb(n,J.bC(B.t.gH(new Uint16Array(A.P(h)))),new A.o9(n,r),j),0)}else g=!1
q=g
if(!q)throw A.f(B.H)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.m(r)],m),l)}}},
$S:4}
A.o8.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.o9.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.n5.prototype={
$1(a){this.a.aa(0,new A.n4(a,this.b))},
$S:36}
A.n4.prototype={
$2(a,b){this.a.a_(A.m(a),new A.n3(this.b,t.db.a(b)),t.P)},
$S:88}
A.n3.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a,j=t.a,i=t.S,h=k.j("FPDFPage_CountObjects",A.b([a],j),i),g=this.b,f=J.t(g)
if(h!==f.gk(g))throw A.f(A.cs(""+h+" objects instead of "+f.gk(g)))
for(g=A.a6(g,0,t.nR),f=J.u(g.a),s=g.b,g=new A.C(f,s,A.h(g).i("C<1>"));g.l();){r=g.c
r=r>=0?new A.v(s+r,f.gn()):A.r(A.N())
q=r.a
p=r.b
r=k.j("FPDFPage_GetObject",A.b([a,q],j),i)
o=k.j("FPDFPageObj_GetType",A.b([r],j),i)
r=A.bA(k,r)
if(o===p.b){n=p.a
A:{if(n==null){o=!0
break A}m={}
m.a=null
m.a=n
o=A.cE(4,i).a9(0,new A.n2(m,new A.cR(r,o)))
break A}l=o}else l=!1
if(!l)throw A.f(A.cs("Object "+q+" is at "+A.M(r)+" and not "+A.M(p.a)))}},
$S:4}
A.n2.prototype={
$1(a){A.m(a)
return Math.abs(J.Y(this.b.a,a)-J.Y(this.a.a,a))<0.2},
$S:0}
A.q4.prototype={
$1(a){var s=this,r=s.a
a.c5(r)
return a.a_(r,new A.q2(s.b,s.c,s.d,s.e,a),t.C)},
$S:30}
A.q2.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.h9(g,a)
for(s=i.b,s=A.aA(s,s.r,A.h(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.l();){n=s.d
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
j=l[3]}if(!r)throw A.f(A.L("Pattern matching error"))
s=new A.q3(i.d)
return A.tC(g,Math.max(1,A.aQ(s.$1(k))),Math.max(1,A.aQ(s.$1(j))),new A.q1(h,s,m,g,a,i.e),!0)},
$S:23}
A.q3.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:38}
A.q1.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gbv()),j=m.$1(l.gbg())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.ep(m.$1(r.b)),J.ep(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.gZ()],q),p)
l.j("FPDF_FFLDraw",A.b([o.gZ(),a,s,J.ep(m.$1(r.b)),J.ep(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.gZ()],q),p)}},
$S:2}
A.bH.prototype={
bj(a,b){var s,r=this
switch(B.b.ag(r.e,4)){case 0:s=new A.v(r.a+a,r.d-b)
break
case 1:s=new A.v(r.a+b,r.b+a)
break
case 2:s=new A.v(r.c-a,r.b+b)
break
default:s=new A.v(r.c-b,r.d-a)
break}return s},
aM(a,b){var s,r=this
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
bu(a,b,c,d){var s=this.aM(a,b),r=s.a,q=s.b,p=this.aM(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
by(a,b,c,d){var s=b+d,r=this.bj(a,s),q=r.a,p=r.b,o=this.bj(a+c,s),n=this.bj(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.pE.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.cc:A.bu(s,a,4)},
$S:11}
A.r_.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.cw:A.bu(s,a,6)},
$S:11}
A.qv.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.a.gd1(A.bu(s,a,1))},
$S:47}
A.po.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
r=A.bA(this.a,s[a])
s=J.t(r)
q=s.gk(r)===4
p=l
o=l
n=l
if(q){m=s.h(r,0)
p=s.h(r,1)
o=s.h(r,2)
n=s.h(r,3)}else m=l
if(!q)throw A.f(A.L("Pattern matching error"))
if(typeof m!=="number")return m.N()
if(typeof o!=="number")return A.B(o)
if(typeof p!=="number")return p.N()
if(typeof n!=="number")return A.B(n)
return B.a.P(this.c,new A.pn((m+o)/2,(p+n)/2))},
$S:0}
A.pn.prototype={
$1(a){var s,r,q
t.H.a(a)
s=this.a
r=J.t(a)
q=!1
if(s>=r.h(a,0))if(s<=r.h(a,2)){s=this.b
s=s>=r.h(a,1)&&s<=r.h(a,3)}else s=q
else s=q
return s},
$S:16}
A.na.prototype={
$1(a){var s
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return this.a.j("FPDFPageObj_GetType",A.b([s[a]],t.a),t.S)===1},
$S:0}
A.nd.prototype={
$1(a){var s,r,q,p,o,n,m
t.mI.a(a)
s=A.b([],t.A)
r=this.a
if(r==null)r=B.a3
q=r.length
p=t.B
o=0
for(;o<r.length;r.length===q||(0,A.z)(r),++o){n=r[o].a
m=J.a7(n)
if(m.P(n,a)){m=A.q(m.bl(n,a),p)
s.push(new A.b6(m))}}return s},
$S:184}
A.nb.prototype={
$1(a){return!this.a.v(0,t.B.a(a).a)},
$S:6}
A.nc.prototype={
$1(a){return this.a.v(0,t.B.a(a).a)},
$S:6}
A.rs.prototype={
$2(a,b){A.m(a)
t.ov.a(b)
if(!this.a.v(0,a)&&!A.A0(this.b,a))B.a.p(this.c,b)},
$S:94}
A.qM.prototype={
$1(a){var s,r
A.m(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.nX.prototype={
$1(a){var s,r,q
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1)return!1
r=A.dJ(this.b,A.bA(s,a))
if(r!=null){s=r.length
if(2>=s)return A.a(r,2)
q=r[2]
if(3>=s)return A.a(r,3)
q=q*r[3]>this.c*0.8
s=q}else s=!1
return s},
$S:0}
A.rl.prototype={
$1(a){var s,r=this.a
a.c5(r)
s=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.zA(a,this.b,r)
if(s!=null&&s.b.length>2e4)return B.ab
return a.a_(r,new A.rk(this.c,s),t.G)},
$S:68}
A.rk.prototype={
$1(b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="FPDFPageObj_GetType",a5="leavesWords",a6=this.a,a7=A.aS(a6,b0),a8=A.h9(a6,b0),a9=this.b
if(a9==null||!A.tJ(a6,a9,a8)){s=B.a.P(a8,new A.ri(a6,a7))
a9=A.bF(B.ab,t.N,t.X)
a9.m(0,"isScan",!s&&A.vG(a6,a7,a8))
return a9}r=A.tr(a6,b0,a7)
q=r==null
p=q?null:A.Ak(a6,b0,a7,a8,a9,r)
if(q||p==null)return B.ab
o=A.B9(a6,a7,a8,a9)
n=A.v6(A.zF(a6,a7,a8,r),B.a3)
a9=t.S
q=A.Z(a9)
for(m=A.h(o).i("aC<2>"),l=new A.aC(o,o.r,o.e,m),k=t.L;l.l();){j=l.d.h(0,"ids")
j.toString
q.C(0,k.a(j))}l=A.b([],t.ic)
for(j=A.a6(a8,0,a9),i=J.u(j.a),h=j.b,j=new A.C(i,h,A.h(j).i("C<1>")),g=t.a,f=t.N,e=t.K;j.l();){d=j.c
d=d>=0?new A.v(h+d,i.gn()):A.r(A.N())
c=d.a
b=d.b
if(a6.j(a4,A.b([b],g),a9)!==1&&!q.v(0,c)){a=A.dJ(a7,A.bA(a6,b))
if(a!=null){d=a.length
if(2>=d)return A.a(a,2)
a0=a[2]
if(3>=d)return A.a(a,3)
if(Math.min(a0,a[3])>=3)l.push(A.ah(["id",c,"box",a,"leavesWords",n.j5(a)],f,e))}}}if(p.length+o.a+l.length>5000)return B.ab
q=A.b([],t.ke)
for(j=p.length,i=t.X,a1=0;a1<p.length;p.length===j||(0,A.z)(p),++a1){a2=p[a1]
h=a2.jy()
e=A.db(f,i)
e.C(0,h)
e.m(0,a5,n.fH(a2))
q.push(e)}for(m=new A.aC(o,o.r,o.e,m),j=t.T;m.l();){h=m.d
e=A.db(f,i)
e.C(0,h)
d=A.b([],j)
h=h.h(0,"ids")
h.toString
h=J.u(k.a(h))
while(h.l()){a0=h.gn()
if(a0>>>0!==a0||a0>=a8.length)return A.a(a8,a0)
if(a6.j(a4,A.b([a8[a0]],g),a9)===1){if(a0>>>0!==a0||a0>=a8.length)return A.a(a8,a0)
a3=a8[a0]
d.push(A.iB(a6,a7,a0,a3,r.h(0,a3),!0))}}e.m(0,a5,n.fH(new A.b6(d)))
q.push(e)}return A.ah(["canEdit",!0,"isScan",B.a.bM(q,0,new A.rj(),t.i)<a7.gbv()*a7.gbg()*0.01&&A.vG(a6,a7,a8),"lines",q,"pictures",l],f,i)},
$S:95}
A.ri.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1){r=this.b
s=A.iC(s,r,a)===B.af&&A.dJ(r,A.bA(s,a))!=null}else s=!1
return s},
$S:0}
A.rj.prototype={
$2(a,b){var s,r,q,p,o
A.a3(a)
s=t.G.a(b).h(0,"box")
s.toString
t.H.a(s)
r=J.t(s)
q=r.gk(s)===4
if(q){p=r.h(s,2)
o=r.h(s,3)}else{p=null
o=null}if(!q)throw A.f(A.L("Pattern matching error"))
if(typeof p!=="number")return p.a2()
if(typeof o!=="number")return A.B(o)
return a+p*o},
$S:96}
A.oT.prototype={
$5$isLine(a,b,c,d,e){var s=this.a,r=s.aM(a,b),q=s.aM(c,d)
B.a.p(this.b,new A.fR([e,r.a,q.a,r.b,q.b]))},
$S:97}
A.oU.prototype={
$1(a){var s=this.a,r=a+4
return s.j("FPDFPath_GetDrawMode",A.b([this.b,a,r],t.a),t.S)!==0&&B.e.P(s.am(r,4),new A.oS())},
$S:0}
A.oS.prototype={
$1(a){return A.m(a)!==0},
$S:0}
A.oV.prototype={
$1(a){var s=this.a
return s.j("FPDFPathSegment_GetPoint",A.b([this.b,a,a+4],t.a),t.S)===0?B.cb:A.bu(s,a,2)},
$S:11}
A.nM.prototype={
$1(a){var s,r=null,q=t.U.a(a).e,p=q.length,o=p===4,n=r,m=r,l=r
if(o){if(0>=p)return A.a(q,0)
s=q[0]
if(1>=p)return A.a(q,1)
n=q[1]
if(2>=p)return A.a(q,2)
m=q[2]
if(3>=p)return A.a(q,3)
l=q[3]}else s=r
if(!o)throw A.f(A.L("Pattern matching error"))
if(typeof s!=="number")return s.N()
if(typeof m!=="number")return A.B(m)
p=!0
if(!(s+m<0)){if(typeof n!=="number")return n.N()
if(typeof l!=="number")return A.B(l)
if(!(n+l<0)){p=this.a
p=s>p.gbv()||n>p.gbg()}}return p},
$S:12}
A.ol.prototype={
$1(a){return J.Y(t.H.a(a),0)},
$S:7}
A.om.prototype={
$1(a){return J.Y(t.H.a(a),1)},
$S:7}
A.on.prototype={
$1(a){var s
t.H.a(a)
s=J.t(a)
return s.h(a,0)+s.h(a,2)},
$S:7}
A.oo.prototype={
$1(a){var s
t.H.a(a)
s=J.t(a)
return s.h(a,1)+s.h(a,3)},
$S:7}
A.fU.prototype={
b1(){return"_Sight."+this.b}}
A.n9.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a
if(l.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.u1(B.e.gH(new Uint8Array(A.P(l.am(a,16)))))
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
if(!r)throw A.f(A.L("Pattern matching error"))
if(typeof o!=="number")return o.a0()
if(typeof n!=="number")return n.a0()
if(typeof q!=="number")return q.a0()
if(typeof p!=="number")return A.B(p)
return(o<<24|n<<16|q<<8|p)>>>0},
$S:1}
A.nN.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.bJ(s.am(a,r-1),0,null).toLowerCase()},
$S:32}
A.oc.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.o7.prototype={
$1(b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=0,b=d.b,a=d.a,a0=d.e,a1=d.c,a2=d.d,a3=t.a,a4=t.S,a5=d.f,a6=b4+8,a7=b4+16,a8=b4+24,a9=b4+32,b0=b4+40,b1=a1.a,b2=t.eb,b3=t.k5
for(;;){f=c
if(typeof f!=="number")return f.bz()
if(!(f<b))break
A:{s=a1.j("FPDFText_GetUnicode",A.b([a2,A.m(c)],a3),a4)
r=a1.j("FPDFText_IsGenerated",A.b([a2,A.m(c)],a3),a4)===1?0:a1.j("FPDFText_GetTextObject",A.b([a2,A.m(c)],a3),a4)
if(J.G(r,0)){a.a=a.a||J.G(s,32)
break A}f=b2.a(A.cU(b1.memory).buffer)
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
f=b2.a(A.cU(b1.memory).buffer)
f=new Uint8Array(f,b4,48)
k=J.xk(B.e.gH(new Uint8Array(A.P(f))))
f=J.aa(k)===6
if(f){q=J.Y(k,0)
p=J.Y(k,1)
o=J.Y(k,2)
n=J.Y(k,3)
m=J.Y(k,4)
l=J.Y(k,5)}if(!f)throw A.f(A.L("Pattern matching error"))
j=null
i=null
h=a0.aM(m,l)
j=h.a
i=h.b
g=a1.j("FPDFText_HasUnicodeMapError",A.b([a2,A.m(c)],a3),a4)===1
f=a5.h(0,r)
if(f==null){f=A.b([],b3)
a5.m(0,r,f)}e=g?0:s
J.b1(f,new A.ay(e,a.b++,j,i,a0.bu(q,o,p,n),a.a))
a.a=!1}f=c
if(typeof f!=="number")return f.N()
c=f+1}},
$S:4}
A.jq.prototype={}
A.rn.prototype={
$1(a){t.gi.a(a)
return a.gab(a)},
$S:100}
A.oK.prototype={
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
$S:44}
A.oJ.prototype={
$2(a,b){return B.be.v(0,A.ao(a))},
$S:101}
A.pg.prototype={
$1(a){var s=this.a
return s.u(a)?s.h(0,a):this.b.h(0,a)},
$S:102}
A.pc.prototype={
$1(a){return a instanceof A.w?this.a.$1(a.a):a},
$S:24}
A.ph.prototype={
$1$3(a,b,c,d){var s,r
d.i("A<c,0>").a(a)
d.i("0()").a(c)
if(b instanceof A.w){s=b.a
r=a.h(0,s)
if(r==null){r=c.$0()
a.m(0,s,r)
s=r}else s=r}else s=c.$0()
return s},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:103}
A.pd.prototype={
$1(a){var s,r,q,p=this
t.G.a(a)
s=p.a
r=p.c
q=s.$1$3(p.b,a.h(0,r),new A.pe(p.d,a,r,p.e),t.dV)
return new A.fA(q.gab(q)&&s.$1$3(p.f,a.h(0,"XObject"),new A.pf(p.r,a),t.y),q)},
$S:104}
A.pe.prototype={
$0(){var s,r,q,p,o,n,m=this,l=m.c,k=m.a.$1(m.b.h(0,l)),j=A.x(t.N,t.S)
if(t.f.b(k))for(s=k.gaI(),s=s.gq(s),r=m.d;s.l();){q=s.gn()
p=q.a
o=A.wu(l,q.b)
if(o!=null){q=r.v(0,o)
n=o}else{n=null
q=!1}if(q)j.m(0,A.M(p),n)}return j},
$S:105}
A.pf.prototype={
$0(){return A.wo(this.a,this.b)},
$S:28}
A.pi.prototype={
$0(){var s,r,q,p,o=this
try{s=A.t3(o.b,o.c,o.a.a)
q=o.d==="Font"?A.tF(s,B.R):A.wA(s,B.R)
return q}catch(p){if(A.aF(p) instanceof A.ac){r=A.aX(o.a.b.ga5(),t.N)
return r}else throw p}},
$S:106}
A.qz.prototype={
$1(a){return t.f.b(a)&&J.G(a.h(0,"Subtype"),"/Form")&&!a.u("Resources")},
$S:3}
A.ay.prototype={}
A.R.prototype={
bf(a,b){return a*this.gd9()+b*this.gdj()},
fi(a,b){return b*this.gd9()-a*this.gdj()},
gd9(){var s,r=this,q=r.z
if(q===$){s=Math.cos(r.d)
r.z!==$&&A.aB()
r.z=s
q=s}return q},
gdj(){var s,r=this,q=r.Q
if(q===$){s=Math.sin(r.d)
r.Q!==$&&A.aB()
r.Q=s
q=s}return q},
gan(){var s,r=this,q=r.as
if(q===$){s=r.fi(r.b,r.c)
r.as!==$&&A.aB()
r.as=s
q=s}return q},
gaW(){var s,r,q,p=this,o=p.at
if(o===$){s=A.r9(p.r,p.gcz())
if(s==null){r=p.b
q=p.c
s=new A.v(p.bf(r,q),p.bf(r,q))}p.at!==$&&A.aB()
o=p.at=s}return o},
gaZ(){var s=this.gcr()
s=s==null?null:s.a[3]
return s==null?this.gaW().a:s},
gbh(){var s=this.gcr()
s=s==null?null:s.a[0]
return s==null?this.gaW().b:s},
geb(){var s=this.gcr()
s=s==null?null:s.a[1]
return s==null?B.cs:s},
ge4(){var s=this.gcr()
s=s==null?null:s.a[2]
return s==null?this.gaW().a:s},
gcr(){var s,r=this,q=r.ax
if(q===$){s=new A.k7(r).$0()
r.ax!==$&&A.aB()
r.ax=s
q=s}return q},
gc9(){return this.r==null&&J.hc(this.w,new A.k8())},
gbO(){var s,r=this,q=r.ay
if(q===$){s=J.bB(r.w,new A.ka())
r.ay!==$&&A.aB()
r.ay=s
q=s}return q},
gfK(){return J.hc(this.w,new A.k9())}}
A.k7.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this.a,i=J.rS(j.w,A.BP()),h=A.q(i,i.$ti.i("e.E"))
if(h.length===0||j.f<=0)return null
i=A.b([],t.fU)
for(s=h.length,r=j.gcz(),q=0;q<h.length;h.length===s||(0,A.z)(h),++q){p=A.r9(h[q].e,r)
p.toString
i.push(p)}B.a.a7(i,new A.k5())
o=B.a.gM(i).b
n=A.b([],t.u)
for(s=A.aM(i,1,null,t.aL),r=s.$ti,s=new A.as(s,s.gk(0),r.i("as<a_.E>")),p=j.f,r=r.i("a_.E");s.l();){m=s.d
if(m==null)m=r.a(m)
l=m.a
k=m.b
B.a.p(n,(l-o)/p)
o=Math.max(o,k)}s=A.I(h)
return new A.fO([o,n,new A.V(h,s.i("d(1)").a(new A.k6(j)),s.i("V<1,d>")).W(0,B.r),B.a.gM(i).a])},
$S:108}
A.k5.prototype={
$2(a,b){var s=t.aL
return B.c.ad(s.a(a).a,s.a(b).a)},
$S:109}
A.k6.prototype={
$1(a){t.U.a(a)
return this.a.bf(a.c,a.d)},
$S:110}
A.k8.prototype={
$1(a){var s=t.U.a(a).a
return s<=32||s===160},
$S:12}
A.ka.prototype={
$1(a){t.U.a(a)
return A.v1(a)&&!A.vM(A.tl(a.a))},
$S:12}
A.k9.prototype={
$1(a){return A.h8(t.U.a(a).a)},
$S:12}
A.b6.prototype={
jy(){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.x(t.fz,t.S)
for(s=this.a,r=J.a7(s),q=r.gq(s);q.l();){p=q.gn()
g.fV(new A.v(p.x,p.y),new A.jY(p),new A.jZ(p))}o=new A.aH(g,g.$ti.i("aH<1,2>")).W(0,new A.k_()).a
n=o.b
m=r.W(s,new A.k0())
l=A.Cc(this)
q=A.b([],t.b)
for(p=r.gq(s);p.l();){k=p.gn().r
if(k!=null)q.push(k)}p=t.lg
k=t.nE
j=new A.V(q,p.a(new A.k1()),k).W(0,B.r)
i=new A.V(q,p.a(new A.k2()),k).W(0,B.r)
h=A.b([],t.t)
for(s=r.gq(s);s.l();)h.push(s.gn().a)
s=A.b([j,i,new A.V(q,p.a(new A.k3()),k).W(0,B.n)-j,new A.V(q,p.a(new A.k4()),k).W(0,B.n)-i],t.u)
r=m.c
q=!m.e&&Math.abs(m.d)<0.01
return A.ah(["ids",h,"text",l.a,"isRightToLeft",l.b,"box",s,"baseline",r,"isLevel",q,"size",m.f,"color",o.a,"isBold",n.b,"isItalic",n.c,"family",n.a],t.N,t.X)}}
A.jY.prototype={
$1(a){return A.m(a)+J.aa(this.a.w)},
$S:1}
A.jZ.prototype={
$0(){return J.aa(this.a.w)},
$S:21}
A.k_.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:111}
A.k0.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.aa(b.w)>J.aa(a.w)?b:a},
$S:53}
A.k1.prototype={
$1(a){return J.Y(t.H.a(a),0)},
$S:7}
A.k2.prototype={
$1(a){return J.Y(t.H.a(a),1)},
$S:7}
A.k3.prototype={
$1(a){var s
t.H.a(a)
s=J.t(a)
return s.h(a,0)+s.h(a,2)},
$S:7}
A.k4.prototype={
$1(a){var s
t.H.a(a)
s=J.t(a)
return s.h(a,1)+s.h(a,3)},
$S:7}
A.qO.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:17}
A.qU.prototype={
$1(a){return B.c.ar(a.d*50)},
$S:114}
A.qP.prototype={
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
q=B.c.ad(a.gan(),b.gan())
return q!==0?q:a.a-b.a},
$S:17}
A.qQ.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ad(a.gaZ(),b.gaZ())},
$S:17}
A.qR.prototype={
$1(a){var s=J.rP(t.hI.a(a),0,new A.qN(),t.S)
if(typeof s!=="number")return s.al()
return s>5000},
$S:115}
A.qN.prototype={
$2(a,b){return A.m(a)+J.aa(t.B.a(b).w)},
$S:34}
A.qS.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:17}
A.qT.prototype={
$2(a,b){var s=t.pk
s.a(a)
s.a(b)
return J.d1(a.a).a-J.d1(b.a).a},
$S:117}
A.fS.prototype={
he(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=A.b([],t.u)
for(s=e.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.z)(s),++q)B.a.C(d,s[q].geb())
c.a=B.a.gM(s).gbh()
for(r=t.B,p=A.a6(s,0,r).au(0,1),o=J.u(p.a),n=p.b,p=new A.C(o,n,A.h(p).i("C<1>"));p.l();){m=p.c
m=m>=0?new A.v(n+m,o.gn()):A.r(A.N())
l=m.b
k=l.gaZ()
j=c.a
m=m.a-1
if(!(m>=0&&m<s.length))return A.a(s,m)
B.a.p(d,(k-j)/Math.max(s[m].f,l.f))
c.a=Math.max(c.a,l.gbh())}B.a.b0(d)
p=d.length
if(p<5)i=0
else{o=p/2|0
if(!(o<p))return A.a(d,o)
i=d[o]}p=A.I(s)
o=p.i("e<ay>(1)").a(new A.lA())
p=p.i("bh<1,ay>")
n=p.i("l(e.E)").a(new A.lB())
d=i>0.18&&i<0.8&&new A.U(new A.bh(s,o,p),n,p.i("U<e.E>")).gk(0)*2>d.length?(i-0.1)*2:0
e.b!==$&&A.eo()
e.b=d
c.a=B.a.gM(s).gbh()
d=e.f
B.a.C(d,e.e7(B.a.gM(s)))
p=t.T
c.b=A.b([B.a.gM(s)],p)
h=new A.lz(c)
o=e.c
B.a.p(o,new A.ef([-1/0,!1,1/0,B.a.gM(s).ge4(),-1/0]))
for(n=A.a6(s,0,r).au(0,1),m=J.u(n.a),k=n.b,n=new A.C(m,k,A.h(n).i("C<1>")),j=e.e;n.l();){g=n.c
g=g>=0?new A.v(k+g,m.gn()):A.r(A.N())
l=g.b
g=g.a-1
if(!(g>=0&&g<s.length))return A.a(s,g)
f=e.cV(s[g],l,c.a)
if(f<0.12)B.a.p(c.b,l)
else{g=h.$2$room$start(f,l.ge4())
j.m(0,l,g)
B.a.p(o,g)
c.b=A.b([l],p)}B.a.p(d,f)
B.a.C(d,e.e7(l))
c.a=Math.max(c.a,l.gbh())}p=e.d
B.a.C(p,A.aM(o,1,null,A.I(o).c))
B.a.p(p,h.$2$room$start(1/0,1/0))
B.a.a7(p,new A.lC())
B.a.a7(o,new A.lD())
B.a.b0(d)
d=A.q(s,r)
B.a.a7(d,new A.lE(b))
for(d=A.a6(d,0,r),s=J.u(d.a),r=d.b,d=new A.C(s,r,A.h(d).i("C<1>")),p=e.r;d.l();){o=d.c
o=o>=0?new A.v(r+o,s.gn()):A.r(A.N())
l=o.b
n=b.h(0,l)
n.toString
p.m(0,l,n-o.a)}},
j4(a,b){var s=this.c
s=A.aM(s,A.cV(s,new A.lL(a,b),t.c),null,A.I(s).c)
s=s.d6(0,s.$ti.i("l(a_.E)").a(new A.lM(a,b)))
return A.t9(s,5,s.$ti.i("e.E")).P(0,new A.lN(a,b))},
j2(a,b){var s
if(a.a[1]){s=this.d
s=A.aM(s,A.cV(s,new A.lI(a,b),t.c),null,A.I(s).c)
s=s.d6(0,s.$ti.i("l(a_.E)").a(new A.lJ(a,b)))
s=A.t9(s,5,s.$ti.i("e.E")).P(0,new A.lK(a,b))}else s=!1
return s},
j1(a,b){var s=this.a
s=A.aM(s,A.cV(s,new A.lF(a),t.B),null,A.I(s).c)
s=s.d6(0,s.$ti.i("l(a_.E)").a(new A.lG(b)))
return A.t9(s,5,s.$ti.i("e.E")).P(0,new A.lH(b))},
je(a){var s=this.f,r=t.i
return A.cV(s,new A.lO(a),r)-A.cV(s,new A.lP(a),r)>3},
cV(a,b,c){var s,r,q,p=b.gaZ(),o=Math.max(a.f,b.f),n=this.b
n===$&&A.i()
s=a.y.a==="fixed"&&b.y.a==="fixed"?0.35:0
r=a.w
q=J.t(r)
if(!(q.gab(r)&&B.h.v("\u3001\u3002\uff0c\uff0e\uff1b\uff1a\uff01\uff1f\uff09\u300d\u300f\u3011\u300b",A.bX(q.gK(r).a)))){r=b.w
q=J.t(r)
r=q.gab(r)&&B.h.v("\uff08\u300c\u300e\u3010\u300a",A.bX(q.gM(r).a))}else r=!0
r=r?0.5:0
return(p-c)/o-n-s-r},
e7(a){t.B.a(a)
return J.hd(a.geb(),new A.lQ(this,a),t.i)}}
A.lA.prototype={
$1(a){return t.B.a(a).w},
$S:49}
A.lB.prototype={
$1(a){var s=t.U.a(a).a
return A.iz(s)||A.nU(s)},
$S:12}
A.lz.prototype={
$2$room$start(a,b){var s=this.a,r=B.a.gM(s.b).ge4(),q=A.yR(s.b)
return new A.ef([s.a,q,a,b,r])},
$S:120}
A.lC.prototype={
$2(a,b){var s=t.c
s.a(a)
s.a(b)
return B.c.ad(a.a[0],b.a[0])},
$S:48}
A.lD.prototype={
$2(a,b){var s=t.c
s.a(a)
s.a(b)
return B.c.ad(a.a[3],b.a[3])},
$S:48}
A.lE.prototype={
$2(a,b){var s,r=t.B
r.a(a)
r.a(b)
r=this.a
s=r.h(0,a)
s.toString
r=r.h(0,b)
r.toString
return s-r},
$S:17}
A.lL.prototype={
$1(a){return t.c.a(a).a[3]<this.a.a[3]-this.b*0.02},
$S:14}
A.lM.prototype={
$1(a){return t.c.a(a).a[3]<=this.a.a[3]+this.b*0.02},
$S:14}
A.lN.prototype={
$1(a){var s,r,q
t.c.a(a)
s=this.a
r=s.a
if(r[2]>=0.45)return a.a[2]>=0.35
q=a.a
if(!(q[2]>=0.35))r=r[1]&&q[1]
else r=!0
return r&&A.vf(s,a,this.b)},
$S:14}
A.lI.prototype={
$1(a){return t.c.a(a).a[0]<this.a.a[0]-this.b*0.04},
$S:14}
A.lJ.prototype={
$1(a){return t.c.a(a).a[0]<=this.a.a[0]+this.b*0.04},
$S:14}
A.lK.prototype={
$1(a){var s
t.c.a(a)
s=this.a
if(s.a[2]>=0.35&&a.a[2]<0.35)return!1
return a.a[1]&&A.vf(s,a,this.b)},
$S:14}
A.lw.prototype={
$1(a){return B.a.P(this.a,new A.ly(t.gw.a(a)))},
$S:123}
A.ly.prototype={
$1(a){return J.bB(t.B.a(a).w,new A.lx(this.a))},
$S:6}
A.lx.prototype={
$1(a){return this.a.$1(t.U.a(a).a)},
$S:12}
A.lF.prototype={
$1(a){return t.B.a(a).gaZ()<this.a},
$S:6}
A.lG.prototype={
$1(a){return t.B.a(a).gaZ()<this.a},
$S:6}
A.lH.prototype={
$1(a){return t.B.a(a).gbh()<=this.a},
$S:6}
A.lO.prototype={
$1(a){return A.a3(a)<=this.a*1.15},
$S:9}
A.lP.prototype={
$1(a){return A.a3(a)<this.a*0.85},
$S:9}
A.lQ.prototype={
$1(a){var s,r
A.a3(a)
s=this.a.b
s===$&&A.i()
r=this.b.y.a==="fixed"?0.35:0
return a-s-r},
$S:15}
A.o4.prototype={
$1(a){var s,r,q,p,o,n
t.cL.a(a)
s=this.a
r=s.gaZ()
q=a.c
p=a.b
o=B.a.gK(p)
n=a.a.b
n===$&&A.i()
if(!(r-q>=o.f*1.7*(1.3+n+1)))s=s.gbO()!==B.a.gK(p).gbO()&&s.gaZ()>a.c-s.f*0.2
else s=!0
return s},
$S:46}
A.o5.prototype={
$1(a){var s,r,q,p,o
t.cL.a(a)
s=this.a
r=a.b
q=s.f
p=Math.max(B.a.gK(r).f,q)
o=Math.min(B.a.gK(r).f,q)
return s.gbO()===B.a.gK(r).gbO()&&p<o*1.7&&a.a.cV(B.a.gK(r),s,a.c)<1.3},
$S:46}
A.p8.prototype={
$1(a){return A.a3(a)<0.6},
$S:9}
A.p6.prototype={
$1(a){var s=J.rS(t.kk.a(a),new A.p7())
s=A.q(s,s.$ti.i("e.E"))
B.a.b0(s)
return s},
$S:125}
A.p7.prototype={
$1(a){return A.a3(a)>0.25},
$S:9}
A.p9.prototype={
$2(a,b){t.H.a(a)
return a.length-A.cV(a,new A.pa(b),t.i)},
$S:126}
A.pa.prototype={
$1(a){return A.a3(a)<this.a},
$S:9}
A.cn.prototype={}
A.lR.prototype={
jc(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.a
if(a2.length===0||a3.gaZ()<=a4)return!1
if(a1.c>1e7)return!0
s=a1.b
r=B.c.ar(a3.d*50)
q=s.h(0,r)
if(q==null){p=A.b([],t.jl)
for(o=a2.length,n=0;n<a2.length;a2.length===o||(0,A.z)(a2),++n){m=a2[n].a
l=m[1]
k=m[3]
j=m[2]
i=m[4]
h=m[0]
m=a3.gd9()
g=a3.gdj()
f=l*m+k*g
if(Math.abs(f-(j*m+i*g))<1){e=k*m-l*g
g=i*m-j*g
m=Math.min(e,g)
p.push(new A.fK([f,Math.max(e,g),h,m]))}}B.a.a7(p,new A.lS())
s.m(0,r,p)
q=p}for(d=A.cV(q,new A.lT(a4),t.gJ),a2=a3.f,s=a2*0.5,a2*=0.15,r=!a5,c=0;d<q.length;++d){p=q[d].a
b=p[0]
a=p[3]
a0=p[1]
h=p[2];++a1.c
if(b>a3.gaZ()+0.5)return!1
p=a3.gan()
if(a>p-s||a0<p-a2)continue
p=!0
if(!h)if(r){++c
p=c===2}if(p)return!0}return!1}}
A.lS.prototype={
$2(a,b){var s=t.gJ
s.a(a)
s.a(b)
return B.c.ad(a.a[0],b.a[0])},
$S:127}
A.lT.prototype={
$1(a){return t.gJ.a(a).a[0]<this.a-0.5},
$S:128}
A.l4.prototype={
jl(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.gc9()?0.15:0.9,a3=this.a
for(a3=A.aM(a3,A.cV(a3,new A.l9(this,a4,a2),t.hB),null,A.I(a3).c),s=a3.$ti,a3=new A.as(a3,a3.gk(0),s.i("as<a_.E>")),r=a4.w,q=J.t(r),p=a4.d,o=this.b*a2,s=s.i("a_.E"),n=a4.f,m=null,l=1/0;a3.l();){k=a3.d
k=(k==null?s.a(k):k).a
j=k[2]
i=k[1]
h=k[3]
g=k[0]
k=i.gan()
f=a4.gan()
if(k>f+o)break
if(Math.abs(i.d-p)>0.02)continue
e=a4.gaW()
d=e.a
e=e.b
c=(d+e)/2
b=i.f
a=b*(a4.gc9()?0.7:0.4)
if(c<h-a||c>g+a)continue
a0=Math.abs(f-k)
if(!q.gab(r))a1=e-d<b&&n>b*0.8&&n<b*1.25
else a1=!0
if(a0<b*(a1?a2:0.15)&&a0<l){l=a0
m=j}}return m}}
A.l5.prototype={
$1(a){return t.B.a(a).gaW().a},
$S:25}
A.l6.prototype={
$1(a){return t.B.a(a).gaW().b},
$S:25}
A.l7.prototype={
$2(a,b){var s=t.hB
s.a(a)
s.a(b)
return B.c.ad(a.a[1].gan(),b.a[1].gan())},
$S:130}
A.l8.prototype={
$2(a,b){return Math.max(A.a3(a),J.d1(t.hI.a(b)).f)},
$S:131}
A.l9.prototype={
$1(a){return t.hB.a(a).a[1].gan()<this.b.gan()-this.a.b*this.c},
$S:132}
A.aq.prototype={
jf(a,b,c){var s,r,q,p,o=this,n=A.ve(b,c)
o.b=Math.min(o.b,n.a)
o.c=Math.max(o.c,n.b)
o.f=b.b
s=o.x
r=b.a
B.a.p(s,A.tl(r))
q=o.a.a
if(!(A.h8(q)&&!A.h8(r)))p=(q===1575||q===1570||q===1571||q===1573)&&r===1604
else p=!0
if(!p)return
o.a=b
r=A.I(s).i("b5<1>")
r=A.q(new A.b5(s,r),r.i("a_.E"))
B.a.bA(s,0,r)},
gcQ(){var s=this.a.a
return s===32||s===160||s===9}}
A.rw.prototype={
$1(a){return B.a.a9(a.x,new A.rx())},
$S:10}
A.rx.prototype={
$1(a){return A.m(a)===32},
$S:0}
A.rv.prototype={
$1(a){return!this.a.$1(t.x.a(a))},
$S:10}
A.p3.prototype={
$1(a){return t.B.a(a).f},
$S:25}
A.p4.prototype={
$2(a,b){var s=t.cb
s.a(a)
s.a(b)
return B.c.ad(a.b.b,b.b.b)},
$S:134}
A.p5.prototype={
$1(a){return A.a3(a)>1.3},
$S:9}
A.qW.prototype={
$1(a){var s,r
t.x.a(a)
s=A.bJ(a.x,0,null)
r=a.w
return new A.fL([a.a.e,a.d,r,s])},
$S:135}
A.oA.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ad(a.gaW().a,b.gaW().a)},
$S:17}
A.oB.prototype={
$1(a){return A.iz(t.x.a(a).a.a)},
$S:10}
A.oC.prototype={
$1(a){return A.nU(t.x.a(a).a.a)},
$S:10}
A.oD.prototype={
$1(a){return t.B.a(a).gbO()},
$S:6}
A.oE.prototype={
$1(a){return t.B.a(a).f},
$S:25}
A.nV.prototype={
$1(a){var s=t.x.a(a).a.a
return A.tR(s)!==s},
$S:10}
A.og.prototype={
$1(a){t.x.a(a)
return(a.b+a.c)/2<this.a},
$S:10}
A.nZ.prototype={
$1(a){return!t.x.a(a).gcQ()},
$S:10}
A.o_.prototype={
$1(a){t.x.a(a)
return a.c-a.b},
$S:136}
A.o0.prototype={
$2(a,b){var s=t.x
return s.a(a).e-s.a(b).e},
$S:69}
A.o1.prototype={
$1(a){return A.iz(t.x.a(a).a.a)},
$S:10}
A.o2.prototype={
$1(a){return t.x.a(a).gcQ()},
$S:10}
A.fg.prototype={
giu(){var s,r,q,p,o,n,m,l=this,k=l.b
if(k===$){s=A.x(t.pk,t.d4)
for(r=l.a,q=r.length,p=t.ac,o=0;o<r.length;r.length===q||(0,A.z)(r),++o){n=r[o]
m=A.q(A.wv(n),p)
s.m(0,n,m)}l.b!==$&&A.aB()
l.b=s
k=s}return k}}
A.jR.prototype={
$1(a){return t.B.a(a).w},
$S:49}
A.pJ.prototype={
$2(a,b){A.m(a)
return J.iO(t.hv.a(b))},
$S:138}
A.pM.prototype={
$1(a){if((this.a.a+=a)>5e7)throw A.f(B.ee)},
$S:2}
A.pK.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="QuadPoints"
A.m(a)
t.hv.a(b)
s=h.c
r=J.t(s)
q=r.h(s,a)
if(q instanceof A.w)q=h.b.h(0,q.a)
q.toString
p=t.G
p.a(q)
o=h.d
n=J.Y(h.e,a)
if(n instanceof A.w)n=o.h(0,n.a)
n.toString
m=A.zp(o,p.a(n),b,h.f,h.r,h.w)
if(m==null)return
p=h.a.b=!1
if(m.length===0)l=null
else{q=A.bF(q,t.N,t.X)
q.m(0,"Rect",A.AG(m,h.x))
q.af(0,g)
l=q}q=l==null
if(!q?B.a.a9(m,new A.pI()):p){p=[]
for(o=m.length,k=0;k<m.length;m.length===o||(0,A.z)(m),++k){n=m[k].b
n.toString
B.a.C(p,n)}l.m(0,g,p)}A:{j=r.h(s,a)
s=j instanceof A.w
i=s?j.a:null
if(s){h.y.m(0,i,l)
if(q)B.a.m(h.z,a,null)
break A}B.a.m(h.z,a,l)}},
$S:139}
A.pI.prototype={
$1(a){return t.Q.a(a).b!=null},
$S:19}
A.pL.prototype={
$1(a){return a==null},
$S:3}
A.ow.prototype={
$1(a){var s,r,q,p,o,n,m,l=this.a,k=a instanceof A.w?l.h(0,a.a):a
A:{s=null
if(t.j.b(k)){r=A.b([],t.u)
for(q=J.a7(k),p=q.gq(k),o=l.b,l=l.a;p.l();){n=p.gn()
if(n instanceof A.w){m=n.a
if(o.u(m)){m=o.h(0,m)
m.toString
m=new A.a4(l,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null}else m=n
m=A.fc(A.M(m))
if(m!=null)r.push(m)}B:{if(r.length===q.gk(k)&&B.a.a9(r,new A.ox())){l=r
break B}l=s
break B}break A}l=s
break A}return l},
$S:141}
A.ox.prototype={
$1(a){return isFinite(A.a3(a))},
$S:9}
A.ou.prototype={
$1(a){var s,r,q
t.H.a(a)
s=t.u
r=A.b([],s)
for(q=0;q<a.length;q+=2)r.push(a[q])
s=A.b([],s)
for(q=1;q<a.length;q+=2)s.push(a[q])
return this.a.bu(B.a.W(r,B.r),B.a.W(s,B.r),B.a.W(r,B.n),B.a.W(s,B.n))},
$S:142}
A.ov.prototype={
$1(a){var s,r,q,p=null,o=t.iw.a(a).a,n=J.t(o),m=n.gk(o)===4,l=p,k=p,j=p
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=p
if(!m)throw A.f(A.L("Pattern matching error"))
n=this.a
m=n.d
if(typeof s!=="number")return s.al()
r=!1
if(s>m-2){q=n.c
if(typeof l!=="number")return l.al()
if(l>q-2){if(typeof k!=="number")return A.B(k)
if(s+k<m+n.b+2){if(typeof j!=="number")return A.B(j)
n=l+j<q+n.a+2}else n=r}else n=r}else n=r
return n},
$S:143}
A.n0.prototype={
$1(a){return J.bB(this.a,new A.n1(t.H.a(a)))},
$S:16}
A.n1.prototype={
$1(a){return A.vO(t.Q.a(a).a,this.a)},
$S:19}
A.mV.prototype={
$1(a){return J.bB(this.a,new A.mU(t.H.a(a)))},
$S:16}
A.mU.prototype={
$1(a){return A.oY(this.a,t.Q.a(a).a)>0.5},
$S:19}
A.mW.prototype={
$1(a){return J.hc(this.a,new A.mT(t.H.a(a)))},
$S:16}
A.mT.prototype={
$1(a){return A.oY(t.Q.a(a).a,this.a)>0.5},
$S:19}
A.mX.prototype={
$1(a){return A.oY(this.a,t.Q.a(a).a)>0.5},
$S:19}
A.mY.prototype={
$1(a){return J.bB(t.B.a(a).w,new A.mS(this.a))},
$S:6}
A.mS.prototype={
$1(a){return this.a.$1(t.U.a(a).e)},
$S:12}
A.mZ.prototype={
$2(a,b){var s,r=t.dC
r.a(a)
s=this.a
return B.c.ad(A.mz(r.a(b).b,s),A.mz(a.b,s))},
$S:144}
A.n_.prototype={
$1(a){return J.bB(t.pk.a(a).a,new A.mR())},
$S:145}
A.mR.prototype={
$1(a){return t.B.a(a).gbO()},
$S:6}
A.nr.prototype={
$1(a){var s
t.H.a(a)
s=this.a.a
return A.vO(s,a)||A.oY(a,s)>0.5},
$S:16}
A.op.prototype={
$1(a){return A.ao(a).length!==0},
$S:29}
A.oq.prototype={
$1(a){return t.ce.a(a).a[1]},
$S:41}
A.or.prototype={
$1(a){return t.ce.a(a).a[2]},
$S:41}
A.my.prototype={
$1(a){var s,r=a.h(0,1)
r.toString
s=A.e5(r,8)
if(s==null){r=a.h(0,1)
r.toString}else r=A.bX(s)
return r},
$S:42}
A.mB.prototype={
$1(a){return J.Y(t.H.a(a),0)},
$S:7}
A.mC.prototype={
$1(a){return J.Y(t.H.a(a),1)},
$S:7}
A.mD.prototype={
$1(a){var s
t.H.a(a)
s=J.t(a)
return s.h(a,0)+s.h(a,2)},
$S:7}
A.mE.prototype={
$1(a){var s
t.H.a(a)
s=J.t(a)
return s.h(a,1)+s.h(a,3)},
$S:7}
A.rq.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.Z(t.S)
r=f.a
q=[b]
B.a.C(q,A.Ao(r,a))
r.cI(q,s)
q=f.b
if(!s.P(0,q.gaS(q)))return b
q=t.N
p=t.X
o=A.bF(b,q,p)
n=J.u(f.c?B.cn:c.ga5())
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
h=new A.a4(m,h)
h.t()
h.t()
h.t()
h=h.V()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.w){h=g.a
if(k.u(h)){h=k.h(0,h)
h.toString
h=new A.a4(r,h)
h.t()
h.t()
h.t()
h=h.V()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.ga5().a9(0,g.gbs())
else h=!1
if(h){h=A.db(q,p)
h.C(0,i)
if(e.b(g))h.C(0,g)
o.m(0,j,h)}}return o},
$S:43}
A.ro.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return t.f.b(s)&&J.G(s.h(0,"Type"),"/Pages")&&s.u("Parent")&&s.u("Resources")},
$S:0}
A.rp.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.u("Resources")?b:c},
$S:43}
A.jw.prototype={}
A.df.prototype={
gcb(){var s,r=A.b([],t.t)
for(s=this.w;s!=null;s=s.b)r.push(s.a)
return new A.b5(r,t.bs)}}
A.jE.prototype={}
A.lr.prototype={
eO(a,b){var s
if(t.f.b(a)){s=a.h(0,B.h.aA(b,1))
if(s instanceof A.w)s=this.a.h(0,s.a)}else s=null
return s},
i2(a){var s=this.f,r=s.h(0,a)
if(r==null){r=new A.ls(this,a).$0()
s.m(0,a,r)
s=r}else s=r
return s},
i3(a){var s,r,q,p,o,n=this,m=n.r,l=m.h(0,a)
if(l==null){s=n.e
l=!1
if(s===$){r=n.b.h(0,"XObject")
if(r instanceof A.w)r=n.a.h(0,r.a)
n.e!==$&&A.aB()
s=n.e=r}q=n.eO(s,a)
A:{if(t.f.b(q)){p=q.h(0,"Subtype")
if(p==null)o=q.u("Subtype")
else o=!0
if(o)l="/Image"===p}break A}m.m(0,a,l)
m=l}else m=l
return m},
jo(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null,a3=A.b([],t.pl),a4=a1.c,a5=a4.gb4(),a6=A.b([],t.pa),a7=new A.dG(a2,!1,1)
for(s=A.a6(a5,0,t.a7),r=J.u(s.a),q=s.b,s=new A.C(r,q,A.h(s).i("C<1>")),p=t.v,o=a4.gfF(),n=a4.a,m=a2,l=0,k=!1;s.l();){j=s.c
j=j>=0?new A.v(q+j,r.gn()):A.r(A.N())
i=j.a
h=j.b
g=h.a
f=h.b
e=A.jj(f,p)
if("q"===g){B.a.p(a6,a7)
continue}d="Q"===g
if(d&&a6.length===0){++l
continue}if(d){if(0>=a6.length)return A.a(a6,-1)
a7=a6.pop()
continue}if("BT"===g){k=!0
continue}if("ET"===g){k=!1
continue}if("Tz"===g&&e!=null){if(e.a===B.ac){j=A.fc(B.j.ac(A.a1(n,e.b,e.c)))
if(j==null)j=0}else j=0
a7=new A.dG(a7.a,a7.b,j/100)
continue}if("Tf"===g){j=f.length
j=j>1&&f[j-2].a===B.J}else j=!1
if(j){j=f.length
c=j-2
if(!(c>=0))return A.a(f,c)
c=f[c]
b=B.j.ac(A.a1(n,c.b,c.c))
c=a1.i2(b)
a7=new A.dG(B.h.aA(b,1),c,a7.c)
continue}if("BMC"===g||"BDC"===g){j=m==null?a2:m.c
j=(j==null?0:j)+1
m=new A.jw(i,m,j)
if(j>201)throw A.f(B.ek)
continue}if("EMC"===g){m=m==null?a2:m.b
continue}j=!1
if("Tj"===g||"'"===g||'"'===g||"TJ"===g)if(e!=null)j=e.a===B.ad?B.a.P(e.d,o):a4.cL(e)
if(j){a=a1.hR(i)
B.a.p(a3,new A.df(h,!0,a7.c,a1.eN(e),a.a,a.b,a7.b,m,a2,a7.a))
continue}if("BI"===g){B.a.p(a3,new A.df(h,!1,1,0,0,!1,!1,m,a2,a2))
continue}if("Do"===g)j=(e==null?a2:e.a)===B.J
else j=!1
if(j){a0=B.j.ac(A.a1(n,e.b,e.c))
if(a1.i3(a0))B.a.p(a3,new A.df(h,!1,1,0,0,!1,!1,m,B.h.aA(a0,1),a2))}}s=B.h.a2("q\n",l+1)
r=k?"ET\n":""
q=m==null?a2:m.c
return new A.jE(a4,a3,a1.b,s,"\n"+r+B.h.a2("EMC\n",q==null?0:q)+B.h.a2("Q\n",a6.length+1))},
eN(a){var s,r
if(a.a!==B.ad)return 0
s=a.d
r=A.I(s)
return new A.dv(s,r.i("l(1)").a(new A.lt(this)),r.i("dv<1>")).bM(0,0,new A.lu(this),t.i)},
hR(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gb4(),r=A.aM(r,a+1,null,A.I(r).c),q=r.$ti,r=new A.as(r,r.gk(0),q.i("as<a_.E>")),q=q.i("a_.E"),p=s.gfF(),o=0;r.l();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.dT.v(0,m))return B.bd
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.eN(B.a.gK(l))
n=B.a.gK(l)
if(n.a===B.ad?B.a.P(n.d,p):s.cL(n))return new A.v(o,!0)}return B.bd}}
A.ls.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.d
if(m===$){s=n.b.h(0,"Font")
if(s instanceof A.w)s=n.a.h(0,s.a)
n.d!==$&&A.aB()
m=n.d=s}r=n.eO(m,this.b)
q=t.f
if(q.b(r)){p=r.h(0,"Encoding")
o=p instanceof A.w?n.a.h(0,p.a):p}else o=null
if(!B.h.fE(A.M(o),"-V"))n=q.b(o)&&J.G(o.h(0,"WMode"),"1")
else n=!0
return n},
$S:28}
A.lt.prototype={
$1(a){return!this.a.c.cL(t.v.a(a))},
$S:50}
A.lu.prototype={
$2(a,b){return A.a3(a)+this.a.c.fP(t.v.a(b))},
$S:150}
A.ac.prototype={
B(a){return this.a}}
A.cK.prototype={
b1(){return"OperandKind."+this.b}}
A.aY.prototype={}
A.bj.prototype={}
A.hV.prototype={
gb4(){var s,r=this,q=r.c
if(q===$){s=r.ib()
r.c!==$&&A.aB()
r.c=s
q=s}return q},
fP(a){var s
if(a.a===B.ac){s=A.fc(B.j.ac(A.a1(this.a,a.b,a.c)))
if(s==null)s=0}else s=0
return s},
cL(a){var s,r,q,p,o
t.v.a(a)
if(a.a!==B.ay)return!1
s=this.a
r=a.b
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===40)return a.c-r>2
for(p=r+1,r=a.c-1;p<r;++p){if(!(p<q))return A.a(s,p)
o=s[p]
if(!(o===32||o===10||o===13||o===9||o===12||o===0))return!0}return!1},
ib(){var s,r,q,p,o,n,m,l=this,k=A.b([],t.fI),j=t.aX,i=A.b([],j)
for(s=l.a,r=s.length;;){l.dA()
q=l.b
if(q>=r)return k
p=l.dz(0)
if(p!=null){if(i.length>1e6)throw A.f(B.eo)
B.a.p(i,p)
continue}o=l.b
n=B.j.ac(A.a1(s,q,o===q?l.b=o+1:o))
if(n==="BI")l.ip()
if(B.dU.v(0,n)){o=l.d
m=i.length
o+=1+m
l.d=o
if(o>2e6)throw A.f(B.eh)
q=m===0?q:B.a.gM(i).b
B.a.p(k,new A.bj(n,i,q,l.b))}i=A.b([],j)}},
dz(a){var s,r,q,p,o,n,m,l,k,j=this
if(a>60)throw A.f(B.e7)
s=j.b
r=j.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
if(47===p){j.b=s+1
j.f7()
return new A.aY(B.J,s,j.b,B.I)}if(40===p){j.iq()
return new A.aY(B.ay,s,j.b,B.I)}if(91===p){j.b=s+1
o=j.eK(93,a)
return new A.aY(B.ad,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.eK(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.aY(B.b6,s,r?j.b=m+1:m,o)}if(n){l=B.e.bN(r,62,s)
if(l<0)throw A.f(B.bj)
r=l+1
j.b=r
return new A.aY(B.ay,s,r,B.I)}j.f7()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.aY(B.ac,s,q,B.I)
return B.dK.v(0,B.j.ac(A.a1(r,s,q)))?new A.aY(B.b7,s,j.b,B.I):null},
eK(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.aX)
for(s=b+1,r=m.a,q=r.length;;){m.dA()
p=m.b
if(p>=q)throw A.f(B.ej)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.dz(s)
n=m.b
if(n===p)throw A.f(B.ei)
if(++m.d>2e6)throw A.f(B.ec)
B.a.p(l,o==null?new A.aY(B.b7,p,n,B.I):o)}},
dA(){var s,r,q,p,o=this
for(s=o.a,r=s.length;q=o.b,q<r;){if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(p===37)for(;;){if(q<r){if(!(q<r))return A.a(s,q)
p=s[q]
p=p!==10&&p!==13}else p=!1
if(!p)break;++q
o.b=q}else if(p===32||p===10||p===13||p===9||p===12||p===0)o.b=q+1
else return}},
f7(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(s<p){if(!(s>=0&&s<p))return A.a(q,s)
r=!A.y9(q[s])}else r=!1
if(!r)break
this.b=s+1}},
iq(){var s,r,q,p,o,n,m=this
for(s=m.a,r=s.length,q=0;p=m.b,p<r;){o=p+1
m.b=o
if(!(p>=0&&p<r))return A.a(s,p)
n=s[p]
if(n===92)m.b=o+1
if(n===40)++q
if(n===41){--q
p=q===0}else p=!1
if(p)return}throw A.f(B.bj)},
ip(){var s,r,q,p,o,n=this
for(s=n.a,r=s.length;;){n.dA()
q=n.b
if(q>=r)throw A.f(B.bi)
if(!(q>=0))return A.a(s,q)
if(s[q]===73){p=q+1
p=p<r&&s[p]===68}else p=!1
if(p)break
n.dz(0)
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
q=p&&n.i4(q,12)}else q=o
o=q}}if(!o)continue
n.b+=2
return}throw A.f(B.bi)},
i4(a,b){var s,r,q=this.a,p=q.length,o=a+b,n=a
for(;;){if(!(n<o&&n<p))break
if(!(n>=0&&n<p))return A.a(q,n)
s=q[n]
if(s<=126){if(s<32)r=!(s===32||s===10||s===13||s===9||s===12||s===0)
else r=!1
r=r||s===0}else r=!0
if(r)return!1;++n}return!0}}
A.ry.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.w)m=n.h(0,m.a)
A:{if(m==null){n=B.ap
break A}if(t.j.b(m)){s=[]
for(r=J.u(m),q=n.b,n=n.a;r.l();){p=r.gn()
if(p instanceof A.w){o=p.a
if(q.u(o)){o=q.h(0,o)
o.toString
o=new A.a4(n,o)
o.t()
o.t()
o.t()
o=o.V()}else o=null}else o=p
s.push(o)}n=s
break A}n=[m]
break A}return n},
$S:151}
A.nT.prototype={
$1(a){return A.m(a)!==62},
$S:0}
A.nS.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.f(B.eb)
while(s=n.length,s<5)B.a.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.aQ,o)
s.push(B.b.ag(B.b.d7(r,B.aQ[o]),256))}this.b.p(0,s)
B.a.bJ(n)},
$S:5}
A.rt.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.iA(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.f(B.c1)
s=n.b
if(s!=null&&A.iA(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.r(B.bG)
l=$.u_()
if(!l.b.test(q)||B.a7.ae(q).length>127)A.r(B.bZ)}return n.d.ec(k,!0)},
$S:152}
A.lj.prototype={
jt(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.ie(),g=i.bd(h.h(0,"Root")),f=i.bd(h.h(0,"Info")),e=i.bd(h.h(0,"ID"))
if(g.length===0||e.length===0)A.ba()
s=t.S
r=A.x(s,s)
s=i.c
s.p(0,new Uint8Array(A.P(new A.av("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.a0(q,q.r,q.e,A.h(q).i("a0<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.iz(p,g===A.M(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.a8(r,r.$ti.i("a8<1>")).gK(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.b8(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.h.bP(A.M(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.h.fE(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.p(0,new Uint8Array(A.P(new A.av(l.B(0)))))
return s.bi()},
ie(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.bJ(l,k<100?0:k-100,m)
l=A.ae("startxref\\s+(\\d+)\\s+%%EOF\\s*$",!0,!1,!1).cJ(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.ba()
n.f=A.bp(s,m)
if(n.ak()!=="xref")A.ba()
for(r=n.ak(),l=n.d;r!=="trailer";r=n.ak()){q=A.bp(r,m)
for(k=q+A.bp(n.ak(),m),p=q;p<k;++p){o=A.bp(n.ak(),m)
n.ak()
if(n.ak()==="n")l.m(0,p,o)}}return n.di()},
iz(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.a.bJ(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.ak()!==s)A.ba()
if(e.ak()!=="0")A.ba()
if(e.ak()!=="obj")A.ba()
e.bc()
r=e.f
q=e.gds()
p=q?e.di():B.cB
if(!q)e.dN()
o=e.f
n=e.ak()==="stream"
m=e.bd(p.h(0,"Type"))
l=e.bd(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.u("U")){if(p.u("EFF")&&e.bd(p.h(0,"EFF"))!==e.bd(p.h(0,"StmF")))A.vd()
return!1}k=new A.lm(e,r)
if(b&&e.b!=null&&!p.u("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.P(new A.av(s+" 0 obj\r\n"))))
e.ey(r,o)
d.p(0,new Uint8Array(A.P(new A.av("\r\nendobj\r\n"))))
return!0}if(B.h.v(l,"/Crypt"))A.vd()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.ba()
h=A.a1(e.a,j,j+e.it(i))
g=h.length
e.f=j+g
if(e.ak()!=="endstream")A.ba()
if(m==="/Metadata"&&l.length===0&&!B.e.gJ(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.fM(h)
h=f==null?h:f
B.a.p(d,new A.dD(i.a,i.b,new Uint8Array(A.P(new A.av(""+h.length)))))
B.a.a7(d,new A.ln())
d=e.c
d.p(0,new Uint8Array(A.P(new A.av(s+" 0 obj\r\n"))))
e.ey(r,o)
d.p(0,new Uint8Array(A.P(new A.av("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.P(new A.av("\r\nendstream\r\nendobj\r\n"))))
return!0},
ey(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.z)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.a1(p,o,m.a))
q.p(0,m.c)}q.p(0,A.a1(p,o,b))},
it(a){var s,r,q,p,o=this,n=o.bd(t.m.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.bp(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.bp(r,null))
o.f=q==null?A.ba():q
if(0>=m)return A.a(n,0)
if(o.ak()!==r)A.ba()
if(o.ak()!=="0")A.ba()
if(o.ak()!=="obj")A.ba()
p=A.bp(o.ak(),null)
o.f=s
return p},
bd(a){return a==null?"":A.bJ(this.a,a.a,a.b)},
di(){var s,r,q,p,o,n,m,l=this,k=A.x(t.N,t.m)
l.bc()
if(!l.gds())A.ba()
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
if(m!=null)s=k.u("ByteRange")||B.dS.v(0,l.bd(k.h(0,"Type")))
else s=!1
if(s)B.a.cc(l.e,new A.lk(m))
return k},
dN(){var s,r,q,p,o,n,m,l,k,j=this
j.bc()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gds()
else n=!0
if(n){m=o?j.i5():j.hW()
s=j.b
l=s==null?null:s.fM(m)
if(l!=null){s=j.f
q=o?A.yM(l):new Uint8Array(A.P(new A.av(A.h6(l))))
B.a.p(j.e,new A.dD(r,s,q))}}else if(p===60)j.di()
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
hW(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.bp(A.bX(s),16)
if(l==null)l=r
else{B.a.p(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.a.p(p,l<<4>>>0)
return new Uint8Array(A.P(p))},
i5(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.hM(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.a.p(l,10)}else B.a.p(l,o)}m.f=s+1
return new Uint8Array(A.P(l))},
hM(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.ll()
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
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.dR.v(0,p)))break
p=++o.f}return A.bJ(r,s,o.f)},
bc(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gds(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.lm.prototype={
$1(a){var s=this.b+2
return B.a.dY(this.a.e,0,new A.dD(s,s,new Uint8Array(A.P(new A.av(a)))))},
$S:54}
A.ln.prototype={
$2(a,b){var s=t.kW
return B.b.ad(s.a(a).a,s.a(b).a)},
$S:154}
A.lk.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:155}
A.ll.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.hW.prototype={}
A.jH.prototype={
$1(a){var s=this.b
B.e.bA(this.a.am(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.jG.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.xl(B.e.gH(new Uint8Array(A.P(this.c.am(a,q)))),0,B.b.a3(q,2))
r=B.t.bx(s,0)
return A.bJ(s,0,r<0?s.length:r)},
$S:32}
A.fm.prototype={
j(a,b,c){var s,r,q,p,o
A.tA(c,t.n,"T","_call")
t.oT.a(b)
s=A.cU(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.z)(b),++p)r.push(b[p])
o=A.vu(s[a].apply(s,r))
return c.a(o==null?null:A.m(o))},
cw(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.f(B.ak)
return s},
am(a,b){return A.uv(t.eb.a(A.cU(this.a.memory).buffer),a,b)},
cT(a){var s,r=this,q=r.cw(512),p=r.am(q,4)
p.$flags&2&&A.k(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
ec(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.cP(n)
n=new A.kq(o,m)
q=o.a
if(typeof n=="function")A.r(A.b2("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.zk,n)
p[$.iK()]=n
s=A.m(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.G(A.jI(o,A.b([1,s],t.t),new A.kp(o,a,r),t.S),0)?m.bi():null
return n}finally{q.removeFunction(s)}},
iJ(a){return this.j("FPDF_CloseXObject",A.b([A.m(a)],t.a),t.n)},
ji(a,b,c){var s,r,q=this,p=new A.ko(q,b),o=q.a
if(typeof p=="function")A.r(A.b2("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.zl,p)
r[$.iK()]=p
s=A.m(o.addFunction(r,"iiiii"))
try{p=A.jI(q,A.b([c,s,0],t.t),new A.kn(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.kq.prototype={
$3(a,b,c){A.m(a)
this.b.p(0,new Uint8Array(A.P(this.a.am(A.m(b),A.m(c)))))
return 1},
$S:156}
A.kp.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.ko.prototype={
$4(a,b,c,d){var s
A.m(a)
A.m(b)
A.m(c)
A.m(d)
s=this.a
B.e.bA(s.am(c,d),0,s.am(this.b+b,d))
return 1},
$S:66}
A.kn.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.r2.prototype={
$1(a){return B.c.aD(A.a3(a),2)},
$S:20}
A.r4.prototype={
$1(a){return this.a.p(0,B.o.ae(a))},
$S:54}
A.r3.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.a.p(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:157}
A.ru.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.f(B.bI)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.bw(a.bR(!0))
return new A.v(r,s>=0?A.bw(a.aw()):null)},
$S:158}
A.pl.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.a_(0,new A.pk(this.b,o,a),t.P)
return A.bw(a.aw())},
$S:159}
A.pk.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aC(s,s.r,s.e,A.h(s).i("aC<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.cb(r,m.b,new A.pj(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.r(B.C)},
$S:4}
A.pj.prototype={
$1(a){return this.a.ji(this.b,a,this.c.b.length)},
$S:1}
A.pm.prototype={
$2(a,b){var s,r
A.m(a)
A.m(b)
s=this.a.bH(b)
r=A.bF(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.bq(0,b,r,s)},
$S:160}
A.p0.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.al(s,24,new A.p1(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.al(s,8,new A.p2(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.f(A.L(c))
if(l!==1000003||e.b.v(0,k))return
b=J.t(o)
s=b.gk(o)===4
j=d
i=d
h=d
if(s){g=b.h(o,0)
j=b.h(o,1)
i=b.h(o,2)
h=b.h(o,3)}else g=d
if(!s)throw A.f(A.L(c))
b=e.c
f=b.h(0,k)
if(f==null)f=new A.ed(0,0)
if(typeof g!=="number")return g.a2()
if(typeof j!=="number")return j.a2()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.a2()
if(typeof h!=="number")return h.a2()
b.m(0,k,new A.ed(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:63}
A.p1.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bu(f,a,4)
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
if(!q)A.r(A.L(g))
f=J.t(r)
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.r(A.L(g))
if(typeof m!=="number")return m.a2()
if(typeof i!=="number")return A.B(i)
if(typeof p!=="number")return p.a2()
if(typeof k!=="number")return A.B(k)
if(typeof l!=="number")return A.B(l)
if(typeof j!=="number")return A.B(j)
if(typeof o!=="number")return o.a2()
if(typeof n!=="number")return n.a2()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:11}
A.p2.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.u1(B.e.gH(new Uint8Array(A.P(s.am(a,8)))))},
$S:161}
A.p_.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.a_(k,new A.oZ(o,n,m),l)},
$S:67}
A.oZ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:4}
A.nB.prototype={
$1(a){var s,r=this.b.h(0,A.ao(a))
if(r instanceof A.w)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.u("FunctionType")
else s=!0
return s},
$S:29}
A.lo.prototype={
dt(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.w)r=this.a.h(0,r.a)
s=J.cY(r)
if(!s.U(r,a))s=t.j.b(r)&&s.v(r,a)
else s=!0
return s},
fl(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bH(a2),a4=t.N,a5=t.X,a6=A.x(a4,a5)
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
m=A.us([a2],s)
a1.cI(a6,m)
l=m.W(0,B.ag)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.P(new A.av("/P Do")))
s=A.x(s,t._)
g=new A.c5(s)
r=t.K
g.aY(0,l,A.ah(["Type","/Catalog","Pages",new A.w(k)],a4,r))
g.aY(0,k,A.ah(["Type","/Pages","Count","1","Kids",A.b([new A.w(j)],t.cH)],a4,r))
g.aY(0,j,A.ah(["Type","/Page","Parent",new A.w(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.w(i),"Resources",A.ah(["XObject",A.ah(["P",new A.w(a2)],a4,t.a4)],a4,t.bS)],a4,r))
g.bq(0,i,A.ah(["Length",""+h.length],a4,a4),h)
for(r=A.aA(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.a1(n,c,b)],e))}}g.bq(0,a2,a6,a3)
return g.aU(A.ah(["Root",new A.w(l)],a4,a5))},
h8(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.x(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.fD(k,c)}}
A.lp.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.w?this.a.h(0,s.a):s},
$S:162}
A.lq.prototype={
$1(a){var s=A.e5(A.M(this.a.$1(a)),null)
return s==null?0:s},
$S:163}
A.nv.prototype={
$1(a){return a.a_(0,new A.nu(this.a,this.b,this.c),t.C)},
$S:30}
A.nu.prototype={
$1(a){return A.vz(this.a,a,this.b,this.c)},
$S:23}
A.oX.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.a_(0,new A.oW(a,s.b,r,s.c,s.d),t.C)},
$S:30}
A.oW.prototype={
$1(a){var s=this
A.wq(s.a,a,s.b,B.aX)
return A.vz(s.c,a,s.d,s.e)},
$S:23}
A.ns.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.pb.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.jM.prototype={
fM(a){var s,r,q=a.length,p=16-B.b.ag(q,16),o=A.i0(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.e.bA(r,0,o)
B.e.bA(r,16,a)
B.e.aC(r,q,s,p)
this.a.dV(r)
return r}}
A.jN.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.a7.ae(a)
r=A.i0(8)
q=A.i0(8)
p=A.q(A.uW(s,r,b),t.S)
B.a.C(p,r)
B.a.C(p,q)
o=new Uint8Array(A.P(p))
p=A.rT(A.uW(s,q,b))
return new A.v(o,A.uV(new A.eq(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.as)},
$S:164}
A.jO.prototype={
$2(a,b){return A.m(a)+A.m(b)},
$S:8}
A.w.prototype={}
A.aZ.prototype={
hb(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.j.ac(A.a1(j,i<64?0:i-64,k)),g=A.bp(B.a.gM(B.h.ed(B.h.cd(B.h.aA(h,B.h.jg(h,"startxref")+9)),A.ae("\\s",!0,!1,!1))),k),f=new A.a4(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.bp(s,k)
q=A.bp(f.t(),k)
for(p=0;p<q;++p){o=A.bp(f.t(),k)
f.t()
if(f.t()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.V()))
l.d!==$&&A.eo()
l.d=i
i=A.h(j).i("aH<1,2>")
n=A.q(new A.aH(j,i),i.i("e.E"))
B.a.a7(n,new A.jQ())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.u(b)?this.eY(b).V():null},
iY(a){return a instanceof A.w?this.h(0,a.a):a},
bH(a){var s,r,q=this.eY(a)
q.V()
q.t()
s=q.b
r=this.c.h(0,a)
r.toString
return A.a1(this.a,s+2,r-21)},
cI(a,b){var s,r,q,p,o,n,m,l,k
t.nO.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.w){n=m.a
if(b.v(0,n))continue
if(p.u(n)){l=p.h(0,n)
l.toString
l=new A.a4(o,l)
l.t()
l.t()
l.t()
k=l.V()}else k=null
if(q.b(k)&&B.a.v(B.cx,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.a.C(s,m.gaN())
else if(r.b(m))B.a.C(s,m)}},
eY(a){var s=this.b.h(0,a)
s.toString
s=new A.a4(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.jQ.prototype={
$2(a,b){var s=t.p6
return B.b.ad(s.a(a).b,s.a(b).b)},
$S:165}
A.c5.prototype={
bq(a,b,c,d){var s=t.h,r=A.b([B.o.ae(""+b+" 0 obj\r\n"),B.o.ae(A.ct(c))],s)
if(d!=null)B.a.C(r,A.b([B.o.ae("stream\r\n"),d,B.o.ae("\r\nendstream")],s))
r.push(B.o.ae("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
aY(a,b,c){return this.bq(0,b,c,null)},
fj(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.l();){m=r.d
if(c.u(m))this.aY(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.a1(q,l,k)],n))}}},
aU(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.cP(A.b([],t.h))
s.p(0,B.o.ae("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.h(r).i("a8<1>")
p=A.q(new A.a8(r,q),q.i("e.E"))
B.a.b0(p)
o=new A.b8("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.h.bP(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.a.aa(q,s.giC(s))}j=s.gk(0)
r=A.bF(a,t.N,t.X)
r.m(0,"Size",""+(B.a.gK(p)+1))
r="trailer\r\n"+A.ct(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.o.ae(o.B(0)))
return s.bi()}}
A.r5.prototype={
$1(a){return A.tP(a,this.a)},
$S:55}
A.r6.prototype={
$1(a){return A.tP(a,this.a)},
$S:55}
A.rm.prototype={
$2(a,b){return new A.a2(A.ao(a),A.iJ(b,this.a),t.eB)},
$S:167}
A.a4.prototype={
cs(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
t(){var s,r,q,p,o,n=this
n.cs()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.yO(o)}else o=!1
if(!o)break;++r
n.b=r}return B.j.ac(A.a1(q,s,r))},
V(){var s,r,q,p,o,n,m,l,k=this,j=A.bX(k.cs()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.x(t.N,t.X)
while(k.cs()!==62)q.m(0,B.h.aA(k.t(),1),k.V())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.cs()!==93)p.push(k.V());++k.b
return p}if(i){o=k.b
s=k.a
r=B.e.bN(s,62,o)+1
k.b=r
return B.j.ac(A.a1(s,o,r))}if("("===j)return k.is()
n=k.t()
m=A.e5(n,null)
l=k.b
if(m==null)return n
if(k.t()==="0"&&k.t()==="R")return new A.w(m)
k.b=l
return n},
is(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.j.ac(A.a1(o,p,s))}}
A.kf.prototype={
geL(){var s,r=this,q=r.c
if(q===$){s=A.iI(r.a,B.ar)
r.c!==$&&A.aB()
r.c=s
q=s}return q},
gdu(){var s,r=this,q=r.d
if(q===$){s=r.geL()
if(s==null)s=B.a3
r.d!==$&&A.aB()
q=r.d=s}return q},
giv(){var s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i===$){s=A.b([],t.js)
for(r=j.gdu(),q=r.length,p=t.A,o=t.df,n=t.fC,m=0;m<r.length;r.length===q||(0,A.z)(r),++m){l=A.b([r[m]],p)
k=new A.dH(A.b([],o),A.b([],n))
k.d8(l)
s.push(k)}j.f!==$&&A.aB()
j.f=s
i=s}return i},
gep(){var s,r,q,p,o,n=this,m=n.r
if(m===$){s=A.x(t.S,t.B)
for(r=n.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.z)(r),++p){o=r[p]
s.m(0,o.a,o)}n.r!==$&&A.aB()
n.r=s
m=s}return m},
eH(a){var s=this.x,r=s.h(0,a)
if(r==null){r=this.eV(a,this.b)
s.m(0,a,r)
s=r}else s=r
return s},
eV(a,b){var s,r,q,p
t.eN.a(b)
this.dL(b.length*(J.aa(a.w)+5))
s=A.b([],t.oO)
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.z)(b),++q){p=b[q]
if(p.j6(a))s.push(p)}return s},
dL(a){if((this.y+=a)>1e9)throw A.f(B.aF)},
fH(a){var s=!1
if(this.a.length!==0)if(J.iP(a.a)){s=this.fC(a)
s=s==null?null:s.a!==0
s=s!==!1}return s},
j5(a){return B.a.P(this.a,new A.km(t.H.a(a)))},
fC(a){var s,r
try{s=this.geL()==null?null:this.hz(a)
return s}catch(r){if(A.aF(r) instanceof A.it)return null
else throw r}},
hz(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=a4.w
if(a5===$){s=A.v7(a4.a)
a4.w!==$&&A.aB()
a4.w=s
a5=s}r=a6.a
a4.dL(a5*A.v7(r))
q=A.vh(a6)
p=new A.kj(a4,q)
o=A.b([],t.T)
for(n=a4.a,m=n.length,l=t.oO,k=0;k<n.length;n.length===m||(0,A.z)(n),++k){j=n[k]
if(a4.eV(j,A.b([q],l)).length!==0&&!p.$1(j))o.push(j)}m=t.S
l=A.Z(m)
for(i=o.length,k=0;k<o.length;o.length===i||(0,A.z)(o),++k)l.p(0,o[k].a)
i=q.gfX()
o=A.iI(o,B.ar)
o=[i,A.vq(o==null?B.a3:o)]
i=o.length
h=t.ft
g=t.df
f=t.fC
k=0
for(;k<i;++k){e=o[k]
d=e.a
d===$&&A.i()
if(d.length===0)continue
a5=a4.e
if(a5===$){c=a4.gdu()
s=new A.dH(A.b([],g),A.b([],f))
s.d8(c)
a4.e!==$&&A.aB()
a4.e=s
a5=s}c=a5.dX(d)
b=c.$ti
c=new A.cq(c.a(),b.i("cq<1>"))
b=b.c
while(c.l()){a=c.b
if(a==null)a=b.a(a)
if(!a4.en(a,d))l.C(0,a)}for(c=A.a6(a4.giv(),0,h),b=J.u(c.a),a=c.b,c=new A.C(b,a,A.h(c).i("C<1>"));c.l();){a0=c.c
a0=a0>=0?new A.v(a+a0,b.gn()):A.r(A.N())
a1=a0.a
a0=a0.b.a
a0===$&&A.i()
if(a0.length*2<d.length||!e.dX(a0).gq(0).l())continue
a2=A.Z(m)
a3=a4.gdu()
if(!(a1>=0&&a1<a3.length))return A.a(a3,a1)
a3=J.u(a3[a1].a)
while(a3.l())a2.p(0,a3.gn().a)
if(!a4.en(a2,a0))l.C(0,a2)}}r=A.q(r,t.B)
for(o=A.aA(l,l.r,l.$ti.c),m=o.$ti.c;o.l();){i=o.d
if(i==null)i=m.a(i)
i=a4.gep().h(0,i)
i.toString
r.push(i)}for(o=n.length,k=0;k<n.length;n.length===o||(0,A.z)(n),++k){j=n[k]
if(J.iP(j.w)||l.v(0,j.a))continue
if((a4.y+=r.length)>1e9)A.r(B.aF)
if(B.a.P(r,new A.ki(j))&&!p.$1(j))l.p(0,j.a)}return l},
en(a,b){var s,r,q,p,o={}
t.nO.a(a)
s=o.a=null
r=A.b([],t.nw)
for(q=a.gq(a);q.l();){p=q.gn()
p=this.gep().h(0,p)
p.toString
r.push(this.eH(p))}q=r.length>=1
if(q){s=r[0]
o.a=B.a.ck(r,1)}if(!q)throw A.f(A.L("Pattern matching error"))
this.dL(s.length*a.gk(a))
return B.a.P(s,new A.kh(o,b))}}
A.kl.prototype={
$2(a,b){return A.m(a)+J.aa(t.B.a(b).w)},
$S:34}
A.km.prototype={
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
$S:6}
A.kj.prototype={
$1(a){return B.a.P(this.a.eH(a),new A.kk(a,this.b))},
$S:6}
A.kk.prototype={
$1(a){var s=this.a
return t.lD.a(a).dd(s)<this.b.dd(s)},
$S:57}
A.ki.prototype={
$1(a){return A.yt(this.a.r,t.B.a(a).r)},
$S:6}
A.kh.prototype={
$1(a){var s
t.lD.a(a)
if(B.a.a9(this.a.a,new A.kg(a))){s=a.gfX().a
s===$&&A.i()
s=B.h.v(s,this.b)}else s=!1
return s},
$S:57}
A.kg.prototype={
$1(a){return J.rO(t.eN.a(a),this.a)},
$S:169}
A.it.prototype={}
A.bN.prototype={
hf(a){var s,r,q=this
for(s=J.u(q.a.a);s.l();){r=q.eX(s.gn())
q.c=Math.min(q.c,r.a)
q.d=Math.max(q.d,r.b)}},
gfX(){var s,r=this,q=r.e
if(q===$){s=A.vq(A.b([r.a],t.A))
r.e!==$&&A.aB()
r.e=s
q=s}return q},
ghB(){var s,r=this,q=r.f
if(q===$){s=J.rP(r.a.a,0,new A.lX(r),t.S)
r.f!==$&&A.aB()
r.f=s
q=s}return q},
eX(a){var s,r=this.b,q=A.r9(a.r,r.gcz())
if(q==null){q=a.b
s=a.c
s=new A.v(r.bf(q,s),r.bf(q,s))
r=s}else r=q
return r},
dd(a){var s=this.b
return Math.abs(s.fi(a.b,a.c)-s.gan())},
j6(a){var s,r,q,p,o,n=this,m=a.f,l=n.b,k=l.f,j=Math.max(m,k),i=Math.min(m,k)
if(j>i*2.5||n.dd(a)>i*0.5)return!1
if(Math.cos(a.d-l.d)<0.98)return!1
s=n.eX(a)
r=s.a
q=s.b
p=k*0.3
m=n.d
l=Math.min(q,m+p)
k=n.c
o=l-Math.max(r,k-p)
if(o>=(q-r)*0.5)return!0
if(o>=(m-k)*0.5)m=J.iO(a.w)||n.ez(a,!0)*2>=n.ghB()
else m=!1
return m},
ez(a,b){return J.rS(a.w,new A.lW(this,b)).gk(0)},
hC(a){return this.ez(a,!1)}}
A.lY.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.aa(b.w)>J.aa(a.w)?b:a},
$S:53}
A.lX.prototype={
$2(a,b){return A.m(a)+this.a.hC(t.B.a(b))},
$S:34}
A.lW.prototype={
$1(a){var s,r,q
t.U.a(a)
s=a.a
if(s!==0&&!A.vQ(A.bX(s)))return!1
s=this.a
r=s.b
q=r.bf(a.c,a.d)
if(this.b)s=q>s.c-r.f*0.3&&q<s.d
else s=!0
return s},
$S:12}
A.dH.prototype={
d8(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=new A.b8("")
for(s=a2.length,r=a0.c,q=a0.b,p=!1,o=0;o<a2.length;a2.length===s||(0,A.z)(a2),++o)for(n=A.wv(a2[o]),m=n.$ti,n=new A.as(n,n.gk(0),m.i("as<a_.E>")),m=m.i("a_.E"),l=!0;n.l();l=f){k=n.d
k=(k==null?m.a(k):k).a
j=k[3]
i=k[2]
h=k[1]
l=l||i
g=B.h.cd(j).toLowerCase()
k=g.length
f=k===0
if(f)continue
e=A.vQ(g)
for(d=!l,c=!p,b=0;b<k;++b){if(b===0)a=!d||!e||c
else a=!1
B.a.p(q,a)
B.a.p(r,h)}a1.a+=g
p=e}B.a.p(q,!0)
s=a1.B(0)
a0.a!==$&&A.eo()
a0.a=s},
dX(a){return new A.c_(this.iV(a),t.c1)},
iV(a){var s=this
return function(){var r=a
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f,e
return function $async$dX(b,c,d){if(c===1){o.push(d)
q=p}for(;;)A:switch(q){case 0:e=r.length
if(e===0){q=1
break}n=s.a
n===$&&A.i()
m=B.h.bx(n,r)
l=s.c
k=t.S
j=e<4
i=s.b
case 3:if(!(m>=0)){q=5
break}h=m+e
g=i.length
if(!(m<g)){A.a(i,m)
q=1
break}if(i[m]){if(!(h<g)){A.a(i,h)
q=1
break}g=!i[h]}else g=!0
if(g){q=4
break}if(j)g=!(s.eJ(m)&&s.eJ(h))
else g=!1
if(g){q=4
break}g=A.Z(k)
for(f=m;f<h;++f){if(!(f<l.length)){A.a(l,f)
q=1
break A}g.C(0,l[f])}q=6
return b.b=g,1
case 6:case 4:m=B.h.bN(n,r,m+1)
q=3
break
case 5:case 1:return 0
case 2:return b.c=o.at(-1),3}}}},
eJ(a){var s,r,q,p=!0
if(a!==0){s=this.a
s===$&&A.i()
if(a!==s.length){p=this.c
s=p.length
if(!(a>=0&&a<s))return A.a(p,a)
r=p[a]
q=a-1
if(!(q>=0&&q<s))return A.a(p,q)
q=!J.bB(r,J.xn(p[q]))
p=q}}return p}}
A.qY.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.wg(A.cU(a).data)
k.toString
s=t.d2.a(k)
r=J.Y(s,"id")
try{k=J.Y(s,"method")
k.toString
A.ao(k)
m=J.Y(s,"request")
m.toString
q=A.C0(this.a,k,t.f.a(m))
p=J.Y(q,"value")
k=t.kG
o=t.p.b(p)?A.b([A.cU(p.buffer)],k):A.b([],k)
v.G.postMessage(A.tL(A.ah(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.aF(l)
v.G.postMessage(A.tL(A.ah(["id",r,"crash",A.M(n)],t.N,t.X)),A.b([],t.kG))}},
$S:170}
A.b9.prototype={}
A.kr.prototype={
$1(a){a.toString
return A.an(a)},
$S:171}
A.rG.prototype={
$1(a){return B.c.aD(A.a3(a),6)},
$S:20}
A.rE.prototype={
$1(a){return A.cT(a)?1:0},
$S:172}
A.rF.prototype={
$1(a){return B.c.aD(A.a3(a),4)},
$S:20}
A.n6.prototype={
$2(a,b){var s,r,q=t.cy
q.a(a)
q.a(b)
q=a.b.a
s=b.b.a
r=B.c.ad(q[1]+q[2],s[1]+s[2])
return r!==0?r:a.a-b.a},
$S:173}
A.n7.prototype={
$1(a){return A.m(a)>65535},
$S:0}
A.nQ.prototype={
$1(a){return B.c.aD(a/this.a.d*1000,1)},
$S:20}
A.nO.prototype={
$1(a){return t.iH.a(a).c},
$S:174}
A.nP.prototype={
$2(a,b){return B.h.bP(B.b.fT(a,16),b,"0").toUpperCase()},
$S:175}
A.rI.prototype={
$1(a){var s
A.m(a)
s=this.a.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a].b},
$S:0}
A.nH.prototype={
$1(a){var s,r,q,p,o,n=A.b([],t.u),m=this.a.h(0,a)
m=m==null?null:m.d
if(m==null)m=B.I
s=m.length
r=this.b.a
q=0
for(;q<m.length;m.length===s||(0,A.z)(m),++q){p=m[q]
if(p.a===B.ac){o=A.fc(B.j.ac(A.a1(r,p.b,p.c)))
if(o==null)o=0}else o=0
n.push(o)}return n},
$S:176}
A.nG.prototype={
$1(a){var s=this.a
if(s.h(0,a)==null)s=0
else{s=s.h(0,a)
s.toString
s=this.b.fP(s)}return s},
$S:177}
A.nD.prototype={
$1(a){A.a3(a)
return a>=32&&a<=65535},
$S:9}
A.nE.prototype={
$1(a){A.a3(a)
return a>-2&&a<2},
$S:9}
A.nI.prototype={
$1(a){return B.c.js(a*1000)/1000},
$S:15}
A.nF.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
t.H.a(a)
s=J.t(a)
r=s.gk(a)===4
q=e
p=e
o=e
if(r){n=s.h(a,0)
q=s.h(a,1)
p=s.h(a,2)
o=s.h(a,3)}else n=e
if(!r)throw A.f(A.L("Pattern matching error"))
s=f.b
r=s.length
if(0>=r)return A.a(s,0)
m=s[0]
if(typeof p!=="number")return A.B(p)
if(typeof n!=="number")return n.N()
if(1>=r)return A.a(s,1)
l=s[1]
if(typeof o!=="number")return A.B(o)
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
return new A.b9(f.a,s,q+f.c*o,k,l,j,i===1,h===1,g===1,m[4]===1,B.ct)},
$S:178};(function aliases(){var s=J.cH.prototype
s.h7=s.B
s=A.F.prototype
s.ef=s.ai
s=A.e.prototype
s.ee=s.bl
s.d6=s.jw})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"zY","xT",58)
r(J.y.prototype,"gaS","v",3)
r(A.cP.prototype,"giC","p",31)
r(A.ck.prototype,"gaS","v",3)
q(A.bS.prototype,"gbs","u",3)
p(A,"Ah","yb",21)
o(A,"Ai","As",42)
q(A.aw.prototype,"gbs","u",3)
q(A.bU.prototype,"gbs","u",3)
r(A.aT.prototype,"gaS","v",3)
r(A.bi.prototype,"gaS","v",3)
q(A.bt.prototype,"gbs","u",3)
o(A,"Bb","yw",37)
o(A,"Bc","yx",37)
o(A,"Bd","yy",37)
p(A,"wc","AW",5)
s(A,"Bg","xY",58)
q(A.eb.prototype,"gbs","u",3)
r(A.by.prototype,"gaS","v",3)
r(A.F.prototype,"gaS","v",3)
q(A.S.prototype,"gbs","u",3)
o(A,"wd","yj",181)
o(A,"we","yz",1)
r(A.e.prototype,"gaS","v",3)
n(A,"BO",2,null,["$1$2","$2"],["wz",function(a,b){return A.wz(a,b,t.q)}],56,0)
n(A,"wx",2,null,["$1$2","$2"],["wy",function(a,b){return A.wy(a,b,t.q)}],56,0)
o(A,"Bh","vI",16)
p(A,"BL","qw",5)
q(A.W.prototype,"giH","c5",2)
o(A,"wD","to",3)
m(A.bH.prototype,"gjn",0,4,null,["$4"],["by"],90,0,0)
o(A,"BP","v1",12)
o(A,"BQ","nU",0)
o(A,"BS","vJ",0)
o(A,"BR","iz",0)
o(A,"BT","vM",0)
o(A,"BU","tR",1)
s(A,"wE","zi",69)
l(A.R.prototype,"gcz","bf",107)
q(A.fS.prototype,"gjr","e7",118)
q(A.hV.prototype,"gfF","cL",50)
q(A.fm.prototype,"giI","iJ",2)
o(A,"wG","ts",183)
o(A,"C1","ct",122)
q(A.aZ.prototype,"giX","iY",24)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.p,null)
q(A.p,[A.t_,J.hI,A.ff,J.d3,A.dx,A.cP,A.e,A.et,A.b3,A.S,A.ag,A.F,A.jS,A.as,A.dc,A.bL,A.eN,A.fk,A.dw,A.fh,A.eK,A.C,A.aj,A.bK,A.a5,A.dS,A.cl,A.cd,A.kb,A.jy,A.eM,A.fV,A.jr,A.a0,A.aC,A.eY,A.d9,A.fu,A.e8,A.fj,A.ir,A.kR,A.ix,A.bI,A.ig,A.iu,A.m_,A.ib,A.cq,A.br,A.id,A.dy,A.aL,A.ic,A.ip,A.kw,A.fr,A.ih,A.cm,A.ft,A.ax,A.hi,A.eu,A.jb,A.m2,A.bf,A.cz,A.kT,A.hU,A.fi,A.kU,A.c6,A.a2,A.az,A.is,A.jW,A.fe,A.b8,A.jx,A.le,A.hq,A.jc,A.kt,A.kv,A.j4,A.bx,A.ld,A.lZ,A.je,A.ks,A.de,A.kS,A.hG,A.bg,A.eI,A.ad,A.c8,A.hs,A.cB,A.dW,A.j5,A.lc,A.jd,A.jC,A.eq,A.hl,A.cQ,A.bM,A.e1,A.lU,A.eO,A.bZ,A.h_,A.aN,A.ht,A.O,A.bm,A.W,A.b4,A.fa,A.li,A.bH,A.jq,A.ay,A.R,A.b6,A.fS,A.cn,A.lR,A.l4,A.aq,A.fg,A.jw,A.df,A.jE,A.lr,A.ac,A.aY,A.bj,A.hV,A.lj,A.hW,A.lo,A.jM,A.w,A.aZ,A.c5,A.a4,A.kf,A.it,A.bN,A.dH,A.b9])
q(J.hI,[J.hK,J.eV,J.eX,J.dY,J.dZ,J.d8,J.cF])
q(J.eX,[J.cH,J.y,A.cI,A.f4])
q(J.cH,[J.hY,J.cj,J.ca])
r(J.hJ,A.ff)
r(J.jm,J.y)
q(J.d8,[J.dX,J.eW])
q(A.e,[A.ck,A.H,A.bG,A.U,A.bh,A.du,A.dv,A.ce,A.d7,A.dA,A.ia,A.iq,A.c_,A.cN,A.ev,A.ew,A.ex,A.ey,A.ez,A.eA,A.eB,A.eC,A.eD,A.eE,A.eF,A.eG,A.eH,A.eP,A.aW,A.dg,A.dh,A.di,A.dj,A.dk,A.dl,A.dm,A.dn,A.dp,A.dq,A.dr,A.ds,A.e4])
q(A.ck,[A.d4,A.h0])
r(A.fp,A.d4)
r(A.fo,A.h0)
q(A.b3,[A.hk,A.iW,A.hH,A.hj,A.i6,A.qC,A.qE,A.kN,A.kM,A.mF,A.l2,A.lb,A.jt,A.qV,A.r7,A.r8,A.pW,A.ku,A.iT,A.iQ,A.iZ,A.j_,A.rb,A.ra,A.pG,A.pH,A.kz,A.kL,A.kF,A.kE,A.kB,A.kD,A.kA,A.kH,A.kI,A.kG,A.kJ,A.oz,A.mO,A.mJ,A.mP,A.oL,A.oN,A.mr,A.mt,A.mu,A.mv,A.mx,A.ny,A.nA,A.nz,A.nW,A.lV,A.nf,A.ni,A.no,A.nj,A.nk,A.nl,A.nn,A.nh,A.ne,A.pu,A.pv,A.pt,A.pq,A.pp,A.ps,A.py,A.px,A.nY,A.oP,A.oO,A.nt,A.nL,A.nK,A.oI,A.oG,A.oF,A.ot,A.nC,A.jT,A.jU,A.jV,A.mf,A.ma,A.mc,A.mb,A.me,A.m9,A.m4,A.m5,A.m7,A.m8,A.m6,A.pw,A.rg,A.re,A.rd,A.rf,A.rc,A.q8,A.qb,A.qc,A.qh,A.qj,A.qi,A.qg,A.qd,A.q9,A.lg,A.lh,A.mI,A.mH,A.mq,A.nq,A.np,A.oR,A.rA,A.rC,A.rB,A.o6,A.jz,A.jB,A.jA,A.rh,A.qI,A.qJ,A.jJ,A.qG,A.qH,A.r1,A.r0,A.oi,A.qF,A.pD,A.qB,A.qs,A.qt,A.qo,A.qp,A.qn,A.qq,A.qr,A.ql,A.qm,A.pR,A.pS,A.pP,A.pQ,A.pO,A.q5,A.rr,A.pY,A.qL,A.q_,A.pZ,A.q0,A.pV,A.pT,A.q7,A.q6,A.mK,A.mQ,A.mL,A.mM,A.ok,A.od,A.oe,A.of,A.mp,A.mo,A.pA,A.pz,A.ob,A.oa,A.o8,A.o9,A.n5,A.n3,A.n2,A.q4,A.q2,A.q3,A.q1,A.pE,A.r_,A.qv,A.po,A.pn,A.na,A.nd,A.nb,A.nc,A.qM,A.nX,A.rl,A.rk,A.ri,A.oT,A.oU,A.oS,A.oV,A.nM,A.ol,A.om,A.on,A.oo,A.n9,A.nN,A.oc,A.o7,A.rn,A.pg,A.pc,A.ph,A.pd,A.qz,A.k6,A.k8,A.ka,A.k9,A.jY,A.k1,A.k2,A.k3,A.k4,A.qU,A.qR,A.lA,A.lB,A.lz,A.lL,A.lM,A.lN,A.lI,A.lJ,A.lK,A.lw,A.ly,A.lx,A.lF,A.lG,A.lH,A.lO,A.lP,A.lQ,A.o4,A.o5,A.p8,A.p6,A.p7,A.pa,A.lT,A.l5,A.l6,A.l9,A.rw,A.rx,A.rv,A.p3,A.p5,A.qW,A.oB,A.oC,A.oD,A.oE,A.nV,A.og,A.nZ,A.o_,A.o1,A.o2,A.jR,A.pM,A.pI,A.pL,A.ow,A.ox,A.ou,A.ov,A.n0,A.n1,A.mV,A.mU,A.mW,A.mT,A.mX,A.mY,A.mS,A.n_,A.mR,A.nr,A.op,A.oq,A.or,A.my,A.mB,A.mC,A.mD,A.mE,A.rq,A.ro,A.rp,A.lt,A.ry,A.nT,A.rt,A.lm,A.lk,A.ll,A.jH,A.jG,A.kq,A.kp,A.ko,A.kn,A.r2,A.r4,A.r3,A.ru,A.pl,A.pk,A.pj,A.p1,A.p2,A.p_,A.oZ,A.nB,A.lp,A.lq,A.nv,A.nu,A.oX,A.oW,A.ns,A.pb,A.jN,A.r5,A.r6,A.km,A.kj,A.kk,A.ki,A.kh,A.kg,A.lW,A.qY,A.kr,A.rG,A.rE,A.rF,A.n7,A.nQ,A.nO,A.rI,A.nH,A.nG,A.nD,A.nE,A.nI,A.nF])
q(A.hk,[A.kQ,A.iX,A.j2,A.jo,A.qD,A.mG,A.pC,A.l3,A.la,A.js,A.ju,A.j1,A.j0,A.pF,A.kK,A.kC,A.oM,A.mw,A.nw,A.nx,A.oy,A.nm,A.mg,A.mi,A.mh,A.mj,A.md,A.qe,A.qf,A.qa,A.mn,A.rz,A.rD,A.pU,A.pB,A.n4,A.rs,A.rj,A.oK,A.oJ,A.k5,A.k_,A.k0,A.qO,A.qP,A.qQ,A.qN,A.qS,A.qT,A.lC,A.lD,A.lE,A.p9,A.lS,A.l7,A.l8,A.p4,A.oA,A.o0,A.pJ,A.pK,A.mZ,A.lu,A.ln,A.pm,A.p0,A.jO,A.jQ,A.rm,A.kl,A.lY,A.lX,A.n6,A.nP])
r(A.c1,A.fo)
q(A.S,[A.bS,A.bt,A.eb])
q(A.ag,[A.cG,A.ch,A.hM,A.i8,A.i1,A.ie,A.hg,A.bE,A.fl,A.i7,A.dt,A.hm])
r(A.e7,A.F)
r(A.av,A.e7)
q(A.H,[A.a_,A.c4,A.a8,A.aI,A.aH,A.dz,A.fs])
q(A.a_,[A.cf,A.V,A.b5,A.fq])
r(A.c3,A.bG)
r(A.eJ,A.du)
r(A.dV,A.ce)
r(A.dU,A.d7)
q(A.a5,[A.b_,A.b0,A.bb])
q(A.b_,[A.v,A.fz,A.fA,A.cR,A.co,A.fB,A.fC,A.fD,A.dC,A.ed,A.fE])
q(A.b0,[A.dD,A.fF,A.dE,A.ee,A.fG,A.cp,A.dF,A.dG,A.fH,A.fI,A.fJ])
q(A.bb,[A.fK,A.fL,A.fM,A.fN,A.fO,A.fP,A.fQ,A.ef,A.fR])
q(A.dS,[A.aw,A.bU])
q(A.cd,[A.dT,A.fT])
q(A.dT,[A.aT,A.bi])
r(A.c9,A.hH)
q(A.hj,[A.jK,A.kO,A.kP,A.m0,A.kV,A.kZ,A.kY,A.kX,A.kW,A.l1,A.l0,A.l_,A.ky,A.kx,A.oQ,A.ho,A.ml,A.iS,A.ms,A.ng,A.pr,A.oH,A.qk,A.mN,A.pe,A.pf,A.pi,A.k7,A.jZ,A.ls,A.nS])
r(A.f9,A.ch)
q(A.i6,[A.i5,A.dQ])
r(A.da,A.bt)
r(A.e_,A.cI)
q(A.f4,[A.eZ,A.aP])
q(A.aP,[A.fv,A.fx])
r(A.fw,A.fv)
r(A.cJ,A.fw)
r(A.fy,A.fx)
r(A.bl,A.fy)
q(A.cJ,[A.f_,A.f0])
q(A.bl,[A.f1,A.f2,A.f3,A.f5,A.f6,A.f7,A.dd])
r(A.eg,A.ie)
r(A.fn,A.id)
r(A.ec,A.eb)
r(A.by,A.fT)
q(A.ax,[A.iw,A.iv,A.hv,A.i9,A.d6])
r(A.hp,A.eu)
r(A.hN,A.hp)
r(A.hP,A.iw)
r(A.hO,A.iv)
q(A.bE,[A.cc,A.hD])
r(A.mk,A.kt)
r(A.mm,A.kv)
q(A.kT,[A.e9,A.es,A.bT,A.aV,A.cD,A.hL,A.ja,A.T,A.fU,A.cK])
q(A.de,[A.hQ,A.cL])
r(A.dO,A.c6)
q(A.dO,[A.he,A.hf])
r(A.hF,A.hG)
r(A.hu,A.hi)
q(A.d6,[A.ii,A.il,A.im])
q(A.hu,[A.ik,A.io])
r(A.ij,A.ik)
q(A.io,[A.i2,A.i3])
r(A.hn,A.eH)
r(A.hr,A.c8)
r(A.cC,A.dW)
r(A.jn,A.j5)
q(A.aW,[A.hw,A.hx,A.hy,A.hz,A.hA,A.hB,A.eQ,A.eR,A.eS,A.hC,A.eT,A.eU])
r(A.fm,A.hW)
s(A.e7,A.bK)
s(A.h0,A.F)
s(A.fv,A.F)
s(A.fw,A.aj)
s(A.fx,A.F)
s(A.fy,A.aj)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",d:"double",D:"num",n:"String",l:"bool",az:"Null",j:"List",p:"Object",A:"Map",ak:"JSObject"},mangledNames:{},types:["l(c)","c(c)","~(c)","l(p?)","az(c)","~()","l(R)","d(j<d>)","c(c,c)","l(d)","l(aq)","j<d>(c)","l(ay)","X(W)","l(+end,isNumber,room,start,word(d,l,d,d,d))","d(d)","l(j<d>)","c(R,R)","~(bM)","l(+box,points(j<d>,j<p?>?))","n(d)","c()","X()","b4(c)","p?(p?)","d(R)","bH(c)","~(@)","l()","l(n)","b4(W)","~(j<c>)","n(c)","~(h_)","c(c,R)","j<c>(W)","~(W)","~(~())","c(d)","az()","~(c,bM)","d(+isRightToLeft,left,right,text(l,d,d,n))","n(bW)","A<n,p?>(A<n,p?>,A<n,p?>,A<n,p?>)","~(p?,p?)","az(@)","l(cn)","d(c)","c(+end,isNumber,room,start,word(d,l,d,d,d),+end,isNumber,room,start,word(d,l,d,d,d))","j<ay>(R)","l(aY)","c(W)","c?(c)","R(R,R)","~(n)","l(@)","0^(0^,0^)<D>","l(bN)","c(@,@)","j<A<n,p?>>(W)","A<n,p?>(n)","A<c,aN>(W)","0&()","~(c,j<d>)","X(c)","d(d?,d)","c(c,c,c,c)","az(W)","A<n,p?>(W)","c(aq,aq)","j<p?>(p?,e<c>)","p?(p?,A<n,p?>)","j<+(b4,j<d>)>(c)","l(+(c,c))","aJ<c>(c)","~(c,j<bZ>)","+(aZ,l)(W)","j<+bounds,type(j<d>?,c)>(c)","A<c,aN>(X,e<c>)","+(X,A<c,aN>)(W)","n(+dictionary,names,shapes(A<n,p?>,X,j<n>))","fg()","bj(c)","l(bj)","n?(bj)","c(+end,start,text(c,c,n),+end,start,text(c,c,n))","+(X,A<c,aN>)({onTop!aJ<c>})","j<+bytes,filter,number(X,p,c)>(W)","~(c,j<+bounds,type(j<d>?,c)>)","A<c,aN>(W,e<c>)","j<d>(d,d,d,d)","0^(0^(W))<p?>","~(c,aN)","az(@,cO)","~(c,j<ay>)","A<n,p?>(c)","d(d,A<n,p?>)","~(d,d,d,d{isLine!l})","~(c,@)","az(p,cO)","l(aJ<n>)","l(n,p?)","p?(c)","0^(A<c,0^>,p?,0^())<p?>","+borrows,here(l,A<n,c>)(A<n,p?>)","A<n,c>()","aJ<n>()","d(d,d)","+end,gaps,origin,start(d,j<d>,d,d)?()","c(+(d,d),+(d,d))","d(ay)","a2<+(c,+family,isBold,isItalic(n,l,l)),c>(a2<+(c,+family,isBold,isItalic(n,l,l)),c>,a2<+(c,+family,isBold,isItalic(n,l,l)),c>)","X(n)","d?(c)","c(R)","l(j<R>)","bZ(p?)","c(b6,b6)","e<d>(R)","l(a2<c,c>)","+end,isNumber,room,start,word(d,l,d,d,d)({room!d,start!d})","bH?(c)","n(p?)","l(l(c))","0^(W,j<c>,0^(W))<p?>","j<d>(e<d>)","c(j<d>,d)","c(+at,bottom,isLine,top(d,d,l,d),+at,bottom,isLine,top(d,d,l,d))","l(+at,bottom,isLine,top(d,d,l,d))","~(e<c>)","c(+end,first,pieces,start(d,R,j<R>,d),+end,first,pieces,start(d,R,j<R>,d))","d(d,j<R>)","l(+end,first,pieces,start(d,R,j<R>,d))","~(e<c>,~(j<c>))","c(+(c,aq),+(c,aq))","+box,ids,isAfterGap,text(j<d>,j<c>,l,n)(aq)","d(aq)","~(j<c>{isTidy:l})","l(c,j<+box,points(j<d>,j<p?>?)>)","~(c,j<+box,points(j<d>,j<p?>?)>)","~(~(c,bM))","j<d>?(p?)","j<d>(j<d>)","l(+box,points(j<d>,j<@>))","c(b9,b9)","l(b6)","~(n,n)","az(~())","l(A<p?,p?>)","@(n)","d(d,aY)","j<p?>(n)","X?(W)","@(@,n)","c(+(c,c,X),+(c,c,X))","l(+(c,c,X))","c(c,c,c)","~(n[X?])","+(aZ,aZ?)(W)","aZ(W)","~(c,c)","e6(c)","p?(n)","c(n)","+(X,X)(n[j<c>])","c(a2<c,c>,a2<c,c>)","~(c,cQ)","a2<n,p?>(@,@)","cQ(c)","l(j<bN>)","~(ak)","d(p?)","c(l)","c(+(c,+isRightToLeft,left,right,text(l,d,d,n)),+(c,+isRightToLeft,left,right,text(l,d,d,n)))","d(+start,unicode,width(d,c,d))","n(c,c)","j<d>(n)","d(n)","b9(j<d>)","@(@)","j<A<n,p?>>(c)","n(n)","l(de)","e<A<n,p?>>(p?)","j<b6>(l(R))"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.v&&a.b(c.a)&&b.b(c.b),"2;after,before":(a,b)=>c=>c instanceof A.fz&&a.b(c.a)&&b.b(c.b),"2;borrows,here":(a,b)=>c=>c instanceof A.fA&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.cR&&a.b(c.a)&&b.b(c.b),"2;box,points":(a,b)=>c=>c instanceof A.co&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.fB&&a.b(c.a)&&b.b(c.b),"2;bytes,number":(a,b)=>c=>c instanceof A.fC&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.fD&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.dC&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.ed&&a.b(c.a)&&b.b(c.b),"2;isAfterGap,places":(a,b)=>c=>c instanceof A.fE&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.dD&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,number,object":(a,b,c)=>d=>d instanceof A.fF&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,page,value":(a,b,c)=>d=>d instanceof A.dE&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.ee&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;dictionary,names,shapes":(a,b,c)=>d=>d instanceof A.fG&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.cp&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dF&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;font,isDownward,scale":(a,b,c)=>d=>d instanceof A.dG&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;isKnown,isRightToLeft,places":(a,b,c)=>d=>d instanceof A.fH&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;line,picture,rect":(a,b,c)=>d=>d instanceof A.fI&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unicode,width":(a,b,c)=>d=>d instanceof A.fJ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;at,bottom,isLine,top":a=>b=>b instanceof A.fK&&A.cZ(a,b.a),"4;box,ids,isAfterGap,text":a=>b=>b instanceof A.fL&&A.cZ(a,b.a),"4;bytes,file,pages,password":a=>b=>b instanceof A.fM&&A.cZ(a,b.a),"4;end,first,pieces,start":a=>b=>b instanceof A.fN&&A.cZ(a,b.a),"4;end,gaps,origin,start":a=>b=>b instanceof A.fO&&A.cZ(a,b.a),"4;isRightToLeft,left,right,text":a=>b=>b instanceof A.fP&&A.cZ(a,b.a),"5;end,ids,line,mark,start":a=>b=>b instanceof A.fQ&&A.cZ(a,b.a),"5;end,isNumber,room,start,word":a=>b=>b instanceof A.ef&&A.cZ(a,b.a),"5;isLine,x1,x2,y1,y2":a=>b=>b instanceof A.fR&&A.cZ(a,b.a)}}
A.z_(v.typeUniverse,JSON.parse('{"ca":"cH","hY":"cH","cj":"cH","Cq":"cI","hK":{"l":[],"a9":[]},"eV":{"az":[],"a9":[]},"eX":{"ak":[]},"cH":{"ak":[]},"y":{"j":["1"],"H":["1"],"ak":[],"e":["1"],"aO":["1"]},"hJ":{"ff":[]},"jm":{"y":["1"],"j":["1"],"H":["1"],"ak":[],"e":["1"],"aO":["1"]},"d3":{"E":["1"]},"d8":{"d":[],"D":[],"be":["D"]},"dX":{"d":[],"c":[],"D":[],"be":["D"],"a9":[]},"eW":{"d":[],"D":[],"be":["D"],"a9":[]},"cF":{"n":[],"be":["n"],"jF":[],"aO":["@"],"a9":[]},"dx":{"rW":[]},"cP":{"rW":[]},"ck":{"e":["2"]},"et":{"E":["2"]},"d4":{"ck":["1","2"],"e":["2"],"e.E":"2"},"fp":{"d4":["1","2"],"ck":["1","2"],"H":["2"],"e":["2"],"e.E":"2"},"fo":{"F":["2"],"j":["2"],"ck":["1","2"],"H":["2"],"e":["2"]},"c1":{"fo":["1","2"],"F":["2"],"j":["2"],"ck":["1","2"],"H":["2"],"e":["2"],"F.E":"2","e.E":"2"},"bS":{"S":["3","4"],"A":["3","4"],"S.K":"3","S.V":"4"},"cG":{"ag":[]},"av":{"F":["c"],"bK":["c"],"j":["c"],"H":["c"],"e":["c"],"F.E":"c","bK.E":"c"},"H":{"e":["1"]},"a_":{"H":["1"],"e":["1"]},"cf":{"a_":["1"],"H":["1"],"e":["1"],"e.E":"1","a_.E":"1"},"as":{"E":["1"]},"bG":{"e":["2"],"e.E":"2"},"c3":{"bG":["1","2"],"H":["2"],"e":["2"],"e.E":"2"},"dc":{"E":["2"]},"V":{"a_":["2"],"H":["2"],"e":["2"],"e.E":"2","a_.E":"2"},"U":{"e":["1"],"e.E":"1"},"bL":{"E":["1"]},"bh":{"e":["2"],"e.E":"2"},"eN":{"E":["2"]},"du":{"e":["1"],"e.E":"1"},"eJ":{"du":["1"],"H":["1"],"e":["1"],"e.E":"1"},"fk":{"E":["1"]},"dv":{"e":["1"],"e.E":"1"},"dw":{"E":["1"]},"ce":{"e":["1"],"e.E":"1"},"dV":{"ce":["1"],"H":["1"],"e":["1"],"e.E":"1"},"fh":{"E":["1"]},"c4":{"H":["1"],"e":["1"],"e.E":"1"},"eK":{"E":["1"]},"d7":{"e":["+(c,1)"],"e.E":"+(c,1)"},"dU":{"d7":["1"],"H":["+(c,1)"],"e":["+(c,1)"],"e.E":"+(c,1)"},"C":{"E":["+(c,1)"]},"e7":{"F":["1"],"bK":["1"],"j":["1"],"H":["1"],"e":["1"]},"b5":{"a_":["1"],"H":["1"],"e":["1"],"e.E":"1","a_.E":"1"},"v":{"b_":[],"a5":[]},"fz":{"b_":[],"a5":[]},"fA":{"b_":[],"a5":[]},"cR":{"b_":[],"a5":[]},"co":{"b_":[],"a5":[]},"fB":{"b_":[],"a5":[]},"fC":{"b_":[],"a5":[]},"fD":{"b_":[],"a5":[]},"dC":{"b_":[],"a5":[]},"ed":{"b_":[],"a5":[]},"fE":{"b_":[],"a5":[]},"dD":{"b0":[],"a5":[]},"fF":{"b0":[],"a5":[]},"dE":{"b0":[],"a5":[]},"ee":{"b0":[],"a5":[]},"fG":{"b0":[],"a5":[]},"cp":{"b0":[],"a5":[]},"dF":{"b0":[],"a5":[]},"dG":{"b0":[],"a5":[]},"fH":{"b0":[],"a5":[]},"fI":{"b0":[],"a5":[]},"fJ":{"b0":[],"a5":[]},"fK":{"bb":[],"a5":[]},"fL":{"bb":[],"a5":[]},"fM":{"bb":[],"a5":[]},"fN":{"bb":[],"a5":[]},"fO":{"bb":[],"a5":[]},"fP":{"bb":[],"a5":[]},"fQ":{"bb":[],"a5":[]},"ef":{"bb":[],"a5":[]},"fR":{"bb":[],"a5":[]},"dS":{"A":["1","2"]},"aw":{"dS":["1","2"],"A":["1","2"]},"dA":{"e":["1"],"e.E":"1"},"cl":{"E":["1"]},"bU":{"dS":["1","2"],"A":["1","2"]},"dT":{"cd":["1"],"aJ":["1"],"H":["1"],"e":["1"]},"aT":{"dT":["1"],"cd":["1"],"aJ":["1"],"H":["1"],"e":["1"]},"bi":{"dT":["1"],"cd":["1"],"aJ":["1"],"H":["1"],"e":["1"]},"hH":{"b3":[],"c7":[]},"c9":{"b3":[],"c7":[]},"f9":{"ch":[],"ag":[]},"hM":{"ag":[]},"i8":{"ag":[]},"fV":{"cO":[]},"b3":{"c7":[]},"hj":{"b3":[],"c7":[]},"hk":{"b3":[],"c7":[]},"i6":{"b3":[],"c7":[]},"i5":{"b3":[],"c7":[]},"dQ":{"b3":[],"c7":[]},"i1":{"ag":[]},"bt":{"S":["1","2"],"t1":["1","2"],"A":["1","2"],"S.K":"1","S.V":"2"},"a8":{"H":["1"],"e":["1"],"e.E":"1"},"a0":{"E":["1"]},"aI":{"H":["1"],"e":["1"],"e.E":"1"},"aC":{"E":["1"]},"aH":{"H":["a2<1,2>"],"e":["a2<1,2>"],"e.E":"a2<1,2>"},"eY":{"E":["a2<1,2>"]},"da":{"bt":["1","2"],"S":["1","2"],"t1":["1","2"],"A":["1","2"],"S.K":"1","S.V":"2"},"b_":{"a5":[]},"b0":{"a5":[]},"bb":{"a5":[]},"d9":{"yi":[],"jF":[]},"fu":{"fd":[],"bW":[]},"ia":{"e":["fd"],"e.E":"fd"},"e8":{"E":["fd"]},"fj":{"bW":[]},"iq":{"e":["bW"],"e.E":"bW"},"ir":{"E":["bW"]},"e_":{"cI":[],"ak":[],"er":[],"a9":[]},"cI":{"ak":[],"er":[],"a9":[]},"f4":{"ak":[]},"ix":{"er":[]},"eZ":{"rV":[],"ak":[],"a9":[]},"aP":{"bk":["1"],"ak":[],"aO":["1"]},"cJ":{"F":["d"],"aP":["d"],"j":["d"],"bk":["d"],"H":["d"],"ak":[],"aO":["d"],"e":["d"],"aj":["d"]},"bl":{"F":["c"],"aP":["c"],"j":["c"],"bk":["c"],"H":["c"],"ak":[],"aO":["c"],"e":["c"],"aj":["c"]},"f_":{"cJ":[],"j7":[],"F":["d"],"aP":["d"],"j":["d"],"bk":["d"],"H":["d"],"ak":[],"aO":["d"],"e":["d"],"aj":["d"],"a9":[],"F.E":"d","aj.E":"d"},"f0":{"cJ":[],"j8":[],"F":["d"],"aP":["d"],"j":["d"],"bk":["d"],"H":["d"],"ak":[],"aO":["d"],"e":["d"],"aj":["d"],"a9":[],"F.E":"d","aj.E":"d"},"f1":{"bl":[],"jg":[],"F":["c"],"aP":["c"],"j":["c"],"bk":["c"],"H":["c"],"ak":[],"aO":["c"],"e":["c"],"aj":["c"],"a9":[],"F.E":"c","aj.E":"c"},"f2":{"bl":[],"jh":[],"F":["c"],"aP":["c"],"j":["c"],"bk":["c"],"H":["c"],"ak":[],"aO":["c"],"e":["c"],"aj":["c"],"a9":[],"F.E":"c","aj.E":"c"},"f3":{"bl":[],"ji":[],"F":["c"],"aP":["c"],"j":["c"],"bk":["c"],"H":["c"],"ak":[],"aO":["c"],"e":["c"],"aj":["c"],"a9":[],"F.E":"c","aj.E":"c"},"f5":{"bl":[],"kd":[],"F":["c"],"aP":["c"],"j":["c"],"bk":["c"],"H":["c"],"ak":[],"aO":["c"],"e":["c"],"aj":["c"],"a9":[],"F.E":"c","aj.E":"c"},"f6":{"bl":[],"e6":[],"F":["c"],"aP":["c"],"j":["c"],"bk":["c"],"H":["c"],"ak":[],"aO":["c"],"e":["c"],"aj":["c"],"a9":[],"F.E":"c","aj.E":"c"},"f7":{"bl":[],"ke":[],"F":["c"],"aP":["c"],"j":["c"],"bk":["c"],"H":["c"],"ak":[],"aO":["c"],"e":["c"],"aj":["c"],"a9":[],"F.E":"c","aj.E":"c"},"dd":{"bl":[],"X":[],"F":["c"],"aP":["c"],"j":["c"],"bk":["c"],"H":["c"],"ak":[],"aO":["c"],"e":["c"],"aj":["c"],"a9":[],"F.E":"c","aj.E":"c"},"ie":{"ag":[]},"eg":{"ch":[],"ag":[]},"cq":{"E":["1"]},"c_":{"e":["1"],"e.E":"1"},"br":{"ag":[]},"fn":{"id":["1"]},"aL":{"d5":["1"]},"eb":{"S":["1","2"],"A":["1","2"]},"ec":{"eb":["1","2"],"S":["1","2"],"A":["1","2"],"S.K":"1","S.V":"2"},"dz":{"H":["1"],"e":["1"],"e.E":"1"},"fr":{"E":["1"]},"by":{"cd":["1"],"uq":["1"],"aJ":["1"],"H":["1"],"e":["1"]},"cm":{"E":["1"]},"F":{"j":["1"],"H":["1"],"e":["1"]},"S":{"A":["1","2"]},"fs":{"H":["2"],"e":["2"],"e.E":"2"},"ft":{"E":["2"]},"cd":{"aJ":["1"],"H":["1"],"e":["1"]},"fT":{"cd":["1"],"aJ":["1"],"H":["1"],"e":["1"]},"iw":{"ax":["n","j<c>"]},"iv":{"ax":["j<c>","n"]},"hi":{"bY":["j<c>"]},"hp":{"eu":["n","j<c>"]},"hv":{"ax":["n","n"],"ax.T":"n"},"hN":{"eu":["n","j<c>"]},"hP":{"ax":["n","j<c>"],"ax.T":"j<c>"},"hO":{"ax":["j<c>","n"],"ax.T":"n"},"i9":{"ax":["n","j<c>"],"ax.T":"j<c>"},"bf":{"be":["bf"]},"d":{"D":[],"be":["D"]},"cz":{"be":["cz"]},"c":{"D":[],"be":["D"]},"j":{"H":["1"],"e":["1"]},"D":{"be":["D"]},"fd":{"bW":[]},"aJ":{"H":["1"],"e":["1"]},"n":{"be":["n"],"jF":[]},"hg":{"ag":[]},"ch":{"ag":[]},"bE":{"ag":[]},"cc":{"ag":[]},"hD":{"cc":[],"ag":[]},"fl":{"ag":[]},"i7":{"ag":[]},"dt":{"ag":[]},"hm":{"ag":[]},"hU":{"ag":[]},"fi":{"ag":[]},"fq":{"a_":["1"],"H":["1"],"e":["1"],"e.E":"1","a_.E":"1"},"is":{"cO":[]},"cN":{"e":["c"],"e.E":"c"},"fe":{"E":["c"]},"ji":{"j":["c"],"H":["c"],"e":["c"]},"X":{"j":["c"],"H":["c"],"e":["c"]},"ke":{"j":["c"],"H":["c"],"e":["c"]},"jg":{"j":["c"],"H":["c"],"e":["c"]},"kd":{"j":["c"],"H":["c"],"e":["c"]},"jh":{"j":["c"],"H":["c"],"e":["c"]},"e6":{"j":["c"],"H":["c"],"e":["c"]},"j7":{"j":["d"],"H":["d"],"e":["d"]},"j8":{"j":["d"],"H":["d"],"e":["d"]},"hQ":{"de":[]},"hF":{"hG":[]},"cL":{"de":[]},"eI":{"bY":["bg"]},"d6":{"ax":["j<c>","bg"]},"hu":{"bY":["j<c>"]},"ii":{"d6":[],"ax":["j<c>","bg"],"ax.T":"bg"},"ik":{"bY":["j<c>"]},"ij":{"bY":["j<c>"]},"il":{"d6":[],"ax":["j<c>","bg"],"ax.T":"bg"},"im":{"d6":[],"ax":["j<c>","bg"],"ax.T":"bg"},"io":{"bY":["j<c>"]},"i2":{"bY":["j<c>"]},"i3":{"bY":["j<c>"]},"ad":{"E":["D"]},"ev":{"Q":[],"e":["D"],"e.E":"D"},"ew":{"Q":[],"e":["D"],"e.E":"D"},"ex":{"Q":[],"e":["D"],"e.E":"D"},"ey":{"Q":[],"e":["D"],"e.E":"D"},"ez":{"Q":[],"e":["D"],"e.E":"D"},"eA":{"Q":[],"e":["D"],"e.E":"D"},"eB":{"Q":[],"e":["D"],"e.E":"D"},"eC":{"Q":[],"e":["D"],"e.E":"D"},"eD":{"Q":[],"e":["D"],"e.E":"D"},"eE":{"Q":[],"e":["D"],"e.E":"D"},"eF":{"Q":[],"e":["D"],"e.E":"D"},"eG":{"Q":[],"e":["D"],"e.E":"D"},"eH":{"Q":[],"e":["D"],"e.E":"D"},"hn":{"Q":[],"e":["D"],"e.E":"D"},"hr":{"c8":[]},"cC":{"dW":[]},"eP":{"e":["K"],"e.E":"K"},"aW":{"e":["K"]},"hw":{"aW":[],"e":["K"],"e.E":"K"},"hx":{"aW":[],"e":["K"],"e.E":"K"},"hy":{"aW":[],"e":["K"],"e.E":"K"},"hz":{"aW":[],"e":["K"],"e.E":"K"},"hA":{"aW":[],"e":["K"],"e.E":"K"},"hB":{"aW":[],"e":["K"],"e.E":"K"},"eQ":{"aW":[],"e":["K"],"e.E":"K"},"eR":{"aW":[],"e":["K"],"e.E":"K"},"eS":{"aW":[],"e":["K"],"e.E":"K"},"hC":{"aW":[],"e":["K"],"e.E":"K"},"eT":{"aW":[],"e":["K"],"e.E":"K"},"eU":{"aW":[],"e":["K"],"e.E":"K"},"dg":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"dh":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"di":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"dj":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"dk":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"dl":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"dm":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"dn":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"dp":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"dq":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"dr":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"ds":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"e4":{"K":[],"Q":[],"e":["D"],"E":["K"],"e.E":"D"},"fm":{"hW":[]},"K":{"Q":[],"E":["K"],"e":["D"]}}'))
A.yZ(v.typeUniverse,JSON.parse('{"e7":1,"h0":2,"aP":1,"fT":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aR
return{w:s("br"),lo:s("er"),fW:s("rV"),aO:s("es"),gS:s("av"),k:s("Q"),bP:s("be<@>"),jC:s("aw<n,p?>"),O:s("aT<n>"),cs:s("bf"),jS:s("cz"),V:s("H<@>"),mF:s("O"),W:s("ag"),ga:s("eO"),p3:s("j7"),kI:s("j8"),Z:s("c7"),aD:s("bU<aV,c>"),mj:s("bU<c,n>"),e:s("bi<c>"),d:s("cB"),E:s("dW"),id:s("c9<d>"),a7:s("bj"),m6:s("jg"),bW:s("jh"),jx:s("ji"),bx:s("e<A<n,p?>>"),kk:s("e<d>"),e7:s("e<@>"),Y:s("e<c>"),fT:s("y<eO>"),f0:s("y<eP>"),fI:s("y<bj>"),kG:s("y<ak>"),k5:s("y<ay>"),cI:s("y<j<ay>>"),r:s("y<j<R>>"),nw:s("y<j<bN>>"),b:s("y<j<d>>"),fC:s("y<j<c>>"),ic:s("y<A<n,p>>"),ke:s("y<A<n,p?>>"),hd:s("y<A<p?,p?>>"),e1:s("y<W>"),aX:s("y<aY>"),aq:s("y<fa>"),bw:s("y<e1>"),gy:s("y<bm>"),cY:s("y<b4>"),pl:s("y<df>"),kJ:s("y<+box,points(j<d>,j<@>)>"),J:s("y<+box,points(j<d>,j<p?>?)>"),lU:s("y<+(b4,j<d>)>"),jY:s("y<+bytes,dictionary(X,A<n,p?>)>"),iX:s("y<+isAfterGap,places(l,j<aq>)>"),fU:s("y<+(d,d)>"),hV:s("y<+(c,j<d>)>"),hD:s("y<+(c,c)>"),cR:s("y<+bounds,type(j<d>?,c)>"),aA:s("y<+(p?,j<n>)>"),gY:s("y<+bytes,filter,number(X,p,c)>"),lr:s("y<+start,unicode,width(d,c,d)>"),i5:s("y<+above,page,value(c,p?,p?)>"),mr:s("y<+above,number,object(c,c?,A<p?,p?>)>"),eL:s("y<+(c,c,X)>"),hR:s("y<+end,start,text(c,c,n)>"),pa:s("y<+font,isDownward,scale(n?,l,d)>"),nQ:s("y<+line,picture,rect(b9?,b4,j<d>)>"),ip:s("y<+isRightToLeft,left,right,text(l,d,d,n)>"),jl:s("y<+at,bottom,isLine,top(d,d,l,d)>"),iP:s("y<+end,first,pieces,start(d,R,j<R>,d)>"),kd:s("y<+isLine,x1,x2,y1,y2(l,d,d,d,d)>"),aE:s("y<+end,isNumber,room,start,word(d,l,d,d,d)>"),gC:s("y<+end,ids,line,mark,start(c,j<c>,b9(j<d>),c,c)>"),cH:s("y<w>"),ne:s("y<aJ<c>>"),a5:s("y<bZ>"),s:s("y<n>"),A:s("y<b6>"),T:s("y<R>"),h:s("y<X>"),nk:s("y<b9>"),ho:s("y<cn>"),jN:s("y<aq>"),cU:s("y<fS>"),oO:s("y<bN>"),js:s("y<dH>"),df:s("y<l>"),u:s("y<d>"),dG:s("y<@>"),t:s("y<c>"),dM:s("y<p?>"),bz:s("y<aJ<c>?>"),oa:s("y<l?>"),kN:s("y<c?>"),a:s("y<D>"),iy:s("aO<@>"),D:s("eV"),bp:s("ak"),dY:s("ca"),dX:s("bk<@>"),U:s("ay"),ov:s("j<ay>"),jj:s("j<j<d>>"),fS:s("j<A<n,p?>>"),hv:s("j<+box,points(j<d>,j<p?>?)>"),iU:s("j<+(b4,j<d>)>"),db:s("j<+bounds,type(j<d>?,c)>"),jZ:s("j<+bytes,filter,number(X,p,c)>"),d4:s("j<+box,ids,isAfterGap,text(j<d>,j<c>,l,n)>"),fL:s("j<+at,bottom,isLine,top(d,d,l,d)>"),jK:s("j<bZ>"),bF:s("j<n>"),hI:s("j<R>"),_:s("j<X>"),eN:s("j<bN>"),H:s("j<d>"),j:s("j<@>"),L:s("j<c>"),oT:s("j<D>"),p6:s("a2<c,c>"),aw:s("a2<+(c,+family,isBold,isItalic(n,l,l)),c>"),eB:s("a2<n,p?>"),bS:s("A<n,w>"),dV:s("A<n,c>"),f:s("A<@,@>"),e5:s("A<c,aN>"),mV:s("A<c,c>"),G:s("A<n,p?>"),o_:s("A<c,p?>"),d2:s("A<p?,p?>"),iS:s("V<l,c>"),mK:s("V<d,n>"),nE:s("V<j<d>,d>"),eb:s("e_"),dQ:s("cJ"),aj:s("bl"),hp:s("dd"),P:s("az"),K:s("p"),nP:s("W"),v:s("aY"),lC:s("cL"),aK:s("e1"),R:s("bH"),C:s("b4"),bJ:s("df"),b0:s("cc"),lZ:s("Ct"),dN:s("+()"),iw:s("+box,points(j<d>,j<@>)"),Q:s("+box,points(j<d>,j<p?>?)"),gk:s("+dictionary,jpeg(A<n,p?>,X)"),eu:s("+(aZ,l)"),iR:s("+(aZ,aZ?)"),gm:s("+(X,A<c,aN>)"),du:s("+bytes,dictionary(X,A<n,p?>)"),hC:s("+borrows,here(l,A<n,c>)"),aL:s("+(d,d)"),kM:s("+height,width(d,d)"),fz:s("+(c,+family,isBold,isItalic(n,l,l))"),cy:s("+(c,+isRightToLeft,left,right,text(l,d,d,n))"),cb:s("+(c,aq)"),m:s("+(c,c)"),nR:s("+bounds,type(j<d>?,c)"),fe:s("+(p?,p?)"),ms:s("+dictionary,names,shapes(A<n,p?>,X,j<n>)"),jT:s("+bytes,filter,number(X,p,c)"),iH:s("+start,unicode,width(d,c,d)"),kW:s("+(c,c,X)"),cV:s("+end,start,text(c,c,n)"),ac:s("+box,ids,isAfterGap,text(j<d>,j<c>,l,n)"),ce:s("+isRightToLeft,left,right,text(l,d,d,n)"),gJ:s("+at,bottom,isLine,top(d,d,l,d)"),hB:s("+end,first,pieces,start(d,R,j<R>,d)"),c:s("+end,isNumber,room,start,word(d,l,d,d,d)"),a4:s("w"),lu:s("fd"),l_:s("b5<+isAfterGap,places(l,j<aq>)>"),bs:s("b5<c>"),mO:s("cN"),m5:s("aZ"),gi:s("aJ<n>"),nO:s("aJ<c>"),bL:s("bY<bg>"),l:s("cO"),fb:s("bZ"),N:s("n"),po:s("n(bW)"),n4:s("n(d)"),pk:s("b6"),B:s("R"),aJ:s("a9"),do:s("ch"),hM:s("kd"),mC:s("e6"),nn:s("ke"),p:s("X"),cx:s("cj"),dL:s("U<cn>"),ar:s("U<aq>"),o4:s("U<c>"),dC:s("b9"),j_:s("aL<@>"),mp:s("ec<p?,p?>"),fu:s("aN"),cL:s("cn"),hW:s("cQ"),x:s("aq"),lD:s("bN"),n3:s("c_<A<n,p?>>"),c1:s("c_<aJ<c>>"),ft:s("dH"),y:s("l"),iW:s("l(p)"),mI:s("l(R)"),o1:s("l(cn)"),gx:s("l(aq)"),gw:s("l(c)"),i:s("d"),lg:s("d(j<d>)"),z:s("@"),mY:s("@()"),mq:s("@(p)"),ng:s("@(p,cO)"),S:s("c"),nZ:s("c(l)"),gK:s("d5<az>?"),mU:s("ak?"),X:s("p?"),iI:s("bH?"),ls:s("w?"),jv:s("n?"),jt:s("n(bW)?"),nh:s("X?"),F:s("dy<@,@>?"),g:s("ih?"),o9:s("l?"),jX:s("d?"),I:s("c?"),n:s("D?"),q:s("D"),o:s("~"),M:s("~()"),fM:s("~(j<c>)"),aG:s("~(c,bM)"),m0:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.c6=J.hI.prototype
B.a=J.y.prototype
B.b=J.dX.prototype
B.c=J.d8.prototype
B.h=J.cF.prototype
B.c7=J.ca.prototype
B.c8=J.eX.prototype
B.cJ=A.eZ.prototype
B.B=A.f_.prototype
B.av=A.f0.prototype
B.aw=A.f1.prototype
B.a4=A.f2.prototype
B.ax=A.f3.prototype
B.t=A.f5.prototype
B.v=A.f6.prototype
B.e=A.dd.prototype
B.bb=J.hY.prototype
B.aA=J.cj.prototype
B.F=new A.es(0,"littleEndian")
B.S=new A.es(1,"bigEndian")
B.n=new A.c9(A.wx(),t.id)
B.ag=new A.c9(A.wx(),A.aR("c9<c>"))
B.r=new A.c9(A.BO(),t.id)
B.aB=new A.eK(A.aR("eK<0&>"))
B.T=new A.hq()
B.ah=new A.hq()
B.bk=new A.ht()
B.eu=new A.jb()
B.bl=new A.hv()
B.aC=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.bm=function() {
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
B.br=function(getTagFallback) {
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
B.bn=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bq=function(hooks) {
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
B.bp=function(hooks) {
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
B.bo=function(hooks) {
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

B.j=new A.hN()
B.o=new A.hP()
B.bs=new A.hU()
B.A=new A.jS()
B.a7=new A.i9()
B.bt=new A.ks()
B.G=new A.kw()
B.aE=new A.ii()
B.bu=new A.il()
B.bv=new A.im()
B.a8=new A.is()
B.aF=new A.it()
B.ai=new A.bT(0,"rgba")
B.aG=new A.bT(1,"bgra")
B.aH=new A.bT(2,"abgr")
B.aI=new A.bT(3,"argb")
B.aj=new A.bT(4,"rgb")
B.aJ=new A.bT(5,"bgr")
B.aK=new A.bT(6,"grayAlpha")
B.aL=new A.bT(7,"red")
B.U=new A.hn(4294967295)
B.bw=new A.cz(0)
B.bx=new A.cz(2e7)
B.di=new A.T(34,"commentNotAdded")
B.f=s([],t.s)
B.x=new A.O(B.di,null,null,null,B.f,null)
B.cW=new A.T(10,"formUnchangeable")
B.by=new A.O(B.cW,null,null,null,B.f,null)
B.d8=new A.T(24,"pictureNotAdded")
B.V=new A.O(B.d8,null,null,null,B.f,null)
B.dy=new A.T(49,"passwordTooLong")
B.bz=new A.O(B.dy,null,null,null,B.f,null)
B.cV=new A.T(1,"emptyFile")
B.bA=new A.O(B.cV,null,null,null,B.f,null)
B.dp=new A.T(40,"orderFailed")
B.bB=new A.O(B.dp,null,null,null,B.f,null)
B.de=new A.T(30,"commentLocked")
B.bC=new A.O(B.de,null,null,null,B.f,null)
B.dh=new A.T(33,"commentNotRemoved")
B.bD=new A.O(B.dh,null,null,null,B.f,null)
B.dx=new A.T(48,"passwordLetters")
B.bE=new A.O(B.dx,null,null,null,B.f,null)
B.w=new A.T(0,"unexpected")
B.bF=new A.O(B.w,null,null,null,B.f,"A chosen page has no file.")
B.da=new A.T(27,"formNotCopied")
B.aM=new A.O(B.da,null,null,null,B.f,null)
B.dv=new A.T(46,"isOwnerPassword")
B.bG=new A.O(B.dv,null,null,null,B.f,null)
B.dw=new A.T(47,"passwordMissing")
B.bH=new A.O(B.dw,null,null,null,B.f,null)
B.dr=new A.T(42,"formPicturesFixed")
B.bI=new A.O(B.dr,null,null,null,B.f,null)
B.bJ=new A.O(B.w,null,null,null,B.f,"The next text is missing.")
B.d9=new A.T(25,"pictureTooLarge")
B.bK=new A.O(B.d9,null,null,null,B.f,null)
B.az=new A.T(26,"pageUnchangeable")
B.bL=new A.O(B.az,null,null,null,B.f,"It has too much text to look through.")
B.cX=new A.T(11,"noMemory")
B.ak=new A.O(B.cX,null,null,null,B.f,null)
B.dC=new A.T(8,"notWritten")
B.H=new A.O(B.dC,null,null,null,B.f,null)
B.bM=new A.O(B.w,null,null,null,B.f,"The comment has no place on the page.")
B.bN=new A.O(B.w,null,null,null,B.f,"The comment has no size on the page.")
B.ds=new A.T(43,"notAllowed")
B.aN=new A.O(B.ds,null,null,null,B.f,null)
B.dg=new A.T(32,"commentTextFailed")
B.bO=new A.O(B.dg,null,null,null,B.f,null)
B.dB=new A.T(7,"pageWithoutSize")
B.bP=new A.O(B.dB,null,null,null,B.f,null)
B.dl=new A.T(37,"formPagesFixed")
B.al=new A.O(B.dl,null,null,null,B.f,null)
B.cZ=new A.T(13,"formNotFillable")
B.bQ=new A.O(B.cZ,null,null,null,B.f,null)
B.bR=new A.O(B.w,null,null,null,B.f,"A field to fill in is not in this PDF.")
B.C=new A.O(B.az,null,null,null,B.f,null)
B.d_=new A.T(14,"noFields")
B.bS=new A.O(B.d_,null,null,null,B.f,null)
B.am=new A.O(B.w,null,null,null,B.f,"The picture is not valid.")
B.df=new A.T(31,"commentTextLocked")
B.bT=new A.O(B.df,null,null,null,B.f,null)
B.bU=new A.O(B.w,null,null,null,B.f,"The picture has no size on the page.")
B.dD=new A.T(9,"unusualLock")
B.bV=new A.O(B.dD,null,null,null,B.f,null)
B.db=new A.T(28,"noCommentsInForm")
B.bW=new A.O(B.db,null,null,null,B.f,null)
B.dk=new A.T(36,"pageNotCopied")
B.aO=new A.O(B.dk,null,null,null,B.f,null)
B.dc=new A.T(29,"commentMissing")
B.a9=new A.O(B.dc,null,null,null,B.f,null)
B.ba=new A.T(4,"unknownProtection")
B.bX=new A.O(B.ba,null,null,null,B.f,null)
B.aP=new A.O(B.w,null,null,null,B.f,"There is no such text or picture.")
B.dj=new A.T(35,"noPages")
B.bY=new A.O(B.dj,null,null,null,B.f,null)
B.du=new A.T(45,"limitsWouldGetLost")
B.bZ=new A.O(B.du,null,null,null,B.f,null)
B.c_=new A.O(B.w,null,null,null,B.f,"Could not make a new PDF.")
B.c0=new A.O(B.w,null,null,null,B.f,"The page size is not valid.")
B.dt=new A.T(44,"limits")
B.c1=new A.O(B.dt,null,null,null,B.f,null)
B.cY=new A.T(12,"formNotOpened")
B.W=new A.O(B.cY,null,null,null,B.f,null)
B.c2=new A.c6("Invalid Huffman code length",null,null)
B.c3=new A.c6("Incomplete Huffman table",null,null)
B.c4=new A.c6("Oversubscribed Huffman table",null,null)
B.K=new A.aV(0,"uint1")
B.L=new A.aV(1,"uint2")
B.M=new A.aV(10,"float32")
B.N=new A.aV(11,"float64")
B.O=new A.aV(2,"uint4")
B.q=new A.aV(3,"uint8")
B.X=new A.aV(4,"uint16")
B.Y=new A.aV(5,"uint32")
B.Z=new A.aV(6,"int8")
B.a_=new A.aV(7,"int16")
B.a0=new A.aV(8,"int32")
B.P=new A.aV(9,"float16")
B.c5=new A.ja(2,"sequence")
B.d=new A.cD(0,"none")
B.k=new A.cD(2,"ascii")
B.i=new A.cD(3,"short")
B.m=new A.cD(4,"long")
B.u=new A.cD(5,"rational")
B.Q=new A.cD(7,"undefined")
B.an=new A.hL(0,"yuv444")
B.c9=new A.hL(1,"yuv420")
B.ca=new A.hO(!1)
B.cb=s([0,0],t.u)
B.cc=s([0,0,0,0],t.u)
B.cd=s([0,0,0,0],t.t)
B.aQ=s([16777216,65536,256,1],t.t)
B.ce=s([16,8,0],t.t)
B.cf=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.aR=s([252,243,207,63],t.t)
B.cg=s(["0.001","0","0","0.001","0","0"],t.s)
B.aS=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.ch=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.ci=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.aT=s([63,207,243,252],t.t)
B.cj=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.aa=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.ck=s([8,16],t.t)
B.cl=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.aU=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.cm=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.aV=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.D=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.a1=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.cn=s(["Font"],t.s)
B.aW=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.co=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.p=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.ao=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.aX=s([1,0,0,1,0,0],t.u)
B.aY=s([254,253,251,247,239,223,191,127],t.t)
B.cp=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.cq=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.aZ=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.b_=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.cr=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.aq=s([],t.k5)
B.cu=s([],t.ke)
B.I=s([],t.aX)
B.a3=s([],t.A)
B.cs=s([],t.u)
B.as=s([],t.t)
B.ap=s([],t.dM)
B.a2=s([],t.J)
B.ct=s([],t.ip)
B.ar=s([],t.kd)
B.cv=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.cw=s([0,0,0,0,0,0],t.u)
B.cx=s(["/Page","/Pages"],t.s)
B.y=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.b0=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.b1=s([-1,1],t.t)
B.b2=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.cy=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.at=s(["plain","serif","fixed"],t.s)
B.cz=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.cA=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.b3=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.b4=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.l=new A.bU([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.au=new A.bU([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.E={}
B.z=new A.aw(B.E,[],t.jC)
B.cB=new A.aw(B.E,[],A.aR("aw<n,+(c,c)>"))
B.cC=new A.aw(B.E,[],A.aR("aw<c,j<ay>>"))
B.b5=new A.aw(B.E,[],A.aR("aw<c,c>"))
B.cE=new A.aw(B.E,[],A.aR("aw<c,+dictionary,jpeg(A<n,p?>,X)>"))
B.cF=new A.aw(B.E,[],A.aR("aw<c,+height,width(d,d)>"))
B.cD=new A.aw(B.E,[],A.aR("aw<p?,p?>"))
B.cN={high:0,medium:1,low:2}
B.dJ=new A.dC(200,85)
B.dI=new A.dC(150,75)
B.dH=new A.dC(100,60)
B.cG=new A.aw(B.cN,[B.dJ,B.dI,B.dH],A.aR("aw<n,+dots,jpeg(c,c)>"))
B.cK={canEdit:0,isScan:1,lines:2,pictures:3}
B.ab=new A.aw(B.cK,[!1,!1,B.ap,B.ap],t.jC)
B.cH=new A.bU([B.K,1,B.L,3,B.O,15,B.q,255,B.X,65535,B.Y,4294967295,B.Z,127,B.a_,32767,B.a0,2147483647,B.P,1,B.M,1,B.N,1],t.aD)
B.cI=new A.bU([B.K,1,B.L,1,B.O,1,B.q,1,B.X,2,B.Y,4,B.Z,1,B.a_,2,B.a0,4,B.P,2,B.M,4,B.N,8],t.aD)
B.ac=new A.cK(0,"number")
B.J=new A.cK(1,"name")
B.ay=new A.cK(2,"string")
B.ad=new A.cK(3,"list")
B.b6=new A.cK(4,"dictionary")
B.b7=new A.cK(5,"other")
B.d0=new A.T(15,"fieldNotFillable")
B.d1=new A.T(16,"fieldReadOnly")
B.b8=new A.T(17,"fieldUnchangeable")
B.d2=new A.T(18,"choiceStays")
B.b9=new A.T(19,"letters")
B.d3=new A.T(2,"needsPassword")
B.d4=new A.T(20,"choiceLetters")
B.d5=new A.T(21,"tooManyLetters")
B.d6=new A.T(22,"textTooLong")
B.d7=new A.T(23,"stampHidden")
B.dd=new A.T(3,"wrongPassword")
B.dm=new A.T(38,"deleteDamagedPageToo")
B.dn=new A.T(39,"pagesFixedByDamage")
B.dq=new A.T(41,"cropTooSmall")
B.dz=new A.T(5,"notPdf")
B.dA=new A.T(6,"pageDamaged")
B.bc=new A.v(0,0)
B.bd=new A.v(0,!1)
B.dE=new A.v(11,11)
B.dF=new A.v(5,15)
B.dG=new A.v(8,15)
B.cR={ActualText:0,Alt:1,E:2,T:3}
B.be=new A.aT(B.cR,4,t.O)
B.cT={true:0,false:1,null:2}
B.dK=new A.aT(B.cT,3,t.O)
B.cL={"/Form":0,"/Type3":1}
B.dL=new A.aT(B.cL,2,t.O)
B.dM=new A.bi([1,3],t.e)
B.bf=new A.bi([B.P,B.M,B.N],A.aR("bi<aV>"))
B.cM={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.dN=new A.aT(B.cM,8,t.O)
B.cO={readPageItems:0,drawWithout:1,editPages:2}
B.dO=new A.aT(B.cO,3,t.O)
B.dP=new A.bi([3,4,5,6,7,8,11,13,14,17,18,28],t.e)
B.dQ=new A.bi([null,"1"],A.aR("bi<n?>"))
B.dR=new A.bi([40,41,47,60,62,91,93],t.e)
B.bg=new A.bi([3,7],t.e)
B.cP={"/ActualText":0,"/Alt":1,"/E":2}
B.bh=new A.aT(B.cP,3,t.O)
B.R=new A.aT(B.E,0,A.aR("aT<c>"))
B.cU={"/Sig":0,"/DocTimeStamp":1}
B.dS=new A.aT(B.cU,2,t.O)
B.cS={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.dT=new A.aT(B.cS,8,t.O)
B.cQ={q:0,Q:1,BT:2,ET:3,Tz:4,Tf:5,BMC:6,BDC:7,EMC:8,Td:9,TD:10,Tm:11,"T*":12,Tj:13,TJ:14,"'":15,'"':16,BI:17,Do:18}
B.dU=new A.aT(B.cQ,19,t.O)
B.dV=A.bR("er")
B.dW=A.bR("rV")
B.dX=A.bR("j7")
B.dY=A.bR("j8")
B.dZ=A.bR("jg")
B.e_=A.bR("jh")
B.e0=A.bR("ji")
B.e1=A.bR("p")
B.e2=A.bR("kd")
B.e3=A.bR("e6")
B.e4=A.bR("ke")
B.e5=A.bR("X")
B.e6=new A.ac("A description is in another object.")
B.e7=new A.ac("Lists are too deep.")
B.e8=new A.ac("It is too large.")
B.e9=new A.ac("It has too many letters.")
B.ea=new A.ac("This is not base 85.")
B.bi=new A.ac("A picture has no end.")
B.eb=new A.ac("The last letters are missing.")
B.ec=new A.ac("Its lists are too long.")
B.ed=new A.ac("It is in another file.")
B.ee=new A.ac("It has too many links.")
B.ef=new A.ac("This is not a stream.")
B.eg=new A.ac("It is damaged.")
B.eh=new A.ac("It has too many instructions.")
B.bj=new A.ac("A string has no end.")
B.ei=new A.ac("A list has a wrong bracket.")
B.ej=new A.ac("A list has no end.")
B.ek=new A.ac("Marks are too deep.")
B.el=new A.ac("A part is missing.")
B.em=new A.ac("This is not a hex digit.")
B.en=new A.ac("It is packed like a picture.")
B.eo=new A.ac("Too much is in front of an instruction.")
B.ae=new A.e9(0,"none")
B.ep=new A.e9(1,"partial")
B.eq=new A.e9(2,"full")
B.a5=new A.e9(3,"finish")
B.af=new A.fU(0,"seen")
B.a6=new A.fU(1,"unseen")
B.er=new A.fU(2,"outline")
B.es=new A.mk(null)
B.et=new A.mm(null)})();(function staticFields(){$.lf=null
$.bo=A.b([],A.aR("y<p>"))
$.uK=null
$.jL=0
$.t6=A.Ah()
$.ub=null
$.ua=null
$.wn=null
$.wb=null
$.wJ=null
$.pX=null
$.qK=null
$.tI=null
$.lv=A.b([],A.aR("y<j<p>?>"))
$.ei=null
$.h3=null
$.h4=null
$.tq=!1
$.ap=B.G
$.cy=A.ta()
$.w5=null
$.tk=null
$.aG=null
$.uh=A.ta()
$.nJ=null
$.os=null
$.nR=null
$.vR=A.x(t.N,t.y)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"Cm","wQ",()=>A.qx("_$dart_dartClosure"))
s($,"Cl","iK",()=>A.qx("_$dart_dartClosure_dartJSInterop"))
s($,"CH","dM",()=>A.y7(0))
s($,"D_","xd",()=>A.b([new J.hJ()],A.aR("y<ff>")))
s($,"Cw","wW",()=>A.ci(A.kc({
toString:function(){return"$receiver$"}})))
s($,"Cx","wX",()=>A.ci(A.kc({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"Cy","wY",()=>A.ci(A.kc(null)))
s($,"Cz","wZ",()=>A.ci(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"CC","x1",()=>A.ci(A.kc(void 0)))
s($,"CD","x2",()=>A.ci(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"CB","x0",()=>A.ci(A.v3(null)))
s($,"CA","x_",()=>A.ci(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"CF","x4",()=>A.ci(A.v3(void 0)))
s($,"CE","x3",()=>A.ci(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"CG","tT",()=>A.yv())
s($,"CX","iL",()=>A.hb(B.e1))
s($,"Cu","tS",()=>{A.yd()
return $.jL})
s($,"Cs","wV",()=>{var r=new A.le(new DataView(new ArrayBuffer(A.zr(8))))
r.hc()
return r})
s($,"Cn","wR",()=>A.xz(B.t.gH(A.hS(A.b([1],t.t))),0,null).getInt8(0)===1?B.ah:B.T)
s($,"CO","tW",()=>A.f8(B.cf))
s($,"CN","rK",()=>A.f8(B.ao))
s($,"CM","x7",()=>A.f8(B.ci))
s($,"CL","tV",()=>A.f8(B.b0))
s($,"CI","tU",()=>A.f8(B.cm))
s($,"CP","tX",()=>A.f8(B.co))
s($,"CK","x6",()=>A.hS(B.ch))
s($,"CJ","x5",()=>A.hS(B.cl))
s($,"CU","rL",()=>A.hS(B.cp))
s($,"CS","tY",()=>A.hS(B.cq))
s($,"CT","xa",()=>A.th($.rL(),$.tW(),257,286,15))
s($,"CR","x9",()=>A.th($.tY(),$.rK(),0,30,15))
s($,"CQ","x8",()=>A.th(null,$.x7(),0,19,7))
s($,"Cp","wT",()=>A.rY(B.cA,!1))
s($,"Co","wS",()=>A.rY(B.cv,!1))
s($,"CZ","xc",()=>A.uu(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"D3","xg",()=>{var r=null,q="ISOSpeed"
return A.ah([11,A.o("ProcessingSoftware",B.k,r),254,A.o("SubfileType",B.m,1),255,A.o("OldSubfileType",B.m,1),256,A.o("ImageWidth",B.m,1),257,A.o("ImageLength",B.m,1),258,A.o("BitsPerSample",B.i,1),259,A.o("Compression",B.i,1),262,A.o("PhotometricInterpretation",B.i,1),263,A.o("Thresholding",B.i,1),264,A.o("CellWidth",B.i,1),265,A.o("CellLength",B.i,1),266,A.o("FillOrder",B.i,1),269,A.o("DocumentName",B.k,r),270,A.o("ImageDescription",B.k,r),271,A.o("Make",B.k,r),272,A.o("Model",B.k,r),273,A.o("StripOffsets",B.m,r),274,A.o("Orientation",B.i,1),277,A.o("SamplesPerPixel",B.i,1),278,A.o("RowsPerStrip",B.m,1),279,A.o("StripByteCounts",B.m,1),280,A.o("MinSampleValue",B.i,1),281,A.o("MaxSampleValue",B.i,1),282,A.o("XResolution",B.u,1),283,A.o("YResolution",B.u,1),284,A.o("PlanarConfiguration",B.i,1),285,A.o("PageName",B.k,r),286,A.o("XPosition",B.u,1),287,A.o("YPosition",B.u,1),290,A.o("GrayResponseUnit",B.i,1),291,A.o("GrayResponseCurve",B.d,r),292,A.o("T4Options",B.d,r),293,A.o("T6Options",B.d,r),296,A.o("ResolutionUnit",B.i,1),297,A.o("PageNumber",B.i,2),300,A.o("ColorResponseUnit",B.d,r),301,A.o("TransferFunction",B.i,768),305,A.o("Software",B.k,r),306,A.o("DateTime",B.k,r),315,A.o("Artist",B.k,r),316,A.o("HostComputer",B.k,r),317,A.o("Predictor",B.i,1),318,A.o("WhitePoint",B.u,2),319,A.o("PrimaryChromaticities",B.u,6),320,A.o("ColorMap",B.i,r),321,A.o("HalftoneHints",B.i,2),322,A.o("TileWidth",B.m,1),323,A.o("TileLength",B.m,1),324,A.o("TileOffsets",B.m,r),325,A.o("TileByteCounts",B.m,r),326,A.o("BadFaxLines",B.d,r),327,A.o("CleanFaxData",B.d,r),328,A.o("ConsecutiveBadFaxLines",B.d,r),332,A.o("InkSet",B.d,r),333,A.o("InkNames",B.d,r),334,A.o("NumberofInks",B.d,r),336,A.o("DotRange",B.d,r),337,A.o("TargetPrinter",B.k,r),338,A.o("ExtraSamples",B.i,r),339,A.o("SampleFormat",B.i,1),340,A.o("SMinSampleValue",B.d,r),341,A.o("SMaxSampleValue",B.d,r),342,A.o("TransferRange",B.d,r),343,A.o("ClipPath",B.d,r),512,A.o("JPEGProc",B.d,r),513,A.o("JPEGInterchangeFormat",B.d,r),514,A.o("JPEGInterchangeFormatLength",B.d,r),529,A.o("YCbCrCoefficients",B.u,3),530,A.o("YCbCrSubSampling",B.i,1),531,A.o("YCbCrPositioning",B.i,1),532,A.o("ReferenceBlackWhite",B.u,6),700,A.o("ApplicationNotes",B.i,1),18246,A.o("Rating",B.i,1),33421,A.o("CFARepeatPatternDim",B.d,r),33422,A.o("CFAPattern",B.d,r),33423,A.o("BatteryLevel",B.d,r),33432,A.o("Copyright",B.k,r),33434,A.o("ExposureTime",B.u,1),33437,A.o("FNumber",B.u,r),33723,A.o("IPTC-NAA",B.m,1),34665,A.o("ExifOffset",B.d,r),34675,A.o("InterColorProfile",B.d,r),34850,A.o("ExposureProgram",B.i,1),34852,A.o("SpectralSensitivity",B.k,r),34853,A.o("GPSOffset",B.d,r),34855,A.o(q,B.m,1),34856,A.o("OECF",B.d,r),34864,A.o("SensitivityType",B.i,1),34866,A.o("RecommendedExposureIndex",B.m,1),34867,A.o(q,B.m,1),36864,A.o("ExifVersion",B.Q,r),36867,A.o("DateTimeOriginal",B.k,r),36868,A.o("DateTimeDigitized",B.k,r),36880,A.o("OffsetTime",B.k,r),36881,A.o("OffsetTimeOriginal",B.k,r),36882,A.o("OffsetTimeDigitized",B.k,r),37121,A.o("ComponentsConfiguration",B.Q,r),37122,A.o("CompressedBitsPerPixel",B.d,r),37377,A.o("ShutterSpeedValue",B.d,r),37378,A.o("ApertureValue",B.d,r),37379,A.o("BrightnessValue",B.d,r),37380,A.o("ExposureBiasValue",B.d,r),37381,A.o("MaxApertureValue",B.d,r),37382,A.o("SubjectDistance",B.d,r),37383,A.o("MeteringMode",B.d,r),37384,A.o("LightSource",B.d,r),37385,A.o("Flash",B.d,r),37386,A.o("FocalLength",B.d,r),37396,A.o("SubjectArea",B.d,r),37500,A.o("MakerNote",B.Q,r),37510,A.o("UserComment",B.Q,r),37520,A.o("SubSecTime",B.d,r),37521,A.o("SubSecTimeOriginal",B.d,r),37522,A.o("SubSecTimeDigitized",B.d,r),40091,A.o("XPTitle",B.d,r),40092,A.o("XPComment",B.d,r),40093,A.o("XPAuthor",B.d,r),40094,A.o("XPKeywords",B.d,r),40095,A.o("XPSubject",B.d,r),40960,A.o("FlashPixVersion",B.d,r),40961,A.o("ColorSpace",B.i,1),40962,A.o("ExifImageWidth",B.i,1),40963,A.o("ExifImageLength",B.i,1),40964,A.o("RelatedSoundFile",B.d,r),40965,A.o("InteroperabilityOffset",B.d,r),41483,A.o("FlashEnergy",B.d,r),41484,A.o("SpatialFrequencyResponse",B.d,r),41486,A.o("FocalPlaneXResolution",B.d,r),41487,A.o("FocalPlaneYResolution",B.d,r),41488,A.o("FocalPlaneResolutionUnit",B.d,r),41492,A.o("SubjectLocation",B.d,r),41493,A.o("ExposureIndex",B.d,r),41495,A.o("SensingMethod",B.d,r),41728,A.o("FileSource",B.d,r),41729,A.o("SceneType",B.d,r),41730,A.o("CVAPattern",B.d,r),41985,A.o("CustomRendered",B.d,r),41986,A.o("ExposureMode",B.d,r),41987,A.o("WhiteBalance",B.d,r),41988,A.o("DigitalZoomRatio",B.d,r),41989,A.o("FocalLengthIn35mmFilm",B.d,r),41990,A.o("SceneCaptureType",B.d,r),41991,A.o("GainControl",B.d,r),41992,A.o("Contrast",B.d,r),41993,A.o("Saturation",B.d,r),41994,A.o("Sharpness",B.d,r),41995,A.o("DeviceSettingDescription",B.d,r),41996,A.o("SubjectDistanceRange",B.d,r),42016,A.o("ImageUniqueID",B.d,r),42032,A.o("CameraOwnerName",B.k,r),42033,A.o("BodySerialNumber",B.k,r),42034,A.o("LensSpecification",B.d,r),42035,A.o("LensMake",B.k,r),42036,A.o("LensModel",B.k,r),42037,A.o("LensSerialNumber",B.k,r),42240,A.o("Gamma",B.u,1),50341,A.o("PrintIM",B.d,r),59932,A.o("Padding",B.d,r),59933,A.o("OffsetSchema",B.d,r),65e3,A.o("OwnerName",B.k,r),65001,A.o("SerialNumber",B.k,r)],t.S,A.aR("hs"))})
s($,"CV","tZ",()=>A.y2(1))
s($,"CW","xb",()=>A.ys(B.B.gH($.tZ()),0,null))
s($,"Cj","rJ",()=>new A.iS().$0())
s($,"Ck","wP",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aR("y<e6>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.rJ(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.xw((A.u8(k)<<24|k<<16|k<<8|A.u8(k)^k)>>>0,m))}j.push(A.uu(p))}return j})
s($,"D0","xe",()=>A.ae("wingding|webding|dingbat|icons|awesome|marlett",!0,!1,!1))
s($,"CY","u_",()=>A.ae("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$",!0,!1,!1))
s($,"Cr","wU",()=>$.wV())
s($,"D1","xf",()=>A.ae("[\\p{L}\\p{N}\\p{M}]",!0,!1,!0))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.cI,ArrayBuffer:A.e_,ArrayBufferView:A.f4,DataView:A.eZ,Float32Array:A.f_,Float64Array:A.f0,Int16Array:A.f1,Int32Array:A.f2,Int8Array:A.f3,Uint16Array:A.f5,Uint32Array:A.f6,Uint8ClampedArray:A.f7,CanvasPixelArray:A.f7,Uint8Array:A.dd})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aP.$nativeSuperclassTag="ArrayBufferView"
A.fv.$nativeSuperclassTag="ArrayBufferView"
A.fw.$nativeSuperclassTag="ArrayBufferView"
A.cJ.$nativeSuperclassTag="ArrayBufferView"
A.fx.$nativeSuperclassTag="ArrayBufferView"
A.fy.$nativeSuperclassTag="ArrayBufferView"
A.bl.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.qX
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()