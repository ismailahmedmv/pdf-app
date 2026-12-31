// Built by tool/build_engine_worker.dart. Source 22fc5f89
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
if(a[b]!==s){A.D6(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.uk(b)
return new s(c,this)}:function(){if(s===null)s=A.uk(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.uk(a).prototype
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
ux(a,b,c,d){return{i:a,p:b,e:c,x:d}},
rb(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ur==null){A.Cx()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.vP("Return interceptor for "+A.N(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.lo
if(o==null)o=$.lo=A.ra(n)
p=q[o]}if(p!=null)return p
p=A.CE(a)
if(p!=null)return p
if(typeof a=="function")return B.cb
s=Object.getPrototypeOf(a)
if(s==null)return B.be
if(s===Object.prototype)return B.be
if(typeof q=="function"){o=$.lo
if(o==null)o=$.lo=A.ra(n)
Object.defineProperty(q,o,{value:B.aD,enumerable:false,writable:true,configurable:true})
return B.aD}return B.aD},
v7(a,b){if(a<0||a>4294967295)throw A.f(A.an(a,0,4294967295,"length",null))
return J.yB(new Array(a),b)},
jr(a,b){if(a<0)throw A.f(A.b3("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("z<0>"))},
jq(a,b){if(a<0)throw A.f(A.b3("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("z<0>"))},
yB(a,b){var s=A.b(a,b.i("z<0>"))
s.$flags=1
return s},
yC(a,b){var s=t.bP
return J.uP(s.a(a),s.a(b))},
v8(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
yD(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.v8(r))break;++b}return b},
yE(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.v8(q))break}return b},
d3(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.e1.prototype
return J.f2.prototype}if(typeof a=="string")return J.cN.prototype
if(a==null)return J.f1.prototype
if(typeof a=="boolean")return J.hR.prototype
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.cg.prototype
if(typeof a=="symbol")return J.e3.prototype
if(typeof a=="bigint")return J.e2.prototype
return a}if(a instanceof A.p)return a
return J.rb(a)},
u(a){if(typeof a=="string")return J.cN.prototype
if(a==null)return a
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.cg.prototype
if(typeof a=="symbol")return J.e3.prototype
if(typeof a=="bigint")return J.e2.prototype
return a}if(a instanceof A.p)return a
return J.rb(a)},
a7(a){if(a==null)return a
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.cg.prototype
if(typeof a=="symbol")return J.e3.prototype
if(typeof a=="bigint")return J.e2.prototype
return a}if(a instanceof A.p)return a
return J.rb(a)},
Cq(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.e1.prototype
return J.f2.prototype}if(a==null)return a
if(!(a instanceof A.p))return J.co.prototype
return a},
up(a){if(typeof a=="number")return J.de.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.co.prototype
return a},
Cr(a){if(typeof a=="number")return J.de.prototype
if(typeof a=="string")return J.cN.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.co.prototype
return a},
Cs(a){if(typeof a=="string")return J.cN.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.co.prototype
return a},
cD(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.cg.prototype
if(typeof a=="symbol")return J.e3.prototype
if(typeof a=="bigint")return J.e2.prototype
return a}if(a instanceof A.p)return a
return J.rb(a)},
E(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.d3(a).U(a,b)},
ev(a){if(typeof a=="number")return-a
return J.Cq(a).h4(a)},
Z(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.CC(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.u(a).h(a,b)},
d6(a,b,c){return J.a7(a).m(a,b,c)},
aV(a,b){return J.a7(a).p(a,b)},
y2(a,b){return J.a7(a).C(a,b)},
tr(a,b){return J.Cs(a).cB(a,b)},
bI(a,b){return J.a7(a).J(a,b)},
iT(a){return J.cD(a).fj(a)},
uK(a,b,c){return J.cD(a).cD(a,b,c)},
y3(a){return J.cD(a).fl(a)},
y4(a,b,c){return J.cD(a).cE(a,b,c)},
uL(a){return J.cD(a).fm(a)},
y5(a,b,c){return J.cD(a).fn(a,b,c)},
uM(a){return J.cD(a).fo(a)},
ts(a,b,c){return J.cD(a).cF(a,b,c)},
bJ(a){return J.cD(a).fp(a)},
bK(a,b,c){return J.cD(a).cG(a,b,c)},
uN(a,b){return J.a7(a).cH(a,b)},
uO(a){return J.up(a).aU(a)},
uP(a,b){return J.Cr(a).ac(a,b)},
tt(a,b){return J.u(a).u(a,b)},
iU(a,b){return J.a7(a).a5(a,b)},
hj(a,b){return J.a7(a).Z(a,b)},
uQ(a,b,c){return J.a7(a).cI(a,b,c)},
uR(a){return J.up(a).bz(a)},
tu(a,b,c,d){return J.a7(a).bH(a,b,c,d)},
uS(a,b){return J.a7(a).a2(a,b)},
y6(a){return J.u(a).gaV(a)},
d7(a){return J.a7(a).gD(a)},
bk(a){return J.d3(a).gH(a)},
hk(a){return J.u(a).gM(a)},
hl(a){return J.u(a).gab(a)},
t(a){return J.a7(a).gq(a)},
tv(a){return J.a7(a).gI(a)},
a9(a){return J.u(a).gk(a)},
y7(a){return J.a7(a).gfU(a)},
y8(a){return J.d3(a).gaq(a)},
y9(a,b,c){return J.a7(a).bJ(a,b,c)},
iV(a,b,c){return J.a7(a).aN(a,b,c)},
ya(a,b){return J.a7(a).W(a,b)},
yb(a,b){return J.u(a).sk(a,b)},
yc(a,b,c,d,e){return J.a7(a).aj(a,b,c,d,e)},
dS(a,b){return J.a7(a).av(a,b)},
uT(a,b){return J.a7(a).a1(a,b)},
yd(a,b,c){return J.a7(a).ai(a,b,c)},
ye(a,b){return J.a7(a).cY(a,b)},
tw(a){return J.up(a).A(a)},
cE(a){return J.d3(a).B(a)},
tx(a,b){return J.a7(a).bn(a,b)},
hP:function hP(){},
hR:function hR(){},
f1:function f1(){},
f3:function f3(){},
cP:function cP(){},
i3:function i3(){},
co:function co(){},
cg:function cg(){},
e2:function e2(){},
e3:function e3(){},
z:function z(a){this.$ti=a},
hQ:function hQ(){},
js:function js(a){this.$ti=a},
d9:function d9(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
de:function de(){},
e1:function e1(){},
f2:function f2(){},
cN:function cN(){}},A={tF:function tF(){},
dW(a,b,c){if(t.V.b(a))return new A.fx(a,b.i("@<0>").N(c).i("fx<1,2>"))
return new A.da(a,b.i("@<0>").N(c).i("da<1,2>"))},
va(a){return new A.cO("Field '"+a+"' has been assigned during initialization.")},
jv(a){return new A.cO("Field '"+a+"' has not been initialized.")},
yG(a){return new A.cO("Field '"+a+"' has already been initialized.")},
cl(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
k2(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
er(a,b,c){return a},
ut(a){var s,r
for(s=$.bx.length,r=0;r<s;++r)if(a===$.bx[r])return!0
return!1},
aD(a,b,c,d){A.aG(b,"start")
if(c!=null){A.aG(c,"end")
if(b>c)A.q(A.an(b,0,c,"start",null))}return new A.bu(a,b,c,d.i("bu<0>"))},
jB(a,b,c,d){if(t.V.b(a))return new A.c9(a,b,c.i("@<0>").N(d).i("c9<1,2>"))
return new A.bN(a,b,c.i("@<0>").N(d).i("bN<1,2>"))},
tP(a,b,c){var s="takeCount"
A.dU(b,s,t.S)
A.aG(b,s)
if(t.V.b(a))return new A.eQ(a,b,c.i("eQ<0>"))
return new A.dz(a,b,c.i("dz<0>"))},
vL(a,b,c){var s="count"
if(t.V.b(a)){A.dU(b,s,t.S)
A.aG(b,s)
return new A.e_(a,b,c.i("e_<0>"))}A.dU(b,s,t.S)
A.aG(b,s)
return new A.ck(a,b,c.i("ck<0>"))},
a1(a,b,c){return new A.dZ(a,b,c.i("dZ<0>"))},
J(){return new A.dy("No element")},
yy(){return new A.dy("Too many elements")},
v5(){return new A.dy("Too few elements")},
ia(a,b,c,d,e){if(c-b<=32)A.z6(a,b,c,d,e)
else A.z5(a,b,c,d,e)},
z6(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.u(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.an()
o=o>0}else o=!1
if(!o)break
n=p-1
r.m(a,p,r.h(a,n))
p=n}r.m(a,p,q)}},
z5(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.b.a4(a5-a4+1,6),i=a4+j,h=a5-j,g=B.b.a4(a4+a5,2),f=g-j,e=g+j,d=J.u(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
if(typeof a2!=="number")return a2.an()
if(a2>0){s=b
b=c
c=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.an()
if(a2>0){s=a1
a1=a0
a0=s}a2=a6.$2(c,a)
if(typeof a2!=="number")return a2.an()
if(a2>0){s=a
a=c
c=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.an()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(c,a0)
if(typeof a2!=="number")return a2.an()
if(a2>0){s=a0
a0=c
c=s}a2=a6.$2(a,a0)
if(typeof a2!=="number")return a2.an()
if(a2>0){s=a0
a0=a
a=s}a2=a6.$2(b,a1)
if(typeof a2!=="number")return a2.an()
if(a2>0){s=a1
a1=b
b=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.an()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.an()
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
A.ia(a3,a4,r-2,a6,a7)
A.ia(a3,q+2,a5,a6,a7)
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
break}}A.ia(a3,r,q,a6,a7)}else A.ia(a3,r,q,a6,a7)},
dC:function dC(a){this.a=0
this.b=a},
cX:function cX(a){this.a=0
this.b=a},
cp:function cp(){},
eA:function eA(a,b){this.a=a
this.$ti=b},
da:function da(a,b){this.a=a
this.$ti=b},
fx:function fx(a,b){this.a=a
this.$ti=b},
fw:function fw(){},
kZ:function kZ(a,b){this.a=a
this.b=b},
c7:function c7(a,b){this.a=a
this.$ti=b},
bY:function bY(a,b){this.a=a
this.$ti=b},
j2:function j2(a,b){this.a=a
this.b=b},
j1:function j1(a){this.a=a},
cO:function cO(a){this.a=a},
az:function az(a){this.a=a},
jY:function jY(){},
I:function I(){},
W:function W(){},
bu:function bu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
au:function au(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bN:function bN(a,b,c){this.a=a
this.b=b
this.$ti=c},
c9:function c9(a,b,c){this.a=a
this.b=b
this.$ti=c},
dh:function dh(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
V:function V(a,b,c){this.a=a
this.b=b
this.$ti=c},
O:function O(a,b,c){this.a=a
this.b=b
this.$ti=c},
bv:function bv(a,b,c){this.a=a
this.b=b
this.$ti=c},
bo:function bo(a,b,c){this.a=a
this.b=b
this.$ti=c},
eU:function eU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dz:function dz(a,b,c){this.a=a
this.b=b
this.$ti=c},
eQ:function eQ(a,b,c){this.a=a
this.b=b
this.$ti=c},
fs:function fs(a,b,c){this.a=a
this.b=b
this.$ti=c},
dA:function dA(a,b,c){this.a=a
this.b=b
this.$ti=c},
dB:function dB(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
ck:function ck(a,b,c){this.a=a
this.b=b
this.$ti=c},
e_:function e_(a,b,c){this.a=a
this.b=b
this.$ti=c},
fp:function fp(a,b,c){this.a=a
this.b=b
this.$ti=c},
ca:function ca(a){this.$ti=a},
eR:function eR(a){this.$ti=a},
dd:function dd(a,b,c){this.a=a
this.b=b
this.$ti=c},
dZ:function dZ(a,b,c){this.a=a
this.b=b
this.$ti=c},
A:function A(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
ak:function ak(){},
bR:function bR(){},
ed:function ed(){},
aR:function aR(a,b){this.a=a
this.$ti=b},
h8:function h8(){},
tC(){throw A.f(A.aL("Cannot modify unmodifiable Map"))},
yp(){throw A.f(A.aL("Cannot modify constant Set"))},
xy(a){var s=A.xx(a)
if(s!=null)return s
return"minified:"+a},
CC(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
N(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cE(a)
return s},
fj(a){var s,r=$.vv
if(r==null)r=$.vv=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
eb(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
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
fk(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.h.ci(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
i5(a){var s,r,q,p
if(a instanceof A.p)return A.ba(A.af(a),null)
s=J.d3(a)
if(s===B.ca||s===B.cc||t.cx.b(a)){r=B.aF(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.ba(A.af(a),null)},
vC(a){var s,r,q
if(a==null||typeof a=="number"||A.oz(a))return J.cE(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.b4)return a.B(0)
if(a instanceof A.a6)return a.fb(!0)
s=$.xZ()
for(r=0;r<1;++r){q=s[r].jJ(a)
if(q!=null)return q}return"Instance of '"+A.i5(a)+"'"},
yV(){return Date.now()},
yX(){var s,r
if($.jR!==0)return
$.jR=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.jR=1e6
$.tM=new A.jQ(r)},
vu(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
yY(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.w)(a),++r){q=a[r]
if(!A.dM(q))throw A.f(A.d2(q))
if(q<=65535)B.a.p(p,q)
else if(q<=1114111){B.a.p(p,55296+(B.b.E(q-65536,10)&1023))
B.a.p(p,56320+(q&1023))}else throw A.f(A.d2(q))}return A.vu(p)},
vD(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.dM(q))throw A.f(A.d2(q))
if(q<0)throw A.f(A.d2(q))
if(q>65535)return A.yY(a)}return A.vu(a)},
yZ(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
c1(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.E(s,10)|55296)>>>0,s&1023|56320)}}throw A.f(A.an(a,0,1114111,null,null))},
vF(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.b.ah(h,1000)
g+=B.b.a4(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
bt(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
i4(a){return a.c?A.bt(a).getUTCFullYear()+0:A.bt(a).getFullYear()+0},
vA(a){return a.c?A.bt(a).getUTCMonth()+1:A.bt(a).getMonth()+1},
vw(a){return a.c?A.bt(a).getUTCDate()+0:A.bt(a).getDate()+0},
vx(a){return a.c?A.bt(a).getUTCHours()+0:A.bt(a).getHours()+0},
vz(a){return a.c?A.bt(a).getUTCMinutes()+0:A.bt(a).getMinutes()+0},
vB(a){return a.c?A.bt(a).getUTCSeconds()+0:A.bt(a).getSeconds()+0},
vy(a){return a.c?A.bt(a).getUTCMilliseconds()+0:A.bt(a).getMilliseconds()+0},
yW(a){var s=a.$thrownJsError
if(s==null)return null
return A.dO(s)},
vE(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.av(a,s)
a.$thrownJsError=s
s.stack=b.B(0)}},
B(a){throw A.f(A.d2(a))},
a(a,b){if(a==null)J.a9(a)
throw A.f(A.iK(a,b))},
iK(a,b){var s,r="index"
if(!A.dM(b))return new A.bL(!0,b,r,null)
s=A.m(J.a9(a))
if(b<0||b>=s)return A.hL(b,s,a,null,r)
return A.jV(b,r)},
Cg(a,b,c){if(a>c)return A.an(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.an(b,a,c,"end",null)
return new A.bL(!0,b,"end",null)},
d2(a){return new A.bL(!0,a,null,null)},
aT(a){return a},
f(a){return A.av(a,new Error())},
av(a,b){var s
if(a==null)a=new A.cm()
b.dartException=a
s=A.D7
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
D7(){return J.cE(this.dartException)},
q(a,b){throw A.av(a,b==null?new Error():b)},
l(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.q(A.Ae(a,b,c),s)},
Ae(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.ft("'"+s+"': Cannot "+o+" "+l+k+n)},
w(a){throw A.f(A.ac(a))},
cn(a){var s,r,q,p,o,n
a=A.uA(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.kk(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
kl(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
vO(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
tG(a,b){var s=b==null,r=s?null:b.method
return new A.hT(a,r,s?null:b.receiver)},
aF(a){var s
if(a==null)return new A.jE(a)
if(a instanceof A.eT){s=a.a
return A.d5(a,s==null?A.h9(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.d5(a,a.dartException)
return A.BT(a)},
d5(a,b){if(t.W.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
BT(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.E(r,16)&8191)===10)switch(q){case 438:return A.d5(a,A.tG(A.N(s)+" (Error "+q+")",null))
case 445:case 5007:A.N(s)
return A.d5(a,new A.fh())}}if(a instanceof TypeError){p=$.xH()
o=$.xI()
n=$.xJ()
m=$.xK()
l=$.xN()
k=$.xO()
j=$.xM()
$.xL()
i=$.xQ()
h=$.xP()
g=p.b6(s)
if(g!=null)return A.d5(a,A.tG(A.aq(s),g))
else{g=o.b6(s)
if(g!=null){g.method="call"
return A.d5(a,A.tG(A.aq(s),g))}else if(n.b6(s)!=null||m.b6(s)!=null||l.b6(s)!=null||k.b6(s)!=null||j.b6(s)!=null||m.b6(s)!=null||i.b6(s)!=null||h.b6(s)!=null){A.aq(s)
return A.d5(a,new A.fh())}}return A.d5(a,new A.ie(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.fq()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.d5(a,new A.bL(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.fq()
return a},
dO(a){var s
if(a instanceof A.eT)return a.b
if(a==null)return new A.h2(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.h2(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
hi(a){if(a==null)return J.bk(a)
if(typeof a=="object")return A.fj(a)
return J.bk(a)},
Ca(a){if(typeof a=="number")return B.c.gH(a)
if(a instanceof A.iB)return A.fj(a)
if(a instanceof A.a6)return a.gH(a)
return A.hi(a)},
x3(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
Cm(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
AI(a,b,c,d,e,f){t.Z.a(a)
switch(A.m(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.l2("Unsupported number of arguments for wrapped closure"))},
es(a,b){var s=a.$identity
if(!!s)return s
s=A.Cb(a,b)
a.$identity=s
return s},
Cb(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.AI)},
yn(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.ib().constructor.prototype):Object.create(new A.dV(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.uZ(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.yj(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.uZ(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
yj(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.yg)}throw A.f("Error in functionType of tearoff")},
yk(a,b,c,d){var s=A.uY
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
uZ(a,b,c,d){if(c)return A.ym(a,b,d)
return A.yk(b.length,d,a,b)},
yl(a,b,c,d){var s=A.uY,r=A.yh
switch(b?-1:a){case 0:throw A.f(new A.i7("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
ym(a,b,c){var s,r
if($.uW==null)$.uW=A.uV("interceptor")
if($.uX==null)$.uX=A.uV("receiver")
s=b.length
r=A.yl(s,c,a,b)
return r},
uk(a){return A.yn(a)},
yg(a,b){return A.h6(v.typeUniverse,A.af(a.a),b)},
uY(a){return a.a},
yh(a){return a.b},
uV(a){var s,r,q,p=new A.dV("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.b3("Field name "+a+" not found.",null))},
ra(a){return v.getIsolateTag(a)},
DY(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
CE(a){var s,r,q,p,o,n=A.aq($.x6.$1(a)),m=$.qA[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.rn[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.en($.wV.$2(a,n))
if(q!=null){m=$.qA[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.rn[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.rC(s)
$.qA[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.rn[n]=s
return s}if(p==="-"){o=A.rC(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.xq(a,s)
if(p==="*")throw A.f(A.vP(n))
if(v.leafTags[n]===true){o=A.rC(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.xq(a,s)},
xq(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.ux(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
rC(a){return J.ux(a,!1,null,!!a.$ibq)},
CF(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.rC(s)
else return J.ux(s,c,null,null)},
Cx(){if(!0===$.ur)return
$.ur=!0
A.Cy()},
Cy(){var s,r,q,p,o,n,m,l
$.qA=Object.create(null)
$.rn=Object.create(null)
A.Cw()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.xu.$1(o)
if(n!=null){m=A.CF(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
Cw(){var s,r,q,p,o,n,m=B.bq()
m=A.eq(B.br,A.eq(B.bs,A.eq(B.aG,A.eq(B.aG,A.eq(B.bt,A.eq(B.bu,A.eq(B.bv(B.aF),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.x6=new A.rf(p)
$.wV=new A.rg(o)
$.xu=new A.rh(n)},
eq(a,b){return a(b)||b},
zy(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.E(r,b[s]))return!1}return!0},
Cd(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
v9(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.jf("Illegal RegExp pattern ("+String(o)+")",a,null))},
CZ(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.df){s=B.h.aB(a,c)
return b.b.test(s)}else return!J.tr(b,B.h.aB(a,c)).gM(0)},
un(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
D2(a,b,c,d){var s=b.eD(a,d)
if(s==null)return a
return A.D4(a,s.b.index,s.gbO(),c)},
uA(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bj(a,b,c){var s
if(typeof b=="string")return A.D1(a,b,c)
if(b instanceof A.df){s=b.geQ()
s.lastIndex=0
return a.replace(s,A.un(c))}return A.D0(a,b,c)},
D0(a,b,c){var s,r,q,p
for(s=J.tr(b,a),s=s.gq(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gd4())+c
r=p.gbO()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
D1(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.uA(b),"g"),A.un(c))},
Bg(a){var s=a.h(0,0)
s.toString
return s},
wN(a){return a},
D_(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.B6()
for(s=b.cB(0,a),s=new A.ee(s.a,s.b,s.c),r=t.lu,q=0,p="";s.l();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.N(A.wN(B.h.bb(a,q,m)))+A.N(c.$1(o))
q=m+n[0].length}s=p+A.N(A.wN(B.h.aB(a,q)))
return s.charCodeAt(0)==0?s:s},
D3(a,b,c,d){return d===0?a.replace(b.b,A.un(c)):A.D2(a,b,c,d)},
D4(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
v:function v(a,b){this.a=a
this.b=b},
fH:function fH(a,b){this.a=a
this.b=b},
fI:function fI(a,b){this.a=a
this.b=b},
cZ:function cZ(a,b){this.a=a
this.b=b},
ct:function ct(a,b){this.a=a
this.b=b},
fJ:function fJ(a,b){this.a=a
this.b=b},
fK:function fK(a,b){this.a=a
this.b=b},
fL:function fL(a,b){this.a=a
this.b=b},
dH:function dH(a,b){this.a=a
this.b=b},
ej:function ej(a,b){this.a=a
this.b=b},
cu:function cu(a,b,c){this.a=a
this.b=b
this.c=c},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
dI:function dI(a,b,c){this.a=a
this.b=b
this.c=c},
ek:function ek(a,b,c){this.a=a
this.b=b
this.c=c},
fN:function fN(a,b,c){this.a=a
this.b=b
this.c=c},
cv:function cv(a,b,c){this.a=a
this.b=b
this.c=c},
dJ:function dJ(a,b,c){this.a=a
this.b=b
this.c=c},
dK:function dK(a,b,c){this.a=a
this.b=b
this.c=c},
fO:function fO(a,b,c){this.a=a
this.b=b
this.c=c},
fP:function fP(a,b,c){this.a=a
this.b=b
this.c=c},
fQ:function fQ(a,b,c){this.a=a
this.b=b
this.c=c},
el:function el(a,b,c){this.a=a
this.b=b
this.c=c},
fR:function fR(a){this.a=a},
fS:function fS(a){this.a=a},
fT:function fT(a){this.a=a},
fU:function fU(a){this.a=a},
fV:function fV(a){this.a=a},
fW:function fW(a){this.a=a},
fX:function fX(a){this.a=a},
fY:function fY(a){this.a=a},
fZ:function fZ(a){this.a=a},
dX:function dX(){},
j8:function j8(a,b,c){this.a=a
this.b=b
this.c=c},
at:function at(a,b,c){this.a=a
this.b=b
this.$ti=c},
dF:function dF(a,b){this.a=a
this.$ti=b},
cq:function cq(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c_:function c_(a,b){this.a=a
this.$ti=b},
dY:function dY(){},
aW:function aW(a,b,c){this.a=a
this.b=b
this.$ti=c},
aZ:function aZ(a,b){this.a=a
this.$ti=b},
hO:function hO(){},
cf:function cf(a,b){this.a=a
this.$ti=b},
jQ:function jQ(a){this.a=a},
fn:function fn(){},
kk:function kk(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fh:function fh(){},
hT:function hT(a,b,c){this.a=a
this.b=b
this.c=c},
ie:function ie(a){this.a=a},
jE:function jE(a){this.a=a},
eT:function eT(a,b){this.a=a
this.b=b},
h2:function h2(a){this.a=a
this.b=null},
b4:function b4(){},
hq:function hq(){},
hr:function hr(){},
ic:function ic(){},
ib:function ib(){},
dV:function dV(a,b){this.a=a
this.b=b},
i7:function i7(a){this.a=a},
bB:function bB(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ju:function ju(a){this.a=a},
jx:function jx(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
aa:function aa(a,b){this.a=a
this.$ti=b},
a0:function a0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aB:function aB(a,b){this.a=a
this.$ti=b},
ax:function ax(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aJ:function aJ(a,b){this.a=a
this.$ti=b},
f4:function f4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dg:function dg(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
rf:function rf(a){this.a=a},
rg:function rg(a){this.a=a},
rh:function rh(a){this.a=a},
a6:function a6(){},
b8:function b8(){},
aS:function aS(){},
bg:function bg(){},
df:function df(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
fC:function fC(a){this.b=a},
ii:function ii(a,b,c){this.a=a
this.b=b
this.c=c},
ee:function ee(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fr:function fr(a,b){this.a=a
this.c=b},
ix:function ix(a,b,c){this.a=a
this.b=b
this.c=c},
iy:function iy(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
D6(a){throw A.av(A.va(a),new Error())},
j(){throw A.av(A.jv(""),new Error())},
dQ(){throw A.av(A.yG(""),new Error())},
aw(){throw A.av(A.va(""),new Error())},
tS(){var s=new A.l_()
return s.b=s},
l_:function l_(){this.b=null},
A9(a){return a},
bU(a,b,c){},
P(a){var s,r,q
if(t.iy.b(a))return a
s=J.u(a)
r=A.b5(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.a.m(r,q,s.h(a,q))
return r},
yL(a,b,c){A.bU(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
yM(a){return new Float32Array(a)},
yN(a,b,c){A.bU(a,b,c)
c=B.b.a4(a.byteLength-b,4)
return new Float32Array(a,b,c)},
yO(a,b,c){A.bU(a,b,c)
c=B.b.a4(a.byteLength-b,8)
return new Float64Array(a,b,c)},
hY(a){return new Uint16Array(A.P(a))},
yP(a,b,c){A.bU(a,b,c)
if(c==null)c=B.b.a4(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
vf(a){return new Uint32Array(A.P(a))},
yQ(a,b,c){A.bU(a,b,c)
if(c==null)c=B.b.a4(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
yR(a){return new Uint8Array(a)},
fg(a){return new Uint8Array(A.P(a))},
vg(a,b,c){A.bU(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
cx(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.iK(b,a))},
c6(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.Cg(a,b,c))
if(b==null)return c
return b},
cQ:function cQ(){},
e5:function e5(){},
fc:function fc(){},
iE:function iE(a){this.a=a},
f6:function f6(){},
aQ:function aQ(){},
cR:function cR(){},
br:function br(){},
f7:function f7(){},
f8:function f8(){},
f9:function f9(){},
fa:function fa(){},
fb:function fb(){},
fd:function fd(){},
fe:function fe(){},
ff:function ff(){},
di:function di(){},
fD:function fD(){},
fE:function fE(){},
fF:function fF(){},
fG:function fG(){},
tN(a,b){var s=b.c
return s==null?b.c=A.h4(a,"db",[b.x]):s},
vJ(a){var s=a.w
if(s===6||s===7)return A.vJ(a.x)
return s===11||s===12},
z3(a){return a.as},
d4(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aO(a){return A.me(v.typeUniverse,a,!1)},
CB(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.d1(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
d1(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.d1(a1,s,a3,a4)
if(r===s)return a2
return A.w4(a1,r,!0)
case 7:s=a2.x
r=A.d1(a1,s,a3,a4)
if(r===s)return a2
return A.w3(a1,r,!0)
case 8:q=a2.y
p=A.ep(a1,q,a3,a4)
if(p===q)return a2
return A.h4(a1,a2.x,p)
case 9:o=a2.x
n=A.d1(a1,o,a3,a4)
m=a2.y
l=A.ep(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.u_(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.ep(a1,j,a3,a4)
if(i===j)return a2
return A.w5(a1,k,i)
case 11:h=a2.x
g=A.d1(a1,h,a3,a4)
f=a2.y
e=A.BN(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.w2(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.ep(a1,d,a3,a4)
o=a2.x
n=A.d1(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.u0(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.ho("Attempted to substitute unexpected RTI kind "+a0))}},
ep(a,b,c,d){var s,r,q,p,o=b.length,n=A.mg(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.d1(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
BO(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.mg(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.d1(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
BN(a,b,c,d){var s,r=b.a,q=A.ep(a,r,c,d),p=b.b,o=A.ep(a,p,c,d),n=b.c,m=A.BO(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.io()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
qq(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.Cu(s)
return a.$S()}return null},
CA(a,b){var s
if(A.vJ(b))if(a instanceof A.b4){s=A.qq(a)
if(s!=null)return s}return A.af(a)},
af(a){if(a instanceof A.p)return A.h(a)
if(Array.isArray(a))return A.D(a)
return A.u7(J.d3(a))},
D(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
h(a){var s=a.$ti
return s!=null?s:A.u7(a)},
u7(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.AE(a,s)},
AE(a,b){var s=a instanceof A.b4?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.zK(v.typeUniverse,s.name)
b.$ccache=r
return r},
Cu(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.me(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
Ct(a){return A.cC(A.h(a))},
uq(a){var s=A.qq(a)
return A.cC(s==null?A.af(a):s)},
ug(a){var s
if(a instanceof A.a6)return A.Ck(a.$r,a.cu())
s=a instanceof A.b4?A.qq(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.y8(a).a
if(Array.isArray(a))return A.D(a)
return A.af(a)},
cC(a){var s=a.r
return s==null?a.r=new A.iB(a):s},
Ck(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.h6(v.typeUniverse,A.ug(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.w7(v.typeUniverse,s,A.ug(q[r]))}return A.h6(v.typeUniverse,s,a)},
bX(a){return A.cC(A.me(v.typeUniverse,a,!1))},
AD(a){var s=this
s.b=A.BH(s)
return s.b(a)},
BH(a){var s,r,q,p,o
if(a===t.K)return A.AU
if(A.dP(a))return A.B_
s=a.w
if(s===6)return A.Av
if(s===1)return A.wv
if(s===7)return A.AN
r=A.BF(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dP)){a.f="$i"+q
if(q==="i")return A.AS
if(a===t.bp)return A.AQ
return A.AZ}}else if(s===10){p=A.Cd(a.x,a.y)
o=p==null?A.wv:p
return o==null?A.h9(o):o}return A.At},
BF(a){if(a.w===8){if(a===t.S)return A.dM
if(a===t.i||a===t.q)return A.AT
if(a===t.N)return A.AY
if(a===t.y)return A.oz}return null},
AC(a){var s=this,r=A.As
if(A.dP(s))r=A.zU
else if(s===t.K)r=A.h9
else if(A.eu(s)){r=A.Au
if(s===t.I)r=A.u2
else if(s===t.jv)r=A.en
else if(s===t.o9)r=A.wc
else if(s===t.n)r=A.iF
else if(s===t.jX)r=A.wd
else if(s===t.mU)r=A.zT}else if(s===t.S)r=A.m
else if(s===t.N)r=A.aq
else if(s===t.y)r=A.bT
else if(s===t.q)r=A.ap
else if(s===t.i)r=A.a3
else if(s===t.bp)r=A.d0
s.a=r
return s.a(a)},
At(a){var s=this
if(a==null)return A.eu(s)
return A.xb(v.typeUniverse,A.CA(a,s),s)},
Av(a){if(a==null)return!0
return this.x.b(a)},
AZ(a){var s,r=this
if(a==null)return A.eu(r)
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.d3(a)[s]},
AS(a){var s,r=this
if(a==null)return A.eu(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.d3(a)[s]},
AQ(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.p)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
wt(a){if(typeof a=="object"){if(a instanceof A.p)return t.bp.b(a)
return!0}if(typeof a=="function")return!0
return!1},
As(a){var s=this
if(a==null){if(A.eu(s))return a}else if(s.b(a))return a
throw A.av(A.wk(a,s),new Error())},
Au(a){var s=this
if(a==null||s.b(a))return a
throw A.av(A.wk(a,s),new Error())},
wk(a,b){return new A.em("TypeError: "+A.vS(a,A.ba(b,null)))},
uj(a,b,c,d){if(A.xb(v.typeUniverse,a,b))return a
throw A.av(A.zC("The type argument '"+A.ba(a,null)+"' is not a subtype of the type variable bound '"+A.ba(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
vS(a,b){return A.jc(a)+": type '"+A.ba(A.ug(a),null)+"' is not a subtype of type '"+b+"'"},
zC(a){return new A.em("TypeError: "+a)},
bG(a,b){return new A.em("TypeError: "+A.vS(a,b))},
AN(a){var s=this
return s.x.b(a)||A.tN(v.typeUniverse,s).b(a)},
AU(a){return a!=null},
h9(a){if(a!=null)return a
throw A.av(A.bG(a,"Object"),new Error())},
B_(a){return!0},
zU(a){return a},
wv(a){return!1},
oz(a){return!0===a||!1===a},
bT(a){if(!0===a)return!0
if(!1===a)return!1
throw A.av(A.bG(a,"bool"),new Error())},
wc(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.av(A.bG(a,"bool?"),new Error())},
a3(a){if(typeof a=="number")return a
throw A.av(A.bG(a,"double"),new Error())},
wd(a){if(typeof a=="number")return a
if(a==null)return a
throw A.av(A.bG(a,"double?"),new Error())},
dM(a){return typeof a=="number"&&Math.floor(a)===a},
m(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.av(A.bG(a,"int"),new Error())},
u2(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.av(A.bG(a,"int?"),new Error())},
AT(a){return typeof a=="number"},
ap(a){if(typeof a=="number")return a
throw A.av(A.bG(a,"num"),new Error())},
iF(a){if(typeof a=="number")return a
if(a==null)return a
throw A.av(A.bG(a,"num?"),new Error())},
AY(a){return typeof a=="string"},
aq(a){if(typeof a=="string")return a
throw A.av(A.bG(a,"String"),new Error())},
en(a){if(typeof a=="string")return a
if(a==null)return a
throw A.av(A.bG(a,"String?"),new Error())},
d0(a){if(A.wt(a))return a
throw A.av(A.bG(a,"JSObject"),new Error())},
zT(a){if(a==null)return a
if(A.wt(a))return a
throw A.av(A.bG(a,"JSObject?"),new Error())},
wK(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.ba(a[q],b)
return s},
Bt(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.wK(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.ba(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
wn(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.ba(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.ba(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.ba(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.ba(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.ba(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
ba(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.ba(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.ba(a.x,b)+">"
if(l===8){p=A.BS(a.x)
o=a.y
return o.length>0?p+("<"+A.wK(o,b)+">"):p}if(l===10)return A.Bt(a,b)
if(l===11)return A.wn(a,b,null)
if(l===12)return A.wn(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
BS(a){var s=A.xx(a)
if(s!=null)return s
return"minified:"+a},
zL(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
zK(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.me(a,b,!1)
else if(typeof m=="number"){s=m
r=A.h5(a,5,"#")
q=A.mg(s)
for(p=0;p<s;++p)q[p]=r
o=A.h4(a,b,q)
n[b]=o
return o}else return m},
zJ(a,b){return A.w8(a.tR,b)},
zI(a,b){return A.w8(a.eT,b)},
me(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.w6(a,null,b,!1)
r.set(b,s)
return s},
h6(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.w6(a,b,c,!0)
q.set(c,r)
return r},
w7(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.u_(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
w6(a,b,c,d){return A.zt(A.zn(a,b,c,d))},
d_(a,b){b.a=A.AC
b.b=A.AD
return b},
h5(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bP(null,null)
s.w=b
s.as=c
r=A.d_(a,s)
a.eC.set(c,r)
return r},
w4(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.zG(a,b,r,c)
a.eC.set(r,s)
return s},
zG(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dP(b))if(!(b===t.P||b===t.E))if(s!==6)r=s===7&&A.eu(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bP(null,null)
q.w=6
q.x=b
q.as=c
return A.d_(a,q)},
w3(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.zE(a,b,r,c)
a.eC.set(r,s)
return s},
zE(a,b,c,d){var s,r
if(d){s=b.w
if(A.dP(b)||b===t.K)return b
else if(s===1)return A.h4(a,"db",[b])
else if(b===t.P||b===t.E)return t.gK}r=new A.bP(null,null)
r.w=7
r.x=b
r.as=c
return A.d_(a,r)},
zH(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bP(null,null)
s.w=13
s.x=b
s.as=q
r=A.d_(a,s)
a.eC.set(q,r)
return r},
h3(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
zD(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
h4(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.h3(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bP(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.d_(a,r)
a.eC.set(p,q)
return q},
u_(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.h3(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bP(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.d_(a,o)
a.eC.set(q,n)
return n},
w5(a,b,c){var s,r,q="+"+(b+"("+A.h3(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bP(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.d_(a,s)
a.eC.set(q,r)
return r},
w2(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.h3(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.h3(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.zD(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bP(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.d_(a,p)
a.eC.set(r,o)
return o},
u0(a,b,c,d){var s,r=b.as+("<"+A.h3(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.zF(a,b,c,r,d)
a.eC.set(r,s)
return s},
zF(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.mg(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.d1(a,b,r,0)
m=A.ep(a,c,r,0)
return A.u0(a,n,m,c!==m)}}l=new A.bP(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.d_(a,l)},
zn(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
zt(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.zp(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.vV(a,r,l,k,!1)
else if(q===46)r=A.vV(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dG(a.u,a.e,k.pop()))
break
case 94:k.push(A.zH(a.u,k.pop()))
break
case 35:k.push(A.h5(a.u,5,"#"))
break
case 64:k.push(A.h5(a.u,2,"@"))
break
case 126:k.push(A.h5(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.zr(a,k)
break
case 38:A.zq(a,k)
break
case 63:p=a.u
k.push(A.w4(p,A.dG(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.w3(p,A.dG(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.zo(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.vW(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.zu(a.u,a.e,o)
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
return A.dG(a.u,a.e,m)},
zp(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
vV(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.zL(s,o.x)[p]
if(n==null)A.q('No "'+p+'" in "'+A.z3(o)+'"')
d.push(A.h6(s,o,n))}else d.push(p)
return m},
zr(a,b){var s,r=a.u,q=A.vU(a,b),p=b.pop()
if(typeof p=="string")b.push(A.h4(r,p,q))
else{s=A.dG(r,a.e,p)
switch(s.w){case 11:b.push(A.u0(r,s,q,a.n))
break
default:b.push(A.u_(r,s,q))
break}}},
zo(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.vU(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dG(p,a.e,o)
q=new A.io()
q.a=s
q.b=n
q.c=m
b.push(A.w2(p,r,q))
return
case-4:b.push(A.w5(p,b.pop(),s))
return
default:throw A.f(A.ho("Unexpected state under `()`: "+A.N(o)))}},
zq(a,b){var s=b.pop()
if(0===s){b.push(A.h5(a.u,1,"0&"))
return}if(1===s){b.push(A.h5(a.u,4,"1&"))
return}throw A.f(A.ho("Unexpected extended operation "+A.N(s)))},
vU(a,b){var s=b.splice(a.p)
A.vW(a.u,a.e,s)
a.p=b.pop()
return s},
dG(a,b,c){if(typeof c=="string")return A.h4(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.zs(a,b,c)}else return c},
vW(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dG(a,b,c[s])},
zu(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dG(a,b,c[s])},
zs(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.ho("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.ho("Bad index "+c+" for "+b.B(0)))},
xb(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.aH(a,b,null,c,null)
r.set(c,s)}return s},
aH(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dP(d))return!0
s=b.w
if(s===4)return!0
if(A.dP(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.aH(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.E){if(q===7)return A.aH(a,b,c,d.x,e)
return d===p||d===t.E||q===6}if(d===t.K){if(s===7)return A.aH(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.aH(a,b.x,c,d,e))return!1
return A.aH(a,A.tN(a,b),c,d,e)}if(s===6)return A.aH(a,p,c,d,e)&&A.aH(a,b.x,c,d,e)
if(q===7){if(A.aH(a,b,c,d.x,e))return!0
return A.aH(a,b,c,A.tN(a,d),e)}if(q===6)return A.aH(a,b,c,p,e)||A.aH(a,b,c,d.x,e)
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
if(!A.aH(a,j,c,i,e)||!A.aH(a,i,e,j,c))return!1}return A.ws(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.ws(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.AP(a,b,c,d,e)}if(o&&q===10)return A.AW(a,b,c,d,e)
return!1},
ws(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.aH(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.aH(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.aH(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.aH(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.aH(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
AP(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.h6(a,b,r[o])
return A.wb(a,p,null,c,d.y,e)}return A.wb(a,b.y,null,c,d.y,e)},
wb(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.aH(a,b[s],d,e[s],f))return!1
return!0},
AW(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.aH(a,r[s],c,q[s],e))return!1
return!0},
eu(a){var s=a.w,r=!0
if(!(a===t.P||a===t.E))if(!A.dP(a))if(s!==6)r=s===7&&A.eu(a.x)
return r},
dP(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
w8(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
mg(a){return a>0?new Array(a):v.typeUniverse.sEA},
bP:function bP(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
io:function io(){this.c=this.b=this.a=null},
iB:function iB(a){this.a=a},
im:function im(){},
em:function em(a){this.a=a},
ze(){var s,r,q
if(self.scheduleImmediate!=null)return A.C3()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.es(new A.kW(s),1)).observe(r,{childList:true})
return new A.kV(s,r,q)}else if(self.setImmediate!=null)return A.C4()
return A.C5()},
zf(a){self.scheduleImmediate(A.es(new A.kX(t.M.a(a)),0))},
zg(a){self.setImmediate(A.es(new A.kY(t.M.a(a)),0))},
zh(a){A.vN(B.bA,t.M.a(a))},
vN(a,b){var s=B.b.a4(a.a,1000)
return A.zB(s<0?0:s,b)},
zB(a,b){var s=new A.mc()
s.hj(a,b)
return s},
Bd(a){return new A.ij(new A.aM($.ar,a.i("aM<0>")),a.i("ij<0>"))},
zY(a,b){a.$2(0,null)
b.b=!0
return b.a},
zV(a,b){A.zZ(a,b)},
zX(a,b){b.dU(a)},
zW(a,b){b.dV(A.aF(a),A.dO(a))},
zZ(a,b){var s,r,q=new A.mS(b),p=new A.mT(b)
if(a instanceof A.aM)a.fa(q,p,t.z)
else{s=t.z
if(a instanceof A.aM)a.fV(q,p,s)
else{r=new A.aM($.ar,t.j_)
r.a=8
r.c=a
r.fa(q,p,s)}}},
C_(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.ar
return r.eY(r,t.l_.a(new A.qf(s)),t.o,t.S,t.z)},
w1(a,b,c){return 0},
j0(a){var s
if(t.W.b(a)){s=a.gbZ()
if(s!=null)return s}return B.aa},
AF(a,b){var s=$.ar
if(s===B.H)return null
s.hO(s,a,b)
return null},
AG(a,b){if($.ar!==B.H)A.AF(a,b)
if(b==null)if(t.W.b(a)){b=a.gbZ()
if(b==null){A.vE(a,B.aa)
b=B.aa}}else b=B.aa
else if(t.W.b(a))A.vE(a,b)
return new A.bz(a,b)},
tT(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.j_;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.z7()
b.df(new A.bz(new A.bL(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.eV(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.cz()
b.cr(n.a)
A.eg(b,p)
return}b.a^=2
o=b.b
o.c7(o,new A.l6(n,b))},
eg(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.A,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.du(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.eg(e.a,d)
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
if((d&15)===8)new A.la(q,e,n).$0()
else if(o){if((d&1)!==0)new A.l9(q,j).$0()}else if((d&2)!==0)new A.l8(e,q).$0()
if(h!=null)$.ar=h
d=q.c
if(d instanceof A.aM){p=q.a.$ti
p=p.i("db<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.cA(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.tT(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.cA(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
Bv(a,b){var s=t.ng
if(s.b(a))return b.eY(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.f_(b,s.a(a),t.z,t.K)
throw A.f(A.d8(a,"onError",u.c))},
Bh(){var s,r
for(s=$.eo;s!=null;s=$.eo){$.hc=null
r=s.b
$.eo=r
if(r==null)$.hb=null
s.a.$0()}},
BK(){$.u8=!0
try{A.Bh()}finally{$.hc=null
$.u8=!1
if($.eo!=null)$.uC().$1(A.wW())}},
wM(a){var s=new A.ik(a),r=$.hb
if(r==null){$.eo=$.hb=s
if(!$.u8)$.uC().$1(A.wW())}else $.hb=r.b=s},
BC(a){var s,r,q,p=$.eo
if(p==null){A.wM(a)
$.hc=$.hb
return}s=new A.ik(a)
r=$.hc
if(r==null){s.b=p
$.eo=$.hc=s}else{q=r.b
s.b=q
$.hc=r.b=s
if(q==null)$.hb=s}},
Dq(a,b){A.er(a,"stream",t.K)
return new A.iw(b.i("iw<0>"))},
za(a,b){var s=$.ar
if(s===B.H)return s.ez(s,a,t.M.a(b))
return s.ez(s,a,t.M.a(s.iJ(b)))},
Bz(a,b){A.BC(new A.pm(a,b))},
BA(a,b){if(B.H!==a)b=a.ft(b,t.o)
A.wM(b)},
kW:function kW(a){this.a=a},
kV:function kV(a,b,c){this.a=a
this.b=b
this.c=c},
kX:function kX(a){this.a=a},
kY:function kY(a){this.a=a},
mc:function mc(){this.b=null},
md:function md(a,b){this.a=a
this.b=b},
ij:function ij(a,b){this.a=a
this.b=!1
this.$ti=b},
mS:function mS(a){this.a=a},
mT:function mT(a){this.a=a},
qf:function qf(a){this.a=a},
cw:function cw(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
c5:function c5(a,b){this.a=a
this.$ti=b},
bz:function bz(a,b){this.a=a
this.b=b},
il:function il(){},
fv:function fv(a,b){this.a=a
this.$ti=b},
dD:function dD(a,b,c,d,e){var _=this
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
l3:function l3(a,b){this.a=a
this.b=b},
l7:function l7(a,b){this.a=a
this.b=b},
l6:function l6(a,b){this.a=a
this.b=b},
l5:function l5(a,b){this.a=a
this.b=b},
l4:function l4(a,b){this.a=a
this.b=b},
la:function la(a,b,c){this.a=a
this.b=b
this.c=c},
lb:function lb(a,b){this.a=a
this.b=b},
lc:function lc(a){this.a=a},
l9:function l9(a,b){this.a=a
this.b=b},
l8:function l8(a,b){this.a=a
this.b=b},
ik:function ik(a){this.a=a
this.b=null},
iw:function iw(a){this.$ti=a},
kF:function kF(){},
kH:function kH(a,b,c){this.a=a
this.b=b
this.c=c},
kG:function kG(a,b){this.a=a
this.b=b},
pm:function pm(a,b){this.a=a
this.b=b},
tU(a,b){var s=a[b]
return s===a?null:s},
tW(a,b,c){if(c==null)a[b]=a
else a[b]=c},
tV(){var s=Object.create(null)
A.tW(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
e4(a,b){return new A.bB(a.i("@<0>").N(b).i("bB<1,2>"))},
ai(a,b,c){return b.i("@<0>").N(c).i("tH<1,2>").a(A.x3(a,new A.bB(b.i("@<0>").N(c).i("bB<1,2>"))))},
x(a,b){return new A.bB(a.i("@<0>").N(b).i("bB<1,2>"))},
vc(a){return new A.bF(a.i("bF<0>"))},
a_(a){return new A.bF(a.i("bF<0>"))},
vd(a,b){return b.i("vb<0>").a(A.Cm(a,new A.bF(b.i("bF<0>"))))},
tY(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aE(a,b,c){var s=new A.cr(a,b,c.i("cr<0>"))
s.c=a.e
return s},
v6(a,b){var s=J.t(a.a)
if(new A.bv(s,a.b,a.$ti.i("bv<1>")).l())return s.gn()
return null},
jp(a,b){if(a.length===0)return null
return B.a.gI(a)},
yz(a,b,c){var s
A.aG(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
bM(a,b,c){var s=A.e4(b,c)
s.C(0,a)
return s},
f5(a,b){var s,r,q=A.vc(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.w)(a),++r)q.p(0,b.a(a[r]))
return q},
b0(a,b){var s=A.vc(b)
s.C(0,a)
return s},
yH(a,b){var s=t.bP
return J.uP(s.a(a),s.a(b))},
tI(a){var s,r
if(A.ut(a))return"{...}"
s=new A.bd("")
try{r={}
B.a.p($.bx,a)
s.a+="{"
r.a=!0
a.a2(0,new A.jA(r,s))
s.a+="}"}finally{if(0>=$.bx.length)return A.a($.bx,-1)
$.bx.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
yK(a,b,c){var s,r,q,p,o,n=b.a,m=new A.a0(n,n.r,n.e,b.$ti.i("a0<1>"))
n=A.D(c)
s=new J.d9(c,c.length,n.i("d9<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.f(A.b3("Iterables do not have same length.",null))},
eh:function eh(){},
lk:function lk(a){this.a=a},
lj:function lj(a){this.a=a},
ei:function ei(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
dE:function dE(a,b){this.a=a
this.$ti=b},
fz:function fz(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bF:function bF(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ip:function ip(a){this.a=a
this.c=this.b=null},
cr:function cr(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
H:function H(){},
T:function T(){},
jy:function jy(a){this.a=a},
jz:function jz(a){this.a=a},
jA:function jA(a,b){this.a=a
this.b=b},
fA:function fA(a,b){this.a=a
this.$ti=b},
fB:function fB(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cj:function cj(){},
h0:function h0(){},
iD:function iD(){},
iC:function iC(){},
hp:function hp(){},
eB:function eB(){},
aA:function aA(){},
hw:function hw(){},
jh:function jh(){},
hC:function hC(){},
hU:function hU(){},
hW:function hW(){},
hV:function hV(a){this.a=a},
ih:function ih(){},
mf:function mf(a){this.b=0
this.c=a},
by(a,b){var s=A.eb(a,b)
if(s!=null)return s
throw A.f(A.jf(a,null,null))},
Ch(a){var s=A.fk(a)
if(s!=null)return s
throw A.f(A.jf("Invalid double",a,null))},
yu(a,b){a=A.av(a,new Error())
if(a==null)a=A.h9(a)
a.stack=b.B(0)
throw a},
b5(a,b,c,d){var s,r=c?J.jr(a,d):J.v7(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
yI(a,b,c){var s,r,q=A.b([],c.i("z<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.w)(a),++r)B.a.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
yJ(a,b,c){var s
if(b)s=A.r(a,c)
else{s=A.r(a,c)
s.$flags=1
s=s}return s},
r(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("z<0>"))
s=A.b([],b.i("z<0>"))
for(r=J.t(a);r.l();)B.a.p(s,r.gn())
return s},
bQ(a,b,c){var s,r,q,p,o
A.aG(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.f(A.an(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.vD(b>0||c<o?p.slice(b,c):p)}if(t.hp.b(a))return A.z9(a,b,c)
if(r)a=J.ye(a,c)
if(b>0)a=J.dS(a,b)
s=A.r(a,t.S)
return A.vD(s)},
z9(a,b,c){var s=a.length
if(b>=s)return""
return A.yZ(a,b,c==null||c>s?s:c)},
ae(a,b,c,d){return new A.df(a,A.v9(a,!1,b,d,c,""))},
z2(a){return A.uA(A.aq(a))},
tO(a,b,c){var s=J.t(b)
if(!s.l())return a
if(c.length===0){do a+=A.N(s.gn())
while(s.l())}else{a+=A.N(s.gn())
while(s.l())a=a+c+A.N(s.gn())}return a},
z7(){return A.dO(new Error())},
v0(a,b){var s="microsecond"
if(b>999)throw A.f(A.an(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.f(A.an(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.f(A.d8(b,s,"Time including microseconds is outside valid range"))
return a},
yq(a,b,c,d,e,f){var s=A.vF(a,b,c,d,e,f,0,0,!1)
return new A.bm(s==null?new A.hv(a,b,c,d,e,f,0,0).$0():s,0,!1)},
yr(a,b,c,d,e,f){var s=A.vF(a,b,c,d,e,f,0,0,!0)
return new A.bm(s==null?new A.hv(a,b,c,d,e,f,0,0).$0():s,0,!0)},
v_(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
ys(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
j9(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
c8(a){if(a>=10)return""+a
return"0"+a},
jc(a){if(typeof a=="number"||A.oz(a)||a==null)return J.cE(a)
if(typeof a=="string")return JSON.stringify(a)
return A.vC(a)},
yv(a,b){A.er(a,"error",t.K)
A.er(b,"stackTrace",t.l)
A.yu(a,b)},
ho(a){return new A.hn(a)},
b3(a,b){return new A.bL(!1,null,b,a)},
d8(a,b,c){return new A.bL(!0,a,b,c)},
dU(a,b,c){return a},
z0(a){var s=null
return new A.ci(s,s,!1,s,s,a)},
jV(a,b){return new A.ci(null,null,!0,a,b,"Value not in range")},
an(a,b,c,d,e){return new A.ci(b,c,!0,a,d,"Invalid value")},
vI(a,b,c,d){if(a<b||a>c)throw A.f(A.an(a,b,c,d,null))
return a},
bc(a,b,c){if(0>a||a>c)throw A.f(A.an(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.an(b,a,c,"end",null))
return b}return c},
aG(a,b){if(a<0)throw A.f(A.an(a,0,null,b,null))
return a},
hL(a,b,c,d,e){return new A.hK(b,!0,a,e,"Index out of range")},
aL(a){return new A.ft(a)},
vP(a){return new A.id(a)},
M(a){return new A.dy(a)},
ac(a){return new A.ht(a)},
jf(a,b,c){return new A.cc(a,b,c)},
cM(a,b){if(a<=0)return new A.ca(b.i("ca<0>"))
if(!b.i("0(c)").b(A.wY()))throw A.f(A.b3("Generator must be supplied or element type must allow integers","generator"))
return new A.fy(a,A.wY(),b.i("fy<0>"))},
yA(a,b,c){var s,r
if(A.ut(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.p($.bx,a)
try{A.B1(a,s)}finally{if(0>=$.bx.length)return A.a($.bx,-1)
$.bx.pop()}r=A.tO(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
tE(a,b,c){var s,r
if(A.ut(a))return b+"..."+c
s=new A.bd(b)
B.a.p($.bx,a)
try{r=s
r.a=A.tO(r.a,a,", ")}finally{if(0>=$.bx.length)return A.a($.bx,-1)
$.bx.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
zi(a){return A.m(a)},
B1(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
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
ve(a,b,c,d,e){return new A.bY(a,b.i("@<0>").N(c).N(d).N(e).i("bY<1,2,3,4>"))},
hZ(a,b,c,d){var s
if(B.B===c){s=J.bk(a)
b=J.bk(b)
return A.k2(A.cl(A.cl($.iS(),s),b))}if(B.B===d){s=J.bk(a)
b=J.bk(b)
c=J.bk(c)
return A.k2(A.cl(A.cl(A.cl($.iS(),s),b),c))}s=J.bk(a)
b=J.bk(b)
c=J.bk(c)
d=J.bk(d)
d=A.k2(A.cl(A.cl(A.cl(A.cl($.iS(),s),b),c),d))
return d},
K(a){var s,r,q=$.iS()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.w)(a),++r)q=A.cl(q,J.bk(a[r]))
return A.k2(q)},
wf(a,b){return 65536+((a&1023)<<10)+(b&1023)},
hv:function hv(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
bm:function bm(a,b,c){this.a=a
this.b=b
this.c=c},
cH:function cH(a){this.a=a},
l1:function l1(){},
ah:function ah(){},
hn:function hn(a){this.a=a},
cm:function cm(){},
bL:function bL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ci:function ci(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
hK:function hK(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ft:function ft(a){this.a=a},
id:function id(a){this.a=a},
dy:function dy(a){this.a=a},
ht:function ht(a){this.a=a},
i_:function i_(){},
fq:function fq(){},
l2:function l2(a){this.a=a},
cc:function cc(a,b,c){this.a=a
this.b=b
this.c=c},
e:function e(){},
fy:function fy(a,b,c){this.a=a
this.b=b
this.$ti=c},
a4:function a4(a,b,c){this.a=a
this.b=b
this.$ti=c},
aC:function aC(){},
p:function p(){},
iz:function iz(){},
k1:function k1(){this.b=this.a=0},
cV:function cV(a){this.a=a},
fm:function fm(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bd:function bd(a){this.a=a},
jD:function jD(a){this.a=a},
A1(a,b,c){t.Z.a(a)
if(A.m(c)>=1)return a.$1(b)
return a.$0()},
A2(a,b,c,d,e){t.Z.a(a)
A.m(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
A3(a,b,c,d,e,f){t.Z.a(a)
A.m(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
wE(a){return a==null||A.oz(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.p3.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
uu(a){if(A.wE(a))return a
return new A.ry(new A.ei(t.mp)).$1(a)},
xt(a,b){var s=new A.aM($.ar,b.i("aM<0>")),r=new A.fv(s,b.i("fv<0>"))
a.then(A.es(new A.rM(r,b),1),A.es(new A.rN(r),1))
return s},
wD(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
x_(a){if(A.wD(a))return a
return new A.qz(new A.ei(t.mp)).$1(a)},
ry:function ry(a){this.a=a},
rM:function rM(a,b){this.a=a
this.b=b},
rN:function rN(a){this.a=a},
qz:function qz(a){this.a=a},
xi(a,b,c){A.uj(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
xh(a,b,c){A.uj(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
ln:function ln(a){this.a=a},
yi(a,b,c){return J.uK(a,b,c)},
a2(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bc(b,c,B.b.da(a.byteLength,s))
return J.bK(B.e.gK(a),a.byteOffset+b*s,(c-b)*s)},
zb(a,b,c){return J.ts(a,b,c)},
hx:function hx(){},
tD(a,b){var s=new A.ji()
s.hc(a,b)
return s},
ji:function ji(){this.a=$
this.b=0
this.c=2147483647},
kC:function kC(){},
Dd(a){return B.eB},
mx:function mx(a){this.a=a},
my:function my(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kE:function kE(){},
mz:function mz(a){this.a=a},
yt(a,b,c,d,e,f){var s=A.tX(),r=A.tX(),q=A.tX(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.ja(a,e,s,r,q,p,o,n)
s.i1(d,b,c,f)
s.hJ(B.a7)
return s},
v1(a,b,c,d){var s,r=b*2,q=a.length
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
tX(){return new A.lm()},
zk(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.zl(n,m)
a.$flags&2&&A.l(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
zl(a,b){var s,r=0
do{s=A.bi(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.bi(r,1)},
vT(a){var s,r
if(a<256){s=$.uD()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.uD()
r=256+A.bi(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
tZ(a,b,c,d,e){return new A.mb(a,b,c,d,e)},
bi(a,b){if(a>=0)return B.b.bY(a,b)
else return B.b.bY(a,b)+B.b.bF(2,(~b>>>0)+65536&65535)},
ef:function ef(a,b){this.a=a
this.b=b},
ja:function ja(a,b,c,d,e,f,g,h){var _=this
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
_.aM=_.aL=_.cb=_.cK=_.bP=_.b4=_.cJ=_.y2=_.y1=_.xr=$},
bE:function bE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lm:function lm(){this.c=this.b=this.a=$},
mb:function mb(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jk:function jk(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
kB:function kB(){},
kD:function kD(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
Cf(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b<0)throw A.f(A.d8(b,"maxOutputSize","is negative"))
s=new A.hX(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.f(A.tz(p+b+" bytes allowed"))
throw q}if(s.e)throw A.f(A.tz(p+b+" bytes allowed"))
return r},
hX:function hX(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
j_(a){return new A.dT(a,null,null)},
tz(a){return new A.ex(a,null,null)},
dT:function dT(a,b,c){this.a=a
this.b=b
this.c=c},
hm:function hm(){},
ex:function ex(a,b,c){this.a=a
this.b=b
this.c=c},
ez:function ez(a,b){this.a=a
this.b=b},
Cv(a,b,c,d){var s,r,q,p=!1,o=new A.l0($.u1)
$.u1=o
try{if(d.$0())return!0
if(p){r=A.j_("Invalid "+a+" data")
throw A.f(r)}return!1}catch(q){s=A.aF(q)
r=s
if(!(r instanceof A.dT||r instanceof A.hm||r instanceof A.cc||t.b0.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.ex
if(r)throw q
if(s instanceof A.hm)return!1
if(s instanceof A.dT){if(p)throw q
return!1}if(p){r=A.j_("Invalid "+a+" data: "+A.N(s))
throw A.f(r)}return!1}finally{$.u1=o.a}},
l0:function l0(a){this.a=a},
jl(a,b,c,d){var s,r,q,p,o=new A.hM(b)
if(d==null)d=0
A.aG(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.P(a))
p=J.bK(B.e.gK(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
hM:function hM(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
hN:function hN(){},
jJ(a,b){var s=b==null?32768:b
return new A.cT(new Uint8Array(s),a)},
cT:function cT(a,b){this.b=0
this.c=a
this.a=b},
dj:function dj(){},
Ay(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.bQ(l,0,null)},
bn:function bn(a){this.a=a},
eP:function eP(){this.a=null},
dc:function dc(){},
hB:function hB(){},
iq:function iq(){},
is:function is(){},
ir:function ir(a,b,c,d,e,f,g,h){var _=this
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
it:function it(){},
iu:function iu(){},
iv:function iv(){},
i8:function i8(a,b,c,d,e,f,g,h,i){var _=this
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
i9:function i9(a,b,c,d,e,f,g,h,i){var _=this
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
bZ:function bZ(a,b){this.a=a
this.b=b},
eC:function eC(a){this.a=a},
eD:function eD(a){this.a=a},
eE:function eE(a){this.a=a},
eF:function eF(a){this.a=a},
eG:function eG(a){this.a=a},
eH:function eH(a){this.a=a},
eI:function eI(a,b){this.a=a
this.b=b},
eJ:function eJ(a){this.a=a},
eK:function eK(a,b){this.a=a
this.b=b},
eL:function eL(a){this.a=a},
eM:function eM(a,b){this.a=a
this.b=b},
eN:function eN(a){this.a=a},
eO:function eO(a){this.a=a},
hu:function hu(a){this.a=a},
et(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cO.h(0,c)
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
hy:function hy(a){this.b=null
this.a=a},
o(a,b,c){return new A.hz(a,b)},
hz:function hz(a,b){this.a=a
this.b=b},
ce:function ce(a){this.a=a},
cJ:function cJ(a,b){this.a=a
this.b=b},
v3(a){var s=new Uint32Array(1)
s[0]=a
return new A.cK(s)},
cL:function cL(a,b){this.a=a
this.b=b},
e0:function e0(){},
cK:function cK(a){this.a=a},
jb:function jb(){},
yF(a,b){return a>0?a:a+B.b.a3(1,b)-1},
hS:function hS(a,b){this.a=a
this.b=b},
jt:function jt(a,b,c,d,e,f,g){var _=this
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
ll:function ll(a,b){this.a=a
this.b=b},
jg:function jg(a,b){this.a=a
this.b=b},
eW:function eW(){var _=this
_.e=_.c=_.a=null
_.x=$},
b_:function b_(){},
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
hH:function hH(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hI:function hI(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eX:function eX(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eY:function eY(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
eZ:function eZ(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
hJ:function hJ(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f_:function f_(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
f0:function f0(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
vi(a){return new A.dl(-1,0,-a.c,a)},
dl:function dl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vj(a){return new A.dm(-1,0,-a.c,a)},
dm:function dm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vk(a){return new A.dn(-1,0,-a.c,a)},
dn:function dn(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vl(a){return new A.dp(-1,0,-a.c,a)},
dp:function dp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vm(a){return new A.dq(-1,0,-a.c,a)},
dq:function dq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vn(a){return new A.dr(-1,0,-a.c,a)},
dr:function dr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vo(a){return new A.ds(-1,0,0,-1,0,a)},
ds:function ds(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
vp(a){return new A.dt(-1,0,-a.c,a)},
dt:function dt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vq(a){return new A.du(-1,0,0,-2,0,a)},
du:function du(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
vr(a){return new A.dv(-1,0,-a.c,a)},
dv:function dv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vs(a){return new A.dw(-1,0,0,-(a.c<<2>>>0),a)},
dw:function dw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
vt(a){return new A.dx(-1,0,-a.c,a)},
dx:function dx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ea:function ea(){},
v4(a){return new A.jj(a)},
jj:function jj(a){this.a=a},
vh(a){return new A.jI(a,new Uint8Array(8192))},
jI:function jI(a,b){this.a=0
this.b=a
this.c=b},
U:function U(a,b){this.a=a
this.b=b},
cF(a,b){var s,r,q,p,o=a.length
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
iX(a,b,c){var s,r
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
ty(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.f(A.d8(l,"key length",null))
s=new A.iW()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.cF(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.b.ah(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.co()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.b.ah(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
uU(a){return(a<<1^B.b.E(a,7)*283)&255},
yf(a,b){return(B.b.bG(a,b)|B.b.a3(a,32-b))>>>0},
ew:function ew(a){this.a=a},
iZ:function iZ(a){this.a=a},
iW:function iW(){},
iY:function iY(){},
yo(a){var s=B.b.E(a,16),r=B.b.E(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.au(s)<<16|B.c.au(r*0.3)<<8|B.c.au(q*0.3))>>>0},
j3(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.aE((B.b.E(a,B.ci[s])&255)/255,3))
return B.a.ap(r," ")},
hs:function hs(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
j7:function j7(){},
j6:function j6(){},
j4:function j4(a){this.a=a},
j5:function j5(a){this.a=a},
CP(a,b){return A.aj(A.ay(a,b),new A.rP(a),t.fS)},
C6(a,b,c,d,e){return A.aj(A.ay(a,b),new A.qj(c,e,d),t.p)},
wG(a){var s,r,q,p,o,n,m,l,k=A.b([],t.kN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.eb(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.dM(n)
if(m){o=n==null?A.m(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.dM(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.v(o,l==null?A.m(l):l)
break A}k=A.q(B.ab)}return k},
iJ(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.E(r,0))return!1
try{d.$1(new A.bS(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(r)],s),t.n)}return!0},
Br(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.cA
s=A.aU(a,b)
r=t.G
q=A.x(h,r)
p=A.x(h,h)
for(o=0;o<g;++o)A.iJ(a,b,o,new A.p7(p,o,q,c,s))
for(n=q.$ti,m=new A.aJ(q,n.i("aJ<1,2>")).gq(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.vd([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.v(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.r(new A.aB(q,n.i("aB<2>")),r)
return h},
A6(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.tS()
a.a0(b,new A.n0(r,a.a,s),t.P)
if(B.a.J(r.c,new A.n1())){r=s.b
if(r===s)A.q(new A.cO("Local '' has not been initialized."))
A.Ah(a,b,r)}},
Bw(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.a_(m))
for(s=0;s<l;++s)A.iJ(a,b,s,new A.ph(k,s))
r=A.b0(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].J(0,r.gaV(r)))r.p(0,s)}}while(r.a>q)
k=A.r(r,A.h(r).c)
B.a.a1(k,new A.pi())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.w)(k),++p){o=k[p]
A.iJ(a,b,o,new A.pj())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.f(B.bH)}},
zM(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.aq(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.A(A.ap(c4))
q=A.ub(c8.h(0,"rect"))
c4=t.b
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.t(a2.a(a1))
while(a1.l())a0.push(A.ub(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.t(a2.a(a0))
while(a0.l()){a3=A.ub(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.ap(c4)
a4=A.iF(c8.h(0,"changedAt"))
m=A.wT(a4==null?new A.bm(Date.now(),0,!1):new A.bm(A.v0(B.c.A(a4),0),0,!1))
switch(s){case"note":c4=A.wr(q)
break
case"drawing":if(J.a9(o)!==0){c4=n
if(typeof c4!=="number")return c4.an()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.a9(p)!==0&&J.hj(p,A.C9())
break}if(!c4)throw A.f(B.bR)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.ay.ga8().j0(0,new A.mE(s),new A.mF())],c4),a0)
if(J.E(l,0))throw A.f(B.y)
try{k=new A.bS(c5,c6,l)
if(J.E(s,"note")){a1=J.Z(q,0)
a2=J.Z(q,1)
a3=c7.bl(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.hs(new A.bO(a5,a6,a5,a6,0),new A.bd(""),B.bf)}else a7=new A.hs(c7,new A.bd(""),B.bf)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.iT(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.iU(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.w)(h),++a8){i=h[a8]
if(A.ch(c5,J.bJ(B.C.gK(new Float32Array(A.P(A.wQ(c7,i))))),new A.mG(c5,l,i),a0)===0)A.q(B.y)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.m(l),0,0,A.a3(n)],c4),a0)===0)A.q(B.y)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.E(s,c3)){a1=J.E(s,"underline")?0.92:0.56
j.iS(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.w)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.a9(c)===4
if(b0){g=J.Z(c,0)
f=J.Z(c,1)
e=J.Z(c,2)
d=J.Z(c,3)}if(!b0){h=A.M("Pattern matching error")
throw A.f(h)}b0=j
b0.cU(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.O()
if(typeof b2!=="number")return A.B(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.O()
if(typeof b4!=="number")return A.B(b4)
b0.cU(b1+b2,b3+b4)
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
if(A.ch(c5,J.bJ(B.C.gK(new Float32Array(A.P(A.wQ(c7,b))))),new A.mH(c5,l),a0)===0)A.q(B.y)}}h=r
if(typeof h!=="number")return h.bY()
h=B.c.E(h,16)
a1=r
if(typeof a1!=="number")return a1.bY()
a1=B.c.E(a1,8)
a2=r
if(typeof a2!=="number")return a2.jK()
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
if(A.i2(c5,A.b([a1,a2,a9,h],t.u),new A.mI(c5,l),a0)===0)A.q(B.y)
h=c8.h(0,"text")
h.toString
A.aq(h)
a1=A.ae("\\r\\n|\\n",!0,!1,!1)
h=A.bj(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ai(["Contents",h,"T",A.aq(a1),"CreationDate",m,"M",m],a2,a2)
J.uS(a,new A.mJ(k))
if(!J.E(s,c3))if(A.tK(c5,A.N(j),new A.mK(c5,l),a0)===0)A.q(B.y)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.m(l)],c4),t.n)}},
ub(a){var s,r,q=A.b([],t.u)
a.toString
s=J.t(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.ap(r)
q.push(isFinite(r)?r:A.q(B.bQ))}return q},
wr(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,2)>0&&s.h(a,3)>0},
wQ(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.u(b),r=0;r<s.gk(b);r+=2){q=a.bl(s.h(b,r),s.h(b,r+1))
B.a.C(o,A.b([q.a,q.b],p))}return o},
Ah(a,b,c){var s=t.S,r=A.x(s,s)
s=new A.nM(a,b,a.a)
s.$1(new A.nK(c,r))
A.hd(a,b,!1)
s.$1(new A.nL(r,c))},
wT(a){var s=B.h.bb(a.jI().jH(),0,19),r=A.ae("[-T:]",!0,!1,!1)
return"D:"+A.bj(s,r,"")+"+00'00'"},
wJ(a){var s,r,q,p,o,n,m,l,k,j=A.ae("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?",!0,!1,!1).cM(a)
if(j==null)return null
s=new A.p6(j)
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
if(k)return A.yq(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.a6()
s=s.$2(10,0)
if(typeof s!=="number")return A.B(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.yr(r,q,p,o,n-(k*60+s)*l,m).a},
rP:function rP(a){this.a=a},
rO:function rO(a,b){this.a=a
this.b=b},
qj:function qj(a,b,c){this.a=a
this.b=b
this.c=c},
qk:function qk(a,b){this.a=a
this.b=b},
qi:function qi(a){this.a=a},
cY:function cY(a,b,c){this.a=a
this.b=b
this.c=c},
bS:function bS(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
kI:function kI(a){this.a=a},
kU:function kU(a){this.a=a},
kT:function kT(a,b){this.a=a
this.b=b},
kO:function kO(a,b){this.a=a
this.b=b},
kN:function kN(a,b){this.a=a
this.b=b},
kL:function kL(a){this.a=a},
kK:function kK(a){this.a=a},
kM:function kM(a){this.a=a},
kJ:function kJ(a,b,c){this.a=a
this.b=b
this.c=c},
kQ:function kQ(a,b){this.a=a
this.b=b},
kR:function kR(a,b,c){this.a=a
this.b=b
this.c=c},
kP:function kP(a){this.a=a},
kS:function kS(a){this.a=a},
p7:function p7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
n0:function n0(a,b,c){this.a=a
this.b=b
this.c=c},
mW:function mW(a,b){this.a=a
this.b=b},
n1:function n1(){},
ph:function ph(a,b){this.a=a
this.b=b},
pi:function pi(){},
pj:function pj(){},
mE:function mE(a){this.a=a},
mF:function mF(){},
mG:function mG(a,b,c){this.a=a
this.b=b
this.c=c},
mH:function mH(a,b){this.a=a
this.b=b},
mI:function mI(a,b){this.a=a
this.b=b},
mJ:function mJ(a){this.a=a},
mK:function mK(a,b){this.a=a
this.b=b},
nM:function nM(a,b,c){this.a=a
this.b=b
this.c=c},
nO:function nO(a,b){this.a=a
this.b=b},
nN:function nN(a,b){this.a=a
this.b=b},
nK:function nK(a,b){this.a=a
this.b=b},
nL:function nL(a,b){this.a=a
this.b=b},
p6:function p6(a){this.a=a},
Cn(a){var s,r,q,p,o,n,m=new A.k1()
$.uB()
s=$.tM.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.giV()<2e5))break
if(!a.cP(n))s.push(n);++n}return s},
AM(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.iL(a,"xref",s)))q=116===r&&A.iL(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.iL(a,"endobj",s))return!0}return!1},
Aw(a){var s,r,q,p=new A.o8(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
o8:function o8(a){this.a=a},
C2(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.f(B.c1)
s=A.w_(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.w)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.Z(s,q)
h=A.m(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.q(A.eS("There is no page "+(h+1)+"."))
n=i
m=d&&J.E(q,0)
if(!m){h=n
h=A.iG(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.f(B.aQ)}r=d?A.Bs(s,c):A.u3(s,c)
return r}finally{s.bu()}},
Cc(a,b){var s,r,q,p,o,n,m,l=A.w_(a,A.b([b],t.gy))
try{s=J.Z(l,0)
if(!A.wU(s))throw A.f(B.aQ)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.ba()
if(!(n<m))break
J.aV(r,new A.e7(0,q,0))
n=q
if(typeof n!=="number")return n.O()
q=n+1}r=A.u3(l,r)
return r}finally{l.bu()}},
w_(a,b){return new A.m6(a,b,A.x(t.S,t.nP),A.b([],t.e1),A.x(t.m,t.r))},
wg(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.m,a2=A.x(a1,t.mV),a3=t.S,a4=A.x(a1,a3)
for(a1=J.t(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.v(q,a4.fY(new A.v(q,p),new A.nt(),new A.nu()))
n=a2.h(0,o)
if(n==null){n=A.x(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aJ(a2,a2.$ti.i("aJ<1,2>")).gq(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
for(n=k.ga8(),n=n.gq(n);n.l();)a5.d2(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.Ag(j,l.a.ga8()):B.T
g=new A.nx(l,a5,j,a8,m)
f=A.a_(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.w)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.nA()
a=new A.nB(new A.nw(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.ga8())
continue}a0=A.b([],a1)
b.$2(l.a.ga8(),new A.nv(j,a0,g))
a.$1(a0)}return m},
BW(a,b,c,d,e){var s=a.a,r=new A.q7(s)
r.$1$3(b,c,new A.q6(c,e,s,r,b,a,d),t.o)},
BZ(a,b){return A.aj(A.e6(a.a),new A.qb(a,b),t.L)},
wh(a){var s,r,q,p,o=a.az()
for(s=0,r=0;r<2;++r){q=B.cF[r]
for(p=A.hf(o,q,0);p>=0;p=A.hf(o,q,p+1))++s}return s},
ha(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.jO(q,b,new A.ob(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.a9(b))throw A.f(B.aR)
for(p=A.a1(b,0,n),o=J.t(p.a),n=p.b,p=new A.A(o,n,A.h(p).i("A<1>"));p.l();){s=p.c
s=s>=0?new A.v(n+s,o.gn()):A.q(A.J())
A.By(a,s.b,c,l+s.a)}},
By(a,b,c,d){return c.a0(d,new A.pl(c,a,b),t.o)},
Ag(a,b){var s,r,q,p=A.a_(t.S)
for(s=b.gq(b),r=t.P;s.l();){q=s.gn()
a.a0(q,new A.nH(a,p,q),r)}return p},
wm(a,b,c,d){return a.a0(b,new A.nZ(a,c,d),t.o)},
Bs(a,b){return A.aj(A.ay(a.a,B.a.gD(a.b)),new A.pe(a,b),t.p)},
wH(a,b){var s,r,q,p,o,n,m=a.a,l=A.Ba(b),k=A.f5(b,A.D(b).c).bw(l),j=A.r(k,A.h(k).c)
B.a.aY(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.w)(j),++q){p=j[q]
o=B.a.af(b,p)
B.a.jy(b,o)
n=p===0?0:B.a.af(b,p-1)+1
B.a.e_(b,n,p)
if(o===n)continue
if(A.ch(m,J.bJ(B.a6.gK(new Int32Array(A.P(A.b([o],s))))),new A.p1(m,a,n),r)===0)throw A.f(B.bF)}return A.f5(j,A.D(j).c)},
Ba(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.b5(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.b.a4(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.a.m(h,s,k[r])}if(o===k.length)B.a.p(k,s)
else B.a.m(k,o,s)}l=A.a_(i)
s=k.length===0?-1:B.a.gI(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.p(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
u3(a,b){return A.aj(A.e6(a.a),new A.nQ(a,b),t.p)},
e7:function e7(a,b,c){this.a=a
this.b=b
this.c=c},
m6:function m6(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
m7:function m7(a){this.a=a},
nt:function nt(){},
nu:function nu(){},
nw:function nw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nC:function nC(a){this.a=a},
nx:function nx(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ny:function ny(a,b){this.a=a
this.b=b},
nz:function nz(a){this.a=a},
nA:function nA(){},
nB:function nB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nv:function nv(a,b,c){this.a=a
this.b=b
this.c=c},
ns:function ns(a){this.a=a},
q7:function q7(a){this.a=a},
q8:function q8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
q6:function q6(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
q3:function q3(a){this.a=a},
q4:function q4(a,b,c){this.a=a
this.b=b
this.c=c},
q2:function q2(){},
q5:function q5(a,b,c){this.a=a
this.b=b
this.c=c},
qb:function qb(a,b){this.a=a
this.b=b},
qa:function qa(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ob:function ob(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
pl:function pl(a,b,c){this.a=a
this.b=b
this.c=c},
pk:function pk(a){this.a=a},
nH:function nH(a,b,c){this.a=a
this.b=b
this.c=c},
nZ:function nZ(a,b,c){this.a=a
this.b=b
this.c=c},
nY:function nY(a,b,c){this.a=a
this.b=b
this.c=c},
pe:function pe(a,b){this.a=a
this.b=b},
pc:function pc(){},
pd:function pd(a){this.a=a},
pb:function pb(){},
p1:function p1(a,b,c){this.a=a
this.b=b
this.c=c},
nQ:function nQ(a,b){this.a=a
this.b=b},
z8(a,b){var s,r=A.b([],t.cY)
for(s=J.t(b);s.l();)r.push(A.tL(s.gn()))
r=J.iV(a,new A.jZ(r),t.fb)
r=A.r(r,r.$ti.i("W.E"))
return r},
u4(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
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
if(o===0){o=a.e=n.cV(g)
if(o===0)A.q(B.Y)}r=new A.h7(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.m.v(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.m(s)],l),h)}}q=i
if(typeof q!=="number")return q.O()
i=q+1}},
uh(a,b,c){return a.a0(b,new A.q9(a,c),t.o)},
CQ(a,b){return A.aj(A.ay(a,b),new A.rU(a),t.fS)},
Cl(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.x(t.S,t.jK)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.w)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.a.Z(o,new A.qM())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.f(B.bY)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.a.p(o,p)}s=new A.qP(a,b,a0,c)
r=new A.qS(c)
o=new A.qV(s,r,c,a1)
n=new A.qT(a,b,r)
d.a=null
l=o.$1$onTop(B.T)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("aa<1>")
j=new A.qR(d,n.$2(k,new A.aa(c,m)),c)
i=m.i("O<e.E>")
h=A.r(new A.O(new A.aa(c,m),m.i("k(e.E)").a(j),i),i.i("e.E"))
if(h.length===0)return k
d.a.C(0,s.$1$1(new A.qN(r,h),t.e5))
s=A.D(h)
r=s.i("O<1>")
g=A.b0(new A.O(h,s.i("k(1)").a(j),r),r.i("e.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.uS(n.$2(e,g),new A.qO(d,c))
return e},
zm(a,b,c){var s=new A.aN(A.b([],t.t))
s.hg(a,b,c)
return s},
zN(a,b,c){var s,r=A.x(t.C,t.S)
try{b.a2(0,new A.mA(r,a,c))}finally{s=r
new A.aB(s,A.h(s).i("aB<2>")).a2(0,a.a.giM())}},
A4(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.f(B.bW)
s=t.N
r=A.x(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.w)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.a_(t.I)
for(n=new A.a0(r,r.r,r.e,r.$ti.i("a0<1>"));n.l();)q.p(0,A.eb(B.a.gD(n.d.split(":")),null))
m=A.x(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.u(0,j))continue
A.uh(a,j,new A.mV(a,j,r,k,m))}}if(r.a!==0)throw A.f(B.bV)
if(m.a!==0)throw A.f(m.gaQ().gD(0).fq(A.yJ(m.ga8(),!0,s)))},
zP(a,b,c,d,e){var s=A.Ab(a,b,c,d)
if(s.gab(s))if(e)A.wZ(a,b,a,b,s)
else A.x4(a,b,s)
a.a0(b,new A.mD(a,c,e,d),t.P)},
Ab(a,b,c,d){return a.a0(b,new A.nE(a,c,d),t.nO)},
wa(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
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
k=A.ui(a9,q,b1)
d=J.a9(k)===4
if(d){o=J.Z(k,0)
n=J.Z(k,1)
m=J.Z(k,2)
l=J.Z(k,3)}if(!d){d=A.M(a2)
throw A.f(d)}d=a3
c=o
c=Math.max(A.aT(d),A.aT(c))
d=a4
b=n
j=A.b([c,Math.max(A.aT(d),A.aT(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.O()
if(typeof d!=="number")return A.B(d)
c=o
a=m
if(typeof c!=="number")return c.O()
if(typeof a!=="number")return A.B(a)
a=Math.min(b+d,c+a)
c=J.Z(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.O()
if(typeof b!=="number")return A.B(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.O()
if(typeof a1!=="number")return A.B(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.Z(j,1)],f)
if(J.Z(i,0)>0&&J.Z(i,1)>0){d=r
c=A.r(j,e)
h=c
J.y2(h,i)
J.aV(s,new A.v(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.m(q)],a7),g)}}d=r
if(typeof d!=="number")return d.O()
r=d+1}return s},
ue(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.u(b),h=i.gk(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.f(A.M("Pattern matching error"))
r=600/a.gby()
q=600/a.gbi()
p=new A.pn()
if(typeof s!=="number")return s.a6()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.B(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.a6()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.B(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.hD)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.v((h+o)*4,(h+n)*4))}return i},
AX(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
eV:function eV(a,b,c){this.a=a
this.b=b
this.c=c},
c3:function c3(a,b,c){this.a=a
this.b=b
this.c=c},
jZ:function jZ(a){this.a=a},
k_:function k_(a,b){this.a=a
this.b=b},
k0:function k0(a,b){this.a=a
this.b=b},
h7:function h7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
mt:function mt(a){this.a=a},
mv:function mv(a){this.a=a},
mu:function mu(a,b){this.a=a
this.b=b},
mw:function mw(a){this.a=a},
ms:function ms(a){this.a=a},
mn:function mn(a){this.a=a},
mp:function mp(a){this.a=a},
mo:function mo(a,b){this.a=a
this.b=b},
mq:function mq(a){this.a=a},
mr:function mr(a){this.a=a},
mm:function mm(){},
mh:function mh(a){this.a=a},
mi:function mi(a){this.a=a},
mk:function mk(a){this.a=a},
ml:function ml(a){this.a=a},
mj:function mj(a,b){this.a=a
this.b=b},
q9:function q9(a,b){this.a=a
this.b=b},
rU:function rU(a){this.a=a},
rS:function rS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rR:function rR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rT:function rT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rQ:function rQ(a,b){this.a=a
this.b=b},
qM:function qM(){},
qP:function qP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qQ:function qQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qS:function qS(a){this.a=a},
qV:function qV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qX:function qX(a,b,c){this.a=a
this.b=b
this.c=c},
qY:function qY(a){this.a=a},
qW:function qW(){},
qT:function qT(a,b,c){this.a=a
this.b=b
this.c=c},
qU:function qU(a,b){this.a=a
this.b=b},
qR:function qR(a,b,c){this.a=a
this.b=b
this.c=c},
qN:function qN(a,b){this.a=a
this.b=b},
qO:function qO(a,b){this.a=a
this.b=b},
aN:function aN(a){this.a=a
this.b=$},
lp:function lp(a){this.a=a},
lq:function lq(a,b,c){this.a=a
this.b=b
this.c=c},
mA:function mA(a,b,c){this.a=a
this.b=b
this.c=c},
mV:function mV(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mU:function mU(a,b,c){this.a=a
this.b=b
this.c=c},
mD:function mD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nE:function nE(a,b,c){this.a=a
this.b=b
this.c=c},
nD:function nD(a,b){this.a=a
this.b=b},
pn:function pn(){},
uv(a){var s,r,q,p
a.toString
t.f.a(a)
s=a.h(0,"number")
s.toString
r=B.c.A(A.ap(s))
q=a.h(0,"bytes")
if(t.p.b(q)){A.r9()
$.nX=new A.fK(q,r)}p=$.nX
if(p==null||p.b!==r)throw A.f(B.bo)
s=$.o4
if(s!=null)s.fz()
$.o4=A.za(B.bB,A.CD())
return new A.bs(p.a,A.en(a.h(0,"password")))},
r9(){var s=$.o4
if(s!=null)s.fz()
$.p0=$.nX=$.o4=null},
xs(a,b){var s,r,q,p=b.a,o=b.b,n=$.p0,m=!1
if(n!=null){m=n.a
m=m[0]===p&&m[3]==o
s=n}else s=null
if(m){m=s.a
return new A.v(m[1],m[2])}$.p0=null
r=A.bD(a.bV(!0))
q=A.xl(r)
m=$.nX
if(p===(m==null?null:m.a))$.p0=new A.fT([p,r,q,o])
return new A.v(r,q)},
hA:function hA(){},
xz(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.hf(b2,"/Type/OCG",0)<0)return b2
s=A.bD(b2)
r=s.d
r===$&&A.j()
q=r.h(0,"Root")
q.toString
p=t.a4.a(q).a
o=s.h(0,p)
q=t.G
o=q.b(o)?o:B.A
n=o.h(0,b0)
m=n instanceof A.y?s.h(0,n.a):n
m=q.b(m)?m:B.A
l=A.oQ(s,m.h(0,b1))
k=A.wA(s)
j=k.$ti
i=j.i("O<e.E>")
h=A.r(new A.O(k,j.i("k(e.E)").a(new A.tf(l)),i),i.i("e.E"))
if(h.length===0)return b2
k=t.N
g=A.a_(k)
f=A.a_(k)
for(j=b4.a,j=new A.ax(j,j.r,j.e,b4.$ti.i("ax<1>"));j.l();){e=A.bD(j.d.bV(!0))
i=e.d
i===$&&A.j()
i=i.h(0,"Root")
if(i instanceof A.y){i=i.a
d=e.b
if(d.v(i)){i=d.h(0,i)
i.toString
i=new A.a5(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9}i=(q.b(i)?i:B.A).h(0,b0)
if(i instanceof A.y){i=i.a
d=e.b
if(d.v(i)){i=d.h(0,i)
i.toString
i=new A.a5(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9
c=i}else c=i
i=(q.b(c)?c:B.A).h(0,"D")
if(i instanceof A.y){i=i.a
d=e.b
if(d.v(i)){i=d.h(0,i)
i.toString
i=new A.a5(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.A
a=A.oQ(e,b.h(0,"ON"))
a0=A.oQ(e,b.h(0,"OFF"))
for(i=A.wA(e),d=J.t(i.a),i=new A.bv(d,i.b,i.$ti.i("bv<1>")),a1=e.b,a2=e.a;i.l();){a3=d.gn()
if(!a0.u(0,a3))a4=!J.E(b.h(0,"BaseState"),"/OFF")||a.u(0,a3)
else a4=!1
a5=a4?g:f
if(a1.v(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a5(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.V()}else a3=a9
a5.p(0,A.cB(a3))}}j=t.S
i=new A.th(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.bD(b3.bV(!0)):s)
d=t.X
a6=A.x(j,d)
a1=new A.te(a6)
a2=new A.ti(s)
a3=m.h(0,"D")
b=a3 instanceof A.y?s.h(0,a3.a):a3
b=q.b(b)?b:B.A
q=m.h(0,"D")
a3=A.bM(b,k,d)
a5=A.D(h)
a7=a5.i("k(1)")
a5=a5.i("O<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.O(h,a7.a(new A.tg(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.O(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.bM(o,k,d)
d=A.bM(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.cb(A.x(j,t._))
j.fi(0,s,a6)
return j.aW(r)},
wA(a){var s=a.b,r=A.h(s).i("aa<1>")
return new A.O(new A.aa(s,r),r.i("k(e.E)").a(new A.oC(a)),r.i("O<e.E>"))},
oQ(a,b){var s,r,q=A.a_(t.S),p=b instanceof A.y?a.h(0,b.a):b
if(t.j.b(p))for(s=J.t(p);s.l();){r=s.gn()
if(r instanceof A.y)q.p(0,r.a)}return q},
tf:function tf(a){this.a=a},
th:function th(a,b,c){this.a=a
this.b=b
this.c=c},
te:function te(a){this.a=a},
ti:function ti(a){this.a=a},
tg:function tg(a){this.a=a},
oC:function oC(a){this.a=a},
bA(a,b,c,d,e,f){return new A.Q(a,f,c,e,d,b)},
eS(a){return new A.Q(B.x,null,null,null,B.f,a)},
cU(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.bs(t.p.a(s),A.en(a.h(0,"password")))},
e6(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.f(B.c3)
return new A.X(a,s,0,null)},
ay(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.f(B.bE)
s=a.cC(k)
B.e.bo(a.am(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.e9(a,r,new A.jF(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.da:B.dk
break
case 5:k=B.bd
break
default:k=B.dG
break}throw A.f(A.bA(k,m,m,B.f,m,m))}return new A.X(a,o,s,r)},
Az(a){var s,r,q,p,o,n,m
for(s=A.hf(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.hf(a,"/XFA",p)){p=s+4
if(p<r){o=new A.az(" [<")
if(!(p<r))return A.a(a,p)
o=!o.u(o,a[p])}else o=!0
if(o)continue
n=A.B7(a," obj",s)
m=n<0?-1:A.hf(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.l(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
hf(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.iL(a,b,r))return r
return-1},
B7(a,b,c){var s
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
aU(a,b){return A.am(a,16,new A.rV(a,b),t.r)},
iG(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
wU(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
Bk(a,b){var s
try{A.ay(a,new A.bs(b.a,null)).bu()
return!1}catch(s){if(A.aF(s) instanceof A.Q)return!0
else throw s}},
Cz(a,b){return A.aj(A.ay(a,b),new A.rl(a,b),t.G)},
Q:function Q(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bs:function bs(a,b){this.a=a
this.b=b},
X:function X(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
jF:function jF(a,b,c){this.a=a
this.b=b
this.c=c},
jH:function jH(a,b){this.a=a
this.b=b},
jG:function jG(a){this.a=a},
rV:function rV(a,b){this.a=a
this.b=b},
rl:function rl(a,b){this.a=a
this.b=b},
rm:function rm(a,b){this.a=a
this.b=b},
tL(a){var s,r,q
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
return new A.b6(s,r,B.c.A(A.ap(q)))},
x9(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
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
try{A.am(j,s,new A.rj(k,j,s,r),t.P)
A.i2(j,d,new A.rk(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.m(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.m(r)],m),t.n)}},
xk(a,b){return A.aj(A.e6(a.a),new A.rF(a,b),t.S)},
oO(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.i2(a,c,new A.oP(a,r),s)
return r},
x8(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.E(a6,0))throw A.f(B.X)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.a9(m)===6
if(h){s=J.Z(m,0)
r=J.Z(m,1)
q=J.Z(m,2)
p=J.Z(m,3)
o=J.Z(m,4)
n=J.Z(m,5)}if(!h){a5=A.M("Pattern matching error")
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
j=!J.E(A.i2(a3,A.b([J.d7(l),J.tv(k),J.tv(l),J.d7(k)],a0),new A.ri(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.m(a6),196],a4),a5)!==0
if(!j)throw A.f(B.X)
i=A.oO(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.m(a6),A.m(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.m(i)],a4),t.n)
throw A.f(B.X)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.m(a6)],a4),t.n)}},
iM(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.E(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.m(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(q)],s),t.n)}},
ui(a,b,c){var s,r=null,q=A.am(a,16,new A.qg(a,b),t.H),p=J.u(q),o=p.gk(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.f(A.M("Pattern matching error"))
return c.bx(s,l,m,n)},
rd(a,b){var s=t.S
return A.cM(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).J(0,new A.re(a,b))},
ud(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
wp(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.l();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
x4(a,b,c){var s=a.a
if(!a.a0(b,new A.r5(s),t.y))return
A.aj(A.e6(s),new A.r6(s,b,a,c),t.P)},
wZ(a,b,c,d,e){var s=c.a
c.a0(d,new A.qt(e,s,a.a0(b,new A.qu(s,a,e),t.iU),c),t.P)},
x1(a,b){a.a0(b,new A.qJ(a.a),t.P)},
xw(a,b){var s=a.length
return s===b.length&&A.cM(s,t.S).Z(0,new A.t4(a,b))},
ul(a,b,c,d,e){var s=b*c*4
return A.am(a,s,new A.qB(e,a,s,b,c,d),t.C)},
uw(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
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
xa(a,b){return A.cM(1e4,t.S).Z(0,new A.ro(a,b))},
hd(a,b,c){return a.a0(b,new A.qD(a,0,c),t.p)},
um(a,b,c,d){return A.x0(a,new A.qC(a,b,B.b.ah(-c,4),d))},
x0(a,b){var s=a.a
return A.am(s,144e4,new A.qE(s,b),t.p)},
b6:function b6(a,b,c){this.a=a
this.b=b
this.c=c},
jP:function jP(a){this.a=a},
rj:function rj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rk:function rk(a,b){this.a=a
this.b=b},
rF:function rF(a,b){this.a=a
this.b=b},
rE:function rE(a,b,c){this.a=a
this.b=b
this.c=c},
oP:function oP(a,b){this.a=a
this.b=b},
ri:function ri(a,b){this.a=a
this.b=b},
qg:function qg(a,b){this.a=a
this.b=b},
re:function re(a,b){this.a=a
this.b=b},
r5:function r5(a){this.a=a},
r6:function r6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r1:function r1(a,b,c){this.a=a
this.b=b
this.c=c},
r2:function r2(a,b){this.a=a
this.b=b},
r0:function r0(a,b,c){this.a=a
this.b=b
this.c=c},
r3:function r3(a){this.a=a},
r4:function r4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qZ:function qZ(a,b){this.a=a
this.b=b},
r_:function r_(a,b){this.a=a
this.b=b},
qu:function qu(a,b,c){this.a=a
this.b=b
this.c=c},
qv:function qv(a){this.a=a},
qs:function qs(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
qt:function qt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qr:function qr(a,b){this.a=a
this.b=b},
qJ:function qJ(a){this.a=a},
t4:function t4(a,b){this.a=a
this.b=b},
qB:function qB(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ro:function ro(a,b){this.a=a
this.b=b},
qD:function qD(a,b,c){this.a=a
this.b=b
this.c=c},
qC:function qC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qE:function qE(a,b){this.a=a
this.b=b},
Ce(a,b,c){return A.aj(A.ay(a,b),new A.qy(c,a),t.p)},
qy:function qy(a,b){this.a=a
this.b=b},
qx:function qx(a,b,c){this.a=a
this.b=b
this.c=c},
qw:function qw(a,b,c){this.a=a
this.b=b
this.c=c},
yS(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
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
r=B.c.A(A.ap(n))
q=A.a_(t.S)
p.toString
m=J.t(s.a(p))
while(m.l()){l=m.gn()
l.toString
q.p(0,B.c.A(A.ap(l)))}m=A.b([],t.nQ)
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
h.push(A.ap(e))}f=A.tL(g.h(i,1))
m.push(new A.fP(g.h(i,2)==null?d:A.zd(g.h(i,2)),f,h))}return new A.fi(r,q,m)},
Cj(a,b,c){var s=A.b([],t.jY),r=t.S,q=t.gi,p=new A.lr(s,A.x(r,t.X),new A.jw(A.x(r,q),A.a_(r),A.a_(r),A.a_(r),A.x(r,q),A.x(r,q))),o=A.x(r,t.db),n=A.aj(A.ay(a,b),new A.qL(b,c,o,a,p),t.eu),m=n.a,l=A.C0(m,p,n.b?A.B9(a,b,m,s):A.Bl(m,s))
A.A8(a,new A.bs(l,b.b),o)
return l},
cA(a){return new A.Q(B.aC,null,null,null,B.f,a)},
Bq(a,b){var s,r,q
try{r=A.tJ(a,b,null)
return r}catch(q){r=A.aF(q)
if(r instanceof A.ao){s=r
throw A.f(A.cA(s.a))}else throw q}},
A5(d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Properties",d0="Font",d1="FPDF_GetSecurityHandlerRevision",d2="Resources",d3="Its lists hold locked text.",d4={},d5=d9.a,d6=d5,d7=A.hg(d6,e0),d8=e5.b
if(d8.a!==0&&!A.us(d6,e1,d7))throw A.f(A.cA("The page is drawn in another way than its instructions say."))
if(d8.J(0,new A.mX(d7)))throw A.f(B.aS)
l=A.BY(d6,e2,e1,d7,d8)
k=e3.h(0,e4)
k.toString
j=t.G
j.a(k)
i=t.N
h=t.X
s=A.bM(k,i,h)
if(d8.a!==0){g=s
f=J.a7(g)
f.ag(g,"Thumb")
f.ag(g,"PieceInfo")}g=A.x(i,h)
f=e1.c
e=f.h(0,"XObject")
if(e instanceof A.y)e=e2.h(0,e.a)
if(j.b(e))g.C(0,e)
d=A.xf(e3,k)
c=new A.n2(e3,d)
b=c.$1(c9)
a=c.$1(d0)
a0=A.Bi(e2,e1,d8)
a1=A.xj(e1,d8).bw(a0)
j=e6.c
j.e.m(0,e4,a1)
a2=!A.x7(e2,f)
f=A.a_(i)
for(a3=A.aE(d8,d8.r,A.h(d8).c),a4=e1.b,a5=a3.$ti.c;a3.l();){a6=a3.d
if(a6==null)a6=a5.a(a6)
if(a6>>>0!==a6||a6>=a4.length)return A.a(a4,a6)
a7=a4[a6].x
if(a7!=null){a6=a2&&!a1.u(0,a7)
a8=a7}else{a8=c8
a6=!1}if(a6)f.p(0,a8)}for(a3=A.aE(f,f.r,f.$ti.c),a4=a3.$ti.c,a5=j.b;a3.l();){a6=a3.d
a9=g.ag(0,a6==null?a4.a(a6):a6)
if(a9 instanceof A.y)a5.p(0,a9.a)}for(a3=A.aE(a0,a0.r,A.h(a0).c),a4=a3.$ti.c,a5=j.c;a3.l();){a6=a3.d
b0=b.ag(0,a6==null?a4.a(a6):a6)
if(b0 instanceof A.y)a5.p(0,b0.a)}b1=A.Bm(e1,d8)
for(a3=A.aE(b1,b1.r,A.h(b1).c),a4=a3.$ti.c,a5=j.d;a3.l();){a6=a3.d
b2=A.xd(d0,a.ag(0,a6==null?a4.a(a6):a6))
if(b2!=null)a5.p(0,b2)}j.f.m(0,e4,A.uo(e1,d8))
d4.a=b1.a!==0
j.a.m(0,e4,A.Bf(e2,e1,d8))
b3=new A.dC($.dR())
j=e5.c
if(j.length===0)b3.p(0,l)
else{b4={}
b5=A.aU(d6,e0)
b3.p(0,B.p.ae(e1.d))
b3.p(0,l)
b3.p(0,B.p.ae(e1.e))
b4.a=0
for(a3=j.length,b6=0;b6<j.length;j.length===a3||(0,A.w)(j),++b6){a4=j[b6]
b7=a4.c
b8=a4.a
do a8="New"+b4.a++
while(g.v(a8))
g.m(0,a8,A.zO(e6,a4.b))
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
a4=b5.bB(c2,b9,c0,c1)
a5=A.D(a4)
a6=a5.i("n(1)").a(new A.mY())
c3=b8==null||b8.z.length===0?c8:A.Dc(b8,b7,b5,new A.mZ(b4,d4,a,e6))
c4=c3==null
c5=c4?c8:c3.b
if(c5==null)c5=""
a5=new A.V(a4,a6,a5.i("V<1,n>")).ap(0," ")
a4=c4?c8:c3.a
if(a4==null)a4=""
b3.p(0,B.p.ae(c5+"q "+a5+" cm /"+a8+" Do Q\n"+a4))}}J.d6(s,"Contents",e6.b_(0,A.x(i,h),b3.bk()))
if(j.length!==0||f.a!==0||a0.a!==0||b1.a!==0){f=d9.b
a3=t.a
a4=t.S
if(d5.j(d1,A.b([f],a3),a4)>=0&&!k.v(d2)||k.h(0,d2) instanceof A.y)if(d5.j(d1,A.b([f],a3),a4)>=0&&A.u6(d))throw A.f(A.cA(d3))
for(k=[new A.v(d0,d4.a),new A.v(c9,a0.a!==0)],a5=k.length,b6=0;b6<a5;++b6){a6=k[b6]
c6=a6.a
if(a6.b&&d5.j(d1,A.b([f],a3),a4)>=0&&d.h(0,c6) instanceof A.y&&A.u6(c.$1(c6)))throw A.f(A.cA(d3))}k=A.bM(d,i,h)
k.m(0,"XObject",g)
if(d4.a)k.m(0,d0,a)
if(a0.a!==0)k.m(0,c9,b)
J.d6(s,d2,k)}if(d8.a!==0)try{d8=A.aU(d6,e0)
r=A.b([],t.nk)
for(k=j.length,b6=0;b6<j.length;j.length===k||(0,A.w)(j),++b6){q=j[b6]
p=null
o=q
p=o.a
n=p
if(n!=null)J.aV(r,n)}A.C7(e6.b,e3,d8,r,e4,s,e2,new A.n_(d6,e0,e5,e1))}catch(c7){r=A.aF(c7)
if(r instanceof A.ao){m=r
throw A.f(A.cA(m.a))}else throw c7}e6.b.m(0,e4,s)},
u6(a){var s
A:{if(t.f.b(a)){s=a.gaQ()
s=s.J(s,A.xm())
break A}if(t.j.b(a)){s=J.bI(a,A.xm())
break A}if(typeof a=="string"){s=B.h.d5(a,"(")||B.h.d5(a,"<")
break A}s=!1
break A}return s},
Bm(a,b){var s,r,q,p,o,n,m,l,k=A.a_(t.N)
for(s=A.aE(b,b.r,A.h(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o=r[p]
n=o.gcf()
m=null
p=!1
l=o.y
if(l!=null){m=l==null?A.aq(l):l
p=n.J(0,new A.oR(a))}if(p)k.p(0,m)}return k.a===0?k:k.bw(A.uo(a,b))},
wC(a,b){var s,r,q,p,o=A.a_(t.S)
for(s=A.aE(b,b.r,A.h(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o.C(0,r[p].gcf())}s=o.$ti
r=s.i("c9<1,bp>")
return new A.O(new A.c9(o,s.i("bp(1)").a(new A.oK(a)),r),r.i("k(e.E)").a(new A.oL()),r.i("O<e.E>"))},
Bf(a,b,c){var s,r,q,p,o,n,m,l,k=t.N,j=A.a_(k)
for(s=A.wC(b,c),r=J.t(s.a),s=new A.bv(r,s.b,s.$ti.i("bv<1>")),q=b.a.a;s.l();){p=r.gn().b
if(B.a.gI(p).a===B.K){o=A.wl(a,b,B.a.gI(p)).h(0,"MCID")
if(typeof o=="string")j.p(0,o)
else j.C(0,A.a_(k))}else for(n=0;m=n+1,m<B.a.gI(p).d.length;n+=2){l=B.a.gI(p).d
if(!(n<l.length))return A.a(l,n)
l=l[n]
if(B.k.ad(A.a2(q,l.b,l.c))==="/MCID"){l=B.a.gI(p).d
if(!(m<l.length))return A.a(l,m)
m=l[m]
j.p(0,B.k.ad(A.a2(q,m.b,m.c)))}}}return j},
Bi(a,b,c){var s,r,q,p,o,n,m,l=A.b0(A.wC(b,c),t.a7),k=new A.oM(b),j=t.N,i=A.a_(j)
for(s=b.a.gb5(),r=s.length,q=0;q<s.length;s.length===r||(0,A.w)(s),++q){p=s[q]
if(!l.u(0,p)){o=k.$1(p)
if(o!=null)i.p(0,o)}}j=A.a_(j)
for(l=A.aE(l,l.r,A.h(l).c),s=l.$ti.c;l.l();){r=l.d
if(r==null)r=s.a(r)
if(A.wS(a,b,r)!=null){n=k.$1(r)
if(n!=null){r=!i.u(0,n)
m=n}else{m=null
r=!1}if(r)j.p(0,m)}}return j},
wl(a,b,c){var s,r,q,p=b.c.h(0,"Properties")
if(p instanceof A.y)p=a.h(0,p.a)
s=t.f
if(s.b(p)){r=p.h(0,B.h.aB(B.k.ad(A.a2(b.a.a,c.b,c.c)),1))
q=r instanceof A.y?a.h(0,r.a):r}else q=null
return s.b(q)?q:B.cK},
zO(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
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
m[k]=s[i]}p=new A.mC(e)
f=B.e.J(m,new A.mB())?a.b_(0,p.$1("/DeviceGray"),m):null
p=A.bM(p.$1("/DeviceRGB"),t.N,t.X)
if(f!=null)p.m(0,"SMask",f)
return a.b_(0,p,n)},
BY(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a9.a,a2=a9.b,a3=A.b([],t.hR),a4=t.S,a5=A.a_(a4),a6=A.a_(a4)
for(a4=A.tm(a9),s=a4.length,r=0;r<a4.length;a4.length===s||(0,A.w)(a4),++r){q={}
p=a4[r]
q.a=null
p=p.a
o=p[1]
q.a=p[3]
n=p[4]
m=p[0]
if(!b1.iO(o))continue
a6.C(0,o)
p=B.a.h(a2,J.d7(o)).gcf()
a5.C(0,p.d9(0,p.$ti.i("k(W.E)").a(new A.qd(q))))
B.a.p(a3,new A.cv(m,n," "))}for(a4=b1.bw(a6),a4=A.aE(a4,a4.r,A.h(a4).c),s=t.s,p=a4.$ti.c,l=a1.a;a4.l();){k=a4.d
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
d=B.k.ad(A.a2(l,d.b,d.c))
e=g.length
c=e-2
if(!(c>=0))return A.a(g,c)
c=g[c]
f.push(d+" Tw "+B.k.ad(A.a2(l,c.b,c.c))+" Tc T*")}if(j.b&&j.f)f.push(A.BV(a7,b0,a2,k))
B.a.p(a3,new A.cv(i.d,i.c," "+B.a.ap(f," ")+" "))}for(a4=A.aE(a5,a5.r,a5.$ti.c),s=a4.$ti.c;a4.l();){p=a4.d
if(p==null)p=s.a(p)
k=a1.gb5()
if(p>>>0!==p||p>=k.length)return A.a(k,p)
b=A.wS(a8,a9,k[p])
if(b!=null)B.a.p(a3,b)}B.a.a1(a3,new A.qe())
a=new A.dC($.dR())
for(a4=a3.length,a0=0,r=0;r<a3.length;a3.length===a4||(0,A.w)(a3),++r,a0=m){s=a3[r]
m=s.a
a.p(0,A.a2(l,a0,s.b))
a.p(0,B.p.ae(s.c))}a.p(0,A.a2(l,a0,null))
return a.bk()},
BV(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.f(B.bN)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.hh(a,b[a0])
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
m=A.hh(a,b[e])
d=J.u(m)
s=d.gk(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.f(A.M(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.r7(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.r7(a,b[e])
if(typeof n!=="number")return n.a6()
if(typeof q!=="number")return q.a6()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.f(A.cA("The text has no size."))
if(typeof l!=="number")return l.aC()
if(typeof p!=="number")return A.B(p)
if(typeof k!=="number")return k.aC()
if(typeof o!=="number")return A.B(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.aE(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
wS(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(c.a!=="BDC"||c.b.length<2)return null
s=b.a
r=B.a.gI(c.b)
if(A.xc(s,c))return new A.cv(r.c,r.b,"<<>>")
if(r.a===B.K){q=A.wl(a,b,r)
if(!B.bk.J(0,new A.qc(q)))return null
p=q.h(0,"MCID")
o=typeof p=="string"?"<</MCID "+p+">>":"<<>>"
return new A.cv(r.c,r.b,o)}o=A.b([],t.s)
for(n=r.d,m=s.a,l=0;k=l+1,j=n.length,k<j;l+=2){if(!(l<j))return A.a(n,l)
j=n[l]
if(!B.bk.u(0,B.k.ad(A.a2(m,j.b,j.c)))){if(!(l<n.length))return A.a(n,l)
j=n[l]
j=B.k.ad(A.a2(m,j.b,j.c))
if(!(k<n.length))return A.a(n,k)
k=n[k]
o.push(j+" "+B.k.ad(A.a2(m,k.b,k.c)))}}if(o.length===(j/2|0))return null
return new A.cv(r.c,r.b,"<<"+B.a.ap(o," ")+">>")},
Bl(a,b){var s,r,q,p,o=a.b,n=new A.aa(o,A.h(o).i("aa<1>")).W(0,B.ai)+1
o=A.b([],t.gY)
for(s=A.a1(b,0,t.du),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.J())
o.push(new A.ek(p.b.a,"/FlateDecode",n+p.a))}return o},
B9(a,b,c,d){return A.aj(A.ay(a,b),new A.oI(a,d,c),t.jZ)},
zS(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.k.ad(m)},
C0(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.x(a0,a0)
for(s=t.jT,r=A.a1(a4,0,s),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>"));r.l();){o=r.c
o=o>=0?new A.v(p+o,q.gn()):A.q(A.J())
a1.m(0,-o.a-1,o.b.c)}r=t.X
q=A.x(a0,r)
for(p=a3.b,p=new A.aJ(p,A.h(p).i("aJ<1,2>")).gq(0);p.l();){o=p.d
q.m(0,o.a,A.iQ(o.b,a1))}p=t.G
o=A.x(a0,p)
for(s=A.a1(a4,0,s),n=J.t(s.a),m=s.b,s=new A.A(n,m,A.h(s).i("A<1>")),l=a3.a,k=t.N;s.l();){j=s.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.J())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.iQ(l[i].b,a1)
j.toString
p.a(j)
g=A.e4(k,r)
g.C(0,j)
g.m(0,"Filter",h.b)
g.m(0,"Length",""+h.a.length)
o.m(0,h.c,g)}a1=A.x(a0,t._)
f=new A.cb(a1)
e=A.a_(a0)
a0=a2.d
a0===$&&A.j()
d=[a0]
for(s=t.j,r=t.f,p=a2.b,n=a2.a;m=d.length,m!==0;){if(0>=m)return A.a(d,-1)
c=d.pop()
if(r.b(c))B.a.C(d,c.gaQ())
else if(s.b(c))B.a.C(d,c)
else if(c instanceof A.y&&e.p(0,c.a)){b=c.a
m=o.h(0,b)
if(m==null)if(q.v(b))m=q.h(0,b)
else if(p.v(b)){m=p.h(0,b)
m.toString
m=new A.a5(n,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null
d.push(m)}}for(s=new A.a0(p,p.r,p.e,A.h(p).i("a0<1>")),r=a2.c,m=t.h;s.l();){l=s.d
if(!e.u(0,l))continue
if(q.v(l))f.b_(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.m(0,l,A.b([A.a2(n,k,j)],m))}}for(a1=J.t(a4);a1.l();){s=a1.gn()
b=s.c
a=s.a
if(e.u(0,b))f.bt(0,b,o.h(0,b),a)}return f.aW(a0)},
Al(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.S,a0=A.a_(a)
for(s=A.a1(A.hg(a1,a2),0,a),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>")),p=a3.b;s.l();){o=s.c
o=o>=0?new A.v(q+o,r.gn()):A.q(A.J())
if(p.u(0,o.a))a0.p(0,o.b)}n=A.aU(a1,a2).gjv()
s=t.cR
r=A.b([],s)
for(q=t.a,m=0;m<a1.j("FPDFPage_CountObjects",A.b([a2],q),a);++m){l=a1.j("FPDFPage_GetObject",A.b([a2,m],q),a)
p=a0.u(0,l)
if(!p){p=a1.j("FPDFPageObj_GetType",A.b([l],q),a)
r.push(new A.cZ(A.bH(a1,l),p))}}for(a=a3.c,a0=a.length,q=t.u,k=0;k<a.length;a.length===a0||(0,A.w)(a),++k){p=a[k]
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
p.push(new A.cZ(A.b([c+Math.min(g,0)+Math.min(e,0),b+Math.min(f,0)+Math.min(d,0),c+Math.max(g,0)+Math.max(e,0),b+Math.max(f,0)+Math.max(d,0)],q),3))}if(i!=null)for(m=0;m<B.c.aU(A.we(i).length/255);++m)p.push(new A.cZ(null,1))
B.a.C(r,p)}return r},
A8(a,b,c){return A.aj(A.ay(a,b),new A.ni(c,a),t.o)},
Ci(a,b,c,d,e,f){return A.aj(A.ay(a,b),new A.qI(c,a,d,e,f),t.C)},
fi:function fi(a,b,c){this.a=a
this.b=b
this.c=c},
qL:function qL(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
qK:function qK(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
lr:function lr(a,b,c){this.a=a
this.b=b
this.c=c},
mX:function mX(a){this.a=a},
n2:function n2(a,b){this.a=a
this.b=b},
mY:function mY(){},
mZ:function mZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n_:function n_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oR:function oR(a){this.a=a},
oK:function oK(a){this.a=a},
oL:function oL(){},
oM:function oM(a){this.a=a},
mC:function mC(a){this.a=a},
mB:function mB(){},
qd:function qd(a){this.a=a},
qe:function qe(){},
qc:function qc(a){this.a=a},
oI:function oI(a,b,c){this.a=a
this.b=b
this.c=c},
oH:function oH(a,b){this.a=a
this.b=b},
oF:function oF(a,b){this.a=a
this.b=b},
oG:function oG(a,b){this.a=a
this.b=b},
ni:function ni(a,b){this.a=a
this.b=b},
nh:function nh(a,b){this.a=a
this.b=b},
ng:function ng(a,b){this.a=a
this.b=b},
nf:function nf(a,b){this.a=a
this.b=b},
qI:function qI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
qG:function qG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
qH:function qH(a){this.a=a},
qF:function qF(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bO:function bO(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hg(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.dT.u(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
bH(a,b){return A.am(a,16,new A.qh(a,b),t.H)},
hh(a,b){return A.am(a,24,new A.rD(a,b),t.H)},
r7(a,b){return A.am(a,4,new A.r8(a,b),t.i)},
Db(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="FPDFPageObj_GetType"
if(a1.a===0||!A.us(a,a2,a0))return a1
s=A.tm(a2)
r=t.S
q=A.a_(r)
for(p=s.length,o=0;o<s.length;s.length===p||(0,A.w)(s),++o)q.C(0,s[o].a[1])
p=A.a_(r)
for(n=A.aE(a1,a1.r,A.h(a1).c),m=n.$ti.c;n.l();){l=n.d
if(l==null)l=m.a(l)
if(l>=0&&l<a0.length)p.p(0,l)}for(n=s.length,o=0;o<s.length;s.length===n||(0,A.w)(s),++o){m=s[o].a
if(J.bI(m[1],a1.gaV(a1)))p.C(0,m[1])}k=A.aU(a,b)
n=A.b([],t.t)
for(m=A.a1(a0,0,r),l=J.t(m.a),j=m.b,m=new A.A(l,j,A.h(m).i("A<1>")),i=t.a;m.l();){h=m.c
h=h>=0?new A.v(j+h,l.gn()):A.q(A.J())
g=h.a
f=h.b
if(!p.u(0,g)&&!q.u(0,g)&&a.j(c,A.b([f],i),r)===1)if(A.iI(a,k,f)===B.a8)n.push(g)}if(n.length===0){r=A.b0(a1,r)
r.C(0,p)
return r}m=A.b0(a1,r)
m.C(0,p)
l=A.a_(r)
for(j=A.aE(p,p.r,p.$ti.c),h=j.$ti.c;j.l();){e=j.d
if(e==null)e=h.a(e)
if(!q.u(0,e)){if(e>>>0!==e||e>=a0.length)return A.a(a0,e)
d=a.j(c,A.b([a0[e]],i),r)!==1}else d=!1
if(d)l.p(0,e)}m.C(0,A.BQ(a,a0,n,l))
m.C(0,A.Aa(a,b,k,a0,n,p,q))
return m},
BQ(a,b,c,d){var s,r,q,p=A.b([],t.b)
for(s=A.aE(d,d.r,A.h(d).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(q>>>0!==q||q>=b.length)return A.a(b,q)
p.push(A.bH(a,b[q]))}s=A.D(c)
return new A.O(c,s.i("k(1)").a(new A.pY(a,b,p)),s.i("O<1>"))},
Aa(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null
if(!a7.J(0,new A.no(a2,a5)))return B.T
s=A.u9(a2,a3,a4)
r=A.f5(a6,A.D(a6).c)
q=r.gaV(r)
r=t.v
p=A.b([],r)
o=A.b([],r)
for(r=t.S,n=A.a1(a5,0,r),m=J.t(n.a),l=n.b,n=new A.A(m,l,A.h(n).i("A<1>")),k=s==null,j=t.a;n.l();){i=n.c
i=i>=0?new A.v(l+i,m.gn()):A.q(A.J())
h=i.a
g=i.b
if(a2.j("FPDFPageObj_GetType",A.b([g],j),r)!==1)f=a1
else if(q.$1(h))f=o
else{i=a7.u(0,h)||a8.u(0,h)||A.iI(a2,a4,g)===B.ah?p:a1
f=i}if(f!=null)B.a.p(f,A.iH(a2,a4,h,g,k?a1:s.h(0,g),!0))}e=A.iN(p,A.wL(a2,a3,a4))
d=new A.nr(e)
c=A.vR(o,d.$1(new A.np(a7)))
if(k||e==null)b=a1
else{n=A.b([],t.bz)
for(m=d.$1(new A.nq(a7)),l=m.length,a=0;a<m.length;m.length===l||(0,A.w)(m),++a)n.push(c.fB(m[a]))
b=n}if(b==null||B.a.u(b,a1))throw A.f(B.bP)
r=A.a_(r)
for(n=b.length,a=0;a<b.length;b.length===n||(0,A.w)(b),++a){a0=b[a]
if(a0!=null)r.C(0,a0)}return r},
CW(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="FPDFPageObj_GetType",a=A.aU(a2,a3),a0=A.hg(a2,a3),a1=A.u9(a2,a3,a)
if(a1==null)throw A.f(B.em)
s=t.S
r=A.a_(s)
for(q=A.tm(a5),p=q.length,o=0;o<q.length;q.length===p||(0,A.w)(q),++o)r.C(0,q[o].a[1])
n=A.b([],t.v)
m=A.b([],t.cI)
q=t.b
l=A.b([],q)
k=A.b([],q)
for(q=A.a1(a0,0,s),p=J.t(q.a),j=q.b,q=new A.A(p,j,A.h(q).i("A<1>")),i=t.a;q.l();){h=q.c
h=h>=0?new A.v(j+h,p.gn()):A.q(A.J())
g=h.a
f=h.b
if(a2.j(b,A.b([f],i),s)!==1){if(r.u(0,g))continue
e=A.dN(a,A.bH(a2,f))
if(e!=null)B.a.p(a4.u(0,g)?l:k,e)}else if(r.u(0,g)||A.iI(a2,a,f)!==B.a8)if(a4.u(0,g))B.a.p(n,A.iH(a2,a,g,f,a1.h(0,f),!0))
else{h=a1.h(0,f)
B.a.p(m,h==null?B.av:h)}}a1.a2(0,new A.t5(A.f5(a0,A.D(a0).c),a2,m))
for(d=0;d<a2.j("FPDFPage_CountObjects",A.b([a3],i),s);++d){f=a2.j("FPDFPage_GetObject",A.b([a3,d],i),s)
if(a2.j(b,A.b([f],i),s)!==5)continue
c=A.dN(a,A.bH(a2,f))
if(c!=null)B.a.p(k,c)}return A.z4(l,n,k,m)},
us(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cM(r,t.S).Z(0,new A.rp(b,a,c))},
wo(a,b,c){return B.a.J(c,new A.oa(a,b,b.gby()*b.gbi()))},
CR(a,b,c){return A.aj(A.ay(a,b),new A.rZ(c,b,a),t.G)},
C1(d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Pattern matching error",d0=A.x(t.S,t.G)
for(s=A.tm(d4),r=s.length,q=t.N,p=t.X,o=d2.d-d2.b,n=(d2.e&1)===0,m=d2.c-d2.a,l=0;l<s.length;s.length===r||(0,A.w)(s),++l){k=s[l].a
j=k[1]
i=k[2]
k=J.a7(j)
h=A.bH(d1,B.a.h(d3,k.gD(j)))
g=A.dN(d2,h)
if(g==null)continue
f=A.hh(d1,B.a.h(d3,k.gD(j)))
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
d=e.gk(h)===4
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
if(typeof c3!=="number")return c3.aC()
if(typeof b9!=="number")return b9.an()
c4=!1
if(b9>c3-e){e=n?o:m
if(typeof c0!=="number")return c0.aC()
if(typeof b6!=="number")return b6.an()
if(b6>c0-e){if(typeof b7!=="number")return A.B(b7)
if(typeof c1!=="number")return A.B(c1)
e=n?m:o
if(b9+b7<c3+c1+e){if(typeof b8!=="number")return A.B(b8)
if(typeof c2!=="number")return A.B(c2)
e=n?o:m
if(b6+b8<c0+c2+e){e=b4.d
e=e>=0.1&&e<2000}else e=c4}else e=c4
c4=e}}c5=c4&&a7>a4&&a9<a5&&Math.abs(a6.b-a5)<0.01*(a7-a4)&&Math.abs(a8.a-a4)<0.01*(a5-a9)
k=k.gD(j)
e=b4.a
d=b4.x
c6=b4.y
c7=c5?b5:g
d0.m(0,k,A.ai(["ids",j,"text",e,"isRightToLeft",d,"isRightAligned",c6,"box",c7,"area",g,"baseline",b4.c,"isLevel",c5,"size",b4.d,"color",b4.e,"isBold",b4.r,"isItalic",b4.w,"family",b4.f],q,p))}return d0},
Ai(a,b,c){var s,r,q=null,p=null,o=A.xs(a,b)
q=o.a
p=o.b
if(J.a9(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.tJ(q,J.Z(p,c),null)
return s}catch(r){s=A.aF(r)
if(s instanceof A.c4)throw r
else if(s instanceof A.ao)return null
else throw r}},
dN(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.u(b),f=g.gk(b)===4,e=i,d=i,c=i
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
m=Math.max(A.aT(n),0)
l=Math.max(A.aT(q),0)
if(typeof n!=="number")return n.O()
if(typeof p!=="number")return A.B(p)
k=Math.min(n+p,a.gby())
if(typeof q!=="number")return q.O()
if(typeof o!=="number")return A.B(o)
j=Math.min(q+o,a.gbi())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
B8(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=A.b([],t.v)
for(s=t.S,r=A.a1(d,0,s),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),o=t.a,n=e.b;r.l();){m=r.c
m=m>=0?new A.v(p+m,q.gn()):A.q(A.J())
l=m.a
k=m.b
if(a.j("FPDFPageObj_GetType",A.b([k],o),s)===1){if(!(l>=0&&l<n.length))return A.a(n,l)
m=!n[l].r}else m=!1
if(m)if(A.iI(a,c,k)===B.ah)j.push(A.iH(a,c,l,k,f.h(0,k),!1))}return A.iN(j,A.wL(a,b,c))},
wL(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3="Pattern matching error",b4=A.b([],t.kd),b5=t.a,b6=t.S,b7=t.H,b8=t.y,b9=1e5,c0=0
for(;;){if(!(c0<c1.j("FPDFPage_CountObjects",A.b([c2],b5),b6)&&b9>0))break
A:{s=c1.j("FPDFPage_GetObject",A.b([c2,c0],b5),b6)
if(c1.j("FPDFPageObj_GetType",A.b([s],b5),b6)!==2)break A;--b9
r=A.bH(c1,s)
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
if(typeof n!=="number")return n.aC()
if(typeof l!=="number")return A.B(l)
k=n-l
if(typeof m!=="number")return m.aC()
if(typeof o!=="number")return A.B(o)
j=m-o
if(Math.max(k,j)<4)break A
i=new A.pp(c3,b4)
if(k<=3){q=(l+n)/2
i.$5$isLine(q,o,q,m,!0)
break A}else if(j<=3){q=(o+m)/2
i.$5$isLine(l,q,n,q,!0)
break A}h=A.am(c1,8,new A.pq(c1,s),b8)
g=A.hh(c1,s)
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
a5=A.am(c1,8,new A.pr(c1,a4),b7)
q=J.u(a5)
p=q.gk(a5)===2
if(p){a6=q.h(a5,0)
a7=q.h(a5,1)}else{a7=b2
a6=a7}if(!p)throw A.f(A.M(b3))
if(typeof a!=="number")return a.a6()
if(typeof a6!=="number")return A.B(a6)
if(typeof e!=="number")return e.a6()
if(typeof a7!=="number")return A.B(a7)
if(typeof c!=="number")return A.B(c)
a8=a*a6+e*a7+c
if(typeof f!=="number")return f.a6()
if(typeof d!=="number")return d.a6()
if(typeof b!=="number")return A.B(b)
a9=f*a6+d*a7+b
if(a2!=null&&a1!=null&&c1.j("FPDFPathSegment_GetType",A.b([a4],b5),b6)===0){b0=Math.abs(a8-a2)
b1=Math.abs(a9-a1)
if(Math.min(b0,b1)<0.5&&Math.max(b0,b1)>=4)i.$5$isLine(a2,a1,a8,a9,h)}}}++c0}return b4},
An(a,b,c,d){var s,r,q,p,o,n,m,l="FPDFTextObj_GetTextRenderMode",k=A.f5(c,A.D(c).c),j=A.b([],t.v)
for(s=t.S,r=A.a1(c,0,s),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),o=t.a;r.l();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.q(A.J())
m=n.b
if(a.j("FPDFPageObj_GetType",A.b([m],o),s)===1&&a.j(l,A.b([m],o),s)===7)j.push(A.iH(a,b,n.a,m,d.h(0,m),!0))}for(r=d.gaK(),r=r.gq(r);r.l();){q=r.gn()
m=q.a
d=q.b
if(!k.u(0,m))if(B.bj.u(0,a.j(l,A.b([m],o),s))||A.nm(a,m)>>>24===0||J.hj(d,new A.o_(b)))j.push(A.Bn(m,d))}return j},
AL(a,b){return B.bj.u(0,a.j("FPDFTextObj_GetTextRenderMode",A.b([b],t.a),t.S))||A.nm(a,b)>>>24===0},
Bn(a,b){var s,r,q,p,o,n,m=J.a7(b),l=m.gD(b),k=l.c,j=l.d,i=m.gI(b).c-k,h=m.gI(b).d-j
if(i<0){i=-i
h=-h}s=A.b([],t.b)
for(m=m.gq(b);m.l();)s.push(m.gn().e)
m=t.lg
r=t.nE
q=new A.V(s,m.a(new A.oU()),r).W(0,B.t)
p=new A.V(s,m.a(new A.oV()),r).W(0,B.t)
o=new A.V(s,m.a(new A.oW()),r).W(0,B.o)-q
n=new A.V(s,m.a(new A.oX()),r).W(0,B.o)-p
r=Math.atan2(h,i)
m=i>=Math.abs(h)?n:o
s=o>0&&n>0?A.b([q,p,o,n],t.u):null
return A.tQ(r,s,0,a,!1,b,new A.dJ("plain",!1,!1),m,k,j)},
iI(a,b,c){var s,r,q,p,o,n,m,l,k=null,j=a.j("FPDFTextObj_GetTextRenderMode",A.b([c],t.a),t.S)
if(j!==3)s=j===0&&A.nm(a,c)>>>24===0
else s=!0
if(s)return B.a8
if(j>3)return B.eA
r=A.hh(a,c)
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
if(!(Math.sqrt(m*m+p*p)>0&&Math.abs(A.r7(a,c))*Math.sqrt(o*o+n*n)>0.5))return B.a8
l=A.bH(a,c)
s=J.u(l)
return s.h(l,2)<=s.h(l,0)||s.h(l,3)<=s.h(l,1)||A.dN(b,l)!=null?B.ah:B.a8},
iH(b7,b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="Pattern matching error",a9=A.hh(b7,c0),b0=J.u(a9),b1=b0.gk(a9)===6,b2=a7,b3=a7,b4=a7,b5=a7,b6=a7
if(b1){s=b0.h(a9,0)
b2=b0.h(a9,1)
b3=b0.h(a9,2)
b4=b0.h(a9,3)
b5=b0.h(a9,4)
b6=b0.h(a9,5)}else s=a7
if(!b1)throw A.f(A.M(a8))
r=A.r7(b7,c0)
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
k=A.bH(b7,c0)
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
e=A.Ao(b7,f)
d=n.b-o
c=n.a-p
b=Math.atan2(d*l,c*l)
a=m.b-o
a0=m.a-p
a1=Math.sqrt(a0*a0+a*a)
if(!c2)a2=A.dN(b8,k)
else{if(typeof i!=="number")return i.an()
if(typeof g!=="number")return A.B(g)
if(i>g){if(typeof h!=="number")return h.an()
if(typeof j!=="number")return A.B(j)
a2=h>j}else a2=!1
a2=a2?b8.bx(g,j,i,h):a7}a3=$.y_()
if(!a3.b.test(e))a3=c1==null?B.av:c1
else{a3=A.b([],t.k5)
a4=J.t(c1==null?B.av:c1)
while(a4.l()){a5=a4.gn()
a6=a5.a
a3.push(a6>32&&a6<256?new A.ag(0,a5.b,a5.c,a5.d,a5.e,a5.f):a5)}}return A.tQ(b,a2,A.nm(b7,c0),b9,c*a-d*a0>0,a3,A.Bb(b7,f,e,b7.j("FPDFTextObj_GetTextRenderMode",A.b([c0],b0),b1)===2),Math.abs(r)*a1,p,o)},
nm(a,b){return A.am(a,16,new A.nn(a,b),t.S)},
Ao(a,b){var s=b===0?0:a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],t.a),t.S)
if(s<=1)return""
return A.am(a,s,new A.o0(a,b,s),t.N)},
Bb(a,b,c,d){var s,r,q,p
if(b===0)return new A.dJ("plain",d,!1)
s=new A.oJ(a.j("FPDFFont_GetFlags",A.b([b],t.a),t.S))
r=B.h.u(c,A.ae("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe",!0,!1,!1))
q=d||s.$1(262144)||B.h.u(c,A.ae("bold|black|heavy",!0,!1,!1))
p=s.$1(64)||B.h.u(c,A.ae("italic|oblique",!0,!1,!1))
if(s.$1(1)||B.h.u(c,A.ae("mono|courier|consolas|menlo",!0,!1,!1)))s="fixed"
else{if(!r)s=s.$1(2)||B.h.u(c,A.ae("serif|times|georgia|garamond|cambria|palatino|roman|bookman",!0,!1,!1))
else s=!1
s=s?"serif":"plain"}return new A.dJ(s,q,p)},
u9(a,b,c){var s,r,q,p,o,n,m,l,k=t.a,j=t.S,i=a.j("FPDFText_LoadPage",A.b([b],k),j)
if(J.E(i,0))return B.cJ
s=A.x(j,t.ov)
try{n={}
r=a.j("FPDFText_CountChars",A.b([A.m(i)],k),j)
m=r
if(typeof m!=="number")return m.an()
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
A.am(a,48,new A.oD(n,a,i,o,c,s),t.P)
q=s
A.CH(new A.aB(q,A.h(q).i("aB<2>")))}finally{a.j("FPDFText_ClosePage",A.b([A.m(i)],k),t.n)}return s},
qh:function qh(a,b){this.a=a
this.b=b},
rD:function rD(a,b){this.a=a
this.b=b},
r8:function r8(a,b){this.a=a
this.b=b},
pY:function pY(a,b,c){this.a=a
this.b=b
this.c=c},
pX:function pX(a,b){this.a=a
this.b=b},
no:function no(a,b){this.a=a
this.b=b},
nr:function nr(a){this.a=a},
np:function np(a){this.a=a},
nq:function nq(a){this.a=a},
t5:function t5(a,b,c){this.a=a
this.b=b
this.c=c},
rp:function rp(a,b,c){this.a=a
this.b=b
this.c=c},
oa:function oa(a,b,c){this.a=a
this.b=b
this.c=c},
rZ:function rZ(a,b,c){this.a=a
this.b=b
this.c=c},
rY:function rY(a,b){this.a=a
this.b=b},
rW:function rW(a,b){this.a=a
this.b=b},
rX:function rX(){},
pp:function pp(a,b){this.a=a
this.b=b},
pq:function pq(a,b){this.a=a
this.b=b},
po:function po(){},
pr:function pr(a,b){this.a=a
this.b=b},
o_:function o_(a){this.a=a},
oU:function oU(){},
oV:function oV(){},
oW:function oW(){},
oX:function oX(){},
h1:function h1(a,b){this.a=a
this.b=b},
nn:function nn(a,b){this.a=a
this.b=b},
o0:function o0(a,b,c){this.a=a
this.b=b
this.c=c},
oJ:function oJ(a){this.a=a},
oD:function oD(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
oE:function oE(a,b,c){this.a=a
this.b=b
this.c=c},
xd(a,b){var s,r,q,p,o,n="ToUnicode"
A:{s=null
if(b instanceof A.y){r=b.a
s=r
break A}q=!1
if(t.f.b(b)){p=b.h(0,n)
if(p==null)o=b.v(n)
else o=!0
if(o)if(p instanceof A.y){r=p.a
q=a==="Font"}else r=s
else r=s}else r=s
if(q){s=r
break A}break A}return s},
uo(a,b){var s,r,q,p,o=A.a_(t.N)
for(s=A.a1(a.b,0,t.bJ),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.J())
if(!b.u(0,p.a)){p=p.b.y
if(p!=null)o.p(0,p)}}return o},
xj(a,b){var s,r,q,p,o,n,m,l=A.a_(t.N)
for(s=A.a1(a.b,0,t.bJ),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.J())
if(!b.u(0,p.a)){p=p.b.x
if(p!=null)l.p(0,p)}}for(s=a.a,r=s.gb5(),q=r.length,p=t.w,s=s.a,o=0;o<r.length;r.length===q||(0,A.w)(r),++o){n=r[o]
m=n.b
if(n.a==="BDC"){n=A.jp(m,p)
n=(n==null?null:n.a)===B.K}else n=!1
if(n){n=B.a.gI(m)
l.p(0,B.h.aB(B.k.ad(A.a2(s,n.b,n.c)),1))}}return l},
CS(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=a.a
if(new A.aB(j,A.h(j).i("aB<2>")).J(0,new A.t0()))A.Bx(j,e,c,b)
for(j=[new A.v("XObject",a.b),new A.v("Properties",a.c),new A.v("Font",a.d)],s=j.length,r=a.e,q=a.f,p=0;p<s;++p){o=j[p]
n=o.a
m=o.b
if(m.gM(m))continue
for(o=m.bw(A.BM(n,m,n==="Font"?q:r,e,d,b)),l=A.h(o),k=new A.cr(o,o.r,l.i("cr<1>")),k.c=o.e,l=l.c;k.l();){o=k.d
b.m(0,o==null?l.a(o):o,null)}}},
Bx(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a6.d
a4===$&&A.j()
a4=a4.h(0,"Root")
if(a4 instanceof A.y)a4=a6.h(0,a4.a)
a4.toString
s=t.f
r=s.a(a4).h(0,"StructTreeRoot")
if(r instanceof A.y)r=a6.h(0,r.a)
if(!s.b(r))return
q=A.b([],t.mr)
a4=t.S
p=A.a_(a4)
o=A.a_(a4)
a4=t.i5
n=A.b([new A.dI(-1,a3,r.h(0,"K"))],a4)
for(m=t.j,l=a6.b,k=a6.a;j=n.length,j!==0;){i={}
i.a=null
if(0>=j)return A.a(n,-1)
h=n.pop()
g=h.c
f=h.b
i.a=h.a
e=new A.pg(i,a5,q,p)
if(typeof g=="string"){e.$2(f,g)
continue}j=g instanceof A.y
if(j&&!o.p(0,g.a))continue
if(j){d=g.a
if(l.v(d)){d=l.h(0,d)
d.toString
d=new A.a5(k,d)
d.t()
d.t()
d.t()
d=d.V()
c=d}else c=a3}else c=g
if(m.b(c)){j=A.b([],a4)
for(d=J.t(c);d.l();){b=d.gn()
j.push(new A.dI(i.a,f,b))}B.a.C(n,j)}else if(s.b(c))if(c.v("MCID")){j=c.h(0,"Pg")
if(j==null)j=f
d=c.h(0,"MCID")
if(d instanceof A.y){d=d.a
if(l.v(d)){d=l.h(0,d)
d.toString
d=new A.a5(k,d)
d.t()
d.t()
d.t()
d=d.V()}else d=a3}e.$2(j,d)}else if(c.v("K")){j=j?g.a:a3
B.a.p(q,new A.fM(i.a,j,c))
j=c.h(0,"K")
d=c.h(0,"Pg")
if(d==null)d=f
B.a.p(n,new A.dI(q.length-1,d,j))}}for(a4=A.aE(p,p.r,p.$ti.c),s=t.G,m=t.N,l=t.X,k=a7.b,j=a4.$ti.c,d=a7.a;a4.l();){a=a4.d
if(a==null)a=j.a(a)
if(a>>>0!==a||a>=q.length)return A.a(q,a)
a0=q[a]
a1=a0.b
if(!B.bh.J(0,a0.c.gbv()))continue
if(a1==null)throw A.f(B.el)
if(k.v(a1)){a=k.h(0,a1)
a.toString
a=new A.a5(d,a)
a.t()
a.t()
a.t()
a=a.V()}else a=a3
a.toString
s.a(a)
a2=A.e4(m,l)
a2.C(0,a)
a2.cg(0,new A.pf())
a8.m(0,a1,a2)}},
BM(c9,d0,d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=new A.pQ(d4,d2),c3=t.S,c4=A.a_(c3),c5=A.b0(d3,c3),c6=A.a_(c3),c7=new A.pN(new A.pR(),A.x(c3,t.dV),c9,new A.pM(c2),d0,A.x(c3,t.y),d2),c8=A.x(c3,t.X)
c3=t.K
s=A.x(c3,t.hC)
r=A.x(c3,t.gi)
q=A.a_(c3)
for(c3=d3.length,p=t.t,o=t.f,n=d2.b,m=t.G,l=d2.a,k=0;k<d3.length;d3.length===c3||(0,A.w)(d3),++k){j=d3[k]
i={}
i.a=null
h=new A.y(j)
g=0
for(;;){f=!1
if(!(h instanceof A.y&&g<100))break
e=h.a
d=e===j
if(d)c=c2.$1(e)
else{b=c8.h(0,e)
if(b==null){b=c2.$1(e)
c8.m(0,e,b)
c=b}else c=b}if(!o.b(c))break
a=c.h(0,"Resources")
b=a instanceof A.y
if(b){a0=a.a
if(c8.h(0,a0)==null)c8.m(0,a0,c2.$1(a0))}a1=b?c8.h(0,a.a):a
if(m.b(a1)){c5.p(0,e)
if(b)c6.p(0,a.a)
f=b||!d
i.a=a1
break}h=c.h(0,"Parent");++g}d=i.a
if(d==null)continue
a2=d.h(0,c9)
if(a2 instanceof A.y)c6.p(0,a2.a)
i.b=null
d=i.a
if(f){b=s.h(0,d)
if(b==null){b=c7.$1(i.a)
s.m(0,d,b)
a3=b}else a3=b}else a3=c7.$1(d)
a4=i.b=a3.b
a5=a3.a
if(a4.gM(a4))continue
if(n.v(j)){d=n.h(0,j)
d.toString
d=new A.a5(l,d)
d.t()
d.t()
d.t()
d=d.V()}else d=null
d.toString
a6=A.cB(o.a(d).h(0,"Contents"))
a7=d1.h(0,j)
if(a7==null)if(a5)a7=null
else{d=i.a
d=new A.v(a6,f?d:A.cB(d))
b=r.h(0,d)
if(b==null){b=new A.pS(i,d2,j,c9).$0()
r.m(0,d,b)
d=b}else d=b
a7=d}if(!q.p(0,new A.v(i.b,a7)))continue
d=A.b([],p)
for(b=i.b.gaK(),b=b.gq(b),a0=!a5;b.l();){a8=b.gn()
a9=a8.a
e=a8.b
if(!a0||a7.u(0,a9))d.push(e)}c4.C(0,d)}for(c3=new A.a0(n,n.r,n.e,A.h(n).i("a0<1>")),p=t.j,n=c9==="Font",m=t.N,l=t.aA;c3.l();){d=c3.d
b0=A.b([new A.v(c2.$1(d),B.f)],l)
while(b=b0.length,b!==0){if(0>=b)return A.a(b0,-1)
b1=b0.pop()
b2=b1.a
b3=b1.b
if(n){b=J.u(b3)
b4=b.gk(b3)>1&&J.E(b.gI(b3),"ToUnicode")}else b4=!1
if(b4){b=J.u(b3)
b5=b.ai(b3,0,b.gk(b3)-1)}else b5=b3
if(o.b(b2)){b=A.b([],l)
for(a0=b2.gaK(),a0=a0.gq(a0);a0.l();){a8=a0.gn()
b6=a8.a
b2=a8.b
a8=A.r(b3,m)
a8.push(A.N(b6))
b.push(new A.v(b2,a8))}B.a.C(b0,b)}else if(p.b(b2)){b=A.b([],l)
for(a0=J.t(b2);a0.l();){b7=a0.gn()
a8=A.r(b3,m)
a8.push("")
b.push(new A.v(b7,a8))}B.a.C(b0,b)}else if(b2 instanceof A.y){b8=c5.u(0,d)
b9=c6.u(0,d)
b=b2.a
if(d0.u(0,b)){if(b8){a0=J.u(b5)
a0=a0.gk(b5)===3&&a0.h(b5,0)==="Resources"&&a0.h(b5,1)===c9}else a0=!1
c0=!0
if(!a0)if(b9){a0=J.u(b5)
if(a0.gk(b5)!==1)a0=a0.gk(b5)===2&&a0.h(b5,0)===c9
else a0=c0
c0=a0}else c0=!1
if(!c0)c4.p(0,b)}else if(c6.u(0,b)){b=!1
if(b8){a0=J.u(b5)
if(a0.h(b5,0)==="Resources")if(a0.gk(b5)!==1)b=a0.gk(b5)===2&&a0.h(b5,1)===c9
else b=!0}if(!b)if(b9){b=J.u(b5)
b=b.gk(b5)===1&&b.h(b5,0)===c9
c1=b}else c1=!1
else c1=!0
if(!c1)return d0}}}}return c4},
x7(a,b){var s,r=b.h(0,"XObject")
if(r instanceof A.y)r=a.h(0,r.a)
A:{if(t.f.b(r)){s=r.gaQ()
s=s.aN(s,a.gj1(),t.X).J(0,new A.rc())
break A}s=!1
break A}return s},
jw:function jw(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
t0:function t0(){},
pg:function pg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pf:function pf(){},
pQ:function pQ(a,b){this.a=a
this.b=b},
pM:function pM(a){this.a=a},
pR:function pR(){},
pN:function pN(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
pO:function pO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pP:function pP(a,b){this.a=a
this.b=b},
pS:function pS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rc:function rc(){},
tQ(a,b,c,d,e,f,g,h,i,j){return new A.S(d,i,j,a,e,h,b,f,c,g)},
vM(a){var s,r,q
t.T.a(a)
s=a.e
r=s.length
if(2>=r)return A.a(s,2)
q=!1
if(s[2]>0){if(3>=r)return A.a(s,3)
if(s[3]>0){s=a.a
s=s!==32&&s!==160}else s=q}else s=q
return s},
iP(a,b){var s,r,q,p,o,n,m,l,k,j=null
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
return new A.v(B.a.W(k,B.t),B.a.W(k,B.o))},
iN(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=A.BX(a2),a=A.b([],t.c),a0=t.v,a1=A.b([],a0)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.w)(b),++r){q=b[r]
if(!q.gbR()&&!q.gfJ())a1.push(q)}s=t.B
p=t.S
o=A.x(s,p)
for(B.a.a1(a1,new A.rr()),s=A.a1(a1,0,s),n=J.t(s.a),m=s.b,s=new A.A(n,m,A.h(s).i("A<1>"));s.l();){l=s.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.J())
o.m(0,l.b,l.a)}k=new A.rx()
B.a.a1(a1,new A.rs(k))
j=A.b([],t.cU)
i=new A.m3(a3,A.x(p,t.fL))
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
if(m.e===a1[h].e){s=m.gao()
if(!(h<a1.length))return A.a(a1,h)
n=a1[h].gao()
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
if(!s)break;++g}s=B.a.ai(a1,h,g)
B.a.a1(s,new A.rt())
B.a.p(j,A.zz(s,o))}for(a1=A.cM(j.length,p),a1=a1.gq(a1);a1.l();)B.a.C(a,A.B2(j,a1.gn(),i))
if(a.length>5000)return null
e=A.b([],a0)
d=A.zj(a)
for(a0=b.length,r=0;r<b.length;b.length===a0||(0,A.w)(b),++r){q=b[r]
if(!q.gbR()&&!q.gfJ())continue
c=d.js(q)
if(c!=null)J.aV(c,q)
else if(!q.gbR()&&q.r!=null)B.a.p(e,q)}B.a.C(a,A.B4(e))
if(a.length>5000||B.a.J(a,new A.ru()))return null
a0=A.b([],t.D)
for(a1=a.length,r=0;r<a.length;a.length===a1||(0,A.w)(a),++r){c=a[r]
J.uT(c,new A.rv())
a0.push(new A.b7(c))}B.a.a1(a0,new A.rw())
return a0},
BX(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=A.x(t.S,t.H)
for(s=t.B,r=A.a1(a8,0,s),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),o=t.u;r.l();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.q(A.J())
m=n.a
l=n.b
if(J.hl(l.w)||l.r==null)continue
for(n=[m-1,m+1],k=n.length,j=l.gc9(),i=null,h=0,g=0;g<k;++g){f=n[g]
e=!0
if(f>=0){d=a8.length
if(f<d){if(!(f>=0&&f<d))return A.a(a8,f)
e=!a8[f].gjk()}}if(e)continue
if(!(f>=0&&f<a8.length))return A.a(a8,f)
c=A.iP(a8[f].r,j)
b=c.a
a=c.b
e=l.gaF()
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
for(s=A.a1(a8,0,s),q=J.t(s.a),p=s.b,s=new A.A(q,p,A.h(s).i("A<1>"));s.l();){o=s.c
o=o>=0?new A.v(p+o,q.gn()):A.q(A.J())
m=o.a
l=o.b
if(a7.v(m)){o=a7.h(0,m)
o.toString
o=l.iZ(o)}else o=l
r.push(o)}s=r}return s},
zz(a,b){var s=t.gp,r=t.B
r=new A.h_(a,A.b([],s),A.b([],s),A.x(r,t.g),A.b([],t.u),A.x(r,t.S))
r.hh(a,b)
return r},
vZ(a,b,c){var s=a.a,r=b.a,q=c*0.2
return Math.abs(s[5]-r[5])>q||Math.abs(s[0]-r[0])>q},
zA(a){var s=new A.lJ(a)
return s.$1(A.xo())&&!s.$1(A.xn())&&!s.$1(A.uy())},
B2(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=t.ho
q=A.b([],r)
p=A.b([],r)
for(r=s.a,o=r.length,n=t.v,m=t.o1,l=p.$flags|0,k=t.dL,j=t.cL,i=0;i<r.length;r.length===o||(0,A.w)(r),++i){h=r[i]
g=m.a(new A.oA(h))
l&1&&A.l(p,16)
B.a.f1(p,g,!0)
f=A.v6(new A.O(p,m.a(new A.oB(h)),k),j)
if(f!=null&&!A.AV(a,b,f,h,c)){B.a.p(f.b,h)
f.c=Math.max(f.c,h.gbj())}else{B.a.ag(p,f)
B.a.p(q,new A.cs(s,A.b([h],n),h.gbj()))
B.a.p(p,B.a.gI(q))}}r=A.b([],t.c)
for(o=q.length,i=0;i<q.length;q.length===o||(0,A.w)(q),++i)B.a.C(r,A.BI(s,q[i].b))
return r},
AV(a,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(!(a0>=0&&a0<a.length))return A.a(a,a0)
s=a[a0]
r=B.a.gI(a1.b)
q=Math.max(r.f,a2.f)
p=s.cX(r,a2,a1.c)
if(a3.ji(a2,a1.c,p>=0.45))return!0
if(A.AJ(a,a0,a1.c,a2))return!0
o=p>=0.35
if(o){n=s.w
m=n.h(0,r)
m.toString
n=n.h(0,a2)
n.toString
l=p>=0.6?0:5
if(Math.abs(m-n)>l)return!0
if(p<0.6&&s.jl(p))return!1}k=s.f.h(0,a2)
if(k==null)return!1
for(n=q*12,m=a2.d,j=0,i=0,h=0,g=0;g<2;++g){f=B.b4[g]
e=a0+f
for(;;){if(!(e>=0&&e<a.length&&Math.abs(e-a0)<=3))break
if(!(e>=0&&e<a.length))return A.a(a,e)
d=a[e]
l=d.a
if(Math.abs(B.a.gD(l).d-m)>0.02)break
if(Math.abs(B.a.gD(l).gao()-a2.gao())>n)break
c=d.j9(k,q)
b=d.j7(k,q)
if(c)++j
if(b)++i
if(c||b)++h
if(o)l=j===2||i===2
else l=h===3
if(l)return!0
e+=f}}return!1},
AJ(a,b,c,d){var s,r,q,p,o,n,m,l=d.f,k=l*0.1
for(s=c-k,l*=0.6,r=d.d,q=0;q<2;++q){p=B.b4[q]
o=b+p
for(;;){if(!(o>=0&&o<a.length&&Math.abs(o-b)<=20))break
if(!(o>=0&&o<a.length))return A.a(a,o)
n=a[o]
m=n.a
if(Math.abs(B.a.gD(m).d-r)>0.02)break
if(Math.abs(B.a.gD(m).gao()-d.gao())>l)break
if(n.j6(s,d.gb0()+k))return!0
o+=p}}return!1},
BI(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.b([],t.u),a1=B.a.gD(a3).gbj()
for(s=A.a1(a3,0,t.B).av(0,1),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.J())
o=p.b
p=p.a-1
if(!(p>=0&&p<a3.length))return A.a(a3,p)
B.a.p(a0,a2.cX(a3[p],o,a1))
a1=Math.max(a1,o.gbj())}if(B.a.Z(a0,new A.pF()))return A.b([a3],t.c)
n=new A.pD()
m=n.$1(a0)
s=A.D(a3)
l=n.$1(new A.bo(a3,s.i("e<d>(1)").a(a2.gjz()),s.i("bo<1,d>")))
k=new A.pG()
s=t.v
j=A.b([A.b([B.a.gD(a3)],s)],t.c)
for(r=A.a1(a0,0,t.i),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),i=J.u(m),h=J.u(l);r.l();){g=r.c
g=g>=0?new A.v(p+g,q.gn()):A.q(A.J())
f=g.b
e=i.gk(m)+h.gk(l)-1
d=f*0.7
c=k.$2(l,d)
d=k.$2(m,d)
if(typeof d!=="number")return d.O()
b=d+c-1
if(!(e>=2&&i.gD(m)>f*0.9&&i.gI(m)<f*1.1&&h.gk(l)===0))a=(b>=3||c>0)&&b*3>=e*2
else a=!0
d=f<0.6||a
g=g.a+1
if(d){d=B.a.gI(j)
if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(d,a3[g])}else{if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(j,A.b([a3[g]],s))}}return j},
cy(a,b,c){var s,r,q=a.length
for(s=0;s<q;){r=B.b.a4(s+q,2)
if(!(r<a.length))return A.a(a,r)
if(b.$1(a[r]))s=r+1
else q=r}return s},
zj(a){var s,r,q,p,o,n,m,l=A.b([],t.iP)
for(s=a.length,r=t.i,q=0;q<a.length;a.length===s||(0,A.w)(a),++q){p=a[q]
o=J.a7(p)
n=o.gD(p)
m=o.aN(p,new A.le(),r).W(0,B.t)
l.push(new A.fU([o.aN(p,new A.lf(),r).W(0,B.o),n,p,m]))}B.a.a1(l,new A.lg())
return new A.ld(l,B.a.bH(a,0,new A.lh(),r))},
B4(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.c)
for(s=a.length,r=t.v,q=t.hI,p=0;p<a.length;a.length===s||(0,A.w)(a),++p){o=a[p]
n=A.jp(i,q)
m=!1
if(n!=null){l=J.a7(n)
if(Math.abs(l.gI(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gI(n).gao()-o.gao())<0.15*k){j=o.gaF()
k=Math.max(j.a,l.gI(n).gaF().a)-Math.min(j.b,l.gI(n).gaF().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.aV(n,o)
else B.a.p(i,A.b([o],r))}return i},
bb(a){var s
A.m(a)
s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
b9(a){var s
A.m(a)
s=!0
if(!(a>=1424&&a<=2303&&!A.cz(a)&&a!==1548&&a!==1642))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
cz(a){var s
A.m(a)
s=!0
if(!(a>=48&&a<=57))if(a!==178)if(a!==179)if(a!==185)if(!(a>=1632&&a<=1641))if(a!==1643)if(a!==1644)s=a>=1776&&a<=1785
return s},
bh(a){var s
A.m(a)
s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.bb(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
wq(a){A.m(a)
return a>=1568&&a<=1749&&!A.bb(a)&&!A.cz(a)},
AR(a){var s
A.m(a)
if(!(a>=1569&&a<=1573))s=a>=1583&&a<=1586||B.e_.u(0,a)
else s=!0
return s},
vY(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.iP(o,b.gc9())
s.toString
break A}s=a.c
r=a.d
r=new A.v(b.bh(s,r),b.bh(s,r))
s=r
break A}return s},
nj(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
wu(a){var s
A.m(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
D5(a){var s,r,q,p,o,n,m,l,k,j=A.wI(a),i=j.c,h=j.b
if(!j.a)return new A.v("",h)
s=new A.t9()
r=A.D(i)
q=r.i("O<1>")
r=A.r(new A.O(i,r.i("k(1)").a(new A.t8(s)),q),q.i("e.E"))
p=A.BG(r,a)
o=new A.bd("")
for(r=i.length,n=!1,m=0,l=0;l<i.length;i.length===r||(0,A.w)(i),++l){k=i[l]
n=n||k.x||s.$1(k)
if(s.$1(k))continue
if(m>0){q=p.h(0,m)
if(q==null)q=n?1:0
q=B.h.a6(" ",q)
o.a+=q}q=A.bQ(k.y,0,null)
o.a+=q;++m
n=!1}return new A.v(B.h.ci(o.B(0)),h)},
BG(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6
if(a7.length===0)return B.b8
s=a8.a
r=t.i
q=J.a7(s)
p=q.aN(s,new A.pA(),r).W(0,B.o)
o=t.cb
n=A.r(A.a1(a7,0,t.x),o)
B.a.a1(n,new A.pB())
m=A.b([0],t.u)
l=B.a.gD(n).b.c
for(k=A.aD(n,1,null,A.D(n).c),j=k.$ti,k=new A.au(k,k.gk(0),j.i("au<W.E>")),j=j.i("W.E");k.l();){i=k.d
h=(i==null?j.a(i):i).b
B.a.p(m,(h.b-l)/p)
l=Math.max(l,h.c)}if(!B.a.J(m,new A.pC()))return B.b8
k=a7.length
j=t.S
g=A.b5(k,0,!1,j)
for(o=A.a1(n,0,o),n=J.t(o.a),i=o.b,o=new A.A(n,i,A.h(o).i("A<1>"));o.l();){f=o.c
f=f>=0?new A.v(i+f,n.gn()):A.q(A.J())
B.a.m(g,f.b.a,f.a)}o=a7.length+1
e=A.b5(o,0,!1,j)
n=a7.length+1
d=A.b5(n,0,!1,j)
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
B.a.m(d,a,d[a]-c)}a0=q.gD(s).y.a==="fixed"?0.6:0.25
a1=A.x(j,j)
for(s=A.a1(m,0,r),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>")),a2=0,a3=0,a4=0;s.l();){k=s.c
k=k>=0?new A.v(q+k,r.gn()):A.q(A.J())
a5=k.a
a6=k.b
if(!(a5>=0&&a5<o))return A.a(e,a5)
a2+=e[a5]
if(!(a5<n))return A.a(d,a5)
a3+=d[a5]
if(a6>1.3&&a2===1&&a4<=1e4){k=B.c.au(Math.min(1000,a6/a0))
a1.m(0,a3,k)
a4+=k}}return a1},
xe(a){var s=A.wI(a).c,r=A.D(s)
return new A.V(s,r.i("+box,ids,isAfterGap,text(i<d>,i<c>,k,n)(1)").a(new A.rz()),r.i("V<1,+box,ids,isAfterGap,text(i<d>,i<c>,k,n)>"))},
wI(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=a8.a,a7=A.r(a6,t.B)
B.a.a1(a7,new A.p8())
s=t.t
r=A.b([],s)
for(q=a7.length,p=0;p<a7.length;a7.length===q||(0,A.w)(a7),++p)for(o=J.t(a7[p].w);o.l();)r.push(o.gn().a)
q=t.U
o=t.fT
n=new A.O(r,q.a(A.xn()),o).gk(0)
m=new A.O(r,q.a(A.uy()),o).gk(0)
o=t.jN
l=A.b([],o)
for(r=a7.length,q=m>0,p=0;p<a7.length;a7.length===r||(0,A.w)(a7),++p){k=a7[p]
for(j=J.t(k.w),i=k.a,h=null,g=null;j.l();){f=j.gn()
e=!1
if(q)if(h!=null)if(f.a===32){e=f.e
if(2>=e.length)return A.a(e,2)
e=e[2]===0}if(e){g=B.a.gI(l)
continue}d=!1
if(h!=null)if(g==null){if(h.c===f.c)if(h.d===f.d)e=h.b===f.b-1||A.bb(h.a)||A.bb(f.a)
else e=d
else e=d
d=e}if(d)B.a.gI(l).jm(0,f,k)
else{c=A.vY(f,k)
e=A.b([i],s)
b=f.b
b=new A.a8(f,c.a,c.b,e,b,b,f.f,A.b([A.nj(f.a)],s))
b.w=g
B.a.p(l,b)}h=f
g=null}}for(a7=l.length,p=0;p<l.length;l.length===a7||(0,A.w)(l),++p)l[p].ju()
a7=J.a7(a6)
a=a7.aN(a6,new A.p9(),t.i).W(0,B.o)
a0=A.BR(l,a)
if(m<=n)if(q){s=A.BL(l)||a0.length!==0
a1=s}else a1=!1
else a1=!0
s=A.b([],o)
for(r=l.length,p=0;q=l.length,p<q;l.length===r||(0,A.w)(l),++p){a2=l[p]
if(B.a.Z(a2.y,A.CL()))s.push(a2)}a3=q!==0&&!a7.J(a6,new A.pa())
r=A.b([],t.u)
for(a6=a7.gq(a6);a6.l();){a7=a6.gn()
if(a7.gbR()&&J.hk(a7.w))r.push(a7.gaF().a)}B.a.aY(r)
if(m===0){for(a6=a0.length,p=0;p<a0.length;a0.length===a6||(0,A.w)(a0),++p){a7=a0[p].y
r=B.a.gD(a7)
a2=B.a.af(B.j,r)
if(!(a2<0)){r=(a2^1)>>>0
if(!(r<12))return A.a(B.j,r)
r=B.j[r]}B.a.sD(a7,r)}for(a4=1;a4<s.length;++a4){a6=s[a4]
a6.x=A.u5(s[a4-1],a6,a,!1)}a5=s}else a5=A.AA(s,r,a,a1)
return new A.fO(a3,a1,a5)},
BR(a,b){var s,r,q,p,o,n,m,l=A.D(a),k=l.i("O<1>"),j=A.r(new A.O(a,l.i("k(1)").a(new A.q_()),k),k.i("e.E"))
B.a.a1(j,A.iO())
l=j.length
if(l!==2)return B.au
if(0>=l)return A.a(j,0)
s=j[0]
if(1>=l)return A.a(j,1)
r=j[1]
q=B.a.gD(s.y)
if(B.a.af(B.j,q)<=5)l=B.a.u(B.j,q)&&(B.a.af(B.j,q)&1)===0||B.a.gD(r.y)!==A.wF(B.j,q)
else l=!0
if(l)return B.au
l=A.r(a,t.x)
B.a.a1(l,A.iO())
p=B.a.af(l,s)
o=B.a.af(l,r)
l=new A.pZ(l,b)
n=B.a.Z(A.b([l.$2(p,1),l.$2(o,-1)],t.kN),new A.q0())
m=l.$2(p,-1)==null||l.$2(o,1)==null
return n&&m?j:B.au},
BL(a){var s,r,q,p,o,n,m,l=A.r(a,t.x)
B.a.a1(l,A.iO())
s=B.a.fM(l,new A.pJ())
if(s>=0){if(!(s>=0&&s<l.length))return A.a(l,s)
r=!A.b9(l[s].a.a)}else r=!0
if(r)return!1
r=A.D(l).c
q=A.aD(l,s+1,null,r)
p=q.$ti
o=p.i("V<W.E,c>")
n=new A.V(q,p.i("c(W.E)").a(new A.pK()),o)
m=(n.d9(0,o.i("k(W.E)").a(A.CK())).gk(0)&1)===1&&A.aD(l,0,A.er(s,"count",t.S),r).J(0,new A.pL())
return n.J(0,A.xo())&&!m},
u5(a,b,c,d){var s,r,q,p
if(a.gbA()||b.gbA())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.e<b.e?new A.v(a,b):new A.v(b,a)
q=r.b
if(q.e!==r.a.f+1)return s>c*0.25
if(B.a.J(A.b([a,b],t.jN),new A.o7())&&d)return s>c*0.2
if(q.r)p=s>c*(d?0.1:0.05)
else p=!1
return p},
D8(a,b){var s,r,q,p,o,n,m,l,k,j,i
for(s=A.D(a),r=s.c,s=s.i("bu<1>"),q=0;q<a.length;q=p+1){p=B.a.jd(a,new A.tb(),q)
if(p<0)p=a.length
A.bc(q,p,a.length)
o=new A.bu(a,q,p,s)
o.cp(a,q,p,r)
if(!o.J(0,A.uy()))continue
for(o=p-1,n=q,m=null;n<p;++n){if(!(n>=0&&n<a.length))return A.a(a,n)
l=a[n]
if(A.b9(l))m=!0
if(A.bh(l))m=!1
k=B.a.af(B.j,l)
if(k<0)j=l
else{l=(k^1)>>>0
if(!(l<12))return A.a(B.j,l)
l=B.j[l]
j=l}k=B.a.af(B.aq,j)
if(!(k<0)){l=(k^1)>>>0
if(!(l<6))return A.a(B.aq,l)
j=B.aq[l]}if(!(n<a.length))return A.a(a,n)
if(j===a[n])continue
if(m==null){l=b.$1(B.a.fN(a,new A.tc(),o))
i=b.$1(n)
if(typeof l!=="number")return l.ba()
if(typeof i!=="number")return A.B(i)
m=l<i}if(m)B.a.m(a,n,j)}}},
CH(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.b([],t.c7),f=new A.rG()
for(s=a.a,s=new A.ax(s,s.r,s.e,a.$ti.i("ax<1>")),r=t.t,q=0;s.l();){p=s.d
for(o=J.u(p),n=0;n<o.gk(p);n=k){m=o.h(p,n)
l=n+1
k=l
for(;;){if(!(k<o.gk(p)&&A.Ax(m,o.h(p,k))))break;++k}if(k===l)continue
j=A.b([],r)
for(i=o.bJ(p,n,k),i=i.gq(i);i.l();)j.push(i.gn().a)
if(!B.a.J(j,A.CJ()))continue
h=A.B0(j)
j=h==null
if(j)B.a.p(g,new A.cu(p,n,k))
if(!j)q+=h?1:-1
if(h===!0)f.$1(new A.cu(p,n,k))}}if(q>0)B.a.a2(g,f)},
Ax(a,b){var s,r,q,p,o=!1
if(a.c===b.c)if(a.d===b.d){o=A.b([],t.d)
for(s=a.e,r=b.e,q=0;q<4;++q){if(!(q<s.length))return A.a(s,q)
p=s[q]
if(!(q<r.length))return A.a(r,q)
o.push(p===r[q])}o=B.a.Z(o,new A.o9())}return o},
B0(a){var s,r,q,p,o,n
if(A.bb(B.a.gD(a))!==A.bb(B.a.gI(a)))return A.bb(B.a.gD(a))
s=A.b([],t.t)
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.w)(a),++q){p=a[q]
if(!A.bb(p))s.push(p)}if(s.length>2&&B.a.gD(s)===1607)return!0
if(s.length>2&&B.a.gI(s)===1607)return!1
r=t.S
o=A.aD(s,0,A.er(s.length-1,"count",r),r).J(0,A.xp())
n=!A.aD(s,1,null,r).J(0,A.xp())
return!o===n?null:n},
AK(a){return B.a.u(B.j,A.m(a))},
D9(a){return A.wF(B.j,A.m(a))},
wF(a,b){var s,r=B.a.af(a,b)
if(r<0)s=b
else{s=(r^1)>>>0
if(!(s<a.length))return A.a(a,s)
s=a[s]}return s},
A0(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.ac((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.e-b.e},
Bj(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.cy(a,new A.oN(b),t.x),i=j-1,h=a.length,g=c/2,f=null,e=1/0,d=1/0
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
uc(a,b,c){var s,r,q,p,o=new A.oT(a),n=A.b([],t.t),m=A.b([],t.hD)
for(s=J.t(b.a),r=new A.bv(s,b.b,b.$ti.i("bv<1>"));r.l();){q=s.gn()
if(c.$1(q)){if(n.length===63)break
B.a.p(n,q)
continue}p=B.a.fM(n,new A.oS(o,q))
if(p<0)continue
if(!(p<n.length))return A.a(n,p)
B.a.p(m,new A.v(n[p],q))
B.a.sk(n,p)}return m},
BU(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=t.S,b=A.x(c,c)
for(s=a0.length,r=A.D(a),q=r.c,r=r.i("bu<1>"),p=0;p<a0.length;a0.length===s||(0,A.w)(a0),++p){o=a0[p]
n=o.a
m=o.b
A.bc(n,m,a.length)
o=new A.bu(a,n,m,r)
o.cp(a,n,m,q)
if(o.J(0,new A.q1()))b.m(0,m,n)}l=A.x(c,t.y)
k=a.length
j=A.b5(k,0,!1,c)
for(c=a.length,i=c-1,h=k;i>=0;--i){B.a.m(j,i,h)
c=a.length
if(!(i<c))return A.a(a,i)
if(A.bh(a[i].a.a))h=i}for(i=c-1,c=a1.length,g=null;i>=0;--i){if(!(i<a.length))return A.a(a,i)
f=a[i].a.a
e=b.h(0,i)
if(e!=null){if(e>>>0!==e||e>=c)return A.a(a1,e)
s=a1[e]
d=s!=null&&A.b9(s)
if(e>>>0!==e||e>=k)return A.a(j,e)
s=!1
if(j[e]>i)if(g!=null)s=g||d
l.m(0,e,s)
l.m(0,i,s)}if(A.bh(f)||l.h(0,i)===!1)g=null
else if(A.b9(f)||A.cz(f))g=g==null?A.b9(f):g}return l},
B3(a,b,c,d){var s,r,q,p,o,n,m,l,k,j
for(s=d.length,r=0;r<2;++r){q=B.cj[r]
p=q>0
o=p?0:a.length-1
n=!1
for(;;){if(!(o>=0&&o<a.length))break
A:{if(!(o>=0&&o<a.length))return A.a(a,o)
m=a[o]
if(A.cz(m.a.a)){if(!(o<s))return A.a(d,o)
n=d[o]
break A}l=o-q
k=!1
if(n){m=B.a.gD(m.y)
j=!0
if(!(m>=35&&m<=37))if(!(m>=162&&m<=165))if(m!==176)if(m!==177)if(m!==1642)if(!(m>=8240&&m<=8244))m=m>=8352&&m<=8399
else m=j
else m=j
else m=j
else m=j
else m=j
else m=j
if(m){m=a.length
if(p){if(!(l>=0&&l<m))return A.a(a,l)
j=a[l]
if(!(o<m))return A.a(a,o)
j=c.$2(j,a[o])
m=j}else{if(!(o<m))return A.a(a,o)
j=a[o]
if(!(l>=0&&l<m))return A.a(a,l)
j=c.$2(j,a[l])
m=j}m=!m
n=m}else n=k}else n=k
if(n)B.a.m(b,o,!1)}o+=q}}},
AO(a,b,c,d){var s,r,q,p,o
if(b===0||b===a.length-1)return!1
s=b-1
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=a[s]
if(A.cz(q.a.a)){p=b+1
if(!(p>=0&&p<r))return A.a(a,p)
p=!A.cz(a[p].a.a)}else p=!0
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
if(!B.e0.u(0,o)){r=!1
if(B.dU.u(0,o)){q=d.length
if(!(s<q))return A.a(d,s)
if(d[s]){s=b+1
if(!(s<q))return A.a(d,s)
s=d[s]}else s=r}else s=r}else s=!0
return s},
AA(d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=t.jN,d5=A.b([],d4),d6=A.b([],d4)
for(s=d7.length,r=0;r<d7.length;d7.length===s||(0,A.w)(d7),++r){q=d7[r]
B.a.p(A.bb(q.a.a)?d6:d5,q)}s=t.ar
p=A.r(new A.O(d5,t.gx.a(new A.oe()),s),s.i("e.E"))
B.a.a1(p,A.iO())
if(p.length===0)return d7
s=A.D(p)
o=new A.V(p,s.i("d(1)").a(new A.of()),s.i("V<1,d>")).W(0,B.o)
B.a.a1(d6,new A.og())
for(s=d6.length,r=0;r<d6.length;d6.length===s||(0,A.w)(d6),++r){n=d6[r]
m=A.Bj(p,(n.b+n.c)/2,o)
B.a.C(m.y,n.y)
B.a.C(m.d,n.d)}B.a.a1(d5,A.iO())
s=A.b([],t.oa)
for(l=d5.length,r=0;r<d5.length;d5.length===l||(0,A.w)(d5),++r){k=d5[r].a.a
if(A.b9(k))k=!0
else k=A.bh(k)||A.cz(k)?!1:d3
s.push(k)}j=new A.os(d8,d9,d8.length!==0||B.a.J(d5,new A.ok()))
i=new A.oc(d5,j,s)
l=t.t
k=A.b([],l)
for(h=t.x,g=A.a1(d5,0,h),f=J.t(g.a),e=g.b,g=new A.A(f,e,A.h(g).i("A<1>"));g.l();){d=g.c
d=d>=0?new A.v(e+d,f.gn()):A.q(A.J())
if(B.a.u(B.j,B.a.gD(d.b.y)))k.push(d.a)}c=new A.oy(d5)
b=new A.ox(c,e0,i)
g=d5.length
f=t.I
a=A.b5(g,d3,!1,f)
e=d5.length
a0=A.b5(e,d3,!1,f)
for(a1=1;a1<d5.length;++a1){f=a1-1
d=d5[f].a.a
if(A.b9(d)||A.bh(d))f=d
else{if(!(f<g))return A.a(a,f)
f=a[f]}B.a.m(a,a1,f)
f=d5.length
a2=f-1-a1
d=a2+1
if(!(d>=0))return A.a(d5,d)
f=d5[d].a.a
if(!(A.b9(f)||A.bh(f))){if(!(d<e))return A.a(a0,d)
f=a0[d]}B.a.m(a0,a2,f)}f=A.b([],l)
for(e=k.length,r=0;r<k.length;k.length===e||(0,A.w)(k),++r){a1=k[r]
if(B.a.J(A.b([-1,1],l),new A.ol(i,a1,s)))f.push(a1)}if(e0&&B.a.Z(f,b)&&B.a.J(f,c)&&!B.a.Z(f,c))for(f=k.length,r=0;r<k.length;k.length===f||(0,A.w)(k),++r){a1=k[r]
if(!(a1>=0&&a1<d5.length))return A.a(d5,a1)
e=d5[a1].y
d=B.a.gD(e)
q=B.a.af(B.j,d)
if(!(q<0)){d=(q^1)>>>0
if(!(d<12))return A.a(B.j,d)
d=B.j[d]}B.a.sD(e,d)}a3=A.b([],t.hD)
if(!e0){a4=new A.ow(d5,b)
a5=new A.ou(a,a0)
a6=B.a.Z(k,a4)
a7=new A.od(d5)
f=t.U
e=t.fT
d=A.uc(d5,new A.O(k,f.a(a7),e),new A.om(c,a4))
a8=A.D(d)
B.a.C(a3,new A.O(d,a8.i("k(1)").a(new A.on(a6,a4,a5)),a8.i("O<1>")))
a8=A.a_(t.S)
for(d=a3.length,r=0;r<a3.length;a3.length===d||(0,A.w)(a3),++r){a9=a3[r]
a8.C(0,A.b([a9.a,a9.b],l))}B.a.C(a3,A.uc(d5,new A.O(k,f.a(new A.oo(a7,a8)),e),c))
f=A.b([],l)
for(e=a3.length,r=0;r<a3.length;a3.length===e||(0,A.w)(a3),++r){d=a3[r]
b0=d.a
b1=d.b
d=A.b([],l)
if(!c.$1(b0))d.push(b0)
if(c.$1(b1))d.push(b1)
B.a.C(f,d)}for(l=k.length,e=!a6,r=0;r<k.length;k.length===l||(0,A.w)(k),++r){a1=k[r]
d=!1
if(!a7.$1(a1))if(a4.$1(a1))d=!e||a5.$1(a1)
if(d)f.push(a1)}for(l=f.length,r=0;r<f.length;f.length===l||(0,A.w)(f),++r){a1=f[r]
if(!(a1>=0&&a1<d5.length))return A.a(d5,a1)
e=d5[a1].y
d=B.a.gD(e)
q=B.a.af(B.j,d)
if(!(q<0)){d=(q^1)>>>0
if(!(d<12))return A.a(B.j,d)
d=B.j[d]}B.a.sD(e,d)}e0=!1}if(e0){b2=A.x(t.S,t.y)
for(l=k.length,r=0;r<k.length;k.length===l||(0,A.w)(k),++r){a1=k[r]
if(J.E(i.$2(a1,1),2)){f=a1+1
if(!(f>=0&&f<s.length))return A.a(s,f)
f=s[f]
f.toString
b3=!f}else b3=!1
if(J.E(i.$2(a1,-1),2)){f=a1-1
if(!(f>=0&&f<s.length))return A.a(s,f)
f=s[f]
f.toString
b4=!f}else b4=!1
if(b3||b4)b2.m(0,a1,!(c.$1(a1)?b3:b4))}for(l=A.uc(d5,new A.O(k,t.U.a(new A.op(d5)),t.fT),new A.oq(c)),f=l.length,r=0;r<l.length;l.length===f||(0,A.w)(l),++r){e=l[r]
b0=e.a
b1=e.b
if(b2.h(0,b0)!=null&&b2.h(0,b1)!=null&&b2.h(0,b0)!=b2.h(0,b1)){b2.m(0,b1,!0)
b2.m(0,b0,!0)}}b2.a2(0,new A.or(s))}l=d5.length
f=t.y
b5=A.b5(l,e0,!1,f)
b6=e0?B.cI:A.BU(d5,a3,a)
b6.a2(0,new A.oh(s))
e=!e0
a1=0
b7=-1
b8=!1
for(;;){d=d5.length
if(!(a1<d&&e))break
A:{if(!(a1<d))return A.a(d5,a1)
b9=d5[a1].a.a
if(A.bh(b9)||b6.h(0,a1)===!1){if(!A.bh(b9)){if(!(a1<g))return A.a(a,a1)
d=a[a1]
b8=d!=null&&A.b9(d)}else b8=!1
b7=-1}if(!(a1<s.length))return A.a(s,a1)
if(s[a1]!==!0)d=!(b8&&A.cz(b9))
else d=!1
if(d)break A
if(b7>=0)B.a.aD(b5,b7,a1,!0)
B.a.m(b5,a1,!0)
b7=a1}++a1}for(d=k.length,r=0;r<k.length;k.length===d||(0,A.w)(k),++r){a1=k[r]
if(e){if(!(a1>=0&&a1<l))return A.a(b5,a1)
a8=b5[a1]}else a8=!1
if(a8){if(!(a1>=0&&a1<d5.length))return A.a(d5,a1)
a8=d5[a1].y
a9=B.a.gD(a8)
q=B.a.af(B.j,a9)
if(!(q<0)){a9=(q^1)>>>0
if(!(a9<12))return A.a(B.j,a9)
a9=B.j[a9]}B.a.sD(a8,a9)}}k=d5.length
c0=A.b5(k,!1,!1,f)
for(a1=0;d=s.length,a1<d;a1=c1+1){c1=a1
for(;;){if(c1<d){if(!(c1>=0&&c1<l))return A.a(b5,c1)
a8=b5[c1]&&s[c1]!==!0}else a8=!1
if(!a8)break;++c1}if(!B.a.J(B.a.ai(d5,a1,c1),new A.oi()))B.a.aD(c0,a1,c1,!0)}c2=A.b5(d5.length,!0,!1,f)
for(a1=d5.length-1,c3=d3;a1>=0;--a1){if(!(a1<d5.length))return A.a(d5,a1)
b9=d5[a1].a.a
if(A.b9(b9)||A.bh(b9)){c3=!0
if(!(b9>=1536&&b9<=2303))if(!(b9>=64336&&b9<=65023)){f=b9>=65136&&b9<=65276
c3=f}}if(!(a1<l))return A.a(b5,a1)
if(!b5[a1])c3=d3
if(c3==null)if(e){if(!(a1<g))return A.a(a,a1)
f=a[a1]
if(f!=null){b4=!0
if(!(f>=1536&&f<=2303))if(!(f>=64336&&f<=65023))f=f>=65136&&f<=65276
else f=b4
else f=b4}else f=!1
b4=f}else b4=!1
else b4=c3
if(b4){if(!(a1<k))return A.a(c0,a1)
f=c0[a1]}else f=!1
if(!f)f=!(b9>=1632&&b9<=1644)
else f=!1
B.a.m(c2,a1,f)}A.B3(d5,s,j,c2)
for(a1=0;g=s.length,a1<g;++a1){if(!(a1>=0))return A.a(s,a1)
if(s[a1]!=null)continue
c1=a1
for(;;){f=c1<g
if(!(f&&s[c1]==null))break;++c1}c4=a1>0?s[a1-1]:e0
c5=f?s[c1]:e0
if(!(a1<k))return A.a(c0,a1)
if(c0[a1])c6=!(c1===a1+1&&A.AO(d5,a1,j,c2))
else c6=!1
for(g=c4==c5,f=!c6,n=a1;n<c1;++n){if(g&&f)e=c4
else{if(!(n<l))return A.a(b5,n)
e=b5[n]}B.a.m(s,n,e)}a1=c1-1}c7=A.b([],d4)
for(g=t.dx,f=t.d,e=t.fx,a1=0,c1=0;d=d5.length,a1<d;a1=c1){for(;;){if(c1<d){if(!(c1>=0&&c1<l))return A.a(b5,c1)
a8=b5[c1]
if(!(a1>=0&&a1<l))return A.a(b5,a1)
a8=a8===b5[a1]}else a8=!1
if(!a8)break;++c1}c8=A.b([],g)
c9=A.b([],f)
for(d0=a1;d0<c1;++d0){if(!(d0>=0&&d0<s.length))return A.a(s,d0)
d=s[d0]
d.toString
if(d0>0){a8=d0-1
a9=d5.length
if(!(a8<a9))return A.a(d5,a8)
a8=d5[a8]
if(!(d0<a9))return A.a(d5,d0)
d1=j.$2(a8,d5[d0])}else d1=!1
if(d0!==a1){a8=d0-1
if(!(a8>=0&&a8<s.length))return A.a(s,a8)
if(d===s[a8]){a8=!1
if(d1)if(!d){if(!(d0<k))return A.a(c0,d0)
a8=c0[d0]}}else a8=!0}else a8=!0
if(a8){if(!(d0<d5.length))return A.a(d5,d0)
B.a.p(c8,A.b([d5[d0]],d4))
B.a.p(c9,d1)}else{a8=d5.length
if(d){a9=d0-1
if(!(a9>=0&&a9<a8))return A.a(d5,a9)
a9=d5[a9]
a8=a9}else{if(!(d0<a8))return A.a(d5,d0)
a8=d5[d0]}a8.x=d1
if(d){d=B.a.gI(c8)
if(!(d0<d5.length))return A.a(d5,d0)
B.a.e_(d,0,d5[d0])}else{d=B.a.gI(c8)
if(!(d0<d5.length))return A.a(d5,d0)
B.a.p(d,d5[d0])}}}for(d2=0;d2<c8.length;++d2){d=B.a.gD(c8[d2])
if(!(a1>=0&&a1<l))return A.a(b5,a1)
a8=b5[a1]?(d2+1)%c8.length:d2
if(!(a8<c9.length))return A.a(c9,a8)
d.x=c9[a8]}if(!(a1>=0&&a1<l))return A.a(b5,a1)
d=b5[a1]?new A.aR(c8,e):c8
B.a.C(c7,J.uQ(d,new A.oj(),h))}return c7},
ag:function ag(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
S:function S(a,b,c,d,e,f,g,h,i,j){var _=this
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
kd:function kd(a){this.a=a},
kb:function kb(){},
kc:function kc(a){this.a=a},
ke:function ke(){},
kj:function kj(){},
kf:function kf(){},
kg:function kg(){},
kh:function kh(a){this.a=a},
ki:function ki(){},
b7:function b7(a){this.a=a},
k3:function k3(a){this.a=a},
k4:function k4(a){this.a=a},
k5:function k5(){},
k6:function k6(){},
k7:function k7(){},
k8:function k8(){},
k9:function k9(){},
ka:function ka(){},
rr:function rr(){},
rx:function rx(){},
rs:function rs(a){this.a=a},
rt:function rt(){},
ru:function ru(){},
rq:function rq(){},
rv:function rv(){},
rw:function rw(){},
h_:function h_(a,b,c,d,e,f){var _=this
_.a=a
_.c=_.b=$
_.d=b
_.e=c
_.f=d
_.r=e
_.w=f},
lM:function lM(){},
lN:function lN(){},
lO:function lO(){},
lP:function lP(){},
lQ:function lQ(){},
lR:function lR(a){this.a=a},
lY:function lY(a,b){this.a=a
this.b=b},
lZ:function lZ(a,b){this.a=a
this.b=b},
m_:function m_(a,b,c){this.a=a
this.b=b
this.c=c},
lV:function lV(a,b){this.a=a
this.b=b},
lW:function lW(a,b){this.a=a
this.b=b},
lX:function lX(a,b){this.a=a
this.b=b},
lJ:function lJ(a){this.a=a},
lL:function lL(a){this.a=a},
lK:function lK(a){this.a=a},
lS:function lS(a){this.a=a},
lT:function lT(a){this.a=a},
lU:function lU(a){this.a=a},
m0:function m0(a){this.a=a},
m1:function m1(a){this.a=a},
m2:function m2(a,b){this.a=a
this.b=b},
oA:function oA(a){this.a=a},
oB:function oB(a){this.a=a},
pF:function pF(){},
pD:function pD(){},
pE:function pE(){},
pG:function pG(){},
pH:function pH(a){this.a=a},
cs:function cs(a,b,c){this.a=a
this.b=b
this.c=c},
m3:function m3(a,b){this.a=a
this.b=b
this.c=0},
m4:function m4(){},
m5:function m5(a){this.a=a},
ld:function ld(a,b){this.a=a
this.b=b},
le:function le(){},
lf:function lf(){},
lg:function lg(){},
lh:function lh(){},
li:function li(a,b,c){this.a=a
this.b=b
this.c=c},
a8:function a8(a,b,c,d,e,f,g,h){var _=this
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
lA:function lA(){},
lB:function lB(a){this.a=a},
lC:function lC(a){this.a=a},
lD:function lD(){},
t9:function t9(){},
ta:function ta(){},
t8:function t8(a){this.a=a},
pA:function pA(){},
pB:function pB(){},
pC:function pC(){},
rz:function rz(){},
p8:function p8(){},
p9:function p9(){},
pa:function pa(){},
q_:function q_(){},
pZ:function pZ(a,b){this.a=a
this.b=b},
q0:function q0(){},
pJ:function pJ(){},
pK:function pK(){},
pL:function pL(){},
o7:function o7(){},
tb:function tb(){},
tc:function tc(){},
rG:function rG(){},
o9:function o9(){},
oN:function oN(a){this.a=a},
oT:function oT(a){this.a=a},
oS:function oS(a,b){this.a=a
this.b=b},
q1:function q1(){},
oe:function oe(){},
of:function of(){},
og:function og(){},
ok:function ok(){},
os:function os(a,b,c){this.a=a
this.b=b
this.c=c},
ot:function ot(a){this.a=a},
oc:function oc(a,b,c){this.a=a
this.b=b
this.c=c},
oy:function oy(a){this.a=a},
ox:function ox(a,b,c){this.a=a
this.b=b
this.c=c},
ol:function ol(a,b,c){this.a=a
this.b=b
this.c=c},
ow:function ow(a,b){this.a=a
this.b=b},
ou:function ou(a,b){this.a=a
this.b=b},
ov:function ov(){},
od:function od(a){this.a=a},
om:function om(a,b){this.a=a
this.b=b},
on:function on(a,b,c){this.a=a
this.b=b
this.c=c},
oo:function oo(a,b){this.a=a
this.b=b},
op:function op(a){this.a=a},
oq:function oq(a){this.a=a},
or:function or(a){this.a=a},
oh:function oh(a){this.a=a},
oi:function oi(){},
oj:function oj(){},
z4(a,b,c,d){var s,r=A.iN(b,B.aw)
if(r==null)r=B.a5
s=A.D(b)
return new A.fo(r,A.vK(new A.V(b,s.i("i<ag>(1)").a(new A.jX()),s.i("V<1,i<ag>>"))),a,A.vK(d),c)},
vK(a){var s,r,q,p,o=A.b([],t.b)
for(s=J.t(a);s.l();)for(r=J.t(s.gn());r.l();){q=r.gn().e
p=q.length
if(2>=p)return A.a(q,2)
if(q[2]>0){if(3>=p)return A.a(q,3)
p=q[3]>0}else p=!1
if(p)o.push(q)}return o},
C7(a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="Annots",e={},d=a5.h(0,f),c=d instanceof A.y,b=c?a1.h(0,d.a):d,a=t.j
if(!a.b(b))return
s=a6.h(0,a4)
s.toString
s=t.f.a(s).h(0,f)
if(s instanceof A.y)s=a6.h(0,s.a)
s.toString
a.a(s)
a=A.x(t.S,t.hv)
for(r=A.a1(s,0,t.z),q=J.t(r.a),p=r.b,r=new A.A(q,p,A.h(r).i("A<1>")),o=t.G,n=a6.b,m=a6.a;r.l();){l=r.c
l=l>=0?new A.v(p+l,q.gn()):A.q(A.J())
k=l.b
if(k instanceof A.y){j=k.a
if(n.v(j)){j=n.h(0,j)
j.toString
j=new A.a5(m,j)
j.t()
j.t()
j.t()
j=j.V()
i=j}else i=null}else i=k
if(o.b(i)){j=J.E(i.h(0,"Subtype"),"/Link")
h=i}else{h=null
j=!1}if(j)a.m(0,l.a,A.Bp(a6,h,a2))}a.cg(0,new A.qm())
if(a.a===0)return
g=a7.$0()
e.a=0
r=A.r(b,t.X)
e.b=!0
a.a2(0,new A.qn(e,a1,b,a6,s,g,a3,new A.qp(e),a2,a0,r))
if(e.b)return
B.a.cg(r,new A.qo())
if(c)a0.m(0,d.a,r)
else a5.m(0,f,r)},
Bp(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h="QuadPoints",g={},f=new A.p4(a),e=new A.p2(c),d=f.$1(b.h(0,"Rect"))
if(d==null||J.a9(d)!==4)return B.a4
s=e.$1(d)
r=f.$1(b.h(0,h))
if(r!=null){q=J.u(r)
q=q.gk(r)===0||B.b.ah(q.gk(r),8)!==0}else q=!0
if(q)return A.b([new A.ct(s,null)],t.J)
q=A.b([],t.kJ)
for(p=J.u(r),o=t.j,n=a.b,m=a.a,l=0;l<p.gk(r);l=k){k=l+8
j=e.$1(p.ai(r,l,k))
i=b.h(0,h)
if(i instanceof A.y){i=i.a
if(n.v(i)){i=n.h(0,i)
i.toString
i=new A.a5(m,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null}i.toString
q.push(new A.ct(j,J.yd(o.a(i),l,k)))}g.a=g.b=g.c=g.d=null
p=J.u(s)
o=p.gk(s)===4
if(o){g.d=p.h(s,0)
g.c=p.h(s,1)
g.b=p.h(s,2)
g.a=p.h(s,3)}if(!o)throw A.f(A.M("Pattern matching error"))
return B.a.Z(q,new A.p3(g))?q:A.b([new A.ct(s,null)],t.J)},
A7(a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=J.u(a9),a5=a4.gk(a9),a6=b0.r
if(a6===$)a6=b0.r=b0.c.length+b0.e.length+(b0.d.length+b0.f.length+b0.a.length)*5
b2.$1(a5*a6+b1.length)
s=new A.nd(a9)
a5=b0.c
r=A.D(a5)
q=r.i("O<1>")
p=A.r(new A.O(a5,r.i("k(1)").a(s),q),q.i("e.E"))
a5=b0.d
r=A.D(a5)
o=new A.O(a5,r.i("k(1)").a(new A.n7(a9)),r.i("O<1>"))
n=B.a.J(a5,new A.n8(a9))
if(p.length===0&&!o.gq(0).l()&&!n)return a3
a5=b0.e
r=A.D(a5)
q=r.i("O<1>")
m=A.r(new A.O(a5,r.i("k(1)").a(s),q),q.i("e.E"))
a5=t.b
r=A.b([],a5)
for(q=b0.f,l=q.length,k=0;k<q.length;q.length===l||(0,A.w)(q),++k){j=q[k]
if(a4.J(a9,new A.n9(j)))r.push(j)}if(r.length===0){a4=m.length
a4=a4*10>p.length+a4}else a4=!0
if(a4){if(!o.gq(0).l()){a4=p.length
a4=a4*10<=a4+m.length}else a4=!1
if(a4)return a3
a4=A.r(m,t.H)
B.a.C(a4,r)
return A.Ad(a9,a4)}if(p.length===0)return B.a4
a4=A.b([],t.D)
for(r=b0.a,q=r.length,k=0;k<r.length;r.length===q||(0,A.w)(r),++k){i=r[k]
if(J.bI(i.a,new A.na(s)))a4.push(i)}a5=A.b([],a5)
for(r=a4.length,k=0;k<a4.length;a4.length===r||(0,A.w)(a4),++k)for(q=J.t(a4[k].a);q.l();){l=q.gn().r
if(l!=null)a5.push(l)}if(a5.length===0)return B.a4
h=A.mN(a5)
a5=A.b([],t.nk)
for(r=b1.length,k=0;k<b1.length;b1.length===r||(0,A.w)(b1),++k){i=b1[k]
if(A.mM(i.b,h)>0)a5.push(i)}B.a.a1(a5,new A.nb(h))
if(a5.length===0)return B.a4
g=a8.h(0,"A")
if(g instanceof A.y)g=a7.h(0,g.a)
r=t.f.b(g)
if(r?J.E(g.h(0,"S"),"/GoTo"):a8.v("Dest"))return a3
if(r){r=g.h(0,"URI")
f=A.zQ(r instanceof A.y?a7.h(0,r.a):r)}else f=a3
if(B.a.J(a4,new A.nc()))e=""
else{r=A.b([],t.s)
for(q=a4.length,k=0;k<a4.length;a4.length===q||(0,A.w)(a4),++k){i=a4[k]
for(l=b0.giy().h(0,i),d=l.length,c=0;c<l.length;l.length===d||(0,A.w)(l),++c){b=l[c].a
a=b[3]
a0=b[2]
if(s.$1(b[0]))r.push((a0?" ":"")+a)}}e=B.a.cT(r)}a4=A.b([e],t.s)
if(f!=null)a4.push(f)
r=a4.length
k=0
for(;k<a4.length;a4.length===r||(0,A.w)(a4),++k){a1=a4[k]
b2.$1(a1.length*B.a.gD(a5).z.length)
a2=A.Bo(a1,B.a.gD(a5))
if(a2!=null)return A.b([new A.ct(a2,a3)],t.J)}return B.a4},
Ad(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=t.J,a=A.b([],b)
for(s=J.a7(a0),r=s.gq(a0);r.l();){q=r.gn()
if(B.a.J(a1,new A.nF(q)))a.push(q)}if(s.gk(a0)>1&&a.length!==0)return a.length<s.gk(a0)?a:c
p=A.mN(a1)
o=c
n=c
m=c
l=p[0]
o=p[1]
n=p[2]
m=p[3]
a=A.b([],t.b)
for(s=s.gq(a0);s.l();)a.push(s.gn().a)
k=A.mN(a)
j=c
i=c
h=c
g=k[0]
j=k[1]
i=k[2]
h=k[3]
if(typeof l!=="number")return l.aC()
f=Math.max(l-1,A.aT(g))
if(typeof o!=="number")return o.aC()
e=Math.max(o-1,A.aT(j))
if(typeof n!=="number")return A.B(n)
if(typeof g!=="number")return g.O()
if(typeof i!=="number")return A.B(i)
d=Math.min(l+n+1,g+i)
if(typeof m!=="number")return A.B(m)
if(typeof j!=="number")return j.O()
if(typeof h!=="number")return A.B(h)
return A.b([new A.ct(A.b([f,e,d-f,Math.min(o+m+1,j+h)-e],t.u),c)],b)},
Bo(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=B.h.ee(B.h.ci(a),A.ae("\\s+",!0,!1,!1)),f=A.D(g)
g=new A.O(g,f.i("k(1)").a(new A.oY()),f.i("O<1>"))
f.i("n(1)").a(A.wX())
if(g.gM(0))return null
s=new A.bd("")
r=A.b([],t.t)
for(q=b.z,p=A.a1(q,0,t.ce),o=J.t(p.a),n=p.b,p=new A.A(o,n,A.h(p).i("A<1>")),m=t.S;p.l();){l=p.c
l=l>=0?new A.v(n+l,o.gn()):A.q(A.J())
k=l.b.a[3]
s.a+=k
B.a.C(r,A.b5(k.length,l.a,!1,m))}j=A.ae("(?<![\\p{L}\\p{N}\\p{M}@/_.%+=&?#~-])(?:https?://|mailto:)?"+new A.bN(g,A.wX(),f.i("bN<1,n>")).ap(0,"\\s*")+"(?!/?[\\p{L}\\p{N}\\p{M}@_%+=&#~-]|[.:?][\\p{L}\\p{N}])",!1,!1,!0).cM(s.B(0))
if(j==null)return null
g=j.b.index
f=r.length
if(!(g>=0&&g<f))return A.a(r,g)
g=r[g]
p=j.gbO()-1
if(!(p>=0&&p<f))return A.a(r,p)
i=B.a.ai(q,g,r[p]+1)
p=A.D(i)
g=p.i("d(1)")
p=p.i("V<1,d>")
h=new A.V(i,g.a(new A.oZ()),p).W(0,B.t)
q=b.b
if(1>=q.length)return A.a(q,1)
f=q[1]
p=new A.V(i,g.a(new A.p_()),p).W(0,B.o)
if(3>=q.length)return A.a(q,3)
return A.b([h,f,p-h,q[3]],t.u)},
zQ(a){var s,r,q,p,o,n,m
if(typeof a!="string"||a.length<2)return null
s=B.h.bb(a,1,a.length-1)
if(B.h.d5(a,"<")){r=A.b([],t.t)
for(q=A.ae("[0-9a-fA-F]{2}",!0,!1,!1).cB(0,s),q=new A.ee(q.a,q.b,q.c),p=t.lu;q.l();){o=q.d
n=(o==null?p.a(o):o).b
if(0>=n.length)return A.a(n,0)
n=n[0]
n.toString
r.push(A.by(n,16))}m=A.bQ(r,0,null)}else m=A.D_(s,A.ae("\\\\([0-7]{1,3}|.)",!0,!0,!1),t.jt.a(t.po.a(new A.mL())),null)
return B.h.fT(B.h.fT(m,A.ae("^(https?://|mailto:)",!1,!1,!1),""),A.ae("/$",!0,!1,!1),"")},
Bu(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=A.b([],t.b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.w)(a),++r)d.push(a[r].a)
q=A.mN(d)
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
for(s=[Math.min(k,h),Math.min(j,g),Math.max(k,h),Math.max(j,g)],f=s.length,r=0;r<f;++r)d.push(B.c.aE(s[r],3))
return d},
ww(a,b){var s=J.u(b),r=J.u(a),q=s.h(b,0)+s.h(b,2)/2-r.h(a,0),p=s.h(b,1)+s.h(b,3)/2-r.h(a,1)
return q>=0&&p>=0&&q<=r.h(a,2)&&p<=r.h(a,3)},
mM(a,b){var s=J.u(a),r=J.u(b)
return Math.max(0,Math.min(s.h(a,0)+s.h(a,2),r.h(b,0)+r.h(b,2))-Math.max(s.h(a,0),r.h(b,0)))*Math.max(0,Math.min(s.h(a,1)+s.h(a,3),r.h(b,1)+r.h(b,3))-Math.max(s.h(a,1),r.h(b,1)))},
pu(a,b){var s=J.u(a),r=s.h(a,2)*s.h(a,3)
return r===0?0:A.mM(a,b)/r},
mN(a){var s,r,q=A.D(a),p=q.i("d(1)")
q=q.i("V<1,d>")
s=new A.V(a,p.a(new A.mO()),q).W(0,B.t)
r=new A.V(a,p.a(new A.mP()),q).W(0,B.t)
return A.b([s,r,new A.V(a,p.a(new A.mQ()),q).W(0,B.o)-s,new A.V(a,p.a(new A.mR()),q).W(0,B.o)-r],t.u)},
fo:function fo(a,b,c,d,e){var _=this
_.a=a
_.b=$
_.c=b
_.d=c
_.e=d
_.f=e
_.r=$},
jX:function jX(){},
qm:function qm(){},
qp:function qp(a){this.a=a},
qn:function qn(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
ql:function ql(){},
qo:function qo(){},
p4:function p4(a){this.a=a},
p5:function p5(){},
p2:function p2(a){this.a=a},
p3:function p3(a){this.a=a},
nd:function nd(a){this.a=a},
ne:function ne(a){this.a=a},
n7:function n7(a){this.a=a},
n6:function n6(a){this.a=a},
n8:function n8(a){this.a=a},
n5:function n5(a){this.a=a},
n9:function n9(a){this.a=a},
na:function na(a){this.a=a},
n4:function n4(a){this.a=a},
nb:function nb(a){this.a=a},
nc:function nc(){},
n3:function n3(){},
nF:function nF(a){this.a=a},
oY:function oY(){},
oZ:function oZ(){},
p_:function p_(){},
mL:function mL(){},
mO:function mO(){},
mP:function mP(){},
mQ:function mQ(){},
mR:function mR(){},
xv(a,b,c){var s,r,q,p,o,n,m,l,k=A.bD(a),j=A.a_(t.S)
for(s=k.b,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=t.G,p=k.a;r.l();){o=r.d
if(s.v(o)){n=s.h(0,o)
n.toString
n=new A.a5(p,n)
n.t()
n.t()
n.t()
m=n.V()}else m=null
if(q.b(m)&&B.dS.u(0,m.h(0,"Subtype"))&&!m.v("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.bD(b.$0())
return A.wR(k,l,new A.t3(k,j,c,l))},
CT(a,b){var s=A.bD(a),r=s.b
if(!new A.aa(r,A.h(r).i("aa<1>")).J(0,new A.t1(s)))return a
return A.wR(s,A.bD(b.$0()),new A.t2())},
wR(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.x(d,c),a=A.a_(d)
for(s=a0.b,r=A.h(s),q=new A.a0(s,s.r,s.e,r.i("a0<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.l();){k=q.d
if(s.v(k)){j=s.h(0,k)
j.toString
j=new A.a5(m,j)
j.t()
j.t()
j.t()
i=j.V()}else i=null
if(n.v(k)){j=n.h(0,k)
j.toString
j=new A.a5(l,j)
j.t()
j.t()
j.t()
h=j.V()}else h=null
if(!o.b(i)||!J.E(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.wB(a0,i)
f=a2.$3(i,g,A.wB(a1,h))
if(A.cB(f)===A.cB(g))continue
j=A.e4(p,c)
j.C(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.cL(f,a)}if(b.a===0)return m
d=A.x(d,t._)
e=new A.cb(d)
e.fi(0,a0,b)
for(c=r.i("aa<1>"),c=a.bw(A.b0(new A.aa(s,c),c.i("e.E"))),c=A.aE(c,c.r,A.h(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.l();){p=c.d
if(p==null)p=s.a(p)
if(n.v(p)){o=n.h(0,p)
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
d===$&&A.j()
return e.aW(d)},
wB(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.y){r=s.a
if(o.v(r)){r=o.h(0,r)
r.toString
r=new A.a5(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.y){r=m.a
if(o.v(r)){r=o.h(0,r)
r.toString
r=new A.a5(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.A},
Bc(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.y)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.t(k),r=t.G,q=a.b,p=a.a;s.l();){o=s.gn()
if(o instanceof A.y){n=o.a
if(q.v(n)){n=q.h(0,n)
n.toString
n=new A.a5(p,n)
n.t()
n.t()
n.t()
n=n.V()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
t3:function t3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
t1:function t1(a){this.a=a},
t2:function t2(){},
xl(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.a_(t.S),h=a.d
h===$&&A.j()
h=h.h(0,"Root")
if(h instanceof A.y)h=a.h(0,h.a)
h.toString
s=t.f
r=[s.a(h).h(0,"Pages")]
for(h=t.j,q=a.b,p=a.a;o=r.length,o!==0;){if(0>=o)return A.a(r,-1)
n=r.pop()
if(!(n instanceof A.y)||!i.p(0,n.a))continue
o=n.a
if(q.v(o)){m=q.h(0,o)
m.toString
m=new A.a5(p,m)
m.t()
m.t()
m.t()
l=m.V()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.y){m=k.a
if(q.v(m)){m=q.h(0,m)
m.toString
m=new A.a5(p,m)
m.t()
m.t()
m.t()
m=m.V()
k=m}else k=null}if(h.b(k))B.a.C(r,J.y7(k))
else B.a.p(j,o)}return j},
xf(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.y){r=s.a
if(o.v(r)){r=o.h(0,r)
r.toString
r=new A.a5(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.y){r=m.a
if(o.v(r)){r=o.h(0,r)
r.toString
r=new A.a5(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.A},
tJ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.y)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.t(r),o=a.b,n=a.a;p.l();){m=p.gn()
if(m instanceof A.y){l=m.a
if(o.v(l)){l=o.h(0,l)
l.toString
l=new A.a5(n,l)
l.t()
l.t()
l.t()
l=l.V()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.q(B.ev))}else{k=f.h(0,g)
if(k instanceof A.y){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.dC($.dR())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.w)(q),++h){i.p(0,A.Da(a,q[h],Math.max(0,33554432-i.gk(0))))
i.iH(10)}f=c==null?A.xf(a,f):c
s=t.N
q=t.y
return new A.lE(a,f,new A.i0(i.bk()),A.x(s,q),A.x(s,q)).jw()},
jC:function jC(a,b,c){this.a=a
this.b=b
this.c=c},
dk:function dk(a,b,c,d,e,f,g,h,i,j){var _=this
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
jK:function jK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lE:function lE(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$
_.f=d
_.r=e},
lF:function lF(a,b){this.a=a
this.b=b},
lG:function lG(a){this.a=a},
lH:function lH(a){this.a=a},
vQ(a){return new A.ao(a)},
yU(a){return a===32||a===10||a===13||a===9||a===12||a===0},
yT(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.yU(a)
break A}return s},
Da(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.f(B.er)
s=new A.td(a,g)
if(g.v("F"))throw A.f(B.ep)
r=s.$1("DecodeParms")
q=a.bK(b)
for(p=t.X,o=A.a1(s.$1("Filter"),0,p),n=J.t(o.a),m=o.b,o=new A.A(n,m,A.h(o).i("A<1>")),l=a.b,k=a.a;o.l();q=j){j=o.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.J())
i=j.b
h=A.yz(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.y){j=j.a
if(l.v(j)){j=l.h(0,j)
j.toString
j=new A.a5(k,j)
j.t()
j.t()
j.t()
j=j.V()}else j=null}j=!B.dY.u(0,j)}else j=!1
if(j)throw A.f(B.ex)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.AB(q,c)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.Ar(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.Aq(q)
break A}j=A.q(A.vQ("It is packed with "+A.N(i)+"."))}}if(q.length>c)throw A.f(B.bl)
return q},
AB(a,b){var s,r,q,p
try{s=B.bx.iP(a,b)
if(J.a9(s)===0&&a.length>16)throw A.f(B.es)
return s}catch(q){p=A.aF(q)
if(p instanceof A.ao)throw q
else if(p instanceof A.ex)throw A.f(B.bl)
else{r=p
p=A.vQ("It is damaged: "+A.N(r))
throw A.f(p)}}},
Ar(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.af(a),r=s.i("k(H.E)").a(new A.o6()),s=new A.dB(B.e.gq(a),r,s.i("dB<H.E>"));s.l();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.eb(A.c1(r),16)
n.push(r==null?A.q(B.ew):r)}}if((n.length&1)===1)B.a.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.P(o))},
Aq(a){var s,r,q,p=new A.dC($.dR()),o=A.b([],t.t),n=new A.o5(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.ch)
else if(q<33||q>117)throw A.f(B.en)
else{B.a.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.bk()},
ao:function ao(a){this.a=a},
c4:function c4(a){this.a=a},
cS:function cS(a,b){this.a=a
this.b=b},
b1:function b1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bp:function bp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i0:function i0(a){var _=this
_.a=a
_.b=0
_.c=$
_.d=0},
td:function td(a,b){this.a=a
this.b=b},
o6:function o6(){},
o5:function o5(a,b){this.a=a
this.b=b},
CX(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.q(B.bL)
s=$.uJ()
if(!s.b.test(c))A.q(B.bI)
if(B.a9.ae(c).length>127)A.q(B.bD)}q.a=null
q.b=-4
r=A.aj(A.ay(a,b),new A.t6(q,c,b,a),t.nh)
if(r==null)throw A.f(B.I)
q=p?null:A.z_(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.ls(r,q,new A.cX(p),A.x(s,s),A.b([],t.eL)).jB()},
t6:function t6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
zv(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.a.C(n,p)}n.push(41)
return new Uint8Array(A.P(n))},
vX(){return A.q(B.c0)},
bf(){return A.q(B.I)},
ls:function ls(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
lv:function lv(a,b){this.a=a
this.b=b},
lw:function lw(){},
lt:function lt(a){this.a=a},
lu:function lu(){},
am(a,b,c,d){var s,r=a.cC(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.m(r)],t.a),t.n)}},
ch(a,b,c,d){return A.am(a,b.length,new A.jN(a,b,c,d),d)},
jO(a,b,c,d){return A.ch(a,J.bJ(B.a6.gK(new Int32Array(A.P(b)))),c,d)},
i2(a,b,c,d){return A.ch(a,J.bJ(B.C.gK(new Float32Array(A.P(b)))),c,d)},
e9(a,b,c,d){var s=A.r(B.a9.ae(b),t.S)
s.push(0)
return A.ch(a,new Uint8Array(A.P(s)),c,d)},
tK(a,b,c,d){var s=A.r(new A.az(b),t.S)
s.push(0)
return A.ch(a,J.bJ(B.u.gK(new Uint16Array(A.P(s)))),c,d)},
bC(a,b,c){return B.C.bI(J.y3(B.e.gK(new Uint8Array(A.P(a.am(b,c*4))))))},
e8(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.am(a,s,new A.jM(b,s,a),t.N)},
i1:function i1(){},
jN:function jN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jM:function jM(a,b,c){this.a=a
this.b=b
this.c=c},
fu:function fu(a,b){this.a=a
this.b=b},
kz:function kz(a,b){this.a=a
this.b=b},
ky:function ky(a,b,c){this.a=a
this.b=b
this.c=c},
kx:function kx(a,b){this.a=a
this.b=b},
kw:function kw(a,b){this.a=a
this.b=b},
CO(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(d==null)d=e
if(c==null)c=b
if(!(e>0&&b>0&&d>=e&&c>=b)||!isFinite(d)||!isFinite(c))throw A.f(B.c4)
s=A.x2(a,B.ap,88)
r=new A.rH()
q=B.p.ae("q "+new A.V(A.b([e,0,0,b,(d-e)/2,(c-b)/2],t.u),t.n4.a(r),t.mK).ap(0," ")+" cm /P Do Q")
p=new A.cX(A.b([],t.h))
o=A.b([],t.t)
n=new A.rJ(p)
m=new A.rI(o,p,n)
n.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
m.$1("<</Type/Catalog/Pages 2 0 R>>")
m.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
m.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+A.N(r.$1(d))+" "+A.N(r.$1(c))+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
m.$2("<</Length "+q.length+">>",q)
m.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
l=p.gk(0)
n.$1("xref\n0 "+(o.length+1)+"\n0000000000 65535 f \n")
for(k=o.length,j=0;i=o.length,j<i;o.length===k||(0,A.w)(o),++j)n.$1(B.h.bT(B.b.B(o[j]),10,"0")+" 00000 n \n")
n.$1("trailer\n<</Size "+(i+1)+"/Root 1 0 R>>\nstartxref\n"+l+"\n%%EOF\n")
return p.bk()},
x2(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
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
j=l?i:B.b.a4(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.eW()
s.hd(e,B.e.gK(r),0,e,B.r,0,0,B.c9,b,e,0,3,e,e,B.r,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.jt(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.cs(B.b7,B.ac)
q.f=q.cs(B.b1,B.ac)
q.r=q.cs(B.aV,B.aY)
q.w=q.cs(B.aZ,B.b2)
q.i3()
q.h6(a1)
return q.iW(s,a0)},
rH:function rH(){},
rJ:function rJ(a){this.a=a},
rI:function rI(a,b,c){this.a=a
this.b=b
this.c=c},
CY(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.cN.h(0,c)
h.toString
s=A.aj(A.ay(a,b),new A.t7(a),t.iR)
r=s.a
q=s.b
p=A.x(t.S,t.gk)
for(o=A.BD(a,r).gaK(),o=o.gq(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.zw(r,l)
i=j==null?null:A.BE(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.wO(r,p):A.BP(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
wO(a,b){var s,r,q,p,o,n,m,l,k,j=A.x(t.S,t._),i=new A.cb(j)
for(s=a.b,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.a2(q,l,k)],o))}else i.bt(0,n,m.a,m.b)}j=a.d
j===$&&A.j()
return i.aW(j)},
BP(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.wO(c,B.cL)
s=A.aj(A.ay(a,b),new A.pV(a,a0),t.m5)
r=c.b
q=A.h(r)
p=new A.aa(r,q.i("aa<1>")).W(0,B.ai)
o=A.b([],t.t)
for(n=s.b,m=new A.a0(n,n.r,n.e,A.h(n).i("a0<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.v(j)){i=n.h(0,j)
i.toString
i=new A.a5(k,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null
i=l.b(i)&&J.E(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.a.aY(o)
if(o.length!==a0.a)throw A.f(B.I)
n=t.S
h=A.e4(n,n)
A.yK(h,new A.aa(a0,A.h(a0).i("aa<1>")),o)
n=A.x(n,t._)
g=new A.cb(n)
for(q=new A.a0(r,r.r,r.e,q.i("a0<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.v(j))continue
if(r.v(j)){i=r.h(0,j)
i.toString
i=new A.a5(o,i)
i.t()
i.t()
i.t()
f=i.V()}else f=null
if(!A.uz(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.a2(o,i,e)],k))}else{d=l.b(f)&&f.v("Length")
i=A.iQ(f,h)
g.bt(0,j,i,d?c.bK(j):null)}}h.a2(0,new A.pW(s,g,a0))
r=c.d
r===$&&A.j()
return g.aW(r)},
BD(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.x(a,t._),a1=new A.cb(a0),a2=A.a_(a),a3=b.a=1
for(s=a5.b,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.v(k)){j=s.h(0,k)
j.toString
j=new A.a5(q,j)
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
a0.m(0,k,A.b([A.a2(q,j,h)],o))}for(k=A.ua(i),j=k.$ti,k=new A.cw(k.a(),j.i("cw<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.Ak(a5,h))return B.cM
for(h=h.gaK(),h=h.gq(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.dV.u(0,f))a5.cL(e,a2)
if(f==="UserUnit"){g=b.a
d=A.fk(A.N(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.x(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.j()
A.aj(A.ay(a4,new A.bs(a1.aW(a),null)),new A.pw(b,a4,new A.px(a4,a2,c)),t.P)
return c},
Ak(a,b){return!b.v("G")&&B.a.J(A.b(["TR","TR2"],t.s),new A.nP(a,b))},
ua(a){return new A.c5(A.Be(a),t.n3)},
Be(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$ua(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaQ()
r=6
return b.fg(o.cI(o,A.xr(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.fg(J.uQ(s,A.xr(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
zw(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.ly(a5,a4)
r=new A.lz(s)
if(J.E(s.$1("ImageMask"),"true")||a4.v("Mask")||a4.v("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.v("Matte")||!J.E(r.$1("SMaskInData"),0))return a3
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
if(t.j.b(o))if(j?m:J.a9(o)===2){f="/ICCBased"===(k?l:J.Z(o,0))
if(f){g=J.Z(o,1)
i=g instanceof A.y}}if(i){i=f?g:J.Z(o,1)
e=a5.h(0,t.a4.a(i).a)
B:{d=p.b(e)
c=a3
p=!1
if(d){b=e.h(0,"N")
a=b==null
if(a){c=e.v("N")
i=c}else i=!0
if(i)p="1"===b}else{b=a3
a=!1}if(p){p=n
break B}p=!1
if(d){if(b==null)n=a?c:e.v("N")
else n=!0
if(n)p="3"===b}if(p){p=!1
break B}p=a3
break B}break A}p=a3
break A}a0=r.$1("Width")
a1=r.$1("Height")
if(p==null||a0<=0||a1<=0||a0*a1>6e7)return a3
a2=new A.lx(a5,a6,a4,a0,a1,p)
if(a2.dw("/JPXDecode"))return a4.v("Decode")?a3:a2
return B.a.u(B.cq,r.$1("BitsPerComponent"))?a2:a3},
BE(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bK(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.au(s*q)):s
n=p?Math.max(1,B.c.au(r*q)):r
if((b.c.v("SMask")?s*r:o*n)>25e6)return j
m=A.Af(a,b,o,n)
if(m==null)return j
l=A.x2(m,p?B.cd:B.ap,e)
k=!b.dw("/DCTDecode")&&!b.dw("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.hb(o,n,l)},
Af(a,b,c,d){var s,r
if(b.c.v("SMask")){s=A.wj(a,b.fk(!0),b.d,b.e)
if(!A.wx(s)){if(!A.BJ(s))return null
return c===s.b&&d===s.c?s:A.BB(a,s,c,d)}}r=A.wj(a,b.fk(!1),c,d)
return A.wx(r)?r:null},
wj(a,b,c,d){return A.aj(A.ay(a,new A.bs(b,null)),new A.nJ(a,c,d),t.C)},
BB(a,b,c,d){return A.aj(A.e6(a),new A.pt(a,b,c,d),t.C)},
wi(a,b,c,d){return A.ul(a,c,d,new A.nG(a,b,c,d),!1)},
wx(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
BJ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bc(0,null,B.b.da(s.byteLength,q))*q
if(B.b.ah(p,4)!==0)A.q(A.b3("The number of bytes to view must be a multiple of 4",null))
o=J.ts(B.e.gK(s),s.byteOffset+0*q,B.b.a4(p,4))
n=new A.pI(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.w.aj(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.w.aD(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.l(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.w.aj(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.l(m)
m[g]=255}return k!=null},
t7:function t7(a){this.a=a},
pV:function pV(a,b){this.a=a
this.b=b},
pU:function pU(a,b,c){this.a=a
this.b=b
this.c=c},
pT:function pT(a,b,c){this.a=a
this.b=b
this.c=c},
pW:function pW(a,b,c){this.a=a
this.b=b
this.c=c},
px:function px(a,b,c){this.a=a
this.b=b
this.c=c},
py:function py(a,b,c){this.a=a
this.b=b
this.c=c},
pz:function pz(a,b){this.a=a
this.b=b},
pw:function pw(a,b,c){this.a=a
this.b=b
this.c=c},
pv:function pv(a,b,c){this.a=a
this.b=b
this.c=c},
nP:function nP(a,b){this.a=a
this.b=b},
lx:function lx(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ly:function ly(a,b){this.a=a
this.b=b},
lz:function lz(a){this.a=a},
nJ:function nJ(a,b,c){this.a=a
this.b=b
this.c=c},
nI:function nI(a,b,c){this.a=a
this.b=b
this.c=c},
pt:function pt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ps:function ps(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nG:function nG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pI:function pI(a){this.a=a},
z_(a,b,c){var s,r,q,p,o,n=A.i6(32),m=new A.jT(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.ew(A.ty(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.b.E(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.a.C(e,new A.az("Tadb"))
B.a.C(e,A.i6(4))
r=A.he(k)
q=A.he(j)
p=A.he(h)
o=A.he(g)
return new A.jS(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.he(A.vG(f,new Uint8Array(16),e))+">>")},
vG(a,b,c){var s,r=A.r(b,t.S)
B.a.C(r,c)
s=new Uint8Array(A.P(r))
a.dX(s)
return B.e.cn(s,16)},
vH(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.r(a,f)
B.a.C(e,b)
B.a.C(e,c)
s=new Uint8Array(A.P(B.aH.ae(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.r(a,f)
B.a.C(p,s)
B.a.C(p,c)
o=A.ty(A.a2(s,0,16))
n=A.a2(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.a.C(m,p)
p=A.r(n,f)
B.a.C(p,m)
k=new Uint8Array(A.P(p))
new A.ew(o).dX(k)
j=new Uint8Array(k.subarray(16,A.c6(16,null,k.length)))
p=A.af(j)
o=new A.bu(j,0,16,p.i("bu<H.E>"))
o.cp(j,0,16,p.i("H.E"))
i=B.b.ah(o.W(0,new A.jU()),3)
o=[B.aH,B.by,B.bz]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.eP()
g=o.c_(h)
if(g.w)A.q(A.M("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.ei(j,0,p)
g.bu()
s=new Uint8Array(A.P(h.a.a))
if(q>=64){if(p===0)A.q(A.J())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.c6(0,32,s.length)))}},
i6(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.xF().jt(4294967296))
return J.bJ(B.w.gK(new Uint32Array(A.P(r))))},
he(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
jS:function jS(a,b){this.a=a
this.b=b},
jT:function jT(a){this.a=a},
jU:function jU(){},
bD(a){var s=t.S
s=new A.b2(a,A.x(s,s),A.x(s,s))
s.he(a)
return s},
cB(a){var s,r,q,p
A:{if(a instanceof A.y){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaK(),r=r.gq(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.N(p)+" "+A.cB(a))}s="<<"+B.a.cT(s)+">>"
break A}if(t.j.b(a)){s="["+J.iV(a,A.CV(),t.N).ap(0," ")+"]"
break A}s=A.N(a)
break A}return s},
uz(a,b){var s
A:{if(a instanceof A.y){s=b.v(a.a)
break A}if(t.f.b(a)){s=a.gaQ()
s=s.J(s,new A.rK(b))
break A}if(t.j.b(a)){s=J.bI(a,new A.rL(b))
break A}s=!1
break A}return s},
iQ(a,b){var s,r,q
A:{if(a instanceof A.y){s=a.a
r=b.h(0,s)
r=new A.y(r==null?s:r)
break A}if(t.f.b(a)){r=a.fQ(0,new A.t_(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.t(a);q.l();)r.push(A.iQ(q.gn(),b))
break A}r=a
break A}return r},
zx(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
y:function y(a){this.a=a},
b2:function b2(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jW:function jW(){},
cb:function cb(a){this.a=a},
rK:function rK(a){this.a=a},
rL:function rL(a){this.a=a},
t_:function t_(a){this.a=a},
a5:function a5(a,b){this.a=a
this.b=b},
vR(a,b){var s,r,q=A.b([],t.oO)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.w)(b),++r)q.push(A.w0(b[r]))
return new A.ig(a,q,A.x(t.B,t.eN))},
tR(a){return J.tu(a,0,new A.ku(),t.S)},
zc(a,b){var s,r,q,p,o,n,m,l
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
w0(a){var s=new A.bw(a,J.ya(a.a,new A.ma()))
s.hi(a)
return s},
wy(a){var s=$.wz.h(0,a)
if(s==null){s=$.y0()
s=s.b.test(a)
$.wz.m(0,a,s)}return s},
w9(a){var s=new A.dL(A.b([],t.d),A.b([],t.fC))
s.dc(a)
return s},
ig:function ig(a,b,c){var _=this
_.a=a
_.b=b
_.w=_.r=_.f=_.e=_.d=_.c=$
_.x=c
_.y=0},
ku:function ku(){},
kv:function kv(a){this.a=a},
ks:function ks(a,b){this.a=a
this.b=b},
kt:function kt(a,b){this.a=a
this.b=b},
kr:function kr(a){this.a=a},
kp:function kp(){},
kq:function kq(a,b,c){this.a=a
this.b=b
this.c=c},
ko:function ko(a){this.a=a},
iA:function iA(){},
bw:function bw(a,b){var _=this
_.a=a
_.b=b
_.c=1/0
_.d=-1/0
_.f=_.e=$},
ma:function ma(){},
m9:function m9(a){this.a=a},
m8:function m8(a,b){this.a=a
this.b=b},
dL:function dL(a,b){this.a=$
this.b=a
this.c=b},
rA(){var s=0,r=A.Bd(t.o),q,p,o
var $async$rA=A.C_(function(a,b){if(a===1)return A.zW(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.zV(A.xt(A.d0(o.pdfAppStartPdfium()),t.X),$async$rA)
case 2:q=t.S
q=new A.rB(new A.fu(A.d0(o.pdfAppPdfium),A.x(q,q)))
if(typeof q=="function")A.q(A.b3("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.A1,q)
p[$.iR()]=q
o.onmessage=p
o.postMessage(A.uu(A.ai(["isReady",!0],t.N,t.y)),A.b([],t.kG))
return A.zX(null,r)}})
return A.zY($async$rA,r)},
rB:function rB(a){this.a=a},
zd(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a0.toString
t.f.a(a0)
s=new A.kA()
r=a0.h(0,"text")
r.toString
A.aq(r)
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
m=B.c.A(A.ap(m))
l=a0.h(0,"family")
l.toString
A.aq(l)
k=a0.h(0,"isBold")
k.toString
A.bT(k)
j=a0.h(0,"isItalic")
j.toString
A.bT(j)
i=a0.h(0,"isRightToLeft")
i.toString
A.bT(i)
h=a0.h(0,"isRightAligned")
h.toString
A.bT(h)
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
A.aq(c)
b=s.$1(d.h(e,1))
a=s.$1(d.h(e,2))
d=d.h(e,3)
d.toString
g.push(new A.fW([A.bT(d),b,a,c]))}return new A.be(r,q,p,n,m,l,k,j,i,h,g)},
Dc(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="Pattern matching error",a4=J.u(b0),a5=a4.gk(b0)===4,a6=a2,a7=a2,a8=a2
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
m=new A.tl()
a4=new A.az(A.uf(a9.a))
a4=a4.ap(a4," ")
if(typeof n!=="number")return n.aC()
if(typeof s!=="number")return A.B(s)
if(typeof a7!=="number")return A.B(a7)
if(typeof q!=="number")return q.aC()
if(typeof a6!=="number")return A.B(a6)
if(typeof a8!=="number")return A.B(a8)
if(typeof p!=="number")return p.h0()
if(typeof o!=="number")return o.h0()
a5=a9.c
l=a9.d
k=t.s
j=A.b(["/Text ["+a4+"]","/Box ["+new A.V(A.b([(n-s)/a7,(q-a6)/a8,p/a7,o/a8],t.u),t.n4.a(m),t.mK).ap(0," ")+"]","/Baseline "+A.N(m.$1((a5-a6)/a8)),"/Size "+A.N(m.$1(l/a8)),"/Color "+(a9.e>>>0),"/Look ["+B.a.af(B.ax,a9.f)+" "+new A.V(A.b([a9.r,a9.w,a9.x,a9.y],t.d),t.nZ.a(new A.tj()),t.iS).ap(0," ")+"]"],k)
i=new A.bd("")
h=A.we(a9)
for(a4=a5-1,g=0;a5=h.length,g<a5;g=f){f=g+255
e=B.a.ai(h,g,Math.min(f,a5))
d=b2.$1(A.Ap(a9,e))
a5=b1.bB(B.a.gD(e).a,a4,1,1)
c=A.D(a5)
b=c.i("n(1)").a(new A.tk())
a=A.b([],k)
for(a0=1;a0<=e.length;++a0)a.push(B.h.bT(B.b.fW(a0,16),2,"0"))
a1=B.a.cT(a)
a5="q BT 3 Tr /"+d+" "+B.c.aE(l,4)+" Tf "+new A.V(a5,b,c.i("V<1,n>")).ap(0," ")+" Tm <"+a1+"> Tj ET Q\n"
i.a+=a5}a4=B.a.ap(j," ")
return new A.fH(i.B(0)+"EMC\n","/EditedLine <<"+a4+">> BDC\n")},
uf(a){var s,r,q,p=A.b([],t.t)
for(s=new A.fm(a);s.l();){r=s.d
if(r>=55296&&r<=57343)p.push(65533)
else{if(r>=32)q=r>=127&&r<=159||r===8232||r===8233
else q=!0
if(!q)p.push(r)}}return A.bQ(p,0,null)},
we(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.cy,a0=A.r(A.a1(a1.z,0,t.ce),a)
B.a.a1(a0,new A.nk())
s=A.b([],t.lr)
for(a=A.a1(a0,0,a),r=J.t(a.a),q=a.b,a=new A.A(r,q,A.h(a).i("A<1>")),p=t.S,o=t.t;a.l();){n=a.c
n=n>=0?new A.v(q+n,r.gn()):A.q(A.J())
m=n.b.b
n=n.a+1
l=a0.length
if(n<l){if(!(n>=0))return A.a(a0,n)
k=a0[n].b.a[1]}else k=m.a[2]
n=m.a
j=Math.max(k-n[1],0)
l=A.r(new A.cV(A.uf(n[3])),p)
i=n[0]&&B.a.J(l,new A.nl())?A.b([32],o):l
if(n[0]){l=A.D(i).i("aR<1>")
h=l.i("V<W.E,c>")
g=A.r(new A.V(new A.aR(i,l),l.i("c(W.E)").a(A.CN()),h),h.i("W.E"))}else g=i
f=n[0]?g.length-1:0
e=n[1]
for(n=A.a1(g,0,p),l=J.t(n.a),h=n.b,n=new A.A(l,h,A.h(n).i("A<1>"));n.l();){d=n.c
d=d>=0?new A.v(h+d,l.gn()):A.q(A.J())
c=d.a===f
b=c?j:0
B.a.p(s,new A.fQ(e,d.b,b))
if(c)e+=j}}return s},
Ap(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n",a3=new A.o3(a7),a4=a7.b,a5=a4.length,a6=a5===4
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
a5=A.D(a8)
a6=t.s
a5=A.b(["0",q,a3.$1(new A.V(a8,a5.i("d(1)").a(new A.o1()),a5.i("V<1,d>")).W(0,B.o)),p],a6)
o=A.b(["1"],a6)
for(n=1;n<=a8.length;++n)o.push("/u"+n)
m=t.N
l=t.K
o=A.ai(["Type","/Encoding","Differences",o],m,l)
k=a8.length
j=A.b([],a6)
for(i=a8.length,h=0;h<a8.length;a8.length===i||(0,A.w)(a8),++h)j.push(a3.$1(a8[h].c))
g=A.ai(["Type","/Font","Subtype","/Type3","FontBBox",a5,"FontMatrix",B.cl,"Resources",B.A,"Encoding",o,"FirstChar","1","LastChar",""+k,"Widths",j],m,l)
f=new A.o2()
a5=A.b([],a6)
for(o=A.a1(a8,0,t.iH),m=J.t(o.a),l=o.b,o=new A.A(m,l,A.h(o).i("A<1>")),k=t.gS,j=k.i("au<H.E>"),k=k.i("H.E");o.l();){i=o.c
i=i>=0?new A.v(l+i,m.gn()):A.q(A.J())
e=A.N(f.$2(i.a+1,2))
d=A.b([],a6)
for(i=new A.az(A.c1(i.b.b)),i=new A.au(i,i.gk(0),j);i.l();){c=i.d
d.push(f.$2(c==null?k.a(c):c,4))}a5.push("<"+e+"> <"+B.a.cT(d)+">")}b=new A.bd(a2)
for(o=a2,a=0;m=a5.length,a<m;a=a0){a0=a+100
a1=B.a.ai(a5,a,Math.min(a0,m))
o=""+a1.length+" beginbfchar\n"+B.a.ap(a1,"\n")+"\nendbfchar\n"
o=b.a+=o}b.a=o+"endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n"
a5=B.p.ae(b.B(0))
a6=A.b([],a6)
for(o=a8.length,m=a7.d,h=0;h<a8.length;a8.length===o||(0,A.w)(a8),++h){l=A.N(Math.max(1,B.c.au(a8[h].c/m*1000)))
a6.push(l+" 0 0 "+q+" "+l+" "+p+" d1")}return new A.fN(g,a5,a6)},
xc(a,b){var s,r=!1
if(b.a==="BDC"){s=b.b
if(s.length>1){r=B.a.gD(s)
r=B.k.ad(A.a2(a.a,r.b,r.c))==="/EditedLine"}}return r},
tm(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0={}
a0.a=null
s=a1.a
r=a1.b
a0.a=r
q=t.S
p=A.x(q,t.L)
o=A.x(q,t.y)
for(q=A.a1(r,0,t.bJ),n=J.t(q.a),m=q.b,q=new A.A(n,m,A.h(q).i("A<1>")),l=s.a,k=t.t;q.l();){j=q.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.J())
i=j.a
for(j=j.b.gcf(),h=j.$ti,j=new A.au(j,j.gk(0),h.i("au<W.E>")),h=h.i("W.E");j.l();){g=j.d
if(g==null)g=h.a(g)
f=o.h(0,g)
if(f==null){f=s.gb5()
if(g>>>0!==g||g>=f.length)return A.a(f,g)
f=f[g]
e=!1
if(f.a==="BDC"){f=f.b
if(f.length>1){f=B.a.gD(f)
f=B.k.ad(A.a2(l,f.b,f.c))==="/EditedLine"}else f=e}else f=e
o.m(0,g,f)}if(f){f=p.h(0,g)
if(f==null){f=A.b([],k)
p.m(0,g,f)
g=f}else g=f
J.aV(g,i)}}}q=A.b([],t.gC)
for(n=new A.aJ(p,p.$ti.i("aJ<1,2>")).gq(0);n.l();){m=n.d
d=m.a
c=m.b
m=J.a7(c)
if(!B.a.h(a0.a,m.gD(c)).b&&m.av(c,1).Z(0,new A.tn(a0))){m=s.gb5()
if(!(d>=0&&d<m.length))return A.a(m,d)
b=A.Am(s,B.a.gI(m[d].b))
if(b!=null){a=A.Aj(s,d)
if(a!=null){if(!(d<m.length))return A.a(m,d)
q.push(new A.fX([a,c,b,d,m[d].c]))}}}}return q},
Aj(a,b){var s,r,q,p,o,n,m,l=null
for(s=a.gb5(),s=A.aD(s,b+1,l,A.D(s).c),r=s.$ti,s=new A.au(s,s.gk(0),r.i("au<W.E>")),r=r.i("W.E"),q=0,p=!1;s.l();){o=s.d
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
Am(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
if(a0.a!==B.b9)return b
s=A.x(t.N,t.w)
for(r=a0.d,q=a.a,p=0;o=p+1,n=r.length,o<n;p+=2){if(!(p<n))return A.a(r,p)
n=r[p]
n=B.k.ad(A.a2(q,n.b,n.c))
if(!(o<r.length))return A.a(r,o)
s.m(0,n,r[o])}m=new A.nV(s,a)
l=new A.nU(s,a)
k=m.$1("/Text")
j=m.$1("/Box")
i=m.$1("/Look")
h=l.$1("/Baseline")
g=l.$1("/Size")
f=l.$1("/Color")
s=J.u(k)
e=!1
if(s.gk(k)!==0)if(s.Z(k,new A.nR())){s=J.u(j)
if(s.gk(j)===4)if(s.Z(j,new A.nS()))if(s.h(j,2)>0)if(s.h(j,3)>0)if(h>-2)if(h<2)if(g>0)if(g<1000)if(f>=0)if(f<=4294967295){s=J.u(i)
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
for(r=k.length,d=0;d<k.length;k.length===r||(0,A.w)(k),++d)s.push(B.c.A(k[d]))
c=A.bQ(s,0,b)
if(c!==A.uf(c))return b
return new A.nT(c,j,h,new A.nW(),g,f,i)},
be:function be(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
kA:function kA(){},
tl:function tl(){},
tj:function tj(){},
tk:function tk(){},
nk:function nk(){},
nl:function nl(){},
o3:function o3(a){this.a=a},
o1:function o1(){},
o2:function o2(){},
tn:function tn(a){this.a=a},
nV:function nV(a,b){this.a=a
this.b=b},
nU:function nU(a,b){this.a=a
this.b=b},
nR:function nR(){},
nS:function nS(){},
nW:function nW(){},
nT:function nT(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
xx(a){return v.mangledGlobalNames[a]},
Co(a){var s=A.x5(a.e6(a.gk(0)).fX(),1)
return s},
x5(a,b){var s=A.zR(a,b)
return s},
zR(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
e+=f}f=B.b.ah(f,65521)
e=B.b.ah(e,65521)}return(e<<16|f)>>>0},
Cp(a,b){var s,r,q,p=a.length
if(p>=32)return A.Ac(a,b)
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
A_(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
Ac(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.wP
if(c7==null)c7=$.wP=A.A_(B.z)
s=c8.length
r=J.uK(B.e.gK(c8),c8.byteOffset,s)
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
bV(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gR(),l=a.gX(),k=l==null?null:l.gR()
if(k==null)k=a.gR()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.ga9():a.h(0,0)
b.m(0,0,A.et(!B.bi.u(0,k)?B.c.bz(r):r,k,m))}else if(n===2){r=s>2?a.ga9():a.h(0,0)
b.m(0,0,A.et(!B.bi.u(0,k)?B.c.bz(r):r,k,m))
b.m(0,1,A.et(s===2?a.h(0,1):a.gG(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.et(a.h(0,q),k,m))
else if(s===2){p=A.et(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.et(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.et(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
bW(a,b,c,d){var s,r=null,q=a.gX(),p=q==null?r:q.gR()
if(p==null)p=a.gR()
if(c==null)c=a.gR()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.aa()
return q}switch(c.a){case 3:s=new A.eN(new Uint8Array(d))
return A.bV(a,s,0)
case 0:return A.bV(a,new A.eI(d,0),0)
case 1:return A.bV(a,new A.eK(d,0),0)
case 2:q=d<3?1:2
s=new A.eM(d,new Uint8Array(q))
return A.bV(a,s,0)
case 4:s=new A.eJ(new Uint16Array(d))
return A.bV(a,s,0)
case 5:s=new A.eL(new Uint32Array(d))
return A.bV(a,s,0)
case 6:s=new A.eH(new Int8Array(d))
return A.bV(a,s,0)
case 7:s=new A.eF(new Int16Array(d))
return A.bV(a,s,0)
case 8:s=new A.eG(new Int32Array(d))
return A.bV(a,s,0)
case 9:s=new A.eC(new Uint16Array(d))
return A.bV(a,s,0)
case 10:s=new A.eD(new Float32Array(d))
return A.bV(a,s,0)
case 11:s=new A.eE(new Float64Array(d))
return A.bV(a,s,0)}},
as(a){return a.gk(a)<3?a.gL():0.299*a.gL()+0.587*a.gT()+0.114*a.gS()},
cI(a){var s,r,q,p=$.uI()
p.$flags&2&&A.l(p)
p[0]=a
p=$.xX()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.aI==null)A.aX()
r=s>>>23&511
p=$.v2.c6()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.yw(s)},
yw(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.b.bY(o+(B.b.a3(1,s-1)-1)+(B.b.bd(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
aX(){var s,r,q,p,o,n=$.aI
if(n!=null)return n
s=new Uint32Array(65536)
$.aI=J.y4(B.w.gK(s),0,null)
n=new Uint16Array(512)
$.v2.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.yx(r)
n=$.aI
n.toString
return n},
yx(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
CU(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
if(!B.dW.u(0,b4))A.r9()
try{s=null
switch(b4){case"inspect":s=A.Cz(b3,A.cU(b5.h(0,b0)))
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
J.aV(r,new A.bs(i.a(e),A.en(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.t(l.a(n))
j=t.q
while(n.l()){o=n.gn()
i=o
i.toString
a3=J.uN(l.a(i),j)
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
J.aV(p,new A.e7(J.tw(q),J.tw(a4),J.tw(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.C2(b3,r,p,A.bT(n))
break
case"copyForPrinter":s=A.Cc(b3,A.cU(b5.h(0,b0)))
break
case"pictureToPdf":r=A.tL(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.ap(p)
n=b5.h(0,"height")
n.toString
A.ap(n)
l=A.iF(b5.h(0,"pageWidth"))
if(l==null)l=a9
j=A.iF(b5.h(0,"pageHeight"))
s=A.CO(r,n,j==null?a9:j,l,p)
break
case"readFields":s=A.CQ(b3,A.cU(b5.h(0,b0)))
break
case"fill":r=A.cU(b5.h(0,b0))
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
J.aV(n,new A.eV(A.aq(b),A.en(a6),A.wc(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.Cl(b3,r,n,A.z8(p,l.a(j)))
break
case"readComments":s=A.CP(b3,A.cU(b5.h(0,b0)))
break
case"changeComments":r=A.cU(b5.h(0,b0))
l=A.b([],t.hd)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.t(n.a(p))
i=t.f
while(p.l()){k=p.gn()
g=k
g.toString
J.aV(l,i.a(g))}p=b5.h(0,"texts")
p.toString
g=t.N
p=i.a(p).dT(0,g,g)
i=b5.h(0,"removed")
i.toString
j=A.b0(J.uN(n.a(i),g),g)
s=A.C6(b3,r,l,j,p)
break
case"shrink":r=A.cU(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.CY(b3,r,A.aq(p))
break
case"crop":r=A.cU(b5.h(0,b0))
i=A.x(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.t(n.a(p))
l=t.u
while(p.l()){h=p.gn()
j=h
j.toString
j=J.Z(n.a(j),0)
j.toString
j=B.c.A(A.ap(j))
g=A.b([],l)
e=J.Z(h,1)
e.toString
e=J.t(n.a(e))
while(e.l()){f=e.gn()
c=f
c.toString
J.aV(g,A.ap(c))}J.d6(i,j,g)}s=A.Ce(b3,r,i)
break
case"readPageItems":r=A.uv(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.CR(b3,r,B.c.A(A.ap(p)))
break
case"editPages":r=A.uv(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.t(t.j.a(p))
while(p.l()){d=p.gn()
J.aV(e,A.yS(d))}s=A.Cj(b3,r,e)
break
case"drawWithout":r=A.uv(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.A(A.ap(p))
c=A.a_(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.t(l.a(n))
while(n.l()){b=n.gn()
j=b
j.toString
J.aV(c,B.c.A(A.ap(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.t(l.a(n))
while(n.l()){a0=n.gn()
l=a0
l.toString
J.aV(a,A.ap(l))}n=b5.h(0,"scale")
n.toString
n=A.Ci(b3,r,p,c,a,A.ap(n))
s=A.ai(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.cU(b5.h(0,b0))
p=A.en(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.CX(b3,r,p,A.bT(n))
break
default:r=A.d8(b4,"method",a9)
s=A.q(r)}a1=s
s=A.ai(["value",a1],t.N,t.X)
return s}catch(a8){s=A.aF(a8)
if(s instanceof A.Q){a2=s
s=a2
return A.ai(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else if(s instanceof A.hA)return A.ai(["isFileGone",!0],t.N,t.X)
else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.tF.prototype={}
J.hP.prototype={
U(a,b){return a===b},
gH(a){return A.fj(a)},
B(a){return"Instance of '"+A.i5(a)+"'"},
gaq(a){return A.cC(A.u7(this))}}
J.hR.prototype={
B(a){return String(a)},
gH(a){return a?519018:218159},
gaq(a){return A.cC(t.y)},
$iab:1,
$ik:1}
J.f1.prototype={
U(a,b){return null==b},
B(a){return"null"},
gH(a){return 0},
$iab:1,
$iaC:1}
J.f3.prototype={$ial:1}
J.cP.prototype={
gH(a){return 0},
B(a){return String(a)}}
J.i3.prototype={}
J.co.prototype={}
J.cg.prototype={
B(a){var s=a[$.xB()]
if(s==null)s=a[$.iR()]
if(s==null)return this.ha(a)
return"JavaScript function for "+J.cE(s)},
$icd:1}
J.e2.prototype={
gH(a){return 0},
B(a){return String(a)}}
J.e3.prototype={
gH(a){return 0},
B(a){return String(a)}}
J.z.prototype={
cH(a,b){return new A.c7(a,A.D(a).i("@<1>").N(b).i("c7<1,2>"))},
p(a,b){A.D(a).c.a(b)
a.$flags&1&&A.l(a,29)
a.push(b)},
jy(a,b){a.$flags&1&&A.l(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.jV(b,null))
return a.splice(b,1)[0]},
e_(a,b,c){A.D(a).c.a(c)
a.$flags&1&&A.l(a,"insert",2)
if(b<0||b>a.length)throw A.f(A.jV(b,null))
a.splice(b,0,c)},
bo(a,b,c){var s,r,q
A.D(a).i("e<1>").a(c)
a.$flags&2&&A.l(a,"setAll")
A.vI(b,0,a.length,"index")
for(s=J.t(c);s.l();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
ag(a,b){var s
a.$flags&1&&A.l(a,"remove",1)
for(s=0;s<a.length;++s)if(J.E(a[s],b)){a.splice(s,1)
return!0}return!1},
cg(a,b){A.D(a).i("k(1)").a(b)
a.$flags&1&&A.l(a,16)
this.f1(a,b,!0)},
f1(a,b,c){var s,r,q,p,o
A.D(a).i("k(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.f(A.ac(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
bn(a,b){var s=A.D(a)
return new A.O(a,s.i("k(1)").a(b),s.i("O<1>"))},
cI(a,b,c){var s=A.D(a)
return new A.bo(a,s.N(c).i("e<1>(2)").a(b),s.i("@<1>").N(c).i("bo<1,2>"))},
C(a,b){var s
A.D(a).i("e<1>").a(b)
a.$flags&1&&A.l(a,"addAll",2)
if(Array.isArray(b)){this.hl(a,b)
return}for(s=J.t(b);s.l();)a.push(s.gn())},
hl(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.ac(a))
for(r=0;r<s;++r)a.push(b[r])},
bN(a){a.$flags&1&&A.l(a,"clear","clear")
a.length=0},
a2(a,b){var s,r
A.D(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.f(A.ac(a))}},
aN(a,b,c){var s=A.D(a)
return new A.V(a,s.N(c).i("1(2)").a(b),s.i("@<1>").N(c).i("V<1,2>"))},
ap(a,b){var s,r=A.b5(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.N(a[s]))
return r.join(b)},
cT(a){return this.ap(a,"")},
cY(a,b){return A.aD(a,0,A.er(b,"count",t.S),A.D(a).c)},
av(a,b){return A.aD(a,b,null,A.D(a).c)},
W(a,b){var s,r,q
A.D(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.f(A.J())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.f(A.ac(a))}return r},
bH(a,b,c,d){var s,r,q
d.a(b)
A.D(a).N(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.f(A.ac(a))}return r},
a5(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ai(a,b,c){if(b<0||b>a.length)throw A.f(A.an(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.f(A.an(c,b,a.length,"end",null))
if(b===c)return A.b([],A.D(a))
return A.b(a.slice(b,c),A.D(a))},
cn(a,b){return this.ai(a,b,null)},
bJ(a,b,c){A.bc(b,c,a.length)
return A.aD(a,b,c,A.D(a).c)},
gD(a){if(a.length>0)return a[0]
throw A.f(A.J())},
gI(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.J())},
gd3(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.J())
throw A.f(A.yy())},
aj(a,b,c,d,e){var s,r,q,p
A.D(a).i("e<1>").a(d)
a.$flags&2&&A.l(a,5)
A.bc(b,c,a.length)
s=c-b
if(s===0)return
A.aG(e,"skipCount")
r=A.h(d)
r=A.dW(J.dS(d.a,e),r.c,r.y[1])
r=A.r(r,A.h(r).i("e.E"))
r.$flags=1
q=r
if(s>q.length)throw A.f(A.v5())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
aD(a,b,c,d){var s,r,q=A.D(a)
q.i("1?").a(d)
a.$flags&2&&A.l(a,"fillRange")
A.bc(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
J(a,b){var s,r
A.D(a).i("k(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.ac(a))}return!1},
Z(a,b){var s,r
A.D(a).i("k(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.ac(a))}return!0},
gfU(a){return new A.aR(a,A.D(a).i("aR<1>"))},
a1(a,b){var s,r,q,p,o,n=A.D(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.l(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.AH()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.an()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.es(b,2))
if(p>0)this.ij(a,p)},
aY(a){return this.a1(a,null)},
ij(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
af(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.E(a[s],b))return s}return-1},
u(a,b){var s
for(s=0;s<a.length;++s)if(J.E(a[s],b))return!0
return!1},
gM(a){return a.length===0},
gab(a){return a.length!==0},
B(a){return A.tE(a,"[","]")},
gq(a){return new J.d9(a,a.length,A.D(a).i("d9<1>"))},
gH(a){return A.fj(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.l(a,"set length","change the length of")
if(b<0)throw A.f(A.an(b,0,null,"newLength",null))
if(b>a.length)A.D(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.f(A.iK(a,b))
return a[b]},
m(a,b,c){A.D(a).c.a(c)
a.$flags&2&&A.l(a)
if(!(b>=0&&b<a.length))throw A.f(A.iK(a,b))
a[b]=c},
jd(a,b,c){var s
A.D(a).i("k(1)").a(b)
if(c>=a.length)return-1
if(c<0)c=0
for(s=c;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
fN(a,b,c){var s
A.D(a).i("k(1)").a(b)
if(c==null)c=a.length-1
if(c<0)return-1
for(s=c;s>=0;--s){if(!(s<a.length))return A.a(a,s)
if(b.$1(a[s]))return s}return-1},
fM(a,b){return this.fN(a,b,null)},
sD(a,b){var s
A.D(a).c.a(b)
s=a.length
if(s===0)throw A.f(A.J())
a.$flags&2&&A.l(a)
if(0>=s)return A.a(a,0)
a[0]=b},
sI(a,b){var s,r
A.D(a).c.a(b)
s=a.length
if(s===0)throw A.f(A.J())
r=s-1
a.$flags&2&&A.l(a)
if(!(r>=0))return A.a(a,r)
a[r]=b},
$iaP:1,
$iI:1,
$ie:1,
$ii:1}
J.hQ.prototype={
jJ(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.i5(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.js.prototype={}
J.d9.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.w(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iG:1}
J.de.prototype={
ac(a,b){var s
A.ap(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcS(b)
if(this.gcS(a)===s)return 0
if(this.gcS(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcS(a){return a===0?1/a<0:a<0},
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
au(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.aL(""+a+".round()"))},
jA(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
Y(a,b,c){if(this.ac(b,c)>0)throw A.f(A.d2(b))
if(this.ac(a,b)<0)return b
if(this.ac(a,c)>0)return c
return a},
aE(a,b){var s
if(b>20)throw A.f(A.an(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcS(a))return"-"+s
return s},
fW(a,b){var s,r,q,p,o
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
o-=r.length}return s+B.h.a6("0",o)},
B(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gH(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ah(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
da(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.f9(a,b)},
a4(a,b){return(a|0)===a?a/b|0:this.f9(a,b)},
f9(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.aL("Result of truncating division is "+A.N(s)+": "+A.N(a)+" ~/ "+b))},
a3(a,b){if(b<0)throw A.f(A.d2(b))
return b>31?0:a<<b>>>0},
bF(a,b){return b>31?0:a<<b>>>0},
bY(a,b){var s
if(b<0)throw A.f(A.d2(b))
if(a>0)s=this.bG(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
E(a,b){var s
if(a>0)s=this.bG(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bd(a,b){if(0>b)throw A.f(A.d2(b))
return this.bG(a,b)},
bG(a,b){return b>31?0:a>>>b},
gaq(a){return A.cC(t.q)},
$ibl:1,
$id:1,
$iF:1}
J.e1.prototype={
h4(a){return-a},
gfu(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a4(q,4294967296)
s+=32}return s-Math.clz32(q)},
gaq(a){return A.cC(t.S)},
$iab:1,
$ic:1}
J.f2.prototype={
gaq(a){return A.cC(t.i)},
$iab:1}
J.cN.prototype={
dR(a,b,c){var s=b.length
if(c>s)throw A.f(A.an(c,0,s,null,null))
return new A.ix(b,a,c)},
cB(a,b){return this.dR(a,b,0)},
fD(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.aB(a,r-s)},
fT(a,b,c){A.vI(0,0,a.length,"startIndex")
return A.D3(a,b,c,0)},
ee(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.df){s=b.e
s=!(s==null?b.e=b.hx():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.hI(a,b)}},
hI(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.tr(b,a),s=s.gq(s),r=0,q=1;s.l();){p=s.gn()
o=p.gd4()
n=p.gbO()
q=n-o
if(q===0&&r===o)continue
B.a.p(m,this.bb(a,r,o))
r=n}if(r<a.length||q>0)B.a.p(m,this.aB(a,r))
return m},
d5(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bb(a,b,c){return a.substring(b,A.bc(b,c,a.length))},
aB(a,b){return this.bb(a,b,null)},
ci(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.yD(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.yE(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
a6(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.bw)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
bT(a,b,c){var s=b-a.length
if(s<=0)return a
return this.a6(c,s)+a},
bQ(a,b,c){var s
if(c<0||c>a.length)throw A.f(A.an(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
af(a,b){return this.bQ(a,b,0)},
jn(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
u(a,b){return A.CZ(a,b,0)},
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
gaq(a){return A.cC(t.N)},
gk(a){return a.length},
h(a,b){if(b>=a.length)throw A.f(A.iK(a,b))
return a[b]},
$iaP:1,
$iab:1,
$ibl:1,
$ijL:1,
$in:1}
A.dC.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.u(b)
r=s.gk(b)
if(r===0)return
q=l.a+r
if(l.b.length<q)l.eF(q)
if(t.p.b(b))B.e.aA(l.b,l.a,q,b)
else for(p=0;p<r;++p){o=l.b
n=l.a+p
m=s.h(b,p)
o.$flags&2&&A.l(o)
if(!(n>=0&&n<o.length))return A.a(o,n)
o[n]=m}l.a=q},
iH(a){var s=this,r=s.b,q=s.a
if(r.length===q)s.eF(q)
r=s.b
q=s.a
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=a
s.a=q+1},
eF(a){var s,r,q,p=a*2
if(p<1024)p=1024
else{s=p-1
s|=B.b.E(s,1)
s|=s>>>2
s|=s>>>4
s|=s>>>8
p=((s|s>>>16)>>>0)+1}r=new Uint8Array(p)
q=this.b
B.e.aA(r,0,q.length,q)
this.b=r},
bk(){var s,r=this
if(r.a===0)return $.dR()
s=J.bK(B.e.gK(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dR()
return s},
gk(a){return this.a},
$itB:1}
A.cX.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.P(b))
B.a.p(this.b,s)
this.a=this.a+s.length},
bk(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dR()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.bN(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.w)(s),++o,p=m){n=s[o]
m=p+n.length
B.e.aA(q,p,m,n)}l.a=0
B.a.bN(s)
return q},
gk(a){return this.a},
$itB:1}
A.cp.prototype={
gq(a){return new A.eA(J.t(this.gaZ()),A.h(this).i("eA<1,2>"))},
gk(a){return J.a9(this.gaZ())},
gM(a){return J.hk(this.gaZ())},
gab(a){return J.hl(this.gaZ())},
av(a,b){var s=A.h(this)
return A.dW(J.dS(this.gaZ(),b),s.c,s.y[1])},
a5(a,b){return A.h(this).y[1].a(J.iU(this.gaZ(),b))},
gD(a){return A.h(this).y[1].a(J.d7(this.gaZ()))},
gI(a){return A.h(this).y[1].a(J.tv(this.gaZ()))},
u(a,b){return J.tt(this.gaZ(),b)},
B(a){return J.cE(this.gaZ())}}
A.eA.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iG:1}
A.da.prototype={
gaZ(){return this.a}}
A.fx.prototype={$iI:1}
A.fw.prototype={
h(a,b){return this.$ti.y[1].a(J.Z(this.a,b))},
m(a,b,c){var s=this.$ti
J.d6(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.yb(this.a,b)},
p(a,b){var s=this.$ti
J.aV(this.a,s.c.a(s.y[1].a(b)))},
a1(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.kZ(this,b)
J.uT(this.a,s)},
bJ(a,b,c){var s=this.$ti
return A.dW(J.y9(this.a,b,c),s.c,s.y[1])},
aj(a,b,c,d,e){var s=this.$ti
J.yc(this.a,b,c,A.dW(s.i("e<2>").a(d),s.y[1],s.c),e)},
aA(a,b,c,d){return this.aj(0,b,c,d,0)},
$iI:1,
$ii:1}
A.kZ.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.c7.prototype={
cH(a,b){return new A.c7(this.a,this.$ti.i("@<1>").N(b).i("c7<1,2>"))},
gaZ(){return this.a}}
A.bY.prototype={
dT(a,b,c){return new A.bY(this.a,this.$ti.i("@<1,2>").N(b).N(c).i("bY<1,2,3,4>"))},
v(a){return this.a.v(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
C(a,b){var s=this.$ti
this.a.C(0,new A.bY(s.i("C<3,4>").a(b),s.i("bY<3,4,1,2>")))},
ag(a,b){return this.$ti.i("4?").a(this.a.ag(0,b))},
a2(a,b){this.a.a2(0,new A.j2(this,this.$ti.i("~(3,4)").a(b)))},
ga8(){var s=this.$ti
return A.dW(this.a.ga8(),s.c,s.y[2])},
gaQ(){var s=this.$ti
return A.dW(this.a.gaQ(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gM(a){var s=this.a
return s.gM(s)},
gab(a){var s=this.a
return s.gab(s)},
gaK(){var s=this.a.gaK(),r=this.$ti.i("a4<3,4>"),q=A.h(s)
return A.jB(s,q.N(r).i("1(e.E)").a(new A.j1(this)),q.i("e.E"),r)}}
A.j2.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.j1.prototype={
$1(a){var s=this.a.$ti
s.i("a4<1,2>").a(a)
return new A.a4(s.y[2].a(a.a),s.y[3].a(a.b),s.i("a4<3,4>"))},
$S(){return this.a.$ti.i("a4<3,4>(a4<1,2>)")}}
A.cO.prototype={
B(a){return"LateInitializationError: "+this.a}}
A.az.prototype={
gk(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.jY.prototype={}
A.I.prototype={}
A.W.prototype={
gq(a){var s=this
return new A.au(s,s.gk(s),A.h(s).i("au<W.E>"))},
gM(a){return this.gk(this)===0},
gD(a){if(this.gk(this)===0)throw A.f(A.J())
return this.a5(0,0)},
gI(a){var s=this
if(s.gk(s)===0)throw A.f(A.J())
return s.a5(0,s.gk(s)-1)},
u(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.E(r.a5(0,s),b))return!0
if(q!==r.gk(r))throw A.f(A.ac(r))}return!1},
Z(a,b){var s,r,q=this
A.h(q).i("k(W.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.a5(0,r)))return!1
if(s!==q.gk(q))throw A.f(A.ac(q))}return!0},
J(a,b){var s,r,q=this
A.h(q).i("k(W.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.a5(0,r)))return!0
if(s!==q.gk(q))throw A.f(A.ac(q))}return!1},
ap(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.N(p.a5(0,0))
if(o!==p.gk(p))throw A.f(A.ac(p))
for(r=s,q=1;q<o;++q){r=r+b+A.N(p.a5(0,q))
if(o!==p.gk(p))throw A.f(A.ac(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.N(p.a5(0,q))
if(o!==p.gk(p))throw A.f(A.ac(p))}return r.charCodeAt(0)==0?r:r}},
bn(a,b){return this.d9(0,A.h(this).i("k(W.E)").a(b))},
aN(a,b,c){var s=A.h(this)
return new A.V(this,s.N(c).i("1(W.E)").a(b),s.i("@<W.E>").N(c).i("V<1,2>"))},
W(a,b){var s,r,q,p=this
A.h(p).i("W.E(W.E,W.E)").a(b)
s=p.gk(p)
if(s===0)throw A.f(A.J())
r=p.a5(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.a5(0,q))
if(s!==p.gk(p))throw A.f(A.ac(p))}return r},
av(a,b){return A.aD(this,b,null,A.h(this).i("W.E"))},
b7(a,b){var s=A.r(this,A.h(this).i("W.E"))
return s},
bI(a){return this.b7(0,!0)}}
A.bu.prototype={
cp(a,b,c,d){var s,r=this.b
A.aG(r,"start")
s=this.c
if(s!=null){A.aG(s,"end")
if(r>s)throw A.f(A.an(r,0,s,"start",null))}},
ghN(){var s=J.a9(this.a),r=this.c
if(r==null||r>s)return s
return r},
giv(){var s=J.a9(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.a9(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a5(a,b){var s=this,r=s.giv()+b
if(b<0||r>=s.ghN())throw A.f(A.hL(b,s.gk(0),s,null,"index"))
return J.iU(s.a,r)},
av(a,b){var s,r,q=this
A.aG(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.ca(q.$ti.i("ca<1>"))
return A.aD(q.a,s,r,q.$ti.c)},
cY(a,b){var s,r,q,p=this
A.aG(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.aD(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.aD(p.a,r,q,p.$ti.c)}},
b7(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.u(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.jr(0,n):J.v7(0,n)}r=A.b5(s,m.a5(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.m(r,q,m.a5(n,o+q))
if(m.gk(n)<l)throw A.f(A.ac(p))}return r},
bI(a){return this.b7(0,!0)}}
A.au.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.u(q),o=p.gk(q)
if(r.b!==o)throw A.f(A.ac(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a5(q,s);++r.c
return!0},
$iG:1}
A.bN.prototype={
gq(a){var s=this.a
return new A.dh(s.gq(s),this.b,A.h(this).i("dh<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gM(a){var s=this.a
return s.gM(s)},
gD(a){var s=this.a
return this.b.$1(s.gD(s))},
gI(a){var s=this.a
return this.b.$1(s.gI(s))},
a5(a,b){var s=this.a
return this.b.$1(s.a5(s,b))}}
A.c9.prototype={$iI:1}
A.dh.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iG:1}
A.V.prototype={
gk(a){return J.a9(this.a)},
a5(a,b){return this.b.$1(J.iU(this.a,b))}}
A.O.prototype={
gq(a){return new A.bv(J.t(this.a),this.b,this.$ti.i("bv<1>"))},
aN(a,b,c){var s=this.$ti
return new A.bN(this,s.N(c).i("1(2)").a(b),s.i("@<1>").N(c).i("bN<1,2>"))}}
A.bv.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iG:1}
A.bo.prototype={
gq(a){return new A.eU(J.t(this.a),this.b,B.aE,this.$ti.i("eU<1,2>"))}}
A.eU.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.t(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iG:1}
A.dz.prototype={
gq(a){var s=this.a
return new A.fs(s.gq(s),this.b,A.h(this).i("fs<1>"))}}
A.eQ.prototype={
gk(a){var s=this.a,r=s.gk(s)
s=this.b
if(r>s)return s
return r},
$iI:1}
A.fs.prototype={
l(){if(--this.b>=0)return this.a.l()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iG:1}
A.dA.prototype={
gq(a){return new A.dB(J.t(this.a),this.b,this.$ti.i("dB<1>"))}}
A.dB.prototype={
l(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.l()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iG:1}
A.ck.prototype={
av(a,b){A.dU(b,"count",t.S)
A.aG(b,"count")
return new A.ck(this.a,this.b+b,A.h(this).i("ck<1>"))},
gq(a){var s=this.a
return new A.fp(s.gq(s),this.b,A.h(this).i("fp<1>"))}}
A.e_.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
av(a,b){A.dU(b,"count",t.S)
A.aG(b,"count")
return new A.e_(this.a,this.b+b,this.$ti)},
$iI:1}
A.fp.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iG:1}
A.ca.prototype={
gq(a){return B.aE},
gM(a){return!0},
gk(a){return 0},
gD(a){throw A.f(A.J())},
gI(a){throw A.f(A.J())},
a5(a,b){throw A.f(A.an(b,0,0,"index",null))},
u(a,b){return!1},
Z(a,b){this.$ti.i("k(1)").a(b)
return!0},
J(a,b){this.$ti.i("k(1)").a(b)
return!1},
bn(a,b){this.$ti.i("k(1)").a(b)
return this},
aN(a,b,c){this.$ti.N(c).i("1(2)").a(b)
return new A.ca(c.i("ca<0>"))},
av(a,b){A.aG(b,"count")
return this},
b7(a,b){var s=J.jr(0,this.$ti.c)
return s},
bI(a){return this.b7(0,!0)}}
A.eR.prototype={
l(){return!1},
gn(){throw A.f(A.J())},
$iG:1}
A.dd.prototype={
gk(a){return J.a9(this.a)},
gM(a){return J.hk(this.a)},
gab(a){return J.hl(this.a)},
gD(a){return new A.v(this.b,J.d7(this.a))},
a5(a,b){return new A.v(b+this.b,J.iU(this.a,b))},
u(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.dM(s)){A.m(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.aC()
n=J.dS(this.a,p-this.b)
q=n.gq(n)
return q.l()&&J.E(q.gn(),o)}return!1},
av(a,b){A.dU(b,"count",t.S)
A.aG(b,"count")
return new A.dd(J.dS(this.a,b),b+this.b,A.h(this).i("dd<1>"))},
gq(a){return new A.A(J.t(this.a),this.b,A.h(this).i("A<1>"))}}
A.dZ.prototype={
gI(a){var s,r=this.a,q=J.u(r),p=q.gk(r)
if(p<=0)throw A.f(A.J())
s=q.gI(r)
if(p!==q.gk(r))throw A.f(A.ac(this))
return new A.v(p-1+this.b,s)},
u(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.dM(s)){A.m(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.aC()
q=o-this.b
m=this.a
p=J.u(m)
return q<p.gk(m)&&J.E(p.a5(m,q),n)}return!1},
av(a,b){A.dU(b,"count",t.S)
A.aG(b,"count")
return new A.dZ(J.dS(this.a,b),this.b+b,this.$ti)},
$iI:1}
A.A.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.v(this.b+s,this.a.gn()):A.q(A.J())},
$iG:1}
A.ak.prototype={
sk(a,b){throw A.f(A.aL("Cannot change the length of a fixed-length list"))},
p(a,b){A.af(a).i("ak.E").a(b)
throw A.f(A.aL("Cannot add to a fixed-length list"))}}
A.bR.prototype={
m(a,b,c){A.h(this).i("bR.E").a(c)
throw A.f(A.aL("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.f(A.aL("Cannot change the length of an unmodifiable list"))},
p(a,b){A.h(this).i("bR.E").a(b)
throw A.f(A.aL("Cannot add to an unmodifiable list"))},
a1(a,b){A.h(this).i("c(bR.E,bR.E)?").a(b)
throw A.f(A.aL("Cannot modify an unmodifiable list"))},
aj(a,b,c,d,e){A.h(this).i("e<bR.E>").a(d)
throw A.f(A.aL("Cannot modify an unmodifiable list"))},
aA(a,b,c,d){return this.aj(0,b,c,d,0)}}
A.ed.prototype={}
A.aR.prototype={
gk(a){return J.a9(this.a)},
a5(a,b){var s=this.a,r=J.u(s)
return r.a5(s,r.gk(s)-1-b)}}
A.h8.prototype={}
A.v.prototype={$r:"+(1,2)",$s:1}
A.fH.prototype={$r:"+after,before(1,2)",$s:2}
A.fI.prototype={$r:"+borrows,here(1,2)",$s:3}
A.cZ.prototype={$r:"+bounds,type(1,2)",$s:4}
A.ct.prototype={$r:"+box,points(1,2)",$s:5}
A.fJ.prototype={$r:"+bytes,dictionary(1,2)",$s:6}
A.fK.prototype={$r:"+bytes,number(1,2)",$s:7}
A.fL.prototype={$r:"+dictionary,jpeg(1,2)",$s:8}
A.dH.prototype={$r:"+dots,jpeg(1,2)",$s:9}
A.ej.prototype={$r:"+height,width(1,2)",$s:10}
A.cu.prototype={$r:"+(1,2,3)",$s:11}
A.fM.prototype={$r:"+above,number,object(1,2,3)",$s:12}
A.dI.prototype={$r:"+above,page,value(1,2,3)",$s:13}
A.ek.prototype={$r:"+bytes,filter,number(1,2,3)",$s:14}
A.fN.prototype={$r:"+dictionary,names,shapes(1,2,3)",$s:15}
A.cv.prototype={$r:"+end,start,text(1,2,3)",$s:16}
A.dJ.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:17}
A.dK.prototype={$r:"+font,isDownward,scale(1,2,3)",$s:18}
A.fO.prototype={$r:"+isKnown,isRightToLeft,places(1,2,3)",$s:19}
A.fP.prototype={$r:"+line,picture,rect(1,2,3)",$s:20}
A.fQ.prototype={$r:"+start,unicode,width(1,2,3)",$s:21}
A.el.prototype={$r:"+start,unit,width(1,2,3)",$s:22}
A.fR.prototype={$r:"+at,bottom,isLine,top(1,2,3,4)",$s:23}
A.fS.prototype={$r:"+box,ids,isAfterGap,text(1,2,3,4)",$s:24}
A.fT.prototype={$r:"+bytes,file,pages,password(1,2,3,4)",$s:25}
A.fU.prototype={$r:"+end,first,pieces,start(1,2,3,4)",$s:26}
A.fV.prototype={$r:"+end,gaps,origin,start(1,2,3,4)",$s:27}
A.fW.prototype={$r:"+isRightToLeft,left,right,text(1,2,3,4)",$s:28}
A.fX.prototype={$r:"+end,ids,line,mark,start(1,2,3,4,5)",$s:29}
A.fY.prototype={$r:"+isLine,x1,x2,y1,y2(1,2,3,4,5)",$s:30}
A.fZ.prototype={$r:"+end,isNumber,next,room,start,word(1,2,3,4,5,6)",$s:31}
A.dX.prototype={
dT(a,b,c){var s=A.h(this)
return A.ve(this,s.c,s.y[1],b,c)},
gM(a){return this.gk(this)===0},
gab(a){return this.gk(this)!==0},
B(a){return A.tI(this)},
m(a,b,c){var s=A.h(this)
s.c.a(b)
s.y[1].a(c)
A.tC()},
ag(a,b){A.tC()},
C(a,b){A.h(this).i("C<1,2>").a(b)
A.tC()},
gaK(){return new A.c5(this.iY(),A.h(this).i("c5<a4<1,2>>"))},
iY(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaK(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga8(),o=o.gq(o),n=A.h(s),m=n.y[1],n=n.i("a4<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.a4(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
fQ(a,b,c,d){var s=A.x(c,d)
this.a2(0,new A.j8(this,A.h(this).N(c).N(d).i("a4<1,2>(3,4)").a(b),s))
return s},
$iC:1}
A.j8.prototype={
$2(a,b){var s=A.h(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.h(this.a).i("~(1,2)")}}
A.at.prototype={
gk(a){return this.b.length},
geL(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
v(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.v(b))return null
return this.b[this.a[b]]},
a2(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.geL()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga8(){return new A.dF(this.geL(),this.$ti.i("dF<1>"))},
gaQ(){return new A.dF(this.b,this.$ti.i("dF<2>"))}}
A.dF.prototype={
gk(a){return this.a.length},
gM(a){return 0===this.a.length},
gab(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.cq(s,s.length,this.$ti.i("cq<1>"))}}
A.cq.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iG:1}
A.c_.prototype={
br(){var s=this,r=s.$map
if(r==null){r=new A.dg(s.$ti.i("dg<1,2>"))
A.x3(s.a,r)
s.$map=r}return r},
v(a){return this.br().v(a)},
h(a,b){return this.br().h(0,b)},
a2(a,b){this.$ti.i("~(1,2)").a(b)
this.br().a2(0,b)},
ga8(){var s=this.br()
return new A.aa(s,A.h(s).i("aa<1>"))},
gaQ(){var s=this.br()
return new A.aB(s,A.h(s).i("aB<2>"))},
gk(a){return this.br().a}}
A.dY.prototype={
p(a,b){A.h(this).c.a(b)
A.yp()}}
A.aW.prototype={
gk(a){return this.b},
gM(a){return this.b===0},
gab(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.cq(s,s.length,r.$ti.i("cq<1>"))},
u(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
e9(a){return A.b0(this,this.$ti.c)}}
A.aZ.prototype={
gk(a){return this.a.length},
gM(a){return this.a.length===0},
gab(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.cq(s,s.length,this.$ti.i("cq<1>"))},
br(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.dg(o.$ti.i("dg<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.w)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
u(a,b){return this.br().v(b)},
e9(a){return A.b0(this,this.$ti.c)}}
A.hO.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.cf&&this.a.U(0,b.a)&&A.uq(this)===A.uq(b)},
gH(a){return A.hZ(this.a,A.uq(this),B.B,B.B)},
B(a){var s=B.a.ap([A.cC(this.$ti.c)],", ")
return this.a.B(0)+" with "+("<"+s+">")}}
A.cf.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.CB(A.qq(this.a),this.$ti)}}
A.jQ.prototype={
$0(){return B.c.bz(1000*this.a.now())},
$S:22}
A.fn.prototype={}
A.kk.prototype={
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
A.fh.prototype={
B(a){return"Null check operator used on a null value"}}
A.hT.prototype={
B(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ie.prototype={
B(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.jE.prototype={
B(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.eT.prototype={}
A.h2.prototype={
B(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$icW:1}
A.b4.prototype={
B(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.xy(r==null?"unknown":r)+"'"},
$icd:1,
gjL(){return this},
$C:"$1",
$R:1,
$D:null}
A.hq.prototype={$C:"$0",$R:0}
A.hr.prototype={$C:"$2",$R:2}
A.ic.prototype={}
A.ib.prototype={
B(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.xy(s)+"'"}}
A.dV.prototype={
U(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dV))return!1
return this.$_target===b.$_target&&this.a===b.a},
gH(a){return(A.hi(this.a)^A.fj(this.$_target))>>>0},
B(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.i5(this.a)+"'")}}
A.i7.prototype={
B(a){return"RuntimeError: "+this.a}}
A.bB.prototype={
gk(a){return this.a},
gM(a){return this.a===0},
gab(a){return this.a!==0},
ga8(){return new A.aa(this,A.h(this).i("aa<1>"))},
gaQ(){return new A.aB(this,A.h(this).i("aB<2>"))},
gaK(){return new A.aJ(this,A.h(this).i("aJ<1,2>"))},
v(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.je(a)},
je(a){var s=this.d
if(s==null)return!1
return this.cd(this.eh(s,a),a)>=0},
C(a,b){A.h(this).i("C<1,2>").a(b).a2(0,new A.ju(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.jf(b)},
jf(a){var s,r,q=this.d
if(q==null)return null
s=this.eh(q,a)
r=this.cd(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.h(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.eg(s==null?q.b=q.dA():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.eg(r==null?q.c=q.dA():r,b,c)}else q.jh(b,c)},
jh(a,b){var s,r,q,p,o=this,n=A.h(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.dA()
r=o.cR(a)
q=s[r]
if(q==null)s[r]=[o.dB(a,b)]
else{p=o.cd(q,a)
if(p>=0)q[p].b=b
else q.push(o.dB(a,b))}},
ag(a,b){var s=this
if(typeof b=="string")return s.f0(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.f0(s.c,b)
else return s.jg(b)},
jg(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cR(a)
r=n[s]
q=o.cd(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.fd(p)
if(r.length===0)delete n[s]
return p.b},
a2(a,b){var s,r,q=this
A.h(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.ac(q))
s=s.c}},
eg(a,b,c){var s,r=A.h(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.dB(b,c)
else s.b=c},
f0(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.fd(s)
delete a[b]
return s.b},
eP(){this.r=this.r+1&1073741823},
dB(a,b){var s=this,r=A.h(s),q=new A.jx(r.c.a(a),r.y[1].a(b))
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
cR(a){return J.bk(a)&1073741823},
eh(a,b){return a[this.cR(b)]},
cd(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.E(a[r].a,b))return r
return-1},
B(a){return A.tI(this)},
dA(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$itH:1}
A.ju.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.h(this.a).i("~(1,2)")}}
A.jx.prototype={}
A.aa.prototype={
gk(a){return this.a.a},
gM(a){return this.a.a===0},
gq(a){var s=this.a
return new A.a0(s,s.r,s.e,this.$ti.i("a0<1>"))},
u(a,b){return this.a.v(b)},
a2(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.f(A.ac(s))
r=r.c}}}
A.a0.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ac(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iG:1}
A.aB.prototype={
gk(a){return this.a.a},
gM(a){return this.a.a===0},
gq(a){var s=this.a
return new A.ax(s,s.r,s.e,this.$ti.i("ax<1>"))},
a2(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.f(A.ac(s))
r=r.c}}}
A.ax.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ac(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iG:1}
A.aJ.prototype={
gk(a){return this.a.a},
gM(a){return this.a.a===0},
gq(a){var s=this.a
return new A.f4(s,s.r,s.e,this.$ti.i("f4<1,2>"))}}
A.f4.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ac(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a4(s.a,s.b,r.$ti.i("a4<1,2>"))
r.c=s.c
return!0}},
$iG:1}
A.dg.prototype={
cR(a){return A.Ca(a)&1073741823},
cd(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.E(a[r].a,b))return r
return-1}}
A.rf.prototype={
$1(a){return this.a(a)},
$S:98}
A.rg.prototype={
$2(a,b){return this.a(a,b)},
$S:190}
A.rh.prototype={
$1(a){return this.a(A.aq(a))},
$S:113}
A.a6.prototype={
B(a){return this.fb(!1)},
fb(a){var s,r,q,p,o,n=this.hS(),m=this.cu(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.vC(o):l+A.N(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
hS(){var s,r=this.$s
while($.lI.length<=r)B.a.p($.lI,null)
s=$.lI[r]
if(s==null){s=this.hw()
B.a.m($.lI,r,s)}return s},
hw(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.jq(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(j,q,r[s])}}j=A.yI(j,!1,k)
j.$flags=3
return j}}
A.b8.prototype={
cu(){return[this.a,this.b]},
U(a,b){if(b==null)return!1
return b instanceof A.b8&&this.$s===b.$s&&J.E(this.a,b.a)&&J.E(this.b,b.b)},
gH(a){return A.hZ(this.$s,this.a,this.b,B.B)}}
A.aS.prototype={
cu(){return[this.a,this.b,this.c]},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.aS&&s.$s===b.$s&&J.E(s.a,b.a)&&J.E(s.b,b.b)&&J.E(s.c,b.c)},
gH(a){var s=this
return A.hZ(s.$s,s.a,s.b,s.c)}}
A.bg.prototype={
cu(){return this.a},
U(a,b){if(b==null)return!1
return b instanceof A.bg&&this.$s===b.$s&&A.zy(this.a,b.a)},
gH(a){return A.hZ(this.$s,A.K(this.a),B.B,B.B)}}
A.df.prototype={
B(a){return"RegExp/"+this.a+"/"+this.b.flags},
geQ(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.v9(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
hx(){var s,r=this.a
if(!B.h.u(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cM(a){var s=this.b.exec(a)
if(s==null)return null
return new A.fC(s)},
dR(a,b,c){var s=b.length
if(c>s)throw A.f(A.an(c,0,s,null,null))
return new A.ii(this,b,c)},
cB(a,b){return this.dR(0,b,0)},
eD(a,b){var s,r=this.geQ()
if(r==null)r=A.h9(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.fC(s)},
$ijL:1,
$iz1:1}
A.fC.prototype={
gd4(){return this.b.index},
gbO(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$ic0:1,
$ifl:1}
A.ii.prototype={
gq(a){return new A.ee(this.a,this.b,this.c)}}
A.ee.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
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
A.fr.prototype={
gbO(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.f(A.jV(b,null))
return this.c},
$ic0:1,
gd4(){return this.a}}
A.ix.prototype={
gq(a){return new A.iy(this.a,this.b,this.c)},
gD(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.fr(r,s)
throw A.f(A.J())}}
A.iy.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fr(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iG:1}
A.l_.prototype={
c6(){var s=this.b
if(s===this)throw A.f(A.jv(""))
return s}}
A.cQ.prototype={
gaq(a){return B.e9},
cG(a,b,c){A.bU(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
fp(a){return this.cG(a,0,null)},
fn(a,b,c){A.bU(a,b,c)
if(c==null)c=B.b.a4(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cF(a,b,c){A.bU(a,b,c)
if(c==null)c=B.b.a4(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
fo(a){return this.cF(a,0,null)},
cE(a,b,c){A.bU(a,b,c)
c=B.b.a4(a.byteLength-b,4)
return new Float32Array(a,b,c)},
fl(a){return this.cE(a,0,null)},
iI(a,b,c){A.bU(a,b,c)
c=B.b.a4(a.byteLength-b,8)
return new Float64Array(a,b,c)},
fm(a){return this.iI(a,0,null)},
cD(a,b,c){A.bU(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
fj(a){return this.cD(a,0,null)},
$iab:1,
$icQ:1,
$iey:1}
A.e5.prototype={$ie5:1}
A.fc.prototype={
gK(a){if(((a.$flags|0)&2)!==0)return new A.iE(a.buffer)
else return a.buffer},
i4(a,b,c,d){var s=A.an(b,0,c,d,null)
throw A.f(s)},
eq(a,b,c,d){if(b>>>0!==b||b>c)this.i4(a,b,c,d)}}
A.iE.prototype={
cG(a,b,c){var s=A.vg(this.a,b,c)
s.$flags=3
return s},
fp(a){return this.cG(0,0,null)},
fn(a,b,c){var s=A.yP(this.a,b,c)
s.$flags=3
return s},
cF(a,b,c){var s=A.yQ(this.a,b,c)
s.$flags=3
return s},
fo(a){return this.cF(0,0,null)},
cE(a,b,c){var s=A.yN(this.a,b,c)
s.$flags=3
return s},
fl(a){return this.cE(0,0,null)},
fm(a){var s=A.yO(this.a,0,null)
s.$flags=3
return s},
cD(a,b,c){var s=A.yL(this.a,b,c)
s.$flags=3
return s},
fj(a){return this.cD(0,0,null)},
$iey:1}
A.f6.prototype={
gaq(a){return B.ea},
$iab:1,
$itA:1}
A.aQ.prototype={
gk(a){return a.length},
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
$iaP:1,
$ibq:1}
A.cR.prototype={
h(a,b){A.cx(b,a,a.length)
return a[b]},
m(a,b,c){A.a3(c)
a.$flags&2&&A.l(a)
A.cx(b,a,a.length)
a[b]=c},
aj(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.l(a,5)
if(t.dQ.b(d)){this.f4(a,b,c,d,e)
return}this.ef(a,b,c,d,e)},
aA(a,b,c,d){return this.aj(a,b,c,d,0)},
$iI:1,
$ie:1,
$ii:1}
A.br.prototype={
m(a,b,c){A.m(c)
a.$flags&2&&A.l(a)
A.cx(b,a,a.length)
a[b]=c},
aj(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.l(a,5)
if(t.aj.b(d)){this.f4(a,b,c,d,e)
return}this.ef(a,b,c,d,e)},
aA(a,b,c,d){return this.aj(a,b,c,d,0)},
$iI:1,
$ie:1,
$ii:1}
A.f7.prototype={
gaq(a){return B.eb},
ai(a,b,c){return new Float32Array(a.subarray(b,A.c6(b,c,a.length)))},
$iab:1,
$ijd:1}
A.f8.prototype={
gaq(a){return B.ec},
ai(a,b,c){return new Float64Array(a.subarray(b,A.c6(b,c,a.length)))},
$iab:1,
$ije:1}
A.f9.prototype={
gaq(a){return B.ed},
h(a,b){A.cx(b,a,a.length)
return a[b]},
ai(a,b,c){return new Int16Array(a.subarray(b,A.c6(b,c,a.length)))},
$iab:1,
$ijm:1}
A.fa.prototype={
gaq(a){return B.ee},
h(a,b){A.cx(b,a,a.length)
return a[b]},
ai(a,b,c){return new Int32Array(a.subarray(b,A.c6(b,c,a.length)))},
$iab:1,
$ijn:1}
A.fb.prototype={
gaq(a){return B.ef},
h(a,b){A.cx(b,a,a.length)
return a[b]},
ai(a,b,c){return new Int8Array(a.subarray(b,A.c6(b,c,a.length)))},
$iab:1,
$ijo:1}
A.fd.prototype={
gaq(a){return B.eh},
h(a,b){A.cx(b,a,a.length)
return a[b]},
ai(a,b,c){return new Uint16Array(a.subarray(b,A.c6(b,c,a.length)))},
$iab:1,
$ikm:1}
A.fe.prototype={
gaq(a){return B.ei},
h(a,b){A.cx(b,a,a.length)
return a[b]},
ai(a,b,c){return new Uint32Array(a.subarray(b,A.c6(b,c,a.length)))},
$iab:1,
$iec:1}
A.ff.prototype={
gaq(a){return B.ej},
gk(a){return a.length},
h(a,b){A.cx(b,a,a.length)
return a[b]},
ai(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.c6(b,c,a.length)))},
$iab:1,
$ikn:1}
A.di.prototype={
gaq(a){return B.ek},
gk(a){return a.length},
h(a,b){A.cx(b,a,a.length)
return a[b]},
ai(a,b,c){return new Uint8Array(a.subarray(b,A.c6(b,c,a.length)))},
cn(a,b){return this.ai(a,b,null)},
$iab:1,
$idi:1,
$iY:1}
A.fD.prototype={}
A.fE.prototype={}
A.fF.prototype={}
A.fG.prototype={}
A.bP.prototype={
i(a){return A.h6(v.typeUniverse,this,a)},
N(a){return A.w7(v.typeUniverse,this,a)}}
A.io.prototype={}
A.iB.prototype={
B(a){return A.ba(this.a,null)}}
A.im.prototype={
B(a){return this.a}}
A.em.prototype={$icm:1}
A.kW.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:60}
A.kV.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:149}
A.kX.prototype={
$0(){this.a.$0()},
$S:43}
A.kY.prototype={
$0(){this.a.$0()},
$S:43}
A.mc.prototype={
hj(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.es(new A.md(this,b),0),a)
else throw A.f(A.aL("`setTimeout()` not found."))},
fz(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.f(A.aL("Canceling a timer."))}}
A.md.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:5}
A.ij.prototype={
dU(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.el(a)
else{s=r.a
if(q.i("db<1>").b(a))s.ep(a)
else s.eu(a)}},
dV(a,b){var s
if(b==null)b=A.j0(a)
s=this.a
if(this.b)s.dj(new A.bz(a,b))
else s.df(new A.bz(a,b))}}
A.mS.prototype={
$1(a){return this.a.$2(0,a)},
$S:33}
A.mT.prototype={
$2(a,b){this.a.$2(1,new A.eT(a,t.l.a(b)))},
$S:89}
A.qf.prototype={
$2(a,b){this.a(A.m(a),b)},
$S:91}
A.cw.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
ik(a,b){var s,r,q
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
o.d=null}q=o.ik(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.w1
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
o.a=A.w1
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.f(A.M("sync*"))}return!1},
fg(a){var s,r,q=this
if(a instanceof A.c5){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.p(r,q.a)
q.a=s
return 2}else{q.d=J.t(a)
return 2}},
$iG:1}
A.c5.prototype={
gq(a){return new A.cw(this.a(),this.$ti.i("cw<1>"))}}
A.bz.prototype={
B(a){return A.N(this.a)},
$iah:1,
gbZ(){return this.b}}
A.il.prototype={
dV(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.M("Future already completed"))
s.df(A.AG(a,b))},
fA(a){return this.dV(a,null)}}
A.fv.prototype={
dU(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.M("Future already completed"))
s.el(r.i("1/").a(a))}}
A.dD.prototype={
jr(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.dM(s,t.iW.a(this.d),a.a,t.y,t.K)},
j5(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.il(l,q,m,a.b,o,n,t.l)
else p=l.dM(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.aF(s))){if((r.c&1)!==0)throw A.f(A.b3("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.b3("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.aM.prototype={
fV(a,b,c){var s,r,q,p=this.$ti
p.N(c).i("1/(2)").a(a)
s=$.ar
if(s===B.H){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.f(A.d8(b,"onError",u.c))}else{r=p.c
a=s.f_(s,c.i("@<0/>").N(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.Bv(b,s)}q=new A.aM(s,c.i("aM<0>"))
r=b==null?1:3
this.de(new A.dD(q,r,a,b,p.i("@<1>").N(c).i("dD<1,2>")))
return q},
fa(a,b,c){var s,r=this.$ti
r.N(c).i("1/(2)").a(a)
s=new A.aM($.ar,c.i("aM<0>"))
this.de(new A.dD(s,19,a,b,r.i("@<1>").N(c).i("dD<1,2>")))
return s},
ir(a){this.a=this.a&1|16
this.c=a},
cr(a){this.a=a.a&30|this.a&1
this.c=a.c},
de(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.j_.a(r.c)
if((s.a&24)===0){s.de(a)
return}r.cr(s)}q=r.b
q.c7(q,new A.l3(r,a))}},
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
return}m.cr(n)}l.a=m.cA(a)
s=m.b
s.c7(s,new A.l7(l,m))}},
cz(){var s=t.F.a(this.c)
this.c=null
return this.cA(s)},
cA(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
eu(a){var s,r=this
r.$ti.c.a(a)
s=r.cz()
r.a=8
r.c=a
A.eg(r,s)},
hv(a){var s=this.cz()
this.cr(a)
A.eg(this,s)},
dj(a){var s=this.cz()
this.ir(a)
A.eg(this,s)},
el(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("db<1>").b(a)){this.ep(a)
return}this.hm(a)},
hm(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.c7(s,new A.l5(r,a))},
ep(a){A.tT(this.$ti.i("db<1>").a(a),this,!1)
return},
df(a){var s
this.a^=2
s=this.b
s.c7(s,new A.l4(this,a))},
$idb:1}
A.l3.prototype={
$0(){A.eg(this.a,this.b)},
$S:5}
A.l7.prototype={
$0(){A.eg(this.b,this.a.a)},
$S:5}
A.l6.prototype={
$0(){A.tT(this.a.a,this.b,!0)},
$S:5}
A.l5.prototype={
$0(){this.a.eu(this.b)},
$S:5}
A.l4.prototype={
$0(){this.a.dj(this.b)},
$S:5}
A.la.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dN(p,t.mY.a(q.d),t.z)}catch(o){s=A.aF(o)
r=A.dO(o)
if(k.c&&t.A.a(k.b.a.c).a===s){q=k.a
q.c=t.A.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.j0(q)
n=k.a
n.c=new A.bz(q,p)
q=n}q.b=!0
return}if(j instanceof A.aM&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.A.a(j.c)
q.b=!0}return}if(j instanceof A.aM){m=k.b.a
l=new A.aM(m.b,m.$ti)
j.fV(new A.lb(l,m),new A.lc(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:5}
A.lb.prototype={
$1(a){this.a.hv(this.b)},
$S:60}
A.lc.prototype={
$2(a,b){A.h9(a)
t.l.a(b)
this.a.dj(new A.bz(a,b))},
$S:93}
A.l9.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.dM(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.aF(k)
r=A.dO(k)
q=s
p=r
if(p==null)p=A.j0(q)
o=this.a
o.c=new A.bz(q,p)
o.b=!0}},
$S:5}
A.l8.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.A.a(l.a.a.c)
p=l.b
if(p.a.jr(s)&&p.a.e!=null){p.c=p.a.j5(s)
p.b=!1}}catch(o){r=A.aF(o)
q=A.dO(o)
p=t.A.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.j0(p)
m=l.b
m.c=new A.bz(p,n)
p=m}p.b=!0}},
$S:5}
A.ik.prototype={}
A.iw.prototype={}
A.kF.prototype={
jC(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.dN(o,a,t.o)
return q}catch(p){s=A.aF(p)
r=A.dO(p)
o.du(o,s,r)}},
ft(a,b){return new A.kH(this,this.eZ(this,b.i("0()").a(a),b),b)},
iJ(a){return new A.kG(this,this.eZ(this,t.M.a(a),t.o))},
h(a,b){var s,r
while(!1){s=null.gjS(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
du(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.Bz(b,c)
return}r=s.geb()
q=r.gjP()
p=$.ar
try{$.ar=q
s.j4(r,r.gdE(),a,b,c)
$.ar=p}catch(m){o=A.aF(m)
n=A.dO(m)
$.ar=p
l=b===o?c:n
q.du(r,o,l)}},
dN(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.ar
if(r===a)return b.$0()
s=r
$.ar=a
try{r=b.$0()
return r}finally{$.ar=s}q=null.geb()
return null.jQ(q,q.gdE(),a,b)},
dM(a,b,c,d,e){var s,r,q
d.i("@<0>").N(e).i("1(2)").a(b)
e.a(c)
r=$.ar
if(r===a)return b.$1(c)
s=r
$.ar=a
try{r=b.$1(c)
return r}finally{$.ar=s}q=null.geb()
return null.j4(q,q.gdE(),a,b,c)},
il(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").N(f).N(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.ar
if(r===a)return b.$2(c,d)
s=r
$.ar=a
try{r=b.$2(c,d)
return r}finally{$.ar=s}q=null.geb()
return null.jR(q,q.gdE(),a,b,c,d)},
eZ(a,b,c){c.i("0()").a(b)
return b},
f_(a,b,c,d){c.i("@<0>").N(d).i("1(2)").a(b)
return b},
eY(a,b,c,d,e){c.i("@<0>").N(d).N(e).i("1(2,3)").a(b)
return b},
hO(a,b,c){return null},
c7(a,b){A.BA(a,t.M.a(b))
return},
ez(a,b,c){t.M.a(c)
return A.vN(b,B.H!==a?a.ft(c,t.o):c)}}
A.kH.prototype={
$0(){var s=this.a
return s.dN(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.kG.prototype={
$0(){return this.a.jC(this.b)},
$S:5}
A.pm.prototype={
$0(){A.yv(this.a,this.b)},
$S:5}
A.eh.prototype={
gk(a){return this.a},
gM(a){return this.a===0},
gab(a){return this.a!==0},
ga8(){return new A.dE(this,this.$ti.i("dE<1>"))},
gaQ(){var s=this.$ti
return A.jB(new A.dE(this,s.i("dE<1>")),new A.lk(this),s.c,s.y[1])},
v(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.hz(a)},
hz(a){var s=this.d
if(s==null)return!1
return this.bp(this.eE(s,a),a)>=0},
C(a,b){this.$ti.i("C<1,2>").a(b).a2(0,new A.lj(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.tU(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.tU(q,b)
return r}else return this.hW(b)},
hW(a){var s,r,q=this.d
if(q==null)return null
s=this.eE(q,a)
r=this.bp(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.ek(s==null?m.b=A.tV():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.ek(r==null?m.c=A.tV():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.tV()
p=A.hi(b)&1073741823
o=q[p]
if(o==null){A.tW(q,p,[b,c]);++m.a
m.e=null}else{n=m.bp(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
ag(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c1(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c1(s.c,b)
else return s.dL(b)},
dL(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=A.hi(a)&1073741823
r=n[s]
q=o.bp(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
a2(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.ew()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.f(A.ac(m))}},
ew(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.b5(i.a,null,!1,t.z)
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
this.e=null}A.tW(a,b,c)},
c1(a,b){var s
if(a!=null&&a[b]!=null){s=this.$ti.y[1].a(A.tU(a,b))
delete a[b];--this.a
this.e=null
return s}else return null},
eE(a,b){return a[A.hi(b)&1073741823]}}
A.lk.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.lj.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.ei.prototype={
bp(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.dE.prototype={
gk(a){return this.a.a},
gM(a){return this.a.a===0},
gab(a){return this.a.a!==0},
gq(a){var s=this.a
return new A.fz(s,s.ew(),this.$ti.i("fz<1>"))},
u(a,b){return this.a.v(b)}}
A.fz.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.f(A.ac(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iG:1}
A.bF.prototype={
eR(){return new A.bF(A.h(this).i("bF<1>"))},
gq(a){var s=this,r=new A.cr(s,s.r,A.h(s).i("cr<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gM(a){return this.a===0},
gab(a){return this.a!==0},
u(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.nF.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.nF.a(r[b])!=null}else return this.hy(b)},
hy(a){var s=this.d
if(s==null)return!1
return this.bp(s[this.dk(a)],a)>=0},
gD(a){var s=this.e
if(s==null)throw A.f(A.M("No elements"))
return A.h(this).c.a(s.a)},
gI(a){var s=this.f
if(s==null)throw A.f(A.M("No elements"))
return A.h(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.h(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.ej(s==null?q.b=A.tY():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.ej(r==null?q.c=A.tY():r,b)}else return q.hk(b)},
hk(a){var s,r,q,p=this
A.h(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.tY()
r=p.dk(a)
q=s[r]
if(q==null)s[r]=[p.di(a)]
else{if(p.bp(q,a)>=0)return!1
q.push(p.di(a))}return!0},
ag(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c1(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c1(s.c,b)
else return s.dL(b)},
dL(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.dk(a)
r=n[s]
q=o.bp(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.es(p)
return!0},
ej(a,b){A.h(this).c.a(b)
if(t.nF.a(a[b])!=null)return!1
a[b]=this.di(b)
return!0},
c1(a,b){var s
if(a==null)return!1
s=t.nF.a(a[b])
if(s==null)return!1
this.es(s)
delete a[b]
return!0},
er(){this.r=this.r+1&1073741823},
di(a){var s,r=this,q=new A.ip(A.h(r).c.a(a))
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
dk(a){return J.bk(a)&1073741823},
bp(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.E(a[r].a,b))return r
return-1},
$ivb:1}
A.ip.prototype={}
A.cr.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.ac(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iG:1}
A.H.prototype={
gq(a){return new A.au(a,this.gk(a),A.af(a).i("au<H.E>"))},
a5(a,b){return this.h(a,b)},
gM(a){return this.gk(a)===0},
gab(a){return!this.gM(a)},
gD(a){if(this.gk(a)===0)throw A.f(A.J())
return this.h(a,0)},
gI(a){if(this.gk(a)===0)throw A.f(A.J())
return this.h(a,this.gk(a)-1)},
u(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.E(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.f(A.ac(a))}return!1},
Z(a,b){var s,r
A.af(a).i("k(H.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(!b.$1(this.h(a,r)))return!1
if(s!==this.gk(a))throw A.f(A.ac(a))}return!0},
J(a,b){var s,r
A.af(a).i("k(H.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.f(A.ac(a))}return!1},
ap(a,b){var s
if(this.gk(a)===0)return""
s=A.tO("",a,b)
return s.charCodeAt(0)==0?s:s},
bn(a,b){var s=A.af(a)
return new A.O(a,s.i("k(H.E)").a(b),s.i("O<H.E>"))},
aN(a,b,c){var s=A.af(a)
return new A.V(a,s.N(c).i("1(H.E)").a(b),s.i("@<H.E>").N(c).i("V<1,2>"))},
cI(a,b,c){var s=A.af(a)
return new A.bo(a,s.N(c).i("e<1>(H.E)").a(b),s.i("@<H.E>").N(c).i("bo<1,2>"))},
W(a,b){var s,r,q,p=this
A.af(a).i("H.E(H.E,H.E)").a(b)
s=p.gk(a)
if(s===0)throw A.f(A.J())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gk(a))throw A.f(A.ac(a))}return r},
bH(a,b,c,d){var s,r,q
d.a(b)
A.af(a).N(d).i("1(1,H.E)").a(c)
s=this.gk(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.h(a,q))
if(s!==this.gk(a))throw A.f(A.ac(a))}return r},
av(a,b){return A.aD(a,b,null,A.af(a).i("H.E"))},
cY(a,b){return A.aD(a,0,A.er(b,"count",t.S),A.af(a).i("H.E"))},
b7(a,b){var s,r,q,p,o=this
if(o.gM(a)){s=J.jr(0,A.af(a).i("H.E"))
return s}r=o.h(a,0)
q=A.b5(o.gk(a),r,!0,A.af(a).i("H.E"))
for(p=1;p<o.gk(a);++p)B.a.m(q,p,o.h(a,p))
return q},
bI(a){return this.b7(a,!0)},
p(a,b){var s
A.af(a).i("H.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.m(a,s,b)},
cH(a,b){return new A.c7(a,A.af(a).i("@<H.E>").N(b).i("c7<1,2>"))},
a1(a,b){var s,r=A.af(a)
r.i("c(H.E,H.E)?").a(b)
s=b==null?A.C8():b
A.ia(a,0,this.gk(a)-1,s,r.i("H.E"))},
ai(a,b,c){var s,r=this.gk(a)
if(c==null)c=r
A.bc(b,c,r)
s=A.r(this.bJ(a,b,c),A.af(a).i("H.E"))
return s},
bJ(a,b,c){A.bc(b,c,this.gk(a))
return A.aD(a,b,c,A.af(a).i("H.E"))},
aD(a,b,c,d){var s,r,q=A.af(a)
q.i("H.E?").a(d)
s=d==null?q.i("H.E").a(d):d
A.bc(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
aj(a,b,c,d,e){var s,r,q,p,o
A.af(a).i("e<H.E>").a(d)
A.bc(b,c,this.gk(a))
s=c-b
if(s===0)return
A.aG(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dS(d,e).b7(0,!1)
r=0}p=J.u(q)
if(r+s>p.gk(q))throw A.f(A.v5())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
aA(a,b,c,d){return this.aj(a,b,c,d,0)},
bQ(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.E(this.h(a,s),b))return s
return-1},
af(a,b){return this.bQ(a,b,0)},
bo(a,b,c){var s,r
A.af(a).i("e<H.E>").a(c)
if(t.j.b(c))this.aA(a,b,b+c.length,c)
else for(s=J.t(c);s.l();b=r){r=b+1
this.m(a,b,s.gn())}},
gfU(a){return new A.aR(a,A.af(a).i("aR<H.E>"))},
B(a){return A.tE(a,"[","]")},
$iI:1,
$ie:1,
$ii:1}
A.T.prototype={
dT(a,b,c){var s=A.h(this)
return A.ve(this,s.i("T.K"),s.i("T.V"),b,c)},
a2(a,b){var s,r,q,p=A.h(this)
p.i("~(T.K,T.V)").a(b)
for(s=this.ga8(),s=s.gq(s),p=p.i("T.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
C(a,b){A.h(this).i("C<T.K,T.V>").a(b).a2(0,new A.jy(this))},
fY(a,b,c){var s,r=this,q=A.h(r)
q.i("T.K").a(a)
q.i("T.V(T.V)").a(b)
q.i("T.V()?").a(c)
if(r.v(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("T.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.f(A.d8(a,"key","Key not in map."))},
gaK(){var s=this.ga8(),r=A.h(this).i("a4<T.K,T.V>"),q=A.h(s)
return A.jB(s,q.N(r).i("1(e.E)").a(new A.jz(this)),q.i("e.E"),r)},
fQ(a,b,c,d){var s,r,q,p,o,n=A.h(this)
n.N(c).N(d).i("a4<1,2>(T.K,T.V)").a(b)
s=A.x(c,d)
for(r=this.ga8(),r=r.gq(r),n=n.i("T.V");r.l();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
cg(a,b){var s,r,q,p,o,n=this,m=A.h(n)
m.i("k(T.K,T.V)").a(b)
s=A.b([],m.i("z<T.K>"))
for(r=n.ga8(),r=r.gq(r),m=m.i("T.V");r.l();){q=r.gn()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.p(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.w)(s),++o)n.ag(0,s[o])},
v(a){return this.ga8().u(0,a)},
gk(a){var s=this.ga8()
return s.gk(s)},
gM(a){var s=this.ga8()
return s.gM(s)},
gab(a){var s=this.ga8()
return s.gab(s)},
gaQ(){return new A.fA(this,A.h(this).i("fA<T.K,T.V>"))},
B(a){return A.tI(this)},
$iC:1}
A.jy.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.i("T.K").a(a),r.i("T.V").a(b))},
$S(){return A.h(this.a).i("~(T.K,T.V)")}}
A.jz.prototype={
$1(a){var s=this.a,r=A.h(s)
r.i("T.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("T.V").a(s)
return new A.a4(a,s,r.i("a4<T.K,T.V>"))},
$S(){return A.h(this.a).i("a4<T.K,T.V>(T.K)")}}
A.jA.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.N(a)
r.a=(r.a+=s)+": "
s=A.N(b)
r.a+=s},
$S:55}
A.fA.prototype={
gk(a){var s=this.a
return s.gk(s)},
gM(a){var s=this.a
return s.gM(s)},
gab(a){var s=this.a
return s.gab(s)},
gD(a){var s=this.a,r=s.ga8()
r=s.h(0,r.gD(r))
return r==null?this.$ti.y[1].a(r):r},
gI(a){var s=this.a,r=s.ga8()
r=s.h(0,r.gI(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.ga8()
return new A.fB(r.gq(r),s,this.$ti.i("fB<1,2>"))}}
A.fB.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iG:1}
A.cj.prototype={
gM(a){return this.gk(this)===0},
gab(a){return this.gk(this)!==0},
C(a,b){var s
for(s=J.t(A.h(this).i("e<1>").a(b));s.l();)this.p(0,s.gn())},
iO(a){var s
for(s=J.t(a);s.l();)if(!this.u(0,s.gn()))return!1
return!0},
bw(a){var s,r,q=this.e9(0)
for(s=this.gq(this);s.l();){r=s.gn()
if(a.u(0,r))q.ag(0,r)}return q},
aN(a,b,c){var s=A.h(this)
return new A.c9(this,s.N(c).i("1(2)").a(b),s.i("@<1>").N(c).i("c9<1,2>"))},
B(a){return A.tE(this,"{","}")},
bn(a,b){var s=A.h(this)
return new A.O(this,s.i("k(1)").a(b),s.i("O<1>"))},
W(a,b){var s,r
A.h(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.l())throw A.f(A.J())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
Z(a,b){var s
A.h(this).i("k(1)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
J(a,b){var s
A.h(this).i("k(1)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
av(a,b){return A.vL(this,b,A.h(this).c)},
gD(a){var s=this.gq(this)
if(!s.l())throw A.f(A.J())
return s.gn()},
gI(a){var s,r=this.gq(this)
if(!r.l())throw A.f(A.J())
do s=r.gn()
while(r.l())
return s},
a5(a,b){var s,r
A.aG(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.f(A.hL(b,b-r,this,null,"index"))},
$iI:1,
$ie:1,
$iaK:1}
A.h0.prototype={
bw(a){var s,r,q,p=this,o=p.eR()
for(s=A.aE(p,p.r,A.h(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.u(0,q))o.p(0,q)}return o},
e9(a){var s=this.eR()
s.C(0,this)
return s}}
A.iD.prototype={
ae(a){var s,r,q=a.length,p=A.bc(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.f(A.d8(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.iC.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bc(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.f(A.jf("Invalid value in input: "+p,null,null))
return this.hB(a,0,r)}}return A.bQ(a,0,r)},
hB(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.c1((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.hp.prototype={$ic2:1}
A.eB.prototype={}
A.aA.prototype={
c_(a){A.h(this).i("c2<aA.T>").a(a)
throw A.f(A.aL("This converter does not support chunked conversions: "+this.B(0)))}}
A.hw.prototype={}
A.jh.prototype={
B(a){return"element"}}
A.hC.prototype={
hA(a,b,c){var s,r,q,p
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
if(r>b)q.a+=B.h.bb(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.h.bb(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.hU.prototype={
ad(a){var s
t.L.a(a)
s=B.ce.ae(a)
return s}}
A.hW.prototype={}
A.hV.prototype={}
A.ih.prototype={
ae(a){var s,r,q,p=a.length,o=A.bc(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.mf(s)
if(r.hT(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.dQ()}return B.e.ai(s,0,r.b)}}
A.mf.prototype={
dQ(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
iE(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.dQ()
return!1}},
hT(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.iE(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.dQ()}else if(n<=2047){m=k.b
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
A.hv.prototype={
$0(){var s=this
return A.q(A.b3("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:56}
A.bm.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.bm&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gH(a){return A.hZ(this.a,this.b,B.B,B.B)},
ac(a,b){var s
t.cs.a(b)
s=B.b.ac(this.a,b.a)
if(s!==0)return s
return B.b.ac(this.b,b.b)},
jI(){var s=this
if(s.c)return s
return new A.bm(s.a,s.b,!0)},
B(a){var s=this,r=A.v_(A.i4(s)),q=A.c8(A.vA(s)),p=A.c8(A.vw(s)),o=A.c8(A.vx(s)),n=A.c8(A.vz(s)),m=A.c8(A.vB(s)),l=A.j9(A.vy(s)),k=s.b,j=k===0?"":A.j9(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
jH(){var s=this,r=A.i4(s)>=-9999&&A.i4(s)<=9999?A.v_(A.i4(s)):A.ys(A.i4(s)),q=A.c8(A.vA(s)),p=A.c8(A.vw(s)),o=A.c8(A.vx(s)),n=A.c8(A.vz(s)),m=A.c8(A.vB(s)),l=A.j9(A.vy(s)),k=s.b,j=k===0?"":A.j9(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ibl:1}
A.cH.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.cH&&this.a===b.a},
gH(a){return B.b.gH(this.a)},
ac(a,b){return B.b.ac(this.a,t.jS.a(b).a)},
B(a){var s,r,q,p,o,n=this.a,m=B.b.a4(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.b.a4(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.b.a4(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.h.bT(B.b.B(n%1e6),6,"0")},
$ibl:1}
A.l1.prototype={
B(a){return this.b2()}}
A.ah.prototype={
gbZ(){return A.yW(this)}}
A.hn.prototype={
B(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.jc(s)
return"Assertion failed"}}
A.cm.prototype={}
A.bL.prototype={
gdq(){return"Invalid argument"+(!this.a?"(s)":"")},
gdn(){return""},
B(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.N(p),n=s.gdq()+q+o
if(!s.a)return n
return n+s.gdn()+": "+A.jc(s.ge0())},
ge0(){return this.b}}
A.ci.prototype={
ge0(){return A.iF(this.b)},
gdq(){return"RangeError"},
gdn(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.N(q):""
else if(q==null)s=": Not greater than or equal to "+A.N(r)
else if(q>r)s=": Not in inclusive range "+A.N(r)+".."+A.N(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.N(r)
return s}}
A.hK.prototype={
ge0(){return A.m(this.b)},
gdq(){return"RangeError"},
gdn(){if(A.m(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ici:1,
gk(a){return this.f}}
A.ft.prototype={
B(a){return"Unsupported operation: "+this.a}}
A.id.prototype={
B(a){return"UnimplementedError: "+this.a}}
A.dy.prototype={
B(a){return"Bad state: "+this.a}}
A.ht.prototype={
B(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.jc(s)+"."}}
A.i_.prototype={
B(a){return"Out of Memory"},
gbZ(){return null},
$iah:1}
A.fq.prototype={
B(a){return"Stack Overflow"},
gbZ(){return null},
$iah:1}
A.l2.prototype={
B(a){return"Exception: "+this.a}}
A.cc.prototype={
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
k=""}return g+l+B.h.bb(e,i,j)+k+"\n"+B.h.a6(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.N(f)+")"):g}}
A.e.prototype={
cH(a,b){return A.dW(this,A.h(this).i("e.E"),b)},
aN(a,b,c){var s=A.h(this)
return A.jB(this,s.N(c).i("1(e.E)").a(b),s.i("e.E"),c)},
bn(a,b){var s=A.h(this)
return new A.O(this,s.i("k(e.E)").a(b),s.i("O<e.E>"))},
cI(a,b,c){var s=A.h(this)
return new A.bo(this,s.N(c).i("e<1>(e.E)").a(b),s.i("@<e.E>").N(c).i("bo<1,2>"))},
u(a,b){var s
for(s=this.gq(this);s.l();)if(J.E(s.gn(),b))return!0
return!1},
W(a,b){var s,r
A.h(this).i("e.E(e.E,e.E)").a(b)
s=this.gq(this)
if(!s.l())throw A.f(A.J())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
bH(a,b,c,d){var s,r
d.a(b)
A.h(this).N(d).i("1(1,e.E)").a(c)
for(s=this.gq(this),r=b;s.l();)r=c.$2(r,s.gn())
return r},
Z(a,b){var s
A.h(this).i("k(e.E)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
ap(a,b){var s,r,q=this.gq(this)
if(!q.l())return""
s=J.cE(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.cE(q.gn())
while(q.l())}else{r=s
do r=r+b+J.cE(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
J(a,b){var s
A.h(this).i("k(e.E)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
b7(a,b){var s=A.h(this).i("e.E")
if(b)s=A.r(this,s)
else{s=A.r(this,s)
s.$flags=1
s=s}return s},
bI(a){return this.b7(0,!0)},
gk(a){var s,r=this.gq(this)
for(s=0;r.l();)++s
return s},
gM(a){return!this.gq(this).l()},
gab(a){return!this.gM(this)},
jE(a,b){var s=A.h(this)
return new A.dA(this,s.i("k(e.E)").a(b),s.i("dA<e.E>"))},
av(a,b){return A.vL(this,b,A.h(this).i("e.E"))},
gD(a){var s=this.gq(this)
if(!s.l())throw A.f(A.J())
return s.gn()},
gI(a){var s,r=this.gq(this)
if(!r.l())throw A.f(A.J())
do s=r.gn()
while(r.l())
return s},
j0(a,b,c){var s,r=A.h(this)
r.i("k(e.E)").a(b)
r.i("e.E()?").a(c)
for(r=this.gq(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
a5(a,b){var s,r
A.aG(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.f(A.hL(b,b-r,this,null,"index"))},
B(a){return A.yA(this,"(",")")}}
A.fy.prototype={
a5(a,b){var s=this.a
if(0>b||b>=s)A.q(A.hL(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.a4.prototype={
B(a){return"MapEntry("+A.N(this.a)+": "+A.N(this.b)+")"}}
A.aC.prototype={
gH(a){return A.p.prototype.gH.call(this,0)},
B(a){return"null"}}
A.p.prototype={$ip:1,
U(a,b){return this===b},
gH(a){return A.fj(this)},
B(a){return"Instance of '"+A.i5(this)+"'"},
gaq(a){return A.Ct(this)},
toString(){return this.B(this)}}
A.iz.prototype={
B(a){return""},
$icW:1}
A.k1.prototype={
giV(){var s,r=this.b
if(r==null)r=$.tM.$0()
s=r-this.a
if($.uB()===1e6)return s
return s*1000}}
A.cV.prototype={
gq(a){return new A.fm(this.a)},
gI(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.f(A.M("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.wf(q,r)}return r}}
A.fm.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.wf(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iG:1}
A.bd.prototype={
gk(a){return this.a.length},
B(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.jD.prototype={
B(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.ry.prototype={
$1(a){var s,r,q,p
if(A.wE(a))return a
s=this.a
if(s.v(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga8(),s=s.gq(s);s.l();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.m(0,a,p)
B.a.C(p,J.iV(a,this,t.z))
return p}else return a},
$S:24}
A.rM.prototype={
$1(a){return this.a.dU(this.b.i("0/?").a(a))},
$S:33}
A.rN.prototype={
$1(a){if(a==null)return this.a.fA(new A.jD(a===undefined))
return this.a.fA(a)},
$S:33}
A.qz.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.wD(a))return a
s=this.a
a.toString
if(s.v(a))return s.h(0,a)
if(a instanceof Date)return new A.bm(A.v0(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.f(A.b3("structured clone of RegExp",null))
if(a instanceof Promise)return A.xt(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.x(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.a7(o),q=s.gq(o);q.l();)n.push(A.x_(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.m(a.length)
for(s=J.u(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:24}
A.ln.prototype={
hf(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.f(A.aL("No source of cryptographically secure random numbers available."))},
jt(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.f(A.z0("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.l(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.m(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bK(B.cQ.gK(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.hx.prototype={}
A.ji.prototype={
hc(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.f(B.c6)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.f(B.c8)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.f(B.c7)
j=B.b.a3(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.kC.prototype={}
A.mx.prototype={
iQ(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.U
try{s=A.Cv("zlib",!1,r,new A.my(this,a,b,!1,!1))
return s}finally{a.sdS(q)}},
hH(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=a.c,h=a.d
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
if(B.b.ah(o*256+n,31)!==0)return!1
if((n>>>5&1)!==0){if(p-i<4)return!1
i=a.e7()
r=this.a
A.q(A.j_("zlib stream needs a preset dictionary"))
if(A.x5(r,1)!==i)A.q(A.j_("zlib stream needs another preset dictionary"))}m=b instanceof A.cT&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cT(new Uint8Array(i),B.G)}l=new A.jk(a,i,!0)
l.iq(r)
l.i_()
k=l.c.bU()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.e7()
break A}if(!l.f){b.b8(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.b8(k)
return!1}a.e7()
s=k
break A}if(s!=null)b.b8(s)
return!0}}
A.my.prototype={
$0(){var s=this
return s.a.hH(s.b,s.c,s.d,s.e)},
$S:40}
A.kE.prototype={}
A.mz.prototype={
iX(a,b,c,d,e){var s=b.a
b.a=B.U
try{this.iF(a,b,c,e)}finally{b.sdS(s)}},
iF(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.F(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.b.ah(q+o,31)!==0;)++p
b.F(o)
n=a.c
m=A.Co(a)
a.c=n
o=d==null?15:d
l=a.gk(0)
A.yt(a,this.a,l,6,b,o)
b.b9(m)}}
A.ef.prototype={
b2(){return"_DeflateFlushMode."+this.b}}
A.ja.prototype={
i1(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.f(A.b3("Invalid Deflate parameters",null))
r=m.hX(a)
if(r==null)return!1
$.cG.b=r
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
m.cJ=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.xW()
s=m.R8
s.a=m.p2
s.c=$.xV()
s=m.RG
s.a=m.p3
s.c=$.xU()
m.aM=m.aL=0
m.cb=8
m.eH()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
hJ(a){var s,r,q,p,o=this,n=o.x
n===$&&A.j()
if(n!==0)o.ds()
n=o.a
s=n.c
n=n.d
n===$&&A.j()
r=!0
if(s>=n){n=o.k2
n===$&&A.j()
if(n===0)n=a!==B.ag&&o.c!==666
else n=r}else n=r
if(n){switch($.cG.c6().e){case 0:q=o.hM(a)
break
case 1:q=o.hK(a)
break
case 2:q=o.hL(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.ey){o.ak(2,3)
n=$.tq()
o.bL(256,n)
o.fs()
s=o.cb
s===$&&A.j()
r=o.aM
r===$&&A.j()
if(1+s+10-r<9){o.ak(2,3)
o.bL(256,n)
o.fs()}o.cb=7}else{o.fc(0,0,!1)
if(a===B.ez){n=o.cy
n===$&&A.j()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.j()
s.$flags&2&&A.l(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.ds()}}if(a!==B.a7)return 0
return 1},
eH(){var s=this,r=s.p1
r===$&&A.j()
B.u.aD(r,0,572,0)
r=s.p2
r===$&&A.j()
B.u.aD(r,0,60,0)
r=s.p3
r===$&&A.j()
B.u.aD(r,0,38,0)
r=s.p1
r.$flags&2&&A.l(r)
r[512]=1
s.y2=s.cK=s.b4=s.bP=0},
dI(a,b){var s,r,q,p,o,n,m=this.ry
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
o=A.v1(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.v1(a,s,m[r],p))break
o=m[r]
q&2&&A.l(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.l(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
f2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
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
hn(){var s,r,q=this,p=q.p1
p===$&&A.j()
s=q.p4.b
s===$&&A.j()
q.f2(p,s)
s=q.p2
s===$&&A.j()
p=q.R8.b
p===$&&A.j()
q.f2(s,p)
q.RG.dh(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.j()
s=$.uE()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.b4
p===$&&A.j()
q.b4=p+(3*(r+1)+5+5+4)
return r},
im(a,b,c){var s,r,q,p,o=this
o.ak(a-257,5)
s=b-1
o.ak(s,5)
o.ak(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.j()
p=$.uE()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.ak(q[p],3)}q=o.p1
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
g.ak(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.j()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.ak(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.j()
g.ak(m[32]&65535,m[33]&65535)
g.ak(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.j()
g.ak(m[34]&65535,m[35]&65535)
g.ak(n-3,3)}else{m===$&&A.j()
g.ak(m[36]&65535,m[37]&65535)
g.ak(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
ie(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.j()
r=q.x
r===$&&A.j()
B.e.aj(s,r,r+c,a,b)
q.x=q.x+c},
aS(a){var s,r=this.f
r===$&&A.j()
s=this.x
s===$&&A.j()
this.x=s+1
r.$flags&2&&A.l(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bL(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.ak(s&65535,b[r]&65535)},
ak(a,b){var s,r=this,q=r.aM
q===$&&A.j()
s=r.aL
if(q>16-b){s===$&&A.j()
q=r.aL=(s|B.b.a3(a,q)&65535)>>>0
r.aS(q)
r.aS(A.bi(q,8))
r.aL=A.bi(a,16-r.aM)
r.aM=r.aM+(b-16)}else{s===$&&A.j()
r.aL=(s|B.b.a3(a,q)&65535)>>>0
r.aM=q+b}},
c8(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.j()
s=n.cJ
s===$&&A.j()
r=n.y2
r===$&&A.j()
r=s+r*2
s=A.bi(a,8)
m.$flags&2&&A.l(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cJ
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
m[s]=r+1}else{m=n.cK
m===$&&A.j()
n.cK=m+1
m=n.p1
m===$&&A.j()
s=$.uG()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.l(m)
m[s]=r+1
r=n.p2
r===$&&A.j()
s=A.vT(a-1)*2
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
r=$.tp()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.bi(p,3)
r=n.cK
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
r=k.cJ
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
else{j=$.uG()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bL(m+256+1,a)
j=$.uF()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.xS()
if(!(m<j.length))return A.a(j,m)
k.ak(n-j[m],l)}--o
m=A.vT(o)
k.bL(m,b)
j=$.tp()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.xR()
if(!(m<j.length))return A.a(j,m)
k.ak(o-j[m],l)}}}while(s<k.y2)}k.bL(256,a)
if(513>=a.length)return A.a(a,513)
k.cb=a[513]},
h5(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.j()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.j()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.j()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.bi(o,2)?0:1},
fs(){var s=this,r=s.aM
r===$&&A.j()
if(r===16){r=s.aL
r===$&&A.j()
s.aS(r)
s.aS(A.bi(r,8))
s.aM=s.aL=0}else if(r>=8){r=s.aL
r===$&&A.j()
s.aS(r)
s.aL=A.bi(s.aL,8)
s.aM=s.aM-8}},
en(){var s=this,r=s.aM
r===$&&A.j()
if(r>8){r=s.aL
r===$&&A.j()
s.aS(r)
s.aS(A.bi(r,8))}else if(r>0){r=s.aL
r===$&&A.j()
s.aS(r)}s.aM=s.aL=0},
bq(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.j()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.j()
m=r-m
r=n.k4
r===$&&A.j()
if(r>0){if(n.y===2)n.h5()
n.p4.dh(n)
n.R8.dh(n)
q=n.hn()
r=n.b4
r===$&&A.j()
p=A.bi(r+3+7,3)
r=n.bP
r===$&&A.j()
o=A.bi(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.fc(s,m,a)
else if(o===p){n.ak(2+(a?1:0),3)
n.ev($.tq(),$.uH())}else{n.ak(4+(a?1:0),3)
m=n.p4.b
m===$&&A.j()
s=n.R8.b
s===$&&A.j()
n.im(m+1,s+1,q+1)
s=n.p1
s===$&&A.j()
m=n.p2
m===$&&A.j()
n.ev(s,m)}n.eH()
if(a)n.en()
n.fr=n.id
n.ds()},
hM(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.j()
s=m-5
s=65535>s?s:65535
for(m=a===B.ag;;){r=n.k2
r===$&&A.j()
if(r<=1){n.dr()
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
r.ak(c?1:0,3)
r.en()
r.cb=8
r.aS(b)
r.aS(A.bi(b,8))
s=(~b>>>0)+65536&65535
r.aS(s)
r.aS(A.bi(s,8))
s=r.ax
s===$&&A.j()
r.ie(s,a,b)},
dr(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
B.e.aj(r,0,s,r,s)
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
l=h.ih(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.j()
i=B.b.a3(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.j()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
hK(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a===B.ag,r=0;;){q=i.k2
q===$&&A.j()
if(q<262){i.dr()
q=i.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=i.cx
q===$&&A.j()
p=i.dy
p===$&&A.j()
p=B.b.a3(q,p)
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
if(q!==2)i.fx=i.eO(r)}q=i.fx
q===$&&A.j()
p=i.id
if(q>=3){p===$&&A.j()
k=i.c8(p-i.k1,q-3)
q=i.k2
p=i.fx
q-=p
i.k2=q
o=$.cG.b
if(o===$.cG)A.q(A.jv(""))
if(p<=o.b&&q>=3){q=i.fx=p-1
do{p=i.id=i.id+1
o=i.cx
o===$&&A.j()
n=i.dy
n===$&&A.j()
n=B.b.a3(o,n)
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
m=B.b.a3(n,m);++q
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
hL(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.ag,r=0;;){q=h.k2
q===$&&A.j()
if(q<262){h.dr()
q=h.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=h.cx
q===$&&A.j()
p=h.dy
p===$&&A.j()
p=B.b.a3(q,p)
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
if(r!==0){o=$.cG.b
if(o===$.cG)A.q(A.jv(""))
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
n=B.b.a3(o,n)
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
eO(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.cG.c6().d,a0=b.id
a0===$&&A.j()
s=b.k3
s===$&&A.j()
r=b.Q
r===$&&A.j()
r-=262
q=a0>r?a0-r:0
p=$.cG.c6().c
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
if(b.k3>=$.cG.c6().a)a=a>>>2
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
ih(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.j()
s=r>=s}else s=!0
if(s)return 0
q=m.a.e6(c)
p=q.gk(0)
if(p===0)return 0
o=q.fX()
n=o.length
if(p>n)p=n
B.e.aA(a,b,b+p,o)
m.e+=p
m.d=A.Cp(o,m.d)
return p},
ds(){var s,r=this,q=r.x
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
hX(a){switch(a){case 0:return new A.bE(0,0,0,0,0)
case 1:return new A.bE(4,4,8,4,1)
case 2:return new A.bE(4,5,16,8,1)
case 3:return new A.bE(4,6,32,32,1)
case 4:return new A.bE(4,4,16,16,2)
case 5:return new A.bE(8,16,32,32,2)
case 6:return new A.bE(8,16,128,128,2)
case 7:return new A.bE(8,32,128,256,2)
case 8:return new A.bE(32,128,258,1024,2)
case 9:return new A.bE(32,258,258,4096,2)}return null}}
A.bE.prototype={}
A.lm.prototype={
hV(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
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
if(j!==m){e=a4.b4
e===$&&A.j()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.b4=e+(m-j)*a3[n]
a3.$flags&2&&A.l(a3)
a3[k]=m}--f}}},
dh(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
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
f=a1.b4
f===$&&A.j()
a1.b4=f-1
if(i){f=a1.bP
f===$&&A.j();++h
if(!(h<r.length))return A.a(r,h)
a1.bP=f-r[h]}}a.b=j
for(k=B.b.a4(h,2);k>=1;--k)a1.dI(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.l(p)
p[1]=i
a1.dI(a0,1)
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
a1.dI(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.hV(a1)
A.zk(a0,j,a1.rx)}}
A.mb.prototype={}
A.jk.prototype={
iq(a){return},
hD(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gk(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.b8(A.a2(p,s,s+r))
if(b>r)q.c.d1(a,b-r)
return!0},
gb3(){var s=this.a
if(s==null)return s
s.d===$&&A.j()
return s},
i_(){var s,r,q,p=this
p.y=p.x=0
if(p.gb3()==null)return
s=p.c
if(!(s instanceof A.cT)){p.d=s
p.c=A.jJ(B.G,32768)
p.w=0}try{for(;;){r=p.gb3()
q=r.c
r=r.d
r===$&&A.j()
if(!(q<r))break
if(!p.i9())return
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
p=A.jJ(B.G,2097152)
p.b8(A.a2(q,r,null))
this.c=p},
i9(){var s,r,q,p=this,o=p.gb3()
if(o!=null){s=o.c
r=o.d
r===$&&A.j()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aT(3)
s=(q&1)===0
switch(B.b.E(q,1)){case 0:if(p.ib()===-1)return!1
break
case 1:if(p.eA($.xE(),$.xD())===-1)return!1
break
case 2:if(p.ia()===-1)return!1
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
o.x=(s|B.b.a3(q,r))>>>0
o.y=r+8}r=o.x
p=B.b.bF(1,a)
o.x=B.b.bG(r,a)
o.y=s-a
return(r&p-1)>>>0},
dK(a){var s,r,q,p,o,n,m=this,l=a.a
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
m.x=(r|B.b.a3(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.b.a3(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.b.bG(r,n)
m.y-=n
return o&65535},
ib(){var s,r,q=this
q.y=q.x=0
s=q.aT(16)
if(s!==(q.aT(16)^65535)>>>0)return-1
if(s>q.gb3().gk(0))return-1
r=q.gb3().e6(s)
q.c.ea(r)
return 0},
ia(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aT(5)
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
n=B.b3[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.f8(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bK(B.e.gK(l),0,f)
j=J.bK(B.e.gK(l),f,s)
if(g.i0(n,m,l)===-1)return-1
i=g.f7(k)
n=i==null
h=n?null:g.f7(j)
if(n||h==null)return-1
return g.eA(i,h)},
f8(a,b){var s,r
t.L.a(a)
try{s=A.tD(a,b)
return s}catch(r){if(A.aF(r) instanceof A.cc)throw r
else throw r}},
f7(a){return this.f8(a,!1)},
eA(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.dK(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.F(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.b6,r)
q=i.aT(B.b6[r])
if(q<0)return-1
if(!(r<29))return A.a(B.b5,r)
p=B.b5[r]+q
o=i.dK(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.ar,o)
n=i.aT(B.ar[o])
if(n<0)return-1
m=B.cE[o]+n
if(m>=1){l=i.c
l=m>l.gk(l)-i.w}else l=!0
if(l){if(!i.hD(m,p))return-1
continue}i.c.d1(m,p)}while(l=i.y,l>=8){i.y=l-8
l=i.gb3()
k=l.c
if(1>=k)l.c=0
else{j=l.d
j===$&&A.j()
if(1<=k-j)l.c=j
else l.c=k-1}}return 0},
i0(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.dK(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.aT(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.l(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aT(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.l(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aT(7)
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
A.kB.prototype={
iP(a,b){var s,r=null
t.L.a(a)
s=A.jJ(B.G,b>=0&&b<32768?b:r)
this.iR(A.jl(a,B.G,r,r),s,b,!1,r,!1)
return s.bU()},
iR(a,b,c,d,e,f){return A.Cf(b,c,new A.kD(this,a,!1,!1,e))}}
A.kD.prototype={
$1(a){var s=this
return A.Dd(null).iQ(s.b,a,s.d,s.e,s.c)},
$S:134}
A.hX.prototype={
cq(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.f(A.tz("The decoded data is larger than the "+s+" bytes allowed"))}},
gk(a){return this.b.b},
F(a){this.cq(1)
this.b.F(a)},
cj(a,b){t.L.a(a)
this.cq(a.length)
this.b.cj(a,b)},
b8(a){return this.cj(a,null)},
ea(a){this.cq(a.gk(0))
this.b.ea(a)},
d1(a,b){this.cq(b)
this.b.d1(a,b)},
d6(a,b){return this.b.d6(a,b)}}
A.dT.prototype={}
A.hm.prototype={}
A.ex.prototype={}
A.ez.prototype={
b2(){return"ByteOrder."+this.b}}
A.l0.prototype={}
A.hM.prototype={
gk(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
h9(a,b){var s,r=this,q=r.b
if(q==null)return A.jl(A.b([],t.t),B.G,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.j()
a=s-b}return A.jl(q,r.a,a,b)},
cW(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
fX(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gk(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.f(A.an(q,0,r,"position",null))
return J.bK(B.e.gK(n),o.b.byteOffset+o.c,s)}}
A.hN.prototype={
e7(){var s=this,r=s.cW(),q=s.cW(),p=s.cW(),o=s.cW()
if(s.a===B.U)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
e6(a){var s=this,r=s.h9(a,s.c)
s.c=s.c+r.gk(0)
return r},
sdS(a){this.a=t.aO.a(a)}}
A.cT.prototype={
bU(){return J.bK(B.e.gK(this.c),this.c.byteOffset,this.b)},
F(a){var s,r,q=this
if(q.b===q.c.length)q.hQ()
s=q.c
r=q.b++
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
cj(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.ct(r-p)
B.e.aA(q,s,r,a)
o.b+=b},
b8(a){return this.cj(a,null)},
ea(a){var s,r,q,p,o=this,n=a.gk(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.ct(r-p)
p=a.b
if(p!=null)B.e.aj(q,s,r,p,a.c)
o.b+=n
return},
d1(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.ct(r-p)
o=s-a
if(a>=b)B.e.aj(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.l(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
d6(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.bK(B.e.gK(s.c),s.c.byteOffset+a,b-a)},
ct(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.e.aA(s,0,this.b,r)
this.c=s},
hQ(){return this.ct(null)},
gk(a){return this.b}}
A.dj.prototype={
b9(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.U){s.F(q)
s.F(p)
s.F(o)
s.F(r)}else{s.F(r)
s.F(o)
s.F(p)
s.F(q)}},
bU(){return this.d6(0,this.gk(this))},
sdS(a){this.a=t.aO.a(a)}}
A.bn.prototype={
U(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.bn){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gH(a){return A.K(this.a)},
B(a){return A.Ay(this.a)}}
A.eP.prototype={$ic2:1}
A.dc.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=new A.eP()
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
A.hB.prototype={
ei(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.e.aj(r,s,o,a,p)
n.e=o
return}B.e.aj(r,s,q,a,p)
p+=q-s
n.dJ()}},
dJ(){var s,r=this,q=r.f,p=r.c,o=B.aj===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.l(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.fZ(q)},
bu(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.q(A.aL("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.l(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.e.aD(s,q,p,0)
j.dJ()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.e.aD(s,r,n,0)
m=B.b.a4(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.aj===s
p=n+4
k=r.$flags|0
if(s===B.V){k&2&&A.l(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.l(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.dJ()
j.e=0
s=j.a
r=j.ho()
if(s.a!=null)A.q(A.M("add may only be called once."))
s.a=new A.bn(r)},
ho(){var s,r,q,p,o,n,m
if(this.b===$.xC())return J.bJ(B.w.gK(this.gdW()))
s=this.gdW()
r=s.byteLength
q=new Uint8Array(r)
p=J.iT(B.e.gK(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.l(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.iq.prototype={
c_(a){var s,r,q,p
t.bL.a(a)
s=new Uint32Array(A.P(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.ir(s,r,a,B.V,J.iT(B.e.gK(q)),q,p,8)}}
A.is.prototype={
fZ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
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
A.ir.prototype={
gdW(){return this.y}}
A.it.prototype={
c_(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.P(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.i8(s,r,q,a,B.V,J.iT(B.e.gK(p)),p,o,16)}}
A.iu.prototype={
c_(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.P(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.i9(s,r,q,a,B.V,J.iT(B.e.gK(p)),p,o,16)}}
A.iv.prototype={
gdW(){return J.ts(B.w.gK(this.y),0,this.gfC())},
fZ(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
B.w.aA(r,12,28,q)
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
i=$.xY()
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
A.i8.prototype={
gfC(){return 12}}
A.i9.prototype={
gfC(){return 16}}
A.ad.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.h(0,this.a)},
$iG:1}
A.bZ.prototype={
b2(){return"ChannelOrder."+this.b}}
A.eC.prototype={
aa(){return new A.eC(new Uint16Array(A.P(this.a)))},
gR(){return B.Q},
gk(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.aI
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.cI(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s,r=this.a
if(!B.u.gM(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.aI
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aI
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.aI
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aI
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.aI
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.aI
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.aI
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga7(){return this.gG()/1},
ga9(){return this.a.length===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eD.prototype={
aa(){return new A.eD(new Float32Array(A.P(this.a)))},
gR(){return B.N},
gk(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.l(s)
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
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eE.prototype={
aa(){return new A.eE(new Float64Array(A.P(this.a)))},
gR(){return B.O},
gk(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.l(s)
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
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eF.prototype={
aa(){return new A.eF(new Int16Array(A.P(this.a)))},
gR(){return B.a1},
gk(a){return this.a.length},
gP(){return 32767},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.l(r)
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
ga7(){return this.gG()/32767},
ga9(){var s=this.a,r=s.length
if(r===2)if(!B.az.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eG.prototype={
aa(){return new A.eG(new Int32Array(A.P(this.a)))},
gR(){return B.a2},
gk(a){return this.a.length},
gP(){return 2147483647},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.l(r)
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
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eH.prototype={
aa(){return new A.eH(new Int8Array(A.P(this.a)))},
gR(){return B.a0},
gk(a){return this.a.length},
gP(){return 127},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s=this.a
if(!B.aA.gM(s)){if(0>=s.length)return A.a(s,0)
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
if(r===2)if(!B.aA.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eI.prototype={
aa(){var s=this.b
s===$&&A.j()
return new A.eI(this.a,s)},
gR(){return B.L},
gP(){return 1},
gX(){return null},
bC(a){var s
if(a<this.a){s=this.b
s===$&&A.j()
s=B.b.bd(s,7-a)&1}else s=0
return s},
ht(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.j()
this.b=b!==0?(s|B.b.a3(1,a))>>>0:(s&~(B.b.a3(1,a)&255))>>>0},
h(a,b){return this.bC(b)},
m(a,b,c){return this.ht(b,c)},
gL(){return this.bC(0)},
gT(){return this.bC(this.a===2?0:1)},
gS(){return this.bC(this.a===2?0:2)},
gG(){return this.bC(this.a===2?1:3)},
ga7(){return this.bC(this.a===2?1:3)/1},
ga9(){return this.a===2?this.bC(0):A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1,
gk(a){return this.a}}
A.eJ.prototype={
aa(){return new A.eJ(new Uint16Array(A.P(this.a)))},
gR(){return B.Z},
gk(a){return this.a.length},
gP(){return 65535},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gL(){var s=this.a
if(!B.u.gM(s)){if(0>=s.length)return A.a(s,0)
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
if(r===2)if(!B.u.gM(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.as(this)
return s},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eK.prototype={
aa(){var s=this.b
s===$&&A.j()
return new A.eK(this.a,s)},
gR(){return B.M},
gP(){return 3},
gX(){return null},
bD(a){var s
if(a<this.a){s=this.b
s===$&&A.j()
s=B.b.bd(s,6-(a<<1>>>0))&3}else s=0
return s},
hu(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.aW,a)
s=B.aW[a]
r=B.c.A(b)
q=this.b
q===$&&A.j()
this.b=(q&s|B.b.a3(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.bD(b)},
m(a,b,c){return this.hu(b,c)},
gL(){return this.bD(0)},
gT(){return this.bD(this.a===2?0:1)},
gS(){return this.bD(this.a===2?0:2)},
gG(){return this.bD(this.a===2?1:3)},
ga7(){return this.bD(this.a===2?1:3)/3},
ga9(){return this.a===2?this.bD(0):A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1,
gk(a){return this.a}}
A.eL.prototype={
aa(){return new A.eL(new Uint32Array(A.P(this.a)))},
gR(){return B.a_},
gk(a){return this.a.length},
gP(){return 4294967295},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.l(r)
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
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eM.prototype={
aa(){return new A.eM(this.a,new Uint8Array(A.P(this.b)))},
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
io(a,b){var s,r,q,p
if(a>=this.a)return
s=B.b.Y(B.c.A(b),0,15)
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
h(a,b){return this.bE(b)},
m(a,b,c){return this.io(b,c)},
gL(){return this.bE(0)},
gT(){return this.bE(this.a===2?0:1)},
gS(){return this.bE(this.a===2?0:2)},
gG(){return this.bE(this.a===2?1:3)},
ga7(){return this.bE(this.a===2?1:3)/15},
ga9(){return this.a===2?this.bE(0):A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1,
gk(a){return this.a}}
A.eN.prototype={
aa(){return new A.eN(new Uint8Array(A.P(this.a)))},
gR(){return B.r},
gk(a){return this.a.length},
gP(){return 255},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.A(c)
r.$flags&2&&A.l(r)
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
gq(a){return new A.ad(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===this.a.length){s=b.gH(b)
r=A.r(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eO.prototype={
aa(){return new A.eO(this.a)},
gR(){return B.r},
gk(a){return 4},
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
gq(a){return new A.ad(this)},
U(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gk(b)===q.gk(q)){s=b.gH(b)
r=A.r(q,A.h(q).i("e.E"))
s=s===A.K(r)}return s},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.hu.prototype={
gG(){return 255},
ga7(){return 1},
gk(a){return 3}}
A.aY.prototype={
b2(){return"Format."+this.b}}
A.hy.prototype={
cm(a){var s=$.y1()
if(!s.v(a))return"<unknown>"
return s.h(0,a).a},
B(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=t.S,p=t.lD,o=t.N,n=t.e,m="";r.l();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.a0(l,l.r,l.e,A.h(l).i("a0<1>"));l.l();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.cm(j)+"\n"):m+("\t"+e.cm(j)+": "+i.B(0)+"\n")}for(l=k.b.a,j=new A.a0(l,l.r,l.e,A.h(l).i("a0<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.v(h))l.m(0,h,new A.cJ(A.x(q,p),new A.ce(A.x(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.a0(h,h.r,h.e,A.h(h).i("a0<1>"));h.l();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.cm(f)+"\n"):m+("\t"+e.cm(f)+": "+i.B(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aW(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.aw(19789)
a8.aw(42)
a8.b9(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.cJ(A.x(t.S,t.lD),new A.ce(A.x(t.N,t.e))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.e.gM(q)&&r!=null
if(p){r.m(0,513,A.v3(0))
r.m(0,514,A.v3(q.length))}else if(r!=null){o=r.a
o.ag(0,513)
o.ag(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>"));o.l();){m=o.d
if(m!=="ifd0")B.a.p(n,m)}o=t.N
m=t.S
l=A.x(o,m)
for(k=n.length,j=t.lD,i=t.e,h=8,g=0;g<n.length;n.length===k||(0,A.w)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.v("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.cK(c))}else e.a.ag(0,34665)
if(d.v("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.cK(c))}else e.a.ag(0,40965)
if(d.v("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.cK(c))}else e.a.ag(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.ax(e,e.r,e.e,A.h(e).i("ax<2>"));e.l();){c=e.d
b=c.gbm().a
if(!(b<14))return A.a(B.F,b)
a=B.F[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.a0(d,d.r,d.e,A.h(d).i("a0<1>")),c=f+".";e.l();){b=e.d
if(!d.v(b))d.m(0,b,new A.cJ(A.x(m,j),new A.ce(A.x(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.ax(a0,a0.r,a0.e,A.h(a0).i("ax<2>"));b.l();){a0=b.d
a2=a0.gbm().a
if(!(a2<14))return A.a(B.F,a2)
a=B.F[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).bW(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.v("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.bW(c)}if(e.v("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.bW(c)}if(e.v("gps")){d=a5.h(0,34853)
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
for(d=new A.a0(e,e.r,e.e,A.h(e).i("a0<1>")),c=f+".";d.l();){b=d.d
if(!e.v(b))e.m(0,b,new A.cJ(A.x(m,j),new A.ce(A.x(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.fe(a8,a0,b+2+12*a0.a.a+4)
a8.b9(0)
a6.ff(a8,a0)}}if(p)a8.b8(q)
a8.b=a7},
fe(a,b,c){var s,r,q,p,o,n,m=b.a
a.aw(m.a)
for(m=new A.a0(m,m.r,m.e,A.h(m).i("a0<1>"));m.l();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gbm()===B.R?B.n:r.gbm()
o=q&&r.gbm()===B.R?1:r.gk(r)
a.aw(s)
a.aw(p.a)
a.b9(o)
s=r.gbm().a
if(!(s<14))return A.a(B.F,s)
n=B.F[s]*r.gk(r)
if(n<=4){r.aW(a)
while(n<4){a.F(0);++n}}else{a.b9(c)
c+=n}}return c},
ff(a,b){var s,r,q
for(s=b.a,s=new A.ax(s,s.r,s.e,A.h(s).i("ax<2>"));s.l();){r=s.d
q=r.gbm().a
if(!(q<14))return A.a(B.F,q)
if(B.F[q]*r.gk(r)>4)r.aW(a)}}}
A.hz.prototype={}
A.ce.prototype={
gM(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.ax(r,r.r,r.e,A.h(r).i("ax<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gM(0)))return!1}return!0},
h(a,b){var s
A.aq(b)
s=this.a
if(!s.v(b))s.m(0,b,new A.cJ(A.x(t.S,t.lD),new A.ce(A.x(t.N,t.e))))
s=s.h(0,b)
s.toString
return s}}
A.cJ.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.cL.prototype={
b2(){return"IfdValueType."+this.b}}
A.e0.prototype={
B(a){return""},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.e0&&s.gbm()===b.gbm()&&s.gk(s)===b.gk(b)&&s.gH(s)===b.gH(b)},
gH(a){return 0},
bW(a){}}
A.cK.prototype={
gbm(){return B.n},
gk(a){return this.a.length},
U(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cK){s=this.a
r=b.a
s=s.length===r.length&&A.K(s)===A.K(r)}else s=!1
return s},
gH(a){return A.K(this.a)},
bW(a){var s=this.a
s.$flags&2&&A.l(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aW(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.b9(r[s])},
B(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.N(s)
return s}}
A.jb.prototype={}
A.hS.prototype={
b2(){return"JpegChroma."+this.b}}
A.jt.prototype={
h6(a){a=B.b.A(B.b.Y(a,1,100))
if(this.Q===a)return
this.i2(a<50?B.c.bz(5000/a):B.b.bz(200-a*2))
this.Q=a},
iW(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gd0()<1||b3.gcQ()<1||b3.a==null)A.q(A.v4("Cannot encode an empty image"))
s=A.vh(!0)
b2.bs(s,216)
b2.bs(s,224)
s.aw(16)
s.F(74)
s.F(70)
s.F(73)
s.F(70)
s.F(0)
s.F(1)
s.F(1)
s.F(0)
s.aw(1)
s.aw(1)
s.F(0)
s.F(0)
r=b3.e
b2.iC(s,r==null?b3.e=new A.hy(A.x(t.N,t.e)):r)
b2.iB(s)
r=b3.gd0()
q=b3.gcQ()
b2.bs(s,192)
s.aw(17)
s.F(8)
s.aw(q)
s.aw(r)
s.F(3)
s.F(1)
r=b4===B.ap
s.F(r?17:34)
s.F(0)
s.F(2)
s.F(17)
s.F(1)
s.F(3)
s.F(17)
s.F(1)
b2.iA(s)
b2.bs(s,218)
s.aw(12)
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
p=b3.gd0()
o=b3.gcQ()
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
n=J.jq(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.jq(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.jq(4,r)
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
b2.bg(s,B.b.a3(1,b1)-1,b1)
b2.bs(s,217)
return J.bK(B.e.gK(s.c),0,s.a)},
c0(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gR()===B.r){s=a.a
s=(s==null?c:s.gX())==null&&a.ge4()>=3}else s=!1
if(s){s=a.a
this.hp(J.bJ(s.gK(s)),a.a.gaO(),a.ge4(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aR(m,n,q)
if(q==null)q=new A.ea()
l=q.gX()
l=l==null?c:l.gR()
k=(l==null?q.gR():l)!==B.r?q.aJ(B.r):q
j=B.c.A(k.gL())
i=k.gk(k)<3?j:B.c.A(k.gT())
h=k.gk(k)<3?j:B.c.A(k.gS())
if(k.gk(k)===2||k.gk(k)>3){g=k.gk(k)===2?k.h(0,1)/k.gP():k.ga7()
f=1-g
j=B.b.Y(B.c.au(j*g+a6.h(0,0)*f),0,255)
i=B.b.Y(B.c.au(i*g+a6.h(0,1)*f),0,255)
h=B.b.Y(B.c.au(h*g+a6.h(0,2)*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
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
hp(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.h(0,0),a2=b4.h(0,1),a3=b4.h(0,2)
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
h=B.b.Y(B.c.au(h*d+a1*c),0,255)
f=B.b.Y(B.c.au(f*d+a2*c),0,255)
e=B.b.Y(B.c.au(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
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
eB(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.b.ah(r,8)<4?b:c
else q=B.b.ah(r,8)<4?d:e
p=(B.b.a4(B.b.ah(r,32),8)<<4>>>0)+(B.b.ah(r,4)<<1>>>0)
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
bs(a,b){a.F(255)
a.F(b&255)},
i2(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.c.bz((B.cx[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a3[q]
r&2&&A.l(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.c.bz((B.cp[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a3[n]
o&2&&A.l(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a3,i)
f=B.a3[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.aX[h]
c=B.aX[g]
l&2&&A.l(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.l(k)
k[i]=1/(f*d*c*8);++i}},
cs(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.ll(l,s)},
i3(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.l(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
hR(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
o=d5>0?B.c.A(d5+0.5):B.c.A(d5-0.5)
s.$flags&2&&A.l(s)
s[q]=o}return s},
iC(a,b){var s,r
if(b.gM(0))return
s=A.vh(!1)
b.aW(s)
r=J.bK(B.e.gK(s.c),0,s.a)
this.bs(a,225)
a.aw(r.length+8)
a.b9(1165519206)
a.aw(0)
a.b8(r)},
iB(a){var s,r,q
this.bs(a,219)
a.aw(132)
a.F(0)
for(s=this.a,r=0;r<64;++r)a.F(s[r])
a.F(1)
for(s=this.b,q=0;q<64;++q)a.F(s[q])},
iA(a){var s,r,q,p,o,n,m,l
this.bs(a,196)
a.aw(418)
a.F(0)
for(s=0;s<16;){++s
a.F(B.b7[s])}for(r=0;r<=11;++r)a.F(B.ac[r])
a.F(16)
for(q=0;q<16;){++q
a.F(B.aV[q])}for(p=0;p<=161;++p)a.F(B.aY[p])
a.F(1)
for(o=0;o<16;){++o
a.F(B.b1[o])}for(n=0;n<=11;++n)a.F(B.ac[n])
a.F(17)
for(m=0;m<16;){++m
a.F(B.aZ[m])}for(l=0;l<=161;++l)a.F(B.b2[l])},
bc(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.hR(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a3[r]
p=d[r]
s&2&&A.l(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.bg(a,a2.a[0],a2.b[0])
else{n=B.b.gfu(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.bg(a,q[n],a2.b[n])
e.bg(a,A.yF(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.bg(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.b.E(j,4)
for(h=1;h<=i;++h)e.bg(a,q[240],p[240])
j&=15}g=c[k]
n=B.b.gfu(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.bg(a,q[f],p[f])
e.bg(a,g>0?g:g+B.b.a3(1,n)-1,n)
l=k+1}if(m!==63)e.bg(a,q[0],p[0])
return s},
bg(a,b,c){var s,r,q=this
q.as=(B.b.a3(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.b.bd(q.as,s)&255
a.F(r)
if(r===255)a.F(0)}q.as=(q.as&B.b.a3(1,s)-1)>>>0}}
A.ll.prototype={
gk(a){return this.b}}
A.jg.prototype={
b2(){return"FrameType."+this.b}}
A.eW.prototype={
hd(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.a.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.f(A.v4("An Image can only have 1-4 channels."))
if(a8===3)a9=B.al
else if(a8===4)a9=B.ak
else{s=a8===1?B.aO:B.aN
a9=s}if(a8===1)a9=B.aO
else if(a8===2)a9=B.aN
else if(a8===3){if(a9!==B.al&&a9!==B.aM)a9=B.al}else if(a8===4)if(a9!==B.aJ&&a9!==B.ak&&a9!==B.aK&&a9!==B.aL)a9=B.ak
if(b4<0||a5<0)A.q(A.b3("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.hG(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bJ(s.gK(s))
q=J.bK(b,c,null)
if(a1===B.L)b2=B.c.aU(b4*a8/8)
else if(a1===B.M){s=B.c.aU(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.P)s=B.c.aU(s/2)
else{p=B.cP.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaO()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.e.aA(r,m,m+n,A.a2(q,l,l+n))
if(a8===3&&a9===B.aM)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gL()
j.sL(j.gS())
j.sS(i)}else{s=a8===4
if(s&&a9===B.aK)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gL()
h=j.gT()
g=j.gS()
j.sL(j.gG())
j.sT(g)
j.sS(h)
j.sG(i)}else if(s&&a9===B.aL)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gL()
h=j.gT()
g=j.gS()
j.sL(j.gG())
j.sT(i)
j.sS(h)
j.sG(g)}else if(s&&a9===B.aJ)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gL()
h=j.gT()
g=j.gS()
f=j.gG()
j.sL(g)
j.sT(h)
j.sS(i)
j.sG(f)}}},
hG(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.c.aU(a*d/8)
r=new A.eX(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aU(a/8)
r=new A.eX(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aU(a*(d<<1>>>0)/8)
r=new A.eZ(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aU(a/4)
r=new A.eZ(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aU(a*1.5):B.c.aU(a/2)
r=new A.f_(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aU(a/2)
r=new A.f_(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.f0(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.f0(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.eY(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.eY(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.hJ(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.hI(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.hG(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.hH(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.hD(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.hE(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.hF(new Float64Array(a*b*4*d),a,b,d)
break}},
B(a){var s=this
return"Image("+s.gd0()+", "+s.gcQ()+", "+s.gR().b+", "+s.ge4()+")"},
gd0(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gcQ(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gR(){var s=this.a
s=s==null?null:s.gR()
return s==null?B.r:s},
gq(a){var s=this.a
return s.gq(s)},
ge4(){var s=this.a
s=s==null?null:s.gX()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.b_.prototype={
gX(){return null}}
A.hD.prototype={
gR(){return B.Q},
gK(a){return B.u.gK(this.d)},
gaO(){return this.a*this.c*2},
gq(a){return A.vi(this)},
gk(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dl)||c.d!==this)c=A.vi(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.hE.prototype={
gR(){return B.N},
gK(a){return B.C.gK(this.d)},
gq(a){return A.vj(this)},
gk(a){return this.d.byteLength},
gaO(){return this.a*this.c*4},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dm)||c.d!==this)c=A.vj(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.hF.prototype={
gR(){return B.O},
gK(a){return B.ad.gK(this.d)},
gk(a){return this.d.byteLength},
gq(a){return A.vk(this)},
gaO(){return this.a*this.c*8},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dn)||c.d!==this)c=A.vk(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.hG.prototype={
gR(){return B.a1},
gK(a){return B.az.gK(this.d)},
gq(a){return A.vl(this)},
gk(a){return this.d.byteLength},
gaO(){return this.a*this.c*2},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dp)||c.d!==this)c=A.vl(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.hH.prototype={
gR(){return B.a2},
gK(a){return B.a6.gK(this.d)},
gaO(){return this.a*this.c*4},
gq(a){return A.vm(this)},
gk(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dq)||c.d!==this)c=A.vm(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.hI.prototype={
gR(){return B.a0},
gK(a){return B.aA.gK(this.d)},
gaO(){return this.a*this.c},
gq(a){return A.vn(this)},
gk(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dr)||c.d!==this)c=A.vn(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.eX.prototype={
jM(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dQ()
this.d=s},
gR(){return B.L},
gk(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?1:s},
gK(a){var s=this.d
s===$&&A.j()
return B.e.gK(s)},
gq(a){return A.vo(this)},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.ds)||c.f!==this)c=A.vo(this)
c.a=a
c.b=b
s=c.f
r=b*s.e
c.e=r
s=a*s.c
c.c=r+B.b.E(s,3)
c.d=s&7
return c},
B(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gaO(){return this.e},
gX(){return this.f}}
A.eY.prototype={
gR(){return B.Z},
gK(a){return B.u.gK(this.d)},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?65535:s},
gaO(){return this.a*this.c*2},
gq(a){return A.vp(this)},
gk(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dt)||c.d!==this)c=A.vp(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.eZ.prototype={
jN(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dQ()
this.d=s},
gR(){return B.M},
gK(a){var s=this.d
s===$&&A.j()
return B.e.gK(s)},
gq(a){return A.vq(this)},
gk(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?3:s},
aR(a,b,c){var s,r,q
if(c==null||!(c instanceof A.du)||c.f!==this)c=A.vq(this)
c.a=a
c.b=b
s=c.gfv()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.b.E(q,3)
c.d=q&7
return c},
B(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gaO(){return this.e},
gX(){return this.f}}
A.hJ.prototype={
gR(){return B.a_},
gK(a){return B.w.gK(this.d)},
gaO(){return this.a*this.c*4},
gq(a){return A.vr(this)},
gk(a){return this.d.byteLength},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dv)||c.d!==this)c=A.vr(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.f_.prototype={
jO(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dQ()
this.d=s},
gR(){return B.P},
gK(a){var s=this.d
s===$&&A.j()
return B.e.gK(s)},
gq(a){return A.vs(this)},
gk(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?15:s},
aR(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dw)||c.e!==this)c=A.vs(this)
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
B(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gaO(){return this.e},
gX(){return this.f}}
A.f0.prototype={
gR(){return B.r},
gK(a){return B.e.gK(this.d)},
gaO(){return this.a*this.c},
gq(a){return A.vt(this)},
gk(a){return this.d.byteLength},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?255:s},
aR(a,b,c){var s,r
if(c==null||!(c instanceof A.dx)||c.d!==this)c=A.vt(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
B(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.dl.prototype={
aa(){var s=this
return new A.dl(s.a,s.b,s.c,s.d)},
gR(){return B.Q},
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
r=$.aI
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.cI(c)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gL(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.aI
r=r!=null?r:A.aX()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.cI(a)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cI(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.cI(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cI(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.cI(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gG(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aX()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.cI(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.cI(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/1},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dl){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.dm.prototype={
aa(){var s=this
return new A.dm(s.a,s.b,s.c,s.d)},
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
r.$flags&2&&A.l(r)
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
r.$flags&2&&A.l(r)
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
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga7(){return this.gG()/1},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dm){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.dn.prototype={
aa(){var s=this
return new A.dn(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 1},
gR(){return B.O},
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
r.$flags&2&&A.l(r)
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
r.$flags&2&&A.l(r)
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
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga7(){return this.gG()/1},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dn){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.dp.prototype={
aa(){var s=this
return new A.dp(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 32767},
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
q.$flags&2&&A.l(q)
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
q.$flags&2&&A.l(q)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.l(r)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/32767},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dp){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.dq.prototype={
aa(){var s=this
return new A.dq(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 2147483647},
gR(){return B.a2},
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
q.$flags&2&&A.l(q)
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
q.$flags&2&&A.l(q)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.l(r)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/2147483647},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dq){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.dr.prototype={
aa(){var s=this
return new A.dr(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 127},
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
q.$flags&2&&A.l(q)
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
q.$flags&2&&A.l(q)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.l(r)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/127},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dr){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.ds.prototype={
aa(){var s=this
return new A.ds(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gP(){var s=this.f.f
s=s==null?null:s.gP()
return s==null?1:s},
gR(){return B.L},
gn(){return this},
l(){var s,r=this,q=++r.a,p=r.f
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
dF(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.j()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.b.bd(s[q],p)&1},
aG(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dF(a):0
else s=r.ck(this.dF(0),a)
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
if(!(r>=0&&r<8))return A.a(B.b0,r)
o=B.b0[r]
n=B.b.a3(p,r)
m.$flags&2&&A.l(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aG(b)},
m(a,b,c){return this.c3(b,c)},
gL(){return this.aG(0)},
sL(a){this.c3(0,a)},
gT(){return this.f.c===2?this.aG(0):this.aG(1)},
sT(a){this.c3(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aG(0):this.aG(2)},
sS(a){this.c3(this.f.c===2?0:2,a)},
gG(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.cl(s.dF(0))
else{q=r.c
if(q===2)r=s.aG(1)
else r=q<4?r.gP():s.aG(3)}return r},
sG(a){this.c3(this.f.c===2?1:3,a)},
ga7(){return this.gG()/this.f.gP()},
ga9(){return this.f.c===2?this.aG(0):A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.ds){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aG(0)!==s.h(b,0))return!1
if(q>1){if(p.aG(1)!==s.h(b,1))return!1
if(q>2){if(p.aG(2)!==s.h(b,2))return!1
if(q>3)if(p.aG(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.dt.prototype={
aa(){var s=this
return new A.dt(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gP(){var s=this.d.e
s=s==null?null:s.gP()
return s==null?65535:s},
gR(){return B.Z},
gn(){return this},
l(){var s,r=this,q=r.d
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
q.$flags&2&&A.l(q)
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
s=q.h3(r[s])
r=s}return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(a)
q.$flags&2&&A.l(q)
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
s=p.h2(q[s])
q=s}return q},
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=p.h1(q[s])
q=s}return q},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.l(r)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/this.d.gP()},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dt){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aX(0)!==s.h(b,0))return!1
if(q>1){if(p.aX(1)!==s.h(b,1))return!1
if(q>2){if(p.aX(2)!==s.h(b,2))return!1
if(q>3)if(p.aX(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.du.prototype={
aa(){var s=this
return new A.du(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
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
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gfv()
s.d=r&7
s.c=s.e+B.b.E(r,3)}r=s.c
q=q.d
q===$&&A.j()
return r<q.length},
dG(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.j()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bd(s[r],q)&3},
aH(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dG(a):0
else s=r.ck(this.dG(0),a)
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
o=B.b.E(r,1)
if(!(o<4))return A.a(B.aU,o)
n=B.aU[o]
o=B.b.a3(p,r)
m.$flags&2&&A.l(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.aH(b)},
m(a,b,c){return this.c4(b,c)},
gL(){return this.aH(0)},
sL(a){this.c4(0,a)},
gT(){return this.f.c===2?this.aH(0):this.aH(1)},
sT(a){this.c4(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aH(0):this.aH(2)},
sS(a){this.c4(this.f.c===2?0:2,a)},
gG(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.cl(s.dG(0))
else{q=r.c
if(q===2)r=s.aH(1)
else r=q<4?r.gP():s.aH(3)}return r},
sG(a){this.c4(this.f.c===2?1:3,a)},
ga7(){return this.gG()/this.f.gP()},
ga9(){return this.f.c===2?this.aH(0):A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.du){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aH(0)!==s.h(b,0))return!1
if(q>1){if(p.aH(1)!==s.h(b,1))return!1
if(q>2){if(p.aH(2)!==s.h(b,2))return!1
if(q>3)if(p.aH(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.dv.prototype={
aa(){var s=this
return new A.dv(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gX(){return null},
gP(){return 4294967295},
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
q.$flags&2&&A.l(q)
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
q.$flags&2&&A.l(q)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(a)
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
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(a)
r.$flags&2&&A.l(r)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/4294967295},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dv){s=A.r(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.u(b)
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
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.dw.prototype={
aa(){var s=this
return new A.dw(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.e.f},
gP(){var s=this.e.f
s=s==null?null:s.gP()
return s==null?15:s},
gR(){return B.P},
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
o===$&&A.j()
return s<o.length},
dH(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.j()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.bd(s[r],q)&15},
aI(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.dH(a):0
else s=r.ck(this.dH(0),a)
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
n=B.b.a3(p,r)
m.$flags&2&&A.l(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aI(b)},
m(a,b,c){return this.c5(b,c)},
gL(){return this.aI(0)},
sL(a){this.c5(0,a)},
gT(){return this.e.c===2?this.aI(0):this.aI(1)},
sT(a){this.c5(this.e.c===2?0:1,a)},
gS(){return this.e.c===2?this.aI(0):this.aI(2)},
sS(a){this.c5(this.e.c===2?0:2,a)},
gG(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.cl(s.dH(0))
else{q=r.c
if(q===2)r=s.aI(1)
else r=q<4?r.gP():s.aI(3)}return r},
sG(a){this.c5(this.e.c===2?1:3,a)},
ga7(){return this.gG()/this.e.gP()},
ga9(){return this.e.c===2?this.aI(0):A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dw){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){q=p.e.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aI(0)!==s.h(b,0))return!1
if(q>1){if(p.aI(1)!==s.h(b,1))return!1
if(q>2){if(p.aI(2)!==s.h(b,2))return!1
if(q>3)if(p.aI(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.dx.prototype={
aa(){var s=this
return new A.dx(s.a,s.b,s.c,s.d)},
gk(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.d.e},
gP(){var s=this.d.e
s=s==null?null:s.gP()
return s==null?255:s},
gR(){return B.r},
gn(){return this},
l(){var s,r=this,q=r.d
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
q.$flags&2&&A.l(q)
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
s=q.h3(r[s])
r=s}return r},
sL(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.c.A(B.c.Y(a,0,255))
q.$flags&2&&A.l(q)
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
s=p.h2(q[s])
q=s}return q},
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.c.A(B.c.Y(a,0,255))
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
s=p.h1(q[s])
q=s}return q},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.l(r)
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
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.A(B.c.Y(a,0,255))
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga7(){return this.gG()/this.d.gP()},
ga9(){return this.d.c===2?this.gL():A.as(this)},
gq(a){return new A.ad(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dx){s=A.r(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.r(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.u(b)
if(s.gk(b)!==q)return!1
if(p.aX(0)!==s.h(b,0))return!1
if(q>1){if(p.aX(1)!==s.h(b,1))return!1
if(q>2){if(p.aX(2)!==s.h(b,2))return!1
if(q>3)if(p.aX(3)!==s.h(b,3))return!1}}return!0}return!1},
gH(a){var s=A.r(this,A.h(this).i("e.E"))
return A.K(s)},
aJ(a){return A.bW(this,null,a,null)},
$iG:1,
$iR:1,
$iL:1}
A.ea.prototype={
aa(){return new A.ea()},
gk(a){return 0},
gP(){return 0},
gR(){return B.r},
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
l(){return!1},
U(a,b){if(b==null)return!1
return b instanceof A.ea},
gH(a){return 0},
gq(a){return new A.ad(this)},
aJ(a){return this},
$iG:1,
$iR:1,
$iL:1}
A.jj.prototype={
B(a){return"ImageException: "+this.a}}
A.jI.prototype={
F(a){var s,r=this,q=r.a
if(q===r.c.length)r.eS(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.l(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
b8(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.eS(r)
r=p.c
q=p.a
B.e.aA(r,q,q+s,a)
p.a+=s},
aw(a){var s=this
if(s.b){s.F(B.b.E(a,8)&255)
s.F(a&255)
return}s.F(a&255)
s.F(B.b.E(a,8)&255)},
b9(a){var s=this
if(s.b){s.F(B.b.E(a,24)&255)
s.F(B.b.E(a,16)&255)
s.F(B.b.E(a,8)&255)
s.F(a&255)
return}s.F(a&255)
s.F(B.b.E(a,8)&255)
s.F(B.b.E(a,16)&255)
s.F(B.b.E(a,24)&255)},
eS(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.e.aA(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.U.prototype={
b2(){return"PdfEditReason."+this.b}}
A.ew.prototype={
dX(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.to(),b0=$.xA(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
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
r=A.cF(b6,0)
q=A.cF(b6,4)
p=A.cF(b6,8)
o=A.cF(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.cF(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.cF(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.cF(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.cF(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.iZ(a9)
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
A.iX(b6,k,a2)
A.iX(b6,j,a3)
A.iX(b6,i,a4)
A.iX(b6,h,o)}}}
A.iZ.prototype={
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
$S:73}
A.iW.prototype={
$1(a){var s,r,q,p=$.to(),o=a>>>24,n=p.length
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
A.iY.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:23}
A.hs.prototype={
B(a){return this.b.B(0)},
fP(a,b,c){var s=this,r=s.a.bl(a,b),q=r.a,p=r.b,o=new A.j7(),n=new A.j6()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cU(a,b){return this.fP(a,b,0)},
iU(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.j3(b)+" RG "+B.c.aE(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.w)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.fP(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.ar(l,o[1],"m")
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
e.ar(o[l],B.a.gI(o),"l")
s.a+="S\n"}},
iS(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.j3(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.w)(a),++q){p=a[q]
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
if(typeof k!=="number")return k.a6()
p=B.c.aE(B.c.Y(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.O()
p=m+k*c
A.a3(j)
this.ar(j,p,"m")
if(typeof l!=="number")return A.B(l)
this.ar(j+l,p,"l")
s.a+="S\n"}},
iT(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
n=new A.j4(f)
m=new A.j5(f)
h.cU(s,q)
h.cU(f.d+f.b,f.c+f.a)
s=h.b
r=A.j3(b)+" rg "+A.j3(A.yo(b))+" RG "+B.c.aE(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.ar(A.a3(r),A.a3(q),"m")
q=n.$1(16)
r=m.$1(1)
h.ar(A.a3(q),A.a3(r),g)
h.c2(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.ar(A.a3(r),A.a3(q),g)
h.c2(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.ar(A.a3(q),A.a3(r),g)
r=n.$1(5)
q=m.$1(19)
h.ar(A.a3(r),A.a3(q),g)
q=n.$1(5)
r=m.$1(15)
h.ar(A.a3(q),A.a3(r),g)
r=n.$1(4)
q=m.$1(15)
h.ar(A.a3(r),A.a3(q),g)
h.c2(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.ar(A.a3(q),A.a3(r),g)
h.c2(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.dM,B.dN,B.dL],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.ar(A.a3(j),A.a3(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.ar(A.a3(p),A.a3(i),g)}s.a+="S\n"},
c2(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.ar(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.ar(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.ar(c,d,"c")},
ar(a,b,c){var s,r,q
this.c=new A.v(a,b)
s=this.a.bl(a,b)
r=this.b
q=B.c.aE(s.a,3)+" "+B.c.aE(s.b,3)+" "+c+"\n"
r.a+=q}}
A.j7.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:45}
A.j6.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:45}
A.j4.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:15}
A.j5.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:15}
A.rP.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.ke)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cP(m))B.a.C(l,a.a0(m,new A.rO(o,m),n))
return l},
$S:47}
A.rO.prototype={
$1(a){return A.Br(this.a,a,this.b)},
$S:155}
A.qj.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.f(B.c_)
s=A.x(h,t.hW)
r=new A.qk(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.w)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.a.p(r.$1(B.c.A(A.ap(n))).a,o)}for(h=this.b.gaK(),q=h.a,n=A.h(h),h=new A.dh(q.gq(q),h.b,n.i("dh<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.wG(l)
if(!q.u(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.aE(q,q.r,A.h(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.wG(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.a2(0,new A.qi(a))
return a.az()},
$S:13}
A.qk.prototype={
$1(a){var s,r
this.a.ca(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.cY(A.b([],t.hd),A.x(r,t.N),A.a_(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:79}
A.qi.prototype={
$2(a,b){return A.A6(this.a,A.m(a),t.hW.a(b))},
$S:86}
A.cY.prototype={}
A.bS.prototype={
gd7(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.aw()
r.d=s
q=s}return q},
gce(){var s=this.gd7(),r=B.ay.h(0,s)
if(r==null)s=B.dX.u(0,s)?"other":null
else s=r
return s},
gfw(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gd7()!==3&&!s.cN("Cap")},
cN(a){return!J.E(A.e9(this.a,a,new A.kI(this),t.S),0)},
cZ(a){return A.e9(this.a,a,new A.kU(this),t.N)},
bX(a,b){return!J.E(A.e9(this.a,a,new A.kO(this,b),t.S),0)},
gfF(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gjq(){return A.e8(this.a,new A.kL(this))},
e3(a){var s,r=this.a,q=t.S,p=A.e9(r,a,new A.kK(this),q)
if(J.E(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.m(p)],t.a),q)
q=s
if(typeof q!=="number")return q.ba()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.m(p)],t.a),t.n)}},
jx(a){var s,r,q=null,p=this.a,o=A.am(p,16,new A.kM(this),t.H),n=J.u(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.f(A.M("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bx(s,l,k,j)
r=a.aP(Math.min(A.aT(s),A.aT(k)),Math.max(A.aT(l),A.aT(j)))
if(typeof s!=="number")return s.aC()
if(typeof k!=="number")return A.B(k)
if(typeof l!=="number")return l.aC()
if(typeof j!=="number")return A.B(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
jo(a){var s,r,q,p,o,n,m=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.am(s,32,new A.kJ(this,n,a),o))
return m},
h8(a){var s,r,q,p,o,n,m,l=new A.kQ(this,a),k=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.a9(n)
if(m!==0)k.push(n)}return k},
gh7(){return A.am(this.a,12,new A.kP(this),t.i)},
jD(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.am(s,16,new A.kS(this),r)},
bN(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.cN(p))o.bX(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.kI.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.kU.prototype={
$1(a){var s=this.a
return A.e8(s.a,new A.kT(s,a))},
$S:34}
A.kT.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:10}
A.kO.prototype={
$1(a){var s=this.a
return A.tK(s.a,this.b,new A.kN(s,a),t.S)},
$S:1}
A.kN.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.kL.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:10}
A.kK.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.kM.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bC(r,a,4)},
$S:12}
A.kJ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bC(f,a,8)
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
return this.c.bx(B.a.gD(j),B.a.gD(i),B.a.gI(j),B.a.gI(i))},
$S:12}
A.kQ.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.am(n,m*8,new A.kR(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.u(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.aP(s.h(l,q),s.h(l,q+1))
B.a.C(n,A.b([p.a,p.b],o))}return n},
$S:12}
A.kR.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bC(r,a,q*2)},
$S:12}
A.kP.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.a.gI(A.bC(q,a,3))
r=A.ae("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s",!0,!1,!1).cM(r.gjq())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.Ch(s)},
$S:35}
A.kS.prototype={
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
A.p7.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gce()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.cN("IRT")
r=a.e3("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.cZ("Contents")
p=A.ae("\\r\\n|\\r",!0,!1,!1)
o=A.bj(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.jx(n)
l=a.jo(n)
n=a.h8(n)
k=e==="drawing"?a.gh7():1
j=a.jD()
i=a.cZ("T")
h=A.wJ(a.cZ("M"))
if(h==null)h=A.wJ(a.cZ("CreationDate"))
g.c.m(0,q,A.ai(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gfw(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:18}
A.n0.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.b0(new A.aa(r,A.h(r).i("aa<1>")),j),r.C(0,s.a),r=A.aE(r,r.r,A.h(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.f(B.ab)
if(!A.iJ(l,a,p,new A.mW(s,p)))throw A.f(B.ab)}r=s.a
if(r.a!==0)A.Bw(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.q(new A.cO("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.aU(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.w)(k),++n)A.zM(l,a,o,k[n])},
$S:4}
A.mW.prototype={
$1(a){var s,r,q,p
if(a.gce()==null)throw A.f(B.ab)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gfw())A.q(B.bX)
r=A.ae("\\r\\n|\\n",!0,!1,!1)
q=!1
if(a.bX("Contents",A.bj(s,r,"\r")))if(a.bX("M",A.wT(new A.bm(Date.now(),0,!1)))){if(a.cN("RC")){p=B.bp.hA(s,0,s.length)
r=p==null?s:p
r=a.bX("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.bj(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.q(B.bS)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.f(B.bG)},
$S:18}
A.n1.prototype={
$1(a){return J.E(t.d2.a(a).h(0,"kind"),"highlight")},
$S:116}
A.ph.prototype={
$1(a){var s,r,q,p=this,o=a.e3(a.gd7()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.e3("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:18}
A.pi.prototype={
$2(a,b){A.m(a)
return A.m(b)-a},
$S:10}
A.pj.prototype={
$1(a){return a.bN(0)},
$S:18}
A.mE.prototype={
$1(a){return B.ay.h(0,A.m(a))===this.a},
$S:0}
A.mF.prototype={
$0(){return A.q(B.y)},
$S:56}
A.mG.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.b.a4(J.a9(this.c),2)],t.a),t.S)+1},
$S:1}
A.mH.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mI.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mJ.prototype={
$2(a,b){A.aq(a)
A.aq(b)
if(b.length!==0&&!this.a.bX(a,b))throw A.f(B.y)},
$S:128}
A.mK.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.nM.prototype={
$1(a){return this.a.a0(this.b,new A.nO(this.c,t.aG.a(a)),t.o)},
$S:132}
A.nO.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.iJ(s,a,o,new A.nN(p,o))},
$S:2}
A.nN.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:18}
A.nK.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gce()==null||b.gfF())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:65}
A.nL.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gfF())throw A.f(B.y)},
$S:65}
A.p6.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.by(s==null?""+b:s,null)},
$S:10}
A.o8.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.e7.prototype={}
A.m6.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.f(B.bJ)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.ay(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
d2(a,b){var s=this.e,r=new A.v(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).a0(b,new A.m7(this),t.r)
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
for(;p<k.length;k.length===s||(0,A.w)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.ag(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.m7.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.aU(s,a)},
$S:25}
A.nt.prototype={
$1(a){return A.m(a)+1},
$S:1}
A.nu.prototype={
$0(){return 0},
$S:22}
A.nw.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.ha(r.b,a,r.c,null)
s=A.D(a)
B.a.C(r.d,new A.V(a,s.i("c(1)").a(new A.nC(r.a)),s.i("V<1,c>")))},
$S:28}
A.nC.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.nx.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.u(a)
if(s.gM(a))return
A.BW(r.b,r.c,a,new A.ny(a,r.d),b)
B.a.C(r.e,s.aN(a,new A.nz(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:92}
A.ny.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.u(s),q=0;q<r.gk(s);++q)p.push(q)
A.ha(a,p,this.b,null)},
$S:37}
A.nz.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.nA.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.bI(a)
for(r=A.D(s),q=r.c,r=r.i("bu<1>"),p=0;p<s.length;p+=20){o=new A.bu(s,p,null,r)
o.cp(s,p,null,q)
b.$1(o.cY(0,20).bI(0))}},
$S:75}
A.nB.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.a7(a),q=r.gq(a),p=n.b;q.l();){o=q.gn()
if(!p.u(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.bn(a,p.gaV(p)),n.d)},
$S:97}
A.nv.prototype={
$1(a){var s,r
t.L.a(a)
s=A.BZ(this.a,a)
r=A.D(a)
B.a.C(this.b,new A.O(a,r.i("k(1)").a(new A.ns(s)),r.i("O<1>")))
this.c.$2$isTidy(s,!0)},
$S:28}
A.ns.prototype={
$1(a){return!J.tt(this.a,A.m(a))},
$S:0}
A.q7.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(X)").a(c)
return A.aj(A.e6(this.a),new A.q8(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:123}
A.q8.prototype={
$1(a){A.ha(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(X)")}}
A.q6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.u(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gk(s);++n){if(o)A.x1(a,n)
if(a.a0(n,new A.q3(q),p))B.a.p(c,n)
A.x4(a,n,null)}m=a.az()
p=e.d
l=e.e
k=A.xv(m,new A.q4(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.ay(o.a,new A.bs(k,null))
B.a.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.t(p.$1$3(j,c,new A.q5(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.l();){f=p.gn()
A.ha(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.wZ(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:37}
A.q3.prototype={
$1(a){return A.rd(this.a,a)},
$S:0}
A.q4.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.q2(),t.p)},
$S:23}
A.q2.prototype={
$1(a){return a.az()},
$S:13}
A.q5.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.a1(this.a,0,t.S),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>")),p=this.b,o=this.c,n=J.u(o);s.l();){m=s.c
m=m>=0?new A.v(q+m,r.gn()):A.q(A.J())
l=m.b
m=A.hd(a,m.a,!1)
k=A.hd(p,n.h(o,l),!0)
if(!A.xa(A.uw(m),A.uw(k)))j.push(l)}return j},
$S:39}
A.qb.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.ha(p,o,a,null)
s=A.wh(a)
if(s===0)return B.at
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.hd(a,q,!1))
for(q=0;q<o.length;++q)A.x1(a,q)
return A.aj(A.e6(p.a),new A.qa(a,o,s,r),t.L)},
$S:39}
A.qa.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.ha(m.a,k,a,null)
if(A.wh(a)===m.c)return B.at
l=A.b([],l)
for(k=A.a1(s,0,t.S),s=J.t(k.a),q=k.b,k=new A.A(s,q,A.h(k).i("A<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.v(q+o,s.gn()):A.q(A.J())
r=o.a
n=A.hd(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.xw(n,p[r]))l.push(o.b)}return l},
$S:39}
A.ob.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.a9(s.d),s.e],t.a),t.S)},
$S:1}
A.pl.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.a0(p,new A.pk(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.E(r,0))throw A.f(B.aR)
try{n.j("FPDFPage_InsertObject",A.b([a,A.oO(n,r,s.bB(0,s.gbi()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.q(B.E)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],l),t.n)}},
$S:2}
A.pk.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.aU(s,a)},
$S:158}
A.nH.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.rd(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.ga_()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.ga_()],s),r)
this.b.p(0,this.c)},
$S:4}
A.nZ.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.am(q,16,new A.nY(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.b.ah(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.nY.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:4}
A.pe.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.f(B.an)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.x(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.a1(m,0,l),j=J.t(k.a),i=k.b,k=new A.A(j,i,A.h(k).i("A<1>"));k.l();){h=k.c
h=h>=0?new A.v(i+h,j.gn()):A.q(A.J())
g=h.a
f=h.b
if(f.a===0&&!p.v(f.b))p.m(0,f.b,g)
else B.a.p(n,g)}if(!(m.length===q&&new A.aJ(p,p.$ti.i("aJ<1,2>")).Z(0,new A.pc()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.iK(e))k.push(e)
d=A.v6(new A.O(k,t.U.a(p.gbv()),t.fT),a6)
if(d!=null)throw A.f(A.bA(B.du,a2,a2,B.f,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.f(A.bA(B.dv,a2,a2,B.f,a2,B.a.gD(k)+1))
if(k.length!==0)return A.u3(s,m)}c=A.wg(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.v(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.a.C(a3,c)
b=A.wH(a7,a3)
a3=A.b0(n,a6)
a3.C(0,b)
for(a4=A.a1(m,0,l),a5=J.t(a4.a),a6=a4.b,a4=new A.A(a5,a6,A.h(a4).i("A<1>"));a4.l();){o=a4.c
o=o>=0?new A.v(a6+o,a5.gn()):A.q(A.J())
a=o.a
f=o.b
a0=f.c
if(!a3.u(0,a)&&B.b.ah(a0,4)===0)continue
A.wm(a7,a,s.d2(f.a,f.b),a0)}a1=b.a===0?a7.az():A.CT(a7.az(),new A.pd(s))
a3=s.c
return A.xz(a1,a7,new A.aB(a3,A.h(a3).i("aB<2>")))},
$S:13}
A.pc.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:175}
A.pd.prototype={
$0(){var s=this.a
return A.aj(A.ay(s.a,B.a.gD(s.b)),new A.pb(),t.p)},
$S:23}
A.pb.prototype={
$1(a){return a.az()},
$S:13}
A.p1.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.nQ.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.wH(a,A.wg(o,n,A.cM(n.length,t.S),a,!0))
for(n=A.a1(n,0,t.aK),s=J.t(n.a),r=n.b,n=new A.A(s,r,A.h(n).i("A<1>"));n.l();){q=n.c
q=q>=0?new A.v(r+q,s.gn()):A.q(A.J())
p=q.b
A.wm(a,q.a,o.d2(p.a,p.b),p.c)}o=o.c
return A.xz(a.az(),a,new A.aB(o,A.h(o).i("aB<2>")))},
$S:13}
A.eV.prototype={}
A.c3.prototype={
j8(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.k_(e,this)
p=new A.k0(e,this)
o=J.u(a)
n=Math.max(J.uR(q.$1(o.h(a,0))),0)
m=Math.min(J.uO(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.uR(p.$1(o.h(a,1))),0)
k=Math.min(J.uO(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.jZ.prototype={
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
r=B.c.A(A.ap(n))
q=A.b([],t.u)
p.toString
s=J.t(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.ap(m))}s=this.a
o.toString
l=B.c.A(A.ap(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.c3(r,q,s[l])},
$S:177}
A.k_.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:15}
A.k0.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:15}
A.h7.prototype={
gjc(){return""+this.c+":"+this.d},
gce(){var s=B.m.h(0,this.f)
s.toString
return s},
gjj(){var s=this.f,r=B.m.h(0,s)
r.toString
if(r!=="comboBox"){s=B.m.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gcc(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.ga_(),q.e],t.a),t.S)
q.r!==$&&A.aw()
q.r=r
p=r}return p},
ge2(){return(this.gcc()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gfK(){var s=B.m.h(0,this.f)
s.toString
return s==="text"&&(this.gcc()&4096)!==0},
ge1(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.ga_(),this.e],t.a),t.S)!==0},
gb1(){var s,r=this,q=r.w
if(q===$){s=A.e8(r.a.a,new A.mt(r))
r.w!==$&&A.aw()
r.w=s
q=s}return q},
gjF(){var s=this.f,r=B.m.h(0,s)
r.toString
if(r!=="checkBox"){s=B.m.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.e8(this.a.a,new A.mv(this)):""},
ge5(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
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
if(k===0){k=r.e=q.cV(m)
if(k===0)A.q(B.Y)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.e8(q,new A.mu(i,l)));++l}j=s}else j=B.f
i.x!==$&&A.aw()
h=i.x=j}return h},
gd_(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.ge5(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cV(n)
if(k===0)A.q(B.Y)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.m.h(0,s)
r.toString
if(r!=="checkBox"){s=B.m.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.e8(o,new A.mw(j))},
gj3(){return A.am(this.a.a,4,new A.ms(this),t.jX)},
hY(a){return!J.E(A.e9(this.a.a,a,new A.mn(this),t.S),0)},
geT(){return A.e9(this.a.a,"MaxLen",new A.mp(this),t.I)},
ic(){var s,r,q,p=this
if(p.ge2()||(p.gcc()&8388608)!==0)return null
p.dO(B.h.a6("i",5000))
s=p.a
r=s.a
q=A.e8(r,new A.mq(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.ga_()],t.a),t.S)
return q>0&&q<5000?q:null},
dt(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.ga_(),this.e],t.a),t.S)===0)throw A.f(A.bA(B.d7,null,this.gb1(),B.f,null,null))},
dO(a){var s,r,q=this
q.dt()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.ga_(),q.b],t.a),t.S)
A.tK(r,a,new A.mr(q),t.o)},
ip(a){var s,r,q,p,o=this
if(o.ge1()===a)return
o.dt()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.ga_(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.ga_()],q),p)
if(o.ge1()===a)return
s=o.gce()==="radioButton"&&!a?B.d9:B.bb
throw A.f(A.bA(s,null,o.gb1(),B.f,null,null))},
hs(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.ge5(),h=B.a.af(i,a)
if(h<0){i=B.m.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gcc()&262144)===0)throw A.f(A.eS('"'+a+'" is not one of the choices of "'+k.gb1()+'".'))
return k.f5(a)}k.dt()
if((k.gcc()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cV(n)
if(l===0)A.q(B.Y)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.ga_(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.ga_()],r),q)
if(k.gd_()!==a)throw A.f(A.bA(B.bb,null,k.gb1(),B.f,null,null))},
f5(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.ae("[\u2018\u2019\u201a\u2032]",!0,!1,!1)
l=A.bj(a,l,"'")
s=A.ae("[\u201c\u201d\u201e\u2033]",!0,!1,!1)
l=A.bj(l,s,'"')
s=A.ae("[\u2010-\u2015\u2212]",!0,!1,!1)
l=A.bj(l,s,"-")
s=A.ae("[\xa0\u2000-\u200a\u202f]",!0,!1,!1)
l=A.bj(l,s," ")
s=A.ae("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]",!0,!1,!1)
l=A.bj(l,s,"")
l=A.bj(l,"\u2026","...")
s=A.ae(m,!0,!1,!1)
r=o.gfK()?"\r":" "
q=A.bj(l,s,r)
if(o.gd_()===q)return
if(!o.hq(q)){l=o.gjj()?B.db:B.bc
throw A.f(A.bA(l,n,o.gb1(),B.f,n,n))}p=o.geT()
if(p!=null&&new A.cV(q).gk(0)>p)throw A.f(A.bA(B.dc,n,o.gb1(),B.f,p,n))
o.dO(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.ga_()],t.a),t.S)
l=o.gd_()
s=A.ae(m,!0,!1,!1)
l=A.bj(l,s,"\n")
s=A.ae(m,!0,!1,!1)
if(l!==A.bj(q,s,"\n"))throw A.f(A.bA(B.dd,n,o.gb1(),B.f,n,n))},
hq(a){var s,r,q,p=new A.mm()
if(new A.cV(a).J(0,new A.mh(p)))return!1
s=t.mO
r=s.i("O<e.E>")
q=A.b0(new A.O(new A.cV(a),s.i("k(e.E)").a(new A.mi(p)),r),r.i("e.E"))
if(q.a===0)return!0
p=new A.mk(this)
return q.Z(0,new A.mj(p.$1(" "),p))}}
A.mt.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.ga_(),s.e,a,b],t.a),t.S)},
$S:10}
A.mv.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.ga_(),s.e,a,b],t.a),t.S)},
$S:10}
A.mu.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.ga_(),s.e,this.b,a,b],t.a),t.S)},
$S:10}
A.mw.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.ga_(),s.e,a,b],t.a),t.S)},
$S:10}
A.ms.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.ga_(),r.e,a],t.a),t.S)===0)return null
s=B.a.gd3(A.bC(p,a,1))
return s>0?s:null},
$S:192}
A.mn.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.mp.prototype={
$1(a){var s=this.a
return A.am(s.a.a,4,new A.mo(s,a),t.I)},
$S:44}
A.mo.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.A(B.a.gd3(A.bC(q,a,1)))
return s>0?s:null},
$S:44}
A.mq.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.ga_(),s.b,a,b],t.a),t.S)},
$S:10}
A.mr.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.ga_(),s.b,a],t.a),t.n)},
$S:2}
A.mm.prototype={
$1(a){return a<127},
$S:0}
A.mh.prototype={
$1(a){var s
A.m(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.mi.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.mk.prototype={
$1(a){var s,r=this.a
r.dO(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.ga_()],t.a),t.S)
return A.x0(s,new A.ml(r))},
$S:78}
A.ml.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.ga_(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.mj.prototype={
$1(a){return!A.xw(this.a,this.b.$1(A.c1(A.m(a))))},
$S:0}
A.q9.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.rd(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.ga_()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.ga_()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.ga_()],s),r)}},
$S:2}
A.rU.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.ke),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cP(r))continue
A.uh(a,r,new A.rS(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.E(o[s].h(0,"page"),r))break A
A.uh(a,r,new A.rT(p,a,r,o))}++r}return o},
$S:47}
A.rS.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.u4(s.b,a,q,new A.rR(s.d,q,r,A.aU(r,a)))},
$S:2}
A.rR.prototype={
$1(a){var s,r,q,p=this,o=a.gb1(),n=a.f,m=B.m.h(0,n)
m.toString
s=A.ui(p.c,a.e,p.d)
r=a.gd_()
q=B.m.h(0,n)
q.toString
if(q!=="checkBox"){n=B.m.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.ge1()
B.a.p(p.a,A.ai(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.gjF(),"options",a.ge5(),"isReadOnly",a.ge2(),"isMultiline",a.gfK(),"fontSize",a.gj3()],t.N,t.X))},
$S:27}
A.rT.prototype={
$1(a){var s=this
A.u4(s.b,a,s.c,new A.rQ(s.a,s.d))},
$S:2}
A.rQ.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.m.h(0,a.f)
s.toString
if(s==="text"){s=a.geT()
if(s==null)s=a.hY("T")?null:a.ic()}else s=null
r.m(0,"maxLength",s)
return s},
$S:27}
A.qM.prototype={
$1(a){return isFinite(A.a3(a))},
$S:11}
A.qP.prototype={
$1$1(a,b){var s=this
b.i("0(X)").a(a)
return A.aj(A.ay(s.a,s.b),new A.qQ(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:99}
A.qQ.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.bU)
s=this.a
if(s.length!==0)A.A4(a,s)
a.dY()
s=this.b
new A.aa(s,A.h(s).i("aa<1>")).a2(0,a.giL())
return this.c.$1(a)},
$S(){return this.d.i("0(X)")}}
A.qS.prototype={
$2(a,b){var s,r,q,p,o=A.x(t.S,t.fu)
for(s=J.t(t.Y.a(b)),r=this.a;s.l();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.zm(a,q,p))}return o},
$S:112}
A.qV.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.qX(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.v(s.d.length===0?p:A.xv(p,new A.qY(r),!1),o)},
$S:119}
A.qX.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gM(p)){s=q.c
s=new A.aa(s,A.h(s).i("aa<1>"))}else s=p
r=q.a.$2(a,s)
A.zN(a,q.c,p)
a.dY()
return new A.v(a.az(),r)},
$S:120}
A.qY.prototype={
$0(){return this.a.$1$1(new A.qW(),t.p)},
$S:23}
A.qW.prototype={
$1(a){return a.az()},
$S:13}
A.qT.prototype={
$2(a,b){t.Y.a(b)
return A.aj(A.ay(this.a,new A.bs(a,this.b.b)),new A.qU(this.c,b),t.e5)},
$S:121}
A.qU.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:46}
A.qR.prototype={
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
if(A.xa(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.fH(r,q)
s=q}else s=!0
return s},
$S:0}
A.qN.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:46}
A.qO.prototype={
$2(a,b){var s,r
A.m(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.fH(s,r))throw A.f(A.bA(B.de,null,null,B.f,null,a+1))},
$S:138}
A.aN.prototype={
hg(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.a0(b,new A.lp(a),t.r),f=A.hd(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.w)(c),++p){for(o=A.ue(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.a.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.w)(c),++p)for(s=A.ue(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.w)(s),++l){q=s[l]
B.e.aD(f,q.a,q.b,0)}s=A.uw(f)
this.b!==$&&A.dQ()
this.b=s},
fH(a,b){t.jK.a(a)
return A.cM(a.length,t.S).J(0,new A.lq(this,a,b))}}
A.lp.prototype={
$1(a){return A.aU(this.a.a,a)},
$S:25}
A.lq.prototype={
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
A.mA.prototype={
$2(a,b){var s,r,q,p,o,n
A.m(a)
t.jK.a(b)
for(p=J.t(b),o=this.a,n=this.b;p.l();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.xk(n,r))}A.zP(n,a,b,o,this.c.u(0,a))},
$S:143}
A.mV.prototype={
$1(a){var s=this
A.u4(s.a,a,s.b,new A.mU(s.c,s.d,s.e))},
$S:2}
A.mU.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.ge2())A.q(A.bA(B.d8,null,a.gb1(),B.f,null,null))
q=r.b
p=r.c
r=a.f
o=B.m.h(0,r)
o.toString
if(o!=="checkBox"){o=B.m.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.q(A.eS('"'+a.gb1()+'" can only be ticked or not.'))
a.ip(p)}else{if(q==null)A.q(A.eS('"'+a.gb1()+'" needs text.'))
o=B.m.h(0,r)
o.toString
if(o!=="comboBox"){r=B.m.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.hs(q)
else a.f5(q)}}catch(n){r=A.aF(n)
if(r instanceof A.Q){s=r
if(s.a!==B.bc)throw A.f(s.fq(A.b([a.gjc()],t.s)))
this.c.m(0,l,s)}else throw n}m.ag(0,l)},
$S:27}
A.mD.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.aU(a,a1)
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
e=a0.bB(f,i,h,g)
if(!o||A.wa(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.x8(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.oO(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.q(B.E)},
$S:4}
A.nE.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.aU(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.a7(s),q=r.gq(s);q.l();){p=q.gn()
for(o=A.wa(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.w)(o),++m){l=o[m]
k=l.b
if(p.j8(k))a3.push(new A.v(l.a,k))}}if(a3.length===0)return B.T
j=A.um(a0,a4,0,!0)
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
a1.j("FPDFPage_InsertObject",A.b([a4,A.oO(a1,o,a2.bB(d,g,f,e))],q),p)}c=A.um(a0,a4,0,!0)
a0=A.a_(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.w)(a3),++m){s=a3[m]
b=A.ue(a2,s.b,-1)
if(b.length!==0&&B.a.Z(b,new A.nD(j,c)))a0.p(0,s.a)}return a0},
$S:145}
A.nD.prototype={
$1(a){return A.AX(this.a,this.b,t.m.a(a))},
$S:41}
A.pn.prototype={
$1(a){return B.c.A(B.c.Y(a,0,600))},
$S:29}
A.hA.prototype={}
A.tf.prototype={
$1(a){return!this.a.u(0,A.m(a))},
$S:0}
A.th.prototype={
$1(a){A.m(a)
return this.a.bw(this.b).u(0,A.cB(this.c.h(0,a)))},
$S:0}
A.te.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.y))return b
this.a.m(0,a.a,b)
return a},
$S:156}
A.ti.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.b0(A.oQ(this.a,a),t.S),r.C(0,b),r=A.aE(r,r.r,A.h(r).c),q=r.$ti.c;r.l();){p=r.d
s.push(new A.y(p==null?q.a(p):p))}return s},
$S:157}
A.tg.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.oC.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return J.E((t.G.b(s)?s:B.A).h(0,"Type"),"/OCG")},
$S:0}
A.Q.prototype={
fq(a){var s=this
return new A.Q(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
B(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.N(r==null?"":r)}}
A.bs.prototype={}
A.X.prototype={
ga_(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.cC(512)
r=n.am(s,4)
r.$flags&2&&A.l(r)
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
dY(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.ag(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
ca(a){A.m(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.f(A.eS("There is no page "+(a+1)+"."))},
a0(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.E(s,0))throw A.f(A.bA(B.dH,null,null,B.f,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.m(s)],q),t.n)}},
cP(a){return A.am(this.a,8,new A.jH(this,a),t.y)},
iK(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bV(a){var s,r,q=this.a,p=this.b,o=q.ed(p,a)
if(o==null)throw A.f(B.I)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.Az(o))throw A.f(B.bC)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.hr(o)
return o},
az(){return this.bV(!1)},
hr(a){var s,r=this,q=null
try{q=A.aj(A.ay(r.a,new A.bs(a,r.d)),new A.jG(r),t.I)}catch(s){if(!(A.aF(s) instanceof A.Q))throw s}if(J.E(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.f(B.bZ)},
bu(){var s,r,q,p,o=this
o.dY()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.jF.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.jH.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.jG.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:48}
A.rV.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.f(B.bT)
s=A.bC(k,a,4)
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
return new A.bO(m,n,o,p,B.b.ah(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:25}
A.rl.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.rm(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.b.Y(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.wU(a0),b=l.$1(16),a=A.iG(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.iG(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.Bk(r,q)}else r=!1
q=A.Cn(a0)
p=this.b.a
p=A.AM(p)||A.Aw(p)
return A.ai(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:49}
A.rm.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.b6.prototype={
gfI(){return A.cM(this.b*this.c,t.S).Z(0,new A.jP(this))}}
A.jP.prototype={
$1(a){var s=this.a.a,r=A.m(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.rj.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.am(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.ba()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.O()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.d6(k,r,q[p])
p=i
if(typeof p!=="number")return p.O()
q=h.c
r=i
if(typeof r!=="number")return r.O();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.d6(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.O()
J.d6(k,r+2,B.e.h(h.c,i))
r=i
if(typeof r!=="number")return r.O()
q=h.c
p=i
if(typeof p!=="number")return p.O()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.d6(k,r+3,q[p])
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
if(J.E(s,0))throw A.f(B.bO)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.m(s)],q),p)===0)throw A.f(B.X)}finally{m.j("FPDFBitmap_Destroy",A.b([A.m(s)],q),t.n)}},
$S:4}
A.rk.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.rF.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.a0(0,new A.rE(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.f(B.X)
return s},
$S:48}
A.rE.prototype={
$1(a){A.x9(this.a,a,this.b,B.b_)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.q(B.E)},
$S:4}
A.oP.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.ri.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.qg.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bC(s,a,4)},
$S:12}
A.re.prototype={
$1(a){return A.iM(this.a,this.b,A.m(a))},
$S:0}
A.r5.prototype={
$1(a){return A.rd(this.a,a)},
$S:0}
A.r6.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.jO(m,A.b([l],t.t),new A.r1(m,a,k),j)
q=n.d
p=t.P
a.a0(0,new A.r2(m,q),p)
s=a.a0(0,new A.r3(m),t.r)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.E(r,0))throw A.f(B.aP)
try{k.a0(l,new A.r4(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],o),t.n)}},
$S:50}
A.r1.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.r2.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.ud(n,a,new A.r0(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.q(B.E)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.f(B.aP)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:4}
A.r0.prototype={
$1(a){var s=this.a
return s==null?!A.iM(this.b,this.c,a):!s.u(0,a)},
$S:0}
A.r3.prototype={
$1(a){return A.aU(this.a,a)},
$S:25}
A.r4.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.ud(n,a,new A.qZ(n,a))
else A.wp(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.i2(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.r_(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.m(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.q(B.E)},
$S:4}
A.qZ.prototype={
$1(a){return A.iM(this.a,this.b,a)},
$S:0}
A.r_.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.qu.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.aU(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.ga_()],d),c)
s=A.b([],t.lU)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.iM(g,a,p)){n=q==null?null:q.u(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.ui(g,m,f)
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
n=new A.qv(Math.min(4,4000/Math.max(A.aT(j),A.aT(i))))
k=n.$1(j)
if(typeof k!=="number")return k.ba()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.ba()
k=k<1}else k=!0
if(k)continue
h=A.ul(g,n.$1(j),n.$1(i),new A.qs(o,n,f,g,e,a),!1)
if(!h.gfI())B.a.p(s,new A.v(h,f.bB(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.ga_()],d),c)
return s},
$S:189}
A.qv.prototype={
$1(a){return B.c.au(a*this.a)},
$S:29}
A.qs.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gby()),o=r.$1(q.gbi())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.ga_(),a,s.f,J.ev(r.$1(q.b)),J.ev(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.qt.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.ud(j,a,new A.qr(j,a))
else A.wp(j,a,k)
for(k=J.t(l.c),q=t.a,p=t.n,o=l.d;k.l();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.xk(o,m)
try{A.x8(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.m(r)],q),p)}}},
$S:4}
A.qr.prototype={
$1(a){return A.iM(this.a,this.b,a)},
$S:0}
A.qJ.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.q(B.E)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.q(B.E)},
$S:4}
A.t4.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.qB.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(h.a){r=h.c
B.e.aD(h.b.am(a,r),0,r,255)}r=h.b
q=h.d
p=h.e
o=t.a
s=r.j("FPDFBitmap_CreateEx",A.b([q,p,4,a,q*4],o),t.S)
if(J.E(s,0))throw A.f(B.am)
try{h.f.$1(s)}finally{r.j("FPDFBitmap_Destroy",A.b([A.m(s)],o),t.n)}o=h.c
n=new Uint8Array(A.P(r.am(a,o)))
for(r=n.length,m=n.$flags|0,l=0;l<o;l+=4){if(!(l<r))return A.a(n,l)
k=n[l]
j=l+2
if(!(j<r))return A.a(n,j)
i=n[j]
m&2&&A.l(n)
n[l]=i
n[j]=k}return new A.b6(n,q,p)},
$S:21}
A.ro.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.qD.prototype={
$1(a){return A.um(this.a,a,this.b,this.c)},
$S:51}
A.qC.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.ga_()],n),m)
q.j("FPDF_FFLDraw",A.b([r.ga_(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.ga_()],n),m)}},
$S:2}
A.qE.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.e.aD(p.am(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.E(s,0))throw A.f(B.am)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.m(s)],r),t.n)}return new Uint8Array(A.P(p.am(a,q)))},
$S:51}
A.qy.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.an)
s=this.a
s.a2(0,new A.qx(a,s,this.b))
return a.az()},
$S:13}
A.qx.prototype={
$2(a,b){var s
A.m(a)
t.H.a(b)
s=this.a
s.ca(a)
if(this.b.a>1&&!s.cP(a))return
s.a0(a,new A.qw(this.c,a,b),t.o)},
$S:52}
A.qw.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.aU(c,a5),a0=J.u(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.q(A.M(d))
r=Math.max(A.aT(s),0)
q=Math.max(A.aT(a2),0)
if(typeof s!=="number")return s.O()
if(typeof a3!=="number")return A.B(a3)
p=Math.min(s+a3,a.gby())
if(typeof a2!=="number")return a2.O()
if(typeof a4!=="number")return A.B(a4)
o=Math.min(a2+a4,a.gbi())
a0=p-r
if(!(a0>=3&&o-q>=3))A.q(A.bA(B.dx,e,e,B.f,e,this.b+1))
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
A.fi.prototype={}
A.qL.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="FPDF_GetPageCount",a0={},a1=a5.a,a2=a5.b,a3=t.a,a4=t.S
if(a1.j("FPDF_GetFormType",A.b([a2],a3),a4)===2)throw A.f(B.an)
a0.a=a0.b=null
q=A.xs(a5,b.a)
p=a0.b=q.a
a0.a=q.b
A.r9()
o=a1.j("FPDF_GetSecurityHandlerRevision",A.b([a2],a3),a4)>=0
s=o?A.bD(a5.az()):p
for(n=b.b,m=n.length,l=b.c,k=b.d,j=b.e,i=t.db,h=0;h<n.length;n.length===m||(0,A.w)(n),++h){g=n[h]
f=g.a
if(f<0||f>=a1.j(a,A.b([a2],a3),a4))A.q(A.eS("There is no page "+(f+1)+"."))
if(a0.a.length!==a1.j(a,A.b([a2],a3),a4))throw A.f(A.cA("The pages are not in order."))
e=a0.b
d=a0.a
if(!(f>=0&&f<d.length))return A.a(d,f)
l.m(0,f,a5.a0(f,new A.qK(a0,k,g,A.Bq(e,d[f]),f,a5,s,j),i))}try{a1=a0.b
A.CS(j.c,j.b,s,a0.a,a1)}catch(c){a1=A.aF(c)
if(a1 instanceof A.ao){r=a1
throw A.f(A.cA(r.a))}else throw c}return new A.v(s,o)},
$S:76}
A.qK.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=new A.fi(n,A.Db(q,a,A.hg(q,a),p.b,o),p.c)
p=r.a
s=p.b
p=p.a
if(!(n>=0&&n<p.length))return A.a(p,n)
A.A5(r.f,a,o,s,r.r,p[n],m,r.w)
return A.Al(q,a,m)},
$S:77}
A.lr.prototype={
b_(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.jJ(B.U,r<32768?r+64:p)
B.eC.iX(A.jl(c,B.G,p,p),q,p,!1,15)
B.a.p(s,new A.fJ(q.bU(),b))
return new A.y(-s.length)}}
A.mX.prototype={
$1(a){A.m(a)
return a<0||a>=this.a.length},
$S:0}
A.n2.prototype={
$1(a){var s=A.x(t.N,t.X),r=this.b.h(0,a)
if(r instanceof A.y)r=this.a.h(0,r.a)
if(t.G.b(r))s.C(0,r)
return s},
$S:53}
A.mY.prototype={
$1(a){return B.c.aE(A.a3(a),4)},
$S:20}
A.mZ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.ms.a(a)
s=g.a
r=g.c
do q="NewText"+s.a++
while(r.v(q))
s=t.N
p=A.x(s,t.a4)
for(o=a.c,n=A.b0(o,s),n=A.aE(n,n.r,A.h(n).c),m=g.d,l=t.X,k=n.$ti.c;n.l();){j=n.d
if(j==null)j=k.a(j)
p.m(0,j,m.b_(0,A.x(s,l),B.p.ae(j)))}g.b.a=!0
n=A.bM(a.a,s,l)
k=A.x(s,t.ls)
for(o=A.a1(o,0,s),j=J.t(o.a),i=o.b,o=new A.A(j,i,A.h(o).i("A<1>"));o.l();){h=o.c
h=h>=0?new A.v(i+h,j.gn()):A.q(A.J())
k.m(0,"u"+(h.a+1),p.h(0,h.b))}n.m(0,"CharProcs",k)
n.m(0,"ToUnicode",m.b_(0,A.x(s,l),a.b))
r.m(0,q,n)
return q},
$S:80}
A.n_.prototype={
$0(){var s=this
return A.CW(s.a,s.b,s.c.b,s.d)},
$S:81}
A.oR.prototype={
$1(a){var s,r
A.m(a)
s=this.a.a
r=s.gb5()
if(!(a>=0&&a<r.length))return A.a(r,a)
return A.xc(s,r[a])},
$S:0}
A.oK.prototype={
$1(a){var s
A.m(a)
s=this.a.a.gb5()
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:82}
A.oL.prototype={
$1(a){t.a7.a(a)
return a.a==="BDC"&&a.b.length>1},
$S:83}
A.oM.prototype={
$1(a){var s
if(a.a==="BDC"){s=A.jp(a.b,t.w)
s=(s==null?null:s.a)===B.K}else s=!1
if(s){s=B.a.gI(a.b)
s=B.h.aB(B.k.ad(A.a2(this.a.a.a,s.b,s.c)),1)}else s=null
return s},
$S:84}
A.mC.prototype={
$1(a){var s=this.a
return A.ai(["Type","/XObject","Subtype","/Image","Width",""+s.b,"Height",""+s.a,"BitsPerComponent","8","ColorSpace",a],t.N,t.X)},
$S:53}
A.mB.prototype={
$1(a){return A.m(a)<255},
$S:0}
A.qd.prototype={
$1(a){return A.m(a)!==this.a.a},
$S:0}
A.qe.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:85}
A.qc.prototype={
$1(a){return this.a.v(B.h.aB(A.aq(a),1))},
$S:31}
A.oI.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.a0(0,new A.oH(s,o),t.P)
m=A.bD(a.az())
o=m.h(0,B.a.gD(A.xl(m)))
o.toString
r=t.f
o=r.a(o).h(0,"Annots")
q=o instanceof A.y?m.h(0,o.a):o
q.toString
o=t.j
o.a(q)
n=this.c.b
l=A.h(n).i("aa<1>")
k=A.b0(new A.aa(n,l),l.i("e.E"))
l=A.b([],t.gY)
for(q=J.t(q),n=m.b,j=m.a;q.l();){i=q.gn()
if(i instanceof A.y){h=i.a
if(n.v(h)){h=n.h(0,h)
h.toString
h=new A.a5(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.y){h=g.a
if(n.v(h)){h=n.h(0,h)
h.toString
h=new A.a5(j,h)
h.t()
h.t()
h.t()
h=h.V()
g=h}else g=b}f=b
h=!1
if(r.b(g)){e=g.h(0,"N")
if(e==null)d=g.v("N")
else d=!0
if(d)if(e instanceof A.y){f=e.a
h=!k.u(0,f)}}if(h){if(n.v(f)){h=n.h(0,f)
h.toString
h=new A.a5(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.y){h=c.a
if(n.v(h)){h=n.h(0,h)
h.toString
h=new A.a5(j,h)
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
l.push(new A.ek(h,d,f))}}if(l.length!==s.length)throw A.f(B.I)
return l},
$S:87}
A.oH.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.w)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.E(r,0))throw A.f(B.I)
try{if(!J.E(A.ch(n,J.bJ(B.C.gK(new Float32Array(A.P(A.b([0,1,1,0],k))))),new A.oF(n,r),j),0)){h=A.r(new A.az(A.zS(s.a)),j)
h.push(0)
g=!J.E(A.ch(n,J.bJ(B.u.gK(new Uint16Array(A.P(h)))),new A.oG(n,r),j),0)}else g=!1
q=g
if(!q)throw A.f(B.I)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.m(r)],m),l)}}},
$S:4}
A.oF.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.oG.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.ni.prototype={
$1(a){this.a.a2(0,new A.nh(a,this.b))},
$S:37}
A.nh.prototype={
$2(a,b){this.a.a0(A.m(a),new A.ng(this.b,t.db.a(b)),t.P)},
$S:88}
A.ng.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a,j=t.a,i=t.S,h=k.j("FPDFPage_CountObjects",A.b([a],j),i),g=this.b,f=J.u(g)
if(h!==f.gk(g))throw A.f(A.cA(""+h+" objects instead of "+f.gk(g)))
for(g=A.a1(g,0,t.nR),f=J.t(g.a),s=g.b,g=new A.A(f,s,A.h(g).i("A<1>"));g.l();){r=g.c
r=r>=0?new A.v(s+r,f.gn()):A.q(A.J())
q=r.a
p=r.b
r=k.j("FPDFPage_GetObject",A.b([a,q],j),i)
o=k.j("FPDFPageObj_GetType",A.b([r],j),i)
r=A.bH(k,r)
if(o===p.b){n=p.a
A:{if(n==null){o=!0
break A}m={}
m.a=null
m.a=n
o=A.cM(4,i).Z(0,new A.nf(m,new A.cZ(r,o)))
break A}l=o}else l=!1
if(!l)throw A.f(A.cA("Object "+q+" is at "+A.N(r)+" and not "+A.N(p.a)))}},
$S:4}
A.nf.prototype={
$1(a){A.m(a)
return Math.abs(J.Z(this.b.a,a)-J.Z(this.a.a,a))<0.2},
$S:0}
A.qI.prototype={
$1(a){var s=this,r=s.a
a.ca(r)
return a.a0(r,new A.qG(s.b,s.c,s.d,s.e,a),t.C)},
$S:32}
A.qG.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.hg(g,a)
for(s=i.b,s=A.aE(s,s.r,A.h(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.l();){n=s.d
if(n==null)n=p.a(n)
if(n<0||n>=f.length)throw A.f(B.aS)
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
s=new A.qH(i.d)
return A.ul(g,Math.max(1,A.aT(s.$1(k))),Math.max(1,A.aT(s.$1(j))),new A.qF(h,s,m,g,a,i.e),!0)},
$S:21}
A.qH.prototype={
$1(a){return B.c.au(a*this.a)},
$S:29}
A.qF.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gby()),j=m.$1(l.gbi())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.ev(m.$1(r.b)),J.ev(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.ga_()],q),p)
l.j("FPDF_FFLDraw",A.b([o.ga_(),a,s,J.ev(m.$1(r.b)),J.ev(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.ga_()],q),p)}},
$S:2}
A.bO.prototype={
bl(a,b){var s,r=this
switch(B.b.ah(r.e,4)){case 0:s=new A.v(r.a+a,r.d-b)
break
case 1:s=new A.v(r.a+b,r.b+a)
break
case 2:s=new A.v(r.c-a,r.b+b)
break
default:s=new A.v(r.c-b,r.d-a)
break}return s},
aP(a,b){var s,r=this
switch(B.b.ah(r.e,4)){case 0:s=new A.v(a-r.a,r.d-b)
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
A.qh.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.cg:A.bC(s,a,4)},
$S:12}
A.rD.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.cC:A.bC(s,a,6)},
$S:12}
A.r8.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.a.gd3(A.bC(s,a,1))},
$S:35}
A.pY.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
r=A.bH(this.a,s[a])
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
if(typeof m!=="number")return m.O()
if(typeof o!=="number")return A.B(o)
if(typeof p!=="number")return p.O()
if(typeof n!=="number")return A.B(n)
return B.a.J(this.c,new A.pX((m+o)/2,(p+n)/2))},
$S:0}
A.pX.prototype={
$1(a){var s,r,q
t.H.a(a)
s=this.a
r=J.u(a)
q=!1
if(s>=r.h(a,0))if(s<=r.h(a,2)){s=this.b
s=s>=r.h(a,1)&&s<=r.h(a,3)}else s=q
else s=q
return s},
$S:16}
A.no.prototype={
$1(a){var s
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return this.a.j("FPDFPageObj_GetType",A.b([s[a]],t.a),t.S)===1},
$S:0}
A.nr.prototype={
$1(a){var s,r,q,p,o,n,m
t.mI.a(a)
s=A.b([],t.D)
r=this.a
if(r==null)r=B.a5
q=r.length
p=t.B
o=0
for(;o<r.length;r.length===q||(0,A.w)(r),++o){n=r[o].a
m=J.a7(n)
if(m.J(n,a)){m=A.r(m.bn(n,a),p)
s.push(new A.b7(m))}}return s},
$S:74}
A.np.prototype={
$1(a){return!this.a.u(0,t.B.a(a).a)},
$S:7}
A.nq.prototype={
$1(a){return this.a.u(0,t.B.a(a).a)},
$S:7}
A.t5.prototype={
$2(a,b){A.m(a)
t.ov.a(b)
if(!this.a.u(0,a)&&!A.AL(this.b,a))B.a.p(this.c,b)},
$S:94}
A.rp.prototype={
$1(a){var s,r
A.m(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.oa.prototype={
$1(a){var s,r,q
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1)return!1
r=A.dN(this.b,A.bH(s,a))
if(r!=null){s=r.length
if(2>=s)return A.a(r,2)
q=r[2]
if(3>=s)return A.a(r,3)
q=q*r[3]>this.c*0.8
s=q}else s=!1
return s},
$S:0}
A.rZ.prototype={
$1(a){var s,r,q={},p=this.a
a.ca(p)
q.a=null
try{s=q.a=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.Ai(a,this.b,p)}catch(r){if(A.aF(r) instanceof A.c4)return B.S
else throw r}if(s!=null&&s.b.length>2e4)return B.S
return a.a0(p,new A.rY(q,this.c),t.G)},
$S:49}
A.rY.prototype={
$1(b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="FPDFPageObj_GetType",a5="leavesWords",a6=this.b,a7=A.aU(a6,b1),a8=A.hg(a6,b1),a9=this.a,b0=a9.a
if(b0==null||!A.us(a6,b0,a8)){s=B.a.J(a8,new A.rW(a6,a7))
a9=A.bM(B.S,t.N,t.X)
a9.m(0,"isScan",!s&&A.wo(a6,a7,a8))
return a9}r=A.u9(a6,b1,a7)
b0=r==null
q=b0?null:A.B8(a6,b1,a7,a8,a9.a,r)
if(b0||q==null)return B.S
p=A.C1(a6,a7,a8,a9.a)
o=A.vR(A.An(a6,a7,a8,r),B.a5)
a9=t.S
b0=A.a_(a9)
for(n=A.h(p).i("ax<2>"),m=new A.ax(p,p.r,p.e,n),l=t.L;m.l();){k=m.d.h(0,"ids")
k.toString
b0.C(0,l.a(k))}m=A.b([],t.ic)
for(k=A.a1(a8,0,a9),j=J.t(k.a),i=k.b,k=new A.A(j,i,A.h(k).i("A<1>")),h=t.a,g=t.N,f=t.K;k.l();){e=k.c
e=e>=0?new A.v(i+e,j.gn()):A.q(A.J())
d=e.a
c=e.b
if(a6.j(a4,A.b([c],h),a9)!==1&&!b0.u(0,d)){b=A.dN(a7,A.bH(a6,c))
if(b!=null){e=b.length
if(2>=e)return A.a(b,2)
a=b[2]
if(3>=e)return A.a(b,3)
if(Math.min(a,b[3])>=3)m.push(A.ai(["id",d,"box",b,"leavesWords",o.ja(b)],g,f))}}}if(q.length+p.a+m.length>5000)return B.S
b0=A.b([],t.eU)
for(k=q.length,a0=0;a0<q.length;q.length===k||(0,A.w)(q),++a0)b0.push(q[a0].jG())
if(B.a.u(b0,null))return B.S
k=A.b([],t.ke)
for(j=A.a1(q,0,t.pk),i=J.t(j.a),f=j.b,j=new A.A(i,f,A.h(j).i("A<1>")),e=t.X;j.l();){a=j.c
a=a>=0?new A.v(f+a,i.gn()):A.q(A.J())
a1=a.a
a2=A.x(g,e)
if(!(a1>=0&&a1<b0.length))return A.a(b0,a1)
a3=b0[a1]
if(a3!=null)a2.C(0,a3)
a2.m(0,a5,o.fG(a.b))
k.push(a2)}for(b0=new A.ax(p,p.r,p.e,n),n=t.v;b0.l();){j=b0.d
i=A.e4(g,e)
i.C(0,j)
f=A.b([],n)
j=j.h(0,"ids")
j.toString
j=J.t(l.a(j))
while(j.l()){a=j.gn()
if(a>>>0!==a||a>=a8.length)return A.a(a8,a)
if(a6.j(a4,A.b([a8[a]],h),a9)===1){if(a>>>0!==a||a>=a8.length)return A.a(a8,a)
a2=a8[a]
f.push(A.iH(a6,a7,a,a2,r.h(0,a2),!0))}}i.m(0,a5,o.fG(new A.b7(f)))
k.push(i)}return A.ai(["canEdit",!0,"isScan",B.a.bH(k,0,new A.rX(),t.i)<a7.gby()*a7.gbi()*0.01&&A.wo(a6,a7,a8),"lines",k,"pictures",m],g,e)},
$S:95}
A.rW.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1){r=this.b
s=A.iI(s,r,a)===B.ah&&A.dN(r,A.bH(s,a))!=null}else s=!1
return s},
$S:0}
A.rX.prototype={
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
if(typeof p!=="number")return p.a6()
if(typeof o!=="number")return A.B(o)
return a+p*o},
$S:96}
A.pp.prototype={
$5$isLine(a,b,c,d,e){var s=this.a,r=s.aP(a,b),q=s.aP(c,d)
B.a.p(this.b,new A.fY([e,r.a,q.a,r.b,q.b]))},
$S:194}
A.pq.prototype={
$1(a){var s=this.a,r=a+4
return s.j("FPDFPath_GetDrawMode",A.b([this.b,a,r],t.a),t.S)!==0&&B.e.J(s.am(r,4),new A.po())},
$S:0}
A.po.prototype={
$1(a){return A.m(a)!==0},
$S:0}
A.pr.prototype={
$1(a){var s=this.a
return s.j("FPDFPathSegment_GetPoint",A.b([this.b,a,a+4],t.a),t.S)===0?B.cf:A.bC(s,a,2)},
$S:12}
A.o_.prototype={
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
A.oU.prototype={
$1(a){return J.Z(t.H.a(a),0)},
$S:8}
A.oV.prototype={
$1(a){return J.Z(t.H.a(a),1)},
$S:8}
A.oW.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,0)+s.h(a,2)},
$S:8}
A.oX.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,1)+s.h(a,3)},
$S:8}
A.h1.prototype={
b2(){return"_Sight."+this.b}}
A.nn.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a
if(l.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.uM(B.e.gK(new Uint8Array(A.P(l.am(a,16)))))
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
if(typeof o!=="number")return o.a3()
if(typeof n!=="number")return n.a3()
if(typeof q!=="number")return q.a3()
if(typeof p!=="number")return A.B(p)
return(o<<24|n<<16|q<<8|p)>>>0},
$S:1}
A.o0.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.bQ(s.am(a,r-1),0,null).toLowerCase()},
$S:34}
A.oJ.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.oD.prototype={
$1(b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=b4.b,b6=b4.c,b7=new A.oE(b5,b6,b9),b8=b4.d
A.D8(b8,b7)
for(c=t.S,b8=A.a1(b8,0,c),b=J.t(b8.a),a=b8.b,b8=new A.A(b,a,A.h(b8).i("A<1>")),a0=b4.a,a1=b4.e,a2=t.a,a3=b4.f,a4=b9+8,a5=b9+16,a6=b9+24,a7=b9+32,a8=b9+40,a9=b5.a,b0=t.eb,b1=t.k5;b8.l();){b2=b8.c
s=b2>=0?new A.v(a+b2,b.gn()):A.q(A.J())
r=null
q=null
p=s
r=p.a
q=p.b
o=b5.j("FPDFText_IsGenerated",A.b([b6,A.m(r)],a2),c)===1?0:b5.j("FPDFText_GetTextObject",A.b([b6,A.m(r)],a2),c)
if(J.E(o,0)){a0.a=a0.a||J.E(q,32)
continue}b2=b0.a(A.d0(a9.memory).buffer)
b2=new Uint8Array(b2,b9,48)
B.e.aD(b2,0,48,0)
b5.j("FPDFText_GetCharBox",A.b([b6,A.m(r),b9,a4,a5,a6],a2),c)
b5.j("FPDFText_GetCharOrigin",A.b([b6,A.m(r),a7,a8],a2),c)
n=null
m=null
l=null
k=null
j=null
i=null
b2=b0.a(A.d0(a9.memory).buffer)
b2=new Uint8Array(b2,b9,48)
h=J.uL(B.e.gK(new Uint8Array(A.P(b2))))
b2=J.a9(h)===6
if(b2){n=J.Z(h,0)
m=J.Z(h,1)
l=J.Z(h,2)
k=J.Z(h,3)
j=J.Z(h,4)
i=J.Z(h,5)}if(!b2)throw A.f(A.M("Pattern matching error"))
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
A.oE.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFText_GetCharOrigin",A.b([this.b,a,r,r+8],t.a),t.S)
return B.ad.gD(J.uL(B.e.gK(new Uint8Array(A.P(s.am(r,8))))))},
$S:35}
A.jw.prototype={}
A.t0.prototype={
$1(a){t.gi.a(a)
return a.gab(a)},
$S:100}
A.pg.prototype={
$2(a,b){var s,r,q,p=this
if(a instanceof A.y){s=p.b.h(0,a.a)
s=s==null?null:s.u(0,b)
s=s!==!0}else s=!0
if(s)return
r=p.a.a
s=p.c
q=p.d
for(;;){if(!(r>=0&&q.p(0,r)))break
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r].a}},
$S:55}
A.pf.prototype={
$2(a,b){return B.bh.u(0,A.aq(a))},
$S:101}
A.pQ.prototype={
$1(a){var s=this.a
return s.v(a)?s.h(0,a):this.b.h(0,a)},
$S:102}
A.pM.prototype={
$1(a){return a instanceof A.y?this.a.$1(a.a):a},
$S:24}
A.pR.prototype={
$1$3(a,b,c,d){var s,r
d.i("C<c,0>").a(a)
d.i("0()").a(c)
if(b instanceof A.y){s=b.a
r=a.h(0,s)
if(r==null){r=c.$0()
a.m(0,s,r)
s=r}else s=r}else s=c.$0()
return s},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:103}
A.pN.prototype={
$1(a){var s,r,q,p=this
t.G.a(a)
s=p.a
r=p.c
q=s.$1$3(p.b,a.h(0,r),new A.pO(p.d,a,r,p.e),t.dV)
return new A.fI(q.gab(q)&&s.$1$3(p.f,a.h(0,"XObject"),new A.pP(p.r,a),t.y),q)},
$S:104}
A.pO.prototype={
$0(){var s,r,q,p,o,n,m=this,l=m.c,k=m.a.$1(m.b.h(0,l)),j=A.x(t.N,t.S)
if(t.f.b(k))for(s=k.gaK(),s=s.gq(s),r=m.d;s.l();){q=s.gn()
p=q.a
o=A.xd(l,q.b)
if(o!=null){q=r.u(0,o)
n=o}else{n=null
q=!1}if(q)j.m(0,A.N(p),n)}return j},
$S:105}
A.pP.prototype={
$0(){return A.x7(this.a,this.b)},
$S:40}
A.pS.prototype={
$0(){var s,r,q,p,o=this
try{s=A.tJ(o.b,o.c,o.a.a)
q=o.d==="Font"?A.uo(s,B.T):A.xj(s,B.T)
return q}catch(p){if(A.aF(p) instanceof A.ao){r=A.b0(o.a.b.ga8(),t.N)
return r}else throw p}},
$S:106}
A.rc.prototype={
$1(a){return t.f.b(a)&&J.E(a.h(0,"Subtype"),"/Form")&&!a.v("Resources")},
$S:3}
A.ag.prototype={}
A.S.prototype={
bh(a,b){return a*this.gdd()+b*this.gdm()},
fh(a,b){return b*this.gdd()-a*this.gdm()},
gdd(){var s,r=this,q=r.z
if(q===$){s=Math.cos(r.d)
r.z!==$&&A.aw()
r.z=s
q=s}return q},
gdm(){var s,r=this,q=r.Q
if(q===$){s=Math.sin(r.d)
r.Q!==$&&A.aw()
r.Q=s
q=s}return q},
gao(){var s,r=this,q=r.as
if(q===$){s=r.fh(r.b,r.c)
r.as!==$&&A.aw()
r.as=s
q=s}return q},
gaF(){var s,r,q,p=this,o=p.at
if(o===$){s=A.iP(p.r,p.gc9())
if(s==null){r=p.b
q=p.c
s=new A.v(p.bh(r,q),p.bh(r,q))}p.at!==$&&A.aw()
o=p.at=s}return o},
gb0(){var s=this.gcv()
s=s==null?null:s.a[3]
return s==null?this.gaF().a:s},
gbj(){var s=this.gcv()
s=s==null?null:s.a[0]
return s==null?this.gaF().b:s},
gec(){var s=this.gcv()
s=s==null?null:s.a[1]
return s==null?B.cy:s},
gfS(){var s=this.gcv()
s=s==null?null:s.a[2]
return s==null?this.gaF().a:s},
gcv(){var s,r=this,q=r.ax
if(q===$){s=new A.kd(r).$0()
r.ax!==$&&A.aw()
r.ax=s
q=s}return q},
gbR(){return this.r==null&&J.hj(this.w,new A.ke())},
gbS(){var s,r=this,q=r.ay
if(q===$){s=J.bI(r.w,new A.kj())
r.ay!==$&&A.aw()
r.ay=s
q=s}return q},
gfJ(){return J.hj(this.w,new A.kf())},
gjk(){var s,r,q,p=this,o=p.ch
if(o===$){if(p.r!=null){s=p.w
r=J.u(s)
q=r.gk(s)>1&&r.J(s,new A.kg())&&r.Z(s,new A.kh(p))}else q=!1
p.ch!==$&&A.aw()
o=p.ch=q}return o},
iZ(a){var s,r,q,p=this
t.H.a(a)
s=A.b([],t.k5)
for(r=J.t(p.w);r.l();){q=r.gn()
s.push(new A.ag(q.a,q.b,q.c,q.d,a,q.f))}return A.tQ(p.d,p.r,p.x,p.a,p.e,s,p.y,p.f,p.b,p.c)},
gfL(){var s,r=this,q=r.CW
if(q===$){s=J.bI(r.w,new A.ki())
r.CW!==$&&A.aw()
r.CW=s
q=s}return q}}
A.kd.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this.a,i=J.tx(j.w,A.CI()),h=A.r(i,i.$ti.i("e.E"))
if(h.length===0||j.f<=0)return null
i=A.b([],t.fU)
for(s=h.length,r=j.gc9(),q=0;q<h.length;h.length===s||(0,A.w)(h),++q){p=A.iP(h[q].e,r)
p.toString
i.push(p)}B.a.a1(i,new A.kb())
o=B.a.gD(i).b
n=A.b([],t.u)
for(s=A.aD(i,1,null,t.aL),r=s.$ti,s=new A.au(s,s.gk(0),r.i("au<W.E>")),p=j.f,r=r.i("W.E");s.l();){m=s.d
if(m==null)m=r.a(m)
l=m.a
k=m.b
B.a.p(n,(l-o)/p)
o=Math.max(o,k)}s=A.D(h)
return new A.fV([o,n,new A.V(h,s.i("d(1)").a(new A.kc(j)),s.i("V<1,d>")).W(0,B.t),B.a.gD(i).a])},
$S:108}
A.kb.prototype={
$2(a,b){var s=t.aL
return B.c.ac(s.a(a).a,s.a(b).a)},
$S:109}
A.kc.prototype={
$1(a){t.T.a(a)
return this.a.bh(a.c,a.d)},
$S:110}
A.ke.prototype={
$1(a){var s=t.T.a(a).a
return s<=32||s===160},
$S:6}
A.kj.prototype={
$1(a){t.T.a(a)
return A.vM(a)&&!A.wu(A.nj(a.a))},
$S:6}
A.kf.prototype={
$1(a){return A.bb(t.T.a(a).a)},
$S:6}
A.kg.prototype={
$1(a){return A.bb(t.T.a(a).a)},
$S:6}
A.kh.prototype={
$1(a){var s,r
t.T.a(a)
s=this.a.w
r=J.a7(s)
return a.c===r.gD(s).c&&a.d===r.gD(s).d},
$S:6}
A.ki.prototype={
$1(a){var s=t.T.a(a).a
return s>=1920&&s<=1969},
$S:6}
A.b7.prototype={
jG(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.x(t.fz,t.S)
for(s=this.a,r=J.a7(s),q=r.gq(s);q.l();){p=q.gn()
f.fY(new A.v(p.x,p.y),new A.k3(p),new A.k4(p))}o=new A.aJ(f,f.$ti.i("aJ<1,2>")).W(0,new A.k5()).a
n=o.b
m=r.W(s,new A.k6())
l=A.D5(this)
k=l.a
if(k.length>1e4)return null
q=A.b([],t.b)
for(p=r.gq(s);p.l();){j=p.gn().r
if(j!=null)q.push(j)}if(q.length===0)return null
p=t.lg
j=t.nE
i=new A.V(q,p.a(new A.k7()),j).W(0,B.t)
h=new A.V(q,p.a(new A.k8()),j).W(0,B.t)
g=A.b([],t.t)
for(s=r.gq(s);s.l();)g.push(s.gn().a)
s=A.b([i,h,new A.V(q,p.a(new A.k9()),j).W(0,B.o)-i,new A.V(q,p.a(new A.ka()),j).W(0,B.o)-h],t.u)
r=m.c
q=!m.e&&Math.abs(m.d)<0.01
return A.ai(["ids",g,"text",k,"isRightToLeft",l.b,"box",s,"baseline",r,"isLevel",q,"size",m.f,"color",o.a,"isBold",n.b,"isItalic",n.c,"family",n.a],t.N,t.X)}}
A.k3.prototype={
$1(a){return A.m(a)+J.a9(this.a.w)},
$S:1}
A.k4.prototype={
$0(){return J.a9(this.a.w)},
$S:22}
A.k5.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:111}
A.k6.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.a9(b.w)>J.a9(a.w)?b:a},
$S:57}
A.k7.prototype={
$1(a){return J.Z(t.H.a(a),0)},
$S:8}
A.k8.prototype={
$1(a){return J.Z(t.H.a(a),1)},
$S:8}
A.k9.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,0)+s.h(a,2)},
$S:8}
A.ka.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,1)+s.h(a,3)},
$S:8}
A.rr.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:14}
A.rx.prototype={
$1(a){return B.c.au(a.d*50)},
$S:114}
A.rs.prototype={
$2(a,b){var s,r,q,p=t.B
p.a(a)
p.a(b)
p=this.a
s=p.$1(a)
p=p.$1(b)
if(typeof s!=="number")return s.aC()
if(typeof p!=="number")return A.B(p)
r=s-p
if(r!==0)return r
q=B.c.ac(a.gao(),b.gao())
return q!==0?q:a.a-b.a},
$S:14}
A.rt.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ac(a.gb0(),b.gb0())},
$S:14}
A.ru.prototype={
$1(a){var s=J.tu(t.hI.a(a),0,new A.rq(),t.S)
if(typeof s!=="number")return s.an()
return s>5000},
$S:115}
A.rq.prototype={
$2(a,b){return A.m(a)+J.a9(t.B.a(b).w)},
$S:36}
A.rv.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:14}
A.rw.prototype={
$2(a,b){var s=t.pk
s.a(a)
s.a(b)
return J.d7(a.a).a-J.d7(b.a).a},
$S:117}
A.h_.prototype={
hh(b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=t.u,a9=A.b([],a8)
for(s=a6.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.w)(s),++q)B.a.C(a9,s[q].gec())
p=B.a.gD(s).gbj()
for(r=t.B,o=A.a1(s,0,r).av(0,1),n=J.t(o.a),m=o.b,o=new A.A(n,m,A.h(o).i("A<1>"));o.l();){l=o.c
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
i=a9[n]}o=A.D(s)
n=o.i("bo<1,ag>")
m=n.i("O<e.E>")
h=new A.O(new A.bo(s,o.i("e<ag>(1)").a(new A.lM()),n),n.i("k(e.E)").a(new A.lN()),m)
a9=i>0.18&&i<0.8&&h.gk(0)*2>a9.length?(i-0.1)*2:0
a6.b!==$&&A.dQ()
a6.b=a9
m=new A.O(h,m.i("k(e.E)").a(new A.lO()),m.i("O<e.E>")).gk(0)
a9=h.gk(0)
a6.c!==$&&A.dQ()
a6.c=m*2>a9
a9=t.v
g=A.b([A.b([B.a.gD(s)],a9)],t.c)
f=A.b([B.a.gD(s).gbj()],a8)
e=A.b([1/0],a8)
a8=a6.r
B.a.C(a8,a6.e8(B.a.gD(s)))
for(o=A.a1(s,0,r).av(0,1),n=J.t(o.a),m=o.b,o=new A.A(n,m,A.h(o).i("A<1>"));o.l();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.J())
k=l.b
l=l.a-1
if(!(l>=0&&l<s.length))return A.a(s,l)
d=a6.cX(s[l],k,B.a.gI(f))
if(d<0.12)B.a.p(B.a.gI(g),k)
else{B.a.p(g,A.b([k],a9))
B.a.p(f,B.a.gI(f))
B.a.p(e,d)}B.a.p(a8,d)
B.a.C(a8,a6.e8(k))
B.a.sI(f,Math.max(B.a.gI(f),k.gbj()))}for(a9=a6.d,o=a6.f,n=a6.e,c=0;m=g.length,c<=m;++c){b=c>0?g[c-1]:a7
a=c<m?g[c]:a7
m=b==null
l=m?a7:B.a.gD(b).gfS()
if(l==null)l=-1/0
j=!m
a0=j&&A.zA(b)
if(m)m=-1/0
else{m=c-1
if(!(m>=0&&m<f.length))return A.a(f,m)
m=f[m]}a1=a==null
a2=a1?a7:B.a.gD(a).gfS()
if(a2==null)a2=1/0
if(a1)a3=1/0
else{if(!(c<f.length))return A.a(f,c)
a3=f[c]}if(a1)a4=1/0
else{if(!(c<e.length))return A.a(e,c)
a4=e[c]}a5=new A.fZ([m,a0,a3,a4,a2,l])
if(!a1){o.m(0,B.a.gD(a),a5)
B.a.p(a9,a5)}if(j)B.a.p(n,a5)}B.a.a1(a9,new A.lP())
B.a.a1(n,new A.lQ())
B.a.aY(a8)
a8=A.r(s,r)
B.a.a1(a8,new A.lR(b1))
for(a8=A.a1(a8,0,r),a9=J.t(a8.a),s=a8.b,a8=new A.A(a9,s,A.h(a8).i("A<1>")),r=a6.w;a8.l();){o=a8.c
o=o>=0?new A.v(s+o,a9.gn()):A.q(A.J())
k=o.b
n=b1.h(0,k)
n.toString
r.m(0,k,n-o.a)}},
j9(a,b){var s=this.d
s=A.aD(s,A.cy(s,new A.lY(a,b),t.g),null,A.D(s).c)
s=s.d8(0,s.$ti.i("k(W.E)").a(new A.lZ(a,b)))
return A.tP(s,5,s.$ti.i("e.E")).J(0,new A.m_(this,a,b))},
j7(a,b){var s
if(a.a[1]){s=this.e
s=A.aD(s,A.cy(s,new A.lV(a,b),t.g),null,A.D(s).c)
s=s.d8(0,s.$ti.i("k(W.E)").a(new A.lW(a,b)))
s=A.tP(s,5,s.$ti.i("e.E")).J(0,new A.lX(a,b))}else s=!1
return s},
j6(a,b){var s=this.a
s=A.aD(s,A.cy(s,new A.lS(a),t.B),null,A.D(s).c)
s=s.d8(0,s.$ti.i("k(W.E)").a(new A.lT(b)))
return A.tP(s,5,s.$ti.i("e.E")).J(0,new A.lU(b))},
jl(a){var s=this.r,r=t.i
return A.cy(s,new A.m0(a),r)-A.cy(s,new A.m1(a),r)>3},
cX(a,b,c){var s,r,q,p=b.gb0(),o=Math.max(a.f,b.f),n=this.b
n===$&&A.j()
s=a.y.a==="fixed"&&b.y.a==="fixed"?0.35:0
r=a.w
q=J.u(r)
if(!(q.gab(r)&&B.h.u("\u3001\u3002\uff0c\uff0e\uff1b\uff1a\uff01\uff1f\uff09\u300d\u300f\u3011\u300b",A.c1(q.gI(r).a)))){r=b.w
q=J.u(r)
r=q.gab(r)&&B.h.u("\uff08\u300c\u300e\u3010\u300a",A.c1(q.gD(r).a))}else r=!0
r=r?0.5:0
return(p-c)/o-n-s-r},
e8(a){t.B.a(a)
return J.iV(a.gec(),new A.m2(this,a),t.i)}}
A.lM.prototype={
$1(a){return t.B.a(a).w},
$S:58}
A.lN.prototype={
$1(a){var s=t.T.a(a).a
return A.bh(s)||A.b9(s)},
$S:6}
A.lO.prototype={
$1(a){return A.b9(t.T.a(a).a)},
$S:6}
A.lP.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.ac(a.a[4],b.a[4])},
$S:59}
A.lQ.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.ac(a.a[0],b.a[0])},
$S:59}
A.lR.prototype={
$2(a,b){var s,r=t.B
r.a(a)
r.a(b)
r=this.a
s=r.h(0,a)
s.toString
r=r.h(0,b)
r.toString
return s-r},
$S:14}
A.lY.prototype={
$1(a){return t.g.a(a).a[4]<this.a.a[4]-this.b*0.02},
$S:17}
A.lZ.prototype={
$1(a){return t.g.a(a).a[4]<=this.a.a[4]+this.b*0.02},
$S:17}
A.m_.prototype={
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
if(A.vZ(s,a,p)){s=this.a.c
s===$&&A.j()
r=!(s&&Math.abs(r[2]-q[2])<=p*0.2)
s=r}else s=o}else s=o
return s},
$S:17}
A.lV.prototype={
$1(a){return t.g.a(a).a[0]<this.a.a[0]-this.b*0.04},
$S:17}
A.lW.prototype={
$1(a){return t.g.a(a).a[0]<=this.a.a[0]+this.b*0.04},
$S:17}
A.lX.prototype={
$1(a){var s
t.g.a(a)
s=this.a
if(s.a[3]>=0.35&&a.a[3]<0.35)return!1
return a.a[1]&&A.vZ(s,a,this.b)},
$S:17}
A.lJ.prototype={
$1(a){return B.a.J(this.a,new A.lL(t.U.a(a)))},
$S:122}
A.lL.prototype={
$1(a){return J.bI(t.B.a(a).w,new A.lK(this.a))},
$S:7}
A.lK.prototype={
$1(a){return this.a.$1(t.T.a(a).a)},
$S:6}
A.lS.prototype={
$1(a){return t.B.a(a).gb0()<this.a},
$S:7}
A.lT.prototype={
$1(a){return t.B.a(a).gb0()<this.a},
$S:7}
A.lU.prototype={
$1(a){return t.B.a(a).gbj()<=this.a},
$S:7}
A.m0.prototype={
$1(a){return A.a3(a)<=this.a*1.15},
$S:11}
A.m1.prototype={
$1(a){return A.a3(a)<this.a*0.85},
$S:11}
A.m2.prototype={
$1(a){var s,r
A.a3(a)
s=this.a.b
s===$&&A.j()
r=this.b.y.a==="fixed"?0.35:0
return a-s-r},
$S:15}
A.oA.prototype={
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
$S:61}
A.oB.prototype={
$1(a){var s,r,q,p,o
t.cL.a(a)
s=this.a
r=a.b
q=s.f
p=Math.max(B.a.gI(r).f,q)
o=Math.min(B.a.gI(r).f,q)
return s.gbS()===B.a.gI(r).gbS()&&p<o*1.7&&a.a.cX(B.a.gI(r),s,a.c)<1.3},
$S:61}
A.pF.prototype={
$1(a){return A.a3(a)<0.6},
$S:11}
A.pD.prototype={
$1(a){var s=J.tx(t.kk.a(a),new A.pE())
s=A.r(s,s.$ti.i("e.E"))
B.a.aY(s)
return s},
$S:124}
A.pE.prototype={
$1(a){return A.a3(a)>0.25},
$S:11}
A.pG.prototype={
$2(a,b){t.H.a(a)
return a.length-A.cy(a,new A.pH(b),t.i)},
$S:125}
A.pH.prototype={
$1(a){return A.a3(a)<this.a},
$S:11}
A.cs.prototype={}
A.m3.prototype={
ji(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.a
if(a2.length===0||a3.gb0()<=a4)return!1
if(a1.c>1e7)return!0
s=a1.b
r=B.c.au(a3.d*50)
q=s.h(0,r)
if(q==null){p=A.b([],t.jl)
for(o=a2.length,n=0;n<a2.length;a2.length===o||(0,A.w)(a2),++n){m=a2[n].a
l=m[1]
k=m[3]
j=m[2]
i=m[4]
h=m[0]
m=a3.gdd()
g=a3.gdm()
f=l*m+k*g
if(Math.abs(f-(j*m+i*g))<1){e=k*m-l*g
g=i*m-j*g
m=Math.min(e,g)
p.push(new A.fR([f,Math.max(e,g),h,m]))}}B.a.a1(p,new A.m4())
s.m(0,r,p)
q=p}for(d=A.cy(q,new A.m5(a4),t.gJ),a2=a3.f,s=a2*0.5,a2*=0.15,r=!a5,c=0;d<q.length;++d){p=q[d].a
b=p[0]
a=p[3]
a0=p[1]
h=p[2];++a1.c
if(b>a3.gb0()+0.5)return!1
p=a3.gao()
if(a>p-s||a0<p-a2)continue
p=!0
if(!h)if(r){++c
p=c===2}if(p)return!0}return!1}}
A.m4.prototype={
$2(a,b){var s=t.gJ
s.a(a)
s.a(b)
return B.c.ac(a.a[0],b.a[0])},
$S:126}
A.m5.prototype={
$1(a){return t.gJ.a(a).a[0]<this.a-0.5},
$S:127}
A.ld.prototype={
js(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.gbR()?0.15:0.9,a3=this.a
for(a3=A.aD(a3,A.cy(a3,new A.li(this,a4,a2),t.hB),null,A.D(a3).c),s=a3.$ti,a3=new A.au(a3,a3.gk(0),s.i("au<W.E>")),r=a4.w,q=J.u(r),p=a4.d,o=this.b*a2,s=s.i("W.E"),n=a4.f,m=null,l=1/0;a3.l();){k=a3.d
k=(k==null?s.a(k):k).a
j=k[2]
i=k[1]
h=k[3]
g=k[0]
k=i.gao()
f=a4.gao()
if(k>f+o)break
if(Math.abs(i.d-p)>0.02)continue
e=a4.gaF()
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
A.le.prototype={
$1(a){return t.B.a(a).gaF().a},
$S:26}
A.lf.prototype={
$1(a){return t.B.a(a).gaF().b},
$S:26}
A.lg.prototype={
$2(a,b){var s=t.hB
s.a(a)
s.a(b)
return B.c.ac(a.a[1].gao(),b.a[1].gao())},
$S:162}
A.lh.prototype={
$2(a,b){return Math.max(A.a3(a),J.d7(t.hI.a(b)).f)},
$S:130}
A.li.prototype={
$1(a){return t.hB.a(a).a[1].gao()<this.b.gao()-this.a.b*this.c},
$S:131}
A.a8.prototype={
jm(a,b,c){var s,r,q,p,o=this,n=A.vY(b,c),m=n.a,l=n.b,k=o.z
if(k==null){k=B.a.gD(o.y)
s=o.b
s=o.z=A.b([new A.el(s,k,o.c-s)],t.ci)
k=s}s=b.a
B.a.p(k,new A.el(m,A.nj(s),l-m))
r=m===o.b&&l===o.c&&!B.a.J(o.y,A.CM())
o.b=Math.min(o.b,m)
o.c=Math.max(o.c,l)
o.f=b.b
k=o.y
B.a.p(k,A.nj(s))
q=o.a.a
if(!(A.bb(q)&&!A.bb(s)))p=(q===1575||q===1570||q===1571||q===1573)&&s===1604&&!r
else p=!0
if(!p)return
o.a=b
s=A.D(k).i("aR<1>")
s=A.r(new A.aR(k,s),s.i("W.E"))
B.a.bo(k,0,s)},
ju(){var s,r,q,p=this.z
if(p==null||!B.a.J(p,new A.lA()))return
if(B.a.J(p,new A.lB(p)))return
if(B.a.Z(p,new A.lC(p)))return
B.a.a1(p,new A.lD())
s=A.bb(B.a.gD(p).b)&&!A.bb(B.a.gI(p).b)
r=A.b([],t.t)
q=J.t(s?new A.aR(p,A.D(p).i("aR<1>")):p)
while(q.l())r.push(q.gn().b)
B.a.bo(this.y,0,r)},
gbA(){var s=this.a.a
return s===32||s===160||s===9}}
A.lA.prototype={
$1(a){return A.wq(t.jI.a(a).b)},
$S:38}
A.lB.prototype={
$1(a){return Math.abs(t.jI.a(a).c-B.a.gD(this.a).c)>0.01},
$S:38}
A.lC.prototype={
$1(a){return t.jI.a(a).a===B.a.gD(this.a).a},
$S:38}
A.lD.prototype={
$2(a,b){var s=t.jI
s.a(a)
return B.c.ac(s.a(b).a,a.a)},
$S:133}
A.t9.prototype={
$1(a){return B.a.Z(a.y,new A.ta())},
$S:9}
A.ta.prototype={
$1(a){return A.m(a)===32},
$S:0}
A.t8.prototype={
$1(a){return!this.a.$1(t.x.a(a))},
$S:9}
A.pA.prototype={
$1(a){return t.B.a(a).f},
$S:26}
A.pB.prototype={
$2(a,b){var s=t.cb
s.a(a)
s.a(b)
return B.c.ac(a.b.b,b.b.b)},
$S:135}
A.pC.prototype={
$1(a){return A.a3(a)>1.3},
$S:11}
A.rz.prototype={
$1(a){var s,r
t.x.a(a)
s=A.bQ(a.y,0,null)
r=a.x
return new A.fS([a.a.e,a.d,r,s])},
$S:136}
A.p8.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ac(a.gaF().a,b.gaF().a)},
$S:14}
A.p9.prototype={
$1(a){return t.B.a(a).f},
$S:26}
A.pa.prototype={
$1(a){return t.B.a(a).gbS()},
$S:7}
A.q_.prototype={
$1(a){return B.a.u(B.j,B.a.gD(t.x.a(a).y))},
$S:9}
A.pZ.prototype={
$2(a,b){var s,r,q,p=a+b,o=!0
if(p>=0){s=this.a
r=s.length
if(p!==r){if(!(p>=0&&p<r))return A.a(s,p)
o=s[p].gbA()}}if(o)return null
o=this.a
s=o.length
if(b<0){if(!(p>=0&&p<s))return A.a(o,p)
r=o[p]
if(!(a>=0&&a<s))return A.a(o,a)
q=new A.v(r,o[a])}else{if(!(a>=0&&a<s))return A.a(o,a)
r=o[a]
if(!(p>=0&&p<s))return A.a(o,p)
q=new A.v(r,o[p])}if(A.u5(q.a,q.b,this.b,!0))o=null
else{if(!(p>=0&&p<o.length))return A.a(o,p)
o=o[p].a.a}return o},
$S:137}
A.q0.prototype={
$1(a){A.u2(a)
return a!=null&&A.bh(a)},
$S:62}
A.pJ.prototype={
$1(a){var s=t.x.a(a).a.a
return A.b9(s)||A.bh(s)},
$S:9}
A.pK.prototype={
$1(a){return t.x.a(a).a.a},
$S:139}
A.pL.prototype={
$1(a){return B.a.u(B.j,t.x.a(a).a.a)},
$S:9}
A.o7.prototype={
$1(a){return B.a.u(B.j,t.x.a(a).a.a)},
$S:9}
A.tb.prototype={
$1(a){A.m(a)
return a===10||a===13},
$S:0}
A.tc.prototype={
$1(a){return A.m(a)!==32},
$S:0}
A.rG.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
t.hk.a(a)
s=a.a
r=a.b
q=a.c
p=A.b([],t.t)
for(o=J.a7(s),n=o.bJ(s,r,q),n=n.gq(n);n.l();)p.push(n.gn().a)
for(n=q-1,m=r;m<q;++m){l=o.h(s,m)
k=n-m
if(!(k<p.length))return A.a(p,k)
o.m(s,m,new A.ag(p[k],l.b,l.c,l.d,l.e,l.f))}},
$S:140}
A.o9.prototype={
$1(a){return A.bT(a)},
$S:141}
A.oN.prototype={
$1(a){t.x.a(a)
return(a.b+a.c)/2<this.a},
$S:9}
A.oT.prototype={
$1(a){var s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.b.a4(B.a.af(B.j,B.a.gD(s[a].y)),2)},
$S:1}
A.oS.prototype={
$1(a){var s=this.a
return J.E(s.$1(A.m(a)),s.$1(this.b))},
$S:0}
A.q1.prototype={
$1(a){var s=t.x.a(a).a.a
return A.b9(s)||A.bh(s)||A.cz(s)},
$S:9}
A.oe.prototype={
$1(a){return!t.x.a(a).gbA()},
$S:9}
A.of.prototype={
$1(a){t.x.a(a)
return a.c-a.b},
$S:193}
A.og.prototype={
$2(a,b){var s=t.x
return s.a(a).e-s.a(b).e},
$S:63}
A.ok.prototype={
$1(a){return t.x.a(a).gbA()},
$S:9}
A.os.prototype={
$2(a,b){var s,r
if(a.gbA()||b.gbA())return!1
if(a.w===b||b.w===a)return!0
s=this.a
r=A.cy(s,new A.ot(a),t.i)
if(r<s.length&&s[r]<(b.b+b.c)/2)return!0
s=this.b
if(A.u5(a,b,s,!0))s=!this.c||b.b-a.c>s*0.25
else s=!1
return s},
$S:144}
A.ot.prototype={
$1(a){var s=this.a
return A.a3(a)<(s.b+s.c)/2},
$S:11}
A.oc.prototype={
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
$S:10}
A.oy.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=B.a.gD(s[a].y)
return B.a.u(B.j,s)&&(B.a.af(B.j,s)&1)===0},
$S:0}
A.ox.prototype={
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
A.ol.prototype={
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
A.ow.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return!B.a.u(B.co,B.a.gD(s[a].y))&&this.b.$1(a)},
$S:0}
A.ou.prototype={
$1(a){var s,r=this.a
if(!(a>=0&&a<r.length))return A.a(r,a)
r=r[a]
s=this.b
if(!(a<s.length))return A.a(s,a)
return B.a.J(A.b([r,s[a]],t.kN),new A.ov())},
$S:0}
A.ov.prototype={
$1(a){A.u2(a)
return a!=null&&A.b9(a)},
$S:62}
A.od.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.a.af(B.j,B.a.gD(s[a].y))<6},
$S:0}
A.om.prototype={
$1(a){return!J.E(this.a.$1(a),this.b.$1(a))},
$S:0}
A.on.prototype={
$1(a){var s,r,q,p
t.m.a(a)
s=a.a
r=a.b
q=!0
if(!this.a){p=this.b
if(!(!p.$1(s)&&!p.$1(r))){q=this.c
q=q.$1(s)||q.$1(r)}}return q},
$S:41}
A.oo.prototype={
$1(a){A.m(a)
return this.a.$1(a)&&!this.b.u(0,a)},
$S:0}
A.op.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.a.af(B.j,B.a.gD(s[a].y))<6},
$S:0}
A.oq.prototype={
$1(a){return!this.a.$1(a)},
$S:0}
A.or.prototype={
$2(a,b){A.m(a)
A.bT(b)
B.a.m(this.a,a,b)
return b},
$S:64}
A.oh.prototype={
$2(a,b){A.m(a)
A.bT(b)
B.a.m(this.a,a,b)
return b},
$S:64}
A.oi.prototype={
$1(a){return A.bh(t.x.a(a).a.a)},
$S:9}
A.oj.prototype={
$1(a){return t.af.a(a)},
$S:146}
A.fo.prototype={
giy(){var s,r,q,p,o,n,m,l=this,k=l.b
if(k===$){s=A.x(t.pk,t.d4)
for(r=l.a,q=r.length,p=t.ac,o=0;o<r.length;r.length===q||(0,A.w)(r),++o){n=r[o]
m=A.r(A.xe(n),p)
s.m(0,n,m)}l.b!==$&&A.aw()
l.b=s
k=s}return k}}
A.jX.prototype={
$1(a){return t.B.a(a).w},
$S:58}
A.qm.prototype={
$2(a,b){A.m(a)
return J.hk(t.hv.a(b))},
$S:147}
A.qp.prototype={
$1(a){if((this.a.a+=a)>5e7)throw A.f(B.eq)},
$S:2}
A.qn.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="QuadPoints"
A.m(a)
t.hv.a(b)
s=h.c
r=J.u(s)
q=r.h(s,a)
if(q instanceof A.y)q=h.b.h(0,q.a)
q.toString
p=t.G
p.a(q)
o=h.d
n=J.Z(h.e,a)
if(n instanceof A.y)n=o.h(0,n.a)
n.toString
m=A.A7(o,p.a(n),b,h.f,h.r,h.w)
if(m==null)return
p=h.a.b=!1
if(m.length===0)l=null
else{q=A.bM(q,t.N,t.X)
q.m(0,"Rect",A.Bu(m,h.x))
q.ag(0,g)
l=q}q=l==null
if(!q?B.a.Z(m,new A.ql()):p){p=[]
for(o=m.length,k=0;k<m.length;m.length===o||(0,A.w)(m),++k){n=m[k].b
n.toString
B.a.C(p,n)}l.m(0,g,p)}A:{j=r.h(s,a)
s=j instanceof A.y
i=s?j.a:null
if(s){h.y.m(0,i,l)
if(q)B.a.m(h.z,a,null)
break A}B.a.m(h.z,a,l)}},
$S:148}
A.ql.prototype={
$1(a){return t.Q.a(a).b!=null},
$S:19}
A.qo.prototype={
$1(a){return a==null},
$S:3}
A.p4.prototype={
$1(a){var s,r,q,p,o,n,m,l=this.a,k=a instanceof A.y?l.h(0,a.a):a
A:{s=null
if(t.j.b(k)){r=A.b([],t.u)
for(q=J.a7(k),p=q.gq(k),o=l.b,l=l.a;p.l();){n=p.gn()
if(n instanceof A.y){m=n.a
if(o.v(m)){m=o.h(0,m)
m.toString
m=new A.a5(l,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null}else m=n
m=A.fk(A.N(m))
if(m!=null)r.push(m)}B:{if(r.length===q.gk(k)&&B.a.Z(r,new A.p5())){l=r
break B}l=s
break B}break A}l=s
break A}return l},
$S:150}
A.p5.prototype={
$1(a){return isFinite(A.a3(a))},
$S:11}
A.p2.prototype={
$1(a){var s,r,q
t.H.a(a)
s=t.u
r=A.b([],s)
for(q=0;q<a.length;q+=2)r.push(a[q])
s=A.b([],s)
for(q=1;q<a.length;q+=2)s.push(a[q])
return this.a.bx(B.a.W(r,B.t),B.a.W(s,B.t),B.a.W(r,B.o),B.a.W(s,B.o))},
$S:151}
A.p3.prototype={
$1(a){var s,r,q,p=null,o=t.iw.a(a).a,n=J.u(o),m=n.gk(o)===4,l=p,k=p,j=p
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=p
if(!m)throw A.f(A.M("Pattern matching error"))
n=this.a
m=n.d
if(typeof s!=="number")return s.an()
r=!1
if(s>m-2){q=n.c
if(typeof l!=="number")return l.an()
if(l>q-2){if(typeof k!=="number")return A.B(k)
if(s+k<m+n.b+2){if(typeof j!=="number")return A.B(j)
n=l+j<q+n.a+2}else n=r}else n=r}else n=r
return n},
$S:152}
A.nd.prototype={
$1(a){return J.bI(this.a,new A.ne(t.H.a(a)))},
$S:16}
A.ne.prototype={
$1(a){return A.ww(t.Q.a(a).a,this.a)},
$S:19}
A.n7.prototype={
$1(a){return J.bI(this.a,new A.n6(t.H.a(a)))},
$S:16}
A.n6.prototype={
$1(a){return A.pu(this.a,t.Q.a(a).a)>0.5},
$S:19}
A.n8.prototype={
$1(a){return J.hj(this.a,new A.n5(t.H.a(a)))},
$S:16}
A.n5.prototype={
$1(a){return A.pu(t.Q.a(a).a,this.a)>0.5},
$S:19}
A.n9.prototype={
$1(a){return A.pu(this.a,t.Q.a(a).a)>0.5},
$S:19}
A.na.prototype={
$1(a){return J.bI(t.B.a(a).w,new A.n4(this.a))},
$S:7}
A.n4.prototype={
$1(a){return this.a.$1(t.T.a(a).e)},
$S:6}
A.nb.prototype={
$2(a,b){var s,r=t.dC
r.a(a)
s=this.a
return B.c.ac(A.mM(r.a(b).b,s),A.mM(a.b,s))},
$S:153}
A.nc.prototype={
$1(a){return J.bI(t.pk.a(a).a,new A.n3())},
$S:154}
A.n3.prototype={
$1(a){return t.B.a(a).gbS()},
$S:7}
A.nF.prototype={
$1(a){var s
t.H.a(a)
s=this.a.a
return A.ww(s,a)||A.pu(a,s)>0.5},
$S:16}
A.oY.prototype={
$1(a){return A.aq(a).length!==0},
$S:31}
A.oZ.prototype={
$1(a){return t.ce.a(a).a[1]},
$S:66}
A.p_.prototype={
$1(a){return t.ce.a(a).a[2]},
$S:66}
A.mL.prototype={
$1(a){var s,r=a.h(0,1)
r.toString
s=A.eb(r,8)
if(s==null){r=a.h(0,1)
r.toString}else r=A.c1(s)
return r},
$S:67}
A.mO.prototype={
$1(a){return J.Z(t.H.a(a),0)},
$S:8}
A.mP.prototype={
$1(a){return J.Z(t.H.a(a),1)},
$S:8}
A.mQ.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,0)+s.h(a,2)},
$S:8}
A.mR.prototype={
$1(a){var s
t.H.a(a)
s=J.u(a)
return s.h(a,1)+s.h(a,3)},
$S:8}
A.t3.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.a_(t.S)
r=f.a
q=[b]
B.a.C(q,A.Bc(r,a))
r.cL(q,s)
q=f.b
if(!s.J(0,q.gaV(q)))return b
q=t.N
p=t.X
o=A.bM(b,q,p)
n=J.t(f.c?B.ct:c.ga8())
m=f.d
l=m.b
m=m.a
k=r.b
r=r.a
while(n.l()){j=n.gn()
i=c.h(0,j)
if(i instanceof A.y){h=i.a
if(l.v(h)){h=l.h(0,h)
h.toString
h=new A.a5(m,h)
h.t()
h.t()
h.t()
h=h.V()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.y){h=g.a
if(k.v(h)){h=k.h(0,h)
h.toString
h=new A.a5(r,h)
h.t()
h.t()
h.t()
h=h.V()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.ga8().Z(0,g.gbv())
else h=!1
if(h){h=A.e4(q,p)
h.C(0,i)
if(e.b(g))h.C(0,g)
o.m(0,j,h)}}return o},
$S:68}
A.t1.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return t.f.b(s)&&J.E(s.h(0,"Type"),"/Pages")&&s.v("Parent")&&s.v("Resources")},
$S:0}
A.t2.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.v("Resources")?b:c},
$S:68}
A.jC.prototype={}
A.dk.prototype={
gcf(){var s,r=A.b([],t.t)
for(s=this.w;s!=null;s=s.b)r.push(s.a)
return new A.aR(r,t.bs)}}
A.jK.prototype={}
A.lE.prototype={
eN(a,b){var s
if(t.f.b(a)){s=a.h(0,B.h.aB(b,1))
if(s instanceof A.y)s=this.a.h(0,s.a)}else s=null
return s},
i5(a){var s=this.f,r=s.h(0,a)
if(r==null){r=new A.lF(this,a).$0()
s.m(0,a,r)
s=r}else s=r
return s},
i6(a){var s,r,q,p,o,n=this,m=n.r,l=m.h(0,a)
if(l==null){s=n.e
l=!1
if(s===$){r=n.b.h(0,"XObject")
if(r instanceof A.y)r=n.a.h(0,r.a)
n.e!==$&&A.aw()
s=n.e=r}q=n.eN(s,a)
A:{if(t.f.b(q)){p=q.h(0,"Subtype")
if(p==null)o=q.v("Subtype")
else o=!0
if(o)l="/Image"===p}break A}m.m(0,a,l)
m=l}else m=l
return m},
jw(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null,a3=A.b([],t.pl),a4=a1.c,a5=a4.gb5(),a6=A.b([],t.pa),a7=new A.dK(a2,!1,1)
for(s=A.a1(a5,0,t.a7),r=J.t(s.a),q=s.b,s=new A.A(r,q,A.h(s).i("A<1>")),p=t.w,o=a4.gfE(),n=a4.a,m=a2,l=0,k=!1;s.l();){j=s.c
j=j>=0?new A.v(q+j,r.gn()):A.q(A.J())
i=j.a
h=j.b
g=h.a
f=h.b
e=A.jp(f,p)
if("q"===g){B.a.p(a6,a7)
continue}d="Q"===g
if(d&&a6.length===0){++l
continue}if(d){if(0>=a6.length)return A.a(a6,-1)
a7=a6.pop()
continue}if("BT"===g){k=!0
continue}if("ET"===g){k=!1
continue}if("Tz"===g&&e!=null){if(e.a===B.ae){j=A.fk(B.k.ad(A.a2(n,e.b,e.c)))
if(j==null)j=0}else j=0
a7=new A.dK(a7.a,a7.b,j/100)
continue}if("Tf"===g){j=f.length
j=j>1&&f[j-2].a===B.K}else j=!1
if(j){j=f.length
c=j-2
if(!(c>=0))return A.a(f,c)
c=f[c]
b=B.k.ad(A.a2(n,c.b,c.c))
c=a1.i5(b)
a7=new A.dK(B.h.aB(b,1),c,a7.c)
continue}if("BMC"===g||"BDC"===g){j=m==null?a2:m.c
j=(j==null?0:j)+1
m=new A.jC(i,m,j)
if(j>201)throw A.f(B.e7)
continue}if("EMC"===g){m=m==null?a2:m.b
continue}j=!1
if("Tj"===g||"'"===g||'"'===g||"TJ"===g)if(e!=null)j=e.a===B.af?B.a.J(e.d,o):a4.cO(e)
if(j){a=a1.hU(i)
B.a.p(a3,new A.dk(h,!0,a7.c,a1.eM(e),a.a,a.b,a7.b,m,a2,a7.a))
continue}if("BI"===g){B.a.p(a3,new A.dk(h,!1,1,0,0,!1,!1,m,a2,a2))
continue}if("Do"===g)j=(e==null?a2:e.a)===B.K
else j=!1
if(j){a0=B.k.ad(A.a2(n,e.b,e.c))
if(a1.i6(a0))B.a.p(a3,new A.dk(h,!1,1,0,0,!1,!1,m,B.h.aB(a0,1),a2))}}s=B.h.a6("q\n",l+1)
r=k?"ET\n":""
q=m==null?a2:m.c
return new A.jK(a4,a3,a1.b,s,"\n"+r+B.h.a6("EMC\n",q==null?0:q)+B.h.a6("Q\n",a6.length+1))},
eM(a){var s,r
if(a.a!==B.af)return 0
s=a.d
r=A.D(s)
return new A.dA(s,r.i("k(1)").a(new A.lG(this)),r.i("dA<1>")).bH(0,0,new A.lH(this),t.i)},
hU(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gb5(),r=A.aD(r,a+1,null,A.D(r).c),q=r.$ti,r=new A.au(r,r.gk(0),q.i("au<W.E>")),q=q.i("W.E"),p=s.gfE(),o=0;r.l();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.e2.u(0,m))return B.bg
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.eM(B.a.gI(l))
n=B.a.gI(l)
if(n.a===B.af?B.a.J(n.d,p):s.cO(n))return new A.v(o,!0)}return B.bg}}
A.lF.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.d
if(m===$){s=n.b.h(0,"Font")
if(s instanceof A.y)s=n.a.h(0,s.a)
n.d!==$&&A.aw()
m=n.d=s}r=n.eN(m,this.b)
q=t.f
if(q.b(r)){p=r.h(0,"Encoding")
o=p instanceof A.y?n.a.h(0,p.a):p}else o=null
if(!B.h.fD(A.N(o),"-V"))n=q.b(o)&&J.E(o.h(0,"WMode"),"1")
else n=!0
return n},
$S:40}
A.lG.prototype={
$1(a){return!this.a.c.cO(t.w.a(a))},
$S:69}
A.lH.prototype={
$2(a,b){return A.a3(a)+this.a.c.fR(t.w.a(b))},
$S:159}
A.ao.prototype={
B(a){return this.a}}
A.c4.prototype={}
A.cS.prototype={
b2(){return"OperandKind."+this.b}}
A.b1.prototype={}
A.bp.prototype={}
A.i0.prototype={
gb5(){var s,r=this,q=r.c
if(q===$){s=r.ig()
r.c!==$&&A.aw()
r.c=s
q=s}return q},
fR(a){var s
if(a.a===B.ae){s=A.fk(B.k.ad(A.a2(this.a,a.b,a.c)))
if(s==null)s=0}else s=0
return s},
cO(a){var s,r,q,p,o
t.w.a(a)
if(a.a!==B.aB)return!1
s=this.a
r=a.b
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===40)return a.c-r>2
for(p=r+1,r=a.c-1;p<r;++p){if(!(p<q))return A.a(s,p)
o=s[p]
if(!(o===32||o===10||o===13||o===9||o===12||o===0))return!0}return!1},
ig(){var s,r,q,p,o,n,m,l=this,k=A.b([],t.fI),j=t.aX,i=A.b([],j)
for(s=l.a,r=s.length;;){l.dD()
q=l.b
if(q>=r)return k
p=l.dC(0)
if(p!=null){if(i.length>1e6)throw A.f(B.e8)
B.a.p(i,p)
continue}o=l.b
n=B.k.ad(A.a2(s,q,o===q?l.b=o+1:o))
if(n==="BI")l.is()
if(B.e3.u(0,n)){o=l.d
m=i.length
o+=1+m
l.d=o
if(o>2e6)throw A.f(B.e6)
q=m===0?q:B.a.gD(i).b
B.a.p(k,new A.bp(n,i,q,l.b))}i=A.b([],j)}},
dC(a){var s,r,q,p,o,n,m,l,k,j=this
if(a>60)throw A.f(B.e4)
s=j.b
r=j.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
if(47===p){j.b=s+1
j.f6()
return new A.b1(B.K,s,j.b,B.J)}if(40===p){j.it()
return new A.b1(B.aB,s,j.b,B.J)}if(91===p){j.b=s+1
o=j.eJ(93,a)
return new A.b1(B.af,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.eJ(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.b1(B.b9,s,r?j.b=m+1:m,o)}if(n){l=B.e.bQ(r,62,s)
if(l<0)throw A.f(B.bn)
r=l+1
j.b=r
return new A.b1(B.aB,s,r,B.J)}j.f6()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.b1(B.ae,s,q,B.J)
return B.dR.u(0,B.k.ad(A.a2(r,s,q)))?new A.b1(B.ba,s,j.b,B.J):null},
eJ(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.aX)
for(s=b+1,r=m.a,q=r.length;;){m.dD()
p=m.b
if(p>=q)throw A.f(B.eu)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.dC(s)
n=m.b
if(n===p)throw A.f(B.et)
if(++m.d>2e6)throw A.f(B.e5)
B.a.p(l,o==null?new A.b1(B.ba,p,n,B.J):o)}},
dD(){var s,r,q,p,o=this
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
r=!A.yT(q[s])}else r=!1
if(!r)break
this.b=s+1}},
it(){var s,r,q,p,o,n,m=this
for(s=m.a,r=s.length,q=0;p=m.b,p<r;){o=p+1
m.b=o
if(!(p>=0&&p<r))return A.a(s,p)
n=s[p]
if(n===92)m.b=o+1
if(n===40)++q
if(n===41){--q
p=q===0}else p=!1
if(p)return}throw A.f(B.bn)},
is(){var s,r,q,p,o,n=this
for(s=n.a,r=s.length;;){n.dD()
q=n.b
if(q>=r)throw A.f(B.bm)
if(!(q>=0))return A.a(s,q)
if(s[q]===73){p=q+1
p=p<r&&s[p]===68}else p=!1
if(p)break
n.dC(0)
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
q=p&&n.i7(q,12)}else q=o
o=q}}if(!o)continue
n.b+=2
return}throw A.f(B.bm)},
i7(a,b){var s,r,q=this.a,p=q.length,o=a+b,n=a
for(;;){if(!(n<o&&n<p))break
if(!(n>=0&&n<p))return A.a(q,n)
s=q[n]
if(s<=126){if(s<32)r=!(s===32||s===10||s===13||s===9||s===12||s===0)
else r=!1
r=r||s===0}else r=!0
if(r)return!1;++n}return!0}}
A.td.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.y)m=n.h(0,m.a)
A:{if(m==null){n=B.as
break A}if(t.j.b(m)){s=[]
for(r=J.t(m),q=n.b,n=n.a;r.l();){p=r.gn()
if(p instanceof A.y){o=p.a
if(q.v(o)){o=q.h(0,o)
o.toString
o=new A.a5(n,o)
o.t()
o.t()
o.t()
o=o.V()}else o=null}else o=p
s.push(o)}n=s
break A}n=[m]
break A}return n},
$S:160}
A.o6.prototype={
$1(a){return A.m(a)!==62},
$S:0}
A.o5.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.f(B.eo)
while(s=n.length,s<5)B.a.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.aT,o)
s.push(B.b.ah(B.b.da(r,B.aT[o]),256))}this.b.p(0,s)
B.a.bN(n)},
$S:5}
A.t6.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.iG(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.f(B.c5)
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
if(q===s)A.q(B.bK)
l=$.uJ()
if(!l.b.test(q)||B.a9.ae(q).length>127)A.q(B.c2)}return n.d.ed(k,!0)},
$S:161}
A.ls.prototype={
jB(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.ii(),g=i.bf(h.h(0,"Root")),f=i.bf(h.h(0,"Info")),e=i.bf(h.h(0,"ID"))
if(g.length===0||e.length===0)A.bf()
s=t.S
r=A.x(s,s)
s=i.c
s.p(0,new Uint8Array(A.P(new A.az("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.a0(q,q.r,q.e,A.h(q).i("a0<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.iD(p,g===A.N(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.aa(r,r.$ti.i("aa<1>")).gI(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bd(p)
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
s.p(0,new Uint8Array(A.P(new A.az(l.B(0)))))
return s.bk()},
ii(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.bQ(l,k<100?0:k-100,m)
l=A.ae("startxref\\s+(\\d+)\\s+%%EOF\\s*$",!0,!1,!1).cM(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.bf()
n.f=A.by(s,m)
if(n.al()!=="xref")A.bf()
for(r=n.al(),l=n.d;r!=="trailer";r=n.al()){q=A.by(r,m)
for(k=q+A.by(n.al(),m),p=q;p<k;++p){o=A.by(n.al(),m)
n.al()
if(n.al()==="n")l.m(0,p,o)}}return n.dl()},
iD(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.a.bN(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.al()!==s)A.bf()
if(e.al()!=="0")A.bf()
if(e.al()!=="obj")A.bf()
e.be()
r=e.f
q=e.gdv()
p=q?e.dl():B.cH
if(!q)e.dP()
o=e.f
n=e.al()==="stream"
m=e.bf(p.h(0,"Type"))
l=e.bf(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.v("U")){if(p.v("EFF")&&e.bf(p.h(0,"EFF"))!==e.bf(p.h(0,"StmF")))A.vX()
return!1}k=new A.lv(e,r)
if(b&&e.b!=null&&!p.v("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.P(new A.az(s+" 0 obj\r\n"))))
e.ex(r,o)
d.p(0,new Uint8Array(A.P(new A.az("\r\nendobj\r\n"))))
return!0}if(B.h.u(l,"/Crypt"))A.vX()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.bf()
h=A.a2(e.a,j,j+e.ix(i))
g=h.length
e.f=j+g
if(e.al()!=="endstream")A.bf()
if(m==="/Metadata"&&l.length===0&&!B.e.gM(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.fO(h)
h=f==null?h:f
B.a.p(d,new A.cu(i.a,i.b,new Uint8Array(A.P(new A.az(""+h.length)))))
B.a.a1(d,new A.lw())
d=e.c
d.p(0,new Uint8Array(A.P(new A.az(s+" 0 obj\r\n"))))
e.ex(r,o)
d.p(0,new Uint8Array(A.P(new A.az("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.P(new A.az("\r\nendstream\r\nendobj\r\n"))))
return!0},
ex(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.w)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.a2(p,o,m.a))
q.p(0,m.c)}q.p(0,A.a2(p,o,b))},
ix(a){var s,r,q,p,o=this,n=o.bf(t.m.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.by(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.by(r,null))
o.f=q==null?A.bf():q
if(0>=m)return A.a(n,0)
if(o.al()!==r)A.bf()
if(o.al()!=="0")A.bf()
if(o.al()!=="obj")A.bf()
p=A.by(o.al(),null)
o.f=s
return p},
bf(a){return a==null?"":A.bQ(this.a,a.a,a.b)},
dl(){var s,r,q,p,o,n,m,l=this,k=A.x(t.N,t.m)
l.be()
if(!l.gdv())A.bf()
l.f+=2
l.be()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.bf()
o=B.h.aB(l.al(),1)
l.be()
n=l.f
l.dP()
k.m(0,o,new A.v(n,l.f))
l.be()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.v("ByteRange")||B.e1.u(0,l.bf(k.h(0,"Type")))
else s=!1
if(s)B.a.cg(l.e,new A.lt(m))
return k},
dP(){var s,r,q,p,o,n,m,l,k,j=this
j.be()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gdv()
else n=!0
if(n){m=o?j.i8():j.hZ()
s=j.b
l=s==null?null:s.fO(m)
if(l!=null){s=j.f
q=o?A.zv(l):new Uint8Array(A.P(new A.az(A.he(l))))
B.a.p(j.e,new A.cu(r,s,q))}}else if(p===60)j.dl()
else if(p===91){++j.f
j.be()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.dP()
j.be()}j.f=r+1}else{if(j.al().length===0)A.bf()
if(p<48||p>57)return
k=j.f
if(j.al()!=="0"||j.al()!=="R")j.f=k}},
hZ(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.by(A.c1(s),16)
if(l==null)l=r
else{B.a.p(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.a.p(p,l<<4>>>0)
return new Uint8Array(A.P(p))},
i8(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.hP(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.a.p(l,10)}else B.a.p(l,o)}m.f=s+1
return new Uint8Array(A.P(l))},
hP(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.lu()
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
if(s[r]===10)l.f=r}else if(p!==10){switch(A.c1(p)){case"n":s=10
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
al(){var s,r,q,p,o=this
o.be()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.dZ.u(0,p)))break
p=++o.f}return A.bQ(r,s,o.f)},
be(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gdv(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.lv.prototype={
$1(a){var s=this.b+2
return B.a.e_(this.a.e,0,new A.cu(s,s,new Uint8Array(A.P(new A.az(a)))))},
$S:54}
A.lw.prototype={
$2(a,b){var s=t.kW
return B.b.ac(s.a(a).a,s.a(b).a)},
$S:163}
A.lt.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:164}
A.lu.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.i1.prototype={}
A.jN.prototype={
$1(a){var s=this.b
B.e.bo(this.a.am(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.jM.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.y5(B.e.gK(new Uint8Array(A.P(this.c.am(a,q)))),0,B.b.a4(q,2))
r=B.u.af(s,0)
return A.bQ(s,0,r<0?s.length:r)},
$S:34}
A.fu.prototype={
j(a,b,c){var s,r,q,p,o
A.uj(c,t.n,"T","_call")
t.oT.a(b)
s=A.d0(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.w)(b),++p)r.push(b[p])
o=A.wd(s[a].apply(s,r))
return c.a(o==null?null:A.m(o))},
cC(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.f(B.am)
return s},
am(a,b){return A.vg(t.eb.a(A.d0(this.a.memory).buffer),a,b)},
cV(a){var s,r=this,q=r.cC(512),p=r.am(q,4)
p.$flags&2&&A.l(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
ed(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.cX(n)
n=new A.kz(o,m)
q=o.a
if(typeof n=="function")A.q(A.b3("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.A2,n)
p[$.iR()]=n
s=A.m(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.E(A.jO(o,A.b([1,s],t.t),new A.ky(o,a,r),t.S),0)?m.bk():null
return n}finally{q.removeFunction(s)}},
iN(a){return this.j("FPDF_CloseXObject",A.b([A.m(a)],t.a),t.n)},
jp(a,b,c){var s,r,q=this,p=new A.kx(q,b),o=q.a
if(typeof p=="function")A.q(A.b3("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.A3,p)
r[$.iR()]=p
s=A.m(o.addFunction(r,"iiiii"))
try{p=A.jO(q,A.b([c,s,0],t.t),new A.kw(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.kz.prototype={
$3(a,b,c){A.m(a)
this.b.p(0,new Uint8Array(A.P(this.a.am(A.m(b),A.m(c)))))
return 1},
$S:165}
A.ky.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.kx.prototype={
$4(a,b,c,d){var s
A.m(a)
A.m(b)
A.m(c)
A.m(d)
s=this.a
B.e.bo(s.am(c,d),0,s.am(this.b+b,d))
return 1},
$S:73}
A.kw.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.rH.prototype={
$1(a){return B.c.aE(A.a3(a),2)},
$S:20}
A.rJ.prototype={
$1(a){return this.a.p(0,B.p.ae(a))},
$S:54}
A.rI.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.a.p(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:166}
A.t7.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.f(B.bM)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.bD(a.bV(!0))
return new A.v(r,s>=0?A.bD(a.az()):null)},
$S:167}
A.pV.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.a0(0,new A.pU(this.b,o,a),t.P)
return A.bD(a.az())},
$S:168}
A.pU.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.ax(s,s.r,s.e,A.h(s).i("ax<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.ch(r,m.b,new A.pT(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.q(B.E)},
$S:4}
A.pT.prototype={
$1(a){return this.a.jp(this.b,a,this.c.b.length)},
$S:1}
A.pW.prototype={
$2(a,b){var s,r
A.m(a)
A.m(b)
s=this.a.bK(b)
r=A.bM(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.bt(0,b,r,s)},
$S:169}
A.px.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.am(s,24,new A.py(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.am(s,8,new A.pz(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.f(A.M(c))
if(l!==1000003||e.b.u(0,k))return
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
if(f==null)f=new A.ej(0,0)
if(typeof g!=="number")return g.a6()
if(typeof j!=="number")return j.a6()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.a6()
if(typeof h!=="number")return h.a6()
b.m(0,k,new A.ej(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:52}
A.py.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bC(f,a,4)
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
if(typeof m!=="number")return m.a6()
if(typeof i!=="number")return A.B(i)
if(typeof p!=="number")return p.a6()
if(typeof k!=="number")return A.B(k)
if(typeof l!=="number")return A.B(l)
if(typeof j!=="number")return A.B(j)
if(typeof o!=="number")return o.a6()
if(typeof n!=="number")return n.a6()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:12}
A.pz.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.uM(B.e.gK(new Uint8Array(A.P(s.am(a,8)))))},
$S:170}
A.pw.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.a0(k,new A.pv(o,n,m),l)},
$S:50}
A.pv.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:4}
A.nP.prototype={
$1(a){var s,r=this.b.h(0,A.aq(a))
if(r instanceof A.y)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.v("FunctionType")
else s=!0
return s},
$S:31}
A.lx.prototype={
dw(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.y)r=this.a.h(0,r.a)
s=J.d3(r)
if(!s.U(r,a))s=t.j.b(r)&&s.u(r,a)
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
m=A.vd([a2],s)
a1.cL(a6,m)
l=m.W(0,B.ai)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.P(new A.az("/P Do")))
s=A.x(s,t._)
g=new A.cb(s)
r=t.K
g.b_(0,l,A.ai(["Type","/Catalog","Pages",new A.y(k)],a4,r))
g.b_(0,k,A.ai(["Type","/Pages","Count","1","Kids",A.b([new A.y(j)],t.cH)],a4,r))
g.b_(0,j,A.ai(["Type","/Page","Parent",new A.y(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.y(i),"Resources",A.ai(["XObject",A.ai(["P",new A.y(a2)],a4,t.a4)],a4,t.bS)],a4,r))
g.bt(0,i,A.ai(["Length",""+h.length],a4,a4),h)
for(r=A.aE(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.a2(n,c,b)],e))}}g.bt(0,a2,a6,a3)
return g.aW(A.ai(["Root",new A.y(l)],a4,a5))},
hb(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.x(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.fL(k,c)}}
A.ly.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.y?this.a.h(0,s.a):s},
$S:171}
A.lz.prototype={
$1(a){var s=A.eb(A.N(this.a.$1(a)),null)
return s==null?0:s},
$S:172}
A.nJ.prototype={
$1(a){return a.a0(0,new A.nI(this.a,this.b,this.c),t.C)},
$S:32}
A.nI.prototype={
$1(a){return A.wi(this.a,a,this.b,this.c)},
$S:21}
A.pt.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.a0(0,new A.ps(a,s.b,r,s.c,s.d),t.C)},
$S:32}
A.ps.prototype={
$1(a){var s=this
A.x9(s.a,a,s.b,B.b_)
return A.wi(s.c,a,s.d,s.e)},
$S:21}
A.nG.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.pI.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.jS.prototype={
fO(a){var s,r,q=a.length,p=16-B.b.ah(q,16),o=A.i6(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.e.bo(r,0,o)
B.e.bo(r,16,a)
B.e.aD(r,q,s,p)
this.a.dX(r)
return r}}
A.jT.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.a9.ae(a)
r=A.i6(8)
q=A.i6(8)
p=A.r(A.vH(s,r,b),t.S)
B.a.C(p,r)
B.a.C(p,q)
o=new Uint8Array(A.P(p))
p=A.ty(A.vH(s,q,b))
return new A.v(o,A.vG(new A.ew(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.at)},
$S:173}
A.jU.prototype={
$2(a,b){return A.m(a)+A.m(b)},
$S:10}
A.y.prototype={}
A.b2.prototype={
he(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.k.ad(A.a2(j,i<64?0:i-64,k)),g=A.by(B.a.gD(B.h.ee(B.h.ci(B.h.aB(h,B.h.jn(h,"startxref")+9)),A.ae("\\s",!0,!1,!1))),k),f=new A.a5(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.by(s,k)
q=A.by(f.t(),k)
for(p=0;p<q;++p){o=A.by(f.t(),k)
f.t()
if(f.t()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.V()))
l.d!==$&&A.dQ()
l.d=i
i=A.h(j).i("aJ<1,2>")
n=A.r(new A.aJ(j,i),i.i("e.E"))
B.a.a1(n,new A.jW())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.v(b)?this.eX(b).V():null},
j2(a){return a instanceof A.y?this.h(0,a.a):a},
bK(a){var s,r,q=this.eX(a)
q.V()
q.t()
s=q.b
r=this.c.h(0,a)
r.toString
return A.a2(this.a,s+2,r-21)},
cL(a,b){var s,r,q,p,o,n,m,l,k
t.nO.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.y){n=m.a
if(b.u(0,n))continue
if(p.v(n)){l=p.h(0,n)
l.toString
l=new A.a5(o,l)
l.t()
l.t()
l.t()
k=l.V()}else k=null
if(q.b(k)&&B.a.u(B.cD,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.a.C(s,m.gaQ())
else if(r.b(m))B.a.C(s,m)}},
eX(a){var s=this.b.h(0,a)
s.toString
s=new A.a5(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.jW.prototype={
$2(a,b){var s=t.p6
return B.b.ac(s.a(a).b,s.a(b).b)},
$S:174}
A.cb.prototype={
bt(a,b,c,d){var s=t.h,r=A.b([B.p.ae(""+b+" 0 obj\r\n"),B.p.ae(A.cB(c))],s)
if(d!=null)B.a.C(r,A.b([B.p.ae("stream\r\n"),d,B.p.ae("\r\nendstream")],s))
r.push(B.p.ae("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
b_(a,b,c){return this.bt(0,b,c,null)},
fi(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.a0(s,s.r,s.e,A.h(s).i("a0<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.l();){m=r.d
if(c.v(m))this.b_(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.a2(q,l,k)],n))}}},
aW(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.cX(A.b([],t.h))
s.p(0,B.p.ae("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.h(r).i("aa<1>")
p=A.r(new A.aa(r,q),q.i("e.E"))
B.a.aY(p)
o=new A.bd("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.h.bT(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.a.a2(q,s.giG(s))}j=s.gk(0)
r=A.bM(a,t.N,t.X)
r.m(0,"Size",""+(B.a.gI(p)+1))
r="trailer\r\n"+A.cB(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.p.ae(o.B(0)))
return s.bk()}}
A.rK.prototype={
$1(a){return A.uz(a,this.a)},
$S:70}
A.rL.prototype={
$1(a){return A.uz(a,this.a)},
$S:70}
A.t_.prototype={
$2(a,b){return new A.a4(A.aq(a),A.iQ(b,this.a),t.eB)},
$S:176}
A.a5.prototype={
cw(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
t(){var s,r,q,p,o,n=this
n.cw()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.zx(o)}else o=!1
if(!o)break;++r
n.b=r}return B.k.ad(A.a2(q,s,r))},
V(){var s,r,q,p,o,n,m,l,k=this,j=A.c1(k.cw()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.x(t.N,t.X)
while(k.cw()!==62)q.m(0,B.h.aB(k.t(),1),k.V())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.cw()!==93)p.push(k.V());++k.b
return p}if(i){o=k.b
s=k.a
r=B.e.bQ(s,62,o)+1
k.b=r
return B.k.ad(A.a2(s,o,r))}if("("===j)return k.iw()
n=k.t()
m=A.eb(n,null)
l=k.b
if(m==null)return n
if(k.t()==="0"&&k.t()==="R")return new A.y(m)
k.b=l
return n},
iw(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.k.ad(A.a2(o,p,s))}}
A.ig.prototype={
geK(){var s,r=this,q=r.c
if(q===$){s=A.iN(r.a,B.aw)
r.c!==$&&A.aw()
r.c=s
q=s}return q},
gdz(){var s,r=this,q=r.d
if(q===$){s=r.geK()
if(s==null)s=B.a5
r.d!==$&&A.aw()
q=r.d=s}return q},
giz(){var s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i===$){s=A.b([],t.js)
for(r=j.gdz(),q=r.length,p=t.D,o=t.d,n=t.fC,m=0;m<r.length;r.length===q||(0,A.w)(r),++m){l=A.b([r[m]],p)
k=new A.dL(A.b([],o),A.b([],n))
k.dc(l)
s.push(k)}j.f!==$&&A.aw()
j.f=s
i=s}return i},
geo(){var s,r,q,p,o,n=this,m=n.r
if(m===$){s=A.x(t.S,t.B)
for(r=n.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.w)(r),++p){o=r[p]
s.m(0,o.a,o)}n.r!==$&&A.aw()
n.r=s
m=s}return m},
eG(a){var s=this.x,r=s.h(0,a)
if(r==null){r=this.eU(a,this.b)
s.m(0,a,r)
s=r}else s=r
return s},
eU(a,b){var s,r,q,p
t.eN.a(b)
this.bM(b.length*(J.a9(a.w)+5))
s=A.b([],t.oO)
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.w)(b),++q){p=b[q]
if(p.jb(a))s.push(p)}return s},
bM(a){if((this.y+=a)>1e9)throw A.f(B.aI)},
fG(a){var s=!1
if(this.a.length!==0)if(J.hl(a.a)){s=this.fB(a)
s=s==null?null:s.a!==0
s=s!==!1}return s},
ja(a){return B.a.J(this.a,new A.kv(t.H.a(a)))},
fB(a){var s,r
try{s=this.geK()==null?null:this.hC(a)
return s}catch(r){if(A.aF(r) instanceof A.iA)return null
else throw r}},
hC(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.w
if(a6===$){s=A.tR(a5.a)
a5.w!==$&&A.aw()
a5.w=s
a6=s}r=a7.a
a5.bM(a6*A.tR(r))
q=A.w0(a7)
p=new A.ks(a5,q)
o=A.b([],t.v)
for(n=a5.a,m=n.length,l=t.oO,k=0;k<n.length;n.length===m||(0,A.w)(n),++k){j=n[k]
if(a5.eU(j,A.b([q],l)).length!==0&&!p.$1(j))o.push(j)}m=t.S
l=A.a_(m)
for(i=o.length,k=0;h=o.length,k<h;o.length===i||(0,A.w)(o),++k)l.p(0,o[k].a)
a5.bM((h+A.tR(o))*500)
i=q.gh_()
o=A.iN(o,B.aw)
o=[i,A.w9(o==null?B.a5:o)]
i=o.length
h=t.ft
g=a5.giu()
f=t.d
e=t.fC
k=0
for(;k<i;++k){d=o[k]
c=d.a
c===$&&A.j()
if(c.length===0)continue
a6=a5.e
if(a6===$){b=a5.gdz()
s=new A.dL(A.b([],f),A.b([],e))
s.dc(b)
a5.e!==$&&A.aw()
a5.e=s
a6=s}b=a6.dZ(c,g)
a=b.$ti
b=new A.cw(b.a(),a.i("cw<1>"))
a=a.c
while(b.l()){a0=b.b
if(a0==null)a0=a.a(a0)
if(!a5.em(a0,c))l.C(0,a0)}for(b=A.a1(a5.giz(),0,h),a=J.t(b.a),a0=b.b,b=new A.A(a,a0,A.h(b).i("A<1>"));b.l();){a1=b.c
a1=a1>=0?new A.v(a0+a1,a.gn()):A.q(A.J())
a2=a1.a
a1=a1.b.a
a1===$&&A.j()
if(a1.length*2<c.length||!d.dZ(a1,g).gq(0).l())continue
a3=A.a_(m)
a4=a5.gdz()
if(!(a2>=0&&a2<a4.length))return A.a(a4,a2)
a4=J.t(a4[a2].a)
while(a4.l())a3.p(0,a4.gn().a)
if(!a5.em(a3,a1))l.C(0,a3)}}r=A.r(r,t.B)
for(o=A.aE(l,l.r,l.$ti.c),m=o.$ti.c;o.l();){i=o.d
if(i==null)i=m.a(i)
i=a5.geo().h(0,i)
i.toString
r.push(i)}for(o=n.length,k=0;k<n.length;n.length===o||(0,A.w)(n),++k){j=n[k]
if(J.hl(j.w)||l.u(0,j.a))continue
if((a5.y+=r.length)>1e9)A.q(B.aI)
if(B.a.J(r,new A.kr(j))&&!p.$1(j))l.p(0,j.a)}return l},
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
o.bM(s.length*B.a.bH(n.a,1,new A.kp(),t.S))
return B.a.J(s,new A.kq(n,o,b))}}
A.ku.prototype={
$2(a,b){return A.m(a)+J.a9(t.B.a(b).w)},
$S:36}
A.kv.prototype={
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
$S:7}
A.ks.prototype={
$1(a){return B.a.J(this.a.eG(a),new A.kt(a,this.b))},
$S:7}
A.kt.prototype={
$1(a){var s=this.a
return t.lZ.a(a).dg(s)<this.b.dg(s)},
$S:71}
A.kr.prototype={
$1(a){return A.zc(this.a.r,t.B.a(a).r)},
$S:7}
A.kp.prototype={
$2(a,b){return A.m(a)+J.a9(t.eN.a(b))},
$S:178}
A.kq.prototype={
$1(a){var s,r
t.lZ.a(a)
if(!B.a.Z(this.a.a,new A.ko(a)))return!1
s=a.gh_().a
s===$&&A.j()
r=this.c
this.b.bM(s.length*r.length)
return B.h.u(s,r)},
$S:71}
A.ko.prototype={
$1(a){return J.tt(t.eN.a(a),this.a)},
$S:179}
A.iA.prototype={}
A.bw.prototype={
hi(a){var s,r,q=this
for(s=J.t(q.a.a);s.l();){r=q.eW(s.gn())
q.c=Math.min(q.c,r.a)
q.d=Math.max(q.d,r.b)}},
gh_(){var s,r=this,q=r.e
if(q===$){s=A.w9(A.b([r.a],t.D))
r.e!==$&&A.aw()
r.e=s
q=s}return q},
ghE(){var s,r=this,q=r.f
if(q===$){s=J.tu(r.a.a,0,new A.m9(r),t.S)
r.f!==$&&A.aw()
r.f=s
q=s}return q},
eW(a){var s,r=this.b,q=A.iP(a.r,r.gc9())
if(q==null){q=a.b
s=a.c
s=new A.v(r.bh(q,s),r.bh(q,s))
r=s}else r=q
return r},
dg(a){var s=this.b
return Math.abs(s.fh(a.b,a.c)-s.gao())},
jb(a){var s,r,q,p,o,n=this,m=a.f,l=n.b,k=l.f,j=Math.max(m,k),i=Math.min(m,k)
if(j>i*2.5||n.dg(a)>i*0.5)return!1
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
if(o>=(m-k)*0.5)m=J.hk(a.w)||n.ey(a,!0)*2>=n.ghE()
else m=!1
return m},
ey(a,b){return J.tx(a.w,new A.m8(this,b)).gk(0)},
hF(a){return this.ey(a,!1)}}
A.ma.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.a9(b.w)>J.a9(a.w)?b:a},
$S:57}
A.m9.prototype={
$2(a,b){return A.m(a)+this.a.hF(t.B.a(b))},
$S:36}
A.m8.prototype={
$1(a){var s,r,q
t.T.a(a)
s=a.a
if(s!==0&&!A.wy(A.c1(s)))return!1
s=this.a
r=s.b
q=r.bh(a.c,a.d)
if(this.b)s=q>s.c-r.f*0.3&&q<s.d
else s=!0
return s},
$S:6}
A.dL.prototype={
dc(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=new A.bd("")
for(s=a2.length,r=a0.c,q=a0.b,p=!1,o=0;o<a2.length;a2.length===s||(0,A.w)(a2),++o)for(n=A.xe(a2[o]),m=n.$ti,n=new A.au(n,n.gk(0),m.i("au<W.E>")),m=m.i("W.E"),l=!0;n.l();l=f){k=n.d
k=(k==null?m.a(k):k).a
j=k[3]
i=k[2]
h=k[1]
l=l||i
k=B.h.ci(j)
g=A.bj(k.toLowerCase(),"\u201c","\u201d")
k=g.length
f=k===0
if(f)continue
e=A.wy(g)
for(d=!l,c=!p,b=0;b<k;++b){if(b===0)a=!d||!e||c
else a=!1
B.a.p(q,a)
B.a.p(r,h)}a1.a+=g
p=e}B.a.p(q,!0)
s=a1.B(0)
a0.a!==$&&A.dQ()
a0.a=s},
dZ(a,b){return new A.c5(this.j_(a,t.lt.a(b)),t.c1)},
j_(a,b){var s=this
return function(){var r=a,q=b
var p=0,o=2,n=[],m,l,k,j,i,h,g,f,e,d,c
return function $async$dZ(a0,a1,a2){if(a1===1){n.push(a2)
p=o}for(;;)A:switch(p){case 0:c=r.length
if(c===0){p=1
break}m=s.a
m===$&&A.j()
q.$1(m.length*c)
l=B.h.af(m,r),k=t.S,j=s.c,i=t.t,h=c<4,g=s.b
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
return a0.b=A.f5(e,k),1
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
r=J.a9(s[a])
q=a-1
if(!(q>=0&&q<s.length))return A.a(s,q)
b.$1(r*J.a9(s[q]))
r=s.length
if(!(a<r))return A.a(s,a)
p=s[a]
if(!(q<r))return A.a(s,q)
return!J.bI(p,J.y6(s[q]))}}
A.rB.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.x_(A.d0(a).data)
k.toString
s=t.d2.a(k)
r=J.Z(s,"id")
try{k=J.Z(s,"method")
k.toString
A.aq(k)
m=J.Z(s,"request")
m.toString
q=A.CU(this.a,k,t.f.a(m))
p=J.Z(q,"value")
k=t.kG
o=t.p.b(p)?A.b([A.d0(p.buffer)],k):A.b([],k)
v.G.postMessage(A.uu(A.ai(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.aF(l)
v.G.postMessage(A.uu(A.ai(["id",r,"crash",A.N(n)],t.N,t.X)),A.b([],t.kG))}},
$S:180}
A.be.prototype={}
A.kA.prototype={
$1(a){a.toString
return A.ap(a)},
$S:181}
A.tl.prototype={
$1(a){return B.c.aE(A.a3(a),6)},
$S:20}
A.tj.prototype={
$1(a){return A.bT(a)?1:0},
$S:182}
A.tk.prototype={
$1(a){return B.c.aE(A.a3(a),4)},
$S:20}
A.nk.prototype={
$2(a,b){var s,r,q=t.cy
q.a(a)
q.a(b)
q=a.b.a
s=b.b.a
r=B.c.ac(q[1]+q[2],s[1]+s[2])
return r!==0?r:a.a-b.a},
$S:183}
A.nl.prototype={
$1(a){return A.m(a)>65535},
$S:0}
A.o3.prototype={
$1(a){return B.c.aE(a/this.a.d*1000,1)},
$S:20}
A.o1.prototype={
$1(a){return t.iH.a(a).c},
$S:184}
A.o2.prototype={
$2(a,b){return B.h.bT(B.b.fW(a,16),b,"0").toUpperCase()},
$S:185}
A.tn.prototype={
$1(a){var s
A.m(a)
s=this.a.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a].b},
$S:0}
A.nV.prototype={
$1(a){var s,r,q,p,o,n=A.b([],t.u),m=this.a.h(0,a)
m=m==null?null:m.d
if(m==null)m=B.J
s=m.length
r=this.b.a
q=0
for(;q<m.length;m.length===s||(0,A.w)(m),++q){p=m[q]
if(p.a===B.ae){o=A.fk(B.k.ad(A.a2(r,p.b,p.c)))
if(o==null)o=0}else o=0
n.push(o)}return n},
$S:186}
A.nU.prototype={
$1(a){var s=this.a
if(s.h(0,a)==null)s=0
else{s=s.h(0,a)
s.toString
s=this.b.fR(s)}return s},
$S:187}
A.nR.prototype={
$1(a){A.a3(a)
return a>=32&&a<=65535},
$S:11}
A.nS.prototype={
$1(a){A.a3(a)
return a>-2&&a<2},
$S:11}
A.nW.prototype={
$1(a){return B.c.jA(a*1000)/1000},
$S:15}
A.nT.prototype={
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
if(!(j>=0&&j<3))return A.a(B.ax,j)
j=B.ax[j]
if(1>=r)return A.a(m,1)
i=m[1]
if(2>=r)return A.a(m,2)
h=m[2]
if(3>=r)return A.a(m,3)
g=m[3]
if(4>=r)return A.a(m,4)
return new A.be(f.a,s,q+f.c*o,k,l,j,i===1,h===1,g===1,m[4]===1,B.cz)},
$S:188};(function aliases(){var s=J.cP.prototype
s.ha=s.B
s=A.H.prototype
s.ef=s.aj
s=A.e.prototype
s.d9=s.bn
s.d8=s.jE})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"AH","yC",72)
r(J.z.prototype,"gaV","u",3)
r(A.cX.prototype,"giG","p",28)
r(A.cp.prototype,"gaV","u",3)
q(A.bY.prototype,"gbv","v",3)
p(A,"B5","yV",22)
o(A,"B6","Bg",67)
q(A.at.prototype,"gbv","v",3)
q(A.c_.prototype,"gbv","v",3)
r(A.aW.prototype,"gaV","u",3)
r(A.aZ.prototype,"gaV","u",3)
q(A.bB.prototype,"gbv","v",3)
o(A,"C3","zf",30)
o(A,"C4","zg",30)
o(A,"C5","zh",30)
p(A,"wW","BK",5)
s(A,"C8","yH",72)
q(A.eh.prototype,"gbv","v",3)
r(A.bF.prototype,"gaV","u",3)
r(A.H.prototype,"gaV","u",3)
q(A.T.prototype,"gbv","v",3)
o(A,"wX","z2",191)
o(A,"wY","zi",1)
r(A.e.prototype,"gaV","u",3)
n(A,"CG",2,null,["$1$2","$2"],["xi",function(a,b){return A.xi(a,b,t.q)}],42,0)
n(A,"xg",2,null,["$1$2","$2"],["xh",function(a,b){return A.xh(a,b,t.q)}],42,0)
o(A,"C9","wr",16)
p(A,"CD","r9",5)
q(A.X.prototype,"giL","ca",2)
o(A,"xm","u6",3)
m(A.bO.prototype,"gjv",0,4,null,["$4"],["bB"],90,0,0)
o(A,"CI","vM",6)
o(A,"CM","bb",0)
o(A,"uy","b9",0)
o(A,"xo","cz",0)
o(A,"xn","bh",0)
o(A,"CJ","wq",0)
o(A,"xp","AR",0)
o(A,"CL","wu",0)
o(A,"CK","AK",0)
o(A,"CN","D9",1)
s(A,"iO","A0",63)
l(A.S.prototype,"gc9","bh",107)
q(A.h_.prototype,"gjz","e8",118)
q(A.i0.prototype,"gfE","cO",69)
q(A.fu.prototype,"giM","iN",2)
o(A,"xr","ua",142)
o(A,"CV","cB",129)
q(A.b2.prototype,"gj1","j2",24)
q(A.ig.prototype,"giu","bM",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.p,null)
q(A.p,[A.tF,J.hP,A.fn,J.d9,A.dC,A.cX,A.e,A.eA,A.b4,A.T,A.ah,A.H,A.jY,A.au,A.dh,A.bv,A.eU,A.fs,A.dB,A.fp,A.eR,A.A,A.ak,A.bR,A.a6,A.dX,A.cq,A.cj,A.kk,A.jE,A.eT,A.h2,A.jx,A.a0,A.ax,A.f4,A.df,A.fC,A.ee,A.fr,A.iy,A.l_,A.iE,A.bP,A.io,A.iB,A.mc,A.ij,A.cw,A.bz,A.il,A.dD,A.aM,A.ik,A.iw,A.kF,A.fz,A.ip,A.cr,A.fB,A.aA,A.hp,A.eB,A.jh,A.mf,A.bm,A.cH,A.l1,A.i_,A.fq,A.l2,A.cc,A.a4,A.aC,A.iz,A.k1,A.fm,A.bd,A.jD,A.ln,A.hx,A.ji,A.kC,A.kE,A.ja,A.bE,A.lm,A.mb,A.jk,A.kB,A.dj,A.l0,A.hN,A.bn,A.eP,A.ad,A.ce,A.hz,A.cJ,A.e0,A.jb,A.ll,A.jj,A.jI,A.ew,A.hs,A.cY,A.bS,A.e7,A.m6,A.eV,A.c3,A.h7,A.aN,A.hA,A.Q,A.bs,A.X,A.b6,A.fi,A.lr,A.bO,A.jw,A.ag,A.S,A.b7,A.h_,A.cs,A.m3,A.ld,A.a8,A.fo,A.jC,A.dk,A.jK,A.lE,A.ao,A.b1,A.bp,A.i0,A.ls,A.i1,A.lx,A.jS,A.y,A.b2,A.cb,A.a5,A.ig,A.iA,A.bw,A.dL,A.be])
q(J.hP,[J.hR,J.f1,J.f3,J.e2,J.e3,J.de,J.cN])
q(J.f3,[J.cP,J.z,A.cQ,A.fc])
q(J.cP,[J.i3,J.co,J.cg])
r(J.hQ,A.fn)
r(J.js,J.z)
q(J.de,[J.e1,J.f2])
q(A.e,[A.cp,A.I,A.bN,A.O,A.bo,A.dz,A.dA,A.ck,A.dd,A.dF,A.ii,A.ix,A.c5,A.cV,A.eC,A.eD,A.eE,A.eF,A.eG,A.eH,A.eI,A.eJ,A.eK,A.eL,A.eM,A.eN,A.eO,A.eW,A.b_,A.dl,A.dm,A.dn,A.dp,A.dq,A.dr,A.ds,A.dt,A.du,A.dv,A.dw,A.dx,A.ea])
q(A.cp,[A.da,A.h8])
r(A.fx,A.da)
r(A.fw,A.h8)
q(A.b4,[A.hr,A.j1,A.hO,A.hq,A.ic,A.rf,A.rh,A.kW,A.kV,A.mS,A.lb,A.lk,A.jz,A.ry,A.rM,A.rN,A.qz,A.kD,A.iZ,A.iW,A.j4,A.j5,A.rP,A.rO,A.qj,A.qk,A.kI,A.kU,A.kO,A.kN,A.kK,A.kM,A.kJ,A.kQ,A.kR,A.kP,A.kS,A.p7,A.n0,A.mW,A.n1,A.ph,A.pj,A.mE,A.mG,A.mH,A.mI,A.mK,A.nM,A.nO,A.nN,A.o8,A.m7,A.nt,A.nw,A.nC,A.nx,A.ny,A.nz,A.nB,A.nv,A.ns,A.q7,A.q8,A.q6,A.q3,A.q2,A.q5,A.qb,A.qa,A.ob,A.pl,A.pk,A.nH,A.nZ,A.nY,A.pe,A.pc,A.pb,A.p1,A.nQ,A.jZ,A.k_,A.k0,A.ms,A.mn,A.mp,A.mo,A.mr,A.mm,A.mh,A.mi,A.mk,A.ml,A.mj,A.q9,A.rU,A.rS,A.rR,A.rT,A.rQ,A.qM,A.qP,A.qQ,A.qV,A.qX,A.qW,A.qU,A.qR,A.qN,A.lp,A.lq,A.mV,A.mU,A.mD,A.nE,A.nD,A.pn,A.tf,A.th,A.tg,A.oC,A.jF,A.jH,A.jG,A.rV,A.rl,A.rm,A.jP,A.rj,A.rk,A.rF,A.rE,A.oP,A.ri,A.qg,A.re,A.r5,A.r6,A.r1,A.r2,A.r0,A.r3,A.r4,A.qZ,A.r_,A.qu,A.qv,A.qs,A.qt,A.qr,A.qJ,A.t4,A.qB,A.ro,A.qD,A.qC,A.qE,A.qy,A.qw,A.qL,A.qK,A.mX,A.n2,A.mY,A.mZ,A.oR,A.oK,A.oL,A.oM,A.mC,A.mB,A.qd,A.qc,A.oI,A.oH,A.oF,A.oG,A.ni,A.ng,A.nf,A.qI,A.qG,A.qH,A.qF,A.qh,A.rD,A.r8,A.pY,A.pX,A.no,A.nr,A.np,A.nq,A.rp,A.oa,A.rZ,A.rY,A.rW,A.pp,A.pq,A.po,A.pr,A.o_,A.oU,A.oV,A.oW,A.oX,A.nn,A.o0,A.oJ,A.oD,A.oE,A.t0,A.pQ,A.pM,A.pR,A.pN,A.rc,A.kc,A.ke,A.kj,A.kf,A.kg,A.kh,A.ki,A.k3,A.k7,A.k8,A.k9,A.ka,A.rx,A.ru,A.lM,A.lN,A.lO,A.lY,A.lZ,A.m_,A.lV,A.lW,A.lX,A.lJ,A.lL,A.lK,A.lS,A.lT,A.lU,A.m0,A.m1,A.m2,A.oA,A.oB,A.pF,A.pD,A.pE,A.pH,A.m5,A.le,A.lf,A.li,A.lA,A.lB,A.lC,A.t9,A.ta,A.t8,A.pA,A.pC,A.rz,A.p9,A.pa,A.q_,A.q0,A.pJ,A.pK,A.pL,A.o7,A.tb,A.tc,A.rG,A.o9,A.oN,A.oT,A.oS,A.q1,A.oe,A.of,A.ok,A.ot,A.oy,A.ox,A.ol,A.ow,A.ou,A.ov,A.od,A.om,A.on,A.oo,A.op,A.oq,A.oi,A.oj,A.jX,A.qp,A.ql,A.qo,A.p4,A.p5,A.p2,A.p3,A.nd,A.ne,A.n7,A.n6,A.n8,A.n5,A.n9,A.na,A.n4,A.nc,A.n3,A.nF,A.oY,A.oZ,A.p_,A.mL,A.mO,A.mP,A.mQ,A.mR,A.t3,A.t1,A.t2,A.lG,A.td,A.o6,A.t6,A.lv,A.lt,A.lu,A.jN,A.jM,A.kz,A.ky,A.kx,A.kw,A.rH,A.rJ,A.rI,A.t7,A.pV,A.pU,A.pT,A.py,A.pz,A.pw,A.pv,A.nP,A.ly,A.lz,A.nJ,A.nI,A.pt,A.ps,A.nG,A.pI,A.jT,A.rK,A.rL,A.kv,A.ks,A.kt,A.kr,A.kq,A.ko,A.m8,A.rB,A.kA,A.tl,A.tj,A.tk,A.nl,A.o3,A.o1,A.tn,A.nV,A.nU,A.nR,A.nS,A.nW,A.nT])
q(A.hr,[A.kZ,A.j2,A.j8,A.ju,A.rg,A.mT,A.qf,A.lc,A.lj,A.jy,A.jA,A.j7,A.j6,A.qi,A.kT,A.kL,A.pi,A.mJ,A.nK,A.nL,A.p6,A.nA,A.mt,A.mv,A.mu,A.mw,A.mq,A.qS,A.qT,A.qO,A.mA,A.te,A.ti,A.qx,A.qe,A.nh,A.t5,A.rX,A.pg,A.pf,A.kb,A.k5,A.k6,A.rr,A.rs,A.rt,A.rq,A.rv,A.rw,A.lP,A.lQ,A.lR,A.pG,A.m4,A.lg,A.lh,A.lD,A.pB,A.p8,A.pZ,A.og,A.os,A.oc,A.or,A.oh,A.qm,A.qn,A.nb,A.lH,A.lw,A.pW,A.px,A.jU,A.jW,A.t_,A.ku,A.kp,A.ma,A.m9,A.nk,A.o2])
r(A.c7,A.fw)
q(A.T,[A.bY,A.bB,A.eh])
q(A.ah,[A.cO,A.cm,A.hT,A.ie,A.i7,A.im,A.hn,A.bL,A.ft,A.id,A.dy,A.ht])
r(A.ed,A.H)
r(A.az,A.ed)
q(A.I,[A.W,A.ca,A.aa,A.aB,A.aJ,A.dE,A.fA])
q(A.W,[A.bu,A.V,A.aR,A.fy])
r(A.c9,A.bN)
r(A.eQ,A.dz)
r(A.e_,A.ck)
r(A.dZ,A.dd)
q(A.a6,[A.b8,A.aS,A.bg])
q(A.b8,[A.v,A.fH,A.fI,A.cZ,A.ct,A.fJ,A.fK,A.fL,A.dH,A.ej])
q(A.aS,[A.cu,A.fM,A.dI,A.ek,A.fN,A.cv,A.dJ,A.dK,A.fO,A.fP,A.fQ,A.el])
q(A.bg,[A.fR,A.fS,A.fT,A.fU,A.fV,A.fW,A.fX,A.fY,A.fZ])
q(A.dX,[A.at,A.c_])
q(A.cj,[A.dY,A.h0])
q(A.dY,[A.aW,A.aZ])
r(A.cf,A.hO)
q(A.hq,[A.jQ,A.kX,A.kY,A.md,A.l3,A.l7,A.l6,A.l5,A.l4,A.la,A.l9,A.l8,A.kH,A.kG,A.pm,A.hv,A.my,A.iY,A.mF,A.nu,A.q4,A.pd,A.qY,A.n_,A.pO,A.pP,A.pS,A.kd,A.k4,A.lF,A.o5])
r(A.fh,A.cm)
q(A.ic,[A.ib,A.dV])
r(A.dg,A.bB)
r(A.e5,A.cQ)
q(A.fc,[A.f6,A.aQ])
q(A.aQ,[A.fD,A.fF])
r(A.fE,A.fD)
r(A.cR,A.fE)
r(A.fG,A.fF)
r(A.br,A.fG)
q(A.cR,[A.f7,A.f8])
q(A.br,[A.f9,A.fa,A.fb,A.fd,A.fe,A.ff,A.di])
r(A.em,A.im)
r(A.fv,A.il)
r(A.ei,A.eh)
r(A.bF,A.h0)
q(A.aA,[A.iD,A.iC,A.hC,A.ih,A.dc])
r(A.hw,A.eB)
r(A.hU,A.hw)
r(A.hW,A.iD)
r(A.hV,A.iC)
q(A.bL,[A.ci,A.hK])
r(A.mx,A.kC)
r(A.mz,A.kE)
q(A.l1,[A.ef,A.ez,A.bZ,A.aY,A.cL,A.hS,A.jg,A.U,A.h1,A.cS])
q(A.dj,[A.hX,A.cT])
r(A.dT,A.cc)
q(A.dT,[A.hm,A.ex])
r(A.hM,A.hN)
r(A.hB,A.hp)
q(A.dc,[A.iq,A.it,A.iu])
q(A.hB,[A.is,A.iv])
r(A.ir,A.is)
q(A.iv,[A.i8,A.i9])
r(A.hu,A.eO)
r(A.hy,A.ce)
r(A.cK,A.e0)
r(A.jt,A.jb)
q(A.b_,[A.hD,A.hE,A.hF,A.hG,A.hH,A.hI,A.eX,A.eY,A.eZ,A.hJ,A.f_,A.f0])
r(A.c4,A.ao)
r(A.fu,A.i1)
s(A.ed,A.bR)
s(A.h8,A.H)
s(A.fD,A.H)
s(A.fE,A.ak)
s(A.fF,A.H)
s(A.fG,A.ak)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",d:"double",F:"num",n:"String",k:"bool",aC:"Null",i:"List",p:"Object",C:"Map",al:"JSObject"},mangledNames:{},types:["k(c)","c(c)","~(c)","k(p?)","aC(c)","~()","k(ag)","k(S)","d(i<d>)","k(a8)","c(c,c)","k(d)","i<d>(c)","Y(X)","c(S,S)","d(d)","k(i<d>)","k(+end,isNumber,next,room,start,word(d,k,d,d,d,d))","~(bS)","k(+box,points(i<d>,i<p?>?))","n(d)","b6(c)","c()","Y()","p?(p?)","bO(c)","d(S)","~(h7)","~(i<c>)","c(d)","~(~())","k(n)","b6(X)","~(@)","n(c)","d(c)","c(c,S)","~(X)","k(+start,unit,width(d,c,d))","i<c>(X)","k()","k(+(c,c))","0^(0^,0^)<F>","aC()","c?(c)","d(d?,d)","C<c,aN>(X)","i<C<n,p?>>(X)","c(X)","C<n,p?>(X)","aC(X)","Y(c)","~(c,i<d>)","C<n,p?>(n)","~(n)","~(p?,p?)","0&()","S(S,S)","i<ag>(S)","c(+end,isNumber,next,room,start,word(d,k,d,d,d,d),+end,isNumber,next,room,start,word(d,k,d,d,d,d))","aC(@)","k(cs)","k(c?)","c(a8,a8)","~(c,k)","~(c,bS)","d(+isRightToLeft,left,right,text(k,d,d,n))","n(c0)","C<n,p?>(C<n,p?>,C<n,p?>,C<n,p?>)","k(b1)","k(@)","k(bw)","c(@,@)","c(c,c,c,c)","i<b7>(k(S))","~(e<c>,~(i<c>))","+(b2,k)(X)","i<+bounds,type(i<d>?,c)>(c)","Y(n)","cY(c)","n(+dictionary,names,shapes(C<n,p?>,Y,i<n>))","fo()","bp(c)","k(bp)","n?(bp)","c(+end,start,text(c,c,n),+end,start,text(c,c,n))","~(c,cY)","i<+bytes,filter,number(Y,p,c)>(X)","~(c,i<+bounds,type(i<d>?,c)>)","aC(@,cW)","i<d>(d,d,d,d)","~(c,@)","~(i<c>{isTidy:k})","aC(p,cW)","~(c,i<ag>)","C<n,p?>(c)","d(d,C<n,p?>)","~(e<c>)","@(@)","0^(0^(X))<p?>","k(aK<n>)","k(n,p?)","p?(c)","0^(C<c,0^>,p?,0^())<p?>","+borrows,here(k,C<n,c>)(C<n,p?>)","C<n,c>()","aK<n>()","d(d,d)","+end,gaps,origin,start(d,i<d>,d,d)?()","c(+(d,d),+(d,d))","d(ag)","a4<+(c,+family,isBold,isItalic(n,k,k)),c>(a4<+(c,+family,isBold,isItalic(n,k,k)),c>,a4<+(c,+family,isBold,isItalic(n,k,k)),c>)","C<c,aN>(X,e<c>)","@(n)","c(S)","k(i<S>)","k(C<p?,p?>)","c(b7,b7)","e<d>(S)","+(Y,C<c,aN>)({onTop!aK<c>})","+(Y,C<c,aN>)(X)","C<c,aN>(Y,e<c>)","k(k(c))","0^(X,i<c>,0^(X))<p?>","i<d>(e<d>)","c(i<d>,d)","c(+at,bottom,isLine,top(d,d,k,d),+at,bottom,isLine,top(d,d,k,d))","k(+at,bottom,isLine,top(d,d,k,d))","~(n,n)","n(p?)","d(d,i<S>)","k(+end,first,pieces,start(d,S,i<S>,d))","~(~(c,bS))","c(+start,unit,width(d,c,d),+start,unit,width(d,c,d))","k(dj)","c(+(c,a8),+(c,a8))","+box,ids,isAfterGap,text(i<d>,i<c>,k,n)(a8)","c?(c,c)","~(c,aN)","c(a8)","~(+(i<ag>,c,c))","k(k)","e<C<n,p?>>(p?)","~(c,i<c3>)","k(a8,a8)","aK<c>(c)","i<a8>(i<a8>)","k(c,i<+box,points(i<d>,i<p?>?)>)","~(c,i<+box,points(i<d>,i<p?>?)>)","aC(~())","i<d>?(p?)","i<d>(i<d>)","k(+box,points(i<d>,i<@>))","c(be,be)","k(b7)","i<C<n,p?>>(c)","p?(p?,C<n,p?>)","i<p?>(p?,e<c>)","bO?(c)","d(d,b1)","i<p?>(n)","Y?(X)","c(+end,first,pieces,start(d,S,i<S>,d),+end,first,pieces,start(d,S,i<S>,d))","c(+(c,c,Y),+(c,c,Y))","k(+(c,c,Y))","c(c,c,c)","~(n[Y?])","+(b2,b2?)(X)","b2(X)","~(c,c)","ec(c)","p?(n)","c(n)","+(Y,Y)(n[i<c>])","c(a4<c,c>,a4<c,c>)","k(a4<c,c>)","a4<n,p?>(@,@)","c3(p?)","c(c,i<bw>)","k(i<bw>)","~(al)","d(p?)","c(k)","c(+(c,+isRightToLeft,left,right,text(k,d,d,n)),+(c,+isRightToLeft,left,right,text(k,d,d,n)))","d(+start,unicode,width(d,c,d))","n(c,c)","i<d>(n)","d(n)","be(i<d>)","i<+(b6,i<d>)>(c)","@(@,n)","n(n)","d?(c)","d(a8)","~(d,d,d,d{isLine!k})"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.v&&a.b(c.a)&&b.b(c.b),"2;after,before":(a,b)=>c=>c instanceof A.fH&&a.b(c.a)&&b.b(c.b),"2;borrows,here":(a,b)=>c=>c instanceof A.fI&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.cZ&&a.b(c.a)&&b.b(c.b),"2;box,points":(a,b)=>c=>c instanceof A.ct&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.fJ&&a.b(c.a)&&b.b(c.b),"2;bytes,number":(a,b)=>c=>c instanceof A.fK&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.fL&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.dH&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.ej&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.cu&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,number,object":(a,b,c)=>d=>d instanceof A.fM&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,page,value":(a,b,c)=>d=>d instanceof A.dI&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.ek&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;dictionary,names,shapes":(a,b,c)=>d=>d instanceof A.fN&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.cv&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dJ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;font,isDownward,scale":(a,b,c)=>d=>d instanceof A.dK&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;isKnown,isRightToLeft,places":(a,b,c)=>d=>d instanceof A.fO&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;line,picture,rect":(a,b,c)=>d=>d instanceof A.fP&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unicode,width":(a,b,c)=>d=>d instanceof A.fQ&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unit,width":(a,b,c)=>d=>d instanceof A.el&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;at,bottom,isLine,top":a=>b=>b instanceof A.fR&&A.d4(a,b.a),"4;box,ids,isAfterGap,text":a=>b=>b instanceof A.fS&&A.d4(a,b.a),"4;bytes,file,pages,password":a=>b=>b instanceof A.fT&&A.d4(a,b.a),"4;end,first,pieces,start":a=>b=>b instanceof A.fU&&A.d4(a,b.a),"4;end,gaps,origin,start":a=>b=>b instanceof A.fV&&A.d4(a,b.a),"4;isRightToLeft,left,right,text":a=>b=>b instanceof A.fW&&A.d4(a,b.a),"5;end,ids,line,mark,start":a=>b=>b instanceof A.fX&&A.d4(a,b.a),"5;isLine,x1,x2,y1,y2":a=>b=>b instanceof A.fY&&A.d4(a,b.a),"6;end,isNumber,next,room,start,word":a=>b=>b instanceof A.fZ&&A.d4(a,b.a)}}
A.zJ(v.typeUniverse,JSON.parse('{"cg":"cP","i3":"cP","co":"cP","Dl":"cQ","hR":{"k":[],"ab":[]},"f1":{"aC":[],"ab":[]},"f3":{"al":[]},"cP":{"al":[]},"z":{"i":["1"],"I":["1"],"al":[],"e":["1"],"aP":["1"]},"hQ":{"fn":[]},"js":{"z":["1"],"i":["1"],"I":["1"],"al":[],"e":["1"],"aP":["1"]},"d9":{"G":["1"]},"de":{"d":[],"F":[],"bl":["F"]},"e1":{"d":[],"c":[],"F":[],"bl":["F"],"ab":[]},"f2":{"d":[],"F":[],"bl":["F"],"ab":[]},"cN":{"n":[],"bl":["n"],"jL":[],"aP":["@"],"ab":[]},"dC":{"tB":[]},"cX":{"tB":[]},"cp":{"e":["2"]},"eA":{"G":["2"]},"da":{"cp":["1","2"],"e":["2"],"e.E":"2"},"fx":{"da":["1","2"],"cp":["1","2"],"I":["2"],"e":["2"],"e.E":"2"},"fw":{"H":["2"],"i":["2"],"cp":["1","2"],"I":["2"],"e":["2"]},"c7":{"fw":["1","2"],"H":["2"],"i":["2"],"cp":["1","2"],"I":["2"],"e":["2"],"H.E":"2","e.E":"2"},"bY":{"T":["3","4"],"C":["3","4"],"T.K":"3","T.V":"4"},"cO":{"ah":[]},"az":{"H":["c"],"bR":["c"],"i":["c"],"I":["c"],"e":["c"],"H.E":"c","bR.E":"c"},"I":{"e":["1"]},"W":{"I":["1"],"e":["1"]},"bu":{"W":["1"],"I":["1"],"e":["1"],"e.E":"1","W.E":"1"},"au":{"G":["1"]},"bN":{"e":["2"],"e.E":"2"},"c9":{"bN":["1","2"],"I":["2"],"e":["2"],"e.E":"2"},"dh":{"G":["2"]},"V":{"W":["2"],"I":["2"],"e":["2"],"e.E":"2","W.E":"2"},"O":{"e":["1"],"e.E":"1"},"bv":{"G":["1"]},"bo":{"e":["2"],"e.E":"2"},"eU":{"G":["2"]},"dz":{"e":["1"],"e.E":"1"},"eQ":{"dz":["1"],"I":["1"],"e":["1"],"e.E":"1"},"fs":{"G":["1"]},"dA":{"e":["1"],"e.E":"1"},"dB":{"G":["1"]},"ck":{"e":["1"],"e.E":"1"},"e_":{"ck":["1"],"I":["1"],"e":["1"],"e.E":"1"},"fp":{"G":["1"]},"ca":{"I":["1"],"e":["1"],"e.E":"1"},"eR":{"G":["1"]},"dd":{"e":["+(c,1)"],"e.E":"+(c,1)"},"dZ":{"dd":["1"],"I":["+(c,1)"],"e":["+(c,1)"],"e.E":"+(c,1)"},"A":{"G":["+(c,1)"]},"ed":{"H":["1"],"bR":["1"],"i":["1"],"I":["1"],"e":["1"]},"aR":{"W":["1"],"I":["1"],"e":["1"],"e.E":"1","W.E":"1"},"v":{"b8":[],"a6":[]},"fH":{"b8":[],"a6":[]},"fI":{"b8":[],"a6":[]},"cZ":{"b8":[],"a6":[]},"ct":{"b8":[],"a6":[]},"fJ":{"b8":[],"a6":[]},"fK":{"b8":[],"a6":[]},"fL":{"b8":[],"a6":[]},"dH":{"b8":[],"a6":[]},"ej":{"b8":[],"a6":[]},"cu":{"aS":[],"a6":[]},"fM":{"aS":[],"a6":[]},"dI":{"aS":[],"a6":[]},"ek":{"aS":[],"a6":[]},"fN":{"aS":[],"a6":[]},"cv":{"aS":[],"a6":[]},"dJ":{"aS":[],"a6":[]},"dK":{"aS":[],"a6":[]},"fO":{"aS":[],"a6":[]},"fP":{"aS":[],"a6":[]},"fQ":{"aS":[],"a6":[]},"el":{"aS":[],"a6":[]},"fR":{"bg":[],"a6":[]},"fS":{"bg":[],"a6":[]},"fT":{"bg":[],"a6":[]},"fU":{"bg":[],"a6":[]},"fV":{"bg":[],"a6":[]},"fW":{"bg":[],"a6":[]},"fX":{"bg":[],"a6":[]},"fY":{"bg":[],"a6":[]},"fZ":{"bg":[],"a6":[]},"dX":{"C":["1","2"]},"at":{"dX":["1","2"],"C":["1","2"]},"dF":{"e":["1"],"e.E":"1"},"cq":{"G":["1"]},"c_":{"dX":["1","2"],"C":["1","2"]},"dY":{"cj":["1"],"aK":["1"],"I":["1"],"e":["1"]},"aW":{"dY":["1"],"cj":["1"],"aK":["1"],"I":["1"],"e":["1"]},"aZ":{"dY":["1"],"cj":["1"],"aK":["1"],"I":["1"],"e":["1"]},"hO":{"b4":[],"cd":[]},"cf":{"b4":[],"cd":[]},"fh":{"cm":[],"ah":[]},"hT":{"ah":[]},"ie":{"ah":[]},"h2":{"cW":[]},"b4":{"cd":[]},"hq":{"b4":[],"cd":[]},"hr":{"b4":[],"cd":[]},"ic":{"b4":[],"cd":[]},"ib":{"b4":[],"cd":[]},"dV":{"b4":[],"cd":[]},"i7":{"ah":[]},"bB":{"T":["1","2"],"tH":["1","2"],"C":["1","2"],"T.K":"1","T.V":"2"},"aa":{"I":["1"],"e":["1"],"e.E":"1"},"a0":{"G":["1"]},"aB":{"I":["1"],"e":["1"],"e.E":"1"},"ax":{"G":["1"]},"aJ":{"I":["a4<1,2>"],"e":["a4<1,2>"],"e.E":"a4<1,2>"},"f4":{"G":["a4<1,2>"]},"dg":{"bB":["1","2"],"T":["1","2"],"tH":["1","2"],"C":["1","2"],"T.K":"1","T.V":"2"},"b8":{"a6":[]},"aS":{"a6":[]},"bg":{"a6":[]},"df":{"z1":[],"jL":[]},"fC":{"fl":[],"c0":[]},"ii":{"e":["fl"],"e.E":"fl"},"ee":{"G":["fl"]},"fr":{"c0":[]},"ix":{"e":["c0"],"e.E":"c0"},"iy":{"G":["c0"]},"e5":{"cQ":[],"al":[],"ey":[],"ab":[]},"cQ":{"al":[],"ey":[],"ab":[]},"fc":{"al":[]},"iE":{"ey":[]},"f6":{"tA":[],"al":[],"ab":[]},"aQ":{"bq":["1"],"al":[],"aP":["1"]},"cR":{"H":["d"],"aQ":["d"],"i":["d"],"bq":["d"],"I":["d"],"al":[],"aP":["d"],"e":["d"],"ak":["d"]},"br":{"H":["c"],"aQ":["c"],"i":["c"],"bq":["c"],"I":["c"],"al":[],"aP":["c"],"e":["c"],"ak":["c"]},"f7":{"cR":[],"jd":[],"H":["d"],"aQ":["d"],"i":["d"],"bq":["d"],"I":["d"],"al":[],"aP":["d"],"e":["d"],"ak":["d"],"ab":[],"H.E":"d","ak.E":"d"},"f8":{"cR":[],"je":[],"H":["d"],"aQ":["d"],"i":["d"],"bq":["d"],"I":["d"],"al":[],"aP":["d"],"e":["d"],"ak":["d"],"ab":[],"H.E":"d","ak.E":"d"},"f9":{"br":[],"jm":[],"H":["c"],"aQ":["c"],"i":["c"],"bq":["c"],"I":["c"],"al":[],"aP":["c"],"e":["c"],"ak":["c"],"ab":[],"H.E":"c","ak.E":"c"},"fa":{"br":[],"jn":[],"H":["c"],"aQ":["c"],"i":["c"],"bq":["c"],"I":["c"],"al":[],"aP":["c"],"e":["c"],"ak":["c"],"ab":[],"H.E":"c","ak.E":"c"},"fb":{"br":[],"jo":[],"H":["c"],"aQ":["c"],"i":["c"],"bq":["c"],"I":["c"],"al":[],"aP":["c"],"e":["c"],"ak":["c"],"ab":[],"H.E":"c","ak.E":"c"},"fd":{"br":[],"km":[],"H":["c"],"aQ":["c"],"i":["c"],"bq":["c"],"I":["c"],"al":[],"aP":["c"],"e":["c"],"ak":["c"],"ab":[],"H.E":"c","ak.E":"c"},"fe":{"br":[],"ec":[],"H":["c"],"aQ":["c"],"i":["c"],"bq":["c"],"I":["c"],"al":[],"aP":["c"],"e":["c"],"ak":["c"],"ab":[],"H.E":"c","ak.E":"c"},"ff":{"br":[],"kn":[],"H":["c"],"aQ":["c"],"i":["c"],"bq":["c"],"I":["c"],"al":[],"aP":["c"],"e":["c"],"ak":["c"],"ab":[],"H.E":"c","ak.E":"c"},"di":{"br":[],"Y":[],"H":["c"],"aQ":["c"],"i":["c"],"bq":["c"],"I":["c"],"al":[],"aP":["c"],"e":["c"],"ak":["c"],"ab":[],"H.E":"c","ak.E":"c"},"im":{"ah":[]},"em":{"cm":[],"ah":[]},"cw":{"G":["1"]},"c5":{"e":["1"],"e.E":"1"},"bz":{"ah":[]},"fv":{"il":["1"]},"aM":{"db":["1"]},"eh":{"T":["1","2"],"C":["1","2"]},"ei":{"eh":["1","2"],"T":["1","2"],"C":["1","2"],"T.K":"1","T.V":"2"},"dE":{"I":["1"],"e":["1"],"e.E":"1"},"fz":{"G":["1"]},"bF":{"cj":["1"],"vb":["1"],"aK":["1"],"I":["1"],"e":["1"]},"cr":{"G":["1"]},"H":{"i":["1"],"I":["1"],"e":["1"]},"T":{"C":["1","2"]},"fA":{"I":["2"],"e":["2"],"e.E":"2"},"fB":{"G":["2"]},"cj":{"aK":["1"],"I":["1"],"e":["1"]},"h0":{"cj":["1"],"aK":["1"],"I":["1"],"e":["1"]},"iD":{"aA":["n","i<c>"]},"iC":{"aA":["i<c>","n"]},"hp":{"c2":["i<c>"]},"hw":{"eB":["n","i<c>"]},"hC":{"aA":["n","n"],"aA.T":"n"},"hU":{"eB":["n","i<c>"]},"hW":{"aA":["n","i<c>"],"aA.T":"i<c>"},"hV":{"aA":["i<c>","n"],"aA.T":"n"},"ih":{"aA":["n","i<c>"],"aA.T":"i<c>"},"bm":{"bl":["bm"]},"d":{"F":[],"bl":["F"]},"cH":{"bl":["cH"]},"c":{"F":[],"bl":["F"]},"i":{"I":["1"],"e":["1"]},"F":{"bl":["F"]},"fl":{"c0":[]},"aK":{"I":["1"],"e":["1"]},"n":{"bl":["n"],"jL":[]},"hn":{"ah":[]},"cm":{"ah":[]},"bL":{"ah":[]},"ci":{"ah":[]},"hK":{"ci":[],"ah":[]},"ft":{"ah":[]},"id":{"ah":[]},"dy":{"ah":[]},"ht":{"ah":[]},"i_":{"ah":[]},"fq":{"ah":[]},"fy":{"W":["1"],"I":["1"],"e":["1"],"e.E":"1","W.E":"1"},"iz":{"cW":[]},"cV":{"e":["c"],"e.E":"c"},"fm":{"G":["c"]},"jo":{"i":["c"],"I":["c"],"e":["c"]},"Y":{"i":["c"],"I":["c"],"e":["c"]},"kn":{"i":["c"],"I":["c"],"e":["c"]},"jm":{"i":["c"],"I":["c"],"e":["c"]},"km":{"i":["c"],"I":["c"],"e":["c"]},"jn":{"i":["c"],"I":["c"],"e":["c"]},"ec":{"i":["c"],"I":["c"],"e":["c"]},"jd":{"i":["d"],"I":["d"],"e":["d"]},"je":{"i":["d"],"I":["d"],"e":["d"]},"hX":{"dj":[]},"hM":{"hN":[]},"cT":{"dj":[]},"eP":{"c2":["bn"]},"dc":{"aA":["i<c>","bn"]},"hB":{"c2":["i<c>"]},"iq":{"dc":[],"aA":["i<c>","bn"],"aA.T":"bn"},"is":{"c2":["i<c>"]},"ir":{"c2":["i<c>"]},"it":{"dc":[],"aA":["i<c>","bn"],"aA.T":"bn"},"iu":{"dc":[],"aA":["i<c>","bn"],"aA.T":"bn"},"iv":{"c2":["i<c>"]},"i8":{"c2":["i<c>"]},"i9":{"c2":["i<c>"]},"ad":{"G":["F"]},"eC":{"R":[],"e":["F"],"e.E":"F"},"eD":{"R":[],"e":["F"],"e.E":"F"},"eE":{"R":[],"e":["F"],"e.E":"F"},"eF":{"R":[],"e":["F"],"e.E":"F"},"eG":{"R":[],"e":["F"],"e.E":"F"},"eH":{"R":[],"e":["F"],"e.E":"F"},"eI":{"R":[],"e":["F"],"e.E":"F"},"eJ":{"R":[],"e":["F"],"e.E":"F"},"eK":{"R":[],"e":["F"],"e.E":"F"},"eL":{"R":[],"e":["F"],"e.E":"F"},"eM":{"R":[],"e":["F"],"e.E":"F"},"eN":{"R":[],"e":["F"],"e.E":"F"},"eO":{"R":[],"e":["F"],"e.E":"F"},"hu":{"R":[],"e":["F"],"e.E":"F"},"hy":{"ce":[]},"cK":{"e0":[]},"eW":{"e":["L"],"e.E":"L"},"b_":{"e":["L"]},"hD":{"b_":[],"e":["L"],"e.E":"L"},"hE":{"b_":[],"e":["L"],"e.E":"L"},"hF":{"b_":[],"e":["L"],"e.E":"L"},"hG":{"b_":[],"e":["L"],"e.E":"L"},"hH":{"b_":[],"e":["L"],"e.E":"L"},"hI":{"b_":[],"e":["L"],"e.E":"L"},"eX":{"b_":[],"e":["L"],"e.E":"L"},"eY":{"b_":[],"e":["L"],"e.E":"L"},"eZ":{"b_":[],"e":["L"],"e.E":"L"},"hJ":{"b_":[],"e":["L"],"e.E":"L"},"f_":{"b_":[],"e":["L"],"e.E":"L"},"f0":{"b_":[],"e":["L"],"e.E":"L"},"dl":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"dm":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"dn":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"dp":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"dq":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"dr":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"ds":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"dt":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"du":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"dv":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"dw":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"dx":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"ea":{"L":[],"R":[],"e":["F"],"G":["L"],"e.E":"F"},"fu":{"i1":[]},"L":{"R":[],"G":["L"],"e":["F"]}}'))
A.zI(v.typeUniverse,JSON.parse('{"ed":1,"h8":2,"aQ":1,"h0":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aO
return{A:s("bz"),lo:s("ey"),fW:s("tA"),aO:s("ez"),gS:s("az"),k:s("R"),bP:s("bl<@>"),jC:s("at<n,p?>"),O:s("aW<n>"),cs:s("bm"),jS:s("cH"),V:s("I<@>"),mF:s("Q"),W:s("ah"),ga:s("eV"),p3:s("jd"),kI:s("je"),Z:s("cd"),aD:s("c_<aY,c>"),mj:s("c_<c,n>"),R:s("aZ<c>"),e:s("cJ"),lD:s("e0"),id:s("cf<d>"),a7:s("bp"),m6:s("jm"),bW:s("jn"),jx:s("jo"),bx:s("e<C<n,p?>>"),kk:s("e<d>"),e7:s("e<@>"),Y:s("e<c>"),o4:s("z<eV>"),f0:s("z<eW>"),fI:s("z<bp>"),kG:s("z<al>"),k5:s("z<ag>"),cI:s("z<i<ag>>"),c:s("z<i<S>>"),dx:s("z<i<a8>>"),nw:s("z<i<bw>>"),b:s("z<i<d>>"),fC:s("z<i<c>>"),ic:s("z<C<n,p>>"),ke:s("z<C<n,p?>>"),hd:s("z<C<p?,p?>>"),e1:s("z<X>"),aX:s("z<b1>"),aq:s("z<fi>"),bw:s("z<e7>"),gy:s("z<bs>"),cY:s("z<b6>"),pl:s("z<dk>"),kJ:s("z<+box,points(i<d>,i<@>)>"),J:s("z<+box,points(i<d>,i<p?>?)>"),lU:s("z<+(b6,i<d>)>"),jY:s("z<+bytes,dictionary(Y,C<n,p?>)>"),fU:s("z<+(d,d)>"),hV:s("z<+(c,i<d>)>"),hD:s("z<+(c,c)>"),cR:s("z<+bounds,type(i<d>?,c)>"),aA:s("z<+(p?,i<n>)>"),c7:s("z<+(i<ag>,c,c)>"),gY:s("z<+bytes,filter,number(Y,p,c)>"),lr:s("z<+start,unicode,width(d,c,d)>"),ci:s("z<+start,unit,width(d,c,d)>"),i5:s("z<+above,page,value(c,p?,p?)>"),mr:s("z<+above,number,object(c,c?,C<p?,p?>)>"),eL:s("z<+(c,c,Y)>"),hR:s("z<+end,start,text(c,c,n)>"),pa:s("z<+font,isDownward,scale(n?,k,d)>"),nQ:s("z<+line,picture,rect(be?,b6,i<d>)>"),ip:s("z<+isRightToLeft,left,right,text(k,d,d,n)>"),jl:s("z<+at,bottom,isLine,top(d,d,k,d)>"),iP:s("z<+end,first,pieces,start(d,S,i<S>,d)>"),kd:s("z<+isLine,x1,x2,y1,y2(k,d,d,d,d)>"),gC:s("z<+end,ids,line,mark,start(c,i<c>,be(i<d>),c,c)>"),gp:s("z<+end,isNumber,next,room,start,word(d,k,d,d,d,d)>"),cH:s("z<y>"),ne:s("z<aK<c>>"),a5:s("z<c3>"),s:s("z<n>"),D:s("z<b7>"),v:s("z<S>"),h:s("z<Y>"),nk:s("z<be>"),ho:s("z<cs>"),jN:s("z<a8>"),cU:s("z<h_>"),oO:s("z<bw>"),js:s("z<dL>"),d:s("z<k>"),u:s("z<d>"),dG:s("z<@>"),t:s("z<c>"),eU:s("z<C<n,p?>?>"),dM:s("z<p?>"),bz:s("z<aK<c>?>"),oa:s("z<k?>"),kN:s("z<c?>"),a:s("z<F>"),iy:s("aP<@>"),E:s("f1"),bp:s("al"),dY:s("cg"),dX:s("bq<@>"),T:s("ag"),ov:s("i<ag>"),jj:s("i<i<d>>"),fS:s("i<C<n,p?>>"),hv:s("i<+box,points(i<d>,i<p?>?)>"),iU:s("i<+(b6,i<d>)>"),db:s("i<+bounds,type(i<d>?,c)>"),jZ:s("i<+bytes,filter,number(Y,p,c)>"),d4:s("i<+box,ids,isAfterGap,text(i<d>,i<c>,k,n)>"),fL:s("i<+at,bottom,isLine,top(d,d,k,d)>"),jK:s("i<c3>"),bF:s("i<n>"),hI:s("i<S>"),_:s("i<Y>"),af:s("i<a8>"),eN:s("i<bw>"),H:s("i<d>"),j:s("i<@>"),L:s("i<c>"),oT:s("i<F>"),p6:s("a4<c,c>"),aw:s("a4<+(c,+family,isBold,isItalic(n,k,k)),c>"),eB:s("a4<n,p?>"),bS:s("C<n,y>"),dV:s("C<n,c>"),f:s("C<@,@>"),e5:s("C<c,aN>"),mV:s("C<c,c>"),G:s("C<n,p?>"),o_:s("C<c,p?>"),d2:s("C<p?,p?>"),iS:s("V<k,c>"),mK:s("V<d,n>"),nE:s("V<i<d>,d>"),eb:s("e5"),dQ:s("cR"),aj:s("br"),hp:s("di"),P:s("aC"),K:s("p"),nP:s("X"),w:s("b1"),lC:s("cT"),aK:s("e7"),r:s("bO"),C:s("b6"),bJ:s("dk"),b0:s("ci"),nJ:s("Do"),dN:s("+()"),iw:s("+box,points(i<d>,i<@>)"),Q:s("+box,points(i<d>,i<p?>?)"),gk:s("+dictionary,jpeg(C<n,p?>,Y)"),eu:s("+(b2,k)"),iR:s("+(b2,b2?)"),gm:s("+(Y,C<c,aN>)"),du:s("+bytes,dictionary(Y,C<n,p?>)"),hC:s("+borrows,here(k,C<n,c>)"),aL:s("+(d,d)"),kM:s("+height,width(d,d)"),fz:s("+(c,+family,isBold,isItalic(n,k,k))"),cy:s("+(c,+isRightToLeft,left,right,text(k,d,d,n))"),cb:s("+(c,a8)"),m:s("+(c,c)"),nR:s("+bounds,type(i<d>?,c)"),fe:s("+(p?,p?)"),hk:s("+(i<ag>,c,c)"),ms:s("+dictionary,names,shapes(C<n,p?>,Y,i<n>)"),jT:s("+bytes,filter,number(Y,p,c)"),iH:s("+start,unicode,width(d,c,d)"),jI:s("+start,unit,width(d,c,d)"),kW:s("+(c,c,Y)"),cV:s("+end,start,text(c,c,n)"),ac:s("+box,ids,isAfterGap,text(i<d>,i<c>,k,n)"),ce:s("+isRightToLeft,left,right,text(k,d,d,n)"),gJ:s("+at,bottom,isLine,top(d,d,k,d)"),hB:s("+end,first,pieces,start(d,S,i<S>,d)"),g:s("+end,isNumber,next,room,start,word(d,k,d,d,d,d)"),a4:s("y"),lu:s("fl"),fx:s("aR<i<a8>>"),bs:s("aR<c>"),mO:s("cV"),m5:s("b2"),gi:s("aK<n>"),nO:s("aK<c>"),bL:s("c2<bn>"),l:s("cW"),fb:s("c3"),N:s("n"),po:s("n(c0)"),n4:s("n(d)"),pk:s("b7"),B:s("S"),aJ:s("ab"),do:s("cm"),hM:s("km"),mC:s("ec"),nn:s("kn"),p:s("Y"),cx:s("co"),dL:s("O<cs>"),ar:s("O<a8>"),fT:s("O<c>"),dC:s("be"),j_:s("aM<@>"),mp:s("ei<p?,p?>"),fu:s("aN"),cL:s("cs"),hW:s("cY"),x:s("a8"),lZ:s("bw"),n3:s("c5<C<n,p?>>"),c1:s("c5<aK<c>>"),ft:s("dL"),y:s("k"),iW:s("k(p)"),mI:s("k(S)"),o1:s("k(cs)"),gx:s("k(a8)"),U:s("k(c)"),i:s("d"),lg:s("d(i<d>)"),z:s("@"),mY:s("@()"),mq:s("@(p)"),ng:s("@(p,cW)"),S:s("c"),nZ:s("c(k)"),gK:s("db<aC>?"),mU:s("al?"),X:s("p?"),iI:s("bO?"),ls:s("y?"),jv:s("n?"),jt:s("n(c0)?"),nh:s("Y?"),F:s("dD<@,@>?"),nF:s("ip?"),o9:s("k?"),jX:s("d?"),I:s("c?"),n:s("F?"),q:s("F"),o:s("~"),M:s("~()"),fM:s("~(i<c>)"),lt:s("~(c)"),aG:s("~(c,bS)"),l_:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.ca=J.hP.prototype
B.a=J.z.prototype
B.b=J.e1.prototype
B.c=J.de.prototype
B.h=J.cN.prototype
B.cb=J.cg.prototype
B.cc=J.f3.prototype
B.cQ=A.f6.prototype
B.C=A.f7.prototype
B.ad=A.f8.prototype
B.az=A.f9.prototype
B.a6=A.fa.prototype
B.aA=A.fb.prototype
B.u=A.fd.prototype
B.w=A.fe.prototype
B.e=A.di.prototype
B.be=J.i3.prototype
B.aD=J.co.prototype
B.G=new A.ez(0,"littleEndian")
B.U=new A.ez(1,"bigEndian")
B.o=new A.cf(A.xg(),t.id)
B.ai=new A.cf(A.xg(),A.aO("cf<c>"))
B.t=new A.cf(A.CG(),t.id)
B.aE=new A.eR(A.aO("eR<0&>"))
B.V=new A.hx()
B.aj=new A.hx()
B.bo=new A.hA()
B.eD=new A.jh()
B.bp=new A.hC()
B.aF=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.bq=function() {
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
B.bv=function(getTagFallback) {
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
B.br=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bu=function(hooks) {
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
B.bt=function(hooks) {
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
B.bs=function(hooks) {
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
B.aG=function(hooks) { return hooks; }

B.k=new A.hU()
B.p=new A.hW()
B.bw=new A.i_()
B.B=new A.jY()
B.a9=new A.ih()
B.bx=new A.kB()
B.H=new A.kF()
B.aH=new A.iq()
B.by=new A.it()
B.bz=new A.iu()
B.aa=new A.iz()
B.aI=new A.iA()
B.ak=new A.bZ(0,"rgba")
B.aJ=new A.bZ(1,"bgra")
B.aK=new A.bZ(2,"abgr")
B.aL=new A.bZ(3,"argb")
B.al=new A.bZ(4,"rgb")
B.aM=new A.bZ(5,"bgr")
B.aN=new A.bZ(6,"grayAlpha")
B.aO=new A.bZ(7,"red")
B.W=new A.hu(4294967295)
B.bA=new A.cH(0)
B.bB=new A.cH(2e7)
B.dq=new A.U(34,"commentNotAdded")
B.f=s([],t.s)
B.y=new A.Q(B.dq,null,null,null,B.f,null)
B.d2=new A.U(10,"formUnchangeable")
B.bC=new A.Q(B.d2,null,null,null,B.f,null)
B.df=new A.U(24,"pictureNotAdded")
B.X=new A.Q(B.df,null,null,null,B.f,null)
B.dF=new A.U(49,"passwordTooLong")
B.bD=new A.Q(B.dF,null,null,null,B.f,null)
B.d1=new A.U(1,"emptyFile")
B.bE=new A.Q(B.d1,null,null,null,B.f,null)
B.dw=new A.U(40,"orderFailed")
B.bF=new A.Q(B.dw,null,null,null,B.f,null)
B.dl=new A.U(30,"commentLocked")
B.bG=new A.Q(B.dl,null,null,null,B.f,null)
B.dp=new A.U(33,"commentNotRemoved")
B.bH=new A.Q(B.dp,null,null,null,B.f,null)
B.dE=new A.U(48,"passwordLetters")
B.bI=new A.Q(B.dE,null,null,null,B.f,null)
B.x=new A.U(0,"unexpected")
B.bJ=new A.Q(B.x,null,null,null,B.f,"A chosen page has no file.")
B.dh=new A.U(27,"formNotCopied")
B.aP=new A.Q(B.dh,null,null,null,B.f,null)
B.dC=new A.U(46,"isOwnerPassword")
B.bK=new A.Q(B.dC,null,null,null,B.f,null)
B.dD=new A.U(47,"passwordMissing")
B.bL=new A.Q(B.dD,null,null,null,B.f,null)
B.dy=new A.U(42,"formPicturesFixed")
B.bM=new A.Q(B.dy,null,null,null,B.f,null)
B.bN=new A.Q(B.x,null,null,null,B.f,"The next text is missing.")
B.dg=new A.U(25,"pictureTooLarge")
B.bO=new A.Q(B.dg,null,null,null,B.f,null)
B.aC=new A.U(26,"pageUnchangeable")
B.bP=new A.Q(B.aC,null,null,null,B.f,"It has too much text to look through.")
B.d3=new A.U(11,"noMemory")
B.am=new A.Q(B.d3,null,null,null,B.f,null)
B.dJ=new A.U(8,"notWritten")
B.I=new A.Q(B.dJ,null,null,null,B.f,null)
B.bQ=new A.Q(B.x,null,null,null,B.f,"The comment has no place on the page.")
B.bR=new A.Q(B.x,null,null,null,B.f,"The comment has no size on the page.")
B.dz=new A.U(43,"notAllowed")
B.aQ=new A.Q(B.dz,null,null,null,B.f,null)
B.dn=new A.U(32,"commentTextFailed")
B.bS=new A.Q(B.dn,null,null,null,B.f,null)
B.dI=new A.U(7,"pageWithoutSize")
B.bT=new A.Q(B.dI,null,null,null,B.f,null)
B.dt=new A.U(37,"formPagesFixed")
B.an=new A.Q(B.dt,null,null,null,B.f,null)
B.d5=new A.U(13,"formNotFillable")
B.bU=new A.Q(B.d5,null,null,null,B.f,null)
B.bV=new A.Q(B.x,null,null,null,B.f,"A field to fill in is not in this PDF.")
B.E=new A.Q(B.aC,null,null,null,B.f,null)
B.d6=new A.U(14,"noFields")
B.bW=new A.Q(B.d6,null,null,null,B.f,null)
B.ao=new A.Q(B.x,null,null,null,B.f,"The picture is not valid.")
B.dm=new A.U(31,"commentTextLocked")
B.bX=new A.Q(B.dm,null,null,null,B.f,null)
B.bY=new A.Q(B.x,null,null,null,B.f,"The picture has no size on the page.")
B.dK=new A.U(9,"unusualLock")
B.bZ=new A.Q(B.dK,null,null,null,B.f,null)
B.di=new A.U(28,"noCommentsInForm")
B.c_=new A.Q(B.di,null,null,null,B.f,null)
B.ds=new A.U(36,"pageNotCopied")
B.aR=new A.Q(B.ds,null,null,null,B.f,null)
B.dj=new A.U(29,"commentMissing")
B.ab=new A.Q(B.dj,null,null,null,B.f,null)
B.bd=new A.U(4,"unknownProtection")
B.c0=new A.Q(B.bd,null,null,null,B.f,null)
B.aS=new A.Q(B.x,null,null,null,B.f,"There is no such text or picture.")
B.dr=new A.U(35,"noPages")
B.c1=new A.Q(B.dr,null,null,null,B.f,null)
B.dB=new A.U(45,"limitsWouldGetLost")
B.c2=new A.Q(B.dB,null,null,null,B.f,null)
B.c3=new A.Q(B.x,null,null,null,B.f,"Could not make a new PDF.")
B.c4=new A.Q(B.x,null,null,null,B.f,"The page size is not valid.")
B.dA=new A.U(44,"limits")
B.c5=new A.Q(B.dA,null,null,null,B.f,null)
B.d4=new A.U(12,"formNotOpened")
B.Y=new A.Q(B.d4,null,null,null,B.f,null)
B.c6=new A.cc("Invalid Huffman code length",null,null)
B.c7=new A.cc("Incomplete Huffman table",null,null)
B.c8=new A.cc("Oversubscribed Huffman table",null,null)
B.L=new A.aY(0,"uint1")
B.M=new A.aY(1,"uint2")
B.N=new A.aY(10,"float32")
B.O=new A.aY(11,"float64")
B.P=new A.aY(2,"uint4")
B.r=new A.aY(3,"uint8")
B.Z=new A.aY(4,"uint16")
B.a_=new A.aY(5,"uint32")
B.a0=new A.aY(6,"int8")
B.a1=new A.aY(7,"int16")
B.a2=new A.aY(8,"int32")
B.Q=new A.aY(9,"float16")
B.c9=new A.jg(2,"sequence")
B.d=new A.cL(0,"none")
B.l=new A.cL(2,"ascii")
B.i=new A.cL(3,"short")
B.n=new A.cL(4,"long")
B.v=new A.cL(5,"rational")
B.R=new A.cL(7,"undefined")
B.ap=new A.hS(0,"yuv444")
B.cd=new A.hS(1,"yuv420")
B.ce=new A.hV(!1)
B.cf=s([0,0],t.u)
B.cg=s([0,0,0,0],t.u)
B.ch=s([0,0,0,0],t.t)
B.aT=s([16777216,65536,256,1],t.t)
B.ci=s([16,8,0],t.t)
B.cj=s([1,-1],t.t)
B.ck=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.aU=s([252,243,207,63],t.t)
B.cl=s(["0.001","0","0","0.001","0","0"],t.s)
B.aV=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.cm=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.cn=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.co=s([60,62],t.t)
B.aW=s([63,207,243,252],t.t)
B.cp=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.ac=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.cq=s([8,16],t.t)
B.aq=s([8216,8217,8220,8221,8804,8805],t.t)
B.cr=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.aX=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.cs=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.aY=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.F=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.a3=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.ct=s(["Font"],t.s)
B.aZ=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.cu=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.q=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.ar=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.b_=s([1,0,0,1,0,0],t.u)
B.j=s([40,41,91,93,123,125,60,62,171,187,8249,8250],t.t)
B.b0=s([254,253,251,247,239,223,191,127],t.t)
B.cv=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.cw=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.b1=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.b2=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.cx=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.av=s([],t.k5)
B.cA=s([],t.ke)
B.J=s([],t.aX)
B.a5=s([],t.D)
B.au=s([],t.jN)
B.cy=s([],t.u)
B.at=s([],t.t)
B.as=s([],t.dM)
B.a4=s([],t.J)
B.cz=s([],t.ip)
B.aw=s([],t.kd)
B.cB=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.cC=s([0,0,0,0,0,0],t.u)
B.cD=s(["/Page","/Pages"],t.s)
B.z=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.b3=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.b4=s([-1,1],t.t)
B.b5=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.cE=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.ax=s(["plain","serif","fixed"],t.s)
B.cF=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.cG=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.b6=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.b7=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.m=new A.c_([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.ay=new A.c_([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.D={}
B.A=new A.at(B.D,[],t.jC)
B.cH=new A.at(B.D,[],A.aO("at<n,+(c,c)>"))
B.cJ=new A.at(B.D,[],A.aO("at<c,i<ag>>"))
B.cI=new A.at(B.D,[],A.aO("at<c,k>"))
B.b8=new A.at(B.D,[],A.aO("at<c,c>"))
B.cL=new A.at(B.D,[],A.aO("at<c,+dictionary,jpeg(C<n,p?>,Y)>"))
B.cM=new A.at(B.D,[],A.aO("at<c,+height,width(d,d)>"))
B.cK=new A.at(B.D,[],A.aO("at<p?,p?>"))
B.cU={high:0,medium:1,low:2}
B.dQ=new A.dH(200,85)
B.dP=new A.dH(150,75)
B.dO=new A.dH(100,60)
B.cN=new A.at(B.cU,[B.dQ,B.dP,B.dO],A.aO("at<n,+dots,jpeg(c,c)>"))
B.cR={canEdit:0,isScan:1,lines:2,pictures:3}
B.S=new A.at(B.cR,[!1,!1,B.as,B.as],t.jC)
B.cO=new A.c_([B.L,1,B.M,3,B.P,15,B.r,255,B.Z,65535,B.a_,4294967295,B.a0,127,B.a1,32767,B.a2,2147483647,B.Q,1,B.N,1,B.O,1],t.aD)
B.cP=new A.c_([B.L,1,B.M,1,B.P,1,B.r,1,B.Z,2,B.a_,4,B.a0,1,B.a1,2,B.a2,4,B.Q,2,B.N,4,B.O,8],t.aD)
B.ae=new A.cS(0,"number")
B.K=new A.cS(1,"name")
B.aB=new A.cS(2,"string")
B.af=new A.cS(3,"list")
B.b9=new A.cS(4,"dictionary")
B.ba=new A.cS(5,"other")
B.d7=new A.U(15,"fieldNotFillable")
B.d8=new A.U(16,"fieldReadOnly")
B.bb=new A.U(17,"fieldUnchangeable")
B.d9=new A.U(18,"choiceStays")
B.bc=new A.U(19,"letters")
B.da=new A.U(2,"needsPassword")
B.db=new A.U(20,"choiceLetters")
B.dc=new A.U(21,"tooManyLetters")
B.dd=new A.U(22,"textTooLong")
B.de=new A.U(23,"stampHidden")
B.dk=new A.U(3,"wrongPassword")
B.du=new A.U(38,"deleteDamagedPageToo")
B.dv=new A.U(39,"pagesFixedByDamage")
B.dx=new A.U(41,"cropTooSmall")
B.dG=new A.U(5,"notPdf")
B.dH=new A.U(6,"pageDamaged")
B.bf=new A.v(0,0)
B.bg=new A.v(0,!1)
B.dL=new A.v(11,11)
B.dM=new A.v(5,15)
B.dN=new A.v(8,15)
B.cY={ActualText:0,Alt:1,E:2,T:3}
B.bh=new A.aW(B.cY,4,t.O)
B.d_={true:0,false:1,null:2}
B.dR=new A.aW(B.d_,3,t.O)
B.cS={"/Form":0,"/Type3":1}
B.dS=new A.aW(B.cS,2,t.O)
B.dT=new A.aZ([1,3],t.R)
B.dU=new A.aZ([43,45,8722],t.R)
B.bi=new A.aZ([B.Q,B.N,B.O],A.aO("aZ<aY>"))
B.cT={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.dV=new A.aW(B.cT,8,t.O)
B.cV={readPageItems:0,drawWithout:1,editPages:2}
B.dW=new A.aW(B.cV,3,t.O)
B.dX=new A.aZ([3,4,5,6,7,8,11,13,14,17,18,28],t.R)
B.dY=new A.aZ([null,"1"],A.aO("aZ<n?>"))
B.dZ=new A.aZ([40,41,47,60,62,91,93],t.R)
B.e_=new A.aZ([1575,1577,1608,1609,1672,1681,1688],t.R)
B.bj=new A.aZ([3,7],t.R)
B.cW={"/ActualText":0,"/Alt":1,"/E":2}
B.bk=new A.aW(B.cW,3,t.O)
B.T=new A.aW(B.D,0,A.aO("aW<c>"))
B.e0=new A.aZ([44,46,47,58,1548,8260],t.R)
B.d0={"/Sig":0,"/DocTimeStamp":1}
B.e1=new A.aW(B.d0,2,t.O)
B.cZ={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.e2=new A.aW(B.cZ,8,t.O)
B.cX={q:0,Q:1,BT:2,ET:3,Tz:4,Tf:5,BMC:6,BDC:7,EMC:8,Td:9,TD:10,Tm:11,"T*":12,Tj:13,TJ:14,"'":15,'"':16,BI:17,Do:18}
B.e3=new A.aW(B.cX,19,t.O)
B.bl=new A.c4("It is too large.")
B.e4=new A.c4("Lists are too deep.")
B.e5=new A.c4("Its lists are too long.")
B.e6=new A.c4("It has too many instructions.")
B.e7=new A.c4("Marks are too deep.")
B.e8=new A.c4("Too much is in front of an instruction.")
B.e9=A.bX("ey")
B.ea=A.bX("tA")
B.eb=A.bX("jd")
B.ec=A.bX("je")
B.ed=A.bX("jm")
B.ee=A.bX("jn")
B.ef=A.bX("jo")
B.eg=A.bX("p")
B.eh=A.bX("km")
B.ei=A.bX("ec")
B.ej=A.bX("kn")
B.ek=A.bX("Y")
B.el=new A.ao("A description is in another object.")
B.em=new A.ao("It has too many letters.")
B.en=new A.ao("This is not base 85.")
B.bm=new A.ao("A picture has no end.")
B.eo=new A.ao("The last letters are missing.")
B.ep=new A.ao("It is in another file.")
B.eq=new A.ao("It has too many links.")
B.er=new A.ao("This is not a stream.")
B.es=new A.ao("It is damaged.")
B.bn=new A.ao("A string has no end.")
B.et=new A.ao("A list has a wrong bracket.")
B.eu=new A.ao("A list has no end.")
B.ev=new A.ao("A part is missing.")
B.ew=new A.ao("This is not a hex digit.")
B.ex=new A.ao("It is packed like a picture.")
B.ag=new A.ef(0,"none")
B.ey=new A.ef(1,"partial")
B.ez=new A.ef(2,"full")
B.a7=new A.ef(3,"finish")
B.ah=new A.h1(0,"seen")
B.a8=new A.h1(1,"unseen")
B.eA=new A.h1(2,"outline")
B.eB=new A.mx(null)
B.eC=new A.mz(null)})();(function staticFields(){$.lo=null
$.bx=A.b([],A.aO("z<p>"))
$.vv=null
$.jR=0
$.tM=A.B5()
$.uX=null
$.uW=null
$.x6=null
$.wV=null
$.xu=null
$.qA=null
$.rn=null
$.ur=null
$.lI=A.b([],A.aO("z<i<p>?>"))
$.eo=null
$.hb=null
$.hc=null
$.u8=!1
$.ar=B.H
$.cG=A.tS()
$.wP=null
$.u1=null
$.aI=null
$.v2=A.tS()
$.nX=null
$.p0=null
$.o4=null
$.wz=A.x(t.N,t.y)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"Dh","xB",()=>A.ra("_$dart_dartClosure"))
s($,"Dg","iR",()=>A.ra("_$dart_dartClosure_dartJSInterop"))
s($,"DC","dR",()=>A.yR(0))
s($,"DV","xZ",()=>A.b([new J.hQ()],A.aO("z<fn>")))
s($,"Dr","xH",()=>A.cn(A.kl({
toString:function(){return"$receiver$"}})))
s($,"Ds","xI",()=>A.cn(A.kl({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"Dt","xJ",()=>A.cn(A.kl(null)))
s($,"Du","xK",()=>A.cn(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"Dx","xN",()=>A.cn(A.kl(void 0)))
s($,"Dy","xO",()=>A.cn(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"Dw","xM",()=>A.cn(A.vO(null)))
s($,"Dv","xL",()=>A.cn(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"DA","xQ",()=>A.cn(A.vO(void 0)))
s($,"Dz","xP",()=>A.cn(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"DB","uC",()=>A.ze())
s($,"DS","iS",()=>A.hi(B.eg))
s($,"Dp","uB",()=>{A.yX()
return $.jR})
s($,"Dn","xG",()=>{var r=new A.ln(new DataView(new ArrayBuffer(A.A9(8))))
r.hf()
return r})
s($,"Di","xC",()=>A.yi(B.u.gK(A.hY(A.b([1],t.t))),0,null).getInt8(0)===1?B.aj:B.V)
s($,"DJ","uF",()=>A.fg(B.ck))
s($,"DI","tp",()=>A.fg(B.ar))
s($,"DH","xT",()=>A.fg(B.cn))
s($,"DG","uE",()=>A.fg(B.b3))
s($,"DD","uD",()=>A.fg(B.cs))
s($,"DK","uG",()=>A.fg(B.cu))
s($,"DF","xS",()=>A.hY(B.cm))
s($,"DE","xR",()=>A.hY(B.cr))
s($,"DP","tq",()=>A.hY(B.cv))
s($,"DN","uH",()=>A.hY(B.cw))
s($,"DO","xW",()=>A.tZ($.tq(),$.uF(),257,286,15))
s($,"DM","xV",()=>A.tZ($.uH(),$.tp(),0,30,15))
s($,"DL","xU",()=>A.tZ(null,$.xT(),0,19,7))
s($,"Dk","xE",()=>A.tD(B.cG,!1))
s($,"Dj","xD",()=>A.tD(B.cB,!1))
s($,"DU","xY",()=>A.vf(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"DZ","y1",()=>{var r=null,q="ISOSpeed"
return A.ai([11,A.o("ProcessingSoftware",B.l,r),254,A.o("SubfileType",B.n,1),255,A.o("OldSubfileType",B.n,1),256,A.o("ImageWidth",B.n,1),257,A.o("ImageLength",B.n,1),258,A.o("BitsPerSample",B.i,1),259,A.o("Compression",B.i,1),262,A.o("PhotometricInterpretation",B.i,1),263,A.o("Thresholding",B.i,1),264,A.o("CellWidth",B.i,1),265,A.o("CellLength",B.i,1),266,A.o("FillOrder",B.i,1),269,A.o("DocumentName",B.l,r),270,A.o("ImageDescription",B.l,r),271,A.o("Make",B.l,r),272,A.o("Model",B.l,r),273,A.o("StripOffsets",B.n,r),274,A.o("Orientation",B.i,1),277,A.o("SamplesPerPixel",B.i,1),278,A.o("RowsPerStrip",B.n,1),279,A.o("StripByteCounts",B.n,1),280,A.o("MinSampleValue",B.i,1),281,A.o("MaxSampleValue",B.i,1),282,A.o("XResolution",B.v,1),283,A.o("YResolution",B.v,1),284,A.o("PlanarConfiguration",B.i,1),285,A.o("PageName",B.l,r),286,A.o("XPosition",B.v,1),287,A.o("YPosition",B.v,1),290,A.o("GrayResponseUnit",B.i,1),291,A.o("GrayResponseCurve",B.d,r),292,A.o("T4Options",B.d,r),293,A.o("T6Options",B.d,r),296,A.o("ResolutionUnit",B.i,1),297,A.o("PageNumber",B.i,2),300,A.o("ColorResponseUnit",B.d,r),301,A.o("TransferFunction",B.i,768),305,A.o("Software",B.l,r),306,A.o("DateTime",B.l,r),315,A.o("Artist",B.l,r),316,A.o("HostComputer",B.l,r),317,A.o("Predictor",B.i,1),318,A.o("WhitePoint",B.v,2),319,A.o("PrimaryChromaticities",B.v,6),320,A.o("ColorMap",B.i,r),321,A.o("HalftoneHints",B.i,2),322,A.o("TileWidth",B.n,1),323,A.o("TileLength",B.n,1),324,A.o("TileOffsets",B.n,r),325,A.o("TileByteCounts",B.n,r),326,A.o("BadFaxLines",B.d,r),327,A.o("CleanFaxData",B.d,r),328,A.o("ConsecutiveBadFaxLines",B.d,r),332,A.o("InkSet",B.d,r),333,A.o("InkNames",B.d,r),334,A.o("NumberofInks",B.d,r),336,A.o("DotRange",B.d,r),337,A.o("TargetPrinter",B.l,r),338,A.o("ExtraSamples",B.i,r),339,A.o("SampleFormat",B.i,1),340,A.o("SMinSampleValue",B.d,r),341,A.o("SMaxSampleValue",B.d,r),342,A.o("TransferRange",B.d,r),343,A.o("ClipPath",B.d,r),512,A.o("JPEGProc",B.d,r),513,A.o("JPEGInterchangeFormat",B.d,r),514,A.o("JPEGInterchangeFormatLength",B.d,r),529,A.o("YCbCrCoefficients",B.v,3),530,A.o("YCbCrSubSampling",B.i,1),531,A.o("YCbCrPositioning",B.i,1),532,A.o("ReferenceBlackWhite",B.v,6),700,A.o("ApplicationNotes",B.i,1),18246,A.o("Rating",B.i,1),33421,A.o("CFARepeatPatternDim",B.d,r),33422,A.o("CFAPattern",B.d,r),33423,A.o("BatteryLevel",B.d,r),33432,A.o("Copyright",B.l,r),33434,A.o("ExposureTime",B.v,1),33437,A.o("FNumber",B.v,r),33723,A.o("IPTC-NAA",B.n,1),34665,A.o("ExifOffset",B.d,r),34675,A.o("InterColorProfile",B.d,r),34850,A.o("ExposureProgram",B.i,1),34852,A.o("SpectralSensitivity",B.l,r),34853,A.o("GPSOffset",B.d,r),34855,A.o(q,B.n,1),34856,A.o("OECF",B.d,r),34864,A.o("SensitivityType",B.i,1),34866,A.o("RecommendedExposureIndex",B.n,1),34867,A.o(q,B.n,1),36864,A.o("ExifVersion",B.R,r),36867,A.o("DateTimeOriginal",B.l,r),36868,A.o("DateTimeDigitized",B.l,r),36880,A.o("OffsetTime",B.l,r),36881,A.o("OffsetTimeOriginal",B.l,r),36882,A.o("OffsetTimeDigitized",B.l,r),37121,A.o("ComponentsConfiguration",B.R,r),37122,A.o("CompressedBitsPerPixel",B.d,r),37377,A.o("ShutterSpeedValue",B.d,r),37378,A.o("ApertureValue",B.d,r),37379,A.o("BrightnessValue",B.d,r),37380,A.o("ExposureBiasValue",B.d,r),37381,A.o("MaxApertureValue",B.d,r),37382,A.o("SubjectDistance",B.d,r),37383,A.o("MeteringMode",B.d,r),37384,A.o("LightSource",B.d,r),37385,A.o("Flash",B.d,r),37386,A.o("FocalLength",B.d,r),37396,A.o("SubjectArea",B.d,r),37500,A.o("MakerNote",B.R,r),37510,A.o("UserComment",B.R,r),37520,A.o("SubSecTime",B.d,r),37521,A.o("SubSecTimeOriginal",B.d,r),37522,A.o("SubSecTimeDigitized",B.d,r),40091,A.o("XPTitle",B.d,r),40092,A.o("XPComment",B.d,r),40093,A.o("XPAuthor",B.d,r),40094,A.o("XPKeywords",B.d,r),40095,A.o("XPSubject",B.d,r),40960,A.o("FlashPixVersion",B.d,r),40961,A.o("ColorSpace",B.i,1),40962,A.o("ExifImageWidth",B.i,1),40963,A.o("ExifImageLength",B.i,1),40964,A.o("RelatedSoundFile",B.d,r),40965,A.o("InteroperabilityOffset",B.d,r),41483,A.o("FlashEnergy",B.d,r),41484,A.o("SpatialFrequencyResponse",B.d,r),41486,A.o("FocalPlaneXResolution",B.d,r),41487,A.o("FocalPlaneYResolution",B.d,r),41488,A.o("FocalPlaneResolutionUnit",B.d,r),41492,A.o("SubjectLocation",B.d,r),41493,A.o("ExposureIndex",B.d,r),41495,A.o("SensingMethod",B.d,r),41728,A.o("FileSource",B.d,r),41729,A.o("SceneType",B.d,r),41730,A.o("CVAPattern",B.d,r),41985,A.o("CustomRendered",B.d,r),41986,A.o("ExposureMode",B.d,r),41987,A.o("WhiteBalance",B.d,r),41988,A.o("DigitalZoomRatio",B.d,r),41989,A.o("FocalLengthIn35mmFilm",B.d,r),41990,A.o("SceneCaptureType",B.d,r),41991,A.o("GainControl",B.d,r),41992,A.o("Contrast",B.d,r),41993,A.o("Saturation",B.d,r),41994,A.o("Sharpness",B.d,r),41995,A.o("DeviceSettingDescription",B.d,r),41996,A.o("SubjectDistanceRange",B.d,r),42016,A.o("ImageUniqueID",B.d,r),42032,A.o("CameraOwnerName",B.l,r),42033,A.o("BodySerialNumber",B.l,r),42034,A.o("LensSpecification",B.d,r),42035,A.o("LensMake",B.l,r),42036,A.o("LensModel",B.l,r),42037,A.o("LensSerialNumber",B.l,r),42240,A.o("Gamma",B.v,1),50341,A.o("PrintIM",B.d,r),59932,A.o("Padding",B.d,r),59933,A.o("OffsetSchema",B.d,r),65e3,A.o("OwnerName",B.l,r),65001,A.o("SerialNumber",B.l,r)],t.S,A.aO("hz"))})
s($,"DQ","uI",()=>A.yM(1))
s($,"DR","xX",()=>A.zb(B.C.gK($.uI()),0,null))
s($,"De","to",()=>new A.iY().$0())
s($,"Df","xA",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aO("z<ec>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.to(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.yf((A.uU(k)<<24|k<<16|k<<8|A.uU(k)^k)>>>0,m))}j.push(A.vf(p))}return j})
s($,"DW","y_",()=>A.ae("wingding|webding|dingbat|icons(?!ans|erif|lab|cript)|awesome|marlett",!0,!1,!1))
s($,"DT","uJ",()=>A.ae("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$",!0,!1,!1))
s($,"Dm","xF",()=>$.xG())
s($,"DX","y0",()=>A.ae("[\\p{L}\\p{N}\\p{M}]",!0,!1,!0))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.cQ,ArrayBuffer:A.e5,ArrayBufferView:A.fc,DataView:A.f6,Float32Array:A.f7,Float64Array:A.f8,Int16Array:A.f9,Int32Array:A.fa,Int8Array:A.fb,Uint16Array:A.fd,Uint32Array:A.fe,Uint8ClampedArray:A.ff,CanvasPixelArray:A.ff,Uint8Array:A.di})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aQ.$nativeSuperclassTag="ArrayBufferView"
A.fD.$nativeSuperclassTag="ArrayBufferView"
A.fE.$nativeSuperclassTag="ArrayBufferView"
A.cR.$nativeSuperclassTag="ArrayBufferView"
A.fF.$nativeSuperclassTag="ArrayBufferView"
A.fG.$nativeSuperclassTag="ArrayBufferView"
A.br.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.rA
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()