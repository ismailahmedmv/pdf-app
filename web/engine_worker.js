// Built by tool/build_engine_worker.dart. Source 732962d3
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
if(a[b]!==s){A.yl(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.pB(b)
return new s(c,this)}:function(){if(s===null)s=A.pB(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.pB(a).prototype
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
pL(a,b,c,d){return{i:a,p:b,e:c,x:d}},
nM(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.pH==null){A.xX()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.r1("Return interceptor for "+A.N(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.kl
if(o==null)o=$.kl=A.nL(n)
p=q[o]}if(p!=null)return p
p=A.y3(a)
if(p!=null)return p
if(typeof a=="function")return B.bS
s=Object.getPrototypeOf(a)
if(s==null)return B.aZ
if(s===Object.prototype)return B.aZ
if(typeof q=="function"){o=$.kl
if(o==null)o=$.kl=A.nL(n)
Object.defineProperty(q,o,{value:B.aq,enumerable:false,writable:true,configurable:true})
return B.aq}return B.aq},
qm(a,b){if(a<0||a>4294967295)throw A.e(A.as(a,0,4294967295,"length",null))
return J.uA(new Array(a),b)},
iG(a,b){if(a<0)throw A.e(A.aP("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("w<0>"))},
iF(a,b){if(a<0)throw A.e(A.aP("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("w<0>"))},
uA(a,b){var s=A.b(a,b.i("w<0>"))
s.$flags=1
return s},
uB(a,b){var s=t.bP
return J.oT(s.a(a),s.a(b))},
qn(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
uC(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.qn(r))break;++b}return b},
uD(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.qn(q))break}return b},
cC(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dB.prototype
return J.eA.prototype}if(typeof a=="string")return J.cl.prototype
if(a==null)return J.ez.prototype
if(typeof a=="boolean")return J.h8.prototype
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bU.prototype
if(typeof a=="symbol")return J.dD.prototype
if(typeof a=="bigint")return J.dC.prototype
return a}if(a instanceof A.n)return a
return J.nM(a)},
C(a){if(typeof a=="string")return J.cl.prototype
if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bU.prototype
if(typeof a=="symbol")return J.dD.prototype
if(typeof a=="bigint")return J.dC.prototype
return a}if(a instanceof A.n)return a
return J.nM(a)},
ae(a){if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bU.prototype
if(typeof a=="symbol")return J.dD.prototype
if(typeof a=="bigint")return J.dC.prototype
return a}if(a instanceof A.n)return a
return J.nM(a)},
xQ(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dB.prototype
return J.eA.prototype}if(a==null)return a
if(!(a instanceof A.n))return J.c7.prototype
return a},
pF(a){if(typeof a=="number")return J.cL.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.c7.prototype
return a},
xR(a){if(typeof a=="number")return J.cL.prototype
if(typeof a=="string")return J.cl.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.c7.prototype
return a},
xS(a){if(typeof a=="string")return J.cl.prototype
if(a==null)return a
if(!(a instanceof A.n))return J.c7.prototype
return a},
cc(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bU.prototype
if(typeof a=="symbol")return J.dD.prototype
if(typeof a=="bigint")return J.dC.prototype
return a}if(a instanceof A.n)return a
return J.nM(a)},
D(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cC(a).R(a,b)},
e1(a){if(typeof a=="number")return-a
return J.xQ(a).fk(a)},
T(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.y1(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.C(a).h(a,b)},
e2(a,b,c){return J.ae(a).m(a,b,c)},
b1(a,b){return J.ae(a).p(a,b)},
u3(a,b){return J.ae(a).G(a,b)},
oR(a,b){return J.xS(a).eM(a,b)},
pY(a,b){return J.ae(a).Z(a,b)},
i5(a){return J.cc(a).eO(a)},
pZ(a,b,c){return J.cc(a).cj(a,b,c)},
u4(a){return J.cc(a).eQ(a)},
u5(a,b,c){return J.cc(a).ck(a,b,c)},
u6(a){return J.cc(a).eR(a)},
u7(a,b,c){return J.cc(a).eS(a,b,c)},
q_(a){return J.cc(a).eT(a)},
oS(a,b,c){return J.cc(a).cl(a,b,c)},
bn(a){return J.cc(a).eU(a)},
bo(a,b,c){return J.cc(a).cm(a,b,c)},
q0(a,b){return J.ae(a).cn(a,b)},
q1(a){return J.pF(a).aO(a)},
oT(a,b){return J.xR(a).ak(a,b)},
q2(a,b){return J.C(a).D(a,b)},
i6(a,b){return J.ae(a).a_(a,b)},
u8(a,b){return J.ae(a).ag(a,b)},
u9(a,b,c){return J.ae(a).cp(a,b,c)},
q3(a){return J.pF(a).bf(a)},
q4(a,b){return J.ae(a).a6(a,b)},
ds(a){return J.ae(a).ga4(a)},
b2(a){return J.cC(a).gF(a)},
q5(a){return J.C(a).gJ(a)},
z(a){return J.ae(a).gq(a)},
oU(a){return J.ae(a).gP(a)},
al(a){return J.C(a).gk(a)},
ua(a){return J.ae(a).gfc(a)},
ub(a){return J.cC(a).gah(a)},
i7(a,b,c){return J.ae(a).aQ(a,b,c)},
uc(a,b){return J.C(a).sk(a,b)},
ud(a,b,c,d,e){return J.ae(a).ab(a,b,c,d,e)},
dt(a,b){return J.ae(a).aF(a,b)},
q6(a,b){return J.ae(a).al(a,b)},
ue(a,b){return J.ae(a).cF(a,b)},
oV(a){return J.pF(a).A(a)},
cd(a){return J.cC(a).v(a)},
h6:function h6(){},
h8:function h8(){},
ez:function ez(){},
eB:function eB(){},
cn:function cn(){},
hl:function hl(){},
c7:function c7(){},
bU:function bU(){},
dC:function dC(){},
dD:function dD(){},
w:function w(a){this.$ti=a},
h7:function h7(){},
iH:function iH(a){this.$ti=a},
cF:function cF(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cL:function cL(){},
dB:function dB(){},
eA:function eA(){},
cl:function cl(){}},A={p2:function p2(){},
e7(a,b,c){if(t.A.b(a))return new A.f3(a,b.i("@<0>").K(c).i("f3<1,2>"))
return new A.cG(a,b.i("@<0>").K(c).i("cG<1,2>"))},
qp(a){return new A.cm("Field '"+a+"' has been assigned during initialization.")},
iK(a){return new A.cm("Field '"+a+"' has not been initialized.")},
uF(a){return new A.cm("Field '"+a+"' has already been initialized.")},
c3(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
jh(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
hX(a,b,c){return a},
pI(a){var s,r
for(s=$.bd.length,r=0;r<s;++r)if(a===$.bd[r])return!0
return!1},
c2(a,b,c,d){A.aw(b,"start")
if(c!=null){A.aw(c,"end")
if(b>c)A.r(A.as(b,0,c,"start",null))}return new A.c1(a,b,c,d.i("c1<0>"))},
iR(a,b,c,d){if(t.A.b(a))return new A.bM(a,b,c.i("@<0>").K(d).i("bM<1,2>"))
return new A.bW(a,b,c.i("@<0>").K(d).i("bW<1,2>"))},
qY(a,b,c){var s="count"
if(t.A.b(a)){A.e4(b,s,t.S)
A.aw(b,s)
return new A.dz(a,b,c.i("dz<0>"))}A.e4(b,s,t.S)
A.aw(b,s)
return new A.c0(a,b,c.i("c0<0>"))},
aN(a,b,c){return new A.dy(a,b,c.i("dy<0>"))},
Y(){return new A.d5("No element")},
uy(){return new A.d5("Too many elements")},
qj(){return new A.d5("Too few elements")},
ht(a,b,c,d,e){if(c-b<=32)A.v4(a,b,c,d,e)
else A.v3(a,b,c,d,e)},
v4(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.C(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.aM()
o=o>0}else o=!1
if(!o)break
n=p-1
r.m(a,p,r.h(a,n))
p=n}r.m(a,p,q)}},
v3(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.b.a0(a5-a4+1,6),i=a4+j,h=a5-j,g=B.b.a0(a4+a5,2),f=g-j,e=g+j,d=J.C(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
if(typeof a2!=="number")return a2.aM()
if(a2>0){s=b
b=c
c=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aM()
if(a2>0){s=a1
a1=a0
a0=s}a2=a6.$2(c,a)
if(typeof a2!=="number")return a2.aM()
if(a2>0){s=a
a=c
c=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aM()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(c,a0)
if(typeof a2!=="number")return a2.aM()
if(a2>0){s=a0
a0=c
c=s}a2=a6.$2(a,a0)
if(typeof a2!=="number")return a2.aM()
if(a2>0){s=a0
a0=a
a=s}a2=a6.$2(b,a1)
if(typeof a2!=="number")return a2.aM()
if(a2>0){s=a1
a1=b
b=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aM()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aM()
if(a2>0){s=a1
a1=a0
a0=s}d.m(a3,i,c)
d.m(a3,g,a)
d.m(a3,h,a1)
d.m(a3,f,d.h(a3,a4))
d.m(a3,e,d.h(a3,a5))
r=a4+1
q=a5-1
p=J.D(a6.$2(b,a0),0)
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
A.ht(a3,a4,r-2,a6,a7)
A.ht(a3,q+2,a5,a6,a7)
if(p)return
if(r<i&&q>h){while(J.D(a6.$2(d.h(a3,r),b),0))++r
while(J.D(a6.$2(d.h(a3,q),a0),0))--q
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
break}}A.ht(a3,r,q,a6,a7)}else A.ht(a3,r,q,a6,a7)},
d8:function d8(a){this.a=0
this.b=a},
cu:function cu(a){this.a=0
this.b=a},
cv:function cv(){},
e8:function e8(a,b){this.a=a
this.$ti=b},
cG:function cG(a,b){this.a=a
this.$ti=b},
f3:function f3(a,b){this.a=a
this.$ti=b},
f2:function f2(){},
jY:function jY(a,b){this.a=a
this.b=b},
bK:function bK(a,b){this.a=a
this.$ti=b},
bE:function bE(a,b){this.a=a
this.$ti=b},
ig:function ig(a,b){this.a=a
this.b=b},
ie:function ie(a){this.a=a},
cm:function cm(a){this.a=a},
az:function az(a){this.a=a},
jc:function jc(){},
E:function E(){},
a6:function a6(){},
c1:function c1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
bq:function bq(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bW:function bW(a,b,c){this.a=a
this.b=b
this.$ti=c},
bM:function bM(a,b,c){this.a=a
this.b=b
this.$ti=c},
cP:function cP(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aB:function aB(a,b,c){this.a=a
this.b=b
this.$ti=c},
a1:function a1(a,b,c){this.a=a
this.b=b
this.$ti=c},
bx:function bx(a,b,c){this.a=a
this.b=b
this.$ti=c},
bO:function bO(a,b,c){this.a=a
this.b=b
this.$ti=c},
er:function er(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eZ:function eZ(a,b,c){this.a=a
this.b=b
this.$ti=c},
d7:function d7(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
c0:function c0(a,b,c){this.a=a
this.b=b
this.$ti=c},
dz:function dz(a,b,c){this.a=a
this.b=b
this.$ti=c},
eW:function eW(a,b,c){this.a=a
this.b=b
this.$ti=c},
bN:function bN(a){this.$ti=a},
eo:function eo(a){this.$ti=a},
cJ:function cJ(a,b,c){this.a=a
this.b=b
this.$ti=c},
dy:function dy(a,b,c){this.a=a
this.b=b
this.$ti=c},
X:function X(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
ac:function ac(){},
bw:function bw(){},
dM:function dM(){},
bu:function bu(a,b){this.a=a
this.$ti=b},
fs:function fs(){},
p_(){throw A.e(A.aC("Cannot modify unmodifiable Map"))},
up(){throw A.e(A.aC("Cannot modify constant Set"))},
tB(a){var s=A.tA(a)
if(s!=null)return s
return"minified:"+a},
y1(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
N(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cd(a)
return s},
eR(a){var s,r=$.qK
if(r==null)r=$.qK=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
eS(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.e(A.as(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
j5(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.h.dN(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
hn(a){var s,r,q,p
if(a instanceof A.n)return A.aW(A.af(a),null)
s=J.cC(a)
if(s===B.bR||s===B.bT||t.cx.b(a)){r=B.as(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aW(A.af(a),null)},
qR(a){var s,r,q
if(a==null||typeof a=="number"||A.m0(a))return J.cd(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aQ)return a.v(0)
if(a instanceof A.a8)return a.eF(!0)
s=$.u1()
for(r=0;r<1;++r){q=s[r].iJ(a)
if(q!=null)return q}return"Instance of '"+A.hn(a)+"'"},
uU(){return Date.now()},
uW(){var s,r
if($.j6!==0)return
$.j6=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.j6=1e6
$.p9=new A.j4(r)},
qJ(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
uX(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.J)(a),++r){q=a[r]
if(!A.dl(q))throw A.e(A.cB(q))
if(q<=65535)B.a.p(p,q)
else if(q<=1114111){B.a.p(p,55296+(B.b.B(q-65536,10)&1023))
B.a.p(p,56320+(q&1023))}else throw A.e(A.cB(q))}return A.qJ(p)},
qS(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.dl(q))throw A.e(A.cB(q))
if(q<0)throw A.e(A.cB(q))
if(q>65535)return A.uX(a)}return A.qJ(a)},
uY(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
eT(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.B(s,10)|55296)>>>0,s&1023|56320)}}throw A.e(A.as(a,0,1114111,null,null))},
qU(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.b.a8(h,1000)
g+=B.b.a0(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
ba(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
hm(a){return a.c?A.ba(a).getUTCFullYear()+0:A.ba(a).getFullYear()+0},
qP(a){return a.c?A.ba(a).getUTCMonth()+1:A.ba(a).getMonth()+1},
qL(a){return a.c?A.ba(a).getUTCDate()+0:A.ba(a).getDate()+0},
qM(a){return a.c?A.ba(a).getUTCHours()+0:A.ba(a).getHours()+0},
qO(a){return a.c?A.ba(a).getUTCMinutes()+0:A.ba(a).getMinutes()+0},
qQ(a){return a.c?A.ba(a).getUTCSeconds()+0:A.ba(a).getSeconds()+0},
qN(a){return a.c?A.ba(a).getUTCMilliseconds()+0:A.ba(a).getMilliseconds()+0},
uV(a){var s=a.$thrownJsError
if(s==null)return null
return A.dp(s)},
qT(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.ak(a,s)
a.$thrownJsError=s
s.stack=b.v(0)}},
P(a){throw A.e(A.cB(a))},
a(a,b){if(a==null)J.al(a)
throw A.e(A.hY(a,b))},
hY(a,b){var s,r="index"
if(!A.dl(b))return new A.bp(!0,b,r,null)
s=A.k(J.al(a))
if(b<0||b>=s)return A.h2(b,s,a,null,r)
return A.ja(b,r)},
xG(a,b,c){if(a>c)return A.as(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.as(b,a,c,"end",null)
return new A.bp(!0,b,"end",null)},
cB(a){return new A.bp(!0,a,null,null)},
aX(a){return a},
e(a){return A.ak(a,new Error())},
ak(a,b){var s
if(a==null)a=new A.c5()
b.dartException=a
s=A.ym
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
ym(){return J.cd(this.dartException)},
r(a,b){throw A.ak(a,b==null?new Error():b)},
i(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.r(A.w5(a,b,c),s)},
w5(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.f_("'"+s+"': Cannot "+o+" "+l+k+n)},
J(a){throw A.e(A.a5(a))},
c6(a){var s,r,q,p,o,n
a=A.tx(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.js(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
jt(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
r0(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
p3(a,b){var s=b==null,r=s?null:b.method
return new A.ha(a,r,s?null:b.receiver)},
aE(a){var s
if(a==null)return new A.iT(a)
if(a instanceof A.eq){s=a.a
return A.cD(a,s==null?A.ft(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.cD(a,a.dartException)
return A.xm(a)},
cD(a,b){if(t.Q.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
xm(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.B(r,16)&8191)===10)switch(q){case 438:return A.cD(a,A.p3(A.N(s)+" (Error "+q+")",null))
case 445:case 5007:A.N(s)
return A.cD(a,new A.eP())}}if(a instanceof TypeError){p=$.tK()
o=$.tL()
n=$.tM()
m=$.tN()
l=$.tQ()
k=$.tR()
j=$.tP()
$.tO()
i=$.tT()
h=$.tS()
g=p.aV(s)
if(g!=null)return A.cD(a,A.p3(A.ay(s),g))
else{g=o.aV(s)
if(g!=null){g.method="call"
return A.cD(a,A.p3(A.ay(s),g))}else if(n.aV(s)!=null||m.aV(s)!=null||l.aV(s)!=null||k.aV(s)!=null||j.aV(s)!=null||m.aV(s)!=null||i.aV(s)!=null||h.aV(s)!=null){A.ay(s)
return A.cD(a,new A.eP())}}return A.cD(a,new A.hx(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.eX()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cD(a,new A.bp(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.eX()
return a},
dp(a){var s
if(a instanceof A.eq)return a.b
if(a==null)return new A.fm(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.fm(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
fD(a){if(a==null)return J.b2(a)
if(typeof a=="object")return A.eR(a)
return J.b2(a)},
xA(a){if(typeof a=="number")return B.c.gF(a)
if(a instanceof A.hR)return A.eR(a)
if(a instanceof A.a8)return a.gF(a)
return A.fD(a)},
tb(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
xM(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
wt(a,b,c,d,e,f){t.Z.a(a)
switch(A.k(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.k1("Unsupported number of arguments for wrapped closure"))},
dY(a,b){var s=a.$identity
if(!!s)return s
s=A.xB(a,b)
a.$identity=s
return s},
xB(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.wt)},
un(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.hu().constructor.prototype):Object.create(new A.dv(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.qc(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.uj(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.qc(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
uj(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.ug)}throw A.e("Error in functionType of tearoff")},
uk(a,b,c,d){var s=A.qb
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
qc(a,b,c,d){if(c)return A.um(a,b,d)
return A.uk(b.length,d,a,b)},
ul(a,b,c,d){var s=A.qb,r=A.uh
switch(b?-1:a){case 0:throw A.e(new A.hq("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
um(a,b,c){var s,r
if($.q9==null)$.q9=A.q8("interceptor")
if($.qa==null)$.qa=A.q8("receiver")
s=b.length
r=A.ul(s,c,a,b)
return r},
pB(a){return A.un(a)},
ug(a,b){return A.fq(v.typeUniverse,A.af(a.a),b)},
qb(a){return a.a},
uh(a){return a.b},
q8(a){var s,r,q,p=new A.dv("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aP("Field name "+a+" not found.",null))},
nL(a){return v.getIsolateTag(a)},
z7(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
y3(a){var s,r,q,p,o,n=A.ay($.te.$1(a)),m=$.nc[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.nY[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fu($.t2.$2(a,n))
if(q!=null){m=$.nc[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.nY[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.o9(s)
$.nc[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.nY[n]=s
return s}if(p==="-"){o=A.o9(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.tt(a,s)
if(p==="*")throw A.e(A.r1(n))
if(v.leafTags[n]===true){o=A.o9(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.tt(a,s)},
tt(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.pL(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
o9(a){return J.pL(a,!1,null,!!a.$ib7)},
y4(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.o9(s)
else return J.pL(s,c,null,null)},
xX(){if(!0===$.pH)return
$.pH=!0
A.xY()},
xY(){var s,r,q,p,o,n,m,l
$.nc=Object.create(null)
$.nY=Object.create(null)
A.xW()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.tw.$1(o)
if(n!=null){m=A.y4(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
xW(){var s,r,q,p,o,n,m=B.b7()
m=A.dX(B.b8,A.dX(B.b9,A.dX(B.at,A.dX(B.at,A.dX(B.ba,A.dX(B.bb,A.dX(B.bc(B.as),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.te=new A.nQ(p)
$.t2=new A.nR(o)
$.tw=new A.nS(n)},
dX(a,b){return a(b)||b},
vu(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.D(r,b[s]))return!1}return!0},
xD(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
qo(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.iu("Illegal RegExp pattern ("+String(o)+")",a,null))},
yh(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.cM){s=B.h.aq(a,c)
return b.b.test(s)}else return!J.oR(b,B.h.aq(a,c)).gJ(0)},
ta(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
tx(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
b0(a,b,c){var s
if(typeof b=="string")return A.yj(a,b,c)
if(b instanceof A.cM){s=b.gel()
s.lastIndex=0
return a.replace(s,A.ta(c))}return A.yi(a,b,c)},
yi(a,b,c){var s,r,q,p
for(s=J.oR(b,a),s=s.gq(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gcM())+c
r=p.gco()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
yj(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.tx(b),"g"),A.ta(c))},
y:function y(a,b){this.a=a
this.b=b},
de:function de(a,b){this.a=a
this.b=b},
fd:function fd(a,b){this.a=a
this.b=b},
fe:function fe(a,b){this.a=a
this.b=b},
ff:function ff(a,b){this.a=a
this.b=b},
df:function df(a,b){this.a=a
this.b=b},
dR:function dR(a,b){this.a=a
this.b=b},
fg:function fg(a,b){this.a=a
this.b=b},
dg:function dg(a,b){this.a=a
this.b=b},
fh:function fh(a,b){this.a=a
this.b=b},
dh:function dh(a,b,c){this.a=a
this.b=b
this.c=c},
fi:function fi(a,b,c){this.a=a
this.b=b
this.c=c},
di:function di(a,b,c){this.a=a
this.b=b
this.c=c},
dS:function dS(a,b,c){this.a=a
this.b=b
this.c=c},
dj:function dj(a,b,c){this.a=a
this.b=b
this.c=c},
dT:function dT(a,b,c){this.a=a
this.b=b
this.c=c},
fj:function fj(a){this.a=a},
fk:function fk(a){this.a=a},
dw:function dw(){},
im:function im(a,b,c){this.a=a
this.b=b
this.c=c},
aA:function aA(a,b,c){this.a=a
this.b=b
this.$ti=c},
db:function db(a,b){this.a=a
this.$ti=b},
c8:function c8(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bG:function bG(a,b){this.a=a
this.$ti=b},
dx:function dx(){},
aR:function aR(a,b,c){this.a=a
this.b=b
this.$ti=c},
bg:function bg(a,b){this.a=a
this.$ti=b},
h5:function h5(){},
bT:function bT(a,b){this.a=a
this.$ti=b},
j4:function j4(a){this.a=a},
eV:function eV(){},
js:function js(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eP:function eP(){},
ha:function ha(a,b,c){this.a=a
this.b=b
this.c=c},
hx:function hx(a){this.a=a},
iT:function iT(a){this.a=a},
eq:function eq(a,b){this.a=a
this.b=b},
fm:function fm(a){this.a=a
this.b=null},
aQ:function aQ(){},
fJ:function fJ(){},
fK:function fK(){},
hv:function hv(){},
hu:function hu(){},
dv:function dv(a,b){this.a=a
this.b=b},
hq:function hq(a){this.a=a},
bh:function bh(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iJ:function iJ(a){this.a=a},
iM:function iM(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
Z:function Z(a,b){this.a=a
this.$ti=b},
R:function R(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
av:function av(a,b){this.a=a
this.$ti=b},
aH:function aH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aG:function aG(a,b){this.a=a
this.$ti=b},
cO:function cO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cN:function cN(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
nQ:function nQ(a){this.a=a},
nR:function nR(a){this.a=a},
nS:function nS(a){this.a=a},
a8:function a8(){},
aV:function aV(){},
bz:function bz(){},
dd:function dd(){},
cM:function cM(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
f8:function f8(a){this.b=a},
hz:function hz(a,b,c){this.a=a
this.b=b
this.c=c},
hA:function hA(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
eY:function eY(a,b){this.a=a
this.c=b},
hO:function hO(a,b,c){this.a=a
this.b=b
this.c=c},
hP:function hP(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
yl(a){throw A.ak(A.qp(a),new Error())},
h(){throw A.ak(A.iK(""),new Error())},
i2(){throw A.ak(A.uF(""),new Error())},
e0(){throw A.ak(A.qp(""),new Error())},
pb(){var s=new A.jZ()
return s.b=s},
jZ:function jZ(){this.b=null},
w1(a){return a},
bA(a,b,c){},
H(a){var s,r,q
if(t.iy.b(a))return a
s=J.C(a)
r=A.eD(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.a.m(r,q,s.h(a,q))
return r},
uK(a,b,c){A.bA(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
uL(a){return new Float32Array(a)},
uM(a,b,c){A.bA(a,b,c)
c=B.b.a0(a.byteLength-b,4)
return new Float32Array(a,b,c)},
uN(a,b,c){A.bA(a,b,c)
c=B.b.a0(a.byteLength-b,8)
return new Float64Array(a,b,c)},
hf(a){return new Uint16Array(A.H(a))},
uO(a,b,c){A.bA(a,b,c)
if(c==null)c=B.b.a0(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
qu(a){return new Uint32Array(A.H(a))},
uP(a,b,c){A.bA(a,b,c)
if(c==null)c=B.b.a0(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
uQ(a){return new Uint8Array(a)},
eO(a){return new Uint8Array(A.H(a))},
qv(a,b,c){A.bA(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
ca(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.hY(b,a))},
po(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.xG(a,b,c))
if(b==null)return c
return b},
cp:function cp(){},
dF:function dF(){},
eK:function eK(){},
hU:function hU(a){this.a=a},
eE:function eE(){},
aI:function aI(){},
cq:function cq(){},
b9:function b9(){},
eF:function eF(){},
eG:function eG(){},
eH:function eH(){},
eI:function eI(){},
eJ:function eJ(){},
eL:function eL(){},
eM:function eM(){},
eN:function eN(){},
cQ:function cQ(){},
f9:function f9(){},
fa:function fa(){},
fb:function fb(){},
fc:function fc(){},
pa(a,b){var s=b.c
return s==null?b.c=A.fo(a,"cH",[b.x]):s},
qX(a){var s=a.w
if(s===6||s===7)return A.qX(a.x)
return s===11||s===12},
v2(a){return a.as},
ts(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aJ(a){return A.kG(v.typeUniverse,a,!1)},
y0(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cA(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cA(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cA(a1,s,a3,a4)
if(r===s)return a2
return A.re(a1,r,!0)
case 7:s=a2.x
r=A.cA(a1,s,a3,a4)
if(r===s)return a2
return A.rd(a1,r,!0)
case 8:q=a2.y
p=A.dW(a1,q,a3,a4)
if(p===q)return a2
return A.fo(a1,a2.x,p)
case 9:o=a2.x
n=A.cA(a1,o,a3,a4)
m=a2.y
l=A.dW(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.pj(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.dW(a1,j,a3,a4)
if(i===j)return a2
return A.rf(a1,k,i)
case 11:h=a2.x
g=A.cA(a1,h,a3,a4)
f=a2.y
e=A.xh(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.rc(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.dW(a1,d,a3,a4)
o=a2.x
n=A.cA(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.pk(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.fH("Attempted to substitute unexpected RTI kind "+a0))}},
dW(a,b,c,d){var s,r,q,p,o=b.length,n=A.kI(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cA(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
xi(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.kI(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cA(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
xh(a,b,c,d){var s,r=b.a,q=A.dW(a,r,c,d),p=b.b,o=A.dW(a,p,c,d),n=b.c,m=A.xi(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.hF()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
n2(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.xU(s)
return a.$S()}return null},
y_(a,b){var s
if(A.qX(b))if(a instanceof A.aQ){s=A.n2(a)
if(s!=null)return s}return A.af(a)},
af(a){if(a instanceof A.n)return A.f(a)
if(Array.isArray(a))return A.W(a)
return A.pr(J.cC(a))},
W(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
f(a){var s=a.$ti
return s!=null?s:A.pr(a)},
pr(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.wp(a,s)},
wp(a,b){var s=a instanceof A.aQ?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.vE(v.typeUniverse,s.name)
b.$ccache=r
return r},
xU(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.kG(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
xT(a){return A.cb(A.f(a))},
pG(a){var s=A.n2(a)
return A.cb(s==null?A.af(a):s)},
px(a){var s
if(a instanceof A.a8)return A.xK(a.$r,a.cd())
s=a instanceof A.aQ?A.n2(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.ub(a).a
if(Array.isArray(a))return A.W(a)
return A.af(a)},
cb(a){var s=a.r
return s==null?a.r=new A.hR(a):s},
xK(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.fq(v.typeUniverse,A.px(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.rh(v.typeUniverse,s,A.px(q[r]))}return A.fq(v.typeUniverse,s,a)},
bD(a){return A.cb(A.kG(v.typeUniverse,a,!1))},
wo(a){var s=this
s.b=A.xd(s)
return s.b(a)},
xd(a){var s,r,q,p,o
if(a===t.K)return A.wC
if(A.dq(a))return A.wH
s=a.w
if(s===6)return A.wh
if(s===1)return A.rH
if(s===7)return A.ww
r=A.xc(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dq)){a.f="$i"+q
if(q==="l")return A.wA
if(a===t.m)return A.wy
return A.wG}}else if(s===10){p=A.xD(a.x,a.y)
o=p==null?A.rH:p
return o==null?A.ft(o):o}return A.wf},
xc(a){if(a.w===8){if(a===t.S)return A.dl
if(a===t.V||a===t.q)return A.wB
if(a===t.N)return A.wF
if(a===t.y)return A.m0}return null},
wn(a){var s=this,r=A.we
if(A.dq(s))r=A.vO
else if(s===t.K)r=A.ft
else if(A.e_(s)){r=A.wg
if(s===t.I)r=A.vM
else if(s===t.jv)r=A.fu
else if(s===t.fU)r=A.rl
else if(s===t.n)r=A.pn
else if(s===t.jX)r=A.rm
else if(s===t.mU)r=A.vN}else if(s===t.S)r=A.k
else if(s===t.N)r=A.ay
else if(s===t.y)r=A.pm
else if(s===t.q)r=A.ap
else if(s===t.V)r=A.a9
else if(s===t.m)r=A.cz
s.a=r
return s.a(a)},
wf(a){var s=this
if(a==null)return A.e_(s)
return A.tk(v.typeUniverse,A.y_(a,s),s)},
wh(a){if(a==null)return!0
return this.x.b(a)},
wG(a){var s,r=this
if(a==null)return A.e_(r)
s=r.f
if(a instanceof A.n)return!!a[s]
return!!J.cC(a)[s]},
wA(a){var s,r=this
if(a==null)return A.e_(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.n)return!!a[s]
return!!J.cC(a)[s]},
wy(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.n)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
rG(a){if(typeof a=="object"){if(a instanceof A.n)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
we(a){var s=this
if(a==null){if(A.e_(s))return a}else if(s.b(a))return a
throw A.ak(A.ru(a,s),new Error())},
wg(a){var s=this
if(a==null||s.b(a))return a
throw A.ak(A.ru(a,s),new Error())},
ru(a,b){return new A.dU("TypeError: "+A.r3(a,A.aW(b,null)))},
pA(a,b,c,d){if(A.tk(v.typeUniverse,a,b))return a
throw A.ak(A.vw("The type argument '"+A.aW(a,null)+"' is not a subtype of the type variable bound '"+A.aW(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
r3(a,b){return A.ir(a)+": type '"+A.aW(A.px(a),null)+"' is not a subtype of type '"+b+"'"},
vw(a){return new A.dU("TypeError: "+a)},
bl(a,b){return new A.dU("TypeError: "+A.r3(a,b))},
ww(a){var s=this
return s.x.b(a)||A.pa(v.typeUniverse,s).b(a)},
wC(a){return a!=null},
ft(a){if(a!=null)return a
throw A.ak(A.bl(a,"Object"),new Error())},
wH(a){return!0},
vO(a){return a},
rH(a){return!1},
m0(a){return!0===a||!1===a},
pm(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ak(A.bl(a,"bool"),new Error())},
rl(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ak(A.bl(a,"bool?"),new Error())},
a9(a){if(typeof a=="number")return a
throw A.ak(A.bl(a,"double"),new Error())},
rm(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ak(A.bl(a,"double?"),new Error())},
dl(a){return typeof a=="number"&&Math.floor(a)===a},
k(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ak(A.bl(a,"int"),new Error())},
vM(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ak(A.bl(a,"int?"),new Error())},
wB(a){return typeof a=="number"},
ap(a){if(typeof a=="number")return a
throw A.ak(A.bl(a,"num"),new Error())},
pn(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ak(A.bl(a,"num?"),new Error())},
wF(a){return typeof a=="string"},
ay(a){if(typeof a=="string")return a
throw A.ak(A.bl(a,"String"),new Error())},
fu(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ak(A.bl(a,"String?"),new Error())},
cz(a){if(A.rG(a))return a
throw A.ak(A.bl(a,"JSObject"),new Error())},
vN(a){if(a==null)return a
if(A.rG(a))return a
throw A.ak(A.bl(a,"JSObject?"),new Error())},
rT(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aW(a[q],b)
return s},
x1(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.rT(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aW(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ry(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aW(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aW(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aW(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aW(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aW(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aW(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aW(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aW(a.x,b)+">"
if(l===8){p=A.xl(a.x)
o=a.y
return o.length>0?p+("<"+A.rT(o,b)+">"):p}if(l===10)return A.x1(a,b)
if(l===11)return A.ry(a,b,null)
if(l===12)return A.ry(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
xl(a){var s=A.tA(a)
if(s!=null)return s
return"minified:"+a},
vF(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
vE(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.kG(a,b,!1)
else if(typeof m=="number"){s=m
r=A.fp(a,5,"#")
q=A.kI(s)
for(p=0;p<s;++p)q[p]=r
o=A.fo(a,b,q)
n[b]=o
return o}else return m},
vD(a,b){return A.ri(a.tR,b)},
vC(a,b){return A.ri(a.eT,b)},
kG(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.rg(a,null,b,!1)
r.set(b,s)
return s},
fq(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.rg(a,b,c,!0)
q.set(c,r)
return r},
rh(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.pj(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
rg(a,b,c,d){return A.vp(A.vj(a,b,c,d))},
cy(a,b){b.a=A.wn
b.b=A.wo
return b},
fp(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bv(null,null)
s.w=b
s.as=c
r=A.cy(a,s)
a.eC.set(c,r)
return r},
re(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.vA(a,b,r,c)
a.eC.set(r,s)
return s},
vA(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dq(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.e_(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bv(null,null)
q.w=6
q.x=b
q.as=c
return A.cy(a,q)},
rd(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.vy(a,b,r,c)
a.eC.set(r,s)
return s},
vy(a,b,c,d){var s,r
if(d){s=b.w
if(A.dq(b)||b===t.K)return b
else if(s===1)return A.fo(a,"cH",[b])
else if(b===t.P||b===t.T)return t.cX}r=new A.bv(null,null)
r.w=7
r.x=b
r.as=c
return A.cy(a,r)},
vB(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bv(null,null)
s.w=13
s.x=b
s.as=q
r=A.cy(a,s)
a.eC.set(q,r)
return r},
fn(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
vx(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
fo(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.fn(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bv(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cy(a,r)
a.eC.set(p,q)
return q},
pj(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.fn(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bv(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cy(a,o)
a.eC.set(q,n)
return n},
rf(a,b,c){var s,r,q="+"+(b+"("+A.fn(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bv(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cy(a,s)
a.eC.set(q,r)
return r},
rc(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.fn(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.fn(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.vx(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bv(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cy(a,p)
a.eC.set(r,o)
return o},
pk(a,b,c,d){var s,r=b.as+("<"+A.fn(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.vz(a,b,c,r,d)
a.eC.set(r,s)
return s},
vz(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.kI(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cA(a,b,r,0)
m=A.dW(a,c,r,0)
return A.pk(a,n,m,c!==m)}}l=new A.bv(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cy(a,l)},
vj(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
vp(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.vl(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.r6(a,r,l,k,!1)
else if(q===46)r=A.r6(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dc(a.u,a.e,k.pop()))
break
case 94:k.push(A.vB(a.u,k.pop()))
break
case 35:k.push(A.fp(a.u,5,"#"))
break
case 64:k.push(A.fp(a.u,2,"@"))
break
case 126:k.push(A.fp(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.vn(a,k)
break
case 38:A.vm(a,k)
break
case 63:p=a.u
k.push(A.re(p,A.dc(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.rd(p,A.dc(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.vk(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.r7(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.vq(a.u,a.e,o)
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
return A.dc(a.u,a.e,m)},
vl(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
r6(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.vF(s,o.x)[p]
if(n==null)A.r('No "'+p+'" in "'+A.v2(o)+'"')
d.push(A.fq(s,o,n))}else d.push(p)
return m},
vn(a,b){var s,r=a.u,q=A.r5(a,b),p=b.pop()
if(typeof p=="string")b.push(A.fo(r,p,q))
else{s=A.dc(r,a.e,p)
switch(s.w){case 11:b.push(A.pk(r,s,q,a.n))
break
default:b.push(A.pj(r,s,q))
break}}},
vk(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.r5(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dc(p,a.e,o)
q=new A.hF()
q.a=s
q.b=n
q.c=m
b.push(A.rc(p,r,q))
return
case-4:b.push(A.rf(p,b.pop(),s))
return
default:throw A.e(A.fH("Unexpected state under `()`: "+A.N(o)))}},
vm(a,b){var s=b.pop()
if(0===s){b.push(A.fp(a.u,1,"0&"))
return}if(1===s){b.push(A.fp(a.u,4,"1&"))
return}throw A.e(A.fH("Unexpected extended operation "+A.N(s)))},
r5(a,b){var s=b.splice(a.p)
A.r7(a.u,a.e,s)
a.p=b.pop()
return s},
dc(a,b,c){if(typeof c=="string")return A.fo(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.vo(a,b,c)}else return c},
r7(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dc(a,b,c[s])},
vq(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dc(a,b,c[s])},
vo(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.fH("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.fH("Bad index "+c+" for "+b.v(0)))},
tk(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.at(a,b,null,c,null)
r.set(c,s)}return s},
at(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dq(d))return!0
s=b.w
if(s===4)return!0
if(A.dq(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.at(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.at(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.at(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.at(a,b.x,c,d,e))return!1
return A.at(a,A.pa(a,b),c,d,e)}if(s===6)return A.at(a,p,c,d,e)&&A.at(a,b.x,c,d,e)
if(q===7){if(A.at(a,b,c,d.x,e))return!0
return A.at(a,b,c,A.pa(a,d),e)}if(q===6)return A.at(a,b,c,p,e)||A.at(a,b,c,d.x,e)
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
if(!A.at(a,j,c,i,e)||!A.at(a,i,e,j,c))return!1}return A.rF(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.rF(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.wx(a,b,c,d,e)}if(o&&q===10)return A.wD(a,b,c,d,e)
return!1},
rF(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.at(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.at(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.at(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.at(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.at(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
wx(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.fq(a,b,r[o])
return A.rk(a,p,null,c,d.y,e)}return A.rk(a,b.y,null,c,d.y,e)},
rk(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.at(a,b[s],d,e[s],f))return!1
return!0},
wD(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.at(a,r[s],c,q[s],e))return!1
return!0},
e_(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.dq(a))if(s!==6)r=s===7&&A.e_(a.x)
return r},
dq(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
ri(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
kI(a){return a>0?new Array(a):v.typeUniverse.sEA},
bv:function bv(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
hF:function hF(){this.c=this.b=this.a=null},
hR:function hR(a){this.a=a},
hE:function hE(){},
dU:function dU(a){this.a=a},
va(){var s,r,q
if(self.scheduleImmediate!=null)return A.xu()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.dY(new A.jV(s),1)).observe(r,{childList:true})
return new A.jU(s,r,q)}else if(self.setImmediate!=null)return A.xv()
return A.xw()},
vb(a){self.scheduleImmediate(A.dY(new A.jW(t.M.a(a)),0))},
vc(a){self.setImmediate(A.dY(new A.jX(t.M.a(a)),0))},
vd(a){A.r_(B.bh,t.M.a(a))},
r_(a,b){var s=B.b.a0(a.a,1000)
return A.vv(s<0?0:s,b)},
vv(a,b){var s=new A.kE()
s.fC(a,b)
return s},
wS(a){return new A.hB(new A.ax($.ag,a.i("ax<0>")),a.i("hB<0>"))},
vS(a,b){a.$2(0,null)
b.b=!0
return b.a},
vP(a,b){A.vT(a,b)},
vR(a,b){b.dr(a)},
vQ(a,b){b.ds(A.aE(a),A.dp(a))},
vT(a,b){var s,r,q=new A.lc(b),p=new A.ld(b)
if(a instanceof A.ax)a.eE(q,p,t.z)
else{s=t.z
if(a instanceof A.ax)a.fd(q,p,s)
else{r=new A.ax($.ag,t.e)
r.a=8
r.c=a
r.eE(q,p,s)}}},
xr(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.ag
return r.er(r,t.lD.a(new A.mX(s)),t.o,t.S,t.z)},
rb(a,b,c){return 0},
id(a){var s
if(t.Q.b(a)){s=a.gbJ()
if(s!=null)return s}return B.a4},
wq(a,b){var s=$.ag
if(s===B.D)return null
s.h3(s,a,b)
return null},
wr(a,b){if($.ag!==B.D)A.wq(a,b)
if(b==null)if(t.Q.b(a)){b=a.gbJ()
if(b==null){A.qT(a,B.a4)
b=B.a4}}else b=B.a4
else if(t.Q.b(a))A.qT(a,b)
return new A.be(a,b)},
pc(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.e;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.v5()
b.cS(new A.be(new A.bp(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.ep(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.cf()
b.ca(n.a)
A.dO(b,p)
return}b.a^=2
o=b.b
o.bS(o,new A.k5(n,b))},
dO(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.d2(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.dO(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.ag
if(h!==i)$.ag=i
else h=null
d=d.c
if((d&15)===8)new A.k9(q,e,n).$0()
else if(o){if((d&1)!==0)new A.k8(q,j).$0()}else if((d&2)!==0)new A.k7(e,q).$0()
if(h!=null)$.ag=h
d=q.c
if(d instanceof A.ax){p=q.a.$ti
p=p.i("cH<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.cg(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.pc(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.cg(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
x2(a,b){var s=t.ng
if(s.b(a))return b.er(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.eu(b,s.a(a),t.z,t.K)
throw A.e(A.cE(a,"onError",u.c))},
wV(){var s,r
for(s=$.dV;s!=null;s=$.dV){$.fx=null
r=s.b
$.dV=r
if(r==null)$.fw=null
s.a.$0()}},
xf(){$.ps=!0
try{A.wV()}finally{$.fx=null
$.ps=!1
if($.dV!=null)$.pQ().$1(A.t3())}},
rU(a){var s=new A.hC(a),r=$.fw
if(r==null){$.dV=$.fw=s
if(!$.ps)$.pQ().$1(A.t3())}else $.fw=r.b=s},
x9(a){var s,r,q,p=$.dV
if(p==null){A.rU(a)
$.fx=$.fw
return}s=new A.hC(a)
r=$.fx
if(r==null){s.b=p
$.dV=$.fx=s}else{q=r.b
s.b=q
$.fx=r.b=s
if(q==null)$.fw=s}},
yC(a,b){A.hX(a,"stream",t.K)
return new A.hN(b.i("hN<0>"))},
v8(a,b){var s=$.ag
if(s===B.D)return s.e8(s,a,t.M.a(b))
return s.e8(s,a,t.M.a(s.hT(b)))},
x6(a,b){A.x9(new A.mv(a,b))},
x7(a,b){if(B.D!==a)b=a.eX(b,t.o)
A.rU(b)},
jV:function jV(a){this.a=a},
jU:function jU(a,b,c){this.a=a
this.b=b
this.c=c},
jW:function jW(a){this.a=a},
jX:function jX(a){this.a=a},
kE:function kE(){this.b=null},
kF:function kF(a,b){this.a=a
this.b=b},
hB:function hB(a,b){this.a=a
this.b=!1
this.$ti=b},
lc:function lc(a){this.a=a},
ld:function ld(a){this.a=a},
mX:function mX(a){this.a=a},
dk:function dk(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
cx:function cx(a,b){this.a=a
this.$ti=b},
be:function be(a,b){this.a=a
this.b=b},
hD:function hD(){},
f1:function f1(a,b){this.a=a
this.$ti=b},
d9:function d9(a,b,c,d,e){var _=this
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
k2:function k2(a,b){this.a=a
this.b=b},
k6:function k6(a,b){this.a=a
this.b=b},
k5:function k5(a,b){this.a=a
this.b=b},
k4:function k4(a,b){this.a=a
this.b=b},
k3:function k3(a,b){this.a=a
this.b=b},
k9:function k9(a,b,c){this.a=a
this.b=b
this.c=c},
ka:function ka(a,b){this.a=a
this.b=b},
kb:function kb(a){this.a=a},
k8:function k8(a,b){this.a=a
this.b=b},
k7:function k7(a,b){this.a=a
this.b=b},
hC:function hC(a){this.a=a
this.b=null},
hN:function hN(a){this.$ti=a},
jE:function jE(){},
jG:function jG(a,b,c){this.a=a
this.b=b
this.c=c},
jF:function jF(a,b){this.a=a
this.b=b},
mv:function mv(a,b){this.a=a
this.b=b},
pd(a,b){var s=a[b]
return s===a?null:s},
pf(a,b,c){if(c==null)a[b]=a
else a[b]=c},
pe(){var s=Object.create(null)
A.pf(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
eC(a,b){return new A.bh(a.i("@<0>").K(b).i("bh<1,2>"))},
am(a,b,c){return b.i("@<0>").K(c).i("p4<1,2>").a(A.tb(a,new A.bh(b.i("@<0>").K(c).i("bh<1,2>"))))},
F(a,b){return new A.bh(a.i("@<0>").K(b).i("bh<1,2>"))},
iN(a){return new A.bk(a.i("bk<0>"))},
a2(a){return new A.bk(a.i("bk<0>"))},
qr(a,b){return b.i("qq<0>").a(A.xM(a,new A.bk(b.i("bk<0>"))))},
ph(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aU(a,b,c){var s=new A.c9(a,b,c.i("c9<0>"))
s.c=a.e
return s},
ql(a,b){var s=J.z(a.a)
if(new A.bx(s,a.b,a.$ti.i("bx<1>")).l())return s.gn()
return null},
iE(a,b){if(a.length===0)return null
return B.a.gP(a)},
qk(a,b,c){var s
A.aw(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
co(a,b,c){var s=A.eC(b,c)
s.G(0,a)
return s},
qs(a,b){var s,r,q=A.iN(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.J)(a),++r)q.p(0,b.a(a[r]))
return q},
b8(a,b){var s=A.iN(b)
s.G(0,a)
return s},
uG(a,b){var s=t.bP
return J.oT(s.a(a),s.a(b))},
p5(a){var s,r
if(A.pI(a))return"{...}"
s=new A.bJ("")
try{r={}
B.a.p($.bd,a)
s.a+="{"
r.a=!0
a.a6(0,new A.iQ(r,s))
s.a+="}"}finally{if(0>=$.bd.length)return A.a($.bd,-1)
$.bd.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
uJ(a,b,c){var s,r,q,p,o,n=b.a,m=new A.R(n,n.r,n.e,b.$ti.i("R<1>"))
n=A.W(c)
s=new J.cF(c,c.length,n.i("cF<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.e(A.aP("Iterables do not have same length.",null))},
dP:function dP(){},
kh:function kh(a){this.a=a},
kg:function kg(a){this.a=a},
dQ:function dQ(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
da:function da(a,b){this.a=a
this.$ti=b},
f5:function f5(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bk:function bk(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hG:function hG(a){this.a=a
this.c=this.b=null},
c9:function c9(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
G:function G(){},
L:function L(){},
iO:function iO(a){this.a=a},
iP:function iP(a){this.a=a},
iQ:function iQ(a,b){this.a=a
this.b=b},
f6:function f6(a,b){this.a=a
this.$ti=b},
f7:function f7(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
c_:function c_(){},
fl:function fl(){},
hT:function hT(){},
hS:function hS(){},
fI:function fI(){},
e9:function e9(){},
aq:function aq(){},
fP:function fP(){},
iw:function iw(){},
fU:function fU(){},
hb:function hb(){},
hd:function hd(){},
hc:function hc(a){this.a=a},
hy:function hy(){},
kH:function kH(a){this.b=0
this.c=a},
bm(a,b){var s=A.eS(a,b)
if(s!=null)return s
throw A.e(A.iu(a,null,null))},
xH(a){var s=A.j5(a)
if(s!=null)return s
throw A.e(A.iu("Invalid double",a,null))},
uu(a,b){a=A.ak(a,new Error())
if(a==null)a=A.ft(a)
a.stack=b.v(0)
throw a},
eD(a,b,c,d){var s,r=c?J.iG(a,d):J.qm(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
uH(a,b,c){var s,r,q=A.b([],c.i("w<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.J)(a),++r)B.a.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
uI(a,b,c){var s
if(b)s=A.q(a,c)
else{s=A.q(a,c)
s.$flags=1
s=s}return s},
q(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("w<0>"))
s=A.b([],b.i("w<0>"))
for(r=J.z(a);r.l();)B.a.p(s,r.gn())
return s},
d6(a,b,c){var s,r,q,p,o
A.aw(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.e(A.as(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.qS(b>0||c<o?p.slice(b,c):p)}if(t.ho.b(a))return A.v7(a,b,c)
if(r)a=J.ue(a,c)
if(b>0)a=J.dt(a,b)
s=A.q(a,t.S)
return A.qS(s)},
v7(a,b,c){var s=a.length
if(b>=s)return""
return A.uY(a,b,c==null||c>s?s:c)},
ao(a){return new A.cM(a,A.qo(a,!1,!0,!1,!1,""))},
qZ(a,b,c){var s=J.z(b)
if(!s.l())return a
if(c.length===0){do a+=A.N(s.gn())
while(s.l())}else{a+=A.N(s.gn())
while(s.l())a=a+c+A.N(s.gn())}return a},
v5(){return A.dp(new Error())},
qe(a,b){var s="microsecond"
if(b>999)throw A.e(A.as(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.e(A.as(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.e(A.cE(b,s,"Time including microseconds is outside valid range"))
return a},
uq(a,b,c,d,e,f){var s=A.qU(a,b,c,d,e,f,0,0,!1)
return new A.b4(s==null?new A.fO(a,b,c,d,e,f,0,0).$0():s,0,!1)},
ur(a,b,c,d,e,f){var s=A.qU(a,b,c,d,e,f,0,0,!0)
return new A.b4(s==null?new A.fO(a,b,c,d,e,f,0,0).$0():s,0,!0)},
qd(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
us(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
io(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bL(a){if(a>=10)return""+a
return"0"+a},
ir(a){if(typeof a=="number"||A.m0(a)||a==null)return J.cd(a)
if(typeof a=="string")return JSON.stringify(a)
return A.qR(a)},
uv(a,b){A.hX(a,"error",t.K)
A.hX(b,"stackTrace",t.l)
A.uu(a,b)},
fH(a){return new A.fG(a)},
aP(a,b){return new A.bp(!1,null,b,a)},
cE(a,b,c){return new A.bp(!0,a,b,c)},
e4(a,b,c){return a},
v_(a){var s=null
return new A.bY(s,s,!1,s,s,a)},
ja(a,b){return new A.bY(null,null,!0,a,b,"Value not in range")},
as(a,b,c,d,e){return new A.bY(b,c,!0,a,d,"Invalid value")},
v0(a,b,c,d){if(a<b||a>c)throw A.e(A.as(a,b,c,d,null))
return a},
bZ(a,b,c){if(0>a||a>c)throw A.e(A.as(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.as(b,a,c,"end",null))
return b}return c},
aw(a,b){if(a<0)throw A.e(A.as(a,0,null,b,null))
return a},
h2(a,b,c,d,e){return new A.h1(b,!0,a,e,"Index out of range")},
aC(a){return new A.f_(a)},
r1(a){return new A.hw(a)},
S(a){return new A.d5(a)},
a5(a){return new A.fM(a)},
iu(a,b,c){return new A.bQ(a,b,c)},
cK(a,b){if(a<=0)return new A.bN(b.i("bN<0>"))
if(!b.i("0(c)").b(A.t4()))throw A.e(A.aP("Generator must be supplied or element type must allow integers","generator"))
return new A.f4(a,A.t4(),b.i("f4<0>"))},
uz(a,b,c){var s,r
if(A.pI(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.p($.bd,a)
try{A.wI(a,s)}finally{if(0>=$.bd.length)return A.a($.bd,-1)
$.bd.pop()}r=A.qZ(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
p1(a,b,c){var s,r
if(A.pI(a))return b+"..."+c
s=new A.bJ(b)
B.a.p($.bd,a)
try{r=s
r.a=A.qZ(r.a,a,", ")}finally{if(0>=$.bd.length)return A.a($.bd,-1)
$.bd.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
ve(a){return A.k(a)},
wI(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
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
qt(a,b,c,d,e){return new A.bE(a,b.i("@<0>").K(c).K(d).K(e).i("bE<1,2,3,4>"))},
hg(a,b,c,d){var s
if(B.x===c){s=J.b2(a)
b=J.b2(b)
return A.jh(A.c3(A.c3($.i4(),s),b))}if(B.x===d){s=J.b2(a)
b=J.b2(b)
c=J.b2(c)
return A.jh(A.c3(A.c3(A.c3($.i4(),s),b),c))}s=J.b2(a)
b=J.b2(b)
c=J.b2(c)
d=J.b2(d)
d=A.jh(A.c3(A.c3(A.c3(A.c3($.i4(),s),b),c),d))
return d},
A(a){var s,r,q=$.i4()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.J)(a),++r)q=A.c3(q,J.b2(a[r]))
return A.jh(q)},
ro(a,b){return 65536+((a&1023)<<10)+(b&1023)},
fO:function fO(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
b4:function b4(a,b,c){this.a=a
this.b=b
this.c=c},
cg:function cg(a){this.a=a},
k0:function k0(){},
aa:function aa(){},
fG:function fG(a){this.a=a},
c5:function c5(){},
bp:function bp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bY:function bY(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
h1:function h1(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
f_:function f_(a){this.a=a},
hw:function hw(a){this.a=a},
d5:function d5(a){this.a=a},
fM:function fM(a){this.a=a},
hh:function hh(){},
eX:function eX(){},
k1:function k1(a){this.a=a},
bQ:function bQ(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
f4:function f4(a,b,c){this.a=a
this.b=b
this.$ti=c},
V:function V(a,b,c){this.a=a
this.b=b
this.$ti=c},
ar:function ar(){},
n:function n(){},
hQ:function hQ(){},
jg:function jg(){this.b=this.a=0},
d4:function d4(a){this.a=a},
hp:function hp(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bJ:function bJ(a){this.a=a},
iS:function iS(a){this.a=a},
vV(a,b,c){t.Z.a(a)
if(A.k(c)>=1)return a.$1(b)
return a.$0()},
vW(a,b,c,d,e){t.Z.a(a)
A.k(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
vX(a,b,c,d,e,f){t.Z.a(a)
A.k(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
rN(a){return a==null||A.m0(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
pJ(a){if(A.rN(a))return a
return new A.o6(new A.dQ(t.mp)).$1(a)},
tv(a,b){var s=new A.ax($.ag,b.i("ax<0>")),r=new A.f1(s,b.i("f1<0>"))
a.then(A.dY(new A.oh(r,b),1),A.dY(new A.oi(r),1))
return s},
rM(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
t6(a){if(A.rM(a))return a
return new A.nb(new A.dQ(t.mp)).$1(a)},
o6:function o6(a){this.a=a},
oh:function oh(a,b){this.a=a
this.b=b},
oi:function oi(a){this.a=a},
nb:function nb(a){this.a=a},
to(a,b,c){A.pA(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
tn(a,b,c){A.pA(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
kk:function kk(a){this.a=a},
ui(a,b,c){return J.pZ(a,b,c)},
a_(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bZ(b,c,B.b.cQ(a.byteLength,s))
return J.bo(B.e.gH(a),a.byteOffset+b*s,(c-b)*s)},
v9(a,b,c){return J.oS(a,b,c)},
fQ:function fQ(){},
p0(a,b){var s=new A.ix()
s.fv(a,b)
return s},
ix:function ix(){this.a=$
this.b=0
this.c=2147483647},
jB:function jB(){},
yp(a){return B.e5},
kZ:function kZ(a){this.a=a},
l_:function l_(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jD:function jD(){},
l0:function l0(a){this.a=a},
ut(a,b,c,d,e,f){var s=A.pg(),r=A.pg(),q=A.pg(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.ip(a,e,s,r,q,p,o,n)
s.hi(d,b,c,f)
s.fZ(B.a1)
return s},
qf(a,b,c,d){var s,r=b*2,q=a.length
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
pg(){return new A.kj()},
vg(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.vh(n,m)
a.$flags&2&&A.i(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
vh(a,b){var s,r=0
do{s=A.aZ(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.aZ(r,1)},
r4(a){var s,r
if(a<256){s=$.pR()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.pR()
r=256+A.aZ(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
pi(a,b,c,d,e){return new A.kD(a,b,c,d,e)},
aZ(a,b){if(a>=0)return B.b.bI(a,b)
else return B.b.bI(a,b)+B.b.bo(2,(~b>>>0)+65536&65535)},
dN:function dN(a,b){this.a=a
this.b=b},
ip:function ip(a,b,c,d,e,f,g,h){var _=this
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
_.aA=_.az=_.bY=_.cr=_.bD=_.aU=_.cq=_.y2=_.y1=_.xr=$},
bj:function bj(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kj:function kj(){this.c=this.b=this.a=$},
kD:function kD(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iz:function iz(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
jA:function jA(){},
jC:function jC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
xF(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b<0)throw A.e(A.cE(b,"maxOutputSize","is negative"))
s=new A.he(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.e(A.oX(p+b+" bytes allowed"))
throw q}if(s.e)throw A.e(A.oX(p+b+" bytes allowed"))
return r},
he:function he(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
ic(a){return new A.du(a,null,null)},
oX(a){return new A.fF(a,null,null)},
du:function du(a,b,c){this.a=a
this.b=b
this.c=c},
fE:function fE(){},
fF:function fF(a,b,c){this.a=a
this.b=b
this.c=c},
e6:function e6(a,b){this.a=a
this.b=b},
xV(a,b,c,d){var s,r,q,p=!1,o=new A.k_($.pl)
$.pl=o
try{if(d.$0())return!0
if(p){r=A.ic("Invalid "+a+" data")
throw A.e(r)}return!1}catch(q){s=A.aE(q)
r=s
if(!(r instanceof A.du||r instanceof A.fE||r instanceof A.bQ||t.f7.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.fF
if(r)throw q
if(s instanceof A.fE)return!1
if(s instanceof A.du){if(p)throw q
return!1}if(p){r=A.ic("Invalid "+a+" data: "+A.N(s))
throw A.e(r)}return!1}finally{$.pl=o.a}},
k_:function k_(a){this.a=a},
iA(a,b,c,d){var s,r,q,p,o=new A.h3(b)
if(d==null)d=0
A.aw(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.H(a))
p=J.bo(B.e.gH(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
h3:function h3(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
h4:function h4(){},
iY(a,b){var s=b==null?32768:b
return new A.cs(new Uint8Array(s),a)},
cs:function cs(a,b){this.b=0
this.c=a
this.a=b},
cR:function cR(){},
wj(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.d6(l,0,null)},
b5:function b5(a){this.a=a},
en:function en(){this.a=null},
cI:function cI(){},
fT:function fT(){},
hH:function hH(){},
hJ:function hJ(){},
hI:function hI(a,b,c,d,e,f,g,h){var _=this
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
hK:function hK(){},
hL:function hL(){},
hM:function hM(){},
hr:function hr(a,b,c,d,e,f,g,h,i){var _=this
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
hs:function hs(a,b,c,d,e,f,g,h,i){var _=this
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
a4:function a4(a){this.a=-1
this.b=a},
bF:function bF(a,b){this.a=a
this.b=b},
ea:function ea(a){this.a=a},
eb:function eb(a){this.a=a},
ec:function ec(a){this.a=a},
ed:function ed(a){this.a=a},
ee:function ee(a){this.a=a},
ef:function ef(a){this.a=a},
eg:function eg(a,b){this.a=a
this.b=b},
eh:function eh(a){this.a=a},
ei:function ei(a,b){this.a=a
this.b=b},
ej:function ej(a){this.a=a},
ek:function ek(a,b){this.a=a
this.b=b},
el:function el(a){this.a=a},
em:function em(a){this.a=a},
fN:function fN(a){this.a=a},
dZ(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cp.h(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*85
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42+B.b.B(A.k(a),1)
case 7:return a*10922+B.b.B(A.k(a),1)
case 8:return a*715827882+B.b.B(A.k(a),1)
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.B(A.k(a),2)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8+B.b.B(A.k(a),1)
case 7:return a*2184+B.b.B(A.k(a),1)
case 8:return a*143165576+B.b.B(A.k(a),1)
case 9:case 10:case 11:return a/15}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.B(A.k(a),6)
case 2:return B.b.B(A.k(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.b.B(A.k(a),1)
case 7:return a*128+B.b.B(A.k(a),1)
case 8:return a*8421504+B.b.B(A.k(a),1)
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.B(A.k(a),14)
case 2:return B.b.B(A.k(a),12)
case 3:return B.b.B(A.k(a),8)
case 4:return a
case 5:return a*65537
case 6:return B.b.B(A.k(a),9)
case 7:return B.b.B(A.k(a),1)
case 8:return a*32768+B.b.B(A.k(a),1)
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.B(A.k(a),30)
case 2:return B.b.B(A.k(a),28)
case 3:return B.b.B(A.k(a),24)
case 4:return B.b.B(A.k(a),16)
case 5:return a
case 6:return B.b.B(A.k(a),25)
case 7:return B.b.B(A.k(a),17)
case 8:return B.b.B(A.k(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.B(A.k(a),5)
case 2:return a<=0?0:B.b.B(A.k(a),3)
case 3:return a<=0?0:a*2+B.b.B(A.k(a),6)
case 4:return a<=0?0:a*516+B.b.B(A.k(a),5)
case 5:return a<=0?0:a*33818640+B.b.B(A.k(a),3)
case 6:return a
case 7:return a<0?a*256:a*258+B.b.B(A.k(a),6)
case 8:return a<0?a*16777216:a*16909320+B.b.B(A.k(a),4)
case 9:case 10:case 11:return a<0?a/128:a/127}break
case 7:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.B(A.k(a),13)
case 2:return a<=0?0:B.b.B(A.k(a),11)
case 3:return a<=0?0:B.b.B(A.k(a),7)
case 4:return a<=0?0:a*2+B.b.B(A.k(a),14)
case 5:return a<=0?0:a*131076+B.b.B(A.k(a),13)
case 6:return B.b.B(A.k(a),8)
case 7:return a
case 8:return a<0?a*65536:a*65538+B.b.B(A.k(a),14)
case 9:case 10:case 11:return a<0?a/32768:a/32767}break
case 8:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.B(A.k(a),29)
case 2:return a<=0?0:B.b.B(A.k(a),27)
case 3:return a<=0?0:B.b.B(A.k(a),23)
case 4:return a<=0?0:B.b.B(A.k(a),15)
case 5:return a<=0?0:a*2+B.b.B(A.k(a),30)
case 6:return B.b.B(A.k(a),24)
case 7:return B.b.B(A.k(a),16)
case 8:return a
case 9:case 10:case 11:return a<0?a/2147483648:a/2147483647}break
case 9:case 10:case 11:switch(c.a){case 0:return a<=0?0:1
case 1:return B.c.A(B.c.V(a,0,1)*3)
case 2:return B.c.A(B.c.V(a,0,1)*15)
case 3:return B.c.A(B.c.V(a,0,1)*255)
case 4:return B.c.A(B.c.V(a,0,1)*65535)
case 5:return B.c.A(B.c.V(a,0,1)*4294967295)
case 6:return B.c.A(a<0?B.c.V(a,-1,1)*128:B.c.V(a,-1,1)*127)
case 7:return B.c.A(a<0?B.c.V(a,-1,1)*32768:B.c.V(a,-1,1)*32767)
case 8:return B.c.A(a<0?B.c.V(a,-1,1)*2147483648:B.c.V(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
aL:function aL(a,b){this.a=a
this.b=b},
fR:function fR(a){this.b=null
this.a=a},
j(a,b,c){return new A.fS(a,b)},
fS:function fS(a,b){this.a=a
this.b=b},
bS:function bS(a){this.a=a},
ci:function ci(a,b){this.a=a
this.b=b},
qh(a){var s=new Uint32Array(1)
s[0]=a
return new A.cj(s)},
ck:function ck(a,b){this.a=a
this.b=b},
dA:function dA(){},
cj:function cj(a){this.a=a},
iq:function iq(){},
uE(a,b){return a>0?a:a+B.b.Y(1,b)-1},
h9:function h9(a,b){this.a=a
this.b=b},
iI:function iI(a,b,c,d,e,f,g){var _=this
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
ki:function ki(a,b){this.a=a
this.b=b},
iv:function iv(a,b){this.a=a
this.b=b},
et:function et(){var _=this
_.e=_.c=_.a=null
_.x=$},
aM:function aM(){},
fV:function fV(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fW:function fW(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fX:function fX(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fY:function fY(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
fZ:function fZ(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
h_:function h_(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eu:function eu(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
ev:function ev(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
ew:function ew(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
h0:function h0(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
ex:function ex(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
ey:function ey(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
qx(a){return new A.cT(-1,0,-a.c,a)},
cT:function cT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qy(a){return new A.cU(-1,0,-a.c,a)},
cU:function cU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qz(a){return new A.cV(-1,0,-a.c,a)},
cV:function cV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qA(a){return new A.cW(-1,0,-a.c,a)},
cW:function cW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qB(a){return new A.cX(-1,0,-a.c,a)},
cX:function cX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qC(a){return new A.cY(-1,0,-a.c,a)},
cY:function cY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qD(a){return new A.cZ(-1,0,0,-1,0,a)},
cZ:function cZ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
qE(a){return new A.d_(-1,0,-a.c,a)},
d_:function d_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qF(a){return new A.d0(-1,0,0,-2,0,a)},
d0:function d0(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
qG(a){return new A.d1(-1,0,-a.c,a)},
d1:function d1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qH(a){return new A.d2(-1,0,0,-(a.c<<2>>>0),a)},
d2:function d2(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
qI(a){return new A.d3(-1,0,-a.c,a)},
d3:function d3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dK:function dK(){},
qi(a){return new A.iy(a)},
iy:function iy(a){this.a=a},
qw(a){return new A.iX(a,new Uint8Array(8192))},
iX:function iX(a,b){this.a=0
this.b=a
this.c=b},
M:function M(a,b){this.a=a
this.b=b},
ce(a,b){var s,r,q,p,o=a.length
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
i9(a,b,c){var s,r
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
oW(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.e(A.cE(l,"key length",null))
s=new A.i8()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.ce(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.b.a8(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.c8()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.b.a8(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
q7(a){return(a<<1^B.b.B(a,7)*283)&255},
uf(a,b){return(B.b.bp(a,b)|B.b.Y(a,32-b))>>>0},
e3:function e3(a){this.a=a},
ib:function ib(a){this.a=a},
i8:function i8(){},
ia:function ia(){},
uo(a){var s=B.b.B(a,16),r=B.b.B(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.ap(s)<<16|B.c.ap(r*0.3)<<8|B.c.ap(q*0.3))>>>0},
ih(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.aJ((B.b.B(a,B.bY[s])&255)/255,3))
return B.a.b5(r," ")},
fL:function fL(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
il:function il(){},
ik:function ik(){},
ii:function ii(a){this.a=a},
ij:function ij(a){this.a=a},
y8(a,b){return A.ab(A.an(a,b),new A.ok(a),t.fS)},
xx(a,b,c,d,e){return A.ab(A.an(a,b),new A.n0(c,e,d),t.p)},
rP(a){var s,r,q,p,o,n,m,l,k=A.b([],t.kN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.eS(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.dl(n)
if(m){o=n==null?A.k(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.dl(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.y(o,l==null?A.k(l):l)
break A}k=A.r(B.a5)}return k},
hW(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.D(r,0))return!1
try{d.$1(new A.by(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.k(r)],s),t.n)}return!0},
x_(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.cc
s=A.b_(a,b)
r=t.G
q=A.F(h,r)
p=A.F(h,h)
for(o=0;o<g;++o)A.hW(a,b,o,new A.mj(p,o,q,c,s))
for(n=q.$ti,m=new A.aG(q,n.i("aG<1,2>")).gq(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.qr([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.u(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.q(new A.av(q,n.i("av<2>")),r)
return h},
w_(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.pb()
a.X(b,new A.lj(r,a.a,s),t.P)
if(B.a.Z(r.c,new A.lk())){r=s.b
if(r===s)A.r(new A.cm("Local '' has not been initialized."))
A.w8(a,b,r)}},
x3(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.a2(m))
for(s=0;s<l;++s)A.hW(a,b,s,new A.mq(k,s))
r=A.b8(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].Z(0,r.gbW(r)))r.p(0,s)}}while(r.a>q)
k=A.q(r,A.f(r).c)
B.a.al(k,new A.mr())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.J)(k),++p){o=k[p]
A.hW(a,b,o,new A.ms())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.e(B.bo)}},
vG(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.ay(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.A(A.ap(c4))
q=A.pu(c8.h(0,"rect"))
c4=t.b
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.z(a2.a(a1))
while(a1.l())a0.push(A.pu(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.z(a2.a(a0))
while(a0.l()){a3=A.pu(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.ap(c4)
a4=A.pn(c8.h(0,"changedAt"))
m=A.t0(a4==null?new A.b4(Date.now(),0,!1):new A.b4(A.qe(B.c.A(a4),0),0,!1))
switch(s){case"note":c4=A.rE(q)
break
case"drawing":if(J.al(o)!==0){c4=n
if(typeof c4!=="number")return c4.aM()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.al(p)!==0&&J.u8(p,A.xz())
break}if(!c4)throw A.e(B.bx)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.ak.ga5().i8(0,new A.l5(s),new A.l6())],c4),a0)
if(J.D(l,0))throw A.e(B.v)
try{k=new A.by(c5,c6,l)
if(J.D(s,"note")){a1=J.T(q,0)
a2=J.T(q,1)
a3=c7.bt(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.fL(new A.br(a5,a6,a5,a6,0),new A.bJ(""),B.b_)}else a7=new A.fL(c7,new A.bJ(""),B.b_)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.i2(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.i3(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.J)(h),++a8){i=h[a8]
if(A.bX(c5,J.bn(B.z.gH(new Float32Array(A.H(A.rX(c7,i))))),new A.l7(c5,l,i),a0)===0)A.r(B.v)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.k(l),0,0,A.a9(n)],c4),a0)===0)A.r(B.v)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.D(s,c3)){a1=J.D(s,"underline")?0.92:0.56
j.i1(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.J)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.al(c)===4
if(b0){g=J.T(c,0)
f=J.T(c,1)
e=J.T(c,2)
d=J.T(c,3)}if(!b0){h=A.S("Pattern matching error")
throw A.e(h)}b0=j
b0.cB(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.S()
if(typeof b2!=="number")return A.P(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.S()
if(typeof b4!=="number")return A.P(b4)
b0.cB(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.S()
if(typeof b1!=="number")return A.P(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.S()
if(typeof b7!=="number")return A.P(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.S()
if(typeof b9!=="number")return A.P(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.S()
if(typeof c1!=="number")return A.P(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.bX(c5,J.bn(B.z.gH(new Float32Array(A.H(A.rX(c7,b))))),new A.l8(c5,l),a0)===0)A.r(B.v)}}h=r
if(typeof h!=="number")return h.bI()
h=B.c.B(h,16)
a1=r
if(typeof a1!=="number")return a1.bI()
a1=B.c.B(a1,8)
a2=r
if(typeof a2!=="number")return a2.iK()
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
if(A.hk(c5,A.b([a1,a2,a9,h],t.u),new A.l9(c5,l),a0)===0)A.r(B.v)
h=c8.h(0,"text")
h.toString
A.ay(h)
a1=A.ao("\\r\\n|\\n")
h=A.b0(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.am(["Contents",h,"T",A.ay(a1),"CreationDate",m,"M",m],a2,a2)
J.q4(a,new A.la(k))
if(!J.D(s,c3))if(A.p7(c5,A.N(j),new A.lb(c5,l),a0)===0)A.r(B.v)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.k(l)],c4),t.n)}},
pu(a){var s,r,q=A.b([],t.u)
a.toString
s=J.z(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.ap(r)
q.push(isFinite(r)?r:A.r(B.bw))}return q},
rE(a){var s
t.H.a(a)
s=J.C(a)
return s.h(a,2)>0&&s.h(a,3)>0},
rX(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.C(b),r=0;r<s.gk(b);r+=2){q=a.bt(s.h(b,r),s.h(b,r+1))
B.a.G(o,A.b([q.a,q.b],p))}return o},
w8(a,b,c){var s=t.S,r=A.F(s,s)
s=new A.lJ(a,b,a.a)
s.$1(new A.lH(c,r))
A.fz(a,b,!1)
s.$1(new A.lI(r,c))},
t0(a){var s=B.h.bk(a.iI().iH(),0,19),r=A.ao("[-T:]")
return"D:"+A.b0(s,r,"")+"+00'00'"},
rS(a){var s,r,q,p,o,n,m,l,k,j=A.ao("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?").dw(a)
if(j==null)return null
s=new A.mi(j)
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
if(k)return A.uq(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.aa()
s=s.$2(10,0)
if(typeof s!=="number")return A.P(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.ur(r,q,p,o,n-(k*60+s)*l,m).a},
ok:function ok(a){this.a=a},
oj:function oj(a,b){this.a=a
this.b=b},
n0:function n0(a,b,c){this.a=a
this.b=b
this.c=c},
n1:function n1(a,b){this.a=a
this.b=b},
n_:function n_(a){this.a=a},
cw:function cw(a,b,c){this.a=a
this.b=b
this.c=c},
by:function by(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jH:function jH(a){this.a=a},
jT:function jT(a){this.a=a},
jS:function jS(a,b){this.a=a
this.b=b},
jN:function jN(a,b){this.a=a
this.b=b},
jM:function jM(a,b){this.a=a
this.b=b},
jK:function jK(a){this.a=a},
jJ:function jJ(a){this.a=a},
jL:function jL(a){this.a=a},
jI:function jI(a,b,c){this.a=a
this.b=b
this.c=c},
jP:function jP(a,b){this.a=a
this.b=b},
jQ:function jQ(a,b,c){this.a=a
this.b=b
this.c=c},
jO:function jO(a){this.a=a},
jR:function jR(a){this.a=a},
mj:function mj(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lj:function lj(a,b,c){this.a=a
this.b=b
this.c=c},
lg:function lg(a,b){this.a=a
this.b=b},
lk:function lk(){},
mq:function mq(a,b){this.a=a
this.b=b},
mr:function mr(){},
ms:function ms(){},
l5:function l5(a){this.a=a},
l6:function l6(){},
l7:function l7(a,b,c){this.a=a
this.b=b
this.c=c},
l8:function l8(a,b){this.a=a
this.b=b},
l9:function l9(a,b){this.a=a
this.b=b},
la:function la(a){this.a=a},
lb:function lb(a,b){this.a=a
this.b=b},
lJ:function lJ(a,b,c){this.a=a
this.b=b
this.c=c},
lL:function lL(a,b){this.a=a
this.b=b},
lK:function lK(a,b){this.a=a
this.b=b},
lH:function lH(a,b){this.a=a
this.b=b},
lI:function lI(a,b){this.a=a
this.b=b},
mi:function mi(a){this.a=a},
xN(a){var s,r,q,p,o,n,m=new A.jg()
$.pP()
s=$.p9.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.gi4()<2e5))break
if(!a.cv(n))s.push(n);++n}return s},
wu(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.hZ(a,"xref",s)))q=116===r&&A.hZ(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.hZ(a,"endobj",s))return!0}return!1},
wi(a){var s,r,q,p=new A.lU(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
lU:function lU(a){this.a=a},
xt(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.e(B.bI)
s=A.ra(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.J)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.T(s,q)
h=A.k(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.r(A.ep("There is no page "+(h+1)+"."))
n=i
m=d&&J.D(q,0)
if(!m){h=n
h=A.hV(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.e(B.aC)}r=d?A.x0(s,c):A.pp(s,c)
return r}finally{s.bd()}},
xC(a,b){var s,r,q,p,o,n,m,l=A.ra(a,A.b([b],t.gy))
try{s=J.T(l,0)
if(!A.t1(s))throw A.e(B.aC)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.bh()
if(!(n<m))break
J.b1(r,new A.dH(0,q,0))
n=q
if(typeof n!=="number")return n.S()
q=n+1}r=A.pp(l,r)
return r}finally{l.bd()}},
ra(a,b){return new A.kB(a,b,A.F(t.S,t.nP),A.b([],t.e1),A.F(t.k,t.R))},
rp(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.k,a2=A.F(a1,t.mV),a3=t.S,a4=A.F(a1,a3)
for(a1=J.z(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.y(q,a4.ff(new A.y(q,p),new A.lr(),new A.ls()))
n=a2.h(0,o)
if(n==null){n=A.F(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aG(a2,a2.$ti.i("aG<1,2>")).gq(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
for(n=k.ga5(),n=n.gq(n);n.l();)a5.cK(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.w7(j,l.a.ga5()):B.a9
g=new A.lv(l,a5,j,a8,m)
f=A.a2(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.J)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.ly()
a=new A.lz(new A.lu(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.ga5())
continue}a0=A.b([],a1)
b.$2(l.a.ga5(),new A.lt(j,a0,g))
a.$1(a0)}return m},
xo(a,b,c,d,e){var s=a.a,r=new A.mQ(s)
r.$1$3(b,c,new A.mP(c,e,s,r,b,a,d),t.o)},
xq(a,b){return A.ab(A.dG(a.a),new A.mU(a,b),t.L)},
rq(a){var s,r,q,p,o=a.an()
for(s=0,r=0;r<2;++r){q=B.ch[r]
for(p=A.fB(o,q,0);p>=0;p=A.fB(o,q,p+1))++s}return s},
fv(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.j2(q,b,new A.lV(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.al(b))throw A.e(B.aD)
for(p=A.aN(b,0,n),o=J.z(p.a),n=p.b,p=new A.X(o,n,A.f(p).i("X<1>"));p.l();){s=p.c
s=s>=0?new A.y(n+s,o.gn()):A.r(A.Y())
A.x5(a,s.b,c,l+s.a)}},
x5(a,b,c,d){return c.X(d,new A.mu(c,a,b),t.o)},
w7(a,b){var s,r,q,p=A.a2(t.S)
for(s=b.gq(b),r=t.P;s.l();){q=s.gn()
a.X(q,new A.lE(a,p,q),r)}return p},
rw(a,b,c,d){return a.X(b,new A.lQ(a,c,d),t.o)},
x0(a,b){return A.ab(A.an(a.a,B.a.ga4(a.b)),new A.mn(a,b),t.p)},
rQ(a,b){var s,r,q,p,o,n,m=a.a,l=A.wP(b),k=A.qs(b,A.W(b).c).bB(l),j=A.q(k,A.f(k).c)
B.a.bj(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.J)(j),++q){p=j[q]
o=B.a.c_(b,p)
B.a.iB(b,o)
n=p===0?0:B.a.c_(b,p-1)+1
B.a.dB(b,n,p)
if(o===n)continue
if(A.bX(m,J.bn(B.a0.gH(new Int32Array(A.H(A.b([o],s))))),new A.mh(m,a,n),r)===0)throw A.e(B.bm)}return A.qs(j,A.W(j).c)},
wP(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.eD(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.b.a0(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.a.m(h,s,k[r])}if(o===k.length)B.a.p(k,s)
else B.a.m(k,o,s)}l=A.a2(i)
s=k.length===0?-1:B.a.gP(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.p(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
pp(a,b){return A.ab(A.dG(a.a),new A.lO(a,b),t.p)},
dH:function dH(a,b,c){this.a=a
this.b=b
this.c=c},
kB:function kB(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kC:function kC(a){this.a=a},
lr:function lr(){},
ls:function ls(){},
lu:function lu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lA:function lA(a){this.a=a},
lv:function lv(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lw:function lw(a,b){this.a=a
this.b=b},
lx:function lx(a){this.a=a},
ly:function ly(){},
lz:function lz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lt:function lt(a,b,c){this.a=a
this.b=b
this.c=c},
lq:function lq(a){this.a=a},
mQ:function mQ(a){this.a=a},
mR:function mR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mP:function mP(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
mM:function mM(a){this.a=a},
mN:function mN(a,b,c){this.a=a
this.b=b
this.c=c},
mL:function mL(){},
mO:function mO(a,b,c){this.a=a
this.b=b
this.c=c},
mU:function mU(a,b){this.a=a
this.b=b},
mT:function mT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lV:function lV(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mu:function mu(a,b,c){this.a=a
this.b=b
this.c=c},
mt:function mt(a){this.a=a},
lE:function lE(a,b,c){this.a=a
this.b=b
this.c=c},
lQ:function lQ(a,b,c){this.a=a
this.b=b
this.c=c},
lP:function lP(a,b,c){this.a=a
this.b=b
this.c=c},
mn:function mn(a,b){this.a=a
this.b=b},
ml:function ml(){},
mm:function mm(a){this.a=a},
mk:function mk(){},
mh:function mh(a,b,c){this.a=a
this.b=b
this.c=c},
lO:function lO(a,b){this.a=a
this.b=b},
v6(a,b){var s,r=A.b([],t.cY)
for(s=J.z(b);s.l();)r.push(A.p8(s.gn()))
r=J.i7(a,new A.jd(r),t.fb)
r=A.q(r,r.$ti.i("a6.E"))
return r},
pq(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bh()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.k(i)],l),k)
if(J.D(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.k(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.k(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.cC(g)
if(o===0)A.r(B.U)}r=new A.fr(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.l.u(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.k(s)],l),h)}}q=i
if(typeof q!=="number")return q.S()
i=q+1}},
py(a,b,c){return a.X(b,new A.mS(a,c),t.o)},
y9(a,b){return A.ab(A.an(a,b),new A.op(a),t.fS)},
xL(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.F(t.S,t.W)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.J)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.a.ag(o,new A.no())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.e(B.bE)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.a.p(o,p)}s=new A.nr(a,b,a0,c)
r=new A.nu(c)
o=new A.nx(s,r,c,a1)
n=new A.nv(a,b,r)
d.a=null
l=o.$1$onTop(B.a9)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("Z<1>")
j=new A.nt(d,n.$2(k,new A.Z(c,m)),c)
i=m.i("a1<d.E>")
h=A.q(new A.a1(new A.Z(c,m),m.i("p(d.E)").a(j),i),i.i("d.E"))
if(h.length===0)return k
d.a.G(0,s.$1$1(new A.np(r,h),t.e5))
s=A.W(h)
r=s.i("a1<1>")
g=A.b8(new A.a1(h,s.i("p(1)").a(j),r),r.i("d.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.q4(n.$2(e,g),new A.nq(d,c))
return e},
vi(a,b,c){var s=new A.aD(A.b([],t.t))
s.fB(a,b,c)
return s},
vH(a,b,c){var s,r=A.F(t.C,t.S)
try{b.a6(0,new A.l1(r,a,c))}finally{s=r
new A.av(s,A.f(s).i("av<2>")).a6(0,a.a.ghX())}},
vY(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.e(B.bC)
s=t.N
r=A.F(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.J)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.a2(t.I)
for(n=new A.R(r,r.r,r.e,r.$ti.i("R<1>"));n.l();)q.p(0,A.eS(B.a.ga4(n.d.split(":")),null))
m=A.F(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.D(0,j))continue
A.py(a,j,new A.lf(a,j,r,k,m))}}if(r.a!==0)throw A.e(B.bB)
if(m.a!==0)throw A.e(m.gaD().ga4(0).eV(A.uI(m.ga5(),!0,s)))},
vJ(a,b,c,d,e){var s=A.w3(a,b,c,d)
if(s.gc2(s))if(e)A.t5(a,b,a,b,s)
else A.tc(a,b,s)
a.X(b,new A.l4(a,c,e,d),t.P)},
w3(a,b,c,d){return a.X(b,new A.lC(a,c,d),t.nO)},
rj(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
if(a8){if(0>=a7)return A.a(b2,0)
a3=b2[0]
if(1>=a7)return A.a(b2,1)
a4=b2[1]
if(2>=a7)return A.a(b2,2)
a5=b2[2]
if(3>=a7)return A.a(b2,3)
a6=b2[3]}if(!a8)throw A.e(A.S(a2))
s=A.b([],t.hV)
r=0
a7=t.a
a8=t.S
g=t.n
f=t.u
e=t.V
for(;;){d=r
c=a9.j("FPDFPage_GetAnnotCount",A.b([b0],a7),a8)
if(typeof d!=="number")return d.bh()
if(!(d<c))break
A:{q=a9.j("FPDFPage_GetAnnot",A.b([b0,A.k(r)],a7),a8)
if(J.D(q,0))break A
try{p=a9.j("FPDFAnnot_GetSubtype",A.b([A.k(q)],a7),a8)
if(J.D(p,20)!==b3||J.D(p,2)||J.D(p,16))break A
if((a9.j("FPDFAnnot_GetFlags",A.b([A.k(q)],a7),a8)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.pz(a9,q,b1)
d=J.al(k)===4
if(d){o=J.T(k,0)
n=J.T(k,1)
m=J.T(k,2)
l=J.T(k,3)}if(!d){d=A.S(a2)
throw A.e(d)}d=a3
c=o
c=Math.max(A.aX(d),A.aX(c))
d=a4
b=n
j=A.b([c,Math.max(A.aX(d),A.aX(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.S()
if(typeof d!=="number")return A.P(d)
c=o
a=m
if(typeof c!=="number")return c.S()
if(typeof a!=="number")return A.P(a)
a=Math.min(b+d,c+a)
c=J.T(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.S()
if(typeof b!=="number")return A.P(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.S()
if(typeof a1!=="number")return A.P(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.T(j,1)],f)
if(J.T(i,0)>0&&J.T(i,1)>0){d=r
c=A.q(j,e)
h=c
J.u3(h,i)
J.b1(s,new A.y(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.k(q)],a7),g)}}d=r
if(typeof d!=="number")return d.S()
r=d+1}return s},
pw(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.C(b),h=i.gk(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.e(A.S("Pattern matching error"))
r=600/a.gbC()
q=600/a.gbq()
p=new A.mw()
if(typeof s!=="number")return s.aa()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.P(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.aa()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.P(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.hD)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.y((h+o)*4,(h+n)*4))}return i},
wE(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
es:function es(a,b,c){this.a=a
this.b=b
this.c=c},
bI:function bI(a,b,c){this.a=a
this.b=b
this.c=c},
jd:function jd(a){this.a=a},
je:function je(a,b){this.a=a
this.b=b},
jf:function jf(a,b){this.a=a
this.b=b},
fr:function fr(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
kV:function kV(a){this.a=a},
kX:function kX(a){this.a=a},
kW:function kW(a,b){this.a=a
this.b=b},
kY:function kY(a){this.a=a},
kU:function kU(a){this.a=a},
kP:function kP(a){this.a=a},
kR:function kR(a){this.a=a},
kQ:function kQ(a,b){this.a=a
this.b=b},
kS:function kS(a){this.a=a},
kT:function kT(a){this.a=a},
kO:function kO(){},
kJ:function kJ(a){this.a=a},
kK:function kK(a){this.a=a},
kM:function kM(a){this.a=a},
kN:function kN(a){this.a=a},
kL:function kL(a,b){this.a=a
this.b=b},
mS:function mS(a,b){this.a=a
this.b=b},
op:function op(a){this.a=a},
on:function on(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
om:function om(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oo:function oo(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ol:function ol(a,b){this.a=a
this.b=b},
no:function no(){},
nr:function nr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ns:function ns(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nu:function nu(a){this.a=a},
nx:function nx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nz:function nz(a,b,c){this.a=a
this.b=b
this.c=c},
nA:function nA(a){this.a=a},
ny:function ny(){},
nv:function nv(a,b,c){this.a=a
this.b=b
this.c=c},
nw:function nw(a,b){this.a=a
this.b=b},
nt:function nt(a,b,c){this.a=a
this.b=b
this.c=c},
np:function np(a,b){this.a=a
this.b=b},
nq:function nq(a,b){this.a=a
this.b=b},
aD:function aD(a){this.a=a
this.b=$},
km:function km(a){this.a=a},
kn:function kn(a,b,c){this.a=a
this.b=b
this.c=c},
l1:function l1(a,b,c){this.a=a
this.b=b
this.c=c},
lf:function lf(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
le:function le(a,b,c){this.a=a
this.b=b
this.c=c},
l4:function l4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lC:function lC(a,b,c){this.a=a
this.b=b
this.c=c},
lB:function lB(a,b){this.a=a
this.b=b},
mw:function mw(){},
tC(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.fB(b2,"/Type/OCG",0)<0)return b2
s=A.bc(b2)
r=s.d
r===$&&A.h()
q=r.h(0,"Root")
q.toString
p=t.a4.a(q).a
o=s.h(0,p)
q=t.G
o=q.b(o)?o:B.y
n=o.h(0,b0)
m=n instanceof A.t?s.h(0,n.a):n
m=q.b(m)?m:B.y
l=A.mf(s,m.h(0,b1))
k=A.rJ(s)
j=k.$ti
i=j.i("a1<d.E>")
h=A.q(new A.a1(k,j.i("p(d.E)").a(new A.oJ(l)),i),i.i("d.E"))
if(h.length===0)return b2
k=t.N
g=A.a2(k)
f=A.a2(k)
for(j=b4.a,j=new A.aH(j,j.r,j.e,b4.$ti.i("aH<1>"));j.l();){e=A.bc(j.d.bv(!0))
i=e.d
i===$&&A.h()
i=i.h(0,"Root")
if(i instanceof A.t){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a0(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9}i=(q.b(i)?i:B.y).h(0,b0)
if(i instanceof A.t){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a0(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9
c=i}else c=i
i=(q.b(c)?c:B.y).h(0,"D")
if(i instanceof A.t){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a0(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.y
a=A.mf(e,b.h(0,"ON"))
a0=A.mf(e,b.h(0,"OFF"))
for(i=A.rJ(e),d=J.z(i.a),i=new A.bx(d,i.b,i.$ti.i("bx<1>")),a1=e.b,a2=e.a;i.l();){a3=d.gn()
if(!a0.D(0,a3))a4=!J.D(b.h(0,"BaseState"),"/OFF")||a.D(0,a3)
else a4=!1
a5=a4?g:f
if(a1.u(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a0(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.T()}else a3=a9
a5.p(0,A.dn(a3))}}j=t.S
i=new A.oL(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.bc(b3.bv(!0)):s)
d=t.X
a6=A.F(j,d)
a1=new A.oI(a6)
a2=new A.oM(s)
a3=m.h(0,"D")
b=a3 instanceof A.t?s.h(0,a3.a):a3
b=q.b(b)?b:B.y
q=m.h(0,"D")
a3=A.co(b,k,d)
a5=A.W(h)
a7=a5.i("p(1)")
a5=a5.i("a1<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.a1(h,a7.a(new A.oK(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.a1(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.co(o,k,d)
d=A.co(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.bP(A.F(j,t._))
j.eL(0,s,a6)
return j.aK(r)},
rJ(a){var s=a.b,r=A.f(s).i("Z<1>")
return new A.a1(new A.Z(s,r),r.i("p(d.E)").a(new A.m2(a)),r.i("a1<d.E>"))},
mf(a,b){var s,r,q=A.a2(t.S),p=b instanceof A.t?a.h(0,b.a):b
if(t.j.b(p))for(s=J.z(p);s.l();){r=s.gn()
if(r instanceof A.t)q.p(0,r.a)}return q},
oJ:function oJ(a){this.a=a},
oL:function oL(a,b,c){this.a=a
this.b=b
this.c=c},
oI:function oI(a){this.a=a},
oM:function oM(a){this.a=a},
oK:function oK(a){this.a=a},
m2:function m2(a){this.a=a},
bf(a,b,c,d,e,f){return new A.I(a,f,c,e,d,b)},
ep(a){return new A.I(B.u,null,null,null,B.f,a)},
bs(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.bi(t.p.a(s),A.fu(a.h(0,"password")))},
dG(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.e(B.bK)
return new A.O(a,s,0,null)},
an(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.e(B.bl)
s=a.ci(k)
B.e.bi(a.ai(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.dJ(a,r,new A.iU(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.cL:B.cV
break
case 5:k=B.aY
break
default:k=B.df
break}throw A.e(A.bf(k,m,m,B.f,m,m))}return new A.O(a,o,s,r)},
wk(a){var s,r,q,p,o,n,m
for(s=A.fB(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.fB(a,"/XFA",p)){p=s+4
if(p<r){o=new A.az(" [<")
if(!(p<r))return A.a(a,p)
o=!o.D(o,a[p])}else o=!0
if(o)continue
n=A.wL(a," obj",s)
m=n<0?-1:A.fB(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.i(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
fB(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.hZ(a,b,r))return r
return-1},
wL(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.hZ(a,b,s))return s
return-1},
hZ(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
ab(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.bd()}},
b_(a,b){return A.ai(a,16,new A.oq(a,b),t.R)},
hV(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
t1(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
wX(a,b){var s
try{A.an(a,new A.bi(b.a,null)).bd()
return!1}catch(s){if(A.aE(s) instanceof A.I)return!0
else throw s}},
xZ(a,b){return A.ab(A.an(a,b),new A.nW(a,b),t.G)},
I:function I(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bi:function bi(a,b){this.a=a
this.b=b},
O:function O(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
iU:function iU(a,b,c){this.a=a
this.b=b
this.c=c},
iW:function iW(a,b){this.a=a
this.b=b},
iV:function iV(a){this.a=a},
oq:function oq(a,b){this.a=a
this.b=b},
nW:function nW(a,b){this.a=a
this.b=b},
nX:function nX(a,b){this.a=a
this.b=b},
p8(a){var s,r,q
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
return new A.aS(s,r,B.c.A(A.ap(q)))},
th(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=c.a
k.c=p
o=k.b=c.b
n=k.a=c.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.e(B.ah)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.ai(j,s,new A.nU(k,j,s,r),t.P)
A.hk(j,d,new A.nV(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.k(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.k(r)],m),t.n)}},
tq(a,b){return A.ab(A.dG(a.a),new A.oc(a,b),t.S)},
md(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.hk(a,c,new A.me(a,r),s)
return r},
tg(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.D(a6,0))throw A.e(B.T)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.al(m)===6
if(h){s=J.T(m,0)
r=J.T(m,1)
q=J.T(m,2)
p=J.T(m,3)
o=J.T(m,4)
n=J.T(m,5)}if(!h){a5=A.S("Pattern matching error")
throw A.e(a5)}h=o
g=o
f=s
if(typeof g!=="number")return g.S()
if(typeof f!=="number")return A.P(f)
e=o
d=q
if(typeof e!=="number")return e.S()
if(typeof d!=="number")return A.P(d)
c=o
b=s
if(typeof c!=="number")return c.S()
if(typeof b!=="number")return A.P(b)
a=q
if(typeof a!=="number")return A.P(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.a.bj(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.S()
if(typeof c!=="number")return A.P(c)
d=n
e=p
if(typeof d!=="number")return d.S()
if(typeof e!=="number")return A.P(e)
f=n
g=r
if(typeof f!=="number")return f.S()
if(typeof g!=="number")return A.P(g)
h=p
if(typeof h!=="number")return A.P(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.a.bj(a2)
k=a2
j=!J.D(A.hk(a3,A.b([J.ds(l),J.oU(k),J.oU(l),J.ds(k)],a0),new A.nT(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.k(a6),196],a4),a5)!==0
if(!j)throw A.e(B.T)
i=A.md(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.k(a6),A.k(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.k(i)],a4),t.n)
throw A.e(B.T)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.k(a6)],a4),t.n)}},
i_(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.D(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.k(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.k(q)],s),t.n)}},
pz(a,b,c){var s,r=null,q=A.ai(a,16,new A.mY(a,b),t.H),p=J.C(q),o=p.gk(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.e(A.S("Pattern matching error"))
return c.bX(s,l,m,n)},
nO(a,b){var s=t.S
return A.cK(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).Z(0,new A.nP(a,b))},
pv(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
rC(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.l();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
tc(a,b,c){var s=a.a
if(!a.X(b,new A.nI(s),t.y))return
A.ab(A.dG(s),new A.nJ(s,b,a,c),t.P)},
t5(a,b,c,d,e){var s=c.a
c.X(d,new A.n5(e,s,a.X(b,new A.n6(s,a,e),t.iU),c),t.P)},
t8(a,b){a.X(b,new A.nl(a.a),t.P)},
tz(a,b){var s=a.length
return s===b.length&&A.cK(s,t.S).ag(0,new A.oz(a,b))},
pC(a,b,c,d,e){var s=b*c*4
return A.ai(a,s,new A.nd(e,a,s,b,c,d),t.C)},
pK(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
for(s=a.length,r=0;r<600;++r)for(q=r*600,p=0;p<600;++p){o=(q+p)*4
n=B.b.a0(r,6)*100+B.b.a0(p,6)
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
ti(a,b){return A.cK(1e4,t.S).ag(0,new A.nZ(a,b))},
fz(a,b,c){return a.X(b,new A.nf(a,0,c),t.p)},
pD(a,b,c,d){return A.t7(a,new A.ne(a,b,B.b.a8(-c,4),d))},
t7(a,b){var s=a.a
return A.ai(s,144e4,new A.ng(s,b),t.p)},
aS:function aS(a,b,c){this.a=a
this.b=b
this.c=c},
j3:function j3(a){this.a=a},
nU:function nU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nV:function nV(a,b){this.a=a
this.b=b},
oc:function oc(a,b){this.a=a
this.b=b},
ob:function ob(a,b,c){this.a=a
this.b=b
this.c=c},
me:function me(a,b){this.a=a
this.b=b},
nT:function nT(a,b){this.a=a
this.b=b},
mY:function mY(a,b){this.a=a
this.b=b},
nP:function nP(a,b){this.a=a
this.b=b},
nI:function nI(a){this.a=a},
nJ:function nJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nE:function nE(a,b,c){this.a=a
this.b=b
this.c=c},
nF:function nF(a,b){this.a=a
this.b=b},
nD:function nD(a,b,c){this.a=a
this.b=b
this.c=c},
nG:function nG(a){this.a=a},
nH:function nH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nB:function nB(a,b){this.a=a
this.b=b},
nC:function nC(a,b){this.a=a
this.b=b},
n6:function n6(a,b,c){this.a=a
this.b=b
this.c=c},
n7:function n7(a){this.a=a},
n4:function n4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
n5:function n5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n3:function n3(a,b){this.a=a
this.b=b},
nl:function nl(a){this.a=a},
oz:function oz(a,b){this.a=a
this.b=b},
nd:function nd(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nZ:function nZ(a,b){this.a=a
this.b=b},
nf:function nf(a,b,c){this.a=a
this.b=b
this.c=c},
ne:function ne(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ng:function ng(a,b){this.a=a
this.b=b},
xE(a,b,c){return A.ab(A.an(a,b),new A.na(c,a),t.p)},
na:function na(a,b){this.a=a
this.b=b},
n9:function n9(a,b,c){this.a=a
this.b=b
this.c=c},
n8:function n8(a,b,c){this.a=a
this.b=b
this.c=c},
uR(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
a.toString
s=t.j
s.a(a)
r=J.C(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.e(A.S("Pattern matching error"))
n.toString
r=B.c.A(A.ap(n))
q=A.a2(t.S)
p.toString
m=J.z(s.a(p))
while(m.l()){l=m.gn()
l.toString
q.p(0,B.c.A(A.ap(l)))}m=A.b([],t.lj)
o.toString
k=J.z(s.a(o))
j=t.u
while(k.l()){i=k.gn()
h=A.b([],j)
i.toString
s.a(i)
g=J.C(i)
f=g.h(i,0)
f.toString
f=J.z(s.a(f))
while(f.l()){e=f.gn()
e.toString
h.push(A.ap(e))}m.push(new A.fh(A.p8(g.h(i,1)),h))}return new A.eQ(r,q,m)},
xJ(a,b,c){return A.ab(A.an(a,b),new A.nn(c,a,b),t.p)},
dm(a){return new A.I(B.aX,null,null,null,B.f,a)},
vZ(c4,c5,c6,c7,c8,c9,d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9="Properties",c0="FPDF_GetSecurityHandlerRevision",c1="Resources",c2=c4.a,c3=null
try{c3=A.p6(c6,c8)}catch(r){q=A.aE(r)
if(q instanceof A.a7){s=q
throw A.e(A.dm(s.a))}else throw r}p=A.i0(c2,c5)
q=c9.b
if(q.a!==0&&!A.tj(c2,c3,p))throw A.e(A.dm("The page is drawn in another way than its instructions say."))
if(q.Z(0,new A.lh(p)))throw A.e(B.aE)
o=A.xp(c2,c6,c3,p,q)
n=c7.h(0,c8)
n.toString
m=t.G
m.a(n)
l=t.N
k=t.X
j=A.co(n,l,k)
if(q.a!==0){j.af(0,"Thumb")
j.af(0,"PieceInfo")}i=A.F(l,k)
h=c3.c.h(0,"XObject")
if(h instanceof A.t)h=c6.h(0,h.a)
if(m.b(h))i.G(0,h)
g=A.F(l,k)
f=c3.c.h(0,b9)
if(f instanceof A.t)f=c6.h(0,f.a)
if(m.b(f))g.G(0,f)
e=A.wW(c6,c3,q)
d=A.tp(c3,q).bB(e)
m=d0.c
m.d.m(0,c8,d)
c=!A.tf(c6,c3.c)
b=A.a2(l)
for(a=A.aU(q,q.r,A.f(q).c),a0=a.$ti.c;a.l();){a1=a.d
if(a1==null)a1=a0.a(a1)
a2=c3.b
if(a1>>>0!==a1||a1>=a2.length)return A.a(a2,a1)
a3=a2[a1].x
if(a3!=null){a1=c&&!d.D(0,a3)
a4=a3}else{a4=b8
a1=!1}if(a1)b.p(0,a4)}for(a=A.aU(b,b.r,b.$ti.c),a0=a.$ti.c,a1=m.b;a.l();){a2=a.d
a5=i.af(0,a2==null?a0.a(a2):a2)
if(a5 instanceof A.t)a1.p(0,a5.a)}for(a=A.aU(e,e.r,A.f(e).c),a0=a.$ti.c,a1=m.c;a.l();){a2=a.d
a6=g.af(0,a2==null?a0.a(a2):a2)
if(a6 instanceof A.t)a1.p(0,a6.a)}m.a.m(0,c8,A.wU(c6,c3,q))
a7=new A.d8($.dr())
q=c9.c
if(q.length===0)a7.p(0,o)
else{a8=A.b_(c2,c5)
a7.p(0,B.o.a7(c3.d))
a7.p(0,o)
a7.p(0,B.o.a7(c3.e))
for(m=q.length,a9=0,b0=0;b0<q.length;q.length===m||(0,A.J)(q),++b0,a9=b2){a=q[b0]
b1=a.b
do{b2=a9+1
a4="New"+a9
if(i.u(a4)){a9=b2
continue}else break}while(!0)
i.m(0,a4,A.vI(d0,a.a))
a=J.C(b1)
a0=a.gk(b1)===4
b3=b8
b4=b8
b5=b8
if(a0){b6=a.h(b1,0)
b3=a.h(b1,1)
b4=a.h(b1,2)
b5=a.h(b1,3)}else b6=b8
if(!a0)throw A.e(A.S("Pattern matching error"))
a=a8.br(b6,b3,b4,b5)
a0=A.W(a)
a7.p(0,B.o.a7("q "+new A.aB(a,a0.i("o(1)").a(new A.li()),a0.i("aB<1,o>")).b5(0," ")+" cm /"+a4+" Do Q\n"))}}j.m(0,"Contents",d0.b4(0,A.F(l,k),a7.b6()))
if(q.length!==0||b.a!==0||e.a!==0){b7=A.tl(c7,n)
q=c4.b
m=t.a
b=t.S
if(c2.j(c0,A.b([q],m),b)>=0&&!n.u(c1)||n.h(0,c1) instanceof A.t)if(c2.j(c0,A.b([q],m),b)>=0&&A.rD(b7))throw A.e(A.dm("Its lists hold locked text."))
q=A.co(b7,l,k)
q.m(0,"XObject",i)
if(e.a!==0)q.m(0,b9,g)
j.m(0,c1,q)}d0.b.m(0,c8,j)},
rD(a){var s
A:{if(t.f.b(a)){s=a.gaD()
s=s.Z(s,A.tr())
break A}if(t.j.b(a)){s=J.pY(a,A.tr())
break A}if(typeof a=="string"){s=B.h.dR(a,"(")||B.h.dR(a,"<")
break A}s=!1
break A}return s},
rL(a,b){var s,r,q,p,o=A.a2(t.S)
for(s=A.aU(b,b.r,A.f(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o.G(0,r[p].w)}s=o.$ti
r=s.i("bM<1,b6>")
return new A.a1(new A.bM(o,s.i("b6(1)").a(new A.ma(a)),r),r.i("p(d.E)").a(new A.mb()),r.i("a1<d.E>"))},
wU(a,b,c){var s,r,q,p,o,n,m,l,k=t.N,j=A.a2(k)
for(s=A.rL(b,c),r=J.z(s.a),s=new A.bx(r,s.b,s.$ti.i("bx<1>")),q=b.a.a;s.l();){p=r.gn().b
if(B.a.gP(p).a===B.G){o=A.rv(a,b,B.a.gP(p)).h(0,"MCID")
if(typeof o=="string")j.p(0,o)
else j.G(0,A.a2(k))}else for(n=0;m=n+1,m<B.a.gP(p).d.length;n+=2){l=B.a.gP(p).d
if(!(n<l.length))return A.a(l,n)
l=l[n]
if(B.k.a9(A.a_(q,l.b,l.c))==="/MCID"){l=B.a.gP(p).d
if(!(m<l.length))return A.a(l,m)
m=l[m]
j.p(0,B.k.a9(A.a_(q,m.b,m.c)))}}}return j},
wW(a,b,c){var s,r,q,p,o,n,m,l=A.b8(A.rL(b,c),t.J),k=new A.mc(b),j=t.N,i=A.a2(j)
for(s=b.a.gbE(),r=s.length,q=0;q<s.length;s.length===r||(0,A.J)(s),++q){p=s[q]
if(!l.D(0,p)){o=k.$1(p)
if(o!=null)i.p(0,o)}}j=A.a2(j)
for(l=A.aU(l,l.r,A.f(l).c),s=l.$ti.c;l.l();){r=l.d
if(r==null)r=s.a(r)
if(A.t_(a,b,r)!=null){n=k.$1(r)
if(n!=null){r=!i.D(0,n)
m=n}else{m=null
r=!1}if(r)j.p(0,m)}}return j},
rv(a,b,c){var s,r,q,p=b.c.h(0,"Properties")
if(p instanceof A.t)p=a.h(0,p.a)
s=t.f
if(s.b(p)){r=p.h(0,B.h.aq(B.k.a9(A.a_(b.a.a,c.b,c.c)),1))
q=r instanceof A.t?a.h(0,r.a):r}else q=null
return s.b(q)?q:B.ck},
vI(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
e.a=e.b=null
s=b.a
r=e.b=b.b
q=e.a=b.c
if(r<=0||q<=0||s.length!==r*q*4)throw A.e(B.ah)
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
m[k]=s[i]}p=new A.l3(e)
f=B.e.Z(m,new A.l2())?a.b4(0,p.$1("/DeviceGray"),m):null
p=A.co(p.$1("/DeviceRGB"),t.N,t.X)
if(f!=null)p.m(0,"SMask",f)
return a.b4(0,p,n)},
xp(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a5.a,a0=a5.b,a1=A.b([],t.hR),a2=A.a2(t.S)
for(s=A.aU(a7,a7.r,A.f(a7).c),r=t.s,q=s.$ti.c,p=a.a;s.l();){o=s.d
if(o==null)o=q.a(o)
if(o>>>0!==o||o>=a0.length)return A.a(a0,o)
n=a0[o]
m=n.a
l=m.a
k=m.b
a2.G(0,n.w)
j=A.b([],r)
if(l==="'")j.push("T*")
if(l==='"'&&k.length>=3){i=k.length
h=i-3
if(!(h>=0))return A.a(k,h)
h=k[h]
h=B.k.a9(A.a_(p,h.b,h.c))
i=k.length
g=i-2
if(!(g>=0))return A.a(k,g)
g=k[g]
j.push(h+" Tw "+B.k.a9(A.a_(p,g.b,g.c))+" Tc T*")}if(n.b&&n.f)j.push(A.xn(a3,a6,a0,o))
B.a.p(a1,new A.dj(m.d,m.c," "+B.a.b5(j," ")+" "))}for(s=A.aU(a2,a2.r,a2.$ti.c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
o=a.gbE()
if(q>>>0!==q||q>=o.length)return A.a(o,q)
f=A.t_(a4,a5,o[q])
if(f!=null)B.a.p(a1,f)}B.a.al(a1,new A.mW())
e=new A.d8($.dr())
for(s=a1.length,d=0,c=0;c<a1.length;a1.length===s||(0,A.J)(a1),++c,d=b){r=a1[c]
b=r.a
e.p(0,A.a_(p,d,r.b))
e.p(0,B.o.a7(r.c))}e.p(0,A.a_(p,d,null))
return e.b6()},
xn(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.e(B.bu)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.pM(a,b[a0])
d=J.C(r)
s=d.gk(r)===6
q=g
p=g
o=g
if(s){n=d.h(r,0)
q=d.h(r,1)
p=d.h(r,4)
o=d.h(r,5)}else n=g
if(!s)throw A.e(A.S(f))
if(!(e>=0&&e<b.length))return A.a(b,e)
m=A.pM(a,b[e])
d=J.C(m)
s=d.gk(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.e(A.S(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.pE(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.pE(a,b[e])
if(typeof n!=="number")return n.aa()
if(typeof q!=="number")return q.aa()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.e(A.dm("The text has no size."))
if(typeof l!=="number")return l.bx()
if(typeof p!=="number")return A.P(p)
if(typeof k!=="number")return k.bx()
if(typeof o!=="number")return A.P(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.aJ(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
t_(a,b,c){var s,r,q,p,o,n,m,l,k
if(c.a!=="BDC"||c.b.length<2)return null
s=B.a.gP(c.b)
if(s.a===B.G){r=A.rv(a,b,s)
if(!B.b3.Z(0,new A.mV(r)))return null
q=r.h(0,"MCID")
p=typeof q=="string"?"<</MCID "+q+">>":"<<>>"
return new A.dj(s.c,s.b,p)}p=A.b([],t.s)
for(o=s.d,n=b.a.a,m=0;l=m+1,k=o.length,l<k;m+=2){if(!(m<k))return A.a(o,m)
k=o[m]
if(!B.b3.D(0,B.k.a9(A.a_(n,k.b,k.c)))){if(!(m<o.length))return A.a(o,m)
k=o[m]
k=B.k.a9(A.a_(n,k.b,k.c))
if(!(l<o.length))return A.a(o,l)
l=o[l]
p.push(k+" "+B.k.a9(A.a_(n,l.b,l.c)))}}if(p.length===(k/2|0))return null
return new A.dj(s.c,s.b,"<<"+B.a.b5(p," ")+">>")},
wY(a,b){var s,r,q,p,o=a.b,n=new A.Z(o,A.f(o).i("Z<1>")).ae(0,B.ab)+1
o=A.b([],t.gY)
for(s=A.aN(b,0,t.du),r=J.z(s.a),q=s.b,s=new A.X(r,q,A.f(s).i("X<1>"));s.l();){p=s.c
p=p>=0?new A.y(q+p,r.gn()):A.r(A.Y())
o.push(new A.dS(p.b.a,"/FlateDecode",n+p.a))}return o},
wO(a,b,c,d){return A.ab(A.an(a,b),new A.m7(a,d,c),t.jZ)},
vL(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.k.a9(m)},
xs(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.F(a0,a0)
for(s=t.jT,r=A.aN(a4,0,s),q=J.z(r.a),p=r.b,r=new A.X(q,p,A.f(r).i("X<1>"));r.l();){o=r.c
o=o>=0?new A.y(p+o,q.gn()):A.r(A.Y())
a1.m(0,-o.a-1,o.b.c)}r=t.X
q=A.F(a0,r)
for(p=a3.b,p=new A.aG(p,A.f(p).i("aG<1,2>")).gq(0);p.l();){o=p.d
q.m(0,o.a,A.i1(o.b,a1))}p=t.G
o=A.F(a0,p)
for(s=A.aN(a4,0,s),n=J.z(s.a),m=s.b,s=new A.X(n,m,A.f(s).i("X<1>")),l=a3.a,k=t.N;s.l();){j=s.c
j=j>=0?new A.y(m+j,n.gn()):A.r(A.Y())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.i1(l[i].b,a1)
j.toString
p.a(j)
g=A.eC(k,r)
g.G(0,j)
g.m(0,"Filter",h.b)
g.m(0,"Length",""+h.a.length)
o.m(0,h.c,g)}a1=A.F(a0,t._)
f=new A.bP(a1)
e=A.a2(a0)
a0=a2.d
a0===$&&A.h()
d=[a0]
for(s=t.j,r=t.f,p=a2.b,n=a2.a;m=d.length,m!==0;){if(0>=m)return A.a(d,-1)
c=d.pop()
if(r.b(c))B.a.G(d,c.gaD())
else if(s.b(c))B.a.G(d,c)
else if(c instanceof A.t&&e.p(0,c.a)){b=c.a
m=o.h(0,b)
if(m==null)if(q.u(b))m=q.h(0,b)
else if(p.u(b)){m=p.h(0,b)
m.toString
m=new A.a0(n,m)
m.t()
m.t()
m.t()
m=m.T()}else m=null
d.push(m)}}for(s=new A.R(p,p.r,p.e,A.f(p).i("R<1>")),r=a2.c,m=t.h;s.l();){l=s.d
if(!e.D(0,l))continue
if(q.u(l))f.b4(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.m(0,l,A.b([A.a_(n,k,j)],m))}}for(a1=J.z(a4);a1.l();){s=a1.gn()
b=s.c
a=s.a
if(e.D(0,b))f.bc(0,b,o.h(0,b),a)}return f.aK(a0)},
wb(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=t.S,a=A.a2(b)
for(s=A.aN(A.i0(a0,a1),0,b),r=J.z(s.a),q=s.b,s=new A.X(r,q,A.f(s).i("X<1>")),p=a2.b;s.l();){o=s.c
o=o>=0?new A.y(q+o,r.gn()):A.r(A.Y())
if(p.D(0,o.a))a.p(0,o.b)}n=A.b_(a0,a1).giy()
s=A.b([],t.dz)
for(r=t.a,m=0;m<a0.j("FPDFPage_CountObjects",A.b([a1],r),b);++m){l=a0.j("FPDFPage_GetObject",A.b([a1,m],r),b)
q=a.D(0,l)
if(!q){q=a0.j("FPDFPageObj_GetType",A.b([l],r),b)
s.push(new A.de(A.fy(a0,l),q))}}for(b=a2.c,a=b.length,r=t.u,k=0;k<b.length;b.length===a||(0,A.J)(b),++k){j=b[k].b
q=J.C(j)
i=n.$4(q.h(j,0),q.h(j,1),q.h(j,2),q.h(j,3))
q=J.C(i)
if(q.gk(i)===6){h=q.h(i,0)
g=q.h(i,1)
f=q.h(i,2)
e=q.h(i,3)
d=q.h(i,4)
c=q.h(i,5)
s.push(new A.de(A.b([d+Math.min(h,0)+Math.min(f,0),c+Math.min(g,0)+Math.min(e,0),d+Math.max(h,0)+Math.max(f,0),c+Math.max(g,0)+Math.max(e,0)],r),3))}}return s},
w0(a,b,c){return A.ab(A.an(a,b),new A.lo(c,a),t.o)},
xI(a,b,c,d,e,f){return A.ab(A.an(a,b),new A.nk(c,a,d,e,f),t.C)},
eQ:function eQ(a,b,c){this.a=a
this.b=b
this.c=c},
nn:function nn(a,b,c){this.a=a
this.b=b
this.c=c},
nm:function nm(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
ko:function ko(a,b,c){this.a=a
this.b=b
this.c=c},
lh:function lh(a){this.a=a},
li:function li(){},
ma:function ma(a){this.a=a},
mb:function mb(){},
mc:function mc(a){this.a=a},
l3:function l3(a){this.a=a},
l2:function l2(){},
mW:function mW(){},
mV:function mV(a){this.a=a},
m7:function m7(a,b,c){this.a=a
this.b=b
this.c=c},
m6:function m6(a,b){this.a=a
this.b=b},
m4:function m4(a,b){this.a=a
this.b=b},
m5:function m5(a,b){this.a=a
this.b=b},
lo:function lo(a,b){this.a=a
this.b=b},
ln:function ln(a,b){this.a=a
this.b=b},
lm:function lm(a,b){this.a=a
this.b=b},
ll:function ll(a,b){this.a=a
this.b=b},
nk:function nk(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ni:function ni(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nj:function nj(a){this.a=a},
nh:function nh(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
br:function br(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
i0(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.dt.D(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
fy(a,b){return A.ai(a,16,new A.mZ(a,b),t.H)},
pM(a,b){return A.ai(a,24,new A.oa(a,b),t.H)},
pE(a,b){return A.ai(a,4,new A.nK(a,b),t.V)},
yo(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h="FPDFPageObj_GetType",g=A.b([],t.b)
for(s=A.aU(c,c.r,A.f(c).c),r=s.$ti.c,q=t.a,p=t.S;s.l();){o=s.d
if(o==null)o=r.a(o)
if(o>=0&&o<b.length&&a.j(h,A.b([b[o]],q),p)!==1){if(o>>>0!==o||o>=b.length)return A.a(b,o)
g.push(A.fy(a,b[o]))}}if(g.length===0)return c
s=A.b8(c,p)
for(r=A.aN(b,0,p),o=J.z(r.a),n=r.b,r=new A.X(o,n,A.f(r).i("X<1>"));r.l();){m=r.c
m=m>=0?new A.y(n+m,o.gn()):A.r(A.Y())
l=m.b
if(a.j(h,A.b([l],q),p)===1&&a.j("FPDFTextObj_GetTextRenderMode",A.b([l],q),p)===3){k=A.fy(a,l)
j={}
j.a=j.b=j.c=j.d=null
i=J.C(k)
if(i.gk(k)===4){j.d=i.h(k,0)
j.c=i.h(k,1)
j.b=i.h(k,2)
j.a=i.h(k,3)
if(B.a.Z(g,new A.oN(j)))s.p(0,m.a)}}}return s},
tj(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cK(r,t.S).ag(0,new A.o_(b,a,c))},
ya(a,b,c){return A.ab(A.an(a,b),new A.ot(c,b,a),t.G)},
wZ(a,b){var s,r,q,p,o=b.a,n=b.b,m=A.xj(o),l=$.rx
if(l!=null)l.hV()
$.rx=A.v8(B.bi,new A.mg())
s=$.m1
l=!1
if(s!=null){l=s.a
l=l[1]===o.length&&l[4]===m&&l[3]==n
r=s}else r=null
if(l){l=r.a
return new A.y(l[0],l[2])}$.m1=null
q=A.bc(a.bv(!0))
p=A.pN(q)
$.m1=new A.fk([q,o.length,p,n,m])
return new A.y(q,p)},
xj(a){var s,r,q,p
for(s=a.length,r=1,q=0,p=0;p<s;++p){r=r*31+a[p]&268435455
q=q+r&268435455}return r*16777216+(q&16777215)},
w9(a,b,c){var s,r,q=null,p=null,o=A.wZ(a,b)
q=o.a
p=o.b
if(J.al(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.p6(q,J.T(p,c))
return s}catch(r){if(A.aE(r) instanceof A.a7)return null
else throw r}},
rO(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.C(b),f=g.gk(b)===4,e=i,d=i,c=i
if(f){s=g.h(b,0)
e=g.h(b,1)
d=g.h(b,2)
c=g.h(b,3)}else s=i
if(!f)throw A.e(A.S(h))
r=a.bX(s,e,d,c)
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
if(!f)throw A.e(A.S(h))
m=Math.max(A.aX(n),0)
l=Math.max(A.aX(q),0)
if(typeof n!=="number")return n.S()
if(typeof p!=="number")return A.P(p)
k=Math.min(n+p,a.gbC())
if(typeof q!=="number")return q.S()
if(typeof o!=="number")return A.P(o)
j=Math.min(q+o,a.gbq())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
wN(c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7="FPDFTextObj_GetTextRenderMode",b8=A.wM(c0,c1,c2),b9=A.b([],t.nq)
for(s=t.S,r=A.aN(c3,0,s),q=J.z(r.a),p=r.b,r=new A.X(q,p,A.f(r).i("X<1>")),o=t.a,n=t.bJ,m=c4==null;r.l();){l=r.c
l=l>=0?new A.y(p+l,q.gn()):A.r(A.Y())
k=l.a
j=l.b
if(c0.j("FPDFPageObj_GetType",A.b([j],o),s)!==1||c0.j(b7,A.b([j],o),s)>2)continue
if(m)l=b6
else{l=A.qk(c4.b,k,n)
l=l==null?b6:l.r}if(l===!0)continue
i=A.pM(c0,j)
l=J.C(i)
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
if(!h)throw A.e(A.S("Pattern matching error"))
a=A.pE(c0,j)
a0=c2.bg(d,c)
a1=a0.a
a2=a0.b
if(typeof d!=="number")return d.S()
if(typeof b!=="number")return A.P(b)
if(typeof c!=="number")return c.S()
if(typeof g!=="number")return A.P(g)
a3=c2.bg(d+b,c+g)
if(typeof f!=="number")return A.P(f)
if(typeof e!=="number")return A.P(e)
a4=c2.bg(d+f,c+e)
l=a3.a-a1
h=a3.b-a2
a5=Math.sqrt(l*l+h*h)
a6=a4.a-a1
a7=a4.b-a2
a8=Math.abs(a)*Math.sqrt(a6*a6+a7*a7)
if(!(a5>0&&a8>0.5))continue
a9=a<0?-1:1
b0=A.fy(c0,j)
b1=A.rO(c2,b0)
b2=J.C(b0)
b3=b2.h(b0,2)<=b2.h(b0,0)||b2.h(b0,3)<=b2.h(b0,1)
if(b1==null&&!b3)continue
b4=c0.j("FPDFTextObj_GetFont",A.b([j],o),s)
b2=Math.atan2(h*a9,l*a9)
b5=b8.h(0,j)
if(b5==null)b5=B.cb
B.a.p(b9,new A.U(k,a1,a2,b2,l*a7-h*a6>0,a8,b1,b5,A.w2(c0,j),A.wQ(c0,b4,c0.j(b7,A.b([j],o),s)===2)))}return A.y2(b9)},
w2(a,b){return A.ai(a,16,new A.lp(a,b),t.S)},
wQ(a,b,c){var s,r,q,p,o,n
if(b===0)return new A.dT("plain",c,!1)
s=t.a
r=t.S
q=a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],s),r)
p=q<=1?"":A.ai(a,q,new A.m8(a,b,q),t.N).toLowerCase()
s=new A.m9(a.j("FPDFFont_GetFlags",A.b([b],s),r))
o=B.h.D(p,A.ao("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe"))
r=c||s.$1(262144)||B.h.D(p,A.ao("bold|black|heavy"))
n=s.$1(64)||B.h.D(p,A.ao("italic|oblique"))
if(s.$1(1)||B.h.D(p,A.ao("mono|courier|consolas|menlo")))s="fixed"
else{if(!o)s=s.$1(2)||B.h.D(p,A.ao("serif|times|georgia|garamond|cambria|palatino|roman|bookman"))
else s=!1
s=s?"serif":"plain"}return new A.dT(s,r,n)},
wM(a,b,c){var s,r=t.a,q=t.S,p=a.j("FPDFText_LoadPage",A.b([b],r),q)
if(J.D(p,0))return B.cl
s=A.F(q,t.ov)
try{q={}
q.a=!1
q.b=0
A.ai(a,48,new A.m3(q,a,p,c,s),t.P)}finally{a.j("FPDFText_ClosePage",A.b([A.k(p)],r),t.n)}return s},
mZ:function mZ(a,b){this.a=a
this.b=b},
oa:function oa(a,b){this.a=a
this.b=b},
nK:function nK(a,b){this.a=a
this.b=b},
oN:function oN(a){this.a=a},
o_:function o_(a,b,c){this.a=a
this.b=b
this.c=c},
ot:function ot(a,b,c){this.a=a
this.b=b
this.c=c},
os:function os(a,b){this.a=a
this.b=b},
or:function or(a){this.a=a},
mg:function mg(){},
lp:function lp(a,b){this.a=a
this.b=b},
m8:function m8(a,b,c){this.a=a
this.b=b
this.c=c},
m9:function m9(a){this.a=a},
m3:function m3(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
tp(a,b){var s,r,q,p,o,n,m,l=A.a2(t.N)
for(s=A.aN(a.b,0,t.bJ),r=J.z(s.a),q=s.b,s=new A.X(r,q,A.f(s).i("X<1>"));s.l();){p=s.c
p=p>=0?new A.y(q+p,r.gn()):A.r(A.Y())
if(!b.D(0,p.a)){p=p.b.x
if(p!=null)l.p(0,p)}}for(s=a.a,r=s.gbE(),q=r.length,p=t.w,s=s.a,o=0;o<r.length;r.length===q||(0,A.J)(r),++o){n=r[o]
m=n.b
if(n.a==="BDC"){n=A.iE(m,p)
n=(n==null?null:n.a)===B.G}else n=!1
if(n){n=B.a.gP(m)
l.p(0,B.h.aq(B.k.a9(A.a_(s,n.b,n.c)),1))}}return l},
yb(a,b,c,d,e){var s,r,q,p,o,n,m,l=a.a
if(new A.av(l,A.f(l).i("av<2>")).Z(0,new A.ov()))A.x4(l,e,c,b)
for(l=[new A.y("XObject",a.b),new A.y("Properties",a.c)],s=l.length,r=a.d,q=0;q<s;++q){p=l[q]
o=p.b
if(o.gJ(o))continue
for(p=o.bB(A.xg(p.a,o,r,e,d,b)),n=A.f(p),m=new A.c9(p,p.r,n.i("c9<1>")),m.c=p.e,n=n.c;m.l();){p=m.d
b.m(0,p==null?n.a(p):p,null)}}},
x4(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a6.d
a4===$&&A.h()
a4=a4.h(0,"Root")
if(a4 instanceof A.t)a4=a6.h(0,a4.a)
a4.toString
s=t.f
r=s.a(a4).h(0,"StructTreeRoot")
if(r instanceof A.t)r=a6.h(0,r.a)
if(!s.b(r))return
q=A.b([],t.oO)
a4=t.S
p=A.a2(a4)
o=A.a2(a4)
a4=t.i5
n=A.b([new A.di(-1,a3,r.h(0,"K"))],a4)
for(m=t.j,l=a6.b,k=a6.a;j=n.length,j!==0;){i={}
i.a=null
if(0>=j)return A.a(n,-1)
h=n.pop()
g=h.c
f=h.b
i.a=h.a
e=new A.mp(i,a5,q,p)
if(typeof g=="string"){e.$2(f,g)
continue}j=g instanceof A.t
if(j&&!o.p(0,g.a))continue
if(j){d=g.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a0(k,d)
d.t()
d.t()
d.t()
d=d.T()
c=d}else c=a3}else c=g
if(m.b(c)){j=A.b([],a4)
for(d=J.z(c);d.l();){b=d.gn()
j.push(new A.di(i.a,f,b))}B.a.G(n,j)}else if(s.b(c))if(c.u("MCID")){j=c.h(0,"Pg")
if(j==null)j=f
d=c.h(0,"MCID")
if(d instanceof A.t){d=d.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a0(k,d)
d.t()
d.t()
d.t()
d=d.T()}else d=a3}e.$2(j,d)}else if(c.u("K")){j=j?g.a:a3
B.a.p(q,new A.fi(i.a,j,c))
j=c.h(0,"K")
d=c.h(0,"Pg")
if(d==null)d=f
B.a.p(n,new A.di(q.length-1,d,j))}}for(a4=A.aU(p,p.r,p.$ti.c),s=t.G,m=t.N,l=t.X,k=a7.b,j=a4.$ti.c,d=a7.a;a4.l();){a=a4.d
if(a==null)a=j.a(a)
if(a>>>0!==a||a>=q.length)return A.a(q,a)
a0=q[a]
a1=a0.b
if(!B.b1.Z(0,a0.c.gbe()))continue
if(a1==null)throw A.e(B.dN)
if(k.u(a1)){a=k.h(0,a1)
a.toString
a=new A.a0(d,a)
a.t()
a.t()
a.t()
a=a.T()}else a=a3
a.toString
s.a(a)
a2=A.eC(m,l)
a2.G(0,a)
a2.dL(0,new A.mo())
a8.m(0,a1,a2)}},
xg(c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=new A.mG(c5,c3),b5=new A.mF(b4),b6=t.S,b7=A.a2(b6),b8=A.b8(c4,b6),b9=A.a2(b6)
for(o=c4.length,n=t.t,m=t.f,l=t.N,k=0;k<c4.length;c4.length===o||(0,A.J)(c4),++k){s=c4[k]
j=new A.t(s)
i=0
for(;;){h=null
if(!(j instanceof A.t&&i<100))break
g=j.a
f=b4.$1(g)
if(!m.b(f))break
e=f.h(0,"Resources")
if(e!=null){d=m.b(b5.$1(e))
c=e}else{c=h
d=!1}if(d){b8.p(0,g)
h=c
break}j=f.h(0,"Parent");++i}if(h instanceof A.t)b9.p(0,h.a)
b=b5.$1(h)
a=m.b(b)?b.h(0,c0):null
if(a instanceof A.t)b9.p(0,a.a)
f=b5.$1(a)
if(!m.b(f))continue
d=A.F(l,b6)
for(a0=f.gaP(),a0=a0.gq(a0);a0.l();){a1=a0.gn()
a2=a1.a
a3=a1.b
if(a3 instanceof A.t&&c1.D(0,a3.a))d.m(0,A.N(a2),a3.a)}r=d
if(r.a===0)continue
q=c2.h(0,s)
if(q==null)try{q=A.tp(A.p6(c3,s),B.a9)}catch(a4){if(A.aE(a4) instanceof A.a7){d=r
a0=A.iN(l)
a0.G(0,new A.Z(d,A.f(d).i("Z<1>")))
p=a0
q=p}else throw a4}b.toString
if(A.tf(c3,m.a(b))){d=r
a0=A.iN(l)
a0.G(0,new A.Z(d,A.f(d).i("Z<1>")))
q=a0}d=A.b([],n)
for(a0=r,a0=new A.cO(a0,a0.r,a0.e,A.f(a0).i("cO<1,2>"));a0.l();){a1=a0.d
a5=a1.a
g=a1.b
if(q.D(0,a5))d.push(g)}b7.G(0,d)}for(p=c3.b,p=new A.R(p,p.r,p.e,A.f(p).i("R<1>")),b6=t.j,o=t.db;p.l();){n=p.d
a6=A.b([new A.y(b4.$1(n),B.f)],o)
while(d=a6.length,d!==0){if(0>=d)return A.a(a6,-1)
a7=a6.pop()
a3=a7.a
a8=a7.b
if(m.b(a3)){d=A.b([],o)
for(a0=a3.gaP(),a0=a0.gq(a0);a0.l();){a1=a0.gn()
a2=a1.a
a3=a1.b
a1=A.q(a8,l)
a1.push(A.N(a2))
d.push(new A.y(a3,a1))}B.a.G(a6,d)}else if(b6.b(a3)){d=A.b([],o)
for(a0=J.z(a3);a0.l();){a9=a0.gn()
a1=A.q(a8,l)
a1.push("")
d.push(new A.y(a9,a1))}B.a.G(a6,d)}else if(a3 instanceof A.t){b0=b8.D(0,n)
b1=b9.D(0,n)
d=a3.a
if(c1.D(0,d)){if(b0){a0=J.C(a8)
a0=a0.gk(a8)===3&&a0.h(a8,0)==="Resources"&&a0.h(a8,1)===c0}else a0=!1
b2=!0
if(!a0)if(b1){a0=J.C(a8)
if(a0.gk(a8)!==1)a0=a0.gk(a8)===2&&a0.h(a8,0)===c0
else a0=b2
b2=a0}else b2=!1
if(!b2)b7.p(0,d)}else if(b9.D(0,d)){d=!1
if(b0){a0=J.C(a8)
if(a0.h(a8,0)==="Resources")if(a0.gk(a8)!==1)d=a0.gk(a8)===2&&a0.h(a8,1)===c0
else d=!0}if(!d)if(b1){d=J.C(a8)
d=d.gk(a8)===1&&d.h(a8,0)===c0
b3=d}else b3=!1
else b3=!0
if(!b3)return c1}}}}return b7},
tf(a,b){var s,r=b.h(0,"XObject")
if(r instanceof A.t)r=a.h(0,r.a)
A:{if(t.f.b(r)){s=r.gaD()
s=s.aQ(s,a.gi9(),t.X).Z(0,new A.nN())
break A}s=!1
break A}return s},
iL:function iL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ov:function ov(){},
mp:function mp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mo:function mo(){},
mG:function mG(a,b){this.a=a
this.b=b},
mF:function mF(a){this.a=a},
nN:function nN(){},
rR(a,b){var s,r,q,p,o,n,m,l,k,j=null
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
if(!r)throw A.e(A.S("Pattern matching error"))
s=b.$2(n,q)
if(typeof n!=="number")return n.S()
if(typeof p!=="number")return A.P(p)
r=n+p
m=b.$2(r,q)
if(typeof q!=="number")return q.S()
if(typeof o!=="number")return A.P(o)
l=q+o
k=A.b([s,m,b.$2(n,l),b.$2(r,l)],t.u)
return new A.y(B.a.ae(k,B.a2),B.a.ae(k,B.Q))},
y2(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=t.b0,a=A.b([],b),a0=t.nq,a1=A.b([],a0)
for(s=a2.length,r=0;r<a2.length;a2.length===s||(0,A.J)(a2),++r){q=a2[r]
if(!q.gc1()&&!q.gf7())a1.push(q)}p=new A.o5()
B.a.al(a1,new A.o0(p))
for(s=t.as,o=t.hw,n=t.g,m=0;m<a1.length;m=l){l=m+1
for(;;){k=a1.length
j=!1
if(l<k){if(!(l>=0))return A.a(a1,l)
k=p.$1(a1[l])
if(!(m>=0&&m<a1.length))return A.a(a1,m)
if(J.D(k,p.$1(a1[m]))){k=a1.length
if(!(l<k))return A.a(a1,l)
i=a1[l]
if(!(m<k))return A.a(a1,m)
if(i.e===a1[m].e){k=i.gaI()
if(!(m<a1.length))return A.a(a1,m)
j=a1[m].gaI()
i=a1.length
if(!(m<i))return A.a(a1,m)
h=a1[m]
if(!(l<i))return A.a(a1,l)
h=k-j<0.15*Math.min(h.f,a1[l].f)
k=h}else k=j}else k=j}else k=j
if(!k)break;++l}g=B.a.by(a1,m,l)
B.a.al(g,new A.o1())
f=A.b([],b)
for(k=g.length,r=0;r<g.length;g.length===k||(0,A.J)(g),++r){q=g[r]
e=A.ql(new A.a1(f,s.a(new A.o2(q)),o),n)
if(e==null)B.a.p(f,A.b([q],a0))
else J.b1(e,q)}B.a.G(a,f)}d=A.b([],a0)
c=A.vf(a)
for(b=a2.length,r=0;r<a2.length;a2.length===b||(0,A.J)(a2),++r){q=a2[r]
if(!q.gc1()&&!q.gf7())continue
e=c.iv(q)
if(e!=null)J.b1(e,q)
else if(!q.gc1()&&q.r!=null)B.a.p(d,q)}B.a.G(a,A.wJ(d))
b=A.b([],t.gK)
for(a0=a.length,r=0;r<a.length;a.length===a0||(0,A.J)(a),++r){e=a[r]
J.q6(e,new A.o3())
b.push(new A.c4(e))}B.a.al(b,new A.o4())
return b},
rt(a){return J.i7(a,new A.lM(),t.V).ae(0,B.Q)},
vf(a){var s,r,q,p,o,n,m=A.b([],t.iP)
for(s=a.length,r=t.V,q=0;q<a.length;a.length===s||(0,A.J)(a),++q){p=a[q]
o=J.ae(p)
n=o.ga4(p)
o=o.aQ(p,new A.kd(),r).ae(0,B.a2)
m.push(new A.fj([A.rt(p),n,p,o]))}B.a.al(m,new A.ke())
return new A.kc(m,B.a.dz(a,0,new A.kf(),r))},
wJ(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.b0)
for(s=a.length,r=t.nq,q=t.g,p=0;p<a.length;a.length===s||(0,A.J)(a),++p){o=a[p]
n=A.iE(i,q)
m=!1
if(n!=null){l=J.ae(n)
if(Math.abs(l.gP(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gP(n).gaI()-o.gaI())<0.15*k){j=o.gaN()
k=Math.max(j.a,l.gP(n).gaN().a)-Math.min(j.b,l.gP(n).gaN().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.b1(n,o)
else B.a.p(i,A.b([o],r))}return i},
fC(a){var s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
rz(a){var s=!0
if(!(a>=1424&&a<=2303&&!A.wv(a)))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
wv(a){var s=!0
if(!(a>=48&&a<=57))if(!(a>=1632&&a<=1641))s=a>=1776&&a<=1785
return s},
rA(a){var s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.fC(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
r9(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.rR(o,b.geN())
s.toString
break A}s=a.c
r=a.d
r=new A.y(b.bU(s,r),b.bU(s,r))
s=r
break A}return s},
rn(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
wz(a){var s
A.k(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
yk(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.a,a3=A.q(a2,t.B)
B.a.al(a3,new A.oC())
s=t.jN
r=A.b([],s)
for(q=a3.length,p=t.t,o=0;o<a3.length;a3.length===q||(0,A.J)(a3),++o){n=a3[o]
for(m=n.w,l=m.length,k=null,j=0;j<m.length;m.length===l||(0,A.J)(m),++j,k=i){i=m[j]
if(k!=null&&k.c===i.c&&k.d===i.d&&k.b===i.b-1)B.a.gP(r).ip(0,i,n)
else{h=A.r9(i,n)
g=i.b
B.a.p(r,new A.aj(i,h.a,h.b,g,g,i.f,A.b([A.rn(i.a)],p)))}}}a3=t.gx
q=t.ar
f=new A.a1(r,a3.a(new A.oD()),q).gk(0)
e=new A.a1(r,a3.a(new A.oE()),q).gk(0)
d=e>f
s=A.b([],s)
for(a3=r.length,o=0;o<r.length;r.length===a3||(0,A.J)(r),++o){c=r[o]
if(B.a.ag(c.w,A.y6()))s.push(c)}a3=J.ae(a2)
if(a3.Z(a2,new A.oF())&&r.length===0||s.length<r.length*0.8)return new A.y("",d)
b=a3.aQ(a2,new A.oG(),t.V).ae(0,B.Q)
if(e===0){for(a=1;a<s.length;++a){a2=s[a]
a2.r=A.rB(s[a-1],a2,b,!1)}a0=s}else a0=A.wl(s,b,d)
a1=new A.bJ("")
for(a2=a0.length,o=0,a3="";o<a0.length;a0.length===a2||(0,A.J)(a0),++o){c=a0[o]
if(c.r)a1.a=a3+" "
a3=A.d6(c.w,0,null)
a3=a1.a+=a3}a2=B.h.dN(a1.v(0))
a3=A.ao(" {2,}")
return new A.y(A.b0(a2,a3," "),d)},
rB(a,b,c,d){var s,r,q
if(a.gdF()||b.gdF())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.d<b.d?new A.y(a,b):new A.y(b,a)
q=r.b
if(q.d!==r.a.e+1)return s>c*0.25
if(B.a.Z(A.b([a,b],t.jN),new A.lT())&&d)return s>c*0.2
return q.f&&s>c*0.05},
rY(a){var s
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
wl(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.jN,d=A.b([],e)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.J)(a),++r){q=a[r]
if(!A.fC(q.a.a))d.push(q)}s=A.b([],e)
for(p=a.length,r=0;r<a.length;a.length===p||(0,A.J)(a),++r){q=a[r]
if(A.fC(q.a.a))s.push(q)}p=t.ar
o=A.q(new A.a1(d,t.gx.a(new A.lX()),p),p.i("d.E"))
if(o.length===0)return a
B.a.al(s,new A.lY())
for(p=s.length,r=0;r<s.length;s.length===p||(0,A.J)(s),++r){n=s[r]
B.a.G(B.a.ae(o,new A.lZ(new A.lW(n),n)).w,n.w)}B.a.al(d,new A.m_())
s=A.b([],t.oa)
for(p=d.length,r=0;r<d.length;d.length===p||(0,A.J)(d),++r){m=d[r].a.a
if(A.rz(m))m=!0
else{l=!0
if(!A.rA(m))if(!(m>=48&&m<=57))if(!(m>=1632&&m<=1641))m=m>=1776&&m<=1785
else m=l
else m=l
else m=l
m=m?!1:null}s.push(m)}for(k=0;p=s.length,k<p;++k){if(!(k>=0))return A.a(s,k)
if(s[k]!=null)continue
j=k
for(;;){m=j<p
if(!(m&&s[j]==null))break;++j}i=k>0?s[k-1]:c
B.a.aB(s,k,j,i==(m?s[j]:c)?i:c)
k=j-1}h=A.b([],t.iX)
for(k=0;k<d.length;++k){if(!(k<s.length))return A.a(s,k)
p=s[k]
p.toString
if(p){m=d[k].w
if(0>=m.length)return A.a(m,0)
B.a.m(m,0,A.rY(m[0]))}if(k>0){m=k-1
l=d.length
if(!(m<l))return A.a(d,m)
m=d[m]
if(!(k<l))return A.a(d,k)
g=A.rB(m,d[k],b,!0)}else g=!1
if(k!==0){m=s.length
if(!(k<m))return A.a(s,k)
l=s[k]
f=k-1
if(!(f>=0&&f<m))return A.a(s,f)
f=l!=s[f]
m=f}else m=!0
if(m){if(!(k<d.length))return A.a(d,k)
B.a.p(h,new A.fg(g,A.b([d[k]],e)))}else{m=d.length
if(p){l=k-1
if(!(l>=0&&l<m))return A.a(d,l)
l=d[l]
m=l}else{if(!(k<m))return A.a(d,k)
m=d[k]}m.r=g
if(p){p=B.a.gP(h)
if(!(k<d.length))return A.a(d,k)
B.a.dB(p.b,0,d[k])}else{p=B.a.gP(h)
if(!(k<d.length))return A.a(d,k)
B.a.p(p.b,d[k])}}}for(k=1;k<h.length;++k){d=B.a.ga4(h[c?k-1:k].b)
if(!(k<h.length))return A.a(h,k)
d.r=h[k].a}e=A.b([],e)
d=J.z(c?new A.bu(h,t.l_):h)
while(d.l())B.a.G(e,d.gn().b)
return e},
bV:function bV(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
U:function U(a,b,c,d,e,f,g,h,i,j){var _=this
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
jq:function jq(){},
jr:function jr(){},
c4:function c4(a){this.a=a},
ji:function ji(a){this.a=a},
jj:function jj(a){this.a=a},
jk:function jk(){},
jl:function jl(){},
jm:function jm(){},
jn:function jn(){},
jo:function jo(){},
jp:function jp(){},
o5:function o5(){},
o0:function o0(a){this.a=a},
o1:function o1(){},
o2:function o2(a){this.a=a},
o3:function o3(){},
o4:function o4(){},
lM:function lM(){},
kc:function kc(a,b){this.a=a
this.b=b},
kd:function kd(){},
ke:function ke(){},
kf:function kf(){},
aj:function aj(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=!1
_.w=g},
oC:function oC(){},
oD:function oD(){},
oE:function oE(){},
oF:function oF(){},
oG:function oG(){},
lT:function lT(){},
lX:function lX(){},
lY:function lY(){},
lW:function lW(a){this.a=a},
lZ:function lZ(a,b){this.a=a
this.b=b},
m_:function m_(){},
ty(a,b,c){var s,r,q,p,o,n,m,l,k=A.bc(a),j=A.a2(t.S)
for(s=k.b,r=new A.R(s,s.r,s.e,A.f(s).i("R<1>")),q=t.G,p=k.a;r.l();){o=r.d
if(s.u(o)){n=s.h(0,o)
n.toString
n=new A.a0(p,n)
n.t()
n.t()
n.t()
m=n.T()}else m=null
if(q.b(m)&&B.ds.D(0,m.h(0,"Subtype"))&&!m.u("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.bc(b.$0())
return A.rZ(k,l,new A.oy(k,j,c,l))},
yc(a,b){var s=A.bc(a),r=s.b
if(!new A.Z(r,A.f(r).i("Z<1>")).Z(0,new A.ow(s)))return a
return A.rZ(s,A.bc(b.$0()),new A.ox())},
rZ(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.F(d,c),a=A.a2(d)
for(s=a0.b,r=A.f(s),q=new A.R(s,s.r,s.e,r.i("R<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.l();){k=q.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a0(m,j)
j.t()
j.t()
j.t()
i=j.T()}else i=null
if(n.u(k)){j=n.h(0,k)
j.toString
j=new A.a0(l,j)
j.t()
j.t()
j.t()
h=j.T()}else h=null
if(!o.b(i)||!J.D(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.rK(a0,i)
f=a2.$3(i,g,A.rK(a1,h))
if(A.dn(f)===A.dn(g))continue
j=A.eC(p,c)
j.G(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.cs(f,a)}if(b.a===0)return m
d=A.F(d,t._)
e=new A.bP(d)
e.eL(0,a0,b)
for(c=r.i("Z<1>"),c=a.bB(A.b8(new A.Z(s,c),c.i("d.E"))),c=A.aU(c,c.r,A.f(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.l();){p=c.d
if(p==null)p=s.a(p)
if(n.u(p)){o=n.h(0,p)
o.toString
o=new A.a0(l,o)
o.t()
o.t()
o.t()
o=o.T()}else o=null
if(o!=null){o=n.h(0,p)
o.toString
m=r.h(0,p)
m.toString
d.m(0,p,A.b([A.a_(l,o,m)],q))}}d=a0.d
d===$&&A.h()
return e.aK(d)},
rK(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.t){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a0(n,r)
r.t()
r.t()
r.t()
r=r.T()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.t){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a0(n,r)
r.t()
r.t()
r.t()
r=r.T()
m=r}else m=null}++l}return B.y},
wR(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.t)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.z(k),r=t.G,q=a.b,p=a.a;s.l();){o=s.gn()
if(o instanceof A.t){n=o.a
if(q.u(n)){n=q.h(0,n)
n.toString
n=new A.a0(p,n)
n.t()
n.t()
n.t()
n=n.T()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
oy:function oy(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ow:function ow(a){this.a=a},
ox:function ox(){},
pN(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.a2(t.S),h=a.d
h===$&&A.h()
h=h.h(0,"Root")
if(h instanceof A.t)h=a.h(0,h.a)
h.toString
s=t.f
r=[s.a(h).h(0,"Pages")]
for(h=t.j,q=a.b,p=a.a;o=r.length,o!==0;){if(0>=o)return A.a(r,-1)
n=r.pop()
if(!(n instanceof A.t)||!i.p(0,n.a))continue
o=n.a
if(q.u(o)){m=q.h(0,o)
m.toString
m=new A.a0(p,m)
m.t()
m.t()
m.t()
l=m.T()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.t){m=k.a
if(q.u(m)){m=q.h(0,m)
m.toString
m=new A.a0(p,m)
m.t()
m.t()
m.t()
m=m.T()
k=m}else k=null}if(h.b(k))B.a.G(r,J.ua(k))
else B.a.p(j,o)}return j},
tl(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.t){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a0(n,r)
r.t()
r.t()
r.t()
r=r.T()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.t){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a0(n,r)
r.t()
r.t()
r.t()
r=r.T()
m=r}else m=null}++l}return B.y},
p6(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.t)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.z(r),o=a.b,n=a.a;p.l();){m=p.gn()
if(m instanceof A.t){l=m.a
if(o.u(l)){l=o.h(0,l)
l.toString
l=new A.a0(n,l)
l.t()
l.t()
l.t()
l=l.T()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.r(B.e_))}else{k=f.h(0,g)
if(k instanceof A.t){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.d8($.dr())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.J)(q),++h){i.p(0,A.yn(a,q[h],Math.max(0,33554432-i.gk(0))))
i.hR(10)}return new A.kx(a,A.tl(a,f),new A.hi(i.b6())).iz()},
cS:function cS(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
iZ:function iZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kx:function kx(a,b,c){this.a=a
this.b=b
this.c=c},
ky:function ky(a){this.a=a},
kz:function kz(a){this.a=a},
r2(a){return new A.a7(a)},
uT(a){return a===32||a===10||a===13||a===9||a===12||a===0},
uS(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.uT(a)
break A}return s},
yn(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.e(B.dU)
s=new A.oH(a,g)
if(g.u("F"))throw A.e(B.dT)
r=s.$1("DecodeParms")
q=a.bw(b)
for(p=t.X,o=A.aN(s.$1("Filter"),0,p),n=J.z(o.a),m=o.b,o=new A.X(n,m,A.f(o).i("X<1>")),l=a.b,k=a.a;o.l();q=j){j=o.c
j=j>=0?new A.y(m+j,n.gn()):A.r(A.Y())
i=j.b
h=A.qk(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.t){j=j.a
if(l.u(j)){j=l.h(0,j)
j.toString
j=new A.a0(k,j)
j.t()
j.t()
j.t()
j=j.T()}else j=null}j=!B.dw.D(0,j)}else j=!1
if(j)throw A.e(B.e1)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.wm(q,c)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.wd(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.wc(q)
break A}j=A.r(A.r2("It is packed with "+A.N(i)+"."))}}if(q.length>c)throw A.e(B.dP)
return q},
wm(a,b){var s,r,q,p
try{s=B.be.hZ(a,b)
if(J.al(s)===0&&a.length>16)throw A.e(B.dV)
return s}catch(q){p=A.aE(q)
if(p instanceof A.a7)throw q
else{r=p
p=A.r2("It is damaged: "+A.N(r))
throw A.e(p)}}},
wd(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.af(a),r=s.i("p(G.E)").a(new A.lS()),s=new A.d7(B.e.gq(a),r,s.i("d7<G.E>"));s.l();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.eS(A.eT(r),16)
n.push(r==null?A.r(B.e0):r)}}if((n.length&1)===1)B.a.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.H(o))},
wc(a){var s,r,q,p=new A.d8($.dr()),o=A.b([],t.t),n=new A.lR(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.bX)
else if(q<33||q>117)throw A.e(B.dQ)
else{B.a.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.b6()},
a7:function a7(a){this.a=a},
cr:function cr(a,b){this.a=a
this.b=b},
aO:function aO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b6:function b6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hi:function hi(a){var _=this
_.a=a
_.b=0
_.c=$
_.d=0},
oH:function oH(a,b){this.a=a
this.b=b},
lS:function lS(){},
lR:function lR(a,b){this.a=a
this.b=b},
yf(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.r(B.bs)
s=$.pX()
if(!s.b.test(c))A.r(B.bp)
if(B.a3.a7(c).length>127)A.r(B.bk)}q.a=null
q.b=-4
r=A.ab(A.an(a,b),new A.oA(q,c,b,a),t.nh)
if(r==null)throw A.e(B.E)
q=p?null:A.uZ(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.kp(r,q,new A.cu(p),A.F(s,s),A.b([],t.eL)).iC()},
oA:function oA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vr(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.a.G(n,p)}n.push(41)
return new Uint8Array(A.H(n))},
r8(){return A.r(B.bH)},
aY(){return A.r(B.E)},
kp:function kp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
ks:function ks(a,b){this.a=a
this.b=b},
kt:function kt(){},
kq:function kq(a){this.a=a},
kr:function kr(){},
ai(a,b,c,d){var s,r=a.ci(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.k(r)],t.a),t.n)}},
bX(a,b,c,d){return A.ai(a,b.length,new A.j1(a,b,c,d),d)},
j2(a,b,c,d){return A.bX(a,J.bn(B.a0.gH(new Int32Array(A.H(b)))),c,d)},
hk(a,b,c,d){return A.bX(a,J.bn(B.z.gH(new Float32Array(A.H(b)))),c,d)},
dJ(a,b,c,d){var s=A.q(B.a3.a7(b),t.S)
s.push(0)
return A.bX(a,new Uint8Array(A.H(s)),c,d)},
p7(a,b,c,d){var s=A.q(new A.az(b),t.S)
s.push(0)
return A.bX(a,J.bn(B.q.gH(new Uint16Array(A.H(s)))),c,d)},
bt(a,b,c){return B.z.bs(J.u4(B.e.gH(new Uint8Array(A.H(a.ai(b,c*4))))))},
dI(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.ai(a,s,new A.j0(b,s,a),t.N)},
hj:function hj(){},
j1:function j1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
j0:function j0(a,b,c){this.a=a
this.b=b
this.c=c},
f0:function f0(a,b){this.a=a
this.b=b},
jz:function jz(a,b){this.a=a
this.b=b},
jy:function jy(a,b,c){this.a=a
this.b=b
this.c=c},
jx:function jx(a,b){this.a=a
this.b=b},
jw:function jw(a,b){this.a=a
this.b=b},
y7(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!(c>0&&b>0&&isFinite(c)&&isFinite(b)))throw A.e(B.bL)
s=A.t9(a,B.ai,88)
r=B.o.a7("q "+(B.c.aJ(c,2)+" 0 0 "+B.c.aJ(b,2)+" 0 0")+" cm /P Do Q")
q=new A.cu(A.b([],t.h))
p=A.b([],t.t)
o=new A.oe(q)
n=new A.od(p,q,o)
o.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
n.$1("<</Type/Catalog/Pages 2 0 R>>")
n.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
n.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+B.c.aJ(c,2)+" "+B.c.aJ(b,2)+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
n.$2("<</Length "+r.length+">>",r)
n.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
m=q.gk(0)
o.$1("xref\n0 "+(p.length+1)+"\n0000000000 65535 f \n")
for(l=p.length,k=0;j=p.length,k<j;p.length===l||(0,A.J)(p),++k)o.$1(B.h.cD(B.b.v(p[k]),10,"0")+" 00000 n \n")
o.$1("trailer\n<</Size "+(j+1)+"/Root 1 0 R>>\nstartxref\n"+m+"\n%%EOF\n")
return q.b6()},
t9(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.e(B.ah)
s=c*b*3
r=new Uint8Array(s)
for(q=d.length,p=0,o=0;p<q;p+=4){n=p+3
if(!(n<q))return A.a(d,n)
m=d[n]
for(n=255*(255-m),l=m===255,k=0;k<3;++k,o=h){j=p+k
if(!(j<q))return A.a(d,j)
i=d[j]
h=o+1
j=l?i:B.b.a0(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.et()
s.fw(e,B.e.gH(r),0,e,B.p,0,0,B.bQ,b,e,0,3,e,e,B.p,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.iI(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.cb(B.aT,B.a6)
q.f=q.cb(B.aO,B.a6)
q.r=q.cb(B.aH,B.aK)
q.w=q.cb(B.aL,B.aP)
q.hk()
q.fm(a1)
return q.i5(s,a0)},
oe:function oe(a){this.a=a},
od:function od(a,b,c){this.a=a
this.b=b
this.c=c},
yg(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.co.h(0,c)
h.toString
s=A.ab(A.an(a,b),new A.oB(a),t.iR)
r=s.a
q=s.b
p=A.F(t.S,t.gk)
for(o=A.xa(a,r).gaP(),o=o.gq(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.vs(r,l)
i=j==null?null:A.xb(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.rV(r,p):A.xk(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
rV(a,b){var s,r,q,p,o,n,m,l,k,j=A.F(t.S,t._),i=new A.bP(j)
for(s=a.b,r=new A.R(s,s.r,s.e,A.f(s).i("R<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.a_(q,l,k)],o))}else i.bc(0,n,m.a,m.b)}j=a.d
j===$&&A.h()
return i.aK(j)},
xk(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.rV(c,B.cm)
s=A.ab(A.an(a,b),new A.mJ(a,a0),t.m5)
r=c.b
q=A.f(r)
p=new A.Z(r,q.i("Z<1>")).ae(0,B.ab)
o=A.b([],t.t)
for(n=s.b,m=new A.R(n,n.r,n.e,A.f(n).i("R<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.u(j)){i=n.h(0,j)
i.toString
i=new A.a0(k,i)
i.t()
i.t()
i.t()
i=i.T()}else i=null
i=l.b(i)&&J.D(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.a.bj(o)
if(o.length!==a0.a)throw A.e(B.E)
n=t.S
h=A.eC(n,n)
A.uJ(h,new A.Z(a0,A.f(a0).i("Z<1>")),o)
n=A.F(n,t._)
g=new A.bP(n)
for(q=new A.R(r,r.r,r.e,q.i("R<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.u(j))continue
if(r.u(j)){i=r.h(0,j)
i.toString
i=new A.a0(o,i)
i.t()
i.t()
i.t()
f=i.T()}else f=null
if(!A.pO(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.a_(o,i,e)],k))}else{d=l.b(f)&&f.u("Length")
i=A.i1(f,h)
g.bc(0,j,i,d?c.bw(j):null)}}h.a6(0,new A.mK(s,g,a0))
r=c.d
r===$&&A.h()
return g.aK(r)},
xa(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.F(a,t._),a1=new A.bP(a0),a2=A.a2(a),a3=b.a=1
for(s=a5.b,r=new A.R(s,s.r,s.e,A.f(s).i("R<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a0(q,j)
j.t()
j.t()
j.t()
i=j.T()}else i=null
if(n.b(i)&&J.D(i.h(0,"Subtype"),"/Image")){j=A.am(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.N(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.bc(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.a_(q,j,h)],o))}for(k=A.pt(i),j=k.$ti,k=new A.dk(k.a(),j.i("dk<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.wa(a5,h))return B.cn
for(h=h.gaP(),h=h.gq(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.du.D(0,f))a5.cs(e,a2)
if(f==="UserUnit"){g=b.a
d=A.j5(A.N(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.F(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.h()
A.ab(A.an(a4,new A.bi(a1.aK(a),null)),new A.mA(b,a4,new A.mB(a4,a2,c)),t.P)
return c},
wa(a,b){return!b.u("G")&&B.a.Z(A.b(["TR","TR2"],t.s),new A.lN(a,b))},
pt(a){return new A.cx(A.wT(a),t.n3)},
wT(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$pt(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaD()
r=6
return b.eK(o.cp(o,A.tu(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.eK(J.u9(s,A.tu(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
vs(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.kv(a5,a4)
r=new A.kw(s)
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
if(j){h=J.C(o)
m=h.gk(o)===2
if(m){l=h.h(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.al(o)===2){f="/ICCBased"===(k?l:J.T(o,0))
if(f){g=J.T(o,1)
i=g instanceof A.t}}if(i){i=f?g:J.T(o,1)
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
a2=new A.ku(a5,a6,a4,a0,a1,p)
if(a2.d4("/JPXDecode"))return a4.u("Decode")?a3:a2
return B.a.D(B.c2,r.$1("BitsPerComponent"))?a2:a3},
xb(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bw(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.ap(s*q)):s
n=p?Math.max(1,B.c.ap(r*q)):r
if((b.c.u("SMask")?s*r:o*n)>25e6)return j
m=A.w6(a,b,o,n)
if(m==null)return j
l=A.t9(m,p?B.bU:B.ai,e)
k=!b.d4("/DCTDecode")&&!b.d4("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.fu(o,n,l)},
w6(a,b,c,d){var s,r
if(b.c.u("SMask")){s=A.rs(a,b.eP(!0),b.d,b.e)
if(!A.rI(s)){if(!A.xe(s))return null
return c===s.b&&d===s.c?s:A.x8(a,s,c,d)}}r=A.rs(a,b.eP(!1),c,d)
return A.rI(r)?r:null},
rs(a,b,c,d){return A.ab(A.an(a,new A.bi(b,null)),new A.lG(a,c,d),t.C)},
x8(a,b,c,d){return A.ab(A.dG(a),new A.my(a,b,c,d),t.C)},
rr(a,b,c,d){return A.pC(a,c,d,new A.lD(a,b,c,d),!1)},
rI(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
xe(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bZ(0,null,B.b.cQ(s.byteLength,q))*q
if(B.b.a8(p,4)!==0)A.r(A.aP("The number of bytes to view must be a multiple of 4",null))
o=J.oS(B.e.gH(s),s.byteOffset+0*q,B.b.a0(p,4))
n=new A.mE(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.t.ab(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.t.aB(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.i(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.t.ab(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.i(m)
m[g]=255}return k!=null},
oB:function oB(a){this.a=a},
mJ:function mJ(a,b){this.a=a
this.b=b},
mI:function mI(a,b,c){this.a=a
this.b=b
this.c=c},
mH:function mH(a,b,c){this.a=a
this.b=b
this.c=c},
mK:function mK(a,b,c){this.a=a
this.b=b
this.c=c},
mB:function mB(a,b,c){this.a=a
this.b=b
this.c=c},
mC:function mC(a,b,c){this.a=a
this.b=b
this.c=c},
mD:function mD(a,b){this.a=a
this.b=b},
mA:function mA(a,b,c){this.a=a
this.b=b
this.c=c},
mz:function mz(a,b,c){this.a=a
this.b=b
this.c=c},
lN:function lN(a,b){this.a=a
this.b=b},
ku:function ku(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kv:function kv(a,b){this.a=a
this.b=b},
kw:function kw(a){this.a=a},
lG:function lG(a,b,c){this.a=a
this.b=b
this.c=c},
lF:function lF(a,b,c){this.a=a
this.b=b
this.c=c},
my:function my(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mx:function mx(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lD:function lD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mE:function mE(a){this.a=a},
uZ(a,b,c){var s,r,q,p,o,n=A.ho(32),m=new A.j8(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.e3(A.oW(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.b.B(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.a.G(e,new A.az("Tadb"))
B.a.G(e,A.ho(4))
r=A.fA(k)
q=A.fA(j)
p=A.fA(h)
o=A.fA(g)
return new A.j7(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.fA(A.qV(f,new Uint8Array(16),e))+">>")},
qV(a,b,c){var s,r=A.q(b,t.S)
B.a.G(r,c)
s=new Uint8Array(A.H(r))
a.du(s)
return B.e.cN(s,16)},
qW(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.q(a,f)
B.a.G(e,b)
B.a.G(e,c)
s=new Uint8Array(A.H(B.au.a7(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.q(a,f)
B.a.G(p,s)
B.a.G(p,c)
o=A.oW(A.a_(s,0,16))
n=A.a_(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.a.G(m,p)
p=A.q(n,f)
B.a.G(p,m)
k=new Uint8Array(A.H(p))
new A.e3(o).du(k)
j=new Uint8Array(k.subarray(16,A.po(16,null,k.length)))
p=A.af(j)
o=new A.c1(j,0,16,p.i("c1<G.E>"))
o.dT(j,0,16,p.i("G.E"))
i=B.b.a8(o.ae(0,new A.j9()),3)
o=[B.au,B.bf,B.bg]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.en()
g=o.bK(h)
if(g.w)A.r(A.S("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.dW(j,0,p)
g.bd()
s=new Uint8Array(A.H(h.a.a))
if(q>=64){if(p===0)A.r(A.Y())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.po(0,32,s.length)))}},
ho(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.tI().iw(4294967296))
return J.bn(B.t.gH(new Uint32Array(A.H(r))))},
fA(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
j7:function j7(a,b){this.a=a
this.b=b},
j8:function j8(a){this.a=a},
j9:function j9(){},
bc(a){var s=t.S
s=new A.bb(a,A.F(s,s),A.F(s,s))
s.fz(a)
return s},
dn(a){var s,r,q,p
A:{if(a instanceof A.t){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaP(),r=r.gq(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.N(p)+" "+A.dn(a))}s="<<"+B.a.io(s)+">>"
break A}if(t.j.b(a)){s="["+J.i7(a,A.ye(),t.N).b5(0," ")+"]"
break A}s=A.N(a)
break A}return s},
pO(a,b){var s
A:{if(a instanceof A.t){s=b.u(a.a)
break A}if(t.f.b(a)){s=a.gaD()
s=s.Z(s,new A.of(b))
break A}if(t.j.b(a)){s=J.pY(a,new A.og(b))
break A}s=!1
break A}return s},
i1(a,b){var s,r,q
A:{if(a instanceof A.t){s=a.a
r=b.h(0,s)
r=new A.t(r==null?s:r)
break A}if(t.f.b(a)){r=a.fb(0,new A.ou(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.z(a);q.l();)r.push(A.i1(q.gn(),b))
break A}r=a
break A}return r},
vt(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
t:function t(a){this.a=a},
bb:function bb(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jb:function jb(){},
bP:function bP(a){this.a=a},
of:function of(a){this.a=a},
og:function og(a){this.a=a},
ou:function ou(a){this.a=a},
a0:function a0(a,b){this.a=a
this.b=b},
o7(){var s=0,r=A.wS(t.o),q,p,o
var $async$o7=A.xr(function(a,b){if(a===1)return A.vQ(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.vP(A.tv(A.cz(o.pdfAppStartPdfium()),t.X),$async$o7)
case 2:q=t.S
q=new A.o8(new A.f0(A.cz(o.pdfAppPdfium),A.F(q,q)))
if(typeof q=="function")A.r(A.aP("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.vV,q)
p[$.i3()]=q
o.onmessage=p
o.postMessage(A.pJ(A.am(["isReady",!0],t.N,t.y)),A.b([],t.kG))
return A.vR(null,r)}})
return A.vS($async$o7,r)},
o8:function o8(a){this.a=a},
tA(a){return v.mangledGlobalNames[a]},
xO(a){var s=A.td(a.dJ(a.gk(0)).fe(),1)
return s},
td(a,b){var s=A.vK(a,b)
return s},
vK(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
e+=f}f=B.b.a8(f,65521)
e=B.b.a8(e,65521)}return(e<<16|f)>>>0},
xP(a,b){var s,r,q,p=a.length
if(p>=32)return A.w4(a,b)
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
vU(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
w4(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.rW
if(c7==null)c7=$.rW=A.vU(B.w)
s=c8.length
r=J.pZ(B.e.gH(c8),c8.byteOffset,s)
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
bB(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gM(),l=a.gU(),k=l==null?null:l.gM()
if(k==null)k=a.gM()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.ga2():a.h(0,0)
b.m(0,0,A.dZ(!B.b2.D(0,k)?B.c.bf(r):r,k,m))}else if(n===2){r=s>2?a.ga2():a.h(0,0)
b.m(0,0,A.dZ(!B.b2.D(0,k)?B.c.bf(r):r,k,m))
b.m(0,1,A.dZ(s===2?a.h(0,1):a.gE(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.dZ(a.h(0,q),k,m))
else if(s===2){p=A.dZ(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.dZ(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.dZ(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
bC(a,b,c,d){var s,r=null,q=a.gU(),p=q==null?r:q.gM()
if(p==null)p=a.gM()
if(c==null)c=a.gM()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.a3()
return q}switch(c.a){case 3:s=new A.el(new Uint8Array(d))
return A.bB(a,s,0)
case 0:return A.bB(a,new A.eg(d,0),0)
case 1:return A.bB(a,new A.ei(d,0),0)
case 2:q=d<3?1:2
s=new A.ek(d,new Uint8Array(q))
return A.bB(a,s,0)
case 4:s=new A.eh(new Uint16Array(d))
return A.bB(a,s,0)
case 5:s=new A.ej(new Uint32Array(d))
return A.bB(a,s,0)
case 6:s=new A.ef(new Int8Array(d))
return A.bB(a,s,0)
case 7:s=new A.ed(new Int16Array(d))
return A.bB(a,s,0)
case 8:s=new A.ee(new Int32Array(d))
return A.bB(a,s,0)
case 9:s=new A.ea(new Uint16Array(d))
return A.bB(a,s,0)
case 10:s=new A.eb(new Float32Array(d))
return A.bB(a,s,0)
case 11:s=new A.ec(new Float64Array(d))
return A.bB(a,s,0)}},
ah(a){return a.gk(a)<3?a.gI():0.299*a.gI()+0.587*a.gO()+0.114*a.gN()},
ch(a){var s,r,q,p=$.pW()
p.$flags&2&&A.i(p)
p[0]=a
p=$.u_()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.au==null)A.aK()
r=s>>>23&511
p=$.qg.bR()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.uw(s)},
uw(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.b.bI(o+(B.b.Y(1,s-1)-1)+(B.b.b0(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
aK(){var s,r,q,p,o,n=$.au
if(n!=null)return n
s=new Uint32Array(65536)
$.au=J.u5(B.t.gH(s),0,null)
n=new Uint16Array(512)
$.qg.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.ux(r)
n=$.au
n.toString
return n},
ux(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
yd(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
try{s=null
switch(b4){case"inspect":s=A.xZ(b3,A.bs(b5.h(0,b0)))
break
case"arrange":r=A.b([],t.gy)
n=b5.h(0,"sources")
n.toString
l=t.j
n=J.z(l.a(n))
j=t.f
i=t.p
while(n.l()){q=n.gn()
g=q
g.toString
j.a(g)
e=g.h(0,"bytes")
e.toString
J.b1(r,new A.bi(i.a(e),A.fu(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.z(l.a(n))
j=t.q
while(n.l()){o=n.gn()
i=o
i.toString
a3=J.q0(l.a(i),j)
i=a3.a
g=J.C(i)
e=g.gk(i)===3
a4=a9
a5=a9
if(e){c=a3.$ti.y[1]
q=c.a(g.h(i,0))
a4=c.a(g.h(i,1))
a5=c.a(g.h(i,2))
a5=a5}else q=a9
if(!e)A.r(A.S(b2))
J.b1(p,new A.dH(J.oV(q),J.oV(a4),J.oV(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.xt(b3,r,p,A.pm(n))
break
case"copyForPrinter":s=A.xC(b3,A.bs(b5.h(0,b0)))
break
case"pictureToPdf":r=A.p8(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.ap(p)
n=b5.h(0,"height")
n.toString
s=A.y7(r,A.ap(n),p)
break
case"readFields":s=A.y9(b3,A.bs(b5.h(0,b0)))
break
case"fill":r=A.bs(b5.h(0,b0))
n=A.b([],t.fT)
p=b5.h(0,"values")
p.toString
l=t.j
p=J.z(l.a(p))
while(p.l()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.C(j)
g=i.gk(j)===3
a6=a9
a7=a9
if(g){b=i.h(j,0)
a6=i.h(j,1)
a7=i.h(j,2)}else b=a9
if(!g)A.r(A.S(b2))
b.toString
J.b1(n,new A.es(A.ay(b),A.fu(a6),A.rl(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.xL(b3,r,n,A.v6(p,l.a(j)))
break
case"readComments":s=A.y8(b3,A.bs(b5.h(0,b0)))
break
case"changeComments":r=A.bs(b5.h(0,b0))
l=A.b([],t.hd)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.z(n.a(p))
i=t.f
while(p.l()){k=p.gn()
g=k
g.toString
J.b1(l,i.a(g))}p=b5.h(0,"texts")
p.toString
g=t.N
p=i.a(p).dq(0,g,g)
i=b5.h(0,"removed")
i.toString
j=A.b8(J.q0(n.a(i),g),g)
s=A.xx(b3,r,l,j,p)
break
case"shrink":r=A.bs(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.yg(b3,r,A.ay(p))
break
case"crop":r=A.bs(b5.h(0,b0))
i=A.F(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.z(n.a(p))
l=t.u
while(p.l()){h=p.gn()
j=h
j.toString
j=J.T(n.a(j),0)
j.toString
j=B.c.A(A.ap(j))
g=A.b([],l)
e=J.T(h,1)
e.toString
e=J.z(n.a(e))
while(e.l()){f=e.gn()
c=f
c.toString
J.b1(g,A.ap(c))}J.e2(i,j,g)}s=A.xE(b3,r,i)
break
case"readPageItems":r=A.bs(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.ya(b3,r,B.c.A(A.ap(p)))
break
case"editPages":r=A.bs(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.z(t.j.a(p))
while(p.l()){d=p.gn()
J.b1(e,A.uR(d))}s=A.xJ(b3,r,e)
break
case"drawWithout":r=A.bs(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.A(A.ap(p))
c=A.a2(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.z(l.a(n))
while(n.l()){b=n.gn()
j=b
j.toString
J.b1(c,B.c.A(A.ap(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.z(l.a(n))
while(n.l()){a0=n.gn()
l=a0
l.toString
J.b1(a,A.ap(l))}n=b5.h(0,"scale")
n.toString
n=A.xI(b3,r,p,c,a,A.ap(n))
s=A.am(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.bs(b5.h(0,b0))
p=A.fu(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.yf(b3,r,p,A.pm(n))
break
default:r=A.cE(b4,"method",a9)
s=A.r(r)}a1=s
s=A.am(["value",a1],t.N,t.X)
return s}catch(a8){s=A.aE(a8)
if(s instanceof A.I){a2=s
s=a2
return A.am(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.p2.prototype={}
J.h6.prototype={
R(a,b){return a===b},
gF(a){return A.eR(a)},
v(a){return"Instance of '"+A.hn(a)+"'"},
gah(a){return A.cb(A.pr(this))}}
J.h8.prototype={
v(a){return String(a)},
gF(a){return a?519018:218159},
gah(a){return A.cb(t.y)},
$ia3:1,
$ip:1}
J.ez.prototype={
R(a,b){return null==b},
v(a){return"null"},
gF(a){return 0},
$ia3:1,
$iar:1}
J.eB.prototype={$iad:1}
J.cn.prototype={
gF(a){return 0},
v(a){return String(a)}}
J.hl.prototype={}
J.c7.prototype={}
J.bU.prototype={
v(a){var s=a[$.tE()]
if(s==null)s=a[$.i3()]
if(s==null)return this.ft(a)
return"JavaScript function for "+J.cd(s)},
$ibR:1}
J.dC.prototype={
gF(a){return 0},
v(a){return String(a)}}
J.dD.prototype={
gF(a){return 0},
v(a){return String(a)}}
J.w.prototype={
cn(a,b){return new A.bK(a,A.W(a).i("@<1>").K(b).i("bK<1,2>"))},
p(a,b){A.W(a).c.a(b)
a.$flags&1&&A.i(a,29)
a.push(b)},
iB(a,b){a.$flags&1&&A.i(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.ja(b,null))
return a.splice(b,1)[0]},
dB(a,b,c){A.W(a).c.a(c)
a.$flags&1&&A.i(a,"insert",2)
if(b<0||b>a.length)throw A.e(A.ja(b,null))
a.splice(b,0,c)},
bi(a,b,c){var s,r,q
A.W(a).i("d<1>").a(c)
a.$flags&2&&A.i(a,"setAll")
A.v0(b,0,a.length,"index")
for(s=J.z(c);s.l();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
dL(a,b){A.W(a).i("p(1)").a(b)
a.$flags&1&&A.i(a,16)
this.hw(a,b,!0)},
hw(a,b,c){var s,r,q,p,o
A.W(a).i("p(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.e(A.a5(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
bu(a,b){var s=A.W(a)
return new A.a1(a,s.i("p(1)").a(b),s.i("a1<1>"))},
cp(a,b,c){var s=A.W(a)
return new A.bO(a,s.K(c).i("d<1>(2)").a(b),s.i("@<1>").K(c).i("bO<1,2>"))},
G(a,b){var s
A.W(a).i("d<1>").a(b)
a.$flags&1&&A.i(a,"addAll",2)
if(Array.isArray(b)){this.fE(a,b)
return}for(s=J.z(b);s.l();)a.push(s.gn())},
fE(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.a5(a))
for(r=0;r<s;++r)a.push(b[r])},
bA(a){a.$flags&1&&A.i(a,"clear","clear")
a.length=0},
a6(a,b){var s,r
A.W(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.e(A.a5(a))}},
aQ(a,b,c){var s=A.W(a)
return new A.aB(a,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("aB<1,2>"))},
b5(a,b){var s,r=A.eD(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.N(a[s]))
return r.join(b)},
io(a){return this.b5(a,"")},
cF(a,b){return A.c2(a,0,A.hX(b,"count",t.S),A.W(a).c)},
aF(a,b){return A.c2(a,b,null,A.W(a).c)},
ae(a,b){var s,r,q
A.W(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.e(A.Y())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.e(A.a5(a))}return r},
dz(a,b,c,d){var s,r,q
d.a(b)
A.W(a).K(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.e(A.a5(a))}return r},
a_(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
by(a,b,c){var s=a.length
if(b>s)throw A.e(A.as(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.e(A.as(c,b,s,"end",null))
if(b===c)return A.b([],A.W(a))
return A.b(a.slice(b,c),A.W(a))},
cN(a,b){return this.by(a,b,null)},
ga4(a){if(a.length>0)return a[0]
throw A.e(A.Y())},
gP(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.Y())},
gcL(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.e(A.Y())
throw A.e(A.uy())},
ab(a,b,c,d,e){var s,r,q,p
A.W(a).i("d<1>").a(d)
a.$flags&2&&A.i(a,5)
A.bZ(b,c,a.length)
s=c-b
if(s===0)return
A.aw(e,"skipCount")
r=A.f(d)
r=A.e7(J.dt(d.a,e),r.c,r.y[1])
r=A.q(r,A.f(r).i("d.E"))
r.$flags=1
q=r
if(s>q.length)throw A.e(A.qj())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
aB(a,b,c,d){var s,r,q=A.W(a)
q.i("1?").a(d)
a.$flags&2&&A.i(a,"fillRange")
A.bZ(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
Z(a,b){var s,r
A.W(a).i("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.a5(a))}return!1},
ag(a,b){var s,r
A.W(a).i("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.a5(a))}return!0},
gfc(a){return new A.bu(a,A.W(a).i("bu<1>"))},
al(a,b){var s,r,q,p,o,n=A.W(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.i(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.ws()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.aM()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.dY(b,2))
if(p>0)this.hx(a,p)},
bj(a){return this.al(a,null)},
hx(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
c_(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.D(a[s],b))return s}return-1},
D(a,b){var s
for(s=0;s<a.length;++s)if(J.D(a[s],b))return!0
return!1},
gJ(a){return a.length===0},
v(a){return A.p1(a,"[","]")},
gq(a){return new J.cF(a,a.length,A.W(a).i("cF<1>"))},
gF(a){return A.eR(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.i(a,"set length","change the length of")
if(b<0)throw A.e(A.as(b,0,null,"newLength",null))
if(b>a.length)A.W(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.e(A.hY(a,b))
return a[b]},
m(a,b,c){A.W(a).c.a(c)
a.$flags&2&&A.i(a)
if(!(b>=0&&b<a.length))throw A.e(A.hY(a,b))
a[b]=c},
$iaF:1,
$iE:1,
$id:1,
$il:1}
J.h7.prototype={
iJ(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.hn(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.iH.prototype={}
J.cF.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.J(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iv:1}
J.cL.prototype={
ak(a,b){var s
A.ap(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcA(b)
if(this.gcA(a)===s)return 0
if(this.gcA(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcA(a){return a===0?1/a<0:a<0},
A(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.aC(""+a+".toInt()"))},
aO(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.aC(""+a+".ceil()"))},
bf(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.aC(""+a+".floor()"))},
ap(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.aC(""+a+".round()"))},
V(a,b,c){if(this.ak(b,c)>0)throw A.e(A.cB(b))
if(this.ak(a,b)<0)return b
if(this.ak(a,c)>0)return c
return a},
aJ(a,b){var s
if(b>20)throw A.e(A.as(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcA(a))return"-"+s
return s},
v(a){if(a===0&&1/a<0)return"-0.0"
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
cQ(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.eD(a,b)},
a0(a,b){return(a|0)===a?a/b|0:this.eD(a,b)},
eD(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.aC("Result of truncating division is "+A.N(s)+": "+A.N(a)+" ~/ "+b))},
Y(a,b){if(b<0)throw A.e(A.cB(b))
return b>31?0:a<<b>>>0},
bo(a,b){return b>31?0:a<<b>>>0},
bI(a,b){var s
if(b<0)throw A.e(A.cB(b))
if(a>0)s=this.bp(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
B(a,b){var s
if(a>0)s=this.bp(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
b0(a,b){if(0>b)throw A.e(A.cB(b))
return this.bp(a,b)},
bp(a,b){return b>31?0:a>>>b},
gah(a){return A.cb(t.q)},
$ib3:1,
$im:1,
$iu:1}
J.dB.prototype={
fk(a){return-a},
geY(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a0(q,4294967296)
s+=32}return s-Math.clz32(q)},
gah(a){return A.cb(t.S)},
$ia3:1,
$ic:1}
J.eA.prototype={
gah(a){return A.cb(t.V)},
$ia3:1}
J.cl.prototype={
eM(a,b){return new A.hO(b,a,0)},
f2(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.aq(a,r-s)},
fn(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.cM){s=b.e
s=!(s==null?b.e=b.fQ():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.fY(a,b)}},
fY(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.oR(b,a),s=s.gq(s),r=0,q=1;s.l();){p=s.gn()
o=p.gcM()
n=p.gco()
q=n-o
if(q===0&&r===o)continue
B.a.p(m,this.bk(a,r,o))
r=n}if(r<a.length||q>0)B.a.p(m,this.aq(a,r))
return m},
dR(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bk(a,b,c){return a.substring(b,A.bZ(b,c,a.length))},
aq(a,b){return this.bk(a,b,null)},
dN(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.uC(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.uD(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
aa(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.bd)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
cD(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aa(c,s)+a},
iq(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
D(a,b){return A.yh(a,b,0)},
ak(a,b){var s
A.ay(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
v(a){return a},
gF(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gah(a){return A.cb(t.N)},
gk(a){return a.length},
h(a,b){if(b>=a.length)throw A.e(A.hY(a,b))
return a[b]},
$iaF:1,
$ia3:1,
$ib3:1,
$ij_:1,
$io:1}
A.d8.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.C(b)
r=s.gk(b)
if(r===0)return
q=l.a+r
if(l.b.length<q)l.ed(q)
if(t.p.b(b))B.e.ao(l.b,l.a,q,b)
else for(p=0;p<r;++p){o=l.b
n=l.a+p
m=s.h(b,p)
o.$flags&2&&A.i(o)
if(!(n>=0&&n<o.length))return A.a(o,n)
o[n]=m}l.a=q},
hR(a){var s=this,r=s.b,q=s.a
if(r.length===q)s.ed(q)
r=s.b
q=s.a
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=a
s.a=q+1},
ed(a){var s,r,q,p=a*2
if(p<1024)p=1024
else{s=p-1
s|=B.b.B(s,1)
s|=s>>>2
s|=s>>>4
s|=s>>>8
p=((s|s>>>16)>>>0)+1}r=new Uint8Array(p)
q=this.b
B.e.ao(r,0,q.length,q)
this.b=r},
b6(){var s,r=this
if(r.a===0)return $.dr()
s=J.bo(B.e.gH(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dr()
return s},
gk(a){return this.a},
$ioZ:1}
A.cu.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.H(b))
B.a.p(this.b,s)
this.a=this.a+s.length},
b6(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dr()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.bA(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.J)(s),++o,p=m){n=s[o]
m=p+n.length
B.e.ao(q,p,m,n)}l.a=0
B.a.bA(s)
return q},
gk(a){return this.a},
$ioZ:1}
A.cv.prototype={
gq(a){return new A.e8(J.z(this.gaT()),A.f(this).i("e8<1,2>"))},
gk(a){return J.al(this.gaT())},
gJ(a){return J.q5(this.gaT())},
aF(a,b){var s=A.f(this)
return A.e7(J.dt(this.gaT(),b),s.c,s.y[1])},
a_(a,b){return A.f(this).y[1].a(J.i6(this.gaT(),b))},
ga4(a){return A.f(this).y[1].a(J.ds(this.gaT()))},
gP(a){return A.f(this).y[1].a(J.oU(this.gaT()))},
D(a,b){return J.q2(this.gaT(),b)},
v(a){return J.cd(this.gaT())}}
A.e8.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iv:1}
A.cG.prototype={
gaT(){return this.a}}
A.f3.prototype={$iE:1}
A.f2.prototype={
h(a,b){return this.$ti.y[1].a(J.T(this.a,b))},
m(a,b,c){var s=this.$ti
J.e2(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.uc(this.a,b)},
p(a,b){var s=this.$ti
J.b1(this.a,s.c.a(s.y[1].a(b)))},
al(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.jY(this,b)
J.q6(this.a,s)},
ab(a,b,c,d,e){var s=this.$ti
J.ud(this.a,b,c,A.e7(s.i("d<2>").a(d),s.y[1],s.c),e)},
ao(a,b,c,d){return this.ab(0,b,c,d,0)},
$iE:1,
$il:1}
A.jY.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.bK.prototype={
cn(a,b){return new A.bK(this.a,this.$ti.i("@<1>").K(b).i("bK<1,2>"))},
gaT(){return this.a}}
A.bE.prototype={
dq(a,b,c){return new A.bE(this.a,this.$ti.i("@<1,2>").K(b).K(c).i("bE<1,2,3,4>"))},
u(a){return this.a.u(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
G(a,b){var s=this.$ti
this.a.G(0,new A.bE(s.i("x<3,4>").a(b),s.i("bE<3,4,1,2>")))},
af(a,b){return this.$ti.i("4?").a(this.a.af(0,b))},
a6(a,b){this.a.a6(0,new A.ig(this,this.$ti.i("~(3,4)").a(b)))},
ga5(){var s=this.$ti
return A.e7(this.a.ga5(),s.c,s.y[2])},
gaD(){var s=this.$ti
return A.e7(this.a.gaD(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gaP(){var s=this.a.gaP(),r=this.$ti.i("V<3,4>"),q=A.f(s)
return A.iR(s,q.K(r).i("1(d.E)").a(new A.ie(this)),q.i("d.E"),r)}}
A.ig.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.ie.prototype={
$1(a){var s=this.a.$ti
s.i("V<1,2>").a(a)
return new A.V(s.y[2].a(a.a),s.y[3].a(a.b),s.i("V<3,4>"))},
$S(){return this.a.$ti.i("V<3,4>(V<1,2>)")}}
A.cm.prototype={
v(a){return"LateInitializationError: "+this.a}}
A.az.prototype={
gk(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.jc.prototype={}
A.E.prototype={}
A.a6.prototype={
gq(a){var s=this
return new A.bq(s,s.gk(s),A.f(s).i("bq<a6.E>"))},
gJ(a){return this.gk(this)===0},
ga4(a){if(this.gk(this)===0)throw A.e(A.Y())
return this.a_(0,0)},
gP(a){var s=this
if(s.gk(s)===0)throw A.e(A.Y())
return s.a_(0,s.gk(s)-1)},
D(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.D(r.a_(0,s),b))return!0
if(q!==r.gk(r))throw A.e(A.a5(r))}return!1},
ag(a,b){var s,r,q=this
A.f(q).i("p(a6.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.a_(0,r)))return!1
if(s!==q.gk(q))throw A.e(A.a5(q))}return!0},
Z(a,b){var s,r,q=this
A.f(q).i("p(a6.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.a_(0,r)))return!0
if(s!==q.gk(q))throw A.e(A.a5(q))}return!1},
b5(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.N(p.a_(0,0))
if(o!==p.gk(p))throw A.e(A.a5(p))
for(r=s,q=1;q<o;++q){r=r+b+A.N(p.a_(0,q))
if(o!==p.gk(p))throw A.e(A.a5(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.N(p.a_(0,q))
if(o!==p.gk(p))throw A.e(A.a5(p))}return r.charCodeAt(0)==0?r:r}},
bu(a,b){return this.fs(0,A.f(this).i("p(a6.E)").a(b))},
aQ(a,b,c){var s=A.f(this)
return new A.aB(this,s.K(c).i("1(a6.E)").a(b),s.i("@<a6.E>").K(c).i("aB<1,2>"))},
ae(a,b){var s,r,q,p=this
A.f(p).i("a6.E(a6.E,a6.E)").a(b)
s=p.gk(p)
if(s===0)throw A.e(A.Y())
r=p.a_(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.a_(0,q))
if(s!==p.gk(p))throw A.e(A.a5(p))}return r},
aF(a,b){return A.c2(this,b,null,A.f(this).i("a6.E"))},
aW(a,b){var s=A.q(this,A.f(this).i("a6.E"))
return s},
bs(a){return this.aW(0,!0)}}
A.c1.prototype={
dT(a,b,c,d){var s,r=this.b
A.aw(r,"start")
s=this.c
if(s!=null){A.aw(s,"end")
if(r>s)throw A.e(A.as(r,0,s,"start",null))}},
gh2(){var s=J.al(this.a),r=this.c
if(r==null||r>s)return s
return r},
ghH(){var s=J.al(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.al(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a_(a,b){var s=this,r=s.ghH()+b
if(b<0||r>=s.gh2())throw A.e(A.h2(b,s.gk(0),s,null,"index"))
return J.i6(s.a,r)},
aF(a,b){var s,r,q=this
A.aw(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bN(q.$ti.i("bN<1>"))
return A.c2(q.a,s,r,q.$ti.c)},
cF(a,b){var s,r,q,p=this
A.aw(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.c2(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.c2(p.a,r,q,p.$ti.c)}},
aW(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.C(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.iG(0,n):J.qm(0,n)}r=A.eD(s,m.a_(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.m(r,q,m.a_(n,o+q))
if(m.gk(n)<l)throw A.e(A.a5(p))}return r},
bs(a){return this.aW(0,!0)}}
A.bq.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.C(q),o=p.gk(q)
if(r.b!==o)throw A.e(A.a5(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a_(q,s);++r.c
return!0},
$iv:1}
A.bW.prototype={
gq(a){var s=this.a
return new A.cP(s.gq(s),this.b,A.f(this).i("cP<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
ga4(a){var s=this.a
return this.b.$1(s.ga4(s))},
gP(a){var s=this.a
return this.b.$1(s.gP(s))},
a_(a,b){var s=this.a
return this.b.$1(s.a_(s,b))}}
A.bM.prototype={$iE:1}
A.cP.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iv:1}
A.aB.prototype={
gk(a){return J.al(this.a)},
a_(a,b){return this.b.$1(J.i6(this.a,b))}}
A.a1.prototype={
gq(a){return new A.bx(J.z(this.a),this.b,this.$ti.i("bx<1>"))},
aQ(a,b,c){var s=this.$ti
return new A.bW(this,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("bW<1,2>"))}}
A.bx.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iv:1}
A.bO.prototype={
gq(a){return new A.er(J.z(this.a),this.b,B.ar,this.$ti.i("er<1,2>"))}}
A.er.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.z(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iv:1}
A.eZ.prototype={
gq(a){return new A.d7(J.z(this.a),this.b,this.$ti.i("d7<1>"))}}
A.d7.prototype={
l(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.l()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iv:1}
A.c0.prototype={
aF(a,b){A.e4(b,"count",t.S)
A.aw(b,"count")
return new A.c0(this.a,this.b+b,A.f(this).i("c0<1>"))},
gq(a){var s=this.a
return new A.eW(s.gq(s),this.b,A.f(this).i("eW<1>"))}}
A.dz.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
aF(a,b){A.e4(b,"count",t.S)
A.aw(b,"count")
return new A.dz(this.a,this.b+b,this.$ti)},
$iE:1}
A.eW.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iv:1}
A.bN.prototype={
gq(a){return B.ar},
gJ(a){return!0},
gk(a){return 0},
ga4(a){throw A.e(A.Y())},
gP(a){throw A.e(A.Y())},
a_(a,b){throw A.e(A.as(b,0,0,"index",null))},
D(a,b){return!1},
ag(a,b){this.$ti.i("p(1)").a(b)
return!0},
Z(a,b){this.$ti.i("p(1)").a(b)
return!1},
bu(a,b){this.$ti.i("p(1)").a(b)
return this},
aQ(a,b,c){this.$ti.K(c).i("1(2)").a(b)
return new A.bN(c.i("bN<0>"))},
aF(a,b){A.aw(b,"count")
return this},
aW(a,b){var s=J.iG(0,this.$ti.c)
return s},
bs(a){return this.aW(0,!0)}}
A.eo.prototype={
l(){return!1},
gn(){throw A.e(A.Y())},
$iv:1}
A.cJ.prototype={
gk(a){return J.al(this.a)},
gJ(a){return J.q5(this.a)},
ga4(a){return new A.y(this.b,J.ds(this.a))},
a_(a,b){return new A.y(b+this.b,J.i6(this.a,b))},
D(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.dl(s)){A.k(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.bx()
n=J.dt(this.a,p-this.b)
q=n.gq(n)
return q.l()&&J.D(q.gn(),o)}return!1},
aF(a,b){A.e4(b,"count",t.S)
A.aw(b,"count")
return new A.cJ(J.dt(this.a,b),b+this.b,A.f(this).i("cJ<1>"))},
gq(a){return new A.X(J.z(this.a),this.b,A.f(this).i("X<1>"))}}
A.dy.prototype={
gP(a){var s,r=this.a,q=J.C(r),p=q.gk(r)
if(p<=0)throw A.e(A.Y())
s=q.gP(r)
if(p!==q.gk(r))throw A.e(A.a5(this))
return new A.y(p-1+this.b,s)},
D(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.dl(s)){A.k(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.bx()
q=o-this.b
m=this.a
p=J.C(m)
return q<p.gk(m)&&J.D(p.a_(m,q),n)}return!1},
aF(a,b){A.e4(b,"count",t.S)
A.aw(b,"count")
return new A.dy(J.dt(this.a,b),this.b+b,this.$ti)},
$iE:1}
A.X.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.y(this.b+s,this.a.gn()):A.r(A.Y())},
$iv:1}
A.ac.prototype={
sk(a,b){throw A.e(A.aC("Cannot change the length of a fixed-length list"))},
p(a,b){A.af(a).i("ac.E").a(b)
throw A.e(A.aC("Cannot add to a fixed-length list"))}}
A.bw.prototype={
m(a,b,c){A.f(this).i("bw.E").a(c)
throw A.e(A.aC("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.e(A.aC("Cannot change the length of an unmodifiable list"))},
p(a,b){A.f(this).i("bw.E").a(b)
throw A.e(A.aC("Cannot add to an unmodifiable list"))},
al(a,b){A.f(this).i("c(bw.E,bw.E)?").a(b)
throw A.e(A.aC("Cannot modify an unmodifiable list"))},
ab(a,b,c,d,e){A.f(this).i("d<bw.E>").a(d)
throw A.e(A.aC("Cannot modify an unmodifiable list"))},
ao(a,b,c,d){return this.ab(0,b,c,d,0)}}
A.dM.prototype={}
A.bu.prototype={
gk(a){return J.al(this.a)},
a_(a,b){var s=this.a,r=J.C(s)
return r.a_(s,r.gk(s)-1-b)}}
A.fs.prototype={}
A.y.prototype={$r:"+(1,2)",$s:1}
A.de.prototype={$r:"+bounds,type(1,2)",$s:2}
A.fd.prototype={$r:"+box,id(1,2)",$s:3}
A.fe.prototype={$r:"+bytes,dictionary(1,2)",$s:4}
A.ff.prototype={$r:"+dictionary,jpeg(1,2)",$s:5}
A.df.prototype={$r:"+dots,jpeg(1,2)",$s:6}
A.dR.prototype={$r:"+height,width(1,2)",$s:7}
A.fg.prototype={$r:"+isAfterGap,places(1,2)",$s:8}
A.dg.prototype={$r:"+isDownward,scale(1,2)",$s:9}
A.fh.prototype={$r:"+picture,rect(1,2)",$s:10}
A.dh.prototype={$r:"+(1,2,3)",$s:11}
A.fi.prototype={$r:"+above,number,object(1,2,3)",$s:12}
A.di.prototype={$r:"+above,page,value(1,2,3)",$s:13}
A.dS.prototype={$r:"+bytes,filter,number(1,2,3)",$s:14}
A.dj.prototype={$r:"+end,start,text(1,2,3)",$s:15}
A.dT.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:16}
A.fj.prototype={$r:"+end,first,pieces,start(1,2,3,4)",$s:17}
A.fk.prototype={
gk(a){return this.a[1]},
$r:"+file,length,pages,password,sum(1,2,3,4,5)",
$s:18}
A.dw.prototype={
dq(a,b,c){var s=A.f(this)
return A.qt(this,s.c,s.y[1],b,c)},
gJ(a){return this.gk(this)===0},
v(a){return A.p5(this)},
m(a,b,c){var s=A.f(this)
s.c.a(b)
s.y[1].a(c)
A.p_()},
af(a,b){A.p_()},
G(a,b){A.f(this).i("x<1,2>").a(b)
A.p_()},
gaP(){return new A.cx(this.i7(),A.f(this).i("cx<V<1,2>>"))},
i7(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaP(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga5(),o=o.gq(o),n=A.f(s),m=n.y[1],n=n.i("V<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.V(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
fb(a,b,c,d){var s=A.F(c,d)
this.a6(0,new A.im(this,A.f(this).K(c).K(d).i("V<1,2>(3,4)").a(b),s))
return s},
$ix:1}
A.im.prototype={
$2(a,b){var s=A.f(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.f(this.a).i("~(1,2)")}}
A.aA.prototype={
gk(a){return this.b.length},
geg(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
u(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.u(b))return null
return this.b[this.a[b]]},
a6(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.geg()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga5(){return new A.db(this.geg(),this.$ti.i("db<1>"))},
gaD(){return new A.db(this.b,this.$ti.i("db<2>"))}}
A.db.prototype={
gk(a){return this.a.length},
gJ(a){return 0===this.a.length},
gq(a){var s=this.a
return new A.c8(s,s.length,this.$ti.i("c8<1>"))}}
A.c8.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iv:1}
A.bG.prototype={
ba(){var s=this,r=s.$map
if(r==null){r=new A.cN(s.$ti.i("cN<1,2>"))
A.tb(s.a,r)
s.$map=r}return r},
u(a){return this.ba().u(a)},
h(a,b){return this.ba().h(0,b)},
a6(a,b){this.$ti.i("~(1,2)").a(b)
this.ba().a6(0,b)},
ga5(){var s=this.ba()
return new A.Z(s,A.f(s).i("Z<1>"))},
gaD(){var s=this.ba()
return new A.av(s,A.f(s).i("av<2>"))},
gk(a){return this.ba().a}}
A.dx.prototype={
p(a,b){A.f(this).c.a(b)
A.up()}}
A.aR.prototype={
gk(a){return this.b},
gJ(a){return this.b===0},
gc2(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.c8(s,s.length,r.$ti.i("c8<1>"))},
D(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
dM(a){return A.b8(this,this.$ti.c)}}
A.bg.prototype={
gk(a){return this.a.length},
gJ(a){return this.a.length===0},
gc2(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.c8(s,s.length,this.$ti.i("c8<1>"))},
ba(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cN(o.$ti.i("cN<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.J)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
D(a,b){return this.ba().u(b)},
dM(a){return A.b8(this,this.$ti.c)}}
A.h5.prototype={
R(a,b){if(b==null)return!1
return b instanceof A.bT&&this.a.R(0,b.a)&&A.pG(this)===A.pG(b)},
gF(a){return A.hg(this.a,A.pG(this),B.x,B.x)},
v(a){var s=B.a.b5([A.cb(this.$ti.c)],", ")
return this.a.v(0)+" with "+("<"+s+">")}}
A.bT.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.y0(A.n2(this.a),this.$ti)}}
A.j4.prototype={
$0(){return B.c.bf(1000*this.a.now())},
$S:13}
A.eV.prototype={}
A.js.prototype={
aV(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.eP.prototype={
v(a){return"Null check operator used on a null value"}}
A.ha.prototype={
v(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.hx.prototype={
v(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.iT.prototype={
v(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.eq.prototype={}
A.fm.prototype={
v(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ict:1}
A.aQ.prototype={
v(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.tB(r==null?"unknown":r)+"'"},
$ibR:1,
giL(){return this},
$C:"$1",
$R:1,
$D:null}
A.fJ.prototype={$C:"$0",$R:0}
A.fK.prototype={$C:"$2",$R:2}
A.hv.prototype={}
A.hu.prototype={
v(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.tB(s)+"'"}}
A.dv.prototype={
R(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dv))return!1
return this.$_target===b.$_target&&this.a===b.a},
gF(a){return(A.fD(this.a)^A.eR(this.$_target))>>>0},
v(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.hn(this.a)+"'")}}
A.hq.prototype={
v(a){return"RuntimeError: "+this.a}}
A.bh.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
ga5(){return new A.Z(this,A.f(this).i("Z<1>"))},
gaD(){return new A.av(this,A.f(this).i("av<2>"))},
gaP(){return new A.aG(this,A.f(this).i("aG<1,2>"))},
u(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.ii(a)},
ii(a){var s=this.d
if(s==null)return!1
return this.c0(this.dV(s,a),a)>=0},
G(a,b){A.f(this).i("x<1,2>").a(b).a6(0,new A.iJ(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.ij(b)},
ij(a){var s,r,q=this.d
if(q==null)return null
s=this.dV(q,a)
r=this.c0(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.f(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.dU(s==null?q.b=q.d5():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.dU(r==null?q.c=q.d5():r,b,c)}else q.il(b,c)},
il(a,b){var s,r,q,p,o=this,n=A.f(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.d5()
r=o.cz(a)
q=s[r]
if(q==null)s[r]=[o.d6(a,b)]
else{p=o.c0(q,a)
if(p>=0)q[p].b=b
else q.push(o.d6(a,b))}},
af(a,b){var s=this
if(typeof b=="string")return s.ev(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.ev(s.c,b)
else return s.ik(b)},
ik(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cz(a)
r=n[s]
q=o.c0(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.eH(p)
if(r.length===0)delete n[s]
return p.b},
a6(a,b){var s,r,q=this
A.f(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.a5(q))
s=s.c}},
dU(a,b,c){var s,r=A.f(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.d6(b,c)
else s.b=c},
ev(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.eH(s)
delete a[b]
return s.b},
ek(){this.r=this.r+1&1073741823},
d6(a,b){var s=this,r=A.f(s),q=new A.iM(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.ek()
return q},
eH(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.ek()},
cz(a){return J.b2(a)&1073741823},
dV(a,b){return a[this.cz(b)]},
c0(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
v(a){return A.p5(this)},
d5(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ip4:1}
A.iJ.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.f(this.a).i("~(1,2)")}}
A.iM.prototype={}
A.Z.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.R(s,s.r,s.e,this.$ti.i("R<1>"))},
D(a,b){return this.a.u(b)},
a6(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.e(A.a5(s))
r=r.c}}}
A.R.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a5(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iv:1}
A.av.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aH(s,s.r,s.e,this.$ti.i("aH<1>"))},
a6(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.e(A.a5(s))
r=r.c}}}
A.aH.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a5(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iv:1}
A.aG.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.cO(s,s.r,s.e,this.$ti.i("cO<1,2>"))}}
A.cO.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a5(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.V(s.a,s.b,r.$ti.i("V<1,2>"))
r.c=s.c
return!0}},
$iv:1}
A.cN.prototype={
cz(a){return A.xA(a)&1073741823},
c0(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1}}
A.nQ.prototype={
$1(a){return this.a(a)},
$S:133}
A.nR.prototype={
$2(a,b){return this.a(a,b)},
$S:75}
A.nS.prototype={
$1(a){return this.a(A.ay(a))},
$S:86}
A.a8.prototype={
v(a){return this.eF(!1)},
eF(a){var s,r,q,p,o,n=this.h8(),m=this.cd(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.qR(o):l+A.N(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
h8(){var s,r=this.$s
while($.kA.length<=r)B.a.p($.kA,null)
s=$.kA[r]
if(s==null){s=this.fP()
B.a.m($.kA,r,s)}return s},
fP(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.iF(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(j,q,r[s])}}j=A.uH(j,!1,k)
j.$flags=3
return j}}
A.aV.prototype={
cd(){return[this.a,this.b]},
R(a,b){if(b==null)return!1
return b instanceof A.aV&&this.$s===b.$s&&J.D(this.a,b.a)&&J.D(this.b,b.b)},
gF(a){return A.hg(this.$s,this.a,this.b,B.x)}}
A.bz.prototype={
cd(){return[this.a,this.b,this.c]},
R(a,b){var s=this
if(b==null)return!1
return b instanceof A.bz&&s.$s===b.$s&&J.D(s.a,b.a)&&J.D(s.b,b.b)&&J.D(s.c,b.c)},
gF(a){var s=this
return A.hg(s.$s,s.a,s.b,s.c)}}
A.dd.prototype={
cd(){return this.a},
R(a,b){if(b==null)return!1
return b instanceof A.dd&&this.$s===b.$s&&A.vu(this.a,b.a)},
gF(a){return A.hg(this.$s,A.A(this.a),B.x,B.x)}}
A.cM.prototype={
v(a){return"RegExp/"+this.a+"/"+this.b.flags},
gel(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.qo(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
fQ(){var s,r=this.a
if(!B.h.D(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
dw(a){var s=this.b.exec(a)
if(s==null)return null
return new A.f8(s)},
eM(a,b){return new A.hz(this,b,0)},
h5(a,b){var s,r=this.gel()
if(r==null)r=A.ft(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.f8(s)},
$ij_:1,
$iv1:1}
A.f8.prototype={
gcM(){return this.b.index},
gco(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$idE:1,
$ieU:1}
A.hz.prototype={
gq(a){return new A.hA(this.a,this.b,this.c)}}
A.hA.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.h5(l,s)
if(p!=null){m.d=p
o=p.gco()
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
$iv:1}
A.eY.prototype={
gco(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.e(A.ja(b,null))
return this.c},
$idE:1,
gcM(){return this.a}}
A.hO.prototype={
gq(a){return new A.hP(this.a,this.b,this.c)},
ga4(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.eY(r,s)
throw A.e(A.Y())}}
A.hP.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.eY(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iv:1}
A.jZ.prototype={
bR(){var s=this.b
if(s===this)throw A.e(A.iK(""))
return s}}
A.cp.prototype={
gah(a){return B.dB},
cm(a,b,c){A.bA(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
eU(a){return this.cm(a,0,null)},
eS(a,b,c){A.bA(a,b,c)
if(c==null)c=B.b.a0(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cl(a,b,c){A.bA(a,b,c)
if(c==null)c=B.b.a0(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
eT(a){return this.cl(a,0,null)},
ck(a,b,c){A.bA(a,b,c)
c=B.b.a0(a.byteLength-b,4)
return new Float32Array(a,b,c)},
eQ(a){return this.ck(a,0,null)},
hS(a,b,c){A.bA(a,b,c)
c=B.b.a0(a.byteLength-b,8)
return new Float64Array(a,b,c)},
eR(a){return this.hS(a,0,null)},
cj(a,b,c){A.bA(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
eO(a){return this.cj(a,0,null)},
$ia3:1,
$icp:1,
$ie5:1}
A.dF.prototype={$idF:1}
A.eK.prototype={
gH(a){if(((a.$flags|0)&2)!==0)return new A.hU(a.buffer)
else return a.buffer},
hl(a,b,c,d){var s=A.as(b,0,c,d,null)
throw A.e(s)},
e1(a,b,c,d){if(b>>>0!==b||b>c)this.hl(a,b,c,d)}}
A.hU.prototype={
cm(a,b,c){var s=A.qv(this.a,b,c)
s.$flags=3
return s},
eU(a){return this.cm(0,0,null)},
eS(a,b,c){var s=A.uO(this.a,b,c)
s.$flags=3
return s},
cl(a,b,c){var s=A.uP(this.a,b,c)
s.$flags=3
return s},
eT(a){return this.cl(0,0,null)},
ck(a,b,c){var s=A.uM(this.a,b,c)
s.$flags=3
return s},
eQ(a){return this.ck(0,0,null)},
eR(a){var s=A.uN(this.a,0,null)
s.$flags=3
return s},
cj(a,b,c){var s=A.uK(this.a,b,c)
s.$flags=3
return s},
eO(a){return this.cj(0,0,null)},
$ie5:1}
A.eE.prototype={
gah(a){return B.dC},
$ia3:1,
$ioY:1}
A.aI.prototype={
gk(a){return a.length},
ey(a,b,c,d,e){var s,r,q=a.length
this.e1(a,b,q,"start")
this.e1(a,c,q,"end")
if(b>c)throw A.e(A.as(b,0,c,null,null))
s=c-b
if(e<0)throw A.e(A.aP(e,null))
r=d.length
if(r-e<s)throw A.e(A.S("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaF:1,
$ib7:1}
A.cq.prototype={
h(a,b){A.ca(b,a,a.length)
return a[b]},
m(a,b,c){A.a9(c)
a.$flags&2&&A.i(a)
A.ca(b,a,a.length)
a[b]=c},
ab(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.i(a,5)
if(t.dQ.b(d)){this.ey(a,b,c,d,e)
return}this.dS(a,b,c,d,e)},
ao(a,b,c,d){return this.ab(a,b,c,d,0)},
$iE:1,
$id:1,
$il:1}
A.b9.prototype={
m(a,b,c){A.k(c)
a.$flags&2&&A.i(a)
A.ca(b,a,a.length)
a[b]=c},
ab(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.i(a,5)
if(t.aj.b(d)){this.ey(a,b,c,d,e)
return}this.dS(a,b,c,d,e)},
ao(a,b,c,d){return this.ab(a,b,c,d,0)},
$iE:1,
$id:1,
$il:1}
A.eF.prototype={
gah(a){return B.dD},
$ia3:1,
$iis:1}
A.eG.prototype={
gah(a){return B.dE},
$ia3:1,
$iit:1}
A.eH.prototype={
gah(a){return B.dF},
h(a,b){A.ca(b,a,a.length)
return a[b]},
$ia3:1,
$iiB:1}
A.eI.prototype={
gah(a){return B.dG},
h(a,b){A.ca(b,a,a.length)
return a[b]},
$ia3:1,
$iiC:1}
A.eJ.prototype={
gah(a){return B.dH},
h(a,b){A.ca(b,a,a.length)
return a[b]},
$ia3:1,
$iiD:1}
A.eL.prototype={
gah(a){return B.dJ},
h(a,b){A.ca(b,a,a.length)
return a[b]},
$ia3:1,
$iju:1}
A.eM.prototype={
gah(a){return B.dK},
h(a,b){A.ca(b,a,a.length)
return a[b]},
$ia3:1,
$idL:1}
A.eN.prototype={
gah(a){return B.dL},
gk(a){return a.length},
h(a,b){A.ca(b,a,a.length)
return a[b]},
$ia3:1,
$ijv:1}
A.cQ.prototype={
gah(a){return B.dM},
gk(a){return a.length},
h(a,b){A.ca(b,a,a.length)
return a[b]},
by(a,b,c){return new Uint8Array(a.subarray(b,A.po(b,c,a.length)))},
cN(a,b){return this.by(a,b,null)},
$ia3:1,
$icQ:1,
$iQ:1}
A.f9.prototype={}
A.fa.prototype={}
A.fb.prototype={}
A.fc.prototype={}
A.bv.prototype={
i(a){return A.fq(v.typeUniverse,this,a)},
K(a){return A.rh(v.typeUniverse,this,a)}}
A.hF.prototype={}
A.hR.prototype={
v(a){return A.aW(this.a,null)}}
A.hE.prototype={
v(a){return this.a}}
A.dU.prototype={$ic5:1}
A.jV.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:47}
A.jU.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:71}
A.jW.prototype={
$0(){this.a.$0()},
$S:46}
A.jX.prototype={
$0(){this.a.$0()},
$S:46}
A.kE.prototype={
fC(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.dY(new A.kF(this,b),0),a)
else throw A.e(A.aC("`setTimeout()` not found."))},
hV(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.e(A.aC("Canceling a timer."))}}
A.kF.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:4}
A.hB.prototype={
dr(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.dZ(a)
else{s=r.a
if(q.i("cH<1>").b(a))s.e0(a)
else s.e4(a)}},
ds(a,b){var s
if(b==null)b=A.id(a)
s=this.a
if(this.b)s.cV(new A.be(a,b))
else s.cS(new A.be(a,b))}}
A.lc.prototype={
$1(a){return this.a.$2(0,a)},
$S:24}
A.ld.prototype={
$2(a,b){this.a.$2(1,new A.eq(a,t.l.a(b)))},
$S:61}
A.mX.prototype={
$2(a,b){this.a(A.k(a),b)},
$S:66}
A.dk.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
hy(a,b){var s,r,q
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
o.d=null}q=o.hy(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.rb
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
o.a=A.rb
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.S("sync*"))}return!1},
eK(a){var s,r,q=this
if(a instanceof A.cx){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.p(r,q.a)
q.a=s
return 2}else{q.d=J.z(a)
return 2}},
$iv:1}
A.cx.prototype={
gq(a){return new A.dk(this.a(),this.$ti.i("dk<1>"))}}
A.be.prototype={
v(a){return A.N(this.a)},
$iaa:1,
gbJ(){return this.b}}
A.hD.prototype={
ds(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.S("Future already completed"))
s.cS(A.wr(a,b))},
f0(a){return this.ds(a,null)}}
A.f1.prototype={
dr(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.S("Future already completed"))
s.dZ(r.i("1/").a(a))}}
A.d9.prototype={
iu(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.di(s,t.iW.a(this.d),a.a,t.y,t.K)},
ie(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.hz(l,q,m,a.b,o,n,t.l)
else p=l.di(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.aE(s))){if((r.c&1)!==0)throw A.e(A.aP("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aP("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.ax.prototype={
fd(a,b,c){var s,r,q,p=this.$ti
p.K(c).i("1/(2)").a(a)
s=$.ag
if(s===B.D){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.e(A.cE(b,"onError",u.c))}else{r=p.c
a=s.eu(s,c.i("@<0/>").K(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.x2(b,s)}q=new A.ax(s,c.i("ax<0>"))
r=b==null?1:3
this.cR(new A.d9(q,r,a,b,p.i("@<1>").K(c).i("d9<1,2>")))
return q},
eE(a,b,c){var s,r=this.$ti
r.K(c).i("1/(2)").a(a)
s=new A.ax($.ag,c.i("ax<0>"))
this.cR(new A.d9(s,19,a,b,r.i("@<1>").K(c).i("d9<1,2>")))
return s},
hE(a){this.a=this.a&1|16
this.c=a},
ca(a){this.a=a.a&30|this.a&1
this.c=a.c},
cR(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.e.a(r.c)
if((s.a&24)===0){s.cR(a)
return}r.ca(s)}q=r.b
q.bS(q,new A.k2(r,a))}},
ep(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.e.a(m.c)
if((n.a&24)===0){n.ep(a)
return}m.ca(n)}l.a=m.cg(a)
s=m.b
s.bS(s,new A.k6(l,m))}},
cf(){var s=t.F.a(this.c)
this.c=null
return this.cg(s)},
cg(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
e4(a){var s,r=this
r.$ti.c.a(a)
s=r.cf()
r.a=8
r.c=a
A.dO(r,s)},
fO(a){var s=this.cf()
this.ca(a)
A.dO(this,s)},
cV(a){var s=this.cf()
this.hE(a)
A.dO(this,s)},
dZ(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("cH<1>").b(a)){this.e0(a)
return}this.fF(a)},
fF(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bS(s,new A.k4(r,a))},
e0(a){A.pc(this.$ti.i("cH<1>").a(a),this,!1)
return},
cS(a){var s
this.a^=2
s=this.b
s.bS(s,new A.k3(this,a))},
$icH:1}
A.k2.prototype={
$0(){A.dO(this.a,this.b)},
$S:4}
A.k6.prototype={
$0(){A.dO(this.b,this.a.a)},
$S:4}
A.k5.prototype={
$0(){A.pc(this.a.a,this.b,!0)},
$S:4}
A.k4.prototype={
$0(){this.a.e4(this.b)},
$S:4}
A.k3.prototype={
$0(){this.a.cV(this.b)},
$S:4}
A.k9.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dj(p,t.mY.a(q.d),t.z)}catch(o){s=A.aE(o)
r=A.dp(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.id(q)
n=k.a
n.c=new A.be(q,p)
q=n}q.b=!0
return}if(j instanceof A.ax&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.ax){m=k.b.a
l=new A.ax(m.b,m.$ti)
j.fd(new A.ka(l,m),new A.kb(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:4}
A.ka.prototype={
$1(a){this.a.fO(this.b)},
$S:47}
A.kb.prototype={
$2(a,b){A.ft(a)
t.l.a(b)
this.a.cV(new A.be(a,b))},
$S:69}
A.k8.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.di(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.aE(k)
r=A.dp(k)
q=s
p=r
if(p==null)p=A.id(q)
o=this.a
o.c=new A.be(q,p)
o.b=!0}},
$S:4}
A.k7.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.iu(s)&&p.a.e!=null){p.c=p.a.ie(s)
p.b=!1}}catch(o){r=A.aE(o)
q=A.dp(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.id(p)
m=l.b
m.c=new A.be(p,n)
p=m}p.b=!0}},
$S:4}
A.hC.prototype={}
A.hN.prototype={}
A.jE.prototype={
iD(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.dj(o,a,t.o)
return q}catch(p){s=A.aE(p)
r=A.dp(p)
o.d2(o,s,r)}},
eX(a,b){return new A.jG(this,this.es(this,b.i("0()").a(a),b),b)},
hT(a){return new A.jF(this,this.es(this,t.M.a(a),t.o))},
h(a,b){var s,r
while(!1){s=null.giS(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
d2(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.x6(b,c)
return}r=s.gdP()
q=r.giP()
p=$.ag
try{$.ag=q
s.ic(r,r.gd9(),a,b,c)
$.ag=p}catch(m){o=A.aE(m)
n=A.dp(m)
$.ag=p
l=b===o?c:n
q.d2(r,o,l)}},
dj(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.ag
if(r===a)return b.$0()
s=r
$.ag=a
try{r=b.$0()
return r}finally{$.ag=s}q=null.gdP()
return null.iQ(q,q.gd9(),a,b)},
di(a,b,c,d,e){var s,r,q
d.i("@<0>").K(e).i("1(2)").a(b)
e.a(c)
r=$.ag
if(r===a)return b.$1(c)
s=r
$.ag=a
try{r=b.$1(c)
return r}finally{$.ag=s}q=null.gdP()
return null.ic(q,q.gd9(),a,b,c)},
hz(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").K(f).K(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.ag
if(r===a)return b.$2(c,d)
s=r
$.ag=a
try{r=b.$2(c,d)
return r}finally{$.ag=s}q=null.gdP()
return null.iR(q,q.gd9(),a,b,c,d)},
es(a,b,c){c.i("0()").a(b)
return b},
eu(a,b,c,d){c.i("@<0>").K(d).i("1(2)").a(b)
return b},
er(a,b,c,d,e){c.i("@<0>").K(d).K(e).i("1(2,3)").a(b)
return b},
h3(a,b,c){return null},
bS(a,b){A.x7(a,t.M.a(b))
return},
e8(a,b,c){t.M.a(c)
return A.r_(b,B.D!==a?a.eX(c,t.o):c)}}
A.jG.prototype={
$0(){var s=this.a
return s.dj(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.jF.prototype={
$0(){return this.a.iD(this.b)},
$S:4}
A.mv.prototype={
$0(){A.uv(this.a,this.b)},
$S:4}
A.dP.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
ga5(){return new A.da(this,this.$ti.i("da<1>"))},
gaD(){var s=this.$ti
return A.iR(new A.da(this,s.i("da<1>")),new A.kh(this),s.c,s.y[1])},
u(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.fS(a)},
fS(a){var s=this.d
if(s==null)return!1
return this.b8(this.ec(s,a),a)>=0},
G(a,b){this.$ti.i("x<1,2>").a(b).a6(0,new A.kg(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.pd(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.pd(q,b)
return r}else return this.hc(b)},
hc(a){var s,r,q=this.d
if(q==null)return null
s=this.ec(q,a)
r=this.b8(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.dY(s==null?m.b=A.pe():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.dY(r==null?m.c=A.pe():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.pe()
p=A.fD(b)&1073741823
o=q[p]
if(o==null){A.pf(q,p,[b,c]);++m.a
m.e=null}else{n=m.b8(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.bM(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.bM(s.c,b)
else return s.dh(b)},
dh(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=A.fD(a)&1073741823
r=n[s]
q=o.b8(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
a6(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.e6()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.a5(m))}},
e6(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.eD(i.a,null,!1,t.z)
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
dY(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.pf(a,b,c)},
bM(a,b){var s
if(a!=null&&a[b]!=null){s=this.$ti.y[1].a(A.pd(a,b))
delete a[b];--this.a
this.e=null
return s}else return null},
ec(a,b){return a[A.fD(b)&1073741823]}}
A.kh.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.kg.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.dQ.prototype={
b8(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.da.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.f5(s,s.e6(),this.$ti.i("f5<1>"))},
D(a,b){return this.a.u(b)}}
A.f5.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.a5(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iv:1}
A.bk.prototype={
em(){return new A.bk(A.f(this).i("bk<1>"))},
gq(a){var s=this,r=new A.c9(s,s.r,A.f(s).i("c9<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gJ(a){return this.a===0},
gc2(a){return this.a!==0},
D(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.U.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.U.a(r[b])!=null}else return this.fR(b)},
fR(a){var s=this.d
if(s==null)return!1
return this.b8(s[this.cW(a)],a)>=0},
ga4(a){var s=this.e
if(s==null)throw A.e(A.S("No elements"))
return A.f(this).c.a(s.a)},
gP(a){var s=this.f
if(s==null)throw A.e(A.S("No elements"))
return A.f(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.f(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.dX(s==null?q.b=A.ph():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.dX(r==null?q.c=A.ph():r,b)}else return q.fD(b)},
fD(a){var s,r,q,p=this
A.f(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.ph()
r=p.cW(a)
q=s[r]
if(q==null)s[r]=[p.cU(a)]
else{if(p.b8(q,a)>=0)return!1
q.push(p.cU(a))}return!0},
af(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.bM(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.bM(s.c,b)
else return s.dh(b)},
dh(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.cW(a)
r=n[s]
q=o.b8(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.e3(p)
return!0},
dX(a,b){A.f(this).c.a(b)
if(t.U.a(a[b])!=null)return!1
a[b]=this.cU(b)
return!0},
bM(a,b){var s
if(a==null)return!1
s=t.U.a(a[b])
if(s==null)return!1
this.e3(s)
delete a[b]
return!0},
e2(){this.r=this.r+1&1073741823},
cU(a){var s,r=this,q=new A.hG(A.f(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.e2()
return q},
e3(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.e2()},
cW(a){return J.b2(a)&1073741823},
b8(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
$iqq:1}
A.hG.prototype={}
A.c9.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.a5(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iv:1}
A.G.prototype={
gq(a){return new A.bq(a,this.gk(a),A.af(a).i("bq<G.E>"))},
a_(a,b){return this.h(a,b)},
gJ(a){return this.gk(a)===0},
ga4(a){if(this.gk(a)===0)throw A.e(A.Y())
return this.h(a,0)},
gP(a){if(this.gk(a)===0)throw A.e(A.Y())
return this.h(a,this.gk(a)-1)},
D(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.D(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.e(A.a5(a))}return!1},
Z(a,b){var s,r
A.af(a).i("p(G.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.e(A.a5(a))}return!1},
bu(a,b){var s=A.af(a)
return new A.a1(a,s.i("p(G.E)").a(b),s.i("a1<G.E>"))},
aQ(a,b,c){var s=A.af(a)
return new A.aB(a,s.K(c).i("1(G.E)").a(b),s.i("@<G.E>").K(c).i("aB<1,2>"))},
cp(a,b,c){var s=A.af(a)
return new A.bO(a,s.K(c).i("d<1>(G.E)").a(b),s.i("@<G.E>").K(c).i("bO<1,2>"))},
ae(a,b){var s,r,q,p=this
A.af(a).i("G.E(G.E,G.E)").a(b)
s=p.gk(a)
if(s===0)throw A.e(A.Y())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gk(a))throw A.e(A.a5(a))}return r},
aF(a,b){return A.c2(a,b,null,A.af(a).i("G.E"))},
cF(a,b){return A.c2(a,0,A.hX(b,"count",t.S),A.af(a).i("G.E"))},
aW(a,b){var s,r,q,p,o=this
if(o.gJ(a)){s=J.iG(0,A.af(a).i("G.E"))
return s}r=o.h(a,0)
q=A.eD(o.gk(a),r,!0,A.af(a).i("G.E"))
for(p=1;p<o.gk(a);++p)B.a.m(q,p,o.h(a,p))
return q},
bs(a){return this.aW(a,!0)},
p(a,b){var s
A.af(a).i("G.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.m(a,s,b)},
cn(a,b){return new A.bK(a,A.af(a).i("@<G.E>").K(b).i("bK<1,2>"))},
al(a,b){var s,r=A.af(a)
r.i("c(G.E,G.E)?").a(b)
s=b==null?A.xy():b
A.ht(a,0,this.gk(a)-1,s,r.i("G.E"))},
aB(a,b,c,d){var s,r,q=A.af(a)
q.i("G.E?").a(d)
s=d==null?q.i("G.E").a(d):d
A.bZ(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
ab(a,b,c,d,e){var s,r,q,p,o
A.af(a).i("d<G.E>").a(d)
A.bZ(b,c,this.gk(a))
s=c-b
if(s===0)return
A.aw(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dt(d,e).aW(0,!1)
r=0}p=J.C(q)
if(r+s>p.gk(q))throw A.e(A.qj())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
ao(a,b,c,d){return this.ab(a,b,c,d,0)},
dA(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.D(this.h(a,s),b))return s
return-1},
c_(a,b){return this.dA(a,b,0)},
bi(a,b,c){var s,r
A.af(a).i("d<G.E>").a(c)
if(t.j.b(c))this.ao(a,b,b+c.length,c)
else for(s=J.z(c);s.l();b=r){r=b+1
this.m(a,b,s.gn())}},
gfc(a){return new A.bu(a,A.af(a).i("bu<G.E>"))},
v(a){return A.p1(a,"[","]")},
$iE:1,
$id:1,
$il:1}
A.L.prototype={
dq(a,b,c){var s=A.f(this)
return A.qt(this,s.i("L.K"),s.i("L.V"),b,c)},
a6(a,b){var s,r,q,p=A.f(this)
p.i("~(L.K,L.V)").a(b)
for(s=this.ga5(),s=s.gq(s),p=p.i("L.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
G(a,b){A.f(this).i("x<L.K,L.V>").a(b).a6(0,new A.iO(this))},
ff(a,b,c){var s,r=this,q=A.f(r)
q.i("L.K").a(a)
q.i("L.V(L.V)").a(b)
q.i("L.V()?").a(c)
if(r.u(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("L.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.e(A.cE(a,"key","Key not in map."))},
gaP(){var s=this.ga5(),r=A.f(this).i("V<L.K,L.V>"),q=A.f(s)
return A.iR(s,q.K(r).i("1(d.E)").a(new A.iP(this)),q.i("d.E"),r)},
fb(a,b,c,d){var s,r,q,p,o,n=A.f(this)
n.K(c).K(d).i("V<1,2>(L.K,L.V)").a(b)
s=A.F(c,d)
for(r=this.ga5(),r=r.gq(r),n=n.i("L.V");r.l();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
dL(a,b){var s,r,q,p,o,n=this,m=A.f(n)
m.i("p(L.K,L.V)").a(b)
s=A.b([],m.i("w<L.K>"))
for(r=n.ga5(),r=r.gq(r),m=m.i("L.V");r.l();){q=r.gn()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.p(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.J)(s),++o)n.af(0,s[o])},
u(a){return this.ga5().D(0,a)},
gk(a){var s=this.ga5()
return s.gk(s)},
gJ(a){var s=this.ga5()
return s.gJ(s)},
gaD(){return new A.f6(this,A.f(this).i("f6<L.K,L.V>"))},
v(a){return A.p5(this)},
$ix:1}
A.iO.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.i("L.K").a(a),r.i("L.V").a(b))},
$S(){return A.f(this.a).i("~(L.K,L.V)")}}
A.iP.prototype={
$1(a){var s=this.a,r=A.f(s)
r.i("L.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("L.V").a(s)
return new A.V(a,s,r.i("V<L.K,L.V>"))},
$S(){return A.f(this.a).i("V<L.K,L.V>(L.K)")}}
A.iQ.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.N(a)
r.a=(r.a+=s)+": "
s=A.N(b)
r.a+=s},
$S:44}
A.f6.prototype={
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
ga4(a){var s=this.a,r=s.ga5()
r=s.h(0,r.ga4(r))
return r==null?this.$ti.y[1].a(r):r},
gP(a){var s=this.a,r=s.ga5()
r=s.h(0,r.gP(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.ga5()
return new A.f7(r.gq(r),s,this.$ti.i("f7<1,2>"))}}
A.f7.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iv:1}
A.c_.prototype={
gJ(a){return this.gk(this)===0},
gc2(a){return this.gk(this)!==0},
G(a,b){var s
for(s=J.z(A.f(this).i("d<1>").a(b));s.l();)this.p(0,s.gn())},
bB(a){var s,r,q=this.dM(0)
for(s=this.gq(this);s.l();){r=s.gn()
if(a.D(0,r))q.af(0,r)}return q},
aQ(a,b,c){var s=A.f(this)
return new A.bM(this,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("bM<1,2>"))},
v(a){return A.p1(this,"{","}")},
bu(a,b){var s=A.f(this)
return new A.a1(this,s.i("p(1)").a(b),s.i("a1<1>"))},
ae(a,b){var s,r
A.f(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.l())throw A.e(A.Y())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
ag(a,b){var s
A.f(this).i("p(1)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
Z(a,b){var s
A.f(this).i("p(1)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
aF(a,b){return A.qY(this,b,A.f(this).c)},
ga4(a){var s=this.gq(this)
if(!s.l())throw A.e(A.Y())
return s.gn()},
gP(a){var s,r=this.gq(this)
if(!r.l())throw A.e(A.Y())
do s=r.gn()
while(r.l())
return s},
a_(a,b){var s,r
A.aw(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.h2(b,b-r,this,null,"index"))},
$iE:1,
$id:1,
$iaT:1}
A.fl.prototype={
bB(a){var s,r,q,p=this,o=p.em()
for(s=A.aU(p,p.r,A.f(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.D(0,q))o.p(0,q)}return o},
dM(a){var s=this.em()
s.G(0,this)
return s}}
A.hT.prototype={
a7(a){var s,r,q=a.length,p=A.bZ(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.cE(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.hS.prototype={
a7(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bZ(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.iu("Invalid value in input: "+p,null,null))
return this.fU(a,0,r)}}return A.d6(a,0,r)},
fU(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.eT((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.fI.prototype={$ibH:1}
A.e9.prototype={}
A.aq.prototype={
bK(a){A.f(this).i("bH<aq.T>").a(a)
throw A.e(A.aC("This converter does not support chunked conversions: "+this.v(0)))}}
A.fP.prototype={}
A.iw.prototype={
v(a){return"element"}}
A.fU.prototype={
fT(a,b,c){var s,r,q,p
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
case"/":break}if(p!=null){if(q==null)q=new A.bJ("")
if(r>b)q.a+=B.h.bk(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.h.bk(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.hb.prototype={
a9(a){var s
t.L.a(a)
s=B.bV.a7(a)
return s}}
A.hd.prototype={}
A.hc.prototype={}
A.hy.prototype={
a7(a){var s,r,q,p=a.length,o=A.bZ(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.kH(s)
if(r.h9(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.dm()}return B.e.by(s,0,r.b)}}
A.kH.prototype={
dm(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
hO(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.dm()
return!1}},
h9(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.hO(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.dm()}else if(n<=2047){m=k.b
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
A.fO.prototype={
$0(){var s=this
return A.r(A.aP("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:41}
A.b4.prototype={
R(a,b){if(b==null)return!1
return b instanceof A.b4&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gF(a){return A.hg(this.a,this.b,B.x,B.x)},
ak(a,b){var s
t.cs.a(b)
s=B.b.ak(this.a,b.a)
if(s!==0)return s
return B.b.ak(this.b,b.b)},
iI(){var s=this
if(s.c)return s
return new A.b4(s.a,s.b,!0)},
v(a){var s=this,r=A.qd(A.hm(s)),q=A.bL(A.qP(s)),p=A.bL(A.qL(s)),o=A.bL(A.qM(s)),n=A.bL(A.qO(s)),m=A.bL(A.qQ(s)),l=A.io(A.qN(s)),k=s.b,j=k===0?"":A.io(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
iH(){var s=this,r=A.hm(s)>=-9999&&A.hm(s)<=9999?A.qd(A.hm(s)):A.us(A.hm(s)),q=A.bL(A.qP(s)),p=A.bL(A.qL(s)),o=A.bL(A.qM(s)),n=A.bL(A.qO(s)),m=A.bL(A.qQ(s)),l=A.io(A.qN(s)),k=s.b,j=k===0?"":A.io(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ib3:1}
A.cg.prototype={
R(a,b){if(b==null)return!1
return b instanceof A.cg&&this.a===b.a},
gF(a){return B.b.gF(this.a)},
ak(a,b){return B.b.ak(this.a,t.jS.a(b).a)},
v(a){var s,r,q,p,o,n=this.a,m=B.b.a0(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.b.a0(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.b.a0(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.h.cD(B.b.v(n%1e6),6,"0")},
$ib3:1}
A.k0.prototype={
v(a){return this.aZ()}}
A.aa.prototype={
gbJ(){return A.uV(this)}}
A.fG.prototype={
v(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.ir(s)
return"Assertion failed"}}
A.c5.prototype={}
A.bp.prototype={
gcZ(){return"Invalid argument"+(!this.a?"(s)":"")},
gcY(){return""},
v(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.N(p),n=s.gcZ()+q+o
if(!s.a)return n
return n+s.gcY()+": "+A.ir(s.gdC())},
gdC(){return this.b}}
A.bY.prototype={
gdC(){return A.pn(this.b)},
gcZ(){return"RangeError"},
gcY(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.N(q):""
else if(q==null)s=": Not greater than or equal to "+A.N(r)
else if(q>r)s=": Not in inclusive range "+A.N(r)+".."+A.N(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.N(r)
return s}}
A.h1.prototype={
gdC(){return A.k(this.b)},
gcZ(){return"RangeError"},
gcY(){if(A.k(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ibY:1,
gk(a){return this.f}}
A.f_.prototype={
v(a){return"Unsupported operation: "+this.a}}
A.hw.prototype={
v(a){return"UnimplementedError: "+this.a}}
A.d5.prototype={
v(a){return"Bad state: "+this.a}}
A.fM.prototype={
v(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.ir(s)+"."}}
A.hh.prototype={
v(a){return"Out of Memory"},
gbJ(){return null},
$iaa:1}
A.eX.prototype={
v(a){return"Stack Overflow"},
gbJ(){return null},
$iaa:1}
A.k1.prototype={
v(a){return"Exception: "+this.a}}
A.bQ.prototype={
v(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.h.bk(e,0,75)+"..."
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
k=""}return g+l+B.h.bk(e,i,j)+k+"\n"+B.h.aa(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.N(f)+")"):g}}
A.d.prototype={
cn(a,b){return A.e7(this,A.f(this).i("d.E"),b)},
aQ(a,b,c){var s=A.f(this)
return A.iR(this,s.K(c).i("1(d.E)").a(b),s.i("d.E"),c)},
bu(a,b){var s=A.f(this)
return new A.a1(this,s.i("p(d.E)").a(b),s.i("a1<d.E>"))},
cp(a,b,c){var s=A.f(this)
return new A.bO(this,s.K(c).i("d<1>(d.E)").a(b),s.i("@<d.E>").K(c).i("bO<1,2>"))},
D(a,b){var s
for(s=this.gq(this);s.l();)if(J.D(s.gn(),b))return!0
return!1},
ae(a,b){var s,r
A.f(this).i("d.E(d.E,d.E)").a(b)
s=this.gq(this)
if(!s.l())throw A.e(A.Y())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
dz(a,b,c,d){var s,r
d.a(b)
A.f(this).K(d).i("1(1,d.E)").a(c)
for(s=this.gq(this),r=b;s.l();)r=c.$2(r,s.gn())
return r},
ag(a,b){var s
A.f(this).i("p(d.E)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
b5(a,b){var s,r,q=this.gq(this)
if(!q.l())return""
s=J.cd(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.cd(q.gn())
while(q.l())}else{r=s
do r=r+b+J.cd(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
Z(a,b){var s
A.f(this).i("p(d.E)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
aW(a,b){var s=A.f(this).i("d.E")
if(b)s=A.q(this,s)
else{s=A.q(this,s)
s.$flags=1
s=s}return s},
bs(a){return this.aW(0,!0)},
gk(a){var s,r=this.gq(this)
for(s=0;r.l();)++s
return s},
gJ(a){return!this.gq(this).l()},
aF(a,b){return A.qY(this,b,A.f(this).i("d.E"))},
ga4(a){var s=this.gq(this)
if(!s.l())throw A.e(A.Y())
return s.gn()},
gP(a){var s,r=this.gq(this)
if(!r.l())throw A.e(A.Y())
do s=r.gn()
while(r.l())
return s},
i8(a,b,c){var s,r=A.f(this)
r.i("p(d.E)").a(b)
r.i("d.E()?").a(c)
for(r=this.gq(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
a_(a,b){var s,r
A.aw(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.h2(b,b-r,this,null,"index"))},
v(a){return A.uz(this,"(",")")}}
A.f4.prototype={
a_(a,b){var s=this.a
if(0>b||b>=s)A.r(A.h2(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.V.prototype={
v(a){return"MapEntry("+A.N(this.a)+": "+A.N(this.b)+")"}}
A.ar.prototype={
gF(a){return A.n.prototype.gF.call(this,0)},
v(a){return"null"}}
A.n.prototype={$in:1,
R(a,b){return this===b},
gF(a){return A.eR(this)},
v(a){return"Instance of '"+A.hn(this)+"'"},
gah(a){return A.xT(this)},
toString(){return this.v(this)}}
A.hQ.prototype={
v(a){return""},
$ict:1}
A.jg.prototype={
gi4(){var s,r=this.b
if(r==null)r=$.p9.$0()
s=r-this.a
if($.pP()===1e6)return s
return s*1000}}
A.d4.prototype={
gq(a){return new A.hp(this.a)},
gP(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.e(A.S("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.ro(q,r)}return r}}
A.hp.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.ro(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iv:1}
A.bJ.prototype={
gk(a){return this.a.length},
v(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.iS.prototype={
v(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.o6.prototype={
$1(a){var s,r,q,p
if(A.rN(a))return a
s=this.a
if(s.u(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga5(),s=s.gq(s);s.l();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.m(0,a,p)
B.a.G(p,J.i7(a,this,t.z))
return p}else return a},
$S:10}
A.oh.prototype={
$1(a){return this.a.dr(this.b.i("0/?").a(a))},
$S:24}
A.oi.prototype={
$1(a){if(a==null)return this.a.f0(new A.iS(a===undefined))
return this.a.f0(a)},
$S:24}
A.nb.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.rM(a))return a
s=this.a
a.toString
if(s.u(a))return s.h(0,a)
if(a instanceof Date)return new A.b4(A.qe(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.e(A.aP("structured clone of RegExp",null))
if(a instanceof Promise)return A.tv(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.F(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.ae(o),q=s.gq(o);q.l();)n.push(A.t6(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.k(a.length)
for(s=J.C(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:10}
A.kk.prototype={
fA(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.e(A.aC("No source of cryptographically secure random numbers available."))},
iw(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.e(A.v_("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.i(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.k(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bo(B.cr.gH(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.fQ.prototype={}
A.ix.prototype={
fv(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.e(B.bN)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.e(B.bP)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.e(B.bO)
j=B.b.Y(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.jB.prototype={}
A.kZ.prototype={
i_(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.P
try{s=A.xV("zlib",!1,r,new A.l_(this,a,b,!1,!1))
return s}finally{a.sdn(q)}},
fX(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=a.c,h=a.d
h===$&&A.h()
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
if(B.b.a8(o*256+n,31)!==0)return!1
if((n>>>5&1)!==0){if(p-i<4)return!1
i=a.dK()
r=this.a
A.r(A.ic("zlib stream needs a preset dictionary"))
if(A.td(r,1)!==i)A.r(A.ic("zlib stream needs another preset dictionary"))}m=b instanceof A.cs&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cs(new Uint8Array(i),B.C)}l=new A.iz(a,i,!0)
l.hD(r)
l.hg()
k=l.c.bF()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.dK()
break A}if(!l.f){b.aX(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.aX(k)
return!1}a.dK()
s=k
break A}if(s!=null)b.aX(s)
return!0}}
A.l_.prototype={
$0(){var s=this
return s.a.fX(s.b,s.c,s.d,s.e)},
$S:106}
A.jD.prototype={}
A.l0.prototype={
i6(a,b,c,d,e){var s=b.a
b.a=B.P
try{this.hP(a,b,c,e)}finally{b.sdn(s)}},
hP(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.C(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.b.a8(q+o,31)!==0;)++p
b.C(o)
n=a.c
m=A.xO(a)
a.c=n
o=d==null?15:d
l=a.gk(0)
A.ut(a,this.a,l,6,b,o)
b.aY(m)}}
A.dN.prototype={
aZ(){return"_DeflateFlushMode."+this.b}}
A.ip.prototype={
hi(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.e(A.aP("Invalid Deflate parameters",null))
r=m.hd(a)
if(r==null)return!1
$.cf.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(c!=null&&c>=0){s=c+262
q=9
for(;;){if(!(q<d&&B.b.bo(1,q)<=s))break;++q}s=c+2
p=10
for(;;){if(!(p<14&&B.b.bo(1,p)<s))break;++p}o=p
d=q}else o=14
m.as=d
s=m.Q=B.b.bo(1,d)
m.at=s-1
m.db=15
m.cy=32768
m.dx=32767
m.dy=5
m.ax=new Uint8Array(s*2)
m.ch=new Uint16Array(s)
m.CW=new Uint16Array(32768)
s=m.y1=B.b.bo(1,o)
n=s*4
m.f=new Uint8Array(n)
m.r=n
m.cq=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.tZ()
s=m.R8
s.a=m.p2
s.c=$.tY()
s=m.RG
s.a=m.p3
s.c=$.tX()
m.aA=m.az=0
m.bY=8
m.ee()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
fZ(a){var s,r,q,p,o=this,n=o.x
n===$&&A.h()
if(n!==0)o.d0()
n=o.a
s=n.c
n=n.d
n===$&&A.h()
r=!0
if(s>=n){n=o.k2
n===$&&A.h()
if(n===0)n=a!==B.aa&&o.c!==666
else n=r}else n=r
if(n){switch($.cf.bR().e){case 0:q=o.h1(a)
break
case 1:q=o.h_(a)
break
case 2:q=o.h0(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.e3){o.ac(2,3)
n=$.oQ()
o.bz(256,n)
o.eW()
s=o.bY
s===$&&A.h()
r=o.aA
r===$&&A.h()
if(1+s+10-r<9){o.ac(2,3)
o.bz(256,n)
o.eW()}o.bY=7}else{o.eG(0,0,!1)
if(a===B.e4){n=o.cy
n===$&&A.h()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.h()
s.$flags&2&&A.i(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.d0()}}if(a!==B.a1)return 0
return 1},
ee(){var s=this,r=s.p1
r===$&&A.h()
B.q.aB(r,0,572,0)
r=s.p2
r===$&&A.h()
B.q.aB(r,0,60,0)
r=s.p3
r===$&&A.h()
B.q.aB(r,0,38,0)
r=s.p1
r.$flags&2&&A.i(r)
r[512]=1
s.y2=s.cr=s.aU=s.bD=0},
de(a,b){var s,r,q,p,o,n,m=this.ry
if(!(b>=0&&b<573))return A.a(m,b)
s=m[b]
r=b<<1>>>0
q=m.$flags|0
p=this.x2
for(;;){o=this.to
o===$&&A.h()
if(!(r<=o))break
if(r<o){o=r+1
if(!(o>=0&&o<573))return A.a(m,o)
o=m[o]
if(!(r>=0&&r<573))return A.a(m,r)
o=A.qf(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.qf(a,s,m[r],p))break
o=m[r]
q&2&&A.i(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.i(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
ew(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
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
if(m<q){p===$&&A.h()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.i(p)
p[l]=i+m}else if(s!==0){if(s!==n){p===$&&A.h()
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.i(p)
p[l]=i+1}p===$&&A.h()
l=p[32]
p.$flags&2&&A.i(p)
p[32]=l+1}else if(m<=10){p===$&&A.h()
l=p[34]
p.$flags&2&&A.i(p)
p[34]=l+1}else{p===$&&A.h()
l=p[36]
p.$flags&2&&A.i(p)
p[36]=l+1}}if(k===0){q=j
r=138}else if(s===k){q=j
r=6}else{r=7
q=4}n=s
m=0}},
fG(){var s,r,q=this,p=q.p1
p===$&&A.h()
s=q.p4.b
s===$&&A.h()
q.ew(p,s)
s=q.p2
s===$&&A.h()
p=q.R8.b
p===$&&A.h()
q.ew(s,p)
q.RG.cT(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.h()
s=$.pS()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.aU
p===$&&A.h()
q.aU=p+(3*(r+1)+5+5+4)
return r},
hA(a,b,c){var s,r,q,p,o=this
o.ac(a-257,5)
s=b-1
o.ac(s,5)
o.ac(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.h()
p=$.pS()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.ac(q[p],3)}q=o.p1
q===$&&A.h()
o.ex(q,a-1)
q=o.p2
q===$&&A.h()
o.ex(q,s)},
ex(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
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
i===$&&A.h()
if(!(m<78))return A.a(i,m)
h=i[m]
if(!(j<78))return A.a(i,j)
g.ac(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.h()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.ac(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.h()
g.ac(m[32]&65535,m[33]&65535)
g.ac(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.h()
g.ac(m[34]&65535,m[35]&65535)
g.ac(n-3,3)}else{m===$&&A.h()
g.ac(m[36]&65535,m[37]&65535)
g.ac(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
hs(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.h()
r=q.x
r===$&&A.h()
B.e.ab(s,r,r+c,a,b)
q.x=q.x+c},
aG(a){var s,r=this.f
r===$&&A.h()
s=this.x
s===$&&A.h()
this.x=s+1
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bz(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.ac(s&65535,b[r]&65535)},
ac(a,b){var s,r=this,q=r.aA
q===$&&A.h()
s=r.az
if(q>16-b){s===$&&A.h()
q=r.az=(s|B.b.Y(a,q)&65535)>>>0
r.aG(q)
r.aG(A.aZ(q,8))
r.az=A.aZ(a,16-r.aA)
r.aA=r.aA+(b-16)}else{s===$&&A.h()
r.az=(s|B.b.Y(a,q)&65535)>>>0
r.aA=q+b}},
bT(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.h()
s=n.cq
s===$&&A.h()
r=n.y2
r===$&&A.h()
r=s+r*2
s=A.aZ(a,8)
m.$flags&2&&A.i(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cq
m=n.y2
r=r+m*2+1
s.$flags&2&&A.i(s)
q=s.length
if(!(r<q))return A.a(s,r)
s[r]=a
r=n.xr
r===$&&A.h()
r+=m
if(!(r<q))return A.a(s,r)
s[r]=b
n.y2=m+1
if(a===0){m=n.p1
m===$&&A.h()
s=b*2
if(!(s>=0&&s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.i(m)
m[s]=r+1}else{m=n.cr
m===$&&A.h()
n.cr=m+1
m=n.p1
m===$&&A.h()
s=$.pU()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.i(m)
m[s]=r+1
r=n.p2
r===$&&A.h()
s=A.r4(a-1)*2
if(!(s<122))return A.a(r,s)
m=r[s]
r.$flags&2&&A.i(r)
r[s]=m+1}m=n.y2
if((m&8191)===0){s=n.k4
s===$&&A.h()
s=s>2}else s=!1
if(s){p=m*8
m=n.id
m===$&&A.h()
s=n.fr
s===$&&A.h()
for(o=0;o<30;++o){r=n.p2
r===$&&A.h()
q=o*2
if(!(q<122))return A.a(r,q)
q=r[q]
r=$.oP()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.aZ(p,3)
r=n.cr
r===$&&A.h()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.h()
return m===s-1},
e5(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.h()
if(j!==0){s=0
do{j=k.f
j===$&&A.h()
r=k.cq
r===$&&A.h()
r+=s*2
q=j.length
if(!(r<q))return A.a(j,r)
p=j[r];++r
if(!(r<q))return A.a(j,r)
o=p<<8&65280|j[r]&255
r=k.xr
r===$&&A.h()
r+=s
if(!(r<q))return A.a(j,r)
n=j[r]&255;++s
if(o===0)k.bz(n,a)
else{j=$.pU()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bz(m+256+1,a)
j=$.pT()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.tV()
if(!(m<j.length))return A.a(j,m)
k.ac(n-j[m],l)}--o
m=A.r4(o)
k.bz(m,b)
j=$.oP()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.tU()
if(!(m<j.length))return A.a(j,m)
k.ac(o-j[m],l)}}}while(s<k.y2)}k.bz(256,a)
if(513>=a.length)return A.a(a,513)
k.bY=a[513]},
fl(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.h()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.h()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.h()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.aZ(o,2)?0:1},
eW(){var s=this,r=s.aA
r===$&&A.h()
if(r===16){r=s.az
r===$&&A.h()
s.aG(r)
s.aG(A.aZ(r,8))
s.aA=s.az=0}else if(r>=8){r=s.az
r===$&&A.h()
s.aG(r)
s.az=A.aZ(s.az,8)
s.aA=s.aA-8}},
e_(){var s=this,r=s.aA
r===$&&A.h()
if(r>8){r=s.az
r===$&&A.h()
s.aG(r)
s.aG(A.aZ(r,8))}else if(r>0){r=s.az
r===$&&A.h()
s.aG(r)}s.aA=s.az=0},
b9(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.h()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.h()
m=r-m
r=n.k4
r===$&&A.h()
if(r>0){if(n.y===2)n.fl()
n.p4.cT(n)
n.R8.cT(n)
q=n.fG()
r=n.aU
r===$&&A.h()
p=A.aZ(r+3+7,3)
r=n.bD
r===$&&A.h()
o=A.aZ(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.eG(s,m,a)
else if(o===p){n.ac(2+(a?1:0),3)
n.e5($.oQ(),$.pV())}else{n.ac(4+(a?1:0),3)
m=n.p4.b
m===$&&A.h()
s=n.R8.b
s===$&&A.h()
n.hA(m+1,s+1,q+1)
s=n.p1
s===$&&A.h()
m=n.p2
m===$&&A.h()
n.e5(s,m)}n.ee()
if(a)n.e_()
n.fr=n.id
n.d0()},
h1(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.h()
s=m-5
s=65535>s?s:65535
for(m=a===B.aa;;){r=n.k2
r===$&&A.h()
if(r<=1){n.d_()
r=n.k2
q=r===0
if(q&&m)return 0
if(q)break}q=n.id
q===$&&A.h()
r=n.id=q+r
n.k2=0
q=n.fr
q===$&&A.h()
p=q+s
if(r>=p){n.k2=r-p
n.id=p
n.b9(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.h()
if(r-q>=o-262)n.b9(!1)}m=a===B.a1
n.b9(m)
return m?3:1},
eG(a,b,c){var s,r=this
r.ac(c?1:0,3)
r.e_()
r.bY=8
r.aG(b)
r.aG(A.aZ(b,8))
s=(~b>>>0)+65536&65535
r.aG(s)
r.aG(A.aZ(s,8))
s=r.ax
s===$&&A.h()
r.hs(s,a,b)},
d_(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
do{s=h.ay
s===$&&A.h()
r=h.k2
r===$&&A.h()
q=h.id
q===$&&A.h()
p=s-r-q
if(p===0&&q===0&&r===0){s=h.Q
s===$&&A.h()
p=s}else{s=h.Q
s===$&&A.h()
if(q>=s+s-262){r=h.ax
r===$&&A.h()
B.e.ab(r,0,s,r,s)
s=h.k1
o=h.Q
h.k1=s-o
h.id=h.id-o
s=h.fr
s===$&&A.h()
h.fr=s-o
s=h.cy
s===$&&A.h()
r=h.CW
r===$&&A.h()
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
s===$&&A.h()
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
r===$&&A.h()
if(s>=r)return
s=h.ax
s===$&&A.h()
l=h.hu(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.h()
i=B.b.Y(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.h()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
h_(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a===B.aa,r=0;;){q=i.k2
q===$&&A.h()
if(q<262){i.d_()
q=i.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=i.cx
q===$&&A.h()
p=i.dy
p===$&&A.h()
p=B.b.Y(q,p)
q=i.ax
q===$&&A.h()
o=i.id
o===$&&A.h()
n=o+2
if(!(n>=0&&n<q.length))return A.a(q,n)
n=q[n]
q=i.dx
q===$&&A.h()
q=((p^n&255)&q)>>>0
i.cx=q
n=i.CW
n===$&&A.h()
if(!(q<n.length))return A.a(n,q)
p=n[q]
r=p&65535
m=i.ch
m===$&&A.h()
l=i.at
l===$&&A.h()
l=(o&l)>>>0
m.$flags&2&&A.i(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.i(n)
n[q]=o}if(r!==0){q=i.id
q===$&&A.h()
p=i.Q
p===$&&A.h()
p=(q-r&65535)<=p-262
q=p}else q=!1
if(q){q=i.ok
q===$&&A.h()
if(q!==2)i.fx=i.ej(r)}q=i.fx
q===$&&A.h()
p=i.id
if(q>=3){p===$&&A.h()
k=i.bT(p-i.k1,q-3)
q=i.k2
p=i.fx
q-=p
i.k2=q
o=$.cf.b
if(o===$.cf)A.r(A.iK(""))
if(p<=o.b&&q>=3){q=i.fx=p-1
do{p=i.id=i.id+1
o=i.cx
o===$&&A.h()
n=i.dy
n===$&&A.h()
n=B.b.Y(o,n)
o=i.ax
o===$&&A.h()
m=p+2
if(!(m>=0&&m<o.length))return A.a(o,m)
m=o[m]
o=i.dx
o===$&&A.h()
o=((n^m&255)&o)>>>0
i.cx=o
m=i.CW
m===$&&A.h()
if(!(o<m.length))return A.a(m,o)
n=m[o]
r=n&65535
l=i.ch
l===$&&A.h()
j=i.at
j===$&&A.h()
j=(p&j)>>>0
l.$flags&2&&A.i(l)
if(!(j>=0&&j<l.length))return A.a(l,j)
l[j]=n
m.$flags&2&&A.i(m)
m[o]=p}while(q=i.fx=q-1,q!==0)
i.id=p+1}else{q=i.id=i.id+p
i.fx=0
p=i.ax
p===$&&A.h()
o=p.length
if(!(q>=0&&q<o))return A.a(p,q)
n=p[q]&255
i.cx=n
m=i.dy
m===$&&A.h()
m=B.b.Y(n,m);++q
if(!(q<o))return A.a(p,q)
q=p[q]
p=i.dx
p===$&&A.h()
i.cx=((m^q&255)&p)>>>0}}else{q=i.ax
q===$&&A.h()
p===$&&A.h()
if(!(p>=0&&p<q.length))return A.a(q,p)
k=i.bT(0,q[p]&255)
i.k2=i.k2-1
i.id=i.id+1}if(k)i.b9(!1)}s=a===B.a1
i.b9(s)
return s?3:1},
h0(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.aa,r=0;;){q=h.k2
q===$&&A.h()
if(q<262){h.d_()
q=h.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=h.cx
q===$&&A.h()
p=h.dy
p===$&&A.h()
p=B.b.Y(q,p)
q=h.ax
q===$&&A.h()
o=h.id
o===$&&A.h()
n=o+2
if(!(n>=0&&n<q.length))return A.a(q,n)
n=q[n]
q=h.dx
q===$&&A.h()
q=((p^n&255)&q)>>>0
h.cx=q
n=h.CW
n===$&&A.h()
if(!(q<n.length))return A.a(n,q)
p=n[q]
r=p&65535
m=h.ch
m===$&&A.h()
l=h.at
l===$&&A.h()
l=(o&l)>>>0
m.$flags&2&&A.i(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=p
n.$flags&2&&A.i(n)
n[q]=o}q=h.fx
q===$&&A.h()
h.k3=q
h.fy=h.k1
h.fx=2
p=!1
if(r!==0){o=$.cf.b
if(o===$.cf)A.r(A.iK(""))
if(q<o.b){q=h.id
q===$&&A.h()
p=h.Q
p===$&&A.h()
p=(q-r&65535)<=p-262
q=p}else q=p}else q=p
p=2
if(q){q=h.ok
q===$&&A.h()
if(q!==2){q=h.ej(r)
h.fx=q}else q=p
o=!1
if(q<=5)if(h.ok!==1){if(q===3){o=h.id
o===$&&A.h()
o=o-h.k1>4096}}else o=!0
if(o){h.fx=2
q=p}}else q=p
p=h.k3
if(p>=3&&q<=p){q=h.id
q===$&&A.h()
k=q+h.k2-3
j=h.bT(q-1-h.fy,p-3)
p=h.k2
q=h.k3
h.k2=p-(q-1)
q=h.k3=q-2
do{p=h.id=h.id+1
if(p<=k){o=h.cx
o===$&&A.h()
n=h.dy
n===$&&A.h()
n=B.b.Y(o,n)
o=h.ax
o===$&&A.h()
m=p+2
if(!(m>=0&&m<o.length))return A.a(o,m)
m=o[m]
o=h.dx
o===$&&A.h()
o=((n^m&255)&o)>>>0
h.cx=o
m=h.CW
m===$&&A.h()
if(!(o<m.length))return A.a(m,o)
n=m[o]
r=n&65535
l=h.ch
l===$&&A.h()
i=h.at
i===$&&A.h()
i=(p&i)>>>0
l.$flags&2&&A.i(l)
if(!(i>=0&&i<l.length))return A.a(l,i)
l[i]=n
m.$flags&2&&A.i(m)
m[o]=p}}while(q=h.k3=q-1,q!==0)
h.go=0
h.fx=2
h.id=p+1
if(j)h.b9(!1)}else{q=h.go
q===$&&A.h()
if(q!==0){q=h.ax
q===$&&A.h()
p=h.id
p===$&&A.h();--p
if(!(p>=0&&p<q.length))return A.a(q,p)
if(h.bT(0,q[p]&255))h.b9(!1)
h.id=h.id+1
h.k2=h.k2-1}else{h.go=1
q=h.id
q===$&&A.h()
h.id=q+1
h.k2=h.k2-1}}}s=h.go
s===$&&A.h()
if(s!==0){s=h.ax
s===$&&A.h()
q=h.id
q===$&&A.h();--q
if(!(q>=0&&q<s.length))return A.a(s,q)
h.bT(0,s[q]&255)
h.go=0}s=a===B.a1
h.b9(s)
return s?3:1},
ej(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.cf.bR().d,a0=b.id
a0===$&&A.h()
s=b.k3
s===$&&A.h()
r=b.Q
r===$&&A.h()
r-=262
q=a0>r?a0-r:0
p=$.cf.bR().c
r=b.at
r===$&&A.h()
o=b.ax
o===$&&A.h()
n=b.ch
n===$&&A.h()
m=b.id+258
l=a0+s
k=l-1
j=o.length
if(!(k>=0&&k<j))return A.a(o,k)
i=o[k]
if(!(l>=0&&l<j))return A.a(o,l)
h=o[l]
if(b.k3>=$.cf.bR().a)a=a>>>2
l=b.k2
l===$&&A.h()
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
hu(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.h()
s=r>=s}else s=!0
if(s)return 0
q=m.a.dJ(c)
p=q.gk(0)
if(p===0)return 0
o=q.fe()
n=o.length
if(p>n)p=n
B.e.ao(a,b,b+p,o)
m.e+=p
m.d=A.xP(o,m.d)
return p},
d0(){var s,r=this,q=r.x
q===$&&A.h()
s=r.f
s===$&&A.h()
r.b.c4(s,q)
s=r.w
s===$&&A.h()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
hd(a){switch(a){case 0:return new A.bj(0,0,0,0,0)
case 1:return new A.bj(4,4,8,4,1)
case 2:return new A.bj(4,5,16,8,1)
case 3:return new A.bj(4,6,32,32,1)
case 4:return new A.bj(4,4,16,16,2)
case 5:return new A.bj(8,16,32,32,2)
case 6:return new A.bj(8,16,128,128,2)
case 7:return new A.bj(8,32,128,256,2)
case 8:return new A.bj(32,128,258,1024,2)
case 9:return new A.bj(32,258,258,4096,2)}return null}}
A.bj.prototype={}
A.kj.prototype={
hb(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
a3===$&&A.h()
s=a2.c
s===$&&A.h()
r=s.a
q=s.b
p=s.c
o=s.e
for(s=a4.rx,n=s.$flags|0,m=0;m<=15;++m){n&2&&A.i(s)
s[m]=0}l=a4.ry
k=a4.x1
k===$&&A.h()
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
c===$&&A.h()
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
e=a4.aU
e===$&&A.h()
a4.aU=e+a*(m+b)
if(k){e=a4.bD
e===$&&A.h()
if(!(d<r.length))return A.a(r,d)
a4.bD=e+a*(r[d]+b)}}if(g===0)return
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
n===$&&A.h()
if(a1>n)continue
n=a1*2
k=n+1
if(!(k>=0&&k<i))return A.a(a3,k)
j=a3[k]
if(j!==m){e=a4.aU
e===$&&A.h()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.aU=e+(m-j)*a3[n]
a3.$flags&2&&A.i(a3)
a3[k]=m}--f}}},
cT(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0===$&&A.h()
s=a.c
s===$&&A.h()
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
f=a1.aU
f===$&&A.h()
a1.aU=f-1
if(i){f=a1.bD
f===$&&A.h();++h
if(!(h<r.length))return A.a(r,h)
a1.bD=f-r[h]}}a.b=j
for(k=B.b.a0(h,2);k>=1;--k)a1.de(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.i(p)
p[1]=i
a1.de(a0,1)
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
a1.de(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.hb(a1)
A.vg(a0,j,a1.rx)}}
A.kD.prototype={}
A.iz.prototype={
hD(a){return},
fV(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gk(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.aX(A.a_(p,s,s+r))
if(b>r)q.c.cJ(a,b-r)
return!0},
gaS(){var s=this.a
if(s==null)return s
s.d===$&&A.h()
return s},
hg(){var s,r,q,p=this
p.y=p.x=0
if(p.gaS()==null)return
s=p.c
if(!(s instanceof A.cs)){p.d=s
p.c=A.iY(B.C,32768)
p.w=0}try{for(;;){r=p.gaS()
q=r.c
r=r.d
r===$&&A.h()
if(!(q<r))break
if(!p.ho())return
p.eb(32768)}}finally{p.eb(0)
p.c=s
p.d=null}},
eb(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.lC.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.bF()
o.aX(A.a_(q,0,r))
p=A.iY(B.C,2097152)
p.aX(A.a_(q,r,null))
this.c=p},
ho(){var s,r,q,p=this,o=p.gaS()
if(o!=null){s=o.c
r=o.d
r===$&&A.h()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aH(3)
s=(q&1)===0
switch(B.b.B(q,1)){case 0:if(p.hq()===-1)return!1
break
case 1:if(p.e9($.tH(),$.tG())===-1)return!1
break
case 2:if(p.hp()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
aH(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.y,s<a){s=o.gaS()
r=s.c
s=s.d
s===$&&A.h()
if(r>=s)return-1
s=o.gaS()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.x
r=o.y
o.x=(s|B.b.Y(q,r))>>>0
o.y=r+8}r=o.x
p=B.b.bo(1,a)
o.x=B.b.bp(r,a)
o.y=s-a
return(r&p-1)>>>0},
dg(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.h()
s=a.b
while(m.y<s){r=m.gaS()
q=r.c
r=r.d
r===$&&A.h()
if(q>=r)break
r=m.gaS()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.x
q=m.y
m.x=(r|B.b.Y(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.b.Y(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.b.bp(r,n)
m.y-=n
return o&65535},
hq(){var s,r,q=this
q.y=q.x=0
s=q.aH(16)
if(s!==(q.aH(16)^65535)>>>0)return-1
if(s>q.gaS().gk(0))return-1
r=q.gaS().dJ(s)
q.c.dO(r)
return 0},
hp(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aH(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.aH(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.aH(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.aH(3)
if(o===-1)return-1
n=B.aQ[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.eC(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bo(B.e.gH(l),0,f)
j=J.bo(B.e.gH(l),f,s)
if(g.hh(n,m,l)===-1)return-1
i=g.eB(k)
n=i==null
h=n?null:g.eB(j)
if(n||h==null)return-1
return g.e9(i,h)},
eC(a,b){var s,r
t.L.a(a)
try{s=A.p0(a,b)
return s}catch(r){if(A.aE(r) instanceof A.bQ)throw r
else throw r}},
eB(a){return this.eC(a,!1)},
e9(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.dg(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.C(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.aS,r)
q=i.aH(B.aS[r])
if(q<0)return-1
if(!(r<29))return A.a(B.aR,r)
p=B.aR[r]+q
o=i.dg(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.aj,o)
n=i.aH(B.aj[o])
if(n<0)return-1
m=B.cg[o]+n
if(m>=1){l=i.c
l=m>l.gk(l)-i.w}else l=!0
if(l){if(!i.fV(m,p))return-1
continue}i.c.cJ(m,p)}while(l=i.y,l>=8){i.y=l-8
l=i.gaS()
k=l.c
if(1>=k)l.c=0
else{j=l.d
j===$&&A.h()
if(1<=k-j)l.c=j
else l.c=k-1}}return 0},
hh(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.dg(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.aH(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aH(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aH(7)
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
A.jA.prototype={
hZ(a,b){var s,r=null
t.L.a(a)
s=A.iY(B.C,b>=0&&b<32768?b:r)
this.i0(A.iA(a,B.C,r,r),s,b,!1,r,!1)
return s.bF()},
i0(a,b,c,d,e,f){return A.xF(b,c,new A.jC(this,a,!1,!1,e))}}
A.jC.prototype={
$1(a){var s=this
return A.yp(null).i_(s.b,a,s.d,s.e,s.c)},
$S:129}
A.he.prototype={
c9(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.e(A.oX("The decoded data is larger than the "+s+" bytes allowed"))}},
gk(a){return this.b.b},
C(a){this.c9(1)
this.b.C(a)},
c4(a,b){t.L.a(a)
this.c9(a.length)
this.b.c4(a,b)},
aX(a){return this.c4(a,null)},
dO(a){this.c9(a.gk(0))
this.b.dO(a)},
cJ(a,b){this.c9(b)
this.b.cJ(a,b)},
cO(a,b){return this.b.cO(a,b)}}
A.du.prototype={}
A.fE.prototype={}
A.fF.prototype={}
A.e6.prototype={
aZ(){return"ByteOrder."+this.b}}
A.k_.prototype={}
A.h3.prototype={
gk(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
fq(a,b){var s,r=this,q=r.b
if(q==null)return A.iA(A.b([],t.t),B.C,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.h()
a=s-b}return A.iA(q,r.a,a,b)},
cE(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
fe(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gk(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.e(A.as(q,0,r,"position",null))
return J.bo(B.e.gH(n),o.b.byteOffset+o.c,s)}}
A.h4.prototype={
dK(){var s=this,r=s.cE(),q=s.cE(),p=s.cE(),o=s.cE()
if(s.a===B.P)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dJ(a){var s=this,r=s.fq(a,s.c)
s.c=s.c+r.gk(0)
return r},
sdn(a){this.a=t.aO.a(a)}}
A.cs.prototype={
bF(){return J.bo(B.e.gH(this.c),this.c.byteOffset,this.b)},
C(a){var s,r,q=this
if(q.b===q.c.length)q.h6()
s=q.c
r=q.b++
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
c4(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.cc(r-p)
B.e.ao(q,s,r,a)
o.b+=b},
aX(a){return this.c4(a,null)},
dO(a){var s,r,q,p,o=this,n=a.gk(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.cc(r-p)
p=a.b
if(p!=null)B.e.ab(q,s,r,p,a.c)
o.b+=n
return},
cJ(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.cc(r-p)
o=s-a
if(a>=b)B.e.ab(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.i(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
cO(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.bo(B.e.gH(s.c),s.c.byteOffset+a,b-a)},
cc(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.e.ao(s,0,this.b,r)
this.c=s},
h6(){return this.cc(null)},
gk(a){return this.b}}
A.cR.prototype={
aY(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.P){s.C(q)
s.C(p)
s.C(o)
s.C(r)}else{s.C(r)
s.C(o)
s.C(p)
s.C(q)}},
bF(){return this.cO(0,this.gk(this))},
sdn(a){this.a=t.aO.a(a)}}
A.b5.prototype={
R(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.b5){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gF(a){return A.A(this.a)},
v(a){return A.wj(this.a)}}
A.en.prototype={$ibH:1}
A.cI.prototype={
a7(a){var s,r,q,p
t.L.a(a)
s=new A.en()
r=this.bK(s)
if(r.w)A.r(A.S("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.dW(a,0,p)
r.bd()
p=s.a
p.toString
return p}}
A.fT.prototype={
dW(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.e.ab(r,s,o,a,p)
n.e=o
return}B.e.ab(r,s,q,a,p)
p+=q-s
n.df()}},
df(){var s,r=this,q=r.f,p=r.c,o=B.ac===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.i(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.fg(q)},
bd(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.r(A.aC("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.i(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.e.aB(s,q,p,0)
j.df()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.e.aB(s,r,n,0)
m=B.b.a0(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.ac===s
p=n+4
k=r.$flags|0
if(s===B.R){k&2&&A.i(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.i(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.df()
j.e=0
s=j.a
r=j.fH()
if(s.a!=null)A.r(A.S("add may only be called once."))
s.a=new A.b5(r)},
fH(){var s,r,q,p,o,n,m
if(this.b===$.tF())return J.bn(B.t.gH(this.gdt()))
s=this.gdt()
r=s.byteLength
q=new Uint8Array(r)
p=J.i5(B.e.gH(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.i(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.hH.prototype={
bK(a){var s,r,q,p
t.E.a(a)
s=new Uint32Array(A.H(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.hI(s,r,a,B.R,J.i5(B.e.gH(q)),q,p,8)}}
A.hJ.prototype={
fg(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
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
A.hI.prototype={
gdt(){return this.y}}
A.hK.prototype={
bK(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.H(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.hr(s,r,q,a,B.R,J.i5(B.e.gH(p)),p,o,16)}}
A.hL.prototype={
bK(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.H(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.hs(s,r,q,a,B.R,J.i5(B.e.gH(p)),p,o,16)}}
A.hM.prototype={
gdt(){return J.oS(B.t.gH(this.y),0,this.gf1())},
fg(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
B.t.ao(r,12,28,q)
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
i=$.u0()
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
A.hr.prototype={
gf1(){return 12}}
A.hs.prototype={
gf1(){return 16}}
A.a4.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.h(0,this.a)},
$iv:1}
A.bF.prototype={
aZ(){return"ChannelOrder."+this.b}}
A.ea.prototype={
a3(){return new A.ea(new Uint16Array(A.H(this.a)))},
gM(){return B.M},
gk(a){return this.a.length},
gL(){return 1},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.au
r=r!=null?r:A.aK()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.ch(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s,r=this.a
if(!B.q.gJ(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.au
s=s!=null?s:A.aK()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.au
r=r!=null?r:A.aK()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.au
r=r!=null?r:A.aK()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.au
r=r!=null?r:A.aK()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.au
r=r!=null?r:A.aK()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gE(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.au
r=r!=null?r:A.aK()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.au
r=r!=null?r:A.aK()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga1(){return this.gE()/1},
ga2(){return this.a.length===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.eb.prototype={
a3(){return new A.eb(new Float32Array(A.H(this.a)))},
gM(){return B.J},
gk(a){return this.a.length},
gL(){return 1},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gI(){var s=this.a
if(!B.z.gJ(s)){if(0>=s.length)return A.a(s,0)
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
gE(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga1(){return this.gE()/1},
ga2(){var s=this.a,r=s.length
if(r===2)if(!B.z.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ah(this)
return s},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.ec.prototype={
a3(){return new A.ec(new Float64Array(A.H(this.a)))},
gM(){return B.K},
gk(a){return this.a.length},
gL(){return 1},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gI(){var s=this.a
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
gE(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga1(){return this.gE()/1},
ga2(){var s=this.a,r=s.length
if(r===2)if(!B.al.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ah(this)
return s},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.ed.prototype={
a3(){return new A.ed(new Int16Array(A.H(this.a)))},
gM(){return B.Y},
gk(a){return this.a.length},
gL(){return 32767},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s=this.a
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
gE(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gE()/32767},
ga2(){var s=this.a,r=s.length
if(r===2)if(!B.am.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ah(this)
return s},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.ee.prototype={
a3(){return new A.ee(new Int32Array(A.H(this.a)))},
gM(){return B.Z},
gk(a){return this.a.length},
gL(){return 2147483647},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s=this.a
if(!B.a0.gJ(s)){if(0>=s.length)return A.a(s,0)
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
gE(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gE()/2147483647},
ga2(){var s=this.a,r=s.length
if(r===2)if(!B.a0.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ah(this)
return s},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.ef.prototype={
a3(){return new A.ef(new Int8Array(A.H(this.a)))},
gM(){return B.X},
gk(a){return this.a.length},
gL(){return 127},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s=this.a
if(!B.an.gJ(s)){if(0>=s.length)return A.a(s,0)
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
gE(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gE()/127},
ga2(){var s=this.a,r=s.length
if(r===2)if(!B.an.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ah(this)
return s},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.eg.prototype={
a3(){var s=this.b
s===$&&A.h()
return new A.eg(this.a,s)},
gM(){return B.H},
gL(){return 1},
gU(){return null},
bl(a){var s
if(a<this.a){s=this.b
s===$&&A.h()
s=B.b.b0(s,7-a)&1}else s=0
return s},
fM(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.h()
this.b=b!==0?(s|B.b.Y(1,a))>>>0:(s&~(B.b.Y(1,a)&255))>>>0},
h(a,b){return this.bl(b)},
m(a,b,c){return this.fM(b,c)},
gI(){return this.bl(0)},
gO(){return this.bl(this.a===2?0:1)},
gN(){return this.bl(this.a===2?0:2)},
gE(){return this.bl(this.a===2?1:3)},
ga1(){return this.bl(this.a===2?1:3)/1},
ga2(){return this.a===2?this.bl(0):A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1,
gk(a){return this.a}}
A.eh.prototype={
a3(){return new A.eh(new Uint16Array(A.H(this.a)))},
gM(){return B.V},
gk(a){return this.a.length},
gL(){return 65535},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s=this.a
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
gE(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gE()/65535},
ga2(){var s=this.a,r=s.length
if(r===2)if(!B.q.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ah(this)
return s},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.ei.prototype={
a3(){var s=this.b
s===$&&A.h()
return new A.ei(this.a,s)},
gM(){return B.I},
gL(){return 3},
gU(){return null},
bm(a){var s
if(a<this.a){s=this.b
s===$&&A.h()
s=B.b.b0(s,6-(a<<1>>>0))&3}else s=0
return s},
fN(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.aI,a)
s=B.aI[a]
r=B.c.A(b)
q=this.b
q===$&&A.h()
this.b=(q&s|B.b.Y(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.bm(b)},
m(a,b,c){return this.fN(b,c)},
gI(){return this.bm(0)},
gO(){return this.bm(this.a===2?0:1)},
gN(){return this.bm(this.a===2?0:2)},
gE(){return this.bm(this.a===2?1:3)},
ga1(){return this.bm(this.a===2?1:3)/3},
ga2(){return this.a===2?this.bm(0):A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1,
gk(a){return this.a}}
A.ej.prototype={
a3(){return new A.ej(new Uint32Array(A.H(this.a)))},
gM(){return B.W},
gk(a){return this.a.length},
gL(){return 4294967295},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s=this.a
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
gE(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gE()/4294967295},
ga2(){var s=this.a,r=s.length
if(r===2)if(!B.t.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ah(this)
return s},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.ek.prototype={
a3(){return new A.ek(this.a,new Uint8Array(A.H(this.b)))},
gM(){return B.L},
gL(){return 15},
gU(){return null},
bn(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.b.b0(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.b.b0(s[1],4-((a&1)<<2))&15}}return s},
hB(a,b){var s,r,q,p
if(a>=this.a)return
s=B.b.V(B.c.A(b),0,15)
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
h(a,b){return this.bn(b)},
m(a,b,c){return this.hB(b,c)},
gI(){return this.bn(0)},
gO(){return this.bn(this.a===2?0:1)},
gN(){return this.bn(this.a===2?0:2)},
gE(){return this.bn(this.a===2?1:3)},
ga1(){return this.bn(this.a===2?1:3)/15},
ga2(){return this.a===2?this.bn(0):A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1,
gk(a){return this.a}}
A.el.prototype={
a3(){return new A.el(new Uint8Array(A.H(this.a)))},
gM(){return B.p},
gk(a){return this.a.length},
gL(){return 255},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s=this.a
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
gE(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
ga1(){return this.gE()/255},
ga2(){var s=this.a,r=s.length
if(r===2)if(!B.e.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ah(this)
return s},
gq(a){return new A.a4(this)},
R(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gF(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.em.prototype={
a3(){return new A.em(this.a)},
gM(){return B.p},
gk(a){return 4},
gL(){return 255},
gU(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.b.bp((this.a&B.b.bo(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gI(){return this.h(0,0)},
gO(){return this.h(0,1)},
gN(){return this.h(0,2)},
gE(){return this.h(0,3)},
ga1(){return this.gE()/255},
ga2(){return A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===q.gk(q)){s=b.gF(b)
r=A.q(q,A.f(q).i("d.E"))
s=s===A.A(r)}return s},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
$iK:1}
A.fN.prototype={
gE(){return 255},
ga1(){return 1},
gk(a){return 3}}
A.aL.prototype={
aZ(){return"Format."+this.b}}
A.fR.prototype={
c7(a){var s=$.u2()
if(!s.u(a))return"<unknown>"
return s.h(0,a).a},
v(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.R(s,s.r,s.e,A.f(s).i("R<1>")),q=t.S,p=t.r,o=t.N,n=t.c,m="";r.l();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.R(l,l.r,l.e,A.f(l).i("R<1>"));l.l();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.c7(j)+"\n"):m+("\t"+e.c7(j)+": "+i.v(0)+"\n")}for(l=k.b.a,j=new A.R(l,l.r,l.e,A.f(l).i("R<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.u(h))l.m(0,h,new A.ci(A.F(q,p),new A.bS(A.F(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.R(h,h.r,h.e,A.f(h).i("R<1>"));h.l();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.c7(f)+"\n"):m+("\t"+e.c7(f)+": "+i.v(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aK(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.am(19789)
a8.am(42)
a8.aY(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.ci(A.F(t.S,t.r),new A.bS(A.F(t.N,t.c))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.e.gJ(q)&&r!=null
if(p){r.m(0,513,A.qh(0))
r.m(0,514,A.qh(q.length))}else if(r!=null){o=r.a
o.af(0,513)
o.af(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.R(s,s.r,s.e,A.f(s).i("R<1>"));o.l();){m=o.d
if(m!=="ifd0")B.a.p(n,m)}o=t.N
m=t.S
l=A.F(o,m)
for(k=n.length,j=t.r,i=t.c,h=8,g=0;g<n.length;n.length===k||(0,A.J)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.u("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.cj(c))}else e.a.af(0,34665)
if(d.u("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.cj(c))}else e.a.af(0,40965)
if(d.u("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.cj(c))}else e.a.af(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aH(e,e.r,e.e,A.f(e).i("aH<2>"));e.l();){c=e.d
b=c.gb7().a
if(!(b<14))return A.a(B.B,b)
a=B.B[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.R(d,d.r,d.e,A.f(d).i("R<1>")),c=f+".";e.l();){b=e.d
if(!d.u(b))d.m(0,b,new A.ci(A.F(m,j),new A.bS(A.F(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aH(a0,a0.r,a0.e,A.f(a0).i("aH<2>"));b.l();){a0=b.d
a2=a0.gb7().a
if(!(a2<14))return A.a(B.B,a2)
a=B.B[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).bG(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.u("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.bG(c)}if(e.u("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.bG(c)}if(e.u("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.bG(c)}d=l.h(0,f)
d.toString
a6.eI(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.aY(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.aY(d)}a6.eJ(a8,a5)
for(d=new A.R(e,e.r,e.e,A.f(e).i("R<1>")),c=f+".";d.l();){b=d.d
if(!e.u(b))e.m(0,b,new A.ci(A.F(m,j),new A.bS(A.F(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.eI(a8,a0,b+2+12*a0.a.a+4)
a8.aY(0)
a6.eJ(a8,a0)}}if(p)a8.aX(q)
a8.b=a7},
eI(a,b,c){var s,r,q,p,o,n,m=b.a
a.am(m.a)
for(m=new A.R(m,m.r,m.e,A.f(m).i("R<1>"));m.l();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gb7()===B.N?B.m:r.gb7()
o=q&&r.gb7()===B.N?1:r.gk(r)
a.am(s)
a.am(p.a)
a.aY(o)
s=r.gb7().a
if(!(s<14))return A.a(B.B,s)
n=B.B[s]*r.gk(r)
if(n<=4){r.aK(a)
while(n<4){a.C(0);++n}}else{a.aY(c)
c+=n}}return c},
eJ(a,b){var s,r,q
for(s=b.a,s=new A.aH(s,s.r,s.e,A.f(s).i("aH<2>"));s.l();){r=s.d
q=r.gb7().a
if(!(q<14))return A.a(B.B,q)
if(B.B[q]*r.gk(r)>4)r.aK(a)}}}
A.fS.prototype={}
A.bS.prototype={
gJ(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aH(r,r.r,r.e,A.f(r).i("aH<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gJ(0)))return!1}return!0},
h(a,b){var s
A.ay(b)
s=this.a
if(!s.u(b))s.m(0,b,new A.ci(A.F(t.S,t.r),new A.bS(A.F(t.N,t.c))))
s=s.h(0,b)
s.toString
return s}}
A.ci.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.ck.prototype={
aZ(){return"IfdValueType."+this.b}}
A.dA.prototype={
v(a){return""},
R(a,b){var s=this
if(b==null)return!1
return b instanceof A.dA&&s.gb7()===b.gb7()&&s.gk(s)===b.gk(b)&&s.gF(s)===b.gF(b)},
gF(a){return 0},
bG(a){}}
A.cj.prototype={
gb7(){return B.m},
gk(a){return this.a.length},
R(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cj){s=this.a
r=b.a
s=s.length===r.length&&A.A(s)===A.A(r)}else s=!1
return s},
gF(a){return A.A(this.a)},
bG(a){var s=this.a
s.$flags&2&&A.i(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aK(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.aY(r[s])},
v(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.N(s)
return s}}
A.iq.prototype={}
A.h9.prototype={
aZ(){return"JpegChroma."+this.b}}
A.iI.prototype={
fm(a){a=B.b.A(B.b.V(a,1,100))
if(this.Q===a)return
this.hj(a<50?B.c.bf(5000/a):B.b.bf(200-a*2))
this.Q=a},
i5(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gcI()<1||b3.gcw()<1||b3.a==null)A.r(A.qi("Cannot encode an empty image"))
s=A.qw(!0)
b2.bb(s,216)
b2.bb(s,224)
s.am(16)
s.C(74)
s.C(70)
s.C(73)
s.C(70)
s.C(0)
s.C(1)
s.C(1)
s.C(0)
s.am(1)
s.am(1)
s.C(0)
s.C(0)
r=b3.e
b2.hM(s,r==null?b3.e=new A.fR(A.F(t.N,t.c)):r)
b2.hL(s)
r=b3.gcI()
q=b3.gcw()
b2.bb(s,192)
s.am(17)
s.C(8)
s.am(q)
s.am(r)
s.C(3)
s.C(1)
r=b4===B.ai
s.C(r?17:34)
s.C(0)
s.C(2)
s.C(17)
s.C(1)
s.C(3)
s.C(17)
s.C(1)
b2.hK(s)
b2.bb(s,218)
s.am(12)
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
p=b3.gcI()
o=b3.gcw()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.bL(b3,g,h,p,o,n,m,l,B.S)
f=b2.e
f===$&&A.h()
e=b2.r
e===$&&A.h()
k=b2.b_(s,n,r,k,f,e)
e=b2.f
e===$&&A.h()
f=b2.w
f===$&&A.h()
j=b2.b_(s,m,q,j,e,f)
i=b2.b_(s,l,q,i,b2.f,b2.w)}}else{r=t.pk
n=J.iF(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.iF(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.iF(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.bL(b3,g,h,p,o,e,a,a0,B.S)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.bL(b3,a1,h,p,o,a2,a3,a4,B.S)
a5=n[2]
a6=m[2]
a7=l[2]
b2.bL(b3,g,f,p,o,a5,a6,a7,B.S)
a8=n[3]
a9=m[3]
b0=l[3]
b2.bL(b3,a1,f,p,o,a8,a9,b0,B.S)
b2.ea(c,a,a3,a6,a9)
b2.ea(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.h()
a7=b2.r
a7===$&&A.h()
k=b2.b_(s,a8,r,b2.b_(s,a5,r,b2.b_(s,a2,r,b2.b_(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.h()
b0=b2.w
b0===$&&A.h()
j=b2.b_(s,c,q,j,a7,b0)
i=b2.b_(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.b3(s,B.b.Y(1,b1)-1,b1)
b2.bb(s,217)
return J.bo(B.e.gH(s.c),0,s.a)},
bL(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gM()===B.p){s=a.a
s=(s==null?c:s.gU())==null&&a.gdH()>=3}else s=!1
if(s){s=a.a
this.fI(J.bn(s.gH(s)),a.a.gaC(),a.gdH(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aE(m,n,q)
if(q==null)q=new A.dK()
l=q.gU()
l=l==null?c:l.gM()
k=(l==null?q.gM():l)!==B.p?q.aw(B.p):q
j=B.c.A(k.gI())
i=k.gk(k)<3?j:B.c.A(k.gO())
h=k.gk(k)<3?j:B.c.A(k.gN())
if(k.gk(k)===2||k.gk(k)>3){g=k.gk(k)===2?k.h(0,1)/k.gL():k.ga1()
f=1-g
j=B.b.V(B.c.ap(j*g+a6.h(0,0)*f),0,255)
i=B.b.V(B.c.ap(i*g+a6.h(0,1)*f),0,255)
h=B.b.V(B.c.ap(h*g+a6.h(0,2)*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
l=s[j]
e=i+256
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
d=h+512
if(!(d>=0&&d<2048))return A.a(s,d)
d=B.b.B(l+e+s[d],16)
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
l=B.b.B(d+e+s[l],16)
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
d=B.b.B(l+e+s[d],16)
a5.$flags&2&&A.i(a5)
if(!(p<64))return A.a(a5,p)
a5[p]=d-128}},
fI(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.h(0,0),a2=b4.h(0,1),a3=b4.h(0,2)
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
h=B.b.V(B.c.ap(h*d+a1*c),0,255)
f=B.b.V(B.c.ap(f*d+a2*c),0,255)
e=B.b.V(B.c.ap(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
g=a0[h]
b=f+256
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
a=e+512
if(!(a>=0&&a<2048))return A.a(a0,a)
a=B.b.B(g+b+a0[a],16)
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
g=B.b.B(a+b+a0[g],16)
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
a=B.b.B(g+b+a0[a],16)
b3.$flags&2&&A.i(b3)
if(!(n<64))return A.a(b3,n)
b3[n]=a-128}}},
ea(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.b.a8(r,8)<4?b:c
else q=B.b.a8(r,8)<4?d:e
p=(B.b.a0(B.b.a8(r,32),8)<<4>>>0)+(B.b.a8(r,4)<<1>>>0)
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
bb(a,b){a.C(255)
a.C(b&255)},
hj(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.c.bf((B.c9[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a_[q]
r&2&&A.i(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.c.bf((B.c1[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a_[n]
o&2&&A.i(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a_,i)
f=B.a_[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.aJ[h]
c=B.aJ[g]
l&2&&A.i(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.i(k)
k[i]=1/(f*d*c*8);++i}},
cb(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.ki(l,s)},
hk(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.i(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
h7(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
o=d5>0?B.c.A(d5+0.5):B.c.A(d5-0.5)
s.$flags&2&&A.i(s)
s[q]=o}return s},
hM(a,b){var s,r
if(b.gJ(0))return
s=A.qw(!1)
b.aK(s)
r=J.bo(B.e.gH(s.c),0,s.a)
this.bb(a,225)
a.am(r.length+8)
a.aY(1165519206)
a.am(0)
a.aX(r)},
hL(a){var s,r,q
this.bb(a,219)
a.am(132)
a.C(0)
for(s=this.a,r=0;r<64;++r)a.C(s[r])
a.C(1)
for(s=this.b,q=0;q<64;++q)a.C(s[q])},
hK(a){var s,r,q,p,o,n,m,l
this.bb(a,196)
a.am(418)
a.C(0)
for(s=0;s<16;){++s
a.C(B.aT[s])}for(r=0;r<=11;++r)a.C(B.a6[r])
a.C(16)
for(q=0;q<16;){++q
a.C(B.aH[q])}for(p=0;p<=161;++p)a.C(B.aK[p])
a.C(1)
for(o=0;o<16;){++o
a.C(B.aO[o])}for(n=0;n<=11;++n)a.C(B.a6[n])
a.C(17)
for(m=0;m<16;){++m
a.C(B.aL[m])}for(l=0;l<=161;++l)a.C(B.aP[l])},
b_(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.h7(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a_[r]
p=d[r]
s&2&&A.i(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.b3(a,a2.a[0],a2.b[0])
else{n=B.b.geY(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.b3(a,q[n],a2.b[n])
e.b3(a,A.uE(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.b3(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.b.B(j,4)
for(h=1;h<=i;++h)e.b3(a,q[240],p[240])
j&=15}g=c[k]
n=B.b.geY(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.b3(a,q[f],p[f])
e.b3(a,g>0?g:g+B.b.Y(1,n)-1,n)
l=k+1}if(m!==63)e.b3(a,q[0],p[0])
return s},
b3(a,b,c){var s,r,q=this
q.as=(B.b.Y(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.b.b0(q.as,s)&255
a.C(r)
if(r===255)a.C(0)}q.as=(q.as&B.b.Y(1,s)-1)>>>0}}
A.ki.prototype={
gk(a){return this.b}}
A.iv.prototype={
aZ(){return"FrameType."+this.b}}
A.et.prototype={
fw(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.a.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.e(A.qi("An Image can only have 1-4 channels."))
if(a8===3)a9=B.ae
else if(a8===4)a9=B.ad
else{s=a8===1?B.aA:B.az
a9=s}if(a8===1)a9=B.aA
else if(a8===2)a9=B.az
else if(a8===3){if(a9!==B.ae&&a9!==B.ay)a9=B.ae}else if(a8===4)if(a9!==B.av&&a9!==B.ad&&a9!==B.aw&&a9!==B.ax)a9=B.ad
if(b4<0||a5<0)A.r(A.aP("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.fW(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bn(s.gH(s))
q=J.bo(b,c,null)
if(a1===B.H)b2=B.c.aO(b4*a8/8)
else if(a1===B.I){s=B.c.aO(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.L)s=B.c.aO(s/2)
else{p=B.cq.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaC()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.e.ao(r,m,m+n,A.a_(q,l,l+n))
if(a8===3&&a9===B.ay)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
j.sI(j.gN())
j.sN(i)}else{s=a8===4
if(s&&a9===B.aw)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
h=j.gO()
g=j.gN()
j.sI(j.gE())
j.sO(g)
j.sN(h)
j.sE(i)}else if(s&&a9===B.ax)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
h=j.gO()
g=j.gN()
j.sI(j.gE())
j.sO(i)
j.sN(h)
j.sE(g)}else if(s&&a9===B.av)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
h=j.gO()
g=j.gN()
f=j.gE()
j.sI(g)
j.sO(h)
j.sN(i)
j.sE(f)}}},
fW(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.c.aO(a*d/8)
r=new A.eu(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aO(a/8)
r=new A.eu(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aO(a*(d<<1>>>0)/8)
r=new A.ew(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aO(a/4)
r=new A.ew(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aO(a*1.5):B.c.aO(a/2)
r=new A.ex(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aO(a/2)
r=new A.ex(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.ey(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.ey(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.ev(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.ev(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.h0(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.h_(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.fY(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.fZ(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.fV(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.fW(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.fX(new Float64Array(a*b*4*d),a,b,d)
break}},
v(a){var s=this
return"Image("+s.gcI()+", "+s.gcw()+", "+s.gM().b+", "+s.gdH()+")"},
gcI(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gcw(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gM(){var s=this.a
s=s==null?null:s.gM()
return s==null?B.p:s},
gq(a){var s=this.a
return s.gq(s)},
gdH(){var s=this.a
s=s==null?null:s.gU()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.aM.prototype={
gU(){return null}}
A.fV.prototype={
gM(){return B.M},
gH(a){return B.q.gH(this.d)},
gaC(){return this.a*this.c*2},
gq(a){return A.qx(this)},
gk(a){return this.d.byteLength},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.cT)||c.d!==this)c=A.qx(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
v(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.fW.prototype={
gM(){return B.J},
gH(a){return B.z.gH(this.d)},
gq(a){return A.qy(this)},
gk(a){return this.d.byteLength},
gaC(){return this.a*this.c*4},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.cU)||c.d!==this)c=A.qy(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
v(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.fX.prototype={
gM(){return B.K},
gH(a){return B.al.gH(this.d)},
gk(a){return this.d.byteLength},
gq(a){return A.qz(this)},
gaC(){return this.a*this.c*8},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.cV)||c.d!==this)c=A.qz(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
v(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.fY.prototype={
gM(){return B.Y},
gH(a){return B.am.gH(this.d)},
gq(a){return A.qA(this)},
gk(a){return this.d.byteLength},
gaC(){return this.a*this.c*2},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.cW)||c.d!==this)c=A.qA(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
v(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.fZ.prototype={
gM(){return B.Z},
gH(a){return B.a0.gH(this.d)},
gaC(){return this.a*this.c*4},
gq(a){return A.qB(this)},
gk(a){return this.d.byteLength},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.cX)||c.d!==this)c=A.qB(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
v(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.h_.prototype={
gM(){return B.X},
gH(a){return B.an.gH(this.d)},
gaC(){return this.a*this.c},
gq(a){return A.qC(this)},
gk(a){return this.d.byteLength},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.cY)||c.d!==this)c=A.qC(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
v(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.eu.prototype={
iM(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.i2()
this.d=s},
gM(){return B.H},
gk(a){var s=this.d
s===$&&A.h()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?1:s},
gH(a){var s=this.d
s===$&&A.h()
return B.e.gH(s)},
gq(a){return A.qD(this)},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.cZ)||c.f!==this)c=A.qD(this)
c.a=a
c.b=b
s=c.f
r=b*s.e
c.e=r
s=a*s.c
c.c=r+B.b.B(s,3)
c.d=s&7
return c},
v(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gaC(){return this.e},
gU(){return this.f}}
A.ev.prototype={
gM(){return B.V},
gH(a){return B.q.gH(this.d)},
gL(){var s=this.e
s=s==null?null:s.gL()
return s==null?65535:s},
gaC(){return this.a*this.c*2},
gq(a){return A.qE(this)},
gk(a){return this.d.byteLength},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.d_)||c.d!==this)c=A.qE(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
v(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gU(){return this.e}}
A.ew.prototype={
iN(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.i2()
this.d=s},
gM(){return B.I},
gH(a){var s=this.d
s===$&&A.h()
return B.e.gH(s)},
gq(a){return A.qF(this)},
gk(a){var s=this.d
s===$&&A.h()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?3:s},
aE(a,b,c){var s,r,q
if(c==null||!(c instanceof A.d0)||c.f!==this)c=A.qF(this)
c.a=a
c.b=b
s=c.geZ()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.b.B(q,3)
c.d=q&7
return c},
v(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gaC(){return this.e},
gU(){return this.f}}
A.h0.prototype={
gM(){return B.W},
gH(a){return B.t.gH(this.d)},
gaC(){return this.a*this.c*4},
gq(a){return A.qG(this)},
gk(a){return this.d.byteLength},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.d1)||c.d!==this)c=A.qG(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
v(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.ex.prototype={
iO(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.i2()
this.d=s},
gM(){return B.L},
gH(a){var s=this.d
s===$&&A.h()
return B.e.gH(s)},
gq(a){return A.qH(this)},
gk(a){var s=this.d
s===$&&A.h()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?15:s},
aE(a,b,c){var s,r,q
if(c==null||!(c instanceof A.d2)||c.e!==this)c=A.qH(this)
c.a=a
c.b=b
s=c.e
r=s.c*4
q=s.e
if(r===4)s=b*q+B.b.B(a,1)
else if(r===8)s=b*q+a
else{s=b*q
s=r===16?s+(a<<1>>>0):s+B.b.B(a*r,3)}c.c=s
s=a*r
c.d=r>7?s&4:s&7
return c},
v(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gaC(){return this.e},
gU(){return this.f}}
A.ey.prototype={
gM(){return B.p},
gH(a){return B.e.gH(this.d)},
gaC(){return this.a*this.c},
gq(a){return A.qI(this)},
gk(a){return this.d.byteLength},
gL(){var s=this.e
s=s==null?null:s.gL()
return s==null?255:s},
aE(a,b,c){var s,r
if(c==null||!(c instanceof A.d3)||c.d!==this)c=A.qI(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
v(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gU(){return this.e}}
A.cT.prototype={
a3(){var s=this
return new A.cT(s.a,s.b,s.c,s.d)},
gM(){return B.M},
gk(a){return this.d.c},
gU(){return null},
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
r=$.au
r=r!=null?r:A.aK()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.ch(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gI(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.au
r=r!=null?r:A.aK()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sI(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.ch(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.au
s=s!=null?s:A.aK()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.au
s=s!=null?s:A.aK()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.ch(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.ch(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.au
s=s!=null?s:A.aK()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.au
s=s!=null?s:A.aK()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.ch(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.ch(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gE(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.au
s=s!=null?s:A.aK()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.au
s=s!=null?s:A.aK()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sE(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.ch(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.ch(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga1(){return this.gE()/1},
ga2(){return this.d.c===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cT){s=A.q(n,A.f(n).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=J.C(b)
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
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.cU.prototype={
a3(){var s=this
return new A.cU(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gU(){return null},
gL(){return 1},
gM(){return B.J},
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
gE(){var s=this.d,r=s.c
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
sE(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga1(){return this.gE()/1},
ga2(){return this.d.c===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cU){s=A.q(n,A.f(n).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=J.C(b)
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
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.cV.prototype={
a3(){var s=this
return new A.cV(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gU(){return null},
gL(){return 1},
gM(){return B.K},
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
gE(){var s=this.d,r=s.c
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
sE(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga1(){return this.gE()/1},
ga2(){return this.d.c===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cV){s=A.q(n,A.f(n).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=J.C(b)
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
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.cW.prototype={
a3(){var s=this
return new A.cW(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gU(){return null},
gL(){return 32767},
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
r=B.c.A(c)
q.$flags&2&&A.i(q)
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
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gE(){var s=this.d,r=s.c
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
sE(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga1(){return this.gE()/32767},
ga2(){return this.d.c===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cW){s=A.q(n,A.f(n).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=J.C(b)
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
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.cX.prototype={
a3(){var s=this
return new A.cX(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gU(){return null},
gL(){return 2147483647},
gM(){return B.Z},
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
q.$flags&2&&A.i(q)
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
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gE(){var s=this.d,r=s.c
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
sE(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga1(){return this.gE()/2147483647},
ga2(){return this.d.c===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cX){s=A.q(n,A.f(n).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=J.C(b)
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
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.cY.prototype={
a3(){var s=this
return new A.cY(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gU(){return null},
gL(){return 127},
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
r=B.c.A(c)
q.$flags&2&&A.i(q)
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
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gE(){var s=this.d,r=s.c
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
sE(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga1(){return this.gE()/127},
ga2(){return this.d.c===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cY){s=A.q(n,A.f(n).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=J.C(b)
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
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.cZ.prototype={
a3(){var s=this
return new A.cZ(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gU(){return this.f.f},
gL(){var s=this.f.f
s=s==null?null:s.gL()
return s==null?1:s},
gM(){return B.H},
gn(){return this},
l(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0
r.c=r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.b.B(q,3)}q=r.c
p=p.d
p===$&&A.h()
return q<p.byteLength},
da(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.h()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.b.b0(s[q],p)&1},
ar(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.da(a):0
else s=r.c5(this.da(0),a)
return s},
bO(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.h()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.V(B.c.A(b),0,1)
if(!(r>=0&&r<8))return A.a(B.aN,r)
o=B.aN[r]
n=B.b.Y(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.ar(b)},
m(a,b,c){return this.bO(b,c)},
gI(){return this.ar(0)},
sI(a){this.bO(0,a)},
gO(){return this.f.c===2?this.ar(0):this.ar(1)},
sO(a){this.bO(this.f.c===2?0:1,a)},
gN(){return this.f.c===2?this.ar(0):this.ar(2)},
sN(a){this.bO(this.f.c===2?0:2,a)},
gE(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.c6(s.da(0))
else{q=r.c
if(q===2)r=s.ar(1)
else r=q<4?r.gL():s.ar(3)}return r},
sE(a){this.bO(this.f.c===2?1:3,a)},
ga1(){return this.gE()/this.f.gL()},
ga2(){return this.f.c===2?this.ar(0):A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.cZ){s=A.q(p,A.f(p).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.C(b)
if(s.gk(b)!==q)return!1
if(p.ar(0)!==s.h(b,0))return!1
if(q>1){if(p.ar(1)!==s.h(b,1))return!1
if(q>2){if(p.ar(2)!==s.h(b,2))return!1
if(q>3)if(p.ar(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.d_.prototype={
a3(){var s=this
return new A.d_(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gU(){return this.d.e},
gL(){var s=this.d.e
s=s==null?null:s.gL()
return s==null?65535:s},
gM(){return B.V},
gn(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
aL(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.c5(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aL(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.A(c)
q.$flags&2&&A.i(q)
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
s=q.fj(r[s])
r=s}return r},
sI(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(a)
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
s=p.fi(q[s])
q=s}return q},
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=p.fh(q[s])
q=s}return q},
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gE(){var s,r=this,q=r.d,p=q.e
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
s=p.c6(q[s])
q=s}return q},
sE(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga1(){return this.gE()/this.d.gL()},
ga2(){return this.d.c===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d_){s=A.q(p,A.f(p).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.C(b)
if(s.gk(b)!==q)return!1
if(p.aL(0)!==s.h(b,0))return!1
if(q>1){if(p.aL(1)!==s.h(b,1))return!1
if(q>2){if(p.aL(2)!==s.h(b,2))return!1
if(q>3)if(p.aL(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.d0.prototype={
a3(){var s=this
return new A.d0(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gU(){return this.f.f},
gL(){var s=this.f.f
s=s==null?null:s.gL()
return s==null?3:s},
gM(){return B.I},
geZ(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.geZ()
s.d=r&7
s.c=s.e+B.b.B(r,3)}r=s.c
q=q.d
q===$&&A.h()
return r<q.length},
dc(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.h()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.b0(s[r],q)&3},
au(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dc(a):0
else s=r.c5(this.dc(0),a)
return s},
bP(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.h()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.V(B.c.A(b),0,3)
o=B.b.B(r,1)
if(!(o<4))return A.a(B.aG,o)
n=B.aG[o]
o=B.b.Y(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.au(b)},
m(a,b,c){return this.bP(b,c)},
gI(){return this.au(0)},
sI(a){this.bP(0,a)},
gO(){return this.f.c===2?this.au(0):this.au(1)},
sO(a){this.bP(this.f.c===2?0:1,a)},
gN(){return this.f.c===2?this.au(0):this.au(2)},
sN(a){this.bP(this.f.c===2?0:2,a)},
gE(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.c6(s.dc(0))
else{q=r.c
if(q===2)r=s.au(1)
else r=q<4?r.gL():s.au(3)}return r},
sE(a){this.bP(this.f.c===2?1:3,a)},
ga1(){return this.gE()/this.f.gL()},
ga2(){return this.f.c===2?this.au(0):A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d0){s=A.q(p,A.f(p).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.C(b)
if(s.gk(b)!==q)return!1
if(p.au(0)!==s.h(b,0))return!1
if(q>1){if(p.au(1)!==s.h(b,1))return!1
if(q>2){if(p.au(2)!==s.h(b,2))return!1
if(q>3)if(p.au(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.d1.prototype={
a3(){var s=this
return new A.d1(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gU(){return null},
gL(){return 4294967295},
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
r=B.c.A(c)
q.$flags&2&&A.i(q)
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
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gE(){var s=this.d,r=s.c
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
sE(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga1(){return this.gE()/4294967295},
ga2(){return this.d.c===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d1){s=A.q(n,A.f(n).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=J.C(b)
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
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.d2.prototype={
a3(){var s=this
return new A.d2(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gU(){return this.e.f},
gL(){var s=this.e.f
s=s==null?null:s.gL()
return s==null?15:s},
gM(){return B.L},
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
o===$&&A.h()
return s<o.length},
dd(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.h()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.b0(s[r],q)&15},
av(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.dd(a):0
else s=r.c5(this.dd(0),a)
return s},
bQ(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.h()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.V(B.c.A(b),0,15)
o=r===4?15:240
n=B.b.Y(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.av(b)},
m(a,b,c){return this.bQ(b,c)},
gI(){return this.av(0)},
sI(a){this.bQ(0,a)},
gO(){return this.e.c===2?this.av(0):this.av(1)},
sO(a){this.bQ(this.e.c===2?0:1,a)},
gN(){return this.e.c===2?this.av(0):this.av(2)},
sN(a){this.bQ(this.e.c===2?0:2,a)},
gE(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.c6(s.dd(0))
else{q=r.c
if(q===2)r=s.av(1)
else r=q<4?r.gL():s.av(3)}return r},
sE(a){this.bQ(this.e.c===2?1:3,a)},
ga1(){return this.gE()/this.e.gL()},
ga2(){return this.e.c===2?this.av(0):A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d2){s=A.q(p,A.f(p).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){q=p.e.c
s=J.C(b)
if(s.gk(b)!==q)return!1
if(p.av(0)!==s.h(b,0))return!1
if(q>1){if(p.av(1)!==s.h(b,1))return!1
if(q>2){if(p.av(2)!==s.h(b,2))return!1
if(q>3)if(p.av(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.d3.prototype={
a3(){var s=this
return new A.d3(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gU(){return this.d.e},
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
aL(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.c5(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aL(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.A(B.c.V(c,0,255))
q.$flags&2&&A.i(q)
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
s=q.fj(r[s])
r=s}return r},
sI(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(B.c.V(a,0,255))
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
s=p.fi(q[s])
q=s}return q},
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(B.c.V(a,0,255))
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
s=p.fh(q[s])
q=s}return q},
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gE(){var s,r=this,q=r.d,p=q.e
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
s=p.c6(q[s])
q=s}return q},
sE(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.c.A(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(B.c.V(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga1(){return this.gE()/this.d.gL()},
ga2(){return this.d.c===2?this.gI():A.ah(this)},
gq(a){return new A.a4(this)},
R(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d3){s=A.q(p,A.f(p).i("d.E"))
s=A.A(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.A(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.C(b)
if(s.gk(b)!==q)return!1
if(p.aL(0)!==s.h(b,0))return!1
if(q>1){if(p.aL(1)!==s.h(b,1))return!1
if(q>2){if(p.aL(2)!==s.h(b,2))return!1
if(q>3)if(p.aL(3)!==s.h(b,3))return!1}}return!0}return!1},
gF(a){var s=A.q(this,A.f(this).i("d.E"))
return A.A(s)},
aw(a){return A.bC(this,null,a,null)},
$iv:1,
$iK:1,
$iB:1}
A.dK.prototype={
a3(){return new A.dK()},
gk(a){return 0},
gL(){return 0},
gM(){return B.p},
gU(){return null},
h(a,b){return 0},
m(a,b,c){},
gI(){return 0},
sI(a){},
gO(){return 0},
sO(a){},
gN(){return 0},
sN(a){},
gE(){return 0},
sE(a){},
ga1(){return 0},
ga2(){return 0},
gn(){return this},
l(){return!1},
R(a,b){if(b==null)return!1
return b instanceof A.dK},
gF(a){return 0},
gq(a){return new A.a4(this)},
aw(a){return this},
$iv:1,
$iK:1,
$iB:1}
A.iy.prototype={
v(a){return"ImageException: "+this.a}}
A.iX.prototype={
C(a){var s,r=this,q=r.a
if(q===r.c.length)r.en(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.i(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
aX(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.en(r)
r=p.c
q=p.a
B.e.ao(r,q,q+s,a)
p.a+=s},
am(a){var s=this
if(s.b){s.C(B.b.B(a,8)&255)
s.C(a&255)
return}s.C(a&255)
s.C(B.b.B(a,8)&255)},
aY(a){var s=this
if(s.b){s.C(B.b.B(a,24)&255)
s.C(B.b.B(a,16)&255)
s.C(B.b.B(a,8)&255)
s.C(a&255)
return}s.C(a&255)
s.C(B.b.B(a,8)&255)
s.C(B.b.B(a,16)&255)
s.C(B.b.B(a,24)&255)},
en(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.e.ao(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.M.prototype={
aZ(){return"PdfEditReason."+this.b}}
A.e3.prototype={
du(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.oO(),b0=$.tD(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.e(A.S("Pattern matching error"))
r=A.ce(b6,0)
q=A.ce(b6,4)
p=A.ce(b6,8)
o=A.ce(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.ce(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.ce(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.ce(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.ce(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.ib(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.c8()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.c8()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.c8()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.c8()
o=(g^d)>>>0
A.i9(b6,k,a2)
A.i9(b6,j,a3)
A.i9(b6,i,a4)
A.i9(b6,h,o)}}}
A.ib.prototype={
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
$S:37}
A.i8.prototype={
$1(a){var s,r,q,p=$.oO(),o=a>>>24,n=p.length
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
A.ia.prototype={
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
A.fL.prototype={
v(a){return this.b.v(0)},
fa(a,b,c){var s=this,r=s.a.bt(a,b),q=r.a,p=r.b,o=new A.il(),n=new A.ik()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cB(a,b){return this.fa(a,b,0)},
i3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.ih(b)+" RG "+B.c.aJ(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.J)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.fa(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.aj(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.a.cN(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.e(A.S("Pattern matching error"))
if(typeof f!=="number")return f.S()
if(typeof h!=="number")return A.P(h)
if(typeof i!=="number")return i.S()
if(typeof g!=="number")return A.P(g)
e.bN(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.aj(o[l],B.a.gP(o),"l")
s.a+="S\n"}},
i1(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.ih(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.J)(a),++q){p=a[q]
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
if(!n)throw A.e(A.S("Pattern matching error"))
if(typeof k!=="number")return k.aa()
p=B.c.aJ(B.c.V(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.S()
p=m+k*c
A.a9(j)
this.aj(j,p,"m")
if(typeof l!=="number")return A.P(l)
this.aj(j+l,p,"l")
s.a+="S\n"}},
i2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
if(!r)throw A.e(A.S("Pattern matching error"))
n=new A.ii(f)
m=new A.ij(f)
h.cB(s,q)
h.cB(f.d+f.b,f.c+f.a)
s=h.b
r=A.ih(b)+" rg "+A.ih(A.uo(b))+" RG "+B.c.aJ(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.aj(A.a9(r),A.a9(q),"m")
q=n.$1(16)
r=m.$1(1)
h.aj(A.a9(q),A.a9(r),g)
h.bN(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.aj(A.a9(r),A.a9(q),g)
h.bN(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.aj(A.a9(q),A.a9(r),g)
r=n.$1(5)
q=m.$1(19)
h.aj(A.a9(r),A.a9(q),g)
q=n.$1(5)
r=m.$1(15)
h.aj(A.a9(q),A.a9(r),g)
r=n.$1(4)
q=m.$1(15)
h.aj(A.a9(r),A.a9(q),g)
h.bN(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.aj(A.a9(q),A.a9(r),g)
h.bN(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.dl,B.dm,B.dk],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.aj(A.a9(j),A.a9(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.aj(A.a9(p),A.a9(i),g)}s.a+="S\n"},
bN(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.aj(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.aj(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.aj(c,d,"c")},
aj(a,b,c){var s,r,q
this.c=new A.y(a,b)
s=this.a.bt(a,b)
r=this.b
q=B.c.aJ(s.a,3)+" "+B.c.aJ(s.b,3)+" "+c+"\n"
r.a+=q}}
A.il.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:36}
A.ik.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:36}
A.ii.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:12}
A.ij.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:12}
A.ok.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.d)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cv(m))B.a.G(l,a.X(m,new A.oj(o,m),n))
return l},
$S:33}
A.oj.prototype={
$1(a){return A.x_(this.a,a,this.b)},
$S:83}
A.n0.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.e(B.bG)
s=A.F(h,t.hW)
r=new A.n1(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.J)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.a.p(r.$1(B.c.A(A.ap(n))).a,o)}for(h=this.b.gaP(),q=h.a,n=A.f(h),h=new A.cP(q.gq(q),h.b,n.i("cP<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.rP(l)
if(!q.D(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.aU(q,q.r,A.f(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.rP(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.a6(0,new A.n_(a))
return a.an()},
$S:7}
A.n1.prototype={
$1(a){var s,r
this.a.bV(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.cw(A.b([],t.hd),A.F(r,t.N),A.a2(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:95}
A.n_.prototype={
$2(a,b){return A.w_(this.a,A.k(a),t.hW.a(b))},
$S:103}
A.cw.prototype={}
A.by.prototype={
gcP(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.e0()
r.d=s
q=s}return q},
gc3(){var s=this.gcP(),r=B.ak.h(0,s)
if(r==null)s=B.dv.D(0,s)?"other":null
else s=r
return s},
gf_(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gcP()!==3&&!s.ct("Cap")},
ct(a){return!J.D(A.dJ(this.a,a,new A.jH(this),t.S),0)},
cG(a){return A.dJ(this.a,a,new A.jT(this),t.N)},
bH(a,b){return!J.D(A.dJ(this.a,a,new A.jN(this,b),t.S),0)},
gf4(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
git(){return A.dI(this.a,new A.jK(this))},
dG(a){var s,r=this.a,q=t.S,p=A.dJ(r,a,new A.jJ(this),q)
if(J.D(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.k(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bh()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.k(p)],t.a),t.n)}},
iA(a){var s,r,q=null,p=this.a,o=A.ai(p,16,new A.jL(this),t.H),n=J.C(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.e(A.S("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bX(s,l,k,j)
r=a.bg(Math.min(A.aX(s),A.aX(k)),Math.max(A.aX(l),A.aX(j)))
if(typeof s!=="number")return s.bx()
if(typeof k!=="number")return A.P(k)
if(typeof l!=="number")return l.bx()
if(typeof j!=="number")return A.P(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
ir(a){var s,r,q,p,o,n,m=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.ai(s,32,new A.jI(this,n,a),o))
return m},
fp(a){var s,r,q,p,o,n,m,l=new A.jP(this,a),k=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.al(n)
if(m!==0)k.push(n)}return k},
gfo(){return A.ai(this.a,12,new A.jO(this),t.V)},
iE(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.ai(s,16,new A.jR(this),r)},
bA(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.ct(p))o.bH(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.jH.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.jT.prototype={
$1(a){var s=this.a
return A.dI(s.a,new A.jS(s,a))},
$S:22}
A.jS.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:6}
A.jN.prototype={
$1(a){var s=this.a
return A.p7(s.a,this.b,new A.jM(s,a),t.S)},
$S:1}
A.jM.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.jK.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:6}
A.jJ.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.jL.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bt(r,a,4)},
$S:8}
A.jI.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bt(f,a,8)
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
if(!f)throw A.e(A.S("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.a.bj(j)
i=A.b([r,p,n,l],g)
B.a.bj(i)
return this.c.bX(B.a.ga4(j),B.a.ga4(i),B.a.gP(j),B.a.gP(i))},
$S:8}
A.jP.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.ai(n,m*8,new A.jQ(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.C(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.bg(s.h(l,q),s.h(l,q+1))
B.a.G(n,A.b([p.a,p.b],o))}return n},
$S:8}
A.jQ.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bt(r,a,q*2)},
$S:8}
A.jO.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.a.gP(A.bt(q,a,3))
r=A.ao("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s").dw(r.git())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.xH(s)},
$S:29}
A.jR.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.ai(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:1}
A.mj.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gc3()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.ct("IRT")
r=a.dG("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.cG("Contents")
p=A.ao("\\r\\n|\\r")
o=A.b0(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.iA(n)
l=a.ir(n)
n=a.fp(n)
k=e==="drawing"?a.gfo():1
j=a.iE()
i=a.cG("T")
h=A.rS(a.cG("M"))
if(h==null)h=A.rS(a.cG("CreationDate"))
g.c.m(0,q,A.am(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gf_(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:9}
A.lj.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.b8(new A.Z(r,A.f(r).i("Z<1>")),j),r.G(0,s.a),r=A.aU(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.e(B.a5)
if(!A.hW(l,a,p,new A.lg(s,p)))throw A.e(B.a5)}r=s.a
if(r.a!==0)A.x3(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.r(new A.cm("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.b_(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.J)(k),++n)A.vG(l,a,o,k[n])},
$S:3}
A.lg.prototype={
$1(a){var s,r,q,p
if(a.gc3()==null)throw A.e(B.a5)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gf_())A.r(B.bD)
r=A.ao("\\r\\n|\\n")
q=!1
if(a.bH("Contents",A.b0(s,r,"\r")))if(a.bH("M",A.t0(new A.b4(Date.now(),0,!1)))){if(a.ct("RC")){p=B.b6.fT(s,0,s.length)
r=p==null?s:p
r=a.bH("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.b0(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.r(B.by)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.e(B.bn)},
$S:9}
A.lk.prototype={
$1(a){return J.D(t.d2.a(a).h(0,"kind"),"highlight")},
$S:70}
A.mq.prototype={
$1(a){var s,r,q,p=this,o=a.dG(a.gcP()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.dG("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:9}
A.mr.prototype={
$2(a,b){A.k(a)
return A.k(b)-a},
$S:6}
A.ms.prototype={
$1(a){return a.bA(0)},
$S:9}
A.l5.prototype={
$1(a){return B.ak.h(0,A.k(a))===this.a},
$S:0}
A.l6.prototype={
$0(){return A.r(B.v)},
$S:41}
A.l7.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.b.a0(J.al(this.c),2)],t.a),t.S)+1},
$S:1}
A.l8.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.l9.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.la.prototype={
$2(a,b){A.ay(a)
A.ay(b)
if(b.length!==0&&!this.a.bH(a,b))throw A.e(B.v)},
$S:73}
A.lb.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.lJ.prototype={
$1(a){return this.a.X(this.b,new A.lL(this.c,t.a7.a(a)),t.o)},
$S:74}
A.lL.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.hW(s,a,o,new A.lK(p,o))},
$S:2}
A.lK.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:9}
A.lH.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gc3()==null||b.gf4())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:54}
A.lI.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gf4())throw A.e(B.v)},
$S:54}
A.mi.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.bm(s==null?""+b:s,null)},
$S:6}
A.lU.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.dH.prototype={}
A.kB.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.e(B.bq)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.an(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
cK(a,b){var s=this.e,r=new A.y(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).X(b,new A.kC(this),t.R)
s.m(0,r,q)
s=q}else s=q
return s},
bd(){var s,r,q,p,o,n,m,l,k=this.c
k=A.q(new A.av(k,A.f(k).i("av<2>")),t.nP)
B.a.G(k,this.d)
s=k.length
r=t.a
q=t.n
p=0
for(;p<k.length;k.length===s||(0,A.J)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.af(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.kC.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.b_(s,a)},
$S:17}
A.lr.prototype={
$1(a){return A.k(a)+1},
$S:1}
A.ls.prototype={
$0(){return 0},
$S:13}
A.lu.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.fv(r.b,a,r.c,null)
s=A.W(a)
B.a.G(r.d,new A.aB(a,s.i("c(1)").a(new A.lA(r.a)),s.i("aB<1,c>")))},
$S:27}
A.lA.prototype={
$1(a){var s
A.k(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.lv.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.C(a)
if(s.gJ(a))return
A.xo(r.b,r.c,a,new A.lw(a,r.d),b)
B.a.G(r.e,s.aQ(a,new A.lx(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:88}
A.lw.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.C(s),q=0;q<r.gk(s);++q)p.push(q)
A.fv(a,p,this.b,null)},
$S:28}
A.lx.prototype={
$1(a){var s
A.k(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.ly.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.bs(a)
for(r=A.W(s),q=r.c,r=r.i("c1<1>"),p=0;p<s.length;p+=20){o=new A.c1(s,p,null,r)
o.dT(s,p,null,q)
b.$1(o.cF(0,20).bs(0))}},
$S:98}
A.lz.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.ae(a),q=r.gq(a),p=n.b;q.l();){o=q.gn()
if(!p.D(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.bu(a,p.gbW(p)),n.d)},
$S:100}
A.lt.prototype={
$1(a){var s,r
t.L.a(a)
s=A.xq(this.a,a)
r=A.W(a)
B.a.G(this.b,new A.a1(a,r.i("p(1)").a(new A.lq(s)),r.i("a1<1>")))
this.c.$2$isTidy(s,!0)},
$S:27}
A.lq.prototype={
$1(a){return!J.q2(this.a,A.k(a))},
$S:0}
A.mQ.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(O)").a(c)
return A.ab(A.dG(this.a),new A.mR(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:55}
A.mR.prototype={
$1(a){A.fv(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(O)")}}
A.mP.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.C(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gk(s);++n){if(o)A.t8(a,n)
if(a.X(n,new A.mM(q),p))B.a.p(c,n)
A.tc(a,n,null)}m=a.an()
p=e.d
l=e.e
k=A.ty(m,new A.mN(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.an(o.a,new A.bi(k,null))
B.a.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.z(p.$1$3(j,c,new A.mO(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.l();){f=p.gn()
A.fv(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.t5(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:28}
A.mM.prototype={
$1(a){return A.nO(this.a,a)},
$S:0}
A.mN.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.mL(),t.p)},
$S:11}
A.mL.prototype={
$1(a){return a.an()},
$S:7}
A.mO.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.aN(this.a,0,t.S),r=J.z(s.a),q=s.b,s=new A.X(r,q,A.f(s).i("X<1>")),p=this.b,o=this.c,n=J.C(o);s.l();){m=s.c
m=m>=0?new A.y(q+m,r.gn()):A.r(A.Y())
l=m.b
m=A.fz(a,m.a,!1)
k=A.fz(p,n.h(o,l),!0)
if(!A.ti(A.pK(m),A.pK(k)))j.push(l)}return j},
$S:25}
A.mU.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.fv(p,o,a,null)
s=A.rq(a)
if(s===0)return B.a7
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.fz(a,q,!1))
for(q=0;q<o.length;++q)A.t8(a,q)
return A.ab(A.dG(p.a),new A.mT(a,o,s,r),t.L)},
$S:25}
A.mT.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.fv(m.a,k,a,null)
if(A.rq(a)===m.c)return B.a7
l=A.b([],l)
for(k=A.aN(s,0,t.S),s=J.z(k.a),q=k.b,k=new A.X(s,q,A.f(k).i("X<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.y(q+o,s.gn()):A.r(A.Y())
r=o.a
n=A.fz(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.tz(n,p[r]))l.push(o.b)}return l},
$S:25}
A.lV.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.al(s.d),s.e],t.a),t.S)},
$S:1}
A.mu.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.X(p,new A.mt(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.D(r,0))throw A.e(B.aD)
try{n.j("FPDFPage_InsertObject",A.b([a,A.md(n,r,s.br(0,s.gbq()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.r(B.A)}finally{m.j("FPDF_CloseXObject",A.b([A.k(r)],l),t.n)}},
$S:2}
A.mt.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.b_(s,a)},
$S:108}
A.lE.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.nO(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gW()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gW()],s),r)
this.b.p(0,this.c)},
$S:3}
A.lQ.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.ai(q,16,new A.lP(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.b.a8(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.lP.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:3}
A.mn.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.e(B.ag)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.F(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.aN(m,0,l),j=J.z(k.a),i=k.b,k=new A.X(j,i,A.f(k).i("X<1>"));k.l();){h=k.c
h=h>=0?new A.y(i+h,j.gn()):A.r(A.Y())
g=h.a
f=h.b
if(f.a===0&&!p.u(f.b))p.m(0,f.b,g)
else B.a.p(n,g)}if(!(m.length===q&&new A.aG(p,p.$ti.i("aG<1,2>")).ag(0,new A.ml()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.hU(e))k.push(e)
d=A.ql(new A.a1(k,t.gw.a(p.gbe()),t.o4),a6)
if(d!=null)throw A.e(A.bf(B.d3,a2,a2,B.f,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.e(A.bf(B.d4,a2,a2,B.f,a2,B.a.ga4(k)+1))
if(k.length!==0)return A.pp(s,m)}c=A.rp(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.u(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.a.G(a3,c)
b=A.rQ(a7,a3)
a3=A.b8(n,a6)
a3.G(0,b)
for(a4=A.aN(m,0,l),a5=J.z(a4.a),a6=a4.b,a4=new A.X(a5,a6,A.f(a4).i("X<1>"));a4.l();){o=a4.c
o=o>=0?new A.y(a6+o,a5.gn()):A.r(A.Y())
a=o.a
f=o.b
a0=f.c
if(!a3.D(0,a)&&B.b.a8(a0,4)===0)continue
A.rw(a7,a,s.cK(f.a,f.b),a0)}a1=b.a===0?a7.an():A.yc(a7.an(),new A.mm(s))
a3=s.c
return A.tC(a1,a7,new A.av(a3,A.f(a3).i("av<2>")))},
$S:7}
A.ml.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:111}
A.mm.prototype={
$0(){var s=this.a
return A.ab(A.an(s.a,B.a.ga4(s.b)),new A.mk(),t.p)},
$S:11}
A.mk.prototype={
$1(a){return a.an()},
$S:7}
A.mh.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.lO.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.rQ(a,A.rp(o,n,A.cK(n.length,t.S),a,!0))
for(n=A.aN(n,0,t.aK),s=J.z(n.a),r=n.b,n=new A.X(s,r,A.f(n).i("X<1>"));n.l();){q=n.c
q=q>=0?new A.y(r+q,s.gn()):A.r(A.Y())
p=q.b
A.rw(a,q.a,o.cK(p.a,p.b),p.c)}o=o.c
return A.tC(a.an(),a,new A.av(o,A.f(o).i("av<2>")))},
$S:7}
A.es.prototype={}
A.bI.prototype={
ig(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.je(e,this)
p=new A.jf(e,this)
o=J.C(a)
n=Math.max(J.q3(q.$1(o.h(a,0))),0)
m=Math.min(J.q1(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.q3(p.$1(o.h(a,1))),0)
k=Math.min(J.q1(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.jd.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.C(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.e(A.S("Pattern matching error"))
n.toString
r=B.c.A(A.ap(n))
q=A.b([],t.u)
p.toString
s=J.z(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.ap(m))}s=this.a
o.toString
l=B.c.A(A.ap(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.bI(r,q,s[l])},
$S:112}
A.je.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:12}
A.jf.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:12}
A.fr.prototype={
gih(){return""+this.c+":"+this.d},
gc3(){var s=B.l.h(0,this.f)
s.toString
return s},
gim(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="comboBox"){s=B.l.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gbZ(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gW(),q.e],t.a),t.S)
q.r!==$&&A.e0()
q.r=r
p=r}return p},
gdE(){return(this.gbZ()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gf8(){var s=B.l.h(0,this.f)
s.toString
return s==="text"&&(this.gbZ()&4096)!==0},
gdD(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gW(),this.e],t.a),t.S)!==0},
gaR(){var s,r=this,q=r.w
if(q===$){s=A.dI(r.a.a,new A.kV(r))
r.w!==$&&A.e0()
r.w=s
q=s}return q},
giF(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.dI(this.a.a,new A.kX(this)):""},
gdI(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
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
if(k===0){k=r.e=q.cC(m)
if(k===0)A.r(B.U)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.dI(q,new A.kW(i,l)));++l}j=s}else j=B.f
i.x!==$&&A.e0()
h=i.x=j}return h},
gcH(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.gdI(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cC(n)
if(k===0)A.r(B.U)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.dI(o,new A.kY(j))},
gib(){return A.ai(this.a.a,4,new A.kU(this),t.jX)},
he(a){return!J.D(A.dJ(this.a.a,a,new A.kP(this),t.S),0)},
geo(){return A.dJ(this.a.a,"MaxLen",new A.kR(this),t.I)},
hr(){var s,r,q,p=this
if(p.gdE()||(p.gbZ()&8388608)!==0)return null
p.dk(B.h.aa("i",5000))
s=p.a
r=s.a
q=A.dI(r,new A.kS(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gW()],t.a),t.S)
return q>0&&q<5000?q:null},
d1(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gW(),this.e],t.a),t.S)===0)throw A.e(A.bf(B.cI,null,this.gaR(),B.f,null,null))},
dk(a){var s,r,q=this
q.d1()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gW(),q.b],t.a),t.S)
A.p7(r,a,new A.kT(q),t.o)},
hC(a){var s,r,q,p,o=this
if(o.gdD()===a)return
o.d1()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gW(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gW()],q),p)
if(o.gdD()===a)return
s=o.gc3()==="radioButton"&&!a?B.cK:B.aV
throw A.e(A.bf(s,null,o.gaR(),B.f,null,null))},
fL(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.gdI(),h=B.a.c_(i,a)
if(h<0){i=B.l.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gbZ()&262144)===0)throw A.e(A.ep('"'+a+'" is not one of the choices of "'+k.gaR()+'".'))
return k.ez(a)}k.d1()
if((k.gbZ()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cC(n)
if(l===0)A.r(B.U)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gW(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gW()],r),q)
if(k.gcH()!==a)throw A.e(A.bf(B.aV,null,k.gaR(),B.f,null,null))},
ez(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.ao("[\u2018\u2019\u201a\u2032]")
l=A.b0(a,l,"'")
s=A.ao("[\u201c\u201d\u201e\u2033]")
l=A.b0(l,s,'"')
s=A.ao("[\u2010-\u2015\u2212]")
l=A.b0(l,s,"-")
s=A.ao("[\xa0\u2000-\u200a\u202f]")
l=A.b0(l,s," ")
s=A.ao("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
l=A.b0(l,s,"")
l=A.b0(l,"\u2026","...")
s=A.ao(m)
r=o.gf8()?"\r":" "
q=A.b0(l,s,r)
if(o.gcH()===q)return
if(!o.fJ(q)){l=o.gim()?B.cM:B.aW
throw A.e(A.bf(l,n,o.gaR(),B.f,n,n))}p=o.geo()
if(p!=null&&new A.d4(q).gk(0)>p)throw A.e(A.bf(B.cN,n,o.gaR(),B.f,p,n))
o.dk(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gW()],t.a),t.S)
l=o.gcH()
s=A.ao(m)
l=A.b0(l,s,"\n")
s=A.ao(m)
if(l!==A.b0(q,s,"\n"))throw A.e(A.bf(B.cO,n,o.gaR(),B.f,n,n))},
fJ(a){var s,r,q,p=new A.kO()
if(new A.d4(a).Z(0,new A.kJ(p)))return!1
s=t.mO
r=s.i("a1<d.E>")
q=A.b8(new A.a1(new A.d4(a),s.i("p(d.E)").a(new A.kK(p)),r),r.i("d.E"))
if(q.a===0)return!0
p=new A.kM(this)
return q.ag(0,new A.kL(p.$1(" "),p))}}
A.kV.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gW(),s.e,a,b],t.a),t.S)},
$S:6}
A.kX.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gW(),s.e,a,b],t.a),t.S)},
$S:6}
A.kW.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gW(),s.e,this.b,a,b],t.a),t.S)},
$S:6}
A.kY.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gW(),s.e,a,b],t.a),t.S)},
$S:6}
A.kU.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gW(),r.e,a],t.a),t.S)===0)return null
s=B.a.gcL(A.bt(p,a,1))
return s>0?s:null},
$S:116}
A.kP.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.kR.prototype={
$1(a){var s=this.a
return A.ai(s.a.a,4,new A.kQ(s,a),t.I)},
$S:30}
A.kQ.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.A(B.a.gcL(A.bt(q,a,1)))
return s>0?s:null},
$S:30}
A.kS.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gW(),s.b,a,b],t.a),t.S)},
$S:6}
A.kT.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gW(),s.b,a],t.a),t.n)},
$S:2}
A.kO.prototype={
$1(a){return a<127},
$S:0}
A.kJ.prototype={
$1(a){var s
A.k(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.kK.prototype={
$1(a){return!this.a.$1(A.k(a))},
$S:0}
A.kM.prototype={
$1(a){var s,r=this.a
r.dk(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gW()],t.a),t.S)
return A.t7(s,new A.kN(r))},
$S:132}
A.kN.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gW(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.kL.prototype={
$1(a){return!A.tz(this.a,this.b.$1(A.eT(A.k(a))))},
$S:0}
A.mS.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.nO(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gW()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gW()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gW()],s),r)}},
$S:2}
A.op.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.d),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cv(r))continue
A.py(a,r,new A.on(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.D(o[s].h(0,"page"),r))break A
A.py(a,r,new A.oo(p,a,r,o))}++r}return o},
$S:33}
A.on.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.pq(s.b,a,q,new A.om(s.d,q,r,A.b_(r,a)))},
$S:2}
A.om.prototype={
$1(a){var s,r,q,p=this,o=a.gaR(),n=a.f,m=B.l.h(0,n)
m.toString
s=A.pz(p.c,a.e,p.d)
r=a.gcH()
q=B.l.h(0,n)
q.toString
if(q!=="checkBox"){n=B.l.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.gdD()
B.a.p(p.a,A.am(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.giF(),"options",a.gdI(),"isReadOnly",a.gdE(),"isMultiline",a.gf8(),"fontSize",a.gib()],t.N,t.X))},
$S:23}
A.oo.prototype={
$1(a){var s=this
A.pq(s.b,a,s.c,new A.ol(s.a,s.d))},
$S:2}
A.ol.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.l.h(0,a.f)
s.toString
if(s==="text"){s=a.geo()
if(s==null)s=a.he("T")?null:a.hr()}else s=null
r.m(0,"maxLength",s)
return s},
$S:23}
A.no.prototype={
$1(a){return isFinite(A.a9(a))},
$S:134}
A.nr.prototype={
$1$1(a,b){var s=this
b.i("0(O)").a(a)
return A.ab(A.an(s.a,s.b),new A.ns(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:56}
A.ns.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.bA)
s=this.a
if(s.length!==0)A.vY(a,s)
a.dv()
s=this.b
new A.Z(s,A.f(s).i("Z<1>")).a6(0,a.ghW())
return this.c.$1(a)},
$S(){return this.d.i("0(O)")}}
A.nu.prototype={
$2(a,b){var s,r,q,p,o=A.F(t.S,t.fu)
for(s=J.z(t.Y.a(b)),r=this.a;s.l();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.vi(a,q,p))}return o},
$S:57}
A.nx.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.nz(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.y(s.d.length===0?p:A.ty(p,new A.nA(r),!1),o)},
$S:58}
A.nz.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gJ(p)){s=q.c
s=new A.Z(s,A.f(s).i("Z<1>"))}else s=p
r=q.a.$2(a,s)
A.vH(a,q.c,p)
a.dv()
return new A.y(a.an(),r)},
$S:59}
A.nA.prototype={
$0(){return this.a.$1$1(new A.ny(),t.p)},
$S:11}
A.ny.prototype={
$1(a){return a.an()},
$S:7}
A.nv.prototype={
$2(a,b){t.Y.a(b)
return A.ab(A.an(this.a,new A.bi(a,this.b.b)),new A.nw(this.c,b),t.e5)},
$S:60}
A.nw.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:32}
A.nt.prototype={
$1(a){var s,r,q,p
A.k(a)
s=this.b
r=s.h(0,a)
r.toString
q=this.a
p=q.a.h(0,a)
p.toString
r=r.b
r===$&&A.h()
p=p.b
p===$&&A.h()
if(A.ti(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.f5(r,q)
s=q}else s=!0
return s},
$S:0}
A.np.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:32}
A.nq.prototype={
$2(a,b){var s,r
A.k(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.f5(s,r))throw A.e(A.bf(B.cP,null,null,B.f,null,a+1))},
$S:62}
A.aD.prototype={
fB(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.X(b,new A.km(a),t.R),f=A.fz(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.J)(c),++p){for(o=A.pw(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.a.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.J)(c),++p)for(s=A.pw(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.J)(s),++l){q=s[l]
B.e.aB(f,q.a,q.b,0)}s=A.pK(f)
this.b!==$&&A.i2()
this.b=s},
f5(a,b){t.W.a(a)
return A.cK(a.length,t.S).Z(0,new A.kn(this,a,b))}}
A.km.prototype={
$1(a){return A.b_(this.a.a,a)},
$S:17}
A.kn.prototype={
$1(a){var s,r
A.k(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
if(!s[a].c.gf6()){s=this.a.a
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=this.c.a
if(!(a<r.length))return A.a(r,a)
r=s===r[a]
s=r}else s=!1
return s},
$S:0}
A.l1.prototype={
$2(a,b){var s,r,q,p,o,n
A.k(a)
t.W.a(b)
for(p=J.z(b),o=this.a,n=this.b;p.l();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.tq(n,r))}A.vJ(n,a,b,o,this.c.D(0,a))},
$S:63}
A.lf.prototype={
$1(a){var s=this
A.pq(s.a,a,s.b,new A.le(s.c,s.d,s.e))},
$S:2}
A.le.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.gdE())A.r(A.bf(B.cJ,null,a.gaR(),B.f,null,null))
q=r.b
p=r.c
r=a.f
o=B.l.h(0,r)
o.toString
if(o!=="checkBox"){o=B.l.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.r(A.ep('"'+a.gaR()+'" can only be ticked or not.'))
a.hC(p)}else{if(q==null)A.r(A.ep('"'+a.gaR()+'" needs text.'))
o=B.l.h(0,r)
o.toString
if(o!=="comboBox"){r=B.l.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.fL(q)
else a.ez(q)}}catch(n){r=A.aE(n)
if(r instanceof A.I){s=r
if(s.a!==B.aW)throw A.e(s.eV(A.b([a.gih()],t.s)))
this.c.m(0,l,s)}else throw n}m.af(0,l)},
$S:23}
A.l4.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.b_(a,a1)
for(s=J.z(d.b),r=d.d,q=t.a,p=t.n,o=!d.c,n=!0;s.l();){m=s.gn()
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
if(!j)throw A.e(A.S("Pattern matching error"))
e=a0.br(f,i,h,g)
if(!o||A.rj(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.tg(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.md(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.r(B.A)},
$S:3}
A.lC.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.b_(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.ae(s),q=r.gq(s);q.l();){p=q.gn()
for(o=A.rj(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.J)(o),++m){l=o[m]
k=l.b
if(p.ig(k))a3.push(new A.y(l.a,k))}}if(a3.length===0)return B.a9
j=A.pD(a0,a4,0,!0)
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
if(!n)throw A.e(A.S("Pattern matching error"))
o=r.h(0,h)
o.toString
a1.j("FPDFPage_InsertObject",A.b([a4,A.md(a1,o,a2.br(d,g,f,e))],q),p)}c=A.pD(a0,a4,0,!0)
a0=A.a2(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.J)(a3),++m){s=a3[m]
b=A.pw(a2,s.b,-1)
if(b.length!==0&&B.a.ag(b,new A.lB(j,c)))a0.p(0,s.a)}return a0},
$S:64}
A.lB.prototype={
$1(a){return A.wE(this.a,this.b,t.k.a(a))},
$S:65}
A.mw.prototype={
$1(a){return B.c.A(B.c.V(a,0,600))},
$S:21}
A.oJ.prototype={
$1(a){return!this.a.D(0,A.k(a))},
$S:0}
A.oL.prototype={
$1(a){A.k(a)
return this.a.bB(this.b).D(0,A.dn(this.c.h(0,a)))},
$S:0}
A.oI.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.t))return b
this.a.m(0,a.a,b)
return a},
$S:67}
A.oM.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.b8(A.mf(this.a,a),t.S),r.G(0,b),r=A.aU(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
s.push(new A.t(p==null?q.a(p):p))}return s},
$S:68}
A.oK.prototype={
$1(a){return!this.a.$1(A.k(a))},
$S:0}
A.m2.prototype={
$1(a){var s=this.a.h(0,A.k(a))
return J.D((t.G.b(s)?s:B.y).h(0,"Type"),"/OCG")},
$S:0}
A.I.prototype={
eV(a){var s=this
return new A.I(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
v(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.N(r==null?"":r)}}
A.bi.prototype={}
A.O.prototype={
gW(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.ci(512)
r=n.ai(s,4)
r.$flags&2&&A.i(r)
if(0>=r.length)return A.a(r,0)
r[0]=2
r=t.a
q=n.j("FPDFDOC_InitFormFillEnvironment",A.b([o.b,s],r),t.S)
p=q===0
if(p)n.j("free",A.b([s],r),t.n)
else n.b.m(0,q,s)
o.e=q
if(p)throw A.e(B.U)
n=q}return n},
dv(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.af(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
bV(a){A.k(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.e(A.ep("There is no page "+(a+1)+"."))},
X(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.D(s,0))throw A.e(A.bf(B.dg,null,null,B.f,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.k(s)],q),t.n)}},
cv(a){return A.ai(this.a,8,new A.iW(this,a),t.y)},
hU(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bv(a){var s,r,q=this.a,p=this.b,o=q.dQ(p,a)
if(o==null)throw A.e(B.E)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.wk(o))throw A.e(B.bj)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.fK(o)
return o},
an(){return this.bv(!1)},
fK(a){var s,r=this,q=null
try{q=A.ab(A.an(r.a,new A.bi(a,r.d)),new A.iV(r),t.I)}catch(s){if(!(A.aE(s) instanceof A.I))throw s}if(J.D(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.e(B.bF)},
bd(){var s,r,q,p,o=this
o.dv()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.iU.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.iW.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.iV.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:34}
A.oq.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.e(B.bz)
s=A.bt(k,a,4)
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
if(!q)throw A.e(A.S("Pattern matching error"))
return new A.br(m,n,o,p,B.b.a8(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:17}
A.nW.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.nX(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.b.V(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.t1(a0),b=l.$1(16),a=A.hV(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.hV(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.wX(r,q)}else r=!1
q=A.xN(a0)
p=this.b.a
p=A.wu(p)||A.wi(p)
return A.am(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:35}
A.nX.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.aS.prototype={
gf6(){return A.cK(this.b*this.c,t.S).ag(0,new A.j3(this))}}
A.j3.prototype={
$1(a){var s=this.a.a,r=A.k(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.nU.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.ai(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bh()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.S()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.e2(k,r,q[p])
p=i
if(typeof p!=="number")return p.S()
q=h.c
r=i
if(typeof r!=="number")return r.S();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.e2(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.S()
J.e2(k,r+2,B.e.h(h.c,i))
r=i
if(typeof r!=="number")return r.S()
q=h.c
p=i
if(typeof p!=="number")return p.S()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.e2(k,r+3,q[p])
if(j){r=h.c
q=i
if(typeof q!=="number")return q.S()
q+=3
if(q>>>0!==q||q>=r.length)return A.a(r,q)
o=r[q]===255}else o=!1
j=o
r=i
if(typeof r!=="number")return r.S()
i=r+4}l=h.b
h=h.a
r=j?3:4
q=t.a
p=t.S
s=m.j("FPDFBitmap_CreateEx",A.b([l,h,r,a,l*4],q),p)
if(J.D(s,0))throw A.e(B.bv)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.k(s)],q),p)===0)throw A.e(B.T)}finally{m.j("FPDFBitmap_Destroy",A.b([A.k(s)],q),t.n)}},
$S:3}
A.nV.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.oc.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.X(0,new A.ob(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.e(B.T)
return s},
$S:34}
A.ob.prototype={
$1(a){A.th(this.a,a,this.b,B.aM)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.r(B.A)},
$S:3}
A.me.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.nT.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mY.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bt(s,a,4)},
$S:8}
A.nP.prototype={
$1(a){return A.i_(this.a,this.b,A.k(a))},
$S:0}
A.nI.prototype={
$1(a){return A.nO(this.a,a)},
$S:0}
A.nJ.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.j2(m,A.b([l],t.t),new A.nE(m,a,k),j)
q=n.d
p=t.P
a.X(0,new A.nF(m,q),p)
s=a.X(0,new A.nG(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.D(r,0))throw A.e(B.aB)
try{k.X(l,new A.nH(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.k(r)],o),t.n)}},
$S:45}
A.nE.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.nF.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.pv(n,a,new A.nD(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.r(B.A)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.e(B.aB)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:3}
A.nD.prototype={
$1(a){var s=this.a
return s==null?!A.i_(this.b,this.c,a):!s.D(0,a)},
$S:0}
A.nG.prototype={
$1(a){return A.b_(this.a,a)},
$S:17}
A.nH.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.pv(n,a,new A.nB(n,a))
else A.rC(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.hk(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.nC(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.k(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.r(B.A)},
$S:3}
A.nB.prototype={
$1(a){return A.i_(this.a,this.b,a)},
$S:0}
A.nC.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.n6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.b_(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.gW()],d),c)
s=A.b([],t.lU)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.i_(g,a,p)){n=q==null?null:q.D(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.pz(g,m,f)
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
i=l[3]}if(!k)throw A.e(A.S("Pattern matching error"))
g.j("FPDFPage_CloseAnnot",A.b([m],d),c)
n=new A.n7(Math.min(4,4000/Math.max(A.aX(j),A.aX(i))))
k=n.$1(j)
if(typeof k!=="number")return k.bh()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.bh()
k=k<1}else k=!0
if(k)continue
h=A.pC(g,n.$1(j),n.$1(i),new A.n4(o,n,f,g,e,a),!1)
if(!h.gf6())B.a.p(s,new A.y(h,f.br(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.gW()],d),c)
return s},
$S:72}
A.n7.prototype={
$1(a){return B.c.ap(a*this.a)},
$S:21}
A.n4.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gbC()),o=r.$1(q.gbq())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.gW(),a,s.f,J.e1(r.$1(q.b)),J.e1(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.n5.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.pv(j,a,new A.n3(j,a))
else A.rC(j,a,k)
for(k=J.z(l.c),q=t.a,p=t.n,o=l.d;k.l();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.tq(o,m)
try{A.tg(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.k(r)],q),p)}}},
$S:3}
A.n3.prototype={
$1(a){return A.i_(this.a,this.b,a)},
$S:0}
A.nl.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.A)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.A)},
$S:3}
A.oz.prototype={
$1(a){var s,r
A.k(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.nd.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(h.a){r=h.c
B.e.aB(h.b.ai(a,r),0,r,255)}r=h.b
q=h.d
p=h.e
o=t.a
s=r.j("FPDFBitmap_CreateEx",A.b([q,p,4,a,q*4],o),t.S)
if(J.D(s,0))throw A.e(B.af)
try{h.f.$1(s)}finally{r.j("FPDFBitmap_Destroy",A.b([A.k(s)],o),t.n)}o=h.c
n=new Uint8Array(A.H(r.ai(a,o)))
for(r=n.length,m=n.$flags|0,l=0;l<o;l+=4){if(!(l<r))return A.a(n,l)
k=n[l]
j=l+2
if(!(j<r))return A.a(n,j)
i=n[j]
m&2&&A.i(n)
n[l]=i
n[j]=k}return new A.aS(n,q,p)},
$S:16}
A.nZ.prototype={
$1(a){var s
A.k(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.nf.prototype={
$1(a){return A.pD(this.a,a,this.b,this.c)},
$S:38}
A.ne.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gW()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gW(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gW()],n),m)}},
$S:2}
A.ng.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.e.aB(p.ai(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.D(s,0))throw A.e(B.af)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.k(s)],r),t.n)}return new Uint8Array(A.H(p.ai(a,q)))},
$S:38}
A.na.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.ag)
s=this.a
s.a6(0,new A.n9(a,s,this.b))
return a.an()},
$S:7}
A.n9.prototype={
$2(a,b){var s
A.k(a)
t.H.a(b)
s=this.a
s.bV(a)
if(this.b.a>1&&!s.cv(a))return
s.X(a,new A.n8(this.c,a,b),t.o)},
$S:39}
A.n8.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.b_(c,a5),a0=J.C(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.r(A.S(d))
r=Math.max(A.aX(s),0)
q=Math.max(A.aX(a2),0)
if(typeof s!=="number")return s.S()
if(typeof a3!=="number")return A.P(a3)
p=Math.min(s+a3,a.gbC())
if(typeof a2!=="number")return a2.S()
if(typeof a4!=="number")return A.P(a4)
o=Math.min(a2+a4,a.gbq())
a0=p-r
if(!(a0>=3&&o-q>=3))A.r(A.bf(B.d6,e,e,B.f,e,this.b+1))
n=a.br(r,q,a0,o-q)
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
if(!a1)A.r(A.S(d))
if(typeof j!=="number")return j.S()
if(typeof h!=="number")return A.P(h)
if(typeof l!=="number")return A.P(l)
g=j+h+l
if(typeof i!=="number")return i.S()
if(typeof m!=="number")return A.P(m)
if(typeof k!=="number")return A.P(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.eQ.prototype={}
A.nn.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="FPDF_GetPageCount",a0=a4.a,a1=a4.b,a2=t.a,a3=t.S
if(a0.j("FPDF_GetFormType",A.b([a1],a2),a3)===2)throw A.e(B.ag)
n=a0.j("FPDF_GetSecurityHandlerRevision",A.b([a1],a2),a3)>=0
s=A.bc(a4.bv(!0))
r=n?A.bc(a4.an()):s
q=A.pN(s)
m=t.gi
p=new A.ko(A.b([],t.jY),A.F(a3,t.X),new A.iL(A.F(a3,m),A.a2(a3),A.a2(a3),A.F(a3,m)))
m=t.d0
l=A.F(a3,m)
for(k=b.a,j=k.length,i=b.b,h=0;h<k.length;k.length===j||(0,A.J)(k),++h){g=k[h]
f=g.a
if(f<0||f>=a0.j(a,A.b([a1],a2),a3))A.r(A.ep("There is no page "+(f+1)+"."))
if(J.al(q)!==a0.j(a,A.b([a1],a2),a3))throw A.e(A.dm("The pages are not in order."))
l.m(0,f,a4.X(f,new A.nm(i,g,f,a4,s,r,q,p),m))}try{A.yb(p.c,p.b,r,q,s)}catch(e){a0=A.aE(e)
if(a0 instanceof A.a7){o=a0
throw A.e(A.dm(o.a))}else throw e}d=n?A.wO(i,b.c,r,p.a):A.wY(r,p.a)
c=A.xs(r,p,d)
A.w0(i,new A.bi(c,b.c.b),l)
return c},
$S:7}
A.nm.prototype={
$1(a){var s=this,r=s.a,q=s.b,p=s.c,o=new A.eQ(p,A.yo(r,A.i0(r,a),q.b),q.c)
q=s.r
if(!(p>=0&&p<q.length))return A.a(q,p)
A.vZ(s.d,a,s.e,s.f,q[p],o,s.w)
return A.wb(r,a,o)},
$S:76}
A.ko.prototype={
b4(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.iY(B.P,r<32768?r+64:p)
B.e6.i6(A.iA(c,B.C,p,p),q,p,!1,15)
B.a.p(s,new A.fe(q.bF(),b))
return new A.t(-s.length)}}
A.lh.prototype={
$1(a){A.k(a)
return a<0||a>=this.a.length},
$S:0}
A.li.prototype={
$1(a){return B.c.aJ(A.a9(a),4)},
$S:77}
A.ma.prototype={
$1(a){var s
A.k(a)
s=this.a.a.gbE()
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:78}
A.mb.prototype={
$1(a){t.J.a(a)
return a.a==="BDC"&&a.b.length>1},
$S:79}
A.mc.prototype={
$1(a){var s
if(a.a==="BDC"){s=A.iE(a.b,t.w)
s=(s==null?null:s.a)===B.G}else s=!1
if(s){s=B.a.gP(a.b)
s=B.h.aq(B.k.a9(A.a_(this.a.a.a,s.b,s.c)),1)}else s=null
return s},
$S:80}
A.l3.prototype={
$1(a){var s=this.a
return A.am(["Type","/XObject","Subtype","/Image","Width",""+s.b,"Height",""+s.a,"BitsPerComponent","8","ColorSpace",a],t.N,t.X)},
$S:81}
A.l2.prototype={
$1(a){return A.k(a)<255},
$S:0}
A.mW.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:82}
A.mV.prototype={
$1(a){return this.a.u(B.h.aq(A.ay(a),1))},
$S:40}
A.m7.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.X(0,new A.m6(s,o),t.P)
m=A.bc(a.an())
o=m.h(0,B.a.ga4(A.pN(m)))
o.toString
r=t.f
o=r.a(o).h(0,"Annots")
q=o instanceof A.t?m.h(0,o.a):o
q.toString
o=t.j
o.a(q)
n=this.c.b
l=A.f(n).i("Z<1>")
k=A.b8(new A.Z(n,l),l.i("d.E"))
l=A.b([],t.gY)
for(q=J.z(q),n=m.b,j=m.a;q.l();){i=q.gn()
if(i instanceof A.t){h=i.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a0(j,h)
h.t()
h.t()
h.t()
h=h.T()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.t){h=g.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a0(j,h)
h.t()
h.t()
h.t()
h=h.T()
g=h}else g=b}f=b
h=!1
if(r.b(g)){e=g.h(0,"N")
if(e==null)d=g.u("N")
else d=!0
if(d)if(e instanceof A.t){f=e.a
h=!k.D(0,f)}}if(h){if(n.u(f)){h=n.h(0,f)
h.toString
h=new A.a0(j,h)
h.t()
h.t()
h.t()
h=h.T()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.t){h=c.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a0(j,h)
h.t()
h.t()
h.t()
h=h.T()
c=h}else c=b}h=m.bw(f)
d=[]
if(o.b(c))B.a.G(d,c)
else if(c!=null)d.push(c)
d.push("/ASCIIHexDecode")
d.push("/FlateDecode")
l.push(new A.dS(h,d,f))}}if(l.length!==s.length)throw A.e(B.E)
return l},
$S:84}
A.m6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.J)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.D(r,0))throw A.e(B.E)
try{if(!J.D(A.bX(n,J.bn(B.z.gH(new Float32Array(A.H(A.b([0,1,1,0],k))))),new A.m4(n,r),j),0)){h=A.q(new A.az(A.vL(s.a)),j)
h.push(0)
g=!J.D(A.bX(n,J.bn(B.q.gH(new Uint16Array(A.H(h)))),new A.m5(n,r),j),0)}else g=!1
q=g
if(!q)throw A.e(B.E)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.k(r)],m),l)}}},
$S:3}
A.m4.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.m5.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.lo.prototype={
$1(a){this.a.a6(0,new A.ln(a,this.b))},
$S:28}
A.ln.prototype={
$2(a,b){this.a.X(A.k(a),new A.lm(this.b,t.d0.a(b)),t.P)},
$S:85}
A.lm.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=t.a,k=t.S,j=m.j("FPDFPage_CountObjects",A.b([a],l),k),i=this.b,h=J.C(i)
if(j!==h.gk(i))throw A.e(A.dm(""+j+" objects instead of "+h.gk(i)))
for(i=A.aN(i,0,t.bb),h=J.z(i.a),s=i.b,i=new A.X(h,s,A.f(i).i("X<1>"));i.l();){r={}
q=i.c
q=q>=0?new A.y(s+q,h.gn()):A.r(A.Y())
r.a=null
p=q.a
o=q.b
r.a=o
q=m.j("FPDFPage_GetObject",A.b([a,p],l),k)
n=m.j("FPDFPageObj_GetType",A.b([q],l),k)
q=A.fy(m,q)
if(!(n===o.b&&A.cK(4,k).ag(0,new A.ll(r,new A.de(q,n)))))throw A.e(A.dm("Object "+p+" is at "+A.N(q)+" and not "+A.N(r.a.a)))}},
$S:3}
A.ll.prototype={
$1(a){A.k(a)
return Math.abs(J.T(this.b.a,a)-J.T(this.a.a.a,a))<0.2},
$S:0}
A.nk.prototype={
$1(a){var s=this,r=s.a
a.bV(r)
return a.X(r,new A.ni(s.b,s.c,s.d,s.e,a),t.C)},
$S:26}
A.ni.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.i0(g,a)
for(s=i.b,s=A.aU(s,s.r,A.f(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.l();){n=s.d
if(n==null)n=p.a(n)
if(n<0||n>=f.length)throw A.e(B.aE)
if(n>>>0!==n||n>=f.length)return A.a(f,n)
if(g.j("FPDFPage_RemoveObject",A.b([a,f[n]],r),q)!==0){if(n>>>0!==n||n>=f.length)return A.a(f,n)
g.j("FPDFPageObj_Destroy",A.b([f[n]],r),o)}}m=A.b_(g,a)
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
j=l[3]}if(!r)throw A.e(A.S("Pattern matching error"))
s=new A.nj(i.d)
return A.pC(g,Math.max(1,A.aX(s.$1(k))),Math.max(1,A.aX(s.$1(j))),new A.nh(h,s,m,g,a,i.e),!0)},
$S:16}
A.nj.prototype={
$1(a){return B.c.ap(a*this.a)},
$S:21}
A.nh.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gbC()),j=m.$1(l.gbq())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.e1(m.$1(r.b)),J.e1(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.gW()],q),p)
l.j("FPDF_FFLDraw",A.b([o.gW(),a,s,J.e1(m.$1(r.b)),J.e1(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.gW()],q),p)}},
$S:2}
A.br.prototype={
bt(a,b){var s,r=this
switch(B.b.a8(r.e,4)){case 0:s=new A.y(r.a+a,r.d-b)
break
case 1:s=new A.y(r.a+b,r.b+a)
break
case 2:s=new A.y(r.c-a,r.b+b)
break
default:s=new A.y(r.c-b,r.d-a)
break}return s},
bg(a,b){var s,r=this
switch(B.b.a8(r.e,4)){case 0:s=new A.y(a-r.a,r.d-b)
break
case 1:s=new A.y(b-r.b,a-r.a)
break
case 2:s=new A.y(r.c-a,b-r.b)
break
default:s=new A.y(r.d-b,r.c-a)
break}return s},
gbC(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gbq(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
bX(a,b,c,d){var s=this.bg(a,b),r=s.a,q=s.b,p=this.bg(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
br(a,b,c,d){var s=b+d,r=this.bt(a,s),q=r.a,p=r.b,o=this.bt(a+c,s),n=this.bt(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.mZ.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.bW:A.bt(s,a,4)},
$S:8}
A.oa.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.ce:A.bt(s,a,6)},
$S:8}
A.nK.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.a.gcL(A.bt(s,a,1))},
$S:29}
A.oN.prototype={
$1(a){var s,r,q
t.H.a(a)
s=this.a
r=(s.d+s.b)/2
q=(s.c+s.a)/2
s=J.C(a)
return r>=s.h(a,0)&&r<=s.h(a,2)&&q>=s.h(a,1)&&q<=s.h(a,3)},
$S:42}
A.o_.prototype={
$1(a){var s,r
A.k(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.ot.prototype={
$1(a){var s,r=this.a
a.bV(r)
s=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.w9(a,this.b,r)
return a.X(r,new A.os(this.c,s),t.G)},
$S:35}
A.os.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=A.b_(h,a),f=A.i0(h,a),e=this.b,d=e!=null&&A.tj(h,e,f),c=A.wN(h,a,g,f,e)
e=A.b([],t.ax)
for(s=t.S,r=A.aN(f,0,s),q=J.z(r.a),p=r.b,r=new A.X(q,p,A.f(r).i("X<1>")),o=t.a;r.l();){n=r.c
n=n>=0?new A.y(p+n,q.gn()):A.r(A.Y())
m=n.b
if(h.j("FPDFPageObj_GetType",A.b([m],o),s)!==1){l=A.rO(g,A.fy(h,m))
if(l!=null)e.push(new A.fd(l,n.a))}}h=g.gbC()
s=g.gbq()
h=c.length===0&&B.a.Z(e,new A.or(h*s))
s=A.b([],t.d)
if(d)for(r=c.length,k=0;k<c.length;c.length===r||(0,A.J)(c),++k)s.push(c[k].iG())
r=A.b([],t.ic)
if(d)for(q=e.length,p=t.N,o=t.K,k=0;k<e.length;e.length===q||(0,A.J)(e),++k){n=e[k]
j=n.a
i=J.C(j)
if(Math.min(i.h(j,2),i.h(j,3))>=3)r.push(A.am(["id",n.b,"box",j],p,o))}return A.am(["canEdit",d,"isScan",h,"lines",s,"pictures",r],t.N,t.X)},
$S:89}
A.or.prototype={
$1(a){var s=t.bi.a(a).a,r=J.C(s)
return r.h(s,2)*r.h(s,3)>this.a*0.8},
$S:136}
A.mg.prototype={
$0(){return $.m1=null},
$S:4}
A.lp.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a
if(l.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.q_(B.e.gH(new Uint8Array(A.H(l.ai(a,16)))))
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
if(!r)throw A.e(A.S("Pattern matching error"))
if(typeof o!=="number")return o.Y()
if(typeof n!=="number")return n.Y()
if(typeof q!=="number")return q.Y()
if(typeof p!=="number")return A.P(p)
return(o<<24|n<<16|q<<8|p)>>>0},
$S:1}
A.m8.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.d6(s.ai(a,r-1),0,null)},
$S:22}
A.m9.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.m3.prototype={
$1(b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=0,b=d.b,a=d.c,a0=t.a,a1=t.S,a2=d.a,a3=d.d,a4=d.e,a5=b3+8,a6=b3+16,a7=b3+24,a8=b3+32,a9=b3+40,b0=b.a,b1=t.eb,b2=t.k5
for(;;){f=c
e=b.j("FPDFText_CountChars",A.b([a],a0),a1)
if(typeof f!=="number")return f.bh()
if(!(f<e))break
A:{s=b.j("FPDFText_GetUnicode",A.b([a,A.k(c)],a0),a1)
r=b.j("FPDFText_IsGenerated",A.b([a,A.k(c)],a0),a1)===1?0:b.j("FPDFText_GetTextObject",A.b([a,A.k(c)],a0),a1)
if(J.D(r,0)){a2.a=a2.a||J.D(s,32)
break A}f=b1.a(A.cz(b0.memory).buffer)
f=new Uint8Array(f,b3,48)
B.e.aB(f,0,48,0)
b.j("FPDFText_GetCharBox",A.b([a,A.k(c),b3,a5,a6,a7],a0),a1)
b.j("FPDFText_GetCharOrigin",A.b([a,A.k(c),a8,a9],a0),a1)
q=null
p=null
o=null
n=null
m=null
l=null
f=b1.a(A.cz(b0.memory).buffer)
f=new Uint8Array(f,b3,48)
k=J.u6(B.e.gH(new Uint8Array(A.H(f))))
f=J.al(k)===6
if(f){q=J.T(k,0)
p=J.T(k,1)
o=J.T(k,2)
n=J.T(k,3)
m=J.T(k,4)
l=J.T(k,5)}if(!f)throw A.e(A.S("Pattern matching error"))
j=null
i=null
h=a3.bg(m,l)
j=h.a
i=h.b
g=b.j("FPDFText_HasUnicodeMapError",A.b([a,A.k(c)],a0),a1)===1
f=a4.h(0,r)
if(f==null){f=A.b([],b2)
a4.m(0,r,f)}e=g?0:s
B.a.p(f,new A.bV(e,a2.b++,j,i,a3.bX(q,o,p,n),a2.a))
a2.a=!1}f=c
if(typeof f!=="number")return f.S()
c=f+1}},
$S:3}
A.iL.prototype={}
A.ov.prototype={
$1(a){t.gi.a(a)
return a.gc2(a)},
$S:91}
A.mp.prototype={
$2(a,b){var s,r,q,p=this
if(a instanceof A.t){s=p.b.h(0,a.a)
s=s==null?null:s.D(0,b)
s=s!==!0}else s=!0
if(s)return
r=p.a.a
s=p.c
q=p.d
for(;;){if(!(r>=0&&q.p(0,r)))break
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r].a}},
$S:44}
A.mo.prototype={
$2(a,b){return B.b1.D(0,A.ay(a))},
$S:92}
A.mG.prototype={
$1(a){var s=this.a
return s.u(a)?s.h(0,a):this.b.h(0,a)},
$S:93}
A.mF.prototype={
$1(a){return a instanceof A.t?this.a.$1(a.a):a},
$S:10}
A.nN.prototype={
$1(a){return t.f.b(a)&&J.D(a.h(0,"Subtype"),"/Form")&&!a.u("Resources")},
$S:5}
A.bV.prototype={}
A.U.prototype={
bU(a,b){var s=this.d
return a*Math.cos(s)+b*Math.sin(s)},
gaI(){var s,r,q=this,p=q.z
if(p===$){s=q.d
r=Math.cos(s)
s=Math.sin(s)
q.z!==$&&A.e0()
p=q.z=q.c*r-q.b*s}return p},
gaN(){var s,r,q,p=this,o=p.Q
if(o===$){s=A.rR(p.r,p.geN())
if(s==null){r=p.b
q=p.c
s=new A.y(p.bU(r,q),p.bU(r,q))}p.Q!==$&&A.e0()
o=p.Q=s}return o},
gc1(){return this.r==null&&B.a.ag(this.w,new A.jq())},
gf7(){return B.a.ag(this.w,new A.jr())}}
A.jq.prototype={
$1(a){var s=t.iM.a(a).a
return s<=32||s===160},
$S:43}
A.jr.prototype={
$1(a){return A.fC(t.iM.a(a).a)},
$S:43}
A.c4.prototype={
iG(){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.F(t.fz,t.S)
for(s=this.a,r=J.ae(s),q=r.gq(s);q.l();){p=q.gn()
g.ff(new A.y(p.x,p.y),new A.ji(p),new A.jj(p))}o=new A.aG(g,g.$ti.i("aG<1,2>")).ae(0,new A.jk()).a
n=o.b
m=r.ae(s,new A.jl())
l=A.yk(this)
q=A.b([],t.b)
for(p=r.gq(s);p.l();){k=p.gn().r
if(k!=null)q.push(k)}p=t.lg
k=t.nE
j=new A.aB(q,p.a(new A.jm()),k).ae(0,B.a2)
i=new A.aB(q,p.a(new A.jn()),k).ae(0,B.a2)
h=A.b([],t.t)
for(s=r.gq(s);s.l();)h.push(s.gn().a)
s=A.b([j,i,new A.aB(q,p.a(new A.jo()),k).ae(0,B.Q)-j,new A.aB(q,p.a(new A.jp()),k).ae(0,B.Q)-i],t.u)
r=m.c
q=!m.e&&Math.abs(m.d)<0.01
return A.am(["ids",h,"text",l.a,"isRightToLeft",l.b,"box",s,"baseline",r,"isLevel",q,"size",m.f,"color",o.a,"isBold",n.b,"isItalic",n.c,"family",n.a],t.N,t.X)}}
A.ji.prototype={
$1(a){return A.k(a)+this.a.w.length},
$S:1}
A.jj.prototype={
$0(){return this.a.w.length},
$S:13}
A.jk.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:96}
A.jl.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return b.w.length>a.w.length?b:a},
$S:97}
A.jm.prototype={
$1(a){return J.T(t.H.a(a),0)},
$S:14}
A.jn.prototype={
$1(a){return J.T(t.H.a(a),1)},
$S:14}
A.jo.prototype={
$1(a){var s
t.H.a(a)
s=J.C(a)
return s.h(a,0)+s.h(a,2)},
$S:14}
A.jp.prototype={
$1(a){var s
t.H.a(a)
s=J.C(a)
return s.h(a,1)+s.h(a,3)},
$S:14}
A.o5.prototype={
$1(a){return B.c.ap(a.d*50)},
$S:99}
A.o0.prototype={
$2(a,b){var s,r,q,p=t.B
p.a(a)
p.a(b)
p=this.a
s=p.$1(a)
p=p.$1(b)
if(typeof s!=="number")return s.bx()
if(typeof p!=="number")return A.P(p)
r=s-p
if(r!==0)return r
q=B.c.ak(a.gaI(),b.gaI())
return q!==0?q:a.a-b.a},
$S:18}
A.o1.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ak(a.gaN().a,b.gaN().a)},
$S:18}
A.o2.prototype={
$1(a){var s,r,q,p
t.g.a(a)
s=this.a
r=J.ae(a)
q=s.f
p=Math.max(r.gP(a).f,q)
return p<Math.min(r.gP(a).f,q)*1.7&&s.gaN().a-A.rt(a)<p*1.3},
$S:101}
A.o3.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:18}
A.o4.prototype={
$2(a,b){var s=t.p3
s.a(a)
s.a(b)
return J.ds(a.a).a-J.ds(b.a).a},
$S:102}
A.lM.prototype={
$1(a){return t.B.a(a).gaN().b},
$S:19}
A.kc.prototype={
iv(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a5.gc1()?0.15:0.9,a3=this.a,a4=a3.length
for(s=this.b*a2,r=0;r<a4;){q=B.b.a0(r+a4,2)
if(!(q<a3.length))return A.a(a3,q)
if(a3[q].a[1].gaI()<a5.gaI()-s)r=q+1
else a4=q}for(a3=A.c2(a3,r,null,A.W(a3).c),p=a3.$ti,a3=new A.bq(a3,a3.gk(0),p.i("bq<a6.E>")),o=a5.w,n=a5.d,p=p.i("a6.E"),m=a5.f,l=null,k=1/0;a3.l();){j=a3.d
j=(j==null?p.a(j):j).a
i=j[2]
h=j[1]
g=j[3]
f=j[0]
j=h.gaI()
e=a5.gaI()
if(j>e+s)break
if(Math.abs(h.d-n)>0.02)continue
d=a5.gaN()
c=d.a
d=d.b
q=(c+d)/2
b=h.f
a=b*(a5.gc1()?0.7:0.4)
if(q<g-a||q>f+a)continue
a0=Math.abs(e-j)
if(o.length===0)a1=d-c<b&&m>b*0.8&&m<b*1.25
else a1=!0
if(a0<b*(a1?a2:0.15)&&a0<k){k=a0
l=i}}return l}}
A.kd.prototype={
$1(a){return t.B.a(a).gaN().a},
$S:19}
A.ke.prototype={
$2(a,b){var s=t.hB
s.a(a)
s.a(b)
return B.c.ak(a.a[1].gaI(),b.a[1].gaI())},
$S:104}
A.kf.prototype={
$2(a,b){return Math.max(A.a9(a),J.ds(t.g.a(b)).f)},
$S:105}
A.aj.prototype={
ip(a,b,c){var s,r,q,p,o=this,n=A.r9(b,c)
o.b=Math.min(o.b,n.a)
o.c=Math.max(o.c,n.b)
o.e=b.b
s=o.w
r=b.a
B.a.p(s,A.rn(r))
q=o.a.a
if(!(A.fC(q)&&!A.fC(r)))p=(q===1575||q===1570||q===1571||q===1573)&&r===1604
else p=!0
if(!p)return
o.a=b
r=A.W(s).i("bu<1>")
r=A.q(new A.bu(s,r),r.i("a6.E"))
B.a.bi(s,0,r)},
gdF(){var s=this.a.a
return s===32||s===160||s===9}}
A.oC.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ak(a.gaN().a,b.gaN().a)},
$S:18}
A.oD.prototype={
$1(a){return A.rA(t.x.a(a).a.a)},
$S:15}
A.oE.prototype={
$1(a){return A.rz(t.x.a(a).a.a)},
$S:15}
A.oF.prototype={
$1(a){return t.B.a(a).w.length===0},
$S:107}
A.oG.prototype={
$1(a){return t.B.a(a).f},
$S:19}
A.lT.prototype={
$1(a){var s=t.x.a(a).a.a
return A.rY(s)!==s},
$S:15}
A.lX.prototype={
$1(a){return!t.x.a(a).gdF()},
$S:15}
A.lY.prototype={
$2(a,b){var s=t.x
return s.a(a).d-s.a(b).d},
$S:48}
A.lW.prototype={
$1(a){var s=a.b,r=this.a
r=(r.b+r.c)/2
return Math.max(0,Math.max(s-r,r-a.c))},
$S:109}
A.lZ.prototype={
$2(a,b){var s,r,q,p=t.x
p.a(a)
p.a(b)
p=this.a
s=J.oT(p.$1(b),p.$1(a))
if(s!==0)return s<0?b:a
p=b.b
r=b.c
q=this.b
q=(q.b+q.c)/2
return Math.abs((p+r)/2-q)<Math.abs((a.b+a.c)/2-q)?b:a},
$S:110}
A.m_.prototype={
$2(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.ak((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.d-b.d},
$S:48}
A.oy.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.a2(t.S)
r=f.a
q=[b]
B.a.G(q,A.wR(r,a))
r.cs(q,s)
q=f.b
if(!s.Z(0,q.gbW(q)))return b
q=t.N
p=t.X
o=A.co(b,q,p)
n=J.z(f.c?B.c5:c.ga5())
m=f.d
l=m.b
m=m.a
k=r.b
r=r.a
while(n.l()){j=n.gn()
i=c.h(0,j)
if(i instanceof A.t){h=i.a
if(l.u(h)){h=l.h(0,h)
h.toString
h=new A.a0(m,h)
h.t()
h.t()
h.t()
h=h.T()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.t){h=g.a
if(k.u(h)){h=k.h(0,h)
h.toString
h=new A.a0(r,h)
h.t()
h.t()
h.t()
h=h.T()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.ga5().ag(0,g.gbe())
else h=!1
if(h){h=A.eC(q,p)
h.G(0,i)
if(e.b(g))h.G(0,g)
o.m(0,j,h)}}return o},
$S:49}
A.ow.prototype={
$1(a){var s=this.a.h(0,A.k(a))
return t.f.b(s)&&J.D(s.h(0,"Type"),"/Pages")&&s.u("Parent")&&s.u("Resources")},
$S:0}
A.ox.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.u("Resources")?b:c},
$S:49}
A.cS.prototype={}
A.iZ.prototype={}
A.kx.prototype={
ei(a,b){var s,r=this.a,q=this.b.h(0,a)
if(q instanceof A.t)q=r.h(0,q.a)
A:{if(t.f.b(q)){s=q.h(0,B.h.aq(b,1))
r=s instanceof A.t?r.h(0,s.a):s
break A}r=null
break A}return r},
iz(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=A.b([],t.pl),b2=a9.c,b3=b2.gbE(),b4=A.b([],t.nb),b5=new A.dg(!1,1)
for(s=A.aN(b3,0,t.J),r=J.z(s.a),q=s.b,s=new A.X(r,q,A.f(s).i("X<1>")),p=t.w,o=b2.gf3(),n=t.f,m=b2.a,l=t.S,k=a9.a,j=k.b,k=k.a,i=B.a7,h=0,g=!1;s.l();){f=s.c
f=f>=0?new A.y(q+f,r.gn()):A.r(A.Y())
e=f.a
d=f.b
c=d.a
b=d.b
a=A.iE(b,p)
if("q"===c){B.a.p(b4,b5)
continue}a0="Q"===c
if(a0&&b4.length===0){++h
continue}if(a0){if(0>=b4.length)return A.a(b4,-1)
b5=b4.pop()
continue}if("BT"===c){g=!0
continue}if("ET"===c){g=!1
continue}if("Tz"===c&&a!=null){if(a.a===B.ao){f=A.j5(B.k.a9(A.a_(m,a.b,a.c)))
if(f==null)f=0}else f=0
b5=new A.dg(b5.a,f/100)
continue}if("Tf"===c){f=b.length
f=f>1&&b[f-2].a===B.G}else f=!1
if(f){f=b.length
a1=f-2
if(!(a1>=0))return A.a(b,a1)
a1=b[a1]
a2=a9.ei("Font",B.k.a9(A.a_(m,a1.b,a1.c)))
a3=b0
if(n.b(a2)){f=a2.h(0,"Encoding")
if(f instanceof A.t){f=f.a
if(j.u(f)){f=j.h(0,f)
f.toString
f=new A.a0(k,f)
f.t()
f.t()
f.t()
f=f.T()}else f=a3
a3=f}else a3=f}a4=n.b(a3)?a3.h(0,"WMode"):b0
f=B.h.f2(A.N(a3),"-V")||J.D(a4,"1")
b5=new A.dg(f,b5.b)
continue}if("BMC"===c||"BDC"===c){if(i.length>200)throw A.e(B.dZ)
f=A.q(i,l)
f.push(e)
i=f
continue}if("EMC"===c){f=i.length
if(f!==0)i=B.a.by(i,0,f-1)
continue}f=!1
if("Tj"===c||"'"===c||'"'===c||"TJ"===c)if(a!=null)f=a.a===B.a8?B.a.Z(a.d,o):b2.cu(a)
if(f){a5=a9.ha(e)
B.a.p(b1,new A.cS(d,!0,b5.b,a9.eh(a),a5.a,a5.b,b5.a,i,b0))
continue}if("BI"===c){B.a.p(b1,new A.cS(d,!1,1,0,0,!1,!1,i,b0))
continue}if("Do"===c)f=(a==null?b0:a.a)===B.G
else f=!1
if(f){a6=B.k.a9(A.a_(m,a.b,a.c))
a7=a9.ei("XObject",a6)
f=!1
if(n.b(a7)){a8=a7.h(0,"Subtype")
if(a8==null)a1=a7.u("Subtype")
else a1=!0
if(a1)f="/Image"===a8}if(f)B.a.p(b1,new A.cS(d,!1,1,0,0,!1,!1,i,B.h.aq(a6,1)))}}s=B.h.aa("q\n",h+1)
r=g?"ET\n":""
return new A.iZ(b2,b1,a9.b,s,"\n"+r+B.h.aa("EMC\n",i.length)+B.h.aa("Q\n",b4.length+1))},
eh(a){var s,r
if(a.a!==B.a8)return 0
s=a.d
r=A.W(s)
return new A.eZ(s,r.i("p(1)").a(new A.ky(this)),r.i("eZ<1>")).dz(0,0,new A.kz(this),t.V)},
ha(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gbE(),r=A.c2(r,a+1,null,A.W(r).c),q=r.$ti,r=new A.bq(r,r.gk(0),q.i("bq<a6.E>")),q=q.i("a6.E"),p=s.gf3(),o=0;r.l();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.dz.D(0,m))return B.b0
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.eh(B.a.gP(l))
n=B.a.gP(l)
if(n.a===B.a8?B.a.Z(n.d,p):s.cu(n))return new A.y(o,!0)}return B.b0}}
A.ky.prototype={
$1(a){return!this.a.c.cu(t.w.a(a))},
$S:50}
A.kz.prototype={
$2(a,b){return A.a9(a)+this.a.c.ix(t.w.a(b))},
$S:113}
A.a7.prototype={
v(a){return this.a}}
A.cr.prototype={
aZ(){return"OperandKind."+this.b}}
A.aO.prototype={}
A.b6.prototype={}
A.hi.prototype={
gbE(){var s,r=this,q=r.c
if(q===$){s=r.ht()
r.c!==$&&A.e0()
r.c=s
q=s}return q},
ix(a){var s
if(a.a===B.ao){s=A.j5(B.k.a9(A.a_(this.a,a.b,a.c)))
if(s==null)s=0}else s=0
return s},
cu(a){var s,r,q,p,o
t.w.a(a)
if(a.a!==B.ap)return!1
s=this.a
r=a.b
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===40)return a.c-r>2
for(p=r+1,r=a.c-1;p<r;++p){if(!(p<q))return A.a(s,p)
o=s[p]
if(!(o===32||o===10||o===13||o===9||o===12||o===0))return!0}return!1},
ht(){var s,r,q,p,o,n,m,l=this,k=A.b([],t.fI),j=t.aX,i=A.b([],j)
for(s=l.a,r=s.length;;){l.d8()
q=l.b
if(q>=r)return k
p=l.d7(0)
if(p!=null){if(i.length>1e6)throw A.e(B.e2)
B.a.p(i,p)
continue}o=l.b
n=B.k.a9(A.a_(s,q,o===q?l.b=o+1:o))
if(n==="BI")l.hF()
if(B.dA.D(0,n)){o=l.d
m=i.length
o+=1+m
l.d=o
if(o>2e6)throw A.e(B.dW)
q=m===0?q:B.a.ga4(i).b
B.a.p(k,new A.b6(n,i,q,l.b))}i=A.b([],j)}},
d7(a){var s,r,q,p,o,n,m,l,k,j=this
if(a>60)throw A.e(B.dO)
s=j.b
r=j.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
if(47===p){j.b=s+1
j.eA()
return new A.aO(B.G,s,j.b,B.O)}if(40===p){j.hG()
return new A.aO(B.ap,s,j.b,B.O)}if(91===p){j.b=s+1
o=j.ef(93,a)
return new A.aO(B.a8,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.ef(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.aO(B.cB,s,r?j.b=m+1:m,o)}if(n){l=B.e.dA(r,62,s)
if(l<0)throw A.e(B.b5)
r=l+1
j.b=r
return new A.aO(B.ap,s,r,B.O)}j.eA()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.aO(B.ao,s,q,B.O)
return B.dr.D(0,B.k.a9(A.a_(r,s,q)))?new A.aO(B.aU,s,j.b,B.O):null},
ef(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.aX)
for(s=b+1,r=m.a,q=r.length;;){m.d8()
p=m.b
if(p>=q)throw A.e(B.dY)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.d7(s)
n=m.b
if(n===p)throw A.e(B.dX)
if(++m.d>2e6)throw A.e(B.dS)
B.a.p(l,o==null?new A.aO(B.aU,p,n,B.O):o)}},
d8(){var s,r,q,p,o=this
for(s=o.a,r=s.length;q=o.b,q<r;){if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(p===37)for(;;){if(q<r){if(!(q<r))return A.a(s,q)
p=s[q]
p=p!==10&&p!==13}else p=!1
if(!p)break;++q
o.b=q}else if(p===32||p===10||p===13||p===9||p===12||p===0)o.b=q+1
else return}},
eA(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(s<p){if(!(s>=0&&s<p))return A.a(q,s)
r=!A.uS(q[s])}else r=!1
if(!r)break
this.b=s+1}},
hG(){var s,r,q,p,o,n,m=this
for(s=m.a,r=s.length,q=0;p=m.b,p<r;){o=p+1
m.b=o
if(!(p>=0&&p<r))return A.a(s,p)
n=s[p]
if(n===92)m.b=o+1
if(n===40)++q
if(n===41){--q
p=q===0}else p=!1
if(p)return}throw A.e(B.b5)},
hF(){var s,r,q,p,o,n=this
for(s=n.a,r=s.length;;){n.d8()
q=n.b
if(q>=r)throw A.e(B.b4)
if(!(q>=0))return A.a(s,q)
if(s[q]===73){p=q+1
p=p<r&&s[p]===68}else p=!1
if(p)break
n.d7(0)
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
q=p&&n.hm(q,12)}else q=o
o=q}}if(!o)continue
n.b+=2
return}throw A.e(B.b4)},
hm(a,b){var s,r,q=this.a,p=q.length,o=a+b,n=a
for(;;){if(!(n<o&&n<p))break
if(!(n>=0&&n<p))return A.a(q,n)
s=q[n]
if(s<=126){if(s<32)r=!(s===32||s===10||s===13||s===9||s===12||s===0)
else r=!1
r=r||s===0}else r=!0
if(r)return!1;++n}return!0}}
A.oH.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.t)m=n.h(0,m.a)
A:{if(m==null){n=B.ca
break A}if(t.j.b(m)){s=[]
for(r=J.z(m),q=n.b,n=n.a;r.l();){p=r.gn()
if(p instanceof A.t){o=p.a
if(q.u(o)){o=q.h(0,o)
o.toString
o=new A.a0(n,o)
o.t()
o.t()
o.t()
o=o.T()}else o=null}else o=p
s.push(o)}n=s
break A}n=[m]
break A}return n},
$S:114}
A.lS.prototype={
$1(a){return A.k(a)!==62},
$S:0}
A.lR.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.e(B.dR)
while(s=n.length,s<5)B.a.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.aF,o)
s.push(B.b.a8(B.b.cQ(r,B.aF[o]),256))}this.b.p(0,s)
B.a.bA(n)},
$S:4}
A.oA.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.hV(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.e(B.bM)
s=n.b
if(s!=null&&A.hV(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.r(B.br)
l=$.pX()
if(!l.b.test(q)||B.a3.a7(q).length>127)A.r(B.bJ)}return n.d.dQ(k,!0)},
$S:115}
A.kp.prototype={
iC(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.hv(),g=i.b2(h.h(0,"Root")),f=i.b2(h.h(0,"Info")),e=i.b2(h.h(0,"ID"))
if(g.length===0||e.length===0)A.aY()
s=t.S
r=A.F(s,s)
s=i.c
s.p(0,new Uint8Array(A.H(new A.az("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.R(q,q.r,q.e,A.f(q).i("R<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.hN(p,g===A.N(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.Z(r,r.$ti.i("Z<1>")).gP(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bJ(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.h.cD(A.N(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.h.f2(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.p(0,new Uint8Array(A.H(new A.az(l.v(0)))))
return s.b6()},
hv(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.d6(l,k<100?0:k-100,m)
l=A.ao("startxref\\s+(\\d+)\\s+%%EOF\\s*$").dw(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.aY()
n.f=A.bm(s,m)
if(n.ad()!=="xref")A.aY()
for(r=n.ad(),l=n.d;r!=="trailer";r=n.ad()){q=A.bm(r,m)
for(k=q+A.bm(n.ad(),m),p=q;p<k;++p){o=A.bm(n.ad(),m)
n.ad()
if(n.ad()==="n")l.m(0,p,o)}}return n.cX()},
hN(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.a.bA(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.ad()!==s)A.aY()
if(e.ad()!=="0")A.aY()
if(e.ad()!=="obj")A.aY()
e.b1()
r=e.f
q=e.gd3()
p=q?e.cX():B.cj
if(!q)e.dl()
o=e.f
n=e.ad()==="stream"
m=e.b2(p.h(0,"Type"))
l=e.b2(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.u("U")){if(p.u("EFF")&&e.b2(p.h(0,"EFF"))!==e.b2(p.h(0,"StmF")))A.r8()
return!1}k=new A.ks(e,r)
if(b&&e.b!=null&&!p.u("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.H(new A.az(s+" 0 obj\r\n"))))
e.e7(r,o)
d.p(0,new Uint8Array(A.H(new A.az("\r\nendobj\r\n"))))
return!0}if(B.h.D(l,"/Crypt"))A.r8()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.aY()
h=A.a_(e.a,j,j+e.hJ(i))
g=h.length
e.f=j+g
if(e.ad()!=="endstream")A.aY()
if(m==="/Metadata"&&l.length===0&&!B.e.gJ(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.f9(h)
h=f==null?h:f
B.a.p(d,new A.dh(i.a,i.b,new Uint8Array(A.H(new A.az(""+h.length)))))
B.a.al(d,new A.kt())
d=e.c
d.p(0,new Uint8Array(A.H(new A.az(s+" 0 obj\r\n"))))
e.e7(r,o)
d.p(0,new Uint8Array(A.H(new A.az("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.H(new A.az("\r\nendstream\r\nendobj\r\n"))))
return!0},
e7(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.J)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.a_(p,o,m.a))
q.p(0,m.c)}q.p(0,A.a_(p,o,b))},
hJ(a){var s,r,q,p,o=this,n=o.b2(t.k.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.bm(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.bm(r,null))
o.f=q==null?A.aY():q
if(0>=m)return A.a(n,0)
if(o.ad()!==r)A.aY()
if(o.ad()!=="0")A.aY()
if(o.ad()!=="obj")A.aY()
p=A.bm(o.ad(),null)
o.f=s
return p},
b2(a){return a==null?"":A.d6(this.a,a.a,a.b)},
cX(){var s,r,q,p,o,n,m,l=this,k=A.F(t.N,t.k)
l.b1()
if(!l.gd3())A.aY()
l.f+=2
l.b1()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.aY()
o=B.h.aq(l.ad(),1)
l.b1()
n=l.f
l.dl()
k.m(0,o,new A.y(n,l.f))
l.b1()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.u("ByteRange")||B.dy.D(0,l.b2(k.h(0,"Type")))
else s=!1
if(s)B.a.dL(l.e,new A.kq(m))
return k},
dl(){var s,r,q,p,o,n,m,l,k,j=this
j.b1()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gd3()
else n=!0
if(n){m=o?j.hn():j.hf()
s=j.b
l=s==null?null:s.f9(m)
if(l!=null){s=j.f
q=o?A.vr(l):new Uint8Array(A.H(new A.az(A.fA(l))))
B.a.p(j.e,new A.dh(r,s,q))}}else if(p===60)j.cX()
else if(p===91){++j.f
j.b1()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.dl()
j.b1()}j.f=r+1}else{if(j.ad().length===0)A.aY()
if(p<48||p>57)return
k=j.f
if(j.ad()!=="0"||j.ad()!=="R")j.f=k}},
hf(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.bm(A.eT(s),16)
if(l==null)l=r
else{B.a.p(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.a.p(p,l<<4>>>0)
return new Uint8Array(A.H(p))},
hn(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.h4(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.a.p(l,10)}else B.a.p(l,o)}m.f=s+1
return new Uint8Array(A.H(l))},
h4(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.kr()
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
if(s[r]===10)l.f=r}else if(p!==10){switch(A.eT(p)){case"n":s=10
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
ad(){var s,r,q,p,o=this
o.b1()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.dx.D(0,p)))break
p=++o.f}return A.d6(r,s,o.f)},
b1(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gd3(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.ks.prototype={
$1(a){var s=this.b+2
return B.a.dB(this.a.e,0,new A.dh(s,s,new Uint8Array(A.H(new A.az(a)))))},
$S:51}
A.kt.prototype={
$2(a,b){var s=t.kW
return B.b.ak(s.a(a).a,s.a(b).a)},
$S:117}
A.kq.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:118}
A.kr.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.hj.prototype={}
A.j1.prototype={
$1(a){var s=this.b
B.e.bi(this.a.ai(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.j0.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.u7(B.e.gH(new Uint8Array(A.H(this.c.ai(a,q)))),0,B.b.a0(q,2))
r=B.q.c_(s,0)
return A.d6(s,0,r<0?s.length:r)},
$S:22}
A.f0.prototype={
j(a,b,c){var s,r,q,p,o
A.pA(c,t.n,"T","_call")
t.oT.a(b)
s=A.cz(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.J)(b),++p)r.push(b[p])
o=A.rm(s[a].apply(s,r))
return c.a(o==null?null:A.k(o))},
ci(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.e(B.af)
return s},
ai(a,b){return A.qv(t.eb.a(A.cz(this.a.memory).buffer),a,b)},
cC(a){var s,r=this,q=r.ci(512),p=r.ai(q,4)
p.$flags&2&&A.i(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
dQ(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.cu(n)
n=new A.jz(o,m)
q=o.a
if(typeof n=="function")A.r(A.aP("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.vW,n)
p[$.i3()]=n
s=A.k(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.D(A.j2(o,A.b([1,s],t.t),new A.jy(o,a,r),t.S),0)?m.b6():null
return n}finally{q.removeFunction(s)}},
hY(a){return this.j("FPDF_CloseXObject",A.b([A.k(a)],t.a),t.n)},
is(a,b,c){var s,r,q=this,p=new A.jx(q,b),o=q.a
if(typeof p=="function")A.r(A.aP("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.vX,p)
r[$.i3()]=p
s=A.k(o.addFunction(r,"iiiii"))
try{p=A.j2(q,A.b([c,s,0],t.t),new A.jw(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.jz.prototype={
$3(a,b,c){A.k(a)
this.b.p(0,new Uint8Array(A.H(this.a.ai(A.k(b),A.k(c)))))
return 1},
$S:119}
A.jy.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.jx.prototype={
$4(a,b,c,d){var s
A.k(a)
A.k(b)
A.k(c)
A.k(d)
s=this.a
B.e.bi(s.ai(c,d),0,s.ai(this.b+b,d))
return 1},
$S:37}
A.jw.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.oe.prototype={
$1(a){return this.a.p(0,B.o.a7(a))},
$S:51}
A.od.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.a.p(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:120}
A.oB.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.e(B.bt)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.bc(a.bv(!0))
return new A.y(r,s>=0?A.bc(a.an()):null)},
$S:121}
A.mJ.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.X(0,new A.mI(this.b,o,a),t.P)
return A.bc(a.an())},
$S:122}
A.mI.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aH(s,s.r,s.e,A.f(s).i("aH<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.bX(r,m.b,new A.mH(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.r(B.A)},
$S:3}
A.mH.prototype={
$1(a){return this.a.is(this.b,a,this.c.b.length)},
$S:1}
A.mK.prototype={
$2(a,b){var s,r
A.k(a)
A.k(b)
s=this.a.bw(b)
r=A.co(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.bc(0,b,r,s)},
$S:123}
A.mB.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.ai(s,24,new A.mC(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.ai(s,8,new A.mD(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.e(A.S(c))
if(l!==1000003||e.b.D(0,k))return
b=J.C(o)
s=b.gk(o)===4
j=d
i=d
h=d
if(s){g=b.h(o,0)
j=b.h(o,1)
i=b.h(o,2)
h=b.h(o,3)}else g=d
if(!s)throw A.e(A.S(c))
b=e.c
f=b.h(0,k)
if(f==null)f=new A.dR(0,0)
if(typeof g!=="number")return g.aa()
if(typeof j!=="number")return j.aa()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.aa()
if(typeof h!=="number")return h.aa()
b.m(0,k,new A.dR(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:39}
A.mC.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bt(f,a,4)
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
if(!q)A.r(A.S(g))
f=J.C(r)
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.r(A.S(g))
if(typeof m!=="number")return m.aa()
if(typeof i!=="number")return A.P(i)
if(typeof p!=="number")return p.aa()
if(typeof k!=="number")return A.P(k)
if(typeof l!=="number")return A.P(l)
if(typeof j!=="number")return A.P(j)
if(typeof o!=="number")return o.aa()
if(typeof n!=="number")return n.aa()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:8}
A.mD.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.q_(B.e.gH(new Uint8Array(A.H(s.ai(a,8)))))},
$S:124}
A.mA.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.X(k,new A.mz(o,n,m),l)},
$S:45}
A.mz.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:3}
A.lN.prototype={
$1(a){var s,r=this.b.h(0,A.ay(a))
if(r instanceof A.t)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.u("FunctionType")
else s=!0
return s},
$S:40}
A.ku.prototype={
d4(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.t)r=this.a.h(0,r.a)
s=J.cC(r)
if(!s.R(r,a))s=t.j.b(r)&&s.D(r,a)
else s=!0
return s},
eP(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bw(a2),a4=t.N,a5=t.X,a6=A.F(a4,a5)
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
m=A.qr([a2],s)
a1.cs(a6,m)
l=m.ae(0,B.ab)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.H(new A.az("/P Do")))
s=A.F(s,t._)
g=new A.bP(s)
r=t.K
g.b4(0,l,A.am(["Type","/Catalog","Pages",new A.t(k)],a4,r))
g.b4(0,k,A.am(["Type","/Pages","Count","1","Kids",A.b([new A.t(j)],t.cH)],a4,r))
g.b4(0,j,A.am(["Type","/Page","Parent",new A.t(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.t(i),"Resources",A.am(["XObject",A.am(["P",new A.t(a2)],a4,t.a4)],a4,t.bS)],a4,r))
g.bc(0,i,A.am(["Length",""+h.length],a4,a4),h)
for(r=A.aU(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.a_(n,c,b)],e))}}g.bc(0,a2,a6,a3)
return g.aK(A.am(["Root",new A.t(l)],a4,a5))},
fu(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.F(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.ff(k,c)}}
A.kv.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.t?this.a.h(0,s.a):s},
$S:125}
A.kw.prototype={
$1(a){var s=A.eS(A.N(this.a.$1(a)),null)
return s==null?0:s},
$S:126}
A.lG.prototype={
$1(a){return a.X(0,new A.lF(this.a,this.b,this.c),t.C)},
$S:26}
A.lF.prototype={
$1(a){return A.rr(this.a,a,this.b,this.c)},
$S:16}
A.my.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.X(0,new A.mx(a,s.b,r,s.c,s.d),t.C)},
$S:26}
A.mx.prototype={
$1(a){var s=this
A.th(s.a,a,s.b,B.aM)
return A.rr(s.c,a,s.d,s.e)},
$S:16}
A.lD.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.mE.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.j7.prototype={
f9(a){var s,r,q=a.length,p=16-B.b.a8(q,16),o=A.ho(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.e.bi(r,0,o)
B.e.bi(r,16,a)
B.e.aB(r,q,s,p)
this.a.du(r)
return r}}
A.j8.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.a3.a7(a)
r=A.ho(8)
q=A.ho(8)
p=A.q(A.qW(s,r,b),t.S)
B.a.G(p,r)
B.a.G(p,q)
o=new Uint8Array(A.H(p))
p=A.oW(A.qW(s,q,b))
return new A.y(o,A.qV(new A.e3(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.a7)},
$S:127}
A.j9.prototype={
$2(a,b){return A.k(a)+A.k(b)},
$S:6}
A.t.prototype={}
A.bb.prototype={
fz(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.k.a9(A.a_(j,i<64?0:i-64,k)),g=A.bm(B.a.ga4(B.h.fn(B.h.dN(B.h.aq(h,B.h.iq(h,"startxref")+9)),A.ao("\\s"))),k),f=new A.a0(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.bm(s,k)
q=A.bm(f.t(),k)
for(p=0;p<q;++p){o=A.bm(f.t(),k)
f.t()
if(f.t()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.T()))
l.d!==$&&A.i2()
l.d=i
i=A.f(j).i("aG<1,2>")
n=A.q(new A.aG(j,i),i.i("d.E"))
B.a.al(n,new A.jb())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.u(b)?this.eq(b).T():null},
ia(a){return a instanceof A.t?this.h(0,a.a):a},
bw(a){var s,r,q=this.eq(a)
q.T()
q.t()
s=q.b
r=this.c.h(0,a)
r.toString
return A.a_(this.a,s+2,r-21)},
cs(a,b){var s,r,q,p,o,n,m,l,k
t.nO.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.t){n=m.a
if(b.D(0,n))continue
if(p.u(n)){l=p.h(0,n)
l.toString
l=new A.a0(o,l)
l.t()
l.t()
l.t()
k=l.T()}else k=null
if(q.b(k)&&B.a.D(B.cf,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.a.G(s,m.gaD())
else if(r.b(m))B.a.G(s,m)}},
eq(a){var s=this.b.h(0,a)
s.toString
s=new A.a0(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.jb.prototype={
$2(a,b){var s=t.p6
return B.b.ak(s.a(a).b,s.a(b).b)},
$S:128}
A.bP.prototype={
bc(a,b,c,d){var s=t.h,r=A.b([B.o.a7(""+b+" 0 obj\r\n"),B.o.a7(A.dn(c))],s)
if(d!=null)B.a.G(r,A.b([B.o.a7("stream\r\n"),d,B.o.a7("\r\nendstream")],s))
r.push(B.o.a7("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
b4(a,b,c){return this.bc(0,b,c,null)},
eL(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.R(s,s.r,s.e,A.f(s).i("R<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.l();){m=r.d
if(c.u(m))this.b4(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.a_(q,l,k)],n))}}},
aK(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.cu(A.b([],t.h))
s.p(0,B.o.a7("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.f(r).i("Z<1>")
p=A.q(new A.Z(r,q),q.i("d.E"))
B.a.bj(p)
o=new A.bJ("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.h.cD(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.a.a6(q,s.ghQ(s))}j=s.gk(0)
r=A.co(a,t.N,t.X)
r.m(0,"Size",""+(B.a.gP(p)+1))
r="trailer\r\n"+A.dn(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.o.a7(o.v(0)))
return s.b6()}}
A.of.prototype={
$1(a){return A.pO(a,this.a)},
$S:52}
A.og.prototype={
$1(a){return A.pO(a,this.a)},
$S:52}
A.ou.prototype={
$2(a,b){return new A.V(A.ay(a),A.i1(b,this.a),t.eB)},
$S:130}
A.a0.prototype={
ce(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
t(){var s,r,q,p,o,n=this
n.ce()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.vt(o)}else o=!1
if(!o)break;++r
n.b=r}return B.k.a9(A.a_(q,s,r))},
T(){var s,r,q,p,o,n,m,l,k=this,j=A.eT(k.ce()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.F(t.N,t.X)
while(k.ce()!==62)q.m(0,B.h.aq(k.t(),1),k.T())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.ce()!==93)p.push(k.T());++k.b
return p}if(i){o=k.b
s=k.a
r=B.e.dA(s,62,o)+1
k.b=r
return B.k.a9(A.a_(s,o,r))}if("("===j)return k.hI()
n=k.t()
m=A.eS(n,null)
l=k.b
if(m==null)return n
if(k.t()==="0"&&k.t()==="R")return new A.t(m)
k.b=l
return n},
hI(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.k.a9(A.a_(o,p,s))}}
A.o8.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.t6(A.cz(a).data)
k.toString
s=t.d2.a(k)
r=J.T(s,"id")
try{k=J.T(s,"method")
k.toString
A.ay(k)
m=J.T(s,"request")
m.toString
q=A.yd(this.a,k,t.f.a(m))
p=J.T(q,"value")
k=t.kG
o=t.p.b(p)?A.b([A.cz(p.buffer)],k):A.b([],k)
v.G.postMessage(A.pJ(A.am(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.aE(l)
v.G.postMessage(A.pJ(A.am(["id",r,"crash",A.N(n)],t.N,t.X)),A.b([],t.kG))}},
$S:131};(function aliases(){var s=J.cn.prototype
s.ft=s.v
s=A.G.prototype
s.dS=s.ab
s=A.d.prototype
s.fs=s.bu})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"ws","uB",53)
r(A.cu.prototype,"ghQ","p",27)
q(A.bE.prototype,"gbe","u",5)
p(A,"wK","uU",13)
q(A.aA.prototype,"gbe","u",5)
q(A.bG.prototype,"gbe","u",5)
r(A.aR.prototype,"gbW","D",5)
r(A.bg.prototype,"gbW","D",5)
q(A.bh.prototype,"gbe","u",5)
o(A,"xu","vb",20)
o(A,"xv","vc",20)
o(A,"xw","vd",20)
p(A,"t3","xf",4)
s(A,"xy","uG",53)
q(A.dP.prototype,"gbe","u",5)
r(A.bk.prototype,"gbW","D",5)
q(A.L.prototype,"gbe","u",5)
o(A,"t4","ve",1)
n(A,"y5",2,null,["$1$2","$2"],["to",function(a,b){return A.to(a,b,t.q)}],31,0)
n(A,"tm",2,null,["$1$2","$2"],["tn",function(a,b){return A.tn(a,b,t.q)}],31,0)
o(A,"xz","rE",42)
q(A.O.prototype,"ghW","bV",2)
o(A,"tr","rD",5)
m(A.br.prototype,"giy",0,4,null,["$4"],["br"],87,0,0)
o(A,"y6","wz",0)
l(A.U.prototype,"geN","bU",94)
q(A.hi.prototype,"gf3","cu",50)
q(A.f0.prototype,"ghX","hY",2)
o(A,"tu","pt",135)
o(A,"ye","dn",90)
q(A.bb.prototype,"gi9","ia",10)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.n,null)
q(A.n,[A.p2,J.h6,A.eV,J.cF,A.d8,A.cu,A.d,A.e8,A.aQ,A.L,A.aa,A.G,A.jc,A.bq,A.cP,A.bx,A.er,A.d7,A.eW,A.eo,A.X,A.ac,A.bw,A.a8,A.dw,A.c8,A.c_,A.js,A.iT,A.eq,A.fm,A.iM,A.R,A.aH,A.cO,A.cM,A.f8,A.hA,A.eY,A.hP,A.jZ,A.hU,A.bv,A.hF,A.hR,A.kE,A.hB,A.dk,A.be,A.hD,A.d9,A.ax,A.hC,A.hN,A.jE,A.f5,A.hG,A.c9,A.f7,A.aq,A.fI,A.e9,A.iw,A.kH,A.b4,A.cg,A.k0,A.hh,A.eX,A.k1,A.bQ,A.V,A.ar,A.hQ,A.jg,A.hp,A.bJ,A.iS,A.kk,A.fQ,A.ix,A.jB,A.jD,A.ip,A.bj,A.kj,A.kD,A.iz,A.jA,A.cR,A.k_,A.h4,A.b5,A.en,A.a4,A.bS,A.fS,A.ci,A.dA,A.iq,A.ki,A.iy,A.iX,A.e3,A.fL,A.cw,A.by,A.dH,A.kB,A.es,A.bI,A.fr,A.aD,A.I,A.bi,A.O,A.aS,A.eQ,A.ko,A.br,A.iL,A.bV,A.U,A.c4,A.kc,A.aj,A.cS,A.iZ,A.kx,A.a7,A.aO,A.b6,A.hi,A.kp,A.hj,A.ku,A.j7,A.t,A.bb,A.bP,A.a0])
q(J.h6,[J.h8,J.ez,J.eB,J.dC,J.dD,J.cL,J.cl])
q(J.eB,[J.cn,J.w,A.cp,A.eK])
q(J.cn,[J.hl,J.c7,J.bU])
r(J.h7,A.eV)
r(J.iH,J.w)
q(J.cL,[J.dB,J.eA])
q(A.d,[A.cv,A.E,A.bW,A.a1,A.bO,A.eZ,A.c0,A.cJ,A.db,A.hz,A.hO,A.cx,A.d4,A.ea,A.eb,A.ec,A.ed,A.ee,A.ef,A.eg,A.eh,A.ei,A.ej,A.ek,A.el,A.em,A.et,A.aM,A.cT,A.cU,A.cV,A.cW,A.cX,A.cY,A.cZ,A.d_,A.d0,A.d1,A.d2,A.d3,A.dK])
q(A.cv,[A.cG,A.fs])
r(A.f3,A.cG)
r(A.f2,A.fs)
q(A.aQ,[A.fK,A.ie,A.h5,A.fJ,A.hv,A.nQ,A.nS,A.jV,A.jU,A.lc,A.ka,A.kh,A.iP,A.o6,A.oh,A.oi,A.nb,A.jC,A.ib,A.i8,A.ii,A.ij,A.ok,A.oj,A.n0,A.n1,A.jH,A.jT,A.jN,A.jM,A.jJ,A.jL,A.jI,A.jP,A.jQ,A.jO,A.jR,A.mj,A.lj,A.lg,A.lk,A.mq,A.ms,A.l5,A.l7,A.l8,A.l9,A.lb,A.lJ,A.lL,A.lK,A.lU,A.kC,A.lr,A.lu,A.lA,A.lv,A.lw,A.lx,A.lz,A.lt,A.lq,A.mQ,A.mR,A.mP,A.mM,A.mL,A.mO,A.mU,A.mT,A.lV,A.mu,A.mt,A.lE,A.lQ,A.lP,A.mn,A.ml,A.mk,A.mh,A.lO,A.jd,A.je,A.jf,A.kU,A.kP,A.kR,A.kQ,A.kT,A.kO,A.kJ,A.kK,A.kM,A.kN,A.kL,A.mS,A.op,A.on,A.om,A.oo,A.ol,A.no,A.nr,A.ns,A.nx,A.nz,A.ny,A.nw,A.nt,A.np,A.km,A.kn,A.lf,A.le,A.l4,A.lC,A.lB,A.mw,A.oJ,A.oL,A.oK,A.m2,A.iU,A.iW,A.iV,A.oq,A.nW,A.nX,A.j3,A.nU,A.nV,A.oc,A.ob,A.me,A.nT,A.mY,A.nP,A.nI,A.nJ,A.nE,A.nF,A.nD,A.nG,A.nH,A.nB,A.nC,A.n6,A.n7,A.n4,A.n5,A.n3,A.nl,A.oz,A.nd,A.nZ,A.nf,A.ne,A.ng,A.na,A.n8,A.nn,A.nm,A.lh,A.li,A.ma,A.mb,A.mc,A.l3,A.l2,A.mV,A.m7,A.m6,A.m4,A.m5,A.lo,A.lm,A.ll,A.nk,A.ni,A.nj,A.nh,A.mZ,A.oa,A.nK,A.oN,A.o_,A.ot,A.os,A.or,A.lp,A.m8,A.m9,A.m3,A.ov,A.mG,A.mF,A.nN,A.jq,A.jr,A.ji,A.jm,A.jn,A.jo,A.jp,A.o5,A.o2,A.lM,A.kd,A.oD,A.oE,A.oF,A.oG,A.lT,A.lX,A.lW,A.oy,A.ow,A.ox,A.ky,A.oH,A.lS,A.oA,A.ks,A.kq,A.kr,A.j1,A.j0,A.jz,A.jy,A.jx,A.jw,A.oe,A.od,A.oB,A.mJ,A.mI,A.mH,A.mC,A.mD,A.mA,A.mz,A.lN,A.kv,A.kw,A.lG,A.lF,A.my,A.mx,A.lD,A.mE,A.j8,A.of,A.og,A.o8])
q(A.fK,[A.jY,A.ig,A.im,A.iJ,A.nR,A.ld,A.mX,A.kb,A.kg,A.iO,A.iQ,A.il,A.ik,A.n_,A.jS,A.jK,A.mr,A.la,A.lH,A.lI,A.mi,A.ly,A.kV,A.kX,A.kW,A.kY,A.kS,A.nu,A.nv,A.nq,A.l1,A.oI,A.oM,A.n9,A.mW,A.ln,A.mp,A.mo,A.jk,A.jl,A.o0,A.o1,A.o3,A.o4,A.ke,A.kf,A.oC,A.lY,A.lZ,A.m_,A.kz,A.kt,A.mK,A.mB,A.j9,A.jb,A.ou])
r(A.bK,A.f2)
q(A.L,[A.bE,A.bh,A.dP])
q(A.aa,[A.cm,A.c5,A.ha,A.hx,A.hq,A.hE,A.fG,A.bp,A.f_,A.hw,A.d5,A.fM])
r(A.dM,A.G)
r(A.az,A.dM)
q(A.E,[A.a6,A.bN,A.Z,A.av,A.aG,A.da,A.f6])
q(A.a6,[A.c1,A.aB,A.bu,A.f4])
r(A.bM,A.bW)
r(A.dz,A.c0)
r(A.dy,A.cJ)
q(A.a8,[A.aV,A.bz,A.dd])
q(A.aV,[A.y,A.de,A.fd,A.fe,A.ff,A.df,A.dR,A.fg,A.dg,A.fh])
q(A.bz,[A.dh,A.fi,A.di,A.dS,A.dj,A.dT])
q(A.dd,[A.fj,A.fk])
q(A.dw,[A.aA,A.bG])
q(A.c_,[A.dx,A.fl])
q(A.dx,[A.aR,A.bg])
r(A.bT,A.h5)
q(A.fJ,[A.j4,A.jW,A.jX,A.kF,A.k2,A.k6,A.k5,A.k4,A.k3,A.k9,A.k8,A.k7,A.jG,A.jF,A.mv,A.fO,A.l_,A.ia,A.l6,A.ls,A.mN,A.mm,A.nA,A.mg,A.jj,A.lR])
r(A.eP,A.c5)
q(A.hv,[A.hu,A.dv])
r(A.cN,A.bh)
r(A.dF,A.cp)
q(A.eK,[A.eE,A.aI])
q(A.aI,[A.f9,A.fb])
r(A.fa,A.f9)
r(A.cq,A.fa)
r(A.fc,A.fb)
r(A.b9,A.fc)
q(A.cq,[A.eF,A.eG])
q(A.b9,[A.eH,A.eI,A.eJ,A.eL,A.eM,A.eN,A.cQ])
r(A.dU,A.hE)
r(A.f1,A.hD)
r(A.dQ,A.dP)
r(A.bk,A.fl)
q(A.aq,[A.hT,A.hS,A.fU,A.hy,A.cI])
r(A.fP,A.e9)
r(A.hb,A.fP)
r(A.hd,A.hT)
r(A.hc,A.hS)
q(A.bp,[A.bY,A.h1])
r(A.kZ,A.jB)
r(A.l0,A.jD)
q(A.k0,[A.dN,A.e6,A.bF,A.aL,A.ck,A.h9,A.iv,A.M,A.cr])
q(A.cR,[A.he,A.cs])
r(A.du,A.bQ)
q(A.du,[A.fE,A.fF])
r(A.h3,A.h4)
r(A.fT,A.fI)
q(A.cI,[A.hH,A.hK,A.hL])
q(A.fT,[A.hJ,A.hM])
r(A.hI,A.hJ)
q(A.hM,[A.hr,A.hs])
r(A.fN,A.em)
r(A.fR,A.bS)
r(A.cj,A.dA)
r(A.iI,A.iq)
q(A.aM,[A.fV,A.fW,A.fX,A.fY,A.fZ,A.h_,A.eu,A.ev,A.ew,A.h0,A.ex,A.ey])
r(A.f0,A.hj)
s(A.dM,A.bw)
s(A.fs,A.G)
s(A.f9,A.G)
s(A.fa,A.ac)
s(A.fb,A.G)
s(A.fc,A.ac)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",m:"double",u:"num",o:"String",p:"bool",ar:"Null",l:"List",n:"Object",x:"Map",ad:"JSObject"},mangledNames:{},types:["p(c)","c(c)","~(c)","ar(c)","~()","p(n?)","c(c,c)","Q(O)","l<m>(c)","~(by)","n?(n?)","Q()","m(m)","c()","m(l<m>)","p(aj)","aS(c)","br(c)","c(U,U)","m(U)","~(~())","c(m)","o(c)","~(fr)","~(@)","l<c>(O)","aS(O)","~(l<c>)","~(O)","m(c)","c?(c)","0^(0^,0^)<u>","x<c,aD>(O)","l<x<o,n?>>(O)","c(O)","x<o,n?>(O)","m(m?,m)","c(c,c,c,c)","Q(c)","~(c,l<m>)","p(o)","0&()","p(l<m>)","p(bV)","~(n?,n?)","ar(O)","ar()","ar(@)","c(aj,aj)","x<o,n?>(x<o,n?>,x<o,n?>,x<o,n?>)","p(aO)","~(o)","p(@)","c(@,@)","~(c,by)","0^(O,l<c>,0^(O))<n?>","0^(0^(O))<n?>","x<c,aD>(O,d<c>)","+(Q,x<c,aD>)({onTop!aT<c>})","+(Q,x<c,aD>)(O)","x<c,aD>(Q,d<c>)","ar(@,ct)","~(c,aD)","~(c,l<bI>)","aT<c>(c)","p(+(c,c))","~(c,@)","n?(n?,x<o,n?>)","l<n?>(n?,d<c>)","ar(n,ct)","p(x<n?,n?>)","ar(~())","l<+(aS,l<m>)>(c)","~(o,o)","~(~(c,by))","@(@,o)","l<+bounds,type(l<m>,c)>(c)","o(m)","b6(c)","p(b6)","o?(b6)","x<o,n?>(o)","c(+end,start,text(c,c,o),+end,start,text(c,c,o))","l<x<o,n?>>(c)","l<+bytes,filter,number(Q,n,c)>(O)","~(c,l<+bounds,type(l<m>,c)>)","@(o)","l<m>(m,m,m,m)","~(l<c>{isTidy:p})","x<o,n?>(c)","o(n?)","p(aT<o>)","p(o,n?)","n?(c)","m(m,m)","cw(c)","V<+(c,+family,isBold,isItalic(o,p,p)),c>(V<+(c,+family,isBold,isItalic(o,p,p)),c>,V<+(c,+family,isBold,isItalic(o,p,p)),c>)","U(U,U)","~(d<c>,~(l<c>))","c(U)","~(d<c>)","p(l<U>)","c(c4,c4)","~(c,cw)","c(+end,first,pieces,start(m,U,l<U>,m),+end,first,pieces,start(m,U,l<U>,m))","m(m,l<U>)","p()","p(U)","br?(c)","m(aj)","aj(aj,aj)","p(V<c,c>)","bI(n?)","m(m,aO)","l<n?>(o)","Q?(O)","m?(c)","c(+(c,c,Q),+(c,c,Q))","p(+(c,c,Q))","c(c,c,c)","~(o[Q?])","+(bb,bb?)(O)","bb(O)","~(c,c)","dL(c)","n?(o)","c(o)","+(Q,Q)(o[l<c>])","c(V<c,c>,V<c,c>)","p(cR)","V<o,n?>(@,@)","~(ad)","Q(o)","@(@)","p(m)","d<x<o,n?>>(n?)","p(+box,id(l<m>,c))"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.y&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.de&&a.b(c.a)&&b.b(c.b),"2;box,id":(a,b)=>c=>c instanceof A.fd&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.fe&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.ff&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.df&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.dR&&a.b(c.a)&&b.b(c.b),"2;isAfterGap,places":(a,b)=>c=>c instanceof A.fg&&a.b(c.a)&&b.b(c.b),"2;isDownward,scale":(a,b)=>c=>c instanceof A.dg&&a.b(c.a)&&b.b(c.b),"2;picture,rect":(a,b)=>c=>c instanceof A.fh&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.dh&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,number,object":(a,b,c)=>d=>d instanceof A.fi&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,page,value":(a,b,c)=>d=>d instanceof A.di&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.dS&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.dj&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dT&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;end,first,pieces,start":a=>b=>b instanceof A.fj&&A.ts(a,b.a),"5;file,length,pages,password,sum":a=>b=>b instanceof A.fk&&A.ts(a,b.a)}}
A.vD(v.typeUniverse,JSON.parse('{"bU":"cn","hl":"cn","c7":"cn","yx":"cp","h8":{"p":[],"a3":[]},"ez":{"ar":[],"a3":[]},"eB":{"ad":[]},"cn":{"ad":[]},"w":{"l":["1"],"E":["1"],"ad":[],"d":["1"],"aF":["1"]},"h7":{"eV":[]},"iH":{"w":["1"],"l":["1"],"E":["1"],"ad":[],"d":["1"],"aF":["1"]},"cF":{"v":["1"]},"cL":{"m":[],"u":[],"b3":["u"]},"dB":{"m":[],"c":[],"u":[],"b3":["u"],"a3":[]},"eA":{"m":[],"u":[],"b3":["u"],"a3":[]},"cl":{"o":[],"b3":["o"],"j_":[],"aF":["@"],"a3":[]},"d8":{"oZ":[]},"cu":{"oZ":[]},"cv":{"d":["2"]},"e8":{"v":["2"]},"cG":{"cv":["1","2"],"d":["2"],"d.E":"2"},"f3":{"cG":["1","2"],"cv":["1","2"],"E":["2"],"d":["2"],"d.E":"2"},"f2":{"G":["2"],"l":["2"],"cv":["1","2"],"E":["2"],"d":["2"]},"bK":{"f2":["1","2"],"G":["2"],"l":["2"],"cv":["1","2"],"E":["2"],"d":["2"],"G.E":"2","d.E":"2"},"bE":{"L":["3","4"],"x":["3","4"],"L.K":"3","L.V":"4"},"cm":{"aa":[]},"az":{"G":["c"],"bw":["c"],"l":["c"],"E":["c"],"d":["c"],"G.E":"c","bw.E":"c"},"E":{"d":["1"]},"a6":{"E":["1"],"d":["1"]},"c1":{"a6":["1"],"E":["1"],"d":["1"],"d.E":"1","a6.E":"1"},"bq":{"v":["1"]},"bW":{"d":["2"],"d.E":"2"},"bM":{"bW":["1","2"],"E":["2"],"d":["2"],"d.E":"2"},"cP":{"v":["2"]},"aB":{"a6":["2"],"E":["2"],"d":["2"],"d.E":"2","a6.E":"2"},"a1":{"d":["1"],"d.E":"1"},"bx":{"v":["1"]},"bO":{"d":["2"],"d.E":"2"},"er":{"v":["2"]},"eZ":{"d":["1"],"d.E":"1"},"d7":{"v":["1"]},"c0":{"d":["1"],"d.E":"1"},"dz":{"c0":["1"],"E":["1"],"d":["1"],"d.E":"1"},"eW":{"v":["1"]},"bN":{"E":["1"],"d":["1"],"d.E":"1"},"eo":{"v":["1"]},"cJ":{"d":["+(c,1)"],"d.E":"+(c,1)"},"dy":{"cJ":["1"],"E":["+(c,1)"],"d":["+(c,1)"],"d.E":"+(c,1)"},"X":{"v":["+(c,1)"]},"dM":{"G":["1"],"bw":["1"],"l":["1"],"E":["1"],"d":["1"]},"bu":{"a6":["1"],"E":["1"],"d":["1"],"d.E":"1","a6.E":"1"},"y":{"aV":[],"a8":[]},"de":{"aV":[],"a8":[]},"fd":{"aV":[],"a8":[]},"fe":{"aV":[],"a8":[]},"ff":{"aV":[],"a8":[]},"df":{"aV":[],"a8":[]},"dR":{"aV":[],"a8":[]},"fg":{"aV":[],"a8":[]},"dg":{"aV":[],"a8":[]},"fh":{"aV":[],"a8":[]},"dh":{"bz":[],"a8":[]},"fi":{"bz":[],"a8":[]},"di":{"bz":[],"a8":[]},"dS":{"bz":[],"a8":[]},"dj":{"bz":[],"a8":[]},"dT":{"bz":[],"a8":[]},"fj":{"dd":[],"a8":[]},"fk":{"dd":[],"a8":[]},"dw":{"x":["1","2"]},"aA":{"dw":["1","2"],"x":["1","2"]},"db":{"d":["1"],"d.E":"1"},"c8":{"v":["1"]},"bG":{"dw":["1","2"],"x":["1","2"]},"dx":{"c_":["1"],"aT":["1"],"E":["1"],"d":["1"]},"aR":{"dx":["1"],"c_":["1"],"aT":["1"],"E":["1"],"d":["1"]},"bg":{"dx":["1"],"c_":["1"],"aT":["1"],"E":["1"],"d":["1"]},"h5":{"aQ":[],"bR":[]},"bT":{"aQ":[],"bR":[]},"eP":{"c5":[],"aa":[]},"ha":{"aa":[]},"hx":{"aa":[]},"fm":{"ct":[]},"aQ":{"bR":[]},"fJ":{"aQ":[],"bR":[]},"fK":{"aQ":[],"bR":[]},"hv":{"aQ":[],"bR":[]},"hu":{"aQ":[],"bR":[]},"dv":{"aQ":[],"bR":[]},"hq":{"aa":[]},"bh":{"L":["1","2"],"p4":["1","2"],"x":["1","2"],"L.K":"1","L.V":"2"},"Z":{"E":["1"],"d":["1"],"d.E":"1"},"R":{"v":["1"]},"av":{"E":["1"],"d":["1"],"d.E":"1"},"aH":{"v":["1"]},"aG":{"E":["V<1,2>"],"d":["V<1,2>"],"d.E":"V<1,2>"},"cO":{"v":["V<1,2>"]},"cN":{"bh":["1","2"],"L":["1","2"],"p4":["1","2"],"x":["1","2"],"L.K":"1","L.V":"2"},"aV":{"a8":[]},"bz":{"a8":[]},"dd":{"a8":[]},"cM":{"v1":[],"j_":[]},"f8":{"eU":[],"dE":[]},"hz":{"d":["eU"],"d.E":"eU"},"hA":{"v":["eU"]},"eY":{"dE":[]},"hO":{"d":["dE"],"d.E":"dE"},"hP":{"v":["dE"]},"dF":{"cp":[],"ad":[],"e5":[],"a3":[]},"cp":{"ad":[],"e5":[],"a3":[]},"eK":{"ad":[]},"hU":{"e5":[]},"eE":{"oY":[],"ad":[],"a3":[]},"aI":{"b7":["1"],"ad":[],"aF":["1"]},"cq":{"G":["m"],"aI":["m"],"l":["m"],"b7":["m"],"E":["m"],"ad":[],"aF":["m"],"d":["m"],"ac":["m"]},"b9":{"G":["c"],"aI":["c"],"l":["c"],"b7":["c"],"E":["c"],"ad":[],"aF":["c"],"d":["c"],"ac":["c"]},"eF":{"cq":[],"is":[],"G":["m"],"aI":["m"],"l":["m"],"b7":["m"],"E":["m"],"ad":[],"aF":["m"],"d":["m"],"ac":["m"],"a3":[],"G.E":"m","ac.E":"m"},"eG":{"cq":[],"it":[],"G":["m"],"aI":["m"],"l":["m"],"b7":["m"],"E":["m"],"ad":[],"aF":["m"],"d":["m"],"ac":["m"],"a3":[],"G.E":"m","ac.E":"m"},"eH":{"b9":[],"iB":[],"G":["c"],"aI":["c"],"l":["c"],"b7":["c"],"E":["c"],"ad":[],"aF":["c"],"d":["c"],"ac":["c"],"a3":[],"G.E":"c","ac.E":"c"},"eI":{"b9":[],"iC":[],"G":["c"],"aI":["c"],"l":["c"],"b7":["c"],"E":["c"],"ad":[],"aF":["c"],"d":["c"],"ac":["c"],"a3":[],"G.E":"c","ac.E":"c"},"eJ":{"b9":[],"iD":[],"G":["c"],"aI":["c"],"l":["c"],"b7":["c"],"E":["c"],"ad":[],"aF":["c"],"d":["c"],"ac":["c"],"a3":[],"G.E":"c","ac.E":"c"},"eL":{"b9":[],"ju":[],"G":["c"],"aI":["c"],"l":["c"],"b7":["c"],"E":["c"],"ad":[],"aF":["c"],"d":["c"],"ac":["c"],"a3":[],"G.E":"c","ac.E":"c"},"eM":{"b9":[],"dL":[],"G":["c"],"aI":["c"],"l":["c"],"b7":["c"],"E":["c"],"ad":[],"aF":["c"],"d":["c"],"ac":["c"],"a3":[],"G.E":"c","ac.E":"c"},"eN":{"b9":[],"jv":[],"G":["c"],"aI":["c"],"l":["c"],"b7":["c"],"E":["c"],"ad":[],"aF":["c"],"d":["c"],"ac":["c"],"a3":[],"G.E":"c","ac.E":"c"},"cQ":{"b9":[],"Q":[],"G":["c"],"aI":["c"],"l":["c"],"b7":["c"],"E":["c"],"ad":[],"aF":["c"],"d":["c"],"ac":["c"],"a3":[],"G.E":"c","ac.E":"c"},"hE":{"aa":[]},"dU":{"c5":[],"aa":[]},"dk":{"v":["1"]},"cx":{"d":["1"],"d.E":"1"},"be":{"aa":[]},"f1":{"hD":["1"]},"ax":{"cH":["1"]},"dP":{"L":["1","2"],"x":["1","2"]},"dQ":{"dP":["1","2"],"L":["1","2"],"x":["1","2"],"L.K":"1","L.V":"2"},"da":{"E":["1"],"d":["1"],"d.E":"1"},"f5":{"v":["1"]},"bk":{"c_":["1"],"qq":["1"],"aT":["1"],"E":["1"],"d":["1"]},"c9":{"v":["1"]},"G":{"l":["1"],"E":["1"],"d":["1"]},"L":{"x":["1","2"]},"f6":{"E":["2"],"d":["2"],"d.E":"2"},"f7":{"v":["2"]},"c_":{"aT":["1"],"E":["1"],"d":["1"]},"fl":{"c_":["1"],"aT":["1"],"E":["1"],"d":["1"]},"hT":{"aq":["o","l<c>"]},"hS":{"aq":["l<c>","o"]},"fI":{"bH":["l<c>"]},"fP":{"e9":["o","l<c>"]},"fU":{"aq":["o","o"],"aq.T":"o"},"hb":{"e9":["o","l<c>"]},"hd":{"aq":["o","l<c>"],"aq.T":"l<c>"},"hc":{"aq":["l<c>","o"],"aq.T":"o"},"hy":{"aq":["o","l<c>"],"aq.T":"l<c>"},"b4":{"b3":["b4"]},"m":{"u":[],"b3":["u"]},"cg":{"b3":["cg"]},"c":{"u":[],"b3":["u"]},"l":{"E":["1"],"d":["1"]},"u":{"b3":["u"]},"eU":{"dE":[]},"aT":{"E":["1"],"d":["1"]},"o":{"b3":["o"],"j_":[]},"fG":{"aa":[]},"c5":{"aa":[]},"bp":{"aa":[]},"bY":{"aa":[]},"h1":{"bY":[],"aa":[]},"f_":{"aa":[]},"hw":{"aa":[]},"d5":{"aa":[]},"fM":{"aa":[]},"hh":{"aa":[]},"eX":{"aa":[]},"f4":{"a6":["1"],"E":["1"],"d":["1"],"d.E":"1","a6.E":"1"},"hQ":{"ct":[]},"d4":{"d":["c"],"d.E":"c"},"hp":{"v":["c"]},"iD":{"l":["c"],"E":["c"],"d":["c"]},"Q":{"l":["c"],"E":["c"],"d":["c"]},"jv":{"l":["c"],"E":["c"],"d":["c"]},"iB":{"l":["c"],"E":["c"],"d":["c"]},"ju":{"l":["c"],"E":["c"],"d":["c"]},"iC":{"l":["c"],"E":["c"],"d":["c"]},"dL":{"l":["c"],"E":["c"],"d":["c"]},"is":{"l":["m"],"E":["m"],"d":["m"]},"it":{"l":["m"],"E":["m"],"d":["m"]},"he":{"cR":[]},"h3":{"h4":[]},"cs":{"cR":[]},"en":{"bH":["b5"]},"cI":{"aq":["l<c>","b5"]},"fT":{"bH":["l<c>"]},"hH":{"cI":[],"aq":["l<c>","b5"],"aq.T":"b5"},"hJ":{"bH":["l<c>"]},"hI":{"bH":["l<c>"]},"hK":{"cI":[],"aq":["l<c>","b5"],"aq.T":"b5"},"hL":{"cI":[],"aq":["l<c>","b5"],"aq.T":"b5"},"hM":{"bH":["l<c>"]},"hr":{"bH":["l<c>"]},"hs":{"bH":["l<c>"]},"a4":{"v":["u"]},"ea":{"K":[],"d":["u"],"d.E":"u"},"eb":{"K":[],"d":["u"],"d.E":"u"},"ec":{"K":[],"d":["u"],"d.E":"u"},"ed":{"K":[],"d":["u"],"d.E":"u"},"ee":{"K":[],"d":["u"],"d.E":"u"},"ef":{"K":[],"d":["u"],"d.E":"u"},"eg":{"K":[],"d":["u"],"d.E":"u"},"eh":{"K":[],"d":["u"],"d.E":"u"},"ei":{"K":[],"d":["u"],"d.E":"u"},"ej":{"K":[],"d":["u"],"d.E":"u"},"ek":{"K":[],"d":["u"],"d.E":"u"},"el":{"K":[],"d":["u"],"d.E":"u"},"em":{"K":[],"d":["u"],"d.E":"u"},"fN":{"K":[],"d":["u"],"d.E":"u"},"fR":{"bS":[]},"cj":{"dA":[]},"et":{"d":["B"],"d.E":"B"},"aM":{"d":["B"]},"fV":{"aM":[],"d":["B"],"d.E":"B"},"fW":{"aM":[],"d":["B"],"d.E":"B"},"fX":{"aM":[],"d":["B"],"d.E":"B"},"fY":{"aM":[],"d":["B"],"d.E":"B"},"fZ":{"aM":[],"d":["B"],"d.E":"B"},"h_":{"aM":[],"d":["B"],"d.E":"B"},"eu":{"aM":[],"d":["B"],"d.E":"B"},"ev":{"aM":[],"d":["B"],"d.E":"B"},"ew":{"aM":[],"d":["B"],"d.E":"B"},"h0":{"aM":[],"d":["B"],"d.E":"B"},"ex":{"aM":[],"d":["B"],"d.E":"B"},"ey":{"aM":[],"d":["B"],"d.E":"B"},"cT":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"cU":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"cV":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"cW":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"cX":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"cY":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"cZ":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"d_":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"d0":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"d1":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"d2":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"d3":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"dK":{"B":[],"K":[],"d":["u"],"v":["B"],"d.E":"u"},"f0":{"hj":[]},"B":{"K":[],"v":["B"],"d":["u"]}}'))
A.vC(v.typeUniverse,JSON.parse('{"dM":1,"fs":2,"aI":1,"fl":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aJ
return{v:s("be"),lo:s("e5"),fW:s("oY"),aO:s("e6"),i:s("K"),bP:s("b3<@>"),O:s("aR<o>"),cs:s("b4"),jS:s("cg"),A:s("E<@>"),mF:s("I"),Q:s("aa"),ga:s("es"),pk:s("is"),kI:s("it"),Z:s("bR"),aD:s("bG<aL,c>"),mj:s("bG<c,o>"),D:s("bg<c>"),c:s("ci"),r:s("dA"),id:s("bT<m>"),J:s("b6"),m6:s("iB"),bW:s("iC"),jx:s("iD"),bx:s("d<x<o,n?>>"),kk:s("d<m>"),e7:s("d<@>"),Y:s("d<c>"),fT:s("w<es>"),f0:s("w<et>"),fI:s("w<b6>"),kG:s("w<ad>"),k5:s("w<bV>"),b0:s("w<l<U>>"),b:s("w<l<m>>"),ic:s("w<x<o,n>>"),d:s("w<x<o,n?>>"),hd:s("w<x<n?,n?>>"),e1:s("w<O>"),aX:s("w<aO>"),aq:s("w<eQ>"),bw:s("w<dH>"),gy:s("w<bi>"),cY:s("w<aS>"),pl:s("w<cS>"),dz:s("w<+bounds,type(l<m>,c)>"),ax:s("w<+box,id(l<m>,c)>"),lU:s("w<+(aS,l<m>)>"),lj:s("w<+picture,rect(aS,l<m>)>"),jY:s("w<+bytes,dictionary(Q,x<o,n?>)>"),iX:s("w<+isAfterGap,places(p,l<aj>)>"),nb:s("w<+isDownward,scale(p,m)>"),hV:s("w<+(c,l<m>)>"),hD:s("w<+(c,c)>"),db:s("w<+(n?,l<o>)>"),gY:s("w<+bytes,filter,number(Q,n,c)>"),i5:s("w<+above,page,value(c,n?,n?)>"),oO:s("w<+above,number,object(c,c?,x<n?,n?>)>"),eL:s("w<+(c,c,Q)>"),hR:s("w<+end,start,text(c,c,o)>"),iP:s("w<+end,first,pieces,start(m,U,l<U>,m)>"),cH:s("w<t>"),ne:s("w<aT<c>>"),a5:s("w<bI>"),s:s("w<o>"),gK:s("w<c4>"),nq:s("w<U>"),h:s("w<Q>"),jN:s("w<aj>"),u:s("w<m>"),dG:s("w<@>"),t:s("w<c>"),dM:s("w<n?>"),oa:s("w<p?>"),kN:s("w<c?>"),a:s("w<u>"),iy:s("aF<@>"),T:s("ez"),m:s("ad"),dY:s("bU"),dX:s("b7<@>"),iM:s("bV"),ov:s("l<bV>"),jj:s("l<l<m>>"),fS:s("l<x<o,n?>>"),d0:s("l<+bounds,type(l<m>,c)>"),iU:s("l<+(aS,l<m>)>"),jZ:s("l<+bytes,filter,number(Q,n,c)>"),W:s("l<bI>"),bF:s("l<o>"),g:s("l<U>"),_:s("l<Q>"),H:s("l<m>"),j:s("l<@>"),L:s("l<c>"),oT:s("l<u>"),p6:s("V<c,c>"),aw:s("V<+(c,+family,isBold,isItalic(o,p,p)),c>"),eB:s("V<o,n?>"),bS:s("x<o,t>"),f:s("x<@,@>"),e5:s("x<c,aD>"),mV:s("x<c,c>"),G:s("x<o,n?>"),o_:s("x<c,n?>"),d2:s("x<n?,n?>"),nE:s("aB<l<m>,m>"),eb:s("dF"),dQ:s("cq"),aj:s("b9"),ho:s("cQ"),P:s("ar"),K:s("n"),nP:s("O"),w:s("aO"),lC:s("cs"),aK:s("dH"),R:s("br"),C:s("aS"),bJ:s("cS"),f7:s("bY"),lZ:s("yA"),dN:s("+()"),bb:s("+bounds,type(l<m>,c)"),bi:s("+box,id(l<m>,c)"),gk:s("+dictionary,jpeg(x<o,n?>,Q)"),iR:s("+(bb,bb?)"),gm:s("+(Q,x<c,aD>)"),du:s("+bytes,dictionary(Q,x<o,n?>)"),kM:s("+height,width(m,m)"),fz:s("+(c,+family,isBold,isItalic(o,p,p))"),k:s("+(c,c)"),fe:s("+(n?,n?)"),jT:s("+bytes,filter,number(Q,n,c)"),kW:s("+(c,c,Q)"),cV:s("+end,start,text(c,c,o)"),hB:s("+end,first,pieces,start(m,U,l<U>,m)"),a4:s("t"),lu:s("eU"),l_:s("bu<+isAfterGap,places(p,l<aj>)>"),mO:s("d4"),m5:s("bb"),gi:s("aT<o>"),nO:s("aT<c>"),E:s("bH<b5>"),l:s("ct"),fb:s("bI"),N:s("o"),p3:s("c4"),B:s("U"),aJ:s("a3"),do:s("c5"),hM:s("ju"),mC:s("dL"),nn:s("jv"),p:s("Q"),cx:s("c7"),hw:s("a1<l<U>>"),ar:s("a1<aj>"),o4:s("a1<c>"),e:s("ax<@>"),mp:s("dQ<n?,n?>"),fu:s("aD"),hW:s("cw"),x:s("aj"),n3:s("cx<x<o,n?>>"),y:s("p"),as:s("p(l<U>)"),iW:s("p(n)"),gx:s("p(aj)"),gw:s("p(c)"),V:s("m"),lg:s("m(l<m>)"),z:s("@"),mY:s("@()"),mq:s("@(n)"),ng:s("@(n,ct)"),S:s("c"),cX:s("cH<ar>?"),mU:s("ad?"),X:s("n?"),iI:s("br?"),jv:s("o?"),nh:s("Q?"),F:s("d9<@,@>?"),U:s("hG?"),fU:s("p?"),jX:s("m?"),I:s("c?"),n:s("u?"),q:s("u"),o:s("~"),M:s("~()"),fM:s("~(l<c>)"),a7:s("~(c,by)"),lD:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.bR=J.h6.prototype
B.a=J.w.prototype
B.b=J.dB.prototype
B.c=J.cL.prototype
B.h=J.cl.prototype
B.bS=J.bU.prototype
B.bT=J.eB.prototype
B.cr=A.eE.prototype
B.z=A.eF.prototype
B.al=A.eG.prototype
B.am=A.eH.prototype
B.a0=A.eI.prototype
B.an=A.eJ.prototype
B.q=A.eL.prototype
B.t=A.eM.prototype
B.e=A.cQ.prototype
B.aZ=J.hl.prototype
B.aq=J.c7.prototype
B.C=new A.e6(0,"littleEndian")
B.P=new A.e6(1,"bigEndian")
B.Q=new A.bT(A.tm(),t.id)
B.ab=new A.bT(A.tm(),A.aJ("bT<c>"))
B.a2=new A.bT(A.y5(),t.id)
B.ar=new A.eo(A.aJ("eo<0&>"))
B.R=new A.fQ()
B.ac=new A.fQ()
B.e7=new A.iw()
B.b6=new A.fU()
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

B.k=new A.hb()
B.o=new A.hd()
B.bd=new A.hh()
B.x=new A.jc()
B.a3=new A.hy()
B.be=new A.jA()
B.D=new A.jE()
B.au=new A.hH()
B.bf=new A.hK()
B.bg=new A.hL()
B.a4=new A.hQ()
B.ad=new A.bF(0,"rgba")
B.av=new A.bF(1,"bgra")
B.aw=new A.bF(2,"abgr")
B.ax=new A.bF(3,"argb")
B.ae=new A.bF(4,"rgb")
B.ay=new A.bF(5,"bgr")
B.az=new A.bF(6,"grayAlpha")
B.aA=new A.bF(7,"red")
B.S=new A.fN(4294967295)
B.bh=new A.cg(0)
B.bi=new A.cg(2e7)
B.d_=new A.M(34,"commentNotAdded")
B.f=s([],t.s)
B.v=new A.I(B.d_,null,null,null,B.f,null)
B.cD=new A.M(10,"formUnchangeable")
B.bj=new A.I(B.cD,null,null,null,B.f,null)
B.cQ=new A.M(24,"pictureNotAdded")
B.T=new A.I(B.cQ,null,null,null,B.f,null)
B.de=new A.M(49,"passwordTooLong")
B.bk=new A.I(B.de,null,null,null,B.f,null)
B.cC=new A.M(1,"emptyFile")
B.bl=new A.I(B.cC,null,null,null,B.f,null)
B.d5=new A.M(40,"orderFailed")
B.bm=new A.I(B.d5,null,null,null,B.f,null)
B.cW=new A.M(30,"commentLocked")
B.bn=new A.I(B.cW,null,null,null,B.f,null)
B.cZ=new A.M(33,"commentNotRemoved")
B.bo=new A.I(B.cZ,null,null,null,B.f,null)
B.dd=new A.M(48,"passwordLetters")
B.bp=new A.I(B.dd,null,null,null,B.f,null)
B.u=new A.M(0,"unexpected")
B.bq=new A.I(B.u,null,null,null,B.f,"A chosen page has no file.")
B.cS=new A.M(27,"formNotCopied")
B.aB=new A.I(B.cS,null,null,null,B.f,null)
B.db=new A.M(46,"isOwnerPassword")
B.br=new A.I(B.db,null,null,null,B.f,null)
B.dc=new A.M(47,"passwordMissing")
B.bs=new A.I(B.dc,null,null,null,B.f,null)
B.d7=new A.M(42,"formPicturesFixed")
B.bt=new A.I(B.d7,null,null,null,B.f,null)
B.bu=new A.I(B.u,null,null,null,B.f,"The next text is missing.")
B.cR=new A.M(25,"pictureTooLarge")
B.bv=new A.I(B.cR,null,null,null,B.f,null)
B.cE=new A.M(11,"noMemory")
B.af=new A.I(B.cE,null,null,null,B.f,null)
B.di=new A.M(8,"notWritten")
B.E=new A.I(B.di,null,null,null,B.f,null)
B.bw=new A.I(B.u,null,null,null,B.f,"The comment has no place on the page.")
B.bx=new A.I(B.u,null,null,null,B.f,"The comment has no size on the page.")
B.d8=new A.M(43,"notAllowed")
B.aC=new A.I(B.d8,null,null,null,B.f,null)
B.cY=new A.M(32,"commentTextFailed")
B.by=new A.I(B.cY,null,null,null,B.f,null)
B.dh=new A.M(7,"pageWithoutSize")
B.bz=new A.I(B.dh,null,null,null,B.f,null)
B.d2=new A.M(37,"formPagesFixed")
B.ag=new A.I(B.d2,null,null,null,B.f,null)
B.cG=new A.M(13,"formNotFillable")
B.bA=new A.I(B.cG,null,null,null,B.f,null)
B.bB=new A.I(B.u,null,null,null,B.f,"A field to fill in is not in this PDF.")
B.aX=new A.M(26,"pageUnchangeable")
B.A=new A.I(B.aX,null,null,null,B.f,null)
B.cH=new A.M(14,"noFields")
B.bC=new A.I(B.cH,null,null,null,B.f,null)
B.ah=new A.I(B.u,null,null,null,B.f,"The picture is not valid.")
B.cX=new A.M(31,"commentTextLocked")
B.bD=new A.I(B.cX,null,null,null,B.f,null)
B.bE=new A.I(B.u,null,null,null,B.f,"The picture has no size on the page.")
B.dj=new A.M(9,"unusualLock")
B.bF=new A.I(B.dj,null,null,null,B.f,null)
B.cT=new A.M(28,"noCommentsInForm")
B.bG=new A.I(B.cT,null,null,null,B.f,null)
B.d1=new A.M(36,"pageNotCopied")
B.aD=new A.I(B.d1,null,null,null,B.f,null)
B.cU=new A.M(29,"commentMissing")
B.a5=new A.I(B.cU,null,null,null,B.f,null)
B.aY=new A.M(4,"unknownProtection")
B.bH=new A.I(B.aY,null,null,null,B.f,null)
B.aE=new A.I(B.u,null,null,null,B.f,"There is no such text or picture.")
B.d0=new A.M(35,"noPages")
B.bI=new A.I(B.d0,null,null,null,B.f,null)
B.da=new A.M(45,"limitsWouldGetLost")
B.bJ=new A.I(B.da,null,null,null,B.f,null)
B.bK=new A.I(B.u,null,null,null,B.f,"Could not make a new PDF.")
B.bL=new A.I(B.u,null,null,null,B.f,"The page size is not valid.")
B.d9=new A.M(44,"limits")
B.bM=new A.I(B.d9,null,null,null,B.f,null)
B.cF=new A.M(12,"formNotOpened")
B.U=new A.I(B.cF,null,null,null,B.f,null)
B.bN=new A.bQ("Invalid Huffman code length",null,null)
B.bO=new A.bQ("Incomplete Huffman table",null,null)
B.bP=new A.bQ("Oversubscribed Huffman table",null,null)
B.H=new A.aL(0,"uint1")
B.I=new A.aL(1,"uint2")
B.J=new A.aL(10,"float32")
B.K=new A.aL(11,"float64")
B.L=new A.aL(2,"uint4")
B.p=new A.aL(3,"uint8")
B.V=new A.aL(4,"uint16")
B.W=new A.aL(5,"uint32")
B.X=new A.aL(6,"int8")
B.Y=new A.aL(7,"int16")
B.Z=new A.aL(8,"int32")
B.M=new A.aL(9,"float16")
B.bQ=new A.iv(2,"sequence")
B.d=new A.ck(0,"none")
B.j=new A.ck(2,"ascii")
B.i=new A.ck(3,"short")
B.m=new A.ck(4,"long")
B.r=new A.ck(5,"rational")
B.N=new A.ck(7,"undefined")
B.ai=new A.h9(0,"yuv444")
B.bU=new A.h9(1,"yuv420")
B.bV=new A.hc(!1)
B.bW=s([0,0,0,0],t.u)
B.bX=s([0,0,0,0],t.t)
B.aF=s([16777216,65536,256,1],t.t)
B.bY=s([16,8,0],t.t)
B.bZ=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.aG=s([252,243,207,63],t.t)
B.aH=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.c_=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.c0=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.aI=s([63,207,243,252],t.t)
B.c1=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.a6=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.c2=s([8,16],t.t)
B.c3=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.aJ=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.c4=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.aK=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.B=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.a_=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.c5=s(["Font"],t.s)
B.aL=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.c6=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.n=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.aj=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.aM=s([1,0,0,1,0,0],t.u)
B.aN=s([254,253,251,247,239,223,191,127],t.t)
B.c7=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.c8=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.aO=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.aP=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.c9=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.cb=s([],t.k5)
B.cc=s([],t.d)
B.O=s([],t.aX)
B.a7=s([],t.t)
B.ca=s([],t.dM)
B.cd=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.ce=s([0,0,0,0,0,0],t.u)
B.cf=s(["/Page","/Pages"],t.s)
B.w=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.aQ=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.aR=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.cg=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.ch=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.ci=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.aS=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.aT=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.l=new A.bG([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.ak=new A.bG([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.F={}
B.y=new A.aA(B.F,[],A.aJ("aA<o,n?>"))
B.cj=new A.aA(B.F,[],A.aJ("aA<o,+(c,c)>"))
B.cl=new A.aA(B.F,[],A.aJ("aA<c,l<bV>>"))
B.cm=new A.aA(B.F,[],A.aJ("aA<c,+dictionary,jpeg(x<o,n?>,Q)>"))
B.cn=new A.aA(B.F,[],A.aJ("aA<c,+height,width(m,m)>"))
B.ck=new A.aA(B.F,[],A.aJ("aA<n?,n?>"))
B.cu={high:0,medium:1,low:2}
B.dq=new A.df(200,85)
B.dp=new A.df(150,75)
B.dn=new A.df(100,60)
B.co=new A.aA(B.cu,[B.dq,B.dp,B.dn],A.aJ("aA<o,+dots,jpeg(c,c)>"))
B.cp=new A.bG([B.H,1,B.I,3,B.L,15,B.p,255,B.V,65535,B.W,4294967295,B.X,127,B.Y,32767,B.Z,2147483647,B.M,1,B.J,1,B.K,1],t.aD)
B.cq=new A.bG([B.H,1,B.I,1,B.L,1,B.p,1,B.V,2,B.W,4,B.X,1,B.Y,2,B.Z,4,B.M,2,B.J,4,B.K,8],t.aD)
B.ao=new A.cr(0,"number")
B.G=new A.cr(1,"name")
B.ap=new A.cr(2,"string")
B.a8=new A.cr(3,"list")
B.cB=new A.cr(4,"dictionary")
B.aU=new A.cr(5,"other")
B.cI=new A.M(15,"fieldNotFillable")
B.cJ=new A.M(16,"fieldReadOnly")
B.aV=new A.M(17,"fieldUnchangeable")
B.cK=new A.M(18,"choiceStays")
B.aW=new A.M(19,"letters")
B.cL=new A.M(2,"needsPassword")
B.cM=new A.M(20,"choiceLetters")
B.cN=new A.M(21,"tooManyLetters")
B.cO=new A.M(22,"textTooLong")
B.cP=new A.M(23,"stampHidden")
B.cV=new A.M(3,"wrongPassword")
B.d3=new A.M(38,"deleteDamagedPageToo")
B.d4=new A.M(39,"pagesFixedByDamage")
B.d6=new A.M(41,"cropTooSmall")
B.df=new A.M(5,"notPdf")
B.dg=new A.M(6,"pageDamaged")
B.b_=new A.y(0,0)
B.b0=new A.y(0,!1)
B.dk=new A.y(11,11)
B.dl=new A.y(5,15)
B.dm=new A.y(8,15)
B.cx={ActualText:0,Alt:1,E:2,T:3}
B.b1=new A.aR(B.cx,4,t.O)
B.cz={true:0,false:1,null:2}
B.dr=new A.aR(B.cz,3,t.O)
B.cs={"/Form":0,"/Type3":1}
B.ds=new A.aR(B.cs,2,t.O)
B.dt=new A.bg([1,3],t.D)
B.b2=new A.bg([B.M,B.J,B.K],A.aJ("bg<aL>"))
B.ct={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.du=new A.aR(B.ct,8,t.O)
B.dv=new A.bg([3,4,5,6,7,8,11,13,14,17,18,28],t.D)
B.dw=new A.bg([null,"1"],A.aJ("bg<o?>"))
B.dx=new A.bg([40,41,47,60,62,91,93],t.D)
B.cv={"/ActualText":0,"/Alt":1,"/E":2}
B.b3=new A.aR(B.cv,3,t.O)
B.a9=new A.aR(B.F,0,A.aJ("aR<c>"))
B.cA={"/Sig":0,"/DocTimeStamp":1}
B.dy=new A.aR(B.cA,2,t.O)
B.cy={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.dz=new A.aR(B.cy,8,t.O)
B.cw={q:0,Q:1,BT:2,ET:3,Tz:4,Tf:5,BMC:6,BDC:7,EMC:8,Td:9,TD:10,Tm:11,"T*":12,Tj:13,TJ:14,"'":15,'"':16,BI:17,Do:18}
B.dA=new A.aR(B.cw,19,t.O)
B.dB=A.bD("e5")
B.dC=A.bD("oY")
B.dD=A.bD("is")
B.dE=A.bD("it")
B.dF=A.bD("iB")
B.dG=A.bD("iC")
B.dH=A.bD("iD")
B.dI=A.bD("n")
B.dJ=A.bD("ju")
B.dK=A.bD("dL")
B.dL=A.bD("jv")
B.dM=A.bD("Q")
B.dN=new A.a7("A description is in another object.")
B.dO=new A.a7("Lists are too deep.")
B.dP=new A.a7("It is too large.")
B.dQ=new A.a7("This is not base 85.")
B.b4=new A.a7("A picture has no end.")
B.dR=new A.a7("The last letters are missing.")
B.dS=new A.a7("Its lists are too long.")
B.dT=new A.a7("It is in another file.")
B.dU=new A.a7("This is not a stream.")
B.dV=new A.a7("It is damaged.")
B.dW=new A.a7("It has too many instructions.")
B.b5=new A.a7("A string has no end.")
B.dX=new A.a7("A list has a wrong bracket.")
B.dY=new A.a7("A list has no end.")
B.dZ=new A.a7("Marks are too deep.")
B.e_=new A.a7("A part is missing.")
B.e0=new A.a7("This is not a hex digit.")
B.e1=new A.a7("It is packed like a picture.")
B.e2=new A.a7("Too much is in front of an instruction.")
B.aa=new A.dN(0,"none")
B.e3=new A.dN(1,"partial")
B.e4=new A.dN(2,"full")
B.a1=new A.dN(3,"finish")
B.e5=new A.kZ(null)
B.e6=new A.l0(null)})();(function staticFields(){$.kl=null
$.bd=A.b([],A.aJ("w<n>"))
$.qK=null
$.j6=0
$.p9=A.wK()
$.qa=null
$.q9=null
$.te=null
$.t2=null
$.tw=null
$.nc=null
$.nY=null
$.pH=null
$.kA=A.b([],A.aJ("w<l<n>?>"))
$.dV=null
$.fw=null
$.fx=null
$.ps=!1
$.ag=B.D
$.cf=A.pb()
$.rW=null
$.pl=null
$.au=null
$.qg=A.pb()
$.m1=null
$.rx=null})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"yt","tE",()=>A.nL("_$dart_dartClosure"))
s($,"ys","i3",()=>A.nL("_$dart_dartClosure_dartJSInterop"))
s($,"yO","dr",()=>A.uQ(0))
s($,"z6","u1",()=>A.b([new J.h7()],A.aJ("w<eV>")))
s($,"yD","tK",()=>A.c6(A.jt({
toString:function(){return"$receiver$"}})))
s($,"yE","tL",()=>A.c6(A.jt({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"yF","tM",()=>A.c6(A.jt(null)))
s($,"yG","tN",()=>A.c6(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"yJ","tQ",()=>A.c6(A.jt(void 0)))
s($,"yK","tR",()=>A.c6(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"yI","tP",()=>A.c6(A.r0(null)))
s($,"yH","tO",()=>A.c6(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"yM","tT",()=>A.c6(A.r0(void 0)))
s($,"yL","tS",()=>A.c6(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"yN","pQ",()=>A.va())
s($,"z3","i4",()=>A.fD(B.dI))
s($,"yB","pP",()=>{A.uW()
return $.j6})
s($,"yz","tJ",()=>{var r=new A.kk(new DataView(new ArrayBuffer(A.w1(8))))
r.fA()
return r})
s($,"yu","tF",()=>A.ui(B.q.gH(A.hf(A.b([1],t.t))),0,null).getInt8(0)===1?B.ac:B.R)
s($,"yV","pT",()=>A.eO(B.bZ))
s($,"yU","oP",()=>A.eO(B.aj))
s($,"yT","tW",()=>A.eO(B.c0))
s($,"yS","pS",()=>A.eO(B.aQ))
s($,"yP","pR",()=>A.eO(B.c4))
s($,"yW","pU",()=>A.eO(B.c6))
s($,"yR","tV",()=>A.hf(B.c_))
s($,"yQ","tU",()=>A.hf(B.c3))
s($,"z0","oQ",()=>A.hf(B.c7))
s($,"yZ","pV",()=>A.hf(B.c8))
s($,"z_","tZ",()=>A.pi($.oQ(),$.pT(),257,286,15))
s($,"yY","tY",()=>A.pi($.pV(),$.oP(),0,30,15))
s($,"yX","tX",()=>A.pi(null,$.tW(),0,19,7))
s($,"yw","tH",()=>A.p0(B.ci,!1))
s($,"yv","tG",()=>A.p0(B.cd,!1))
s($,"z5","u0",()=>A.qu(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"z8","u2",()=>{var r=null,q="ISOSpeed"
return A.am([11,A.j("ProcessingSoftware",B.j,r),254,A.j("SubfileType",B.m,1),255,A.j("OldSubfileType",B.m,1),256,A.j("ImageWidth",B.m,1),257,A.j("ImageLength",B.m,1),258,A.j("BitsPerSample",B.i,1),259,A.j("Compression",B.i,1),262,A.j("PhotometricInterpretation",B.i,1),263,A.j("Thresholding",B.i,1),264,A.j("CellWidth",B.i,1),265,A.j("CellLength",B.i,1),266,A.j("FillOrder",B.i,1),269,A.j("DocumentName",B.j,r),270,A.j("ImageDescription",B.j,r),271,A.j("Make",B.j,r),272,A.j("Model",B.j,r),273,A.j("StripOffsets",B.m,r),274,A.j("Orientation",B.i,1),277,A.j("SamplesPerPixel",B.i,1),278,A.j("RowsPerStrip",B.m,1),279,A.j("StripByteCounts",B.m,1),280,A.j("MinSampleValue",B.i,1),281,A.j("MaxSampleValue",B.i,1),282,A.j("XResolution",B.r,1),283,A.j("YResolution",B.r,1),284,A.j("PlanarConfiguration",B.i,1),285,A.j("PageName",B.j,r),286,A.j("XPosition",B.r,1),287,A.j("YPosition",B.r,1),290,A.j("GrayResponseUnit",B.i,1),291,A.j("GrayResponseCurve",B.d,r),292,A.j("T4Options",B.d,r),293,A.j("T6Options",B.d,r),296,A.j("ResolutionUnit",B.i,1),297,A.j("PageNumber",B.i,2),300,A.j("ColorResponseUnit",B.d,r),301,A.j("TransferFunction",B.i,768),305,A.j("Software",B.j,r),306,A.j("DateTime",B.j,r),315,A.j("Artist",B.j,r),316,A.j("HostComputer",B.j,r),317,A.j("Predictor",B.i,1),318,A.j("WhitePoint",B.r,2),319,A.j("PrimaryChromaticities",B.r,6),320,A.j("ColorMap",B.i,r),321,A.j("HalftoneHints",B.i,2),322,A.j("TileWidth",B.m,1),323,A.j("TileLength",B.m,1),324,A.j("TileOffsets",B.m,r),325,A.j("TileByteCounts",B.m,r),326,A.j("BadFaxLines",B.d,r),327,A.j("CleanFaxData",B.d,r),328,A.j("ConsecutiveBadFaxLines",B.d,r),332,A.j("InkSet",B.d,r),333,A.j("InkNames",B.d,r),334,A.j("NumberofInks",B.d,r),336,A.j("DotRange",B.d,r),337,A.j("TargetPrinter",B.j,r),338,A.j("ExtraSamples",B.i,r),339,A.j("SampleFormat",B.i,1),340,A.j("SMinSampleValue",B.d,r),341,A.j("SMaxSampleValue",B.d,r),342,A.j("TransferRange",B.d,r),343,A.j("ClipPath",B.d,r),512,A.j("JPEGProc",B.d,r),513,A.j("JPEGInterchangeFormat",B.d,r),514,A.j("JPEGInterchangeFormatLength",B.d,r),529,A.j("YCbCrCoefficients",B.r,3),530,A.j("YCbCrSubSampling",B.i,1),531,A.j("YCbCrPositioning",B.i,1),532,A.j("ReferenceBlackWhite",B.r,6),700,A.j("ApplicationNotes",B.i,1),18246,A.j("Rating",B.i,1),33421,A.j("CFARepeatPatternDim",B.d,r),33422,A.j("CFAPattern",B.d,r),33423,A.j("BatteryLevel",B.d,r),33432,A.j("Copyright",B.j,r),33434,A.j("ExposureTime",B.r,1),33437,A.j("FNumber",B.r,r),33723,A.j("IPTC-NAA",B.m,1),34665,A.j("ExifOffset",B.d,r),34675,A.j("InterColorProfile",B.d,r),34850,A.j("ExposureProgram",B.i,1),34852,A.j("SpectralSensitivity",B.j,r),34853,A.j("GPSOffset",B.d,r),34855,A.j(q,B.m,1),34856,A.j("OECF",B.d,r),34864,A.j("SensitivityType",B.i,1),34866,A.j("RecommendedExposureIndex",B.m,1),34867,A.j(q,B.m,1),36864,A.j("ExifVersion",B.N,r),36867,A.j("DateTimeOriginal",B.j,r),36868,A.j("DateTimeDigitized",B.j,r),36880,A.j("OffsetTime",B.j,r),36881,A.j("OffsetTimeOriginal",B.j,r),36882,A.j("OffsetTimeDigitized",B.j,r),37121,A.j("ComponentsConfiguration",B.N,r),37122,A.j("CompressedBitsPerPixel",B.d,r),37377,A.j("ShutterSpeedValue",B.d,r),37378,A.j("ApertureValue",B.d,r),37379,A.j("BrightnessValue",B.d,r),37380,A.j("ExposureBiasValue",B.d,r),37381,A.j("MaxApertureValue",B.d,r),37382,A.j("SubjectDistance",B.d,r),37383,A.j("MeteringMode",B.d,r),37384,A.j("LightSource",B.d,r),37385,A.j("Flash",B.d,r),37386,A.j("FocalLength",B.d,r),37396,A.j("SubjectArea",B.d,r),37500,A.j("MakerNote",B.N,r),37510,A.j("UserComment",B.N,r),37520,A.j("SubSecTime",B.d,r),37521,A.j("SubSecTimeOriginal",B.d,r),37522,A.j("SubSecTimeDigitized",B.d,r),40091,A.j("XPTitle",B.d,r),40092,A.j("XPComment",B.d,r),40093,A.j("XPAuthor",B.d,r),40094,A.j("XPKeywords",B.d,r),40095,A.j("XPSubject",B.d,r),40960,A.j("FlashPixVersion",B.d,r),40961,A.j("ColorSpace",B.i,1),40962,A.j("ExifImageWidth",B.i,1),40963,A.j("ExifImageLength",B.i,1),40964,A.j("RelatedSoundFile",B.d,r),40965,A.j("InteroperabilityOffset",B.d,r),41483,A.j("FlashEnergy",B.d,r),41484,A.j("SpatialFrequencyResponse",B.d,r),41486,A.j("FocalPlaneXResolution",B.d,r),41487,A.j("FocalPlaneYResolution",B.d,r),41488,A.j("FocalPlaneResolutionUnit",B.d,r),41492,A.j("SubjectLocation",B.d,r),41493,A.j("ExposureIndex",B.d,r),41495,A.j("SensingMethod",B.d,r),41728,A.j("FileSource",B.d,r),41729,A.j("SceneType",B.d,r),41730,A.j("CVAPattern",B.d,r),41985,A.j("CustomRendered",B.d,r),41986,A.j("ExposureMode",B.d,r),41987,A.j("WhiteBalance",B.d,r),41988,A.j("DigitalZoomRatio",B.d,r),41989,A.j("FocalLengthIn35mmFilm",B.d,r),41990,A.j("SceneCaptureType",B.d,r),41991,A.j("GainControl",B.d,r),41992,A.j("Contrast",B.d,r),41993,A.j("Saturation",B.d,r),41994,A.j("Sharpness",B.d,r),41995,A.j("DeviceSettingDescription",B.d,r),41996,A.j("SubjectDistanceRange",B.d,r),42016,A.j("ImageUniqueID",B.d,r),42032,A.j("CameraOwnerName",B.j,r),42033,A.j("BodySerialNumber",B.j,r),42034,A.j("LensSpecification",B.d,r),42035,A.j("LensMake",B.j,r),42036,A.j("LensModel",B.j,r),42037,A.j("LensSerialNumber",B.j,r),42240,A.j("Gamma",B.r,1),50341,A.j("PrintIM",B.d,r),59932,A.j("Padding",B.d,r),59933,A.j("OffsetSchema",B.d,r),65e3,A.j("OwnerName",B.j,r),65001,A.j("SerialNumber",B.j,r)],t.S,A.aJ("fS"))})
s($,"z1","pW",()=>A.uL(1))
s($,"z2","u_",()=>A.v9(B.z.gH($.pW()),0,null))
s($,"yq","oO",()=>new A.ia().$0())
s($,"yr","tD",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aJ("w<dL>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.oO(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.uf((A.q7(k)<<24|k<<16|k<<8|A.q7(k)^k)>>>0,m))}j.push(A.qu(p))}return j})
s($,"z4","pX",()=>A.ao("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$"))
s($,"yy","tI",()=>$.tJ())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.cp,ArrayBuffer:A.dF,ArrayBufferView:A.eK,DataView:A.eE,Float32Array:A.eF,Float64Array:A.eG,Int16Array:A.eH,Int32Array:A.eI,Int8Array:A.eJ,Uint16Array:A.eL,Uint32Array:A.eM,Uint8ClampedArray:A.eN,CanvasPixelArray:A.eN,Uint8Array:A.cQ})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aI.$nativeSuperclassTag="ArrayBufferView"
A.f9.$nativeSuperclassTag="ArrayBufferView"
A.fa.$nativeSuperclassTag="ArrayBufferView"
A.cq.$nativeSuperclassTag="ArrayBufferView"
A.fb.$nativeSuperclassTag="ArrayBufferView"
A.fc.$nativeSuperclassTag="ArrayBufferView"
A.b9.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.o7
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()