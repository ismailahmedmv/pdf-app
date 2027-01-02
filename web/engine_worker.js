// Built by tool/build_engine_worker.dart. Source 7e7dfecf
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
if(a[b]!==s){A.Ee(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.va(b)
return new s(c,this)}:function(){if(s===null)s=A.va(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.va(a).prototype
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
vo(a,b,c,d){return{i:a,p:b,e:c,x:d}},
rM(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.vh==null){A.DE()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.wC("Return interceptor for "+A.O(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.lT
if(o==null)o=$.lT=A.rL(n)
p=q[o]}if(p!=null)return p
p=A.DM(a)
if(p!=null)return p
if(typeof a=="function")return B.cn
s=Object.getPrototypeOf(a)
if(s==null)return B.bq
if(s===Object.prototype)return B.bq
if(typeof q=="function"){o=$.lT
if(o==null)o=$.lT=A.rL(n)
Object.defineProperty(q,o,{value:B.aJ,enumerable:false,writable:true,configurable:true})
return B.aJ}return B.aJ},
vY(a,b){if(a<0||a>4294967295)throw A.f(A.au(a,0,4294967295,"length",null))
return J.zB(new Array(a),b)},
jL(a,b){if(a<0)throw A.f(A.bb("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("B<0>"))},
jK(a,b){if(a<0)throw A.f(A.bb("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("B<0>"))},
zB(a,b){var s=A.b(a,b.i("B<0>"))
s.$flags=1
return s},
zC(a,b){var s=t.bP
return J.vG(s.a(a),s.a(b))},
vZ(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
w_(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.vZ(r))break;++b}return b},
zD(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.vZ(q))break}return b},
d9(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.e8.prototype
return J.ff.prototype}if(typeof a=="string")return J.cR.prototype
if(a==null)return J.fe.prototype
if(typeof a=="boolean")return J.i1.prototype
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ck.prototype
if(typeof a=="symbol")return J.ea.prototype
if(typeof a=="bigint")return J.e9.prototype
return a}if(a instanceof A.p)return a
return J.rM(a)},
x(a){if(typeof a=="string")return J.cR.prototype
if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ck.prototype
if(typeof a=="symbol")return J.ea.prototype
if(typeof a=="bigint")return J.e9.prototype
return a}if(a instanceof A.p)return a
return J.rM(a)},
a7(a){if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ck.prototype
if(typeof a=="symbol")return J.ea.prototype
if(typeof a=="bigint")return J.e9.prototype
return a}if(a instanceof A.p)return a
return J.rM(a)},
Dx(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.e8.prototype
return J.ff.prototype}if(a==null)return a
if(!(a instanceof A.p))return J.ct.prototype
return a},
vf(a){if(typeof a=="number")return J.dj.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.ct.prototype
return a},
Dy(a){if(typeof a=="number")return J.dj.prototype
if(typeof a=="string")return J.cR.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.ct.prototype
return a},
Dz(a){if(typeof a=="string")return J.cR.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.ct.prototype
return a},
cF(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.ck.prototype
if(typeof a=="symbol")return J.ea.prototype
if(typeof a=="bigint")return J.e9.prototype
return a}if(a instanceof A.p)return a
return J.rM(a)},
D(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.d9(a).V(a,b)},
eG(a){if(typeof a=="number")return-a
return J.Dx(a).hd(a)},
a_(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.DJ(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.x(a).h(a,b)},
cG(a,b,c){return J.a7(a).l(a,b,c)},
aU(a,b){return J.a7(a).p(a,b)},
z3(a,b){return J.a7(a).A(a,b)},
ue(a,b){return J.Dz(a).cF(a,b)},
ba(a,b){return J.a7(a).J(a,b)},
jc(a){return J.cF(a).fn(a)},
vB(a,b,c){return J.cF(a).cH(a,b,c)},
z4(a){return J.cF(a).fp(a)},
z5(a,b,c){return J.cF(a).cI(a,b,c)},
vC(a){return J.cF(a).fq(a)},
z6(a,b,c){return J.cF(a).fs(a,b,c)},
vD(a){return J.cF(a).ft(a)},
uf(a,b,c){return J.cF(a).cJ(a,b,c)},
bO(a){return J.cF(a).fu(a)},
bP(a,b,c){return J.cF(a).cK(a,b,c)},
vE(a,b){return J.a7(a).cL(a,b)},
vF(a){return J.vf(a).aX(a)},
vG(a,b){return J.Dy(a).a9(a,b)},
ug(a,b){return J.x(a).v(a,b)},
jd(a,b){return J.a7(a).a7(a,b)},
hv(a,b){return J.a7(a).Z(a,b)},
uh(a,b,c){return J.a7(a).cM(a,b,c)},
vH(a){return J.vf(a).bm(a)},
ui(a,b,c,d){return J.a7(a).bI(a,b,c,d)},
vI(a,b){return J.a7(a).a5(a,b)},
z7(a){return J.x(a).gaY(a)},
dc(a){return J.a7(a).gD(a)},
bq(a){return J.d9(a).gI(a)},
eH(a){return J.x(a).gL(a)},
eI(a){return J.x(a).ga3(a)},
t(a){return J.a7(a).gq(a)},
uj(a){return J.a7(a).gG(a)},
a8(a){return J.x(a).gm(a)},
z8(a){return J.a7(a).gh1(a)},
z9(a){return J.d9(a).gaq(a)},
za(a,b,c){return J.a7(a).bL(a,b,c)},
hw(a,b,c){return J.a7(a).aQ(a,b,c)},
vJ(a,b){return J.a7(a).W(a,b)},
zb(a,b){return J.x(a).sm(a,b)},
zc(a,b,c,d,e){return J.a7(a).al(a,b,c,d,e)},
dZ(a,b){return J.a7(a).aw(a,b)},
vK(a,b){return J.a7(a).a1(a,b)},
zd(a,b,c){return J.a7(a).ah(a,b,c)},
ze(a,b){return J.a7(a).d0(a,b)},
cH(a){return J.vf(a).B(a)},
cI(a){return J.d9(a).C(a)},
uk(a,b){return J.a7(a).br(a,b)},
i_:function i_(){},
i1:function i1(){},
fe:function fe(){},
fg:function fg(){},
cT:function cT(){},
ij:function ij(){},
ct:function ct(){},
ck:function ck(){},
e9:function e9(){},
ea:function ea(){},
B:function B(a){this.$ti=a},
i0:function i0(){},
jM:function jM(a){this.$ti=a},
de:function de(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dj:function dj(){},
e8:function e8(){},
ff:function ff(){},
cR:function cR(){}},A={us:function us(){},
e2(a,b,c){if(t.gt.b(a))return new A.fJ(a,b.i("@<0>").O(c).i("fJ<1,2>"))
return new A.df(a,b.i("@<0>").O(c).i("df<1,2>"))},
w1(a){return new A.cS("Field '"+a+"' has been assigned during initialization.")},
jP(a){return new A.cS("Field '"+a+"' has not been initialized.")},
zF(a){return new A.cS("Field '"+a+"' has already been initialized.")},
cq(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
kj(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
eA(a,b,c){return a},
vk(a){var s,r
for(s=$.bD.length,r=0;r<s;++r)if(a===$.bD[r])return!0
return!1},
aG(a,b,c,d){A.aH(b,"start")
if(c!=null){A.aH(c,"end")
if(b>c)A.r(A.au(b,0,c,"start",null))}return new A.bA(a,b,c,d.i("bA<0>"))},
ia(a,b,c,d){if(t.gt.b(a))return new A.ce(a,b,c.i("@<0>").O(d).i("ce<1,2>"))
return new A.bR(a,b,c.i("@<0>").O(d).i("bR<1,2>"))},
uC(a,b,c){var s="takeCount"
A.e0(b,s,t.S)
A.aH(b,s)
if(t.gt.b(a))return new A.f2(a,b,c.i("f2<0>"))
return new A.dF(a,b,c.i("dF<0>"))},
wy(a,b,c){var s="count"
if(t.gt.b(a)){A.e0(b,s,t.S)
A.aH(b,s)
return new A.e6(a,b,c.i("e6<0>"))}A.e0(b,s,t.S)
A.aH(b,s)
return new A.cp(a,b,c.i("cp<0>"))},
Y(a,b,c){return new A.e5(a,b,c.i("e5<0>"))},
F(){return new A.dE("No element")},
zy(){return new A.dE("Too many elements")},
vX(){return new A.dE("Too few elements")},
iq(a,b,c,d,e){if(c-b<=32)A.A7(a,b,c,d,e)
else A.A6(a,b,c,d,e)},
A7(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.x(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.ak()
o=o>0}else o=!1
if(!o)break
n=p-1
r.l(a,p,r.h(a,n))
p=n}r.l(a,p,q)}},
A6(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.b.a4(a5-a4+1,6),i=a4+j,h=a5-j,g=B.b.a4(a4+a5,2),f=g-j,e=g+j,d=J.x(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
if(typeof a2!=="number")return a2.ak()
if(a2>0){s=b
b=c
c=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.ak()
if(a2>0){s=a1
a1=a0
a0=s}a2=a6.$2(c,a)
if(typeof a2!=="number")return a2.ak()
if(a2>0){s=a
a=c
c=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.ak()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(c,a0)
if(typeof a2!=="number")return a2.ak()
if(a2>0){s=a0
a0=c
c=s}a2=a6.$2(a,a0)
if(typeof a2!=="number")return a2.ak()
if(a2>0){s=a0
a0=a
a=s}a2=a6.$2(b,a1)
if(typeof a2!=="number")return a2.ak()
if(a2>0){s=a1
a1=b
b=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.ak()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.ak()
if(a2>0){s=a1
a1=a0
a0=s}d.l(a3,i,c)
d.l(a3,g,a)
d.l(a3,h,a1)
d.l(a3,f,d.h(a3,a4))
d.l(a3,e,d.h(a3,a5))
r=a4+1
q=a5-1
p=J.D(a6.$2(b,a0),0)
if(p)for(o=r;o<=q;++o){n=d.h(a3,o)
m=a6.$2(n,b)
if(m===0)continue
if(m<0){if(o!==r){d.l(a3,o,d.h(a3,r))
d.l(a3,r,n)}++r}else for(;;){m=a6.$2(d.h(a3,q),b)
if(m>0){--q
continue}else{l=q-1
if(m<0){d.l(a3,o,d.h(a3,r))
k=r+1
d.l(a3,r,d.h(a3,q))
d.l(a3,q,n)
q=l
r=k
break}else{d.l(a3,o,d.h(a3,q))
d.l(a3,q,n)
q=l
break}}}}else for(o=r;o<=q;++o){n=d.h(a3,o)
if(a6.$2(n,b)<0){if(o!==r){d.l(a3,o,d.h(a3,r))
d.l(a3,r,n)}++r}else if(a6.$2(n,a0)>0)for(;;)if(a6.$2(d.h(a3,q),a0)>0){--q
if(q<o)break
continue}else{l=q-1
if(a6.$2(d.h(a3,q),b)<0){d.l(a3,o,d.h(a3,r))
k=r+1
d.l(a3,r,d.h(a3,q))
d.l(a3,q,n)
r=k}else{d.l(a3,o,d.h(a3,q))
d.l(a3,q,n)}q=l
break}}a2=r-1
d.l(a3,a4,d.h(a3,a2))
d.l(a3,a2,b)
a2=q+1
d.l(a3,a5,d.h(a3,a2))
d.l(a3,a2,a0)
A.iq(a3,a4,r-2,a6,a7)
A.iq(a3,q+2,a5,a6,a7)
if(p)return
if(r<i&&q>h){while(J.D(a6.$2(d.h(a3,r),b),0))++r
while(J.D(a6.$2(d.h(a3,q),a0),0))--q
for(o=r;o<=q;++o){n=d.h(a3,o)
if(a6.$2(n,b)===0){if(o!==r){d.l(a3,o,d.h(a3,r))
d.l(a3,r,n)}++r}else if(a6.$2(n,a0)===0)for(;;)if(a6.$2(d.h(a3,q),a0)===0){--q
if(q<o)break
continue}else{l=q-1
if(a6.$2(d.h(a3,q),b)<0){d.l(a3,o,d.h(a3,r))
k=r+1
d.l(a3,r,d.h(a3,q))
d.l(a3,q,n)
r=k}else{d.l(a3,o,d.h(a3,q))
d.l(a3,q,n)}q=l
break}}A.iq(a3,r,q,a6,a7)}else A.iq(a3,r,q,a6,a7)},
dI:function dI(a){this.a=0
this.b=a},
d1:function d1(a){this.a=0
this.b=a},
cu:function cu(){},
eN:function eN(a,b){this.a=a
this.$ti=b},
df:function df(a,b){this.a=a
this.$ti=b},
fJ:function fJ(a,b){this.a=a
this.$ti=b},
fI:function fI(){},
lt:function lt(a,b){this.a=a
this.b=b},
cc:function cc(a,b){this.a=a
this.$ti=b},
c1:function c1(a,b){this.a=a
this.$ti=b},
jl:function jl(a,b){this.a=a
this.b=b},
jk:function jk(a){this.a=a},
cS:function cS(a){this.a=a},
aD:function aD(a){this.a=a},
kf:function kf(){},
J:function J(){},
a0:function a0(){},
bA:function bA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
aA:function aA(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bR:function bR(a,b,c){this.a=a
this.b=b
this.$ti=c},
ce:function ce(a,b,c){this.a=a
this.b=b
this.$ti=c},
dm:function dm(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
T:function T(a,b,c){this.a=a
this.b=b
this.$ti=c},
N:function N(a,b,c){this.a=a
this.b=b
this.$ti=c},
bV:function bV(a,b,c){this.a=a
this.b=b
this.$ti=c},
bu:function bu(a,b,c){this.a=a
this.b=b
this.$ti=c},
f6:function f6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dF:function dF(a,b,c){this.a=a
this.b=b
this.$ti=c},
f2:function f2(a,b,c){this.a=a
this.b=b
this.$ti=c},
fE:function fE(a,b,c){this.a=a
this.b=b
this.$ti=c},
dG:function dG(a,b,c){this.a=a
this.b=b
this.$ti=c},
dH:function dH(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
cp:function cp(a,b,c){this.a=a
this.b=b
this.$ti=c},
e6:function e6(a,b,c){this.a=a
this.b=b
this.$ti=c},
fB:function fB(a,b,c){this.a=a
this.b=b
this.$ti=c},
cf:function cf(a){this.$ti=a},
f3:function f3(a){this.$ti=a},
di:function di(a,b,c){this.a=a
this.b=b
this.$ti=c},
e5:function e5(a,b,c){this.a=a
this.b=b
this.$ti=c},
z:function z(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
aq:function aq(){},
bU:function bU(){},
ei:function ei(){},
b0:function b0(a,b){this.a=a
this.$ti=b},
hm:function hm(){},
up(){throw A.f(A.aM("Cannot modify unmodifiable Map"))},
zp(){throw A.f(A.aM("Cannot modify constant Set"))},
yw(a){var s=A.yv(a)
if(s!=null)return s
return"minified:"+a},
DJ(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
O(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cI(a)
return s},
fw(a){var s,r=$.wk
if(r==null)r=$.wk=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
cZ(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.f(A.au(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
eh(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.h.cl(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
il(a){var s,r,q,p
if(a instanceof A.p)return A.bg(A.ai(a),null)
s=J.d9(a)
if(s===B.cm||s===B.co||t.cx.b(a)){r=B.aL(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.bg(A.ai(a),null)},
wr(a){var s,r,q
if(a==null||typeof a=="number"||A.ew(a))return J.cI(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.bc)return a.C(0)
if(a instanceof A.a3)return a.ff(!0)
s=$.z_()
for(r=0;r<1;++r){q=s[r].jZ(a)
if(q!=null)return q}return"Instance of '"+A.il(a)+"'"},
zW(){return Date.now()},
zY(){var s,r
if($.k9!==0)return
$.k9=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.k9=1e6
$.uz=new A.k8(r)},
wj(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
zZ(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r){q=a[r]
if(!A.d6(q))throw A.f(A.d8(q))
if(q<=65535)B.a.p(p,q)
else if(q<=1114111){B.a.p(p,55296+(B.b.E(q-65536,10)&1023))
B.a.p(p,56320+(q&1023))}else throw A.f(A.d8(q))}return A.wj(p)},
ws(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.d6(q))throw A.f(A.d8(q))
if(q<0)throw A.f(A.d8(q))
if(q>65535)return A.zZ(a)}return A.wj(a)},
A_(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
c6(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.E(s,10)|55296)>>>0,s&1023|56320)}}throw A.f(A.au(a,0,1114111,null,null))},
wu(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.b.ag(h,1000)
g+=B.b.a4(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
by(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
ik(a){return a.c?A.by(a).getUTCFullYear()+0:A.by(a).getFullYear()+0},
wp(a){return a.c?A.by(a).getUTCMonth()+1:A.by(a).getMonth()+1},
wl(a){return a.c?A.by(a).getUTCDate()+0:A.by(a).getDate()+0},
wm(a){return a.c?A.by(a).getUTCHours()+0:A.by(a).getHours()+0},
wo(a){return a.c?A.by(a).getUTCMinutes()+0:A.by(a).getMinutes()+0},
wq(a){return a.c?A.by(a).getUTCSeconds()+0:A.by(a).getSeconds()+0},
wn(a){return a.c?A.by(a).getUTCMilliseconds()+0:A.by(a).getMilliseconds()+0},
zX(a){var s=a.$thrownJsError
if(s==null)return null
return A.dV(s)},
wt(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.aB(a,s)
a.$thrownJsError=s
s.stack=b.C(0)}},
C(a){throw A.f(A.d8(a))},
a(a,b){if(a==null)J.a8(a)
throw A.f(A.j1(a,b))},
j1(a,b){var s,r="index"
if(!A.d6(b))return new A.bQ(!0,b,r,null)
s=A.m(J.a8(a))
if(b<0||b>=s)return A.hW(b,s,a,null,r)
return A.kc(b,r)},
Dm(a,b,c){if(a>c)return A.au(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.au(b,a,c,"end",null)
return new A.bQ(!0,b,"end",null)},
d8(a){return new A.bQ(!0,a,null,null)},
b1(a){return a},
f(a){return A.aB(a,new Error())},
aB(a,b){var s
if(a==null)a=new A.cr()
b.dartException=a
s=A.Eg
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
Eg(){return J.cI(this.dartException)},
r(a,b){throw A.aB(a,b==null?new Error():b)},
l(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.r(A.Bf(a,b,c),s)},
Bf(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.fF("'"+s+"': Cannot "+o+" "+l+k+n)},
y(a){throw A.f(A.ae(a))},
cs(a){var s,r,q,p,o,n
a=A.vs(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.kO(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
kP(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
wB(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
ut(a,b){var s=b==null,r=s?null:b.method
return new A.i3(a,r,s?null:b.receiver)},
ax(a){var s
if(a==null)return new A.jW(a)
if(a instanceof A.f5){s=a.a
return A.db(a,s==null?A.hn(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.db(a,a.dartException)
return A.CY(a)},
db(a,b){if(t.fz.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
CY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.E(r,16)&8191)===10)switch(q){case 438:return A.db(a,A.ut(A.O(s)+" (Error "+q+")",null))
case 445:case 5007:A.O(s)
return A.db(a,new A.fv())}}if(a instanceof TypeError){p=$.yH()
o=$.yI()
n=$.yJ()
m=$.yK()
l=$.yN()
k=$.yO()
j=$.yM()
$.yL()
i=$.yQ()
h=$.yP()
g=p.b9(s)
if(g!=null)return A.db(a,A.ut(A.am(s),g))
else{g=o.b9(s)
if(g!=null){g.method="call"
return A.db(a,A.ut(A.am(s),g))}else if(n.b9(s)!=null||m.b9(s)!=null||l.b9(s)!=null||k.b9(s)!=null||j.b9(s)!=null||m.b9(s)!=null||i.b9(s)!=null||h.b9(s)!=null){A.am(s)
return A.db(a,new A.fv())}}return A.db(a,new A.iv(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.fC()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.db(a,new A.bQ(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.fC()
return a},
dV(a){var s
if(a instanceof A.f5)return a.b
if(a==null)return new A.hg(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.hg(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
hu(a){if(a==null)return J.bq(a)
if(typeof a=="object")return A.fw(a)
return J.bq(a)},
Dg(a){if(typeof a=="number")return B.c.gI(a)
if(a instanceof A.iT)return A.fw(a)
if(a instanceof A.a3)return a.gI(a)
return A.hu(a)},
y0(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.l(0,a[s],a[r])}return b},
Ds(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
BK(a,b,c,d,e,f){t.Z.a(a)
switch(A.m(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.lx("Unsupported number of arguments for wrapped closure"))},
eB(a,b){var s=a.$identity
if(!!s)return s
s=A.Dh(a,b)
a.$identity=s
return s},
Dh(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.BK)},
zn(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.ir().constructor.prototype):Object.create(new A.e1(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.vQ(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.zj(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.vQ(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
zj(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.zg)}throw A.f("Error in functionType of tearoff")},
zk(a,b,c,d){var s=A.vP
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
vQ(a,b,c,d){if(c)return A.zm(a,b,d)
return A.zk(b.length,d,a,b)},
zl(a,b,c,d){var s=A.vP,r=A.zh
switch(b?-1:a){case 0:throw A.f(new A.im("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
zm(a,b,c){var s,r
if($.vN==null)$.vN=A.vM("interceptor")
if($.vO==null)$.vO=A.vM("receiver")
s=b.length
r=A.zl(s,c,a,b)
return r},
va(a){return A.zn(a)},
zg(a,b){return A.hk(v.typeUniverse,A.ai(a.a),b)},
vP(a){return a.a},
zh(a){return a.b},
vM(a){var s,r,q,p=new A.e1("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.bb("Field name "+a+" not found.",null))},
rL(a){return v.getIsolateTag(a)},
F7(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
DM(a){var s,r,q,p,o,n=A.am($.y3.$1(a)),m=$.ra[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.rZ[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.ev($.xS.$2(a,n))
if(q!=null){m=$.ra[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.rZ[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.tj(s)
$.ra[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.rZ[n]=s
return s}if(p==="-"){o=A.tj(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.yl(a,s)
if(p==="*")throw A.f(A.wC(n))
if(v.leafTags[n]===true){o=A.tj(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.yl(a,s)},
yl(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.vo(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
tj(a){return J.vo(a,!1,null,!!a.$ibw)},
DN(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.tj(s)
else return J.vo(s,c,null,null)},
DE(){if(!0===$.vh)return
$.vh=!0
A.DF()},
DF(){var s,r,q,p,o,n,m,l
$.ra=Object.create(null)
$.rZ=Object.create(null)
A.DD()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.yq.$1(o)
if(n!=null){m=A.DN(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
DD(){var s,r,q,p,o,n,m=B.bC()
m=A.ez(B.bD,A.ez(B.bE,A.ez(B.aM,A.ez(B.aM,A.ez(B.bF,A.ez(B.bG,A.ez(B.bH(B.aL),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.y3=new A.rR(p)
$.xS=new A.rS(o)
$.yq=new A.rT(n)},
ez(a,b){return a(b)||b},
Az(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.D(r,b[s]))return!1}return!0},
Dj(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
w0(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.jy("Illegal RegExp pattern ("+String(o)+")",a,null))},
E7(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.dk){s=B.h.az(a,c)
return b.b.test(s)}else return!J.ue(b,B.h.az(a,c)).gL(0)},
vd(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
Eb(a,b,c,d){var s=b.eH(a,d)
if(s==null)return a
return A.Ed(a,s.b.index,s.gbQ(),c)},
vs(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bp(a,b,c){var s
if(typeof b=="string")return A.Ea(a,b,c)
if(b instanceof A.dk){s=b.geU()
s.lastIndex=0
return a.replace(s,A.vd(c))}return A.E9(a,b,c)},
E9(a,b,c){var s,r,q,p
for(s=J.ue(b,a),s=s.gq(s),r=0,q="";s.k();){p=s.gn()
q=q+a.substring(r,p.gd7())+c
r=p.gbQ()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
Ea(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.vs(b),"g"),A.vd(c))},
Ck(a){var s=a.h(0,0)
s.toString
return s},
xJ(a){return a},
E8(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.Ca()
for(s=b.cF(0,a),s=new A.ej(s.a,s.b,s.c),r=t.lu,q=0,p="";s.k();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.O(A.xJ(B.h.be(a,q,m)))+A.O(c.$1(o))
q=m+n[0].length}s=p+A.O(A.xJ(B.h.az(a,q)))
return s.charCodeAt(0)==0?s:s},
Ec(a,b,c,d){return d===0?a.replace(b.b,A.vd(c)):A.Eb(a,b,c,d)},
Ed(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
v:function v(a,b){this.a=a
this.b=b},
fT:function fT(a,b){this.a=a
this.b=b},
fU:function fU(a,b){this.a=a
this.b=b},
d3:function d3(a,b){this.a=a
this.b=b},
dN:function dN(a,b){this.a=a
this.b=b},
cy:function cy(a,b){this.a=a
this.b=b},
eo:function eo(a,b){this.a=a
this.b=b},
fV:function fV(a,b){this.a=a
this.b=b},
fW:function fW(a,b){this.a=a
this.b=b},
dO:function dO(a,b){this.a=a
this.b=b},
fX:function fX(a,b){this.a=a
this.b=b},
ep:function ep(a,b){this.a=a
this.b=b},
fY:function fY(a,b){this.a=a
this.b=b},
bX:function bX(a,b,c){this.a=a
this.b=b
this.c=c},
fZ:function fZ(a,b,c){this.a=a
this.b=b
this.c=c},
dP:function dP(a,b,c){this.a=a
this.b=b
this.c=c},
eq:function eq(a,b,c){this.a=a
this.b=b
this.c=c},
h_:function h_(a,b,c){this.a=a
this.b=b
this.c=c},
cz:function cz(a,b,c){this.a=a
this.b=b
this.c=c},
dQ:function dQ(a,b,c){this.a=a
this.b=b
this.c=c},
dR:function dR(a,b,c){this.a=a
this.b=b
this.c=c},
er:function er(a,b,c){this.a=a
this.b=b
this.c=c},
h0:function h0(a,b,c){this.a=a
this.b=b
this.c=c},
es:function es(a,b,c){this.a=a
this.b=b
this.c=c},
h1:function h1(a,b,c){this.a=a
this.b=b
this.c=c},
h2:function h2(a,b,c){this.a=a
this.b=b
this.c=c},
et:function et(a,b,c){this.a=a
this.b=b
this.c=c},
h3:function h3(a){this.a=a},
h4:function h4(a){this.a=a},
h5:function h5(a){this.a=a},
h6:function h6(a){this.a=a},
h7:function h7(a){this.a=a},
h8:function h8(a){this.a=a},
h9:function h9(a){this.a=a},
ha:function ha(a){this.a=a},
hb:function hb(a){this.a=a},
e3:function e3(){},
jr:function jr(a,b,c){this.a=a
this.b=b
this.c=c},
ap:function ap(a,b,c){this.a=a
this.b=b
this.$ti=c},
dL:function dL(a,b){this.a=a
this.$ti=b},
cv:function cv(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c4:function c4(a,b){this.a=a
this.$ti=b},
e4:function e4(){},
aJ:function aJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
b4:function b4(a,b){this.a=a
this.$ti=b},
hZ:function hZ(){},
cj:function cj(a,b){this.a=a
this.$ti=b},
k8:function k8(a){this.a=a},
fz:function fz(){},
kO:function kO(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fv:function fv(){},
i3:function i3(a,b,c){this.a=a
this.b=b
this.c=c},
iv:function iv(a){this.a=a},
jW:function jW(a){this.a=a},
f5:function f5(a,b){this.a=a
this.b=b},
hg:function hg(a){this.a=a
this.b=null},
bc:function bc(){},
hB:function hB(){},
hC:function hC(){},
it:function it(){},
ir:function ir(){},
e1:function e1(a,b){this.a=a
this.b=b},
im:function im(a){this.a=a},
bG:function bG(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jO:function jO(a){this.a=a},
jQ:function jQ(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a9:function a9(a,b){this.a=a
this.$ti=b},
a1:function a1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
az:function az(a,b){this.a=a
this.$ti=b},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ay:function ay(a,b){this.a=a
this.$ti=b},
fi:function fi(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dl:function dl(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
rR:function rR(a){this.a=a},
rS:function rS(a){this.a=a},
rT:function rT(a){this.a=a},
a3:function a3(){},
aR:function aR(){},
aO:function aO(){},
bm:function bm(){},
dk:function dk(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
fO:function fO(a){this.b=a},
iy:function iy(a,b,c){this.a=a
this.b=b
this.c=c},
ej:function ej(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fD:function fD(a,b){this.a=a
this.c=b},
iP:function iP(a,b,c){this.a=a
this.b=b
this.c=c},
iQ:function iQ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
Ee(a){throw A.aB(A.w1(a),new Error())},
j(){throw A.aB(A.jP(""),new Error())},
dX(){throw A.aB(A.zF(""),new Error())},
aj(){throw A.aB(A.w1(""),new Error())},
uG(){var s=new A.lu()
return s.b=s},
lu:function lu(){this.b=null},
Ba(a){return a},
bY(a,b,c){},
Q(a){var s,r,q
if(t.iy.b(a))return a
s=J.x(a)
r=A.aY(s.gm(a),null,!1,t.z)
for(q=0;q<s.gm(a);++q)B.a.l(r,q,s.h(a,q))
return r},
zL(a,b,c){A.bY(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
zM(a){return new Float32Array(a)},
zN(a,b,c){A.bY(a,b,c)
c=B.b.a4(a.byteLength-b,4)
return new Float32Array(a,b,c)},
zO(a,b,c){A.bY(a,b,c)
c=B.b.a4(a.byteLength-b,8)
return new Float64Array(a,b,c)},
ib(a){return new Uint16Array(A.Q(a))},
zP(a,b,c){A.bY(a,b,c)
if(c==null)c=B.b.a4(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
w4(a){return new Uint32Array(A.Q(a))},
zQ(a,b,c){A.bY(a,b,c)
if(c==null)c=B.b.a4(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
zR(a){return new Uint8Array(a)},
fu(a){return new Uint8Array(A.Q(a))},
w5(a,b,c){A.bY(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
cA(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.j1(b,a))},
cb(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.Dm(a,b,c))
if(b==null)return c
return b},
cV:function cV(){},
eb:function eb(){},
fq:function fq(){},
iW:function iW(a){this.a=a},
fk:function fk(){},
aZ:function aZ(){},
cW:function cW(){},
bx:function bx(){},
fl:function fl(){},
fm:function fm(){},
fn:function fn(){},
fo:function fo(){},
fp:function fp(){},
fr:function fr(){},
fs:function fs(){},
ft:function ft(){},
dn:function dn(){},
fP:function fP(){},
fQ:function fQ(){},
fR:function fR(){},
fS:function fS(){},
uA(a,b){var s=b.c
return s==null?b.c=A.hi(a,"dg",[b.x]):s},
ww(a){var s=a.w
if(s===6||s===7)return A.ww(a.x)
return s===11||s===12},
A4(a){return a.as},
da(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aS(a){return A.mI(v.typeUniverse,a,!1)},
DI(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.d7(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
d7(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.d7(a1,s,a3,a4)
if(r===s)return a2
return A.wT(a1,r,!0)
case 7:s=a2.x
r=A.d7(a1,s,a3,a4)
if(r===s)return a2
return A.wS(a1,r,!0)
case 8:q=a2.y
p=A.ey(a1,q,a3,a4)
if(p===q)return a2
return A.hi(a1,a2.x,p)
case 9:o=a2.x
n=A.d7(a1,o,a3,a4)
m=a2.y
l=A.ey(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.uO(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.ey(a1,j,a3,a4)
if(i===j)return a2
return A.wU(a1,k,i)
case 11:h=a2.x
g=A.d7(a1,h,a3,a4)
f=a2.y
e=A.CS(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.wR(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.ey(a1,d,a3,a4)
o=a2.x
n=A.d7(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.uP(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.hz("Attempted to substitute unexpected RTI kind "+a0))}},
ey(a,b,c,d){var s,r,q,p,o=b.length,n=A.mK(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.d7(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
CT(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.mK(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.d7(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
CS(a,b,c,d){var s,r=b.a,q=A.ey(a,r,c,d),p=b.b,o=A.ey(a,p,c,d),n=b.c,m=A.CT(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.iF()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
r3(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.DB(s)
return a.$S()}return null},
DH(a,b){var s
if(A.ww(b))if(a instanceof A.bc){s=A.r3(a)
if(s!=null)return s}return A.ai(a)},
ai(a){if(a instanceof A.p)return A.h(a)
if(Array.isArray(a))return A.E(a)
return A.uX(J.d9(a))},
E(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
h(a){var s=a.$ti
return s!=null?s:A.uX(a)},
uX(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.BG(a,s)},
BG(a,b){var s=a instanceof A.bc?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.AL(v.typeUniverse,s.name)
b.$ccache=r
return r},
DB(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.mI(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
DA(a){return A.cE(A.h(a))},
vg(a){var s=A.r3(a)
return A.cE(s==null?A.ai(a):s)},
v6(a){var s
if(a instanceof A.a3)return A.Dq(a.$r,a.cA())
s=a instanceof A.bc?A.r3(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.z9(a).a
if(Array.isArray(a))return A.E(a)
return A.ai(a)},
cE(a){var s=a.r
return s==null?a.r=new A.iT(a):s},
Dq(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.hk(v.typeUniverse,A.v6(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.wW(v.typeUniverse,s,A.v6(q[r]))}return A.hk(v.typeUniverse,s,a)},
c0(a){return A.cE(A.mI(v.typeUniverse,a,!1))},
BF(a){var s=this
s.b=A.CM(s)
return s.b(a)},
CM(a){var s,r,q,p,o
if(a===t.K)return A.BY
if(A.dW(a))return A.C3
s=a.w
if(s===6)return A.Bx
if(s===1)return A.xn
if(s===7)return A.BR
r=A.CK(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dW)){a.f="$i"+q
if(q==="i")return A.BW
if(a===t.bp)return A.BU
return A.C2}}else if(s===10){p=A.Dj(a.x,a.y)
o=p==null?A.xn:p
return o==null?A.hn(o):o}return A.Bv},
CK(a){if(a.w===8){if(a===t.S)return A.d6
if(a===t.i||a===t.q)return A.BX
if(a===t.N)return A.C1
if(a===t.y)return A.ew}return null},
BE(a){var s=this,r=A.Bu
if(A.dW(s))r=A.AW
else if(s===t.K)r=A.hn
else if(A.eD(s)){r=A.Bw
if(s===t.I)r=A.uR
else if(s===t.jv)r=A.ev
else if(s===t.o9)r=A.x1
else if(s===t.n)r=A.iX
else if(s===t.jX)r=A.x2
else if(s===t.mU)r=A.AU}else if(s===t.S)r=A.m
else if(s===t.N)r=A.am
else if(s===t.y)r=A.be
else if(s===t.q)r=A.al
else if(s===t.i)r=A.a4
else if(s===t.bp)r=A.d5
s.a=r
return s.a(a)},
Bv(a){var s=this
if(a==null)return A.eD(s)
return A.y7(v.typeUniverse,A.DH(a,s),s)},
Bx(a){if(a==null)return!0
return this.x.b(a)},
C2(a){var s,r=this
if(a==null)return A.eD(r)
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.d9(a)[s]},
BW(a){var s,r=this
if(a==null)return A.eD(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.d9(a)[s]},
BU(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.p)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
xl(a){if(typeof a=="object"){if(a instanceof A.p)return t.bp.b(a)
return!0}if(typeof a=="function")return!0
return!1},
Bu(a){var s=this
if(a==null){if(A.eD(s))return a}else if(s.b(a))return a
throw A.aB(A.xb(a,s),new Error())},
Bw(a){var s=this
if(a==null||s.b(a))return a
throw A.aB(A.xb(a,s),new Error())},
xb(a,b){return new A.eu("TypeError: "+A.wG(a,A.bg(b,null)))},
v9(a,b,c,d){if(A.y7(v.typeUniverse,a,b))return a
throw A.aB(A.AD("The type argument '"+A.bg(a,null)+"' is not a subtype of the type variable bound '"+A.bg(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
wG(a,b){return A.jv(a)+": type '"+A.bg(A.v6(a),null)+"' is not a subtype of type '"+b+"'"},
AD(a){return new A.eu("TypeError: "+a)},
bL(a,b){return new A.eu("TypeError: "+A.wG(a,b))},
BR(a){var s=this
return s.x.b(a)||A.uA(v.typeUniverse,s).b(a)},
BY(a){return a!=null},
hn(a){if(a!=null)return a
throw A.aB(A.bL(a,"Object"),new Error())},
C3(a){return!0},
AW(a){return a},
xn(a){return!1},
ew(a){return!0===a||!1===a},
be(a){if(!0===a)return!0
if(!1===a)return!1
throw A.aB(A.bL(a,"bool"),new Error())},
x1(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.aB(A.bL(a,"bool?"),new Error())},
a4(a){if(typeof a=="number")return a
throw A.aB(A.bL(a,"double"),new Error())},
x2(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aB(A.bL(a,"double?"),new Error())},
d6(a){return typeof a=="number"&&Math.floor(a)===a},
m(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.aB(A.bL(a,"int"),new Error())},
uR(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.aB(A.bL(a,"int?"),new Error())},
BX(a){return typeof a=="number"},
al(a){if(typeof a=="number")return a
throw A.aB(A.bL(a,"num"),new Error())},
iX(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aB(A.bL(a,"num?"),new Error())},
C1(a){return typeof a=="string"},
am(a){if(typeof a=="string")return a
throw A.aB(A.bL(a,"String"),new Error())},
ev(a){if(typeof a=="string")return a
if(a==null)return a
throw A.aB(A.bL(a,"String?"),new Error())},
d5(a){if(A.xl(a))return a
throw A.aB(A.bL(a,"JSObject"),new Error())},
AU(a){if(a==null)return a
if(A.xl(a))return a
throw A.aB(A.bL(a,"JSObject?"),new Error())},
xG(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.bg(a[q],b)
return s},
Cw(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.xG(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.bg(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
xf(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.bg(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.bg(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.bg(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.bg(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.bg(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
bg(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.bg(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.bg(a.x,b)+">"
if(l===8){p=A.CX(a.x)
o=a.y
return o.length>0?p+("<"+A.xG(o,b)+">"):p}if(l===10)return A.Cw(a,b)
if(l===11)return A.xf(a,b,null)
if(l===12)return A.xf(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
CX(a){var s=A.yv(a)
if(s!=null)return s
return"minified:"+a},
AM(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
AL(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.mI(a,b,!1)
else if(typeof m=="number"){s=m
r=A.hj(a,5,"#")
q=A.mK(s)
for(p=0;p<s;++p)q[p]=r
o=A.hi(a,b,q)
n[b]=o
return o}else return m},
AK(a,b){return A.wX(a.tR,b)},
AJ(a,b){return A.wX(a.eT,b)},
mI(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.wV(a,null,b,!1)
r.set(b,s)
return s},
hk(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.wV(a,b,c,!0)
q.set(c,r)
return r},
wW(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.uO(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
wV(a,b,c,d){return A.Au(A.Ao(a,b,c,d))},
d4(a,b){b.a=A.BE
b.b=A.BF
return b},
hj(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bT(null,null)
s.w=b
s.as=c
r=A.d4(a,s)
a.eC.set(c,r)
return r},
wT(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.AH(a,b,r,c)
a.eC.set(r,s)
return s},
AH(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dW(b))if(!(b===t.P||b===t.W))if(s!==6)r=s===7&&A.eD(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bT(null,null)
q.w=6
q.x=b
q.as=c
return A.d4(a,q)},
wS(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.AF(a,b,r,c)
a.eC.set(r,s)
return s},
AF(a,b,c,d){var s,r
if(d){s=b.w
if(A.dW(b)||b===t.K)return b
else if(s===1)return A.hi(a,"dg",[b])
else if(b===t.P||b===t.W)return t.gK}r=new A.bT(null,null)
r.w=7
r.x=b
r.as=c
return A.d4(a,r)},
AI(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bT(null,null)
s.w=13
s.x=b
s.as=q
r=A.d4(a,s)
a.eC.set(q,r)
return r},
hh(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
AE(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
hi(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.hh(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bT(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.d4(a,r)
a.eC.set(p,q)
return q},
uO(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.hh(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bT(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.d4(a,o)
a.eC.set(q,n)
return n},
wU(a,b,c){var s,r,q="+"+(b+"("+A.hh(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bT(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.d4(a,s)
a.eC.set(q,r)
return r},
wR(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.hh(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.hh(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.AE(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bT(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.d4(a,p)
a.eC.set(r,o)
return o},
uP(a,b,c,d){var s,r=b.as+("<"+A.hh(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.AG(a,b,c,r,d)
a.eC.set(r,s)
return s},
AG(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.mK(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.d7(a,b,r,0)
m=A.ey(a,c,r,0)
return A.uP(a,n,m,c!==m)}}l=new A.bT(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.d4(a,l)},
Ao(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
Au(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.Aq(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.wJ(a,r,l,k,!1)
else if(q===46)r=A.wJ(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dM(a.u,a.e,k.pop()))
break
case 94:k.push(A.AI(a.u,k.pop()))
break
case 35:k.push(A.hj(a.u,5,"#"))
break
case 64:k.push(A.hj(a.u,2,"@"))
break
case 126:k.push(A.hj(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.As(a,k)
break
case 38:A.Ar(a,k)
break
case 63:p=a.u
k.push(A.wT(p,A.dM(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.wS(p,A.dM(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.Ap(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.wK(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.Av(a.u,a.e,o)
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
return A.dM(a.u,a.e,m)},
Aq(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
wJ(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.AM(s,o.x)[p]
if(n==null)A.r('No "'+p+'" in "'+A.A4(o)+'"')
d.push(A.hk(s,o,n))}else d.push(p)
return m},
As(a,b){var s,r=a.u,q=A.wI(a,b),p=b.pop()
if(typeof p=="string")b.push(A.hi(r,p,q))
else{s=A.dM(r,a.e,p)
switch(s.w){case 11:b.push(A.uP(r,s,q,a.n))
break
default:b.push(A.uO(r,s,q))
break}}},
Ap(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.wI(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dM(p,a.e,o)
q=new A.iF()
q.a=s
q.b=n
q.c=m
b.push(A.wR(p,r,q))
return
case-4:b.push(A.wU(p,b.pop(),s))
return
default:throw A.f(A.hz("Unexpected state under `()`: "+A.O(o)))}},
Ar(a,b){var s=b.pop()
if(0===s){b.push(A.hj(a.u,1,"0&"))
return}if(1===s){b.push(A.hj(a.u,4,"1&"))
return}throw A.f(A.hz("Unexpected extended operation "+A.O(s)))},
wI(a,b){var s=b.splice(a.p)
A.wK(a.u,a.e,s)
a.p=b.pop()
return s},
dM(a,b,c){if(typeof c=="string")return A.hi(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.At(a,b,c)}else return c},
wK(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dM(a,b,c[s])},
Av(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dM(a,b,c[s])},
At(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.hz("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.hz("Bad index "+c+" for "+b.C(0)))},
y7(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.aI(a,b,null,c,null)
r.set(c,s)}return s},
aI(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dW(d))return!0
s=b.w
if(s===4)return!0
if(A.dW(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.aI(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.W){if(q===7)return A.aI(a,b,c,d.x,e)
return d===p||d===t.W||q===6}if(d===t.K){if(s===7)return A.aI(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.aI(a,b.x,c,d,e))return!1
return A.aI(a,A.uA(a,b),c,d,e)}if(s===6)return A.aI(a,p,c,d,e)&&A.aI(a,b.x,c,d,e)
if(q===7){if(A.aI(a,b,c,d.x,e))return!0
return A.aI(a,b,c,A.uA(a,d),e)}if(q===6)return A.aI(a,b,c,p,e)||A.aI(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.nJ)return!0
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
if(!A.aI(a,j,c,i,e)||!A.aI(a,i,e,j,c))return!1}return A.xk(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.xk(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.BT(a,b,c,d,e)}if(o&&q===10)return A.C_(a,b,c,d,e)
return!1},
xk(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.aI(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.aI(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.aI(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.aI(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.aI(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
BT(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.hk(a,b,r[o])
return A.x0(a,p,null,c,d.y,e)}return A.x0(a,b.y,null,c,d.y,e)},
x0(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.aI(a,b[s],d,e[s],f))return!1
return!0},
C_(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.aI(a,r[s],c,q[s],e))return!1
return!0},
eD(a){var s=a.w,r=!0
if(!(a===t.P||a===t.W))if(!A.dW(a))if(s!==6)r=s===7&&A.eD(a.x)
return r},
dW(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
wX(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
mK(a){return a>0?new Array(a):v.typeUniverse.sEA},
bT:function bT(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
iF:function iF(){this.c=this.b=this.a=null},
iT:function iT(a){this.a=a},
iE:function iE(){},
eu:function eu(a){this.a=a},
Af(){var s,r,q
if(self.scheduleImmediate!=null)return A.D9()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.eB(new A.lq(s),1)).observe(r,{childList:true})
return new A.lp(s,r,q)}else if(self.setImmediate!=null)return A.Da()
return A.Db()},
Ag(a){self.scheduleImmediate(A.eB(new A.lr(t.O.a(a)),0))},
Ah(a){self.setImmediate(A.eB(new A.ls(t.O.a(a)),0))},
Ai(a){A.wA(B.bM,t.O.a(a))},
wA(a,b){var s=B.b.a4(a.a,1000)
return A.AC(s<0?0:s,b)},
AC(a,b){var s=new A.mG()
s.hs(a,b)
return s},
Ch(a){return new A.iz(new A.aN($.av,a.i("aN<0>")),a.i("iz<0>"))},
B_(a,b){a.$2(0,null)
b.b=!0
return b.a},
AX(a,b){A.B0(a,b)},
AZ(a,b){b.dW(a)},
AY(a,b){b.dX(A.ax(a),A.dV(a))},
B0(a,b){var s,r,q=new A.nk(b),p=new A.nl(b)
if(a instanceof A.aN)a.fe(q,p,t.z)
else{s=t.z
if(a instanceof A.aN)a.h2(q,p,s)
else{r=new A.aN($.av,t.j_)
r.a=8
r.c=a
r.fe(q,p,s)}}},
D5(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.av
return r.f1(r,t.l_.a(new A.qP(s)),t.o,t.S,t.z)},
wQ(a,b,c){return 0},
jj(a){var s
if(t.fz.b(a)){s=a.gc0()
if(s!=null)return s}return B.af},
BH(a,b){var s=$.av
if(s===B.J)return null
s.hX(s,a,b)
return null},
BI(a,b){if($.av!==B.J)A.BH(a,b)
if(b==null)if(t.fz.b(a)){b=a.gc0()
if(b==null){A.wt(a,B.af)
b=B.af}}else b=B.af
else if(t.fz.b(a))A.wt(a,b)
return new A.bF(a,b)},
uH(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.j_;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.A8()
b.dh(new A.bF(new A.bQ(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.eZ(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.cD()
b.cv(n.a)
A.el(b,p)
return}b.a^=2
o=b.b
o.c9(o,new A.lB(n,b))},
el(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.D,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.dw(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.el(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.av
if(h!==i)$.av=i
else h=null
d=d.c
if((d&15)===8)new A.lF(q,e,n).$0()
else if(o){if((d&1)!==0)new A.lE(q,j).$0()}else if((d&2)!==0)new A.lD(e,q).$0()
if(h!=null)$.av=h
d=q.c
if(d instanceof A.aN){p=q.a.$ti
p=p.i("dg<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.cE(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.uH(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.cE(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
Cy(a,b){var s=t.ng
if(s.b(a))return b.f1(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.f3(b,s.a(a),t.z,t.K)
throw A.f(A.dd(a,"onError",u.c))},
Cl(){var s,r
for(s=$.ex;s!=null;s=$.ex){$.hq=null
r=s.b
$.ex=r
if(r==null)$.hp=null
s.a.$0()}},
CP(){$.uY=!0
try{A.Cl()}finally{$.hq=null
$.uY=!1
if($.ex!=null)$.vt().$1(A.xT())}},
xI(a){var s=new A.iA(a),r=$.hp
if(r==null){$.ex=$.hp=s
if(!$.uY)$.vt().$1(A.xT())}else $.hp=r.b=s},
CH(a){var s,r,q,p=$.ex
if(p==null){A.xI(a)
$.hq=$.hp
return}s=new A.iA(a)
r=$.hq
if(r==null){s.b=p
$.ex=$.hq=s}else{q=r.b
s.b=q
$.hq=r.b=s
if(q==null)$.hp=s}},
Ey(a,b){A.eA(a,"stream",t.K)
return new A.iO(b.i("iO<0>"))},
Ab(a,b){var s=$.av
if(s===B.J)return s.eD(s,a,t.O.a(b))
return s.eD(s,a,t.O.a(s.iV(b)))},
CD(a,b){A.CH(new A.pV(a,b))},
CE(a,b){if(B.J!==a)b=a.fz(b,t.o)
A.xI(b)},
lq:function lq(a){this.a=a},
lp:function lp(a,b,c){this.a=a
this.b=b
this.c=c},
lr:function lr(a){this.a=a},
ls:function ls(a){this.a=a},
mG:function mG(){this.b=null},
mH:function mH(a,b){this.a=a
this.b=b},
iz:function iz(a,b){this.a=a
this.b=!1
this.$ti=b},
nk:function nk(a){this.a=a},
nl:function nl(a){this.a=a},
qP:function qP(a){this.a=a},
bC:function bC(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bn:function bn(a,b){this.a=a
this.$ti=b},
bF:function bF(a,b){this.a=a
this.b=b},
iC:function iC(){},
fH:function fH(a,b){this.a=a
this.$ti=b},
dJ:function dJ(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
aN:function aN(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
ly:function ly(a,b){this.a=a
this.b=b},
lC:function lC(a,b){this.a=a
this.b=b},
lB:function lB(a,b){this.a=a
this.b=b},
lA:function lA(a,b){this.a=a
this.b=b},
lz:function lz(a,b){this.a=a
this.b=b},
lF:function lF(a,b,c){this.a=a
this.b=b
this.c=c},
lG:function lG(a,b){this.a=a
this.b=b},
lH:function lH(a){this.a=a},
lE:function lE(a,b){this.a=a
this.b=b},
lD:function lD(a,b){this.a=a
this.b=b},
iA:function iA(a){this.a=a
this.b=null},
iO:function iO(a){this.$ti=a},
l8:function l8(){},
la:function la(a,b,c){this.a=a
this.b=b
this.c=c},
l9:function l9(a,b){this.a=a
this.b=b},
pV:function pV(a,b){this.a=a
this.b=b},
uI(a,b){var s=a[b]
return s===a?null:s},
uK(a,b,c){if(c==null)a[b]=a
else a[b]=c},
uJ(){var s=Object.create(null)
A.uK(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
cU(a,b){return new A.bG(a.i("@<0>").O(b).i("bG<1,2>"))},
ac(a,b,c){return b.i("@<0>").O(c).i("uu<1,2>").a(A.y0(a,new A.bG(b.i("@<0>").O(c).i("bG<1,2>"))))},
u(a,b){return new A.bG(a.i("@<0>").O(b).i("bG<1,2>"))},
uv(a){return new A.bK(a.i("bK<0>"))},
S(a){return new A.bK(a.i("bK<0>"))},
i9(a,b){return b.i("w2<0>").a(A.Ds(a,new A.bK(b.i("bK<0>"))))},
uM(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aP(a,b,c){var s=new A.cw(a,b,c.i("cw<0>"))
s.c=a.e
return s},
jI(a,b){var s=a.gq(a)
if(s.k())return s.gn()
return null},
jJ(a,b){if(a.length===0)return null
return B.a.gG(a)},
zz(a,b,c){var s
A.aH(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
aL(a,b,c){var s=A.cU(b,c)
s.A(0,a)
return s},
fj(a,b){var s,r,q=A.uv(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r)q.p(0,b.a(a[r]))
return q},
aX(a,b){var s=A.uv(b)
s.A(0,a)
return s},
zH(a,b){var s=t.bP
return J.vG(s.a(a),s.a(b))},
uw(a){var s,r
if(A.vk(a))return"{...}"
s=new A.bd("")
try{r={}
B.a.p($.bD,a)
s.a+="{"
r.a=!0
a.a5(0,new A.jT(r,s))
s.a+="}"}finally{if(0>=$.bD.length)return A.a($.bD,-1)
$.bD.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
zK(a,b,c){var s,r,q,p,o,n=b.a,m=new A.a1(n,n.r,n.e,b.$ti.i("a1<1>"))
n=A.E(c)
s=new J.de(c,c.length,n.i("de<1>"))
r=m.k()
q=s.k()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.l(0,p,o==null?n.a(o):o)
r=m.k()
q=s.k()}if(r||q)throw A.f(A.bb("Iterables do not have same length.",null))},
em:function em(){},
lP:function lP(a){this.a=a},
lO:function lO(a){this.a=a},
en:function en(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
dK:function dK(a,b){this.a=a
this.$ti=b},
fL:function fL(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bK:function bK(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iG:function iG(a){this.a=a
this.c=this.b=null},
cw:function cw(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
I:function I(){},
W:function W(){},
jR:function jR(a){this.a=a},
jS:function jS(a){this.a=a},
jT:function jT(a,b){this.a=a
this.b=b},
fM:function fM(a,b){this.a=a
this.$ti=b},
fN:function fN(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
co:function co(){},
hd:function hd(){},
iV:function iV(){},
iU:function iU(){},
hA:function hA(){},
eO:function eO(){},
aE:function aE(){},
hH:function hH(){},
jA:function jA(){},
hN:function hN(){},
i4:function i4(){},
i6:function i6(){},
i5:function i5(a){this.a=a},
ix:function ix(){},
mJ:function mJ(a){this.b=0
this.c=a},
bE(a,b){var s=A.cZ(a,b)
if(s!=null)return s
throw A.f(A.jy(a,null,null))},
Dn(a){var s=A.eh(a)
if(s!=null)return s
throw A.f(A.jy("Invalid double",a,null))},
zu(a,b){a=A.aB(a,new Error())
if(a==null)a=A.hn(a)
a.stack=b.C(0)
throw a},
aY(a,b,c,d){var s,r=c?J.jL(a,d):J.vY(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
zI(a,b,c){var s,r,q=A.b([],c.i("B<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r)B.a.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
zJ(a,b,c){var s
if(b)s=A.w(a,c)
else{s=A.w(a,c)
s.$flags=1
s=s}return s},
w(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("B<0>"))
s=A.b([],b.i("B<0>"))
for(r=J.t(a);r.k();)B.a.p(s,r.gn())
return s},
bI(a,b,c){var s,r,q,p,o
A.aH(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.f(A.au(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.ws(b>0||c<o?p.slice(b,c):p)}if(t.hp.b(a))return A.Aa(a,b,c)
if(r)a=J.ze(a,c)
if(b>0)a=J.dZ(a,b)
s=A.w(a,t.S)
return A.ws(s)},
Aa(a,b,c){var s=a.length
if(b>=s)return""
return A.A_(a,b,c==null||c>s?s:c)},
af(a,b,c,d){return new A.dk(a,A.w0(a,!1,b,d,c,""))},
A3(a){return A.vs(A.am(a))},
uB(a,b,c){var s=J.t(b)
if(!s.k())return a
if(c.length===0){do a+=A.O(s.gn())
while(s.k())}else{a+=A.O(s.gn())
while(s.k())a=a+c+A.O(s.gn())}return a},
A8(){return A.dV(new Error())},
vS(a,b){var s="microsecond"
if(b>999)throw A.f(A.au(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.f(A.au(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.f(A.dd(b,s,"Time including microseconds is outside valid range"))
return a},
zq(a,b,c,d,e,f){var s=A.wu(a,b,c,d,e,f,0,0,!1)
return new A.bs(s==null?new A.hG(a,b,c,d,e,f,0,0).$0():s,0,!1)},
zr(a,b,c,d,e,f){var s=A.wu(a,b,c,d,e,f,0,0,!0)
return new A.bs(s==null?new A.hG(a,b,c,d,e,f,0,0).$0():s,0,!0)},
vR(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
zs(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
js(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
cd(a){if(a>=10)return""+a
return"0"+a},
jv(a){if(typeof a=="number"||A.ew(a)||a==null)return J.cI(a)
if(typeof a=="string")return JSON.stringify(a)
return A.wr(a)},
zv(a,b){A.eA(a,"error",t.K)
A.eA(b,"stackTrace",t.l)
A.zu(a,b)},
hz(a){return new A.hy(a)},
bb(a,b){return new A.bQ(!1,null,b,a)},
dd(a,b,c){return new A.bQ(!0,a,b,c)},
e0(a,b,c){return a},
A1(a){var s=null
return new A.cn(s,s,!1,s,s,a)},
kc(a,b){return new A.cn(null,null,!0,a,b,"Value not in range")},
au(a,b,c,d,e){return new A.cn(b,c,!0,a,d,"Invalid value")},
wv(a,b,c,d){if(a<b||a>c)throw A.f(A.au(a,b,c,d,null))
return a},
bi(a,b,c){if(0>a||a>c)throw A.f(A.au(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.au(b,a,c,"end",null))
return b}return c},
aH(a,b){if(a<0)throw A.f(A.au(a,0,null,b,null))
return a},
hW(a,b,c,d,e){return new A.hV(b,!0,a,e,"Index out of range")},
aM(a){return new A.fF(a)},
wC(a){return new A.iu(a)},
K(a){return new A.dE(a)},
ae(a){return new A.hE(a)},
jy(a,b,c){return new A.cg(a,b,c)},
cQ(a,b){if(a<=0)return new A.cf(b.i("cf<0>"))
if(!b.i("0(c)").b(A.xV()))throw A.f(A.bb("Generator must be supplied or element type must allow integers","generator"))
return new A.fK(a,A.xV(),b.i("fK<0>"))},
zA(a,b,c){var s,r
if(A.vk(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.p($.bD,a)
try{A.C5(a,s)}finally{if(0>=$.bD.length)return A.a($.bD,-1)
$.bD.pop()}r=A.uB(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ur(a,b,c){var s,r
if(A.vk(a))return b+"..."+c
s=new A.bd(b)
B.a.p($.bD,a)
try{r=s
r.a=A.uB(r.a,a,", ")}finally{if(0>=$.bD.length)return A.a($.bD,-1)
$.bD.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
Aj(a){return A.m(a)},
C5(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.k())return
s=A.O(l.gn())
B.a.p(b,s)
k+=s.length+2;++j}if(!l.k()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.k()){if(j<=4){B.a.p(b,A.O(p))
return}r=A.O(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.k();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.p(b,"...")
return}}q=A.O(p)
r=A.O(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.p(b,m)
B.a.p(b,q)
B.a.p(b,r)},
w3(a,b,c,d,e){return new A.c1(a,b.i("@<0>").O(c).O(d).O(e).i("c1<1,2,3,4>"))},
id(a,b,c,d){var s
if(B.E===c){s=J.bq(a)
b=J.bq(b)
return A.kj(A.cq(A.cq($.jb(),s),b))}if(B.E===d){s=J.bq(a)
b=J.bq(b)
c=J.bq(c)
return A.kj(A.cq(A.cq(A.cq($.jb(),s),b),c))}s=J.bq(a)
b=J.bq(b)
c=J.bq(c)
d=J.bq(d)
d=A.kj(A.cq(A.cq(A.cq(A.cq($.jb(),s),b),c),d))
return d},
L(a){var s,r,q=$.jb()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r)q=A.cq(q,J.bq(a[r]))
return A.kj(q)},
x5(a,b){return 65536+((a&1023)<<10)+(b&1023)},
hG:function hG(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
bs:function bs(a,b,c){this.a=a
this.b=b
this.c=c},
cL:function cL(a){this.a=a},
lw:function lw(){},
an:function an(){},
hy:function hy(a){this.a=a},
cr:function cr(){},
bQ:function bQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cn:function cn(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
hV:function hV(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
fF:function fF(a){this.a=a},
iu:function iu(a){this.a=a},
dE:function dE(a){this.a=a},
hE:function hE(a){this.a=a},
ie:function ie(){},
fC:function fC(){},
lx:function lx(a){this.a=a},
cg:function cg(a,b,c){this.a=a
this.b=b
this.c=c},
e:function e(){},
fK:function fK(a,b,c){this.a=a
this.b=b
this.$ti=c},
a6:function a6(a,b,c){this.a=a
this.b=b
this.$ti=c},
aF:function aF(){},
p:function p(){},
iR:function iR(){},
is:function is(){this.b=this.a=0},
d_:function d_(a){this.a=a},
fy:function fy(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bd:function bd(a){this.a=a},
jV:function jV(a){this.a=a},
B3(a,b,c){t.Z.a(a)
if(A.m(c)>=1)return a.$1(b)
return a.$0()},
B4(a,b,c,d,e){t.Z.a(a)
A.m(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
B5(a,b,c,d,e,f){t.Z.a(a)
A.m(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
xz(a){return a==null||A.ew(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
vl(a){if(A.xz(a))return a
return new A.t9(new A.en(t.mp)).$1(a)},
yp(a,b){var s=new A.aN($.av,b.i("aN<0>")),r=new A.fH(s,b.i("fH<0>"))
a.then(A.eB(new A.ty(r,b),1),A.eB(new A.tz(r),1))
return s},
xy(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
xX(a){if(A.xy(a))return a
return new A.r9(new A.en(t.mp)).$1(a)},
t9:function t9(a){this.a=a},
ty:function ty(a,b){this.a=a
this.b=b},
tz:function tz(a){this.a=a},
r9:function r9(a){this.a=a},
ye(a,b,c){A.v9(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
yd(a,b,c){A.v9(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
lS:function lS(a){this.a=a},
zi(a,b,c){return J.vB(a,b,c)},
a5(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bi(b,c,B.b.dd(a.byteLength,s))
return J.bP(B.f.gK(a),a.byteOffset+b*s,(c-b)*s)},
Ac(a,b,c){return J.uf(a,b,c)},
hI:function hI(){},
uq(a,b){var s=new A.jB()
s.hl(a,b)
return s},
jB:function jB(){this.a=$
this.b=0
this.c=2147483647},
l5:function l5(){},
Em(a){return B.eT},
n0:function n0(a){this.a=a},
n1:function n1(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
l7:function l7(){},
n2:function n2(a){this.a=a},
zt(a,b,c,d,e,f){var s=A.uL(),r=A.uL(),q=A.uL(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.jt(a,e,s,r,q,p,o,n)
s.ia(d,b,c,f)
s.hS(B.ab)
return s},
vT(a,b,c,d){var s,r=b*2,q=a.length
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
uL(){return new A.lR()},
Al(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.Am(n,m)
a.$flags&2&&A.l(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
Am(a,b){var s,r=0
do{s=A.bo(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.bo(r,1)},
wH(a){var s,r
if(a<256){s=$.vu()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.vu()
r=256+A.bo(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
uN(a,b,c,d,e){return new A.mF(a,b,c,d,e)},
bo(a,b){if(a>=0)return B.b.c_(a,b)
else return B.b.c_(a,b)+B.b.bG(2,(~b>>>0)+65536&65535)},
ek:function ek(a,b){this.a=a
this.b=b},
jt:function jt(a,b,c,d,e,f,g,h){var _=this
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
_.aP=_.aO=_.ce=_.cO=_.bR=_.b6=_.cN=_.y2=_.y1=_.xr=$},
bJ:function bJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lR:function lR(){this.c=this.b=this.a=$},
mF:function mF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jD:function jD(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
l4:function l4(){},
l6:function l6(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
Dl(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b<0)throw A.f(A.dd(b,"maxOutputSize","is negative"))
s=new A.i8(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.f(A.um(p+b+" bytes allowed"))
throw q}if(s.e)throw A.f(A.um(p+b+" bytes allowed"))
return r},
i8:function i8(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
ji(a){return new A.e_(a,null,null)},
um(a){return new A.eK(a,null,null)},
e_:function e_(a,b,c){this.a=a
this.b=b
this.c=c},
hx:function hx(){},
eK:function eK(a,b,c){this.a=a
this.b=b
this.c=c},
eM:function eM(a,b){this.a=a
this.b=b},
DC(a,b,c,d){var s,r,q,p=!1,o=new A.lv($.uQ)
$.uQ=o
try{if(d.$0())return!0
if(p){r=A.ji("Invalid "+a+" data")
throw A.f(r)}return!1}catch(q){s=A.ax(q)
r=s
if(!(r instanceof A.e_||r instanceof A.hx||r instanceof A.cg||t.b0.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.eK
if(r)throw q
if(s instanceof A.hx)return!1
if(s instanceof A.e_){if(p)throw q
return!1}if(p){r=A.ji("Invalid "+a+" data: "+A.O(s))
throw A.f(r)}return!1}finally{$.uQ=o.a}},
lv:function lv(a){this.a=a},
jE(a,b,c,d){var s,r,q,p,o=new A.hX(b)
if(d==null)d=0
A.aH(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.Q(a))
p=J.bP(B.f.gK(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
hX:function hX(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
hY:function hY(){},
k0(a,b){var s=b==null?32768:b
return new A.cY(new Uint8Array(s),a)},
cY:function cY(a,b){this.b=0
this.c=a
this.a=b},
dp:function dp(){},
BA(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.bI(l,0,null)},
bt:function bt(a){this.a=a},
f1:function f1(){this.a=null},
dh:function dh(){},
hM:function hM(){},
iH:function iH(){},
iJ:function iJ(){},
iI:function iI(a,b,c,d,e,f,g,h){var _=this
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
iK:function iK(){},
iL:function iL(){},
iM:function iM(){},
io:function io(a,b,c,d,e,f,g,h,i){var _=this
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
ip:function ip(a,b,c,d,e,f,g,h,i){var _=this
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
ag:function ag(a){this.a=-1
this.b=a},
c2:function c2(a,b){this.a=a
this.b=b},
eP:function eP(a){this.a=a},
eQ:function eQ(a){this.a=a},
eR:function eR(a){this.a=a},
eS:function eS(a){this.a=a},
eT:function eT(a){this.a=a},
eU:function eU(a){this.a=a},
eV:function eV(a,b){this.a=a
this.b=b},
eW:function eW(a){this.a=a},
eX:function eX(a,b){this.a=a
this.b=b},
eY:function eY(a){this.a=a},
eZ:function eZ(a,b){this.a=a
this.b=b},
f_:function f_(a){this.a=a},
f0:function f0(a){this.a=a},
hF:function hF(a){this.a=a},
eC(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.d_.h(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*85
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42+B.b.E(A.m(a),1)
case 7:return a*10922+B.b.E(A.m(a),1)
case 8:return a*715827882+B.b.E(A.m(a),1)
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.E(A.m(a),2)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8+B.b.E(A.m(a),1)
case 7:return a*2184+B.b.E(A.m(a),1)
case 8:return a*143165576+B.b.E(A.m(a),1)
case 9:case 10:case 11:return a/15}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.E(A.m(a),6)
case 2:return B.b.E(A.m(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.b.E(A.m(a),1)
case 7:return a*128+B.b.E(A.m(a),1)
case 8:return a*8421504+B.b.E(A.m(a),1)
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.E(A.m(a),14)
case 2:return B.b.E(A.m(a),12)
case 3:return B.b.E(A.m(a),8)
case 4:return a
case 5:return a*65537
case 6:return B.b.E(A.m(a),9)
case 7:return B.b.E(A.m(a),1)
case 8:return a*32768+B.b.E(A.m(a),1)
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.E(A.m(a),30)
case 2:return B.b.E(A.m(a),28)
case 3:return B.b.E(A.m(a),24)
case 4:return B.b.E(A.m(a),16)
case 5:return a
case 6:return B.b.E(A.m(a),25)
case 7:return B.b.E(A.m(a),17)
case 8:return B.b.E(A.m(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.E(A.m(a),5)
case 2:return a<=0?0:B.b.E(A.m(a),3)
case 3:return a<=0?0:a*2+B.b.E(A.m(a),6)
case 4:return a<=0?0:a*516+B.b.E(A.m(a),5)
case 5:return a<=0?0:a*33818640+B.b.E(A.m(a),3)
case 6:return a
case 7:return a<0?a*256:a*258+B.b.E(A.m(a),6)
case 8:return a<0?a*16777216:a*16909320+B.b.E(A.m(a),4)
case 9:case 10:case 11:return a<0?a/128:a/127}break
case 7:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.E(A.m(a),13)
case 2:return a<=0?0:B.b.E(A.m(a),11)
case 3:return a<=0?0:B.b.E(A.m(a),7)
case 4:return a<=0?0:a*2+B.b.E(A.m(a),14)
case 5:return a<=0?0:a*131076+B.b.E(A.m(a),13)
case 6:return B.b.E(A.m(a),8)
case 7:return a
case 8:return a<0?a*65536:a*65538+B.b.E(A.m(a),14)
case 9:case 10:case 11:return a<0?a/32768:a/32767}break
case 8:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.E(A.m(a),29)
case 2:return a<=0?0:B.b.E(A.m(a),27)
case 3:return a<=0?0:B.b.E(A.m(a),23)
case 4:return a<=0?0:B.b.E(A.m(a),15)
case 5:return a<=0?0:a*2+B.b.E(A.m(a),30)
case 6:return B.b.E(A.m(a),24)
case 7:return B.b.E(A.m(a),16)
case 8:return a
case 9:case 10:case 11:return a<0?a/2147483648:a/2147483647}break
case 9:case 10:case 11:switch(c.a){case 0:return a<=0?0:1
case 1:return B.c.B(B.c.a_(a,0,1)*3)
case 2:return B.c.B(B.c.a_(a,0,1)*15)
case 3:return B.c.B(B.c.a_(a,0,1)*255)
case 4:return B.c.B(B.c.a_(a,0,1)*65535)
case 5:return B.c.B(B.c.a_(a,0,1)*4294967295)
case 6:return B.c.B(a<0?B.c.a_(a,-1,1)*128:B.c.a_(a,-1,1)*127)
case 7:return B.c.B(a<0?B.c.a_(a,-1,1)*32768:B.c.a_(a,-1,1)*32767)
case 8:return B.c.B(a<0?B.c.a_(a,-1,1)*2147483648:B.c.a_(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
b3:function b3(a,b){this.a=a
this.b=b},
hJ:function hJ(a){this.b=null
this.a=a},
o(a,b,c){return new A.hK(a,b)},
hK:function hK(a,b){this.a=a
this.b=b},
ci:function ci(a){this.a=a},
cN:function cN(a,b){this.a=a
this.b=b},
vV(a){var s=new Uint32Array(1)
s[0]=a
return new A.cO(s)},
cP:function cP(a,b){this.a=a
this.b=b},
e7:function e7(){},
cO:function cO(a){this.a=a},
ju:function ju(){},
zE(a,b){return a>0?a:a+B.b.a6(1,b)-1},
i2:function i2(a,b){this.a=a
this.b=b},
jN:function jN(a,b,c,d,e,f,g){var _=this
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
lQ:function lQ(a,b){this.a=a
this.b=b},
jz:function jz(a,b){this.a=a
this.b=b},
f8:function f8(){var _=this
_.e=_.c=_.a=null
_.x=$},
b5:function b5(){},
hO:function hO(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hP:function hP(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hQ:function hQ(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hR:function hR(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hS:function hS(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hT:function hT(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f9:function f9(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
fa:function fa(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
fb:function fb(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
hU:function hU(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fc:function fc(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
fd:function fd(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
w7(a){return new A.ds(-1,0,-a.c,a)},
ds:function ds(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
w8(a){return new A.dt(-1,0,-a.c,a)},
dt:function dt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
w9(a){return new A.du(-1,0,-a.c,a)},
du:function du(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
wa(a){return new A.dv(-1,0,-a.c,a)},
dv:function dv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
wb(a){return new A.dw(-1,0,-a.c,a)},
dw:function dw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
wc(a){return new A.dx(-1,0,-a.c,a)},
dx:function dx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
wd(a){return new A.dy(-1,0,0,-1,0,a)},
dy:function dy(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
we(a){return new A.dz(-1,0,-a.c,a)},
dz:function dz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
wf(a){return new A.dA(-1,0,0,-2,0,a)},
dA:function dA(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
wg(a){return new A.dB(-1,0,-a.c,a)},
dB:function dB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
wh(a){return new A.dC(-1,0,0,-(a.c<<2>>>0),a)},
dC:function dC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
wi(a){return new A.dD(-1,0,-a.c,a)},
dD:function dD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
eg:function eg(){},
vW(a){return new A.jC(a)},
jC:function jC(a){this.a=a},
w6(a){return new A.k_(a,new Uint8Array(8192))},
k_:function k_(a,b){this.a=0
this.b=a
this.c=b},
X:function X(a,b){this.a=a
this.b=b},
cJ(a,b){var s,r,q,p,o=a.length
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
jf(a,b,c){var s,r
a.$flags&2&&A.l(a)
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
ul(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.f(A.dd(l,"key length",null))
s=new A.je()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.cJ(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.b.ag(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.cs()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.b.ag(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
vL(a){return(a<<1^B.b.E(a,7)*283)&255},
zf(a,b){return(B.b.bH(a,b)|B.b.a6(a,32-b))>>>0},
eJ:function eJ(a){this.a=a},
jh:function jh(a){this.a=a},
je:function je(){},
jg:function jg(){},
zo(a){var s=B.b.E(a,16),r=B.b.E(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.au(s)<<16|B.c.au(r*0.3)<<8|B.c.au(q*0.3))>>>0},
jm(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.aE((B.b.E(a,B.cu[s])&255)/255,3))
return B.a.ao(r," ")},
hD:function hD(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
jq:function jq(){},
jp:function jp(){},
jn:function jn(a){this.a=a},
jo:function jo(a){this.a=a},
DX(a,b){return A.ak(A.as(a,b),new A.tB(a),t.fS)},
Dc(a,b,c,d,e){return A.ak(A.as(a,b),new A.qX(c,e,d),t.p)},
xB(a){var s,r,q,p,o,n,m,l,k=A.b([],t.V)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.cZ(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.d6(n)
if(m){o=n==null?A.m(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.d6(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.v(o,l==null?A.m(l):l)
break A}k=A.r(B.ag)}return k},
j0(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.D(r,0))return!1
try{d.$1(new A.bW(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(r)],s),t.n)}return!0},
Cu(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.cK
s=A.aT(a,b)
r=t.G
q=A.u(h,r)
p=A.u(h,h)
for(o=0;o<g;++o)A.j0(a,b,o,new A.pD(p,o,q,c,s))
for(n=q.$ti,m=new A.ay(q,n.i("ay<1,2>")).gq(0);m.k();){l=m.d
o=l.a
k=l.b
j=A.i9([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.u(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.l(0,"answerTo",l==null?"":l)}h=A.w(new A.az(q,n.i("az<2>")),r)
return h},
B8(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.uG()
a.Y(b,new A.nw(r,a.a,s),t.P)
if(B.a.J(r.c,new A.nx())){r=s.b
if(r===s)A.r(new A.cS("Local '' has not been initialized."))
A.Bi(a,b,r)}},
Cz(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.S(m))
for(s=0;s<l;++s)A.j0(a,b,s,new A.pQ(k,s))
r=A.aX(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].J(0,r.gaY(r)))r.p(0,s)}}while(r.a>q)
k=A.w(r,A.h(r).c)
B.a.a1(k,new A.pR())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.y)(k),++p){o=k[p]
A.j0(a,b,o,new A.pS())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.f(B.bT)}},
AN(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.am(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.B(A.al(c4))
q=A.v1(c8.h(0,"rect"))
c4=t.b
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.t(a2.a(a1))
while(a1.k())a0.push(A.v1(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.t(a2.a(a0))
while(a0.k()){a3=A.v1(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.al(c4)
a4=A.iX(c8.h(0,"changedAt"))
m=A.xP(a4==null?new A.bs(Date.now(),0,!1):new A.bs(A.vS(B.c.B(a4),0),0,!1))
switch(s){case"note":c4=A.xj(q)
break
case"drawing":if(J.a8(o)!==0){c4=n
if(typeof c4!=="number")return c4.ak()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.a8(p)!==0&&J.hv(p,A.Df())
break}if(!c4)throw A.f(B.c4)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.aF.gaa().jd(0,new A.n5(s),new A.n6())],c4),a0)
if(J.D(l,0))throw A.f(B.z)
try{k=new A.bW(c5,c6,l)
if(J.D(s,"note")){a1=J.a_(q,0)
a2=J.a_(q,1)
a3=c7.bp(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.hD(new A.bS(a5,a6,a5,a6,0),new A.bd(""),B.br)}else a7=new A.hD(c7,new A.bd(""),B.br)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.j4(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.j5(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.y)(h),++a8){i=h[a8]
if(A.cm(c5,J.bO(B.F.gK(new Float32Array(A.Q(A.xM(c7,i))))),new A.n7(c5,l,i),a0)===0)A.r(B.z)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.m(l),0,0,A.a4(n)],c4),a0)===0)A.r(B.z)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.D(s,c3)){a1=J.D(s,"underline")?0.92:0.56
j.j3(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.y)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.a8(c)===4
if(b0){g=J.a_(c,0)
f=J.a_(c,1)
e=J.a_(c,2)
d=J.a_(c,3)}if(!b0){h=A.K("Pattern matching error")
throw A.f(h)}b0=j
b0.cX(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.N()
if(typeof b2!=="number")return A.C(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.N()
if(typeof b4!=="number")return A.C(b4)
b0.cX(b1+b2,b3+b4)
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
if(A.cm(c5,J.bO(B.F.gK(new Float32Array(A.Q(A.xM(c7,b))))),new A.n8(c5,l),a0)===0)A.r(B.z)}}h=r
if(typeof h!=="number")return h.c_()
h=B.c.E(h,16)
a1=r
if(typeof a1!=="number")return a1.c_()
a1=B.c.E(a1,8)
a2=r
if(typeof a2!=="number")return a2.k_()
if(c5.j("FPDFAnnot_SetColor",A.b([A.m(l),0,h&255,a1&255,a2&255,255],c4),a0)===0)A.r(B.z)
h=j
a1=h.d
a1.toString
a2=h.r
a2.toString
a9=h.f
a9.toString
h=h.e
h.toString
if(A.ii(c5,A.b([a1,a2,a9,h],t.u),new A.n9(c5,l),a0)===0)A.r(B.z)
h=c8.h(0,"text")
h.toString
A.am(h)
a1=A.af("\\r\\n|\\n",!0,!1,!1)
h=A.bp(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ac(["Contents",h,"T",A.am(a1),"CreationDate",m,"M",m],a2,a2)
J.vI(a,new A.na(k))
if(!J.D(s,c3))if(A.ux(c5,A.O(j),new A.nb(c5,l),a0)===0)A.r(B.z)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.m(l)],c4),t.n)}},
v1(a){var s,r,q=A.b([],t.u)
a.toString
s=J.t(t.j.a(a))
while(s.k()){r=s.gn()
r.toString
A.al(r)
q.push(isFinite(r)?r:A.r(B.c3))}return q},
xj(a){var s
t.H.a(a)
s=J.x(a)
return s.h(a,2)>0&&s.h(a,3)>0},
xM(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.x(b),r=0;r<s.gm(b);r+=2){q=a.bp(s.h(b,r),s.h(b,r+1))
B.a.A(o,A.b([q.a,q.b],p))}return o},
Bi(a,b,c){var s=t.S,r=A.u(s,s)
s=new A.oh(a,b,a.a)
s.$1(new A.of(c,r))
A.dU(a,b,!1)
s.$1(new A.og(r,c))},
xP(a){var s=B.h.be(a.jX().jW(),0,19),r=A.af("[-T:]",!0,!1,!1)
return"D:"+A.bp(s,r,"")+"+00'00'"},
xF(a){var s,r,q,p,o,n,m,l,k,j=A.af("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?",!0,!1,!1).cQ(a)
if(j==null)return null
s=new A.pC(j)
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
if(k)return A.zq(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.a2()
s=s.$2(10,0)
if(typeof s!=="number")return A.C(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.zr(r,q,p,o,n-(k*60+s)*l,m).a},
tB:function tB(a){this.a=a},
tA:function tA(a,b){this.a=a
this.b=b},
qX:function qX(a,b,c){this.a=a
this.b=b
this.c=c},
qY:function qY(a,b){this.a=a
this.b=b},
qW:function qW(a){this.a=a},
d2:function d2(a,b,c){this.a=a
this.b=b
this.c=c},
bW:function bW(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
lb:function lb(a){this.a=a},
ln:function ln(a){this.a=a},
lm:function lm(a,b){this.a=a
this.b=b},
lh:function lh(a,b){this.a=a
this.b=b},
lg:function lg(a,b){this.a=a
this.b=b},
le:function le(a){this.a=a},
ld:function ld(a){this.a=a},
lf:function lf(a){this.a=a},
lc:function lc(a,b,c){this.a=a
this.b=b
this.c=c},
lj:function lj(a,b){this.a=a
this.b=b},
lk:function lk(a,b,c){this.a=a
this.b=b
this.c=c},
li:function li(a){this.a=a},
ll:function ll(a){this.a=a},
pD:function pD(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nw:function nw(a,b,c){this.a=a
this.b=b
this.c=c},
nr:function nr(a,b){this.a=a
this.b=b},
nx:function nx(){},
pQ:function pQ(a,b){this.a=a
this.b=b},
pR:function pR(){},
pS:function pS(){},
n5:function n5(a){this.a=a},
n6:function n6(){},
n7:function n7(a,b,c){this.a=a
this.b=b
this.c=c},
n8:function n8(a,b){this.a=a
this.b=b},
n9:function n9(a,b){this.a=a
this.b=b},
na:function na(a){this.a=a},
nb:function nb(a,b){this.a=a
this.b=b},
oh:function oh(a,b,c){this.a=a
this.b=b
this.c=c},
oj:function oj(a,b){this.a=a
this.b=b},
oi:function oi(a,b){this.a=a
this.b=b},
of:function of(a,b){this.a=a
this.b=b},
og:function og(a,b){this.a=a
this.b=b},
pC:function pC(a){this.a=a},
Dt(a){var s,r,q,p,o,n,m=new A.is()
$.ja()
m.ei()
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.gj6()<2e5))break
if(!a.cg(n))s.push(n);++n}return s},
BP(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.j2(a,"xref",s)))q=116===r&&A.j2(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.j2(a,"endobj",s))return!0}return!1},
By(a){var s,r,q,p=new A.oE(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
oE:function oE(a){this.a=a},
D8(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.f(B.cd)
s=A.wO(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.y)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.a_(s,q)
h=A.m(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.r(A.f4("There is no page "+(h+1)+"."))
n=i
m=d&&J.D(q,0)
if(!m){h=n
h=A.iY(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.f(B.ar)}r=d?A.Cv(s,c):A.uU(s,c)
return r}finally{s.bx()}},
Di(a,b){var s,r,q,p,o,n,m,l=A.wO(a,A.b([b],t.gy))
try{s=J.a_(l,0)
if(!A.xR(s))throw A.f(B.ar)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.bd()
if(!(n<m))break
J.aU(r,new A.ed(0,q,0))
n=q
if(typeof n!=="number")return n.N()
q=n+1}r=A.uU(l,r)
return r}finally{l.bx()}},
wO(a,b){return new A.mA(a,b,A.u(t.S,t.nP),A.b([],t.e1),A.u(t.r,t.m))},
x6(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.r,a2=A.u(a1,t.mV),a3=t.S,a4=A.u(a1,a3)
for(a1=J.t(a7);a1.k();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.v(q,a4.h5(new A.v(q,p),new A.nZ(),new A.o_()))
n=a2.h(0,o)
if(n==null){n=A.u(a3,a3)
a2.l(0,o,n)
o=n}else o=n
o.l(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.ay(a2,a2.$ti.i("ay<1,2>")).gq(0),o=t.a;s.k();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
for(n=k.gaa(),n=n.gq(n);n.k();)a5.d5(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.Bh(j,l.a.gaa()):B.y
g=new A.o2(l,a5,j,a8,m)
f=A.S(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.y)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.o5()
a=new A.o6(new A.o1(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.gaa())
continue}a0=A.b([],a1)
b.$2(l.a.gaa(),new A.o0(j,a0,g))
a.$1(a0)}return m},
D1(a,b,c,d,e){var s=a.a,r=new A.qH(s)
r.$1$3(b,c,new A.qG(c,e,s,r,b,a,d),t.o)},
D4(a,b){return A.ak(A.ec(a.a),new A.qL(a,b),t.L)},
x7(a){var s,r,q,p,o=a.av()
for(s=0,r=0;r<2;++r){q=B.cQ[r]
for(p=A.hs(o,q,0);p>=0;p=A.hs(o,q,p+1))++s}return s},
ho(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.k6(q,b,new A.oH(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.a8(b))throw A.f(B.aZ)
for(p=A.Y(b,0,n),o=J.t(p.a),n=p.b,p=new A.z(o,n,A.h(p).i("z<1>"));p.k();){s=p.c
s=s>=0?new A.v(n+s,o.gn()):A.r(A.F())
A.CC(a,s.b,c,l+s.a)}},
CC(a,b,c,d){return c.Y(d,new A.pU(c,a,b),t.o)},
Bh(a,b){var s,r,q,p=A.S(t.S)
for(s=b.gq(b),r=t.P;s.k();){q=s.gn()
a.Y(q,new A.oc(a,p,q),r)}return p},
xd(a,b,c,d){return a.Y(b,new A.ou(a,c,d),t.o)},
Cv(a,b){return A.ak(A.as(a.a,B.a.gD(a.b)),new A.pK(a,b),t.p)},
xC(a,b){var s,r,q,p,o,n,m=a.a,l=A.Ce(b),k=A.fj(b,A.E(b).c).bz(l),j=A.w(k,A.h(k).c)
B.a.aH(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.y)(j),++q){p=j[q]
o=B.a.ai(b,p)
B.a.jN(b,o)
n=p===0?0:B.a.ai(b,p-1)+1
B.a.e1(b,n,p)
if(o===n)continue
if(A.cm(m,J.bO(B.aa.gK(new Int32Array(A.Q(A.b([o],s))))),new A.px(m,a,n),r)===0)throw A.f(B.bR)}return A.fj(j,A.E(j).c)},
Ce(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.aY(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.b.a4(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.a.l(h,s,k[r])}if(o===k.length)B.a.p(k,s)
else B.a.l(k,o,s)}l=A.S(i)
s=k.length===0?-1:B.a.gG(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.p(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
uU(a,b){return A.ak(A.ec(a.a),new A.ol(a,b),t.p)},
ed:function ed(a,b,c){this.a=a
this.b=b
this.c=c},
mA:function mA(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mB:function mB(a){this.a=a},
nZ:function nZ(){},
o_:function o_(){},
o1:function o1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o7:function o7(a){this.a=a},
o2:function o2(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
o3:function o3(a,b){this.a=a
this.b=b},
o4:function o4(a){this.a=a},
o5:function o5(){},
o6:function o6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o0:function o0(a,b,c){this.a=a
this.b=b
this.c=c},
nY:function nY(a){this.a=a},
qH:function qH(a){this.a=a},
qI:function qI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qG:function qG(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
qD:function qD(a){this.a=a},
qE:function qE(a,b,c){this.a=a
this.b=b
this.c=c},
qC:function qC(){},
qF:function qF(a,b,c){this.a=a
this.b=b
this.c=c},
qL:function qL(a,b){this.a=a
this.b=b},
qK:function qK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oH:function oH(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
pU:function pU(a,b,c){this.a=a
this.b=b
this.c=c},
pT:function pT(a){this.a=a},
oc:function oc(a,b,c){this.a=a
this.b=b
this.c=c},
ou:function ou(a,b,c){this.a=a
this.b=b
this.c=c},
ot:function ot(a,b,c){this.a=a
this.b=b
this.c=c},
pK:function pK(a,b){this.a=a
this.b=b},
pI:function pI(){},
pJ:function pJ(a){this.a=a},
pH:function pH(){},
px:function px(a,b,c){this.a=a
this.b=b
this.c=c},
ol:function ol(a,b){this.a=a
this.b=b},
A9(a,b){var s,r=A.b([],t.cY)
for(s=J.t(b);s.k();)r.push(A.uy(s.gn()))
r=J.hw(a,new A.kg(r),t.fb)
r=A.w(r,r.$ti.i("a0.E"))
return r},
uV(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bd()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.m(i)],l),k)
if(J.D(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.m(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.m(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.cY(g)
if(o===0)A.r(B.a_)}r=new A.hl(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.m.u(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.m(s)],l),h)}}q=i
if(typeof q!=="number")return q.N()
i=q+1}},
v7(a,b,c){return a.Y(b,new A.qJ(a,c),t.o)},
DZ(a,b){return A.ak(A.as(a,b),new A.tH(a),t.fS)},
Dr(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.u(t.S,t.jK)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.y)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.a.Z(o,new A.rm())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.f(B.c9)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.l(0,o,n)
o=n}else o=n
B.a.p(o,p)}s=new A.rp(a,b,a0,c)
r=new A.rs(c)
o=new A.rv(s,r,c,a1)
n=new A.rt(a,b,r)
d.a=null
l=o.$1$onTop(B.y)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("a9<1>")
j=new A.rr(d,n.$2(k,new A.a9(c,m)),c)
i=m.i("N<e.E>")
h=A.w(new A.N(new A.a9(c,m),m.i("k(e.E)").a(j),i),i.i("e.E"))
if(h.length===0)return k
d.a.A(0,s.$1$1(new A.rn(r,h),t.e5))
s=A.E(h)
r=s.i("N<1>")
g=A.aX(new A.N(h,s.i("k(1)").a(j),r),r.i("e.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.vI(n.$2(e,g),new A.ro(d,c))
return e},
An(a,b,c){var s=new A.aQ(A.b([],t.t))
s.hp(a,b,c)
return s},
AO(a,b,c){var s,r=A.u(t.C,t.S)
try{b.a5(0,new A.n3(r,a,c))}finally{s=r
new A.az(s,A.h(s).i("az<2>")).a5(0,a.a.giY())}},
B7(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.f(B.aY)
s=t.N
r=A.u(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.y)(b),++p){o=b[p]
r.l(0,o.a,o)}q=A.S(t.I)
for(n=new A.a1(r,r.r,r.e,r.$ti.i("a1<1>"));n.k();)q.p(0,A.cZ(B.a.gD(n.d.split(":")),null))
m=A.u(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.v(0,j))continue
A.v7(a,j,new A.nq(a,j,r,k,m))}}if(r.a!==0)throw A.f(B.c7)
if(m.a!==0)throw A.f(m.gaB().gD(0).fv(A.zJ(m.gaa(),!0,s)))},
AP(a,b,c,d,e){var s=A.Bc(a,b,c,d)
if(s.ga3(s))if(e)A.xW(a,b,a,b,s)
else A.y1(a,b,s)
a.Y(b,new A.n4(a,c,e,d),t.P)},
Bc(a,b,c,d){return a.Y(b,new A.o9(a,c,d),t.nO)},
x_(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
if(a8){if(0>=a7)return A.a(b2,0)
a3=b2[0]
if(1>=a7)return A.a(b2,1)
a4=b2[1]
if(2>=a7)return A.a(b2,2)
a5=b2[2]
if(3>=a7)return A.a(b2,3)
a6=b2[3]}if(!a8)throw A.f(A.K(a2))
s=A.b([],t.hV)
r=0
a7=t.a
a8=t.S
g=t.n
f=t.u
e=t.i
for(;;){d=r
c=a9.j("FPDFPage_GetAnnotCount",A.b([b0],a7),a8)
if(typeof d!=="number")return d.bd()
if(!(d<c))break
A:{q=a9.j("FPDFPage_GetAnnot",A.b([b0,A.m(r)],a7),a8)
if(J.D(q,0))break A
try{p=a9.j("FPDFAnnot_GetSubtype",A.b([A.m(q)],a7),a8)
if(J.D(p,20)!==b3||J.D(p,2)||J.D(p,16))break A
if((a9.j("FPDFAnnot_GetFlags",A.b([A.m(q)],a7),a8)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.v8(a9,q,b1)
d=J.a8(k)===4
if(d){o=J.a_(k,0)
n=J.a_(k,1)
m=J.a_(k,2)
l=J.a_(k,3)}if(!d){d=A.K(a2)
throw A.f(d)}d=a3
c=o
c=Math.max(A.b1(d),A.b1(c))
d=a4
b=n
j=A.b([c,Math.max(A.b1(d),A.b1(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.N()
if(typeof d!=="number")return A.C(d)
c=o
a=m
if(typeof c!=="number")return c.N()
if(typeof a!=="number")return A.C(a)
a=Math.min(b+d,c+a)
c=J.a_(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.N()
if(typeof b!=="number")return A.C(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.N()
if(typeof a1!=="number")return A.C(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.a_(j,1)],f)
if(J.a_(i,0)>0&&J.a_(i,1)>0){d=r
c=A.w(j,e)
h=c
J.z3(h,i)
J.aU(s,new A.v(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.m(q)],a7),g)}}d=r
if(typeof d!=="number")return d.N()
r=d+1}return s},
v5(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.x(b),h=i.gm(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.f(A.K("Pattern matching error"))
r=600/a.gbl()
q=600/a.gb5()
p=new A.pW()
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
C0(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
f7:function f7(a,b,c){this.a=a
this.b=b
this.c=c},
c8:function c8(a,b,c){this.a=a
this.b=b
this.c=c},
kg:function kg(a){this.a=a},
kh:function kh(a,b){this.a=a
this.b=b},
ki:function ki(a,b){this.a=a
this.b=b},
hl:function hl(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
mX:function mX(a){this.a=a},
mZ:function mZ(a){this.a=a},
mY:function mY(a,b){this.a=a
this.b=b},
n_:function n_(a){this.a=a},
mW:function mW(a){this.a=a},
mR:function mR(a){this.a=a},
mT:function mT(a){this.a=a},
mS:function mS(a,b){this.a=a
this.b=b},
mU:function mU(a){this.a=a},
mV:function mV(a){this.a=a},
mQ:function mQ(){},
mL:function mL(a){this.a=a},
mM:function mM(a){this.a=a},
mO:function mO(a){this.a=a},
mP:function mP(a){this.a=a},
mN:function mN(a,b){this.a=a
this.b=b},
qJ:function qJ(a,b){this.a=a
this.b=b},
tH:function tH(a){this.a=a},
tF:function tF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
tE:function tE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
tG:function tG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
tD:function tD(a,b){this.a=a
this.b=b},
rm:function rm(){},
rp:function rp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rq:function rq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rs:function rs(a){this.a=a},
rv:function rv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rx:function rx(a,b,c){this.a=a
this.b=b
this.c=c},
ry:function ry(a){this.a=a},
rw:function rw(){},
rt:function rt(a,b,c){this.a=a
this.b=b
this.c=c},
ru:function ru(a,b){this.a=a
this.b=b},
rr:function rr(a,b,c){this.a=a
this.b=b
this.c=c},
rn:function rn(a,b){this.a=a
this.b=b},
ro:function ro(a,b){this.a=a
this.b=b},
aQ:function aQ(a){this.a=a
this.b=$},
lU:function lU(a){this.a=a},
lV:function lV(a,b,c){this.a=a
this.b=b
this.c=c},
n3:function n3(a,b,c){this.a=a
this.b=b
this.c=c},
nq:function nq(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
np:function np(a,b,c){this.a=a
this.b=b
this.c=c},
n4:function n4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o9:function o9(a,b,c){this.a=a
this.b=b
this.c=c},
o8:function o8(a,b){this.a=a
this.b=b},
pW:function pW(){},
DL(a,b){var s,r,q,p=A.xv(a,b,B.y),o=p.a,n=new A.tb(a,b),m=n.$2(o,p.b)
if(m.gL(m))return o
s=A.xv(a,b,m)
r=s.a
q=A.jI(n.$2(r,s.b),t.S)
if(q!=null)throw A.f(A.aV(B.D,null,null,B.e,null,q+1))
return r},
xv(a,b,c){var s=A.zS(),r=A.u(t.S,t.eO),q=A.ak(A.as(a,b),new A.pb(b,s,c,r),t.eu),p=q.a,o=s.a
return new A.v(A.yz(p,s,q.b?A.yb(a,b,p,o):A.vp(p,o)),r)},
D_(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b)
g.toString
s=t.f.a(g).h(0,"Annots")
if(s instanceof A.q)s=a.h(0,s.a)
g=t.G
r=A.u(t.S,g)
if(t.j.b(s))for(q=A.Y(s,0,t.X),p=J.t(q.a),o=q.b,q=new A.z(p,o,A.h(q).i("z<1>")),n=a.b,m=a.a;q.k();){l=q.c
l=l>=0?new A.v(o+l,p.gn()):A.r(A.F())
k=l.b
if(k instanceof A.q){j=k.a
if(n.u(j)){j=n.h(0,j)
j.toString
j=new A.a2(m,j)
j.t()
j.t()
j.t()
j=j.T()
i=j}else i=null}else i=k
if(g.b(i)){j=J.D(i.h(0,"Subtype"),"/Widget")&&!A.BQ(a,i)
h=i}else{h=null
j=!1}if(j)r.l(0,l.a,h)}return r},
BQ(a,b){var s,r,q=t.f,p=a.b,o=a.a,n=b,m=0
for(;;){if(!(q.b(n)&&m<100))break
s=n.h(0,"FT")
if(s instanceof A.q){r=s.a
if(p.u(r)){r=p.h(0,r)
r.toString
r=new A.a2(o,r)
r.t()
r.t()
r.t()
r=r.T()
s=r}else s=null}if(s!=null)return J.D(s,"/Sig")
n=n.h(0,"Parent")
if(n instanceof A.q){r=n.a
if(p.u(r)){r=p.h(0,r)
r.toString
r=new A.a2(o,r)
r.t()
r.t()
r.t()
r=r.T()
n=r}else n=null}++m}return!1},
Cd(c4,c5,c6,c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9="Annots",c0=null,c1="Resources",c2="Contents",c3=c6.h(0,c8)
c3.toString
s=t.G
s.a(c3)
r=c3.h(0,b9)
if(r instanceof A.q)r=c6.h(0,r.a)
r.toString
t.kS.a(r)
q=t.N
p=t.X
o=A.aL(c3,q,p)
n=t.S
m=A.u(n,t.nq)
l=A.S(n)
k=A.u(n,s)
for(j=A.h(c9),i=new A.ay(c9,j.i("ay<1,2>")).gq(0),h=c5.b,g=c5.a;i.k();){f=i.d
e=f.a
d=f.b
f=d.h(0,"F")
if(f instanceof A.q){f=f.a
if(h.u(f)){f=h.h(0,f)
f.toString
f=new A.a2(g,f)
f.t()
f.t()
f.t()
f=f.T()}else f=c0}f=A.cZ(A.O(f),c0)
if(((f==null?0:f)&34)!==0){c=A.Br(c5,d)
if(c!=null)k.l(0,e,c)
continue}if(d1){l.p(0,e)
continue}A:{b=A.xw(c5,d)
f=b instanceof A.he
a=f?b.a:c0
if(f){m.l(0,e,a)
break A}if(b instanceof A.iN)break A
if(b instanceof A.iB)l.p(0,e)}d1=!1}if(l.a!==0){if(c4.Y(c7,c4.a.giS(),n)!==J.a8(r))throw A.f(A.aV(B.D,"Its notes are unusual.",c0,B.e,c0,c7+1))
a0=A.yo(c4,c7,l)}else a0=B.cY
a1=A.vn(c6,c3)
i=A.u(q,p)
a2=a1.h(0,"XObject")
if(a2 instanceof A.q)a2=c6.h(0,a2.a)
if(s.b(a2))i.A(0,a2)
a3=new A.bd("")
for(s=j.i("a1<1>"),j=new A.a1(c9,c9.r,c9.e,s),a4=0;j.k();){h=j.d
a5=m.h(0,h)
if(a5!=null){a6=a5.a
a7=a5.b}else{a8=a0.h(0,h)
if(a8!=null){a6=A.xQ(d0,a8.b)
a7=a8.a}else continue}do{a9=a4+1
b0="Field"+a4
if(i.u(b0)){a4=a9
continue}else break}while(!0)
i.l(0,b0,a6)
h="q "+J.hw(a7,A.Du(),q).ao(0," ")+" cm /"+b0+" Do Q\n"
a3.a+=h
a4=a9}if(a3.a.length!==0){if(c4.a.j("FPDF_GetSecurityHandlerRevision",A.b([c4.b],t.a),n)>=0&&!t.f.b(c3.h(0,c1))&&A.rQ(a1))throw A.f(A.aV(B.D,"Its lists hold text.",c0,B.e,c0,c7+1))
b1=A.AS(c5,c8)
b2=c3.h(0,c2)
if(b2 instanceof A.q)b2=c5.h(0,b2.a)
j=[d0.aA(0,A.u(q,p),B.n.ad(b1.a))]
if(t.j.b(b2))B.a.A(j,b2)
else if(b2!=null)j.push(c3.h(0,c2))
j.push(d0.aA(0,A.u(q,p),B.n.ad(b1.b+a3.C(0))))
o.l(0,c2,j)
q=A.aL(a1,q,p)
q.l(0,"XObject",i)
o.l(0,c1,q)}q=[]
for(p=A.Y(r,0,p),j=J.t(p.a),i=p.b,p=new A.z(j,i,A.h(p).i("z<1>"));p.k();){h=p.c
h=h>=0?new A.v(i+h,j.gn()):A.r(A.F())
e=h.a
b3=h.b
if(!c9.u(e))q.push(b3)
else{b4=k.h(0,e)
if(b4!=null)q.push(b3 instanceof A.q?b3:b4)}}b5=c3.h(0,b9)
if(b5 instanceof A.q){b6=b5.a
c3=q.length!==0}else{b6=c0
c3=!1}if(c3)d0.b.l(0,b6,q)
else if(q.length===0)o.af(0,b9)
else o.l(0,b9,q)
for(c3=new A.a1(c9,c9.r,c9.e,s),s=J.x(r),q=d0.b;c3.k();){p=c3.d
b7=s.h(r,p)
if(b7 instanceof A.q)q.l(0,b7.a,k.h(0,p))}q.l(0,c8,o)
if(a0.gL(a0))return B.y
b8=c4.Y(c7,new A.pc(c4),t.m)
c3=A.S(n)
for(s=a0.gaB(),s=s.gq(s);s.k();)c3.A(0,A.yu(b8,s.gn().c))
return c3},
AS(a,b){var s,r,q,p,o,n
try{s=null
r=null
q=A.k2(a,b,null)
s=q.d
r=q.e
p=s
o=r
return new A.v(p,o)}catch(n){if(A.ax(n) instanceof A.ao)return B.e1
else throw n}},
AV(a){return B.c.aE(A.a4(a),4)},
xe(a,b){var s=b.h(0,"F")
s=A.cZ(A.O(s instanceof A.q?a.h(0,s.a):s),null)
return s==null?0:s},
Br(a,b){var s,r
if((A.xe(a,b)&6)!==4)return null
s=A.xw(a,b)
A:{if(s instanceof A.he){r=t.N
r=A.ac(["Type","/Annot","Subtype","/Stamp","Rect",b.h(0,"Rect"),"F","228","AP",A.ac(["N",s.a.a],r,t.E)],r,t.X)
break A}r=null
break A}return r},
xw(b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=null
if(b3.u("OC")||(A.xe(b2,b3)&16)!==0)return B.N
s=b3.h(0,"AP")
if(s instanceof A.q)s=b2.h(0,s.a)
r=t.f
q=r.b(s)?s.h(0,"N"):b1
p=q instanceof A.q?b2.h(0,q.a):q
if(r.b(p)&&!p.u("Length")){o=b3.h(0,"AS")
if(o instanceof A.q)o=b2.h(0,o.a)
if(typeof o!="string"||!B.h.cq(o,"/"))return B.N
q=p.h(0,B.h.az(o,1))
if(q==null)return B.aO
p=q instanceof A.q?b2.h(0,q.a):q}if(!(q instanceof A.q)||!r.b(p)||!J.D(p.h(0,"Subtype"),"/Form"))return B.N
n=p.h(0,"Resources")
if(!r.b(n instanceof A.q?b2.h(0,n.a):n))return B.N
m=A.v2(b2,p.h(0,"BBox"),4)
l=A.v2(b2,b3.h(0,"Rect"),4)
k=p.u("Matrix")?A.v2(b2,p.h(0,"Matrix"),6):B.ax
if(m==null||l==null||k==null)return B.N
r=k.length
n=r===6
j=b1
i=b1
h=b1
g=b1
f=b1
if(n){if(0>=r)return A.a(k,0)
e=k[0]
if(1>=r)return A.a(k,1)
j=k[1]
if(2>=r)return A.a(k,2)
i=k[2]
if(3>=r)return A.a(k,3)
h=k[3]
if(4>=r)return A.a(k,4)
g=k[4]
if(5>=r)return A.a(k,5)
f=k[5]}else e=b1
if(!n)throw A.f(A.K("Pattern matching error"))
r=t.u
n=A.b([],r)
d=m.length
if(0>=d)return A.a(m,0)
c=m[0]
if(2>=d)return A.a(m,2)
c=[c,m[2]]
d=c.length
b=0
for(;b<d;++b){a=c[b]
a0=m.length
if(1>=a0)return A.a(m,1)
a1=m[1]
if(3>=a0)return A.a(m,3)
a1=[a1,m[3]]
a0=a1.length
a2=0
for(;a2<a0;++a2){a3=a1[a2]
if(typeof e!=="number")return e.a2()
if(typeof i!=="number")return i.a2()
if(typeof g!=="number")return A.C(g)
n.push(e*a+i*a3+g)}}B.a.aH(n)
d=A.b([],r)
c=m.length
if(0>=c)return A.a(m,0)
a0=m[0]
if(2>=c)return A.a(m,2)
a0=[a0,m[2]]
c=a0.length
b=0
for(;b<c;++b){a=a0[b]
a1=m.length
if(1>=a1)return A.a(m,1)
a4=m[1]
if(3>=a1)return A.a(m,3)
a4=[a4,m[3]]
a1=a4.length
a2=0
for(;a2<a1;++a2){a3=a4[a2]
if(typeof j!=="number")return j.a2()
if(typeof h!=="number")return h.a2()
if(typeof f!=="number")return A.C(f)
d.push(j*a+h*a3+f)}}B.a.aH(d)
a5=B.a.gG(n)-B.a.gD(n)
a6=B.a.gG(d)-B.a.gD(d)
if(a5<=0||a6<=0)return B.N
c=l.length
if(0>=c)return A.a(l,0)
a0=l[0]
if(2>=c)return A.a(l,2)
a1=l[2]
a7=Math.min(a0,a1)
a4=l[1]
if(3>=c)return A.a(l,3)
c=l[3]
a8=Math.min(a4,c)
a9=Math.abs(a1-a0)/a5
b0=Math.abs(c-a4)/a6
if(a9===0||b0===0)return B.aO
return new A.he(new A.fX(q,A.b([a9,0,0,b0,a7-B.a.gD(n)*a9,a8-B.a.gD(d)*b0],r)))},
v2(a,b,c){var s,r,q,p,o,n,m=b instanceof A.q?a.h(0,b.a):b
if(!t.j.b(m)||J.a8(m)!==c)return null
s=A.b([],t.u)
for(r=J.t(m),q=a.b,p=a.a;r.k();){o=r.gn()
if(o instanceof A.q){n=o.a
if(q.u(n)){n=q.h(0,n)
n.toString
n=new A.a2(p,n)
n.t()
n.t()
n.t()
n=n.T()}else n=null}else n=o
n=A.eh(A.O(n))
if(n!=null)s.push(n)}return s.length===c&&B.a.Z(s,new A.pl())?s:null},
CB(a,b,c){var s,r,q,p,o,n,m,l,k,j,i="AcroForm",h={},g=b.d
g===$&&A.j()
g=g.h(0,"Root")
g.toString
s=t.E.a(g).a
g=c.h(0,s)
if(g==null)g=b.h(0,s)
g.toString
r=t.G
r.a(g)
q=g.h(0,i)
if(q instanceof A.q)q=b.h(0,q.a)
if(!r.b(q))return!1
h.a=h.b=0
p=new A.pO(h,A.S(t.S),a,c,b)
o=q.h(0,"Fields")
if(o instanceof A.q)o=a.h(0,o.a)
r=[]
if(t.j.b(o))for(n=J.t(o);n.k();){m=n.gn()
if(p.$3$depth$isInSignature(m,0,!1))r.push(m)}if(r.length===0){g=A.aL(g,t.N,t.X)
g.af(0,i)
c.l(0,s,g)
return h.b>0}n=t.N
l=t.X
k=A.aL(q,n,l)
k.l(0,"Fields",r)
k.bJ(0,new A.pN())
j=g.h(0,i)
if(j instanceof A.q)c.l(0,j.a,k)
else{g=A.aL(g,n,l)
g.l(0,i,k)
c.l(0,s,g)}return h.b>0},
tb:function tb(a,b){this.a=a
this.b=b},
tc:function tc(a){this.a=a},
pb:function pb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pc:function pc(a){this.a=a},
lo:function lo(){},
he:function he(a){this.a=a},
iN:function iN(){},
iB:function iB(){},
pl:function pl(){},
pO:function pO(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
pP:function pP(){},
pN:function pN(){},
vm(a){var s,r,q,p
a.toString
t.f.a(a)
s=a.h(0,"number")
s.toString
r=B.c.B(A.al(s))
q=a.h(0,"bytes")
if(t.p.b(q)){A.rK()
$.os=new A.fV(q,r)}p=$.os
if(p==null||p.b!==r)throw A.f(B.bA)
s=$.oA
if(s!=null)s.fD()
$.oA=A.Ab(B.bN,A.DK())
return new A.b7(p.a,A.ev(a.h(0,"password")))},
rK(){var s=$.oA
if(s!=null)s.fD()
$.pw=$.os=$.oA=null},
tv(a,b){var s,r,q,p=b.a,o=b.b,n=$.pw,m=!1
if(n!=null){m=n.a
m=m[0]===p&&m[3]==o
s=n}else s=null
if(m){m=s.a
return new A.v(m[1],m[2])}$.pw=null
r=A.bz(a.bX(!0))
q=A.yi(r)
m=$.os
if(p===(m==null?null:m.a))$.pw=new A.h5([p,r,q,o])
return new A.v(r,q)},
hL:function hL(){},
yx(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.hs(b2,"/Type/OCG",0)<0)return b2
s=A.bz(b2)
r=s.d
r===$&&A.j()
q=r.h(0,"Root")
q.toString
p=t.E.a(q).a
o=s.h(0,p)
q=t.G
o=q.b(o)?o:B.B
n=o.h(0,b0)
m=n instanceof A.q?s.h(0,n.a):n
m=q.b(m)?m:B.B
l=A.pk(s,m.h(0,b1))
k=A.xt(s)
j=k.$ti
i=j.i("N<e.E>")
h=A.w(new A.N(k,j.i("k(e.E)").a(new A.u2(l)),i),i.i("e.E"))
if(h.length===0)return b2
k=t.N
g=A.S(k)
f=A.S(k)
for(j=b4.a,j=new A.aC(j,j.r,j.e,b4.$ti.i("aC<1>"));j.k();){e=A.bz(j.d.bX(!0))
i=e.d
i===$&&A.j()
i=i.h(0,"Root")
if(i instanceof A.q){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a2(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9}i=(q.b(i)?i:B.B).h(0,b0)
if(i instanceof A.q){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a2(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9
c=i}else c=i
i=(q.b(c)?c:B.B).h(0,"D")
if(i instanceof A.q){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a2(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.B
a=A.pk(e,b.h(0,"ON"))
a0=A.pk(e,b.h(0,"OFF"))
for(i=A.xt(e),d=J.t(i.a),i=new A.bV(d,i.b,i.$ti.i("bV<1>")),a1=e.b,a2=e.a;i.k();){a3=d.gn()
if(!a0.v(0,a3))a4=!J.D(b.h(0,"BaseState"),"/OFF")||a.v(0,a3)
else a4=!1
a5=a4?g:f
if(a1.u(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a2(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.T()}else a3=a9
a5.p(0,A.cD(a3))}}j=t.S
i=new A.u4(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.bz(b3.bX(!0)):s)
d=t.X
a6=A.u(j,d)
a1=new A.u1(a6)
a2=new A.u5(s)
a3=m.h(0,"D")
b=a3 instanceof A.q?s.h(0,a3.a):a3
b=q.b(b)?b:B.B
q=m.h(0,"D")
a3=A.aL(b,k,d)
a5=A.E(h)
a7=a5.i("k(1)")
a5=a5.i("N<1>")
a3.l(0,"ON",a2.$2(b.h(0,"ON"),new A.N(h,a7.a(new A.u3(i)),a5)))
a3.l(0,"OFF",a2.$2(b.h(0,"OFF"),new A.N(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.aL(o,k,d)
d=A.aL(m,k,d)
d.l(0,b1,a2.$2(m.h(0,b1),h))
d.l(0,"D",a8)
a3.l(0,b0,a1.$2(n,d))
a6.l(0,p,a3)
j=new A.c3(A.u(j,t._))
j.fm(0,s,a6)
return j.aT(r)},
xt(a){var s=a.b,r=A.h(s).i("a9<1>")
return new A.N(new A.a9(s,r),r.i("k(e.E)").a(new A.p8(a)),r.i("N<e.E>"))},
pk(a,b){var s,r,q=A.S(t.S),p=b instanceof A.q?a.h(0,b.a):b
if(t.j.b(p))for(s=J.t(p);s.k();){r=s.gn()
if(r instanceof A.q)q.p(0,r.a)}return q},
u2:function u2(a){this.a=a},
u4:function u4(a,b,c){this.a=a
this.b=b
this.c=c},
u1:function u1(a){this.a=a},
u5:function u5(a){this.a=a},
u3:function u3(a){this.a=a},
p8:function p8(a){this.a=a},
zS(){return new A.ic(A.b([],t.jY),A.u(t.S,t.X))},
xQ(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=b.a,g=b.b,f=b.c
if(g<=0||f<=0||h.length!==g*f*4)throw A.f(B.at)
s=g*f
r=s*3
q=new Uint8Array(r)
p=new Uint8Array(s)
for(o=h.length,n=0;n<s;++n){m=n*3
l=n*4
if(!(l<o))return A.a(h,l)
k=h[l]
if(!(m<r))return A.a(q,m)
q[m]=k
k=m+1
j=l+1
if(!(j<o))return A.a(h,j)
j=h[j]
if(!(k<r))return A.a(q,k)
q[k]=j
m+=2
j=l+2
if(!(j<o))return A.a(h,j)
j=h[j]
if(!(m<r))return A.a(q,m)
q[m]=j
l+=3
if(!(l<o))return A.a(h,l)
l=h[l]
if(!(n<s))return A.a(p,n)
p[n]=l}i=B.f.J(p,new A.qT())?a.aA(0,A.ym(g,f,"/DeviceGray"),p):null
s=A.aL(A.ym(g,f,"/DeviceRGB"),t.N,t.X)
if(i!=null)s.l(0,"SMask",i)
return a.aA(0,s,q)},
ym(a,b,c){return A.ac(["Type","/XObject","Subtype","/Image","Width",""+a,"Height",""+b,"BitsPerComponent","8","ColorSpace",c],t.N,t.X)},
vp(a,b){var s,r,q,p,o=a.b,n=new A.a9(o,A.h(o).i("a9<1>")).W(0,B.ad)+1
o=A.b([],t.gY)
for(s=A.Y(b,0,t.du),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.F())
o.push(new A.eq(p.b.a,"/FlateDecode",n+p.a))}return o},
yb(a,b,c,d){return A.ak(A.as(a,b),new A.tg(a,d,c),t.jZ)},
AT(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.k.ae(m)},
yz(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.u(a0,a0)
for(s=t.jT,r=A.Y(a4,0,s),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>"));r.k();){o=r.c
o=o>=0?new A.v(p+o,q.gn()):A.r(A.F())
a1.l(0,-o.a-1,o.b.c)}r=t.X
q=A.u(a0,r)
for(p=a3.b,p=new A.ay(p,A.h(p).i("ay<1,2>")).gq(0);p.k();){o=p.d
q.l(0,o.a,A.eF(o.b,a1))}p=t.G
o=A.u(a0,p)
for(s=A.Y(a4,0,s),n=J.t(s.a),m=s.b,s=new A.z(n,m,A.h(s).i("z<1>")),l=a3.a,k=t.N;s.k();){j=s.c
j=j>=0?new A.v(m+j,n.gn()):A.r(A.F())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.eF(l[i].b,a1)
j.toString
p.a(j)
g=A.cU(k,r)
g.A(0,j)
g.l(0,"Filter",h.b)
g.l(0,"Length",""+h.a.length)
o.l(0,h.c,g)}a1=A.u(a0,t._)
f=new A.c3(a1)
e=A.S(a0)
a0=a2.d
a0===$&&A.j()
d=[a0]
for(s=t.j,r=t.f,p=a2.b,n=a2.a;m=d.length,m!==0;){if(0>=m)return A.a(d,-1)
c=d.pop()
if(r.b(c))B.a.A(d,c.gaB())
else if(s.b(c))B.a.A(d,c)
else if(c instanceof A.q&&e.p(0,c.a)){b=c.a
m=o.h(0,b)
if(m==null)if(q.u(b))m=q.h(0,b)
else if(p.u(b)){m=p.h(0,b)
m.toString
m=new A.a2(n,m)
m.t()
m.t()
m.t()
m=m.T()}else m=null
d.push(m)}}for(s=new A.a1(p,p.r,p.e,A.h(p).i("a1<1>")),r=a2.c,m=t.h;s.k();){l=s.d
if(!e.v(0,l))continue
if(q.u(l))f.aA(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.l(0,l,A.b([A.a5(n,k,j)],m))}}for(a1=J.t(a4);a1.k();){s=a1.gn()
b=s.c
a=s.a
if(e.v(0,b))f.b4(0,b,o.h(0,b),a)}return f.aT(a0)},
rQ(a){var s
A:{if(t.f.b(a)){s=a.gaB()
s=s.J(s,A.yh())
break A}if(t.j.b(a)){s=J.ba(a,A.yh())
break A}if(typeof a=="string"){s=B.h.cq(a,"(")||B.h.cq(a,"<")
break A}s=!1
break A}return s},
ic:function ic(a,b){this.a=a
this.b=b},
qT:function qT(){},
tg:function tg(a,b,c){this.a=a
this.b=b
this.c=c},
tf:function tf(a,b){this.a=a
this.b=b},
td:function td(a,b){this.a=a
this.b=b},
te:function te(a,b){this.a=a
this.b=b},
aV(a,b,c,d,e,f){return new A.P(a,f,c,e,d,b)},
f4(a){return new A.P(B.x,null,null,null,B.e,a)},
cl(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.b7(t.p.a(s),A.ev(a.h(0,"password")))},
ec(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.f(B.cf)
return new A.U(a,s,0,null)},
as(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.f(B.bQ)
s=a.cG(k)
B.f.bs(a.ap(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.ef(a,r,new A.jX(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.dq:B.dA
break
case 5:k=B.bo
break
default:k=B.dV
break}throw A.f(A.aV(k,m,m,B.e,m,m))}return new A.U(a,o,s,r)},
BB(a){var s,r,q,p,o,n,m
for(s=A.hs(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.hs(a,"/XFA",p)){p=s+4
if(p<r){o=new A.aD(" [<")
if(!(p<r))return A.a(a,p)
o=!o.v(o,a[p])}else o=!0
if(o)continue
n=A.Cb(a," obj",s)
m=n<0?-1:A.hs(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.l(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
hs(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.j2(a,b,r))return r
return-1},
Cb(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.j2(a,b,s))return s
return-1},
j2(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
ak(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.bx()}},
aT(a,b){return A.at(a,16,new A.tI(a,b),t.m)},
iY(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
xR(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
Cp(a,b){var s
try{A.as(a,new A.b7(b.a,null)).bx()
return!1}catch(s){if(A.ax(s) instanceof A.P)return!0
else throw s}},
DG(a,b){return A.ak(A.as(a,b),new A.rX(a,b),t.G)},
P:function P(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
b7:function b7(a,b){this.a=a
this.b=b},
U:function U(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
jX:function jX(a,b,c){this.a=a
this.b=b
this.c=c},
jZ:function jZ(a,b){this.a=a
this.b=b},
jY:function jY(a){this.a=a},
tI:function tI(a,b){this.a=a
this.b=b},
rX:function rX(a,b){this.a=a
this.b=b},
rY:function rY(a,b){this.a=a
this.b=b},
uy(a){var s,r,q
a.toString
t.f.a(a)
s=a.h(0,"pixels")
s.toString
t.p.a(s)
r=a.h(0,"width")
r.toString
r=B.c.B(A.al(r))
q=a.h(0,"height")
q.toString
return new A.b_(s,r,B.c.B(A.al(q)))},
y6(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=c.a
k.c=p
o=k.b=c.b
n=k.a=c.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.f(B.at)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.at(j,s,new A.rV(k,j,s,r),t.P)
A.ii(j,d,new A.rW(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.m(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.m(r)],m),t.n)}},
yg(a,b){return A.ak(A.ec(a.a),new A.tm(a,b),t.S)},
pi(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.ii(a,c,new A.pj(a,r),s)
return r},
y5(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.D(a6,0))throw A.f(B.Z)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.a8(m)===6
if(h){s=J.a_(m,0)
r=J.a_(m,1)
q=J.a_(m,2)
p=J.a_(m,3)
o=J.a_(m,4)
n=J.a_(m,5)}if(!h){a5=A.K("Pattern matching error")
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
B.a.aH(a1)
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
B.a.aH(a2)
k=a2
j=!J.D(A.ii(a3,A.b([J.dc(l),J.uj(k),J.uj(l),J.dc(k)],a0),new A.rU(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.m(a6),196],a4),a5)!==0
if(!j)throw A.f(B.Z)
i=A.pi(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.m(a6),A.m(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.m(i)],a4),t.n)
throw A.f(B.Z)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.m(a6)],a4),t.n)}},
j3(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.D(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.m(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(q)],s),t.n)}},
v8(a,b,c){var s,r=null,q=A.at(a,16,new A.qU(a,b),t.H),p=J.x(q),o=p.gm(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.f(A.K("Pattern matching error"))
return c.bA(s,l,m,n)},
rO(a,b){var s=t.S
return A.cQ(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).J(0,new A.rP(a,b))},
v4(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
xh(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.k();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
y1(a,b,c){var s=a.a
if(!a.Y(b,new A.rG(s),t.y))return
A.ak(A.ec(s),new A.rH(s,b,a,c),t.P)},
xW(a,b,c,d,e){c.Y(d,new A.r5(e,c.a,A.yo(a,b,e).gaB(),c),t.P)},
yo(a,b,c){var s={}
s.a=0
return a.Y(b,new A.tt(s,a.a,a,c,b),t.mx)},
xZ(a,b){a.Y(b,new A.rj(a.a),t.P)},
ys(a,b){var s=a.length
return s===b.length&&A.cQ(s,t.S).Z(0,new A.tS(a,b))},
vb(a,b,c,d,e){var s=b*c*4
return A.at(a,s,new A.rb(e,a,s,b,c,d),t.C)},
j5(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
for(s=a.length,r=0;r<600;++r)for(q=r*600,p=0;p<600;++p){o=(q+p)*4
n=B.b.a4(r,6)*100+B.b.a4(p,6)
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
vi(a,b,c){return A.cQ(a.length,t.S).Z(0,new A.t_(a,b,c))},
yu(a,b){return new A.bn(A.Ef(a,b),t.fa)},
Ef(a,b){return function(){var s=a,r=b
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f,e,d,c,a0
return function $async$yu(a1,a2,a3){if(a2===1){o.push(a3)
q=p}for(;;)switch(q){case 0:f=J.x(r)
e=f.gm(r)===4
d=null
c=null
a0=null
if(e){n=f.h(r,0)
d=f.h(r,1)
c=f.h(r,2)
a0=f.h(r,3)}else n=null
if(!e)throw A.f(A.K("Pattern matching error"))
m=new A.tX()
l=s.gbl()
k=s.gb5()
j=m.$2(d,k)
if(typeof d!=="number"){d.N()
q=1
break}if(typeof a0!=="number"){A.C(a0)
q=1
break}f=d+a0
case 3:e=m.$2(f,k)
if(typeof e!=="number"){A.C(e)
q=1
break}if(!(j<=e)){q=4
break}i=m.$2(n,l)
if(typeof n!=="number"){n.N()
q=1
break}if(typeof c!=="number"){A.C(c)
q=1
break}e=n+c
h=j*100
case 5:g=m.$2(e,l)
if(typeof g!=="number"){A.C(g)
q=1
break}if(!(i<=g)){q=6
break}q=7
return a1.b=h+i,1
case 7:++i
q=5
break
case 6:++j
q=3
break
case 4:case 1:return 0
case 2:return a1.c=o.at(-1),3}}}},
dU(a,b,c){return a.Y(b,new A.rd(a,0,c),t.p)},
vc(a,b,c,d){return A.xY(a,new A.rc(a,b,B.b.ag(-c,4),d))},
xY(a,b){var s=a.a
return A.at(s,144e4,new A.re(s,b),t.p)},
b_:function b_(a,b,c){this.a=a
this.b=b
this.c=c},
k7:function k7(a){this.a=a},
rV:function rV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rW:function rW(a,b){this.a=a
this.b=b},
tm:function tm(a,b){this.a=a
this.b=b},
tl:function tl(a,b,c){this.a=a
this.b=b
this.c=c},
pj:function pj(a,b){this.a=a
this.b=b},
rU:function rU(a,b){this.a=a
this.b=b},
qU:function qU(a,b){this.a=a
this.b=b},
rP:function rP(a,b){this.a=a
this.b=b},
rG:function rG(a){this.a=a},
rH:function rH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rC:function rC(a,b,c){this.a=a
this.b=b
this.c=c},
rD:function rD(a,b){this.a=a
this.b=b},
rB:function rB(a,b,c){this.a=a
this.b=b
this.c=c},
rE:function rE(a){this.a=a},
rF:function rF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rz:function rz(a,b){this.a=a
this.b=b},
rA:function rA(a,b){this.a=a
this.b=b},
r5:function r5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r4:function r4(a,b){this.a=a
this.b=b},
tt:function tt(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
tu:function tu(a){this.a=a},
ts:function ts(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
rj:function rj(a){this.a=a},
tS:function tS(a,b){this.a=a
this.b=b},
rb:function rb(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
t_:function t_(a,b,c){this.a=a
this.b=b
this.c=c},
tX:function tX(){},
rd:function rd(a,b,c){this.a=a
this.b=b
this.c=c},
rc:function rc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
re:function re(a,b){this.a=a
this.b=b},
Dk(a,b,c){return A.ak(A.as(a,b),new A.r8(c,a),t.p)},
r8:function r8(a,b){this.a=a
this.b=b},
r7:function r7(a,b,c){this.a=a
this.b=b
this.c=c},
r6:function r6(a,b,c){this.a=a
this.b=b
this.c=c},
zT(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
a.toString
s=t.j
s.a(a)
r=J.x(a)
q=r.gm(a)===3
p=d
o=d
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=d
if(!q)throw A.f(A.K("Pattern matching error"))
n.toString
r=B.c.B(A.al(n))
q=A.S(t.S)
p.toString
m=J.t(s.a(p))
while(m.k()){l=m.gn()
l.toString
q.p(0,B.c.B(A.al(l)))}m=A.b([],t.nQ)
o.toString
k=J.t(s.a(o))
j=t.u
while(k.k()){i=k.gn()
h=A.b([],j)
i.toString
s.a(i)
g=J.x(i)
f=g.h(i,0)
f.toString
f=J.t(s.a(f))
while(f.k()){e=f.gn()
e.toString
h.push(A.al(e))}f=A.uy(g.h(i,1))
m.push(new A.es(g.h(i,2)==null?d:A.Ae(g.h(i,2)),f,h))}return new A.dq(r,q,m)},
Dp(a,b,c){var s=A.wF(),r=A.u(t.S,t.db),q=A.ak(A.as(a,b),new A.rl(b,c,r,a,s),t.eu),p=q.a,o=s.a,n=A.yz(p,s,q.b?A.yb(a,b,p,o):A.vp(p,o))
A.uS(a,new A.b7(n,b.b),r)
return n},
DY(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g="pictures",f=A.E_(a,b,c),e=A.b([],t.lP),d=f.h(0,"lines")
d.toString
s=t.j
d=J.t(s.a(d))
r=t.f
while(d.k()){q=d.gn()
q.toString
e.push(r.a(q))}d=t.b8
p=A.b([],d)
for(o=e.length,n=t.L,m=t.S,l=t.H,k=0;k<e.length;e.length===o||(0,A.y)(e),++k){q=e[k]
j=q.h(0,"isLevel")
j.toString
if(A.be(j)){j=q.h(0,"ids")
j.toString
n.a(j)
i=A.uv(m)
i.A(0,j)
j=q.h(0,"box")
j.toString
p.push(new A.dN(l.a(j),i))}}o=f.h(0,g)
o.toString
s.a(o)
h=A.jI(new A.N(e,t.ow.a(new A.tC()),t.oy),r)
d=A.b([],d)
e=p.length
if(e!==0)for(e=A.i9([0,e/2|0,e-1],m),e=A.aP(e,e.r,e.$ti.c),s=e.$ti.c;e.k();){l=e.d
if(l==null)l=s.a(l)
if(l>>>0!==l||l>=p.length)return A.a(p,l)
d.push(p[l])}if(h!=null){e=h.h(0,"ids")
e.toString
d.push(new A.dN(B.aC,A.aX(n.a(e),m)))}e=J.x(o)
if(e.ga3(o)){e=e.gD(o)
e.toString
e=r.a(e).h(0,"id")
e.toString
d.push(new A.dN(B.aC,A.i9([A.m(e)],m)))}if(d.length===0||A.B6(a,b,c,d))return f
e=A.aL(f,t.N,t.X)
e.l(0,"canEdit",!1)
e.l(0,"isScan",!1)
e.l(0,"lines",B.a6)
e.l(0,g,B.a6)
return e},
B6(a,b,c,d){return A.ak(A.as(a,b),new A.no(b,c,d,a),t.y)},
wZ(b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=b8.a,b3=A.vp(b6,b2),b4=t.S,b5=A.u(b4,b4)
for(s=t.jT,r=A.Y(b3,0,s),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>"));r.k();){o=r.c
o=o>=0?new A.v(p+o,q.gn()):A.r(A.F())
b5.l(0,-o.a-1,o.b.c)}r=b6.b
n=b3.length+new A.a9(r,A.h(r).i("a9<1>")).W(0,B.ad)+1
m=n+1
q=A.eF(b8.b.h(0,b7),b5)
q.toString
p=t.G
o=t.N
l=t.X
q=A.aL(p.a(q),o,l)
q.bJ(0,new A.nd())
for(k=t.f,j=b6.a,i=0;i<4;++i){h=B.cH[i]
g=q
f=0
for(;;){if(!(k.b(g)&&f<100))break
e=g.h(0,h)
if(e!=null){q.l(0,h,e)
break}g=g.h(0,"Parent")
if(g instanceof A.q){d=g.a
if(r.u(d)){d=r.h(0,d)
d.toString
d=new A.a2(j,d)
d.t()
d.t()
d.t()
d=d.T()
g=d}else g=null}++f}}q.l(0,"Parent",new A.q(m))
d=A.u(b4,t._)
c=new A.c3(d)
c.aA(0,b7,q)
b=t.K
c.aA(0,n,A.ac(["Type","/Catalog","Pages",new A.q(m)],o,b))
c.aA(0,m,A.ac(["Type","/Pages","Count","1","Kids",A.b([new A.q(b7)],t.cH)],o,b))
b=A.u(b4,t.du)
for(s=A.Y(b3,0,s),a=J.t(s.a),a0=s.b,s=new A.z(a,a0,A.h(s).i("z<1>"));s.k();){a1=s.c
a1=a1>=0?new A.v(a0+a1,a.gn()):A.r(A.F())
a2=a1.a
a3=a1.b
a4=a3.a
if(!(a2>=0&&a2<b2.length))return A.a(b2,a2)
a1=A.eF(b2[a2].b,b5)
a1.toString
p.a(a1)
a5=A.cU(o,l)
a5.A(0,a1)
a5.l(0,"Filter",a3.b)
a5.l(0,"Length",""+a4.length)
b.l(0,a3.c,new A.eo(a4,a5))}a6=A.i9([b7,m],b4)
a7=[q]
for(b2=t.j,b4=b6.c,b5=t.h;s=a7.length,s!==0;){if(0>=s)return A.a(a7,-1)
a8=a7.pop()
if(k.b(a8))B.a.A(a7,a8.gaB())
else if(b2.b(a8))B.a.A(a7,a8)
else if(a8 instanceof A.q&&a6.p(0,a8.a)){s=a8.a
a9=b.h(0,s)
if(a9!=null){a4=a9.a
b0=a9.b
c.b4(0,s,b0,a4)
a7.push(b0)
continue}if(r.u(s)){q=r.h(0,s)
q.toString
q=new A.a2(j,q)
q.t()
q.t()
q.t()
b1=q.T()}else b1=null
if(b1!=null)q=k.b(b1)&&B.eh.v(0,b1.h(0,"Type"))
else q=!0
if(q)continue
if(k.b(b1)&&J.D(b1.h(0,"Subtype"),"/Image")){q=A.ac(["Type","/XObject","Subtype","/Image","Width","1","Height","1","BitsPerComponent","8","ColorSpace","/DeviceGray"],o,l)
p=A.cU(o,l)
p.A(0,q)
p.l(0,"Length","1")
c.b4(0,s,p,new Uint8Array(1))
continue}q=r.h(0,s)
q.toString
p=b4.h(0,s)
p.toString
d.l(0,s,A.b([A.a5(j,q,p)],b5))
a7.push(b1)}}return c.aT(A.ac(["Root",new A.q(n)],o,l))},
cC(a){return new A.P(B.D,null,null,null,B.e,a)},
wF(){var s=t.S,r=t.gi
return new A.iD(new A.i7(A.u(s,r),A.S(s),A.S(s),A.S(s),A.u(s,r),A.u(s,r)),A.b([],t.jY),A.u(s,t.X))},
xD(a,b){var s,r,q
try{r=A.k2(a,b,null)
return r}catch(q){r=A.ax(q)
if(r instanceof A.ao){s=r
throw A.f(A.cC(s.a))}else throw q}},
x3(d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Properties",d0="Font",d1="FPDF_GetSecurityHandlerRevision",d2="Resources",d3="Its lists hold locked text.",d4={},d5=d9.a,d6=d5,d7=A.eE(d6,e0),d8=e5.b
if(d8.ga3(d8)&&!A.vj(d6,e1,d7))throw A.f(A.cC("The page is drawn in another way than its instructions say."))
if(d8.J(0,new A.ns(d7)))throw A.f(B.b_)
l=A.D3(d6,e2,e1,d7,d8)
k=e3.h(0,e4)
k.toString
j=t.G
j.a(k)
i=t.N
h=t.X
s=A.aL(k,i,h)
if(d8.ga3(d8)){g=s
f=J.a7(g)
f.af(g,"Thumb")
f.af(g,"PieceInfo")}g=A.u(i,h)
f=e1.c
e=f.h(0,"XObject")
if(e instanceof A.q)e=e2.h(0,e.a)
if(j.b(e))g.A(0,e)
d=A.vn(e3,k)
c=new A.ny(e3,d)
b=c.$1(c9)
a=c.$1(d0)
a0=A.Cm(e2,e1,d8)
a1=A.yf(e1,d8).bz(a0)
j=e6.c
j.e.l(0,e4,a1)
a2=!A.y4(e2,f)
f=A.S(i)
for(a3=d8.gq(d8),a4=e1.b;a3.k();){a5=a3.gn()
if(a5>>>0!==a5||a5>=a4.length)return A.a(a4,a5)
a6=a4[a5].x
if(a6!=null){a5=a2&&!a1.v(0,a6)
a7=a6}else{a7=c8
a5=!1}if(a5)f.p(0,a7)}for(a3=A.aP(f,f.r,f.$ti.c),a4=a3.$ti.c,a5=j.b;a3.k();){a8=a3.d
a9=g.af(0,a8==null?a4.a(a8):a8)
if(a9 instanceof A.q)a5.p(0,a9.a)}for(a3=A.aP(a0,a0.r,A.h(a0).c),a4=a3.$ti.c,a5=j.c;a3.k();){a8=a3.d
b0=b.af(0,a8==null?a4.a(a8):a8)
if(b0 instanceof A.q)a5.p(0,b0.a)}b1=A.Cq(e1,d8)
for(a3=A.aP(b1,b1.r,A.h(b1).c),a4=a3.$ti.c,a5=j.d;a3.k();){a8=a3.d
b2=A.y9(d0,a.af(0,a8==null?a4.a(a8):a8))
if(b2!=null)a5.p(0,b2)}j.f.l(0,e4,A.ve(e1,d8))
d4.a=b1.a!==0
j.a.l(0,e4,A.Cj(e2,e1,d8))
b3=new A.dI($.dY())
j=e5.c
if(j.length===0)b3.p(0,l)
else{b4={}
b5=A.aT(d6,e0)
b3.p(0,B.n.ad(e1.d))
b3.p(0,l)
b3.p(0,B.n.ad(e1.e))
b4.a=0
for(a3=j.length,b6=0;b6<j.length;j.length===a3||(0,A.y)(j),++b6){a4=j[b6]
b7=a4.c
b8=a4.a
do a7="New"+b4.a++
while(g.u(a7))
g.l(0,a7,A.xQ(e6,a4.b))
a4=J.x(b7)
a5=a4.gm(b7)===4
b9=c8
c0=c8
c1=c8
if(a5){c2=a4.h(b7,0)
b9=a4.h(b7,1)
c0=a4.h(b7,2)
c1=a4.h(b7,3)}else c2=c8
if(!a5)throw A.f(A.K("Pattern matching error"))
a4=b5.bC(c2,b9,c0,c1)
a5=A.E(a4)
a8=a5.i("n(1)").a(new A.nt())
c3=b8==null||b8.Q.length===0?c8:A.El(b8,b7,b5,new A.nu(b4,d4,a,e6))
c4=c3==null
c5=c4?c8:c3.b
if(c5==null)c5=""
a5=new A.T(a4,a8,a5.i("T<1,n>")).ao(0," ")
a4=c4?c8:c3.a
if(a4==null)a4=""
b3.p(0,B.n.ad(c5+"q "+a5+" cm /"+a7+" Do Q\n"+a4))}}J.cG(s,"Contents",e6.aA(0,A.u(i,h),b3.bo()))
if(j.length!==0||f.a!==0||a0.a!==0||b1.a!==0){f=d9.b
a3=t.a
a4=t.S
if(d5.j(d1,A.b([f],a3),a4)>=0&&!k.u(d2)||k.h(0,d2) instanceof A.q)if(d5.j(d1,A.b([f],a3),a4)>=0&&A.rQ(d))throw A.f(A.cC(d3))
for(k=[new A.v(d0,d4.a),new A.v(c9,a0.a!==0)],a5=k.length,b6=0;b6<a5;++b6){a8=k[b6]
c6=a8.a
if(a8.b&&d5.j(d1,A.b([f],a3),a4)>=0&&d.h(0,c6) instanceof A.q&&A.rQ(c.$1(c6)))throw A.f(A.cC(d3))}k=A.aL(d,i,h)
k.l(0,"XObject",g)
if(d4.a)k.l(0,d0,a)
if(a0.a!==0)k.l(0,c9,b)
J.cG(s,d2,k)}if(d8.ga3(d8))try{d8=A.aT(d6,e0)
r=A.b([],t.nk)
for(k=j.length,b6=0;b6<j.length;j.length===k||(0,A.y)(j),++b6){q=j[b6]
p=null
o=q
p=o.a
n=p
if(n!=null)J.aU(r,n)}A.Dd(e6.b,e3,d8,r,e4,s,e2,new A.nv(d6,e0,e5,e1))}catch(c7){r=A.ax(c7)
if(r instanceof A.ao){m=r
throw A.f(A.cC(m.a))}else throw c7}e6.b.l(0,e4,s)},
Cq(a,b){var s,r,q,p,o,n,m,l=A.S(t.N)
for(s=b.gq(b),r=a.b;s.k();){q=s.gn()
if(q>>>0!==q||q>=r.length)return A.a(r,q)
p=r[q]
o=p.gck()
n=null
q=!1
m=p.y
if(m!=null){n=m==null?A.am(m):m
q=o.J(0,new A.pm(a))}if(q)l.p(0,n)}return l.a===0?l:l.bz(A.ve(a,b))},
xx(a,b){var s,r,q,p=A.S(t.S)
for(s=b.gq(b),r=a.b;s.k();){q=s.gn()
if(q>>>0!==q||q>=r.length)return A.a(r,q)
p.A(0,r[q].gck())}s=p.$ti
r=s.i("ce<1,bv>")
return new A.N(new A.ce(p,s.i("bv(1)").a(new A.pe(a)),r),r.i("k(e.E)").a(new A.pf()),r.i("N<e.E>"))},
Cj(a,b,c){var s,r,q,p,o,n,m,l,k=t.N,j=A.S(k)
for(s=A.xx(b,c),r=J.t(s.a),s=new A.bV(r,s.b,s.$ti.i("bV<1>")),q=b.a.a;s.k();){p=r.gn().b
if(B.a.gG(p).a===B.M){o=A.xc(a,b,B.a.gG(p)).h(0,"MCID")
if(typeof o=="string")j.p(0,o)
else j.A(0,A.S(k))}else for(n=0;m=n+1,m<B.a.gG(p).d.length;n+=2){l=B.a.gG(p).d
if(!(n<l.length))return A.a(l,n)
l=l[n]
if(B.k.ae(A.a5(q,l.b,l.c))==="/MCID"){l=B.a.gG(p).d
if(!(m<l.length))return A.a(l,m)
m=l[m]
j.p(0,B.k.ae(A.a5(q,m.b,m.c)))}}}return j},
Cm(a,b,c){var s,r,q,p,o,n,m,l=A.aX(A.xx(b,c),t.a7),k=new A.pg(b),j=t.N,i=A.S(j)
for(s=b.a.gb7(),r=s.length,q=0;q<s.length;s.length===r||(0,A.y)(s),++q){p=s[q]
if(!l.v(0,p)){o=k.$1(p)
if(o!=null)i.p(0,o)}}j=A.S(j)
for(l=A.aP(l,l.r,A.h(l).c),s=l.$ti.c;l.k();){r=l.d
if(r==null)r=s.a(r)
if(A.xO(a,b,r)!=null){n=k.$1(r)
if(n!=null){r=!i.v(0,n)
m=n}else{m=null
r=!1}if(r)j.p(0,m)}}return j},
xc(a,b,c){var s,r,q,p=b.c.h(0,"Properties")
if(p instanceof A.q)p=a.h(0,p.a)
s=t.f
if(s.b(p)){r=p.h(0,B.h.az(B.k.ae(A.a5(b.a.a,c.b,c.c)),1))
q=r instanceof A.q?a.h(0,r.a):r}else q=null
return s.b(q)?q:B.cV},
D3(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a9.a,a2=a9.b,a3=A.b([],t.hR),a4=t.S,a5=A.S(a4),a6=A.S(a4)
for(a4=A.u9(a9),s=a4.length,r=0;r<a4.length;a4.length===s||(0,A.y)(a4),++r){q={}
p=a4[r]
q.a=null
p=p.a
o=p[1]
q.a=p[3]
n=p[4]
m=p[0]
if(!b1.j_(o))continue
a6.A(0,o)
p=B.a.h(a2,J.dc(o)).gck()
a5.A(0,p.dc(0,p.$ti.i("k(a0.E)").a(new A.qN(q))))
B.a.p(a3,new A.cz(m,n," "))}for(a4=b1.bz(a6),a4=A.aP(a4,a4.r,A.h(a4).c),s=t.s,p=a4.$ti.c,l=a1.a;a4.k();){k=a4.d
if(k==null)k=p.a(k)
if(k>>>0!==k||k>=a2.length)return A.a(a2,k)
j=a2[k]
i=j.a
h=i.a
g=i.b
a5.A(0,j.gck())
f=A.b([],s)
if(h==="'")f.push("T*")
if(h==='"'&&g.length>=3){e=g.length
d=e-3
if(!(d>=0))return A.a(g,d)
d=g[d]
d=B.k.ae(A.a5(l,d.b,d.c))
e=g.length
c=e-2
if(!(c>=0))return A.a(g,c)
c=g[c]
f.push(d+" Tw "+B.k.ae(A.a5(l,c.b,c.c))+" Tc T*")}if(j.b&&j.f)f.push(A.D0(a7,b0,a2,k))
B.a.p(a3,new A.cz(i.d,i.c," "+B.a.ao(f," ")+" "))}for(a4=A.aP(a5,a5.r,a5.$ti.c),s=a4.$ti.c;a4.k();){p=a4.d
if(p==null)p=s.a(p)
k=a1.gb7()
if(p>>>0!==p||p>=k.length)return A.a(k,p)
b=A.xO(a8,a9,k[p])
if(b!=null)B.a.p(a3,b)}B.a.a1(a3,new A.qO())
a=new A.dI($.dY())
for(a4=a3.length,a0=0,r=0;r<a3.length;a3.length===a4||(0,A.y)(a3),++r,a0=m){s=a3[r]
m=s.a
a.p(0,A.a5(l,a0,s.b))
a.p(0,B.n.ad(s.c))}a.p(0,A.a5(l,a0,null))
return a.bo()},
D0(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.f(B.c0)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.ht(a,b[a0])
d=J.x(r)
s=d.gm(r)===6
q=g
p=g
o=g
if(s){n=d.h(r,0)
q=d.h(r,1)
p=d.h(r,4)
o=d.h(r,5)}else n=g
if(!s)throw A.f(A.K(f))
if(!(e>=0&&e<b.length))return A.a(b,e)
m=A.ht(a,b[e])
d=J.x(m)
s=d.gm(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.f(A.K(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.rI(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.rI(a,b[e])
if(typeof n!=="number")return n.a2()
if(typeof q!=="number")return q.a2()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.f(A.cC("The text has no size."))
if(typeof l!=="number")return l.aF()
if(typeof p!=="number")return A.C(p)
if(typeof k!=="number")return k.aF()
if(typeof o!=="number")return A.C(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.aE(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
xO(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(c.a!=="BDC"||c.b.length<2)return null
s=b.a
r=B.a.gG(c.b)
if(A.y8(s,c))return new A.cz(r.c,r.b,"<<>>")
if(r.a===B.M){q=A.xc(a,b,r)
if(!B.bw.J(0,new A.qM(q)))return null
p=q.h(0,"MCID")
o=typeof p=="string"?"<</MCID "+p+">>":"<<>>"
return new A.cz(r.c,r.b,o)}o=A.b([],t.s)
for(n=r.d,m=s.a,l=0;k=l+1,j=n.length,k<j;l+=2){if(!(l<j))return A.a(n,l)
j=n[l]
if(!B.bw.v(0,B.k.ae(A.a5(m,j.b,j.c)))){if(!(l<n.length))return A.a(n,l)
j=n[l]
j=B.k.ae(A.a5(m,j.b,j.c))
if(!(k<n.length))return A.a(n,k)
k=n[k]
o.push(j+" "+B.k.ae(A.a5(m,k.b,k.c)))}}if(o.length===(j/2|0))return null
return new A.cz(r.c,r.b,"<<"+B.a.ao(o," ")+">>")},
uT(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.S,a0=A.S(a)
for(s=A.Y(A.eE(a1,a2),0,a),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),p=a3.b;s.k();){o=s.c
o=o>=0?new A.v(q+o,r.gn()):A.r(A.F())
if(p.v(0,o.a))a0.p(0,o.b)}n=A.aT(a1,a2).gjJ()
s=t.cR
r=A.b([],s)
for(q=t.a,m=0;m<a1.j("FPDFPage_CountObjects",A.b([a2],q),a);++m){l=a1.j("FPDFPage_GetObject",A.b([a2,m],q),a)
p=a0.v(0,l)
if(!p){p=a1.j("FPDFPageObj_GetType",A.b([l],q),a)
r.push(new A.d3(A.bN(a1,l),p))}}for(a=a3.c,a0=a.length,q=t.u,k=0;k<a.length;a.length===a0||(0,A.y)(a),++k){p=a[k]
j=p.c
i=p.a
p=A.b([],s)
o=J.x(j)
h=n.$4(o.h(j,0),o.h(j,1),o.h(j,2),o.h(j,3))
o=J.x(h)
if(o.gm(h)===6){g=o.h(h,0)
f=o.h(h,1)
e=o.h(h,2)
d=o.h(h,3)
c=o.h(h,4)
b=o.h(h,5)
p.push(new A.d3(A.b([c+Math.min(g,0)+Math.min(e,0),b+Math.min(f,0)+Math.min(d,0),c+Math.max(g,0)+Math.max(e,0),b+Math.max(f,0)+Math.max(d,0)],q),3))}if(i!=null)for(m=0;m<B.c.aX(A.x4(i).length/255);++m)p.push(new A.d3(null,1))
B.a.A(r,p)}return r},
uS(a,b,c){return A.ak(A.as(a,b),new A.nO(c,a),t.o)},
Do(a,b,c,d,e,f){return A.ak(A.as(a,b),new A.ri(c,a,d,e,f),t.C)},
dq:function dq(a,b,c){this.a=a
this.b=b
this.c=c},
rl:function rl(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
rk:function rk(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
tC:function tC(){},
no:function no(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nm:function nm(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
nn:function nn(a,b){this.a=a
this.b=b},
nd:function nd(){},
iD:function iD(a,b,c){this.c=a
this.a=b
this.b=c},
ns:function ns(a){this.a=a},
ny:function ny(a,b){this.a=a
this.b=b},
nt:function nt(){},
nu:function nu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nv:function nv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pm:function pm(a){this.a=a},
pe:function pe(a){this.a=a},
pf:function pf(){},
pg:function pg(a){this.a=a},
qN:function qN(a){this.a=a},
qO:function qO(){},
qM:function qM(a){this.a=a},
nO:function nO(a,b){this.a=a
this.b=b},
nN:function nN(a,b){this.a=a
this.b=b},
nM:function nM(a,b){this.a=a
this.b=b},
nL:function nL(a,b){this.a=a
this.b=b},
ri:function ri(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
rg:function rg(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
rh:function rh(a){this.a=a},
rf:function rf(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bS:function bS(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eE(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.e8.v(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
bN(a,b){return A.at(a,16,new A.qV(a,b),t.H)},
ht(a,b){return A.at(a,24,new A.tk(a,b),t.H)},
rI(a,b){return A.at(a,4,new A.rJ(a,b),t.i)},
yy(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="FPDFPageObj_GetType"
if(a1.gL(a1)||!A.vj(a,a2,a0))return a1
s=A.u9(a2)
r=t.S
q=A.S(r)
for(p=s.length,o=0;o<s.length;s.length===p||(0,A.y)(s),++o)q.A(0,s[o].a[1])
p=A.S(r)
for(n=a1.gq(a1);n.k();){m=n.gn()
if(m>=0&&m<a0.length)p.p(0,m)}for(n=s.length,o=0;o<s.length;s.length===n||(0,A.y)(s),++o){m=s[o].a
if(J.ba(m[1],a1.gaY(a1)))p.A(0,m[1])}l=A.aT(a,b)
n=A.b([],t.t)
for(m=A.Y(a0,0,r),k=J.t(m.a),j=m.b,m=new A.z(k,j,A.h(m).i("z<1>")),i=t.a;m.k();){h=m.c
h=h>=0?new A.v(j+h,k.gn()):A.r(A.F())
g=h.a
f=h.b
if(!p.v(0,g)&&!q.v(0,g)&&a.j(c,A.b([f],i),r)===1)if(A.j_(a,l,f)===B.ac)n.push(g)}if(n.length===0){r=A.aX(a1,r)
r.A(0,p)
return r}m=A.aX(a1,r)
m.A(0,p)
k=A.S(r)
for(j=A.aP(p,p.r,p.$ti.c),h=j.$ti.c;j.k();){e=j.d
if(e==null)e=h.a(e)
if(!q.v(0,e)){if(e>>>0!==e||e>=a0.length)return A.a(a0,e)
d=a.j(c,A.b([a0[e]],i),r)!==1}else d=!1
if(d)k.p(0,e)}m.A(0,A.CV(a,a0,n,k))
m.A(0,A.Bb(a,b,l,a0,n,p,q))
return m},
CV(a,b,c,d){var s,r,q,p=A.b([],t.b)
for(s=A.aP(d,d.r,A.h(d).c),r=s.$ti.c;s.k();){q=s.d
if(q==null)q=r.a(q)
if(q>>>0!==q||q>=b.length)return A.a(b,q)
p.push(A.bN(a,b[q]))}s=A.E(c)
return new A.N(c,s.i("k(1)").a(new A.qx(a,b,p)),s.i("N<1>"))},
Bb(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null
if(!a7.J(0,new A.nU(a2,a5)))return B.y
s=A.uZ(a2,a3,a4)
r=A.fj(a6,A.E(a6).c)
q=r.gaY(r)
r=t.v
p=A.b([],r)
o=A.b([],r)
for(r=t.S,n=A.Y(a5,0,r),m=J.t(n.a),l=n.b,n=new A.z(m,l,A.h(n).i("z<1>")),k=s==null,j=t.a;n.k();){i=n.c
i=i>=0?new A.v(l+i,m.gn()):A.r(A.F())
h=i.a
g=i.b
if(a2.j("FPDFPageObj_GetType",A.b([g],j),r)!==1)f=a1
else if(q.$1(h))f=o
else{i=a7.v(0,h)||a8.v(0,h)||A.j_(a2,a4,g)===B.am?p:a1
f=i}if(f!=null)B.a.p(f,A.iZ(a2,a4,h,g,k?a1:s.h(0,g),!0))}e=A.j4(p,A.xH(a2,a3,a4))
d=new A.nX(e)
c=A.wE(o,d.$1(new A.nV(a7)))
if(k||e==null)b=a1
else{n=A.b([],t.bz)
for(m=d.$1(new A.nW(a7)),l=m.length,a=0;a<m.length;m.length===l||(0,A.y)(m),++a)n.push(c.fF(m[a]))
b=n}if(b==null||B.a.v(b,a1))throw A.f(B.c2)
r=A.S(r)
for(n=b.length,a=0;a<b.length;b.length===n||(0,A.y)(b),++a){a0=b[a]
if(a0!=null)r.A(0,a0)}return r},
E4(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="FPDFPageObj_GetType",a=A.aT(a2,a3),a0=A.eE(a2,a3),a1=A.uZ(a2,a3,a)
if(a1==null)throw A.f(B.eE)
s=t.S
r=A.S(s)
for(q=A.u9(a5),p=q.length,o=0;o<q.length;q.length===p||(0,A.y)(q),++o)r.A(0,q[o].a[1])
n=A.b([],t.v)
m=A.b([],t.cI)
q=t.b
l=A.b([],q)
k=A.b([],q)
for(q=A.Y(a0,0,s),p=J.t(q.a),j=q.b,q=new A.z(p,j,A.h(q).i("z<1>")),i=t.a;q.k();){h=q.c
h=h>=0?new A.v(j+h,p.gn()):A.r(A.F())
g=h.a
f=h.b
if(a2.j(b,A.b([f],i),s)!==1){if(r.v(0,g))continue
e=A.dT(a,A.bN(a2,f))
if(e!=null)B.a.p(a4.v(0,g)?l:k,e)}else if(r.v(0,g)||A.j_(a2,a,f)!==B.ac)if(a4.v(0,g))B.a.p(n,A.iZ(a2,a,g,f,a1.h(0,f),!0))
else{h=a1.h(0,f)
B.a.p(m,h==null?B.aA:h)}}a1.a5(0,new A.tT(A.fj(a0,A.E(a0).c),a2,m))
for(d=0;d<a2.j("FPDFPage_CountObjects",A.b([a3],i),s);++d){f=a2.j("FPDFPage_GetObject",A.b([a3,d],i),s)
if(a2.j(b,A.b([f],i),s)!==5)continue
c=A.dT(a,A.bN(a2,f))
if(c!=null)B.a.p(k,c)}return A.A5(l,n,k,m)},
vj(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cQ(r,t.S).Z(0,new A.t0(b,a,c))},
xg(a,b,c){return B.a.J(c,new A.oG(a,b,b.gbl()*b.gb5()))},
E_(a,b,c){return A.ak(A.as(a,b),new A.tM(c,b,a),t.G)},
D7(d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Pattern matching error",d0=A.u(t.S,t.G)
for(s=A.u9(d4),r=s.length,q=t.N,p=t.X,o=d2.d-d2.b,n=(d2.e&1)===0,m=d2.c-d2.a,l=0;l<s.length;s.length===r||(0,A.y)(s),++l){k=s[l].a
j=k[1]
i=k[2]
k=J.a7(j)
h=A.bN(d1,B.a.h(d3,k.gD(j)))
g=A.dT(d2,h)
if(g==null)continue
f=A.ht(d1,B.a.h(d3,k.gD(j)))
e=J.x(f)
d=e.gm(f)===6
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
if(!d)throw A.f(A.K(c9))
a3=d2.aS(a0,a1)
a4=a3.a
a5=a3.b
if(typeof a0!=="number")return a0.N()
if(typeof a2!=="number")return A.C(a2)
if(typeof a1!=="number")return a1.N()
if(typeof c!=="number")return A.C(c)
a6=d2.aS(a0+a2,a1+c)
a7=a6.a
if(typeof b!=="number")return A.C(b)
if(typeof a!=="number")return A.C(a)
a8=d2.aS(a0+b,a1+a)
a9=a8.b
e=J.x(h)
d=e.gm(h)===4
b0=c8
b1=c8
b2=c8
if(d){b3=e.h(h,0)
b0=e.h(h,1)
b1=e.h(h,2)
b2=e.h(h,3)}else b3=c8
if(!d)throw A.f(A.K(c9))
b4=i.$1(d2.bA(b3,b0,b1,b2))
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
if(!d)throw A.f(A.K(c9))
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
if(!d)throw A.f(A.K(c9))
e=n?m:o
if(typeof c3!=="number")return c3.aF()
if(typeof b9!=="number")return b9.ak()
c4=!1
if(b9>c3-e){e=n?o:m
if(typeof c0!=="number")return c0.aF()
if(typeof b6!=="number")return b6.ak()
if(b6>c0-e){if(typeof b7!=="number")return A.C(b7)
if(typeof c1!=="number")return A.C(c1)
e=n?m:o
if(b9+b7<c3+c1+e){if(typeof b8!=="number")return A.C(b8)
if(typeof c2!=="number")return A.C(c2)
e=n?o:m
if(b6+b8<c0+c2+e){e=b4.d
e=e>=0.1&&e<2000}else e=c4}else e=c4
c4=e}}c5=c4&&a7>a4&&a9<a5&&Math.abs(a6.b-a5)<0.01*(a7-a4)&&Math.abs(a8.a-a4)<0.01*(a5-a9)
k=k.gD(j)
e=b4.a
d=b4.x
c6=b4.y
c7=c5?b5:g
d0.l(0,k,A.ac(["ids",j,"text",e,"isRightToLeft",d,"isRightAligned",c6,"box",c7,"area",g,"baseline",b4.c,"isLevel",c5,"size",b4.d,"color",b4.e,"isBold",b4.r,"isItalic",b4.w,"family",b4.f,"runs",b4.z],q,p))}return d0},
Bj(a,b,c){var s,r,q=null,p=null,o=A.tv(a,b)
q=o.a
p=o.b
if(J.a8(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.k2(q,J.a_(p,c),null)
return s}catch(r){s=A.ax(r)
if(s instanceof A.c9)throw r
else if(s instanceof A.ao)return null
else throw r}},
dT(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.x(b),f=g.gm(b)===4,e=i,d=i,c=i
if(f){s=g.h(b,0)
e=g.h(b,1)
d=g.h(b,2)
c=g.h(b,3)}else s=i
if(!f)throw A.f(A.K(h))
r=a.bA(s,e,d,c)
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
if(!f)throw A.f(A.K(h))
m=Math.max(A.b1(n),0)
l=Math.max(A.b1(q),0)
if(typeof n!=="number")return n.N()
if(typeof p!=="number")return A.C(p)
k=Math.min(n+p,a.gbl())
if(typeof q!=="number")return q.N()
if(typeof o!=="number")return A.C(o)
j=Math.min(q+o,a.gb5())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
Cc(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=A.b([],t.v)
for(s=t.S,r=A.Y(d,0,s),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.a,n=e.b;r.k();){m=r.c
m=m>=0?new A.v(p+m,q.gn()):A.r(A.F())
l=m.a
k=m.b
if(a.j("FPDFPageObj_GetType",A.b([k],o),s)===1){if(!(l>=0&&l<n.length))return A.a(n,l)
m=!n[l].r}else m=!1
if(m)if(A.j_(a,c,k)===B.am)j.push(A.iZ(a,c,l,k,f.h(0,k),!1))}return A.j4(j,A.xH(a,b,c))},
xH(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3="Pattern matching error",b4=A.b([],t.kd),b5=t.a,b6=t.S,b7=t.H,b8=t.y,b9=1e5,c0=0
for(;;){if(!(c0<c1.j("FPDFPage_CountObjects",A.b([c2],b5),b6)&&b9>0))break
A:{s=c1.j("FPDFPage_GetObject",A.b([c2,c0],b5),b6)
if(c1.j("FPDFPageObj_GetType",A.b([s],b5),b6)!==2)break A;--b9
r=A.bN(c1,s)
q=J.x(r)
p=q.gm(r)===4
o=b2
n=b2
m=b2
if(p){l=q.h(r,0)
o=q.h(r,1)
n=q.h(r,2)
m=q.h(r,3)}else l=b2
if(!p)throw A.f(A.K(b3))
if(typeof n!=="number")return n.aF()
if(typeof l!=="number")return A.C(l)
k=n-l
if(typeof m!=="number")return m.aF()
if(typeof o!=="number")return A.C(o)
j=m-o
if(Math.max(k,j)<4)break A
i=new A.pY(c3,b4)
if(k<=3){q=(l+n)/2
i.$5$isLine(q,o,q,m,!0)
break A}else if(j<=3){q=(o+m)/2
i.$5$isLine(l,q,n,q,!0)
break A}h=A.at(c1,8,new A.pZ(c1,s),b8)
g=A.ht(c1,s)
q=J.x(g)
p=q.gm(g)===6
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
if(!p)throw A.f(A.K(b3))
a0=Math.min(b9,c1.j("FPDFPath_CountSegments",A.b([s],b5),b6))
b9-=a0
for(a1=b2,a2=a1,a3=0;a3<a0;++a3,a1=a9,a2=a8){a4=c1.j("FPDFPath_GetPathSegment",A.b([s,a3],b5),b6)
a5=A.at(c1,8,new A.q_(c1,a4),b7)
q=J.x(a5)
p=q.gm(a5)===2
if(p){a6=q.h(a5,0)
a7=q.h(a5,1)}else{a7=b2
a6=a7}if(!p)throw A.f(A.K(b3))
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
Bo(a,b,c,d){var s,r,q,p,o,n,m,l="FPDFTextObj_GetTextRenderMode",k=A.fj(c,A.E(c).c),j=A.b([],t.v)
for(s=t.S,r=A.Y(c,0,s),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.a;r.k();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.r(A.F())
m=n.b
if(a.j("FPDFPageObj_GetType",A.b([m],o),s)===1&&a.j(l,A.b([m],o),s)===7)j.push(A.iZ(a,b,n.a,m,d.h(0,m),!0))}for(r=d.gaN(),r=r.gq(r);r.k();){q=r.gn()
m=q.a
d=q.b
if(!k.v(0,m))if(B.bv.v(0,a.j(l,A.b([m],o),s))||A.nS(a,m)>>>24===0||J.hv(d,new A.ov(b)))j.push(A.Cr(m,d))}return j},
BO(a,b){return B.bv.v(0,a.j("FPDFTextObj_GetTextRenderMode",A.b([b],t.a),t.S))||A.nS(a,b)>>>24===0},
Cr(a,b){var s,r,q,p,o,n,m=J.a7(b),l=m.gD(b),k=l.c,j=l.d,i=m.gG(b).c-k,h=m.gG(b).d-j
if(i<0){i=-i
h=-h}s=A.b([],t.b)
for(m=m.gq(b);m.k();)s.push(m.gn().e)
m=t.lg
r=t.nE
q=new A.T(s,m.a(new A.pp()),r).W(0,B.r)
p=new A.T(s,m.a(new A.pq()),r).W(0,B.r)
o=new A.T(s,m.a(new A.pr()),r).W(0,B.p)-q
n=new A.T(s,m.a(new A.ps()),r).W(0,B.p)-p
r=Math.atan2(h,i)
m=i>=Math.abs(h)?n:o
s=o>0&&n>0?A.b([q,p,o,n],t.u):null
return A.uE(r,s,0,a,!1,b,new A.dQ("plain",!1,!1),m,k,j)},
j_(a,b,c){var s,r,q,p,o,n,m,l,k=null,j=a.j("FPDFTextObj_GetTextRenderMode",A.b([c],t.a),t.S)
if(j!==3)s=j===0&&A.nS(a,c)>>>24===0
else s=!0
if(s)return B.ac
if(j>3)return B.eS
r=A.ht(a,c)
s=J.x(r)
q=s.gm(r)===6
p=k
o=k
n=k
if(q){m=s.h(r,0)
p=s.h(r,1)
o=s.h(r,2)
n=s.h(r,3)}else m=k
if(!q)throw A.f(A.K("Pattern matching error"))
if(!(Math.sqrt(m*m+p*p)>0&&Math.abs(A.rI(a,c))*Math.sqrt(o*o+n*n)>0.5))return B.ac
l=A.bN(a,c)
s=J.x(l)
return s.h(l,2)<=s.h(l,0)||s.h(l,3)<=s.h(l,1)||A.dT(b,l)!=null?B.am:B.ac},
iZ(b7,b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="Pattern matching error",a9=A.ht(b7,c0),b0=J.x(a9),b1=b0.gm(a9)===6,b2=a7,b3=a7,b4=a7,b5=a7,b6=a7
if(b1){s=b0.h(a9,0)
b2=b0.h(a9,1)
b3=b0.h(a9,2)
b4=b0.h(a9,3)
b5=b0.h(a9,4)
b6=b0.h(a9,5)}else s=a7
if(!b1)throw A.f(A.K(a8))
r=A.rI(b7,c0)
q=b8.aS(b5,b6)
p=q.a
o=q.b
if(typeof b5!=="number")return b5.N()
if(typeof s!=="number")return A.C(s)
if(typeof b6!=="number")return b6.N()
if(typeof b2!=="number")return A.C(b2)
n=b8.aS(b5+s,b6+b2)
if(typeof b3!=="number")return A.C(b3)
if(typeof b4!=="number")return A.C(b4)
m=b8.aS(b5+b3,b6+b4)
l=r<0?-1:1
k=A.bN(b7,c0)
b0=J.x(k)
b1=b0.gm(k)===4
j=a7
i=a7
h=a7
if(b1){g=b0.h(k,0)
j=b0.h(k,1)
i=b0.h(k,2)
h=b0.h(k,3)}else g=a7
if(!b1)throw A.f(A.K(a8))
b0=t.a
b1=t.S
f=b7.j("FPDFTextObj_GetFont",A.b([c0],b0),b1)
e=A.Bp(b7,f)
d=n.b-o
c=n.a-p
b=Math.atan2(d*l,c*l)
a=m.b-o
a0=m.a-p
a1=Math.sqrt(a0*a0+a*a)
if(!c2)a2=A.dT(b8,k)
else{if(typeof i!=="number")return i.ak()
if(typeof g!=="number")return A.C(g)
if(i>g){if(typeof h!=="number")return h.ak()
if(typeof j!=="number")return A.C(j)
a2=h>j}else a2=!1
a2=a2?b8.bA(g,j,i,h):a7}a3=$.z0()
if(!a3.b.test(e))a3=c1==null?B.aA:c1
else{a3=A.b([],t.Q)
a4=J.t(c1==null?B.aA:c1)
while(a4.k()){a5=a4.gn()
a6=a5.a
a3.push(a6>32&&a6<256?new A.ab(0,a5.b,a5.c,a5.d,a5.e,a5.f):a5)}}return A.uE(b,a2,A.nS(b7,c0),b9,c*a-d*a0>0,a3,A.Cf(b7,f,e,b7.j("FPDFTextObj_GetTextRenderMode",A.b([c0],b0),b1)===2),Math.abs(r)*a1,p,o)},
nS(a,b){return A.at(a,16,new A.nT(a,b),t.S)},
Bp(a,b){var s=b===0?0:a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],t.a),t.S)
if(s<=1)return""
return A.at(a,s,new A.ow(a,b,s),t.N)},
Cf(a,b,c,d){var s,r,q,p
if(b===0)return new A.dQ("plain",d,!1)
s=new A.pd(a.j("FPDFFont_GetFlags",A.b([b],t.a),t.S))
r=B.h.v(c,A.af("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe",!0,!1,!1))
q=d||s.$1(262144)||B.h.v(c,A.af("bold|black|heavy",!0,!1,!1))
p=s.$1(64)||B.h.v(c,A.af("italic|oblique",!0,!1,!1))
if(s.$1(1)||B.h.v(c,A.af("mono|courier|consolas|menlo",!0,!1,!1)))s="fixed"
else{if(!r)s=s.$1(2)||B.h.v(c,A.af("serif|times|georgia|garamond|cambria|palatino|roman|bookman",!0,!1,!1))
else s=!1
s=s?"serif":"plain"}return new A.dQ(s,q,p)},
uZ(a,b,c){var s,r,q,p,o,n,m,l,k=t.a,j=t.S,i=a.j("FPDFText_LoadPage",A.b([b],k),j)
if(J.D(i,0))return B.cU
s=A.u(j,t.ov)
try{n={}
r=a.j("FPDFText_CountChars",A.b([A.m(i)],k),j)
m=r
if(typeof m!=="number")return m.ak()
if(m>2e5)return null
q=A.b([],t.t)
p=0
for(;;){m=p
l=r
if(typeof m!=="number")return m.bd()
if(typeof l!=="number")return A.C(l)
if(!(m<l))break
m=p
J.aU(q,a.j("FPDFText_GetUnicode",A.b([A.m(i),A.m(m)],k),j))
m=p
if(typeof m!=="number")return m.N()
p=m+1}o=q
n.a=!1
n.b=0
A.at(a,48,new A.p9(n,a,i,o,c,s),t.P)
q=s
A.DP(new A.az(q,A.h(q).i("az<2>")))}finally{a.j("FPDFText_ClosePage",A.b([A.m(i)],k),t.n)}return s},
qV:function qV(a,b){this.a=a
this.b=b},
tk:function tk(a,b){this.a=a
this.b=b},
rJ:function rJ(a,b){this.a=a
this.b=b},
qx:function qx(a,b,c){this.a=a
this.b=b
this.c=c},
qw:function qw(a,b){this.a=a
this.b=b},
nU:function nU(a,b){this.a=a
this.b=b},
nX:function nX(a){this.a=a},
nV:function nV(a){this.a=a},
nW:function nW(a){this.a=a},
tT:function tT(a,b,c){this.a=a
this.b=b
this.c=c},
t0:function t0(a,b,c){this.a=a
this.b=b
this.c=c},
oG:function oG(a,b,c){this.a=a
this.b=b
this.c=c},
tM:function tM(a,b,c){this.a=a
this.b=b
this.c=c},
tL:function tL(a,b){this.a=a
this.b=b},
tJ:function tJ(a,b){this.a=a
this.b=b},
tK:function tK(){},
pY:function pY(a,b){this.a=a
this.b=b},
pZ:function pZ(a,b){this.a=a
this.b=b},
pX:function pX(){},
q_:function q_(a,b){this.a=a
this.b=b},
ov:function ov(a){this.a=a},
pp:function pp(){},
pq:function pq(){},
pr:function pr(){},
ps:function ps(){},
hf:function hf(a,b){this.a=a
this.b=b},
nT:function nT(a,b){this.a=a
this.b=b},
ow:function ow(a,b,c){this.a=a
this.b=b
this.c=c},
pd:function pd(a){this.a=a},
p9:function p9(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
pa:function pa(a,b,c){this.a=a
this.b=b
this.c=c},
zG(){var s=t.S,r=t.gi
return new A.i7(A.u(s,r),A.S(s),A.S(s),A.S(s),A.u(s,r),A.u(s,r))},
y9(a,b){var s,r,q,p,o,n="ToUnicode"
A:{s=null
if(b instanceof A.q){r=b.a
s=r
break A}q=!1
if(t.f.b(b)){p=b.h(0,n)
if(p==null)o=b.u(n)
else o=!0
if(o)if(p instanceof A.q){r=p.a
q=a==="Font"}else r=s
else r=s}else r=s
if(q){s=r
break A}break A}return s},
ve(a,b){var s,r,q,p,o=A.S(t.N)
for(s=A.Y(a.b,0,t.bJ),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.F())
if(!b.v(0,p.a)){p=p.b.y
if(p!=null)o.p(0,p)}}return o},
yf(a,b){var s,r,q,p,o,n,m,l=A.S(t.N)
for(s=A.Y(a.b,0,t.bJ),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.F())
if(!b.v(0,p.a)){p=p.b.x
if(p!=null)l.p(0,p)}}for(s=a.a,r=s.gb7(),q=r.length,p=t.A,s=s.a,o=0;o<r.length;r.length===q||(0,A.y)(r),++o){n=r[o]
m=n.b
if(n.a==="BDC"){n=A.jJ(m,p)
n=(n==null?null:n.a)===B.M}else n=!1
if(n){n=B.a.gG(m)
l.p(0,B.h.az(B.k.ae(A.a5(s,n.b,n.c)),1))}}return l},
E0(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=a.a
if(new A.az(j,A.h(j).i("az<2>")).J(0,new A.tO()))A.CA(j,e,c,b)
for(j=[new A.v("XObject",a.b),new A.v("Properties",a.c),new A.v("Font",a.d)],s=j.length,r=a.e,q=a.f,p=0;p<s;++p){o=j[p]
n=o.a
m=o.b
if(m.gL(m))continue
for(o=m.bz(A.CR(n,m,n==="Font"?q:r,e,d,b)),l=A.h(o),k=new A.cw(o,o.r,l.i("cw<1>")),k.c=o.e,l=l.c;k.k();){o=k.d
b.l(0,o==null?l.a(o):o,null)}}},
CA(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a6.d
a4===$&&A.j()
a4=a4.h(0,"Root")
if(a4 instanceof A.q)a4=a6.h(0,a4.a)
a4.toString
s=t.f
r=s.a(a4).h(0,"StructTreeRoot")
if(r instanceof A.q)r=a6.h(0,r.a)
if(!s.b(r))return
q=A.b([],t.mr)
a4=t.S
p=A.S(a4)
o=A.S(a4)
a4=t.i5
n=A.b([new A.dP(-1,a3,r.h(0,"K"))],a4)
for(m=t.j,l=a6.b,k=a6.a;j=n.length,j!==0;){i={}
i.a=null
if(0>=j)return A.a(n,-1)
h=n.pop()
g=h.c
f=h.b
i.a=h.a
e=new A.pM(i,a5,q,p)
if(typeof g=="string"){e.$2(f,g)
continue}j=g instanceof A.q
if(j&&!o.p(0,g.a))continue
if(j){d=g.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a2(k,d)
d.t()
d.t()
d.t()
d=d.T()
c=d}else c=a3}else c=g
if(m.b(c)){j=A.b([],a4)
for(d=J.t(c);d.k();){b=d.gn()
j.push(new A.dP(i.a,f,b))}B.a.A(n,j)}else if(s.b(c))if(c.u("MCID")){j=c.h(0,"Pg")
if(j==null)j=f
d=c.h(0,"MCID")
if(d instanceof A.q){d=d.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a2(k,d)
d.t()
d.t()
d.t()
d=d.T()}else d=a3}e.$2(j,d)}else if(c.u("K")){j=j?g.a:a3
B.a.p(q,new A.fZ(i.a,j,c))
j=c.h(0,"K")
d=c.h(0,"Pg")
if(d==null)d=f
B.a.p(n,new A.dP(q.length-1,d,j))}}for(a4=A.aP(p,p.r,p.$ti.c),s=t.G,m=t.N,l=t.X,k=a7.b,j=a4.$ti.c,d=a7.a;a4.k();){a=a4.d
if(a==null)a=j.a(a)
if(a>>>0!==a||a>=q.length)return A.a(q,a)
a0=q[a]
a1=a0.b
if(!B.bt.J(0,a0.c.gby()))continue
if(a1==null)throw A.f(B.eD)
if(k.u(a1)){a=k.h(0,a1)
a.toString
a=new A.a2(d,a)
a.t()
a.t()
a.t()
a=a.T()}else a=a3
a.toString
s.a(a)
a2=A.cU(m,l)
a2.A(0,a)
a2.bJ(0,new A.pL())
a8.l(0,a1,a2)}},
CR(c9,d0,d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=new A.qp(d4,d2),c3=t.S,c4=A.S(c3),c5=A.aX(d3,c3),c6=A.S(c3),c7=new A.qm(new A.qq(),A.u(c3,t.dV),c9,new A.ql(c2),d0,A.u(c3,t.y),d2),c8=A.u(c3,t.X)
c3=t.K
s=A.u(c3,t.hC)
r=A.u(c3,t.gi)
q=A.S(c3)
for(c3=d3.length,p=t.t,o=t.f,n=d2.b,m=t.G,l=d2.a,k=0;k<d3.length;d3.length===c3||(0,A.y)(d3),++k){j=d3[k]
i={}
i.a=null
h=new A.q(j)
g=0
for(;;){f=!1
if(!(h instanceof A.q&&g<100))break
e=h.a
d=e===j
if(d)c=c2.$1(e)
else{b=c8.h(0,e)
if(b==null){b=c2.$1(e)
c8.l(0,e,b)
c=b}else c=b}if(!o.b(c))break
a=c.h(0,"Resources")
b=a instanceof A.q
if(b){a0=a.a
if(c8.h(0,a0)==null)c8.l(0,a0,c2.$1(a0))}a1=b?c8.h(0,a.a):a
if(m.b(a1)){c5.p(0,e)
if(b)c6.p(0,a.a)
f=b||!d
i.a=a1
break}h=c.h(0,"Parent");++g}d=i.a
if(d==null)continue
a2=d.h(0,c9)
if(a2 instanceof A.q)c6.p(0,a2.a)
i.b=null
d=i.a
if(f){b=s.h(0,d)
if(b==null){b=c7.$1(i.a)
s.l(0,d,b)
a3=b}else a3=b}else a3=c7.$1(d)
a4=i.b=a3.b
a5=a3.a
if(a4.gL(a4))continue
if(n.u(j)){d=n.h(0,j)
d.toString
d=new A.a2(l,d)
d.t()
d.t()
d.t()
d=d.T()}else d=null
d.toString
a6=A.cD(o.a(d).h(0,"Contents"))
a7=d1.h(0,j)
if(a7==null)if(a5)a7=null
else{d=i.a
d=new A.v(a6,f?d:A.cD(d))
b=r.h(0,d)
if(b==null){b=new A.qr(i,d2,j,c9).$0()
r.l(0,d,b)
d=b}else d=b
a7=d}if(!q.p(0,new A.v(i.b,a7)))continue
d=A.b([],p)
for(b=i.b.gaN(),b=b.gq(b),a0=!a5;b.k();){a8=b.gn()
a9=a8.a
e=a8.b
if(!a0||a7.v(0,a9))d.push(e)}c4.A(0,d)}for(c3=new A.a1(n,n.r,n.e,A.h(n).i("a1<1>")),p=t.j,n=c9==="Font",m=t.N,l=t.aA;c3.k();){d=c3.d
b0=A.b([new A.v(c2.$1(d),B.e)],l)
while(b=b0.length,b!==0){if(0>=b)return A.a(b0,-1)
b1=b0.pop()
b2=b1.a
b3=b1.b
if(n){b=J.x(b3)
b4=b.gm(b3)>1&&J.D(b.gG(b3),"ToUnicode")}else b4=!1
if(b4){b=J.x(b3)
b5=b.ah(b3,0,b.gm(b3)-1)}else b5=b3
if(o.b(b2)){b=A.b([],l)
for(a0=b2.gaN(),a0=a0.gq(a0);a0.k();){a8=a0.gn()
b6=a8.a
b2=a8.b
a8=A.w(b3,m)
a8.push(A.O(b6))
b.push(new A.v(b2,a8))}B.a.A(b0,b)}else if(p.b(b2)){b=A.b([],l)
for(a0=J.t(b2);a0.k();){b7=a0.gn()
a8=A.w(b3,m)
a8.push("")
b.push(new A.v(b7,a8))}B.a.A(b0,b)}else if(b2 instanceof A.q){b8=c5.v(0,d)
b9=c6.v(0,d)
b=b2.a
if(d0.v(0,b)){if(b8){a0=J.x(b5)
a0=a0.gm(b5)===3&&a0.h(b5,0)==="Resources"&&a0.h(b5,1)===c9}else a0=!1
c0=!0
if(!a0)if(b9){a0=J.x(b5)
if(a0.gm(b5)!==1)a0=a0.gm(b5)===2&&a0.h(b5,0)===c9
else a0=c0
c0=a0}else c0=!1
if(!c0)c4.p(0,b)}else if(c6.v(0,b)){b=!1
if(b8){a0=J.x(b5)
if(a0.h(b5,0)==="Resources")if(a0.gm(b5)!==1)b=a0.gm(b5)===2&&a0.h(b5,1)===c9
else b=!0}if(!b)if(b9){b=J.x(b5)
b=b.gm(b5)===1&&b.h(b5,0)===c9
c1=b}else c1=!1
else c1=!0
if(!c1)return d0}}}}return c4},
y4(a,b){var s,r=b.h(0,"XObject")
if(r instanceof A.q)r=a.h(0,r.a)
A:{if(t.f.b(r)){s=r.gaB()
s=s.aQ(s,a.gje(),t.X).J(0,new A.rN())
break A}s=!1
break A}return s},
i7:function i7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
tO:function tO(){},
pM:function pM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pL:function pL(){},
qp:function qp(a,b){this.a=a
this.b=b},
ql:function ql(a){this.a=a},
qq:function qq(){},
qm:function qm(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
qn:function qn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qo:function qo(a,b){this.a=a
this.b=b},
qr:function qr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rN:function rN(){},
uE(a,b,c,d,e,f,g,h,i,j){return new A.V(d,i,j,a,e,h,b,f,c,g)},
wz(a){var s,r,q
t.T.a(a)
s=a.e
r=s.length
if(2>=r)return A.a(s,2)
q=!1
if(s[2]>0){if(3>=r)return A.a(s,3)
if(s[3]>0){s=a.a
s=s!==32&&s!==160}else s=q}else s=q
return s},
j8(a,b){var s,r,q,p,o,n,m,l,k,j=null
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
if(!r)throw A.f(A.K("Pattern matching error"))
s=b.$2(n,q)
if(typeof n!=="number")return n.N()
if(typeof p!=="number")return A.C(p)
r=n+p
m=b.$2(r,q)
if(typeof q!=="number")return q.N()
if(typeof o!=="number")return A.C(o)
l=q+o
k=A.b([s,m,b.$2(n,l),b.$2(r,l)],t.u)
return new A.v(B.a.W(k,B.r),B.a.W(k,B.p))},
uD(a){return new A.bj(a)},
Ek(a){var s,r,q,p,o,n,m,l,k=t.w,j=A.b([],k)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r){q=a[r]
p=q.gb8()
if(!p.e&&Math.abs(p.d)<0.01&&q.gcd()!=null)j.push(q)}B.a.a1(j,new A.u0())
s=A.b([],k)
for(p=j.length,r=0;r<j.length;j.length===p||(0,A.y)(j),++r){q=j[r]
if(q.gfS())s.push(q)}k=A.b([],k)
for(p=j.length,r=0;r<j.length;j.length===p||(0,A.y)(j),++r){q=j[r]
if(q.gfL())k.push(q)}j=t.e
p=A.u(j,t.fH)
for(o=A.Y(s,0,j),n=J.t(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>"));o.k();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.r(A.F())
if(A.Bl(s,l.a))p.l(0,l.b,B.b1)}for(j=A.Y(k,0,j),s=J.t(j.a),o=j.b,j=new A.z(s,o,A.h(j).i("z<1>"));j.k();){n=j.c
n=n>=0?new A.v(o+n,s.gn()):A.r(A.F())
q=n.b
if(q.ge4()===!1&&A.BL(k,n.a))p.l(0,q,B.b0)}return p},
v0(a,b){return new A.bn(A.Cn(a,b),t.ln)},
Cn(a,b){return function(){var s=a,r=b
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f
return function $async$v0(c,d,e){if(d===1){o.push(e)
q=p}for(;;)switch(q){case 0:if(!(r>=0&&r<s.length)){A.a(s,r)
q=1
break}n=s[r].gb8()
m=n.gaj()
l=n.f
k=l*0.5,j=l*12,i=0
case 3:if(!(i<2)){q=5
break}h=B.aD[i]
g=r+h
case 6:if(!(g>=0&&g<s.length&&Math.abs(g-r)<=100)){q=7
break}if(!(g>=0&&g<s.length)){A.a(s,g)
q=1
break}f=Math.abs(s[g].gb8().gaj()-m)
if(f>j){q=7
break}q=f>k?8:9
break
case 8:if(!(g<s.length)){A.a(s,g)
q=1
break}q=10
return c.b=s[g],1
case 10:case 9:g+=h
q=6
break
case 7:case 4:++i
q=3
break
case 5:case 1:return 0
case 2:return c.c=o.at(-1),3}}}},
Bl(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=s.gb8().f
q=s.gcd()
p=q.a
o=q.b
for(n=A.v0(a,b),m=n.$ti,n=new A.bC(n.a(),m.i("bC<1>")),l=r*0.12,k=r*0.2,m=m.c,j=0,i=0,h=0;n.k();){g=n.b
if(g==null)g=m.a(g)
if(Math.abs(g.gb8().f-r)>k)continue
f=g.gcd()
e=Math.abs(f.a-p)<l
d=Math.abs(f.b-o)<l
if(d&&!e)++j
if(e&&!d)++i
if(e&&d&&g.gfO())++h}if(j<=i)n=j===i&&h>0&&s.gfO()
else n=!0
return n},
BL(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=s.gb8()
q=s.gcd()
p=q.a
o=q.b
for(n=A.v0(a,b),m=n.$ti,n=new A.bC(n.a(),m.i("bC<1>")),r=r.f*0.2,m=m.c,l=0,k=0,j=!1,i=!1;n.k();){h=n.b
if(h==null)h=m.a(h)
g=h.gcd()
f=g.a
if(Math.abs(g.b-o)<r){++l
if(!j){e=h.ge4()
j=e===!0}else j=!0}if(Math.abs(f-p)<r){++k
i=i||h.ge4()==null}}if(j)if(l<=k)r=l===k&&!i
else r=!0
else r=!1
return r},
j4(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=A.D2(a2),a=A.b([],t.c),a0=t.v,a1=A.b([],a0)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.y)(b),++r){q=b[r]
if(!q.gbT()&&!q.gfQ())a1.push(q)}s=t.B
p=t.S
o=A.u(s,p)
for(B.a.a1(a1,new A.t2()),s=A.Y(a1,0,s),n=J.t(s.a),m=s.b,s=new A.z(n,m,A.h(s).i("z<1>"));s.k();){l=s.c
l=l>=0?new A.v(m+l,n.gn()):A.r(A.F())
o.l(0,l.b,l.a)}k=new A.t8()
B.a.a1(a1,new A.t3(k))
j=A.b([],t.cU)
i=new A.mx(a3,A.u(p,t.fL))
for(h=0;h<a1.length;h=g){g=h+1
for(;;){s=a1.length
n=!1
if(g<s){if(!(g>=0))return A.a(a1,g)
s=k.$1(a1[g])
if(!(h>=0&&h<a1.length))return A.a(a1,h)
if(J.D(s,k.$1(a1[h]))){s=a1.length
if(!(g<s))return A.a(a1,g)
m=a1[g]
if(!(h<s))return A.a(a1,h)
if(m.e===a1[h].e){s=m.gaj()
if(!(h<a1.length))return A.a(a1,h)
n=a1[h].gaj()
if(!(h<a1.length))return A.a(a1,h)
if(a1[h].gfT()){if(!(g<a1.length))return A.a(a1,g)
m=a1[g].gfT()}else m=!1
m=m?0.3:0.15
l=a1.length
if(!(h<l))return A.a(a1,h)
f=a1[h]
if(!(g<l))return A.a(a1,g)
f=s-n<m*Math.min(f.f,a1[g].f)
s=f}else s=n}else s=n}else s=n
if(!s)break;++g}s=B.a.ah(a1,h,g)
B.a.a1(s,new A.t4())
B.a.p(j,A.AA(s,o))}for(a1=A.cQ(j.length,p),a1=a1.gq(a1);a1.k();)B.a.A(a,A.C6(j,a1.gn(),i))
if(a.length>5000)return null
e=A.b([],a0)
d=A.Ak(a)
for(a0=b.length,r=0;r<b.length;b.length===a0||(0,A.y)(b),++r){q=b[r]
if(!q.gbT()&&!q.gfQ())continue
c=d.jG(q)
if(c!=null)J.aU(c,q)
else if(!q.gbT()&&q.r!=null)B.a.p(e,q)}B.a.A(a,A.C8(e))
if(a.length>5000||B.a.J(a,new A.t5()))return null
a0=A.b([],t.w)
for(a1=a.length,r=0;r<a.length;a.length===a1||(0,A.y)(a),++r){c=a[r]
J.vK(c,new A.t6())
a0.push(A.uD(c))}B.a.a1(a0,new A.t7())
return a0},
D2(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=A.u(t.S,t.H)
for(s=t.B,r=A.Y(a8,0,s),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.u;r.k();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.r(A.F())
m=n.a
l=n.b
if(J.eI(l.w)||l.r==null)continue
for(n=[m-1,m+1],k=n.length,j=l.gcb(),i=null,h=0,g=0;g<k;++g){f=n[g]
e=!0
if(f>=0){d=a8.length
if(f<d){if(!(f>=0&&f<d))return A.a(a8,f)
e=!a8[f].gjy()}}if(e)continue
if(!(f>=0&&f<a8.length))return A.a(a8,f)
c=A.j8(a8[f].r,j)
b=c.a
a=c.b
e=l.gaI()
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
a7.l(0,i,A.b([a2,a5,a1-a2,Math.max(a3+n,a4+k[3])-a5],o))}}if(a7.a===0)s=a8
else{r=A.b([],t.v)
for(s=A.Y(a8,0,s),q=J.t(s.a),p=s.b,s=new A.z(q,p,A.h(s).i("z<1>"));s.k();){o=s.c
o=o>=0?new A.v(p+o,q.gn()):A.r(A.F())
m=o.a
l=o.b
if(a7.u(m)){o=a7.h(0,m)
o.toString
o=l.jb(o)}else o=l
r.push(o)}s=r}return s},
AA(a,b){var s=t.gp,r=t.B
r=new A.hc(a,A.b([],s),A.b([],s),A.u(r,t.g),A.b([],t.u),A.u(r,t.S))
r.hq(a,b)
return r},
wN(a,b,c){var s=a.a,r=b.a,q=c*0.2
return Math.abs(s[5]-r[5])>q||Math.abs(s[0]-r[0])>q},
AB(a){var s=new A.mc(a)
return s.$1(A.yj())&&!s.$1(A.vq())&&!s.$1(A.to())},
C6(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=t.ho
q=A.b([],r)
p=A.b([],r)
for(r=s.a,o=r.length,n=t.v,m=t.o1,l=p.$flags|0,k=t.dL,j=t.cL,i=0;i<r.length;r.length===o||(0,A.y)(r),++i){h=r[i]
g=m.a(new A.p6(h))
l&1&&A.l(p,16)
B.a.f5(p,g,!0)
f=A.jI(new A.N(p,m.a(new A.p7(h)),k),j)
if(f!=null&&!A.BZ(a,b,f,h,c)){B.a.p(f.b,h)
f.c=Math.max(f.c,h.gbn())}else{B.a.af(p,f)
B.a.p(q,new A.cx(s,A.b([h],n),h.gbn()))
B.a.p(p,B.a.gG(q))}}r=A.b([],t.c)
for(o=q.length,i=0;i<q.length;q.length===o||(0,A.y)(q),++i)B.a.A(r,A.CN(s,q[i].b))
return r},
BZ(a,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(!(a0>=0&&a0<a.length))return A.a(a,a0)
s=a[a0]
r=B.a.gG(a1.b)
q=Math.max(r.f,a2.f)
p=s.d_(r,a2,a1.c)
if(a3.jv(a2,a1.c,p>=0.45))return!0
if(A.BM(a,a0,a1.c,a2))return!0
o=p>=0.35
if(o){n=s.w
m=n.h(0,r)
m.toString
n=n.h(0,a2)
n.toString
l=p>=0.6?0:5
if(Math.abs(m-n)>l)return!0
if(p<0.6&&s.jz(p))return!1}k=s.f.h(0,a2)
if(k==null)return!1
for(n=q*12,m=a2.d,j=0,i=0,h=0,g=0;g<2;++g){f=B.aD[g]
e=a0+f
for(;;){if(!(e>=0&&e<a.length&&Math.abs(e-a0)<=3))break
if(!(e>=0&&e<a.length))return A.a(a,e)
d=a[e]
l=d.a
if(Math.abs(B.a.gD(l).d-m)>0.02)break
if(Math.abs(B.a.gD(l).gaj()-a2.gaj())>n)break
c=d.jm(k,q)
b=d.jk(k,q)
if(c)++j
if(b)++i
if(c||b)++h
if(o)l=j===2||i===2
else l=h===3
if(l)return!0
e+=f}}return!1},
BM(a,b,c,d){var s,r,q,p,o,n,m,l=d.f,k=l*0.1
for(s=c-k,l*=0.6,r=d.d,q=0;q<2;++q){p=B.aD[q]
o=b+p
for(;;){if(!(o>=0&&o<a.length&&Math.abs(o-b)<=20))break
if(!(o>=0&&o<a.length))return A.a(a,o)
n=a[o]
m=n.a
if(Math.abs(B.a.gD(m).d-r)>0.02)break
if(Math.abs(B.a.gD(m).gaj()-d.gaj())>l)break
if(n.jj(s,d.gb1()+k))return!0
o+=p}}return!1},
CN(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.b([],t.u),a1=B.a.gD(a3).gbn()
for(s=A.Y(a3,0,t.B).aw(0,1),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.F())
o=p.b
p=p.a-1
if(!(p>=0&&p<a3.length))return A.a(a3,p)
B.a.p(a0,a2.d_(a3[p],o,a1))
a1=Math.max(a1,o.gbn())}if(B.a.Z(a0,new A.qe()))return A.b([a3],t.c)
n=new A.qc()
m=n.$1(a0)
s=A.E(a3)
l=n.$1(new A.bu(a3,s.i("e<d>(1)").a(a2.gjO()),s.i("bu<1,d>")))
k=new A.qf()
s=t.v
j=A.b([A.b([B.a.gD(a3)],s)],t.c)
for(r=A.Y(a0,0,t.i),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),i=J.x(m),h=J.x(l);r.k();){g=r.c
g=g>=0?new A.v(p+g,q.gn()):A.r(A.F())
f=g.b
e=i.gm(m)+h.gm(l)-1
d=f*0.7
c=k.$2(l,d)
d=k.$2(m,d)
if(typeof d!=="number")return d.N()
b=d+c-1
if(!(e>=2&&i.gD(m)>f*0.9&&i.gG(m)<f*1.1&&h.gm(l)===0))a=(b>=3||c>0)&&b*3>=e*2
else a=!0
d=f<0.6||a
g=g.a+1
if(d){d=B.a.gG(j)
if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(d,a3[g])}else{if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(j,A.b([a3[g]],s))}}return j},
cB(a,b,c){var s,r,q=a.length
for(s=0;s<q;){r=B.b.a4(s+q,2)
if(!(r<a.length))return A.a(a,r)
if(b.$1(a[r]))s=r+1
else q=r}return s},
Ak(a){var s,r,q,p,o,n,m,l=A.b([],t.iP)
for(s=a.length,r=t.i,q=0;q<a.length;a.length===s||(0,A.y)(a),++q){p=a[q]
o=J.a7(p)
n=o.gD(p)
m=o.aQ(p,new A.lJ(),r).W(0,B.r)
l.push(new A.h6([o.aQ(p,new A.lK(),r).W(0,B.p),n,p,m]))}B.a.a1(l,new A.lL())
return new A.lI(l,B.a.bI(a,0,new A.lM(),r))},
C8(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.c)
for(s=a.length,r=t.v,q=t.hI,p=0;p<a.length;a.length===s||(0,A.y)(a),++p){o=a[p]
n=A.jJ(i,q)
m=!1
if(n!=null){l=J.a7(n)
if(Math.abs(l.gG(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gG(n).gaj()-o.gaj())<0.15*k){j=o.gaI()
k=Math.max(j.a,l.gG(n).gaI().a)-Math.min(j.b,l.gG(n).gaI().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.aU(n,o)
else B.a.p(i,A.b([o],r))}return i},
bh(a){var s
A.m(a)
s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
b9(a){var s
A.m(a)
s=!0
if(!(a>=1424&&a<=2303&&!A.bM(a)&&a!==1548&&a!==1642))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
bM(a){var s
A.m(a)
s=!0
if(!(a>=48&&a<=57))if(a!==178)if(a!==179)if(a!==185)if(!(a>=1632&&a<=1641))if(a!==1643)if(a!==1644)s=a>=1776&&a<=1785
return s},
bf(a){var s
A.m(a)
s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.bh(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
xi(a){A.m(a)
return a>=1568&&a<=1749&&!A.bh(a)&&!A.bM(a)},
BV(a){var s
A.m(a)
if(!(a>=1569&&a<=1573))s=a>=1583&&a<=1586||B.eg.v(0,a)
else s=!0
return s},
wM(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.j8(o,b.gcb())
s.toString
break A}s=a.c
r=a.d
r=new A.v(b.bk(s,r),b.bk(s,r))
s=r
break A}return s},
nP(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
xm(a){var s
A.m(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
D6(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.xE(a,b),d=e.c,c=e.b
if(!e.a)return new A.er(B.be,c,"")
s=new A.qR()
r=A.E(d)
q=r.i("N<1>")
r=A.w(new A.N(d,r.i("k(1)").a(new A.qQ(s)),q),q.i("e.E"))
p=A.CL(r,a)
o=new A.bd("")
n=A.b([],t.V)
for(r=d.length,q=t.I,m=!1,l=0,k=0;k<d.length;d.length===r||(0,A.y)(d),++k){j=d[k]
m=m||j.x||s.$1(j)
if(s.$1(j))continue
if(l>0){i=p.h(0,l)
if(i==null)i=m?1:0
i=B.h.a2(" ",i)
o.a+=i}B.a.A(n,A.aY(o.a.length-n.length,null,!1,q))
i=A.bI(j.y,0,null)
B.a.A(n,A.aY((o.a+=i).length-n.length,B.a.gD(j.d),!1,q));++l
m=!1}h=o.C(0)
g=h.length-B.h.jY(h).length
f=B.h.cl(h)
r=f.length
return new A.er(r===0?B.be:B.a.ah(n,g,g+r),c,f)},
CL(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6
if(a7.length===0)return B.bj
s=a8.a
r=t.i
q=J.a7(s)
p=q.aQ(s,new A.q9(),r).W(0,B.p)
o=t.cb
n=A.w(A.Y(a7,0,t.x),o)
B.a.a1(n,new A.qa())
m=A.b([0],t.u)
l=B.a.gD(n).b.c
for(k=A.aG(n,1,null,A.E(n).c),j=k.$ti,k=new A.aA(k,k.gm(0),j.i("aA<a0.E>")),j=j.i("a0.E");k.k();){i=k.d
h=(i==null?j.a(i):i).b
B.a.p(m,(h.b-l)/p)
l=Math.max(l,h.c)}if(!B.a.J(m,new A.qb()))return B.bj
k=a7.length
j=t.S
g=A.aY(k,0,!1,j)
for(o=A.Y(n,0,o),n=J.t(o.a),i=o.b,o=new A.z(n,i,A.h(o).i("z<1>"));o.k();){f=o.c
f=f>=0?new A.v(i+f,n.gn()):A.r(A.F())
B.a.l(g,f.b.a,f.a)}o=a7.length+1
e=A.aY(o,0,!1,j)
n=a7.length+1
d=A.aY(n,0,!1,j)
for(c=1;c<a7.length;++c){i=c-1
if(!(i<k))return A.a(g,i)
i=g[i]
if(!(c<k))return A.a(g,c)
f=g[c]
b=Math.min(i,f)+1
a=Math.max(i,f)+1
if(b>>>0!==b||b>=o)return A.a(e,b)
B.a.l(e,b,e[b]+1)
if(a>>>0!==a||a>=o)return A.a(e,a)
B.a.l(e,a,e[a]-1)
if(b>>>0!==b||b>=n)return A.a(d,b)
B.a.l(d,b,d[b]+c)
if(a>>>0!==a||a>=n)return A.a(d,a)
B.a.l(d,a,d[a]-c)}a0=q.gD(s).y.a==="fixed"?0.6:0.25
a1=A.u(j,j)
for(s=A.Y(m,0,r),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),a2=0,a3=0,a4=0;s.k();){k=s.c
k=k>=0?new A.v(q+k,r.gn()):A.r(A.F())
a5=k.a
a6=k.b
if(!(a5>=0&&a5<o))return A.a(e,a5)
a2+=e[a5]
if(!(a5<n))return A.a(d,a5)
a3+=d[a5]
if(a6>1.3&&a2===1&&a4<=1e4){k=B.c.au(Math.min(1000,a6/a0))
a1.l(0,a3,k)
a4+=k}}return a1},
ya(a){var s=A.xE(a,!1).c,r=A.E(s)
return new A.T(s,r.i("+box,ids,isAfterGap,text(i<d>,i<c>,k,n)(1)").a(new A.ta()),r.i("T<1,+box,ids,isAfterGap,text(i<d>,i<c>,k,n)>"))},
xE(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=a8.a,a7=A.w(a6,t.B)
B.a.a1(a7,new A.pE())
s=t.t
r=A.b([],s)
for(q=a7.length,p=0;p<a7.length;a7.length===q||(0,A.y)(a7),++p)for(o=J.t(a7[p].w);o.k();)r.push(o.gn().a)
q=t.gw
o=t.fT
n=new A.N(r,q.a(A.vq()),o).gm(0)
m=new A.N(r,q.a(A.to()),o).gm(0)
o=t.jN
l=A.b([],o)
for(r=a7.length,q=m>0,p=0;p<a7.length;a7.length===r||(0,A.y)(a7),++p){k=a7[p]
for(j=J.t(k.w),i=k.a,h=null,g=null;j.k();){f=j.gn()
e=!1
if(q)if(h!=null)if(f.a===32){e=f.e
if(2>=e.length)return A.a(e,2)
e=e[2]===0}if(e){g=B.a.gG(l)
continue}d=!1
if(h!=null)if(g==null){if(h.c===f.c)if(h.d===f.d)e=h.b===f.b-1||A.bh(h.a)||A.bh(f.a)
else e=d
else e=d
d=e}if(d)B.a.gG(l).jA(0,f,k)
else{c=A.wM(f,k)
e=A.b([i],s)
b=f.b
b=new A.aa(f,c.a,c.b,e,b,b,f.f,A.b([A.nP(f.a)],s))
b.w=g
B.a.p(l,b)}h=f
g=null}}for(a7=l.length,p=0;p<l.length;l.length===a7||(0,A.y)(l),++p)l[p].jI()
a7=J.a7(a6)
a=a7.aQ(a6,new A.pF(),t.i).W(0,B.p)
a0=A.CW(l,a)
if(m<=n)if(q){s=a9||A.CQ(l)||a0.length!==0
a1=s}else a1=!1
else a1=!0
s=A.b([],o)
for(r=l.length,p=0;q=l.length,p<q;l.length===r||(0,A.y)(l),++p){a2=l[p]
if(B.a.Z(a2.y,A.DT()))s.push(a2)}a3=q!==0&&!a7.J(a6,new A.pG())
r=A.b([],t.u)
for(a6=a7.gq(a6);a6.k();){a7=a6.gn()
if(a7.gbT()&&J.eH(a7.w))r.push(a7.gaI().a)}B.a.aH(r)
if(m===0){for(a6=a0.length,p=0;p<a0.length;a0.length===a6||(0,A.y)(a0),++p){a7=a0[p].y
r=B.a.gD(a7)
a2=B.a.ai(B.j,r)
if(!(a2<0)){r=(a2^1)>>>0
if(!(r<12))return A.a(B.j,r)
r=B.j[r]}B.a.sD(a7,r)}for(a4=1;a4<s.length;++a4){a6=s[a4]
a6.x=A.uW(s[a4-1],a6,a,!1)}a5=s}else a5=A.BC(s,r,a,a1)
return new A.h0(a3,a1,a5)},
CW(a,b){var s,r,q,p,o,n,m,l=A.E(a),k=l.i("N<1>"),j=A.w(new A.N(a,l.i("k(1)").a(new A.qz()),k),k.i("e.E"))
B.a.a1(j,A.j6())
l=j.length
if(l!==2)return B.az
if(0>=l)return A.a(j,0)
s=j[0]
if(1>=l)return A.a(j,1)
r=j[1]
q=B.a.gD(s.y)
if(B.a.ai(B.j,q)<=5)l=B.a.v(B.j,q)&&(B.a.ai(B.j,q)&1)===0||B.a.gD(r.y)!==A.xA(B.j,q)
else l=!0
if(l)return B.az
l=A.w(a,t.x)
B.a.a1(l,A.j6())
p=B.a.ai(l,s)
o=B.a.ai(l,r)
l=new A.qy(l,b)
n=B.a.Z(A.b([l.$2(p,1),l.$2(o,-1)],t.V),new A.qA())
m=l.$2(p,-1)==null||l.$2(o,1)==null
return n&&m?j:B.az},
CQ(a){var s,r,q,p,o,n,m,l=A.w(a,t.x)
B.a.a1(l,A.j6())
s=B.a.fU(l,new A.qi())
if(s>=0){if(!(s>=0&&s<l.length))return A.a(l,s)
r=!A.b9(l[s].a.a)}else r=!0
if(r)return!1
r=A.E(l).c
q=A.aG(l,s+1,null,r)
p=q.$ti
o=p.i("T<a0.E,c>")
n=new A.T(q,p.i("c(a0.E)").a(new A.qj()),o)
m=(n.dc(0,o.i("k(a0.E)").a(A.DS())).gm(0)&1)===1&&A.aG(l,0,A.eA(s,"count",t.S),r).J(0,new A.qk())
return n.J(0,A.yj())&&!m},
uW(a,b,c,d){var s,r,q,p
if(a.gbB()||b.gbB())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.e<b.e?new A.v(a,b):new A.v(b,a)
q=r.b
if(q.e!==r.a.f+1)return s>c*0.25
if(B.a.J(A.b([a,b],t.jN),new A.oD())&&d)return s>c*0.2
if(q.r)p=s>c*(d?0.1:0.05)
else p=!1
return p},
Eh(a,b){var s,r,q,p,o,n,m,l,k,j,i
for(s=A.E(a),r=s.c,s=s.i("bA<1>"),q=0;q<a.length;q=p+1){p=B.a.jq(a,new A.tY(),q)
if(p<0)p=a.length
A.bi(q,p,a.length)
o=new A.bA(a,q,p,s)
o.ct(a,q,p,r)
if(!o.J(0,A.to()))continue
for(o=p-1,n=q,m=null;n<p;++n){if(!(n>=0&&n<a.length))return A.a(a,n)
l=a[n]
if(A.b9(l))m=!0
if(A.bf(l))m=!1
k=B.a.ai(B.j,l)
if(k<0)j=l
else{l=(k^1)>>>0
if(!(l<12))return A.a(B.j,l)
l=B.j[l]
j=l}k=B.a.ai(B.av,j)
if(!(k<0)){l=(k^1)>>>0
if(!(l<6))return A.a(B.av,l)
j=B.av[l]}if(!(n<a.length))return A.a(a,n)
if(j===a[n])continue
if(m==null){l=b.$1(B.a.fV(a,new A.tZ(),o))
i=b.$1(n)
if(typeof l!=="number")return l.bd()
if(typeof i!=="number")return A.C(i)
m=l<i}if(m)B.a.l(a,n,j)}}},
DP(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.b([],t.c7),f=new A.tn()
for(s=a.a,s=new A.aC(s,s.r,s.e,a.$ti.i("aC<1>")),r=t.t,q=0;s.k();){p=s.d
for(o=J.x(p),n=0;n<o.gm(p);n=k){m=o.h(p,n)
l=n+1
k=l
for(;;){if(!(k<o.gm(p)&&A.Bz(m,o.h(p,k))))break;++k}if(k===l)continue
j=A.b([],r)
for(i=o.bL(p,n,k),i=i.gq(i);i.k();)j.push(i.gn().a)
if(!B.a.J(j,A.DR()))continue
h=A.C4(j)
j=h==null
if(j)B.a.p(g,new A.bX(p,n,k))
if(!j)q+=h?1:-1
if(h===!0)f.$1(new A.bX(p,n,k))}}if(q>0)B.a.a5(g,f)},
Bz(a,b){var s,r,q,p,o=!1
if(a.c===b.c)if(a.d===b.d){o=A.b([],t.d)
for(s=a.e,r=b.e,q=0;q<4;++q){if(!(q<s.length))return A.a(s,q)
p=s[q]
if(!(q<r.length))return A.a(r,q)
o.push(p===r[q])}o=B.a.Z(o,new A.oF())}return o},
C4(a){var s,r,q,p,o,n
if(A.bh(B.a.gD(a))!==A.bh(B.a.gG(a)))return A.bh(B.a.gD(a))
s=A.b([],t.t)
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.y)(a),++q){p=a[q]
if(!A.bh(p))s.push(p)}if(s.length>2&&B.a.gD(s)===1607)return!0
if(s.length>2&&B.a.gG(s)===1607)return!1
r=t.S
o=A.aG(s,0,A.eA(s.length-1,"count",r),r).J(0,A.yk())
n=!A.aG(s,1,null,r).J(0,A.yk())
return!o===n?null:n},
BN(a){return B.a.v(B.j,A.m(a))},
Ei(a){return A.xA(B.j,A.m(a))},
xA(a,b){var s,r=B.a.ai(a,b)
if(r<0)s=b
else{s=(r^1)>>>0
if(!(s<a.length))return A.a(a,s)
s=a[s]}return s},
B2(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.a9((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.e-b.e},
Co(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.cB(a,new A.ph(b),t.x),i=j-1,h=a.length,g=c/2,f=null,e=1/0,d=1/0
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
v3(a,b,c){var s,r,q,p,o=new A.po(a),n=A.b([],t.t),m=A.b([],t.hD)
for(s=J.t(b.a),r=new A.bV(s,b.b,b.$ti.i("bV<1>"));r.k();){q=s.gn()
if(c.$1(q)){if(n.length===63)break
B.a.p(n,q)
continue}p=B.a.fU(n,new A.pn(o,q))
if(p<0)continue
if(!(p<n.length))return A.a(n,p)
B.a.p(m,new A.v(n[p],q))
B.a.sm(n,p)}return m},
CZ(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=t.S,b=A.u(c,c)
for(s=a0.length,r=A.E(a),q=r.c,r=r.i("bA<1>"),p=0;p<a0.length;a0.length===s||(0,A.y)(a0),++p){o=a0[p]
n=o.a
m=o.b
A.bi(n,m,a.length)
o=new A.bA(a,n,m,r)
o.ct(a,n,m,q)
if(o.J(0,new A.qB()))b.l(0,m,n)}l=A.u(c,t.y)
k=a.length
j=A.aY(k,0,!1,c)
for(c=a.length,i=c-1,h=k;i>=0;--i){B.a.l(j,i,h)
c=a.length
if(!(i<c))return A.a(a,i)
if(A.bf(a[i].a.a))h=i}for(i=c-1,c=a1.length,g=null;i>=0;--i){if(!(i<a.length))return A.a(a,i)
f=a[i].a.a
e=b.h(0,i)
if(e!=null){if(e>>>0!==e||e>=c)return A.a(a1,e)
s=a1[e]
d=s!=null&&A.b9(s)
if(e>>>0!==e||e>=k)return A.a(j,e)
s=!1
if(j[e]>i)if(g!=null)s=g||d
l.l(0,e,s)
l.l(0,i,s)}if(A.bf(f)||l.h(0,i)===!1)g=null
else if(A.b9(f)||A.bM(f))g=g==null?A.b9(f):g}return l},
C7(a,b,c,d){var s,r,q,p,o,n,m,l,k,j
for(s=d.length,r=0;r<2;++r){q=B.b3[r]
p=q>0
o=p?0:a.length-1
n=!1
for(;;){if(!(o>=0&&o<a.length))break
A:{if(!(o>=0&&o<a.length))return A.a(a,o)
m=a[o]
if(A.bM(m.a.a)){if(!(o<s))return A.a(d,o)
n=d[o]
break A}l=o-q
k=!1
if(n)if(A.xp(B.a.gD(m.y))){m=a.length
if(p){if(!(l>=0&&l<m))return A.a(a,l)
j=a[l]
if(!(o<m))return A.a(a,o)
j=c.$2(j,a[o])
m=j}else{if(!(o<m))return A.a(a,o)
j=a[o]
if(!(l>=0&&l<m))return A.a(a,l)
j=c.$2(j,a[l])
m=j}m=!m
n=m}else n=k
else n=k
if(n)B.a.l(b,o,!1)}o+=q}}},
BS(a,b,c,d){var s,r,q,p,o
if(b===0||b===a.length-1)return!1
s=b-1
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=a[s]
if(A.bM(q.a.a)){p=b+1
if(!(p>=0&&p<r))return A.a(a,p)
p=!A.bM(a[p].a.a)}else p=!0
if(p)return!1
if(!(b>=0&&b<r))return A.a(a,b)
if(!c.$2(q,a[b])){r=a.length
if(!(b<r))return A.a(a,b)
q=a[b]
p=b+1
if(!(p<r))return A.a(a,p)
p=c.$2(q,a[p])
r=p}else r=!0
if(r)return!1
if(!(b<a.length))return A.a(a,b)
o=B.a.gD(a[b].y)
if(!B.ei.v(0,o)){r=!1
if(B.e9.v(0,o)){q=d.length
if(!(s<q))return A.a(d,s)
if(d[s]){s=b+1
if(!(s<q))return A.a(d,s)
s=d[s]}else s=r}else s=r}else s=!0
return s},
xp(a){var s=!0
if(!(a>=35&&a<=37))if(!(a>=162&&a<=165))if(a!==176)if(a!==177)if(a!==1642)if(!(a>=8240&&a<=8244))s=a>=8352&&a<=8399
return s},
BC(e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9=null,e0=t.jN,e1=A.b([],e0),e2=A.b([],e0)
for(s=e3.length,r=0;r<e3.length;e3.length===s||(0,A.y)(e3),++r){q=e3[r]
B.a.p(A.bh(q.a.a)?e2:e1,q)}s=t.ar
p=A.w(new A.N(e1,t.gx.a(new A.oK()),s),s.i("e.E"))
B.a.a1(p,A.j6())
if(p.length===0)return e3
s=A.E(p)
o=new A.T(p,s.i("d(1)").a(new A.oL()),s.i("T<1,d>")).W(0,B.p)
B.a.a1(e2,new A.oM())
for(s=e2.length,r=0;r<e2.length;e2.length===s||(0,A.y)(e2),++r){n=e2[r]
m=A.Co(p,(n.b+n.c)/2,o)
B.a.A(m.y,n.y)
B.a.A(m.d,n.d)}B.a.a1(e1,A.j6())
s=A.b([],t.oa)
for(l=e1.length,r=0;r<e1.length;e1.length===l||(0,A.y)(e1),++r){k=e1[r].a.a
if(A.b9(k))k=!0
else k=A.bf(k)||A.bM(k)?!1:d9
s.push(k)}j=new A.p_(e4,e5,e4.length!==0||B.a.J(e1,new A.oR()))
i=new A.oI(e1,j,s)
l=t.t
k=A.b([],l)
for(h=t.x,g=A.Y(e1,0,h),f=J.t(g.a),e=g.b,g=new A.z(f,e,A.h(g).i("z<1>"));g.k();){d=g.c
d=d>=0?new A.v(e+d,f.gn()):A.r(A.F())
if(B.a.v(B.j,B.a.gD(d.b.y)))k.push(d.a)}c=new A.p5(e1)
b=new A.p4(c,e6,i)
g=e1.length
f=t.I
a=A.aY(g,d9,!1,f)
e=e1.length
a0=A.aY(e,d9,!1,f)
for(a1=1;a1<e1.length;++a1){f=a1-1
d=e1[f].a.a
if(A.b9(d)||A.bf(d))f=d
else{if(!(f<g))return A.a(a,f)
f=a[f]}B.a.l(a,a1,f)
f=e1.length
a2=f-1-a1
d=a2+1
if(!(d>=0))return A.a(e1,d)
f=e1[d].a.a
if(!(A.b9(f)||A.bf(f))){if(!(d<e))return A.a(a0,d)
f=a0[d]}B.a.l(a0,a2,f)}a3=new A.oZ(e1)
f=A.b([],l)
for(e=k.length,r=0;r<k.length;k.length===e||(0,A.y)(k),++r){a1=k[r]
if(!a3.$1(a1)&&B.a.J(A.b([-1,1],l),new A.oS(i,a1,s)))f.push(a1)}if(e6&&B.a.Z(f,b)&&B.a.J(f,c)&&!B.a.Z(f,c))for(f=k.length,r=0;r<k.length;k.length===f||(0,A.y)(k),++r){a1=k[r]
if(!(a1>=0&&a1<e1.length))return A.a(e1,a1)
e=e1[a1].y
d=B.a.gD(e)
q=B.a.ai(B.j,d)
if(!(q<0)){d=(q^1)>>>0
if(!(d<12))return A.a(B.j,d)
d=B.j[d]}B.a.sD(e,d)}a4=A.b([],t.hD)
if(!e6){a5=new A.p3(e1,b)
a6=new A.p1(a,a0)
a7=B.a.Z(k,a5)
a8=new A.oJ(e1)
f=t.gw
e=t.fT
d=A.v3(e1,new A.N(k,f.a(a8),e),new A.oT(c,a5))
a9=A.E(d)
B.a.A(a4,new A.N(d,a9.i("k(1)").a(new A.oU(a7,a5,a6)),a9.i("N<1>")))
a9=A.S(t.S)
for(d=a4.length,r=0;r<a4.length;a4.length===d||(0,A.y)(a4),++r){b0=a4[r]
a9.A(0,A.b([b0.a,b0.b],l))}B.a.A(a4,A.v3(e1,new A.N(k,f.a(new A.oV(a8,a9)),e),c))
f=A.b([],l)
for(e=a4.length,r=0;r<a4.length;a4.length===e||(0,A.y)(a4),++r){d=a4[r]
b1=d.a
b2=d.b
d=A.b([],l)
if(!c.$1(b1))d.push(b1)
if(c.$1(b2))d.push(b2)
B.a.A(f,d)}for(e=k.length,d=!a7,r=0;r<k.length;k.length===e||(0,A.y)(k),++r){a1=k[r]
a9=!1
if(!a8.$1(a1))if(a5.$1(a1))a9=!d||a6.$1(a1)
if(a9)f.push(a1)}for(e=f.length,r=0;r<f.length;f.length===e||(0,A.y)(f),++r){a1=f[r]
if(!(a1>=0&&a1<e1.length))return A.a(e1,a1)
d=e1[a1].y
a9=B.a.gD(d)
q=B.a.ai(B.j,a9)
if(!(q<0)){a9=(q^1)>>>0
if(!(a9<12))return A.a(B.j,a9)
a9=B.j[a9]}B.a.sD(d,a9)}e6=!1}if(e6){b3=A.u(t.S,t.y)
for(f=k.length,r=0;r<k.length;k.length===f||(0,A.y)(k),++r){a1=k[r]
if(a3.$1(a1)&&B.a.J(A.b([a1-1,a1+1],l),new A.oW(e1)))continue
if(J.D(i.$2(a1,1),2)){e=a1+1
if(!(e>=0&&e<s.length))return A.a(s,e)
e=s[e]
e.toString
b4=!e}else b4=!1
if(J.D(i.$2(a1,-1),2)){e=a1-1
if(!(e>=0&&e<s.length))return A.a(s,e)
e=s[e]
e.toString
b5=!e}else b5=!1
if(b4||b5)b3.l(0,a1,!(c.$1(a1)?b4:b5))}for(l=A.v3(e1,new A.N(k,t.gw.a(new A.oX(e1)),t.fT),new A.oY(c)),f=l.length,r=0;r<l.length;l.length===f||(0,A.y)(l),++r){e=l[r]
b1=e.a
b2=e.b
if(b3.h(0,b1)!=null&&b3.h(0,b2)!=null&&b3.h(0,b1)!=b3.h(0,b2)){b3.l(0,b2,!0)
b3.l(0,b1,!0)}}b3.a5(0,new A.oN(s))}l=e1.length
f=t.y
b6=A.aY(l,e6,!1,f)
b7=e6?B.cT:A.CZ(e1,a4,a)
b7.a5(0,new A.oO(s))
e=t.d
d=A.b([],e)
for(a9=e1.length,r=0;r<e1.length;e1.length===a9||(0,A.y)(e1),++r)d.push(A.bM(e1[r].a.a))
for(r=0;r<2;++r){b8=B.b3[r]
a9=b8>0
a1=a9?0:e1.length-1
b9=!1
for(;;){if(!(a1>=0&&a1<e1.length))break
A:{if(!(a1>=0&&a1<e1.length))return A.a(e1,a1)
b0=e1[a1]
if(A.bM(b0.a.a)){b9=!0
break A}c0=a1-b8
c1=!1
if(b9){if(!(a1<g))return A.a(a,a1)
c2=a[a1]
if(c2!=null){c3=!0
if(!(c2>=1536&&c2<=2303))if(!(c2>=64336&&c2<=65023))c2=c2>=65136&&c2<=65276
else c2=c3
else c2=c3}else c2=!1
if(!c2){if(A.xp(B.a.gD(b0.y))){b0=e1.length
if(a9){if(!(c0>=0&&c0<b0))return A.a(e1,c0)
c2=e1[c0]
if(!(a1<b0))return A.a(e1,a1)
c2=j.$2(c2,e1[a1])
b0=c2}else{if(!(a1<b0))return A.a(e1,a1)
c2=e1[a1]
if(!(c0>=0&&c0<b0))return A.a(e1,c0)
c2=j.$2(c2,e1[c0])
b0=c2}b0=!b0}else b0=c1
b9=b0}else b9=c1}else b9=c1
if(b9)B.a.l(d,a1,!0)}a1+=b8}}a9=!e6
a1=0
c0=-1
c4=!1
for(;;){b0=e1.length
if(!(a1<b0&&a9))break
B:{if(!(a1<b0))return A.a(e1,a1)
c5=e1[a1].a.a
if(A.bf(c5)||b7.h(0,a1)===!1){if(!A.bf(c5)){if(!(a1<g))return A.a(a,a1)
b0=a[a1]
c4=b0!=null&&A.b9(b0)}else c4=!1
c0=-1}if(!(a1<s.length))return A.a(s,a1)
if(s[a1]!==!0){if(c4){if(!(a1<d.length))return A.a(d,a1)
b0=d[a1]}else b0=!1
b0=!b0}else b0=!1
if(b0)break B
if(c0>=0)B.a.aG(b6,c0,a1,!0)
B.a.l(b6,a1,!0)
c0=a1}++a1}for(d=k.length,r=0;r<k.length;k.length===d||(0,A.y)(k),++r){a1=k[r]
if(a9){if(!(a1>=0&&a1<l))return A.a(b6,a1)
b0=b6[a1]}else b0=!1
if(b0){if(!(a1>=0&&a1<e1.length))return A.a(e1,a1)
b0=e1[a1].y
c2=B.a.gD(b0)
q=B.a.ai(B.j,c2)
if(!(q<0)){c2=(q^1)>>>0
if(!(c2<12))return A.a(B.j,c2)
c2=B.j[c2]}B.a.sD(b0,c2)}}k=e1.length
c6=A.aY(k,!1,!1,f)
for(a1=0;d=s.length,a1<d;a1=c7+1){c7=a1
for(;;){if(c7<d){if(!(c7>=0&&c7<l))return A.a(b6,c7)
b0=b6[c7]&&s[c7]!==!0}else b0=!1
if(!b0)break;++c7}if(!B.a.J(B.a.ah(e1,a1,c7),new A.oP()))B.a.aG(c6,a1,c7,!0)}c8=A.aY(e1.length,!0,!1,f)
for(a1=e1.length-1,c9=d9;a1>=0;--a1){if(!(a1<e1.length))return A.a(e1,a1)
c5=e1[a1].a.a
if(A.b9(c5)||A.bf(c5)){c9=!0
if(!(c5>=1536&&c5<=2303))if(!(c5>=64336&&c5<=65023)){f=c5>=65136&&c5<=65276
c9=f}}if(!(a1<l))return A.a(b6,a1)
if(!b6[a1])c9=d9
if(c9==null)if(a9){if(!(a1<g))return A.a(a,a1)
f=a[a1]
if(f!=null){b5=!0
if(!(f>=1536&&f<=2303))if(!(f>=64336&&f<=65023))f=f>=65136&&f<=65276
else f=b5
else f=b5}else f=!1
b5=f}else b5=!1
else b5=c9
if(b5){if(!(a1<k))return A.a(c6,a1)
f=c6[a1]}else f=!1
if(!f)f=!(c5>=1632&&c5<=1644)
else f=!1
B.a.l(c8,a1,f)}A.C7(e1,s,j,c8)
for(a1=0;g=s.length,a1<g;++a1){if(!(a1>=0))return A.a(s,a1)
if(s[a1]!=null)continue
c7=a1
for(;;){f=c7<g
if(!(f&&s[c7]==null))break;++c7}d0=a1>0?s[a1-1]:e6
d1=f?s[c7]:e6
if(!(a1<k))return A.a(c6,a1)
if(c6[a1])d2=!(c7===a1+1&&A.BS(e1,a1,j,c8))
else d2=!1
for(g=d0==d1,f=!d2,n=a1;n<c7;++n){if(g&&f)d=d0
else{if(!(n<l))return A.a(b6,n)
d=b6[n]}B.a.l(s,n,d)}a1=c7-1}d3=A.b([],e0)
for(g=t.dx,f=t.fx,a1=0,c7=0;d=e1.length,a1<d;a1=c7){for(;;){if(c7<d){if(!(c7>=0&&c7<l))return A.a(b6,c7)
a9=b6[c7]
if(!(a1>=0&&a1<l))return A.a(b6,a1)
a9=a9===b6[a1]}else a9=!1
if(!a9)break;++c7}d4=A.b([],g)
d5=A.b([],e)
for(d6=a1;d6<c7;++d6){if(!(d6>=0&&d6<s.length))return A.a(s,d6)
d=s[d6]
d.toString
if(d6>0){a9=d6-1
b0=e1.length
if(!(a9<b0))return A.a(e1,a9)
a9=e1[a9]
if(!(d6<b0))return A.a(e1,d6)
d7=j.$2(a9,e1[d6])}else d7=!1
if(d6!==a1){a9=d6-1
if(!(a9>=0&&a9<s.length))return A.a(s,a9)
if(d===s[a9]){a9=!1
if(d7)if(!d){if(!(d6<k))return A.a(c6,d6)
a9=c6[d6]}}else a9=!0}else a9=!0
if(a9){if(!(d6<e1.length))return A.a(e1,d6)
B.a.p(d4,A.b([e1[d6]],e0))
B.a.p(d5,d7)}else{a9=e1.length
if(d){b0=d6-1
if(!(b0>=0&&b0<a9))return A.a(e1,b0)
b0=e1[b0]
a9=b0}else{if(!(d6<a9))return A.a(e1,d6)
a9=e1[d6]}a9.x=d7
if(d){d=B.a.gG(d4)
if(!(d6<e1.length))return A.a(e1,d6)
B.a.e1(d,0,e1[d6])}else{d=B.a.gG(d4)
if(!(d6<e1.length))return A.a(e1,d6)
B.a.p(d,e1[d6])}}}for(d8=0;d8<d4.length;++d8){d=B.a.gD(d4[d8])
if(!(a1>=0&&a1<l))return A.a(b6,a1)
a9=b6[a1]?(d8+1)%d4.length:d8
if(!(a9<d5.length))return A.a(d5,a9)
d.x=d5[a9]}if(!(a1>=0&&a1<l))return A.a(b6,a1)
d=b6[a1]?new A.b0(d4,f):d4
B.a.A(d3,J.uh(d,new A.oQ(),h))}return d3},
ab:function ab(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
V:function V(a,b,c,d,e,f,g,h,i,j){var _=this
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
kH:function kH(a){this.a=a},
kF:function kF(){},
kG:function kG(a){this.a=a},
kI:function kI(){},
kN:function kN(){},
kJ:function kJ(){},
kK:function kK(){},
kL:function kL(a){this.a=a},
kM:function kM(){},
bj:function bj(a){var _=this
_.a=a
_.r=_.f=_.e=_.d=_.c=_.b=$},
ku:function ku(a){this.a=a},
ks:function ks(){},
kt:function kt(){},
kp:function kp(){},
ko:function ko(){},
kw:function kw(){},
kv:function kv(){},
kr:function kr(a){this.a=a},
kq:function kq(){},
kx:function kx(){},
kn:function kn(a){this.a=a},
kl:function kl(){},
km:function km(){},
ky:function ky(a){this.a=a},
kz:function kz(a){this.a=a},
kA:function kA(){},
kB:function kB(){},
kC:function kC(){},
kD:function kD(){},
kE:function kE(){},
kk:function kk(a){this.a=a},
fh:function fh(a,b){this.a=a
this.b=b},
u0:function u0(){},
t2:function t2(){},
t8:function t8(){},
t3:function t3(a){this.a=a},
t4:function t4(){},
t5:function t5(){},
t1:function t1(){},
t6:function t6(){},
t7:function t7(){},
hc:function hc(a,b,c,d,e,f){var _=this
_.a=a
_.c=_.b=$
_.d=b
_.e=c
_.f=d
_.r=e
_.w=f},
mf:function mf(){},
mg:function mg(){},
mh:function mh(){},
mi:function mi(){},
mj:function mj(){},
mk:function mk(a){this.a=a},
mr:function mr(a,b){this.a=a
this.b=b},
ms:function ms(a,b){this.a=a
this.b=b},
mt:function mt(a,b,c){this.a=a
this.b=b
this.c=c},
mo:function mo(a,b){this.a=a
this.b=b},
mp:function mp(a,b){this.a=a
this.b=b},
mq:function mq(a,b){this.a=a
this.b=b},
mc:function mc(a){this.a=a},
me:function me(a){this.a=a},
md:function md(a){this.a=a},
ml:function ml(a){this.a=a},
mm:function mm(a){this.a=a},
mn:function mn(a){this.a=a},
mu:function mu(a){this.a=a},
mv:function mv(a){this.a=a},
mw:function mw(a,b){this.a=a
this.b=b},
p6:function p6(a){this.a=a},
p7:function p7(a){this.a=a},
qe:function qe(){},
qc:function qc(){},
qd:function qd(){},
qf:function qf(){},
qg:function qg(a){this.a=a},
cx:function cx(a,b,c){this.a=a
this.b=b
this.c=c},
mx:function mx(a,b){this.a=a
this.b=b
this.c=0},
my:function my(){},
mz:function mz(a){this.a=a},
lI:function lI(a,b){this.a=a
this.b=b},
lJ:function lJ(){},
lK:function lK(){},
lL:function lL(){},
lM:function lM(){},
lN:function lN(a,b,c){this.a=a
this.b=b
this.c=c},
aa:function aa(a,b,c,d,e,f,g,h){var _=this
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
m3:function m3(){},
m4:function m4(a){this.a=a},
m5:function m5(a){this.a=a},
m6:function m6(){},
qR:function qR(){},
qS:function qS(){},
qQ:function qQ(a){this.a=a},
q9:function q9(){},
qa:function qa(){},
qb:function qb(){},
ta:function ta(){},
pE:function pE(){},
pF:function pF(){},
pG:function pG(){},
qz:function qz(){},
qy:function qy(a,b){this.a=a
this.b=b},
qA:function qA(){},
qi:function qi(){},
qj:function qj(){},
qk:function qk(){},
oD:function oD(){},
tY:function tY(){},
tZ:function tZ(){},
tn:function tn(){},
oF:function oF(){},
ph:function ph(a){this.a=a},
po:function po(a){this.a=a},
pn:function pn(a,b){this.a=a
this.b=b},
qB:function qB(){},
oK:function oK(){},
oL:function oL(){},
oM:function oM(){},
oR:function oR(){},
p_:function p_(a,b,c){this.a=a
this.b=b
this.c=c},
p0:function p0(a){this.a=a},
oI:function oI(a,b,c){this.a=a
this.b=b
this.c=c},
p5:function p5(a){this.a=a},
p4:function p4(a,b,c){this.a=a
this.b=b
this.c=c},
oZ:function oZ(a){this.a=a},
oS:function oS(a,b,c){this.a=a
this.b=b
this.c=c},
p3:function p3(a,b){this.a=a
this.b=b},
p1:function p1(a,b){this.a=a
this.b=b},
p2:function p2(){},
oJ:function oJ(a){this.a=a},
oT:function oT(a,b){this.a=a
this.b=b},
oU:function oU(a,b,c){this.a=a
this.b=b
this.c=c},
oV:function oV(a,b){this.a=a
this.b=b},
oW:function oW(a){this.a=a},
oX:function oX(a){this.a=a},
oY:function oY(a){this.a=a},
oN:function oN(a){this.a=a},
oO:function oO(a){this.a=a},
oP:function oP(){},
oQ:function oQ(){},
A5(a,b,c,d){var s,r=A.j4(b,B.aB)
if(r==null)r=B.a8
s=A.E(b)
return new A.fA(r,A.wx(new A.T(b,s.i("i<ab>(1)").a(new A.ke()),s.i("T<1,i<ab>>"))),a,A.wx(d),c)},
wx(a){var s,r,q,p,o=A.b([],t.b)
for(s=J.t(a);s.k();)for(r=J.t(s.gn());r.k();){q=r.gn().e
p=q.length
if(2>=p)return A.a(q,2)
if(q[2]>0){if(3>=p)return A.a(q,3)
p=q[3]>0}else p=!1
if(p)o.push(q)}return o},
Dd(a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="Annots",e={},d=a5.h(0,f),c=d instanceof A.q,b=c?a1.h(0,d.a):d,a=t.j
if(!a.b(b))return
s=a6.h(0,a4)
s.toString
s=t.f.a(s).h(0,f)
if(s instanceof A.q)s=a6.h(0,s.a)
s.toString
a.a(s)
a=A.u(t.S,t.hv)
for(r=A.Y(s,0,t.z),q=J.t(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.G,n=a6.b,m=a6.a;r.k();){l=r.c
l=l>=0?new A.v(p+l,q.gn()):A.r(A.F())
k=l.b
if(k instanceof A.q){j=k.a
if(n.u(j)){j=n.h(0,j)
j.toString
j=new A.a2(m,j)
j.t()
j.t()
j.t()
j=j.T()
i=j}else i=null}else i=k
if(o.b(i)){j=J.D(i.h(0,"Subtype"),"/Link")
h=i}else{h=null
j=!1}if(j)a.l(0,l.a,A.Ct(a6,h,a2))}a.bJ(0,new A.r_())
if(a.a===0)return
g=a7.$0()
e.a=0
r=A.w(b,t.X)
e.b=!0
a.a5(0,new A.r0(e,a1,b,a6,s,g,a3,new A.r2(e),a2,a0,r))
if(e.b)return
B.a.bJ(r,new A.r1())
if(c)a0.l(0,d.a,r)
else a5.l(0,f,r)},
Ct(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h="QuadPoints",g={},f=new A.pA(a),e=new A.py(c),d=f.$1(b.h(0,"Rect"))
if(d==null||J.a8(d)!==4)return B.a7
s=e.$1(d)
r=f.$1(b.h(0,h))
if(r!=null){q=J.x(r)
q=q.gm(r)===0||B.b.ag(q.gm(r),8)!==0}else q=!0
if(q)return A.b([new A.cy(s,null)],t.U)
q=A.b([],t.kJ)
for(p=J.x(r),o=t.j,n=a.b,m=a.a,l=0;l<p.gm(r);l=k){k=l+8
j=e.$1(p.ah(r,l,k))
i=b.h(0,h)
if(i instanceof A.q){i=i.a
if(n.u(i)){i=n.h(0,i)
i.toString
i=new A.a2(m,i)
i.t()
i.t()
i.t()
i=i.T()}else i=null}i.toString
q.push(new A.cy(j,J.zd(o.a(i),l,k)))}g.a=g.b=g.c=g.d=null
p=J.x(s)
o=p.gm(s)===4
if(o){g.d=p.h(s,0)
g.c=p.h(s,1)
g.b=p.h(s,2)
g.a=p.h(s,3)}if(!o)throw A.f(A.K("Pattern matching error"))
return B.a.Z(q,new A.pz(g))?q:A.b([new A.cy(s,null)],t.U)},
B9(a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=J.x(a9),a5=a4.gm(a9),a6=b0.r
if(a6===$)a6=b0.r=b0.c.length+b0.e.length+(b0.d.length+b0.f.length+b0.a.length)*5
b2.$1(a5*a6+b1.length)
s=new A.nJ(a9)
a5=b0.c
r=A.E(a5)
q=r.i("N<1>")
p=A.w(new A.N(a5,r.i("k(1)").a(s),q),q.i("e.E"))
a5=b0.d
r=A.E(a5)
o=new A.N(a5,r.i("k(1)").a(new A.nD(a9)),r.i("N<1>"))
n=B.a.J(a5,new A.nE(a9))
if(p.length===0&&!o.gq(0).k()&&!n)return a3
a5=b0.e
r=A.E(a5)
q=r.i("N<1>")
m=A.w(new A.N(a5,r.i("k(1)").a(s),q),q.i("e.E"))
a5=t.b
r=A.b([],a5)
for(q=b0.f,l=q.length,k=0;k<q.length;q.length===l||(0,A.y)(q),++k){j=q[k]
if(a4.J(a9,new A.nF(j)))r.push(j)}if(r.length===0){a4=m.length
a4=a4*10>p.length+a4}else a4=!0
if(a4){if(!o.gq(0).k()){a4=p.length
a4=a4*10<=a4+m.length}else a4=!1
if(a4)return a3
a4=A.w(m,t.H)
B.a.A(a4,r)
return A.Be(a9,a4)}if(p.length===0)return B.a7
a4=A.b([],t.w)
for(r=b0.a,q=r.length,k=0;k<r.length;r.length===q||(0,A.y)(r),++k){i=r[k]
if(J.ba(i.a,new A.nG(s)))a4.push(i)}a5=A.b([],a5)
for(r=a4.length,k=0;k<a4.length;a4.length===r||(0,A.y)(a4),++k)for(q=J.t(a4[k].a);q.k();){l=q.gn().r
if(l!=null)a5.push(l)}if(a5.length===0)return B.a7
h=A.nf(a5)
a5=A.b([],t.nk)
for(r=b1.length,k=0;k<b1.length;b1.length===r||(0,A.y)(b1),++k){i=b1[k]
if(A.ne(i.b,h)>0)a5.push(i)}B.a.a1(a5,new A.nH(h))
if(a5.length===0)return B.a7
g=a8.h(0,"A")
if(g instanceof A.q)g=a7.h(0,g.a)
r=t.f.b(g)
if(r?J.D(g.h(0,"S"),"/GoTo"):a8.u("Dest"))return a3
if(r){r=g.h(0,"URI")
f=A.AQ(r instanceof A.q?a7.h(0,r.a):r)}else f=a3
if(B.a.J(a4,new A.nI()))e=""
else{r=A.b([],t.s)
for(q=a4.length,k=0;k<a4.length;a4.length===q||(0,A.y)(a4),++k){i=a4[k]
for(l=b0.giI().h(0,i),d=l.length,c=0;c<l.length;l.length===d||(0,A.y)(l),++c){b=l[c].a
a=b[3]
a0=b[2]
if(s.$1(b[0]))r.push((a0?" ":"")+a)}}e=B.a.cW(r)}a4=A.b([e],t.s)
if(f!=null)a4.push(f)
r=a4.length
k=0
for(;k<a4.length;a4.length===r||(0,A.y)(a4),++k){a1=a4[k]
b2.$1(a1.length*B.a.gD(a5).Q.length)
a2=A.Cs(a1,B.a.gD(a5))
if(a2!=null)return A.b([new A.cy(a2,a3)],t.U)}return B.a7},
Be(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=t.U,a=A.b([],b)
for(s=J.a7(a0),r=s.gq(a0);r.k();){q=r.gn()
if(B.a.J(a1,new A.oa(q)))a.push(q)}if(s.gm(a0)>1&&a.length!==0)return a.length<s.gm(a0)?a:c
p=A.nf(a1)
o=c
n=c
m=c
l=p[0]
o=p[1]
n=p[2]
m=p[3]
a=A.b([],t.b)
for(s=s.gq(a0);s.k();)a.push(s.gn().a)
k=A.nf(a)
j=c
i=c
h=c
g=k[0]
j=k[1]
i=k[2]
h=k[3]
if(typeof l!=="number")return l.aF()
f=Math.max(l-1,A.b1(g))
if(typeof o!=="number")return o.aF()
e=Math.max(o-1,A.b1(j))
if(typeof n!=="number")return A.C(n)
if(typeof g!=="number")return g.N()
if(typeof i!=="number")return A.C(i)
d=Math.min(l+n+1,g+i)
if(typeof m!=="number")return A.C(m)
if(typeof j!=="number")return j.N()
if(typeof h!=="number")return A.C(h)
return A.b([new A.cy(A.b([f,e,d-f,Math.min(o+m+1,j+h)-e],t.u),c)],b)},
Cs(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=B.h.eh(B.h.cl(a),A.af("\\s+",!0,!1,!1)),f=A.E(g)
g=new A.N(g,f.i("k(1)").a(new A.pt()),f.i("N<1>"))
f.i("n(1)").a(A.xU())
if(g.gL(0))return null
s=new A.bd("")
r=A.b([],t.t)
for(q=b.Q,p=A.Y(q,0,t.ce),o=J.t(p.a),n=p.b,p=new A.z(o,n,A.h(p).i("z<1>")),m=t.S;p.k();){l=p.c
l=l>=0?new A.v(n+l,o.gn()):A.r(A.F())
k=l.b.a[3]
s.a+=k
B.a.A(r,A.aY(k.length,l.a,!1,m))}j=A.af("(?<![\\p{L}\\p{N}\\p{M}@/_.%+=&?#~-])(?:https?://|mailto:)?"+new A.bR(g,A.xU(),f.i("bR<1,n>")).ao(0,"\\s*")+"(?!/?[\\p{L}\\p{N}\\p{M}@_%+=&#~-]|[.:?][\\p{L}\\p{N}])",!1,!1,!0).cQ(s.C(0))
if(j==null)return null
g=j.b.index
f=r.length
if(!(g>=0&&g<f))return A.a(r,g)
g=r[g]
p=j.gbQ()-1
if(!(p>=0&&p<f))return A.a(r,p)
i=B.a.ah(q,g,r[p]+1)
p=A.E(i)
g=p.i("d(1)")
p=p.i("T<1,d>")
h=new A.T(i,g.a(new A.pu()),p).W(0,B.r)
q=b.b
if(1>=q.length)return A.a(q,1)
f=q[1]
p=new A.T(i,g.a(new A.pv()),p).W(0,B.p)
if(3>=q.length)return A.a(q,3)
return A.b([h,f,p-h,q[3]],t.u)},
AQ(a){var s,r,q,p,o,n,m
if(typeof a!="string"||a.length<2)return null
s=B.h.be(a,1,a.length-1)
if(B.h.cq(a,"<")){r=A.b([],t.t)
for(q=A.af("[0-9a-fA-F]{2}",!0,!1,!1).cF(0,s),q=new A.ej(q.a,q.b,q.c),p=t.lu;q.k();){o=q.d
n=(o==null?p.a(o):o).b
if(0>=n.length)return A.a(n,0)
n=n[0]
n.toString
r.push(A.bE(n,16))}m=A.bI(r,0,null)}else m=A.E8(s,A.af("\\\\([0-7]{1,3}|.)",!0,!0,!1),t.jt.a(t.po.a(new A.nc())),null)
return B.h.h0(B.h.h0(m,A.af("^(https?://|mailto:)",!1,!1,!1),""),A.af("/$",!0,!1,!1),"")},
Cx(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=A.b([],t.b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.y)(a),++r)d.push(a[r].a)
q=A.nf(d)
p=e
o=e
n=e
m=q[0]
p=q[1]
o=q[2]
n=q[3]
l=b.bp(m,p)
k=l.a
j=l.b
if(typeof m!=="number")return m.N()
if(typeof o!=="number")return A.C(o)
if(typeof p!=="number")return p.N()
if(typeof n!=="number")return A.C(n)
i=b.bp(m+o,p+n)
h=i.a
g=i.b
d=A.b([],t.s)
for(s=[Math.min(k,h),Math.min(j,g),Math.max(k,h),Math.max(j,g)],f=s.length,r=0;r<f;++r)d.push(B.c.aE(s[r],3))
return d},
xo(a,b){var s=J.x(b),r=J.x(a),q=s.h(b,0)+s.h(b,2)/2-r.h(a,0),p=s.h(b,1)+s.h(b,3)/2-r.h(a,1)
return q>=0&&p>=0&&q<=r.h(a,2)&&p<=r.h(a,3)},
ne(a,b){var s=J.x(a),r=J.x(b)
return Math.max(0,Math.min(s.h(a,0)+s.h(a,2),r.h(b,0)+r.h(b,2))-Math.max(s.h(a,0),r.h(b,0)))*Math.max(0,Math.min(s.h(a,1)+s.h(a,3),r.h(b,1)+r.h(b,3))-Math.max(s.h(a,1),r.h(b,1)))},
q2(a,b){var s=J.x(a),r=s.h(a,2)*s.h(a,3)
return r===0?0:A.ne(a,b)/r},
nf(a){var s,r,q=A.E(a),p=q.i("d(1)")
q=q.i("T<1,d>")
s=new A.T(a,p.a(new A.ng()),q).W(0,B.r)
r=new A.T(a,p.a(new A.nh()),q).W(0,B.r)
return A.b([s,r,new A.T(a,p.a(new A.ni()),q).W(0,B.p)-s,new A.T(a,p.a(new A.nj()),q).W(0,B.p)-r],t.u)},
fA:function fA(a,b,c,d,e){var _=this
_.a=a
_.b=$
_.c=b
_.d=c
_.e=d
_.f=e
_.r=$},
ke:function ke(){},
r_:function r_(){},
r2:function r2(a){this.a=a},
r0:function r0(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
qZ:function qZ(){},
r1:function r1(){},
pA:function pA(a){this.a=a},
pB:function pB(){},
py:function py(a){this.a=a},
pz:function pz(a){this.a=a},
nJ:function nJ(a){this.a=a},
nK:function nK(a){this.a=a},
nD:function nD(a){this.a=a},
nC:function nC(a){this.a=a},
nE:function nE(a){this.a=a},
nB:function nB(a){this.a=a},
nF:function nF(a){this.a=a},
nG:function nG(a){this.a=a},
nA:function nA(a){this.a=a},
nH:function nH(a){this.a=a},
nI:function nI(){},
nz:function nz(){},
oa:function oa(a){this.a=a},
pt:function pt(){},
pu:function pu(){},
pv:function pv(){},
nc:function nc(){},
ng:function ng(){},
nh:function nh(){},
ni:function ni(){},
nj:function nj(){},
yr(a,b,c){var s,r,q,p,o,n,m,l,k=A.bz(a),j=A.S(t.S)
for(s=k.b,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=t.G,p=k.a;r.k();){o=r.d
if(s.u(o)){n=s.h(0,o)
n.toString
n=new A.a2(p,n)
n.t()
n.t()
n.t()
m=n.T()}else m=null
if(q.b(m)&&B.e7.v(0,m.h(0,"Subtype"))&&!m.u("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.bz(b.$0())
return A.xN(k,l,new A.tR(k,j,c,l))},
E1(a,b){var s=A.bz(a),r=s.b
if(!new A.a9(r,A.h(r).i("a9<1>")).J(0,new A.tP(s)))return a
return A.xN(s,A.bz(b.$0()),new A.tQ())},
xN(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.u(d,c),a=A.S(d)
for(s=a0.b,r=A.h(s),q=new A.a1(s,s.r,s.e,r.i("a1<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.k();){k=q.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a2(m,j)
j.t()
j.t()
j.t()
i=j.T()}else i=null
if(n.u(k)){j=n.h(0,k)
j.toString
j=new A.a2(l,j)
j.t()
j.t()
j.t()
h=j.T()}else h=null
if(!o.b(i)||!J.D(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.xu(a0,i)
f=a2.$3(i,g,A.xu(a1,h))
if(A.cD(f)===A.cD(g))continue
j=A.cU(p,c)
j.A(0,i)
j.l(0,"Resources",f)
b.l(0,k,j)
a1.cP(f,a)}if(b.a===0)return m
d=A.u(d,t._)
e=new A.c3(d)
e.fm(0,a0,b)
for(c=r.i("a9<1>"),c=a.bz(A.aX(new A.a9(s,c),c.i("e.E"))),c=A.aP(c,c.r,A.h(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.k();){p=c.d
if(p==null)p=s.a(p)
if(n.u(p)){o=n.h(0,p)
o.toString
o=new A.a2(l,o)
o.t()
o.t()
o.t()
o=o.T()}else o=null
if(o!=null){o=n.h(0,p)
o.toString
m=r.h(0,p)
m.toString
d.l(0,p,A.b([A.a5(l,o,m)],q))}}d=a0.d
d===$&&A.j()
return e.aT(d)},
xu(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.q){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a2(n,r)
r.t()
r.t()
r.t()
r=r.T()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.q){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a2(n,r)
r.t()
r.t()
r.t()
r=r.T()
m=r}else m=null}++l}return B.B},
Cg(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.q)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.t(k),r=t.G,q=a.b,p=a.a;s.k();){o=s.gn()
if(o instanceof A.q){n=o.a
if(q.u(n)){n=q.h(0,n)
n.toString
n=new A.a2(p,n)
n.t()
n.t()
n.t()
n=n.T()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
tR:function tR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
tP:function tP(a){this.a=a},
tQ:function tQ(){},
yi(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.S(t.S),h=a.d
h===$&&A.j()
h=h.h(0,"Root")
if(h instanceof A.q)h=a.h(0,h.a)
h.toString
s=t.f
r=[s.a(h).h(0,"Pages")]
for(h=t.j,q=a.b,p=a.a;o=r.length,o!==0;){if(0>=o)return A.a(r,-1)
n=r.pop()
if(!(n instanceof A.q)||!i.p(0,n.a))continue
o=n.a
if(q.u(o)){m=q.h(0,o)
m.toString
m=new A.a2(p,m)
m.t()
m.t()
m.t()
l=m.T()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.q){m=k.a
if(q.u(m)){m=q.h(0,m)
m.toString
m=new A.a2(p,m)
m.t()
m.t()
m.t()
m=m.T()
k=m}else k=null}if(h.b(k))B.a.A(r,J.z8(k))
else B.a.p(j,o)}return j},
vn(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.q){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a2(n,r)
r.t()
r.t()
r.t()
r=r.T()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.q){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a2(n,r)
r.t()
r.t()
r.t()
r=r.T()
m=r}else m=null}++l}return B.B},
k2(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.q)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.t(r),o=a.b,n=a.a;p.k();){m=p.gn()
if(m instanceof A.q){l=m.a
if(o.u(l)){l=o.h(0,l)
l.toString
l=new A.a2(n,l)
l.t()
l.t()
l.t()
l=l.T()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.r(B.eN))}else{k=f.h(0,g)
if(k instanceof A.q){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.dI($.dY())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.y)(q),++h){i.p(0,A.Ej(a,q[h],Math.max(0,33554432-i.gm(0))))
i.iR(10)}f=c==null?A.vn(a,f):c
s=t.N
q=t.y
return new A.m7(a,f,new A.ig(i.bo()),A.u(s,q),A.u(s,q)).jL()},
jU:function jU(a,b,c){this.a=a
this.b=b
this.c=c},
dr:function dr(a,b,c,d,e,f,g,h,i,j){var _=this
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
k1:function k1(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
m7:function m7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$
_.f=d
_.r=e},
m8:function m8(a,b){this.a=a
this.b=b},
m9:function m9(a){this.a=a},
ma:function ma(a){this.a=a},
wD(a){return new A.ao(a)},
zV(a){return a===32||a===10||a===13||a===9||a===12||a===0},
zU(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.zV(a)
break A}return s},
Ej(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.f(B.eJ)
s=new A.u_(a,g)
if(g.u("F"))throw A.f(B.eH)
r=s.$1("DecodeParms")
q=a.bM(b)
for(p=t.X,o=A.Y(s.$1("Filter"),0,p),n=J.t(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>")),l=a.b,k=a.a;o.k();q=j){j=o.c
j=j>=0?new A.v(m+j,n.gn()):A.r(A.F())
i=j.b
h=A.zz(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.q){j=j.a
if(l.u(j)){j=l.h(0,j)
j.toString
j=new A.a2(k,j)
j.t()
j.t()
j.t()
j=j.T()}else j=null}j=!B.ee.v(0,j)}else j=!1
if(j)throw A.f(B.eP)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.BD(q,c)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.Bt(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.Bs(q)
break A}j=A.r(A.wD("It is packed with "+A.O(i)+"."))}}if(q.length>c)throw A.f(B.bx)
return q},
BD(a,b){var s,r,q,p
try{s=B.bJ.j0(a,b)
if(J.a8(s)===0&&a.length>16)throw A.f(B.eK)
return s}catch(q){p=A.ax(q)
if(p instanceof A.ao)throw q
else if(p instanceof A.eK)throw A.f(B.bx)
else{r=p
p=A.wD("It is damaged: "+A.O(r))
throw A.f(p)}}},
Bt(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.ai(a),r=s.i("k(I.E)").a(new A.oC()),s=new A.dH(B.f.gq(a),r,s.i("dH<I.E>"));s.k();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.cZ(A.c6(r),16)
n.push(r==null?A.r(B.eO):r)}}if((n.length&1)===1)B.a.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.Q(o))},
Bs(a){var s,r,q,p=new A.dI($.dY()),o=A.b([],t.t),n=new A.oB(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.ct)
else if(q<33||q>117)throw A.f(B.eF)
else{B.a.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.bo()},
ao:function ao(a){this.a=a},
c9:function c9(a){this.a=a},
cX:function cX(a,b){this.a=a
this.b=b},
b6:function b6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bv:function bv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ig:function ig(a){var _=this
_.a=a
_.b=0
_.c=$
_.d=0},
u_:function u_(a,b){this.a=a
this.b=b},
oC:function oC(){},
oB:function oB(a,b){this.a=a
this.b=b},
E5(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.r(B.bZ)
s=$.vA()
if(!s.b.test(c))A.r(B.bU)
if(B.ae.ad(c).length>127)A.r(B.bP)}q.a=null
q.b=-4
r=A.ak(A.as(a,b),new A.tU(q,c,b,a),t.nh)
if(r==null)throw A.f(B.K)
q=p?null:A.A0(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.lW(r,q,new A.d1(p),A.u(s,s),A.b([],t.eL)).jQ()},
tU:function tU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
Aw(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.a.A(n,p)}n.push(41)
return new Uint8Array(A.Q(n))},
wL(){return A.r(B.cc)},
bl(){return A.r(B.K)},
lW:function lW(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
lZ:function lZ(a,b){this.a=a
this.b=b},
m_:function m_(){},
lX:function lX(a){this.a=a},
lY:function lY(){},
at(a,b,c,d){var s,r=a.cG(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.m(r)],t.a),t.n)}},
cm(a,b,c,d){return A.at(a,b.length,new A.k5(a,b,c,d),d)},
k6(a,b,c,d){return A.cm(a,J.bO(B.aa.gK(new Int32Array(A.Q(b)))),c,d)},
ii(a,b,c,d){return A.cm(a,J.bO(B.F.gK(new Float32Array(A.Q(b)))),c,d)},
ef(a,b,c,d){var s=A.w(B.ae.ad(b),t.S)
s.push(0)
return A.cm(a,new Uint8Array(A.Q(s)),c,d)},
ux(a,b,c,d){var s=A.w(new A.aD(b),t.S)
s.push(0)
return A.cm(a,J.bO(B.u.gK(new Uint16Array(A.Q(s)))),c,d)},
bH(a,b,c){return B.F.bK(J.z4(B.f.gK(new Uint8Array(A.Q(a.ap(b,c*4))))))},
ee(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.at(a,s,new A.k4(b,s,a),t.N)},
ih:function ih(){},
k5:function k5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
k4:function k4(a,b,c){this.a=a
this.b=b
this.c=c},
fG:function fG(a,b){this.a=a
this.b=b},
l2:function l2(a,b){this.a=a
this.b=b},
l1:function l1(a,b,c){this.a=a
this.b=b
this.c=c},
l0:function l0(a,b){this.a=a
this.b=b},
l_:function l_(a,b){this.a=a
this.b=b},
DW(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(d==null)d=e
if(c==null)c=b
if(!(e>0&&b>0&&d>=e&&c>=b)||!isFinite(d)||!isFinite(c))throw A.f(B.cg)
s=A.y_(a,B.au,88)
r=new A.tp()
q=B.n.ad("q "+new A.T(A.b([e,0,0,b,(d-e)/2,(c-b)/2],t.u),t.n4.a(r),t.mK).ao(0," ")+" cm /P Do Q")
p=new A.d1(A.b([],t.h))
o=A.b([],t.t)
n=new A.tr(p)
m=new A.tq(o,p,n)
n.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
m.$1("<</Type/Catalog/Pages 2 0 R>>")
m.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
m.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+A.O(r.$1(d))+" "+A.O(r.$1(c))+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
m.$2("<</Length "+q.length+">>",q)
m.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
l=p.gm(0)
n.$1("xref\n0 "+(o.length+1)+"\n0000000000 65535 f \n")
for(k=o.length,j=0;i=o.length,j<i;o.length===k||(0,A.y)(o),++j)n.$1(B.h.bV(B.b.C(o[j]),10,"0")+" 00000 n \n")
n.$1("trailer\n<</Size "+(i+1)+"/Root 1 0 R>>\nstartxref\n"+l+"\n%%EOF\n")
return p.bo()},
y_(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.f(B.at)
s=c*b*3
r=new Uint8Array(s)
for(q=d.length,p=0,o=0;p<q;p+=4){n=p+3
if(!(n<q))return A.a(d,n)
m=d[n]
for(n=255*(255-m),l=m===255,k=0;k<3;++k,o=h){j=p+k
if(!(j<q))return A.a(d,j)
i=d[j]
h=o+1
j=l?i:B.b.a4(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.f8()
s.hm(e,B.f.gK(r),0,e,B.t,0,0,B.cl,b,e,0,3,e,e,B.t,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.jN(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.cw(B.bi,B.ah)
q.f=q.cw(B.bc,B.ah)
q.r=q.cw(B.b5,B.b9)
q.w=q.cw(B.ba,B.bd)
q.ic()
q.hf(a1)
return q.j8(s,a0)},
tp:function tp(){},
tr:function tr(a){this.a=a},
tq:function tq(a,b,c){this.a=a
this.b=b
this.c=c},
E6(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.cZ.h(0,c)
h.toString
s=A.ak(A.as(a,b),new A.tV(a),t.iR)
r=s.a
q=s.b
p=A.u(t.S,t.gk)
for(o=A.CI(a,r).gaN(),o=o.gq(o),n=h.a,h=h.b;o.k();){m=o.gn()
l=m.a
k=m.b
j=A.Ax(r,l)
i=j==null?null:A.CJ(a,j,k,n,h)
if(i!=null)p.l(0,l,i)}i=q==null?A.xK(r,p):A.CU(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
xK(a,b){var s,r,q,p,o,n,m,l,k,j=A.u(t.S,t._),i=new A.c3(j)
for(s=a.b,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=a.a,p=a.c,o=t.h;r.k();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.l(0,n,A.b([A.a5(q,l,k)],o))}else i.b4(0,n,m.a,m.b)}j=a.d
j===$&&A.j()
return i.aT(j)},
CU(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.xK(c,B.cW)
s=A.ak(A.as(a,b),new A.qu(a,a0),t.m5)
r=c.b
q=A.h(r)
p=new A.a9(r,q.i("a9<1>")).W(0,B.ad)
o=A.b([],t.t)
for(n=s.b,m=new A.a1(n,n.r,n.e,A.h(n).i("a1<1>")),l=t.f,k=s.a;m.k();){j=m.d
if(j>p){if(n.u(j)){i=n.h(0,j)
i.toString
i=new A.a2(k,i)
i.t()
i.t()
i.t()
i=i.T()}else i=null
i=l.b(i)&&J.D(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.a.aH(o)
if(o.length!==a0.a)throw A.f(B.K)
n=t.S
h=A.cU(n,n)
A.zK(h,new A.a9(a0,A.h(a0).i("a9<1>")),o)
n=A.u(n,t._)
g=new A.c3(n)
for(q=new A.a1(r,r.r,r.e,q.i("a1<1>")),o=c.a,m=c.c,k=t.h;q.k();){j=q.d
if(h.u(j))continue
if(r.u(j)){i=r.h(0,j)
i.toString
i=new A.a2(o,i)
i.t()
i.t()
i.t()
f=i.T()}else f=null
if(!A.vr(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.l(0,j,A.b([A.a5(o,i,e)],k))}else{d=l.b(f)&&f.u("Length")
i=A.eF(f,h)
g.b4(0,j,i,d?c.bM(j):null)}}h.a5(0,new A.qv(s,g,a0))
r=c.d
r===$&&A.j()
return g.aT(r)},
CI(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.u(a,t._),a1=new A.c3(a0),a2=A.S(a),a3=b.a=1
for(s=a5.b,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.k();){k=r.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a2(q,j)
j.t()
j.t()
j.t()
i=j.T()}else i=null
if(n.b(i)&&J.D(i.h(0,"Subtype"),"/Image")){j=A.ac(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.O(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.b4(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.l(0,k,A.b([A.a5(q,j,h)],o))}for(k=A.v_(i),j=k.$ti,k=new A.bC(k.a(),j.i("bC<1>")),j=j.c;k.k();){h=k.b
if(h==null)h=j.a(h)
if(A.Bm(a5,h))return B.cX
for(h=h.gaN(),h=h.gq(h);h.k();){g=h.gn()
f=g.a
e=g.b
if(B.ea.v(0,f))a5.cP(e,a2)
if(f==="UserUnit"){g=b.a
d=A.eh(A.O(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.u(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.j()
A.ak(A.as(a4,new A.b7(a1.aT(a),null)),new A.q5(b,a4,new A.q6(a4,a2,c)),t.P)
return c},
Bm(a,b){return!b.u("G")&&B.a.J(A.b(["TR","TR2"],t.s),new A.ok(a,b))},
v_(a){return new A.bn(A.Ci(a),t.n3)},
Ci(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$v_(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaB()
r=6
return b.fk(o.cM(o,A.yn(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.fk(J.uh(s,A.yn(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
Ax(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.m1(a5,a4)
r=new A.m2(s)
if(J.D(s.$1("ImageMask"),"true")||a4.u("Mask")||a4.u("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.u("Matte")||!J.D(r.$1("SMaskInData"),0))return a3
o=s.$1("ColorSpace")
A:{n=!0
if("/DeviceGray"===o){p=n
break A}m=a3
l=a3
k=!1
if("/DeviceRGB"!==o){j=t.j.b(o)
i=!1
if(j){h=J.x(o)
m=h.gm(o)===2
if(m){l=h.h(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.a8(o)===2){f="/ICCBased"===(k?l:J.a_(o,0))
if(f){g=J.a_(o,1)
i=g instanceof A.q}}if(i){i=f?g:J.a_(o,1)
e=a5.h(0,t.E.a(i).a)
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
a2=new A.m0(a5,a6,a4,a0,a1,p)
if(a2.dA("/JPXDecode"))return a4.u("Decode")?a3:a2
return B.a.v(B.cA,r.$1("BitsPerComponent"))?a2:a3},
CJ(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bM(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.au(s*q)):s
n=p?Math.max(1,B.c.au(r*q)):r
if((b.c.u("SMask")?s*r:o*n)>25e6)return j
m=A.Bg(a,b,o,n)
if(m==null)return j
l=A.y_(m,p?B.cp:B.au,e)
k=!b.dA("/DCTDecode")&&!b.dA("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.hk(o,n,l)},
Bg(a,b,c,d){var s,r
if(b.c.u("SMask")){s=A.x9(a,b.fo(!0),b.d,b.e)
if(!A.xq(s)){if(!A.CO(s))return null
return c===s.b&&d===s.c?s:A.CG(a,s,c,d)}}r=A.x9(a,b.fo(!1),c,d)
return A.xq(r)?r:null},
x9(a,b,c,d){return A.ak(A.as(a,new A.b7(b,null)),new A.oe(a,c,d),t.C)},
CG(a,b,c,d){return A.ak(A.ec(a),new A.q1(a,b,c,d),t.C)},
x8(a,b,c,d){return A.vb(a,c,d,new A.ob(a,b,c,d),!1)},
xq(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
CO(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bi(0,null,B.b.dd(s.byteLength,q))*q
if(B.b.ag(p,4)!==0)A.r(A.bb("The number of bytes to view must be a multiple of 4",null))
o=J.uf(B.f.gK(s),s.byteOffset+0*q,B.b.a4(p,4))
n=new A.qh(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.w.al(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.w.aG(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.l(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.w.al(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.l(m)
m[g]=255}return k!=null},
tV:function tV(a){this.a=a},
qu:function qu(a,b){this.a=a
this.b=b},
qt:function qt(a,b,c){this.a=a
this.b=b
this.c=c},
qs:function qs(a,b,c){this.a=a
this.b=b
this.c=c},
qv:function qv(a,b,c){this.a=a
this.b=b
this.c=c},
q6:function q6(a,b,c){this.a=a
this.b=b
this.c=c},
q7:function q7(a,b,c){this.a=a
this.b=b
this.c=c},
q8:function q8(a,b){this.a=a
this.b=b},
q5:function q5(a,b,c){this.a=a
this.b=b
this.c=c},
q4:function q4(a,b,c){this.a=a
this.b=b
this.c=c},
ok:function ok(a,b){this.a=a
this.b=b},
m0:function m0(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
m1:function m1(a,b){this.a=a
this.b=b},
m2:function m2(a){this.a=a},
oe:function oe(a,b,c){this.a=a
this.b=b
this.c=c},
od:function od(a,b,c){this.a=a
this.b=b
this.c=c},
q1:function q1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
q0:function q0(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ob:function ob(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qh:function qh(a){this.a=a},
A0(a,b,c){var s,r,q,p,o,n=A.j7(32),m=new A.kb(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.eJ(A.ul(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.b.E(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.a.A(e,new A.aD("Tadb"))
B.a.A(e,A.j7(4))
r=A.hr(k)
q=A.hr(j)
p=A.hr(h)
o=A.hr(g)
return new A.ka(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.hr(A.xa(f,new Uint8Array(16),e))+">>")},
hr(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
yt(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.w(a,f)
B.a.A(e,b)
B.a.A(e,c)
s=new Uint8Array(A.Q(B.aN.ad(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.w(a,f)
B.a.A(p,s)
B.a.A(p,c)
o=A.ul(A.a5(s,0,16))
n=A.a5(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.a.A(m,p)
p=A.w(n,f)
B.a.A(p,m)
k=new Uint8Array(A.Q(p))
new A.eJ(o).dZ(k)
j=new Uint8Array(k.subarray(16,A.cb(16,null,k.length)))
p=A.ai(j)
o=new A.bA(j,0,16,p.i("bA<I.E>"))
o.ct(j,0,16,p.i("I.E"))
i=B.b.ag(o.W(0,new A.tW()),3)
o=[B.aN,B.bK,B.bL]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.f1()
g=o.c1(h)
if(g.w)A.r(A.K("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.em(j,0,p)
g.bx()
s=new Uint8Array(A.Q(h.a.a))
if(q>=64){if(p===0)A.r(A.F())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.cb(0,32,s.length)))}},
xa(a,b,c){var s,r=A.w(b,t.S)
B.a.A(r,c)
s=new Uint8Array(A.Q(r))
a.dZ(s)
return B.f.cr(s,16)},
j7(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.yZ().jH(4294967296))
return J.bO(B.w.gK(new Uint32Array(A.Q(r))))},
ka:function ka(a,b){this.a=a
this.b=b},
kb:function kb(a){this.a=a},
tW:function tW(){},
bz(a){var s=t.S
s=new A.b8(a,A.u(s,s),A.u(s,s))
s.hn(a)
return s},
cD(a){var s,r,q,p
A:{if(a instanceof A.q){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaN(),r=r.gq(r);r.k();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.O(p)+" "+A.cD(a))}s="<<"+B.a.cW(s)+">>"
break A}if(t.j.b(a)){s="["+J.hw(a,A.E3(),t.N).ao(0," ")+"]"
break A}s=A.O(a)
break A}return s},
vr(a,b){var s
A:{if(a instanceof A.q){s=b.u(a.a)
break A}if(t.f.b(a)){s=a.gaB()
s=s.J(s,new A.tw(b))
break A}if(t.j.b(a)){s=J.ba(a,new A.tx(b))
break A}s=!1
break A}return s},
eF(a,b){var s,r,q
A:{if(a instanceof A.q){s=a.a
r=b.h(0,s)
r=new A.q(r==null?s:r)
break A}if(t.f.b(a)){r=a.fY(0,new A.tN(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.t(a);q.k();)r.push(A.eF(q.gn(),b))
break A}r=a
break A}return r},
Ay(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
q:function q(a){this.a=a},
b8:function b8(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
kd:function kd(){},
c3:function c3(a){this.a=a},
tw:function tw(a){this.a=a},
tx:function tx(a){this.a=a},
tN:function tN(a){this.a=a},
a2:function a2(a,b){this.a=a
this.b=b},
wE(a,b){var s,r,q=A.b([],t.oO)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.y)(b),++r)q.push(A.wP(b[r]))
return new A.iw(a,q,A.u(t.B,t.eN))},
uF(a){return J.ui(a,0,new A.kY(),t.S)},
Ad(a,b){var s,r,q,p,o,n,m,l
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
wP(a){var s=new A.bB(a,J.vJ(a.a,new A.mE()))
s.hr(a)
return s},
xr(a){var s=$.xs.h(0,a)
if(s==null){s=$.z1()
s=s.b.test(a)
$.xs.l(0,a,s)}return s},
wY(a){var s=new A.dS(A.b([],t.d),A.b([],t.fC))
s.de(a)
return s},
iw:function iw(a,b,c){var _=this
_.a=a
_.b=b
_.w=_.r=_.f=_.e=_.d=_.c=$
_.x=c
_.y=0},
kY:function kY(){},
kZ:function kZ(a){this.a=a},
kW:function kW(a,b){this.a=a
this.b=b},
kX:function kX(a,b){this.a=a
this.b=b},
kV:function kV(a){this.a=a},
kT:function kT(){},
kU:function kU(a,b,c){this.a=a
this.b=b
this.c=c},
kS:function kS(a){this.a=a},
iS:function iS(){},
bB:function bB(a,b){var _=this
_.a=a
_.b=b
_.c=1/0
_.d=-1/0
_.f=_.e=$},
mE:function mE(){},
mD:function mD(a){this.a=a},
mC:function mC(a,b){this.a=a
this.b=b},
dS:function dS(a,b){this.a=$
this.b=a
this.c=b},
th(){var s=0,r=A.Ch(t.o),q,p,o
var $async$th=A.D5(function(a,b){if(a===1)return A.AY(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.AX(A.yp(A.d5(o.pdfAppStartPdfium()),t.X),$async$th)
case 2:q=t.S
q=new A.ti(new A.fG(A.d5(o.pdfAppPdfium),A.u(q,q)))
if(typeof q=="function")A.r(A.bb("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.B3,q)
p[$.j9()]=q
o.onmessage=p
o.postMessage(A.vl(A.ac(["isReady",!0],t.N,t.y)),A.b([],t.kG))
return A.AZ(null,r)}})
return A.B_($async$th,r)},
ti:function ti(a){this.a=a},
Ae(b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null
b4.toString
t.f.a(b4)
s=new A.l3()
r=b4.h(0,"text")
r.toString
A.am(r)
q=A.b([],t.u)
p=b4.h(0,"box")
p.toString
o=t.j
p=J.t(o.a(p))
while(p.k())q.push(s.$1(p.gn()))
p=s.$1(b4.h(0,"baseline"))
n=s.$1(b4.h(0,"size"))
m=b4.h(0,"color")
m.toString
m=B.c.B(A.al(m))
l=b4.h(0,"family")
l.toString
A.am(l)
k=b4.h(0,"isBold")
k.toString
A.be(k)
j=b4.h(0,"isItalic")
j.toString
A.be(j)
i=b4.h(0,"isRightToLeft")
i.toString
A.be(i)
h=b4.h(0,"isRightAligned")
h.toString
A.be(h)
g=A.b([],t.bo)
f=b4.h(0,"runs")
f.toString
f=J.t(o.a(f))
e=t.hf
while(f.k()){d=f.gn()
c=b3
b=!1
a=b3
a0=b3
a1=b3
a2=b3
a3=!1
if(o.b(d)){a4=J.x(d)
if(a4.gm(d)===5){a5=a4.h(d,0)
if(typeof a5=="number"){A.al(a5)
a6=a4.h(d,1)
if(typeof a6=="number"){A.al(a6)
a7=a4.h(d,2)
if(typeof a7=="number"){A.al(a7)
a8=a4.h(d,3)
b=A.ew(a8)
if(b){A.be(a8)
c=a4.h(d,4)
a3=A.ew(c)
a2=a8}a1=a7}a0=a6}a=a5}}}if(a3){a9=A.be(b?c:J.a_(d,4))
g.push(A.b([J.cH(a),J.cH(a0),J.cH(a1),a2,a9],e))}}f=A.b([],t.ip)
e=b4.h(0,"letters")
e.toString
e=J.t(o.a(e))
while(e.k()){b0=e.gn()
b0.toString
o.a(b0)
a3=J.x(b0)
a4=a3.h(b0,0)
a4.toString
A.am(a4)
b1=s.$1(a3.h(b0,1))
b2=s.$1(a3.h(b0,2))
a3=a3.h(b0,3)
a3.toString
f.push(new A.h8([A.be(a3),b1,b2,a4]))}return new A.bk(r,q,p,n,m,l,k,j,i,h,g,f)},
El(b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="Pattern matching error",a9=" ",b0=J.x(b6),b1=b0.gm(b6)===4,b2=a7,b3=a7,b4=a7
if(b1){s=b0.h(b6,0)
b2=b0.h(b6,1)
b3=b0.h(b6,2)
b4=b0.h(b6,3)}else s=a7
if(!b1)throw A.f(A.K(a8))
r=b5.b
b0=r.length
b1=b0===4
q=a7
p=a7
o=a7
if(b1){if(0>=b0)return A.a(r,0)
n=r[0]
if(1>=b0)return A.a(r,1)
q=r[1]
if(2>=b0)return A.a(r,2)
p=r[2]
if(3>=b0)return A.a(r,3)
o=r[3]}else n=a7
if(!b1)throw A.f(A.K(a8))
m=new A.u8()
b0=b5.a
b1=new A.aD(A.q3(b0))
b1=b1.ao(b1,a9)
if(typeof n!=="number")return n.aF()
if(typeof s!=="number")return A.C(s)
if(typeof b3!=="number")return A.C(b3)
if(typeof q!=="number")return q.aF()
if(typeof b2!=="number")return A.C(b2)
if(typeof b4!=="number")return A.C(b4)
if(typeof p!=="number")return p.h8()
if(typeof o!=="number")return o.h8()
l=b5.c
k=b5.d
j=t.s
b1=A.b(["/Text ["+b1+"]","/Box ["+new A.T(A.b([(n-s)/b3,(q-b2)/b4,p/b3,o/b4],t.u),t.n4.a(m),t.mK).ao(0,a9)+"]","/Baseline "+A.O(m.$1((l-b2)/b4)),"/Size "+A.O(m.$1(k/b4)),"/Color "+(b5.e>>>0),"/Look ["+B.a.ai(B.aE,b5.f)+" "+new A.T(A.b([b5.r,b5.w,b5.x,b5.y],t.d),t.nZ.a(new A.u6()),t.iS).ao(0,a9)+"]"],j)
i=b5.z
if(i.length!==0&&A.q3(b0).length===b0.length){b0=t.t
h=A.b([],b0)
for(g=i.length,f=0;f<i.length;i.length===g||(0,A.y)(i),++f){e=i[f]
d=A.b([],b0)
for(c=J.t(e);c.k();){b=c.gn()
A:{if(A.ew(b)){b=b?1:0
break A}if(A.d6(b)){b=b>>>0
break A}b=0
break A}d.push(b)}B.a.A(h,d)}b1.push("/Runs ["+B.a.ao(h,a9)+"]")}a=new A.bd("")
a0=A.x4(b5)
for(b0=l-1,a1=0;l=a0.length,a1<l;a1=a2){a2=a1+255
a3=B.a.ah(a0,a1,Math.min(a2,l))
a4=b8.$1(A.Bq(b5,a3))
l=b7.bC(B.a.gD(a3).a,b0,1,1)
i=A.E(l)
h=i.i("n(1)").a(new A.u7())
g=A.b([],j)
for(a5=1;a5<=a3.length;++a5)g.push(B.h.bV(B.b.h3(a5,16),2,"0"))
a6=B.a.cW(g)
l="q BT 3 Tr /"+a4+" "+B.c.aE(k,4)+" Tf "+new A.T(l,h,i.i("T<1,n>")).ao(0,a9)+" Tm <"+a6+"> Tj ET Q\n"
a.a+=l}b0=B.a.ao(b1,a9)
return new A.fT(a.C(0)+"EMC\n","/EditedLine <<"+b0+">> BDC\n")},
q3(a){var s,r,q,p=A.b([],t.t)
for(s=new A.fy(a);s.k();){r=s.d
if(r>=55296&&r<=57343)p.push(65533)
else{if(r>=32)q=r>=127&&r<=159||r===8232||r===8233
else q=!0
if(!q)p.push(r)}}return A.bI(p,0,null)},
x4(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.cy,a0=A.w(A.Y(a1.Q,0,t.ce),a)
B.a.a1(a0,new A.nQ())
s=A.b([],t.lr)
for(a=A.Y(a0,0,a),r=J.t(a.a),q=a.b,a=new A.z(r,q,A.h(a).i("z<1>")),p=t.S,o=t.t;a.k();){n=a.c
n=n>=0?new A.v(q+n,r.gn()):A.r(A.F())
m=n.b.b
n=n.a+1
l=a0.length
if(n<l){if(!(n>=0))return A.a(a0,n)
k=a0[n].b.a[1]}else k=m.a[2]
n=m.a
j=Math.max(k-n[1],0)
l=A.w(new A.d_(A.q3(n[3])),p)
i=n[0]&&B.a.J(l,new A.nR())?A.b([32],o):l
if(n[0]){l=A.E(i).i("b0<1>")
h=l.i("T<a0.E,c>")
g=A.w(new A.T(new A.b0(i,l),l.i("c(a0.E)").a(A.DV()),h),h.i("a0.E"))}else g=i
f=n[0]?g.length-1:0
e=n[1]
for(n=A.Y(g,0,p),l=J.t(n.a),h=n.b,n=new A.z(l,h,A.h(n).i("z<1>"));n.k();){d=n.c
d=d>=0?new A.v(h+d,l.gn()):A.r(A.F())
c=d.a===f
b=c?j:0
B.a.p(s,new A.h2(e,d.b,b))
if(c)e+=j}}return s},
Bq(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n",a3=new A.oz(a7),a4=a7.b,a5=a4.length,a6=a5===4
if(a6){if(1>=a5)return A.a(a4,1)
s=a4[1]
if(3>=a5)return A.a(a4,3)
r=a4[3]}else{s=null
r=null}if(!a6)throw A.f(A.K("Pattern matching error"))
if(typeof s!=="number")return A.C(s)
a5=a7.c-s
if(typeof r!=="number")return A.C(r)
q=a3.$1(a5-r)
p=a3.$1(a5)
a5=A.E(a8)
a6=t.s
a5=A.b(["0",q,a3.$1(new A.T(a8,a5.i("d(1)").a(new A.ox()),a5.i("T<1,d>")).W(0,B.p)),p],a6)
o=A.b(["1"],a6)
for(n=1;n<=a8.length;++n)o.push("/u"+n)
m=t.N
l=t.K
o=A.ac(["Type","/Encoding","Differences",o],m,l)
k=a8.length
j=A.b([],a6)
for(i=a8.length,h=0;h<a8.length;a8.length===i||(0,A.y)(a8),++h)j.push(a3.$1(a8[h].c))
g=A.ac(["Type","/Font","Subtype","/Type3","FontBBox",a5,"FontMatrix",B.cw,"Resources",B.B,"Encoding",o,"FirstChar","1","LastChar",""+k,"Widths",j],m,l)
f=new A.oy()
a5=A.b([],a6)
for(o=A.Y(a8,0,t.iH),m=J.t(o.a),l=o.b,o=new A.z(m,l,A.h(o).i("z<1>")),k=t.gS,j=k.i("aA<I.E>"),k=k.i("I.E");o.k();){i=o.c
i=i>=0?new A.v(l+i,m.gn()):A.r(A.F())
e=A.O(f.$2(i.a+1,2))
d=A.b([],a6)
for(i=new A.aD(A.c6(i.b.b)),i=new A.aA(i,i.gm(0),j);i.k();){c=i.d
d.push(f.$2(c==null?k.a(c):c,4))}a5.push("<"+e+"> <"+B.a.cW(d)+">")}b=new A.bd(a2)
for(o=a2,a=0;m=a5.length,a<m;a=a0){a0=a+100
a1=B.a.ah(a5,a,Math.min(a0,m))
o=""+a1.length+" beginbfchar\n"+B.a.ao(a1,"\n")+"\nendbfchar\n"
o=b.a+=o}b.a=o+"endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n"
a5=B.n.ad(b.C(0))
a6=A.b([],a6)
for(o=a8.length,m=a7.d,h=0;h<a8.length;a8.length===o||(0,A.y)(a8),++h){l=A.O(Math.max(1,B.c.au(a8[h].c/m*1000)))
a6.push(l+" 0 0 "+q+" "+l+" "+p+" d1")}return new A.h_(g,a5,a6)},
y8(a,b){var s,r=!1
if(b.a==="BDC"){s=b.b
if(s.length>1){r=B.a.gD(s)
r=B.k.ae(A.a5(a.a,r.b,r.c))==="/EditedLine"}}return r},
u9(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0={}
a0.a=null
s=a1.a
r=a1.b
a0.a=r
q=t.S
p=A.u(q,t.L)
o=A.u(q,t.y)
for(q=A.Y(r,0,t.bJ),n=J.t(q.a),m=q.b,q=new A.z(n,m,A.h(q).i("z<1>")),l=s.a,k=t.t;q.k();){j=q.c
j=j>=0?new A.v(m+j,n.gn()):A.r(A.F())
i=j.a
for(j=j.b.gck(),h=j.$ti,j=new A.aA(j,j.gm(0),h.i("aA<a0.E>")),h=h.i("a0.E");j.k();){g=j.d
if(g==null)g=h.a(g)
f=o.h(0,g)
if(f==null){f=s.gb7()
if(g>>>0!==g||g>=f.length)return A.a(f,g)
f=f[g]
e=!1
if(f.a==="BDC"){f=f.b
if(f.length>1){f=B.a.gD(f)
f=B.k.ae(A.a5(l,f.b,f.c))==="/EditedLine"}else f=e}else f=e
o.l(0,g,f)}if(f){f=p.h(0,g)
if(f==null){f=A.b([],k)
p.l(0,g,f)
g=f}else g=f
J.aU(g,i)}}}q=A.b([],t.gC)
for(n=new A.ay(p,p.$ti.i("ay<1,2>")).gq(0);n.k();){m=n.d
d=m.a
c=m.b
m=J.a7(c)
if(!B.a.h(a0.a,m.gD(c)).b&&m.aw(c,1).Z(0,new A.ua(a0))){m=s.gb7()
if(!(d>=0&&d<m.length))return A.a(m,d)
b=A.Bn(s,B.a.gG(m[d].b))
if(b!=null){a=A.Bk(s,d)
if(a!=null){if(!(d<m.length))return A.a(m,d)
q.push(new A.h9([a,c,b,d,m[d].c]))}}}}return q},
Bk(a,b){var s,r,q,p,o,n,m,l=null
for(s=a.gb7(),s=A.aG(s,b+1,l,A.E(s).c),r=s.$ti,s=new A.aA(s,s.gm(0),r.i("aA<a0.E>")),r=r.i("a0.E"),q=0,p=!1;s.k();){o=s.d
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
Bn(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
if(a0.a!==B.bk)return b
s=A.u(t.N,t.A)
for(r=a0.d,q=a.a,p=0;o=p+1,n=r.length,o<n;p+=2){if(!(p<n))return A.a(r,p)
n=r[p]
n=B.k.ae(A.a5(q,n.b,n.c))
if(!(o<r.length))return A.a(r,o)
s.l(0,n,r[o])}m=new A.oq(s,a)
l=new A.op(s,a)
k=m.$1("/Text")
j=m.$1("/Box")
i=m.$1("/Look")
h=l.$1("/Baseline")
g=l.$1("/Size")
f=l.$1("/Color")
s=J.x(k)
e=!1
if(s.gm(k)!==0)if(s.Z(k,new A.om())){s=J.x(j)
if(s.gm(j)===4)if(s.Z(j,new A.on()))if(s.h(j,2)>0)if(s.h(j,3)>0)if(h>-2)if(h<2)if(g>0)if(g<1000)if(f>=0)if(f<=4294967295){s=J.x(i)
s=s.gm(i)===5&&s.h(i,0)>=0&&s.h(i,0)<3}else s=e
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
for(r=k.length,d=0;d<k.length;k.length===r||(0,A.y)(k),++d)s.push(B.c.B(k[d]))
c=A.bI(s,0,b)
if(c!==A.q3(c))return b
return new A.oo(c,j,h,new A.or(),g,f,i,A.CF(m.$1("/Runs"),c.length))},
CF(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
if(B.b.ag(a.length,5)!==0)return B.a9
s=A.b([],t.bo)
for(r=t.hf,q=0,p=0;p<a.length;p=o){o=p+5
n=B.a.ah(a,p,o)
m=n.length
l=m===5
k=f
j=f
i=f
h=f
if(l){if(0>=m)return A.a(n,0)
g=n[0]
if(1>=m)return A.a(n,1)
k=n[1]
if(2>=m)return A.a(n,2)
j=n[2]
if(3>=m)return A.a(n,3)
i=n[3]
if(4>=m)return A.a(n,4)
h=n[4]}else g=f
if(!l)throw A.f(A.K("Pattern matching error"))
if(typeof g!=="number")return g.h9()
m=!1
if(g>=q){if(typeof k!=="number")return k.ak()
if(k>g)if(k<=b){if(typeof j!=="number")return j.h9()
m=j>=0&&j<=4294967295}}if(!m)return B.a9
m=B.c.B(g)
if(g!==m||k!==J.cH(k))return B.a9
q=J.cH(k)
B.a.p(s,A.b([m,q,J.cH(j),i===1,h===1],r))}return s},
bk:function bk(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
_.z=k
_.Q=l},
l3:function l3(){},
u8:function u8(){},
u6:function u6(){},
u7:function u7(){},
nQ:function nQ(){},
nR:function nR(){},
oz:function oz(a){this.a=a},
ox:function ox(){},
oy:function oy(){},
ua:function ua(a){this.a=a},
oq:function oq(a,b){this.a=a
this.b=b},
op:function op(a,b){this.a=a
this.b=b},
om:function om(){},
on:function on(){},
or:function or(){},
oo:function oo(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
yv(a){return v.mangledGlobalNames[a]},
Dv(a){var s=A.y2(a.e9(a.gm(0)).h4(),1)
return s},
y2(a,b){var s=A.AR(a,b)
return s},
AR(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
Dw(a,b){var s,r,q,p=a.length
if(p>=32)return A.Bd(a,b)
b^=4294967295
for(s=p,r=0;s>=8;){q=r+1
if(!(r<p))return A.a(a,r)
b=B.A[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.A[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.A[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.A[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.A[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.A[(b^a[q])&255]^b>>>8
q=r+1
if(!(r<p))return A.a(a,r)
b=B.A[(b^a[r])&255]^b>>>8
r=q+1
if(!(q<p))return A.a(a,q)
b=B.A[(b^a[q])&255]^b>>>8
s-=8}if(s>0)do{q=r+1
if(!(r<p))return A.a(a,r)
b=B.A[(b^a[r])&255]^b>>>8
if(--s,s>0){r=q
continue}else break}while(!0)
return(b^4294967295)>>>0},
B1(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
Bd(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.xL
if(c7==null)c7=$.xL=A.B1(B.A)
s=c8.length
r=J.vB(B.f.gK(c8),c8.byteOffset,s)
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
bZ(a,b,c){var s,r,q,p,o,n=b.gm(b),m=b.gR(),l=a.gX(),k=l==null?null:l.gR()
if(k==null)k=a.gR()
s=a.gm(a)
if(n===1){r=a.gm(a)>2?a.gab():a.h(0,0)
b.l(0,0,A.eC(!B.bu.v(0,k)?B.c.bm(r):r,k,m))}else if(n===2){r=s>2?a.gab():a.h(0,0)
b.l(0,0,A.eC(!B.bu.v(0,k)?B.c.bm(r):r,k,m))
b.l(0,1,A.eC(s===2?a.h(0,1):a.gH(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.l(0,q,A.eC(a.h(0,q),k,m))
else if(s===2){p=A.eC(a.h(0,0),k,m)
if(n===3){b.l(0,0,p)
b.l(0,1,p)
b.l(0,2,p)}else{c=A.eC(a.h(0,1),k,m)
b.l(0,0,p)
b.l(0,1,p)
b.l(0,2,p)
b.l(0,3,c)}}else{for(q=0;q<s;++q)b.l(0,q,A.eC(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.l(0,q,q===3?c:o)}return b},
c_(a,b,c,d){var s,r=null,q=a.gX(),p=q==null?r:q.gR()
if(p==null)p=a.gR()
if(c==null)c=a.gR()
d=a.gm(a)
if(c===p&&d===a.gm(a)){q=a.ac()
return q}switch(c.a){case 3:s=new A.f_(new Uint8Array(d))
return A.bZ(a,s,0)
case 0:return A.bZ(a,new A.eV(d,0),0)
case 1:return A.bZ(a,new A.eX(d,0),0)
case 2:q=d<3?1:2
s=new A.eZ(d,new Uint8Array(q))
return A.bZ(a,s,0)
case 4:s=new A.eW(new Uint16Array(d))
return A.bZ(a,s,0)
case 5:s=new A.eY(new Uint32Array(d))
return A.bZ(a,s,0)
case 6:s=new A.eU(new Int8Array(d))
return A.bZ(a,s,0)
case 7:s=new A.eS(new Int16Array(d))
return A.bZ(a,s,0)
case 8:s=new A.eT(new Int32Array(d))
return A.bZ(a,s,0)
case 9:s=new A.eP(new Uint16Array(d))
return A.bZ(a,s,0)
case 10:s=new A.eQ(new Float32Array(d))
return A.bZ(a,s,0)
case 11:s=new A.eR(new Float64Array(d))
return A.bZ(a,s,0)}},
aw(a){return a.gm(a)<3?a.gM():0.299*a.gM()+0.587*a.gU()+0.114*a.gS()},
cM(a){var s,r,q,p=$.vz()
p.$flags&2&&A.l(p)
p[0]=a
p=$.yX()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.aK==null)A.b2()
r=s>>>23&511
p=$.vU.c8()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.zw(s)},
zw(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.b.c_(o+(B.b.a6(1,s-1)-1)+(B.b.bg(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
b2(){var s,r,q,p,o,n=$.aK
if(n!=null)return n
s=new Uint32Array(65536)
$.aK=J.z5(B.w.gK(s),0,null)
n=new Uint16Array(512)
$.vU.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.zx(r)
n=$.aK
n.toString
return n},
zx(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
E2(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
if(!B.eb.v(0,b4))A.rK()
try{s=null
switch(b4){case"inspect":s=A.DG(b3,A.cl(b5.h(0,b0)))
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
J.aU(r,new A.b7(i.a(e),A.ev(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.t(l.a(n))
j=t.q
while(n.k()){o=n.gn()
i=o
i.toString
a3=J.vE(l.a(i),j)
i=a3.a
g=J.x(i)
e=g.gm(i)===3
a4=a9
a5=a9
if(e){c=a3.$ti.y[1]
q=c.a(g.h(i,0))
a4=c.a(g.h(i,1))
a5=c.a(g.h(i,2))
a5=a5}else q=a9
if(!e)A.r(A.K(b2))
J.aU(p,new A.ed(J.cH(q),J.cH(a4),J.cH(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.D8(b3,r,p,A.be(n))
break
case"copyForPrinter":s=A.Di(b3,A.cl(b5.h(0,b0)))
break
case"pictureToPdf":r=A.uy(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.al(p)
n=b5.h(0,"height")
n.toString
A.al(n)
l=A.iX(b5.h(0,"pageWidth"))
if(l==null)l=a9
j=A.iX(b5.h(0,"pageHeight"))
s=A.DW(r,n,j==null?a9:j,l,p)
break
case"readFields":s=A.DZ(b3,A.cl(b5.h(0,b0)))
break
case"fill":r=A.cl(b5.h(0,b0))
n=A.b([],t.o4)
p=b5.h(0,"values")
p.toString
l=t.j
p=J.t(l.a(p))
while(p.k()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.x(j)
g=i.gm(j)===3
a6=a9
a7=a9
if(g){b=i.h(j,0)
a6=i.h(j,1)
a7=i.h(j,2)}else b=a9
if(!g)A.r(A.K(b2))
b.toString
J.aU(n,new A.f7(A.am(b),A.ev(a6),A.x1(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.Dr(b3,r,n,A.A9(p,l.a(j)))
break
case"lockAnswers":s=A.DL(b3,A.cl(b5.h(0,b0)))
break
case"readComments":s=A.DX(b3,A.cl(b5.h(0,b0)))
break
case"changeComments":r=A.cl(b5.h(0,b0))
l=A.b([],t.hd)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.t(n.a(p))
i=t.f
while(p.k()){k=p.gn()
g=k
g.toString
J.aU(l,i.a(g))}p=b5.h(0,"texts")
p.toString
g=t.N
p=i.a(p).dV(0,g,g)
i=b5.h(0,"removed")
i.toString
j=A.aX(J.vE(n.a(i),g),g)
s=A.Dc(b3,r,l,j,p)
break
case"shrink":r=A.cl(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.E6(b3,r,A.am(p))
break
case"crop":r=A.cl(b5.h(0,b0))
i=A.u(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.t(n.a(p))
l=t.u
while(p.k()){h=p.gn()
j=h
j.toString
j=J.a_(n.a(j),0)
j.toString
j=B.c.B(A.al(j))
g=A.b([],l)
e=J.a_(h,1)
e.toString
e=J.t(n.a(e))
while(e.k()){f=e.gn()
c=f
c.toString
J.aU(g,A.al(c))}J.cG(i,j,g)}s=A.Dk(b3,r,i)
break
case"readPageItems":r=A.vm(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.DY(b3,r,B.c.B(A.al(p)))
break
case"editPages":r=A.vm(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.t(t.j.a(p))
while(p.k()){d=p.gn()
J.aU(e,A.zT(d))}s=A.Dp(b3,r,e)
break
case"drawWithout":r=A.vm(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.B(A.al(p))
c=A.S(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.t(l.a(n))
while(n.k()){b=n.gn()
j=b
j.toString
J.aU(c,B.c.B(A.al(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.t(l.a(n))
while(n.k()){a0=n.gn()
l=a0
l.toString
J.aU(a,A.al(l))}n=b5.h(0,"scale")
n.toString
n=A.Do(b3,r,p,c,a,A.al(n))
s=A.ac(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.cl(b5.h(0,b0))
p=A.ev(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.E5(b3,r,p,A.be(n))
break
default:r=A.dd(b4,"method",a9)
s=A.r(r)}a1=s
s=A.ac(["value",a1],t.N,t.X)
return s}catch(a8){s=A.ax(a8)
if(s instanceof A.P){a2=s
s=a2
return A.ac(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else if(s instanceof A.hL)return A.ac(["isFileGone",!0],t.N,t.X)
else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.us.prototype={}
J.i_.prototype={
V(a,b){return a===b},
gI(a){return A.fw(a)},
C(a){return"Instance of '"+A.il(a)+"'"},
gaq(a){return A.cE(A.uX(this))}}
J.i1.prototype={
C(a){return String(a)},
gI(a){return a?519018:218159},
gaq(a){return A.cE(t.y)},
$iad:1,
$ik:1}
J.fe.prototype={
V(a,b){return null==b},
C(a){return"null"},
gI(a){return 0},
$iad:1,
$iaF:1}
J.fg.prototype={$iar:1}
J.cT.prototype={
gI(a){return 0},
C(a){return String(a)}}
J.ij.prototype={}
J.ct.prototype={}
J.ck.prototype={
C(a){var s=a[$.yB()]
if(s==null)s=a[$.j9()]
if(s==null)return this.hj(a)
return"JavaScript function for "+J.cI(s)},
$ich:1}
J.e9.prototype={
gI(a){return 0},
C(a){return String(a)}}
J.ea.prototype={
gI(a){return 0},
C(a){return String(a)}}
J.B.prototype={
cL(a,b){return new A.cc(a,A.E(a).i("@<1>").O(b).i("cc<1,2>"))},
p(a,b){A.E(a).c.a(b)
a.$flags&1&&A.l(a,29)
a.push(b)},
jN(a,b){a.$flags&1&&A.l(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.kc(b,null))
return a.splice(b,1)[0]},
e1(a,b,c){A.E(a).c.a(c)
a.$flags&1&&A.l(a,"insert",2)
if(b<0||b>a.length)throw A.f(A.kc(b,null))
a.splice(b,0,c)},
bs(a,b,c){var s,r,q
A.E(a).i("e<1>").a(c)
a.$flags&2&&A.l(a,"setAll")
A.wv(b,0,a.length,"index")
for(s=J.t(c);s.k();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
af(a,b){var s
a.$flags&1&&A.l(a,"remove",1)
for(s=0;s<a.length;++s)if(J.D(a[s],b)){a.splice(s,1)
return!0}return!1},
bJ(a,b){A.E(a).i("k(1)").a(b)
a.$flags&1&&A.l(a,16)
this.f5(a,b,!0)},
f5(a,b,c){var s,r,q,p,o
A.E(a).i("k(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.f(A.ae(a))}o=s.length
if(o===r)return
this.sm(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
br(a,b){var s=A.E(a)
return new A.N(a,s.i("k(1)").a(b),s.i("N<1>"))},
cM(a,b,c){var s=A.E(a)
return new A.bu(a,s.O(c).i("e<1>(2)").a(b),s.i("@<1>").O(c).i("bu<1,2>"))},
A(a,b){var s
A.E(a).i("e<1>").a(b)
a.$flags&1&&A.l(a,"addAll",2)
if(Array.isArray(b)){this.hu(a,b)
return}for(s=J.t(b);s.k();)a.push(s.gn())},
hu(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.ae(a))
for(r=0;r<s;++r)a.push(b[r])},
bP(a){a.$flags&1&&A.l(a,"clear","clear")
a.length=0},
a5(a,b){var s,r
A.E(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.f(A.ae(a))}},
aQ(a,b,c){var s=A.E(a)
return new A.T(a,s.O(c).i("1(2)").a(b),s.i("@<1>").O(c).i("T<1,2>"))},
ao(a,b){var s,r=A.aY(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.l(r,s,A.O(a[s]))
return r.join(b)},
cW(a){return this.ao(a,"")},
d0(a,b){return A.aG(a,0,A.eA(b,"count",t.S),A.E(a).c)},
aw(a,b){return A.aG(a,b,null,A.E(a).c)},
W(a,b){var s,r,q
A.E(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.f(A.F())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.f(A.ae(a))}return r},
bI(a,b,c,d){var s,r,q
d.a(b)
A.E(a).O(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.f(A.ae(a))}return r},
a7(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ah(a,b,c){if(b<0||b>a.length)throw A.f(A.au(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.f(A.au(c,b,a.length,"end",null))
if(b===c)return A.b([],A.E(a))
return A.b(a.slice(b,c),A.E(a))},
cr(a,b){return this.ah(a,b,null)},
bL(a,b,c){A.bi(b,c,a.length)
return A.aG(a,b,c,A.E(a).c)},
gD(a){if(a.length>0)return a[0]
throw A.f(A.F())},
gG(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.F())},
gd6(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.F())
throw A.f(A.zy())},
al(a,b,c,d,e){var s,r,q,p
A.E(a).i("e<1>").a(d)
a.$flags&2&&A.l(a,5)
A.bi(b,c,a.length)
s=c-b
if(s===0)return
A.aH(e,"skipCount")
r=A.h(d)
r=A.e2(J.dZ(d.a,e),r.c,r.y[1])
r=A.w(r,A.h(r).i("e.E"))
r.$flags=1
q=r
if(s>q.length)throw A.f(A.vX())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
aG(a,b,c,d){var s,r,q=A.E(a)
q.i("1?").a(d)
a.$flags&2&&A.l(a,"fillRange")
A.bi(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
J(a,b){var s,r
A.E(a).i("k(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.ae(a))}return!1},
Z(a,b){var s,r
A.E(a).i("k(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.ae(a))}return!0},
gh1(a){return new A.b0(a,A.E(a).i("b0<1>"))},
a1(a,b){var s,r,q,p,o,n=A.E(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.l(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.BJ()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.ak()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.eB(b,2))
if(p>0)this.it(a,p)},
aH(a){return this.a1(a,null)},
it(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
ai(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.D(a[s],b))return s}return-1},
v(a,b){var s
for(s=0;s<a.length;++s)if(J.D(a[s],b))return!0
return!1},
gL(a){return a.length===0},
ga3(a){return a.length!==0},
C(a){return A.ur(a,"[","]")},
gq(a){return new J.de(a,a.length,A.E(a).i("de<1>"))},
gI(a){return A.fw(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.l(a,"set length","change the length of")
if(b<0)throw A.f(A.au(b,0,null,"newLength",null))
if(b>a.length)A.E(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.f(A.j1(a,b))
return a[b]},
l(a,b,c){A.E(a).c.a(c)
a.$flags&2&&A.l(a)
if(!(b>=0&&b<a.length))throw A.f(A.j1(a,b))
a[b]=c},
jq(a,b,c){var s
A.E(a).i("k(1)").a(b)
if(c>=a.length)return-1
if(c<0)c=0
for(s=c;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
fV(a,b,c){var s
A.E(a).i("k(1)").a(b)
if(c==null)c=a.length-1
if(c<0)return-1
for(s=c;s>=0;--s){if(!(s<a.length))return A.a(a,s)
if(b.$1(a[s]))return s}return-1},
fU(a,b){return this.fV(a,b,null)},
sD(a,b){var s
A.E(a).c.a(b)
s=a.length
if(s===0)throw A.f(A.F())
a.$flags&2&&A.l(a)
if(0>=s)return A.a(a,0)
a[0]=b},
sG(a,b){var s,r
A.E(a).c.a(b)
s=a.length
if(s===0)throw A.f(A.F())
r=s-1
a.$flags&2&&A.l(a)
if(!(r>=0))return A.a(a,r)
a[r]=b},
$iaW:1,
$iJ:1,
$ie:1,
$ii:1}
J.i0.prototype={
jZ(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.il(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.jM.prototype={}
J.de.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.y(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iH:1}
J.dj.prototype={
a9(a,b){var s
A.al(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcV(b)
if(this.gcV(a)===s)return 0
if(this.gcV(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcV(a){return a===0?1/a<0:a<0},
B(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.f(A.aM(""+a+".toInt()"))},
aX(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.f(A.aM(""+a+".ceil()"))},
bm(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.f(A.aM(""+a+".floor()"))},
au(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.aM(""+a+".round()"))},
jP(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
a_(a,b,c){if(this.a9(b,c)>0)throw A.f(A.d8(b))
if(this.a9(a,b)<0)return b
if(this.a9(a,c)>0)return c
return a},
aE(a,b){var s
if(b>20)throw A.f(A.au(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcV(a))return"-"+s
return s},
h3(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.f(A.au(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.r(A.aM("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.h.a2("0",o)},
C(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gI(a){var s,r,q,p,o=a|0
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
dd(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.fd(a,b)},
a4(a,b){return(a|0)===a?a/b|0:this.fd(a,b)},
fd(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.aM("Result of truncating division is "+A.O(s)+": "+A.O(a)+" ~/ "+b))},
a6(a,b){if(b<0)throw A.f(A.d8(b))
return b>31?0:a<<b>>>0},
bG(a,b){return b>31?0:a<<b>>>0},
c_(a,b){var s
if(b<0)throw A.f(A.d8(b))
if(a>0)s=this.bH(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
E(a,b){var s
if(a>0)s=this.bH(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bg(a,b){if(0>b)throw A.f(A.d8(b))
return this.bH(a,b)},
bH(a,b){return b>31?0:a>>>b},
gaq(a){return A.cE(t.q)},
$ibr:1,
$id:1,
$iG:1}
J.e8.prototype={
hd(a){return-a},
gfA(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a4(q,4294967296)
s+=32}return s-Math.clz32(q)},
gaq(a){return A.cE(t.S)},
$iad:1,
$ic:1}
J.ff.prototype={
gaq(a){return A.cE(t.i)},
$iad:1}
J.cR.prototype={
dT(a,b,c){var s=b.length
if(c>s)throw A.f(A.au(c,0,s,null,null))
return new A.iP(b,a,c)},
cF(a,b){return this.dT(a,b,0)},
fI(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.az(a,r-s)},
h0(a,b,c){A.wv(0,0,a.length,"startIndex")
return A.Ec(a,b,c,0)},
eh(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.dk){s=b.e
s=!(s==null?b.e=b.hG():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.hR(a,b)}},
hR(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.ue(b,a),s=s.gq(s),r=0,q=1;s.k();){p=s.gn()
o=p.gd7()
n=p.gbQ()
q=n-o
if(q===0&&r===o)continue
B.a.p(m,this.be(a,r,o))
r=n}if(r<a.length||q>0)B.a.p(m,this.az(a,r))
return m},
cq(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
be(a,b,c){return a.substring(b,A.bi(b,c,a.length))},
az(a,b){return this.be(a,b,null)},
cl(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.w_(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.zD(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
jY(a){var s=a.trimStart(),r=s.length
if(r===0)return s
if(0>=r)return A.a(s,0)
if(s.charCodeAt(0)!==133)return s
return s.substring(J.w_(s,1))},
a2(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.bI)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
bV(a,b,c){var s=b-a.length
if(s<=0)return a
return this.a2(c,s)+a},
bS(a,b,c){var s
if(c<0||c>a.length)throw A.f(A.au(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
ai(a,b){return this.bS(a,b,0)},
jB(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
v(a,b){return A.E7(a,b,0)},
a9(a,b){var s
A.am(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
C(a){return a},
gI(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gaq(a){return A.cE(t.N)},
gm(a){return a.length},
h(a,b){if(b>=a.length)throw A.f(A.j1(a,b))
return a[b]},
$iaW:1,
$iad:1,
$ibr:1,
$ik3:1,
$in:1}
A.dI.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.x(b)
r=s.gm(b)
if(r===0)return
q=l.a+r
if(l.b.length<q)l.eJ(q)
if(t.p.b(b))B.f.aD(l.b,l.a,q,b)
else for(p=0;p<r;++p){o=l.b
n=l.a+p
m=s.h(b,p)
o.$flags&2&&A.l(o)
if(!(n>=0&&n<o.length))return A.a(o,n)
o[n]=m}l.a=q},
iR(a){var s=this,r=s.b,q=s.a
if(r.length===q)s.eJ(q)
r=s.b
q=s.a
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=a
s.a=q+1},
eJ(a){var s,r,q,p=a*2
if(p<1024)p=1024
else{s=p-1
s|=B.b.E(s,1)
s|=s>>>2
s|=s>>>4
s|=s>>>8
p=((s|s>>>16)>>>0)+1}r=new Uint8Array(p)
q=this.b
B.f.aD(r,0,q.length,q)
this.b=r},
bo(){var s,r=this
if(r.a===0)return $.dY()
s=J.bP(B.f.gK(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dY()
return s},
gm(a){return this.a},
$iuo:1}
A.d1.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.Q(b))
B.a.p(this.b,s)
this.a=this.a+s.length},
bo(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dY()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.bP(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.y)(s),++o,p=m){n=s[o]
m=p+n.length
B.f.aD(q,p,m,n)}l.a=0
B.a.bP(s)
return q},
gm(a){return this.a},
$iuo:1}
A.cu.prototype={
gq(a){return new A.eN(J.t(this.gb0()),A.h(this).i("eN<1,2>"))},
gm(a){return J.a8(this.gb0())},
gL(a){return J.eH(this.gb0())},
ga3(a){return J.eI(this.gb0())},
aw(a,b){var s=A.h(this)
return A.e2(J.dZ(this.gb0(),b),s.c,s.y[1])},
a7(a,b){return A.h(this).y[1].a(J.jd(this.gb0(),b))},
gD(a){return A.h(this).y[1].a(J.dc(this.gb0()))},
gG(a){return A.h(this).y[1].a(J.uj(this.gb0()))},
v(a,b){return J.ug(this.gb0(),b)},
C(a){return J.cI(this.gb0())}}
A.eN.prototype={
k(){return this.a.k()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iH:1}
A.df.prototype={
gb0(){return this.a}}
A.fJ.prototype={$iJ:1}
A.fI.prototype={
h(a,b){return this.$ti.y[1].a(J.a_(this.a,b))},
l(a,b,c){var s=this.$ti
J.cG(this.a,b,s.c.a(s.y[1].a(c)))},
sm(a,b){J.zb(this.a,b)},
p(a,b){var s=this.$ti
J.aU(this.a,s.c.a(s.y[1].a(b)))},
a1(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.lt(this,b)
J.vK(this.a,s)},
bL(a,b,c){var s=this.$ti
return A.e2(J.za(this.a,b,c),s.c,s.y[1])},
al(a,b,c,d,e){var s=this.$ti
J.zc(this.a,b,c,A.e2(s.i("e<2>").a(d),s.y[1],s.c),e)},
aD(a,b,c,d){return this.al(0,b,c,d,0)},
$iJ:1,
$ii:1}
A.lt.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.cc.prototype={
cL(a,b){return new A.cc(this.a,this.$ti.i("@<1>").O(b).i("cc<1,2>"))},
gb0(){return this.a}}
A.c1.prototype={
dV(a,b,c){return new A.c1(this.a,this.$ti.i("@<1,2>").O(b).O(c).i("c1<1,2,3,4>"))},
u(a){return this.a.u(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
l(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.l(0,s.c.a(b),s.y[1].a(c))},
A(a,b){var s=this.$ti
this.a.A(0,new A.c1(s.i("A<3,4>").a(b),s.i("c1<3,4,1,2>")))},
af(a,b){return this.$ti.i("4?").a(this.a.af(0,b))},
a5(a,b){this.a.a5(0,new A.jl(this,this.$ti.i("~(3,4)").a(b)))},
gaa(){var s=this.$ti
return A.e2(this.a.gaa(),s.c,s.y[2])},
gaB(){var s=this.$ti
return A.e2(this.a.gaB(),s.y[1],s.y[3])},
gm(a){var s=this.a
return s.gm(s)},
gL(a){var s=this.a
return s.gL(s)},
ga3(a){var s=this.a
return s.ga3(s)},
gaN(){var s=this.a.gaN(),r=this.$ti.i("a6<3,4>"),q=A.h(s)
return A.ia(s,q.O(r).i("1(e.E)").a(new A.jk(this)),q.i("e.E"),r)}}
A.jl.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.jk.prototype={
$1(a){var s=this.a.$ti
s.i("a6<1,2>").a(a)
return new A.a6(s.y[2].a(a.a),s.y[3].a(a.b),s.i("a6<3,4>"))},
$S(){return this.a.$ti.i("a6<3,4>(a6<1,2>)")}}
A.cS.prototype={
C(a){return"LateInitializationError: "+this.a}}
A.aD.prototype={
gm(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.kf.prototype={}
A.J.prototype={}
A.a0.prototype={
gq(a){var s=this
return new A.aA(s,s.gm(s),A.h(s).i("aA<a0.E>"))},
gL(a){return this.gm(this)===0},
gD(a){if(this.gm(this)===0)throw A.f(A.F())
return this.a7(0,0)},
gG(a){var s=this
if(s.gm(s)===0)throw A.f(A.F())
return s.a7(0,s.gm(s)-1)},
v(a,b){var s,r=this,q=r.gm(r)
for(s=0;s<q;++s){if(J.D(r.a7(0,s),b))return!0
if(q!==r.gm(r))throw A.f(A.ae(r))}return!1},
Z(a,b){var s,r,q=this
A.h(q).i("k(a0.E)").a(b)
s=q.gm(q)
for(r=0;r<s;++r){if(!b.$1(q.a7(0,r)))return!1
if(s!==q.gm(q))throw A.f(A.ae(q))}return!0},
J(a,b){var s,r,q=this
A.h(q).i("k(a0.E)").a(b)
s=q.gm(q)
for(r=0;r<s;++r){if(b.$1(q.a7(0,r)))return!0
if(s!==q.gm(q))throw A.f(A.ae(q))}return!1},
ao(a,b){var s,r,q,p=this,o=p.gm(p)
if(b.length!==0){if(o===0)return""
s=A.O(p.a7(0,0))
if(o!==p.gm(p))throw A.f(A.ae(p))
for(r=s,q=1;q<o;++q){r=r+b+A.O(p.a7(0,q))
if(o!==p.gm(p))throw A.f(A.ae(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.O(p.a7(0,q))
if(o!==p.gm(p))throw A.f(A.ae(p))}return r.charCodeAt(0)==0?r:r}},
br(a,b){return this.dc(0,A.h(this).i("k(a0.E)").a(b))},
aQ(a,b,c){var s=A.h(this)
return new A.T(this,s.O(c).i("1(a0.E)").a(b),s.i("@<a0.E>").O(c).i("T<1,2>"))},
W(a,b){var s,r,q,p=this
A.h(p).i("a0.E(a0.E,a0.E)").a(b)
s=p.gm(p)
if(s===0)throw A.f(A.F())
r=p.a7(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.a7(0,q))
if(s!==p.gm(p))throw A.f(A.ae(p))}return r},
aw(a,b){return A.aG(this,b,null,A.h(this).i("a0.E"))},
ba(a,b){var s=A.w(this,A.h(this).i("a0.E"))
return s},
bK(a){return this.ba(0,!0)}}
A.bA.prototype={
ct(a,b,c,d){var s,r=this.b
A.aH(r,"start")
s=this.c
if(s!=null){A.aH(s,"end")
if(r>s)throw A.f(A.au(r,0,s,"start",null))}},
ghW(){var s=J.a8(this.a),r=this.c
if(r==null||r>s)return s
return r},
giF(){var s=J.a8(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.a8(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a7(a,b){var s=this,r=s.giF()+b
if(b<0||r>=s.ghW())throw A.f(A.hW(b,s.gm(0),s,null,"index"))
return J.jd(s.a,r)},
aw(a,b){var s,r,q=this
A.aH(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.cf(q.$ti.i("cf<1>"))
return A.aG(q.a,s,r,q.$ti.c)},
d0(a,b){var s,r,q,p=this
A.aH(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.aG(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.aG(p.a,r,q,p.$ti.c)}},
ba(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.x(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.jL(0,n):J.vY(0,n)}r=A.aY(s,m.a7(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.l(r,q,m.a7(n,o+q))
if(m.gm(n)<l)throw A.f(A.ae(p))}return r},
bK(a){return this.ba(0,!0)}}
A.aA.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=J.x(q),o=p.gm(q)
if(r.b!==o)throw A.f(A.ae(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a7(q,s);++r.c
return!0},
$iH:1}
A.bR.prototype={
gq(a){var s=this.a
return new A.dm(s.gq(s),this.b,A.h(this).i("dm<1,2>"))},
gm(a){var s=this.a
return s.gm(s)},
gL(a){var s=this.a
return s.gL(s)},
gD(a){var s=this.a
return this.b.$1(s.gD(s))},
gG(a){var s=this.a
return this.b.$1(s.gG(s))},
a7(a,b){var s=this.a
return this.b.$1(s.a7(s,b))}}
A.ce.prototype={$iJ:1}
A.dm.prototype={
k(){var s=this,r=s.b
if(r.k()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iH:1}
A.T.prototype={
gm(a){return J.a8(this.a)},
a7(a,b){return this.b.$1(J.jd(this.a,b))}}
A.N.prototype={
gq(a){return new A.bV(J.t(this.a),this.b,this.$ti.i("bV<1>"))},
aQ(a,b,c){var s=this.$ti
return new A.bR(this,s.O(c).i("1(2)").a(b),s.i("@<1>").O(c).i("bR<1,2>"))}}
A.bV.prototype={
k(){var s,r
for(s=this.a,r=this.b;s.k();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iH:1}
A.bu.prototype={
gq(a){return new A.f6(J.t(this.a),this.b,B.aK,this.$ti.i("f6<1,2>"))}}
A.f6.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
k(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.k();){q.d=null
if(s.k()){q.c=null
p=J.t(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iH:1}
A.dF.prototype={
gq(a){var s=this.a
return new A.fE(s.gq(s),this.b,A.h(this).i("fE<1>"))}}
A.f2.prototype={
gm(a){var s=this.a,r=s.gm(s)
s=this.b
if(r>s)return s
return r},
$iJ:1}
A.fE.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iH:1}
A.dG.prototype={
gq(a){return new A.dH(J.t(this.a),this.b,this.$ti.i("dH<1>"))}}
A.dH.prototype={
k(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.k()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iH:1}
A.cp.prototype={
aw(a,b){A.e0(b,"count",t.S)
A.aH(b,"count")
return new A.cp(this.a,this.b+b,A.h(this).i("cp<1>"))},
gq(a){var s=this.a
return new A.fB(s.gq(s),this.b,A.h(this).i("fB<1>"))}}
A.e6.prototype={
gm(a){var s=this.a,r=s.gm(s)-this.b
if(r>=0)return r
return 0},
aw(a,b){A.e0(b,"count",t.S)
A.aH(b,"count")
return new A.e6(this.a,this.b+b,this.$ti)},
$iJ:1}
A.fB.prototype={
k(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.k()
this.b=0
return s.k()},
gn(){return this.a.gn()},
$iH:1}
A.cf.prototype={
gq(a){return B.aK},
gL(a){return!0},
gm(a){return 0},
gD(a){throw A.f(A.F())},
gG(a){throw A.f(A.F())},
a7(a,b){throw A.f(A.au(b,0,0,"index",null))},
v(a,b){return!1},
Z(a,b){this.$ti.i("k(1)").a(b)
return!0},
J(a,b){this.$ti.i("k(1)").a(b)
return!1},
br(a,b){this.$ti.i("k(1)").a(b)
return this},
aQ(a,b,c){this.$ti.O(c).i("1(2)").a(b)
return new A.cf(c.i("cf<0>"))},
aw(a,b){A.aH(b,"count")
return this},
ba(a,b){var s=J.jL(0,this.$ti.c)
return s},
bK(a){return this.ba(0,!0)}}
A.f3.prototype={
k(){return!1},
gn(){throw A.f(A.F())},
$iH:1}
A.di.prototype={
gm(a){return J.a8(this.a)},
gL(a){return J.eH(this.a)},
ga3(a){return J.eI(this.a)},
gD(a){return new A.v(this.b,J.dc(this.a))},
a7(a,b){return new A.v(b+this.b,J.jd(this.a,b))},
v(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.d6(s)){A.m(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.aF()
n=J.dZ(this.a,p-this.b)
q=n.gq(n)
return q.k()&&J.D(q.gn(),o)}return!1},
aw(a,b){A.e0(b,"count",t.S)
A.aH(b,"count")
return new A.di(J.dZ(this.a,b),b+this.b,A.h(this).i("di<1>"))},
gq(a){return new A.z(J.t(this.a),this.b,A.h(this).i("z<1>"))}}
A.e5.prototype={
gG(a){var s,r=this.a,q=J.x(r),p=q.gm(r)
if(p<=0)throw A.f(A.F())
s=q.gG(r)
if(p!==q.gm(r))throw A.f(A.ae(this))
return new A.v(p-1+this.b,s)},
v(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.d6(s)){A.m(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.aF()
q=o-this.b
m=this.a
p=J.x(m)
return q<p.gm(m)&&J.D(p.a7(m,q),n)}return!1},
aw(a,b){A.e0(b,"count",t.S)
A.aH(b,"count")
return new A.e5(J.dZ(this.a,b),this.b+b,this.$ti)},
$iJ:1}
A.z.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.v(this.b+s,this.a.gn()):A.r(A.F())},
$iH:1}
A.aq.prototype={
sm(a,b){throw A.f(A.aM("Cannot change the length of a fixed-length list"))},
p(a,b){A.ai(a).i("aq.E").a(b)
throw A.f(A.aM("Cannot add to a fixed-length list"))}}
A.bU.prototype={
l(a,b,c){A.h(this).i("bU.E").a(c)
throw A.f(A.aM("Cannot modify an unmodifiable list"))},
sm(a,b){throw A.f(A.aM("Cannot change the length of an unmodifiable list"))},
p(a,b){A.h(this).i("bU.E").a(b)
throw A.f(A.aM("Cannot add to an unmodifiable list"))},
a1(a,b){A.h(this).i("c(bU.E,bU.E)?").a(b)
throw A.f(A.aM("Cannot modify an unmodifiable list"))},
al(a,b,c,d,e){A.h(this).i("e<bU.E>").a(d)
throw A.f(A.aM("Cannot modify an unmodifiable list"))},
aD(a,b,c,d){return this.al(0,b,c,d,0)}}
A.ei.prototype={}
A.b0.prototype={
gm(a){return J.a8(this.a)},
a7(a,b){var s=this.a,r=J.x(s)
return r.a7(s,r.gm(s)-1-b)}}
A.hm.prototype={}
A.v.prototype={$r:"+(1,2)",$s:1}
A.fT.prototype={$r:"+after,before(1,2)",$s:2}
A.fU.prototype={$r:"+borrows,here(1,2)",$s:3}
A.d3.prototype={$r:"+bounds,type(1,2)",$s:4}
A.dN.prototype={$r:"+box,ids(1,2)",$s:5}
A.cy.prototype={$r:"+box,points(1,2)",$s:6}
A.eo.prototype={$r:"+bytes,dictionary(1,2)",$s:7}
A.fV.prototype={$r:"+bytes,number(1,2)",$s:8}
A.fW.prototype={$r:"+dictionary,jpeg(1,2)",$s:9}
A.dO.prototype={$r:"+dots,jpeg(1,2)",$s:10}
A.fX.prototype={$r:"+drawing,matrix(1,2)",$s:11}
A.ep.prototype={$r:"+height,width(1,2)",$s:12}
A.fY.prototype={$r:"+light,redrawn(1,2)",$s:13}
A.bX.prototype={$r:"+(1,2,3)",$s:14}
A.fZ.prototype={$r:"+above,number,object(1,2,3)",$s:15}
A.dP.prototype={$r:"+above,page,value(1,2,3)",$s:16}
A.eq.prototype={$r:"+bytes,filter,number(1,2,3)",$s:17}
A.h_.prototype={$r:"+dictionary,names,shapes(1,2,3)",$s:18}
A.cz.prototype={$r:"+end,start,text(1,2,3)",$s:19}
A.dQ.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:20}
A.dR.prototype={$r:"+font,isDownward,scale(1,2,3)",$s:21}
A.er.prototype={$r:"+ids,isRightToLeft,text(1,2,3)",$s:22}
A.h0.prototype={$r:"+isKnown,isRightToLeft,places(1,2,3)",$s:23}
A.es.prototype={$r:"+line,picture,rect(1,2,3)",$s:24}
A.h1.prototype={$r:"+matrix,picture,rect(1,2,3)",$s:25}
A.h2.prototype={$r:"+start,unicode,width(1,2,3)",$s:26}
A.et.prototype={$r:"+start,unit,width(1,2,3)",$s:27}
A.h3.prototype={$r:"+at,bottom,isLine,top(1,2,3,4)",$s:28}
A.h4.prototype={$r:"+box,ids,isAfterGap,text(1,2,3,4)",$s:29}
A.h5.prototype={$r:"+bytes,file,pages,password(1,2,3,4)",$s:30}
A.h6.prototype={$r:"+end,first,pieces,start(1,2,3,4)",$s:31}
A.h7.prototype={$r:"+end,gaps,origin,start(1,2,3,4)",$s:32}
A.h8.prototype={$r:"+isRightToLeft,left,right,text(1,2,3,4)",$s:33}
A.h9.prototype={$r:"+end,ids,line,mark,start(1,2,3,4,5)",$s:34}
A.ha.prototype={$r:"+isLine,x1,x2,y1,y2(1,2,3,4,5)",$s:35}
A.hb.prototype={$r:"+end,isNumber,next,room,start,word(1,2,3,4,5,6)",$s:36}
A.e3.prototype={
dV(a,b,c){var s=A.h(this)
return A.w3(this,s.c,s.y[1],b,c)},
gL(a){return this.gm(this)===0},
ga3(a){return this.gm(this)!==0},
C(a){return A.uw(this)},
l(a,b,c){var s=A.h(this)
s.c.a(b)
s.y[1].a(c)
A.up()},
af(a,b){A.up()},
A(a,b){A.h(this).i("A<1,2>").a(b)
A.up()},
gaN(){return new A.bn(this.ja(),A.h(this).i("bn<a6<1,2>>"))},
ja(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaN(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gaa(),o=o.gq(o),n=A.h(s),m=n.y[1],n=n.i("a6<1,2>")
case 2:if(!o.k()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.a6(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
fY(a,b,c,d){var s=A.u(c,d)
this.a5(0,new A.jr(this,A.h(this).O(c).O(d).i("a6<1,2>(3,4)").a(b),s))
return s},
$iA:1}
A.jr.prototype={
$2(a,b){var s=A.h(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.l(0,r.a,r.b)},
$S(){return A.h(this.a).i("~(1,2)")}}
A.ap.prototype={
gm(a){return this.b.length},
geP(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
u(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.u(b))return null
return this.b[this.a[b]]},
a5(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.geP()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gaa(){return new A.dL(this.geP(),this.$ti.i("dL<1>"))},
gaB(){return new A.dL(this.b,this.$ti.i("dL<2>"))}}
A.dL.prototype={
gm(a){return this.a.length},
gL(a){return 0===this.a.length},
ga3(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.cv(s,s.length,this.$ti.i("cv<1>"))}}
A.cv.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iH:1}
A.c4.prototype={
bv(){var s=this,r=s.$map
if(r==null){r=new A.dl(s.$ti.i("dl<1,2>"))
A.y0(s.a,r)
s.$map=r}return r},
u(a){return this.bv().u(a)},
h(a,b){return this.bv().h(0,b)},
a5(a,b){this.$ti.i("~(1,2)").a(b)
this.bv().a5(0,b)},
gaa(){var s=this.bv()
return new A.a9(s,A.h(s).i("a9<1>"))},
gaB(){var s=this.bv()
return new A.az(s,A.h(s).i("az<2>"))},
gm(a){return this.bv().a}}
A.e4.prototype={
p(a,b){A.h(this).c.a(b)
A.zp()}}
A.aJ.prototype={
gm(a){return this.b},
gL(a){return this.b===0},
ga3(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.cv(s,s.length,r.$ti.i("cv<1>"))},
v(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
ec(a){return A.aX(this,this.$ti.c)}}
A.b4.prototype={
gm(a){return this.a.length},
gL(a){return this.a.length===0},
ga3(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.cv(s,s.length,this.$ti.i("cv<1>"))},
bv(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.dl(o.$ti.i("dl<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.y)(s),++q){p=s[q]
n.l(0,p,p)}o.$map=n}return n},
v(a,b){return this.bv().u(b)},
ec(a){return A.aX(this,this.$ti.c)}}
A.hZ.prototype={
V(a,b){if(b==null)return!1
return b instanceof A.cj&&this.a.V(0,b.a)&&A.vg(this)===A.vg(b)},
gI(a){return A.id(this.a,A.vg(this),B.E,B.E)},
C(a){var s=B.a.ao([A.cE(this.$ti.c)],", ")
return this.a.C(0)+" with "+("<"+s+">")}}
A.cj.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.DI(A.r3(this.a),this.$ti)}}
A.k8.prototype={
$0(){return B.c.bm(1000*this.a.now())},
$S:25}
A.fz.prototype={}
A.kO.prototype={
b9(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.fv.prototype={
C(a){return"Null check operator used on a null value"}}
A.i3.prototype={
C(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.iv.prototype={
C(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.jW.prototype={
C(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.f5.prototype={}
A.hg.prototype={
C(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$id0:1}
A.bc.prototype={
C(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.yw(r==null?"unknown":r)+"'"},
$ich:1,
gk0(){return this},
$C:"$1",
$R:1,
$D:null}
A.hB.prototype={$C:"$0",$R:0}
A.hC.prototype={$C:"$2",$R:2}
A.it.prototype={}
A.ir.prototype={
C(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.yw(s)+"'"}}
A.e1.prototype={
V(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.e1))return!1
return this.$_target===b.$_target&&this.a===b.a},
gI(a){return(A.hu(this.a)^A.fw(this.$_target))>>>0},
C(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.il(this.a)+"'")}}
A.im.prototype={
C(a){return"RuntimeError: "+this.a}}
A.bG.prototype={
gm(a){return this.a},
gL(a){return this.a===0},
ga3(a){return this.a!==0},
gaa(){return new A.a9(this,A.h(this).i("a9<1>"))},
gaB(){return new A.az(this,A.h(this).i("az<2>"))},
gaN(){return new A.ay(this,A.h(this).i("ay<1,2>"))},
u(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.jr(a)},
jr(a){var s=this.d
if(s==null)return!1
return this.ci(this.el(s,a),a)>=0},
A(a,b){A.h(this).i("A<1,2>").a(b).a5(0,new A.jO(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.js(b)},
js(a){var s,r,q=this.d
if(q==null)return null
s=this.el(q,a)
r=this.ci(s,a)
if(r<0)return null
return s[r].b},
l(a,b,c){var s,r,q=this,p=A.h(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.ek(s==null?q.b=q.dC():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.ek(r==null?q.c=q.dC():r,b,c)}else q.ju(b,c)},
ju(a,b){var s,r,q,p,o=this,n=A.h(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.dC()
r=o.cU(a)
q=s[r]
if(q==null)s[r]=[o.dD(a,b)]
else{p=o.ci(q,a)
if(p>=0)q[p].b=b
else q.push(o.dD(a,b))}},
jK(a,b){var s,r,q=this,p=A.h(q)
p.c.a(a)
p.i("2()").a(b)
if(q.u(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.l(0,a,r)
return r},
af(a,b){var s=this
if(typeof b=="string")return s.f4(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.f4(s.c,b)
else return s.jt(b)},
jt(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cU(a)
r=n[s]
q=o.ci(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.fh(p)
if(r.length===0)delete n[s]
return p.b},
a5(a,b){var s,r,q=this
A.h(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.ae(q))
s=s.c}},
ek(a,b,c){var s,r=A.h(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.dD(b,c)
else s.b=c},
f4(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.fh(s)
delete a[b]
return s.b},
eT(){this.r=this.r+1&1073741823},
dD(a,b){var s=this,r=A.h(s),q=new A.jQ(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.eT()
return q},
fh(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.eT()},
cU(a){return J.bq(a)&1073741823},
el(a,b){return a[this.cU(b)]},
ci(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
C(a){return A.uw(this)},
dC(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iuu:1}
A.jO.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.l(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.h(this.a).i("~(1,2)")}}
A.jQ.prototype={}
A.a9.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
gq(a){var s=this.a
return new A.a1(s,s.r,s.e,this.$ti.i("a1<1>"))},
v(a,b){return this.a.u(b)},
a5(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.f(A.ae(s))
r=r.c}}}
A.a1.prototype={
gn(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ae(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iH:1}
A.az.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aC(s,s.r,s.e,this.$ti.i("aC<1>"))},
a5(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.f(A.ae(s))
r=r.c}}}
A.aC.prototype={
gn(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ae(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iH:1}
A.ay.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
gq(a){var s=this.a
return new A.fi(s,s.r,s.e,this.$ti.i("fi<1,2>"))}}
A.fi.prototype={
gn(){var s=this.d
s.toString
return s},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ae(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a6(s.a,s.b,r.$ti.i("a6<1,2>"))
r.c=s.c
return!0}},
$iH:1}
A.dl.prototype={
cU(a){return A.Dg(a)&1073741823},
ci(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1}}
A.rR.prototype={
$1(a){return this.a(a)},
$S:201}
A.rS.prototype={
$2(a,b){return this.a(a,b)},
$S:154}
A.rT.prototype={
$1(a){return this.a(A.am(a))},
$S:166}
A.a3.prototype={
C(a){return this.ff(!1)},
ff(a){var s,r,q,p,o,n=this.i0(),m=this.cA(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.wr(o):l+A.O(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
i0(){var s,r=this.$s
while($.mb.length<=r)B.a.p($.mb,null)
s=$.mb[r]
if(s==null){s=this.hF()
B.a.l($.mb,r,s)}return s},
hF(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.jK(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.l(j,q,r[s])}}j=A.zI(j,!1,k)
j.$flags=3
return j}}
A.aR.prototype={
cA(){return[this.a,this.b]},
V(a,b){if(b==null)return!1
return b instanceof A.aR&&this.$s===b.$s&&J.D(this.a,b.a)&&J.D(this.b,b.b)},
gI(a){return A.id(this.$s,this.a,this.b,B.E)}}
A.aO.prototype={
cA(){return[this.a,this.b,this.c]},
V(a,b){var s=this
if(b==null)return!1
return b instanceof A.aO&&s.$s===b.$s&&J.D(s.a,b.a)&&J.D(s.b,b.b)&&J.D(s.c,b.c)},
gI(a){var s=this
return A.id(s.$s,s.a,s.b,s.c)}}
A.bm.prototype={
cA(){return this.a},
V(a,b){if(b==null)return!1
return b instanceof A.bm&&this.$s===b.$s&&A.Az(this.a,b.a)},
gI(a){return A.id(this.$s,A.L(this.a),B.E,B.E)}}
A.dk.prototype={
C(a){return"RegExp/"+this.a+"/"+this.b.flags},
geU(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.w0(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
hG(){var s,r=this.a
if(!B.h.v(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cQ(a){var s=this.b.exec(a)
if(s==null)return null
return new A.fO(s)},
dT(a,b,c){var s=b.length
if(c>s)throw A.f(A.au(c,0,s,null,null))
return new A.iy(this,b,c)},
cF(a,b){return this.dT(0,b,0)},
eH(a,b){var s,r=this.geU()
if(r==null)r=A.hn(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.fO(s)},
$ik3:1,
$iA2:1}
A.fO.prototype={
gd7(){return this.b.index},
gbQ(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$ic5:1,
$ifx:1}
A.iy.prototype={
gq(a){return new A.ej(this.a,this.b,this.c)}}
A.ej.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
k(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.eH(l,s)
if(p!=null){m.d=p
o=p.gbQ()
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
$iH:1}
A.fD.prototype={
gbQ(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.f(A.kc(b,null))
return this.c},
$ic5:1,
gd7(){return this.a}}
A.iP.prototype={
gq(a){return new A.iQ(this.a,this.b,this.c)},
gD(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.fD(r,s)
throw A.f(A.F())}}
A.iQ.prototype={
k(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fD(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iH:1}
A.lu.prototype={
c8(){var s=this.b
if(s===this)throw A.f(A.jP(""))
return s}}
A.cV.prototype={
gaq(a){return B.er},
cK(a,b,c){A.bY(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
fu(a){return this.cK(a,0,null)},
fs(a,b,c){A.bY(a,b,c)
if(c==null)c=B.b.a4(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cJ(a,b,c){A.bY(a,b,c)
if(c==null)c=B.b.a4(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
ft(a){return this.cJ(a,0,null)},
cI(a,b,c){A.bY(a,b,c)
c=B.b.a4(a.byteLength-b,4)
return new Float32Array(a,b,c)},
fp(a){return this.cI(a,0,null)},
iU(a,b,c){A.bY(a,b,c)
c=B.b.a4(a.byteLength-b,8)
return new Float64Array(a,b,c)},
fq(a){return this.iU(a,0,null)},
cH(a,b,c){A.bY(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
fn(a){return this.cH(a,0,null)},
$iad:1,
$icV:1,
$ieL:1}
A.eb.prototype={$ieb:1}
A.fq.prototype={
gK(a){if(((a.$flags|0)&2)!==0)return new A.iW(a.buffer)
else return a.buffer},
ie(a,b,c,d){var s=A.au(b,0,c,d,null)
throw A.f(s)},
ev(a,b,c,d){if(b>>>0!==b||b>c)this.ie(a,b,c,d)}}
A.iW.prototype={
cK(a,b,c){var s=A.w5(this.a,b,c)
s.$flags=3
return s},
fu(a){return this.cK(0,0,null)},
fs(a,b,c){var s=A.zP(this.a,b,c)
s.$flags=3
return s},
cJ(a,b,c){var s=A.zQ(this.a,b,c)
s.$flags=3
return s},
ft(a){return this.cJ(0,0,null)},
cI(a,b,c){var s=A.zN(this.a,b,c)
s.$flags=3
return s},
fp(a){return this.cI(0,0,null)},
fq(a){var s=A.zO(this.a,0,null)
s.$flags=3
return s},
cH(a,b,c){var s=A.zL(this.a,b,c)
s.$flags=3
return s},
fn(a){return this.cH(0,0,null)},
$ieL:1}
A.fk.prototype={
gaq(a){return B.es},
$iad:1,
$iun:1}
A.aZ.prototype={
gm(a){return a.length},
f8(a,b,c,d,e){var s,r,q=a.length
this.ev(a,b,q,"start")
this.ev(a,c,q,"end")
if(b>c)throw A.f(A.au(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.bb(e,null))
r=d.length
if(r-e<s)throw A.f(A.K("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaW:1,
$ibw:1}
A.cW.prototype={
h(a,b){A.cA(b,a,a.length)
return a[b]},
l(a,b,c){A.a4(c)
a.$flags&2&&A.l(a)
A.cA(b,a,a.length)
a[b]=c},
al(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.l(a,5)
if(t.dQ.b(d)){this.f8(a,b,c,d,e)
return}this.ej(a,b,c,d,e)},
aD(a,b,c,d){return this.al(a,b,c,d,0)},
$iJ:1,
$ie:1,
$ii:1}
A.bx.prototype={
l(a,b,c){A.m(c)
a.$flags&2&&A.l(a)
A.cA(b,a,a.length)
a[b]=c},
al(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.l(a,5)
if(t.aj.b(d)){this.f8(a,b,c,d,e)
return}this.ej(a,b,c,d,e)},
aD(a,b,c,d){return this.al(a,b,c,d,0)},
$iJ:1,
$ie:1,
$ii:1}
A.fl.prototype={
gaq(a){return B.et},
ah(a,b,c){return new Float32Array(a.subarray(b,A.cb(b,c,a.length)))},
$iad:1,
$ijw:1}
A.fm.prototype={
gaq(a){return B.eu},
ah(a,b,c){return new Float64Array(a.subarray(b,A.cb(b,c,a.length)))},
$iad:1,
$ijx:1}
A.fn.prototype={
gaq(a){return B.ev},
h(a,b){A.cA(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int16Array(a.subarray(b,A.cb(b,c,a.length)))},
$iad:1,
$ijF:1}
A.fo.prototype={
gaq(a){return B.ew},
h(a,b){A.cA(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int32Array(a.subarray(b,A.cb(b,c,a.length)))},
$iad:1,
$ijG:1}
A.fp.prototype={
gaq(a){return B.ex},
h(a,b){A.cA(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int8Array(a.subarray(b,A.cb(b,c,a.length)))},
$iad:1,
$ijH:1}
A.fr.prototype={
gaq(a){return B.ez},
h(a,b){A.cA(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint16Array(a.subarray(b,A.cb(b,c,a.length)))},
$iad:1,
$ikQ:1}
A.fs.prototype={
gaq(a){return B.eA},
h(a,b){A.cA(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint32Array(a.subarray(b,A.cb(b,c,a.length)))},
$iad:1,
$ica:1}
A.ft.prototype={
gaq(a){return B.eB},
gm(a){return a.length},
h(a,b){A.cA(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.cb(b,c,a.length)))},
$iad:1,
$ikR:1}
A.dn.prototype={
gaq(a){return B.eC},
gm(a){return a.length},
h(a,b){A.cA(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8Array(a.subarray(b,A.cb(b,c,a.length)))},
cr(a,b){return this.ah(a,b,null)},
$iad:1,
$idn:1,
$iZ:1}
A.fP.prototype={}
A.fQ.prototype={}
A.fR.prototype={}
A.fS.prototype={}
A.bT.prototype={
i(a){return A.hk(v.typeUniverse,this,a)},
O(a){return A.wW(v.typeUniverse,this,a)}}
A.iF.prototype={}
A.iT.prototype={
C(a){return A.bg(this.a,null)}}
A.iE.prototype={
C(a){return this.a}}
A.eu.prototype={$icr:1}
A.lq.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:57}
A.lp.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:139}
A.lr.prototype={
$0(){this.a.$0()},
$S:44}
A.ls.prototype={
$0(){this.a.$0()},
$S:44}
A.mG.prototype={
hs(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.eB(new A.mH(this,b),0),a)
else throw A.f(A.aM("`setTimeout()` not found."))},
fD(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.f(A.aM("Canceling a timer."))}}
A.mH.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:7}
A.iz.prototype={
dW(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.ep(a)
else{s=r.a
if(q.i("dg<1>").b(a))s.eu(a)
else s.ey(a)}},
dX(a,b){var s
if(b==null)b=A.jj(a)
s=this.a
if(this.b)s.dl(new A.bF(a,b))
else s.dh(new A.bF(a,b))}}
A.nk.prototype={
$1(a){return this.a.$2(0,a)},
$S:34}
A.nl.prototype={
$2(a,b){this.a.$2(1,new A.f5(a,t.l.a(b)))},
$S:106}
A.qP.prototype={
$2(a,b){this.a(A.m(a),b)},
$S:121}
A.bC.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
iu(a,b){var s,r,q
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
o.d=null}q=o.iu(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.wQ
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
o.a=A.wQ
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.f(A.K("sync*"))}return!1},
fk(a){var s,r,q=this
if(a instanceof A.bn){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.p(r,q.a)
q.a=s
return 2}else{q.d=J.t(a)
return 2}},
$iH:1}
A.bn.prototype={
gq(a){return new A.bC(this.a(),this.$ti.i("bC<1>"))}}
A.bF.prototype={
C(a){return A.O(this.a)},
$ian:1,
gc0(){return this.b}}
A.iC.prototype={
dX(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.K("Future already completed"))
s.dh(A.BI(a,b))},
fE(a){return this.dX(a,null)}}
A.fH.prototype={
dW(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.K("Future already completed"))
s.ep(r.i("1/").a(a))}}
A.dJ.prototype={
jF(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.dO(s,t.iW.a(this.d),a.a,t.y,t.K)},
ji(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.iv(l,q,m,a.b,o,n,t.l)
else p=l.dO(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.ax(s))){if((r.c&1)!==0)throw A.f(A.bb("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.bb("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.aN.prototype={
h2(a,b,c){var s,r,q,p=this.$ti
p.O(c).i("1/(2)").a(a)
s=$.av
if(s===B.J){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.f(A.dd(b,"onError",u.c))}else{r=p.c
a=s.f3(s,c.i("@<0/>").O(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.Cy(b,s)}q=new A.aN(s,c.i("aN<0>"))
r=b==null?1:3
this.dg(new A.dJ(q,r,a,b,p.i("@<1>").O(c).i("dJ<1,2>")))
return q},
fe(a,b,c){var s,r=this.$ti
r.O(c).i("1/(2)").a(a)
s=new A.aN($.av,c.i("aN<0>"))
this.dg(new A.dJ(s,19,a,b,r.i("@<1>").O(c).i("dJ<1,2>")))
return s},
iB(a){this.a=this.a&1|16
this.c=a},
cv(a){this.a=a.a&30|this.a&1
this.c=a.c},
dg(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.j_.a(r.c)
if((s.a&24)===0){s.dg(a)
return}r.cv(s)}q=r.b
q.c9(q,new A.ly(r,a))}},
eZ(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.j_.a(m.c)
if((n.a&24)===0){n.eZ(a)
return}m.cv(n)}l.a=m.cE(a)
s=m.b
s.c9(s,new A.lC(l,m))}},
cD(){var s=t.F.a(this.c)
this.c=null
return this.cE(s)},
cE(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
ey(a){var s,r=this
r.$ti.c.a(a)
s=r.cD()
r.a=8
r.c=a
A.el(r,s)},
hE(a){var s=this.cD()
this.cv(a)
A.el(this,s)},
dl(a){var s=this.cD()
this.iB(a)
A.el(this,s)},
ep(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("dg<1>").b(a)){this.eu(a)
return}this.hv(a)},
hv(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.c9(s,new A.lA(r,a))},
eu(a){A.uH(this.$ti.i("dg<1>").a(a),this,!1)
return},
dh(a){var s
this.a^=2
s=this.b
s.c9(s,new A.lz(this,a))},
$idg:1}
A.ly.prototype={
$0(){A.el(this.a,this.b)},
$S:7}
A.lC.prototype={
$0(){A.el(this.b,this.a.a)},
$S:7}
A.lB.prototype={
$0(){A.uH(this.a.a,this.b,!0)},
$S:7}
A.lA.prototype={
$0(){this.a.ey(this.b)},
$S:7}
A.lz.prototype={
$0(){this.a.dl(this.b)},
$S:7}
A.lF.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dP(p,t.mY.a(q.d),t.z)}catch(o){s=A.ax(o)
r=A.dV(o)
if(k.c&&t.D.a(k.b.a.c).a===s){q=k.a
q.c=t.D.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.jj(q)
n=k.a
n.c=new A.bF(q,p)
q=n}q.b=!0
return}if(j instanceof A.aN&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.D.a(j.c)
q.b=!0}return}if(j instanceof A.aN){m=k.b.a
l=new A.aN(m.b,m.$ti)
j.h2(new A.lG(l,m),new A.lH(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:7}
A.lG.prototype={
$1(a){this.a.hE(this.b)},
$S:57}
A.lH.prototype={
$2(a,b){A.hn(a)
t.l.a(b)
this.a.dl(new A.bF(a,b))},
$S:125}
A.lE.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.dO(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.ax(k)
r=A.dV(k)
q=s
p=r
if(p==null)p=A.jj(q)
o=this.a
o.c=new A.bF(q,p)
o.b=!0}},
$S:7}
A.lD.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.D.a(l.a.a.c)
p=l.b
if(p.a.jF(s)&&p.a.e!=null){p.c=p.a.ji(s)
p.b=!1}}catch(o){r=A.ax(o)
q=A.dV(o)
p=t.D.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.jj(p)
m=l.b
m.c=new A.bF(p,n)
p=m}p.b=!0}},
$S:7}
A.iA.prototype={}
A.iO.prototype={}
A.l8.prototype={
jR(a){var s,r,q,p,o=this
t.O.a(a)
try{q=o.dP(o,a,t.o)
return q}catch(p){s=A.ax(p)
r=A.dV(p)
o.dw(o,s,r)}},
fz(a,b){return new A.la(this,this.f2(this,b.i("0()").a(a),b),b)},
iV(a){return new A.l9(this,this.f2(this,t.O.a(a),t.o))},
h(a,b){var s,r
while(!1){s=null.gkb(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
dw(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.CD(b,c)
return}r=s.gee()
q=r.gk8()
p=$.av
try{$.av=q
s.jh(r,r.gdG(),a,b,c)
$.av=p}catch(m){o=A.ax(m)
n=A.dV(m)
$.av=p
l=b===o?c:n
q.dw(r,o,l)}},
dP(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.av
if(r===a)return b.$0()
s=r
$.av=a
try{r=b.$0()
return r}finally{$.av=s}q=null.gee()
return null.k9(q,q.gdG(),a,b)},
dO(a,b,c,d,e){var s,r,q
d.i("@<0>").O(e).i("1(2)").a(b)
e.a(c)
r=$.av
if(r===a)return b.$1(c)
s=r
$.av=a
try{r=b.$1(c)
return r}finally{$.av=s}q=null.gee()
return null.jh(q,q.gdG(),a,b,c)},
iv(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").O(f).O(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.av
if(r===a)return b.$2(c,d)
s=r
$.av=a
try{r=b.$2(c,d)
return r}finally{$.av=s}q=null.gee()
return null.ka(q,q.gdG(),a,b,c,d)},
f2(a,b,c){c.i("0()").a(b)
return b},
f3(a,b,c,d){c.i("@<0>").O(d).i("1(2)").a(b)
return b},
f1(a,b,c,d,e){c.i("@<0>").O(d).O(e).i("1(2,3)").a(b)
return b},
hX(a,b,c){return null},
c9(a,b){A.CE(a,t.O.a(b))
return},
eD(a,b,c){t.O.a(c)
return A.wA(b,B.J!==a?a.fz(c,t.o):c)}}
A.la.prototype={
$0(){var s=this.a
return s.dP(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.l9.prototype={
$0(){return this.a.jR(this.b)},
$S:7}
A.pV.prototype={
$0(){A.zv(this.a,this.b)},
$S:7}
A.em.prototype={
gm(a){return this.a},
gL(a){return this.a===0},
ga3(a){return this.a!==0},
gaa(){return new A.dK(this,this.$ti.i("dK<1>"))},
gaB(){var s=this.$ti
return A.ia(new A.dK(this,s.i("dK<1>")),new A.lP(this),s.c,s.y[1])},
u(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.hI(a)},
hI(a){var s=this.d
if(s==null)return!1
return this.bt(this.eI(s,a),a)>=0},
A(a,b){this.$ti.i("A<1,2>").a(b).a5(0,new A.lO(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.uI(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.uI(q,b)
return r}else return this.i4(b)},
i4(a){var s,r,q=this.d
if(q==null)return null
s=this.eI(q,a)
r=this.bt(s,a)
return r<0?null:s[r+1]},
l(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.eo(s==null?m.b=A.uJ():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.eo(r==null?m.c=A.uJ():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.uJ()
p=A.hu(b)&1073741823
o=q[p]
if(o==null){A.uK(q,p,[b,c]);++m.a
m.e=null}else{n=m.bt(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c3(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c3(s.c,b)
else return s.dN(b)},
dN(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=A.hu(a)&1073741823
r=n[s]
q=o.bt(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
a5(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.eA()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.f(A.ae(m))}},
eA(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.aY(i.a,null,!1,t.z)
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
eo(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.uK(a,b,c)},
c3(a,b){var s
if(a!=null&&a[b]!=null){s=this.$ti.y[1].a(A.uI(a,b))
delete a[b];--this.a
this.e=null
return s}else return null},
eI(a,b){return a[A.hu(b)&1073741823]}}
A.lP.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.lO.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.l(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.en.prototype={
bt(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.dK.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
ga3(a){return this.a.a!==0},
gq(a){var s=this.a
return new A.fL(s,s.eA(),this.$ti.i("fL<1>"))},
v(a,b){return this.a.u(b)}}
A.fL.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.f(A.ae(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iH:1}
A.bK.prototype={
eV(){return new A.bK(A.h(this).i("bK<1>"))},
gq(a){var s=this,r=new A.cw(s,s.r,A.h(s).i("cw<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gL(a){return this.a===0},
ga3(a){return this.a!==0},
v(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.nF.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.nF.a(r[b])!=null}else return this.hH(b)},
hH(a){var s=this.d
if(s==null)return!1
return this.bt(s[this.dm(a)],a)>=0},
gD(a){var s=this.e
if(s==null)throw A.f(A.K("No elements"))
return A.h(this).c.a(s.a)},
gG(a){var s=this.f
if(s==null)throw A.f(A.K("No elements"))
return A.h(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.h(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.en(s==null?q.b=A.uM():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.en(r==null?q.c=A.uM():r,b)}else return q.ht(b)},
ht(a){var s,r,q,p=this
A.h(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.uM()
r=p.dm(a)
q=s[r]
if(q==null)s[r]=[p.dk(a)]
else{if(p.bt(q,a)>=0)return!1
q.push(p.dk(a))}return!0},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c3(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c3(s.c,b)
else return s.dN(b)},
dN(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.dm(a)
r=n[s]
q=o.bt(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.ex(p)
return!0},
en(a,b){A.h(this).c.a(b)
if(t.nF.a(a[b])!=null)return!1
a[b]=this.dk(b)
return!0},
c3(a,b){var s
if(a==null)return!1
s=t.nF.a(a[b])
if(s==null)return!1
this.ex(s)
delete a[b]
return!0},
ew(){this.r=this.r+1&1073741823},
dk(a){var s,r=this,q=new A.iG(A.h(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.ew()
return q},
ex(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.ew()},
dm(a){return J.bq(a)&1073741823},
bt(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
$iw2:1}
A.iG.prototype={}
A.cw.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.ae(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iH:1}
A.I.prototype={
gq(a){return new A.aA(a,this.gm(a),A.ai(a).i("aA<I.E>"))},
a7(a,b){return this.h(a,b)},
gL(a){return this.gm(a)===0},
ga3(a){return!this.gL(a)},
gD(a){if(this.gm(a)===0)throw A.f(A.F())
return this.h(a,0)},
gG(a){if(this.gm(a)===0)throw A.f(A.F())
return this.h(a,this.gm(a)-1)},
v(a,b){var s,r=this.gm(a)
for(s=0;s<r;++s){if(J.D(this.h(a,s),b))return!0
if(r!==this.gm(a))throw A.f(A.ae(a))}return!1},
Z(a,b){var s,r
A.ai(a).i("k(I.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){if(!b.$1(this.h(a,r)))return!1
if(s!==this.gm(a))throw A.f(A.ae(a))}return!0},
J(a,b){var s,r
A.ai(a).i("k(I.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gm(a))throw A.f(A.ae(a))}return!1},
ao(a,b){var s
if(this.gm(a)===0)return""
s=A.uB("",a,b)
return s.charCodeAt(0)==0?s:s},
br(a,b){var s=A.ai(a)
return new A.N(a,s.i("k(I.E)").a(b),s.i("N<I.E>"))},
aQ(a,b,c){var s=A.ai(a)
return new A.T(a,s.O(c).i("1(I.E)").a(b),s.i("@<I.E>").O(c).i("T<1,2>"))},
cM(a,b,c){var s=A.ai(a)
return new A.bu(a,s.O(c).i("e<1>(I.E)").a(b),s.i("@<I.E>").O(c).i("bu<1,2>"))},
W(a,b){var s,r,q,p=this
A.ai(a).i("I.E(I.E,I.E)").a(b)
s=p.gm(a)
if(s===0)throw A.f(A.F())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gm(a))throw A.f(A.ae(a))}return r},
bI(a,b,c,d){var s,r,q
d.a(b)
A.ai(a).O(d).i("1(1,I.E)").a(c)
s=this.gm(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.h(a,q))
if(s!==this.gm(a))throw A.f(A.ae(a))}return r},
aw(a,b){return A.aG(a,b,null,A.ai(a).i("I.E"))},
d0(a,b){return A.aG(a,0,A.eA(b,"count",t.S),A.ai(a).i("I.E"))},
ba(a,b){var s,r,q,p,o=this
if(o.gL(a)){s=J.jL(0,A.ai(a).i("I.E"))
return s}r=o.h(a,0)
q=A.aY(o.gm(a),r,!0,A.ai(a).i("I.E"))
for(p=1;p<o.gm(a);++p)B.a.l(q,p,o.h(a,p))
return q},
bK(a){return this.ba(a,!0)},
p(a,b){var s
A.ai(a).i("I.E").a(b)
s=this.gm(a)
this.sm(a,s+1)
this.l(a,s,b)},
cL(a,b){return new A.cc(a,A.ai(a).i("@<I.E>").O(b).i("cc<1,2>"))},
a1(a,b){var s,r=A.ai(a)
r.i("c(I.E,I.E)?").a(b)
s=b==null?A.De():b
A.iq(a,0,this.gm(a)-1,s,r.i("I.E"))},
ah(a,b,c){var s,r=this.gm(a)
if(c==null)c=r
A.bi(b,c,r)
s=A.w(this.bL(a,b,c),A.ai(a).i("I.E"))
return s},
bL(a,b,c){A.bi(b,c,this.gm(a))
return A.aG(a,b,c,A.ai(a).i("I.E"))},
aG(a,b,c,d){var s,r,q=A.ai(a)
q.i("I.E?").a(d)
s=d==null?q.i("I.E").a(d):d
A.bi(b,c,this.gm(a))
for(r=b;r<c;++r)this.l(a,r,s)},
al(a,b,c,d,e){var s,r,q,p,o
A.ai(a).i("e<I.E>").a(d)
A.bi(b,c,this.gm(a))
s=c-b
if(s===0)return
A.aH(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dZ(d,e).ba(0,!1)
r=0}p=J.x(q)
if(r+s>p.gm(q))throw A.f(A.vX())
if(r<b)for(o=s-1;o>=0;--o)this.l(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.l(a,b+o,p.h(q,r+o))},
aD(a,b,c,d){return this.al(a,b,c,d,0)},
bS(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gm(a);++s)if(J.D(this.h(a,s),b))return s
return-1},
ai(a,b){return this.bS(a,b,0)},
bs(a,b,c){var s,r
A.ai(a).i("e<I.E>").a(c)
if(t.j.b(c))this.aD(a,b,b+c.length,c)
else for(s=J.t(c);s.k();b=r){r=b+1
this.l(a,b,s.gn())}},
gh1(a){return new A.b0(a,A.ai(a).i("b0<I.E>"))},
C(a){return A.ur(a,"[","]")},
$iJ:1,
$ie:1,
$ii:1}
A.W.prototype={
dV(a,b,c){var s=A.h(this)
return A.w3(this,s.i("W.K"),s.i("W.V"),b,c)},
a5(a,b){var s,r,q,p=A.h(this)
p.i("~(W.K,W.V)").a(b)
for(s=this.gaa(),s=s.gq(s),p=p.i("W.V");s.k();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
A(a,b){A.h(this).i("A<W.K,W.V>").a(b).a5(0,new A.jR(this))},
h5(a,b,c){var s,r=this,q=A.h(r)
q.i("W.K").a(a)
q.i("W.V(W.V)").a(b)
q.i("W.V()?").a(c)
if(r.u(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("W.V").a(s):s)
r.l(0,a,q)
return q}if(c!=null){q=c.$0()
r.l(0,a,q)
return q}throw A.f(A.dd(a,"key","Key not in map."))},
gaN(){var s=this.gaa(),r=A.h(this).i("a6<W.K,W.V>"),q=A.h(s)
return A.ia(s,q.O(r).i("1(e.E)").a(new A.jS(this)),q.i("e.E"),r)},
fY(a,b,c,d){var s,r,q,p,o,n=A.h(this)
n.O(c).O(d).i("a6<1,2>(W.K,W.V)").a(b)
s=A.u(c,d)
for(r=this.gaa(),r=r.gq(r),n=n.i("W.V");r.k();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.l(0,o.a,o.b)}return s},
bJ(a,b){var s,r,q,p,o,n=this,m=A.h(n)
m.i("k(W.K,W.V)").a(b)
s=A.b([],m.i("B<W.K>"))
for(r=n.gaa(),r=r.gq(r),m=m.i("W.V");r.k();){q=r.gn()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.p(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.y)(s),++o)n.af(0,s[o])},
u(a){return this.gaa().v(0,a)},
gm(a){var s=this.gaa()
return s.gm(s)},
gL(a){var s=this.gaa()
return s.gL(s)},
ga3(a){var s=this.gaa()
return s.ga3(s)},
gaB(){return new A.fM(this,A.h(this).i("fM<W.K,W.V>"))},
C(a){return A.uw(this)},
$iA:1}
A.jR.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.l(0,r.i("W.K").a(a),r.i("W.V").a(b))},
$S(){return A.h(this.a).i("~(W.K,W.V)")}}
A.jS.prototype={
$1(a){var s=this.a,r=A.h(s)
r.i("W.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("W.V").a(s)
return new A.a6(a,s,r.i("a6<W.K,W.V>"))},
$S(){return A.h(this.a).i("a6<W.K,W.V>(W.K)")}}
A.jT.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.O(a)
r.a=(r.a+=s)+": "
s=A.O(b)
r.a+=s},
$S:67}
A.fM.prototype={
gm(a){var s=this.a
return s.gm(s)},
gL(a){var s=this.a
return s.gL(s)},
ga3(a){var s=this.a
return s.ga3(s)},
gD(a){var s=this.a,r=s.gaa()
r=s.h(0,r.gD(r))
return r==null?this.$ti.y[1].a(r):r},
gG(a){var s=this.a,r=s.gaa()
r=s.h(0,r.gG(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.gaa()
return new A.fN(r.gq(r),s,this.$ti.i("fN<1,2>"))}}
A.fN.prototype={
k(){var s=this,r=s.a
if(r.k()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iH:1}
A.co.prototype={
gL(a){return this.gm(this)===0},
ga3(a){return this.gm(this)!==0},
A(a,b){var s
for(s=J.t(A.h(this).i("e<1>").a(b));s.k();)this.p(0,s.gn())},
j_(a){var s
for(s=J.t(a);s.k();)if(!this.v(0,s.gn()))return!1
return!0},
bz(a){var s,r,q=this.ec(0)
for(s=this.gq(this);s.k();){r=s.gn()
if(a.v(0,r))q.af(0,r)}return q},
aQ(a,b,c){var s=A.h(this)
return new A.ce(this,s.O(c).i("1(2)").a(b),s.i("@<1>").O(c).i("ce<1,2>"))},
C(a){return A.ur(this,"{","}")},
br(a,b){var s=A.h(this)
return new A.N(this,s.i("k(1)").a(b),s.i("N<1>"))},
W(a,b){var s,r
A.h(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.k())throw A.f(A.F())
r=s.gn()
while(s.k())r=b.$2(r,s.gn())
return r},
Z(a,b){var s
A.h(this).i("k(1)").a(b)
for(s=this.gq(this);s.k();)if(!b.$1(s.gn()))return!1
return!0},
J(a,b){var s
A.h(this).i("k(1)").a(b)
for(s=this.gq(this);s.k();)if(b.$1(s.gn()))return!0
return!1},
aw(a,b){return A.wy(this,b,A.h(this).c)},
gD(a){var s=this.gq(this)
if(!s.k())throw A.f(A.F())
return s.gn()},
gG(a){var s,r=this.gq(this)
if(!r.k())throw A.f(A.F())
do s=r.gn()
while(r.k())
return s},
a7(a,b){var s,r
A.aH(b,"index")
s=this.gq(this)
for(r=b;s.k();){if(r===0)return s.gn();--r}throw A.f(A.hW(b,b-r,this,null,"index"))},
$iJ:1,
$ie:1,
$iah:1}
A.hd.prototype={
bz(a){var s,r,q,p=this,o=p.eV()
for(s=A.aP(p,p.r,A.h(p).c),r=s.$ti.c;s.k();){q=s.d
if(q==null)q=r.a(q)
if(!a.v(0,q))o.p(0,q)}return o},
ec(a){var s=this.eV()
s.A(0,this)
return s}}
A.iV.prototype={
ad(a){var s,r,q=a.length,p=A.bi(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.f(A.dd(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.iU.prototype={
ad(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bi(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.f(A.jy("Invalid value in input: "+p,null,null))
return this.hK(a,0,r)}}return A.bI(a,0,r)},
hK(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.c6((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.hA.prototype={$ic7:1}
A.eO.prototype={}
A.aE.prototype={
c1(a){A.h(this).i("c7<aE.T>").a(a)
throw A.f(A.aM("This converter does not support chunked conversions: "+this.C(0)))}}
A.hH.prototype={}
A.jA.prototype={
C(a){return"element"}}
A.hN.prototype={
hJ(a,b,c){var s,r,q,p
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
case"/":break}if(p!=null){if(q==null)q=new A.bd("")
if(r>b)q.a+=B.h.be(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.h.be(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.i4.prototype={
ae(a){var s
t.L.a(a)
s=B.cq.ad(a)
return s}}
A.i6.prototype={}
A.i5.prototype={}
A.ix.prototype={
ad(a){var s,r,q,p=a.length,o=A.bi(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.mJ(s)
if(r.i1(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.dS()}return B.f.ah(s,0,r.b)}}
A.mJ.prototype={
dS(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.l(q)
s=q.length
if(!(p<s))return A.a(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.a(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.a(q,p)
q[p]=189},
iO(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.l(r)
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
return!0}else{n.dS()
return!1}},
i1(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.a(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.a(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.l(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.a(a,m)
if(k.iO(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.dS()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.l(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.l(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.a(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.a(s,m)
s[m]=n&63|128}}}return o}}
A.hG.prototype={
$0(){var s=this
return A.r(A.bb("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:63}
A.bs.prototype={
V(a,b){if(b==null)return!1
return b instanceof A.bs&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gI(a){return A.id(this.a,this.b,B.E,B.E)},
a9(a,b){var s
t.cs.a(b)
s=B.b.a9(this.a,b.a)
if(s!==0)return s
return B.b.a9(this.b,b.b)},
jX(){var s=this
if(s.c)return s
return new A.bs(s.a,s.b,!0)},
C(a){var s=this,r=A.vR(A.ik(s)),q=A.cd(A.wp(s)),p=A.cd(A.wl(s)),o=A.cd(A.wm(s)),n=A.cd(A.wo(s)),m=A.cd(A.wq(s)),l=A.js(A.wn(s)),k=s.b,j=k===0?"":A.js(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
jW(){var s=this,r=A.ik(s)>=-9999&&A.ik(s)<=9999?A.vR(A.ik(s)):A.zs(A.ik(s)),q=A.cd(A.wp(s)),p=A.cd(A.wl(s)),o=A.cd(A.wm(s)),n=A.cd(A.wo(s)),m=A.cd(A.wq(s)),l=A.js(A.wn(s)),k=s.b,j=k===0?"":A.js(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ibr:1}
A.cL.prototype={
V(a,b){if(b==null)return!1
return b instanceof A.cL&&this.a===b.a},
gI(a){return B.b.gI(this.a)},
a9(a,b){return B.b.a9(this.a,t.jS.a(b).a)},
C(a){var s,r,q,p,o,n=this.a,m=B.b.a4(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.b.a4(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.b.a4(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.h.bV(B.b.C(n%1e6),6,"0")},
$ibr:1}
A.lw.prototype={
C(a){return this.b_()}}
A.an.prototype={
gc0(){return A.zX(this)}}
A.hy.prototype={
C(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.jv(s)
return"Assertion failed"}}
A.cr.prototype={}
A.bQ.prototype={
gds(){return"Invalid argument"+(!this.a?"(s)":"")},
gdr(){return""},
C(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.O(p),n=s.gds()+q+o
if(!s.a)return n
return n+s.gdr()+": "+A.jv(s.ge2())},
ge2(){return this.b}}
A.cn.prototype={
ge2(){return A.iX(this.b)},
gds(){return"RangeError"},
gdr(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.O(q):""
else if(q==null)s=": Not greater than or equal to "+A.O(r)
else if(q>r)s=": Not in inclusive range "+A.O(r)+".."+A.O(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.O(r)
return s}}
A.hV.prototype={
ge2(){return A.m(this.b)},
gds(){return"RangeError"},
gdr(){if(A.m(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$icn:1,
gm(a){return this.f}}
A.fF.prototype={
C(a){return"Unsupported operation: "+this.a}}
A.iu.prototype={
C(a){return"UnimplementedError: "+this.a}}
A.dE.prototype={
C(a){return"Bad state: "+this.a}}
A.hE.prototype={
C(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.jv(s)+"."}}
A.ie.prototype={
C(a){return"Out of Memory"},
gc0(){return null},
$ian:1}
A.fC.prototype={
C(a){return"Stack Overflow"},
gc0(){return null},
$ian:1}
A.lx.prototype={
C(a){return"Exception: "+this.a}}
A.cg.prototype={
C(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.h.be(e,0,75)+"..."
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
k=""}return g+l+B.h.be(e,i,j)+k+"\n"+B.h.a2(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.O(f)+")"):g}}
A.e.prototype={
cL(a,b){return A.e2(this,A.h(this).i("e.E"),b)},
aQ(a,b,c){var s=A.h(this)
return A.ia(this,s.O(c).i("1(e.E)").a(b),s.i("e.E"),c)},
br(a,b){var s=A.h(this)
return new A.N(this,s.i("k(e.E)").a(b),s.i("N<e.E>"))},
cM(a,b,c){var s=A.h(this)
return new A.bu(this,s.O(c).i("e<1>(e.E)").a(b),s.i("@<e.E>").O(c).i("bu<1,2>"))},
v(a,b){var s
for(s=this.gq(this);s.k();)if(J.D(s.gn(),b))return!0
return!1},
W(a,b){var s,r
A.h(this).i("e.E(e.E,e.E)").a(b)
s=this.gq(this)
if(!s.k())throw A.f(A.F())
r=s.gn()
while(s.k())r=b.$2(r,s.gn())
return r},
bI(a,b,c,d){var s,r
d.a(b)
A.h(this).O(d).i("1(1,e.E)").a(c)
for(s=this.gq(this),r=b;s.k();)r=c.$2(r,s.gn())
return r},
Z(a,b){var s
A.h(this).i("k(e.E)").a(b)
for(s=this.gq(this);s.k();)if(!b.$1(s.gn()))return!1
return!0},
ao(a,b){var s,r,q=this.gq(this)
if(!q.k())return""
s=J.cI(q.gn())
if(!q.k())return s
if(b.length===0){r=s
do r+=J.cI(q.gn())
while(q.k())}else{r=s
do r=r+b+J.cI(q.gn())
while(q.k())}return r.charCodeAt(0)==0?r:r},
J(a,b){var s
A.h(this).i("k(e.E)").a(b)
for(s=this.gq(this);s.k();)if(b.$1(s.gn()))return!0
return!1},
ba(a,b){var s=A.h(this).i("e.E")
if(b)s=A.w(this,s)
else{s=A.w(this,s)
s.$flags=1
s=s}return s},
bK(a){return this.ba(0,!0)},
gm(a){var s,r=this.gq(this)
for(s=0;r.k();)++s
return s},
gL(a){return!this.gq(this).k()},
ga3(a){return!this.gL(this)},
jT(a,b){var s=A.h(this)
return new A.dG(this,s.i("k(e.E)").a(b),s.i("dG<e.E>"))},
aw(a,b){return A.wy(this,b,A.h(this).i("e.E"))},
gD(a){var s=this.gq(this)
if(!s.k())throw A.f(A.F())
return s.gn()},
gG(a){var s,r=this.gq(this)
if(!r.k())throw A.f(A.F())
do s=r.gn()
while(r.k())
return s},
jd(a,b,c){var s,r=A.h(this)
r.i("k(e.E)").a(b)
r.i("e.E()?").a(c)
for(r=this.gq(this);r.k();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
a7(a,b){var s,r
A.aH(b,"index")
s=this.gq(this)
for(r=b;s.k();){if(r===0)return s.gn();--r}throw A.f(A.hW(b,b-r,this,null,"index"))},
C(a){return A.zA(this,"(",")")}}
A.fK.prototype={
a7(a,b){var s=this.a
if(0>b||b>=s)A.r(A.hW(b,s,this,null,"index"))
return this.b.$1(b)},
gm(a){return this.a}}
A.a6.prototype={
C(a){return"MapEntry("+A.O(this.a)+": "+A.O(this.b)+")"}}
A.aF.prototype={
gI(a){return A.p.prototype.gI.call(this,0)},
C(a){return"null"}}
A.p.prototype={$ip:1,
V(a,b){return this===b},
gI(a){return A.fw(this)},
C(a){return"Instance of '"+A.il(this)+"'"},
gaq(a){return A.DA(this)},
toString(){return this.C(this)}}
A.iR.prototype={
C(a){return""},
$id0:1}
A.is.prototype={
gj6(){var s=this.gfH()
if($.ja()===1e6)return s
return s*1000},
gj7(){var s=this.gfH()
if($.ja()===1000)return s
return B.b.a4(s,1000)},
ei(){var s=this,r=s.b
if(r!=null){s.a=s.a+($.uz.$0()-r)
s.b=null}},
gfH(){var s=this.b
if(s==null)s=$.uz.$0()
return s-this.a}}
A.d_.prototype={
gq(a){return new A.fy(this.a)},
gG(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.f(A.K("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.x5(q,r)}return r}}
A.fy.prototype={
gn(){return this.d},
k(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.x5(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iH:1}
A.bd.prototype={
gm(a){return this.a.length},
C(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.jV.prototype={
C(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.t9.prototype={
$1(a){var s,r,q,p
if(A.xz(a))return a
s=this.a
if(s.u(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.l(0,a,r)
for(s=a.gaa(),s=s.gq(s);s.k();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.l(0,a,p)
B.a.A(p,J.hw(a,this,t.z))
return p}else return a},
$S:23}
A.ty.prototype={
$1(a){return this.a.dW(this.b.i("0/?").a(a))},
$S:34}
A.tz.prototype={
$1(a){if(a==null)return this.a.fE(new A.jV(a===undefined))
return this.a.fE(a)},
$S:34}
A.r9.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.xy(a))return a
s=this.a
a.toString
if(s.u(a))return s.h(0,a)
if(a instanceof Date)return new A.bs(A.vS(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.f(A.bb("structured clone of RegExp",null))
if(a instanceof Promise)return A.yp(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.u(q,q)
s.l(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.a7(o),q=s.gq(o);q.k();)n.push(A.xX(q.gn()))
for(m=0;m<s.gm(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.l(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.l(0,a,p)
i=A.m(a.length)
for(s=J.x(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:23}
A.lS.prototype={
ho(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.f(A.aM("No source of cryptographically secure random numbers available."))},
jH(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.f(A.A1("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.l(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.m(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bP(B.d1.gK(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.hI.prototype={}
A.jB.prototype={
hl(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.f(B.ci)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.f(B.ck)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.f(B.cj)
j=B.b.a6(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.l5.prototype={}
A.n0.prototype={
j1(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.W
try{s=A.DC("zlib",!1,r,new A.n1(this,a,b,!1,!1))
return s}finally{a.sdU(q)}},
hQ(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=a.c,h=a.d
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
i=a.ea()
r=this.a
A.r(A.ji("zlib stream needs a preset dictionary"))
if(A.y2(r,1)!==i)A.r(A.ji("zlib stream needs another preset dictionary"))}m=b instanceof A.cY&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cY(new Uint8Array(i),B.I)}l=new A.jD(a,i,!0)
l.iA(r)
l.i8()
k=l.c.bW()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.ea()
break A}if(!l.f){b.bb(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.bb(k)
return!1}a.ea()
s=k
break A}if(s!=null)b.bb(s)
return!0}}
A.n1.prototype={
$0(){var s=this
return s.a.hQ(s.b,s.c,s.d,s.e)},
$S:24}
A.l7.prototype={}
A.n2.prototype={
j9(a,b,c,d,e){var s=b.a
b.a=B.W
try{this.iP(a,b,c,e)}finally{b.sdU(s)}},
iP(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.F(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.b.ag(q+o,31)!==0;)++p
b.F(o)
n=a.c
m=A.Dv(a)
a.c=n
o=d==null?15:d
l=a.gm(0)
A.zt(a,this.a,l,6,b,o)
b.bc(m)}}
A.ek.prototype={
b_(){return"_DeflateFlushMode."+this.b}}
A.jt.prototype={
ia(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.f(A.bb("Invalid Deflate parameters",null))
r=m.i5(a)
if(r==null)return!1
$.cK.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(c!=null&&c>=0){s=c+262
q=9
for(;;){if(!(q<d&&B.b.bG(1,q)<=s))break;++q}s=c+2
p=10
for(;;){if(!(p<14&&B.b.bG(1,p)<s))break;++p}o=p
d=q}else o=14
m.as=d
s=m.Q=B.b.bG(1,d)
m.at=s-1
m.db=15
m.cy=32768
m.dx=32767
m.dy=5
m.ax=new Uint8Array(s*2)
m.ch=new Uint16Array(s)
m.CW=new Uint16Array(32768)
s=m.y1=B.b.bG(1,o)
n=s*4
m.f=new Uint8Array(n)
m.r=n
m.cN=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.yW()
s=m.R8
s.a=m.p2
s.c=$.yV()
s=m.RG
s.a=m.p3
s.c=$.yU()
m.aP=m.aO=0
m.ce=8
m.eL()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
hS(a){var s,r,q,p,o=this,n=o.x
n===$&&A.j()
if(n!==0)o.du()
n=o.a
s=n.c
n=n.d
n===$&&A.j()
r=!0
if(s>=n){n=o.k2
n===$&&A.j()
if(n===0)n=a!==B.al&&o.c!==666
else n=r}else n=r
if(n){switch($.cK.c8().e){case 0:q=o.hV(a)
break
case 1:q=o.hT(a)
break
case 2:q=o.hU(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.eQ){o.am(2,3)
n=$.ud()
o.bN(256,n)
o.fw()
s=o.ce
s===$&&A.j()
r=o.aP
r===$&&A.j()
if(1+s+10-r<9){o.am(2,3)
o.bN(256,n)
o.fw()}o.ce=7}else{o.fg(0,0,!1)
if(a===B.eR){n=o.cy
n===$&&A.j()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.j()
s.$flags&2&&A.l(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.du()}}if(a!==B.ab)return 0
return 1},
eL(){var s=this,r=s.p1
r===$&&A.j()
B.u.aG(r,0,572,0)
r=s.p2
r===$&&A.j()
B.u.aG(r,0,60,0)
r=s.p3
r===$&&A.j()
B.u.aG(r,0,38,0)
r=s.p1
r.$flags&2&&A.l(r)
r[512]=1
s.y2=s.cO=s.b6=s.bR=0},
dK(a,b){var s,r,q,p,o,n,m=this.ry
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
o=A.vT(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.vT(a,s,m[r],p))break
o=m[r]
q&2&&A.l(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.l(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
f6(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
if(1>=h)return A.a(a,1)
s=a[1]
if(s===0){r=138
q=3}else{r=7
q=4}p=(b+1)*2+1
a.$flags&2&&A.l(a)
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
p.$flags&2&&A.l(p)
p[l]=i+m}else if(s!==0){if(s!==n){p===$&&A.j()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.l(p)
p[l]=i+1}p===$&&A.j()
l=p[32]
p.$flags&2&&A.l(p)
p[32]=l+1}else if(m<=10){p===$&&A.j()
l=p[34]
p.$flags&2&&A.l(p)
p[34]=l+1}else{p===$&&A.j()
l=p[36]
p.$flags&2&&A.l(p)
p[36]=l+1}}if(k===0){q=j
r=138}else if(s===k){q=j
r=6}else{r=7
q=4}n=s
m=0}},
hw(){var s,r,q=this,p=q.p1
p===$&&A.j()
s=q.p4.b
s===$&&A.j()
q.f6(p,s)
s=q.p2
s===$&&A.j()
p=q.R8.b
p===$&&A.j()
q.f6(s,p)
q.RG.dj(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.j()
s=$.vv()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.b6
p===$&&A.j()
q.b6=p+(3*(r+1)+5+5+4)
return r},
ix(a,b,c){var s,r,q,p,o=this
o.am(a-257,5)
s=b-1
o.am(s,5)
o.am(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.j()
p=$.vv()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.am(q[p],3)}q=o.p1
q===$&&A.j()
o.f7(q,a-1)
q=o.p2
q===$&&A.j()
o.f7(q,s)},
f7(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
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
g.am(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.j()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.am(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.j()
g.am(m[32]&65535,m[33]&65535)
g.am(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.j()
g.am(m[34]&65535,m[35]&65535)
g.am(n-3,3)}else{m===$&&A.j()
g.am(m[36]&65535,m[37]&65535)
g.am(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
ip(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.j()
r=q.x
r===$&&A.j()
B.f.al(s,r,r+c,a,b)
q.x=q.x+c},
aV(a){var s,r=this.f
r===$&&A.j()
s=this.x
s===$&&A.j()
this.x=s+1
r.$flags&2&&A.l(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bN(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.am(s&65535,b[r]&65535)},
am(a,b){var s,r=this,q=r.aP
q===$&&A.j()
s=r.aO
if(q>16-b){s===$&&A.j()
q=r.aO=(s|B.b.a6(a,q)&65535)>>>0
r.aV(q)
r.aV(A.bo(q,8))
r.aO=A.bo(a,16-r.aP)
r.aP=r.aP+(b-16)}else{s===$&&A.j()
r.aO=(s|B.b.a6(a,q)&65535)>>>0
r.aP=q+b}},
ca(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.j()
s=n.cN
s===$&&A.j()
r=n.y2
r===$&&A.j()
r=s+r*2
s=A.bo(a,8)
m.$flags&2&&A.l(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cN
m=n.y2
r=r+m*2+1
s.$flags&2&&A.l(s)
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
m.$flags&2&&A.l(m)
m[s]=r+1}else{m=n.cO
m===$&&A.j()
n.cO=m+1
m=n.p1
m===$&&A.j()
s=$.vx()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.l(m)
m[s]=r+1
r=n.p2
r===$&&A.j()
s=A.wH(a-1)*2
if(!(s<122))return A.a(r,s)
m=r[s]
r.$flags&2&&A.l(r)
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
r=$.uc()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.bo(p,3)
r=n.cO
r===$&&A.j()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.j()
return m===s-1},
ez(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.j()
if(j!==0){s=0
do{j=k.f
j===$&&A.j()
r=k.cN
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
if(o===0)k.bN(n,a)
else{j=$.vx()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bN(m+256+1,a)
j=$.vw()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.yS()
if(!(m<j.length))return A.a(j,m)
k.am(n-j[m],l)}--o
m=A.wH(o)
k.bN(m,b)
j=$.uc()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.yR()
if(!(m<j.length))return A.a(j,m)
k.am(o-j[m],l)}}}while(s<k.y2)}k.bN(256,a)
if(513>=a.length)return A.a(a,513)
k.ce=a[513]},
he(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.j()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.j()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.j()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.bo(o,2)?0:1},
fw(){var s=this,r=s.aP
r===$&&A.j()
if(r===16){r=s.aO
r===$&&A.j()
s.aV(r)
s.aV(A.bo(r,8))
s.aP=s.aO=0}else if(r>=8){r=s.aO
r===$&&A.j()
s.aV(r)
s.aO=A.bo(s.aO,8)
s.aP=s.aP-8}},
er(){var s=this,r=s.aP
r===$&&A.j()
if(r>8){r=s.aO
r===$&&A.j()
s.aV(r)
s.aV(A.bo(r,8))}else if(r>0){r=s.aO
r===$&&A.j()
s.aV(r)}s.aP=s.aO=0},
bu(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.j()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.j()
m=r-m
r=n.k4
r===$&&A.j()
if(r>0){if(n.y===2)n.he()
n.p4.dj(n)
n.R8.dj(n)
q=n.hw()
r=n.b6
r===$&&A.j()
p=A.bo(r+3+7,3)
r=n.bR
r===$&&A.j()
o=A.bo(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.fg(s,m,a)
else if(o===p){n.am(2+(a?1:0),3)
n.ez($.ud(),$.vy())}else{n.am(4+(a?1:0),3)
m=n.p4.b
m===$&&A.j()
s=n.R8.b
s===$&&A.j()
n.ix(m+1,s+1,q+1)
s=n.p1
s===$&&A.j()
m=n.p2
m===$&&A.j()
n.ez(s,m)}n.eL()
if(a)n.er()
n.fr=n.id
n.du()},
hV(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.j()
s=m-5
s=65535>s?s:65535
for(m=a===B.al;;){r=n.k2
r===$&&A.j()
if(r<=1){n.dt()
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
n.bu(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.j()
if(r-q>=o-262)n.bu(!1)}m=a===B.ab
n.bu(m)
return m?3:1},
fg(a,b,c){var s,r=this
r.am(c?1:0,3)
r.er()
r.ce=8
r.aV(b)
r.aV(A.bo(b,8))
s=(~b>>>0)+65536&65535
r.aV(s)
r.aV(A.bo(s,8))
s=r.ax
s===$&&A.j()
r.ip(s,a,b)},
dt(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
B.f.al(r,0,s,r,s)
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
n&2&&A.l(r)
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
q&2&&A.l(s)
s[m]=n}while(--l,l!==0)
p+=o}}s=g.c
r=g.d
r===$&&A.j()
if(s>=r)return
s=h.ax
s===$&&A.j()
l=h.ir(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.j()
i=B.b.a6(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.j()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
hT(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a===B.al,r=0;;){q=i.k2
q===$&&A.j()
if(q<262){i.dt()
q=i.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=i.cx
q===$&&A.j()
p=i.dy
p===$&&A.j()
p=B.b.a6(q,p)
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
m.$flags&2&&A.l(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.l(n)
n[q]=o}if(r!==0){q=i.id
q===$&&A.j()
p=i.Q
p===$&&A.j()
p=(q-r&65535)<=p-262
q=p}else q=!1
if(q){q=i.ok
q===$&&A.j()
if(q!==2)i.fx=i.eS(r)}q=i.fx
q===$&&A.j()
p=i.id
if(q>=3){p===$&&A.j()
k=i.ca(p-i.k1,q-3)
q=i.k2
p=i.fx
q-=p
i.k2=q
o=$.cK.b
if(o===$.cK)A.r(A.jP(""))
if(p<=o.b&&q>=3){q=i.fx=p-1
do{p=i.id=i.id+1
o=i.cx
o===$&&A.j()
n=i.dy
n===$&&A.j()
n=B.b.a6(o,n)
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
l.$flags&2&&A.l(l)
if(!(j>=0&&j<l.length))return A.a(l,j)
l[j]=n
m.$flags&2&&A.l(m)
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
m=B.b.a6(n,m);++q
if(!(q<o))return A.a(p,q)
q=p[q]
p=i.dx
p===$&&A.j()
i.cx=((m^q&255)&p)>>>0}}else{q=i.ax
q===$&&A.j()
p===$&&A.j()
if(!(p>=0&&p<q.length))return A.a(q,p)
k=i.ca(0,q[p]&255)
i.k2=i.k2-1
i.id=i.id+1}if(k)i.bu(!1)}s=a===B.ab
i.bu(s)
return s?3:1},
hU(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.al,r=0;;){q=h.k2
q===$&&A.j()
if(q<262){h.dt()
q=h.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=h.cx
q===$&&A.j()
p=h.dy
p===$&&A.j()
p=B.b.a6(q,p)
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
m.$flags&2&&A.l(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.l(n)
n[q]=o}q=h.fx
q===$&&A.j()
h.k3=q
h.fy=h.k1
h.fx=2
p=!1
if(r!==0){o=$.cK.b
if(o===$.cK)A.r(A.jP(""))
if(q<o.b){q=h.id
q===$&&A.j()
p=h.Q
p===$&&A.j()
p=(q-r&65535)<=p-262
q=p}else q=p}else q=p
p=2
if(q){q=h.ok
q===$&&A.j()
if(q!==2){q=h.eS(r)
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
j=h.ca(q-1-h.fy,p-3)
p=h.k2
q=h.k3
h.k2=p-(q-1)
q=h.k3=q-2
do{p=h.id=h.id+1
if(p<=k){o=h.cx
o===$&&A.j()
n=h.dy
n===$&&A.j()
n=B.b.a6(o,n)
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
l.$flags&2&&A.l(l)
if(!(i>=0&&i<l.length))return A.a(l,i)
l[i]=n
m.$flags&2&&A.l(m)
m[o]=p}}while(q=h.k3=q-1,q!==0)
h.go=0
h.fx=2
h.id=p+1
if(j)h.bu(!1)}else{q=h.go
q===$&&A.j()
if(q!==0){q=h.ax
q===$&&A.j()
p=h.id
p===$&&A.j();--p
if(!(p>=0&&p<q.length))return A.a(q,p)
if(h.ca(0,q[p]&255))h.bu(!1)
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
h.ca(0,s[q]&255)
h.go=0}s=a===B.ab
h.bu(s)
return s?3:1},
eS(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.cK.c8().d,a0=b.id
a0===$&&A.j()
s=b.k3
s===$&&A.j()
r=b.Q
r===$&&A.j()
r-=262
q=a0>r?a0-r:0
p=$.cK.c8().c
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
if(b.k3>=$.cK.c8().a)a=a>>>2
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
ir(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.j()
s=r>=s}else s=!0
if(s)return 0
q=m.a.e9(c)
p=q.gm(0)
if(p===0)return 0
o=q.h4()
n=o.length
if(p>n)p=n
B.f.aD(a,b,b+p,o)
m.e+=p
m.d=A.Dw(o,m.d)
return p},
du(){var s,r=this,q=r.x
q===$&&A.j()
s=r.f
s===$&&A.j()
r.b.cm(s,q)
s=r.w
s===$&&A.j()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
i5(a){switch(a){case 0:return new A.bJ(0,0,0,0,0)
case 1:return new A.bJ(4,4,8,4,1)
case 2:return new A.bJ(4,5,16,8,1)
case 3:return new A.bJ(4,6,32,32,1)
case 4:return new A.bJ(4,4,16,16,2)
case 5:return new A.bJ(8,16,32,32,2)
case 6:return new A.bJ(8,16,128,128,2)
case 7:return new A.bJ(8,32,128,256,2)
case 8:return new A.bJ(32,128,258,1024,2)
case 9:return new A.bJ(32,258,258,4096,2)}return null}}
A.bJ.prototype={}
A.lR.prototype={
i3(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
a3===$&&A.j()
s=a2.c
s===$&&A.j()
r=s.a
q=s.b
p=s.c
o=s.e
for(s=a4.rx,n=s.$flags|0,m=0;m<=15;++m){n&2&&A.l(s)
s[m]=0}l=a4.ry
k=a4.x1
k===$&&A.j()
if(!(k>=0&&k<573))return A.a(l,k)
j=l[k]*2+1
a3.$flags&2&&A.l(a3)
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
m=o}a3.$flags&2&&A.l(a3)
a3[d]=m
c=a2.b
c===$&&A.j()
if(f>c)continue
if(!(m<16))return A.a(s,m)
c=s[m]
n&2&&A.l(s)
s[m]=c+1
if(f>=p){c=f-p
if(!(c>=0&&c<j))return A.a(q,c)
b=q[c]}else b=0
if(!(e>=0&&e<i))return A.a(a3,e)
a=a3[e]
e=a4.b6
e===$&&A.j()
a4.b6=e+a*(m+b)
if(k){e=a4.bR
e===$&&A.j()
if(!(d<r.length))return A.a(r,d)
a4.bR=e+a*(r[d]+b)}}if(g===0)return
m=o-1
do{a0=m
for(;;){if(!(a0>=0&&a0<16))return A.a(s,a0)
k=s[a0]
if(!(k===0))break;--a0}n&2&&A.l(s)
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
if(j!==m){e=a4.b6
e===$&&A.j()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.b6=e+(m-j)*a3[n]
a3.$flags&2&&A.l(a3)
a3[k]=m}--f}}},
dj(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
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
o&2&&A.l(p)
if(!(i>=0&&i<573))return A.a(p,i)
p[i]=k
m&2&&A.l(n)
if(!(k<573))return A.a(n,k)
n[k]=0
j=k}else{++i
l&2&&A.l(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=0}}for(i=r!=null;h=a1.to,h<2;){++h
a1.to=h
if(j<2){++j
g=j}else g=0
o&2&&A.l(p)
if(!(h>=0))return A.a(p,h)
p[h]=g
h=g*2
l&2&&A.l(a0)
if(!(h>=0&&h<s))return A.a(a0,h)
a0[h]=1
m&2&&A.l(n)
if(!(g>=0))return A.a(n,g)
n[g]=0
f=a1.b6
f===$&&A.j()
a1.b6=f-1
if(i){f=a1.bR
f===$&&A.j();++h
if(!(h<r.length))return A.a(r,h)
a1.bR=f-r[h]}}a.b=j
for(k=B.b.a4(h,2);k>=1;--k)a1.dK(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.l(p)
p[1]=i
a1.dK(a0,1)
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
l&2&&A.l(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=f+c
if(!(k>=0&&k<573))return A.a(n,k)
c=n[k]
if(!(e>=0&&e<573))return A.a(n,e)
f=n[e]
i=c>f?c:f
m&2&&A.l(n)
if(!(g<573))return A.a(n,g)
n[g]=i+1;++h;++d
if(!(d<s))return A.a(a0,d)
a0[d]=g
if(!(h<s))return A.a(a0,h)
a0[h]=g
b=g+1
p[1]=g
a1.dK(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.i3(a1)
A.Al(a0,j,a1.rx)}}
A.mF.prototype={}
A.jD.prototype={
iA(a){return},
hM(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gm(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.bb(A.a5(p,s,s+r))
if(b>r)q.c.d4(a,b-r)
return!0},
gb3(){var s=this.a
if(s==null)return s
s.d===$&&A.j()
return s},
i8(){var s,r,q,p=this
p.y=p.x=0
if(p.gb3()==null)return
s=p.c
if(!(s instanceof A.cY)){p.d=s
p.c=A.k0(B.I,32768)
p.w=0}try{for(;;){r=p.gb3()
q=r.c
r=r.d
r===$&&A.j()
if(!(q<r))break
if(!p.ik())return
p.eG(32768)}}finally{p.eG(0)
p.c=s
p.d=null}},
eG(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.lC.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.bW()
o.bb(A.a5(q,0,r))
p=A.k0(B.I,2097152)
p.bb(A.a5(q,r,null))
this.c=p},
ik(){var s,r,q,p=this,o=p.gb3()
if(o!=null){s=o.c
r=o.d
r===$&&A.j()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aW(3)
s=(q&1)===0
switch(B.b.E(q,1)){case 0:if(p.im()===-1)return!1
break
case 1:if(p.eE($.yE(),$.yD())===-1)return!1
break
case 2:if(p.il()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
aW(a){var s,r,q,p,o=this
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
o.x=(s|B.b.a6(q,r))>>>0
o.y=r+8}r=o.x
p=B.b.bG(1,a)
o.x=B.b.bH(r,a)
o.y=s-a
return(r&p-1)>>>0},
dM(a){var s,r,q,p,o,n,m=this,l=a.a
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
m.x=(r|B.b.a6(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.b.a6(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.b.bH(r,n)
m.y-=n
return o&65535},
im(){var s,r,q=this
q.y=q.x=0
s=q.aW(16)
if(s!==(q.aW(16)^65535)>>>0)return-1
if(s>q.gb3().gm(0))return-1
r=q.gb3().e9(s)
q.c.ed(r)
return 0},
il(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aW(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.aW(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.aW(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.aW(3)
if(o===-1)return-1
n=B.bf[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.fc(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bP(B.f.gK(l),0,f)
j=J.bP(B.f.gK(l),f,s)
if(g.i9(n,m,l)===-1)return-1
i=g.fb(k)
n=i==null
h=n?null:g.fb(j)
if(n||h==null)return-1
return g.eE(i,h)},
fc(a,b){var s,r
t.L.a(a)
try{s=A.uq(a,b)
return s}catch(r){if(A.ax(r) instanceof A.cg)throw r
else throw r}},
fb(a){return this.fc(a,!1)},
eE(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.dM(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.F(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.bh,r)
q=i.aW(B.bh[r])
if(q<0)return-1
if(!(r<29))return A.a(B.bg,r)
p=B.bg[r]+q
o=i.dM(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.aw,o)
n=i.aW(B.aw[o])
if(n<0)return-1
m=B.cP[o]+n
if(m>=1){l=i.c
l=m>l.gm(l)-i.w}else l=!0
if(l){if(!i.hM(m,p))return-1
continue}i.c.d4(m,p)}while(l=i.y,l>=8){i.y=l-8
l=i.gb3()
k=l.c
if(1>=k)l.c=0
else{j=l.d
j===$&&A.j()
if(1<=k-j)l.c=j
else l.c=k-1}}return 0},
i9(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.dM(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.aW(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.l(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aW(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.l(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aW(7)
if(o===-1)return-1
o+=11
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.l(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
default:if(q<0||q>15)return-1
l=r+1
c.$flags&2&&A.l(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=q
r=l
s=q
break}}return 0}}
A.l4.prototype={
j0(a,b){var s,r=null
t.L.a(a)
s=A.k0(B.I,b>=0&&b<32768?b:r)
this.j2(A.jE(a,B.I,r,r),s,b,!1,r,!1)
return s.bW()},
j2(a,b,c,d,e,f){return A.Dl(b,c,new A.l6(this,a,!1,!1,e))}}
A.l6.prototype={
$1(a){var s=this
return A.Em(null).j1(s.b,a,s.d,s.e,s.c)},
$S:94}
A.i8.prototype={
cu(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.f(A.um("The decoded data is larger than the "+s+" bytes allowed"))}},
gm(a){return this.b.b},
F(a){this.cu(1)
this.b.F(a)},
cm(a,b){t.L.a(a)
this.cu(a.length)
this.b.cm(a,b)},
bb(a){return this.cm(a,null)},
ed(a){this.cu(a.gm(0))
this.b.ed(a)},
d4(a,b){this.cu(b)
this.b.d4(a,b)},
d8(a,b){return this.b.d8(a,b)}}
A.e_.prototype={}
A.hx.prototype={}
A.eK.prototype={}
A.eM.prototype={
b_(){return"ByteOrder."+this.b}}
A.lv.prototype={}
A.hX.prototype={
gm(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
hi(a,b){var s,r=this,q=r.b
if(q==null)return A.jE(A.b([],t.t),B.I,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.j()
a=s-b}return A.jE(q,r.a,a,b)},
cZ(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
h4(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gm(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.f(A.au(q,0,r,"position",null))
return J.bP(B.f.gK(n),o.b.byteOffset+o.c,s)}}
A.hY.prototype={
ea(){var s=this,r=s.cZ(),q=s.cZ(),p=s.cZ(),o=s.cZ()
if(s.a===B.W)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
e9(a){var s=this,r=s.hi(a,s.c)
s.c=s.c+r.gm(0)
return r},
sdU(a){this.a=t.aO.a(a)}}
A.cY.prototype={
bW(){return J.bP(B.f.gK(this.c),this.c.byteOffset,this.b)},
F(a){var s,r,q=this
if(q.b===q.c.length)q.hZ()
s=q.c
r=q.b++
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
cm(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.cz(r-p)
B.f.aD(q,s,r,a)
o.b+=b},
bb(a){return this.cm(a,null)},
ed(a){var s,r,q,p,o=this,n=a.gm(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.cz(r-p)
p=a.b
if(p!=null)B.f.al(q,s,r,p,a.c)
o.b+=n
return},
d4(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.cz(r-p)
o=s-a
if(a>=b)B.f.al(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.l(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
d8(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.bP(B.f.gK(s.c),s.c.byteOffset+a,b-a)},
cz(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.f.aD(s,0,this.b,r)
this.c=s},
hZ(){return this.cz(null)},
gm(a){return this.b}}
A.dp.prototype={
bc(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.W){s.F(q)
s.F(p)
s.F(o)
s.F(r)}else{s.F(r)
s.F(o)
s.F(p)
s.F(q)}},
bW(){return this.d8(0,this.gm(this))},
sdU(a){this.a=t.aO.a(a)}}
A.bt.prototype={
V(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.bt){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gI(a){return A.L(this.a)},
C(a){return A.BA(this.a)}}
A.f1.prototype={$ic7:1}
A.dh.prototype={
ad(a){var s,r,q,p
t.L.a(a)
s=new A.f1()
r=this.c1(s)
if(r.w)A.r(A.K("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.em(a,0,p)
r.bx()
p=s.a
p.toString
return p}}
A.hM.prototype={
em(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.f.al(r,s,o,a,p)
n.e=o
return}B.f.al(r,s,q,a,p)
p+=q-s
n.dL()}},
dL(){var s,r=this,q=r.f,p=r.c,o=B.an===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.l(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.h6(q)},
bx(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.r(A.aM("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.l(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.f.aG(s,q,p,0)
j.dL()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.f.aG(s,r,n,0)
m=B.b.a4(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.an===s
p=n+4
k=r.$flags|0
if(s===B.X){k&2&&A.l(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.l(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.dL()
j.e=0
s=j.a
r=j.hx()
if(s.a!=null)A.r(A.K("add may only be called once."))
s.a=new A.bt(r)},
hx(){var s,r,q,p,o,n,m
if(this.b===$.yC())return J.bO(B.w.gK(this.gdY()))
s=this.gdY()
r=s.byteLength
q=new Uint8Array(r)
p=J.jc(B.f.gK(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.l(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.iH.prototype={
c1(a){var s,r,q,p
t.bL.a(a)
s=new Uint32Array(A.Q(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.iI(s,r,a,B.X,J.jc(B.f.gK(q)),q,p,8)}}
A.iJ.prototype={
h6(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
if(15>=b)return A.a(a,15)
s=this.z
r=this.y
if(7>=r.length)return A.a(r,7)
for(q=s.$flags|0,p=0;p<16;++p){if(!(p<b))return A.a(a,p)
o=a[p]
q&2&&A.l(s)
s[p]=o}for(p=16;p<64;++p){b=s[p-2]
o=s[p-7]
n=s[p-15]
m=s[p-16]
q&2&&A.l(s)
s[p]=((((b>>>17|b<<15)^(b>>>19|b<<13)^b>>>10)>>>0)+o>>>0)+((((n>>>7|n<<25)^(n>>>18|n<<14)^n>>>3)>>>0)+m>>>0)>>>0}l=r[0]
k=r[1]
j=r[2]
i=r[3]
h=r[4]
g=r[5]
f=r[6]
e=r[7]
for(d=l,p=0;p<64;p+=8){c=(e+(((h>>>6|h<<26)^(h>>>11|h<<21)^(h>>>25|h<<7))>>>0)>>>0)+(((h&g^~h&f)>>>0)+(B.q[p]+s[p]>>>0)>>>0)>>>0
i=i+c>>>0
b=d&k
e=c+((((d>>>2|d<<30)^(d>>>13|d<<19)^(d>>>22|d<<10))>>>0)+((b^d&j^k&j)>>>0)>>>0)>>>0
q=p+1
if(!(q<64))return A.a(B.q,q)
c=(f+(((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))>>>0)>>>0)+(((i&h^~i&g)>>>0)+(B.q[q]+s[q]>>>0)>>>0)>>>0
j=j+c>>>0
q=e&d
f=c+((((e>>>2|e<<30)^(e>>>13|e<<19)^(e>>>22|e<<10))>>>0)+((q^e&k^b)>>>0)>>>0)>>>0
b=p+2
if(!(b<64))return A.a(B.q,b)
c=(g+(((j>>>6|j<<26)^(j>>>11|j<<21)^(j>>>25|j<<7))>>>0)>>>0)+(((j&i^~j&h)>>>0)+(B.q[b]+s[b]>>>0)>>>0)>>>0
k=k+c>>>0
b=f&e
g=c+((((f>>>2|f<<30)^(f>>>13|f<<19)^(f>>>22|f<<10))>>>0)+((b^f&d^q)>>>0)>>>0)>>>0
q=p+3
if(!(q<64))return A.a(B.q,q)
c=(h+(((k>>>6|k<<26)^(k>>>11|k<<21)^(k>>>25|k<<7))>>>0)>>>0)+(((k&j^~k&i)>>>0)+(B.q[q]+s[q]>>>0)>>>0)>>>0
d=d+c>>>0
q=g&f
h=c+((((g>>>2|g<<30)^(g>>>13|g<<19)^(g>>>22|g<<10))>>>0)+((q^g&e^b)>>>0)>>>0)>>>0
b=p+4
if(!(b<64))return A.a(B.q,b)
c=(i+(((d>>>6|d<<26)^(d>>>11|d<<21)^(d>>>25|d<<7))>>>0)>>>0)+(((d&k^~d&j)>>>0)+(B.q[b]+s[b]>>>0)>>>0)>>>0
e=e+c>>>0
b=h&g
i=c+((((h>>>2|h<<30)^(h>>>13|h<<19)^(h>>>22|h<<10))>>>0)+((b^h&f^q)>>>0)>>>0)>>>0
q=p+5
if(!(q<64))return A.a(B.q,q)
c=(j+(((e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7))>>>0)>>>0)+(((e&d^~e&k)>>>0)+(B.q[q]+s[q]>>>0)>>>0)>>>0
f=f+c>>>0
q=i&h
j=c+((((i>>>2|i<<30)^(i>>>13|i<<19)^(i>>>22|i<<10))>>>0)+((q^i&g^b)>>>0)>>>0)>>>0
b=p+6
if(!(b<64))return A.a(B.q,b)
c=(k+(((f>>>6|f<<26)^(f>>>11|f<<21)^(f>>>25|f<<7))>>>0)>>>0)+(((f&e^~f&d)>>>0)+(B.q[b]+s[b]>>>0)>>>0)>>>0
g=g+c>>>0
b=j&i
k=c+((((j>>>2|j<<30)^(j>>>13|j<<19)^(j>>>22|j<<10))>>>0)+((b^j&h^q)>>>0)>>>0)>>>0
q=p+7
if(!(q<64))return A.a(B.q,q)
c=(d+(((g>>>6|g<<26)^(g>>>11|g<<21)^(g>>>25|g<<7))>>>0)>>>0)+(((g&f^~g&e)>>>0)+(B.q[q]+s[q]>>>0)>>>0)>>>0
h=h+c>>>0
d=c+((((k>>>2|k<<30)^(k>>>13|k<<19)^(k>>>22|k<<10))>>>0)+((k&j^k&i^b)>>>0)>>>0)>>>0}r.$flags&2&&A.l(r)
r[0]=d+l>>>0
r[1]=k+r[1]>>>0
r[2]=j+r[2]>>>0
r[3]=i+r[3]>>>0
r[4]=h+r[4]>>>0
r[5]=g+r[5]>>>0
r[6]=f+r[6]>>>0
r[7]=e+r[7]>>>0}}
A.iI.prototype={
gdY(){return this.y}}
A.iK.prototype={
c1(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.Q(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.io(s,r,q,a,B.X,J.jc(B.f.gK(p)),p,o,16)}}
A.iL.prototype={
c1(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.Q(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.ip(s,r,q,a,B.X,J.jc(B.f.gK(p)),p,o,16)}}
A.iM.prototype={
gdY(){return J.uf(B.w.gK(this.y),0,this.gfG())},
h6(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
for(s=this.z,r=a5.length,q=s.$flags|0,p=0;p<32;++p){if(!(p<r))return A.a(a5,p)
o=a5[p]
q&2&&A.l(s)
s[p]=o}for(r=this.Q,o=r.$flags|0,p=32;p<160;p+=2){n=p-4
m=s[n]
o&2&&A.l(r)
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
q&2&&A.l(s)
if(!(m<160))return A.a(s,m)
s[m]=k+j
j=r[30]
k=r[32]
n=s[m]<r[31]?1:0
s[p]=j+k+n}q=this.y
B.w.aD(r,12,28,q)
for(p=0;p<160;p+=2){n=r[20]
o&2&&A.l(r)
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
i=$.yY()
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
q.$flags&2&&A.l(q)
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
A.io.prototype={
gfG(){return 12}}
A.ip.prototype={
gfG(){return 16}}
A.ag.prototype={
k(){var s=this.b
return++this.a<s.gm(s)},
gn(){return this.b.h(0,this.a)},
$iH:1}
A.c2.prototype={
b_(){return"ChannelOrder."+this.b}}
A.eP.prototype={
ac(){return new A.eP(new Uint16Array(A.Q(this.a)))},
gR(){return B.T},
gm(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.aK
r=r!=null?r:A.b2()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
l(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.cM(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s,r=this.a
if(!B.u.gL(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.aK
s=s!=null?s:A.b2()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gU(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aK
r=r!=null?r:A.b2()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.aK
r=r!=null?r:A.b2()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aK
r=r!=null?r:A.b2()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.aK
r=r!=null?r:A.b2()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gH(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.aK
r=r!=null?r:A.b2()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.aK
r=r!=null?r:A.b2()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga8(){return this.gH()/1},
gab(){return this.a.length===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a.length){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.eQ.prototype={
ac(){return new A.eQ(new Float32Array(A.Q(this.a)))},
gR(){return B.Q},
gm(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
l(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.l(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gM(){var s=this.a
if(!B.F.gL(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gU(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gH(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga8(){return this.gH()/1},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.F.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.aw(this)
return s},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a.length){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.eR.prototype={
ac(){return new A.eR(new Float64Array(A.Q(this.a)))},
gR(){return B.R},
gm(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
l(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.l(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gM(){var s=this.a
if(!B.ai.gL(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gU(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gH(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga8(){return this.gH()/1},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.ai.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.aw(this)
return s},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a.length){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.eS.prototype={
ac(){return new A.eS(new Int16Array(A.Q(this.a)))},
gR(){return B.a3},
gm(a){return this.a.length},
gP(){return 32767},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
l(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.aG.gL(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gU(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gH(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga8(){return this.gH()/32767},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.aG.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.aw(this)
return s},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a.length){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.eT.prototype={
ac(){return new A.eT(new Int32Array(A.Q(this.a)))},
gR(){return B.a4},
gm(a){return this.a.length},
gP(){return 2147483647},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
l(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.aa.gL(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gU(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gH(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga8(){return this.gH()/2147483647},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.aa.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.aw(this)
return s},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a.length){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.eU.prototype={
ac(){return new A.eU(new Int8Array(A.Q(this.a)))},
gR(){return B.a2},
gm(a){return this.a.length},
gP(){return 127},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
l(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.aH.gL(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gU(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gH(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga8(){return this.gH()/127},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.aH.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.aw(this)
return s},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a.length){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.eV.prototype={
ac(){var s=this.b
s===$&&A.j()
return new A.eV(this.a,s)},
gR(){return B.O},
gP(){return 1},
gX(){return null},
bD(a){var s
if(a<this.a){s=this.b
s===$&&A.j()
s=B.b.bg(s,7-a)&1}else s=0
return s},
hC(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.j()
this.b=b!==0?(s|B.b.a6(1,a))>>>0:(s&~(B.b.a6(1,a)&255))>>>0},
h(a,b){return this.bD(b)},
l(a,b,c){return this.hC(b,c)},
gM(){return this.bD(0)},
gU(){return this.bD(this.a===2?0:1)},
gS(){return this.bD(this.a===2?0:2)},
gH(){return this.bD(this.a===2?1:3)},
ga8(){return this.bD(this.a===2?1:3)/1},
gab(){return this.a===2?this.bD(0):A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1,
gm(a){return this.a}}
A.eW.prototype={
ac(){return new A.eW(new Uint16Array(A.Q(this.a)))},
gR(){return B.a0},
gm(a){return this.a.length},
gP(){return 65535},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
l(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.u.gL(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gU(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gH(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga8(){return this.gH()/65535},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.u.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.aw(this)
return s},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a.length){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.eX.prototype={
ac(){var s=this.b
s===$&&A.j()
return new A.eX(this.a,s)},
gR(){return B.P},
gP(){return 3},
gX(){return null},
bE(a){var s
if(a<this.a){s=this.b
s===$&&A.j()
s=B.b.bg(s,6-(a<<1>>>0))&3}else s=0
return s},
hD(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.b7,a)
s=B.b7[a]
r=B.c.B(b)
q=this.b
q===$&&A.j()
this.b=(q&s|B.b.a6(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.bE(b)},
l(a,b,c){return this.hD(b,c)},
gM(){return this.bE(0)},
gU(){return this.bE(this.a===2?0:1)},
gS(){return this.bE(this.a===2?0:2)},
gH(){return this.bE(this.a===2?1:3)},
ga8(){return this.bE(this.a===2?1:3)/3},
gab(){return this.a===2?this.bE(0):A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1,
gm(a){return this.a}}
A.eY.prototype={
ac(){return new A.eY(new Uint32Array(A.Q(this.a)))},
gR(){return B.a1},
gm(a){return this.a.length},
gP(){return 4294967295},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
l(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.w.gL(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gU(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gH(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga8(){return this.gH()/4294967295},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.w.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.aw(this)
return s},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a.length){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.eZ.prototype={
ac(){return new A.eZ(this.a,new Uint8Array(A.Q(this.b)))},
gR(){return B.S},
gP(){return 15},
gX(){return null},
bF(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.b.bg(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.b.bg(s[1],4-((a&1)<<2))&15}}return s},
iy(a,b){var s,r,q,p
if(a>=this.a)return
s=B.b.a_(B.c.B(b),0,15)
if(a>1){a&=1
r=1}else r=0
if(a===0){q=this.b
if(!(r<q.length))return A.a(q,r)
p=q[r]
q.$flags&2&&A.l(q)
q[r]=(p&15|s<<4)>>>0}else if(a===1){q=this.b
if(!(r<q.length))return A.a(q,r)
p=q[r]
q.$flags&2&&A.l(q)
q[r]=(p&240|s)>>>0}},
h(a,b){return this.bF(b)},
l(a,b,c){return this.iy(b,c)},
gM(){return this.bF(0)},
gU(){return this.bF(this.a===2?0:1)},
gS(){return this.bF(this.a===2?0:2)},
gH(){return this.bF(this.a===2?1:3)},
ga8(){return this.bF(this.a===2?1:3)/15},
gab(){return this.a===2?this.bF(0):A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1,
gm(a){return this.a}}
A.f_.prototype={
ac(){return new A.f_(new Uint8Array(A.Q(this.a)))},
gR(){return B.t},
gm(a){return this.a.length},
gP(){return 255},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
l(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.f.gL(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gU(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gH(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
ga8(){return this.gH()/255},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.f.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.aw(this)
return s},
gq(a){return new A.ag(this)},
V(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===this.a.length){s=b.gI(b)
r=A.w(this,A.h(this).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.f0.prototype={
ac(){return new A.f0(this.a)},
gR(){return B.t},
gm(a){return 4},
gP(){return 255},
gX(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.b.bH((this.a&B.b.bG(255,s))>>>0,s)}else s=0
return s},
l(a,b,c){},
gM(){return this.h(0,0)},
gU(){return this.h(0,1)},
gS(){return this.h(0,2)},
gH(){return this.h(0,3)},
ga8(){return this.gH()/255},
gab(){return A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gm(b)===q.gm(q)){s=b.gI(b)
r=A.w(q,A.h(q).i("e.E"))
s=s===A.L(r)}return s},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
$iR:1}
A.hF.prototype={
gH(){return 255},
ga8(){return 1},
gm(a){return 3}}
A.b3.prototype={
b_(){return"Format."+this.b}}
A.hJ.prototype={
cp(a){var s=$.z2()
if(!s.u(a))return"<unknown>"
return s.h(0,a).a},
C(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=t.S,p=t.lD,o=t.N,n=t.J,m="";r.k();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.a1(l,l.r,l.e,A.h(l).i("a1<1>"));l.k();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.cp(j)+"\n"):m+("\t"+e.cp(j)+": "+i.C(0)+"\n")}for(l=k.b.a,j=new A.a1(l,l.r,l.e,A.h(l).i("a1<1>"));j.k();){h=j.d
m+=h+"\n"
if(!l.u(h))l.l(0,h,new A.cN(A.u(q,p),new A.ci(A.u(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.a1(h,h.r,h.e,A.h(h).i("a1<1>"));h.k();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.cp(f)+"\n"):m+("\t"+e.cp(f)+": "+i.C(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aT(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.aC(19789)
a8.aC(42)
a8.bc(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.l(0,"ifd0",new A.cN(A.u(t.S,t.lD),new A.ci(A.u(t.N,t.J))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.f.gL(q)&&r!=null
if(p){r.l(0,513,A.vV(0))
r.l(0,514,A.vV(q.length))}else if(r!=null){o=r.a
o.af(0,513)
o.af(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>"));o.k();){m=o.d
if(m!=="ifd0")B.a.p(n,m)}o=t.N
m=t.S
l=A.u(o,m)
for(k=n.length,j=t.lD,i=t.J,h=8,g=0;g<n.length;n.length===k||(0,A.y)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.l(0,f,h)
d=e.b.a
if(d.u("exif")){c=new Uint32Array(1)
c[0]=0
e.l(0,34665,new A.cO(c))}else e.a.af(0,34665)
if(d.u("interop")){c=new Uint32Array(1)
c[0]=0
e.l(0,40965,new A.cO(c))}else e.a.af(0,40965)
if(d.u("gps")){c=new Uint32Array(1)
c[0]=0
e.l(0,34853,new A.cO(c))}else e.a.af(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aC(e,e.r,e.e,A.h(e).i("aC<2>"));e.k();){c=e.d
b=c.gbq().a
if(!(b<14))return A.a(B.H,b)
a=B.H[b]*c.gm(c)
if(a>4)h+=a}for(e=new A.a1(d,d.r,d.e,A.h(d).i("a1<1>")),c=f+".";e.k();){b=e.d
if(!d.u(b))d.l(0,b,new A.cN(A.u(m,j),new A.ci(A.u(o,i))))
a0=d.h(0,b)
a0.toString
l.l(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aC(a0,a0.r,a0.e,A.h(a0).i("aC<2>"));b.k();){a0=b.d
a2=a0.gbq().a
if(!(a2<14))return A.a(B.H,a2)
a=B.H[a2]*a0.gm(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).bY(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.u("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.bY(c)}if(e.u("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.bY(c)}if(e.u("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.bY(c)}d=l.h(0,f)
d.toString
a6.fi(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.bc(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.bc(d)}a6.fj(a8,a5)
for(d=new A.a1(e,e.r,e.e,A.h(e).i("a1<1>")),c=f+".";d.k();){b=d.d
if(!e.u(b))e.l(0,b,new A.cN(A.u(m,j),new A.ci(A.u(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.fi(a8,a0,b+2+12*a0.a.a+4)
a8.bc(0)
a6.fj(a8,a0)}}if(p)a8.bb(q)
a8.b=a7},
fi(a,b,c){var s,r,q,p,o,n,m=b.a
a.aC(m.a)
for(m=new A.a1(m,m.r,m.e,A.h(m).i("a1<1>"));m.k();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gbq()===B.U?B.o:r.gbq()
o=q&&r.gbq()===B.U?1:r.gm(r)
a.aC(s)
a.aC(p.a)
a.bc(o)
s=r.gbq().a
if(!(s<14))return A.a(B.H,s)
n=B.H[s]*r.gm(r)
if(n<=4){r.aT(a)
while(n<4){a.F(0);++n}}else{a.bc(c)
c+=n}}return c},
fj(a,b){var s,r,q
for(s=b.a,s=new A.aC(s,s.r,s.e,A.h(s).i("aC<2>"));s.k();){r=s.d
q=r.gbq().a
if(!(q<14))return A.a(B.H,q)
if(B.H[q]*r.gm(r)>4)r.aT(a)}}}
A.hK.prototype={}
A.ci.prototype={
gL(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aC(r,r.r,r.e,A.h(r).i("aC<2>"));r.k();){s=r.d
if(!(s.a.a===0&&s.b.gL(0)))return!1}return!0},
h(a,b){var s
A.am(b)
s=this.a
if(!s.u(b))s.l(0,b,new A.cN(A.u(t.S,t.lD),new A.ci(A.u(t.N,t.J))))
s=s.h(0,b)
s.toString
return s}}
A.cN.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
l(a,b,c){this.a.l(0,b,c)}}
A.cP.prototype={
b_(){return"IfdValueType."+this.b}}
A.e7.prototype={
C(a){return""},
V(a,b){var s=this
if(b==null)return!1
return b instanceof A.e7&&s.gbq()===b.gbq()&&s.gm(s)===b.gm(b)&&s.gI(s)===b.gI(b)},
gI(a){return 0},
bY(a){}}
A.cO.prototype={
gbq(){return B.o},
gm(a){return this.a.length},
V(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cO){s=this.a
r=b.a
s=s.length===r.length&&A.L(s)===A.L(r)}else s=!1
return s},
gI(a){return A.L(this.a)},
bY(a){var s=this.a
s.$flags&2&&A.l(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aT(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.bc(r[s])},
C(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.O(s)
return s}}
A.ju.prototype={}
A.i2.prototype={
b_(){return"JpegChroma."+this.b}}
A.jN.prototype={
hf(a){a=B.b.B(B.b.a_(a,1,100))
if(this.Q===a)return
this.ib(a<50?B.c.bm(5000/a):B.b.bm(200-a*2))
this.Q=a},
j8(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gd3()<1||b3.gcT()<1||b3.a==null)A.r(A.vW("Cannot encode an empty image"))
s=A.w6(!0)
b2.bw(s,216)
b2.bw(s,224)
s.aC(16)
s.F(74)
s.F(70)
s.F(73)
s.F(70)
s.F(0)
s.F(1)
s.F(1)
s.F(0)
s.aC(1)
s.aC(1)
s.F(0)
s.F(0)
r=b3.e
b2.iM(s,r==null?b3.e=new A.hJ(A.u(t.N,t.J)):r)
b2.iL(s)
r=b3.gd3()
q=b3.gcT()
b2.bw(s,192)
s.aC(17)
s.F(8)
s.aC(q)
s.aC(r)
s.F(3)
s.F(1)
r=b4===B.au
s.F(r?17:34)
s.F(0)
s.F(2)
s.F(17)
s.F(1)
s.F(3)
s.F(17)
s.F(1)
b2.iK(s)
b2.bw(s,218)
s.aC(12)
s.F(3)
s.F(1)
s.F(0)
s.F(2)
s.F(17)
s.F(3)
s.F(17)
s.F(0)
s.F(63)
s.F(0)
b2.at=b2.as=0
p=b3.gd3()
o=b3.gcT()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.c2(b3,g,h,p,o,n,m,l,B.Y)
f=b2.e
f===$&&A.j()
e=b2.r
e===$&&A.j()
k=b2.bf(s,n,r,k,f,e)
e=b2.f
e===$&&A.j()
f=b2.w
f===$&&A.j()
j=b2.bf(s,m,q,j,e,f)
i=b2.bf(s,l,q,i,b2.f,b2.w)}}else{r=t.pk
n=J.jK(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.jK(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.jK(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.c2(b3,g,h,p,o,e,a,a0,B.Y)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.c2(b3,a1,h,p,o,a2,a3,a4,B.Y)
a5=n[2]
a6=m[2]
a7=l[2]
b2.c2(b3,g,f,p,o,a5,a6,a7,B.Y)
a8=n[3]
a9=m[3]
b0=l[3]
b2.c2(b3,a1,f,p,o,a8,a9,b0,B.Y)
b2.eF(c,a,a3,a6,a9)
b2.eF(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.j()
a7=b2.r
a7===$&&A.j()
k=b2.bf(s,a8,r,b2.bf(s,a5,r,b2.bf(s,a2,r,b2.bf(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.j()
b0=b2.w
b0===$&&A.j()
j=b2.bf(s,c,q,j,a7,b0)
i=b2.bf(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.bj(s,B.b.a6(1,b1)-1,b1)
b2.bw(s,217)
return J.bP(B.f.gK(s.c),0,s.a)},
c2(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gR()===B.t){s=a.a
s=(s==null?c:s.gX())==null&&a.ge7()>=3}else s=!1
if(s){s=a.a
this.hy(J.bO(s.gK(s)),a.a.gaR(),a.ge7(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aU(m,n,q)
if(q==null)q=new A.eg()
l=q.gX()
l=l==null?c:l.gR()
k=(l==null?q.gR():l)!==B.t?q.aM(B.t):q
j=B.c.B(k.gM())
i=k.gm(k)<3?j:B.c.B(k.gU())
h=k.gm(k)<3?j:B.c.B(k.gS())
if(k.gm(k)===2||k.gm(k)>3){g=k.gm(k)===2?k.h(0,1)/k.gP():k.ga8()
f=1-g
j=B.b.a_(B.c.au(j*g+a6.h(0,0)*f),0,255)
i=B.b.a_(B.c.au(i*g+a6.h(0,1)*f),0,255)
h=B.b.a_(B.c.au(h*g+a6.h(0,2)*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
l=s[j]
e=i+256
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
d=h+512
if(!(d>=0&&d<2048))return A.a(s,d)
d=B.b.E(l+e+s[d],16)
a3.$flags&2&&A.l(a3)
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
l=B.b.E(d+e+s[l],16)
a4.$flags&2&&A.l(a4)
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
d=B.b.E(l+e+s[d],16)
a5.$flags&2&&A.l(a5)
if(!(p<64))return A.a(a5,p)
a5[p]=d-128}},
hy(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.h(0,0),a2=b4.h(0,1),a3=b4.h(0,2)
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
h=B.b.a_(B.c.au(h*d+a1*c),0,255)
f=B.b.a_(B.c.au(f*d+a2*c),0,255)
e=B.b.a_(B.c.au(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
g=a0[h]
b=f+256
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
a=e+512
if(!(a>=0&&a<2048))return A.a(a0,a)
a=B.b.E(g+b+a0[a],16)
b1.$flags&2&&A.l(b1)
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
g=B.b.E(a+b+a0[g],16)
b2.$flags&2&&A.l(b2)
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
a=B.b.E(g+b+a0[a],16)
b3.$flags&2&&A.l(b3)
if(!(n<64))return A.a(b3,n)
b3[n]=a-128}}},
eF(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.b.ag(r,8)<4?b:c
else q=B.b.ag(r,8)<4?d:e
p=(B.b.a4(B.b.ag(r,32),8)<<4>>>0)+(B.b.ag(r,4)<<1>>>0)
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
s&2&&A.l(a)
if(!(r<64))return A.a(a,r)
a[r]=(o+n+m+l)/4}},
bw(a,b){a.F(255)
a.F(b&255)},
ib(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.c.bm((B.cI[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a5[q]
r&2&&A.l(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.c.bm((B.cz[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a5[n]
o&2&&A.l(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a5,i)
f=B.a5[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.b8[h]
c=B.b8[g]
l&2&&A.l(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.l(k)
k[i]=1/(f*d*c*8);++i}},
cw(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.lQ(l,s)},
ic(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.l(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
i_(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
s&2&&A.l(d6)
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
s&2&&A.l(d6)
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
o=d5>0?B.c.B(d5+0.5):B.c.B(d5-0.5)
s.$flags&2&&A.l(s)
s[q]=o}return s},
iM(a,b){var s,r
if(b.gL(0))return
s=A.w6(!1)
b.aT(s)
r=J.bP(B.f.gK(s.c),0,s.a)
this.bw(a,225)
a.aC(r.length+8)
a.bc(1165519206)
a.aC(0)
a.bb(r)},
iL(a){var s,r,q
this.bw(a,219)
a.aC(132)
a.F(0)
for(s=this.a,r=0;r<64;++r)a.F(s[r])
a.F(1)
for(s=this.b,q=0;q<64;++q)a.F(s[q])},
iK(a){var s,r,q,p,o,n,m,l
this.bw(a,196)
a.aC(418)
a.F(0)
for(s=0;s<16;){++s
a.F(B.bi[s])}for(r=0;r<=11;++r)a.F(B.ah[r])
a.F(16)
for(q=0;q<16;){++q
a.F(B.b5[q])}for(p=0;p<=161;++p)a.F(B.b9[p])
a.F(1)
for(o=0;o<16;){++o
a.F(B.bc[o])}for(n=0;n<=11;++n)a.F(B.ah[n])
a.F(17)
for(m=0;m<16;){++m
a.F(B.ba[m])}for(l=0;l<=161;++l)a.F(B.bd[l])},
bf(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.i_(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a5[r]
p=d[r]
s&2&&A.l(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.bj(a,a2.a[0],a2.b[0])
else{n=B.b.gfA(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.bj(a,q[n],a2.b[n])
e.bj(a,A.zE(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.bj(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.b.E(j,4)
for(h=1;h<=i;++h)e.bj(a,q[240],p[240])
j&=15}g=c[k]
n=B.b.gfA(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.bj(a,q[f],p[f])
e.bj(a,g>0?g:g+B.b.a6(1,n)-1,n)
l=k+1}if(m!==63)e.bj(a,q[0],p[0])
return s},
bj(a,b,c){var s,r,q=this
q.as=(B.b.a6(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.b.bg(q.as,s)&255
a.F(r)
if(r===255)a.F(0)}q.as=(q.as&B.b.a6(1,s)-1)>>>0}}
A.lQ.prototype={
gm(a){return this.b}}
A.jz.prototype={
b_(){return"FrameType."+this.b}}
A.f8.prototype={
hm(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.a.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.f(A.vW("An Image can only have 1-4 channels."))
if(a8===3)a9=B.ap
else if(a8===4)a9=B.ao
else{s=a8===1?B.aV:B.aU
a9=s}if(a8===1)a9=B.aV
else if(a8===2)a9=B.aU
else if(a8===3){if(a9!==B.ap&&a9!==B.aT)a9=B.ap}else if(a8===4)if(a9!==B.aQ&&a9!==B.ao&&a9!==B.aR&&a9!==B.aS)a9=B.ao
if(b4<0||a5<0)A.r(A.bb("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.hP(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bO(s.gK(s))
q=J.bP(b,c,null)
if(a1===B.O)b2=B.c.aX(b4*a8/8)
else if(a1===B.P){s=B.c.aX(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.S)s=B.c.aX(s/2)
else{p=B.d0.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaR()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.f.aD(r,m,m+n,A.a5(q,l,l+n))
if(a8===3&&a9===B.aT)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gM()
j.sM(j.gS())
j.sS(i)}else{s=a8===4
if(s&&a9===B.aR)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gM()
h=j.gU()
g=j.gS()
j.sM(j.gH())
j.sU(g)
j.sS(h)
j.sH(i)}else if(s&&a9===B.aS)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gM()
h=j.gU()
g=j.gS()
j.sM(j.gH())
j.sU(i)
j.sS(h)
j.sH(g)}else if(s&&a9===B.aQ)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gM()
h=j.gU()
g=j.gS()
f=j.gH()
j.sM(g)
j.sU(h)
j.sS(i)
j.sH(f)}}},
hP(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.c.aX(a*d/8)
r=new A.f9(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aX(a/8)
r=new A.f9(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aX(a*(d<<1>>>0)/8)
r=new A.fb(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aX(a/4)
r=new A.fb(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aX(a*1.5):B.c.aX(a/2)
r=new A.fc(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aX(a/2)
r=new A.fc(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.fd(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.fd(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.fa(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.fa(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.hU(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.hT(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.hR(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.hS(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.hO(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.hP(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.hQ(new Float64Array(a*b*4*d),a,b,d)
break}},
C(a){var s=this
return"Image("+s.gd3()+", "+s.gcT()+", "+s.gR().b+", "+s.ge7()+")"},
gd3(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gcT(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gR(){var s=this.a
s=s==null?null:s.gR()
return s==null?B.t:s},
gq(a){var s=this.a
return s.gq(s)},
ge7(){var s=this.a
s=s==null?null:s.gX()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.b5.prototype={
gX(){return null}}
A.hO.prototype={
gR(){return B.T},
gK(a){return B.u.gK(this.d)},
gaR(){return this.a*this.c*2},
gq(a){return A.w7(this)},
gm(a){return this.d.byteLength},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.ds)||c.d!==this)c=A.w7(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.hP.prototype={
gR(){return B.Q},
gK(a){return B.F.gK(this.d)},
gq(a){return A.w8(this)},
gm(a){return this.d.byteLength},
gaR(){return this.a*this.c*4},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.dt)||c.d!==this)c=A.w8(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.hQ.prototype={
gR(){return B.R},
gK(a){return B.ai.gK(this.d)},
gm(a){return this.d.byteLength},
gq(a){return A.w9(this)},
gaR(){return this.a*this.c*8},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.du)||c.d!==this)c=A.w9(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.hR.prototype={
gR(){return B.a3},
gK(a){return B.aG.gK(this.d)},
gq(a){return A.wa(this)},
gm(a){return this.d.byteLength},
gaR(){return this.a*this.c*2},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.dv)||c.d!==this)c=A.wa(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.hS.prototype={
gR(){return B.a4},
gK(a){return B.aa.gK(this.d)},
gaR(){return this.a*this.c*4},
gq(a){return A.wb(this)},
gm(a){return this.d.byteLength},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.dw)||c.d!==this)c=A.wb(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.hT.prototype={
gR(){return B.a2},
gK(a){return B.aH.gK(this.d)},
gaR(){return this.a*this.c},
gq(a){return A.wc(this)},
gm(a){return this.d.byteLength},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.dx)||c.d!==this)c=A.wc(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.f9.prototype={
k5(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dX()
this.d=s},
gR(){return B.O},
gm(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?1:s},
gK(a){var s=this.d
s===$&&A.j()
return B.f.gK(s)},
gq(a){return A.wd(this)},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.dy)||c.f!==this)c=A.wd(this)
c.a=a
c.b=b
s=c.f
r=b*s.e
c.e=r
s=a*s.c
c.c=r+B.b.E(s,3)
c.d=s&7
return c},
C(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gaR(){return this.e},
gX(){return this.f}}
A.fa.prototype={
gR(){return B.a0},
gK(a){return B.u.gK(this.d)},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?65535:s},
gaR(){return this.a*this.c*2},
gq(a){return A.we(this)},
gm(a){return this.d.byteLength},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.dz)||c.d!==this)c=A.we(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.fb.prototype={
k6(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dX()
this.d=s},
gR(){return B.P},
gK(a){var s=this.d
s===$&&A.j()
return B.f.gK(s)},
gq(a){return A.wf(this)},
gm(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?3:s},
aU(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dA)||c.f!==this)c=A.wf(this)
c.a=a
c.b=b
s=c.gfB()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.b.E(q,3)
c.d=q&7
return c},
C(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gaR(){return this.e},
gX(){return this.f}}
A.hU.prototype={
gR(){return B.a1},
gK(a){return B.w.gK(this.d)},
gaR(){return this.a*this.c*4},
gq(a){return A.wg(this)},
gm(a){return this.d.byteLength},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.dB)||c.d!==this)c=A.wg(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.fc.prototype={
k7(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dX()
this.d=s},
gR(){return B.S},
gK(a){var s=this.d
s===$&&A.j()
return B.f.gK(s)},
gq(a){return A.wh(this)},
gm(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?15:s},
aU(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dC)||c.e!==this)c=A.wh(this)
c.a=a
c.b=b
s=c.e
r=s.c*4
q=s.e
if(r===4)s=b*q+B.b.E(a,1)
else if(r===8)s=b*q+a
else{s=b*q
s=r===16?s+(a<<1>>>0):s+B.b.E(a*r,3)}c.c=s
s=a*r
c.d=r>7?s&4:s&7
return c},
C(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gaR(){return this.e},
gX(){return this.f}}
A.fd.prototype={
gR(){return B.t},
gK(a){return B.f.gK(this.d)},
gaR(){return this.a*this.c},
gq(a){return A.wi(this)},
gm(a){return this.d.byteLength},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?255:s},
aU(a,b,c){var s,r
if(c==null||!(c instanceof A.dD)||c.d!==this)c=A.wi(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.ds.prototype={
ac(){var s=this
return new A.ds(s.a,s.b,s.c,s.d)},
gR(){return B.T},
gm(a){return this.d.c},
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
r=$.aK
r=r!=null?r:A.b2()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
l(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.cM(c)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.aK
r=r!=null?r:A.b2()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sM(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.cM(a)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gU(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aK
s=s!=null?s:A.b2()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aK
s=s!=null?s:A.b2()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sU(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cM(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.cM(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aK
s=s!=null?s:A.b2()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aK
s=s!=null?s:A.b2()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cM(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.cM(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gH(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aK
s=s!=null?s:A.b2()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aK
s=s!=null?s:A.b2()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sH(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.cM(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.cM(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gH()/1},
gab(){return this.d.c===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ds){s=A.w(n,A.h(n).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=J.x(b)
r=n.d
q=r.c
if(s.gm(b)!==q)return!1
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
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dt.prototype={
ac(){var s=this
return new A.dt(s.a,s.b,s.c,s.d)},
gm(a){return this.d.c},
gX(){return null},
gP(){return 1},
gR(){return B.Q},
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
l(a,b,c){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
r.$flags&2&&A.l(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gM(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sM(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.l(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gU(){var s=this.d,r=s.c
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
sU(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.l(s)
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
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gH(){var s=this.d,r=s.c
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
sH(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga8(){return this.gH()/1},
gab(){return this.d.c===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dt){s=A.w(n,A.h(n).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=J.x(b)
r=n.d
q=r.c
if(s.gm(b)!==q)return!1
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
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.du.prototype={
ac(){var s=this
return new A.du(s.a,s.b,s.c,s.d)},
gm(a){return this.d.c},
gX(){return null},
gP(){return 1},
gR(){return B.R},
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
l(a,b,c){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
r.$flags&2&&A.l(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gM(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sM(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.l(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gU(){var s=this.d,r=s.c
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
sU(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.l(s)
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
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gH(){var s=this.d,r=s.c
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
sH(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga8(){return this.gH()/1},
gab(){return this.d.c===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.du){s=A.w(n,A.h(n).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=J.x(b)
r=n.d
q=r.c
if(s.gm(b)!==q)return!1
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
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dv.prototype={
ac(){var s=this
return new A.dv(s.a,s.b,s.c,s.d)},
gm(a){return this.d.c},
gX(){return null},
gP(){return 32767},
gR(){return B.a3},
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
l(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.B(c)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sM(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.B(a)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gU(){var s=this.d,r=s.c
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
sU(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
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
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gH(){var s=this.d,r=s.c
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
sH(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gH()/32767},
gab(){return this.d.c===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dv){s=A.w(n,A.h(n).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=J.x(b)
r=n.d
q=r.c
if(s.gm(b)!==q)return!1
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
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dw.prototype={
ac(){var s=this
return new A.dw(s.a,s.b,s.c,s.d)},
gm(a){return this.d.c},
gX(){return null},
gP(){return 2147483647},
gR(){return B.a4},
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
l(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.B(c)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sM(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.B(a)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gU(){var s=this.d,r=s.c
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
sU(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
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
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gH(){var s=this.d,r=s.c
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
sH(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gH()/2147483647},
gab(){return this.d.c===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dw){s=A.w(n,A.h(n).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=J.x(b)
r=n.d
q=r.c
if(s.gm(b)!==q)return!1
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
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dx.prototype={
ac(){var s=this
return new A.dx(s.a,s.b,s.c,s.d)},
gm(a){return this.d.c},
gX(){return null},
gP(){return 127},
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
l(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.B(c)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sM(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.B(a)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gU(){var s=this.d,r=s.c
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
sU(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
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
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gH(){var s=this.d,r=s.c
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
sH(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gH()/127},
gab(){return this.d.c===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dx){s=A.w(n,A.h(n).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=J.x(b)
r=n.d
q=r.c
if(s.gm(b)!==q)return!1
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
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dy.prototype={
ac(){var s=this
return new A.dy(s.a,s.b,s.c,s.d,s.e,s.f)},
gm(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gP(){var s=this.f.f
s=s==null?null:s.gP()
return s==null?1:s},
gR(){return B.O},
gn(){return this},
k(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0
r.c=r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.b.E(q,3)}q=r.c
p=p.d
p===$&&A.j()
return q<p.byteLength},
dH(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.j()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.b.bg(s[q],p)&1},
aJ(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dH(a):0
else s=r.cn(this.dH(0),a)
return s},
c5(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.j()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.a_(B.c.B(b),0,1)
if(!(r>=0&&r<8))return A.a(B.bb,r)
o=B.bb[r]
n=B.b.a6(p,r)
m.$flags&2&&A.l(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aJ(b)},
l(a,b,c){return this.c5(b,c)},
gM(){return this.aJ(0)},
sM(a){this.c5(0,a)},
gU(){return this.f.c===2?this.aJ(0):this.aJ(1)},
sU(a){this.c5(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aJ(0):this.aJ(2)},
sS(a){this.c5(this.f.c===2?0:2,a)},
gH(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.co(s.dH(0))
else{q=r.c
if(q===2)r=s.aJ(1)
else r=q<4?r.gP():s.aJ(3)}return r},
sH(a){this.c5(this.f.c===2?1:3,a)},
ga8(){return this.gH()/this.f.gP()},
gab(){return this.f.c===2?this.aJ(0):A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dy){s=A.w(p,A.h(p).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.x(b)
if(s.gm(b)!==q)return!1
if(p.aJ(0)!==s.h(b,0))return!1
if(q>1){if(p.aJ(1)!==s.h(b,1))return!1
if(q>2){if(p.aJ(2)!==s.h(b,2))return!1
if(q>3)if(p.aJ(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dz.prototype={
ac(){var s=this
return new A.dz(s.a,s.b,s.c,s.d)},
gm(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gP(){var s=this.d.e
s=s==null?null:s.gP()
return s==null?65535:s},
gR(){return B.a0},
gn(){return this},
k(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aZ(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cn(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aZ(b)},
l(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.B(c)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.hc(r[s])
r=s}return r},
sM(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.B(a)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gU(){var s,r=this,q=r.d,p=q.e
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
s=p.hb(q[s])
q=s}return q},
sU(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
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
s=p.ha(q[s])
q=s}return q},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gH(){var s,r=this,q=r.d,p=q.e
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
s=p.co(q[s])
q=s}return q},
sH(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gH()/this.d.gP()},
gab(){return this.d.c===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dz){s=A.w(p,A.h(p).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.x(b)
if(s.gm(b)!==q)return!1
if(p.aZ(0)!==s.h(b,0))return!1
if(q>1){if(p.aZ(1)!==s.h(b,1))return!1
if(q>2){if(p.aZ(2)!==s.h(b,2))return!1
if(q>3)if(p.aZ(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dA.prototype={
ac(){var s=this
return new A.dA(s.a,s.b,s.c,s.d,s.e,s.f)},
gm(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gP(){var s=this.f.f
s=s==null?null:s.gP()
return s==null?3:s},
gR(){return B.P},
gfB(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
k(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gfB()
s.d=r&7
s.c=s.e+B.b.E(r,3)}r=s.c
q=q.d
q===$&&A.j()
return r<q.length},
dI(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.j()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bg(s[r],q)&3},
aK(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dI(a):0
else s=r.cn(this.dI(0),a)
return s},
c6(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.j()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.a_(B.c.B(b),0,3)
o=B.b.E(r,1)
if(!(o<4))return A.a(B.b4,o)
n=B.b4[o]
o=B.b.a6(p,r)
m.$flags&2&&A.l(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.aK(b)},
l(a,b,c){return this.c6(b,c)},
gM(){return this.aK(0)},
sM(a){this.c6(0,a)},
gU(){return this.f.c===2?this.aK(0):this.aK(1)},
sU(a){this.c6(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aK(0):this.aK(2)},
sS(a){this.c6(this.f.c===2?0:2,a)},
gH(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.co(s.dI(0))
else{q=r.c
if(q===2)r=s.aK(1)
else r=q<4?r.gP():s.aK(3)}return r},
sH(a){this.c6(this.f.c===2?1:3,a)},
ga8(){return this.gH()/this.f.gP()},
gab(){return this.f.c===2?this.aK(0):A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dA){s=A.w(p,A.h(p).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.x(b)
if(s.gm(b)!==q)return!1
if(p.aK(0)!==s.h(b,0))return!1
if(q>1){if(p.aK(1)!==s.h(b,1))return!1
if(q>2){if(p.aK(2)!==s.h(b,2))return!1
if(q>3)if(p.aK(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dB.prototype={
ac(){var s=this
return new A.dB(s.a,s.b,s.c,s.d)},
gm(a){return this.d.c},
gX(){return null},
gP(){return 4294967295},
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
l(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.B(c)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sM(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.B(a)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gU(){var s=this.d,r=s.c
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
sU(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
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
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gH(){var s=this.d,r=s.c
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
sH(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gH()/4294967295},
gab(){return this.d.c===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dB){s=A.w(n,A.h(n).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=J.x(b)
r=n.d
q=r.c
if(s.gm(b)!==q)return!1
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
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dC.prototype={
ac(){var s=this
return new A.dC(s.a,s.b,s.c,s.d,s.e)},
gm(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.e.f},
gP(){var s=this.e.f
s=s==null?null:s.gP()
return s==null?15:s},
gR(){return B.S},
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
dJ(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.j()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bg(s[r],q)&15},
aL(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.dJ(a):0
else s=r.cn(this.dJ(0),a)
return s},
c7(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.j()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.a_(B.c.B(b),0,15)
o=r===4?15:240
n=B.b.a6(p,r)
m.$flags&2&&A.l(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aL(b)},
l(a,b,c){return this.c7(b,c)},
gM(){return this.aL(0)},
sM(a){this.c7(0,a)},
gU(){return this.e.c===2?this.aL(0):this.aL(1)},
sU(a){this.c7(this.e.c===2?0:1,a)},
gS(){return this.e.c===2?this.aL(0):this.aL(2)},
sS(a){this.c7(this.e.c===2?0:2,a)},
gH(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.co(s.dJ(0))
else{q=r.c
if(q===2)r=s.aL(1)
else r=q<4?r.gP():s.aL(3)}return r},
sH(a){this.c7(this.e.c===2?1:3,a)},
ga8(){return this.gH()/this.e.gP()},
gab(){return this.e.c===2?this.aL(0):A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dC){s=A.w(p,A.h(p).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){q=p.e.c
s=J.x(b)
if(s.gm(b)!==q)return!1
if(p.aL(0)!==s.h(b,0))return!1
if(q>1){if(p.aL(1)!==s.h(b,1))return!1
if(q>2){if(p.aL(2)!==s.h(b,2))return!1
if(q>3)if(p.aL(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.dD.prototype={
ac(){var s=this
return new A.dD(s.a,s.b,s.c,s.d)},
gm(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gP(){var s=this.d.e
s=s==null?null:s.gP()
return s==null?255:s},
gR(){return B.t},
gn(){return this},
k(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aZ(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cn(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aZ(b)},
l(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.B(B.c.a_(c,0,255))
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.hc(r[s])
r=s}return r},
sM(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.B(B.c.a_(a,0,255))
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gU(){var s,r=this,q=r.d,p=q.e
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
s=p.hb(q[s])
q=s}return q},
sU(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.B(B.c.a_(a,0,255))
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.B(B.c.a_(a,0,255))
r.$flags&2&&A.l(r)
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
s=p.ha(q[s])
q=s}return q},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.B(B.c.a_(a,0,255))
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.B(B.c.a_(a,0,255))
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gH(){var s,r=this,q=r.d,p=q.e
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
s=p.co(q[s])
q=s}return q},
sH(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.B(B.c.a_(a,0,255))
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(B.c.a_(a,0,255))
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gH()/this.d.gP()},
gab(){return this.d.c===2?this.gM():A.aw(this)},
gq(a){return new A.ag(this)},
V(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dD){s=A.w(p,A.h(p).i("e.E"))
s=A.L(s)
r=A.w(b,A.h(b).i("e.E"))
return s===A.L(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.x(b)
if(s.gm(b)!==q)return!1
if(p.aZ(0)!==s.h(b,0))return!1
if(q>1){if(p.aZ(1)!==s.h(b,1))return!1
if(q>2){if(p.aZ(2)!==s.h(b,2))return!1
if(q>3)if(p.aZ(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.w(this,A.h(this).i("e.E"))
return A.L(s)},
aM(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iM:1}
A.eg.prototype={
ac(){return new A.eg()},
gm(a){return 0},
gP(){return 0},
gR(){return B.t},
gX(){return null},
h(a,b){return 0},
l(a,b,c){},
gM(){return 0},
sM(a){},
gU(){return 0},
sU(a){},
gS(){return 0},
sS(a){},
gH(){return 0},
sH(a){},
ga8(){return 0},
gab(){return 0},
gn(){return this},
k(){return!1},
V(a,b){if(b==null)return!1
return b instanceof A.eg},
gI(a){return 0},
gq(a){return new A.ag(this)},
aM(a){return this},
$iH:1,
$iR:1,
$iM:1}
A.jC.prototype={
C(a){return"ImageException: "+this.a}}
A.k_.prototype={
F(a){var s,r=this,q=r.a
if(q===r.c.length)r.eW(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.l(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
bb(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.eW(r)
r=p.c
q=p.a
B.f.aD(r,q,q+s,a)
p.a+=s},
aC(a){var s=this
if(s.b){s.F(B.b.E(a,8)&255)
s.F(a&255)
return}s.F(a&255)
s.F(B.b.E(a,8)&255)},
bc(a){var s=this
if(s.b){s.F(B.b.E(a,24)&255)
s.F(B.b.E(a,16)&255)
s.F(B.b.E(a,8)&255)
s.F(a&255)
return}s.F(a&255)
s.F(B.b.E(a,8)&255)
s.F(B.b.E(a,16)&255)
s.F(B.b.E(a,24)&255)},
eW(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.f.aD(q,0,this.a,s)
this.c=q},
gm(a){return this.a}}
A.X.prototype={
b_(){return"PdfEditReason."+this.b}}
A.eJ.prototype={
dZ(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.ub(),b0=$.yA(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.f(A.K("Pattern matching error"))
r=A.cJ(b6,0)
q=A.cJ(b6,4)
p=A.cJ(b6,8)
o=A.cJ(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.cJ(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.cJ(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.cJ(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.cJ(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.jh(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.cs()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.cs()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.cs()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.cs()
o=(g^d)>>>0
A.jf(b6,k,a2)
A.jf(b6,j,a3)
A.jf(b6,i,a4)
A.jf(b6,h,o)}}}
A.jh.prototype={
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
$S:62}
A.je.prototype={
$1(a){var s,r,q,p=$.ub(),o=a>>>24,n=p.length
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
A.jg.prototype={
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
A.hD.prototype={
C(a){return this.b.C(0)},
fX(a,b,c){var s=this,r=s.a.bp(a,b),q=r.a,p=r.b,o=new A.jq(),n=new A.jp()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cX(a,b){return this.fX(a,b,0)},
j5(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.jm(b)+" RG "+B.c.aE(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.y)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.fX(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.ar(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.a.cr(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.f(A.K("Pattern matching error"))
if(typeof f!=="number")return f.N()
if(typeof h!=="number")return A.C(h)
if(typeof i!=="number")return i.N()
if(typeof g!=="number")return A.C(g)
e.c4(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.ar(o[l],B.a.gG(o),"l")
s.a+="S\n"}},
j3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.jm(b)+" RG\n"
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
if(!n)throw A.f(A.K("Pattern matching error"))
if(typeof k!=="number")return k.a2()
p=B.c.aE(B.c.a_(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.N()
p=m+k*c
A.a4(j)
this.ar(j,p,"m")
if(typeof l!=="number")return A.C(l)
this.ar(j+l,p,"l")
s.a+="S\n"}},
j4(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
if(!r)throw A.f(A.K("Pattern matching error"))
n=new A.jn(f)
m=new A.jo(f)
h.cX(s,q)
h.cX(f.d+f.b,f.c+f.a)
s=h.b
r=A.jm(b)+" rg "+A.jm(A.zo(b))+" RG "+B.c.aE(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.ar(A.a4(r),A.a4(q),"m")
q=n.$1(16)
r=m.$1(1)
h.ar(A.a4(q),A.a4(r),g)
h.c4(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.ar(A.a4(r),A.a4(q),g)
h.c4(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.ar(A.a4(q),A.a4(r),g)
r=n.$1(5)
q=m.$1(19)
h.ar(A.a4(r),A.a4(q),g)
q=n.$1(5)
r=m.$1(15)
h.ar(A.a4(q),A.a4(r),g)
r=n.$1(4)
q=m.$1(15)
h.ar(A.a4(r),A.a4(q),g)
h.c4(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.ar(A.a4(q),A.a4(r),g)
h.c4(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.e_,B.e0,B.dZ],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.ar(A.a4(j),A.a4(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.ar(A.a4(p),A.a4(i),g)}s.a+="S\n"},
c4(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.ar(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.ar(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.ar(c,d,"c")},
ar(a,b,c){var s,r,q
this.c=new A.v(a,b)
s=this.a.bp(a,b)
r=this.b
q=B.c.aE(s.a,3)+" "+B.c.aE(s.b,3)+" "+c+"\n"
r.a+=q}}
A.jq.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:61}
A.jp.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:61}
A.jn.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:14}
A.jo.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:14}
A.tB.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.ke)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cg(m))B.a.A(l,a.Y(m,new A.tA(o,m),n))
return l},
$S:59}
A.tA.prototype={
$1(a){return A.Cu(this.a,a,this.b)},
$S:200}
A.qX.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.f(B.cb)
s=A.u(h,t.hW)
r=new A.qY(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.y)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.a.p(r.$1(B.c.B(A.al(n))).a,o)}for(h=this.b.gaN(),q=h.a,n=A.h(h),h=new A.dm(q.gq(q),h.b,n.i("dm<1,2>")),q=this.c,n=n.y[1];h.k();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.xB(l)
if(!q.v(0,l))r.$1(j.a).b.l(0,j.b,k)}for(h=A.aP(q,q.r,A.h(q).c),q=h.$ti.c;h.k();){n=h.d
i=A.xB(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.a5(0,new A.qW(a))
return a.av()},
$S:13}
A.qY.prototype={
$1(a){var s,r
this.a.cc(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.d2(A.b([],t.hd),A.u(r,t.N),A.S(r))
s.l(0,a,r)
s=r}else s=r
return s},
$S:203}
A.qW.prototype={
$2(a,b){return A.B8(this.a,A.m(a),t.hW.a(b))},
$S:81}
A.d2.prototype={}
A.bW.prototype={
gd9(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.aj()
r.d=s
q=s}return q},
gcj(){var s=this.gd9(),r=B.aF.h(0,s)
if(r==null)s=B.ec.v(0,s)?"other":null
else s=r
return s},
gfC(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gd9()!==3&&!s.cR("Cap")},
cR(a){return!J.D(A.ef(this.a,a,new A.lb(this),t.S),0)},
d1(a){return A.ef(this.a,a,new A.ln(this),t.N)},
bZ(a,b){return!J.D(A.ef(this.a,a,new A.lh(this,b),t.S),0)},
gfK(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gjE(){return A.ee(this.a,new A.le(this))},
e6(a){var s,r=this.a,q=t.S,p=A.ef(r,a,new A.ld(this),q)
if(J.D(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.m(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bd()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.m(p)],t.a),t.n)}},
jM(a){var s,r,q=null,p=this.a,o=A.at(p,16,new A.lf(this),t.H),n=J.x(o),m=n.gm(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.f(A.K("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bA(s,l,k,j)
r=a.aS(Math.min(A.b1(s),A.b1(k)),Math.max(A.b1(l),A.b1(j)))
if(typeof s!=="number")return s.aF()
if(typeof k!=="number")return A.C(k)
if(typeof l!=="number")return l.aF()
if(typeof j!=="number")return A.C(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
jC(a){var s,r,q,p,o,n,m=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.at(s,32,new A.lc(this,n,a),o))
return m},
hh(a){var s,r,q,p,o,n,m,l=new A.lj(this,a),k=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.a8(n)
if(m!==0)k.push(n)}return k},
ghg(){return A.at(this.a,12,new A.li(this),t.i)},
jS(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.at(s,16,new A.ll(this),r)},
bP(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.cR(p))o.bZ(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.lb.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.ln.prototype={
$1(a){var s=this.a
return A.ee(s.a,new A.lm(s,a))},
$S:39}
A.lm.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:10}
A.lh.prototype={
$1(a){var s=this.a
return A.ux(s.a,this.b,new A.lg(s,a),t.S)},
$S:1}
A.lg.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.le.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:10}
A.ld.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.lf.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bH(r,a,4)},
$S:12}
A.lc.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bH(f,a,8)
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
if(!f)throw A.f(A.K("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.a.aH(j)
i=A.b([r,p,n,l],g)
B.a.aH(i)
return this.c.bA(B.a.gD(j),B.a.gD(i),B.a.gG(j),B.a.gG(i))},
$S:12}
A.lj.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.at(n,m*8,new A.lk(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.x(l),r=this.b,q=0;q<s.gm(l);q+=2){p=r.aS(s.h(l,q),s.h(l,q+1))
B.a.A(n,A.b([p.a,p.b],o))}return n},
$S:12}
A.lk.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bH(r,a,q*2)},
$S:12}
A.li.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.a.gG(A.bH(q,a,3))
r=A.af("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s",!0,!1,!1).cQ(r.gjE())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.Dn(s)},
$S:36}
A.ll.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.ap(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:1}
A.pD.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gcj()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.cR("IRT")
r=a.e6("IRT")
if(r!=null)g.a.l(0,g.b,r)
q=a.d1("Contents")
p=A.af("\\r\\n|\\r",!0,!1,!1)
o=A.bp(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.jM(n)
l=a.jC(n)
n=a.hh(n)
k=e==="drawing"?a.ghg():1
j=a.jS()
i=a.d1("T")
h=A.xF(a.d1("M"))
if(h==null)h=A.xF(a.d1("CreationDate"))
g.c.l(0,q,A.ac(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gfC(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:20}
A.nw.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.aX(new A.a9(r,A.h(r).i("a9<1>")),j),r.A(0,s.a),r=A.aP(r,r.r,A.h(r).c),q=r.$ti.c;r.k();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.f(B.ag)
if(!A.j0(l,a,p,new A.nr(s,p)))throw A.f(B.ag)}r=s.a
if(r.a!==0)A.Cz(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.r(new A.cS("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.aT(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.y)(k),++n)A.AN(l,a,o,k[n])},
$S:5}
A.nr.prototype={
$1(a){var s,r,q,p
if(a.gcj()==null)throw A.f(B.ag)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gfC())A.r(B.c8)
r=A.af("\\r\\n|\\n",!0,!1,!1)
q=!1
if(a.bZ("Contents",A.bp(s,r,"\r")))if(a.bZ("M",A.xP(new A.bs(Date.now(),0,!1)))){if(a.cR("RC")){p=B.bB.hJ(s,0,s.length)
r=p==null?s:p
r=a.bZ("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.bp(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.r(B.c5)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.f(B.bS)},
$S:20}
A.nx.prototype={
$1(a){return J.D(t.d2.a(a).h(0,"kind"),"highlight")},
$S:156}
A.pQ.prototype={
$1(a){var s,r,q,p=this,o=a.e6(a.gd9()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.e6("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:20}
A.pR.prototype={
$2(a,b){A.m(a)
return A.m(b)-a},
$S:10}
A.pS.prototype={
$1(a){return a.bP(0)},
$S:20}
A.n5.prototype={
$1(a){return B.aF.h(0,A.m(a))===this.a},
$S:0}
A.n6.prototype={
$0(){return A.r(B.z)},
$S:63}
A.n7.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.b.a4(J.a8(this.c),2)],t.a),t.S)+1},
$S:1}
A.n8.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.n9.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.na.prototype={
$2(a,b){A.am(a)
A.am(b)
if(b.length!==0&&!this.a.bZ(a,b))throw A.f(B.z)},
$S:167}
A.nb.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.oh.prototype={
$1(a){return this.a.Y(this.b,new A.oj(this.c,t.aG.a(a)),t.o)},
$S:169}
A.oj.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.j0(s,a,o,new A.oi(p,o))},
$S:2}
A.oi.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:20}
A.of.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gcj()==null||b.gfK())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.l(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:76}
A.og.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gfK())throw A.f(B.z)},
$S:76}
A.pC.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.bE(s==null?""+b:s,null)},
$S:10}
A.oE.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.ed.prototype={}
A.mA.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.f(B.bW)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.as(q.a,r[b])
s.l(0,b,r)
s=r}else s=r
return s},
d5(a,b){var s=this.e,r=new A.v(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).Y(b,new A.mB(this),t.m)
s.l(0,r,q)
s=q}else s=q
return s},
bx(){var s,r,q,p,o,n,m,l,k=this.c
k=A.w(new A.az(k,A.h(k).i("az<2>")),t.nP)
B.a.A(k,this.d)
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
A.mB.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.aT(s,a)},
$S:21}
A.nZ.prototype={
$1(a){return A.m(a)+1},
$S:1}
A.o_.prototype={
$0(){return 0},
$S:25}
A.o1.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.ho(r.b,a,r.c,null)
s=A.E(a)
B.a.A(r.d,new A.T(a,s.i("c(1)").a(new A.o7(r.a)),s.i("T<1,c>")))},
$S:42}
A.o7.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.o2.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.x(a)
if(s.gL(a))return
A.D1(r.b,r.c,a,new A.o3(a,r.d),b)
B.a.A(r.e,s.aQ(a,new A.o4(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:79}
A.o3.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.x(s),q=0;q<r.gm(s);++q)p.push(q)
A.ho(a,p,this.b,null)},
$S:28}
A.o4.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.o5.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.bK(a)
for(r=A.E(s),q=r.c,r=r.i("bA<1>"),p=0;p<s.length;p+=20){o=new A.bA(s,p,null,r)
o.ct(s,p,null,q)
b.$1(o.d0(0,20).bK(0))}},
$S:82}
A.o6.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.a7(a),q=r.gq(a),p=n.b;q.k();){o=q.gn()
if(!p.v(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.br(a,p.gaY(p)),n.d)},
$S:83}
A.o0.prototype={
$1(a){var s,r
t.L.a(a)
s=A.D4(this.a,a)
r=A.E(a)
B.a.A(this.b,new A.N(a,r.i("k(1)").a(new A.nY(s)),r.i("N<1>")))
this.c.$2$isTidy(s,!0)},
$S:42}
A.nY.prototype={
$1(a){return!J.ug(this.a,A.m(a))},
$S:0}
A.qH.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(U)").a(c)
return A.ak(A.ec(this.a),new A.qI(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:87}
A.qI.prototype={
$1(a){A.ho(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(U)")}}
A.qG.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.x(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gm(s);++n){if(o)A.xZ(a,n)
if(a.Y(n,new A.qD(q),p))B.a.p(c,n)
A.y1(a,n,null)}m=a.av()
p=e.d
l=e.e
k=A.yr(m,new A.qE(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.as(o.a,new A.b7(k,null))
B.a.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.t(p.$1$3(j,c,new A.qF(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.k();){f=p.gn()
A.ho(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.xW(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:28}
A.qD.prototype={
$1(a){return A.rO(this.a,a)},
$S:0}
A.qE.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.qC(),t.p)},
$S:22}
A.qC.prototype={
$1(a){return a.av()},
$S:13}
A.qF.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.Y(this.a,0,t.S),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),p=this.b,o=this.c,n=J.x(o);s.k();){m=s.c
m=m>=0?new A.v(q+m,r.gn()):A.r(A.F())
l=m.b
m=A.dU(a,m.a,!1)
k=A.dU(p,n.h(o,l),!0)
if(!A.vi(A.j5(m),A.j5(k),B.y))j.push(l)}return j},
$S:29}
A.qL.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.ho(p,o,a,null)
s=A.x7(a)
if(s===0)return B.ay
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.dU(a,q,!1))
for(q=0;q<o.length;++q)A.xZ(a,q)
return A.ak(A.ec(p.a),new A.qK(a,o,s,r),t.L)},
$S:29}
A.qK.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.ho(m.a,k,a,null)
if(A.x7(a)===m.c)return B.ay
l=A.b([],l)
for(k=A.Y(s,0,t.S),s=J.t(k.a),q=k.b,k=new A.z(s,q,A.h(k).i("z<1>")),p=m.d;k.k();){o=k.c
o=o>=0?new A.v(q+o,s.gn()):A.r(A.F())
r=o.a
n=A.dU(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.ys(n,p[r]))l.push(o.b)}return l},
$S:29}
A.oH.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.a8(s.d),s.e],t.a),t.S)},
$S:1}
A.pU.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.Y(p,new A.pT(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.D(r,0))throw A.f(B.aZ)
try{n.j("FPDFPage_InsertObject",A.b([a,A.pi(n,r,s.bC(0,s.gb5()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.r(B.G)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],l),t.n)}},
$S:2}
A.pT.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.aT(s,a)},
$S:96}
A.oc.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.rO(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.ga0()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.ga0()],s),r)
this.b.p(0,this.c)},
$S:5}
A.ou.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.at(q,16,new A.ot(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.b.ag(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.ot.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:5}
A.pK.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.f(B.as)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.u(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.Y(m,0,l),j=J.t(k.a),i=k.b,k=new A.z(j,i,A.h(k).i("z<1>"));k.k();){h=k.c
h=h>=0?new A.v(i+h,j.gn()):A.r(A.F())
g=h.a
f=h.b
if(f.a===0&&!p.u(f.b))p.l(0,f.b,g)
else B.a.p(n,g)}if(!(m.length===q&&new A.ay(p,p.$ti.i("ay<1,2>")).Z(0,new A.pI()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.iW(e))k.push(e)
d=A.jI(new A.N(k,t.gw.a(p.gby()),t.fT),a6)
if(d!=null)throw A.f(A.aV(B.dJ,a2,a2,B.e,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.f(A.aV(B.dK,a2,a2,B.e,a2,B.a.gD(k)+1))
if(k.length!==0)return A.uU(s,m)}c=A.x6(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.u(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.a.A(a3,c)
b=A.xC(a7,a3)
a3=A.aX(n,a6)
a3.A(0,b)
for(a4=A.Y(m,0,l),a5=J.t(a4.a),a6=a4.b,a4=new A.z(a5,a6,A.h(a4).i("z<1>"));a4.k();){o=a4.c
o=o>=0?new A.v(a6+o,a5.gn()):A.r(A.F())
a=o.a
f=o.b
a0=f.c
if(!a3.v(0,a)&&B.b.ag(a0,4)===0)continue
A.xd(a7,a,s.d5(f.a,f.b),a0)}a1=b.a===0?a7.av():A.E1(a7.av(),new A.pJ(s))
a3=s.c
return A.yx(a1,a7,new A.az(a3,A.h(a3).i("az<2>")))},
$S:13}
A.pI.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:98}
A.pJ.prototype={
$0(){var s=this.a
return A.ak(A.as(s.a,B.a.gD(s.b)),new A.pH(),t.p)},
$S:22}
A.pH.prototype={
$1(a){return a.av()},
$S:13}
A.px.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.ol.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.xC(a,A.x6(o,n,A.cQ(n.length,t.S),a,!0))
for(n=A.Y(n,0,t.aK),s=J.t(n.a),r=n.b,n=new A.z(s,r,A.h(n).i("z<1>"));n.k();){q=n.c
q=q>=0?new A.v(r+q,s.gn()):A.r(A.F())
p=q.b
A.xd(a,q.a,o.d5(p.a,p.b),p.c)}o=o.c
return A.yx(a.av(),a,new A.az(o,A.h(o).i("az<2>")))},
$S:13}
A.f7.prototype={}
A.c8.prototype={
jl(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.kh(e,this)
p=new A.ki(e,this)
o=J.x(a)
n=Math.max(J.vH(q.$1(o.h(a,0))),0)
m=Math.min(J.vF(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.vH(p.$1(o.h(a,1))),0)
k=Math.min(J.vF(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.kg.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.x(a)
q=r.gm(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.f(A.K("Pattern matching error"))
n.toString
r=B.c.B(A.al(n))
q=A.b([],t.u)
p.toString
s=J.t(s.a(p))
while(s.k()){m=s.gn()
m.toString
q.push(A.al(m))}s=this.a
o.toString
l=B.c.B(A.al(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.c8(r,q,s[l])},
$S:100}
A.kh.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:14}
A.ki.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:14}
A.hl.prototype={
gjp(){return""+this.c+":"+this.d},
gcj(){var s=B.m.h(0,this.f)
s.toString
return s},
gjw(){var s=this.f,r=B.m.h(0,s)
r.toString
if(r!=="comboBox"){s=B.m.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gcf(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.ga0(),q.e],t.a),t.S)
q.r!==$&&A.aj()
q.r=r
p=r}return p},
ge5(){return(this.gcf()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gfR(){var s=B.m.h(0,this.f)
s.toString
return s==="text"&&(this.gcf()&4096)!==0},
ge3(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.ga0(),this.e],t.a),t.S)!==0},
gb2(){var s,r=this,q=r.w
if(q===$){s=A.ee(r.a.a,new A.mX(r))
r.w!==$&&A.aj()
r.w=s
q=s}return q},
gjU(){var s=this.f,r=B.m.h(0,s)
r.toString
if(r!=="checkBox"){s=B.m.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.ee(this.a.a,new A.mZ(this)):""},
ge8(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h===$){s=i.f
r=B.m.h(0,s)
r.toString
if(r!=="comboBox"){s=B.m.h(0,s)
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
if(k===0){k=r.e=q.cY(m)
if(k===0)A.r(B.a_)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.ee(q,new A.mY(i,l)));++l}j=s}else j=B.e
i.x!==$&&A.aj()
h=i.x=j}return h},
gd2(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.ge8(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cY(n)
if(k===0)A.r(B.a_)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.m.h(0,s)
r.toString
if(r!=="checkBox"){s=B.m.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.ee(o,new A.n_(j))},
gjg(){return A.at(this.a.a,4,new A.mW(this),t.jX)},
i6(a){return!J.D(A.ef(this.a.a,a,new A.mR(this),t.S),0)},
geX(){return A.ef(this.a.a,"MaxLen",new A.mT(this),t.I)},
io(){var s,r,q,p=this
if(p.ge5()||(p.gcf()&8388608)!==0)return null
p.dQ(B.h.a2("i",5000))
s=p.a
r=s.a
q=A.ee(r,new A.mU(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.ga0()],t.a),t.S)
return q>0&&q<5000?q:null},
dv(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.ga0(),this.e],t.a),t.S)===0)throw A.f(A.aV(B.dm,null,this.gb2(),B.e,null,null))},
dQ(a){var s,r,q=this
q.dv()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.ga0(),q.b],t.a),t.S)
A.ux(r,a,new A.mV(q),t.o)},
iz(a){var s,r,q,p,o=this
if(o.ge3()===a)return
o.dv()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.ga0(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.ga0()],q),p)
if(o.ge3()===a)return
s=o.gcj()==="radioButton"&&!a?B.dp:B.bm
throw A.f(A.aV(s,null,o.gb2(),B.e,null,null))},
hB(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.ge8(),h=B.a.ai(i,a)
if(h<0){i=B.m.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gcf()&262144)===0)throw A.f(A.f4('"'+a+'" is not one of the choices of "'+k.gb2()+'".'))
return k.f9(a)}k.dv()
if((k.gcf()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cY(n)
if(l===0)A.r(B.a_)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.ga0(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.ga0()],r),q)
if(k.gd2()!==a)throw A.f(A.aV(B.bm,null,k.gb2(),B.e,null,null))},
f9(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.af("[\u2018\u2019\u201a\u2032]",!0,!1,!1)
l=A.bp(a,l,"'")
s=A.af("[\u201c\u201d\u201e\u2033]",!0,!1,!1)
l=A.bp(l,s,'"')
s=A.af("[\u2010-\u2015\u2212]",!0,!1,!1)
l=A.bp(l,s,"-")
s=A.af("[\xa0\u2000-\u200a\u202f]",!0,!1,!1)
l=A.bp(l,s," ")
s=A.af("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]",!0,!1,!1)
l=A.bp(l,s,"")
l=A.bp(l,"\u2026","...")
s=A.af(m,!0,!1,!1)
r=o.gfR()?"\r":" "
q=A.bp(l,s,r)
if(o.gd2()===q)return
if(!o.hz(q)){l=o.gjw()?B.dr:B.bn
throw A.f(A.aV(l,n,o.gb2(),B.e,n,n))}p=o.geX()
if(p!=null&&new A.d_(q).gm(0)>p)throw A.f(A.aV(B.ds,n,o.gb2(),B.e,p,n))
o.dQ(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.ga0()],t.a),t.S)
l=o.gd2()
s=A.af(m,!0,!1,!1)
l=A.bp(l,s,"\n")
s=A.af(m,!0,!1,!1)
if(l!==A.bp(q,s,"\n"))throw A.f(A.aV(B.dt,n,o.gb2(),B.e,n,n))},
hz(a){var s,r,q,p=new A.mQ()
if(new A.d_(a).J(0,new A.mL(p)))return!1
s=t.mO
r=s.i("N<e.E>")
q=A.aX(new A.N(new A.d_(a),s.i("k(e.E)").a(new A.mM(p)),r),r.i("e.E"))
if(q.a===0)return!0
p=new A.mO(this)
return q.Z(0,new A.mN(p.$1(" "),p))}}
A.mX.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.ga0(),s.e,a,b],t.a),t.S)},
$S:10}
A.mZ.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.ga0(),s.e,a,b],t.a),t.S)},
$S:10}
A.mY.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.ga0(),s.e,this.b,a,b],t.a),t.S)},
$S:10}
A.n_.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.ga0(),s.e,a,b],t.a),t.S)},
$S:10}
A.mW.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.ga0(),r.e,a],t.a),t.S)===0)return null
s=B.a.gd6(A.bH(p,a,1))
return s>0?s:null},
$S:105}
A.mR.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.mT.prototype={
$1(a){var s=this.a
return A.at(s.a.a,4,new A.mS(s,a),t.I)},
$S:53}
A.mS.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.B(B.a.gd6(A.bH(q,a,1)))
return s>0?s:null},
$S:53}
A.mU.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.ga0(),s.b,a,b],t.a),t.S)},
$S:10}
A.mV.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.ga0(),s.b,a],t.a),t.n)},
$S:2}
A.mQ.prototype={
$1(a){return a<127},
$S:0}
A.mL.prototype={
$1(a){var s
A.m(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.mM.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.mO.prototype={
$1(a){var s,r=this.a
r.dQ(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.ga0()],t.a),t.S)
return A.xY(s,new A.mP(r))},
$S:118}
A.mP.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.ga0(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.mN.prototype={
$1(a){return!A.ys(this.a,this.b.$1(A.c6(A.m(a))))},
$S:0}
A.qJ.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.rO(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.ga0()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.ga0()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.ga0()],s),r)}},
$S:2}
A.tH.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.ke),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cg(r))continue
A.v7(a,r,new A.tF(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.D(o[s].h(0,"page"),r))break A
A.v7(a,r,new A.tG(p,a,r,o))}++r}return o},
$S:59}
A.tF.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.uV(s.b,a,q,new A.tE(s.d,q,r,A.aT(r,a)))},
$S:2}
A.tE.prototype={
$1(a){var s,r,q,p=this,o=a.gb2(),n=a.f,m=B.m.h(0,n)
m.toString
s=A.v8(p.c,a.e,p.d)
r=a.gd2()
q=B.m.h(0,n)
q.toString
if(q!=="checkBox"){n=B.m.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.ge3()
B.a.p(p.a,A.ac(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.gjU(),"options",a.ge8(),"isReadOnly",a.ge5(),"isMultiline",a.gfR(),"fontSize",a.gjg()],t.N,t.X))},
$S:31}
A.tG.prototype={
$1(a){var s=this
A.uV(s.b,a,s.c,new A.tD(s.a,s.d))},
$S:2}
A.tD.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.m.h(0,a.f)
s.toString
if(s==="text"){s=a.geX()
if(s==null)s=a.i6("T")?null:a.io()}else s=null
r.l(0,"maxLength",s)
return s},
$S:31}
A.rm.prototype={
$1(a){return isFinite(A.a4(a))},
$S:9}
A.rp.prototype={
$1$1(a,b){var s=this
b.i("0(U)").a(a)
return A.ak(A.as(s.a,s.b),new A.rq(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:126}
A.rq.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.aX)
s=this.a
if(s.length!==0)A.B7(a,s)
a.e_()
s=this.b
new A.a9(s,A.h(s).i("a9<1>")).a5(0,a.giX())
return this.c.$1(a)},
$S(){return this.d.i("0(U)")}}
A.rs.prototype={
$2(a,b){var s,r,q,p,o=A.u(t.S,t.fu)
for(s=J.t(t.Y.a(b)),r=this.a;s.k();){q=s.gn()
p=r.h(0,q)
p.toString
o.l(0,q,A.An(a,q,p))}return o},
$S:129}
A.rv.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.rx(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.v(s.d.length===0?p:A.yr(p,new A.ry(r),!1),o)},
$S:131}
A.rx.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gL(p)){s=q.c
s=new A.a9(s,A.h(s).i("a9<1>"))}else s=p
r=q.a.$2(a,s)
A.AO(a,q.c,p)
a.e_()
return new A.v(a.av(),r)},
$S:132}
A.ry.prototype={
$0(){return this.a.$1$1(new A.rw(),t.p)},
$S:22}
A.rw.prototype={
$1(a){return a.av()},
$S:13}
A.rt.prototype={
$2(a,b){t.Y.a(b)
return A.ak(A.as(this.a,new A.b7(a,this.b.b)),new A.ru(this.c,b),t.e5)},
$S:134}
A.ru.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:52}
A.rr.prototype={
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
if(A.vi(r,p,B.y)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.fN(r,q)
s=q}else s=!0
return s},
$S:0}
A.rn.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:52}
A.ro.prototype={
$2(a,b){var s,r
A.m(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.fN(s,r))throw A.f(A.aV(B.du,null,null,B.e,null,a+1))},
$S:143}
A.aQ.prototype={
hp(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.Y(b,new A.lU(a),t.m),f=A.dU(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.y)(c),++p){for(o=A.v5(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.a.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.y)(c),++p)for(s=A.v5(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.y)(s),++l){q=s[l]
B.f.aG(f,q.a,q.b,0)}s=A.j5(f)
this.b!==$&&A.dX()
this.b=s},
fN(a,b){t.jK.a(a)
return A.cQ(a.length,t.S).J(0,new A.lV(this,a,b))}}
A.lU.prototype={
$1(a){return A.aT(this.a.a,a)},
$S:21}
A.lV.prototype={
$1(a){var s,r
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
if(!s[a].c.gfP()){s=this.a.a
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=this.c.a
if(!(a<r.length))return A.a(r,a)
r=s===r[a]
s=r}else s=!1
return s},
$S:0}
A.n3.prototype={
$2(a,b){var s,r,q,p,o,n
A.m(a)
t.jK.a(b)
for(p=J.t(b),o=this.a,n=this.b;p.k();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.l(0,r,A.yg(n,r))}A.AP(n,a,b,o,this.c.v(0,a))},
$S:145}
A.nq.prototype={
$1(a){var s=this
A.uV(s.a,a,s.b,new A.np(s.c,s.d,s.e))},
$S:2}
A.np.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.ge5())A.r(A.aV(B.dn,null,a.gb2(),B.e,null,null))
q=r.b
p=r.c
r=a.f
o=B.m.h(0,r)
o.toString
if(o!=="checkBox"){o=B.m.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.r(A.f4('"'+a.gb2()+'" can only be ticked or not.'))
a.iz(p)}else{if(q==null)A.r(A.f4('"'+a.gb2()+'" needs text.'))
o=B.m.h(0,r)
o.toString
if(o!=="comboBox"){r=B.m.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.hB(q)
else a.f9(q)}}catch(n){r=A.ax(n)
if(r instanceof A.P){s=r
if(s.a!==B.bn)throw A.f(s.fv(A.b([a.gjp()],t.s)))
this.c.l(0,l,s)}else throw n}m.af(0,l)},
$S:31}
A.n4.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.aT(a,a1)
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
if(!j)throw A.f(A.K("Pattern matching error"))
e=a0.bC(f,i,h,g)
if(!o||A.x_(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.y5(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.pi(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.r(B.G)},
$S:5}
A.o9.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.aT(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.a7(s),q=r.gq(s);q.k();){p=q.gn()
for(o=A.x_(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.y)(o),++m){l=o[m]
k=l.b
if(p.jl(k))a3.push(new A.v(l.a,k))}}if(a3.length===0)return B.y
j=A.vc(a0,a4,0,!0)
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
if(!n)throw A.f(A.K("Pattern matching error"))
o=r.h(0,h)
o.toString
a1.j("FPDFPage_InsertObject",A.b([a4,A.pi(a1,o,a2.bC(d,g,f,e))],q),p)}c=A.vc(a0,a4,0,!0)
a0=A.S(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.y)(a3),++m){s=a3[m]
b=A.v5(a2,s.b,-1)
if(b.length!==0&&B.a.Z(b,new A.o8(j,c)))a0.p(0,s.a)}return a0},
$S:149}
A.o8.prototype={
$1(a){return A.C0(this.a,this.b,t.r.a(a))},
$S:51}
A.pW.prototype={
$1(a){return B.c.B(B.c.a_(a,0,600))},
$S:35}
A.tb.prototype={
$2(a,b){t.d_.a(b)
return A.ak(A.as(this.a,new A.b7(a,this.b.b)),new A.tc(b),t.nO)},
$S:160}
A.tc.prototype={
$1(a){var s,r,q,p,o=A.S(t.S)
for(s=this.a,s=new A.ay(s,A.h(s).i("ay<1,2>")).gq(0);s.k();){r=s.d
q=r.a
p=r.b
if(!A.vi(p.a,A.j5(A.dU(a,q,!0)),p.b))o.p(0,q)}return o},
$S:77}
A.pb.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDF_GetSecurityHandlerRevision",e=a.a,d=a.b,c=t.a,b=t.S
if(e.j("FPDF_GetFormType",A.b([d],c),b)===2)throw A.f(B.aX)
if(!(e.j(f,A.b([d],c),b)<0||(e.j("FPDF_GetDocPermissions",A.b([d],c),b)&40)!==0))throw A.f(B.ar)
s=A.tv(a,g.a)
r=s.a
q=s.b
if(q.length!==e.j("FPDF_GetPageCount",A.b([d],c),b))throw A.f(B.bV)
p=e.j(f,A.b([d],c),b)>=0
o=p?A.bz(a.av()):r
for(e=A.Y(q,0,b),d=J.t(e.a),c=e.b,e=new A.z(d,c,A.h(e).i("z<1>")),b=g.b,n=g.c,m=g.d;e.k();){l=e.c
l=l>=0?new A.v(c+l,d.gn()):A.r(A.F())
k=l.a
j=l.b
i=A.D_(r,j)
if(i.a===0)continue
if(!a.cg(k))throw A.f(A.aV(B.bp,null,null,B.e,null,k+1))
m.l(0,k,new A.fY(A.j5(A.dU(a,k,!0)),A.Cd(a,r,o,k,j,i,b,n.v(0,k))))}h=A.CB(r,o,b.b)
if(m.a===0&&!h)throw A.f(B.aY)
return new A.v(o,p)},
$S:50}
A.pc.prototype={
$1(a){return A.aT(this.a.a,a)},
$S:21}
A.lo.prototype={}
A.he.prototype={}
A.iN.prototype={}
A.iB.prototype={}
A.pl.prototype={
$1(a){return isFinite(A.a4(a))},
$S:9}
A.pO.prototype={
$3$depth$isInSignature(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="Kids",f=a instanceof A.q
if(f&&!h.b.p(0,a.a))return!1
s=h.a
if(++s.a>2e5)throw A.f(B.bX)
r=h.c
q=f?r.h(0,a.a):a
if(!t.f.b(q))return!1
p=q.h(0,"FT")
if(p instanceof A.q)p=r.h(0,p.a)
o=p==null?c:J.D(p,"/Sig")
n=q.h(0,g)
A:{if(n instanceof A.q){m=h.b.p(0,n.a)
break A}m=!0
break A}if(m){m=q.h(0,g)
l=m instanceof A.q?r.h(0,m.a):m}else l=null
if(!t.j.b(l)||J.eH(l)||b>100){if(!o){++s.b
if(f)h.d.jK(a.a,new A.pP())}return o}r=[]
for(m=J.a7(l),k=m.gq(l),j=b+1;k.k();){i=k.gn()
if(h.$3$depth$isInSignature(i,j,o))r.push(i)}if(!f)return r.length!==0
f=r.length
if(f===0){++s.b
h.d.l(0,a.a,null)}else if(f<m.gm(l)){f=a.a
s=h.e.h(0,f)
s.toString
s=A.aL(t.G.a(s),t.N,t.X)
s.l(0,g,r)
h.d.l(0,f,s)}return r.length!==0},
$S:168}
A.pP.prototype={
$0(){return null},
$S:44}
A.pN.prototype={
$2(a,b){return B.ed.v(0,A.am(a))},
$S:38}
A.hL.prototype={}
A.u2.prototype={
$1(a){return!this.a.v(0,A.m(a))},
$S:0}
A.u4.prototype={
$1(a){A.m(a)
return this.a.bz(this.b).v(0,A.cD(this.c.h(0,a)))},
$S:0}
A.u1.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.q))return b
this.a.l(0,a.a,b)
return a},
$S:173}
A.u5.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.aX(A.pk(this.a,a),t.S),r.A(0,b),r=A.aP(r,r.r,A.h(r).c),q=r.$ti.c;r.k();){p=r.d
s.push(new A.q(p==null?q.a(p):p))}return s},
$S:186}
A.u3.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.p8.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return J.D((t.G.b(s)?s:B.B).h(0,"Type"),"/OCG")},
$S:0}
A.ic.prototype={
aA(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.k0(B.W,r<32768?r+64:p)
B.eU.j9(A.jE(c,B.I,p,p),q,p,!1,15)
B.a.p(s,new A.eo(q.bW(),b))
return new A.q(-s.length)}}
A.qT.prototype={
$1(a){return A.m(a)<255},
$S:0}
A.tg.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.Y(0,new A.tf(s,o),t.P)
m=A.bz(a.av())
o=m.h(0,B.a.gD(A.yi(m)))
o.toString
r=t.f
o=r.a(o).h(0,"Annots")
q=o instanceof A.q?m.h(0,o.a):o
q.toString
o=t.j
o.a(q)
n=this.c.b
l=A.h(n).i("a9<1>")
k=A.aX(new A.a9(n,l),l.i("e.E"))
l=A.b([],t.gY)
for(q=J.t(q),n=m.b,j=m.a;q.k();){i=q.gn()
if(i instanceof A.q){h=i.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a2(j,h)
h.t()
h.t()
h.t()
h=h.T()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.q){h=g.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a2(j,h)
h.t()
h.t()
h.t()
h=h.T()
g=h}else g=b}f=b
h=!1
if(r.b(g)){e=g.h(0,"N")
if(e==null)d=g.u("N")
else d=!0
if(d)if(e instanceof A.q){f=e.a
h=!k.v(0,f)}}if(h){if(n.u(f)){h=n.h(0,f)
h.toString
h=new A.a2(j,h)
h.t()
h.t()
h.t()
h=h.T()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.q){h=c.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a2(j,h)
h.t()
h.t()
h.t()
h=h.T()
c=h}else c=b}h=m.bM(f)
d=[]
if(o.b(c))B.a.A(d,c)
else if(c!=null)d.push(c)
d.push("/ASCIIHexDecode")
d.push("/FlateDecode")
l.push(new A.eq(h,d,f))}}if(l.length!==s.length)throw A.f(B.K)
return l},
$S:188}
A.tf.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.y)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.D(r,0))throw A.f(B.K)
try{if(!J.D(A.cm(n,J.bO(B.F.gK(new Float32Array(A.Q(A.b([0,1,1,0],k))))),new A.td(n,r),j),0)){h=A.w(new A.aD(A.AT(s.a)),j)
h.push(0)
g=!J.D(A.cm(n,J.bO(B.u.gK(new Uint16Array(A.Q(h)))),new A.te(n,r),j),0)}else g=!1
q=g
if(!q)throw A.f(B.K)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.m(r)],m),l)}}},
$S:5}
A.td.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.te.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.P.prototype={
fv(a){var s=this
return new A.P(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
C(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.O(r==null?"":r)}}
A.b7.prototype={}
A.U.prototype={
ga0(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.cG(512)
r=n.ap(s,4)
r.$flags&2&&A.l(r)
if(0>=r.length)return A.a(r,0)
r[0]=2
r=t.a
q=n.j("FPDFDOC_InitFormFillEnvironment",A.b([o.b,s],r),t.S)
p=q===0
if(p)n.j("free",A.b([s],r),t.n)
else n.b.l(0,q,s)
o.e=q
if(p)throw A.f(B.a_)
n=q}return n},
e_(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.af(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
cc(a){A.m(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.f(A.f4("There is no page "+(a+1)+"."))},
Y(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.D(s,0))throw A.f(A.aV(B.bp,null,null,B.e,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.m(s)],q),t.n)}},
cg(a){return A.at(this.a,8,new A.jZ(this,a),t.y)},
iW(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bX(a){var s,r,q=this.a,p=this.b,o=q.eg(p,a)
if(o==null)throw A.f(B.K)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.BB(o))throw A.f(B.bO)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.hA(o)
return o},
av(){return this.bX(!1)},
hA(a){var s,r=this,q=null
try{q=A.ak(A.as(r.a,new A.b7(a,r.d)),new A.jY(r),t.I)}catch(s){if(!(A.ax(s) instanceof A.P))throw s}if(J.D(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.f(B.ca)},
bx(){var s,r,q,p,o=this
o.e_()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.jX.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.jZ.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.jY.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:49}
A.tI.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.f(B.c6)
s=A.bH(k,a,4)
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
if(!q)throw A.f(A.K("Pattern matching error"))
return new A.bS(m,n,o,p,B.b.ag(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:21}
A.rX.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.rY(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.b.a_(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.xR(a0),b=l.$1(16),a=A.iY(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.iY(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.Cp(r,q)}else r=!1
q=A.Dt(a0)
p=this.b.a
p=A.BP(p)||A.By(p)
return A.ac(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:48}
A.rY.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.b_.prototype={
gfP(){return A.cQ(this.b*this.c,t.S).Z(0,new A.k7(this))}}
A.k7.prototype={
$1(a){var s=this.a.a,r=A.m(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.rV.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.ap(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bd()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.N()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.cG(k,r,q[p])
p=i
if(typeof p!=="number")return p.N()
q=h.c
r=i
if(typeof r!=="number")return r.N();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.cG(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.N()
J.cG(k,r+2,B.f.h(h.c,i))
r=i
if(typeof r!=="number")return r.N()
q=h.c
p=i
if(typeof p!=="number")return p.N()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.cG(k,r+3,q[p])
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
if(J.D(s,0))throw A.f(B.c1)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.m(s)],q),p)===0)throw A.f(B.Z)}finally{m.j("FPDFBitmap_Destroy",A.b([A.m(s)],q),t.n)}},
$S:5}
A.rW.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.tm.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.Y(0,new A.tl(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.f(B.Z)
return s},
$S:49}
A.tl.prototype={
$1(a){A.y6(this.a,a,this.b,B.ax)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.r(B.G)},
$S:5}
A.pj.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.rU.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.qU.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bH(s,a,4)},
$S:12}
A.rP.prototype={
$1(a){return A.j3(this.a,this.b,A.m(a))},
$S:0}
A.rG.prototype={
$1(a){return A.rO(this.a,a)},
$S:0}
A.rH.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.k6(m,A.b([l],t.t),new A.rC(m,a,k),j)
q=n.d
p=t.P
a.Y(0,new A.rD(m,q),p)
s=a.Y(0,new A.rE(m),t.m)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.D(r,0))throw A.f(B.aW)
try{k.Y(l,new A.rF(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],o),t.n)}},
$S:47}
A.rC.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.rD.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.v4(n,a,new A.rB(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.r(B.G)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.f(B.aW)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:5}
A.rB.prototype={
$1(a){var s=this.a
return s==null?!A.j3(this.b,this.c,a):!s.v(0,a)},
$S:0}
A.rE.prototype={
$1(a){return A.aT(this.a,a)},
$S:21}
A.rF.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.v4(n,a,new A.rz(n,a))
else A.xh(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.ii(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.rA(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.m(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.r(B.G)},
$S:5}
A.rz.prototype={
$1(a){return A.j3(this.a,this.b,a)},
$S:0}
A.rA.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.r5.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.v4(j,a,new A.r4(j,a))
else A.xh(j,a,k)
for(k=l.c,k=k.gq(k),q=t.a,p=t.n,o=l.d;k.k();){n=k.gn()
s=null
m=n.b
s=n.a
r=A.yg(o,m)
try{A.y5(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.m(r)],q),p)}}},
$S:5}
A.r4.prototype={
$1(a){return A.j3(this.a,this.b,a)},
$S:0}
A.tt.prototype={
$1(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.b,a=A.aT(b,a3),a0=d.c,a1=t.a,a2=t.n
b.j("FORM_OnAfterLoadPage",A.b([a3,a0.ga0()],a1),a2)
s=t.S
r=A.u(s,t.aT)
for(q=d.d,p=t.u,o=d.a,n=0;n<b.j("FPDFPage_GetAnnotCount",A.b([a3],a1),s);++n){m={}
if(A.j3(b,a3,n)){l=q==null?c:q.v(0,n)
l=l===!1}else l=!0
if(l)continue
k=b.j("FPDFPage_GetAnnot",A.b([a3,n],a1),s)
m.a=m.b=null
j=A.v8(b,k,a)
l=j.length
i=l===4
h=c
g=c
if(i){if(0>=l)return A.a(j,0)
m.b=j[0]
if(1>=l)return A.a(j,1)
m.a=j[1]
if(2>=l)return A.a(j,2)
h=j[2]
if(3>=l)return A.a(j,3)
g=j[3]}if(!i)throw A.f(A.K("Pattern matching error"))
b.j("FPDFPage_CloseAnnot",A.b([k],a1),a2)
l=new A.tu(Math.min(4,4000/Math.max(A.b1(h),A.b1(g))))
i=l.$1(h)
if(typeof i!=="number")return i.bd()
if(!(i<1)){i=l.$1(g)
if(typeof i!=="number")return i.bd()
i=i<1}else i=!0
if(i)continue
f=A.vb(b,l.$1(h),l.$1(g),new A.ts(m,l,a,b,a0,a3),!1)
if(!f.gfP()){e=o.a+f.b*f.c
o.a=e
if(e>1e8)throw A.f(A.aV(B.D,"Its fields are too large.",c,B.e,c,d.e+1))
l=A.b([m.b,m.a,h,g],p)
r.l(0,n,new A.h1(a.bC(m.b,m.a,h,g),f,l))}}b.j("FORM_OnBeforeClosePage",A.b([a3,a0.ga0()],a1),a2)
return r},
$S:78}
A.tu.prototype={
$1(a){return B.c.au(a*this.a)},
$S:35}
A.ts.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gbl()),o=r.$1(q.gb5())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.ga0(),a,s.f,J.eG(r.$1(q.b)),J.eG(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.rj.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.G)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.G)},
$S:5}
A.tS.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.rb.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(h.a){r=h.c
B.f.aG(h.b.ap(a,r),0,r,255)}r=h.b
q=h.d
p=h.e
o=t.a
s=r.j("FPDFBitmap_CreateEx",A.b([q,p,4,a,q*4],o),t.S)
if(J.D(s,0))throw A.f(B.aq)
try{h.f.$1(s)}finally{r.j("FPDFBitmap_Destroy",A.b([A.m(s)],o),t.n)}o=h.c
n=new Uint8Array(A.Q(r.ap(a,o)))
for(r=n.length,m=n.$flags|0,l=0;l<o;l+=4){if(!(l<r))return A.a(n,l)
k=n[l]
j=l+2
if(!(j<r))return A.a(n,j)
i=n[j]
m&2&&A.l(n)
n[l]=i
n[j]=k}return new A.b_(n,q,p)},
$S:26}
A.t_.prototype={
$1(a){var s,r,q
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<1e4))return A.a(r,a)
r=r[a]
q=this.c.v(0,a)?6480:1296
return Math.abs(s-r)<=q},
$S:0}
A.tX.prototype={
$2(a,b){return B.b.a_(B.c.bm(a/b*100),0,99)},
$S:80}
A.rd.prototype={
$1(a){return A.vc(this.a,a,this.b,this.c)},
$S:46}
A.rc.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.ga0()],n),m)
q.j("FPDF_FFLDraw",A.b([r.ga0(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.ga0()],n),m)}},
$S:2}
A.re.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.f.aG(p.ap(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.D(s,0))throw A.f(B.aq)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.m(s)],r),t.n)}return new Uint8Array(A.Q(p.ap(a,q)))},
$S:46}
A.r8.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.as)
s=this.a
s.a5(0,new A.r7(a,s,this.b))
return a.av()},
$S:13}
A.r7.prototype={
$2(a,b){var s
A.m(a)
t.H.a(b)
s=this.a
s.cc(a)
if(this.b.a>1&&!s.cg(a))return
s.Y(a,new A.r6(this.c,a,b),t.o)},
$S:45}
A.r6.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.aT(c,a5),a0=J.x(b),a1=a0.gm(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.r(A.K(d))
r=Math.max(A.b1(s),0)
q=Math.max(A.b1(a2),0)
if(typeof s!=="number")return s.N()
if(typeof a3!=="number")return A.C(a3)
p=Math.min(s+a3,a.gbl())
if(typeof a2!=="number")return a2.N()
if(typeof a4!=="number")return A.C(a4)
o=Math.min(a2+a4,a.gb5())
a0=p-r
if(!(a0>=3&&o-q>=3))A.r(A.aV(B.dM,e,e,B.e,e,this.b+1))
n=a.bC(r,q,a0,o-q)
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
if(!a1)A.r(A.K(d))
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
A.dq.prototype={}
A.rl.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="FPDF_GetPageCount",a0={},a1=a5.a,a2=a5.b,a3=t.a,a4=t.S
if(a1.j("FPDF_GetFormType",A.b([a2],a3),a4)===2)throw A.f(B.as)
a0.a=a0.b=null
q=A.tv(a5,b.a)
p=a0.b=q.a
a0.a=q.b
A.rK()
o=a1.j("FPDF_GetSecurityHandlerRevision",A.b([a2],a3),a4)>=0
s=o?A.bz(a5.av()):p
for(n=b.b,m=n.length,l=b.c,k=b.d,j=b.e,i=t.db,h=0;h<n.length;n.length===m||(0,A.y)(n),++h){g=n[h]
f=g.a
if(f<0||f>=a1.j(a,A.b([a2],a3),a4))A.r(A.f4("There is no page "+(f+1)+"."))
if(a0.a.length!==a1.j(a,A.b([a2],a3),a4))throw A.f(A.cC("The pages are not in order."))
e=a0.b
d=a0.a
if(!(f>=0&&f<d.length))return A.a(d,f)
l.l(0,f,a5.Y(f,new A.rk(a0,k,g,A.xD(e,d[f]),f,a5,s,j),i))}try{a1=a0.b
A.E0(j.c,j.b,s,a0.a,a1)}catch(c){a1=A.ax(c)
if(a1 instanceof A.ao){r=a1
throw A.f(A.cC(r.a))}else throw c}return new A.v(s,o)},
$S:50}
A.rk.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=new A.dq(n,A.yy(q,a,A.eE(q,a),p.b,o),p.c)
p=r.a
s=p.b
p=p.a
if(!(n>=0&&n<p.length))return A.a(p,n)
A.x3(r.f,a,o,s,r.r,p[n],m,r.w)
return A.uT(q,a,m)},
$S:32}
A.tC.prototype={
$1(a){var s=t.f.a(a).h(0,"isLevel")
s.toString
return!A.be(s)},
$S:84}
A.no.prototype={
$1(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5={}
a5.a=null
l=A.tv(a6,a4.a)
a5.a=l.a
k=l.b
j=a4.b
if(!(j>=0&&j<k.length))return A.a(k,j)
s=k[j]
i=new A.is()
$.ja()
i.ei()
for(h=A.Y(a4.c,0,t.fl),g=J.t(h.a),f=h.b,h=new A.z(g,f,A.h(h).i("z<1>")),e=t.jY,d=t.S,c=t.X,b=a4.d,a=t.db;h.k();){a0={}
a1=h.c
a1=a1>=0?new A.v(f+a1,g.gn()):A.r(A.F())
a0.a=a0.b=null
a2=a1.b
a0.b=a2.b
a0.a=a2.a
if(a1.a>0&&i.gj7()>2000)return!0
try{r=A.xD(a5.a,s)
q=new A.iD(A.zG(),A.b([],e),A.u(d,c))
p=a6.Y(j,new A.nm(a0,a5,b,j,r,a6,s,q),a)
A.uS(b,new A.b7(A.wZ(a5.a,s,q),null),A.ac([0,p],d,a))
return!0}catch(a3){a0=A.ax(a3)
if(a0 instanceof A.P){o=a0
if(o.a!==B.D)return!0}else throw a3}}try{n=a6.Y(j,new A.nn(b,j),a)
q=A.wF()
q.b.l(0,s,a5.a.h(0,s))
m=q
A.uS(b,new A.b7(A.wZ(a5.a,s,m),null),A.ac([0,n],d,a))
return!1}catch(a3){if(A.ax(a3) instanceof A.P)return!0
else throw a3}},
$S:85}
A.nm.prototype={
$1(a){var s,r=this,q=r.c,p=A.eE(q,a),o=r.a,n=r.e,m=A.yy(q,a,p,o.b,n),l=A.b([],t.nQ)
if(J.eI(o.a))J.aU(l,new A.es(null,new A.b_(new Uint8Array(4),1,1),o.a))
s=new A.dq(r.d,m,l)
l=r.b.a
A.x3(r.f,a,n,l,l,r.r,s,r.w)
return A.uT(q,a,s)},
$S:32}
A.nn.prototype={
$1(a){return A.uT(this.a,a,new A.dq(this.b,B.y,B.cJ))},
$S:32}
A.nd.prototype={
$2(a,b){return B.e5.v(0,A.am(a))},
$S:38}
A.iD.prototype={}
A.ns.prototype={
$1(a){A.m(a)
return a<0||a>=this.a.length},
$S:0}
A.ny.prototype={
$1(a){var s=A.u(t.N,t.X),r=this.b.h(0,a)
if(r instanceof A.q)r=this.a.h(0,r.a)
if(t.G.b(r))s.A(0,r)
return s},
$S:86}
A.nt.prototype={
$1(a){return B.c.aE(A.a4(a),4)},
$S:17}
A.nu.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.ms.a(a)
s=g.a
r=g.c
do q="NewText"+s.a++
while(r.u(q))
s=t.N
p=A.u(s,t.E)
for(o=a.c,n=A.aX(o,s),n=A.aP(n,n.r,A.h(n).c),m=g.d,l=t.X,k=n.$ti.c;n.k();){j=n.d
if(j==null)j=k.a(j)
p.l(0,j,m.aA(0,A.u(s,l),B.n.ad(j)))}g.b.a=!0
n=A.aL(a.a,s,l)
k=A.u(s,t.ls)
for(o=A.Y(o,0,s),j=J.t(o.a),i=o.b,o=new A.z(j,i,A.h(o).i("z<1>"));o.k();){h=o.c
h=h>=0?new A.v(i+h,j.gn()):A.r(A.F())
k.l(0,"u"+(h.a+1),p.h(0,h.b))}n.l(0,"CharProcs",k)
n.l(0,"ToUnicode",m.aA(0,A.u(s,l),a.b))
r.l(0,q,n)
return q},
$S:88}
A.nv.prototype={
$0(){var s=this
return A.E4(s.a,s.b,s.c.b,s.d)},
$S:89}
A.pm.prototype={
$1(a){var s,r
A.m(a)
s=this.a.a
r=s.gb7()
if(!(a>=0&&a<r.length))return A.a(r,a)
return A.y8(s,r[a])},
$S:0}
A.pe.prototype={
$1(a){var s
A.m(a)
s=this.a.a.gb7()
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:90}
A.pf.prototype={
$1(a){t.a7.a(a)
return a.a==="BDC"&&a.b.length>1},
$S:91}
A.pg.prototype={
$1(a){var s
if(a.a==="BDC"){s=A.jJ(a.b,t.A)
s=(s==null?null:s.a)===B.M}else s=!1
if(s){s=B.a.gG(a.b)
s=B.h.az(B.k.ae(A.a5(this.a.a.a,s.b,s.c)),1)}else s=null
return s},
$S:92}
A.qN.prototype={
$1(a){return A.m(a)!==this.a.a},
$S:0}
A.qO.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:93}
A.qM.prototype={
$1(a){return this.a.u(B.h.az(A.am(a),1))},
$S:41}
A.nO.prototype={
$1(a){this.a.a5(0,new A.nN(a,this.b))},
$S:28}
A.nN.prototype={
$2(a,b){this.a.Y(A.m(a),new A.nM(this.b,t.db.a(b)),t.P)},
$S:95}
A.nM.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a,j=t.a,i=t.S,h=k.j("FPDFPage_CountObjects",A.b([a],j),i),g=this.b,f=J.x(g)
if(h!==f.gm(g))throw A.f(A.cC(""+h+" objects instead of "+f.gm(g)))
for(g=A.Y(g,0,t.nR),f=J.t(g.a),s=g.b,g=new A.z(f,s,A.h(g).i("z<1>"));g.k();){r=g.c
r=r>=0?new A.v(s+r,f.gn()):A.r(A.F())
q=r.a
p=r.b
r=k.j("FPDFPage_GetObject",A.b([a,q],j),i)
o=k.j("FPDFPageObj_GetType",A.b([r],j),i)
r=A.bN(k,r)
if(o===p.b){n=p.a
A:{if(n==null){o=!0
break A}m={}
m.a=null
m.a=n
o=A.cQ(4,i).Z(0,new A.nL(m,new A.d3(r,o)))
break A}l=o}else l=!1
if(!l)throw A.f(A.cC("Object "+q+" is at "+A.O(r)+" and not "+A.O(p.a)))}},
$S:5}
A.nL.prototype={
$1(a){A.m(a)
return Math.abs(J.a_(this.b.a,a)-J.a_(this.a.a,a))<0.2},
$S:0}
A.ri.prototype={
$1(a){var s=this,r=s.a
a.cc(r)
return a.Y(r,new A.rg(s.b,s.c,s.d,s.e,a),t.C)},
$S:40}
A.rg.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.eE(g,a)
for(s=i.b,s=A.aP(s,s.r,A.h(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.k();){n=s.d
if(n==null)n=p.a(n)
if(n<0||n>=f.length)throw A.f(B.b_)
if(n>>>0!==n||n>=f.length)return A.a(f,n)
if(g.j("FPDFPage_RemoveObject",A.b([a,f[n]],r),q)!==0){if(n>>>0!==n||n>=f.length)return A.a(f,n)
g.j("FPDFPageObj_Destroy",A.b([f[n]],r),o)}}m=A.aT(g,a)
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
j=l[3]}if(!r)throw A.f(A.K("Pattern matching error"))
s=new A.rh(i.d)
return A.vb(g,Math.max(1,A.b1(s.$1(k))),Math.max(1,A.b1(s.$1(j))),new A.rf(h,s,m,g,a,i.e),!0)},
$S:26}
A.rh.prototype={
$1(a){return B.c.au(a*this.a)},
$S:35}
A.rf.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gbl()),j=m.$1(l.gb5())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.eG(m.$1(r.b)),J.eG(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.ga0()],q),p)
l.j("FPDF_FFLDraw",A.b([o.ga0(),a,s,J.eG(m.$1(r.b)),J.eG(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.ga0()],q),p)}},
$S:2}
A.bS.prototype={
bp(a,b){var s,r=this
switch(B.b.ag(r.e,4)){case 0:s=new A.v(r.a+a,r.d-b)
break
case 1:s=new A.v(r.a+b,r.b+a)
break
case 2:s=new A.v(r.c-a,r.b+b)
break
default:s=new A.v(r.c-b,r.d-a)
break}return s},
aS(a,b){var s,r=this
switch(B.b.ag(r.e,4)){case 0:s=new A.v(a-r.a,r.d-b)
break
case 1:s=new A.v(b-r.b,a-r.a)
break
case 2:s=new A.v(r.c-a,b-r.b)
break
default:s=new A.v(r.d-b,r.c-a)
break}return s},
gbl(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gb5(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
bA(a,b,c,d){var s=this.aS(a,b),r=s.a,q=s.b,p=this.aS(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
bC(a,b,c,d){var s=b+d,r=this.bp(a,s),q=r.a,p=r.b,o=this.bp(a+c,s),n=this.bp(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.qV.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.cs:A.bH(s,a,4)},
$S:12}
A.tk.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.cN:A.bH(s,a,6)},
$S:12}
A.rJ.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.a.gd6(A.bH(s,a,1))},
$S:36}
A.qx.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
r=A.bN(this.a,s[a])
s=J.x(r)
q=s.gm(r)===4
p=l
o=l
n=l
if(q){m=s.h(r,0)
p=s.h(r,1)
o=s.h(r,2)
n=s.h(r,3)}else m=l
if(!q)throw A.f(A.K("Pattern matching error"))
if(typeof m!=="number")return m.N()
if(typeof o!=="number")return A.C(o)
if(typeof p!=="number")return p.N()
if(typeof n!=="number")return A.C(n)
return B.a.J(this.c,new A.qw((m+o)/2,(p+n)/2))},
$S:0}
A.qw.prototype={
$1(a){var s,r,q
t.H.a(a)
s=this.a
r=J.x(a)
q=!1
if(s>=r.h(a,0))if(s<=r.h(a,2)){s=this.b
s=s>=r.h(a,1)&&s<=r.h(a,3)}else s=q
else s=q
return s},
$S:16}
A.nU.prototype={
$1(a){var s
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return this.a.j("FPDFPageObj_GetType",A.b([s[a]],t.a),t.S)===1},
$S:0}
A.nX.prototype={
$1(a){var s,r,q,p,o,n,m
t.mI.a(a)
s=A.b([],t.w)
r=this.a
if(r==null)r=B.a8
q=r.length
p=t.B
o=0
for(;o<r.length;r.length===q||(0,A.y)(r),++o){n=r[o].a
m=J.a7(n)
if(m.J(n,a)){m=A.w(m.br(n,a),p)
s.push(A.uD(m))}}return s},
$S:99}
A.nV.prototype={
$1(a){return!this.a.v(0,t.B.a(a).a)},
$S:6}
A.nW.prototype={
$1(a){return this.a.v(0,t.B.a(a).a)},
$S:6}
A.tT.prototype={
$2(a,b){A.m(a)
t.ov.a(b)
if(!this.a.v(0,a)&&!A.BO(this.b,a))B.a.p(this.c,b)},
$S:101}
A.t0.prototype={
$1(a){var s,r
A.m(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.oG.prototype={
$1(a){var s,r,q
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1)return!1
r=A.dT(this.b,A.bN(s,a))
if(r!=null){s=r.length
if(2>=s)return A.a(r,2)
q=r[2]
if(3>=s)return A.a(r,3)
q=q*r[3]>this.c*0.8
s=q}else s=!1
return s},
$S:0}
A.tM.prototype={
$1(a){var s,r,q={},p=this.a
a.cc(p)
q.a=null
try{s=q.a=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.Bj(a,this.b,p)}catch(r){if(A.ax(r) instanceof A.c9)return B.V
else throw r}if(s!=null&&s.b.length>2e4)return B.V
return a.Y(p,new A.tL(q,this.c),t.G)},
$S:48}
A.tL.prototype={
$1(b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="FPDFPageObj_GetType",a7="leavesWords",a8=this.b,a9=A.aT(a8,b3),b0=A.eE(a8,b3),b1=this.a,b2=b1.a
if(b2==null||!A.vj(a8,b2,b0)){s=B.a.J(b0,new A.tJ(a8,a9))
b1=A.aL(B.V,t.N,t.X)
b1.l(0,"isScan",!s&&A.xg(a8,a9,b0))
return b1}r=A.uZ(a8,b3,a9)
b2=r==null
q=b2?null:A.Cc(a8,b3,a9,b0,b1.a,r)
if(b2||q==null)return B.V
p=A.D7(a8,a9,b0,b1.a)
o=A.wE(A.Bo(a8,a9,b0,r),B.a8)
b1=t.S
b2=A.S(b1)
for(n=A.h(p).i("aC<2>"),m=new A.aC(p,p.r,p.e,n),l=t.L;m.k();){k=m.d.h(0,"ids")
k.toString
b2.A(0,l.a(k))}m=A.b([],t.ic)
for(k=A.Y(b0,0,b1),j=J.t(k.a),i=k.b,k=new A.z(j,i,A.h(k).i("z<1>")),h=t.a,g=t.N,f=t.K;k.k();){e=k.c
e=e>=0?new A.v(i+e,j.gn()):A.r(A.F())
d=e.a
c=e.b
if(a8.j(a6,A.b([c],h),b1)!==1&&!b2.v(0,d)){b=A.dT(a9,A.bN(a8,c))
if(b!=null){e=b.length
if(2>=e)return A.a(b,2)
a=b[2]
if(3>=e)return A.a(b,3)
if(Math.min(a,b[3])>=3)m.push(A.ac(["id",d,"box",b,"leavesWords",o.jn(b)],g,f))}}}if(q.length+p.a+m.length>5000)return B.V
a0=A.Ek(q)
b2=A.b([],t.eU)
for(k=q.length,a1=0;a1<q.length;q.length===k||(0,A.y)(q),++a1){a2=q[a1]
b2.push(a2.jV(a0.h(0,a2)))}if(B.a.v(b2,null))return B.V
k=A.b([],t.ke)
for(j=A.Y(q,0,t.e),i=J.t(j.a),f=j.b,j=new A.z(i,f,A.h(j).i("z<1>")),e=t.X;j.k();){a=j.c
a=a>=0?new A.v(f+a,i.gn()):A.r(A.F())
a3=a.a
a4=A.u(g,e)
if(!(a3>=0&&a3<b2.length))return A.a(b2,a3)
a5=b2[a3]
if(a5!=null)a4.A(0,a5)
a4.l(0,a7,o.fM(a.b))
k.push(a4)}for(b2=new A.aC(p,p.r,p.e,n),n=t.v;b2.k();){j=b2.d
i=A.cU(g,e)
i.A(0,j)
f=A.b([],n)
j=j.h(0,"ids")
j.toString
j=J.t(l.a(j))
while(j.k()){a=j.gn()
if(a>>>0!==a||a>=b0.length)return A.a(b0,a)
if(a8.j(a6,A.b([b0[a]],h),b1)===1){if(a>>>0!==a||a>=b0.length)return A.a(b0,a)
a4=b0[a]
f.push(A.iZ(a8,a9,a,a4,r.h(0,a4),!0))}}i.l(0,a7,o.fM(A.uD(f)))
k.push(i)}return A.ac(["canEdit",!0,"isScan",B.a.bI(k,0,new A.tK(),t.i)<a9.gbl()*a9.gb5()*0.01&&A.xg(a8,a9,b0),"lines",k,"pictures",m],g,e)},
$S:102}
A.tJ.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1){r=this.b
s=A.j_(s,r,a)===B.am&&A.dT(r,A.bN(s,a))!=null}else s=!1
return s},
$S:0}
A.tK.prototype={
$2(a,b){var s,r,q,p,o
A.a4(a)
s=t.G.a(b).h(0,"box")
s.toString
t.H.a(s)
r=J.x(s)
q=r.gm(s)===4
if(q){p=r.h(s,2)
o=r.h(s,3)}else{p=null
o=null}if(!q)throw A.f(A.K("Pattern matching error"))
if(typeof p!=="number")return p.a2()
if(typeof o!=="number")return A.C(o)
return a+p*o},
$S:103}
A.pY.prototype={
$5$isLine(a,b,c,d,e){var s=this.a,r=s.aS(a,b),q=s.aS(c,d)
B.a.p(this.b,new A.ha([e,r.a,q.a,r.b,q.b]))},
$S:104}
A.pZ.prototype={
$1(a){var s=this.a,r=a+4
return s.j("FPDFPath_GetDrawMode",A.b([this.b,a,r],t.a),t.S)!==0&&B.f.J(s.ap(r,4),new A.pX())},
$S:0}
A.pX.prototype={
$1(a){return A.m(a)!==0},
$S:0}
A.q_.prototype={
$1(a){var s=this.a
return s.j("FPDFPathSegment_GetPoint",A.b([this.b,a,a+4],t.a),t.S)===0?B.cr:A.bH(s,a,2)},
$S:12}
A.ov.prototype={
$1(a){var s,r=null,q=t.T.a(a).e,p=q.length,o=p===4,n=r,m=r,l=r
if(o){if(0>=p)return A.a(q,0)
s=q[0]
if(1>=p)return A.a(q,1)
n=q[1]
if(2>=p)return A.a(q,2)
m=q[2]
if(3>=p)return A.a(q,3)
l=q[3]}else s=r
if(!o)throw A.f(A.K("Pattern matching error"))
if(typeof s!=="number")return s.N()
if(typeof m!=="number")return A.C(m)
p=!0
if(!(s+m<0)){if(typeof n!=="number")return n.N()
if(typeof l!=="number")return A.C(l)
if(!(n+l<0)){p=this.a
p=s>p.gbl()||n>p.gb5()}}return p},
$S:4}
A.pp.prototype={
$1(a){return J.a_(t.H.a(a),0)},
$S:8}
A.pq.prototype={
$1(a){return J.a_(t.H.a(a),1)},
$S:8}
A.pr.prototype={
$1(a){var s
t.H.a(a)
s=J.x(a)
return s.h(a,0)+s.h(a,2)},
$S:8}
A.ps.prototype={
$1(a){var s
t.H.a(a)
s=J.x(a)
return s.h(a,1)+s.h(a,3)},
$S:8}
A.hf.prototype={
b_(){return"_Sight."+this.b}}
A.nT.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a
if(l.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.vD(B.f.gK(new Uint8Array(A.Q(l.ap(a,16)))))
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
if(!r)throw A.f(A.K("Pattern matching error"))
if(typeof o!=="number")return o.a6()
if(typeof n!=="number")return n.a6()
if(typeof q!=="number")return q.a6()
if(typeof p!=="number")return A.C(p)
return(o<<24|n<<16|q<<8|p)>>>0},
$S:1}
A.ow.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.bI(s.ap(a,r-1),0,null).toLowerCase()},
$S:39}
A.pd.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.p9.prototype={
$1(b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=b4.b,b6=b4.c,b7=new A.pa(b5,b6,b9),b8=b4.d
A.Eh(b8,b7)
for(c=t.S,b8=A.Y(b8,0,c),b=J.t(b8.a),a=b8.b,b8=new A.z(b,a,A.h(b8).i("z<1>")),a0=b4.a,a1=b4.e,a2=t.a,a3=b4.f,a4=b9+8,a5=b9+16,a6=b9+24,a7=b9+32,a8=b9+40,a9=b5.a,b0=t.eb,b1=t.Q;b8.k();){b2=b8.c
s=b2>=0?new A.v(a+b2,b.gn()):A.r(A.F())
r=null
q=null
p=s
r=p.a
q=p.b
o=b5.j("FPDFText_IsGenerated",A.b([b6,A.m(r)],a2),c)===1?0:b5.j("FPDFText_GetTextObject",A.b([b6,A.m(r)],a2),c)
if(J.D(o,0)){a0.a=a0.a||J.D(q,32)
continue}b2=b0.a(A.d5(a9.memory).buffer)
b2=new Uint8Array(b2,b9,48)
B.f.aG(b2,0,48,0)
b5.j("FPDFText_GetCharBox",A.b([b6,A.m(r),b9,a4,a5,a6],a2),c)
b5.j("FPDFText_GetCharOrigin",A.b([b6,A.m(r),a7,a8],a2),c)
n=null
m=null
l=null
k=null
j=null
i=null
b2=b0.a(A.d5(a9.memory).buffer)
b2=new Uint8Array(b2,b9,48)
h=J.vC(B.f.gK(new Uint8Array(A.Q(b2))))
b2=J.a8(h)===6
if(b2){n=J.a_(h,0)
m=J.a_(h,1)
l=J.a_(h,2)
k=J.a_(h,3)
j=J.a_(h,4)
i=J.a_(h,5)}if(!b2)throw A.f(A.K("Pattern matching error"))
g=null
f=null
e=a1.aS(j,i)
g=e.a
f=e.b
d=b5.j("FPDFText_HasUnicodeMapError",A.b([b6,A.m(r)],a2),c)===1
b2=a3.h(0,o)
if(b2==null){b2=A.b([],b1)
a3.l(0,o,b2)}b3=d?0:q
J.aU(b2,new A.ab(b3,a0.b++,g,f,a1.bA(n,l,m,k),a0.a))
a0.a=!1}},
$S:5}
A.pa.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFText_GetCharOrigin",A.b([this.b,a,r,r+8],t.a),t.S)
return B.ai.gD(J.vC(B.f.gK(new Uint8Array(A.Q(s.ap(r,8))))))},
$S:36}
A.i7.prototype={}
A.tO.prototype={
$1(a){t.gi.a(a)
return a.ga3(a)},
$S:107}
A.pM.prototype={
$2(a,b){var s,r,q,p=this
if(a instanceof A.q){s=p.b.h(0,a.a)
s=s==null?null:s.v(0,b)
s=s!==!0}else s=!0
if(s)return
r=p.a.a
s=p.c
q=p.d
for(;;){if(!(r>=0&&q.p(0,r)))break
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r].a}},
$S:67}
A.pL.prototype={
$2(a,b){return B.bt.v(0,A.am(a))},
$S:38}
A.qp.prototype={
$1(a){var s=this.a
return s.u(a)?s.h(0,a):this.b.h(0,a)},
$S:108}
A.ql.prototype={
$1(a){return a instanceof A.q?this.a.$1(a.a):a},
$S:23}
A.qq.prototype={
$1$3(a,b,c,d){var s,r
d.i("A<c,0>").a(a)
d.i("0()").a(c)
if(b instanceof A.q){s=b.a
r=a.h(0,s)
if(r==null){r=c.$0()
a.l(0,s,r)
s=r}else s=r}else s=c.$0()
return s},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:109}
A.qm.prototype={
$1(a){var s,r,q,p=this
t.G.a(a)
s=p.a
r=p.c
q=s.$1$3(p.b,a.h(0,r),new A.qn(p.d,a,r,p.e),t.dV)
return new A.fU(q.ga3(q)&&s.$1$3(p.f,a.h(0,"XObject"),new A.qo(p.r,a),t.y),q)},
$S:110}
A.qn.prototype={
$0(){var s,r,q,p,o,n,m=this,l=m.c,k=m.a.$1(m.b.h(0,l)),j=A.u(t.N,t.S)
if(t.f.b(k))for(s=k.gaN(),s=s.gq(s),r=m.d;s.k();){q=s.gn()
p=q.a
o=A.y9(l,q.b)
if(o!=null){q=r.v(0,o)
n=o}else{n=null
q=!1}if(q)j.l(0,A.O(p),n)}return j},
$S:111}
A.qo.prototype={
$0(){return A.y4(this.a,this.b)},
$S:24}
A.qr.prototype={
$0(){var s,r,q,p,o=this
try{s=A.k2(o.b,o.c,o.a.a)
q=o.d==="Font"?A.ve(s,B.y):A.yf(s,B.y)
return q}catch(p){if(A.ax(p) instanceof A.ao){r=A.aX(o.a.b.gaa(),t.N)
return r}else throw p}},
$S:112}
A.rN.prototype={
$1(a){return t.f.b(a)&&J.D(a.h(0,"Subtype"),"/Form")&&!a.u("Resources")},
$S:3}
A.ab.prototype={}
A.V.prototype={
bk(a,b){return a*this.gdf()+b*this.gdq()},
fl(a,b){return b*this.gdf()-a*this.gdq()},
gdf(){var s,r=this,q=r.z
if(q===$){s=Math.cos(r.d)
r.z!==$&&A.aj()
r.z=s
q=s}return q},
gdq(){var s,r=this,q=r.Q
if(q===$){s=Math.sin(r.d)
r.Q!==$&&A.aj()
r.Q=s
q=s}return q},
gaj(){var s,r=this,q=r.as
if(q===$){s=r.fl(r.b,r.c)
r.as!==$&&A.aj()
r.as=s
q=s}return q},
gaI(){var s,r,q,p=this,o=p.at
if(o===$){s=A.j8(p.r,p.gcb())
if(s==null){r=p.b
q=p.c
s=new A.v(p.bk(r,q),p.bk(r,q))}p.at!==$&&A.aj()
o=p.at=s}return o},
gb1(){var s=this.gcB()
s=s==null?null:s.a[3]
return s==null?this.gaI().a:s},
gbn(){var s=this.gcB()
s=s==null?null:s.a[0]
return s==null?this.gaI().b:s},
gef(){var s=this.gcB()
s=s==null?null:s.a[1]
return s==null?B.aC:s},
gh_(){var s=this.gcB()
s=s==null?null:s.a[2]
return s==null?this.gaI().a:s},
gcB(){var s,r=this,q=r.ax
if(q===$){s=new A.kH(r).$0()
r.ax!==$&&A.aj()
r.ax=s
q=s}return q},
gbT(){return this.r==null&&J.hv(this.w,new A.kI())},
gbU(){var s,r=this,q=r.ay
if(q===$){s=J.ba(r.w,new A.kN())
r.ay!==$&&A.aj()
r.ay=s
q=s}return q},
gfQ(){return J.hv(this.w,new A.kJ())},
gjy(){var s,r,q,p=this,o=p.ch
if(o===$){if(p.r!=null){s=p.w
r=J.x(s)
q=r.gm(s)>1&&r.J(s,new A.kK())&&r.Z(s,new A.kL(p))}else q=!1
p.ch!==$&&A.aj()
o=p.ch=q}return o},
jb(a){var s,r,q,p=this
t.H.a(a)
s=A.b([],t.Q)
for(r=J.t(p.w);r.k();){q=r.gn()
s.push(new A.ab(q.a,q.b,q.c,q.d,a,q.f))}return A.uE(p.d,p.r,p.x,p.a,p.e,s,p.y,p.f,p.b,p.c)},
gfT(){var s,r=this,q=r.CW
if(q===$){s=J.ba(r.w,new A.kM())
r.CW!==$&&A.aj()
r.CW=s
q=s}return q}}
A.kH.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this.a,i=J.uk(j.w,A.DQ()),h=A.w(i,i.$ti.i("e.E"))
if(h.length===0||j.f<=0)return null
i=A.b([],t.fU)
for(s=h.length,r=j.gcb(),q=0;q<h.length;h.length===s||(0,A.y)(h),++q){p=A.j8(h[q].e,r)
p.toString
i.push(p)}B.a.a1(i,new A.kF())
o=B.a.gD(i).b
n=A.b([],t.u)
for(s=A.aG(i,1,null,t.aL),r=s.$ti,s=new A.aA(s,s.gm(0),r.i("aA<a0.E>")),p=j.f,r=r.i("a0.E");s.k();){m=s.d
if(m==null)m=r.a(m)
l=m.a
k=m.b
B.a.p(n,(l-o)/p)
o=Math.max(o,k)}s=A.E(h)
return new A.h7([o,n,new A.T(h,s.i("d(1)").a(new A.kG(j)),s.i("T<1,d>")).W(0,B.r),B.a.gD(i).a])},
$S:114}
A.kF.prototype={
$2(a,b){var s=t.aL
return B.c.a9(s.a(a).a,s.a(b).a)},
$S:115}
A.kG.prototype={
$1(a){t.T.a(a)
return this.a.bk(a.c,a.d)},
$S:116}
A.kI.prototype={
$1(a){var s=t.T.a(a).a
return s<=32||s===160},
$S:4}
A.kN.prototype={
$1(a){t.T.a(a)
return A.wz(a)&&!A.xm(A.nP(a.a))},
$S:4}
A.kJ.prototype={
$1(a){return A.bh(t.T.a(a).a)},
$S:4}
A.kK.prototype={
$1(a){return A.bh(t.T.a(a).a)},
$S:4}
A.kL.prototype={
$1(a){var s,r
t.T.a(a)
s=this.a.w
r=J.a7(s)
return a.c===r.gD(s).c&&a.d===r.gD(s).d},
$S:4}
A.kM.prototype={
$1(a){var s=t.T.a(a).a
return s>=1920&&s<=1969},
$S:4}
A.bj.prototype={
ge4(){var s,r=this,q=r.b
if(q===$){s=new A.ku(r).$0()
r.b!==$&&A.aj()
r.b=s
q=s}return q},
gfL(){var s,r=this,q=r.c
if(q===$){s=J.ba(r.a,new A.kp())
r.c!==$&&A.aj()
r.c=s
q=s}return q},
gfS(){var s,r=this,q=r.d
if(q===$){s=!r.gfL()&&J.ba(r.a,new A.kw())
r.d!==$&&A.aj()
q=r.d=s}return q},
gfO(){var s,r=this,q=r.e
if(q===$){s=new A.kr(r).$0()
r.e!==$&&A.aj()
r.e=s
q=s}return q},
gb8(){var s,r=this,q=r.f
if(q===$){s=J.vJ(r.a,new A.kx())
r.f!==$&&A.aj()
r.f=s
q=s}return q},
gjx(){var s=this.gb8()
return!s.e&&Math.abs(s.d)<0.01},
gcd(){var s,r=this,q=r.r
if(q===$){s=new A.kn(r).$0()
r.r!==$&&A.aj()
r.r=s
q=s}return q},
jV(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=A.u(t.mu,t.S)
for(s=d.a,r=J.a7(s),q=r.gq(s);q.k();){p=q.gn()
c.h5(new A.v(p.x,p.y),new A.ky(p),new A.kz(p))}o=new A.ay(c,c.$ti.i("ay<1,2>")).W(0,new A.kA()).a
n=o.a
m=o.b
l=A.D6(d,a===B.b0)
k=l.c
if(k.length>1e4)return null
q=A.b([],t.b)
for(p=r.gq(s);p.k();){j=p.gn().r
if(j!=null)q.push(j)}if(q.length===0)return null
p=t.lg
j=t.nE
i=new A.T(q,p.a(new A.kB()),j).W(0,B.r)
h=new A.T(q,p.a(new A.kC()),j).W(0,B.r)
g=A.u(t.N,t.X)
f=A.b([],t.t)
for(s=r.gq(s);s.k();)f.push(s.gn().a)
g.l(0,"ids",f)
g.l(0,"text",k)
g.l(0,"isRightToLeft",l.b)
if(a===B.b1)g.l(0,"isRightAligned",!0)
g.l(0,"box",A.b([i,h,new A.T(q,p.a(new A.kD()),j).W(0,B.p)-i,new A.T(q,p.a(new A.kE()),j).W(0,B.p)-h],t.u))
s=d.gb8()
g.l(0,"baseline",s.c)
g.l(0,"isLevel",d.gjx())
g.l(0,"size",s.f)
g.l(0,"color",n)
g.l(0,"isBold",m.b)
g.l(0,"isItalic",m.c)
g.l(0,"family",m.a)
e=d.iw(l.a,n,m)
s=e.length
if(s!==0)g.l(0,"runs",e)
return g},
iw(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
t.dW.a(a)
s=new A.bX(b,c.b,c.c)
r=A.u(t.S,t.ji)
for(q=J.t(this.a);q.k();){p=q.gn()
o=p.a
n=p.x
p=p.y
r.l(0,o,new A.bX(n,p.b,p.c))}if(new A.az(r,r.$ti.i("az<2>")).Z(0,new A.kk(s)))return B.a9
q=A.b([],t.bX)
for(p=a.length,m=0;m<a.length;a.length===p||(0,A.y)(a),++m){l=a[m]
q.push(l==null?e:r.h(0,l))}k=A.b([],t.bo)
for(r=t.hf,j=e,i=0;i<q.length;i=h,j=f){h=i+1
for(;;){p=q.length
if(h<p){if(!(h>=0))return A.a(q,h)
o=q[h]
if(!(i>=0&&i<p))return A.a(q,i)
o=J.D(o,q[i])
p=o}else p=!1
if(!p)break;++h}p=q.length
if(h<p){if(!(h>=0))return A.a(q,h)
g=q[h]}else g=e
if(!(i>=0&&i<p))return A.a(q,i)
p=q[i]
if(p==null){p=J.D(j,g)?j:e
f=p}else f=p
if(f==null)f=s
if(!f.V(0,s))if(k.length!==0&&J.D(J.a_(B.a.gG(k),1),i)&&f.V(0,j))J.cG(B.a.gG(k),1,h)
else B.a.p(k,A.b([i,h,f.a,f.b,f.c],r))}return k.length>200?B.a9:k}}
A.ku.prototype={
$0(){var s,r=J.uh(this.a.a,new A.ks(),t.T),q=r.$ti,p=A.ia(r,q.i("c(e.E)").a(new A.kt()),q.i("e.E"),t.S)
q=A.h(p)
r=q.i("k(e.E)")
q=q.i("N<e.E>")
s=new A.N(p,r.a(A.to()),q).gm(0)
return s===0?null:s>new A.N(p,r.a(A.vq()),q).gm(0)},
$S:117}
A.ks.prototype={
$1(a){return t.B.a(a).w},
$S:30}
A.kt.prototype={
$1(a){return t.T.a(a).a},
$S:119}
A.kp.prototype={
$1(a){return J.ba(t.B.a(a).w,new A.ko())},
$S:6}
A.ko.prototype={
$1(a){var s=t.T.a(a).a
return A.b9(s)||A.bf(s)},
$S:4}
A.kw.prototype={
$1(a){return J.ba(t.B.a(a).w,new A.kv())},
$S:6}
A.kv.prototype={
$1(a){return A.bM(t.T.a(a).a)},
$S:4}
A.kr.prototype={
$0(){var s,r,q,p,o=this.a
if(!o.gfS())return!1
s=A.b([],t.Q)
for(o=J.t(o.a);o.k();)B.a.A(s,o.gn().w)
B.a.a1(s,new A.kq())
o=$.yG()
r=A.b([],t.t)
for(q=s.length,p=0;p<s.length;s.length===q||(0,A.y)(s),++p)r.push(s[p].a)
s=A.bI(r,0,null)
return o.b.test(s)},
$S:24}
A.kq.prototype={
$2(a,b){var s,r=t.T
r.a(a)
r.a(b)
r=a.e
if(0>=r.length)return A.a(r,0)
r=r[0]
s=b.e
if(0>=s.length)return A.a(s,0)
return B.c.a9(r,s[0])},
$S:120}
A.kx.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.a8(b.w)>J.a8(a.w)?b:a},
$S:54}
A.kn.prototype={
$0(){var s,r,q=A.b([],t.b)
for(s=J.t(this.a.a);s.k();){r=s.gn().r
if(r!=null)q.push(r)}if(q.length===0)q=null
else{s=t.lg
r=t.nE
r=new A.v(new A.T(q,s.a(new A.kl()),r).W(0,B.r),new A.T(q,s.a(new A.km()),r).W(0,B.p))
q=r}return q},
$S:122}
A.kl.prototype={
$1(a){return J.a_(t.H.a(a),0)},
$S:8}
A.km.prototype={
$1(a){var s
t.H.a(a)
s=J.x(a)
return s.h(a,0)+s.h(a,2)},
$S:8}
A.ky.prototype={
$1(a){return A.m(a)+J.a8(this.a.w)},
$S:1}
A.kz.prototype={
$0(){return J.a8(this.a.w)},
$S:25}
A.kA.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:123}
A.kB.prototype={
$1(a){return J.a_(t.H.a(a),0)},
$S:8}
A.kC.prototype={
$1(a){return J.a_(t.H.a(a),1)},
$S:8}
A.kD.prototype={
$1(a){var s
t.H.a(a)
s=J.x(a)
return s.h(a,0)+s.h(a,2)},
$S:8}
A.kE.prototype={
$1(a){var s
t.H.a(a)
s=J.x(a)
return s.h(a,1)+s.h(a,3)},
$S:8}
A.kk.prototype={
$1(a){return t.ji.a(a).V(0,this.a)},
$S:124}
A.fh.prototype={
b_(){return"LineWay."+this.b}}
A.u0.prototype={
$2(a,b){var s=t.e
s.a(a)
s.a(b)
return B.c.a9(a.gb8().gaj(),b.gb8().gaj())},
$S:55}
A.t2.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:18}
A.t8.prototype={
$1(a){return B.c.au(a.d*50)},
$S:127}
A.t3.prototype={
$2(a,b){var s,r,q,p=t.B
p.a(a)
p.a(b)
p=this.a
s=p.$1(a)
p=p.$1(b)
if(typeof s!=="number")return s.aF()
if(typeof p!=="number")return A.C(p)
r=s-p
if(r!==0)return r
q=B.c.a9(a.gaj(),b.gaj())
return q!==0?q:a.a-b.a},
$S:18}
A.t4.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.a9(a.gb1(),b.gb1())},
$S:18}
A.t5.prototype={
$1(a){var s=J.ui(t.hI.a(a),0,new A.t1(),t.S)
if(typeof s!=="number")return s.ak()
return s>5000},
$S:128}
A.t1.prototype={
$2(a,b){return A.m(a)+J.a8(t.B.a(b).w)},
$S:33}
A.t6.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:18}
A.t7.prototype={
$2(a,b){var s=t.e
s.a(a)
s.a(b)
return J.dc(a.a).a-J.dc(b.a).a},
$S:55}
A.hc.prototype={
hq(b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=t.u,a9=A.b([],a8)
for(s=a6.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.y)(s),++q)B.a.A(a9,s[q].gef())
p=B.a.gD(s).gbn()
for(r=t.B,o=A.Y(s,0,r).aw(0,1),n=J.t(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>"));o.k();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.r(A.F())
k=l.b
j=k.gb1()
l=l.a-1
if(!(l>=0&&l<s.length))return A.a(s,l)
B.a.p(a9,(j-p)/Math.max(s[l].f,k.f))
p=Math.max(p,k.gbn())}B.a.aH(a9)
o=a9.length
if(o<5)i=0
else{n=o/2|0
if(!(n<o))return A.a(a9,n)
i=a9[n]}o=A.E(s)
n=o.i("bu<1,ab>")
m=n.i("N<e.E>")
h=new A.N(new A.bu(s,o.i("e<ab>(1)").a(new A.mf()),n),n.i("k(e.E)").a(new A.mg()),m)
a9=i>0.18&&i<0.8&&h.gm(0)*2>a9.length?(i-0.1)*2:0
a6.b!==$&&A.dX()
a6.b=a9
m=new A.N(h,m.i("k(e.E)").a(new A.mh()),m.i("N<e.E>")).gm(0)
a9=h.gm(0)
a6.c!==$&&A.dX()
a6.c=m*2>a9
a9=t.v
g=A.b([A.b([B.a.gD(s)],a9)],t.c)
f=A.b([B.a.gD(s).gbn()],a8)
e=A.b([1/0],a8)
a8=a6.r
B.a.A(a8,a6.eb(B.a.gD(s)))
for(o=A.Y(s,0,r).aw(0,1),n=J.t(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>"));o.k();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.r(A.F())
k=l.b
l=l.a-1
if(!(l>=0&&l<s.length))return A.a(s,l)
d=a6.d_(s[l],k,B.a.gG(f))
if(d<0.12)B.a.p(B.a.gG(g),k)
else{B.a.p(g,A.b([k],a9))
B.a.p(f,B.a.gG(f))
B.a.p(e,d)}B.a.p(a8,d)
B.a.A(a8,a6.eb(k))
B.a.sG(f,Math.max(B.a.gG(f),k.gbn()))}for(a9=a6.d,o=a6.f,n=a6.e,c=0;m=g.length,c<=m;++c){b=c>0?g[c-1]:a7
a=c<m?g[c]:a7
m=b==null
l=m?a7:B.a.gD(b).gh_()
if(l==null)l=-1/0
j=!m
a0=j&&A.AB(b)
if(m)m=-1/0
else{m=c-1
if(!(m>=0&&m<f.length))return A.a(f,m)
m=f[m]}a1=a==null
a2=a1?a7:B.a.gD(a).gh_()
if(a2==null)a2=1/0
if(a1)a3=1/0
else{if(!(c<f.length))return A.a(f,c)
a3=f[c]}if(a1)a4=1/0
else{if(!(c<e.length))return A.a(e,c)
a4=e[c]}a5=new A.hb([m,a0,a3,a4,a2,l])
if(!a1){o.l(0,B.a.gD(a),a5)
B.a.p(a9,a5)}if(j)B.a.p(n,a5)}B.a.a1(a9,new A.mi())
B.a.a1(n,new A.mj())
B.a.aH(a8)
a8=A.w(s,r)
B.a.a1(a8,new A.mk(b1))
for(a8=A.Y(a8,0,r),a9=J.t(a8.a),s=a8.b,a8=new A.z(a9,s,A.h(a8).i("z<1>")),r=a6.w;a8.k();){o=a8.c
o=o>=0?new A.v(s+o,a9.gn()):A.r(A.F())
k=o.b
n=b1.h(0,k)
n.toString
r.l(0,k,n-o.a)}},
jm(a,b){var s=this.d
s=A.aG(s,A.cB(s,new A.mr(a,b),t.g),null,A.E(s).c)
s=s.da(0,s.$ti.i("k(a0.E)").a(new A.ms(a,b)))
return A.uC(s,5,s.$ti.i("e.E")).J(0,new A.mt(this,a,b))},
jk(a,b){var s
if(a.a[1]){s=this.e
s=A.aG(s,A.cB(s,new A.mo(a,b),t.g),null,A.E(s).c)
s=s.da(0,s.$ti.i("k(a0.E)").a(new A.mp(a,b)))
s=A.uC(s,5,s.$ti.i("e.E")).J(0,new A.mq(a,b))}else s=!1
return s},
jj(a,b){var s=this.a
s=A.aG(s,A.cB(s,new A.ml(a),t.B),null,A.E(s).c)
s=s.da(0,s.$ti.i("k(a0.E)").a(new A.mm(b)))
return A.uC(s,5,s.$ti.i("e.E")).J(0,new A.mn(b))},
jz(a){var s=this.r,r=t.i
return A.cB(s,new A.mu(a),r)-A.cB(s,new A.mv(a),r)>3},
d_(a,b,c){var s,r,q,p=b.gb1(),o=Math.max(a.f,b.f),n=this.b
n===$&&A.j()
s=a.y.a==="fixed"&&b.y.a==="fixed"?0.35:0
r=a.w
q=J.x(r)
if(!(q.ga3(r)&&B.h.v("\u3001\u3002\uff0c\uff0e\uff1b\uff1a\uff01\uff1f\uff09\u300d\u300f\u3011\u300b",A.c6(q.gG(r).a)))){r=b.w
q=J.x(r)
r=q.ga3(r)&&B.h.v("\uff08\u300c\u300e\u3010\u300a",A.c6(q.gD(r).a))}else r=!0
r=r?0.5:0
return(p-c)/o-n-s-r},
eb(a){t.B.a(a)
return J.hw(a.gef(),new A.mw(this,a),t.i)}}
A.mf.prototype={
$1(a){return t.B.a(a).w},
$S:30}
A.mg.prototype={
$1(a){var s=t.T.a(a).a
return A.bf(s)||A.b9(s)},
$S:4}
A.mh.prototype={
$1(a){return A.b9(t.T.a(a).a)},
$S:4}
A.mi.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.a9(a.a[4],b.a[4])},
$S:58}
A.mj.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.a9(a.a[0],b.a[0])},
$S:58}
A.mk.prototype={
$2(a,b){var s,r=t.B
r.a(a)
r.a(b)
r=this.a
s=r.h(0,a)
s.toString
r=r.h(0,b)
r.toString
return s-r},
$S:18}
A.mr.prototype={
$1(a){return t.g.a(a).a[4]<this.a.a[4]-this.b*0.02},
$S:15}
A.ms.prototype={
$1(a){return t.g.a(a).a[4]<=this.a.a[4]+this.b*0.02},
$S:15}
A.mt.prototype={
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
if(A.wN(s,a,p)){s=this.a.c
s===$&&A.j()
r=!(s&&Math.abs(r[2]-q[2])<=p*0.2)
s=r}else s=o}else s=o
return s},
$S:15}
A.mo.prototype={
$1(a){return t.g.a(a).a[0]<this.a.a[0]-this.b*0.04},
$S:15}
A.mp.prototype={
$1(a){return t.g.a(a).a[0]<=this.a.a[0]+this.b*0.04},
$S:15}
A.mq.prototype={
$1(a){var s
t.g.a(a)
s=this.a
if(s.a[3]>=0.35&&a.a[3]<0.35)return!1
return a.a[1]&&A.wN(s,a,this.b)},
$S:15}
A.mc.prototype={
$1(a){return B.a.J(this.a,new A.me(t.gw.a(a)))},
$S:133}
A.me.prototype={
$1(a){return J.ba(t.B.a(a).w,new A.md(this.a))},
$S:6}
A.md.prototype={
$1(a){return this.a.$1(t.T.a(a).a)},
$S:4}
A.ml.prototype={
$1(a){return t.B.a(a).gb1()<this.a},
$S:6}
A.mm.prototype={
$1(a){return t.B.a(a).gb1()<this.a},
$S:6}
A.mn.prototype={
$1(a){return t.B.a(a).gbn()<=this.a},
$S:6}
A.mu.prototype={
$1(a){return A.a4(a)<=this.a*1.15},
$S:9}
A.mv.prototype={
$1(a){return A.a4(a)<this.a*0.85},
$S:9}
A.mw.prototype={
$1(a){var s,r
A.a4(a)
s=this.a.b
s===$&&A.j()
r=this.b.y.a==="fixed"?0.35:0
return a-s-r},
$S:14}
A.p6.prototype={
$1(a){var s,r,q,p,o,n
t.cL.a(a)
s=this.a
r=s.gb1()
q=a.c
p=a.b
o=B.a.gG(p)
n=a.a.b
n===$&&A.j()
if(!(r-q>=o.f*1.7*(1.3+n+1)))s=s.gbU()!==B.a.gG(p).gbU()&&s.gb1()>a.c-s.f*0.2
else s=!0
return s},
$S:60}
A.p7.prototype={
$1(a){var s,r,q,p,o
t.cL.a(a)
s=this.a
r=a.b
q=s.f
p=Math.max(B.a.gG(r).f,q)
o=Math.min(B.a.gG(r).f,q)
return s.gbU()===B.a.gG(r).gbU()&&p<o*1.7&&a.a.d_(B.a.gG(r),s,a.c)<1.3},
$S:60}
A.qe.prototype={
$1(a){return A.a4(a)<0.6},
$S:9}
A.qc.prototype={
$1(a){var s=J.uk(t.kk.a(a),new A.qd())
s=A.w(s,s.$ti.i("e.E"))
B.a.aH(s)
return s},
$S:135}
A.qd.prototype={
$1(a){return A.a4(a)>0.25},
$S:9}
A.qf.prototype={
$2(a,b){t.H.a(a)
return a.length-A.cB(a,new A.qg(b),t.i)},
$S:205}
A.qg.prototype={
$1(a){return A.a4(a)<this.a},
$S:9}
A.cx.prototype={}
A.mx.prototype={
jv(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.a
if(a2.length===0||a3.gb1()<=a4)return!1
if(a1.c>1e7)return!0
s=a1.b
r=B.c.au(a3.d*50)
q=s.h(0,r)
if(q==null){p=A.b([],t.jl)
for(o=a2.length,n=0;n<a2.length;a2.length===o||(0,A.y)(a2),++n){m=a2[n].a
l=m[1]
k=m[3]
j=m[2]
i=m[4]
h=m[0]
m=a3.gdf()
g=a3.gdq()
f=l*m+k*g
if(Math.abs(f-(j*m+i*g))<1){e=k*m-l*g
g=i*m-j*g
m=Math.min(e,g)
p.push(new A.h3([f,Math.max(e,g),h,m]))}}B.a.a1(p,new A.my())
s.l(0,r,p)
q=p}for(d=A.cB(q,new A.mz(a4),t.gJ),a2=a3.f,s=a2*0.5,a2*=0.15,r=!a5,c=0;d<q.length;++d){p=q[d].a
b=p[0]
a=p[3]
a0=p[1]
h=p[2];++a1.c
if(b>a3.gb1()+0.5)return!1
p=a3.gaj()
if(a>p-s||a0<p-a2)continue
p=!0
if(!h)if(r){++c
p=c===2}if(p)return!0}return!1}}
A.my.prototype={
$2(a,b){var s=t.gJ
s.a(a)
s.a(b)
return B.c.a9(a.a[0],b.a[0])},
$S:137}
A.mz.prototype={
$1(a){return t.gJ.a(a).a[0]<this.a-0.5},
$S:138}
A.lI.prototype={
jG(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.gbT()?0.15:0.9,a3=this.a
for(a3=A.aG(a3,A.cB(a3,new A.lN(this,a4,a2),t.hB),null,A.E(a3).c),s=a3.$ti,a3=new A.aA(a3,a3.gm(0),s.i("aA<a0.E>")),r=a4.w,q=J.x(r),p=a4.d,o=this.b*a2,s=s.i("a0.E"),n=a4.f,m=null,l=1/0;a3.k();){k=a3.d
k=(k==null?s.a(k):k).a
j=k[2]
i=k[1]
h=k[3]
g=k[0]
k=i.gaj()
f=a4.gaj()
if(k>f+o)break
if(Math.abs(i.d-p)>0.02)continue
e=a4.gaI()
d=e.a
e=e.b
c=(d+e)/2
b=i.f
a=b*(a4.gbT()?0.7:0.4)
if(c<h-a||c>g+a)continue
a0=Math.abs(f-k)
if(!q.ga3(r))a1=e-d<b&&n>b*0.8&&n<b*1.25
else a1=!0
if(a0<b*(a1?a2:0.15)&&a0<l){l=a0
m=j}}return m}}
A.lJ.prototype={
$1(a){return t.B.a(a).gaI().a},
$S:27}
A.lK.prototype={
$1(a){return t.B.a(a).gaI().b},
$S:27}
A.lL.prototype={
$2(a,b){var s=t.hB
s.a(a)
s.a(b)
return B.c.a9(a.a[1].gaj(),b.a[1].gaj())},
$S:140}
A.lM.prototype={
$2(a,b){return Math.max(A.a4(a),J.dc(t.hI.a(b)).f)},
$S:141}
A.lN.prototype={
$1(a){return t.hB.a(a).a[1].gaj()<this.b.gaj()-this.a.b*this.c},
$S:142}
A.aa.prototype={
jA(a,b,c){var s,r,q,p,o=this,n=A.wM(b,c),m=n.a,l=n.b,k=o.z
if(k==null){k=B.a.gD(o.y)
s=o.b
s=o.z=A.b([new A.et(s,k,o.c-s)],t.ci)
k=s}s=b.a
B.a.p(k,new A.et(m,A.nP(s),l-m))
r=m===o.b&&l===o.c&&!B.a.J(o.y,A.DU())
o.b=Math.min(o.b,m)
o.c=Math.max(o.c,l)
o.f=b.b
k=o.y
B.a.p(k,A.nP(s))
q=o.a.a
if(!(A.bh(q)&&!A.bh(s)))p=(q===1575||q===1570||q===1571||q===1573)&&s===1604&&!r
else p=!0
if(!p)return
o.a=b
s=A.E(k).i("b0<1>")
s=A.w(new A.b0(k,s),s.i("a0.E"))
B.a.bs(k,0,s)},
jI(){var s,r,q,p=this.z
if(p==null||!B.a.J(p,new A.m3()))return
if(B.a.J(p,new A.m4(p)))return
if(B.a.Z(p,new A.m5(p)))return
B.a.a1(p,new A.m6())
s=A.bh(B.a.gD(p).b)&&!A.bh(B.a.gG(p).b)
r=A.b([],t.t)
q=J.t(s?new A.b0(p,A.E(p).i("b0<1>")):p)
while(q.k())r.push(q.gn().b)
B.a.bs(this.y,0,r)},
gbB(){var s=this.a.a
return s===32||s===160||s===9}}
A.m3.prototype={
$1(a){return A.xi(t.jI.a(a).b)},
$S:43}
A.m4.prototype={
$1(a){return Math.abs(t.jI.a(a).c-B.a.gD(this.a).c)>0.01},
$S:43}
A.m5.prototype={
$1(a){return t.jI.a(a).a===B.a.gD(this.a).a},
$S:43}
A.m6.prototype={
$2(a,b){var s=t.jI
s.a(a)
return B.c.a9(s.a(b).a,a.a)},
$S:144}
A.qR.prototype={
$1(a){return B.a.Z(a.y,new A.qS())},
$S:11}
A.qS.prototype={
$1(a){return A.m(a)===32},
$S:0}
A.qQ.prototype={
$1(a){return!this.a.$1(t.x.a(a))},
$S:11}
A.q9.prototype={
$1(a){return t.B.a(a).f},
$S:27}
A.qa.prototype={
$2(a,b){var s=t.cb
s.a(a)
s.a(b)
return B.c.a9(a.b.b,b.b.b)},
$S:146}
A.qb.prototype={
$1(a){return A.a4(a)>1.3},
$S:9}
A.ta.prototype={
$1(a){var s,r
t.x.a(a)
s=A.bI(a.y,0,null)
r=a.x
return new A.h4([a.a.e,a.d,r,s])},
$S:147}
A.pE.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.a9(a.gaI().a,b.gaI().a)},
$S:18}
A.pF.prototype={
$1(a){return t.B.a(a).f},
$S:27}
A.pG.prototype={
$1(a){return t.B.a(a).gbU()},
$S:6}
A.qz.prototype={
$1(a){return B.a.v(B.j,B.a.gD(t.x.a(a).y))},
$S:11}
A.qy.prototype={
$2(a,b){var s,r,q,p=a+b,o=!0
if(p>=0){s=this.a
r=s.length
if(p!==r){if(!(p>=0&&p<r))return A.a(s,p)
o=s[p].gbB()}}if(o)return null
o=this.a
s=o.length
if(b<0){if(!(p>=0&&p<s))return A.a(o,p)
r=o[p]
if(!(a>=0&&a<s))return A.a(o,a)
q=new A.v(r,o[a])}else{if(!(a>=0&&a<s))return A.a(o,a)
r=o[a]
if(!(p>=0&&p<s))return A.a(o,p)
q=new A.v(r,o[p])}if(A.uW(q.a,q.b,this.b,!0))o=null
else{if(!(p>=0&&p<o.length))return A.a(o,p)
o=o[p].a.a}return o},
$S:148}
A.qA.prototype={
$1(a){A.uR(a)
return a!=null&&A.bf(a)},
$S:64}
A.qi.prototype={
$1(a){var s=t.x.a(a).a.a
return A.b9(s)||A.bf(s)},
$S:11}
A.qj.prototype={
$1(a){return t.x.a(a).a.a},
$S:150}
A.qk.prototype={
$1(a){return B.a.v(B.j,t.x.a(a).a.a)},
$S:11}
A.oD.prototype={
$1(a){return B.a.v(B.j,t.x.a(a).a.a)},
$S:11}
A.tY.prototype={
$1(a){A.m(a)
return a===10||a===13},
$S:0}
A.tZ.prototype={
$1(a){return A.m(a)!==32},
$S:0}
A.tn.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
t.hk.a(a)
s=a.a
r=a.b
q=a.c
p=A.b([],t.t)
for(o=J.a7(s),n=o.bL(s,r,q),n=n.gq(n);n.k();)p.push(n.gn().a)
for(n=q-1,m=r;m<q;++m){l=o.h(s,m)
k=n-m
if(!(k<p.length))return A.a(p,k)
o.l(s,m,new A.ab(p[k],l.b,l.c,l.d,l.e,l.f))}},
$S:151}
A.oF.prototype={
$1(a){return A.be(a)},
$S:152}
A.ph.prototype={
$1(a){t.x.a(a)
return(a.b+a.c)/2<this.a},
$S:11}
A.po.prototype={
$1(a){var s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.b.a4(B.a.ai(B.j,B.a.gD(s[a].y)),2)},
$S:1}
A.pn.prototype={
$1(a){var s=this.a
return J.D(s.$1(A.m(a)),s.$1(this.b))},
$S:0}
A.qB.prototype={
$1(a){var s=t.x.a(a).a.a
return A.b9(s)||A.bf(s)||A.bM(s)},
$S:11}
A.oK.prototype={
$1(a){return!t.x.a(a).gbB()},
$S:11}
A.oL.prototype={
$1(a){t.x.a(a)
return a.c-a.b},
$S:153}
A.oM.prototype={
$2(a,b){var s=t.x
return s.a(a).e-s.a(b).e},
$S:65}
A.oR.prototype={
$1(a){return t.x.a(a).gbB()},
$S:11}
A.p_.prototype={
$2(a,b){var s,r
if(a.gbB()||b.gbB())return!1
if(a.w===b||b.w===a)return!0
s=this.a
r=A.cB(s,new A.p0(a),t.i)
if(r<s.length&&s[r]<(b.b+b.c)/2)return!0
s=this.b
if(A.uW(a,b,s,!0))s=!this.c||b.b-a.c>s*0.25
else s=!1
return s},
$S:155}
A.p0.prototype={
$1(a){var s=this.a
return A.a4(a)<(s.b+s.c)/2},
$S:9}
A.oI.prototype={
$2(a,b){var s,r,q,p=this,o=a+b,n=!0
if(o>=0){s=p.a
r=s.length
if(o!==r){if(!(o>=0&&o<r))return A.a(s,o)
n=s[o].gbB()}}if(n)return 0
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
$S:10}
A.p5.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=B.a.gD(s[a].y)
return B.a.v(B.j,s)&&(B.a.ai(B.j,s)&1)===0},
$S:0}
A.p4.prototype={
$1(a){var s,r,q
A.m(a)
s=J.D(this.a.$1(a),this.b)?-1:1
r=this.c
q=r.$2(a,s)
r=r.$2(a,-s)
if(typeof q!=="number")return q.bd()
if(typeof r!=="number")return A.C(r)
return q<r},
$S:0}
A.oZ.prototype={
$1(a){var s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.a.v(B.b6,B.a.gD(s[a].y))},
$S:0}
A.oS.prototype={
$1(a){var s,r
A.m(a)
s=this.b
if(J.D(this.a.$2(s,a),2)){r=this.c
s+=a
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
s.toString}else s=!1
return s},
$S:0}
A.p3.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return!B.a.v(B.b6,B.a.gD(s[a].y))&&this.b.$1(a)},
$S:0}
A.p1.prototype={
$1(a){var s,r=this.a
if(!(a>=0&&a<r.length))return A.a(r,a)
r=r[a]
s=this.b
if(!(a<s.length))return A.a(s,a)
return B.a.J(A.b([r,s[a]],t.V),new A.p2())},
$S:0}
A.p2.prototype={
$1(a){A.uR(a)
return a!=null&&A.b9(a)},
$S:64}
A.oJ.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.a.ai(B.j,B.a.gD(s[a].y))<6},
$S:0}
A.oT.prototype={
$1(a){return!J.D(this.a.$1(a),this.b.$1(a))},
$S:0}
A.oU.prototype={
$1(a){var s,r,q,p
t.r.a(a)
s=a.a
r=a.b
q=!0
if(!this.a){p=this.b
if(!(!p.$1(s)&&!p.$1(r))){q=this.c
q=q.$1(s)||q.$1(r)}}return q},
$S:51}
A.oV.prototype={
$1(a){A.m(a)
return this.a.$1(a)&&!this.b.v(0,a)},
$S:0}
A.oW.prototype={
$1(a){var s
A.m(a)
if(a>=0){s=this.a
s=a<s.length&&A.bM(s[a].a.a)}else s=!1
return s},
$S:0}
A.oX.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.a.ai(B.j,B.a.gD(s[a].y))<6},
$S:0}
A.oY.prototype={
$1(a){return!this.a.$1(a)},
$S:0}
A.oN.prototype={
$2(a,b){A.m(a)
A.be(b)
B.a.l(this.a,a,b)
return b},
$S:66}
A.oO.prototype={
$2(a,b){A.m(a)
A.be(b)
B.a.l(this.a,a,b)
return b},
$S:66}
A.oP.prototype={
$1(a){return A.bf(t.x.a(a).a.a)},
$S:11}
A.oQ.prototype={
$1(a){return t.af.a(a)},
$S:157}
A.fA.prototype={
giI(){var s,r,q,p,o,n,m,l=this,k=l.b
if(k===$){s=A.u(t.e,t.d4)
for(r=l.a,q=r.length,p=t.ac,o=0;o<r.length;r.length===q||(0,A.y)(r),++o){n=r[o]
m=A.w(A.ya(n),p)
s.l(0,n,m)}l.b!==$&&A.aj()
l.b=s
k=s}return k}}
A.ke.prototype={
$1(a){return t.B.a(a).w},
$S:30}
A.r_.prototype={
$2(a,b){A.m(a)
return J.eH(t.hv.a(b))},
$S:158}
A.r2.prototype={
$1(a){if((this.a.a+=a)>5e7)throw A.f(B.eI)},
$S:2}
A.r0.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="QuadPoints"
A.m(a)
t.hv.a(b)
s=h.c
r=J.x(s)
q=r.h(s,a)
if(q instanceof A.q)q=h.b.h(0,q.a)
q.toString
p=t.G
p.a(q)
o=h.d
n=J.a_(h.e,a)
if(n instanceof A.q)n=o.h(0,n.a)
n.toString
m=A.B9(o,p.a(n),b,h.f,h.r,h.w)
if(m==null)return
p=h.a.b=!1
if(m.length===0)l=null
else{q=A.aL(q,t.N,t.X)
q.l(0,"Rect",A.Cx(m,h.x))
q.af(0,g)
l=q}q=l==null
if(!q?B.a.Z(m,new A.qZ()):p){p=[]
for(o=m.length,k=0;k<m.length;m.length===o||(0,A.y)(m),++k){n=m[k].b
n.toString
B.a.A(p,n)}l.l(0,g,p)}A:{j=r.h(s,a)
s=j instanceof A.q
i=s?j.a:null
if(s){h.y.l(0,i,l)
if(q)B.a.l(h.z,a,null)
break A}B.a.l(h.z,a,l)}},
$S:159}
A.qZ.prototype={
$1(a){return t.kH.a(a).b!=null},
$S:19}
A.r1.prototype={
$1(a){return a==null},
$S:3}
A.pA.prototype={
$1(a){var s,r,q,p,o,n,m,l=this.a,k=a instanceof A.q?l.h(0,a.a):a
A:{s=null
if(t.j.b(k)){r=A.b([],t.u)
for(q=J.a7(k),p=q.gq(k),o=l.b,l=l.a;p.k();){n=p.gn()
if(n instanceof A.q){m=n.a
if(o.u(m)){m=o.h(0,m)
m.toString
m=new A.a2(l,m)
m.t()
m.t()
m.t()
m=m.T()}else m=null}else m=n
m=A.eh(A.O(m))
if(m!=null)r.push(m)}B:{if(r.length===q.gm(k)&&B.a.Z(r,new A.pB())){l=r
break B}l=s
break B}break A}l=s
break A}return l},
$S:161}
A.pB.prototype={
$1(a){return isFinite(A.a4(a))},
$S:9}
A.py.prototype={
$1(a){var s,r,q
t.H.a(a)
s=t.u
r=A.b([],s)
for(q=0;q<a.length;q+=2)r.push(a[q])
s=A.b([],s)
for(q=1;q<a.length;q+=2)s.push(a[q])
return this.a.bA(B.a.W(r,B.r),B.a.W(s,B.r),B.a.W(r,B.p),B.a.W(s,B.p))},
$S:162}
A.pz.prototype={
$1(a){var s,r,q,p=null,o=t.iw.a(a).a,n=J.x(o),m=n.gm(o)===4,l=p,k=p,j=p
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=p
if(!m)throw A.f(A.K("Pattern matching error"))
n=this.a
m=n.d
if(typeof s!=="number")return s.ak()
r=!1
if(s>m-2){q=n.c
if(typeof l!=="number")return l.ak()
if(l>q-2){if(typeof k!=="number")return A.C(k)
if(s+k<m+n.b+2){if(typeof j!=="number")return A.C(j)
n=l+j<q+n.a+2}else n=r}else n=r}else n=r
return n},
$S:163}
A.nJ.prototype={
$1(a){return J.ba(this.a,new A.nK(t.H.a(a)))},
$S:16}
A.nK.prototype={
$1(a){return A.xo(t.kH.a(a).a,this.a)},
$S:19}
A.nD.prototype={
$1(a){return J.ba(this.a,new A.nC(t.H.a(a)))},
$S:16}
A.nC.prototype={
$1(a){return A.q2(this.a,t.kH.a(a).a)>0.5},
$S:19}
A.nE.prototype={
$1(a){return J.hv(this.a,new A.nB(t.H.a(a)))},
$S:16}
A.nB.prototype={
$1(a){return A.q2(t.kH.a(a).a,this.a)>0.5},
$S:19}
A.nF.prototype={
$1(a){return A.q2(this.a,t.kH.a(a).a)>0.5},
$S:19}
A.nG.prototype={
$1(a){return J.ba(t.B.a(a).w,new A.nA(this.a))},
$S:6}
A.nA.prototype={
$1(a){return this.a.$1(t.T.a(a).e)},
$S:4}
A.nH.prototype={
$2(a,b){var s,r=t.dC
r.a(a)
s=this.a
return B.c.a9(A.ne(r.a(b).b,s),A.ne(a.b,s))},
$S:164}
A.nI.prototype={
$1(a){return J.ba(t.e.a(a).a,new A.nz())},
$S:165}
A.nz.prototype={
$1(a){return t.B.a(a).gbU()},
$S:6}
A.oa.prototype={
$1(a){var s
t.H.a(a)
s=this.a.a
return A.xo(s,a)||A.q2(a,s)>0.5},
$S:16}
A.pt.prototype={
$1(a){return A.am(a).length!==0},
$S:41}
A.pu.prototype={
$1(a){return t.ce.a(a).a[1]},
$S:68}
A.pv.prototype={
$1(a){return t.ce.a(a).a[2]},
$S:68}
A.nc.prototype={
$1(a){var s,r=a.h(0,1)
r.toString
s=A.cZ(r,8)
if(s==null){r=a.h(0,1)
r.toString}else r=A.c6(s)
return r},
$S:69}
A.ng.prototype={
$1(a){return J.a_(t.H.a(a),0)},
$S:8}
A.nh.prototype={
$1(a){return J.a_(t.H.a(a),1)},
$S:8}
A.ni.prototype={
$1(a){var s
t.H.a(a)
s=J.x(a)
return s.h(a,0)+s.h(a,2)},
$S:8}
A.nj.prototype={
$1(a){var s
t.H.a(a)
s=J.x(a)
return s.h(a,1)+s.h(a,3)},
$S:8}
A.tR.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.S(t.S)
r=f.a
q=[b]
B.a.A(q,A.Cg(r,a))
r.cP(q,s)
q=f.b
if(!s.J(0,q.gaY(q)))return b
q=t.N
p=t.X
o=A.aL(b,q,p)
n=J.t(f.c?B.cD:c.gaa())
m=f.d
l=m.b
m=m.a
k=r.b
r=r.a
while(n.k()){j=n.gn()
i=c.h(0,j)
if(i instanceof A.q){h=i.a
if(l.u(h)){h=l.h(0,h)
h.toString
h=new A.a2(m,h)
h.t()
h.t()
h.t()
h=h.T()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.q){h=g.a
if(k.u(h)){h=k.h(0,h)
h.toString
h=new A.a2(r,h)
h.t()
h.t()
h.t()
h=h.T()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.gaa().Z(0,g.gby())
else h=!1
if(h){h=A.cU(q,p)
h.A(0,i)
if(e.b(g))h.A(0,g)
o.l(0,j,h)}}return o},
$S:70}
A.tP.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return t.f.b(s)&&J.D(s.h(0,"Type"),"/Pages")&&s.u("Parent")&&s.u("Resources")},
$S:0}
A.tQ.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.u("Resources")?b:c},
$S:70}
A.jU.prototype={}
A.dr.prototype={
gck(){var s,r=A.b([],t.t)
for(s=this.w;s!=null;s=s.b)r.push(s.a)
return new A.b0(r,t.bs)}}
A.k1.prototype={}
A.m7.prototype={
eR(a,b){var s
if(t.f.b(a)){s=a.h(0,B.h.az(b,1))
if(s instanceof A.q)s=this.a.h(0,s.a)}else s=null
return s},
ig(a){var s=this.f,r=s.h(0,a)
if(r==null){r=new A.m8(this,a).$0()
s.l(0,a,r)
s=r}else s=r
return s},
ih(a){var s,r,q,p,o,n=this,m=n.r,l=m.h(0,a)
if(l==null){s=n.e
l=!1
if(s===$){r=n.b.h(0,"XObject")
if(r instanceof A.q)r=n.a.h(0,r.a)
n.e!==$&&A.aj()
s=n.e=r}q=n.eR(s,a)
A:{if(t.f.b(q)){p=q.h(0,"Subtype")
if(p==null)o=q.u("Subtype")
else o=!0
if(o)l="/Image"===p}break A}m.l(0,a,l)
m=l}else m=l
return m},
jL(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null,a3=A.b([],t.pl),a4=a1.c,a5=a4.gb7(),a6=A.b([],t.pa),a7=new A.dR(a2,!1,1)
for(s=A.Y(a5,0,t.a7),r=J.t(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),p=t.A,o=a4.gfJ(),n=a4.a,m=a2,l=0,k=!1;s.k();){j=s.c
j=j>=0?new A.v(q+j,r.gn()):A.r(A.F())
i=j.a
h=j.b
g=h.a
f=h.b
e=A.jJ(f,p)
if("q"===g){B.a.p(a6,a7)
continue}d="Q"===g
if(d&&a6.length===0){++l
continue}if(d){if(0>=a6.length)return A.a(a6,-1)
a7=a6.pop()
continue}if("BT"===g){k=!0
continue}if("ET"===g){k=!1
continue}if("Tz"===g&&e!=null){if(e.a===B.aj){j=A.eh(B.k.ae(A.a5(n,e.b,e.c)))
if(j==null)j=0}else j=0
a7=new A.dR(a7.a,a7.b,j/100)
continue}if("Tf"===g){j=f.length
j=j>1&&f[j-2].a===B.M}else j=!1
if(j){j=f.length
c=j-2
if(!(c>=0))return A.a(f,c)
c=f[c]
b=B.k.ae(A.a5(n,c.b,c.c))
c=a1.ig(b)
a7=new A.dR(B.h.az(b,1),c,a7.c)
continue}if("BMC"===g||"BDC"===g){j=m==null?a2:m.c
j=(j==null?0:j)+1
m=new A.jU(i,m,j)
if(j>201)throw A.f(B.ep)
continue}if("EMC"===g){m=m==null?a2:m.b
continue}j=!1
if("Tj"===g||"'"===g||'"'===g||"TJ"===g)if(e!=null)j=e.a===B.ak?B.a.J(e.d,o):a4.cS(e)
if(j){a=a1.i2(i)
B.a.p(a3,new A.dr(h,!0,a7.c,a1.eQ(e),a.a,a.b,a7.b,m,a2,a7.a))
continue}if("BI"===g){B.a.p(a3,new A.dr(h,!1,1,0,0,!1,!1,m,a2,a2))
continue}if("Do"===g)j=(e==null?a2:e.a)===B.M
else j=!1
if(j){a0=B.k.ae(A.a5(n,e.b,e.c))
if(a1.ih(a0))B.a.p(a3,new A.dr(h,!1,1,0,0,!1,!1,m,B.h.az(a0,1),a2))}}s=B.h.a2("q\n",l+1)
r=k?"ET\n":""
q=m==null?a2:m.c
return new A.k1(a4,a3,a1.b,s,"\n"+r+B.h.a2("EMC\n",q==null?0:q)+B.h.a2("Q\n",a6.length+1))},
eQ(a){var s,r
if(a.a!==B.ak)return 0
s=a.d
r=A.E(s)
return new A.dG(s,r.i("k(1)").a(new A.m9(this)),r.i("dG<1>")).bI(0,0,new A.ma(this),t.i)},
i2(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gb7(),r=A.aG(r,a+1,null,A.E(r).c),q=r.$ti,r=new A.aA(r,r.gm(0),q.i("aA<a0.E>")),q=q.i("a0.E"),p=s.gfJ(),o=0;r.k();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.ek.v(0,m))return B.bs
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.eQ(B.a.gG(l))
n=B.a.gG(l)
if(n.a===B.ak?B.a.J(n.d,p):s.cS(n))return new A.v(o,!0)}return B.bs}}
A.m8.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.d
if(m===$){s=n.b.h(0,"Font")
if(s instanceof A.q)s=n.a.h(0,s.a)
n.d!==$&&A.aj()
m=n.d=s}r=n.eR(m,this.b)
q=t.f
if(q.b(r)){p=r.h(0,"Encoding")
o=p instanceof A.q?n.a.h(0,p.a):p}else o=null
if(!B.h.fI(A.O(o),"-V"))n=q.b(o)&&J.D(o.h(0,"WMode"),"1")
else n=!0
return n},
$S:24}
A.m9.prototype={
$1(a){return!this.a.c.cS(t.A.a(a))},
$S:71}
A.ma.prototype={
$2(a,b){return A.a4(a)+this.a.c.fZ(t.A.a(b))},
$S:170}
A.ao.prototype={
C(a){return this.a}}
A.c9.prototype={}
A.cX.prototype={
b_(){return"OperandKind."+this.b}}
A.b6.prototype={}
A.bv.prototype={}
A.ig.prototype={
gb7(){var s,r=this,q=r.c
if(q===$){s=r.iq()
r.c!==$&&A.aj()
r.c=s
q=s}return q},
fZ(a){var s
if(a.a===B.aj){s=A.eh(B.k.ae(A.a5(this.a,a.b,a.c)))
if(s==null)s=0}else s=0
return s},
cS(a){var s,r,q,p,o
t.A.a(a)
if(a.a!==B.aI)return!1
s=this.a
r=a.b
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===40)return a.c-r>2
for(p=r+1,r=a.c-1;p<r;++p){if(!(p<q))return A.a(s,p)
o=s[p]
if(!(o===32||o===10||o===13||o===9||o===12||o===0))return!0}return!1},
iq(){var s,r,q,p,o,n,m,l=this,k=A.b([],t.fI),j=t.aX,i=A.b([],j)
for(s=l.a,r=s.length;;){l.dF()
q=l.b
if(q>=r)return k
p=l.dE(0)
if(p!=null){if(i.length>1e6)throw A.f(B.eq)
B.a.p(i,p)
continue}o=l.b
n=B.k.ae(A.a5(s,q,o===q?l.b=o+1:o))
if(n==="BI")l.iC()
if(B.el.v(0,n)){o=l.d
m=i.length
o+=1+m
l.d=o
if(o>2e6)throw A.f(B.eo)
q=m===0?q:B.a.gD(i).b
B.a.p(k,new A.bv(n,i,q,l.b))}i=A.b([],j)}},
dE(a){var s,r,q,p,o,n,m,l,k,j=this
if(a>60)throw A.f(B.em)
s=j.b
r=j.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
if(47===p){j.b=s+1
j.fa()
return new A.b6(B.M,s,j.b,B.L)}if(40===p){j.iD()
return new A.b6(B.aI,s,j.b,B.L)}if(91===p){j.b=s+1
o=j.eN(93,a)
return new A.b6(B.ak,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.eN(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.b6(B.bk,s,r?j.b=m+1:m,o)}if(n){l=B.f.bS(r,62,s)
if(l<0)throw A.f(B.bz)
r=l+1
j.b=r
return new A.b6(B.aI,s,r,B.L)}j.fa()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.b6(B.aj,s,q,B.L)
return B.e6.v(0,B.k.ae(A.a5(r,s,q)))?new A.b6(B.bl,s,j.b,B.L):null},
eN(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.aX)
for(s=b+1,r=m.a,q=r.length;;){m.dF()
p=m.b
if(p>=q)throw A.f(B.eM)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.dE(s)
n=m.b
if(n===p)throw A.f(B.eL)
if(++m.d>2e6)throw A.f(B.en)
B.a.p(l,o==null?new A.b6(B.bl,p,n,B.L):o)}},
dF(){var s,r,q,p,o=this
for(s=o.a,r=s.length;q=o.b,q<r;){if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(p===37)for(;;){if(q<r){if(!(q<r))return A.a(s,q)
p=s[q]
p=p!==10&&p!==13}else p=!1
if(!p)break;++q
o.b=q}else if(p===32||p===10||p===13||p===9||p===12||p===0)o.b=q+1
else return}},
fa(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(s<p){if(!(s>=0&&s<p))return A.a(q,s)
r=!A.zU(q[s])}else r=!1
if(!r)break
this.b=s+1}},
iD(){var s,r,q,p,o,n,m=this
for(s=m.a,r=s.length,q=0;p=m.b,p<r;){o=p+1
m.b=o
if(!(p>=0&&p<r))return A.a(s,p)
n=s[p]
if(n===92)m.b=o+1
if(n===40)++q
if(n===41){--q
p=q===0}else p=!1
if(p)return}throw A.f(B.bz)},
iC(){var s,r,q,p,o,n=this
for(s=n.a,r=s.length;;){n.dF()
q=n.b
if(q>=r)throw A.f(B.by)
if(!(q>=0))return A.a(s,q)
if(s[q]===73){p=q+1
p=p<r&&s[p]===68}else p=!1
if(p)break
n.dE(0)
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
q=p&&n.ii(q,12)}else q=o
o=q}}if(!o)continue
n.b+=2
return}throw A.f(B.by)},
ii(a,b){var s,r,q=this.a,p=q.length,o=a+b,n=a
for(;;){if(!(n<o&&n<p))break
if(!(n>=0&&n<p))return A.a(q,n)
s=q[n]
if(s<=126){if(s<32)r=!(s===32||s===10||s===13||s===9||s===12||s===0)
else r=!1
r=r||s===0}else r=!0
if(r)return!1;++n}return!0}}
A.u_.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.q)m=n.h(0,m.a)
A:{if(m==null){n=B.a6
break A}if(t.j.b(m)){s=[]
for(r=J.t(m),q=n.b,n=n.a;r.k();){p=r.gn()
if(p instanceof A.q){o=p.a
if(q.u(o)){o=q.h(0,o)
o.toString
o=new A.a2(n,o)
o.t()
o.t()
o.t()
o=o.T()}else o=null}else o=p
s.push(o)}n=s
break A}n=[m]
break A}return n},
$S:171}
A.oC.prototype={
$1(a){return A.m(a)!==62},
$S:0}
A.oB.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.f(B.eG)
while(s=n.length,s<5)B.a.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.b2,o)
s.push(B.b.ag(B.b.dd(r,B.b2[o]),256))}this.b.p(0,s)
B.a.bP(n)},
$S:7}
A.tU.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.iY(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.f(B.ch)
s=n.b
if(s!=null&&A.iY(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.r(B.bY)
l=$.vA()
if(!l.b.test(q)||B.ae.ad(q).length>127)A.r(B.ce)}return n.d.eg(k,!0)},
$S:172}
A.lW.prototype={
jQ(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.is(),g=i.bi(h.h(0,"Root")),f=i.bi(h.h(0,"Info")),e=i.bi(h.h(0,"ID"))
if(g.length===0||e.length===0)A.bl()
s=t.S
r=A.u(s,s)
s=i.c
s.p(0,new Uint8Array(A.Q(new A.aD("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.a1(q,q.r,q.e,A.h(q).i("a1<1>"));q.k();){p=q.d
o=s.gm(s)
if(i.iN(p,g===A.O(p)+" 0 R"))r.l(0,p,o)}n=s.gm(s)
m=new A.a9(r,r.$ti.i("a9<1>")).gG(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bd(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.h.bV(A.O(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.h.fI(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.p(0,new Uint8Array(A.Q(new A.aD(l.C(0)))))
return s.bo()},
is(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.bI(l,k<100?0:k-100,m)
l=A.af("startxref\\s+(\\d+)\\s+%%EOF\\s*$",!0,!1,!1).cQ(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.bl()
n.f=A.bE(s,m)
if(n.an()!=="xref")A.bl()
for(r=n.an(),l=n.d;r!=="trailer";r=n.an()){q=A.bE(r,m)
for(k=q+A.bE(n.an(),m),p=q;p<k;++p){o=A.bE(n.an(),m)
n.an()
if(n.an()==="n")l.l(0,p,o)}}return n.dn()},
iN(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.a.bP(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.an()!==s)A.bl()
if(e.an()!=="0")A.bl()
if(e.an()!=="obj")A.bl()
e.bh()
r=e.f
q=e.gdz()
p=q?e.dn():B.cS
if(!q)e.dR()
o=e.f
n=e.an()==="stream"
m=e.bi(p.h(0,"Type"))
l=e.bi(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.u("U")){if(p.u("EFF")&&e.bi(p.h(0,"EFF"))!==e.bi(p.h(0,"StmF")))A.wL()
return!1}k=new A.lZ(e,r)
if(b&&e.b!=null&&!p.u("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.Q(new A.aD(s+" 0 obj\r\n"))))
e.eB(r,o)
d.p(0,new Uint8Array(A.Q(new A.aD("\r\nendobj\r\n"))))
return!0}if(B.h.v(l,"/Crypt"))A.wL()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.bl()
h=A.a5(e.a,j,j+e.iH(i))
g=h.length
e.f=j+g
if(e.an()!=="endstream")A.bl()
if(m==="/Metadata"&&l.length===0&&!B.f.gL(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.fW(h)
h=f==null?h:f
B.a.p(d,new A.bX(i.a,i.b,new Uint8Array(A.Q(new A.aD(""+h.length)))))
B.a.a1(d,new A.m_())
d=e.c
d.p(0,new Uint8Array(A.Q(new A.aD(s+" 0 obj\r\n"))))
e.eB(r,o)
d.p(0,new Uint8Array(A.Q(new A.aD("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.Q(new A.aD("\r\nendstream\r\nendobj\r\n"))))
return!0},
eB(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.y)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.a5(p,o,m.a))
q.p(0,m.c)}q.p(0,A.a5(p,o,b))},
iH(a){var s,r,q,p,o=this,n=o.bi(t.r.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.bE(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.bE(r,null))
o.f=q==null?A.bl():q
if(0>=m)return A.a(n,0)
if(o.an()!==r)A.bl()
if(o.an()!=="0")A.bl()
if(o.an()!=="obj")A.bl()
p=A.bE(o.an(),null)
o.f=s
return p},
bi(a){return a==null?"":A.bI(this.a,a.a,a.b)},
dn(){var s,r,q,p,o,n,m,l=this,k=A.u(t.N,t.r)
l.bh()
if(!l.gdz())A.bl()
l.f+=2
l.bh()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.bl()
o=B.h.az(l.an(),1)
l.bh()
n=l.f
l.dR()
k.l(0,o,new A.v(n,l.f))
l.bh()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.u("ByteRange")||B.ej.v(0,l.bi(k.h(0,"Type")))
else s=!1
if(s)B.a.bJ(l.e,new A.lX(m))
return k},
dR(){var s,r,q,p,o,n,m,l,k,j=this
j.bh()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gdz()
else n=!0
if(n){m=o?j.ij():j.i7()
s=j.b
l=s==null?null:s.fW(m)
if(l!=null){s=j.f
q=o?A.Aw(l):new Uint8Array(A.Q(new A.aD(A.hr(l))))
B.a.p(j.e,new A.bX(r,s,q))}}else if(p===60)j.dn()
else if(p===91){++j.f
j.bh()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.dR()
j.bh()}j.f=r+1}else{if(j.an().length===0)A.bl()
if(p<48||p>57)return
k=j.f
if(j.an()!=="0"||j.an()!=="R")j.f=k}},
i7(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.bE(A.c6(s),16)
if(l==null)l=r
else{B.a.p(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.a.p(p,l<<4>>>0)
return new Uint8Array(A.Q(p))},
ij(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.hY(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.a.p(l,10)}else B.a.p(l,o)}m.f=s+1
return new Uint8Array(A.Q(l))},
hY(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.lY()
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
if(s[r]===10)l.f=r}else if(p!==10){switch(A.c6(p)){case"n":s=10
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
an(){var s,r,q,p,o=this
o.bh()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.ef.v(0,p)))break
p=++o.f}return A.bI(r,s,o.f)},
bh(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gdz(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.lZ.prototype={
$1(a){var s=this.b+2
return B.a.e1(this.a.e,0,new A.bX(s,s,new Uint8Array(A.Q(new A.aD(a)))))},
$S:72}
A.m_.prototype={
$2(a,b){var s=t.kW
return B.b.a9(s.a(a).a,s.a(b).a)},
$S:174}
A.lX.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:175}
A.lY.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.ih.prototype={}
A.k5.prototype={
$1(a){var s=this.b
B.f.bs(this.a.ap(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.k4.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.z6(B.f.gK(new Uint8Array(A.Q(this.c.ap(a,q)))),0,B.b.a4(q,2))
r=B.u.ai(s,0)
return A.bI(s,0,r<0?s.length:r)},
$S:39}
A.fG.prototype={
j(a,b,c){var s,r,q,p,o
A.v9(c,t.n,"T","_call")
t.oT.a(b)
s=A.d5(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.y)(b),++p)r.push(b[p])
o=A.x2(s[a].apply(s,r))
return c.a(o==null?null:A.m(o))},
cG(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.f(B.aq)
return s},
ap(a,b){return A.w5(t.eb.a(A.d5(this.a.memory).buffer),a,b)},
cY(a){var s,r=this,q=r.cG(512),p=r.ap(q,4)
p.$flags&2&&A.l(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.l(0,s,q)
return s},
eg(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.d1(n)
n=new A.l2(o,m)
q=o.a
if(typeof n=="function")A.r(A.bb("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.B4,n)
p[$.j9()]=n
s=A.m(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.D(A.k6(o,A.b([1,s],t.t),new A.l1(o,a,r),t.S),0)?m.bo():null
return n}finally{q.removeFunction(s)}},
iZ(a){return this.j("FPDF_CloseXObject",A.b([A.m(a)],t.a),t.n)},
iT(a){return this.j("FPDFPage_GetAnnotCount",A.b([a],t.a),t.S)},
jD(a,b,c){var s,r,q=this,p=new A.l0(q,b),o=q.a
if(typeof p=="function")A.r(A.bb("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.B5,p)
r[$.j9()]=p
s=A.m(o.addFunction(r,"iiiii"))
try{p=A.k6(q,A.b([c,s,0],t.t),new A.l_(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.l2.prototype={
$3(a,b,c){A.m(a)
this.b.p(0,new Uint8Array(A.Q(this.a.ap(A.m(b),A.m(c)))))
return 1},
$S:176}
A.l1.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.l0.prototype={
$4(a,b,c,d){var s
A.m(a)
A.m(b)
A.m(c)
A.m(d)
s=this.a
B.f.bs(s.ap(c,d),0,s.ap(this.b+b,d))
return 1},
$S:62}
A.l_.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.tp.prototype={
$1(a){return B.c.aE(A.a4(a),2)},
$S:17}
A.tr.prototype={
$1(a){return this.a.p(0,B.n.ad(a))},
$S:72}
A.tq.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.a.p(r,q.gm(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:177}
A.tV.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.f(B.c_)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.bz(a.bX(!0))
return new A.v(r,s>=0?A.bz(a.av()):null)},
$S:178}
A.qu.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.Y(0,new A.qt(this.b,o,a),t.P)
return A.bz(a.av())},
$S:179}
A.qt.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aC(s,s.r,s.e,A.h(s).i("aC<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.k();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.cm(r,m.b,new A.qs(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.r(B.G)},
$S:5}
A.qs.prototype={
$1(a){return this.a.jD(this.b,a,this.c.b.length)},
$S:1}
A.qv.prototype={
$2(a,b){var s,r
A.m(a)
A.m(b)
s=this.a.bM(b)
r=A.aL(this.c.h(0,a).a,t.N,t.X)
r.l(0,"Length",""+s.length)
this.b.b4(0,b,r,s)},
$S:180}
A.q6.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.at(s,24,new A.q7(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.at(s,8,new A.q8(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.f(A.K(c))
if(l!==1000003||e.b.v(0,k))return
b=J.x(o)
s=b.gm(o)===4
j=d
i=d
h=d
if(s){g=b.h(o,0)
j=b.h(o,1)
i=b.h(o,2)
h=b.h(o,3)}else g=d
if(!s)throw A.f(A.K(c))
b=e.c
f=b.h(0,k)
if(f==null)f=new A.ep(0,0)
if(typeof g!=="number")return g.a2()
if(typeof j!=="number")return j.a2()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.a2()
if(typeof h!=="number")return h.a2()
b.l(0,k,new A.ep(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:45}
A.q7.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bH(f,a,4)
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
if(!q)A.r(A.K(g))
f=J.x(r)
q=f.gm(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.r(A.K(g))
if(typeof m!=="number")return m.a2()
if(typeof i!=="number")return A.C(i)
if(typeof p!=="number")return p.a2()
if(typeof k!=="number")return A.C(k)
if(typeof l!=="number")return A.C(l)
if(typeof j!=="number")return A.C(j)
if(typeof o!=="number")return o.a2()
if(typeof n!=="number")return n.a2()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:12}
A.q8.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.vD(B.f.gK(new Uint8Array(A.Q(s.ap(a,8)))))},
$S:181}
A.q5.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.Y(k,new A.q4(o,n,m),l)},
$S:47}
A.q4.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:5}
A.ok.prototype={
$1(a){var s,r=this.b.h(0,A.am(a))
if(r instanceof A.q)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.u("FunctionType")
else s=!0
return s},
$S:41}
A.m0.prototype={
dA(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.q)r=this.a.h(0,r.a)
s=J.d9(r)
if(!s.V(r,a))s=t.j.b(r)&&s.v(r,a)
else s=!0
return s},
fo(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bM(a2),a4=t.N,a5=t.X,a6=A.u(a4,a5)
for(s=["Width","Height","BitsPerComponent","Filter","DecodeParms"],r=s.length,q=a.c,p=0;p<r;++p){o=s[p]
n=q.h(0,o)
if(n!=null)a6.l(0,o,n)}a6.l(0,"Type","/XObject")
a6.l(0,"Subtype","/Image")
a6.l(0,"Length",""+a3.length)
s=a.f
a6.l(0,a0,s?q.h(0,a0):"/DeviceRGB")
if(s){s=q.h(0,"Decode")
if(s!=null)a6.l(0,"Decode",s)}if(a7){s=q.h(0,"SMask")
if(s!=null)a6.l(0,"SMask",s)}s=t.S
m=A.i9([a2],s)
a1.cP(a6,m)
l=m.W(0,B.ad)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.Q(new A.aD("/P Do")))
s=A.u(s,t._)
g=new A.c3(s)
r=t.K
g.aA(0,l,A.ac(["Type","/Catalog","Pages",new A.q(k)],a4,r))
g.aA(0,k,A.ac(["Type","/Pages","Count","1","Kids",A.b([new A.q(j)],t.cH)],a4,r))
g.aA(0,j,A.ac(["Type","/Page","Parent",new A.q(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.q(i),"Resources",A.ac(["XObject",A.ac(["P",new A.q(a2)],a4,t.E)],a4,t.bS)],a4,r))
g.b4(0,i,A.ac(["Length",""+h.length],a4,a4),h)
for(r=A.aP(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.k();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.l(0,d,A.b([A.a5(n,c,b)],e))}}g.b4(0,a2,a6,a3)
return g.aT(A.ac(["Root",new A.q(l)],a4,a5))},
hk(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.u(t.N,t.X)
k.l(0,"Type","/XObject")
k.l(0,"Subtype","/Image")
k.l(0,"Width",""+a)
k.l(0,"Height",""+b)
k.l(0,"BitsPerComponent","8")
s=m.f
k.l(0,l,s?"/DeviceRGB":m.c.h(0,l))
k.l(0,"Filter","/DCTDecode")
k.l(0,"Length",""+c.length)
if(!s){s=m.c.h(0,"Decode")
if(s!=null)k.l(0,"Decode",s)}for(s=["Intent","Interpolate","SMask","OC","StructParent","Metadata"],r=s.length,q=m.c,p=0;p<r;++p){o=s[p]
n=q.h(0,o)
if(n!=null)k.l(0,o,n)}return new A.fW(k,c)}}
A.m1.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.q?this.a.h(0,s.a):s},
$S:182}
A.m2.prototype={
$1(a){var s=A.cZ(A.O(this.a.$1(a)),null)
return s==null?0:s},
$S:183}
A.oe.prototype={
$1(a){return a.Y(0,new A.od(this.a,this.b,this.c),t.C)},
$S:40}
A.od.prototype={
$1(a){return A.x8(this.a,a,this.b,this.c)},
$S:26}
A.q1.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.Y(0,new A.q0(a,s.b,r,s.c,s.d),t.C)},
$S:40}
A.q0.prototype={
$1(a){var s=this
A.y6(s.a,a,s.b,B.ax)
return A.x8(s.c,a,s.d,s.e)},
$S:26}
A.ob.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.qh.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.ka.prototype={
fW(a){var s,r,q=a.length,p=16-B.b.ag(q,16),o=A.j7(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.f.bs(r,0,o)
B.f.bs(r,16,a)
B.f.aG(r,q,s,p)
this.a.dZ(r)
return r}}
A.kb.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.ae.ad(a)
r=A.j7(8)
q=A.j7(8)
p=A.w(A.yt(s,r,b),t.S)
B.a.A(p,r)
B.a.A(p,q)
o=new Uint8Array(A.Q(p))
p=A.ul(A.yt(s,q,b))
return new A.v(o,A.xa(new A.eJ(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.ay)},
$S:184}
A.tW.prototype={
$2(a,b){return A.m(a)+A.m(b)},
$S:10}
A.q.prototype={}
A.b8.prototype={
hn(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.k.ae(A.a5(j,i<64?0:i-64,k)),g=A.bE(B.a.gD(B.h.eh(B.h.cl(B.h.az(h,B.h.jB(h,"startxref")+9)),A.af("\\s",!0,!1,!1))),k),f=new A.a2(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.bE(s,k)
q=A.bE(f.t(),k)
for(p=0;p<q;++p){o=A.bE(f.t(),k)
f.t()
if(f.t()==="n")j.l(0,r+p,o)}}i=t.G
i=i.a(i.a(f.T()))
l.d!==$&&A.dX()
l.d=i
i=A.h(j).i("ay<1,2>")
n=A.w(new A.ay(j,i),i.i("e.E"))
B.a.a1(n,new A.kd())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.l(0,m.a,i)}},
h(a,b){return this.b.u(b)?this.f0(b).T():null},
jf(a){return a instanceof A.q?this.h(0,a.a):a},
bM(a){var s,r,q=this.f0(a)
q.T()
q.t()
s=q.b
r=this.c.h(0,a)
r.toString
return A.a5(this.a,s+2,r-21)},
cP(a,b){var s,r,q,p,o,n,m,l,k
t.nO.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.q){n=m.a
if(b.v(0,n))continue
if(p.u(n)){l=p.h(0,n)
l.toString
l=new A.a2(o,l)
l.t()
l.t()
l.t()
k=l.T()}else k=null
if(q.b(k)&&B.a.v(B.cO,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.a.A(s,m.gaB())
else if(r.b(m))B.a.A(s,m)}},
f0(a){var s=this.b.h(0,a)
s.toString
s=new A.a2(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.kd.prototype={
$2(a,b){var s=t.p6
return B.b.a9(s.a(a).b,s.a(b).b)},
$S:185}
A.c3.prototype={
b4(a,b,c,d){var s=t.h,r=A.b([B.n.ad(""+b+" 0 obj\r\n"),B.n.ad(A.cD(c))],s)
if(d!=null)B.a.A(r,A.b([B.n.ad("stream\r\n"),d,B.n.ad("\r\nendstream")],s))
r.push(B.n.ad("\r\nendobj\r\n"))
this.a.l(0,b,r)
return r},
aA(a,b,c){return this.b4(0,b,c,null)},
fm(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.k();){m=r.d
if(c.u(m))this.aA(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.l(0,m,A.b([A.a5(q,l,k)],n))}}},
aT(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.d1(A.b([],t.h))
s.p(0,B.n.ad("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.h(r).i("a9<1>")
p=A.w(new A.a9(r,q),q.i("e.E"))
B.a.aH(p)
o=new A.bd("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.h.bV(""+s.gm(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.a.a5(q,s.giQ(s))}j=s.gm(0)
r=A.aL(a,t.N,t.X)
r.l(0,"Size",""+(B.a.gG(p)+1))
r="trailer\r\n"+A.cD(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.n.ad(o.C(0)))
return s.bo()}}
A.tw.prototype={
$1(a){return A.vr(a,this.a)},
$S:73}
A.tx.prototype={
$1(a){return A.vr(a,this.a)},
$S:73}
A.tN.prototype={
$2(a,b){return new A.a6(A.am(a),A.eF(b,this.a),t.eB)},
$S:187}
A.a2.prototype={
cC(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
t(){var s,r,q,p,o,n=this
n.cC()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.Ay(o)}else o=!1
if(!o)break;++r
n.b=r}return B.k.ae(A.a5(q,s,r))},
T(){var s,r,q,p,o,n,m,l,k=this,j=A.c6(k.cC()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.u(t.N,t.X)
while(k.cC()!==62)q.l(0,B.h.az(k.t(),1),k.T())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.cC()!==93)p.push(k.T());++k.b
return p}if(i){o=k.b
s=k.a
r=B.f.bS(s,62,o)+1
k.b=r
return B.k.ae(A.a5(s,o,r))}if("("===j)return k.iG()
n=k.t()
m=A.cZ(n,null)
l=k.b
if(m==null)return n
if(k.t()==="0"&&k.t()==="R")return new A.q(m)
k.b=l
return n},
iG(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.k.ae(A.a5(o,p,s))}}
A.iw.prototype={
geO(){var s,r=this,q=r.c
if(q===$){s=A.j4(r.a,B.aB)
r.c!==$&&A.aj()
r.c=s
q=s}return q},
gdB(){var s,r=this,q=r.d
if(q===$){s=r.geO()
if(s==null)s=B.a8
r.d!==$&&A.aj()
q=r.d=s}return q},
giJ(){var s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i===$){s=A.b([],t.js)
for(r=j.gdB(),q=r.length,p=t.w,o=t.d,n=t.fC,m=0;m<r.length;r.length===q||(0,A.y)(r),++m){l=A.b([r[m]],p)
k=new A.dS(A.b([],o),A.b([],n))
k.de(l)
s.push(k)}j.f!==$&&A.aj()
j.f=s
i=s}return i},
ges(){var s,r,q,p,o,n=this,m=n.r
if(m===$){s=A.u(t.S,t.B)
for(r=n.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.y)(r),++p){o=r[p]
s.l(0,o.a,o)}n.r!==$&&A.aj()
n.r=s
m=s}return m},
eK(a){var s=this.x,r=s.h(0,a)
if(r==null){r=this.eY(a,this.b)
s.l(0,a,r)
s=r}else s=r
return s},
eY(a,b){var s,r,q,p
t.eN.a(b)
this.bO(b.length*(J.a8(a.w)+5))
s=A.b([],t.oO)
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.y)(b),++q){p=b[q]
if(p.jo(a))s.push(p)}return s},
bO(a){if((this.y+=a)>1e9)throw A.f(B.aP)},
fM(a){var s=!1
if(this.a.length!==0)if(J.eI(a.a)){s=this.fF(a)
s=s==null?null:s.a!==0
s=s!==!1}return s},
jn(a){return B.a.J(this.a,new A.kZ(t.H.a(a)))},
fF(a){var s,r
try{s=this.geO()==null?null:this.hL(a)
return s}catch(r){if(A.ax(r) instanceof A.iS)return null
else throw r}},
hL(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.w
if(a6===$){s=A.uF(a5.a)
a5.w!==$&&A.aj()
a5.w=s
a6=s}r=a7.a
a5.bO(a6*A.uF(r))
q=A.wP(a7)
p=new A.kW(a5,q)
o=A.b([],t.v)
for(n=a5.a,m=n.length,l=t.oO,k=0;k<n.length;n.length===m||(0,A.y)(n),++k){j=n[k]
if(a5.eY(j,A.b([q],l)).length!==0&&!p.$1(j))o.push(j)}m=t.S
l=A.S(m)
for(i=o.length,k=0;h=o.length,k<h;o.length===i||(0,A.y)(o),++k)l.p(0,o[k].a)
a5.bO((h+A.uF(o))*500)
i=q.gh7()
o=A.j4(o,B.aB)
o=[i,A.wY(o==null?B.a8:o)]
i=o.length
h=t.ft
g=a5.giE()
f=t.d
e=t.fC
k=0
for(;k<i;++k){d=o[k]
c=d.a
c===$&&A.j()
if(c.length===0)continue
a6=a5.e
if(a6===$){b=a5.gdB()
s=new A.dS(A.b([],f),A.b([],e))
s.de(b)
a5.e!==$&&A.aj()
a5.e=s
a6=s}b=a6.e0(c,g)
a=b.$ti
b=new A.bC(b.a(),a.i("bC<1>"))
a=a.c
while(b.k()){a0=b.b
if(a0==null)a0=a.a(a0)
if(!a5.eq(a0,c))l.A(0,a0)}for(b=A.Y(a5.giJ(),0,h),a=J.t(b.a),a0=b.b,b=new A.z(a,a0,A.h(b).i("z<1>"));b.k();){a1=b.c
a1=a1>=0?new A.v(a0+a1,a.gn()):A.r(A.F())
a2=a1.a
a1=a1.b.a
a1===$&&A.j()
if(a1.length*2<c.length||!d.e0(a1,g).gq(0).k())continue
a3=A.S(m)
a4=a5.gdB()
if(!(a2>=0&&a2<a4.length))return A.a(a4,a2)
a4=J.t(a4[a2].a)
while(a4.k())a3.p(0,a4.gn().a)
if(!a5.eq(a3,a1))l.A(0,a3)}}r=A.w(r,t.B)
for(o=A.aP(l,l.r,l.$ti.c),m=o.$ti.c;o.k();){i=o.d
if(i==null)i=m.a(i)
i=a5.ges().h(0,i)
i.toString
r.push(i)}for(o=n.length,k=0;k<n.length;n.length===o||(0,A.y)(n),++k){j=n[k]
if(J.eI(j.w)||l.v(0,j.a))continue
if((a5.y+=r.length)>1e9)A.r(B.aP)
if(B.a.J(r,new A.kV(j))&&!p.$1(j))l.p(0,j.a)}return l},
eq(a,b){var s,r,q,p,o=this,n={}
t.nO.a(a)
s=n.a=null
r=A.b([],t.nw)
for(q=a.gq(a);q.k();){p=q.gn()
p=o.ges().h(0,p)
p.toString
r.push(o.eK(p))}q=r.length>=1
if(q){s=r[0]
n.a=B.a.cr(r,1)}if(!q)throw A.f(A.K("Pattern matching error"))
o.bO(s.length*B.a.bI(n.a,1,new A.kT(),t.S))
return B.a.J(s,new A.kU(n,o,b))}}
A.kY.prototype={
$2(a,b){return A.m(a)+J.a8(t.B.a(b).w)},
$S:33}
A.kZ.prototype={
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
A.kW.prototype={
$1(a){return B.a.J(this.a.eK(a),new A.kX(a,this.b))},
$S:6}
A.kX.prototype={
$1(a){var s=this.a
return t.lZ.a(a).di(s)<this.b.di(s)},
$S:74}
A.kV.prototype={
$1(a){return A.Ad(this.a.r,t.B.a(a).r)},
$S:6}
A.kT.prototype={
$2(a,b){return A.m(a)+J.a8(t.eN.a(b))},
$S:189}
A.kU.prototype={
$1(a){var s,r
t.lZ.a(a)
if(!B.a.Z(this.a.a,new A.kS(a)))return!1
s=a.gh7().a
s===$&&A.j()
r=this.c
this.b.bO(s.length*r.length)
return B.h.v(s,r)},
$S:74}
A.kS.prototype={
$1(a){return J.ug(t.eN.a(a),this.a)},
$S:190}
A.iS.prototype={}
A.bB.prototype={
hr(a){var s,r,q=this
for(s=J.t(q.a.a);s.k();){r=q.f_(s.gn())
q.c=Math.min(q.c,r.a)
q.d=Math.max(q.d,r.b)}},
gh7(){var s,r=this,q=r.e
if(q===$){s=A.wY(A.b([r.a],t.w))
r.e!==$&&A.aj()
r.e=s
q=s}return q},
ghN(){var s,r=this,q=r.f
if(q===$){s=J.ui(r.a.a,0,new A.mD(r),t.S)
r.f!==$&&A.aj()
r.f=s
q=s}return q},
f_(a){var s,r=this.b,q=A.j8(a.r,r.gcb())
if(q==null){q=a.b
s=a.c
s=new A.v(r.bk(q,s),r.bk(q,s))
r=s}else r=q
return r},
di(a){var s=this.b
return Math.abs(s.fl(a.b,a.c)-s.gaj())},
jo(a){var s,r,q,p,o,n=this,m=a.f,l=n.b,k=l.f,j=Math.max(m,k),i=Math.min(m,k)
if(j>i*2.5||n.di(a)>i*0.5)return!1
if(Math.cos(a.d-l.d)<0.98)return!1
s=n.f_(a)
r=s.a
q=s.b
p=k*0.3
m=n.d
l=Math.min(q,m+p)
k=n.c
o=l-Math.max(r,k-p)
if(o>=(q-r)*0.5)return!0
if(o>=(m-k)*0.5)m=J.eH(a.w)||n.eC(a,!0)*2>=n.ghN()
else m=!1
return m},
eC(a,b){return J.uk(a.w,new A.mC(this,b)).gm(0)},
hO(a){return this.eC(a,!1)}}
A.mE.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.a8(b.w)>J.a8(a.w)?b:a},
$S:54}
A.mD.prototype={
$2(a,b){return A.m(a)+this.a.hO(t.B.a(b))},
$S:33}
A.mC.prototype={
$1(a){var s,r,q
t.T.a(a)
s=a.a
if(s!==0&&!A.xr(A.c6(s)))return!1
s=this.a
r=s.b
q=r.bk(a.c,a.d)
if(this.b)s=q>s.c-r.f*0.3&&q<s.d
else s=!0
return s},
$S:4}
A.dS.prototype={
de(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=new A.bd("")
for(s=a2.length,r=a0.c,q=a0.b,p=!1,o=0;o<a2.length;a2.length===s||(0,A.y)(a2),++o)for(n=A.ya(a2[o]),m=n.$ti,n=new A.aA(n,n.gm(0),m.i("aA<a0.E>")),m=m.i("a0.E"),l=!0;n.k();l=f){k=n.d
k=(k==null?m.a(k):k).a
j=k[3]
i=k[2]
h=k[1]
l=l||i
k=B.h.cl(j)
g=A.bp(k.toLowerCase(),"\u201c","\u201d")
k=g.length
f=k===0
if(f)continue
e=A.xr(g)
for(d=!l,c=!p,b=0;b<k;++b){if(b===0)a=!d||!e||c
else a=!1
B.a.p(q,a)
B.a.p(r,h)}a1.a+=g
p=e}B.a.p(q,!0)
s=a1.C(0)
a0.a!==$&&A.dX()
a0.a=s},
e0(a,b){return new A.bn(this.jc(a,t.lt.a(b)),t.c1)},
jc(a,b){var s=this
return function(){var r=a,q=b
var p=0,o=2,n=[],m,l,k,j,i,h,g,f,e,d,c
return function $async$e0(a0,a1,a2){if(a1===1){n.push(a2)
p=o}for(;;)A:switch(p){case 0:c=r.length
if(c===0){p=1
break}m=s.a
m===$&&A.j()
q.$1(m.length*c)
l=B.h.ai(m,r),k=t.S,j=s.c,i=t.t,h=c<4,g=s.b
case 3:if(!(l>=0)){p=5
break}f=l+c
e=g.length
if(!(l<e)){A.a(g,l)
p=1
break}if(g[l]){if(!(f<e)){A.a(g,f)
p=1
break}e=!g[f]}else e=!0
if(e){p=4
break}if(h)e=!(s.eM(l,q)&&s.eM(f,q))
else e=!1
if(e){p=4
break}e=A.b([],i)
for(d=l;d<f;++d){if(!(d<j.length)){A.a(j,d)
p=1
break A}B.a.A(e,j[d])}q.$1(e.length*20)
p=6
return a0.b=A.fj(e,k),1
case 6:case 4:l=B.h.bS(m,r,l+1)
p=3
break
case 5:case 1:return 0
case 2:return a0.c=n.at(-1),3}}}},
eM(a,b){var s,r,q,p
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
return!J.ba(p,J.z7(s[q]))}}
A.ti.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.xX(A.d5(a).data)
k.toString
s=t.d2.a(k)
r=J.a_(s,"id")
try{k=J.a_(s,"method")
k.toString
A.am(k)
m=J.a_(s,"request")
m.toString
q=A.E2(this.a,k,t.f.a(m))
p=J.a_(q,"value")
k=t.kG
o=t.p.b(p)?A.b([A.d5(p.buffer)],k):A.b([],k)
v.G.postMessage(A.vl(A.ac(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.ax(l)
v.G.postMessage(A.vl(A.ac(["id",r,"crash",A.O(n)],t.N,t.X)),A.b([],t.kG))}},
$S:191}
A.bk.prototype={}
A.l3.prototype={
$1(a){a.toString
return A.al(a)},
$S:192}
A.u8.prototype={
$1(a){return B.c.aE(A.a4(a),6)},
$S:17}
A.u6.prototype={
$1(a){return A.be(a)?1:0},
$S:193}
A.u7.prototype={
$1(a){return B.c.aE(A.a4(a),4)},
$S:17}
A.nQ.prototype={
$2(a,b){var s,r,q=t.cy
q.a(a)
q.a(b)
q=a.b.a
s=b.b.a
r=B.c.a9(q[1]+q[2],s[1]+s[2])
return r!==0?r:a.a-b.a},
$S:194}
A.nR.prototype={
$1(a){return A.m(a)>65535},
$S:0}
A.oz.prototype={
$1(a){return B.c.aE(a/this.a.d*1000,1)},
$S:17}
A.ox.prototype={
$1(a){return t.iH.a(a).c},
$S:195}
A.oy.prototype={
$2(a,b){return B.h.bV(B.b.h3(a,16),b,"0").toUpperCase()},
$S:196}
A.ua.prototype={
$1(a){var s
A.m(a)
s=this.a.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a].b},
$S:0}
A.oq.prototype={
$1(a){var s,r,q,p,o,n=A.b([],t.u),m=this.a.h(0,a)
m=m==null?null:m.d
if(m==null)m=B.L
s=m.length
r=this.b.a
q=0
for(;q<m.length;m.length===s||(0,A.y)(m),++q){p=m[q]
if(p.a===B.aj){o=A.eh(B.k.ae(A.a5(r,p.b,p.c)))
if(o==null)o=0}else o=0
n.push(o)}return n},
$S:197}
A.op.prototype={
$1(a){var s=this.a
if(s.h(0,a)==null)s=0
else{s=s.h(0,a)
s.toString
s=this.b.fZ(s)}return s},
$S:198}
A.om.prototype={
$1(a){A.a4(a)
return a>=32&&a<=65535},
$S:9}
A.on.prototype={
$1(a){A.a4(a)
return a>-2&&a<2},
$S:9}
A.or.prototype={
$1(a){return B.c.jP(a*1000)/1000},
$S:14}
A.oo.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
t.H.a(a)
s=J.x(a)
r=s.gm(a)===4
q=e
p=e
o=e
if(r){n=s.h(a,0)
q=s.h(a,1)
p=s.h(a,2)
o=s.h(a,3)}else n=e
if(!r)throw A.f(A.K("Pattern matching error"))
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
l=B.c.B(f.f)
m=f.r
r=m.length
if(0>=r)return A.a(m,0)
j=B.c.B(m[0])
if(!(j>=0&&j<3))return A.a(B.aE,j)
j=B.aE[j]
if(1>=r)return A.a(m,1)
i=m[1]
if(2>=r)return A.a(m,2)
h=m[2]
if(3>=r)return A.a(m,3)
g=m[3]
if(4>=r)return A.a(m,4)
return new A.bk(f.a,s,q+f.c*o,k,l,j,i===1,h===1,g===1,m[4]===1,f.w,B.cL)},
$S:199};(function aliases(){var s=J.cT.prototype
s.hj=s.C
s=A.I.prototype
s.ej=s.al
s=A.e.prototype
s.dc=s.br
s.da=s.jT})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"BJ","zC",75)
r(J.B.prototype,"gaY","v",3)
r(A.d1.prototype,"giQ","p",42)
r(A.cu.prototype,"gaY","v",3)
q(A.c1.prototype,"gby","u",3)
p(A,"C9","zW",25)
o(A,"Ca","Ck",69)
q(A.ap.prototype,"gby","u",3)
q(A.c4.prototype,"gby","u",3)
r(A.aJ.prototype,"gaY","v",3)
r(A.b4.prototype,"gaY","v",3)
q(A.bG.prototype,"gby","u",3)
o(A,"D9","Ag",37)
o(A,"Da","Ah",37)
o(A,"Db","Ai",37)
p(A,"xT","CP",7)
s(A,"De","zH",75)
q(A.em.prototype,"gby","u",3)
r(A.bK.prototype,"gaY","v",3)
r(A.I.prototype,"gaY","v",3)
q(A.W.prototype,"gby","u",3)
o(A,"xU","A3",202)
o(A,"xV","Aj",1)
r(A.e.prototype,"gaY","v",3)
n(A,"DO",2,null,["$1$2","$2"],["ye",function(a,b){return A.ye(a,b,t.q)}],56,0)
n(A,"yc",2,null,["$1$2","$2"],["yd",function(a,b){return A.yd(a,b,t.q)}],56,0)
o(A,"Df","xj",16)
o(A,"Du","AV",17)
p(A,"DK","rK",7)
o(A,"yh","rQ",3)
q(A.U.prototype,"giX","cc",2)
m(A.bS.prototype,"gjJ",0,4,null,["$4"],["bC"],97,0,0)
o(A,"DQ","wz",4)
o(A,"DU","bh",0)
o(A,"to","b9",0)
o(A,"yj","bM",0)
o(A,"vq","bf",0)
o(A,"DR","xi",0)
o(A,"yk","BV",0)
o(A,"DT","xm",0)
o(A,"DS","BN",0)
o(A,"DV","Ei",1)
s(A,"j6","B2",65)
l(A.V.prototype,"gcb","bk",113)
q(A.hc.prototype,"gjO","eb",130)
q(A.ig.prototype,"gfJ","cS",71)
var k
q(k=A.fG.prototype,"giY","iZ",2)
q(k,"giS","iT",1)
o(A,"yn","v_",204)
o(A,"E3","cD",136)
q(A.b8.prototype,"gje","jf",23)
q(A.iw.prototype,"giE","bO",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.p,null)
q(A.p,[A.us,J.i_,A.fz,J.de,A.dI,A.d1,A.e,A.eN,A.bc,A.W,A.an,A.I,A.kf,A.aA,A.dm,A.bV,A.f6,A.fE,A.dH,A.fB,A.f3,A.z,A.aq,A.bU,A.a3,A.e3,A.cv,A.co,A.kO,A.jW,A.f5,A.hg,A.jQ,A.a1,A.aC,A.fi,A.dk,A.fO,A.ej,A.fD,A.iQ,A.lu,A.iW,A.bT,A.iF,A.iT,A.mG,A.iz,A.bC,A.bF,A.iC,A.dJ,A.aN,A.iA,A.iO,A.l8,A.fL,A.iG,A.cw,A.fN,A.aE,A.hA,A.eO,A.jA,A.mJ,A.bs,A.cL,A.lw,A.ie,A.fC,A.lx,A.cg,A.a6,A.aF,A.iR,A.is,A.fy,A.bd,A.jV,A.lS,A.hI,A.jB,A.l5,A.l7,A.jt,A.bJ,A.lR,A.mF,A.jD,A.l4,A.dp,A.lv,A.hY,A.bt,A.f1,A.ag,A.ci,A.hK,A.cN,A.e7,A.ju,A.lQ,A.jC,A.k_,A.eJ,A.hD,A.d2,A.bW,A.ed,A.mA,A.f7,A.c8,A.hl,A.aQ,A.lo,A.hL,A.ic,A.P,A.b7,A.U,A.b_,A.dq,A.bS,A.i7,A.ab,A.V,A.bj,A.hc,A.cx,A.mx,A.lI,A.aa,A.fA,A.jU,A.dr,A.k1,A.m7,A.ao,A.b6,A.bv,A.ig,A.lW,A.ih,A.m0,A.ka,A.q,A.b8,A.c3,A.a2,A.iw,A.iS,A.bB,A.dS,A.bk])
q(J.i_,[J.i1,J.fe,J.fg,J.e9,J.ea,J.dj,J.cR])
q(J.fg,[J.cT,J.B,A.cV,A.fq])
q(J.cT,[J.ij,J.ct,J.ck])
r(J.i0,A.fz)
r(J.jM,J.B)
q(J.dj,[J.e8,J.ff])
q(A.e,[A.cu,A.J,A.bR,A.N,A.bu,A.dF,A.dG,A.cp,A.di,A.dL,A.iy,A.iP,A.bn,A.d_,A.eP,A.eQ,A.eR,A.eS,A.eT,A.eU,A.eV,A.eW,A.eX,A.eY,A.eZ,A.f_,A.f0,A.f8,A.b5,A.ds,A.dt,A.du,A.dv,A.dw,A.dx,A.dy,A.dz,A.dA,A.dB,A.dC,A.dD,A.eg])
q(A.cu,[A.df,A.hm])
r(A.fJ,A.df)
r(A.fI,A.hm)
q(A.bc,[A.hC,A.jk,A.hZ,A.hB,A.it,A.rR,A.rT,A.lq,A.lp,A.nk,A.lG,A.lP,A.jS,A.t9,A.ty,A.tz,A.r9,A.l6,A.jh,A.je,A.jn,A.jo,A.tB,A.tA,A.qX,A.qY,A.lb,A.ln,A.lh,A.lg,A.ld,A.lf,A.lc,A.lj,A.lk,A.li,A.ll,A.pD,A.nw,A.nr,A.nx,A.pQ,A.pS,A.n5,A.n7,A.n8,A.n9,A.nb,A.oh,A.oj,A.oi,A.oE,A.mB,A.nZ,A.o1,A.o7,A.o2,A.o3,A.o4,A.o6,A.o0,A.nY,A.qH,A.qI,A.qG,A.qD,A.qC,A.qF,A.qL,A.qK,A.oH,A.pU,A.pT,A.oc,A.ou,A.ot,A.pK,A.pI,A.pH,A.px,A.ol,A.kg,A.kh,A.ki,A.mW,A.mR,A.mT,A.mS,A.mV,A.mQ,A.mL,A.mM,A.mO,A.mP,A.mN,A.qJ,A.tH,A.tF,A.tE,A.tG,A.tD,A.rm,A.rp,A.rq,A.rv,A.rx,A.rw,A.ru,A.rr,A.rn,A.lU,A.lV,A.nq,A.np,A.n4,A.o9,A.o8,A.pW,A.tc,A.pb,A.pc,A.pl,A.pO,A.u2,A.u4,A.u3,A.p8,A.qT,A.tg,A.tf,A.td,A.te,A.jX,A.jZ,A.jY,A.tI,A.rX,A.rY,A.k7,A.rV,A.rW,A.tm,A.tl,A.pj,A.rU,A.qU,A.rP,A.rG,A.rH,A.rC,A.rD,A.rB,A.rE,A.rF,A.rz,A.rA,A.r5,A.r4,A.tt,A.tu,A.ts,A.rj,A.tS,A.rb,A.t_,A.rd,A.rc,A.re,A.r8,A.r6,A.rl,A.rk,A.tC,A.no,A.nm,A.nn,A.ns,A.ny,A.nt,A.nu,A.pm,A.pe,A.pf,A.pg,A.qN,A.qM,A.nO,A.nM,A.nL,A.ri,A.rg,A.rh,A.rf,A.qV,A.tk,A.rJ,A.qx,A.qw,A.nU,A.nX,A.nV,A.nW,A.t0,A.oG,A.tM,A.tL,A.tJ,A.pY,A.pZ,A.pX,A.q_,A.ov,A.pp,A.pq,A.pr,A.ps,A.nT,A.ow,A.pd,A.p9,A.pa,A.tO,A.qp,A.ql,A.qq,A.qm,A.rN,A.kG,A.kI,A.kN,A.kJ,A.kK,A.kL,A.kM,A.ks,A.kt,A.kp,A.ko,A.kw,A.kv,A.kl,A.km,A.ky,A.kB,A.kC,A.kD,A.kE,A.kk,A.t8,A.t5,A.mf,A.mg,A.mh,A.mr,A.ms,A.mt,A.mo,A.mp,A.mq,A.mc,A.me,A.md,A.ml,A.mm,A.mn,A.mu,A.mv,A.mw,A.p6,A.p7,A.qe,A.qc,A.qd,A.qg,A.mz,A.lJ,A.lK,A.lN,A.m3,A.m4,A.m5,A.qR,A.qS,A.qQ,A.q9,A.qb,A.ta,A.pF,A.pG,A.qz,A.qA,A.qi,A.qj,A.qk,A.oD,A.tY,A.tZ,A.tn,A.oF,A.ph,A.po,A.pn,A.qB,A.oK,A.oL,A.oR,A.p0,A.p5,A.p4,A.oZ,A.oS,A.p3,A.p1,A.p2,A.oJ,A.oT,A.oU,A.oV,A.oW,A.oX,A.oY,A.oP,A.oQ,A.ke,A.r2,A.qZ,A.r1,A.pA,A.pB,A.py,A.pz,A.nJ,A.nK,A.nD,A.nC,A.nE,A.nB,A.nF,A.nG,A.nA,A.nI,A.nz,A.oa,A.pt,A.pu,A.pv,A.nc,A.ng,A.nh,A.ni,A.nj,A.tR,A.tP,A.tQ,A.m9,A.u_,A.oC,A.tU,A.lZ,A.lX,A.lY,A.k5,A.k4,A.l2,A.l1,A.l0,A.l_,A.tp,A.tr,A.tq,A.tV,A.qu,A.qt,A.qs,A.q7,A.q8,A.q5,A.q4,A.ok,A.m1,A.m2,A.oe,A.od,A.q1,A.q0,A.ob,A.qh,A.kb,A.tw,A.tx,A.kZ,A.kW,A.kX,A.kV,A.kU,A.kS,A.mC,A.ti,A.l3,A.u8,A.u6,A.u7,A.nR,A.oz,A.ox,A.ua,A.oq,A.op,A.om,A.on,A.or,A.oo])
q(A.hC,[A.lt,A.jl,A.jr,A.jO,A.rS,A.nl,A.qP,A.lH,A.lO,A.jR,A.jT,A.jq,A.jp,A.qW,A.lm,A.le,A.pR,A.na,A.of,A.og,A.pC,A.o5,A.mX,A.mZ,A.mY,A.n_,A.mU,A.rs,A.rt,A.ro,A.n3,A.tb,A.pN,A.u1,A.u5,A.tX,A.r7,A.nd,A.qO,A.nN,A.tT,A.tK,A.pM,A.pL,A.kF,A.kq,A.kx,A.kA,A.u0,A.t2,A.t3,A.t4,A.t1,A.t6,A.t7,A.mi,A.mj,A.mk,A.qf,A.my,A.lL,A.lM,A.m6,A.qa,A.pE,A.qy,A.oM,A.p_,A.oI,A.oN,A.oO,A.r_,A.r0,A.nH,A.ma,A.m_,A.qv,A.q6,A.tW,A.kd,A.tN,A.kY,A.kT,A.mE,A.mD,A.nQ,A.oy])
r(A.cc,A.fI)
q(A.W,[A.c1,A.bG,A.em])
q(A.an,[A.cS,A.cr,A.i3,A.iv,A.im,A.iE,A.hy,A.bQ,A.fF,A.iu,A.dE,A.hE])
r(A.ei,A.I)
r(A.aD,A.ei)
q(A.J,[A.a0,A.cf,A.a9,A.az,A.ay,A.dK,A.fM])
q(A.a0,[A.bA,A.T,A.b0,A.fK])
r(A.ce,A.bR)
r(A.f2,A.dF)
r(A.e6,A.cp)
r(A.e5,A.di)
q(A.a3,[A.aR,A.aO,A.bm])
q(A.aR,[A.v,A.fT,A.fU,A.d3,A.dN,A.cy,A.eo,A.fV,A.fW,A.dO,A.fX,A.ep,A.fY])
q(A.aO,[A.bX,A.fZ,A.dP,A.eq,A.h_,A.cz,A.dQ,A.dR,A.er,A.h0,A.es,A.h1,A.h2,A.et])
q(A.bm,[A.h3,A.h4,A.h5,A.h6,A.h7,A.h8,A.h9,A.ha,A.hb])
q(A.e3,[A.ap,A.c4])
q(A.co,[A.e4,A.hd])
q(A.e4,[A.aJ,A.b4])
r(A.cj,A.hZ)
q(A.hB,[A.k8,A.lr,A.ls,A.mH,A.ly,A.lC,A.lB,A.lA,A.lz,A.lF,A.lE,A.lD,A.la,A.l9,A.pV,A.hG,A.n1,A.jg,A.n6,A.o_,A.qE,A.pJ,A.ry,A.pP,A.nv,A.qn,A.qo,A.qr,A.kH,A.ku,A.kr,A.kn,A.kz,A.m8,A.oB])
r(A.fv,A.cr)
q(A.it,[A.ir,A.e1])
r(A.dl,A.bG)
r(A.eb,A.cV)
q(A.fq,[A.fk,A.aZ])
q(A.aZ,[A.fP,A.fR])
r(A.fQ,A.fP)
r(A.cW,A.fQ)
r(A.fS,A.fR)
r(A.bx,A.fS)
q(A.cW,[A.fl,A.fm])
q(A.bx,[A.fn,A.fo,A.fp,A.fr,A.fs,A.ft,A.dn])
r(A.eu,A.iE)
r(A.fH,A.iC)
r(A.en,A.em)
r(A.bK,A.hd)
q(A.aE,[A.iV,A.iU,A.hN,A.ix,A.dh])
r(A.hH,A.eO)
r(A.i4,A.hH)
r(A.i6,A.iV)
r(A.i5,A.iU)
q(A.bQ,[A.cn,A.hV])
r(A.n0,A.l5)
r(A.n2,A.l7)
q(A.lw,[A.ek,A.eM,A.c2,A.b3,A.cP,A.i2,A.jz,A.X,A.hf,A.fh,A.cX])
q(A.dp,[A.i8,A.cY])
r(A.e_,A.cg)
q(A.e_,[A.hx,A.eK])
r(A.hX,A.hY)
r(A.hM,A.hA)
q(A.dh,[A.iH,A.iK,A.iL])
q(A.hM,[A.iJ,A.iM])
r(A.iI,A.iJ)
q(A.iM,[A.io,A.ip])
r(A.hF,A.f0)
r(A.hJ,A.ci)
r(A.cO,A.e7)
r(A.jN,A.ju)
q(A.b5,[A.hO,A.hP,A.hQ,A.hR,A.hS,A.hT,A.f9,A.fa,A.fb,A.hU,A.fc,A.fd])
q(A.lo,[A.he,A.iN,A.iB])
r(A.iD,A.ic)
r(A.c9,A.ao)
r(A.fG,A.ih)
s(A.ei,A.bU)
s(A.hm,A.I)
s(A.fP,A.I)
s(A.fQ,A.aq)
s(A.fR,A.I)
s(A.fS,A.aq)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",d:"double",G:"num",n:"String",k:"bool",aF:"Null",i:"List",p:"Object",A:"Map",ar:"JSObject"},mangledNames:{},types:["k(c)","c(c)","~(c)","k(p?)","k(ab)","aF(c)","k(V)","~()","d(i<d>)","k(d)","c(c,c)","k(aa)","i<d>(c)","Z(U)","d(d)","k(+end,isNumber,next,room,start,word(d,k,d,d,d,d))","k(i<d>)","n(d)","c(V,V)","k(+box,points(i<d>,i<p?>?))","~(bW)","bS(c)","Z()","p?(p?)","k()","c()","b_(c)","d(V)","~(U)","i<c>(U)","i<ab>(V)","~(hl)","i<+bounds,type(i<d>?,c)>(c)","c(c,V)","~(@)","c(d)","d(c)","~(~())","k(n,p?)","n(c)","b_(U)","k(n)","~(i<c>)","k(+start,unit,width(d,c,d))","aF()","~(c,i<d>)","Z(c)","aF(U)","A<n,p?>(U)","c(U)","+(b8,k)(U)","k(+(c,c))","A<c,aQ>(U)","c?(c)","V(V,V)","c(bj,bj)","0^(0^,0^)<G>","aF(@)","c(+end,isNumber,next,room,start,word(d,k,d,d,d,d),+end,isNumber,next,room,start,word(d,k,d,d,d,d))","i<A<n,p?>>(U)","k(cx)","d(d?,d)","c(c,c,c,c)","0&()","k(c?)","c(aa,aa)","~(c,k)","~(p?,p?)","d(+isRightToLeft,left,right,text(k,d,d,n))","n(c5)","A<n,p?>(A<n,p?>,A<n,p?>,A<n,p?>)","k(b6)","~(n)","k(@)","k(bB)","c(@,@)","~(c,bW)","ah<c>(U)","A<c,+matrix,picture,rect(i<d>,b_,i<d>)>(c)","~(i<c>{isTidy:k})","c(d,d)","~(c,d2)","~(e<c>,~(i<c>))","~(e<c>)","k(A<@,@>)","k(U)","A<n,p?>(n)","0^(U,i<c>,0^(U))<p?>","n(+dictionary,names,shapes(A<n,p?>,Z,i<n>))","fA()","bv(c)","k(bv)","n?(bv)","c(+end,start,text(c,c,n),+end,start,text(c,c,n))","k(dp)","~(c,i<+bounds,type(i<d>?,c)>)","bS?(c)","i<d>(d,d,d,d)","k(a6<c,c>)","i<bj>(k(V))","c8(p?)","~(c,i<ab>)","A<n,p?>(c)","d(d,A<n,p?>)","~(d,d,d,d{isLine!k})","d?(c)","aF(@,d0)","k(ah<n>)","p?(c)","0^(A<c,0^>,p?,0^())<p?>","+borrows,here(k,A<n,c>)(A<n,p?>)","A<n,c>()","ah<n>()","d(d,d)","+end,gaps,origin,start(d,i<d>,d,d)?()","c(+(d,d),+(d,d))","d(ab)","k?()","Z(n)","c(ab)","c(ab,ab)","~(c,@)","+(d,d)?()","a6<+(c,+family,isBold,isItalic(n,k,k)),c>(a6<+(c,+family,isBold,isItalic(n,k,k)),c>,a6<+(c,+family,isBold,isItalic(n,k,k)),c>)","k(+(c,k,k))","aF(p,d0)","0^(0^(U))<p?>","c(V)","k(i<V>)","A<c,aQ>(U,e<c>)","e<d>(V)","+(Z,A<c,aQ>)({onTop!ah<c>})","+(Z,A<c,aQ>)(U)","k(k(c))","A<c,aQ>(Z,e<c>)","i<d>(e<d>)","n(p?)","c(+at,bottom,isLine,top(d,d,k,d),+at,bottom,isLine,top(d,d,k,d))","k(+at,bottom,isLine,top(d,d,k,d))","aF(~())","c(+end,first,pieces,start(d,V,i<V>,d),+end,first,pieces,start(d,V,i<V>,d))","d(d,i<V>)","k(+end,first,pieces,start(d,V,i<V>,d))","~(c,aQ)","c(+start,unit,width(d,c,d),+start,unit,width(d,c,d))","~(c,i<c8>)","c(+(c,aa),+(c,aa))","+box,ids,isAfterGap,text(i<d>,i<c>,k,n)(aa)","c?(c,c)","ah<c>(c)","c(aa)","~(+(i<ab>,c,c))","k(k)","d(aa)","@(@,n)","k(aa,aa)","k(A<p?,p?>)","i<aa>(i<aa>)","k(c,i<+box,points(i<d>,i<p?>?)>)","~(c,i<+box,points(i<d>,i<p?>?)>)","ah<c>(Z,A<c,+light,redrawn(ca,ah<c>)>)","i<d>?(p?)","i<d>(i<d>)","k(+box,points(i<d>,i<@>))","c(bk,bk)","k(bj)","@(n)","~(n,n)","k(p?{depth!c,isInSignature!k})","~(~(c,bW))","d(d,b6)","i<p?>(n)","Z?(U)","p?(p?,A<n,p?>)","c(+(c,c,Z),+(c,c,Z))","k(+(c,c,Z))","c(c,c,c)","~(n[Z?])","+(b8,b8?)(U)","b8(U)","~(c,c)","ca(c)","p?(n)","c(n)","+(Z,Z)(n[i<c>])","c(a6<c,c>,a6<c,c>)","i<p?>(p?,e<c>)","a6<n,p?>(@,@)","i<+bytes,filter,number(Z,p,c)>(U)","c(c,i<bB>)","k(i<bB>)","~(ar)","d(p?)","c(k)","c(+(c,+isRightToLeft,left,right,text(k,d,d,n)),+(c,+isRightToLeft,left,right,text(k,d,d,n)))","d(+start,unicode,width(d,c,d))","n(c,c)","i<d>(n)","d(n)","bk(i<d>)","i<A<n,p?>>(c)","@(@)","n(n)","d2(c)","e<A<n,p?>>(p?)","c(i<d>,d)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.v&&a.b(c.a)&&b.b(c.b),"2;after,before":(a,b)=>c=>c instanceof A.fT&&a.b(c.a)&&b.b(c.b),"2;borrows,here":(a,b)=>c=>c instanceof A.fU&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.d3&&a.b(c.a)&&b.b(c.b),"2;box,ids":(a,b)=>c=>c instanceof A.dN&&a.b(c.a)&&b.b(c.b),"2;box,points":(a,b)=>c=>c instanceof A.cy&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.eo&&a.b(c.a)&&b.b(c.b),"2;bytes,number":(a,b)=>c=>c instanceof A.fV&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.fW&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.dO&&a.b(c.a)&&b.b(c.b),"2;drawing,matrix":(a,b)=>c=>c instanceof A.fX&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.ep&&a.b(c.a)&&b.b(c.b),"2;light,redrawn":(a,b)=>c=>c instanceof A.fY&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.bX&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,number,object":(a,b,c)=>d=>d instanceof A.fZ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,page,value":(a,b,c)=>d=>d instanceof A.dP&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.eq&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;dictionary,names,shapes":(a,b,c)=>d=>d instanceof A.h_&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.cz&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dQ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;font,isDownward,scale":(a,b,c)=>d=>d instanceof A.dR&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;ids,isRightToLeft,text":(a,b,c)=>d=>d instanceof A.er&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;isKnown,isRightToLeft,places":(a,b,c)=>d=>d instanceof A.h0&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;line,picture,rect":(a,b,c)=>d=>d instanceof A.es&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;matrix,picture,rect":(a,b,c)=>d=>d instanceof A.h1&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unicode,width":(a,b,c)=>d=>d instanceof A.h2&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unit,width":(a,b,c)=>d=>d instanceof A.et&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;at,bottom,isLine,top":a=>b=>b instanceof A.h3&&A.da(a,b.a),"4;box,ids,isAfterGap,text":a=>b=>b instanceof A.h4&&A.da(a,b.a),"4;bytes,file,pages,password":a=>b=>b instanceof A.h5&&A.da(a,b.a),"4;end,first,pieces,start":a=>b=>b instanceof A.h6&&A.da(a,b.a),"4;end,gaps,origin,start":a=>b=>b instanceof A.h7&&A.da(a,b.a),"4;isRightToLeft,left,right,text":a=>b=>b instanceof A.h8&&A.da(a,b.a),"5;end,ids,line,mark,start":a=>b=>b instanceof A.h9&&A.da(a,b.a),"5;isLine,x1,x2,y1,y2":a=>b=>b instanceof A.ha&&A.da(a,b.a),"6;end,isNumber,next,room,start,word":a=>b=>b instanceof A.hb&&A.da(a,b.a)}}
A.AK(v.typeUniverse,JSON.parse('{"ck":"cT","ij":"cT","ct":"cT","Eu":"cV","i1":{"k":[],"ad":[]},"fe":{"aF":[],"ad":[]},"fg":{"ar":[]},"cT":{"ar":[]},"B":{"i":["1"],"J":["1"],"ar":[],"e":["1"],"aW":["1"]},"i0":{"fz":[]},"jM":{"B":["1"],"i":["1"],"J":["1"],"ar":[],"e":["1"],"aW":["1"]},"de":{"H":["1"]},"dj":{"d":[],"G":[],"br":["G"]},"e8":{"d":[],"c":[],"G":[],"br":["G"],"ad":[]},"ff":{"d":[],"G":[],"br":["G"],"ad":[]},"cR":{"n":[],"br":["n"],"k3":[],"aW":["@"],"ad":[]},"dI":{"uo":[]},"d1":{"uo":[]},"cu":{"e":["2"]},"eN":{"H":["2"]},"df":{"cu":["1","2"],"e":["2"],"e.E":"2"},"fJ":{"df":["1","2"],"cu":["1","2"],"J":["2"],"e":["2"],"e.E":"2"},"fI":{"I":["2"],"i":["2"],"cu":["1","2"],"J":["2"],"e":["2"]},"cc":{"fI":["1","2"],"I":["2"],"i":["2"],"cu":["1","2"],"J":["2"],"e":["2"],"I.E":"2","e.E":"2"},"c1":{"W":["3","4"],"A":["3","4"],"W.K":"3","W.V":"4"},"cS":{"an":[]},"aD":{"I":["c"],"bU":["c"],"i":["c"],"J":["c"],"e":["c"],"I.E":"c","bU.E":"c"},"J":{"e":["1"]},"a0":{"J":["1"],"e":["1"]},"bA":{"a0":["1"],"J":["1"],"e":["1"],"e.E":"1","a0.E":"1"},"aA":{"H":["1"]},"bR":{"e":["2"],"e.E":"2"},"ce":{"bR":["1","2"],"J":["2"],"e":["2"],"e.E":"2"},"dm":{"H":["2"]},"T":{"a0":["2"],"J":["2"],"e":["2"],"e.E":"2","a0.E":"2"},"N":{"e":["1"],"e.E":"1"},"bV":{"H":["1"]},"bu":{"e":["2"],"e.E":"2"},"f6":{"H":["2"]},"dF":{"e":["1"],"e.E":"1"},"f2":{"dF":["1"],"J":["1"],"e":["1"],"e.E":"1"},"fE":{"H":["1"]},"dG":{"e":["1"],"e.E":"1"},"dH":{"H":["1"]},"cp":{"e":["1"],"e.E":"1"},"e6":{"cp":["1"],"J":["1"],"e":["1"],"e.E":"1"},"fB":{"H":["1"]},"cf":{"J":["1"],"e":["1"],"e.E":"1"},"f3":{"H":["1"]},"di":{"e":["+(c,1)"],"e.E":"+(c,1)"},"e5":{"di":["1"],"J":["+(c,1)"],"e":["+(c,1)"],"e.E":"+(c,1)"},"z":{"H":["+(c,1)"]},"ei":{"I":["1"],"bU":["1"],"i":["1"],"J":["1"],"e":["1"]},"b0":{"a0":["1"],"J":["1"],"e":["1"],"e.E":"1","a0.E":"1"},"v":{"aR":[],"a3":[]},"fT":{"aR":[],"a3":[]},"fU":{"aR":[],"a3":[]},"d3":{"aR":[],"a3":[]},"dN":{"aR":[],"a3":[]},"cy":{"aR":[],"a3":[]},"eo":{"aR":[],"a3":[]},"fV":{"aR":[],"a3":[]},"fW":{"aR":[],"a3":[]},"dO":{"aR":[],"a3":[]},"fX":{"aR":[],"a3":[]},"ep":{"aR":[],"a3":[]},"fY":{"aR":[],"a3":[]},"bX":{"aO":[],"a3":[]},"fZ":{"aO":[],"a3":[]},"dP":{"aO":[],"a3":[]},"eq":{"aO":[],"a3":[]},"h_":{"aO":[],"a3":[]},"cz":{"aO":[],"a3":[]},"dQ":{"aO":[],"a3":[]},"dR":{"aO":[],"a3":[]},"er":{"aO":[],"a3":[]},"h0":{"aO":[],"a3":[]},"es":{"aO":[],"a3":[]},"h1":{"aO":[],"a3":[]},"h2":{"aO":[],"a3":[]},"et":{"aO":[],"a3":[]},"h3":{"bm":[],"a3":[]},"h4":{"bm":[],"a3":[]},"h5":{"bm":[],"a3":[]},"h6":{"bm":[],"a3":[]},"h7":{"bm":[],"a3":[]},"h8":{"bm":[],"a3":[]},"h9":{"bm":[],"a3":[]},"ha":{"bm":[],"a3":[]},"hb":{"bm":[],"a3":[]},"e3":{"A":["1","2"]},"ap":{"e3":["1","2"],"A":["1","2"]},"dL":{"e":["1"],"e.E":"1"},"cv":{"H":["1"]},"c4":{"e3":["1","2"],"A":["1","2"]},"e4":{"co":["1"],"ah":["1"],"J":["1"],"e":["1"]},"aJ":{"e4":["1"],"co":["1"],"ah":["1"],"J":["1"],"e":["1"]},"b4":{"e4":["1"],"co":["1"],"ah":["1"],"J":["1"],"e":["1"]},"hZ":{"bc":[],"ch":[]},"cj":{"bc":[],"ch":[]},"fv":{"cr":[],"an":[]},"i3":{"an":[]},"iv":{"an":[]},"hg":{"d0":[]},"bc":{"ch":[]},"hB":{"bc":[],"ch":[]},"hC":{"bc":[],"ch":[]},"it":{"bc":[],"ch":[]},"ir":{"bc":[],"ch":[]},"e1":{"bc":[],"ch":[]},"im":{"an":[]},"bG":{"W":["1","2"],"uu":["1","2"],"A":["1","2"],"W.K":"1","W.V":"2"},"a9":{"J":["1"],"e":["1"],"e.E":"1"},"a1":{"H":["1"]},"az":{"J":["1"],"e":["1"],"e.E":"1"},"aC":{"H":["1"]},"ay":{"J":["a6<1,2>"],"e":["a6<1,2>"],"e.E":"a6<1,2>"},"fi":{"H":["a6<1,2>"]},"dl":{"bG":["1","2"],"W":["1","2"],"uu":["1","2"],"A":["1","2"],"W.K":"1","W.V":"2"},"aR":{"a3":[]},"aO":{"a3":[]},"bm":{"a3":[]},"dk":{"A2":[],"k3":[]},"fO":{"fx":[],"c5":[]},"iy":{"e":["fx"],"e.E":"fx"},"ej":{"H":["fx"]},"fD":{"c5":[]},"iP":{"e":["c5"],"e.E":"c5"},"iQ":{"H":["c5"]},"eb":{"cV":[],"ar":[],"eL":[],"ad":[]},"cV":{"ar":[],"eL":[],"ad":[]},"fq":{"ar":[]},"iW":{"eL":[]},"fk":{"un":[],"ar":[],"ad":[]},"aZ":{"bw":["1"],"ar":[],"aW":["1"]},"cW":{"I":["d"],"aZ":["d"],"i":["d"],"bw":["d"],"J":["d"],"ar":[],"aW":["d"],"e":["d"],"aq":["d"]},"bx":{"I":["c"],"aZ":["c"],"i":["c"],"bw":["c"],"J":["c"],"ar":[],"aW":["c"],"e":["c"],"aq":["c"]},"fl":{"cW":[],"jw":[],"I":["d"],"aZ":["d"],"i":["d"],"bw":["d"],"J":["d"],"ar":[],"aW":["d"],"e":["d"],"aq":["d"],"ad":[],"I.E":"d","aq.E":"d"},"fm":{"cW":[],"jx":[],"I":["d"],"aZ":["d"],"i":["d"],"bw":["d"],"J":["d"],"ar":[],"aW":["d"],"e":["d"],"aq":["d"],"ad":[],"I.E":"d","aq.E":"d"},"fn":{"bx":[],"jF":[],"I":["c"],"aZ":["c"],"i":["c"],"bw":["c"],"J":["c"],"ar":[],"aW":["c"],"e":["c"],"aq":["c"],"ad":[],"I.E":"c","aq.E":"c"},"fo":{"bx":[],"jG":[],"I":["c"],"aZ":["c"],"i":["c"],"bw":["c"],"J":["c"],"ar":[],"aW":["c"],"e":["c"],"aq":["c"],"ad":[],"I.E":"c","aq.E":"c"},"fp":{"bx":[],"jH":[],"I":["c"],"aZ":["c"],"i":["c"],"bw":["c"],"J":["c"],"ar":[],"aW":["c"],"e":["c"],"aq":["c"],"ad":[],"I.E":"c","aq.E":"c"},"fr":{"bx":[],"kQ":[],"I":["c"],"aZ":["c"],"i":["c"],"bw":["c"],"J":["c"],"ar":[],"aW":["c"],"e":["c"],"aq":["c"],"ad":[],"I.E":"c","aq.E":"c"},"fs":{"bx":[],"ca":[],"I":["c"],"aZ":["c"],"i":["c"],"bw":["c"],"J":["c"],"ar":[],"aW":["c"],"e":["c"],"aq":["c"],"ad":[],"I.E":"c","aq.E":"c"},"ft":{"bx":[],"kR":[],"I":["c"],"aZ":["c"],"i":["c"],"bw":["c"],"J":["c"],"ar":[],"aW":["c"],"e":["c"],"aq":["c"],"ad":[],"I.E":"c","aq.E":"c"},"dn":{"bx":[],"Z":[],"I":["c"],"aZ":["c"],"i":["c"],"bw":["c"],"J":["c"],"ar":[],"aW":["c"],"e":["c"],"aq":["c"],"ad":[],"I.E":"c","aq.E":"c"},"iE":{"an":[]},"eu":{"cr":[],"an":[]},"bC":{"H":["1"]},"bn":{"e":["1"],"e.E":"1"},"bF":{"an":[]},"fH":{"iC":["1"]},"aN":{"dg":["1"]},"em":{"W":["1","2"],"A":["1","2"]},"en":{"em":["1","2"],"W":["1","2"],"A":["1","2"],"W.K":"1","W.V":"2"},"dK":{"J":["1"],"e":["1"],"e.E":"1"},"fL":{"H":["1"]},"bK":{"co":["1"],"w2":["1"],"ah":["1"],"J":["1"],"e":["1"]},"cw":{"H":["1"]},"I":{"i":["1"],"J":["1"],"e":["1"]},"W":{"A":["1","2"]},"fM":{"J":["2"],"e":["2"],"e.E":"2"},"fN":{"H":["2"]},"co":{"ah":["1"],"J":["1"],"e":["1"]},"hd":{"co":["1"],"ah":["1"],"J":["1"],"e":["1"]},"iV":{"aE":["n","i<c>"]},"iU":{"aE":["i<c>","n"]},"hA":{"c7":["i<c>"]},"hH":{"eO":["n","i<c>"]},"hN":{"aE":["n","n"],"aE.T":"n"},"i4":{"eO":["n","i<c>"]},"i6":{"aE":["n","i<c>"],"aE.T":"i<c>"},"i5":{"aE":["i<c>","n"],"aE.T":"n"},"ix":{"aE":["n","i<c>"],"aE.T":"i<c>"},"bs":{"br":["bs"]},"d":{"G":[],"br":["G"]},"cL":{"br":["cL"]},"c":{"G":[],"br":["G"]},"i":{"J":["1"],"e":["1"]},"G":{"br":["G"]},"fx":{"c5":[]},"ah":{"J":["1"],"e":["1"]},"n":{"br":["n"],"k3":[]},"hy":{"an":[]},"cr":{"an":[]},"bQ":{"an":[]},"cn":{"an":[]},"hV":{"cn":[],"an":[]},"fF":{"an":[]},"iu":{"an":[]},"dE":{"an":[]},"hE":{"an":[]},"ie":{"an":[]},"fC":{"an":[]},"fK":{"a0":["1"],"J":["1"],"e":["1"],"e.E":"1","a0.E":"1"},"iR":{"d0":[]},"d_":{"e":["c"],"e.E":"c"},"fy":{"H":["c"]},"jH":{"i":["c"],"J":["c"],"e":["c"]},"Z":{"i":["c"],"J":["c"],"e":["c"]},"kR":{"i":["c"],"J":["c"],"e":["c"]},"jF":{"i":["c"],"J":["c"],"e":["c"]},"kQ":{"i":["c"],"J":["c"],"e":["c"]},"jG":{"i":["c"],"J":["c"],"e":["c"]},"ca":{"i":["c"],"J":["c"],"e":["c"]},"jw":{"i":["d"],"J":["d"],"e":["d"]},"jx":{"i":["d"],"J":["d"],"e":["d"]},"i8":{"dp":[]},"hX":{"hY":[]},"cY":{"dp":[]},"f1":{"c7":["bt"]},"dh":{"aE":["i<c>","bt"]},"hM":{"c7":["i<c>"]},"iH":{"dh":[],"aE":["i<c>","bt"],"aE.T":"bt"},"iJ":{"c7":["i<c>"]},"iI":{"c7":["i<c>"]},"iK":{"dh":[],"aE":["i<c>","bt"],"aE.T":"bt"},"iL":{"dh":[],"aE":["i<c>","bt"],"aE.T":"bt"},"iM":{"c7":["i<c>"]},"io":{"c7":["i<c>"]},"ip":{"c7":["i<c>"]},"ag":{"H":["G"]},"eP":{"R":[],"e":["G"],"e.E":"G"},"eQ":{"R":[],"e":["G"],"e.E":"G"},"eR":{"R":[],"e":["G"],"e.E":"G"},"eS":{"R":[],"e":["G"],"e.E":"G"},"eT":{"R":[],"e":["G"],"e.E":"G"},"eU":{"R":[],"e":["G"],"e.E":"G"},"eV":{"R":[],"e":["G"],"e.E":"G"},"eW":{"R":[],"e":["G"],"e.E":"G"},"eX":{"R":[],"e":["G"],"e.E":"G"},"eY":{"R":[],"e":["G"],"e.E":"G"},"eZ":{"R":[],"e":["G"],"e.E":"G"},"f_":{"R":[],"e":["G"],"e.E":"G"},"f0":{"R":[],"e":["G"],"e.E":"G"},"hF":{"R":[],"e":["G"],"e.E":"G"},"hJ":{"ci":[]},"cO":{"e7":[]},"f8":{"e":["M"],"e.E":"M"},"b5":{"e":["M"]},"hO":{"b5":[],"e":["M"],"e.E":"M"},"hP":{"b5":[],"e":["M"],"e.E":"M"},"hQ":{"b5":[],"e":["M"],"e.E":"M"},"hR":{"b5":[],"e":["M"],"e.E":"M"},"hS":{"b5":[],"e":["M"],"e.E":"M"},"hT":{"b5":[],"e":["M"],"e.E":"M"},"f9":{"b5":[],"e":["M"],"e.E":"M"},"fa":{"b5":[],"e":["M"],"e.E":"M"},"fb":{"b5":[],"e":["M"],"e.E":"M"},"hU":{"b5":[],"e":["M"],"e.E":"M"},"fc":{"b5":[],"e":["M"],"e.E":"M"},"fd":{"b5":[],"e":["M"],"e.E":"M"},"ds":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dt":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"du":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dv":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dw":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dx":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dy":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dz":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dA":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dB":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dC":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"dD":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"eg":{"M":[],"R":[],"e":["G"],"H":["M"],"e.E":"G"},"fG":{"ih":[]},"M":{"R":[],"H":["M"],"e":["G"]}}'))
A.AJ(v.typeUniverse,JSON.parse('{"ei":1,"hm":2,"aZ":1,"hd":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aS
return{D:s("bF"),lo:s("eL"),fW:s("un"),aO:s("eM"),gS:s("aD"),k:s("R"),bP:s("br<@>"),jC:s("ap<n,p?>"),M:s("aJ<n>"),cs:s("bs"),jS:s("cL"),gt:s("J<@>"),mF:s("P"),fz:s("an"),ga:s("f7"),pk:s("jw"),kI:s("jx"),Z:s("ch"),aD:s("c4<b3,c>"),mj:s("c4<c,n>"),R:s("b4<c>"),J:s("cN"),lD:s("e7"),id:s("cj<d>"),a7:s("bv"),m6:s("jF"),bW:s("jG"),jx:s("jH"),bx:s("e<A<n,p?>>"),kk:s("e<d>"),e7:s("e<@>"),Y:s("e<c>"),o4:s("B<f7>"),f0:s("B<f8>"),fI:s("B<bv>"),kG:s("B<ar>"),Q:s("B<ab>"),cI:s("B<i<ab>>"),bo:s("B<i<p>>"),c:s("B<i<V>>"),dx:s("B<i<aa>>"),nw:s("B<i<bB>>"),b:s("B<i<d>>"),fC:s("B<i<c>>"),ic:s("B<A<n,p>>"),lP:s("B<A<@,@>>"),ke:s("B<A<n,p?>>"),hd:s("B<A<p?,p?>>"),hf:s("B<p>"),e1:s("B<U>"),aX:s("B<b6>"),aq:s("B<dq>"),bw:s("B<ed>"),gy:s("B<b7>"),cY:s("B<b_>"),pl:s("B<dr>"),kJ:s("B<+box,points(i<d>,i<@>)>"),b8:s("B<+box,ids(i<d>,ah<c>)>"),U:s("B<+box,points(i<d>,i<p?>?)>"),jY:s("B<+bytes,dictionary(Z,A<n,p?>)>"),fU:s("B<+(d,d)>"),hV:s("B<+(c,i<d>)>"),hD:s("B<+(c,c)>"),cR:s("B<+bounds,type(i<d>?,c)>"),aA:s("B<+(p?,i<n>)>"),c7:s("B<+(i<ab>,c,c)>"),gY:s("B<+bytes,filter,number(Z,p,c)>"),lr:s("B<+start,unicode,width(d,c,d)>"),ci:s("B<+start,unit,width(d,c,d)>"),i5:s("B<+above,page,value(c,p?,p?)>"),mr:s("B<+above,number,object(c,c?,A<p?,p?>)>"),eL:s("B<+(c,c,Z)>"),hR:s("B<+end,start,text(c,c,n)>"),pa:s("B<+font,isDownward,scale(n?,k,d)>"),nQ:s("B<+line,picture,rect(bk?,b_,i<d>)>"),ip:s("B<+isRightToLeft,left,right,text(k,d,d,n)>"),jl:s("B<+at,bottom,isLine,top(d,d,k,d)>"),iP:s("B<+end,first,pieces,start(d,V,i<V>,d)>"),kd:s("B<+isLine,x1,x2,y1,y2(k,d,d,d,d)>"),gC:s("B<+end,ids,line,mark,start(c,i<c>,bk(i<d>),c,c)>"),gp:s("B<+end,isNumber,next,room,start,word(d,k,d,d,d,d)>"),cH:s("B<q>"),ne:s("B<ah<c>>"),a5:s("B<c8>"),s:s("B<n>"),w:s("B<bj>"),v:s("B<V>"),h:s("B<Z>"),nk:s("B<bk>"),ho:s("B<cx>"),jN:s("B<aa>"),cU:s("B<hc>"),oO:s("B<bB>"),js:s("B<dS>"),d:s("B<k>"),u:s("B<d>"),dG:s("B<@>"),t:s("B<c>"),eU:s("B<A<n,p?>?>"),dM:s("B<p?>"),bX:s("B<+(c,k,k)?>"),bz:s("B<ah<c>?>"),oa:s("B<k?>"),V:s("B<c?>"),a:s("B<G>"),iy:s("aW<@>"),W:s("fe"),bp:s("ar"),dY:s("ck"),dX:s("bw<@>"),T:s("ab"),fH:s("fh"),ov:s("i<ab>"),jj:s("i<i<d>>"),fS:s("i<A<n,p?>>"),hv:s("i<+box,points(i<d>,i<p?>?)>"),db:s("i<+bounds,type(i<d>?,c)>"),jZ:s("i<+bytes,filter,number(Z,p,c)>"),d4:s("i<+box,ids,isAfterGap,text(i<d>,i<c>,k,n)>"),fL:s("i<+at,bottom,isLine,top(d,d,k,d)>"),jK:s("i<c8>"),bF:s("i<n>"),hI:s("i<V>"),_:s("i<Z>"),af:s("i<aa>"),eN:s("i<bB>"),H:s("i<d>"),j:s("i<@>"),L:s("i<c>"),kS:s("i<p?>"),dW:s("i<c?>"),oT:s("i<G>"),p6:s("a6<c,c>"),aw:s("a6<+(c,+family,isBold,isItalic(n,k,k)),c>"),eB:s("a6<n,p?>"),bS:s("A<n,q>"),dV:s("A<n,c>"),f:s("A<@,@>"),e5:s("A<c,aQ>"),mV:s("A<c,c>"),G:s("A<n,p?>"),d_:s("A<c,+light,redrawn(ca,ah<c>)>"),mx:s("A<c,+matrix,picture,rect(i<d>,b_,i<d>)>"),o_:s("A<c,p?>"),d2:s("A<p?,p?>"),iS:s("T<k,c>"),mK:s("T<d,n>"),nE:s("T<i<d>,d>"),eb:s("eb"),dQ:s("cW"),aj:s("bx"),hp:s("dn"),P:s("aF"),K:s("p"),nP:s("U"),A:s("b6"),lC:s("cY"),aK:s("ed"),m:s("bS"),C:s("b_"),bJ:s("dr"),b0:s("cn"),nJ:s("Ew"),dN:s("+()"),iw:s("+box,points(i<d>,i<@>)"),fl:s("+box,ids(i<d>,ah<c>)"),kH:s("+box,points(i<d>,i<p?>?)"),gk:s("+dictionary,jpeg(A<n,p?>,Z)"),nq:s("+drawing,matrix(q,i<d>)"),eu:s("+(b8,k)"),iR:s("+(b8,b8?)"),eO:s("+light,redrawn(ca,ah<c>)"),gm:s("+(Z,A<c,aQ>)"),du:s("+bytes,dictionary(Z,A<n,p?>)"),hC:s("+borrows,here(k,A<n,c>)"),aL:s("+(d,d)"),kM:s("+height,width(d,d)"),mu:s("+(c,+family,isBold,isItalic(n,k,k))"),cy:s("+(c,+isRightToLeft,left,right,text(k,d,d,n))"),cb:s("+(c,aa)"),r:s("+(c,c)"),nR:s("+bounds,type(i<d>?,c)"),fe:s("+(p?,p?)"),hk:s("+(i<ab>,c,c)"),aT:s("+matrix,picture,rect(i<d>,b_,i<d>)"),ms:s("+dictionary,names,shapes(A<n,p?>,Z,i<n>)"),jT:s("+bytes,filter,number(Z,p,c)"),iH:s("+start,unicode,width(d,c,d)"),jI:s("+start,unit,width(d,c,d)"),ji:s("+(c,k,k)"),kW:s("+(c,c,Z)"),cV:s("+end,start,text(c,c,n)"),ac:s("+box,ids,isAfterGap,text(i<d>,i<c>,k,n)"),ce:s("+isRightToLeft,left,right,text(k,d,d,n)"),gJ:s("+at,bottom,isLine,top(d,d,k,d)"),hB:s("+end,first,pieces,start(d,V,i<V>,d)"),g:s("+end,isNumber,next,room,start,word(d,k,d,d,d,d)"),E:s("q"),lu:s("fx"),fx:s("b0<i<aa>>"),bs:s("b0<c>"),mO:s("d_"),m5:s("b8"),gi:s("ah<n>"),nO:s("ah<c>"),bL:s("c7<bt>"),l:s("d0"),fb:s("c8"),N:s("n"),po:s("n(c5)"),n4:s("n(d)"),e:s("bj"),B:s("V"),aJ:s("ad"),do:s("cr"),hM:s("kQ"),mC:s("ca"),nn:s("kR"),p:s("Z"),cx:s("ct"),oy:s("N<A<@,@>>"),dL:s("N<cx>"),ar:s("N<aa>"),fT:s("N<c>"),dC:s("bk"),j_:s("aN<@>"),mp:s("en<p?,p?>"),fu:s("aQ"),cL:s("cx"),hW:s("d2"),x:s("aa"),lZ:s("bB"),n3:s("bn<A<n,p?>>"),c1:s("bn<ah<c>>"),ln:s("bn<bj>"),fa:s("bn<c>"),ft:s("dS"),y:s("k"),ow:s("k(A<@,@>)"),iW:s("k(p)"),mI:s("k(V)"),o1:s("k(cx)"),gx:s("k(aa)"),gw:s("k(c)"),i:s("d"),lg:s("d(i<d>)"),z:s("@"),mY:s("@()"),mq:s("@(p)"),ng:s("@(p,d0)"),S:s("c"),nZ:s("c(k)"),gK:s("dg<aF>?"),mU:s("ar?"),X:s("p?"),iI:s("bS?"),ls:s("q?"),jv:s("n?"),jt:s("n(c5)?"),nh:s("Z?"),F:s("dJ<@,@>?"),nF:s("iG?"),o9:s("k?"),jX:s("d?"),I:s("c?"),n:s("G?"),q:s("G"),o:s("~"),O:s("~()"),fM:s("~(i<c>)"),lt:s("~(c)"),aG:s("~(c,bW)"),l_:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.cm=J.i_.prototype
B.a=J.B.prototype
B.b=J.e8.prototype
B.c=J.dj.prototype
B.h=J.cR.prototype
B.cn=J.ck.prototype
B.co=J.fg.prototype
B.d1=A.fk.prototype
B.F=A.fl.prototype
B.ai=A.fm.prototype
B.aG=A.fn.prototype
B.aa=A.fo.prototype
B.aH=A.fp.prototype
B.u=A.fr.prototype
B.w=A.fs.prototype
B.f=A.dn.prototype
B.bq=J.ij.prototype
B.aJ=J.ct.prototype
B.I=new A.eM(0,"littleEndian")
B.W=new A.eM(1,"bigEndian")
B.p=new A.cj(A.yc(),t.id)
B.ad=new A.cj(A.yc(),A.aS("cj<c>"))
B.r=new A.cj(A.DO(),t.id)
B.aK=new A.f3(A.aS("f3<0&>"))
B.X=new A.hI()
B.an=new A.hI()
B.bA=new A.hL()
B.eV=new A.jA()
B.bB=new A.hN()
B.aL=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.bC=function() {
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
B.bH=function(getTagFallback) {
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
B.bD=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bG=function(hooks) {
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
B.bF=function(hooks) {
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
B.bE=function(hooks) {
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
B.aM=function(hooks) { return hooks; }

B.k=new A.i4()
B.n=new A.i6()
B.bI=new A.ie()
B.E=new A.kf()
B.ae=new A.ix()
B.bJ=new A.l4()
B.J=new A.l8()
B.N=new A.iB()
B.aN=new A.iH()
B.bK=new A.iK()
B.bL=new A.iL()
B.aO=new A.iN()
B.af=new A.iR()
B.aP=new A.iS()
B.ao=new A.c2(0,"rgba")
B.aQ=new A.c2(1,"bgra")
B.aR=new A.c2(2,"abgr")
B.aS=new A.c2(3,"argb")
B.ap=new A.c2(4,"rgb")
B.aT=new A.c2(5,"bgr")
B.aU=new A.c2(6,"grayAlpha")
B.aV=new A.c2(7,"red")
B.Y=new A.hF(4294967295)
B.bM=new A.cL(0)
B.bN=new A.cL(2e7)
B.dF=new A.X(34,"commentNotAdded")
B.e=s([],t.s)
B.z=new A.P(B.dF,null,null,null,B.e,null)
B.dh=new A.X(10,"formUnchangeable")
B.bO=new A.P(B.dh,null,null,null,B.e,null)
B.dv=new A.X(24,"pictureNotAdded")
B.Z=new A.P(B.dv,null,null,null,B.e,null)
B.dU=new A.X(49,"passwordTooLong")
B.bP=new A.P(B.dU,null,null,null,B.e,null)
B.dg=new A.X(1,"emptyFile")
B.bQ=new A.P(B.dg,null,null,null,B.e,null)
B.dL=new A.X(40,"orderFailed")
B.bR=new A.P(B.dL,null,null,null,B.e,null)
B.dB=new A.X(30,"commentLocked")
B.bS=new A.P(B.dB,null,null,null,B.e,null)
B.dE=new A.X(33,"commentNotRemoved")
B.bT=new A.P(B.dE,null,null,null,B.e,null)
B.dT=new A.X(48,"passwordLetters")
B.bU=new A.P(B.dT,null,null,null,B.e,null)
B.D=new A.X(26,"pageUnchangeable")
B.bV=new A.P(B.D,null,null,null,B.e,"The pages are not in order.")
B.x=new A.X(0,"unexpected")
B.bW=new A.P(B.x,null,null,null,B.e,"A chosen page has no file.")
B.bX=new A.P(B.D,1,null,null,B.e,"It has too many fields.")
B.dx=new A.X(27,"formNotCopied")
B.aW=new A.P(B.dx,null,null,null,B.e,null)
B.dR=new A.X(46,"isOwnerPassword")
B.bY=new A.P(B.dR,null,null,null,B.e,null)
B.dS=new A.X(47,"passwordMissing")
B.bZ=new A.P(B.dS,null,null,null,B.e,null)
B.dN=new A.X(42,"formPicturesFixed")
B.c_=new A.P(B.dN,null,null,null,B.e,null)
B.c0=new A.P(B.x,null,null,null,B.e,"The next text is missing.")
B.dw=new A.X(25,"pictureTooLarge")
B.c1=new A.P(B.dw,null,null,null,B.e,null)
B.c2=new A.P(B.D,null,null,null,B.e,"It has too much text to look through.")
B.di=new A.X(11,"noMemory")
B.aq=new A.P(B.di,null,null,null,B.e,null)
B.dX=new A.X(8,"notWritten")
B.K=new A.P(B.dX,null,null,null,B.e,null)
B.c3=new A.P(B.x,null,null,null,B.e,"The comment has no place on the page.")
B.c4=new A.P(B.x,null,null,null,B.e,"The comment has no size on the page.")
B.dO=new A.X(43,"notAllowed")
B.ar=new A.P(B.dO,null,null,null,B.e,null)
B.dD=new A.X(32,"commentTextFailed")
B.c5=new A.P(B.dD,null,null,null,B.e,null)
B.dW=new A.X(7,"pageWithoutSize")
B.c6=new A.P(B.dW,null,null,null,B.e,null)
B.dI=new A.X(37,"formPagesFixed")
B.as=new A.P(B.dI,null,null,null,B.e,null)
B.dk=new A.X(13,"formNotFillable")
B.aX=new A.P(B.dk,null,null,null,B.e,null)
B.c7=new A.P(B.x,null,null,null,B.e,"A field to fill in is not in this PDF.")
B.G=new A.P(B.D,null,null,null,B.e,null)
B.dl=new A.X(14,"noFields")
B.aY=new A.P(B.dl,null,null,null,B.e,null)
B.at=new A.P(B.x,null,null,null,B.e,"The picture is not valid.")
B.dC=new A.X(31,"commentTextLocked")
B.c8=new A.P(B.dC,null,null,null,B.e,null)
B.c9=new A.P(B.x,null,null,null,B.e,"The picture has no size on the page.")
B.dY=new A.X(9,"unusualLock")
B.ca=new A.P(B.dY,null,null,null,B.e,null)
B.dy=new A.X(28,"noCommentsInForm")
B.cb=new A.P(B.dy,null,null,null,B.e,null)
B.dH=new A.X(36,"pageNotCopied")
B.aZ=new A.P(B.dH,null,null,null,B.e,null)
B.dz=new A.X(29,"commentMissing")
B.ag=new A.P(B.dz,null,null,null,B.e,null)
B.bo=new A.X(4,"unknownProtection")
B.cc=new A.P(B.bo,null,null,null,B.e,null)
B.b_=new A.P(B.x,null,null,null,B.e,"There is no such text or picture.")
B.dG=new A.X(35,"noPages")
B.cd=new A.P(B.dG,null,null,null,B.e,null)
B.dQ=new A.X(45,"limitsWouldGetLost")
B.ce=new A.P(B.dQ,null,null,null,B.e,null)
B.cf=new A.P(B.x,null,null,null,B.e,"Could not make a new PDF.")
B.cg=new A.P(B.x,null,null,null,B.e,"The page size is not valid.")
B.dP=new A.X(44,"limits")
B.ch=new A.P(B.dP,null,null,null,B.e,null)
B.dj=new A.X(12,"formNotOpened")
B.a_=new A.P(B.dj,null,null,null,B.e,null)
B.ci=new A.cg("Invalid Huffman code length",null,null)
B.cj=new A.cg("Incomplete Huffman table",null,null)
B.ck=new A.cg("Oversubscribed Huffman table",null,null)
B.O=new A.b3(0,"uint1")
B.P=new A.b3(1,"uint2")
B.Q=new A.b3(10,"float32")
B.R=new A.b3(11,"float64")
B.S=new A.b3(2,"uint4")
B.t=new A.b3(3,"uint8")
B.a0=new A.b3(4,"uint16")
B.a1=new A.b3(5,"uint32")
B.a2=new A.b3(6,"int8")
B.a3=new A.b3(7,"int16")
B.a4=new A.b3(8,"int32")
B.T=new A.b3(9,"float16")
B.cl=new A.jz(2,"sequence")
B.d=new A.cP(0,"none")
B.l=new A.cP(2,"ascii")
B.i=new A.cP(3,"short")
B.o=new A.cP(4,"long")
B.v=new A.cP(5,"rational")
B.U=new A.cP(7,"undefined")
B.au=new A.i2(0,"yuv444")
B.cp=new A.i2(1,"yuv420")
B.cq=new A.i5(!1)
B.b0=new A.fh(0,"leftward")
B.b1=new A.fh(1,"endsInColumn")
B.cr=s([0,0],t.u)
B.cs=s([0,0,0,0],t.u)
B.ct=s([0,0,0,0],t.t)
B.b2=s([16777216,65536,256,1],t.t)
B.cu=s([16,8,0],t.t)
B.b3=s([1,-1],t.t)
B.cv=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.b4=s([252,243,207,63],t.t)
B.cw=s(["0.001","0","0","0.001","0","0"],t.s)
B.b5=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.cx=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.cy=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.b6=s([60,62],t.t)
B.b7=s([63,207,243,252],t.t)
B.cz=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.ah=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.cA=s([8,16],t.t)
B.av=s([8216,8217,8220,8221,8804,8805],t.t)
B.cB=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.b8=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.cC=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.b9=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.H=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.a5=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.cD=s(["Font"],t.s)
B.ba=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.cE=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.q=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.aw=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.ax=s([1,0,0,1,0,0],t.u)
B.j=s([40,41,91,93,123,125,60,62,171,187,8249,8250],t.t)
B.bb=s([254,253,251,247,239,223,191,127],t.t)
B.cF=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.cG=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.bc=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.cH=s(["Resources","MediaBox","CropBox","Rotate"],t.s)
B.bd=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.cI=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.aA=s([],t.Q)
B.a9=s([],t.bo)
B.cK=s([],t.ke)
B.L=s([],t.aX)
B.a8=s([],t.w)
B.az=s([],t.jN)
B.aC=s([],t.u)
B.ay=s([],t.t)
B.a6=s([],t.dM)
B.be=s([],t.V)
B.a7=s([],t.U)
B.cJ=s([],t.nQ)
B.cL=s([],t.ip)
B.aB=s([],t.kd)
B.cM=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.cN=s([0,0,0,0,0,0],t.u)
B.cO=s(["/Page","/Pages"],t.s)
B.A=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.bf=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.aD=s([-1,1],t.t)
B.bg=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.cP=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.aE=s(["plain","serif","fixed"],t.s)
B.cQ=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.cR=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.bh=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.bi=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.m=new A.c4([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.aF=new A.c4([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.C={}
B.B=new A.ap(B.C,[],t.jC)
B.cS=new A.ap(B.C,[],A.aS("ap<n,+(c,c)>"))
B.cU=new A.ap(B.C,[],A.aS("ap<c,i<ab>>"))
B.cT=new A.ap(B.C,[],A.aS("ap<c,k>"))
B.bj=new A.ap(B.C,[],A.aS("ap<c,c>"))
B.cW=new A.ap(B.C,[],A.aS("ap<c,+dictionary,jpeg(A<n,p?>,Z)>"))
B.cX=new A.ap(B.C,[],A.aS("ap<c,+height,width(d,d)>"))
B.cY=new A.ap(B.C,[],A.aS("ap<c,+matrix,picture,rect(i<d>,b_,i<d>)>"))
B.cV=new A.ap(B.C,[],A.aS("ap<p?,p?>"))
B.d6={high:0,medium:1,low:2}
B.e4=new A.dO(200,85)
B.e3=new A.dO(150,75)
B.e2=new A.dO(100,60)
B.cZ=new A.ap(B.d6,[B.e4,B.e3,B.e2],A.aS("ap<n,+dots,jpeg(c,c)>"))
B.d2={canEdit:0,isScan:1,lines:2,pictures:3}
B.V=new A.ap(B.d2,[!1,!1,B.a6,B.a6],t.jC)
B.d_=new A.c4([B.O,1,B.P,3,B.S,15,B.t,255,B.a0,65535,B.a1,4294967295,B.a2,127,B.a3,32767,B.a4,2147483647,B.T,1,B.Q,1,B.R,1],t.aD)
B.d0=new A.c4([B.O,1,B.P,1,B.S,1,B.t,1,B.a0,2,B.a1,4,B.a2,1,B.a3,2,B.a4,4,B.T,2,B.Q,4,B.R,8],t.aD)
B.aj=new A.cX(0,"number")
B.M=new A.cX(1,"name")
B.aI=new A.cX(2,"string")
B.ak=new A.cX(3,"list")
B.bk=new A.cX(4,"dictionary")
B.bl=new A.cX(5,"other")
B.dm=new A.X(15,"fieldNotFillable")
B.dn=new A.X(16,"fieldReadOnly")
B.bm=new A.X(17,"fieldUnchangeable")
B.dp=new A.X(18,"choiceStays")
B.bn=new A.X(19,"letters")
B.dq=new A.X(2,"needsPassword")
B.dr=new A.X(20,"choiceLetters")
B.ds=new A.X(21,"tooManyLetters")
B.dt=new A.X(22,"textTooLong")
B.du=new A.X(23,"stampHidden")
B.dA=new A.X(3,"wrongPassword")
B.dJ=new A.X(38,"deleteDamagedPageToo")
B.dK=new A.X(39,"pagesFixedByDamage")
B.dM=new A.X(41,"cropTooSmall")
B.dV=new A.X(5,"notPdf")
B.bp=new A.X(6,"pageDamaged")
B.br=new A.v(0,0)
B.bs=new A.v(0,!1)
B.dZ=new A.v(11,11)
B.e_=new A.v(5,15)
B.e0=new A.v(8,15)
B.e1=new A.v("q\n","\nQ\n")
B.db={ActualText:0,Alt:1,E:2,T:3}
B.bt=new A.aJ(B.db,4,t.M)
B.dd={Annots:0,B:1,StructParents:2,AA:3,Metadata:4}
B.e5=new A.aJ(B.dd,5,t.M)
B.de={true:0,false:1,null:2}
B.e6=new A.aJ(B.de,3,t.M)
B.d3={"/Form":0,"/Type3":1}
B.e7=new A.aJ(B.d3,2,t.M)
B.e8=new A.b4([1,3],t.R)
B.e9=new A.b4([43,45,8722],t.R)
B.bu=new A.b4([B.T,B.Q,B.R],A.aS("b4<b3>"))
B.d5={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.ea=new A.aJ(B.d5,8,t.M)
B.d8={readPageItems:0,drawWithout:1,editPages:2}
B.eb=new A.aJ(B.d8,3,t.M)
B.ec=new A.b4([3,4,5,6,7,8,11,13,14,17,18,28],t.R)
B.d4={CO:0,XFA:1,XFx:2,NeedAppearances:3}
B.ed=new A.aJ(B.d4,4,t.M)
B.ee=new A.b4([null,"1"],A.aS("b4<n?>"))
B.ef=new A.b4([40,41,47,60,62,91,93],t.R)
B.eg=new A.b4([1575,1577,1608,1609,1672,1681,1688],t.R)
B.bv=new A.b4([3,7],t.R)
B.d7={"/Page":0,"/Pages":1}
B.eh=new A.aJ(B.d7,2,t.M)
B.d9={"/ActualText":0,"/Alt":1,"/E":2}
B.bw=new A.aJ(B.d9,3,t.M)
B.y=new A.aJ(B.C,0,A.aS("aJ<c>"))
B.ei=new A.b4([44,46,47,58,1548,8260],t.R)
B.df={"/Sig":0,"/DocTimeStamp":1}
B.ej=new A.aJ(B.df,2,t.M)
B.dc={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.ek=new A.aJ(B.dc,8,t.M)
B.da={q:0,Q:1,BT:2,ET:3,Tz:4,Tf:5,BMC:6,BDC:7,EMC:8,Td:9,TD:10,Tm:11,"T*":12,Tj:13,TJ:14,"'":15,'"':16,BI:17,Do:18}
B.el=new A.aJ(B.da,19,t.M)
B.bx=new A.c9("It is too large.")
B.em=new A.c9("Lists are too deep.")
B.en=new A.c9("Its lists are too long.")
B.eo=new A.c9("It has too many instructions.")
B.ep=new A.c9("Marks are too deep.")
B.eq=new A.c9("Too much is in front of an instruction.")
B.er=A.c0("eL")
B.es=A.c0("un")
B.et=A.c0("jw")
B.eu=A.c0("jx")
B.ev=A.c0("jF")
B.ew=A.c0("jG")
B.ex=A.c0("jH")
B.ey=A.c0("p")
B.ez=A.c0("kQ")
B.eA=A.c0("ca")
B.eB=A.c0("kR")
B.eC=A.c0("Z")
B.eD=new A.ao("A description is in another object.")
B.eE=new A.ao("It has too many letters.")
B.eF=new A.ao("This is not base 85.")
B.by=new A.ao("A picture has no end.")
B.eG=new A.ao("The last letters are missing.")
B.eH=new A.ao("It is in another file.")
B.eI=new A.ao("It has too many links.")
B.eJ=new A.ao("This is not a stream.")
B.eK=new A.ao("It is damaged.")
B.bz=new A.ao("A string has no end.")
B.eL=new A.ao("A list has a wrong bracket.")
B.eM=new A.ao("A list has no end.")
B.eN=new A.ao("A part is missing.")
B.eO=new A.ao("This is not a hex digit.")
B.eP=new A.ao("It is packed like a picture.")
B.al=new A.ek(0,"none")
B.eQ=new A.ek(1,"partial")
B.eR=new A.ek(2,"full")
B.ab=new A.ek(3,"finish")
B.am=new A.hf(0,"seen")
B.ac=new A.hf(1,"unseen")
B.eS=new A.hf(2,"outline")
B.eT=new A.n0(null)
B.eU=new A.n2(null)})();(function staticFields(){$.lT=null
$.bD=A.b([],t.hf)
$.wk=null
$.k9=0
$.uz=A.C9()
$.vO=null
$.vN=null
$.y3=null
$.xS=null
$.yq=null
$.ra=null
$.rZ=null
$.vh=null
$.mb=A.b([],A.aS("B<i<p>?>"))
$.ex=null
$.hp=null
$.hq=null
$.uY=!1
$.av=B.J
$.cK=A.uG()
$.xL=null
$.uQ=null
$.aK=null
$.vU=A.uG()
$.os=null
$.pw=null
$.oA=null
$.xs=A.u(t.N,t.y)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"Eq","yB",()=>A.rL("_$dart_dartClosure"))
s($,"Ep","j9",()=>A.rL("_$dart_dartClosure_dartJSInterop"))
s($,"EL","dY",()=>A.zR(0))
s($,"F4","z_",()=>A.b([new J.i0()],A.aS("B<fz>")))
s($,"EA","yH",()=>A.cs(A.kP({
toString:function(){return"$receiver$"}})))
s($,"EB","yI",()=>A.cs(A.kP({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"EC","yJ",()=>A.cs(A.kP(null)))
s($,"ED","yK",()=>A.cs(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"EG","yN",()=>A.cs(A.kP(void 0)))
s($,"EH","yO",()=>A.cs(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"EF","yM",()=>A.cs(A.wB(null)))
s($,"EE","yL",()=>A.cs(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"EJ","yQ",()=>A.cs(A.wB(void 0)))
s($,"EI","yP",()=>A.cs(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"EK","vt",()=>A.Af())
s($,"F0","jb",()=>A.hu(B.ey))
s($,"Ex","ja",()=>{A.zY()
return $.k9})
s($,"Ev","yF",()=>{var r=new A.lS(new DataView(new ArrayBuffer(A.Ba(8))))
r.ho()
return r})
s($,"Er","yC",()=>A.zi(B.u.gK(A.ib(A.b([1],t.t))),0,null).getInt8(0)===1?B.an:B.X)
s($,"ES","vw",()=>A.fu(B.cv))
s($,"ER","uc",()=>A.fu(B.aw))
s($,"EQ","yT",()=>A.fu(B.cy))
s($,"EP","vv",()=>A.fu(B.bf))
s($,"EM","vu",()=>A.fu(B.cC))
s($,"ET","vx",()=>A.fu(B.cE))
s($,"EO","yS",()=>A.ib(B.cx))
s($,"EN","yR",()=>A.ib(B.cB))
s($,"EY","ud",()=>A.ib(B.cF))
s($,"EW","vy",()=>A.ib(B.cG))
s($,"EX","yW",()=>A.uN($.ud(),$.vw(),257,286,15))
s($,"EV","yV",()=>A.uN($.vy(),$.uc(),0,30,15))
s($,"EU","yU",()=>A.uN(null,$.yT(),0,19,7))
s($,"Et","yE",()=>A.uq(B.cR,!1))
s($,"Es","yD",()=>A.uq(B.cM,!1))
s($,"F2","yY",()=>A.w4(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"F8","z2",()=>{var r=null,q="ISOSpeed"
return A.ac([11,A.o("ProcessingSoftware",B.l,r),254,A.o("SubfileType",B.o,1),255,A.o("OldSubfileType",B.o,1),256,A.o("ImageWidth",B.o,1),257,A.o("ImageLength",B.o,1),258,A.o("BitsPerSample",B.i,1),259,A.o("Compression",B.i,1),262,A.o("PhotometricInterpretation",B.i,1),263,A.o("Thresholding",B.i,1),264,A.o("CellWidth",B.i,1),265,A.o("CellLength",B.i,1),266,A.o("FillOrder",B.i,1),269,A.o("DocumentName",B.l,r),270,A.o("ImageDescription",B.l,r),271,A.o("Make",B.l,r),272,A.o("Model",B.l,r),273,A.o("StripOffsets",B.o,r),274,A.o("Orientation",B.i,1),277,A.o("SamplesPerPixel",B.i,1),278,A.o("RowsPerStrip",B.o,1),279,A.o("StripByteCounts",B.o,1),280,A.o("MinSampleValue",B.i,1),281,A.o("MaxSampleValue",B.i,1),282,A.o("XResolution",B.v,1),283,A.o("YResolution",B.v,1),284,A.o("PlanarConfiguration",B.i,1),285,A.o("PageName",B.l,r),286,A.o("XPosition",B.v,1),287,A.o("YPosition",B.v,1),290,A.o("GrayResponseUnit",B.i,1),291,A.o("GrayResponseCurve",B.d,r),292,A.o("T4Options",B.d,r),293,A.o("T6Options",B.d,r),296,A.o("ResolutionUnit",B.i,1),297,A.o("PageNumber",B.i,2),300,A.o("ColorResponseUnit",B.d,r),301,A.o("TransferFunction",B.i,768),305,A.o("Software",B.l,r),306,A.o("DateTime",B.l,r),315,A.o("Artist",B.l,r),316,A.o("HostComputer",B.l,r),317,A.o("Predictor",B.i,1),318,A.o("WhitePoint",B.v,2),319,A.o("PrimaryChromaticities",B.v,6),320,A.o("ColorMap",B.i,r),321,A.o("HalftoneHints",B.i,2),322,A.o("TileWidth",B.o,1),323,A.o("TileLength",B.o,1),324,A.o("TileOffsets",B.o,r),325,A.o("TileByteCounts",B.o,r),326,A.o("BadFaxLines",B.d,r),327,A.o("CleanFaxData",B.d,r),328,A.o("ConsecutiveBadFaxLines",B.d,r),332,A.o("InkSet",B.d,r),333,A.o("InkNames",B.d,r),334,A.o("NumberofInks",B.d,r),336,A.o("DotRange",B.d,r),337,A.o("TargetPrinter",B.l,r),338,A.o("ExtraSamples",B.i,r),339,A.o("SampleFormat",B.i,1),340,A.o("SMinSampleValue",B.d,r),341,A.o("SMaxSampleValue",B.d,r),342,A.o("TransferRange",B.d,r),343,A.o("ClipPath",B.d,r),512,A.o("JPEGProc",B.d,r),513,A.o("JPEGInterchangeFormat",B.d,r),514,A.o("JPEGInterchangeFormatLength",B.d,r),529,A.o("YCbCrCoefficients",B.v,3),530,A.o("YCbCrSubSampling",B.i,1),531,A.o("YCbCrPositioning",B.i,1),532,A.o("ReferenceBlackWhite",B.v,6),700,A.o("ApplicationNotes",B.i,1),18246,A.o("Rating",B.i,1),33421,A.o("CFARepeatPatternDim",B.d,r),33422,A.o("CFAPattern",B.d,r),33423,A.o("BatteryLevel",B.d,r),33432,A.o("Copyright",B.l,r),33434,A.o("ExposureTime",B.v,1),33437,A.o("FNumber",B.v,r),33723,A.o("IPTC-NAA",B.o,1),34665,A.o("ExifOffset",B.d,r),34675,A.o("InterColorProfile",B.d,r),34850,A.o("ExposureProgram",B.i,1),34852,A.o("SpectralSensitivity",B.l,r),34853,A.o("GPSOffset",B.d,r),34855,A.o(q,B.o,1),34856,A.o("OECF",B.d,r),34864,A.o("SensitivityType",B.i,1),34866,A.o("RecommendedExposureIndex",B.o,1),34867,A.o(q,B.o,1),36864,A.o("ExifVersion",B.U,r),36867,A.o("DateTimeOriginal",B.l,r),36868,A.o("DateTimeDigitized",B.l,r),36880,A.o("OffsetTime",B.l,r),36881,A.o("OffsetTimeOriginal",B.l,r),36882,A.o("OffsetTimeDigitized",B.l,r),37121,A.o("ComponentsConfiguration",B.U,r),37122,A.o("CompressedBitsPerPixel",B.d,r),37377,A.o("ShutterSpeedValue",B.d,r),37378,A.o("ApertureValue",B.d,r),37379,A.o("BrightnessValue",B.d,r),37380,A.o("ExposureBiasValue",B.d,r),37381,A.o("MaxApertureValue",B.d,r),37382,A.o("SubjectDistance",B.d,r),37383,A.o("MeteringMode",B.d,r),37384,A.o("LightSource",B.d,r),37385,A.o("Flash",B.d,r),37386,A.o("FocalLength",B.d,r),37396,A.o("SubjectArea",B.d,r),37500,A.o("MakerNote",B.U,r),37510,A.o("UserComment",B.U,r),37520,A.o("SubSecTime",B.d,r),37521,A.o("SubSecTimeOriginal",B.d,r),37522,A.o("SubSecTimeDigitized",B.d,r),40091,A.o("XPTitle",B.d,r),40092,A.o("XPComment",B.d,r),40093,A.o("XPAuthor",B.d,r),40094,A.o("XPKeywords",B.d,r),40095,A.o("XPSubject",B.d,r),40960,A.o("FlashPixVersion",B.d,r),40961,A.o("ColorSpace",B.i,1),40962,A.o("ExifImageWidth",B.i,1),40963,A.o("ExifImageLength",B.i,1),40964,A.o("RelatedSoundFile",B.d,r),40965,A.o("InteroperabilityOffset",B.d,r),41483,A.o("FlashEnergy",B.d,r),41484,A.o("SpatialFrequencyResponse",B.d,r),41486,A.o("FocalPlaneXResolution",B.d,r),41487,A.o("FocalPlaneYResolution",B.d,r),41488,A.o("FocalPlaneResolutionUnit",B.d,r),41492,A.o("SubjectLocation",B.d,r),41493,A.o("ExposureIndex",B.d,r),41495,A.o("SensingMethod",B.d,r),41728,A.o("FileSource",B.d,r),41729,A.o("SceneType",B.d,r),41730,A.o("CVAPattern",B.d,r),41985,A.o("CustomRendered",B.d,r),41986,A.o("ExposureMode",B.d,r),41987,A.o("WhiteBalance",B.d,r),41988,A.o("DigitalZoomRatio",B.d,r),41989,A.o("FocalLengthIn35mmFilm",B.d,r),41990,A.o("SceneCaptureType",B.d,r),41991,A.o("GainControl",B.d,r),41992,A.o("Contrast",B.d,r),41993,A.o("Saturation",B.d,r),41994,A.o("Sharpness",B.d,r),41995,A.o("DeviceSettingDescription",B.d,r),41996,A.o("SubjectDistanceRange",B.d,r),42016,A.o("ImageUniqueID",B.d,r),42032,A.o("CameraOwnerName",B.l,r),42033,A.o("BodySerialNumber",B.l,r),42034,A.o("LensSpecification",B.d,r),42035,A.o("LensMake",B.l,r),42036,A.o("LensModel",B.l,r),42037,A.o("LensSerialNumber",B.l,r),42240,A.o("Gamma",B.v,1),50341,A.o("PrintIM",B.d,r),59932,A.o("Padding",B.d,r),59933,A.o("OffsetSchema",B.d,r),65e3,A.o("OwnerName",B.l,r),65001,A.o("SerialNumber",B.l,r)],t.S,A.aS("hK"))})
s($,"EZ","vz",()=>A.zM(1))
s($,"F_","yX",()=>A.Ac(B.F.gK($.vz()),0,null))
s($,"En","ub",()=>new A.jg().$0())
s($,"Eo","yA",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aS("B<ca>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.ub(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.zf((A.vL(k)<<24|k<<16|k<<8|A.vL(k)^k)>>>0,m))}j.push(A.w4(p))}return j})
s($,"F5","z0",()=>A.af("wingding|webding|dingbat|icons(?!ans|erif|lab|cript)|awesome|marlett",!0,!1,!1))
s($,"Ez","yG",()=>A.af("^\\D*(\\d{1,3}([, ]?\\d{3})*\\.\\d\\d|\\d{1,3}([. ]?\\d{3})*,\\d\\d)\\D*$",!0,!1,!1))
s($,"F1","vA",()=>A.af("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$",!0,!1,!1))
s($,"F3","yZ",()=>$.yF())
s($,"F6","z1",()=>A.af("[\\p{L}\\p{N}\\p{M}]",!0,!1,!0))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.cV,ArrayBuffer:A.eb,ArrayBufferView:A.fq,DataView:A.fk,Float32Array:A.fl,Float64Array:A.fm,Int16Array:A.fn,Int32Array:A.fo,Int8Array:A.fp,Uint16Array:A.fr,Uint32Array:A.fs,Uint8ClampedArray:A.ft,CanvasPixelArray:A.ft,Uint8Array:A.dn})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aZ.$nativeSuperclassTag="ArrayBufferView"
A.fP.$nativeSuperclassTag="ArrayBufferView"
A.fQ.$nativeSuperclassTag="ArrayBufferView"
A.cW.$nativeSuperclassTag="ArrayBufferView"
A.fR.$nativeSuperclassTag="ArrayBufferView"
A.fS.$nativeSuperclassTag="ArrayBufferView"
A.bx.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.th
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()