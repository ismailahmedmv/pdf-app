// Built by tool/build_engine_worker.dart. Source a9c7d217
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
if(a[b]!==s){A.z0(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.q8(b)
return new s(c,this)}:function(){if(s===null)s=A.q8(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.q8(a).prototype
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
qj(a,b,c,d){return{i:a,p:b,e:c,x:d}},
oa(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.qf==null){A.yB()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.rz("Return interceptor for "+A.J(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.kv
if(o==null)o=$.kv=A.o9(n)
p=q[o]}if(p!=null)return p
p=A.yI(a)
if(p!=null)return p
if(typeof a=="function")return B.bU
s=Object.getPrototypeOf(a)
if(s==null)return B.b0
if(s===Object.prototype)return B.b0
if(typeof q=="function"){o=$.kv
if(o==null)o=$.kv=A.o9(n)
Object.defineProperty(q,o,{value:B.ar,enumerable:false,writable:true,configurable:true})
return B.ar}return B.ar},
qV(a,b){if(a<0||a>4294967295)throw A.e(A.as(a,0,4294967295,"length",null))
return J.v7(new Array(a),b)},
iQ(a,b){if(a<0)throw A.e(A.aQ("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("z<0>"))},
iP(a,b){if(a<0)throw A.e(A.aQ("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("z<0>"))},
v7(a,b){var s=A.b(a,b.i("z<0>"))
s.$flags=1
return s},
v8(a,b){var s=t.bP
return J.pp(s.a(a),s.a(b))},
qW(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
v9(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.qW(r))break;++b}return b},
va(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.qW(q))break}return b},
cL(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dF.prototype
return J.eF.prototype}if(typeof a=="string")return J.cq.prototype
if(a==null)return J.eE.prototype
if(typeof a=="boolean")return J.hh.prototype
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bX.prototype
if(typeof a=="symbol")return J.dH.prototype
if(typeof a=="bigint")return J.dG.prototype
return a}if(a instanceof A.o)return a
return J.oa(a)},
v(a){if(typeof a=="string")return J.cq.prototype
if(a==null)return a
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bX.prototype
if(typeof a=="symbol")return J.dH.prototype
if(typeof a=="bigint")return J.dG.prototype
return a}if(a instanceof A.o)return a
return J.oa(a)},
aa(a){if(a==null)return a
if(Array.isArray(a))return J.z.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bX.prototype
if(typeof a=="symbol")return J.dH.prototype
if(typeof a=="bigint")return J.dG.prototype
return a}if(a instanceof A.o)return a
return J.oa(a)},
yu(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dF.prototype
return J.eF.prototype}if(a==null)return a
if(!(a instanceof A.o))return J.ca.prototype
return a},
qd(a){if(typeof a=="number")return J.cV.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.ca.prototype
return a},
yv(a){if(typeof a=="number")return J.cV.prototype
if(typeof a=="string")return J.cq.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.ca.prototype
return a},
yw(a){if(typeof a=="string")return J.cq.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.ca.prototype
return a},
ch(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bX.prototype
if(typeof a=="symbol")return J.dH.prototype
if(typeof a=="bigint")return J.dG.prototype
return a}if(a instanceof A.o)return a
return J.oa(a)},
D(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cL(a).S(a,b)},
e7(a){if(typeof a=="number")return-a
return J.yu(a).fp(a)},
W(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.yG(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.v(a).h(a,b)},
e8(a,b,c){return J.aa(a).m(a,b,c)},
b_(a,b){return J.aa(a).p(a,b)},
uA(a,b){return J.aa(a).E(a,b)},
pm(a,b){return J.yw(a).eO(a,b)},
pn(a,b){return J.aa(a).Z(a,b)},
ig(a){return J.ch(a).eQ(a)},
qx(a,b,c){return J.ch(a).cl(a,b,c)},
uB(a){return J.ch(a).eS(a)},
uC(a,b,c){return J.ch(a).cm(a,b,c)},
uD(a){return J.ch(a).eT(a)},
uE(a,b,c){return J.ch(a).eU(a,b,c)},
qy(a){return J.ch(a).eV(a)},
po(a,b,c){return J.ch(a).cn(a,b,c)},
bt(a){return J.ch(a).eW(a)},
bu(a,b,c){return J.ch(a).co(a,b,c)},
qz(a,b){return J.aa(a).cp(a,b)},
qA(a){return J.qd(a).aN(a)},
pp(a,b){return J.yv(a).ai(a,b)},
qB(a,b){return J.v(a).C(a,b)},
ih(a,b){return J.aa(a).a0(a,b)},
uF(a,b){return J.aa(a).ab(a,b)},
uG(a,b,c){return J.aa(a).cr(a,b,c)},
qC(a){return J.qd(a).bk(a)},
qD(a,b){return J.aa(a).a8(a,b)},
cN(a){return J.aa(a).gW(a)},
b5(a){return J.cL(a).gG(a)},
qE(a){return J.v(a).gJ(a)},
w(a){return J.aa(a).gq(a)},
pq(a){return J.aa(a).gR(a)},
aq(a){return J.v(a).gk(a)},
uH(a){return J.aa(a).gff(a)},
uI(a){return J.cL(a).gaj(a)},
uJ(a,b,c){return J.aa(a).c8(a,b,c)},
ii(a,b,c){return J.aa(a).aT(a,b,c)},
uK(a,b){return J.v(a).sk(a,b)},
uL(a,b,c,d,e){return J.aa(a).ad(a,b,c,d,e)},
dw(a,b){return J.aa(a).az(a,b)},
qF(a,b){return J.aa(a).al(a,b)},
uM(a,b){return J.aa(a).cG(a,b)},
pr(a){return J.qd(a).v(a)},
ci(a){return J.cL(a).A(a)},
hf:function hf(){},
hh:function hh(){},
eE:function eE(){},
eG:function eG(){},
cs:function cs(){},
hu:function hu(){},
ca:function ca(){},
bX:function bX(){},
dG:function dG(){},
dH:function dH(){},
z:function z(a){this.$ti=a},
hg:function hg(){},
iR:function iR(a){this.$ti=a},
cP:function cP(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cV:function cV(){},
dF:function dF(){},
eF:function eF(){},
cq:function cq(){}},A={pz:function pz(){},
dz(a,b,c){if(t.D.b(a))return new A.f8(a,b.i("@<0>").K(c).i("f8<1,2>"))
return new A.cQ(a,b.i("@<0>").K(c).i("cQ<1,2>"))},
qY(a){return new A.cr("Field '"+a+"' has been assigned during initialization.")},
iU(a){return new A.cr("Field '"+a+"' has not been initialized.")},
vc(a){return new A.cr("Field '"+a+"' has already been initialized.")},
c6(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
jq(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
i6(a,b,c){return a},
qg(a){var s,r
for(s=$.bg.length,r=0;r<s;++r)if(a===$.bg[r])return!0
return!1},
bo(a,b,c,d){A.aC(b,"start")
if(c!=null){A.aC(c,"end")
if(b>c)A.r(A.as(b,0,c,"start",null))}return new A.c5(a,b,c,d.i("c5<0>"))},
j0(a,b,c,d){if(t.D.b(a))return new A.bP(a,b,c.i("@<0>").K(d).i("bP<1,2>"))
return new A.c_(a,b,c.i("@<0>").K(d).i("c_<1,2>"))},
rw(a,b,c){var s="count"
if(t.D.b(a)){A.ea(b,s,t.S)
A.aC(b,s)
return new A.dD(a,b,c.i("dD<0>"))}A.ea(b,s,t.S)
A.aC(b,s)
return new A.c3(a,b,c.i("c3<0>"))},
al(a,b,c){return new A.dC(a,b,c.i("dC<0>"))},
U(){return new A.de("No element")},
v5(){return new A.de("Too many elements")},
qS(){return new A.de("Too few elements")},
hC(a,b,c,d,e){if(c-b<=32)A.vC(a,b,c,d,e)
else A.vB(a,b,c,d,e)},
vC(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.v(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.aw()
o=o>0}else o=!1
if(!o)break
n=p-1
r.m(a,p,r.h(a,n))
p=n}r.m(a,p,q)}},
vB(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.b.a1(a5-a4+1,6),i=a4+j,h=a5-j,g=B.b.a1(a4+a5,2),f=g-j,e=g+j,d=J.v(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
if(typeof a2!=="number")return a2.aw()
if(a2>0){s=b
b=c
c=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aw()
if(a2>0){s=a1
a1=a0
a0=s}a2=a6.$2(c,a)
if(typeof a2!=="number")return a2.aw()
if(a2>0){s=a
a=c
c=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aw()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(c,a0)
if(typeof a2!=="number")return a2.aw()
if(a2>0){s=a0
a0=c
c=s}a2=a6.$2(a,a0)
if(typeof a2!=="number")return a2.aw()
if(a2>0){s=a0
a0=a
a=s}a2=a6.$2(b,a1)
if(typeof a2!=="number")return a2.aw()
if(a2>0){s=a1
a1=b
b=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aw()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aw()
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
A.hC(a3,a4,r-2,a6,a7)
A.hC(a3,q+2,a5,a6,a7)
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
break}}A.hC(a3,r,q,a6,a7)}else A.hC(a3,r,q,a6,a7)},
dg:function dg(a){this.a=0
this.b=a},
cA:function cA(a){this.a=0
this.b=a},
cB:function cB(){},
ed:function ed(a,b){this.a=a
this.$ti=b},
cQ:function cQ(a,b){this.a=a
this.$ti=b},
f8:function f8(a,b){this.a=a
this.$ti=b},
f7:function f7(){},
k7:function k7(a,b){this.a=a
this.b=b},
bN:function bN(a,b){this.a=a
this.$ti=b},
bH:function bH(a,b){this.a=a
this.$ti=b},
ir:function ir(a,b){this.a=a
this.b=b},
iq:function iq(a){this.a=a},
cr:function cr(a){this.a=a},
au:function au(a){this.a=a},
jl:function jl(){},
G:function G(){},
a3:function a3(){},
c5:function c5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
aU:function aU(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c_:function c_(a,b,c){this.a=a
this.b=b
this.$ti=c},
bP:function bP(a,b,c){this.a=a
this.b=b
this.$ti=c},
cZ:function cZ(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a9:function a9(a,b,c){this.a=a
this.b=b
this.$ti=c},
a1:function a1(a,b,c){this.a=a
this.b=b
this.$ti=c},
bB:function bB(a,b,c){this.a=a
this.b=b
this.$ti=c},
bR:function bR(a,b,c){this.a=a
this.b=b
this.$ti=c},
ew:function ew(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
f3:function f3(a,b,c){this.a=a
this.b=b
this.$ti=c},
df:function df(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
c3:function c3(a,b,c){this.a=a
this.b=b
this.$ti=c},
dD:function dD(a,b,c){this.a=a
this.b=b
this.$ti=c},
f0:function f0(a,b,c){this.a=a
this.b=b
this.$ti=c},
bQ:function bQ(a){this.$ti=a},
et:function et(a){this.$ti=a},
cT:function cT(a,b,c){this.a=a
this.b=b
this.$ti=c},
dC:function dC(a,b,c){this.a=a
this.b=b
this.$ti=c},
Q:function Q(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
af:function af(){},
bA:function bA(){},
dR:function dR(){},
bd:function bd(a,b){this.a=a
this.$ti=b},
fC:function fC(){},
pw(){throw A.e(A.aD("Cannot modify unmodifiable Map"))},
uX(){throw A.e(A.aD("Cannot modify constant Set"))},
u7(a){var s=A.u6(a)
if(s!=null)return s
return"minified:"+a},
yG(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
J(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ci(a)
return s},
eW(a){var s,r=$.ri
if(r==null)r=$.ri=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
eX(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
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
hx(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.h.dP(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
hw(a){var s,r,q,p
if(a instanceof A.o)return A.aY(A.ac(a),null)
s=J.cL(a)
if(s===B.bT||s===B.bV||t.cx.b(a)){r=B.at(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aY(A.ac(a),null)},
rp(a){var s,r,q
if(a==null||typeof a=="number"||A.mn(a))return J.ci(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aR)return a.A(0)
if(a instanceof A.a5)return a.eH(!0)
s=$.uy()
for(r=0;r<1;++r){q=s[r].iO(a)
if(q!=null)return q}return"Instance of '"+A.hw(a)+"'"},
vr(){return Date.now()},
vt(){var s,r
if($.jf!==0)return
$.jf=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.jf=1e6
$.pG=new A.je(r)},
rh(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
vu(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.I)(a),++r){q=a[r]
if(!A.dr(q))throw A.e(A.cK(q))
if(q<=65535)B.a.p(p,q)
else if(q<=1114111){B.a.p(p,55296+(B.b.B(q-65536,10)&1023))
B.a.p(p,56320+(q&1023))}else throw A.e(A.cK(q))}return A.rh(p)},
rq(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.dr(q))throw A.e(A.cK(q))
if(q<0)throw A.e(A.cK(q))
if(q>65535)return A.vu(a)}return A.rh(a)},
vv(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
dP(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.B(s,10)|55296)>>>0,s&1023|56320)}}throw A.e(A.as(a,0,1114111,null,null))},
rs(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.b.a9(h,1000)
g+=B.b.a1(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
bc(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
hv(a){return a.c?A.bc(a).getUTCFullYear()+0:A.bc(a).getFullYear()+0},
rn(a){return a.c?A.bc(a).getUTCMonth()+1:A.bc(a).getMonth()+1},
rj(a){return a.c?A.bc(a).getUTCDate()+0:A.bc(a).getDate()+0},
rk(a){return a.c?A.bc(a).getUTCHours()+0:A.bc(a).getHours()+0},
rm(a){return a.c?A.bc(a).getUTCMinutes()+0:A.bc(a).getMinutes()+0},
ro(a){return a.c?A.bc(a).getUTCSeconds()+0:A.bc(a).getSeconds()+0},
rl(a){return a.c?A.bc(a).getUTCMilliseconds()+0:A.bc(a).getMilliseconds()+0},
vs(a){var s=a.$thrownJsError
if(s==null)return null
return A.dt(s)},
rr(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.ap(a,s)
a.$thrownJsError=s
s.stack=b.A(0)}},
H(a){throw A.e(A.cK(a))},
a(a,b){if(a==null)J.aq(a)
throw A.e(A.i7(a,b))},
i7(a,b){var s,r="index"
if(!A.dr(b))return new A.bv(!0,b,r,null)
s=A.l(J.aq(a))
if(b<0||b>=s)return A.hb(b,s,a,null,r)
return A.jj(b,r)},
yk(a,b,c){if(a>c)return A.as(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.as(b,a,c,"end",null)
return new A.bv(!0,b,"end",null)},
cK(a){return new A.bv(!0,a,null,null)},
aZ(a){return a},
e(a){return A.ap(a,new Error())},
ap(a,b){var s
if(a==null)a=new A.c8()
b.dartException=a
s=A.z1
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
z1(){return J.ci(this.dartException)},
r(a,b){throw A.ap(a,b==null?new Error():b)},
i(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.r(A.wE(a,b,c),s)},
wE(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.f4("'"+s+"': Cannot "+o+" "+l+k+n)},
I(a){throw A.e(A.a8(a))},
c9(a){var s,r,q,p,o,n
a=A.u3(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.jB(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
jC(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
ry(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
pA(a,b){var s=b==null,r=s?null:b.method
return new A.hj(a,r,s?null:b.receiver)},
aI(a){var s
if(a==null)return new A.j2(a)
if(a instanceof A.ev){s=a.a
return A.cM(a,s==null?A.fD(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.cM(a,a.dartException)
return A.y_(a)},
cM(a,b){if(t.Q.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
y_(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.B(r,16)&8191)===10)switch(q){case 438:return A.cM(a,A.pA(A.J(s)+" (Error "+q+")",null))
case 445:case 5007:A.J(s)
return A.cM(a,new A.eU())}}if(a instanceof TypeError){p=$.ug()
o=$.uh()
n=$.ui()
m=$.uj()
l=$.um()
k=$.un()
j=$.ul()
$.uk()
i=$.up()
h=$.uo()
g=p.b0(s)
if(g!=null)return A.cM(a,A.pA(A.ao(s),g))
else{g=o.b0(s)
if(g!=null){g.method="call"
return A.cM(a,A.pA(A.ao(s),g))}else if(n.b0(s)!=null||m.b0(s)!=null||l.b0(s)!=null||k.b0(s)!=null||j.b0(s)!=null||m.b0(s)!=null||i.b0(s)!=null||h.b0(s)!=null){A.ao(s)
return A.cM(a,new A.eU())}}return A.cM(a,new A.hG(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.f1()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cM(a,new A.bv(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.f1()
return a},
dt(a){var s
if(a instanceof A.ev)return a.b
if(a==null)return new A.fw(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.fw(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
fM(a){if(a==null)return J.b5(a)
if(typeof a=="object")return A.eW(a)
return J.b5(a)},
ye(a){if(typeof a=="number")return B.c.gG(a)
if(a instanceof A.i_)return A.eW(a)
if(a instanceof A.a5)return a.gG(a)
return A.fM(a)},
tH(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
yq(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
x4(a,b,c,d,e,f){t.Z.a(a)
switch(A.l(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.kb("Unsupported number of arguments for wrapped closure"))},
e3(a,b){var s=a.$identity
if(!!s)return s
s=A.yf(a,b)
a.$identity=s
return s},
yf(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.x4)},
uV(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.hD().constructor.prototype):Object.create(new A.dy(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.qL(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.uR(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.qL(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
uR(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.uO)}throw A.e("Error in functionType of tearoff")},
uS(a,b,c,d){var s=A.qK
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
qL(a,b,c,d){if(c)return A.uU(a,b,d)
return A.uS(b.length,d,a,b)},
uT(a,b,c,d){var s=A.qK,r=A.uP
switch(b?-1:a){case 0:throw A.e(new A.hz("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
uU(a,b,c){var s,r
if($.qI==null)$.qI=A.qH("interceptor")
if($.qJ==null)$.qJ=A.qH("receiver")
s=b.length
r=A.uT(s,c,a,b)
return r},
q8(a){return A.uV(a)},
uO(a,b){return A.fA(v.typeUniverse,A.ac(a.a),b)},
qK(a){return a.a},
uP(a){return a.b},
qH(a){var s,r,q,p=new A.dy("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aQ("Field name "+a+" not found.",null))},
o9(a){return v.getIsolateTag(a)},
zO(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
yI(a){var s,r,q,p,o,n=A.ao($.tK.$1(a)),m=$.nB[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.om[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fE($.ty.$2(a,n))
if(q!=null){m=$.nB[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.om[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.oy(s)
$.nB[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.om[n]=s
return s}if(p==="-"){o=A.oy(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.u_(a,s)
if(p==="*")throw A.e(A.rz(n))
if(v.leafTags[n]===true){o=A.oy(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.u_(a,s)},
u_(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.qj(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
oy(a){return J.qj(a,!1,null,!!a.$iba)},
yJ(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.oy(s)
else return J.qj(s,c,null,null)},
yB(){if(!0===$.qf)return
$.qf=!0
A.yC()},
yC(){var s,r,q,p,o,n,m,l
$.nB=Object.create(null)
$.om=Object.create(null)
A.yA()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.u2.$1(o)
if(n!=null){m=A.yJ(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
yA(){var s,r,q,p,o,n,m=B.b9()
m=A.e1(B.ba,A.e1(B.bb,A.e1(B.au,A.e1(B.au,A.e1(B.bc,A.e1(B.bd,A.e1(B.be(B.at),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.tK=new A.oe(p)
$.ty=new A.of(o)
$.u2=new A.og(n)},
e1(a,b){return a(b)||b},
w2(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.D(r,b[s]))return!1}return!0},
yh(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
qX(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.iE("Illegal RegExp pattern ("+String(o)+")",a,null))},
yX(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.cW){s=B.h.av(a,c)
return b.b.test(s)}else return!J.pm(b,B.h.av(a,c)).gJ(0)},
tG(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
u3(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
b4(a,b,c){var s
if(typeof b=="string")return A.yZ(a,b,c)
if(b instanceof A.cW){s=b.gen()
s.lastIndex=0
return a.replace(s,A.tG(c))}return A.yY(a,b,c)},
yY(a,b,c){var s,r,q,p
for(s=J.pm(b,a),s=s.gq(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gcN())+c
r=p.gcq()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
yZ(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.u3(b),"g"),A.tG(c))},
u:function u(a,b){this.a=a
this.b=b},
fi:function fi(a,b){this.a=a
this.b=b},
cD:function cD(a,b){this.a=a
this.b=b},
fj:function fj(a,b){this.a=a
this.b=b},
fk:function fk(a,b){this.a=a
this.b=b},
fl:function fl(a,b){this.a=a
this.b=b},
dl:function dl(a,b){this.a=a
this.b=b},
dW:function dW(a,b){this.a=a
this.b=b},
fm:function fm(a,b){this.a=a
this.b=b},
dm:function dm(a,b,c){this.a=a
this.b=b
this.c=c},
fn:function fn(a,b,c){this.a=a
this.b=b
this.c=c},
dn:function dn(a,b,c){this.a=a
this.b=b
this.c=c},
dX:function dX(a,b,c){this.a=a
this.b=b
this.c=c},
fo:function fo(a,b,c){this.a=a
this.b=b
this.c=c},
ce:function ce(a,b,c){this.a=a
this.b=b
this.c=c},
dY:function dY(a,b,c){this.a=a
this.b=b
this.c=c},
dp:function dp(a,b,c){this.a=a
this.b=b
this.c=c},
fp:function fp(a,b,c){this.a=a
this.b=b
this.c=c},
fq:function fq(a,b,c){this.a=a
this.b=b
this.c=c},
fr:function fr(a){this.a=a},
fs:function fs(a){this.a=a},
ft:function ft(a){this.a=a},
fu:function fu(a){this.a=a},
dA:function dA(){},
ix:function ix(a,b,c){this.a=a
this.b=b
this.c=c},
ax:function ax(a,b,c){this.a=a
this.b=b
this.$ti=c},
dj:function dj(a,b){this.a=a
this.$ti=b},
cb:function cb(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bJ:function bJ(a,b){this.a=a
this.$ti=b},
dB:function dB(){},
aS:function aS(a,b,c){this.a=a
this.b=b
this.$ti=c},
bj:function bj(a,b){this.a=a
this.$ti=b},
he:function he(){},
bW:function bW(a,b){this.a=a
this.$ti=b},
je:function je(a){this.a=a},
f_:function f_(){},
jB:function jB(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eU:function eU(){},
hj:function hj(a,b,c){this.a=a
this.b=b
this.c=c},
hG:function hG(a){this.a=a},
j2:function j2(a){this.a=a},
ev:function ev(a,b){this.a=a
this.b=b},
fw:function fw(a){this.a=a
this.b=null},
aR:function aR(){},
fS:function fS(){},
fT:function fT(){},
hE:function hE(){},
hD:function hD(){},
dy:function dy(a,b){this.a=a
this.b=b},
hz:function hz(a){this.a=a},
bk:function bk(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iT:function iT(a){this.a=a},
iW:function iW(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a_:function a_(a,b){this.a=a
this.$ti=b},
V:function V(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aB:function aB(a,b){this.a=a
this.$ti=b},
aK:function aK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aA:function aA(a,b){this.a=a
this.$ti=b},
cY:function cY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cX:function cX(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
oe:function oe(a){this.a=a},
of:function of(a){this.a=a},
og:function og(a){this.a=a},
a5:function a5(){},
b1:function b1(){},
aX:function aX(){},
cd:function cd(){},
cW:function cW(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
fd:function fd(a){this.b=a},
hI:function hI(a,b,c){this.a=a
this.b=b
this.c=c},
hJ:function hJ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
f2:function f2(a,b){this.a=a
this.c=b},
hX:function hX(a,b,c){this.a=a
this.b=b
this.c=c},
hY:function hY(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
z0(a){throw A.ap(A.qY(a),new Error())},
h(){throw A.ap(A.iU(""),new Error())},
ic(){throw A.ap(A.vc(""),new Error())},
e6(){throw A.ap(A.qY(""),new Error())},
pJ(){var s=new A.k8()
return s.b=s},
k8:function k8(){this.b=null},
wA(a){return a},
bD(a,b,c){},
K(a){var s,r,q
if(t.iy.b(a))return a
s=J.v(a)
r=A.eI(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.a.m(r,q,s.h(a,q))
return r},
vh(a,b,c){A.bD(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
vi(a){return new Float32Array(a)},
vj(a,b,c){A.bD(a,b,c)
c=B.b.a1(a.byteLength-b,4)
return new Float32Array(a,b,c)},
vk(a,b,c){A.bD(a,b,c)
c=B.b.a1(a.byteLength-b,8)
return new Float64Array(a,b,c)},
ho(a){return new Uint16Array(A.K(a))},
vl(a,b,c){A.bD(a,b,c)
if(c==null)c=B.b.a1(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
r2(a){return new Uint32Array(A.K(a))},
vm(a,b,c){A.bD(a,b,c)
if(c==null)c=B.b.a1(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
vn(a){return new Uint8Array(a)},
eT(a){return new Uint8Array(A.K(a))},
r3(a,b,c){A.bD(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
cf(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.i7(b,a))},
bM(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.yk(a,b,c))
if(b==null)return c
return b},
ct:function ct(){},
dJ:function dJ(){},
eP:function eP(){},
i2:function i2(a){this.a=a},
eJ:function eJ(){},
aL:function aL(){},
cu:function cu(){},
bb:function bb(){},
eK:function eK(){},
eL:function eL(){},
eM:function eM(){},
eN:function eN(){},
eO:function eO(){},
eQ:function eQ(){},
eR:function eR(){},
eS:function eS(){},
d_:function d_(){},
fe:function fe(){},
ff:function ff(){},
fg:function fg(){},
fh:function fh(){},
pH(a,b){var s=b.c
return s==null?b.c=A.fy(a,"cR",[b.x]):s},
rv(a){var s=a.w
if(s===6||s===7)return A.rv(a.x)
return s===11||s===12},
vA(a){return a.as},
oD(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aH(a){return A.kQ(v.typeUniverse,a,!1)},
yF(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cI(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cI(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cI(a1,s,a3,a4)
if(r===s)return a2
return A.rM(a1,r,!0)
case 7:s=a2.x
r=A.cI(a1,s,a3,a4)
if(r===s)return a2
return A.rL(a1,r,!0)
case 8:q=a2.y
p=A.e0(a1,q,a3,a4)
if(p===q)return a2
return A.fy(a1,a2.x,p)
case 9:o=a2.x
n=A.cI(a1,o,a3,a4)
m=a2.y
l=A.e0(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.pR(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.e0(a1,j,a3,a4)
if(i===j)return a2
return A.rN(a1,k,i)
case 11:h=a2.x
g=A.cI(a1,h,a3,a4)
f=a2.y
e=A.xV(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.rK(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.e0(a1,d,a3,a4)
o=a2.x
n=A.cI(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.pS(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.fQ("Attempted to substitute unexpected RTI kind "+a0))}},
e0(a,b,c,d){var s,r,q,p,o=b.length,n=A.kS(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cI(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
xW(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.kS(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cI(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
xV(a,b,c,d){var s,r=b.a,q=A.e0(a,r,c,d),p=b.b,o=A.e0(a,p,c,d),n=b.c,m=A.xW(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.hO()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
nr(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.yy(s)
return a.$S()}return null},
yE(a,b){var s
if(A.rv(b))if(a instanceof A.aR){s=A.nr(a)
if(s!=null)return s}return A.ac(a)},
ac(a){if(a instanceof A.o)return A.f(a)
if(Array.isArray(a))return A.T(a)
return A.pX(J.cL(a))},
T(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
f(a){var s=a.$ti
return s!=null?s:A.pX(a)},
pX(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.x0(a,s)},
x0(a,b){var s=a instanceof A.aR?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.wc(v.typeUniverse,s.name)
b.$ccache=r
return r},
yy(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.kQ(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
yx(a){return A.cg(A.f(a))},
qe(a){var s=A.nr(a)
return A.cg(s==null?A.ac(a):s)},
q4(a){var s
if(a instanceof A.a5)return A.yo(a.$r,a.cf())
s=a instanceof A.aR?A.nr(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.uI(a).a
if(Array.isArray(a))return A.T(a)
return A.ac(a)},
cg(a){var s=a.r
return s==null?a.r=new A.i_(a):s},
yo(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.fA(v.typeUniverse,A.q4(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.rP(v.typeUniverse,s,A.q4(q[r]))}return A.fA(v.typeUniverse,s,a)},
bG(a){return A.cg(A.kQ(v.typeUniverse,a,!1))},
x_(a){var s=this
s.b=A.xR(s)
return s.b(a)},
xR(a){var s,r,q,p,o
if(a===t.K)return A.xd
if(A.du(a))return A.xi
s=a.w
if(s===6)return A.wT
if(s===1)return A.te
if(s===7)return A.x7
r=A.xQ(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.du)){a.f="$i"+q
if(q==="m")return A.xb
if(a===t.bp)return A.x9
return A.xh}}else if(s===10){p=A.yh(a.x,a.y)
o=p==null?A.te:p
return o==null?A.fD(o):o}return A.wR},
xQ(a){if(a.w===8){if(a===t.S)return A.dr
if(a===t.V||a===t.q)return A.xc
if(a===t.N)return A.xg
if(a===t.y)return A.mn}return null},
wZ(a){var s=this,r=A.wQ
if(A.du(s))r=A.wm
else if(s===t.K)r=A.fD
else if(A.e5(s)){r=A.wS
if(s===t.I)r=A.wk
else if(s===t.jv)r=A.fE
else if(s===t.fU)r=A.rT
else if(s===t.n)r=A.i3
else if(s===t.jX)r=A.rU
else if(s===t.mU)r=A.wl}else if(s===t.S)r=A.l
else if(s===t.N)r=A.ao
else if(s===t.y)r=A.cG
else if(s===t.q)r=A.aj
else if(s===t.V)r=A.a6
else if(s===t.bp)r=A.cH
s.a=r
return s.a(a)},
wR(a){var s=this
if(a==null)return A.e5(s)
return A.tQ(v.typeUniverse,A.yE(a,s),s)},
wT(a){if(a==null)return!0
return this.x.b(a)},
xh(a){var s,r=this
if(a==null)return A.e5(r)
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.cL(a)[s]},
xb(a){var s,r=this
if(a==null)return A.e5(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.cL(a)[s]},
x9(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
td(a){if(typeof a=="object"){if(a instanceof A.o)return t.bp.b(a)
return!0}if(typeof a=="function")return!0
return!1},
wQ(a){var s=this
if(a==null){if(A.e5(s))return a}else if(s.b(a))return a
throw A.ap(A.t2(a,s),new Error())},
wS(a){var s=this
if(a==null||s.b(a))return a
throw A.ap(A.t2(a,s),new Error())},
t2(a,b){return new A.dZ("TypeError: "+A.rB(a,A.aY(b,null)))},
q7(a,b,c,d){if(A.tQ(v.typeUniverse,a,b))return a
throw A.ap(A.w4("The type argument '"+A.aY(a,null)+"' is not a subtype of the type variable bound '"+A.aY(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
rB(a,b){return A.iB(a)+": type '"+A.aY(A.q4(a),null)+"' is not a subtype of type '"+b+"'"},
w4(a){return new A.dZ("TypeError: "+a)},
br(a,b){return new A.dZ("TypeError: "+A.rB(a,b))},
x7(a){var s=this
return s.x.b(a)||A.pH(v.typeUniverse,s).b(a)},
xd(a){return a!=null},
fD(a){if(a!=null)return a
throw A.ap(A.br(a,"Object"),new Error())},
xi(a){return!0},
wm(a){return a},
te(a){return!1},
mn(a){return!0===a||!1===a},
cG(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ap(A.br(a,"bool"),new Error())},
rT(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ap(A.br(a,"bool?"),new Error())},
a6(a){if(typeof a=="number")return a
throw A.ap(A.br(a,"double"),new Error())},
rU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ap(A.br(a,"double?"),new Error())},
dr(a){return typeof a=="number"&&Math.floor(a)===a},
l(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ap(A.br(a,"int"),new Error())},
wk(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ap(A.br(a,"int?"),new Error())},
xc(a){return typeof a=="number"},
aj(a){if(typeof a=="number")return a
throw A.ap(A.br(a,"num"),new Error())},
i3(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ap(A.br(a,"num?"),new Error())},
xg(a){return typeof a=="string"},
ao(a){if(typeof a=="string")return a
throw A.ap(A.br(a,"String"),new Error())},
fE(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ap(A.br(a,"String?"),new Error())},
cH(a){if(A.td(a))return a
throw A.ap(A.br(a,"JSObject"),new Error())},
wl(a){if(a==null)return a
if(A.td(a))return a
throw A.ap(A.br(a,"JSObject?"),new Error())},
tp(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aY(a[q],b)
return s},
xF(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.tp(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aY(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
t6(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aY(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aY(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aY(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aY(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aY(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aY(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aY(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aY(a.x,b)+">"
if(l===8){p=A.xZ(a.x)
o=a.y
return o.length>0?p+("<"+A.tp(o,b)+">"):p}if(l===10)return A.xF(a,b)
if(l===11)return A.t6(a,b,null)
if(l===12)return A.t6(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
xZ(a){var s=A.u6(a)
if(s!=null)return s
return"minified:"+a},
wd(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
wc(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.kQ(a,b,!1)
else if(typeof m=="number"){s=m
r=A.fz(a,5,"#")
q=A.kS(s)
for(p=0;p<s;++p)q[p]=r
o=A.fy(a,b,q)
n[b]=o
return o}else return m},
wb(a,b){return A.rQ(a.tR,b)},
wa(a,b){return A.rQ(a.eT,b)},
kQ(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.rO(a,null,b,!1)
r.set(b,s)
return s},
fA(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.rO(a,b,c,!0)
q.set(c,r)
return r},
rP(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.pR(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
rO(a,b,c,d){return A.vY(A.vS(a,b,c,d))},
cF(a,b){b.a=A.wZ
b.b=A.x_
return b},
fz(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bz(null,null)
s.w=b
s.as=c
r=A.cF(a,s)
a.eC.set(c,r)
return r},
rM(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.w8(a,b,r,c)
a.eC.set(r,s)
return s},
w8(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.du(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.e5(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bz(null,null)
q.w=6
q.x=b
q.as=c
return A.cF(a,q)},
rL(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.w6(a,b,r,c)
a.eC.set(r,s)
return s},
w6(a,b,c,d){var s,r
if(d){s=b.w
if(A.du(b)||b===t.K)return b
else if(s===1)return A.fy(a,"cR",[b])
else if(b===t.P||b===t.T)return t.cX}r=new A.bz(null,null)
r.w=7
r.x=b
r.as=c
return A.cF(a,r)},
w9(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bz(null,null)
s.w=13
s.x=b
s.as=q
r=A.cF(a,s)
a.eC.set(q,r)
return r},
fx(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
w5(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
fy(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.fx(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bz(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cF(a,r)
a.eC.set(p,q)
return q},
pR(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.fx(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bz(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cF(a,o)
a.eC.set(q,n)
return n},
rN(a,b,c){var s,r,q="+"+(b+"("+A.fx(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bz(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cF(a,s)
a.eC.set(q,r)
return r},
rK(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.fx(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.fx(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.w5(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bz(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cF(a,p)
a.eC.set(r,o)
return o},
pS(a,b,c,d){var s,r=b.as+("<"+A.fx(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.w7(a,b,c,r,d)
a.eC.set(r,s)
return s},
w7(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.kS(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cI(a,b,r,0)
m=A.e0(a,c,r,0)
return A.pS(a,n,m,c!==m)}}l=new A.bz(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cF(a,l)},
vS(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
vY(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.vU(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.rE(a,r,l,k,!1)
else if(q===46)r=A.rE(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dk(a.u,a.e,k.pop()))
break
case 94:k.push(A.w9(a.u,k.pop()))
break
case 35:k.push(A.fz(a.u,5,"#"))
break
case 64:k.push(A.fz(a.u,2,"@"))
break
case 126:k.push(A.fz(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.vW(a,k)
break
case 38:A.vV(a,k)
break
case 63:p=a.u
k.push(A.rM(p,A.dk(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.rL(p,A.dk(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.vT(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.rF(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.vZ(a.u,a.e,o)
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
return A.dk(a.u,a.e,m)},
vU(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
rE(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.wd(s,o.x)[p]
if(n==null)A.r('No "'+p+'" in "'+A.vA(o)+'"')
d.push(A.fA(s,o,n))}else d.push(p)
return m},
vW(a,b){var s,r=a.u,q=A.rD(a,b),p=b.pop()
if(typeof p=="string")b.push(A.fy(r,p,q))
else{s=A.dk(r,a.e,p)
switch(s.w){case 11:b.push(A.pS(r,s,q,a.n))
break
default:b.push(A.pR(r,s,q))
break}}},
vT(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.rD(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dk(p,a.e,o)
q=new A.hO()
q.a=s
q.b=n
q.c=m
b.push(A.rK(p,r,q))
return
case-4:b.push(A.rN(p,b.pop(),s))
return
default:throw A.e(A.fQ("Unexpected state under `()`: "+A.J(o)))}},
vV(a,b){var s=b.pop()
if(0===s){b.push(A.fz(a.u,1,"0&"))
return}if(1===s){b.push(A.fz(a.u,4,"1&"))
return}throw A.e(A.fQ("Unexpected extended operation "+A.J(s)))},
rD(a,b){var s=b.splice(a.p)
A.rF(a.u,a.e,s)
a.p=b.pop()
return s},
dk(a,b,c){if(typeof c=="string")return A.fy(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.vX(a,b,c)}else return c},
rF(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dk(a,b,c[s])},
vZ(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dk(a,b,c[s])},
vX(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.fQ("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.fQ("Bad index "+c+" for "+b.A(0)))},
tQ(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ay(a,b,null,c,null)
r.set(c,s)}return s},
ay(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.du(d))return!0
s=b.w
if(s===4)return!0
if(A.du(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ay(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.ay(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.ay(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ay(a,b.x,c,d,e))return!1
return A.ay(a,A.pH(a,b),c,d,e)}if(s===6)return A.ay(a,p,c,d,e)&&A.ay(a,b.x,c,d,e)
if(q===7){if(A.ay(a,b,c,d.x,e))return!0
return A.ay(a,b,c,A.pH(a,d),e)}if(q===6)return A.ay(a,b,c,p,e)||A.ay(a,b,c,d.x,e)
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
if(!A.ay(a,j,c,i,e)||!A.ay(a,i,e,j,c))return!1}return A.tc(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.tc(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.x8(a,b,c,d,e)}if(o&&q===10)return A.xe(a,b,c,d,e)
return!1},
tc(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.ay(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.ay(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.ay(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.ay(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.ay(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
x8(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.fA(a,b,r[o])
return A.rS(a,p,null,c,d.y,e)}return A.rS(a,b.y,null,c,d.y,e)},
rS(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ay(a,b[s],d,e[s],f))return!1
return!0},
xe(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ay(a,r[s],c,q[s],e))return!1
return!0},
e5(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.du(a))if(s!==6)r=s===7&&A.e5(a.x)
return r},
du(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
rQ(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
kS(a){return a>0?new Array(a):v.typeUniverse.sEA},
bz:function bz(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
hO:function hO(){this.c=this.b=this.a=null},
i_:function i_(a){this.a=a},
hN:function hN(){},
dZ:function dZ(a){this.a=a},
vJ(){var s,r,q
if(self.scheduleImmediate!=null)return A.y8()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.e3(new A.k4(s),1)).observe(r,{childList:true})
return new A.k3(s,r,q)}else if(self.setImmediate!=null)return A.y9()
return A.ya()},
vK(a){self.scheduleImmediate(A.e3(new A.k5(t.M.a(a)),0))},
vL(a){self.setImmediate(A.e3(new A.k6(t.M.a(a)),0))},
vM(a){A.rx(B.bj,t.M.a(a))},
rx(a,b){var s=B.b.a1(a.a,1000)
return A.w3(s<0?0:s,b)},
w3(a,b){var s=new A.kO()
s.fH(a,b)
return s},
xt(a){return new A.hK(new A.aE($.ai,a.i("aE<0>")),a.i("hK<0>"))},
wq(a,b){a.$2(0,null)
b.b=!0
return b.a},
wn(a,b){A.wr(a,b)},
wp(a,b){b.ds(a)},
wo(a,b){b.dt(A.aI(a),A.dt(a))},
wr(a,b){var s,r,q=new A.lm(b),p=new A.ln(b)
if(a instanceof A.aE)a.eG(q,p,t.z)
else{s=t.z
if(a instanceof A.aE)a.fg(q,p,s)
else{r=new A.aE($.ai,t.m)
r.a=8
r.c=a
r.eG(q,p,s)}}},
y4(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.ai
return r.eu(r,t.lD.a(new A.nl(s)),t.o,t.S,t.z)},
rJ(a,b,c){return 0},
ip(a){var s
if(t.Q.b(a)){s=a.gbN()
if(s!=null)return s}return B.a5},
x1(a,b){var s=$.ai
if(s===B.E)return null
s.h8(s,a,b)
return null},
x2(a,b){if($.ai!==B.E)A.x1(a,b)
if(b==null)if(t.Q.b(a)){b=a.gbN()
if(b==null){A.rr(a,B.a5)
b=B.a5}}else b=B.a5
else if(t.Q.b(a))A.rr(a,b)
return new A.bh(a,b)},
pK(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.m;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.vD()
b.cT(new A.bh(new A.bv(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.er(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.ci()
b.cc(n.a)
A.dT(b,p)
return}b.a^=2
o=b.b
o.bW(o,new A.kf(n,b))},
dT(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.w,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.d3(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.dT(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.ai
if(h!==i)$.ai=i
else h=null
d=d.c
if((d&15)===8)new A.kj(q,e,n).$0()
else if(o){if((d&1)!==0)new A.ki(q,j).$0()}else if((d&2)!==0)new A.kh(e,q).$0()
if(h!=null)$.ai=h
d=q.c
if(d instanceof A.aE){p=q.a.$ti
p=p.i("cR<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.cj(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.pK(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.cj(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
xG(a,b){var s=t.ng
if(s.b(a))return b.eu(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.ew(b,s.a(a),t.z,t.K)
throw A.e(A.cO(a,"onError",u.c))},
xw(){var s,r
for(s=$.e_;s!=null;s=$.e_){$.fH=null
r=s.b
$.e_=r
if(r==null)$.fG=null
s.a.$0()}},
xT(){$.pY=!0
try{A.xw()}finally{$.fH=null
$.pY=!1
if($.e_!=null)$.qp().$1(A.tz())}},
tq(a){var s=new A.hL(a),r=$.fG
if(r==null){$.e_=$.fG=s
if(!$.pY)$.qp().$1(A.tz())}else $.fG=r.b=s},
xN(a){var s,r,q,p=$.e_
if(p==null){A.tq(a)
$.fH=$.fG
return}s=new A.hL(a)
r=$.fH
if(r==null){s.b=p
$.e_=$.fH=s}else{q=r.b
s.b=q
$.fH=r.b=s
if(q==null)$.fG=s}},
zi(a,b){A.i6(a,"stream",t.K)
return new A.hW(b.i("hW<0>"))},
vG(a,b){var s=$.ai
if(s===B.E)return s.ea(s,a,t.M.a(b))
return s.ea(s,a,t.M.a(s.hY(b)))},
xK(a,b){A.xN(new A.mT(a,b))},
xL(a,b){if(B.E!==a)b=a.eZ(b,t.o)
A.tq(b)},
k4:function k4(a){this.a=a},
k3:function k3(a,b,c){this.a=a
this.b=b
this.c=c},
k5:function k5(a){this.a=a},
k6:function k6(a){this.a=a},
kO:function kO(){this.b=null},
kP:function kP(a,b){this.a=a
this.b=b},
hK:function hK(a,b){this.a=a
this.b=!1
this.$ti=b},
lm:function lm(a){this.a=a},
ln:function ln(a){this.a=a},
nl:function nl(a){this.a=a},
dq:function dq(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
cE:function cE(a,b){this.a=a
this.$ti=b},
bh:function bh(a,b){this.a=a
this.b=b},
hM:function hM(){},
f6:function f6(a,b){this.a=a
this.$ti=b},
dh:function dh(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
aE:function aE(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
kc:function kc(a,b){this.a=a
this.b=b},
kg:function kg(a,b){this.a=a
this.b=b},
kf:function kf(a,b){this.a=a
this.b=b},
ke:function ke(a,b){this.a=a
this.b=b},
kd:function kd(a,b){this.a=a
this.b=b},
kj:function kj(a,b,c){this.a=a
this.b=b
this.c=c},
kk:function kk(a,b){this.a=a
this.b=b},
kl:function kl(a){this.a=a},
ki:function ki(a,b){this.a=a
this.b=b},
kh:function kh(a,b){this.a=a
this.b=b},
hL:function hL(a){this.a=a
this.b=null},
hW:function hW(a){this.$ti=a},
jO:function jO(){},
jQ:function jQ(a,b,c){this.a=a
this.b=b
this.c=c},
jP:function jP(a,b){this.a=a
this.b=b},
mT:function mT(a,b){this.a=a
this.b=b},
pL(a,b){var s=a[b]
return s===a?null:s},
pN(a,b,c){if(c==null)a[b]=a
else a[b]=c},
pM(){var s=Object.create(null)
A.pN(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
eH(a,b){return new A.bk(a.i("@<0>").K(b).i("bk<1,2>"))},
ah(a,b,c){return b.i("@<0>").K(c).i("pB<1,2>").a(A.tH(a,new A.bk(b.i("@<0>").K(c).i("bk<1,2>"))))},
y(a,b){return new A.bk(a.i("@<0>").K(b).i("bk<1,2>"))},
iX(a){return new A.bq(a.i("bq<0>"))},
a0(a){return new A.bq(a.i("bq<0>"))},
r_(a,b){return b.i("qZ<0>").a(A.yq(a,new A.bq(b.i("bq<0>"))))},
pP(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aF(a,b,c){var s=new A.cc(a,b,c.i("cc<0>"))
s.c=a.e
return s},
qU(a,b){var s=J.w(a.a)
if(new A.bB(s,a.b,a.$ti.i("bB<1>")).l())return s.gn()
return null},
iO(a,b){if(a.length===0)return null
return B.a.gR(a)},
qT(a,b,c){var s
A.aC(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
bZ(a,b,c){var s=A.eH(b,c)
s.E(0,a)
return s},
r0(a,b){var s,r,q=A.iX(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.I)(a),++r)q.p(0,b.a(a[r]))
return q},
aT(a,b){var s=A.iX(b)
s.E(0,a)
return s},
vd(a,b){var s=t.bP
return J.pp(s.a(a),s.a(b))},
pC(a){var s,r
if(A.qg(a))return"{...}"
s=new A.bn("")
try{r={}
B.a.p($.bg,a)
s.a+="{"
r.a=!0
a.a8(0,new A.j_(r,s))
s.a+="}"}finally{if(0>=$.bg.length)return A.a($.bg,-1)
$.bg.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
vg(a,b,c){var s,r,q,p,o,n=b.a,m=new A.V(n,n.r,n.e,b.$ti.i("V<1>"))
n=A.T(c)
s=new J.cP(c,c.length,n.i("cP<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.e(A.aQ("Iterables do not have same length.",null))},
dU:function dU(){},
kr:function kr(a){this.a=a},
kq:function kq(a){this.a=a},
dV:function dV(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
di:function di(a,b){this.a=a
this.$ti=b},
fa:function fa(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bq:function bq(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hP:function hP(a){this.a=a
this.c=this.b=null},
cc:function cc(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
C:function C(){},
O:function O(){},
iY:function iY(a){this.a=a},
iZ:function iZ(a){this.a=a},
j_:function j_(a,b){this.a=a
this.b=b},
fb:function fb(a,b){this.a=a
this.$ti=b},
fc:function fc(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
c2:function c2(){},
fv:function fv(){},
i1:function i1(){},
i0:function i0(){},
fR:function fR(){},
ee:function ee(){},
av:function av(){},
fY:function fY(){},
iG:function iG(){},
h2:function h2(){},
hk:function hk(){},
hm:function hm(){},
hl:function hl(a){this.a=a},
hH:function hH(){},
kR:function kR(a){this.b=0
this.c=a},
bs(a,b){var s=A.eX(a,b)
if(s!=null)return s
throw A.e(A.iE(a,null,null))},
yl(a){var s=A.hx(a)
if(s!=null)return s
throw A.e(A.iE("Invalid double",a,null))},
v1(a,b){a=A.ap(a,new Error())
if(a==null)a=A.fD(a)
a.stack=b.A(0)
throw a},
eI(a,b,c,d){var s,r=c?J.iQ(a,d):J.qV(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
ve(a,b,c){var s,r,q=A.b([],c.i("z<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.I)(a),++r)B.a.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
vf(a,b,c){var s
if(b)s=A.q(a,c)
else{s=A.q(a,c)
s.$flags=1
s=s}return s},
q(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("z<0>"))
s=A.b([],b.i("z<0>"))
for(r=J.w(a);r.l();)B.a.p(s,r.gn())
return s},
c4(a,b,c){var s,r,q,p,o
A.aC(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.e(A.as(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.rq(b>0||c<o?p.slice(b,c):p)}if(t.ho.b(a))return A.vF(a,b,c)
if(r)a=J.uM(a,c)
if(b>0)a=J.dw(a,b)
s=A.q(a,t.S)
return A.rq(s)},
vF(a,b,c){var s=a.length
if(b>=s)return""
return A.vv(a,b,c==null||c>s?s:c)},
at(a){return new A.cW(a,A.qX(a,!1,!0,!1,!1,""))},
pI(a,b,c){var s=J.w(b)
if(!s.l())return a
if(c.length===0){do a+=A.J(s.gn())
while(s.l())}else{a+=A.J(s.gn())
while(s.l())a=a+c+A.J(s.gn())}return a},
vD(){return A.dt(new Error())},
qN(a,b){var s="microsecond"
if(b>999)throw A.e(A.as(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.e(A.as(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.e(A.cO(b,s,"Time including microseconds is outside valid range"))
return a},
uY(a,b,c,d,e,f){var s=A.rs(a,b,c,d,e,f,0,0,!1)
return new A.b7(s==null?new A.fX(a,b,c,d,e,f,0,0).$0():s,0,!1)},
uZ(a,b,c,d,e,f){var s=A.rs(a,b,c,d,e,f,0,0,!0)
return new A.b7(s==null?new A.fX(a,b,c,d,e,f,0,0).$0():s,0,!0)},
qM(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
v_(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
iy(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bO(a){if(a>=10)return""+a
return"0"+a},
iB(a){if(typeof a=="number"||A.mn(a)||a==null)return J.ci(a)
if(typeof a=="string")return JSON.stringify(a)
return A.rp(a)},
v2(a,b){A.i6(a,"error",t.K)
A.i6(b,"stackTrace",t.l)
A.v1(a,b)},
fQ(a){return new A.fP(a)},
aQ(a,b){return new A.bv(!1,null,b,a)},
cO(a,b,c){return new A.bv(!0,a,b,c)},
ea(a,b,c){return a},
vx(a){var s=null
return new A.c1(s,s,!1,s,s,a)},
jj(a,b){return new A.c1(null,null,!0,a,b,"Value not in range")},
as(a,b,c,d,e){return new A.c1(b,c,!0,a,d,"Invalid value")},
vy(a,b,c,d){if(a<b||a>c)throw A.e(A.as(a,b,c,d,null))
return a},
bm(a,b,c){if(0>a||a>c)throw A.e(A.as(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.as(b,a,c,"end",null))
return b}return c},
aC(a,b){if(a<0)throw A.e(A.as(a,0,null,b,null))
return a},
hb(a,b,c,d,e){return new A.ha(b,!0,a,e,"Index out of range")},
aD(a){return new A.f4(a)},
rz(a){return new A.hF(a)},
N(a){return new A.de(a)},
a8(a){return new A.fV(a)},
iE(a,b,c){return new A.bT(a,b,c)},
cU(a,b){if(a<=0)return new A.bQ(b.i("bQ<0>"))
if(!b.i("0(c)").b(A.tA()))throw A.e(A.aQ("Generator must be supplied or element type must allow integers","generator"))
return new A.f9(a,A.tA(),b.i("f9<0>"))},
v6(a,b,c){var s,r
if(A.qg(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.p($.bg,a)
try{A.xj(a,s)}finally{if(0>=$.bg.length)return A.a($.bg,-1)
$.bg.pop()}r=A.pI(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
py(a,b,c){var s,r
if(A.qg(a))return b+"..."+c
s=new A.bn(b)
B.a.p($.bg,a)
try{r=s
r.a=A.pI(r.a,a,", ")}finally{if(0>=$.bg.length)return A.a($.bg,-1)
$.bg.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
vN(a){return A.l(a)},
xj(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.J(l.gn())
B.a.p(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.a.p(b,A.J(p))
return}r=A.J(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.p(b,"...")
return}}q=A.J(p)
r=A.J(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.p(b,m)
B.a.p(b,q)
B.a.p(b,r)},
r1(a,b,c,d,e){return new A.bH(a,b.i("@<0>").K(c).K(d).K(e).i("bH<1,2,3,4>"))},
hp(a,b,c,d){var s
if(B.y===c){s=J.b5(a)
b=J.b5(b)
return A.jq(A.c6(A.c6($.ie(),s),b))}if(B.y===d){s=J.b5(a)
b=J.b5(b)
c=J.b5(c)
return A.jq(A.c6(A.c6(A.c6($.ie(),s),b),c))}s=J.b5(a)
b=J.b5(b)
c=J.b5(c)
d=J.b5(d)
d=A.jq(A.c6(A.c6(A.c6(A.c6($.ie(),s),b),c),d))
return d},
E(a){var s,r,q=$.ie()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.I)(a),++r)q=A.c6(q,J.b5(a[r]))
return A.jq(q)},
rX(a,b){return 65536+((a&1023)<<10)+(b&1023)},
fX:function fX(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
b7:function b7(a,b,c){this.a=a
this.b=b
this.c=c},
cl:function cl(a){this.a=a},
ka:function ka(){},
ad:function ad(){},
fP:function fP(a){this.a=a},
c8:function c8(){},
bv:function bv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
c1:function c1(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
ha:function ha(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
f4:function f4(a){this.a=a},
hF:function hF(a){this.a=a},
de:function de(a){this.a=a},
fV:function fV(a){this.a=a},
hq:function hq(){},
f1:function f1(){},
kb:function kb(a){this.a=a},
bT:function bT(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
f9:function f9(a,b,c){this.a=a
this.b=b
this.$ti=c},
Z:function Z(a,b,c){this.a=a
this.b=b
this.$ti=c},
aw:function aw(){},
o:function o(){},
hZ:function hZ(){},
jp:function jp(){this.b=this.a=0},
cx:function cx(a){this.a=a},
eZ:function eZ(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bn:function bn(a){this.a=a},
j1:function j1(a){this.a=a},
wt(a,b,c){t.Z.a(a)
if(A.l(c)>=1)return a.$1(b)
return a.$0()},
wu(a,b,c,d,e){t.Z.a(a)
A.l(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
wv(a,b,c,d,e,f){t.Z.a(a)
A.l(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
tk(a){return a==null||A.mn(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
qh(a){if(A.tk(a))return a
return new A.ov(new A.dV(t.mp)).$1(a)},
u1(a,b){var s=new A.aE($.ai,b.i("aE<0>")),r=new A.f6(s,b.i("f6<0>"))
a.then(A.e3(new A.oJ(r,b),1),A.e3(new A.oK(r),1))
return s},
tj(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
tC(a){if(A.tj(a))return a
return new A.nA(new A.dV(t.mp)).$1(a)},
ov:function ov(a){this.a=a},
oJ:function oJ(a,b){this.a=a
this.b=b},
oK:function oK(a){this.a=a},
nA:function nA(a){this.a=a},
tW(a,b,c){A.q7(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
tV(a,b,c){A.q7(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
ku:function ku(a){this.a=a},
uQ(a,b,c){return J.qx(a,b,c)},
Y(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bm(b,c,B.b.cR(a.byteLength,s))
return J.bu(B.e.gH(a),a.byteOffset+b*s,(c-b)*s)},
vH(a,b,c){return J.po(a,b,c)},
fZ:function fZ(){},
px(a,b){var s=new A.iH()
s.fC(a,b)
return s},
iH:function iH(){this.a=$
this.b=0
this.c=2147483647},
jL:function jL(){},
z5(a){return B.e9},
l8:function l8(a){this.a=a},
l9:function l9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jN:function jN(){},
la:function la(a){this.a=a},
v0(a,b,c,d,e,f){var s=A.pO(),r=A.pO(),q=A.pO(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.iz(a,e,s,r,q,p,o,n)
s.hn(d,b,c,f)
s.h3(B.a2)
return s},
qO(a,b,c,d){var s,r=b*2,q=a.length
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
pO(){return new A.kt()},
vP(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.vQ(n,m)
a.$flags&2&&A.i(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
vQ(a,b){var s,r=0
do{s=A.b2(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.b2(r,1)},
rC(a){var s,r
if(a<256){s=$.qq()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.qq()
r=256+A.b2(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
pQ(a,b,c,d,e){return new A.kN(a,b,c,d,e)},
b2(a,b){if(a>=0)return B.b.bM(a,b)
else return B.b.bM(a,b)+B.b.bt(2,(~b>>>0)+65536&65535)},
dS:function dS(a,b){this.a=a
this.b=b},
iz:function iz(a,b,c,d,e,f,g,h){var _=this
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
_.aF=_.aE=_.c_=_.ct=_.bG=_.aZ=_.cs=_.y2=_.y1=_.xr=$},
bp:function bp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kt:function kt(){this.c=this.b=this.a=$},
kN:function kN(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iJ:function iJ(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
jK:function jK(){},
jM:function jM(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
yj(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b<0)throw A.e(A.cO(b,"maxOutputSize","is negative"))
s=new A.hn(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.e(A.pt(p+b+" bytes allowed"))
throw q}if(s.e)throw A.e(A.pt(p+b+" bytes allowed"))
return r},
hn:function hn(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
io(a){return new A.dx(a,null,null)},
pt(a){return new A.fO(a,null,null)},
dx:function dx(a,b,c){this.a=a
this.b=b
this.c=c},
fN:function fN(){},
fO:function fO(a,b,c){this.a=a
this.b=b
this.c=c},
ec:function ec(a,b){this.a=a
this.b=b},
yz(a,b,c,d){var s,r,q,p=!1,o=new A.k9($.pT)
$.pT=o
try{if(d.$0())return!0
if(p){r=A.io("Invalid "+a+" data")
throw A.e(r)}return!1}catch(q){s=A.aI(q)
r=s
if(!(r instanceof A.dx||r instanceof A.fN||r instanceof A.bT||t.f7.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.fO
if(r)throw q
if(s instanceof A.fN)return!1
if(s instanceof A.dx){if(p)throw q
return!1}if(p){r=A.io("Invalid "+a+" data: "+A.J(s))
throw A.e(r)}return!1}finally{$.pT=o.a}},
k9:function k9(a){this.a=a},
iK(a,b,c,d){var s,r,q,p,o=new A.hc(b)
if(d==null)d=0
A.aC(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.K(a))
p=J.bu(B.e.gH(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
hc:function hc(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
hd:function hd(){},
j7(a,b){var s=b==null?32768:b
return new A.cw(new Uint8Array(s),a)},
cw:function cw(a,b){this.b=0
this.c=a
this.a=b},
d0:function d0(){},
wV(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.c4(l,0,null)},
b8:function b8(a){this.a=a},
es:function es(){this.a=null},
cS:function cS(){},
h1:function h1(){},
hQ:function hQ(){},
hS:function hS(){},
hR:function hR(a,b,c,d,e,f,g,h){var _=this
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
hT:function hT(){},
hU:function hU(){},
hV:function hV(){},
hA:function hA(a,b,c,d,e,f,g,h,i){var _=this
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
hB:function hB(a,b,c,d,e,f,g,h,i){var _=this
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
a7:function a7(a){this.a=-1
this.b=a},
bI:function bI(a,b){this.a=a
this.b=b},
ef:function ef(a){this.a=a},
eg:function eg(a){this.a=a},
eh:function eh(a){this.a=a},
ei:function ei(a){this.a=a},
ej:function ej(a){this.a=a},
ek:function ek(a){this.a=a},
el:function el(a,b){this.a=a
this.b=b},
em:function em(a){this.a=a},
en:function en(a,b){this.a=a
this.b=b},
eo:function eo(a){this.a=a},
ep:function ep(a,b){this.a=a
this.b=b},
eq:function eq(a){this.a=a},
er:function er(a){this.a=a},
fW:function fW(a){this.a=a},
e4(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cu.h(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*85
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42+B.b.B(A.l(a),1)
case 7:return a*10922+B.b.B(A.l(a),1)
case 8:return a*715827882+B.b.B(A.l(a),1)
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.B(A.l(a),2)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8+B.b.B(A.l(a),1)
case 7:return a*2184+B.b.B(A.l(a),1)
case 8:return a*143165576+B.b.B(A.l(a),1)
case 9:case 10:case 11:return a/15}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.B(A.l(a),6)
case 2:return B.b.B(A.l(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.b.B(A.l(a),1)
case 7:return a*128+B.b.B(A.l(a),1)
case 8:return a*8421504+B.b.B(A.l(a),1)
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.B(A.l(a),14)
case 2:return B.b.B(A.l(a),12)
case 3:return B.b.B(A.l(a),8)
case 4:return a
case 5:return a*65537
case 6:return B.b.B(A.l(a),9)
case 7:return B.b.B(A.l(a),1)
case 8:return a*32768+B.b.B(A.l(a),1)
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.b.B(A.l(a),30)
case 2:return B.b.B(A.l(a),28)
case 3:return B.b.B(A.l(a),24)
case 4:return B.b.B(A.l(a),16)
case 5:return a
case 6:return B.b.B(A.l(a),25)
case 7:return B.b.B(A.l(a),17)
case 8:return B.b.B(A.l(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.B(A.l(a),5)
case 2:return a<=0?0:B.b.B(A.l(a),3)
case 3:return a<=0?0:a*2+B.b.B(A.l(a),6)
case 4:return a<=0?0:a*516+B.b.B(A.l(a),5)
case 5:return a<=0?0:a*33818640+B.b.B(A.l(a),3)
case 6:return a
case 7:return a<0?a*256:a*258+B.b.B(A.l(a),6)
case 8:return a<0?a*16777216:a*16909320+B.b.B(A.l(a),4)
case 9:case 10:case 11:return a<0?a/128:a/127}break
case 7:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.B(A.l(a),13)
case 2:return a<=0?0:B.b.B(A.l(a),11)
case 3:return a<=0?0:B.b.B(A.l(a),7)
case 4:return a<=0?0:a*2+B.b.B(A.l(a),14)
case 5:return a<=0?0:a*131076+B.b.B(A.l(a),13)
case 6:return B.b.B(A.l(a),8)
case 7:return a
case 8:return a<0?a*65536:a*65538+B.b.B(A.l(a),14)
case 9:case 10:case 11:return a<0?a/32768:a/32767}break
case 8:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.b.B(A.l(a),29)
case 2:return a<=0?0:B.b.B(A.l(a),27)
case 3:return a<=0?0:B.b.B(A.l(a),23)
case 4:return a<=0?0:B.b.B(A.l(a),15)
case 5:return a<=0?0:a*2+B.b.B(A.l(a),30)
case 6:return B.b.B(A.l(a),24)
case 7:return B.b.B(A.l(a),16)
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
aN:function aN(a,b){this.a=a
this.b=b},
h_:function h_(a){this.b=null
this.a=a},
k(a,b,c){return new A.h0(a,b)},
h0:function h0(a,b){this.a=a
this.b=b},
bV:function bV(a){this.a=a},
cn:function cn(a,b){this.a=a
this.b=b},
qQ(a){var s=new Uint32Array(1)
s[0]=a
return new A.co(s)},
cp:function cp(a,b){this.a=a
this.b=b},
dE:function dE(){},
co:function co(a){this.a=a},
iA:function iA(){},
vb(a,b){return a>0?a:a+B.b.a_(1,b)-1},
hi:function hi(a,b){this.a=a
this.b=b},
iS:function iS(a,b,c,d,e,f,g){var _=this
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
ks:function ks(a,b){this.a=a
this.b=b},
iF:function iF(a,b){this.a=a
this.b=b},
ey:function ey(){var _=this
_.e=_.c=_.a=null
_.x=$},
aO:function aO(){},
h3:function h3(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
h4:function h4(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
h5:function h5(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
h6:function h6(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
h7:function h7(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
h8:function h8(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
ez:function ez(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eA:function eA(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
eB:function eB(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
h9:function h9(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eC:function eC(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eD:function eD(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
r5(a){return new A.d2(-1,0,-a.c,a)},
d2:function d2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r6(a){return new A.d3(-1,0,-a.c,a)},
d3:function d3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r7(a){return new A.d4(-1,0,-a.c,a)},
d4:function d4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r8(a){return new A.d5(-1,0,-a.c,a)},
d5:function d5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r9(a){return new A.d6(-1,0,-a.c,a)},
d6:function d6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ra(a){return new A.d7(-1,0,-a.c,a)},
d7:function d7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rb(a){return new A.d8(-1,0,0,-1,0,a)},
d8:function d8(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
rc(a){return new A.d9(-1,0,-a.c,a)},
d9:function d9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rd(a){return new A.da(-1,0,0,-2,0,a)},
da:function da(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
re(a){return new A.db(-1,0,-a.c,a)},
db:function db(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rf(a){return new A.dc(-1,0,0,-(a.c<<2>>>0),a)},
dc:function dc(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
rg(a){return new A.dd(-1,0,-a.c,a)},
dd:function dd(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dO:function dO(){},
qR(a){return new A.iI(a)},
iI:function iI(a){this.a=a},
r4(a){return new A.j6(a,new Uint8Array(8192))},
j6:function j6(a,b){this.a=0
this.b=a
this.c=b},
P:function P(a,b){this.a=a
this.b=b},
cj(a,b){var s,r,q,p,o=a.length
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
ik(a,b,c){var s,r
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
ps(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.e(A.cO(l,"key length",null))
s=new A.ij()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.cj(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.b.a9(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.ca()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.b.a9(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
qG(a){return(a<<1^B.b.B(a,7)*283)&255},
uN(a,b){return(B.b.bu(a,b)|B.b.a_(a,32-b))>>>0},
e9:function e9(a){this.a=a},
im:function im(a){this.a=a},
ij:function ij(){},
il:function il(){},
uW(a){var s=B.b.B(a,16),r=B.b.B(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.ar(s)<<16|B.c.ar(r*0.3)<<8|B.c.ar(q*0.3))>>>0},
is(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.aI((B.b.B(a,B.c_[s])&255)/255,3))
return B.a.an(r," ")},
fU:function fU(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
iw:function iw(){},
iv:function iv(){},
it:function it(a){this.a=a},
iu:function iu(a){this.a=a},
yO(a,b){return A.ae(A.ar(a,b),new A.oM(a),t.fS)},
yb(a,b,c,d,e){return A.ae(A.ar(a,b),new A.np(c,e,d),t.p)},
tl(a){var s,r,q,p,o,n,m,l,k=A.b([],t.kN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.eX(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.dr(n)
if(m){o=n==null?A.l(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.dr(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.u(o,l==null?A.l(l):l)
break A}k=A.r(B.a6)}return k},
i5(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.D(r,0))return!1
try{d.$1(new A.bC(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.l(r)],s),t.n)}return!0},
xD(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.cg
s=A.b3(a,b)
r=t.G
q=A.y(h,r)
p=A.y(h,h)
for(o=0;o<g;++o)A.i5(a,b,o,new A.mH(p,o,q,c,s))
for(n=q.$ti,m=new A.aA(q,n.i("aA<1,2>")).gq(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.r_([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.u(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.q(new A.aB(q,n.i("aB<2>")),r)
return h},
wy(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.pJ()
a.Y(b,new A.lu(r,a.a,s),t.P)
if(B.a.Z(r.c,new A.lv())){r=s.b
if(r===s)A.r(new A.cr("Local '' has not been initialized."))
A.wH(a,b,r)}},
xH(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.a0(m))
for(s=0;s<l;++s)A.i5(a,b,s,new A.mO(k,s))
r=A.aT(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].Z(0,r.gbD(r)))r.p(0,s)}}while(r.a>q)
k=A.q(r,A.f(r).c)
B.a.al(k,new A.mP())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.I)(k),++p){o=k[p]
A.i5(a,b,o,new A.mQ())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.e(B.bq)}},
we(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.ao(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.v(A.aj(c4))
q=A.q_(c8.h(0,"rect"))
c4=t.b
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.w(a2.a(a1))
while(a1.l())a0.push(A.q_(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.w(a2.a(a0))
while(a0.l()){a3=A.q_(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.aj(c4)
a4=A.i3(c8.h(0,"changedAt"))
m=A.tw(a4==null?new A.b7(Date.now(),0,!1):new A.b7(A.qN(B.c.v(a4),0),0,!1))
switch(s){case"note":c4=A.tb(q)
break
case"drawing":if(J.aq(o)!==0){c4=n
if(typeof c4!=="number")return c4.aw()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.aq(p)!==0&&J.uF(p,A.yd())
break}if(!c4)throw A.e(B.bz)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.am.ga6().ig(0,new A.lf(s),new A.lg())],c4),a0)
if(J.D(l,0))throw A.e(B.v)
try{k=new A.bC(c5,c6,l)
if(J.D(s,"note")){a1=J.W(q,0)
a2=J.W(q,1)
a3=c7.bx(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.fU(new A.bw(a5,a6,a5,a6,0),new A.bn(""),B.b1)}else a7=new A.fU(c7,new A.bn(""),B.b1)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.i8(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.i9(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.I)(h),++a8){i=h[a8]
if(A.c0(c5,J.bt(B.z.gH(new Float32Array(A.K(A.tt(c7,i))))),new A.lh(c5,l,i),a0)===0)A.r(B.v)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.l(l),0,0,A.a6(n)],c4),a0)===0)A.r(B.v)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.D(s,c3)){a1=J.D(s,"underline")?0.92:0.56
j.i7(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.I)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.aq(c)===4
if(b0){g=J.W(c,0)
f=J.W(c,1)
e=J.W(c,2)
d=J.W(c,3)}if(!b0){h=A.N("Pattern matching error")
throw A.e(h)}b0=j
b0.cD(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.P()
if(typeof b2!=="number")return A.H(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.P()
if(typeof b4!=="number")return A.H(b4)
b0.cD(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.P()
if(typeof b1!=="number")return A.H(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.P()
if(typeof b7!=="number")return A.H(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.P()
if(typeof b9!=="number")return A.H(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.P()
if(typeof c1!=="number")return A.H(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.c0(c5,J.bt(B.z.gH(new Float32Array(A.K(A.tt(c7,b))))),new A.li(c5,l),a0)===0)A.r(B.v)}}h=r
if(typeof h!=="number")return h.bM()
h=B.c.B(h,16)
a1=r
if(typeof a1!=="number")return a1.bM()
a1=B.c.B(a1,8)
a2=r
if(typeof a2!=="number")return a2.iP()
if(c5.j("FPDFAnnot_SetColor",A.b([A.l(l),0,h&255,a1&255,a2&255,255],c4),a0)===0)A.r(B.v)
h=j
a1=h.d
a1.toString
a2=h.r
a2.toString
a9=h.f
a9.toString
h=h.e
h.toString
if(A.ht(c5,A.b([a1,a2,a9,h],t.u),new A.lj(c5,l),a0)===0)A.r(B.v)
h=c8.h(0,"text")
h.toString
A.ao(h)
a1=A.at("\\r\\n|\\n")
h=A.b4(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ah(["Contents",h,"T",A.ao(a1),"CreationDate",m,"M",m],a2,a2)
J.qD(a,new A.lk(k))
if(!J.D(s,c3))if(A.pE(c5,A.J(j),new A.ll(c5,l),a0)===0)A.r(B.v)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.l(l)],c4),t.n)}},
q_(a){var s,r,q=A.b([],t.u)
a.toString
s=J.w(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.aj(r)
q.push(isFinite(r)?r:A.r(B.by))}return q},
tb(a){var s
t.H.a(a)
s=J.v(a)
return s.h(a,2)>0&&s.h(a,3)>0},
tt(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.v(b),r=0;r<s.gk(b);r+=2){q=a.bx(s.h(b,r),s.h(b,r+1))
B.a.E(o,A.b([q.a,q.b],p))}return o},
wH(a,b,c){var s=t.S,r=A.y(s,s)
s=new A.lX(a,b,a.a)
s.$1(new A.lV(c,r))
A.fI(a,b,!1)
s.$1(new A.lW(r,c))},
tw(a){var s=B.h.bp(a.iN().iM(),0,19),r=A.at("[-T:]")
return"D:"+A.b4(s,r,"")+"+00'00'"},
to(a){var s,r,q,p,o,n,m,l,k,j=A.at("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?").dz(a)
if(j==null)return null
s=new A.mG(j)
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
if(k)return A.uY(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.aa()
s=s.$2(10,0)
if(typeof s!=="number")return A.H(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.uZ(r,q,p,o,n-(k*60+s)*l,m).a},
oM:function oM(a){this.a=a},
oL:function oL(a,b){this.a=a
this.b=b},
np:function np(a,b,c){this.a=a
this.b=b
this.c=c},
nq:function nq(a,b){this.a=a
this.b=b},
no:function no(a){this.a=a},
cC:function cC(a,b,c){this.a=a
this.b=b
this.c=c},
bC:function bC(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jR:function jR(a){this.a=a},
k2:function k2(a){this.a=a},
k1:function k1(a,b){this.a=a
this.b=b},
jX:function jX(a,b){this.a=a
this.b=b},
jW:function jW(a,b){this.a=a
this.b=b},
jU:function jU(a){this.a=a},
jT:function jT(a){this.a=a},
jV:function jV(a){this.a=a},
jS:function jS(a,b,c){this.a=a
this.b=b
this.c=c},
jZ:function jZ(a,b){this.a=a
this.b=b},
k_:function k_(a,b,c){this.a=a
this.b=b
this.c=c},
jY:function jY(a){this.a=a},
k0:function k0(a){this.a=a},
mH:function mH(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lu:function lu(a,b,c){this.a=a
this.b=b
this.c=c},
lq:function lq(a,b){this.a=a
this.b=b},
lv:function lv(){},
mO:function mO(a,b){this.a=a
this.b=b},
mP:function mP(){},
mQ:function mQ(){},
lf:function lf(a){this.a=a},
lg:function lg(){},
lh:function lh(a,b,c){this.a=a
this.b=b
this.c=c},
li:function li(a,b){this.a=a
this.b=b},
lj:function lj(a,b){this.a=a
this.b=b},
lk:function lk(a){this.a=a},
ll:function ll(a,b){this.a=a
this.b=b},
lX:function lX(a,b,c){this.a=a
this.b=b
this.c=c},
lZ:function lZ(a,b){this.a=a
this.b=b},
lY:function lY(a,b){this.a=a
this.b=b},
lV:function lV(a,b){this.a=a
this.b=b},
lW:function lW(a,b){this.a=a
this.b=b},
mG:function mG(a){this.a=a},
yr(a){var s,r,q,p,o,n,m=new A.jp()
$.qo()
s=$.pG.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.gia()<2e5))break
if(!a.cz(n))s.push(n);++n}return s},
x5(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.i8(a,"xref",s)))q=116===r&&A.i8(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.i8(a,"endobj",s))return!0}return!1},
wU(a){var s,r,q,p=new A.mg(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
mg:function mg(a){this.a=a},
y7(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.e(B.bK)
s=A.rI(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.I)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.W(s,q)
h=A.l(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.r(A.eu("There is no page "+(h+1)+"."))
n=i
m=d&&J.D(q,0)
if(!m){h=n
h=A.i4(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.e(B.aD)}r=d?A.xE(s,c):A.pU(s,c)
return r}finally{s.bh()}},
yg(a,b){var s,r,q,p,o,n,m,l=A.rI(a,A.b([b],t.gy))
try{s=J.W(l,0)
if(!A.tx(s))throw A.e(B.aD)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.bm()
if(!(n<m))break
J.b_(r,new A.dL(0,q,0))
n=q
if(typeof n!=="number")return n.P()
q=n+1}r=A.pU(l,r)
return r}finally{l.bh()}},
rI(a,b){return new A.kL(a,b,A.y(t.S,t.nP),A.b([],t.e1),A.y(t.k,t.R))},
rY(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.k,a2=A.y(a1,t.mV),a3=t.S,a4=A.y(a1,a3)
for(a1=J.w(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.u(q,a4.fj(new A.u(q,p),new A.lF(),new A.lG()))
n=a2.h(0,o)
if(n==null){n=A.y(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aA(a2,a2.$ti.i("aA<1,2>")).gq(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
for(n=k.ga6(),n=n.gq(n);n.l();)a5.cL(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.wG(j,l.a.ga6()):B.a1
g=new A.lJ(l,a5,j,a8,m)
f=A.a0(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.I)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.lM()
a=new A.lN(new A.lI(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.ga6())
continue}a0=A.b([],a1)
b.$2(l.a.ga6(),new A.lH(j,a0,g))
a.$1(a0)}return m},
y1(a,b,c,d,e){var s=a.a,r=new A.nd(s)
r.$1$3(b,c,new A.nc(c,e,s,r,b,a,d),t.o)},
y3(a,b){return A.ae(A.dK(a.a),new A.nh(a,b),t.L)},
rZ(a){var s,r,q,p,o=a.ap()
for(s=0,r=0;r<2;++r){q=B.cl[r]
for(p=A.fK(o,q,0);p>=0;p=A.fK(o,q,p+1))++s}return s},
fF(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.jc(q,b,new A.mh(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.aq(b))throw A.e(B.aE)
for(p=A.al(b,0,n),o=J.w(p.a),n=p.b,p=new A.Q(o,n,A.f(p).i("Q<1>"));p.l();){s=p.c
s=s>=0?new A.u(n+s,o.gn()):A.r(A.U())
A.xJ(a,s.b,c,l+s.a)}},
xJ(a,b,c,d){return c.Y(d,new A.mS(c,a,b),t.o)},
wG(a,b){var s,r,q,p=A.a0(t.S)
for(s=b.gq(b),r=t.P;s.l();){q=s.gn()
a.Y(q,new A.lS(a,p,q),r)}return p},
t4(a,b,c,d){return a.Y(b,new A.m9(a,c,d),t.o)},
xE(a,b){return A.ae(A.ar(a.a,B.a.gW(a.b)),new A.mL(a,b),t.p)},
tm(a,b){var s,r,q,p,o,n,m=a.a,l=A.xq(b),k=A.r0(b,A.T(b).c).bj(l),j=A.q(k,A.f(k).c)
B.a.bo(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.I)(j),++q){p=j[q]
o=B.a.bH(b,p)
B.a.iF(b,o)
n=p===0?0:B.a.bH(b,p-1)+1
B.a.dC(b,n,p)
if(o===n)continue
if(A.c0(m,J.bt(B.a0.gH(new Int32Array(A.K(A.b([o],s))))),new A.mF(m,a,n),r)===0)throw A.e(B.bo)}return A.r0(j,A.T(j).c)},
xq(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.eI(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.b.a1(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.a.m(h,s,k[r])}if(o===k.length)B.a.p(k,s)
else B.a.m(k,o,s)}l=A.a0(i)
s=k.length===0?-1:B.a.gR(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.p(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
pU(a,b){return A.ae(A.dK(a.a),new A.m1(a,b),t.p)},
dL:function dL(a,b,c){this.a=a
this.b=b
this.c=c},
kL:function kL(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kM:function kM(a){this.a=a},
lF:function lF(){},
lG:function lG(){},
lI:function lI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lO:function lO(a){this.a=a},
lJ:function lJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lK:function lK(a,b){this.a=a
this.b=b},
lL:function lL(a){this.a=a},
lM:function lM(){},
lN:function lN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lH:function lH(a,b,c){this.a=a
this.b=b
this.c=c},
lE:function lE(a){this.a=a},
nd:function nd(a){this.a=a},
ne:function ne(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nc:function nc(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
n9:function n9(a){this.a=a},
na:function na(a,b,c){this.a=a
this.b=b
this.c=c},
n8:function n8(){},
nb:function nb(a,b,c){this.a=a
this.b=b
this.c=c},
nh:function nh(a,b){this.a=a
this.b=b},
ng:function ng(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mh:function mh(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mS:function mS(a,b,c){this.a=a
this.b=b
this.c=c},
mR:function mR(a){this.a=a},
lS:function lS(a,b,c){this.a=a
this.b=b
this.c=c},
m9:function m9(a,b,c){this.a=a
this.b=b
this.c=c},
m8:function m8(a,b,c){this.a=a
this.b=b
this.c=c},
mL:function mL(a,b){this.a=a
this.b=b},
mJ:function mJ(){},
mK:function mK(a){this.a=a},
mI:function mI(){},
mF:function mF(a,b,c){this.a=a
this.b=b
this.c=c},
m1:function m1(a,b){this.a=a
this.b=b},
vE(a,b){var s,r=A.b([],t.cY)
for(s=J.w(b);s.l();)r.push(A.pF(s.gn()))
r=J.ii(a,new A.jm(r),t.fb)
r=A.q(r,r.$ti.i("a3.E"))
return r},
pV(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bm()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.l(i)],l),k)
if(J.D(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.l(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.l(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.cE(g)
if(o===0)A.r(B.U)}r=new A.fB(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.l.u(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.l(s)],l),h)}}q=i
if(typeof q!=="number")return q.P()
i=q+1}},
q5(a,b,c){return a.Y(b,new A.nf(a,c),t.o)},
yP(a,b){return A.ae(A.ar(a,b),new A.oR(a),t.fS)},
yp(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.y(t.S,t.W)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.I)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.a.ab(o,new A.nN())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.e(B.bG)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.a.p(o,p)}s=new A.nQ(a,b,a0,c)
r=new A.nT(c)
o=new A.nW(s,r,c,a1)
n=new A.nU(a,b,r)
d.a=null
l=o.$1$onTop(B.a1)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("a_<1>")
j=new A.nS(d,n.$2(k,new A.a_(c,m)),c)
i=m.i("a1<d.E>")
h=A.q(new A.a1(new A.a_(c,m),m.i("p(d.E)").a(j),i),i.i("d.E"))
if(h.length===0)return k
d.a.E(0,s.$1$1(new A.nO(r,h),t.e5))
s=A.T(h)
r=s.i("a1<1>")
g=A.aT(new A.a1(h,s.i("p(1)").a(j),r),r.i("d.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.qD(n.$2(e,g),new A.nP(d,c))
return e},
vR(a,b,c){var s=new A.aG(A.b([],t.t))
s.fG(a,b,c)
return s},
wf(a,b,c){var s,r=A.y(t.C,t.S)
try{b.a8(0,new A.lb(r,a,c))}finally{s=r
new A.aB(s,A.f(s).i("aB<2>")).a8(0,a.a.gi1())}},
ww(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.e(B.bE)
s=t.N
r=A.y(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.I)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.a0(t.I)
for(n=new A.V(r,r.r,r.e,r.$ti.i("V<1>"));n.l();)q.p(0,A.eX(B.a.gW(n.d.split(":")),null))
m=A.y(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.C(0,j))continue
A.q5(a,j,new A.lp(a,j,r,k,m))}}if(r.a!==0)throw A.e(B.bD)
if(m.a!==0)throw A.e(m.gau().gW(0).eX(A.vf(m.ga6(),!0,s)))},
wh(a,b,c,d,e){var s=A.wC(a,b,c,d)
if(s.gc3(s))if(e)A.tB(a,b,a,b,s)
else A.tI(a,b,s)
a.Y(b,new A.le(a,c,e,d),t.P)},
wC(a,b,c,d){return a.Y(b,new A.lQ(a,c,d),t.nO)},
rR(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
if(a8){if(0>=a7)return A.a(b2,0)
a3=b2[0]
if(1>=a7)return A.a(b2,1)
a4=b2[1]
if(2>=a7)return A.a(b2,2)
a5=b2[2]
if(3>=a7)return A.a(b2,3)
a6=b2[3]}if(!a8)throw A.e(A.N(a2))
s=A.b([],t.hV)
r=0
a7=t.a
a8=t.S
g=t.n
f=t.u
e=t.V
for(;;){d=r
c=a9.j("FPDFPage_GetAnnotCount",A.b([b0],a7),a8)
if(typeof d!=="number")return d.bm()
if(!(d<c))break
A:{q=a9.j("FPDFPage_GetAnnot",A.b([b0,A.l(r)],a7),a8)
if(J.D(q,0))break A
try{p=a9.j("FPDFAnnot_GetSubtype",A.b([A.l(q)],a7),a8)
if(J.D(p,20)!==b3||J.D(p,2)||J.D(p,16))break A
if((a9.j("FPDFAnnot_GetFlags",A.b([A.l(q)],a7),a8)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.q6(a9,q,b1)
d=J.aq(k)===4
if(d){o=J.W(k,0)
n=J.W(k,1)
m=J.W(k,2)
l=J.W(k,3)}if(!d){d=A.N(a2)
throw A.e(d)}d=a3
c=o
c=Math.max(A.aZ(d),A.aZ(c))
d=a4
b=n
j=A.b([c,Math.max(A.aZ(d),A.aZ(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.P()
if(typeof d!=="number")return A.H(d)
c=o
a=m
if(typeof c!=="number")return c.P()
if(typeof a!=="number")return A.H(a)
a=Math.min(b+d,c+a)
c=J.W(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.P()
if(typeof b!=="number")return A.H(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.P()
if(typeof a1!=="number")return A.H(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.W(j,1)],f)
if(J.W(i,0)>0&&J.W(i,1)>0){d=r
c=A.q(j,e)
h=c
J.uA(h,i)
J.b_(s,new A.u(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.l(q)],a7),g)}}d=r
if(typeof d!=="number")return d.P()
r=d+1}return s},
q2(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.v(b),h=i.gk(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.e(A.N("Pattern matching error"))
r=600/a.gbF()
q=600/a.gbv()
p=new A.mU()
if(typeof s!=="number")return s.aa()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.H(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.aa()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.H(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.hD)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.u((h+o)*4,(h+n)*4))}return i},
xf(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
ex:function ex(a,b,c){this.a=a
this.b=b
this.c=c},
bL:function bL(a,b,c){this.a=a
this.b=b
this.c=c},
jm:function jm(a){this.a=a},
jn:function jn(a,b){this.a=a
this.b=b},
jo:function jo(a,b){this.a=a
this.b=b},
fB:function fB(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
l4:function l4(a){this.a=a},
l6:function l6(a){this.a=a},
l5:function l5(a,b){this.a=a
this.b=b},
l7:function l7(a){this.a=a},
l3:function l3(a){this.a=a},
kZ:function kZ(a){this.a=a},
l0:function l0(a){this.a=a},
l_:function l_(a,b){this.a=a
this.b=b},
l1:function l1(a){this.a=a},
l2:function l2(a){this.a=a},
kY:function kY(){},
kT:function kT(a){this.a=a},
kU:function kU(a){this.a=a},
kW:function kW(a){this.a=a},
kX:function kX(a){this.a=a},
kV:function kV(a,b){this.a=a
this.b=b},
nf:function nf(a,b){this.a=a
this.b=b},
oR:function oR(a){this.a=a},
oP:function oP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oO:function oO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oQ:function oQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oN:function oN(a,b){this.a=a
this.b=b},
nN:function nN(){},
nQ:function nQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nR:function nR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nT:function nT(a){this.a=a},
nW:function nW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nY:function nY(a,b,c){this.a=a
this.b=b
this.c=c},
nZ:function nZ(a){this.a=a},
nX:function nX(){},
nU:function nU(a,b,c){this.a=a
this.b=b
this.c=c},
nV:function nV(a,b){this.a=a
this.b=b},
nS:function nS(a,b,c){this.a=a
this.b=b
this.c=c},
nO:function nO(a,b){this.a=a
this.b=b},
nP:function nP(a,b){this.a=a
this.b=b},
aG:function aG(a){this.a=a
this.b=$},
kw:function kw(a){this.a=a},
kx:function kx(a,b,c){this.a=a
this.b=b
this.c=c},
lb:function lb(a,b,c){this.a=a
this.b=b
this.c=c},
lp:function lp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lo:function lo(a,b,c){this.a=a
this.b=b
this.c=c},
le:function le(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lQ:function lQ(a,b,c){this.a=a
this.b=b
this.c=c},
lP:function lP(a,b){this.a=a
this.b=b},
mU:function mU(){},
u8(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.fK(b2,"/Type/OCG",0)<0)return b2
s=A.bf(b2)
r=s.d
r===$&&A.h()
q=r.h(0,"Root")
q.toString
p=t.A.a(q).a
o=s.h(0,p)
q=t.G
o=q.b(o)?o:B.x
n=o.h(0,b0)
m=n instanceof A.t?s.h(0,n.a):n
m=q.b(m)?m:B.x
l=A.mC(s,m.h(0,b1))
k=A.tg(s)
j=k.$ti
i=j.i("a1<d.E>")
h=A.q(new A.a1(k,j.i("p(d.E)").a(new A.pa(l)),i),i.i("d.E"))
if(h.length===0)return b2
k=t.N
g=A.a0(k)
f=A.a0(k)
for(j=b4.a,j=new A.aK(j,j.r,j.e,b4.$ti.i("aK<1>"));j.l();){e=A.bf(j.d.bz(!0))
i=e.d
i===$&&A.h()
i=i.h(0,"Root")
if(i instanceof A.t){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a2(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9}i=(q.b(i)?i:B.x).h(0,b0)
if(i instanceof A.t){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a2(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9
c=i}else c=i
i=(q.b(c)?c:B.x).h(0,"D")
if(i instanceof A.t){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a2(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.x
a=A.mC(e,b.h(0,"ON"))
a0=A.mC(e,b.h(0,"OFF"))
for(i=A.tg(e),d=J.w(i.a),i=new A.bB(d,i.b,i.$ti.i("bB<1>")),a1=e.b,a2=e.a;i.l();){a3=d.gn()
if(!a0.C(0,a3))a4=!J.D(b.h(0,"BaseState"),"/OFF")||a.C(0,a3)
else a4=!1
a5=a4?g:f
if(a1.u(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a2(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.T()}else a3=a9
a5.p(0,A.ds(a3))}}j=t.S
i=new A.pc(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.bf(b3.bz(!0)):s)
d=t.X
a6=A.y(j,d)
a1=new A.p9(a6)
a2=new A.pd(s)
a3=m.h(0,"D")
b=a3 instanceof A.t?s.h(0,a3.a):a3
b=q.b(b)?b:B.x
q=m.h(0,"D")
a3=A.bZ(b,k,d)
a5=A.T(h)
a7=a5.i("p(1)")
a5=a5.i("a1<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.a1(h,a7.a(new A.pb(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.a1(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.bZ(o,k,d)
d=A.bZ(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.bS(A.y(j,t._))
j.eN(0,s,a6)
return j.aO(r)},
tg(a){var s=a.b,r=A.f(s).i("a_<1>")
return new A.a1(new A.a_(s,r),r.i("p(d.E)").a(new A.mp(a)),r.i("a1<d.E>"))},
mC(a,b){var s,r,q=A.a0(t.S),p=b instanceof A.t?a.h(0,b.a):b
if(t.j.b(p))for(s=J.w(p);s.l();){r=s.gn()
if(r instanceof A.t)q.p(0,r.a)}return q},
pa:function pa(a){this.a=a},
pc:function pc(a,b,c){this.a=a
this.b=b
this.c=c},
p9:function p9(a){this.a=a},
pd:function pd(a){this.a=a},
pb:function pb(a){this.a=a},
mp:function mp(a){this.a=a},
bi(a,b,c,d,e,f){return new A.L(a,f,c,e,d,b)},
eu(a){return new A.L(B.u,null,null,null,B.f,a)},
bx(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.bl(t.p.a(s),A.fE(a.h(0,"password")))},
dK(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.e(B.bM)
return new A.S(a,s,0,null)},
ar(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.e(B.bn)
s=a.ck(k)
B.e.bn(a.ak(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.dN(a,r,new A.j3(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.cP:B.cZ
break
case 5:k=B.b_
break
default:k=B.dj
break}throw A.e(A.bi(k,m,m,B.f,m,m))}return new A.S(a,o,s,r)},
wW(a){var s,r,q,p,o,n,m
for(s=A.fK(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.fK(a,"/XFA",p)){p=s+4
if(p<r){o=new A.au(" [<")
if(!(p<r))return A.a(a,p)
o=!o.C(o,a[p])}else o=!0
if(o)continue
n=A.xm(a," obj",s)
m=n<0?-1:A.fK(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.i(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
fK(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.i8(a,b,r))return r
return-1},
xm(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.i8(a,b,s))return s
return-1},
i8(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
ae(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.bh()}},
b3(a,b){return A.am(a,16,new A.oS(a,b),t.R)},
i4(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
tx(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
xy(a,b){var s
try{A.ar(a,new A.bl(b.a,null)).bh()
return!1}catch(s){if(A.aI(s) instanceof A.L)return!0
else throw s}},
yD(a,b){return A.ae(A.ar(a,b),new A.ok(a,b),t.G)},
L:function L(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bl:function bl(a,b){this.a=a
this.b=b},
S:function S(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
j3:function j3(a,b,c){this.a=a
this.b=b
this.c=c},
j5:function j5(a,b){this.a=a
this.b=b},
j4:function j4(a){this.a=a},
oS:function oS(a,b){this.a=a
this.b=b},
ok:function ok(a,b){this.a=a
this.b=b},
ol:function ol(a,b){this.a=a
this.b=b},
pF(a){var s,r,q
a.toString
t.f.a(a)
s=a.h(0,"pixels")
s.toString
t.p.a(s)
r=a.h(0,"width")
r.toString
r=B.c.v(A.aj(r))
q=a.h(0,"height")
q.toString
return new A.aV(s,r,B.c.v(A.aj(q)))},
tN(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=c.a
k.c=p
o=k.b=c.b
n=k.a=c.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.e(B.ai)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.am(j,s,new A.oi(k,j,s,r),t.P)
A.ht(j,d,new A.oj(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.l(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.l(r)],m),t.n)}},
tY(a,b){return A.ae(A.dK(a.a),new A.oC(a,b),t.S)},
mA(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.ht(a,c,new A.mB(a,r),s)
return r},
tM(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.D(a6,0))throw A.e(B.T)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.aq(m)===6
if(h){s=J.W(m,0)
r=J.W(m,1)
q=J.W(m,2)
p=J.W(m,3)
o=J.W(m,4)
n=J.W(m,5)}if(!h){a5=A.N("Pattern matching error")
throw A.e(a5)}h=o
g=o
f=s
if(typeof g!=="number")return g.P()
if(typeof f!=="number")return A.H(f)
e=o
d=q
if(typeof e!=="number")return e.P()
if(typeof d!=="number")return A.H(d)
c=o
b=s
if(typeof c!=="number")return c.P()
if(typeof b!=="number")return A.H(b)
a=q
if(typeof a!=="number")return A.H(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.a.bo(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.P()
if(typeof c!=="number")return A.H(c)
d=n
e=p
if(typeof d!=="number")return d.P()
if(typeof e!=="number")return A.H(e)
f=n
g=r
if(typeof f!=="number")return f.P()
if(typeof g!=="number")return A.H(g)
h=p
if(typeof h!=="number")return A.H(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.a.bo(a2)
k=a2
j=!J.D(A.ht(a3,A.b([J.cN(l),J.pq(k),J.pq(l),J.cN(k)],a0),new A.oh(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.l(a6),196],a4),a5)!==0
if(!j)throw A.e(B.T)
i=A.mA(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.l(a6),A.l(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.l(i)],a4),t.n)
throw A.e(B.T)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.l(a6)],a4),t.n)}},
i9(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.D(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.l(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.l(q)],s),t.n)}},
q6(a,b,c){var s,r=null,q=A.am(a,16,new A.nm(a,b),t.H),p=J.v(q),o=p.gk(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.e(A.N("Pattern matching error"))
return c.bE(s,l,m,n)},
oc(a,b){var s=t.S
return A.cU(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).Z(0,new A.od(a,b))},
q1(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
ta(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.l();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
tI(a,b,c){var s=a.a
if(!a.Y(b,new A.o6(s),t.y))return
A.ae(A.dK(s),new A.o7(s,b,a,c),t.P)},
tB(a,b,c,d,e){var s=c.a
c.Y(d,new A.nu(e,s,a.Y(b,new A.nv(s,a,e),t.iU),c),t.P)},
tE(a,b){a.Y(b,new A.nK(a.a),t.P)},
u5(a,b){var s=a.length
return s===b.length&&A.cU(s,t.S).ab(0,new A.p0(a,b))},
q9(a,b,c,d,e){var s=b*c*4
return A.am(a,s,new A.nC(e,a,s,b,c,d),t.C)},
qi(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
for(s=a.length,r=0;r<600;++r)for(q=r*600,p=0;p<600;++p){o=(q+p)*4
n=B.b.a1(r,6)*100+B.b.a1(p,6)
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
tO(a,b){return A.cU(1e4,t.S).ab(0,new A.on(a,b))},
fI(a,b,c){return a.Y(b,new A.nE(a,0,c),t.p)},
qa(a,b,c,d){return A.tD(a,new A.nD(a,b,B.b.a9(-c,4),d))},
tD(a,b){var s=a.a
return A.am(s,144e4,new A.nF(s,b),t.p)},
aV:function aV(a,b,c){this.a=a
this.b=b
this.c=c},
jd:function jd(a){this.a=a},
oi:function oi(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oj:function oj(a,b){this.a=a
this.b=b},
oC:function oC(a,b){this.a=a
this.b=b},
oB:function oB(a,b,c){this.a=a
this.b=b
this.c=c},
mB:function mB(a,b){this.a=a
this.b=b},
oh:function oh(a,b){this.a=a
this.b=b},
nm:function nm(a,b){this.a=a
this.b=b},
od:function od(a,b){this.a=a
this.b=b},
o6:function o6(a){this.a=a},
o7:function o7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o2:function o2(a,b,c){this.a=a
this.b=b
this.c=c},
o3:function o3(a,b){this.a=a
this.b=b},
o1:function o1(a,b,c){this.a=a
this.b=b
this.c=c},
o4:function o4(a){this.a=a},
o5:function o5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o_:function o_(a,b){this.a=a
this.b=b},
o0:function o0(a,b){this.a=a
this.b=b},
nv:function nv(a,b,c){this.a=a
this.b=b
this.c=c},
nw:function nw(a){this.a=a},
nt:function nt(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nu:function nu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ns:function ns(a,b){this.a=a
this.b=b},
nK:function nK(a){this.a=a},
p0:function p0(a,b){this.a=a
this.b=b},
nC:function nC(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
on:function on(a,b){this.a=a
this.b=b},
nE:function nE(a,b,c){this.a=a
this.b=b
this.c=c},
nD:function nD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nF:function nF(a,b){this.a=a
this.b=b},
yi(a,b,c){return A.ae(A.ar(a,b),new A.nz(c,a),t.p)},
nz:function nz(a,b){this.a=a
this.b=b},
ny:function ny(a,b,c){this.a=a
this.b=b
this.c=c},
nx:function nx(a,b,c){this.a=a
this.b=b
this.c=c},
vo(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
a.toString
s=t.j
s.a(a)
r=J.v(a)
q=r.gk(a)===3
p=d
o=d
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=d
if(!q)throw A.e(A.N("Pattern matching error"))
n.toString
r=B.c.v(A.aj(n))
q=A.a0(t.S)
p.toString
m=J.w(s.a(p))
while(m.l()){l=m.gn()
l.toString
q.p(0,B.c.v(A.aj(l)))}m=A.b([],t.nQ)
o.toString
k=J.w(s.a(o))
j=t.u
while(k.l()){i=k.gn()
h=A.b([],j)
i.toString
s.a(i)
g=J.v(i)
f=g.h(i,0)
f.toString
f=J.w(s.a(f))
while(f.l()){e=f.gn()
e.toString
h.push(A.aj(e))}f=A.pF(g.h(i,1))
m.push(new A.fp(g.h(i,2)==null?d:A.vI(g.h(i,2)),f,h))}return new A.eV(r,q,m)},
yn(a,b,c){return A.ae(A.ar(a,b),new A.nM(c,a,b),t.p)},
cJ(a){return new A.L(B.aZ,null,null,null,B.f,a)},
xC(a,b){var s,r,q
try{r=A.pD(a,b)
return r}catch(q){r=A.aI(q)
if(r instanceof A.ab){s=r
throw A.e(A.cJ(s.a))}else throw q}},
wx(d0,d1,d2,d3,d4,d5,d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=null,c1="Properties",c2="Font",c3="FPDF_GetSecurityHandlerRevision",c4="Resources",c5="Its lists hold locked text.",c6={},c7=d0.a,c8=A.ia(c7,d1),c9=d6.b
if(c9.a!==0&&!A.tP(c7,d2,c8))throw A.e(A.cJ("The page is drawn in another way than its instructions say."))
if(c9.Z(0,new A.lr(c8)))throw A.e(B.aF)
s=A.y2(c7,d3,d2,c8,c9)
r=d4.h(0,d5)
r.toString
q=t.G
q.a(r)
p=t.N
o=t.X
n=A.bZ(r,p,o)
if(c9.a!==0){n.ag(0,"Thumb")
n.ag(0,"PieceInfo")}m=A.y(p,o)
l=d2.c
k=l.h(0,"XObject")
if(k instanceof A.t)k=d3.h(0,k.a)
if(q.b(k))m.E(0,k)
j=A.tT(d4,r)
i=new A.lw(d4,j)
h=i.$1(c1)
g=i.$1(c2)
f=A.xx(d3,d2,c9)
e=A.tX(d2,c9).bj(f)
q=d7.c
q.e.m(0,d5,e)
d=!A.tL(d3,l)
l=A.a0(p)
for(c=A.aF(c9,c9.r,A.f(c9).c),b=d2.b,a=c.$ti.c;c.l();){a0=c.d
if(a0==null)a0=a.a(a0)
if(a0>>>0!==a0||a0>=b.length)return A.a(b,a0)
a1=b[a0].x
if(a1!=null){a0=d&&!e.C(0,a1)
a2=a1}else{a2=c0
a0=!1}if(a0)l.p(0,a2)}for(c=A.aF(l,l.r,l.$ti.c),b=c.$ti.c,a=q.b;c.l();){a0=c.d
a3=m.ag(0,a0==null?b.a(a0):a0)
if(a3 instanceof A.t)a.p(0,a3.a)}for(c=A.aF(f,f.r,A.f(f).c),b=c.$ti.c,a=q.c;c.l();){a0=c.d
a4=h.ag(0,a0==null?b.a(a0):a0)
if(a4 instanceof A.t)a.p(0,a4.a)}a5=A.xA(d2,c9)
for(c=A.aF(a5,a5.r,A.f(a5).c),b=c.$ti.c,a=q.d;c.l();){a0=c.d
a6=A.tS(c2,g.ag(0,a0==null?b.a(a0):a0))
if(a6!=null)a.p(0,a6)}q.f.m(0,d5,A.qb(d2,c9))
c6.a=a5.a!==0
q.a.m(0,d5,A.xv(d3,d2,c9))
a7=new A.dg($.dv())
c9=d6.c
if(c9.length===0)a7.p(0,s)
else{a8={}
a9=A.b3(c7,d1)
a7.p(0,B.n.a7(d2.d))
a7.p(0,s)
a7.p(0,B.n.a7(d2.e))
a8.a=0
for(q=c9.length,b0=0;b0<c9.length;c9.length===q||(0,A.I)(c9),++b0){c=c9[b0]
b1=c.c
b2=c.a
do a2="New"+a8.a++
while(m.u(a2))
m.m(0,a2,A.wg(d7,c.b))
c=J.v(b1)
b=c.gk(b1)===4
b3=c0
b4=c0
b5=c0
if(b){b6=c.h(b1,0)
b3=c.h(b1,1)
b4=c.h(b1,2)
b5=c.h(b1,3)}else b6=c0
if(!b)throw A.e(A.N("Pattern matching error"))
c=a9.bl(b6,b3,b4,b5)
b=A.T(c)
a=b.i("n(1)").a(new A.ls())
b7=b2==null||b2.z.length===0?c0:A.z4(b2,b1,a9,new A.lt(a8,c6,g,d7))
a0=b7==null
b8=a0?c0:b7.b
if(b8==null)b8=""
b=new A.a9(c,a,b.i("a9<1,n>")).an(0," ")
c=a0?c0:b7.a
if(c==null)c=""
a7.p(0,B.n.a7(b8+"q "+b+" cm /"+a2+" Do Q\n"+c))}}n.m(0,"Contents",d7.aR(0,A.y(p,o),a7.ba()))
if(c9.length!==0||l.a!==0||f.a!==0||a5.a!==0){c9=d0.b
q=t.a
l=t.S
if(c7.j(c3,A.b([c9],q),l)>=0&&!r.u(c4)||r.h(0,c4) instanceof A.t)if(c7.j(c3,A.b([c9],q),l)>=0&&A.pW(j))throw A.e(A.cJ(c5))
for(r=[new A.u(c2,c6.a),new A.u(c1,f.a!==0)],c=r.length,b0=0;b0<c;++b0){b=r[b0]
b9=b.a
if(b.b&&c7.j(c3,A.b([c9],q),l)>=0&&j.h(0,b9) instanceof A.t&&A.pW(i.$1(b9)))throw A.e(A.cJ(c5))}c9=A.bZ(j,p,o)
c9.m(0,"XObject",m)
if(c6.a)c9.m(0,c2,g)
if(f.a!==0)c9.m(0,c1,h)
n.m(0,c4,c9)}d7.b.m(0,d5,n)},
pW(a){var s
A:{if(t.f.b(a)){s=a.gau()
s=s.Z(s,A.tZ())
break A}if(t.j.b(a)){s=J.pn(a,A.tZ())
break A}if(typeof a=="string"){s=B.h.dT(a,"(")||B.h.dT(a,"<")
break A}s=!1
break A}return s},
xA(a,b){var s,r,q,p,o,n,m,l=A.a0(t.N)
for(s=A.aF(b,b.r,A.f(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o=r[p]
n=null
p=!1
m=o.y
if(m!=null){n=m==null?A.ao(m):m
p=B.a.Z(o.w,new A.mD(a))}if(p)l.p(0,n)}return l.a===0?l:l.bj(A.qb(a,b))},
ti(a,b){var s,r,q,p,o=A.a0(t.S)
for(s=A.aF(b,b.r,A.f(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o.E(0,r[p].w)}s=o.$ti
r=s.i("bP<1,b9>")
return new A.a1(new A.bP(o,s.i("b9(1)").a(new A.mx(a)),r),r.i("p(d.E)").a(new A.my()),r.i("a1<d.E>"))},
xv(a,b,c){var s,r,q,p,o,n,m,l,k=t.N,j=A.a0(k)
for(s=A.ti(b,c),r=J.w(s.a),s=new A.bB(r,s.b,s.$ti.i("bB<1>")),q=b.a.a;s.l();){p=r.gn().b
if(B.a.gR(p).a===B.H){o=A.t3(a,b,B.a.gR(p)).h(0,"MCID")
if(typeof o=="string")j.p(0,o)
else j.E(0,A.a0(k))}else for(n=0;m=n+1,m<B.a.gR(p).d.length;n+=2){l=B.a.gR(p).d
if(!(n<l.length))return A.a(l,n)
l=l[n]
if(B.j.a5(A.Y(q,l.b,l.c))==="/MCID"){l=B.a.gR(p).d
if(!(m<l.length))return A.a(l,m)
m=l[m]
j.p(0,B.j.a5(A.Y(q,m.b,m.c)))}}}return j},
xx(a,b,c){var s,r,q,p,o,n,m,l=A.aT(A.ti(b,c),t.a7),k=new A.mz(b),j=t.N,i=A.a0(j)
for(s=b.a.gb_(),r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
if(!l.C(0,p)){o=k.$1(p)
if(o!=null)i.p(0,o)}}j=A.a0(j)
for(l=A.aF(l,l.r,A.f(l).c),s=l.$ti.c;l.l();){r=l.d
if(r==null)r=s.a(r)
if(A.tv(a,b,r)!=null){n=k.$1(r)
if(n!=null){r=!i.C(0,n)
m=n}else{m=null
r=!1}if(r)j.p(0,m)}}return j},
t3(a,b,c){var s,r,q,p=b.c.h(0,"Properties")
if(p instanceof A.t)p=a.h(0,p.a)
s=t.f
if(s.b(p)){r=p.h(0,B.h.av(B.j.a5(A.Y(b.a.a,c.b,c.c)),1))
q=r instanceof A.t?a.h(0,r.a):r}else q=null
return s.b(q)?q:B.co},
wg(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
e.a=e.b=null
s=b.a
r=e.b=b.b
q=e.a=b.c
if(r<=0||q<=0||s.length!==r*q*4)throw A.e(B.ai)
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
m[k]=s[i]}p=new A.ld(e)
f=B.e.Z(m,new A.lc())?a.aR(0,p.$1("/DeviceGray"),m):null
p=A.bZ(p.$1("/DeviceRGB"),t.N,t.X)
if(f!=null)p.m(0,"SMask",f)
return a.aR(0,p,n)},
y2(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a9.a,a2=a9.b,a3=A.b([],t.hR),a4=t.S,a5=A.a0(a4),a6=A.a0(a4)
for(a4=A.qn(a9),s=a4.length,r=0;r<a4.length;a4.length===s||(0,A.I)(a4),++r){q={}
p=a4[r]
q.a=null
p=p.a
o=p[1]
q.a=p[3]
n=p[4]
m=p[0]
if(!b1.i3(o))continue
a6.E(0,o)
p=B.a.h(a2,J.cN(o)).w
l=A.T(p)
a5.E(0,new A.a1(p,l.i("p(1)").a(new A.nj(q)),l.i("a1<1>")))
B.a.p(a3,new A.ce(m,n," "))}for(a4=b1.bj(a6),a4=A.aF(a4,a4.r,A.f(a4).c),s=t.s,p=a4.$ti.c,l=a1.a;a4.l();){k=a4.d
if(k==null)k=p.a(k)
if(k>>>0!==k||k>=a2.length)return A.a(a2,k)
j=a2[k]
i=j.a
h=i.a
g=i.b
a5.E(0,j.w)
f=A.b([],s)
if(h==="'")f.push("T*")
if(h==='"'&&g.length>=3){e=g.length
d=e-3
if(!(d>=0))return A.a(g,d)
d=g[d]
d=B.j.a5(A.Y(l,d.b,d.c))
e=g.length
c=e-2
if(!(c>=0))return A.a(g,c)
c=g[c]
f.push(d+" Tw "+B.j.a5(A.Y(l,c.b,c.c))+" Tc T*")}if(j.b&&j.f)f.push(A.y0(a7,b0,a2,k))
B.a.p(a3,new A.ce(i.d,i.c," "+B.a.an(f," ")+" "))}for(a4=A.aF(a5,a5.r,a5.$ti.c),s=a4.$ti.c;a4.l();){p=a4.d
if(p==null)p=s.a(p)
k=a1.gb_()
if(p>>>0!==p||p>=k.length)return A.a(k,p)
b=A.tv(a8,a9,k[p])
if(b!=null)B.a.p(a3,b)}B.a.al(a3,new A.nk())
a=new A.dg($.dv())
for(a4=a3.length,a0=0,r=0;r<a3.length;a3.length===a4||(0,A.I)(a3),++r,a0=m){s=a3[r]
m=s.a
a.p(0,A.Y(l,a0,s.b))
a.p(0,B.n.a7(s.c))}a.p(0,A.Y(l,a0,null))
return a.ba()},
y0(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.e(B.bw)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.oz(a,b[a0])
d=J.v(r)
s=d.gk(r)===6
q=g
p=g
o=g
if(s){n=d.h(r,0)
q=d.h(r,1)
p=d.h(r,4)
o=d.h(r,5)}else n=g
if(!s)throw A.e(A.N(f))
if(!(e>=0&&e<b.length))return A.a(b,e)
m=A.oz(a,b[e])
d=J.v(m)
s=d.gk(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.e(A.N(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.qc(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.qc(a,b[e])
if(typeof n!=="number")return n.aa()
if(typeof q!=="number")return q.aa()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.e(A.cJ("The text has no size."))
if(typeof l!=="number")return l.aW()
if(typeof p!=="number")return A.H(p)
if(typeof k!=="number")return k.aW()
if(typeof o!=="number")return A.H(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.aI(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
tv(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(c.a!=="BDC"||c.b.length<2)return null
s=b.a
r=B.a.gR(c.b)
if(A.tR(s,c))return new A.ce(r.c,r.b,"<<>>")
if(r.a===B.H){q=A.t3(a,b,r)
if(!B.b5.Z(0,new A.ni(q)))return null
p=q.h(0,"MCID")
o=typeof p=="string"?"<</MCID "+p+">>":"<<>>"
return new A.ce(r.c,r.b,o)}o=A.b([],t.s)
for(n=r.d,m=s.a,l=0;k=l+1,j=n.length,k<j;l+=2){if(!(l<j))return A.a(n,l)
j=n[l]
if(!B.b5.C(0,B.j.a5(A.Y(m,j.b,j.c)))){if(!(l<n.length))return A.a(n,l)
j=n[l]
j=B.j.a5(A.Y(m,j.b,j.c))
if(!(k<n.length))return A.a(n,k)
k=n[k]
o.push(j+" "+B.j.a5(A.Y(m,k.b,k.c)))}}if(o.length===(j/2|0))return null
return new A.ce(r.c,r.b,"<<"+B.a.an(o," ")+">>")},
xz(a,b){var s,r,q,p,o=a.b,n=new A.a_(o,A.f(o).i("a_<1>")).ac(0,B.ac)+1
o=A.b([],t.gY)
for(s=A.al(b,0,t.du),r=J.w(s.a),q=s.b,s=new A.Q(r,q,A.f(s).i("Q<1>"));s.l();){p=s.c
p=p>=0?new A.u(q+p,r.gn()):A.r(A.U())
o.push(new A.dX(p.b.a,"/FlateDecode",n+p.a))}return o},
xp(a,b,c,d){return A.ae(A.ar(a,b),new A.mu(a,d,c),t.jZ)},
wj(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.j.a5(m)},
y5(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.y(a0,a0)
for(s=t.jT,r=A.al(a4,0,s),q=J.w(r.a),p=r.b,r=new A.Q(q,p,A.f(r).i("Q<1>"));r.l();){o=r.c
o=o>=0?new A.u(p+o,q.gn()):A.r(A.U())
a1.m(0,-o.a-1,o.b.c)}r=t.X
q=A.y(a0,r)
for(p=a3.b,p=new A.aA(p,A.f(p).i("aA<1,2>")).gq(0);p.l();){o=p.d
q.m(0,o.a,A.ib(o.b,a1))}p=t.G
o=A.y(a0,p)
for(s=A.al(a4,0,s),n=J.w(s.a),m=s.b,s=new A.Q(n,m,A.f(s).i("Q<1>")),l=a3.a,k=t.N;s.l();){j=s.c
j=j>=0?new A.u(m+j,n.gn()):A.r(A.U())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.ib(l[i].b,a1)
j.toString
p.a(j)
g=A.eH(k,r)
g.E(0,j)
g.m(0,"Filter",h.b)
g.m(0,"Length",""+h.a.length)
o.m(0,h.c,g)}a1=A.y(a0,t._)
f=new A.bS(a1)
e=A.a0(a0)
a0=a2.d
a0===$&&A.h()
d=[a0]
for(s=t.j,r=t.f,p=a2.b,n=a2.a;m=d.length,m!==0;){if(0>=m)return A.a(d,-1)
c=d.pop()
if(r.b(c))B.a.E(d,c.gau())
else if(s.b(c))B.a.E(d,c)
else if(c instanceof A.t&&e.p(0,c.a)){b=c.a
m=o.h(0,b)
if(m==null)if(q.u(b))m=q.h(0,b)
else if(p.u(b)){m=p.h(0,b)
m.toString
m=new A.a2(n,m)
m.t()
m.t()
m.t()
m=m.T()}else m=null
d.push(m)}}for(s=new A.V(p,p.r,p.e,A.f(p).i("V<1>")),r=a2.c,m=t.h;s.l();){l=s.d
if(!e.C(0,l))continue
if(q.u(l))f.aR(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.m(0,l,A.b([A.Y(n,k,j)],m))}}for(a1=J.w(a4);a1.l();){s=a1.gn()
b=s.c
a=s.a
if(e.C(0,b))f.bg(0,b,o.h(0,b),a)}return f.aO(a0)},
wL(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.S,a0=A.a0(a)
for(s=A.al(A.ia(a1,a2),0,a),r=J.w(s.a),q=s.b,s=new A.Q(r,q,A.f(s).i("Q<1>")),p=a3.b;s.l();){o=s.c
o=o>=0?new A.u(q+o,r.gn()):A.r(A.U())
if(p.C(0,o.a))a0.p(0,o.b)}n=A.b3(a1,a2).giC()
s=t.cR
r=A.b([],s)
for(q=t.a,m=0;m<a1.j("FPDFPage_CountObjects",A.b([a2],q),a);++m){l=a1.j("FPDFPage_GetObject",A.b([a2,m],q),a)
p=a0.C(0,l)
if(!p){p=a1.j("FPDFPageObj_GetType",A.b([l],q),a)
r.push(new A.cD(A.e2(a1,l),p))}}for(a=a3.c,a0=a.length,q=t.u,k=0;k<a.length;a.length===a0||(0,A.I)(a),++k){p=a[k]
j=p.c
i=p.a
p=A.b([],s)
o=J.v(j)
h=n.$4(o.h(j,0),o.h(j,1),o.h(j,2),o.h(j,3))
o=J.v(h)
if(o.gk(h)===6){g=o.h(h,0)
f=o.h(h,1)
e=o.h(h,2)
d=o.h(h,3)
c=o.h(h,4)
b=o.h(h,5)
p.push(new A.cD(A.b([c+Math.min(g,0)+Math.min(e,0),b+Math.min(f,0)+Math.min(d,0),c+Math.max(g,0)+Math.max(e,0),b+Math.max(f,0)+Math.max(d,0)],q),3))}if(i!=null)for(m=0;m<B.c.aN(A.rW(i).length/255);++m)p.push(new A.cD(null,1))
B.a.E(r,p)}return r},
wz(a,b,c){return A.ae(A.ar(a,b),new A.lA(c,a),t.o)},
ym(a,b,c,d,e,f){return A.ae(A.ar(a,b),new A.nJ(c,a,d,e,f),t.C)},
eV:function eV(a,b,c){this.a=a
this.b=b
this.c=c},
nM:function nM(a,b,c){this.a=a
this.b=b
this.c=c},
nL:function nL(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
ky:function ky(a,b,c){this.a=a
this.b=b
this.c=c},
lr:function lr(a){this.a=a},
lw:function lw(a,b){this.a=a
this.b=b},
ls:function ls(){},
lt:function lt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mD:function mD(a){this.a=a},
mx:function mx(a){this.a=a},
my:function my(){},
mz:function mz(a){this.a=a},
ld:function ld(a){this.a=a},
lc:function lc(){},
nj:function nj(a){this.a=a},
nk:function nk(){},
ni:function ni(a){this.a=a},
mu:function mu(a,b,c){this.a=a
this.b=b
this.c=c},
mt:function mt(a,b){this.a=a
this.b=b},
mr:function mr(a,b){this.a=a
this.b=b},
ms:function ms(a,b){this.a=a
this.b=b},
lA:function lA(a,b){this.a=a
this.b=b},
lz:function lz(a,b){this.a=a
this.b=b},
ly:function ly(a,b){this.a=a
this.b=b},
lx:function lx(a,b){this.a=a
this.b=b},
nJ:function nJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nH:function nH(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nI:function nI(a){this.a=a},
nG:function nG(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bw:function bw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ia(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.dx.C(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
e2(a,b){return A.am(a,16,new A.nn(a,b),t.H)},
oz(a,b){return A.am(a,24,new A.oA(a,b),t.H)},
qc(a,b){return A.am(a,4,new A.o8(a,b),t.V)},
z3(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g="FPDFPageObj_GetType",f=A.qn(a0),e=t.S,d=A.a0(e)
for(s=f.length,r=0;r<f.length;f.length===s||(0,A.I)(f),++r)d.E(0,f[r].a[1])
s=A.b([],t.b)
for(q=A.aF(c,c.r,A.f(c).c),p=q.$ti.c,o=t.a;q.l();){n=q.d
if(n==null)n=p.a(n)
m=!1
if(n>=0)if(n<b.length)if(!d.C(0,n)){if(n>>>0!==n||n>=b.length)return A.a(b,n)
m=a.j(g,A.b([b[n]],o),e)!==1}if(m){if(n>>>0!==n||n>=b.length)return A.a(b,n)
s.push(A.e2(a,b[n]))}}q=A.aT(c,e)
for(p=f.length,r=0;r<f.length;f.length===p||(0,A.I)(f),++r){n=f[r].a
if(J.pn(n[1],c.gbD(c)))q.E(0,n[1])}if(s.length===0)return q
q=A.aT(q,e)
for(p=A.al(b,0,e),n=J.w(p.a),m=p.b,p=new A.Q(n,m,A.f(p).i("Q<1>"));p.l();){l=p.c
l=l>=0?new A.u(m+l,n.gn()):A.r(A.U())
k=l.a
j=l.b
if(!d.C(0,k)&&a.j(g,A.b([j],o),e)===1&&a.j("FPDFTextObj_GetTextRenderMode",A.b([j],o),e)===3){i=A.e2(a,j)
l={}
l.a=l.b=l.c=l.d=null
h=J.v(i)
if(h.gk(i)===4){l.d=h.h(i,0)
l.c=h.h(i,1)
l.b=h.h(i,2)
l.a=h.h(i,3)
if(B.a.Z(s,new A.pe(l)))q.p(0,k)}}}return q},
tP(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cU(r,t.S).ab(0,new A.oo(b,a,c))},
yQ(a,b,c){return A.ae(A.ar(a,b),new A.oV(c,b,a),t.G)},
y6(d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Pattern matching error",d0=A.y(t.S,t.G)
for(s=A.qn(d4),r=s.length,q=t.N,p=t.X,o=d2.d-d2.b,n=(d2.e&1)===0,m=d2.c-d2.a,l=0;l<s.length;s.length===r||(0,A.I)(s),++l){k=s[l].a
j=k[1]
i=k[2]
k=J.aa(j)
h=A.e2(d1,B.a.h(d3,k.gW(j)))
g=A.q0(d2,h)
if(g==null)continue
f=A.oz(d1,B.a.h(d3,k.gW(j)))
e=J.v(f)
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
if(!d)throw A.e(A.N(c9))
a3=d2.aV(a0,a1)
a4=a3.a
a5=a3.b
if(typeof a0!=="number")return a0.P()
if(typeof a2!=="number")return A.H(a2)
if(typeof a1!=="number")return a1.P()
if(typeof c!=="number")return A.H(c)
a6=d2.aV(a0+a2,a1+c)
a7=a6.a
if(typeof b!=="number")return A.H(b)
if(typeof a!=="number")return A.H(a)
a8=d2.aV(a0+b,a1+a)
a9=a8.b
e=J.v(h)
d=e.gk(h)===4
b0=c8
b1=c8
b2=c8
if(d){b3=e.h(h,0)
b0=e.h(h,1)
b1=e.h(h,2)
b2=e.h(h,3)}else b3=c8
if(!d)throw A.e(A.N(c9))
b4=i.$1(d2.bE(b3,b0,b1,b2))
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
if(!d)throw A.e(A.N(c9))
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
if(!d)throw A.e(A.N(c9))
e=n?m:o
if(typeof c3!=="number")return c3.aW()
if(typeof b9!=="number")return b9.aw()
c4=!1
if(b9>c3-e){e=n?o:m
if(typeof c0!=="number")return c0.aW()
if(typeof b6!=="number")return b6.aw()
if(b6>c0-e){if(typeof b7!=="number")return A.H(b7)
if(typeof c1!=="number")return A.H(c1)
e=n?m:o
if(b9+b7<c3+c1+e){if(typeof b8!=="number")return A.H(b8)
if(typeof c2!=="number")return A.H(c2)
e=n?o:m
if(b6+b8<c0+c2+e){e=b4.d
e=e>=0.1&&e<2000}else e=c4}else e=c4
c4=e}}c5=c4&&a7>a4&&a9<a5&&Math.abs(a6.b-a5)<0.01*(a7-a4)&&Math.abs(a8.a-a4)<0.01*(a5-a9)
k=k.gW(j)
e=b4.a
d=b4.x
c6=b4.y
c7=c5?b5:g
d0.m(0,k,A.ah(["ids",j,"text",e,"isRightToLeft",d,"isRightAligned",c6,"box",c7,"area",g,"baseline",b4.c,"isLevel",c5,"size",b4.d,"color",b4.e,"isBold",b4.r,"isItalic",b4.w,"family",b4.f],q,p))}return d0},
xB(a,b){var s,r,q,p,o=b.a,n=b.b,m=A.xX(o),l=$.t5
if(l!=null)l.i_()
$.t5=A.vG(B.bk,new A.mE())
s=$.mo
l=!1
if(s!=null){l=s.a
l=l[1]===o.length&&l[4]===m&&l[3]==n
r=s}else r=null
if(l){l=r.a
return new A.u(l[0],l[2])}$.mo=null
q=A.bf(a.bz(!0))
p=A.qk(q)
$.mo=new A.fu([q,o.length,p,n,m])
return new A.u(q,p)},
xX(a){var s,r,q,p
for(s=a.length,r=1,q=0,p=0;p<s;++p){r=r*31+a[p]&268435455
q=q+r&268435455}return r*16777216+(q&16777215)},
wI(a,b,c){var s,r,q=null,p=null,o=A.xB(a,b)
q=o.a
p=o.b
if(J.aq(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.pD(q,J.W(p,c))
return s}catch(r){if(A.aI(r) instanceof A.ab)return null
else throw r}},
q0(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.v(b),f=g.gk(b)===4,e=i,d=i,c=i
if(f){s=g.h(b,0)
e=g.h(b,1)
d=g.h(b,2)
c=g.h(b,3)}else s=i
if(!f)throw A.e(A.N(h))
r=a.bE(s,e,d,c)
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
if(!f)throw A.e(A.N(h))
m=Math.max(A.aZ(n),0)
l=Math.max(A.aZ(q),0)
if(typeof n!=="number")return n.P()
if(typeof p!=="number")return A.H(p)
k=Math.min(n+p,a.gbF())
if(typeof q!=="number")return q.P()
if(typeof o!=="number")return A.H(o)
j=Math.min(q+o,a.gbv())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
xo(c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7="FPDFTextObj_GetTextRenderMode",b8=A.xn(c0,c1,c2),b9=A.b([],t.nq)
for(s=t.S,r=A.al(c3,0,s),q=J.w(r.a),p=r.b,r=new A.Q(q,p,A.f(r).i("Q<1>")),o=t.a,n=t.e,m=c4==null;r.l();){l=r.c
l=l>=0?new A.u(p+l,q.gn()):A.r(A.U())
k=l.a
j=l.b
if(c0.j("FPDFPageObj_GetType",A.b([j],o),s)!==1||c0.j(b7,A.b([j],o),s)>2)continue
if(m)l=b6
else{l=A.qT(c4.b,k,n)
l=l==null?b6:l.r}if(l===!0)continue
i=A.oz(c0,j)
l=J.v(i)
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
if(!h)throw A.e(A.N("Pattern matching error"))
a=A.qc(c0,j)
a0=c2.aV(d,c)
a1=a0.a
a2=a0.b
if(typeof d!=="number")return d.P()
if(typeof b!=="number")return A.H(b)
if(typeof c!=="number")return c.P()
if(typeof g!=="number")return A.H(g)
a3=c2.aV(d+b,c+g)
if(typeof f!=="number")return A.H(f)
if(typeof e!=="number")return A.H(e)
a4=c2.aV(d+f,c+e)
l=a3.a-a1
h=a3.b-a2
a5=Math.sqrt(l*l+h*h)
a6=a4.a-a1
a7=a4.b-a2
a8=Math.abs(a)*Math.sqrt(a6*a6+a7*a7)
if(!(a5>0&&a8>0.5))continue
a9=a<0?-1:1
b0=A.e2(c0,j)
b1=A.q0(c2,b0)
b2=J.v(b0)
b3=b2.h(b0,2)<=b2.h(b0,0)||b2.h(b0,3)<=b2.h(b0,1)
if(b1==null&&!b3)continue
b4=c0.j("FPDFTextObj_GetFont",A.b([j],o),s)
b2=Math.atan2(h*a9,l*a9)
b5=b8.h(0,j)
if(b5==null)b5=B.cf
B.a.p(b9,new A.X(k,a1,a2,b2,l*a7-h*a6>0,a8,b1,b5,A.wB(c0,j),A.xr(c0,b4,c0.j(b7,A.b([j],o),s)===2)))}return A.yH(b9)},
wB(a,b){return A.am(a,16,new A.lD(a,b),t.S)},
xr(a,b,c){var s,r,q,p,o,n
if(b===0)return new A.dY("plain",c,!1)
s=t.a
r=t.S
q=a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],s),r)
p=q<=1?"":A.am(a,q,new A.mv(a,b,q),t.N).toLowerCase()
s=new A.mw(a.j("FPDFFont_GetFlags",A.b([b],s),r))
o=B.h.C(p,A.at("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe"))
r=c||s.$1(262144)||B.h.C(p,A.at("bold|black|heavy"))
n=s.$1(64)||B.h.C(p,A.at("italic|oblique"))
if(s.$1(1)||B.h.C(p,A.at("mono|courier|consolas|menlo")))s="fixed"
else{if(!o)s=s.$1(2)||B.h.C(p,A.at("serif|times|georgia|garamond|cambria|palatino|roman|bookman"))
else s=!1
s=s?"serif":"plain"}return new A.dY(s,r,n)},
xn(a,b,c){var s,r=t.a,q=t.S,p=a.j("FPDFText_LoadPage",A.b([b],r),q)
if(J.D(p,0))return B.cq
s=A.y(q,t.ov)
try{q={}
q.a=!1
q.b=0
A.am(a,48,new A.mq(q,a,p,c,s),t.P)}finally{a.j("FPDFText_ClosePage",A.b([A.l(p)],r),t.n)}return s},
nn:function nn(a,b){this.a=a
this.b=b},
oA:function oA(a,b){this.a=a
this.b=b},
o8:function o8(a,b){this.a=a
this.b=b},
pe:function pe(a){this.a=a},
oo:function oo(a,b,c){this.a=a
this.b=b
this.c=c},
oV:function oV(a,b,c){this.a=a
this.b=b
this.c=c},
oU:function oU(a,b){this.a=a
this.b=b},
oT:function oT(a){this.a=a},
mE:function mE(){},
lD:function lD(a,b){this.a=a
this.b=b},
mv:function mv(a,b,c){this.a=a
this.b=b
this.c=c},
mw:function mw(a){this.a=a},
mq:function mq(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
tS(a,b){var s,r,q,p,o,n="ToUnicode"
A:{s=null
if(b instanceof A.t){r=b.a
s=r
break A}q=!1
if(t.f.b(b)){p=b.h(0,n)
if(p==null)o=b.u(n)
else o=!0
if(o)if(p instanceof A.t){r=p.a
q=a==="Font"}else r=s
else r=s}else r=s
if(q){s=r
break A}break A}return s},
qb(a,b){var s,r,q,p,o=A.a0(t.N)
for(s=A.al(a.b,0,t.e),r=J.w(s.a),q=s.b,s=new A.Q(r,q,A.f(s).i("Q<1>"));s.l();){p=s.c
p=p>=0?new A.u(q+p,r.gn()):A.r(A.U())
if(!b.C(0,p.a)){p=p.b.y
if(p!=null)o.p(0,p)}}return o},
tX(a,b){var s,r,q,p,o,n,m,l=A.a0(t.N)
for(s=A.al(a.b,0,t.e),r=J.w(s.a),q=s.b,s=new A.Q(r,q,A.f(s).i("Q<1>"));s.l();){p=s.c
p=p>=0?new A.u(q+p,r.gn()):A.r(A.U())
if(!b.C(0,p.a)){p=p.b.x
if(p!=null)l.p(0,p)}}for(s=a.a,r=s.gb_(),q=r.length,p=t.v,s=s.a,o=0;o<r.length;r.length===q||(0,A.I)(r),++o){n=r[o]
m=n.b
if(n.a==="BDC"){n=A.iO(m,p)
n=(n==null?null:n.a)===B.H}else n=!1
if(n){n=B.a.gR(m)
l.p(0,B.h.av(B.j.a5(A.Y(s,n.b,n.c)),1))}}return l},
yR(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=a.a
if(new A.aB(j,A.f(j).i("aB<2>")).Z(0,new A.oX()))A.xI(j,e,c,b)
for(j=[new A.u("XObject",a.b),new A.u("Properties",a.c),new A.u("Font",a.d)],s=j.length,r=a.e,q=a.f,p=0;p<s;++p){o=j[p]
n=o.a
m=o.b
if(m.gJ(m))continue
for(o=m.bj(A.xU(n,m,n==="Font"?q:r,e,d,b)),l=A.f(o),k=new A.cc(o,o.r,l.i("cc<1>")),k.c=o.e,l=l.c;k.l();){o=k.d
b.m(0,o==null?l.a(o):o,null)}}},
xI(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a6.d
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
p=A.a0(a4)
o=A.a0(a4)
a4=t.i5
n=A.b([new A.dn(-1,a3,r.h(0,"K"))],a4)
for(m=t.j,l=a6.b,k=a6.a;j=n.length,j!==0;){i={}
i.a=null
if(0>=j)return A.a(n,-1)
h=n.pop()
g=h.c
f=h.b
i.a=h.a
e=new A.mN(i,a5,q,p)
if(typeof g=="string"){e.$2(f,g)
continue}j=g instanceof A.t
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
for(d=J.w(c);d.l();){b=d.gn()
j.push(new A.dn(i.a,f,b))}B.a.E(n,j)}else if(s.b(c))if(c.u("MCID")){j=c.h(0,"Pg")
if(j==null)j=f
d=c.h(0,"MCID")
if(d instanceof A.t){d=d.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a2(k,d)
d.t()
d.t()
d.t()
d=d.T()}else d=a3}e.$2(j,d)}else if(c.u("K")){j=j?g.a:a3
B.a.p(q,new A.fn(i.a,j,c))
j=c.h(0,"K")
d=c.h(0,"Pg")
if(d==null)d=f
B.a.p(n,new A.dn(q.length-1,d,j))}}for(a4=A.aF(p,p.r,p.$ti.c),s=t.G,m=t.N,l=t.X,k=a7.b,j=a4.$ti.c,d=a7.a;a4.l();){a=a4.d
if(a==null)a=j.a(a)
if(a>>>0!==a||a>=q.length)return A.a(q,a)
a0=q[a]
a1=a0.b
if(!B.b3.Z(0,a0.c.gbi()))continue
if(a1==null)throw A.e(B.dR)
if(k.u(a1)){a=k.h(0,a1)
a.toString
a=new A.a2(d,a)
a.t()
a.t()
a.t()
a=a.T()}else a=a3
a.toString
s.a(a)
a2=A.eH(m,l)
a2.E(0,a)
a2.dN(0,new A.mM())
a8.m(0,a1,a2)}},
xU(c5,c6,c7,c8,c9,d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=new A.n3(d0,c8),c0=new A.n2(b9),c1=t.S,c2=A.a0(c1),c3=A.aT(c9,c1),c4=A.a0(c1)
for(n=c9.length,m=t.t,l=t.f,k=t.N,j=c5==="Font",i=0;i<c9.length;c9.length===n||(0,A.I)(c9),++i){s=c9[i]
h=new A.t(s)
g=0
for(;;){f=null
if(!(h instanceof A.t&&g<100))break
e=h.a
d=b9.$1(e)
if(!l.b(d))break
c=d.h(0,"Resources")
if(c!=null){b=l.b(c0.$1(c))
a=c}else{a=f
b=!1}if(b){c3.p(0,e)
f=a
break}h=d.h(0,"Parent");++g}if(f instanceof A.t)c4.p(0,f.a)
a0=c0.$1(f)
a1=l.b(a0)?a0.h(0,c5):null
if(a1 instanceof A.t)c4.p(0,a1.a)
d=c0.$1(a1)
if(!l.b(d))continue
b=A.y(k,c1)
for(a2=d.gaS(),a2=a2.gq(a2);a2.l();){a3=a2.gn()
a4=a3.a
a5=A.tS(c5,a3.b)
if(a5!=null){a3=c6.C(0,a5)
e=a5}else{e=null
a3=!1}if(a3)b.m(0,A.J(a4),e)}r=b
if(r.a===0)continue
q=c7.h(0,s)
if(q==null)try{p=A.pD(c8,s)
q=j?A.qb(p,B.a1):A.tX(p,B.a1)}catch(a6){if(A.aI(a6) instanceof A.ab){b=r
a2=A.iX(k)
a2.E(0,new A.a_(b,A.f(b).i("a_<1>")))
o=a2
q=o}else throw a6}a0.toString
if(A.tL(c8,l.a(a0))){b=r
a2=A.iX(k)
a2.E(0,new A.a_(b,A.f(b).i("a_<1>")))
q=a2}b=A.b([],m)
for(a2=r,a2=new A.cY(a2,a2.r,a2.e,A.f(a2).i("cY<1,2>"));a2.l();){a3=a2.d
a7=a3.a
e=a3.b
if(q.C(0,a7))b.push(e)}c2.E(0,b)}for(o=c8.b,o=new A.V(o,o.r,o.e,A.f(o).i("V<1>")),c1=t.j,n=t.aA;o.l();){m=o.d
a8=A.b([new A.u(b9.$1(m),B.f)],n)
while(b=a8.length,b!==0){if(0>=b)return A.a(a8,-1)
a9=a8.pop()
b0=a9.a
b1=a9.b
if(j){b=J.v(b1)
b2=b.gk(b1)>1&&J.D(b.gR(b1),"ToUnicode")}else b2=!1
if(b2){b=J.v(b1)
b3=b.ah(b1,0,b.gk(b1)-1)}else b3=b1
if(l.b(b0)){b=A.b([],n)
for(a2=b0.gaS(),a2=a2.gq(a2);a2.l();){a3=a2.gn()
a4=a3.a
b0=a3.b
a3=A.q(b1,k)
a3.push(A.J(a4))
b.push(new A.u(b0,a3))}B.a.E(a8,b)}else if(c1.b(b0)){b=A.b([],n)
for(a2=J.w(b0);a2.l();){b4=a2.gn()
a3=A.q(b1,k)
a3.push("")
b.push(new A.u(b4,a3))}B.a.E(a8,b)}else if(b0 instanceof A.t){b5=c3.C(0,m)
b6=c4.C(0,m)
b=b0.a
if(c6.C(0,b)){if(b5){a2=J.v(b3)
a2=a2.gk(b3)===3&&a2.h(b3,0)==="Resources"&&a2.h(b3,1)===c5}else a2=!1
b7=!0
if(!a2)if(b6){a2=J.v(b3)
if(a2.gk(b3)!==1)a2=a2.gk(b3)===2&&a2.h(b3,0)===c5
else a2=b7
b7=a2}else b7=!1
if(!b7)c2.p(0,b)}else if(c4.C(0,b)){b=!1
if(b5){a2=J.v(b3)
if(a2.h(b3,0)==="Resources")if(a2.gk(b3)!==1)b=a2.gk(b3)===2&&a2.h(b3,1)===c5
else b=!0}if(!b)if(b6){b=J.v(b3)
b=b.gk(b3)===1&&b.h(b3,0)===c5
b8=b}else b8=!1
else b8=!0
if(!b8)return c6}}}}return c2},
tL(a,b){var s,r=b.h(0,"XObject")
if(r instanceof A.t)r=a.h(0,r.a)
A:{if(t.f.b(r)){s=r.gau()
s=s.aT(s,a.gih(),t.X).Z(0,new A.ob())
break A}s=!1
break A}return s},
iV:function iV(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
oX:function oX(){},
mN:function mN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mM:function mM(){},
n3:function n3(a,b){this.a=a
this.b=b},
n2:function n2(a){this.a=a},
ob:function ob(){},
tn(a,b){var s,r,q,p,o,n,m,l,k,j=null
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
if(!r)throw A.e(A.N("Pattern matching error"))
s=b.$2(n,q)
if(typeof n!=="number")return n.P()
if(typeof p!=="number")return A.H(p)
r=n+p
m=b.$2(r,q)
if(typeof q!=="number")return q.P()
if(typeof o!=="number")return A.H(o)
l=q+o
k=A.b([s,m,b.$2(n,l),b.$2(r,l)],t.u)
return new A.u(B.a.ac(k,B.a3),B.a.ac(k,B.I))},
yH(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=t.b0,a=A.b([],b),a0=t.nq,a1=A.b([],a0)
for(s=a2.length,r=0;r<a2.length;a2.length===s||(0,A.I)(a2),++r){q=a2[r]
if(!q.gc2()&&!q.gf9())a1.push(q)}p=new A.ou()
B.a.al(a1,new A.op(p))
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
if(i.e===a1[m].e){k=i.gaM()
if(!(m<a1.length))return A.a(a1,m)
j=a1[m].gaM()
i=a1.length
if(!(m<i))return A.a(a1,m)
h=a1[m]
if(!(l<i))return A.a(a1,l)
h=k-j<0.15*Math.min(h.f,a1[l].f)
k=h}else k=j}else k=j}else k=j
if(!k)break;++l}g=B.a.ah(a1,m,l)
B.a.al(g,new A.oq())
f=A.b([],b)
for(k=g.length,r=0;r<g.length;g.length===k||(0,A.I)(g),++r){q=g[r]
e=A.qU(new A.a1(f,s.a(new A.or(q)),o),n)
if(e==null)B.a.p(f,A.b([q],a0))
else J.b_(e,q)}B.a.E(a,f)}d=A.b([],a0)
c=A.vO(a)
for(b=a2.length,r=0;r<a2.length;a2.length===b||(0,A.I)(a2),++r){q=a2[r]
if(!q.gc2()&&!q.gf9())continue
e=c.iA(q)
if(e!=null)J.b_(e,q)
else if(!q.gc2()&&q.r!=null)B.a.p(d,q)}B.a.E(a,A.xk(d))
b=A.b([],t.gK)
for(a0=a.length,r=0;r<a.length;a.length===a0||(0,A.I)(a),++r){e=a[r]
J.qF(e,new A.os())
b.push(new A.c7(e))}B.a.al(b,new A.ot())
return b},
t1(a){return J.ii(a,new A.m_(),t.V).ac(0,B.I)},
vO(a){var s,r,q,p,o,n,m=A.b([],t.iP)
for(s=a.length,r=t.V,q=0;q<a.length;a.length===s||(0,A.I)(a),++q){p=a[q]
o=J.aa(p)
n=o.gW(p)
o=o.aT(p,new A.kn(),r).ac(0,B.a3)
m.push(new A.fr([A.t1(p),n,p,o]))}B.a.al(m,new A.ko())
return new A.km(m,B.a.dA(a,0,new A.kp(),r))},
xk(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.b0)
for(s=a.length,r=t.nq,q=t.g,p=0;p<a.length;a.length===s||(0,A.I)(a),++p){o=a[p]
n=A.iO(i,q)
m=!1
if(n!=null){l=J.aa(n)
if(Math.abs(l.gR(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gR(n).gaM()-o.gaM())<0.15*k){j=o.gaQ()
k=Math.max(j.a,l.gR(n).gaQ().a)-Math.min(j.b,l.gR(n).gaQ().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.b_(n,o)
else B.a.p(i,A.b([o],r))}return i},
fL(a){var s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
t7(a){var s=!0
if(!(a>=1424&&a<=2303&&!A.x6(a)))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
x6(a){var s=!0
if(!(a>=48&&a<=57))if(!(a>=1632&&a<=1641))s=a>=1776&&a<=1785
return s},
t8(a){var s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.fL(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
rH(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.tn(o,b.geP())
s.toString
break A}s=a.c
r=a.d
r=new A.u(b.bY(s,r),b.bY(s,r))
s=r
break A}return s},
rV(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
xa(a){var s
A.l(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
z_(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.a,a3=A.q(a2,t.B)
B.a.al(a3,new A.p3())
s=t.jN
r=A.b([],s)
for(q=a3.length,p=t.t,o=0;o<a3.length;a3.length===q||(0,A.I)(a3),++o){n=a3[o]
for(m=n.w,l=m.length,k=null,j=0;j<m.length;m.length===l||(0,A.I)(m),++j,k=i){i=m[j]
if(k!=null&&k.c===i.c&&k.d===i.d&&k.b===i.b-1)B.a.gR(r).iu(0,i,n)
else{h=A.rH(i,n)
g=i.b
B.a.p(r,new A.an(i,h.a,h.b,g,g,i.f,A.b([A.rV(i.a)],p)))}}}a3=t.gx
q=t.ar
f=new A.a1(r,a3.a(new A.p4()),q).gk(0)
e=new A.a1(r,a3.a(new A.p5()),q).gk(0)
d=e>f
s=A.b([],s)
for(a3=r.length,o=0;o<r.length;r.length===a3||(0,A.I)(r),++o){c=r[o]
if(B.a.ab(c.w,A.yL()))s.push(c)}a3=J.aa(a2)
if(a3.Z(a2,new A.p6())&&r.length===0||s.length<r.length*0.8)return new A.u("",d)
b=a3.aT(a2,new A.p7(),t.V).ac(0,B.I)
if(e===0){for(a=1;a<s.length;++a){a2=s[a]
a2.r=A.t9(s[a-1],a2,b,!1)}a0=s}else a0=A.wX(s,b,d)
a1=new A.bn("")
for(a2=a0.length,o=0,a3="";o<a0.length;a0.length===a2||(0,A.I)(a0),++o){c=a0[o]
if(c.r)a1.a=a3+" "
a3=A.c4(c.w,0,null)
a3=a1.a+=a3}a2=B.h.dP(a1.A(0))
a3=A.at(" {2,}")
return new A.u(A.b4(a2,a3," "),d)},
t9(a,b,c,d){var s,r,q
if(a.gdG()||b.gdG())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.d<b.d?new A.u(a,b):new A.u(b,a)
q=r.b
if(q.d!==r.a.e+1)return s>c*0.25
if(B.a.Z(A.b([a,b],t.jN),new A.mf())&&d)return s>c*0.2
return q.f&&s>c*0.05},
qm(a){var s
A.l(a)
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
wX(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.jN,d=A.b([],e)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.I)(a),++r){q=a[r]
if(!A.fL(q.a.a))d.push(q)}s=A.b([],e)
for(p=a.length,r=0;r<a.length;a.length===p||(0,A.I)(a),++r){q=a[r]
if(A.fL(q.a.a))s.push(q)}p=t.ar
o=A.q(new A.a1(d,t.gx.a(new A.mj()),p),p.i("d.E"))
if(o.length===0)return a
B.a.al(s,new A.mk())
for(p=s.length,r=0;r<s.length;s.length===p||(0,A.I)(s),++r){n=s[r]
B.a.E(B.a.ac(o,new A.ml(new A.mi(n),n)).w,n.w)}B.a.al(d,new A.mm())
s=A.b([],t.oa)
for(p=d.length,r=0;r<d.length;d.length===p||(0,A.I)(d),++r){m=d[r].a.a
if(A.t7(m))m=!0
else{l=!0
if(!A.t8(m))if(!(m>=48&&m<=57))if(!(m>=1632&&m<=1641))m=m>=1776&&m<=1785
else m=l
else m=l
else m=l
m=m?!1:null}s.push(m)}for(k=0;p=s.length,k<p;++k){if(!(k>=0))return A.a(s,k)
if(s[k]!=null)continue
j=k
for(;;){m=j<p
if(!(m&&s[j]==null))break;++j}i=k>0?s[k-1]:c
B.a.aG(s,k,j,i==(m?s[j]:c)?i:c)
k=j-1}h=A.b([],t.iX)
for(k=0;k<d.length;++k){if(!(k<s.length))return A.a(s,k)
p=s[k]
p.toString
if(p){m=d[k].w
if(0>=m.length)return A.a(m,0)
B.a.m(m,0,A.qm(m[0]))}if(k>0){m=k-1
l=d.length
if(!(m<l))return A.a(d,m)
m=d[m]
if(!(k<l))return A.a(d,k)
g=A.t9(m,d[k],b,!0)}else g=!1
if(k!==0){m=s.length
if(!(k<m))return A.a(s,k)
l=s[k]
f=k-1
if(!(f>=0&&f<m))return A.a(s,f)
f=l!=s[f]
m=f}else m=!0
if(m){if(!(k<d.length))return A.a(d,k)
B.a.p(h,new A.fm(g,A.b([d[k]],e)))}else{m=d.length
if(p){l=k-1
if(!(l>=0&&l<m))return A.a(d,l)
l=d[l]
m=l}else{if(!(k<m))return A.a(d,k)
m=d[k]}m.r=g
if(p){p=B.a.gR(h)
if(!(k<d.length))return A.a(d,k)
B.a.dC(p.b,0,d[k])}else{p=B.a.gR(h)
if(!(k<d.length))return A.a(d,k)
B.a.p(p.b,d[k])}}}for(k=1;k<h.length;++k){d=B.a.gW(h[c?k-1:k].b)
if(!(k<h.length))return A.a(h,k)
d.r=h[k].a}e=A.b([],e)
d=J.w(c?new A.bd(h,t.l_):h)
while(d.l())B.a.E(e,d.gn().b)
return e},
bY:function bY(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
X:function X(a,b,c,d,e,f,g,h,i,j){var _=this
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
jz:function jz(){},
jA:function jA(){},
c7:function c7(a){this.a=a},
jr:function jr(a){this.a=a},
js:function js(a){this.a=a},
jt:function jt(){},
ju:function ju(){},
jv:function jv(){},
jw:function jw(){},
jx:function jx(){},
jy:function jy(){},
ou:function ou(){},
op:function op(a){this.a=a},
oq:function oq(){},
or:function or(a){this.a=a},
os:function os(){},
ot:function ot(){},
m_:function m_(){},
km:function km(a,b){this.a=a
this.b=b},
kn:function kn(){},
ko:function ko(){},
kp:function kp(){},
an:function an(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=!1
_.w=g},
p3:function p3(){},
p4:function p4(){},
p5:function p5(){},
p6:function p6(){},
p7:function p7(){},
mf:function mf(){},
mj:function mj(){},
mk:function mk(){},
mi:function mi(a){this.a=a},
ml:function ml(a,b){this.a=a
this.b=b},
mm:function mm(){},
u4(a,b,c){var s,r,q,p,o,n,m,l,k=A.bf(a),j=A.a0(t.S)
for(s=k.b,r=new A.V(s,s.r,s.e,A.f(s).i("V<1>")),q=t.G,p=k.a;r.l();){o=r.d
if(s.u(o)){n=s.h(0,o)
n.toString
n=new A.a2(p,n)
n.t()
n.t()
n.t()
m=n.T()}else m=null
if(q.b(m)&&B.dw.C(0,m.h(0,"Subtype"))&&!m.u("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.bf(b.$0())
return A.tu(k,l,new A.p_(k,j,c,l))},
yS(a,b){var s=A.bf(a),r=s.b
if(!new A.a_(r,A.f(r).i("a_<1>")).Z(0,new A.oY(s)))return a
return A.tu(s,A.bf(b.$0()),new A.oZ())},
tu(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.y(d,c),a=A.a0(d)
for(s=a0.b,r=A.f(s),q=new A.V(s,s.r,s.e,r.i("V<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.l();){k=q.d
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
g=A.th(a0,i)
f=a2.$3(i,g,A.th(a1,h))
if(A.ds(f)===A.ds(g))continue
j=A.eH(p,c)
j.E(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.cu(f,a)}if(b.a===0)return m
d=A.y(d,t._)
e=new A.bS(d)
e.eN(0,a0,b)
for(c=r.i("a_<1>"),c=a.bj(A.aT(new A.a_(s,c),c.i("d.E"))),c=A.aF(c,c.r,A.f(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.l();){p=c.d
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
d.m(0,p,A.b([A.Y(l,o,m)],q))}}d=a0.d
d===$&&A.h()
return e.aO(d)},
th(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.t){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a2(n,r)
r.t()
r.t()
r.t()
r=r.T()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.t){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a2(n,r)
r.t()
r.t()
r.t()
r=r.T()
m=r}else m=null}++l}return B.x},
xs(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.t)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.w(k),r=t.G,q=a.b,p=a.a;s.l();){o=s.gn()
if(o instanceof A.t){n=o.a
if(q.u(n)){n=q.h(0,n)
n.toString
n=new A.a2(p,n)
n.t()
n.t()
n.t()
n=n.T()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
p_:function p_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oY:function oY(a){this.a=a},
oZ:function oZ(){},
qk(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.a0(t.S),h=a.d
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
m=new A.a2(p,m)
m.t()
m.t()
m.t()
l=m.T()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.t){m=k.a
if(q.u(m)){m=q.h(0,m)
m.toString
m=new A.a2(p,m)
m.t()
m.t()
m.t()
m=m.T()
k=m}else k=null}if(h.b(k))B.a.E(r,J.uH(k))
else B.a.p(j,o)}return j},
tT(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.t){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a2(n,r)
r.t()
r.t()
r.t()
r=r.T()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.t){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a2(n,r)
r.t()
r.t()
r.t()
r=r.T()
m=r}else m=null}++l}return B.x},
pD(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.t)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.w(r),o=a.b,n=a.a;p.l();){m=p.gn()
if(m instanceof A.t){l=m.a
if(o.u(l)){l=o.h(0,l)
l.toString
l=new A.a2(n,l)
l.t()
l.t()
l.t()
l=l.T()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.r(B.e3))}else{k=f.h(0,g)
if(k instanceof A.t){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.dg($.dv())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.I)(q),++h){i.p(0,A.z2(a,q[h],Math.max(0,33554432-i.gk(0))))
i.hW(10)}return new A.kH(a,A.tT(a,f),new A.hr(i.ba())).iD()},
d1:function d1(a,b,c,d,e,f,g,h,i,j){var _=this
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
j8:function j8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kH:function kH(a,b,c){this.a=a
this.b=b
this.c=c},
kI:function kI(a){this.a=a},
kJ:function kJ(a){this.a=a},
rA(a){return new A.ab(a)},
vq(a){return a===32||a===10||a===13||a===9||a===12||a===0},
vp(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.vq(a)
break A}return s},
z2(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.e(B.dY)
s=new A.p8(a,g)
if(g.u("F"))throw A.e(B.dX)
r=s.$1("DecodeParms")
q=a.bA(b)
for(p=t.X,o=A.al(s.$1("Filter"),0,p),n=J.w(o.a),m=o.b,o=new A.Q(n,m,A.f(o).i("Q<1>")),l=a.b,k=a.a;o.l();q=j){j=o.c
j=j>=0?new A.u(m+j,n.gn()):A.r(A.U())
i=j.b
h=A.qT(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.t){j=j.a
if(l.u(j)){j=l.h(0,j)
j.toString
j=new A.a2(k,j)
j.t()
j.t()
j.t()
j=j.T()}else j=null}j=!B.dA.C(0,j)}else j=!1
if(j)throw A.e(B.e5)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.wY(q,c)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.wP(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.wO(q)
break A}j=A.r(A.rA("It is packed with "+A.J(i)+"."))}}if(q.length>c)throw A.e(B.dT)
return q},
wY(a,b){var s,r,q,p
try{s=B.bg.i4(a,b)
if(J.aq(s)===0&&a.length>16)throw A.e(B.dZ)
return s}catch(q){p=A.aI(q)
if(p instanceof A.ab)throw q
else{r=p
p=A.rA("It is damaged: "+A.J(r))
throw A.e(p)}}},
wP(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.ac(a),r=s.i("p(C.E)").a(new A.me()),s=new A.df(B.e.gq(a),r,s.i("df<C.E>"));s.l();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.eX(A.dP(r),16)
n.push(r==null?A.r(B.e4):r)}}if((n.length&1)===1)B.a.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.K(o))},
wO(a){var s,r,q,p=new A.dg($.dv()),o=A.b([],t.t),n=new A.md(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.bZ)
else if(q<33||q>117)throw A.e(B.dU)
else{B.a.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.ba()},
ab:function ab(a){this.a=a},
cv:function cv(a,b){this.a=a
this.b=b},
aP:function aP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b9:function b9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hr:function hr(a){var _=this
_.a=a
_.b=0
_.c=$
_.d=0},
p8:function p8(a,b){this.a=a
this.b=b},
me:function me(){},
md:function md(a,b){this.a=a
this.b=b},
yV(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.r(B.bu)
s=$.qw()
if(!s.b.test(c))A.r(B.br)
if(B.a4.a7(c).length>127)A.r(B.bm)}q.a=null
q.b=-4
r=A.ae(A.ar(a,b),new A.p1(q,c,b,a),t.nh)
if(r==null)throw A.e(B.F)
q=p?null:A.vw(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.kz(r,q,new A.cA(p),A.y(s,s),A.b([],t.eL)).iH()},
p1:function p1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
w_(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.a.E(n,p)}n.push(41)
return new Uint8Array(A.K(n))},
rG(){return A.r(B.bJ)},
b0(){return A.r(B.F)},
kz:function kz(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
kC:function kC(a,b){this.a=a
this.b=b},
kD:function kD(){},
kA:function kA(a){this.a=a},
kB:function kB(){},
am(a,b,c,d){var s,r=a.ck(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.l(r)],t.a),t.n)}},
c0(a,b,c,d){return A.am(a,b.length,new A.jb(a,b,c,d),d)},
jc(a,b,c,d){return A.c0(a,J.bt(B.a0.gH(new Int32Array(A.K(b)))),c,d)},
ht(a,b,c,d){return A.c0(a,J.bt(B.z.gH(new Float32Array(A.K(b)))),c,d)},
dN(a,b,c,d){var s=A.q(B.a4.a7(b),t.S)
s.push(0)
return A.c0(a,new Uint8Array(A.K(s)),c,d)},
pE(a,b,c,d){var s=A.q(new A.au(b),t.S)
s.push(0)
return A.c0(a,J.bt(B.q.gH(new Uint16Array(A.K(s)))),c,d)},
by(a,b,c){return B.z.bw(J.uB(B.e.gH(new Uint8Array(A.K(a.ak(b,c*4))))))},
dM(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.am(a,s,new A.ja(b,s,a),t.N)},
hs:function hs(){},
jb:function jb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ja:function ja(a,b,c){this.a=a
this.b=b
this.c=c},
f5:function f5(a,b){this.a=a
this.b=b},
jI:function jI(a,b){this.a=a
this.b=b},
jH:function jH(a,b,c){this.a=a
this.b=b
this.c=c},
jG:function jG(a,b){this.a=a
this.b=b},
jF:function jF(a,b){this.a=a
this.b=b},
yN(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(d==null)d=e
if(c==null)c=b
if(!(e>0&&b>0&&d>=e&&c>=b)||!isFinite(d)||!isFinite(c))throw A.e(B.bN)
s=A.tF(a,B.aj,88)
r=new A.oE()
q=B.n.a7("q "+new A.a9(A.b([e,0,0,b,(d-e)/2,(c-b)/2],t.u),t.n4.a(r),t.mK).an(0," ")+" cm /P Do Q")
p=new A.cA(A.b([],t.h))
o=A.b([],t.t)
n=new A.oG(p)
m=new A.oF(o,p,n)
n.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
m.$1("<</Type/Catalog/Pages 2 0 R>>")
m.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
m.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+A.J(r.$1(d))+" "+A.J(r.$1(c))+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
m.$2("<</Length "+q.length+">>",q)
m.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
l=p.gk(0)
n.$1("xref\n0 "+(o.length+1)+"\n0000000000 65535 f \n")
for(k=o.length,j=0;i=o.length,j<i;o.length===k||(0,A.I)(o),++j)n.$1(B.h.bI(B.b.A(o[j]),10,"0")+" 00000 n \n")
n.$1("trailer\n<</Size "+(i+1)+"/Root 1 0 R>>\nstartxref\n"+l+"\n%%EOF\n")
return p.ba()},
tF(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.e(B.ai)
s=c*b*3
r=new Uint8Array(s)
for(q=d.length,p=0,o=0;p<q;p+=4){n=p+3
if(!(n<q))return A.a(d,n)
m=d[n]
for(n=255*(255-m),l=m===255,k=0;k<3;++k,o=h){j=p+k
if(!(j<q))return A.a(d,j)
i=d[j]
h=o+1
j=l?i:B.b.a1(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.ey()
s.fD(e,B.e.gH(r),0,e,B.p,0,0,B.bS,b,e,0,3,e,e,B.p,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.iS(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.cd(B.aU,B.a7)
q.f=q.cd(B.aP,B.a7)
q.r=q.cd(B.aI,B.aL)
q.w=q.cd(B.aM,B.aQ)
q.hp()
q.fs(a1)
return q.ib(s,a0)},
oE:function oE(){},
oG:function oG(a){this.a=a},
oF:function oF(a,b,c){this.a=a
this.b=b
this.c=c},
yW(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.ct.h(0,c)
h.toString
s=A.ae(A.ar(a,b),new A.p2(a),t.iR)
r=s.a
q=s.b
p=A.y(t.S,t.gk)
for(o=A.xO(a,r).gaS(),o=o.gq(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.w0(r,l)
i=j==null?null:A.xP(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.tr(r,p):A.xY(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
tr(a,b){var s,r,q,p,o,n,m,l,k,j=A.y(t.S,t._),i=new A.bS(j)
for(s=a.b,r=new A.V(s,s.r,s.e,A.f(s).i("V<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.Y(q,l,k)],o))}else i.bg(0,n,m.a,m.b)}j=a.d
j===$&&A.h()
return i.aO(j)},
xY(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.tr(c,B.cr)
s=A.ae(A.ar(a,b),new A.n6(a,a0),t.m5)
r=c.b
q=A.f(r)
p=new A.a_(r,q.i("a_<1>")).ac(0,B.ac)
o=A.b([],t.t)
for(n=s.b,m=new A.V(n,n.r,n.e,A.f(n).i("V<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.u(j)){i=n.h(0,j)
i.toString
i=new A.a2(k,i)
i.t()
i.t()
i.t()
i=i.T()}else i=null
i=l.b(i)&&J.D(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.a.bo(o)
if(o.length!==a0.a)throw A.e(B.F)
n=t.S
h=A.eH(n,n)
A.vg(h,new A.a_(a0,A.f(a0).i("a_<1>")),o)
n=A.y(n,t._)
g=new A.bS(n)
for(q=new A.V(r,r.r,r.e,q.i("V<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.u(j))continue
if(r.u(j)){i=r.h(0,j)
i.toString
i=new A.a2(o,i)
i.t()
i.t()
i.t()
f=i.T()}else f=null
if(!A.ql(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.Y(o,i,e)],k))}else{d=l.b(f)&&f.u("Length")
i=A.ib(f,h)
g.bg(0,j,i,d?c.bA(j):null)}}h.a8(0,new A.n7(s,g,a0))
r=c.d
r===$&&A.h()
return g.aO(r)},
xO(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.y(a,t._),a1=new A.bS(a0),a2=A.a0(a),a3=b.a=1
for(s=a5.b,r=new A.V(s,s.r,s.e,A.f(s).i("V<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a2(q,j)
j.t()
j.t()
j.t()
i=j.T()}else i=null
if(n.b(i)&&J.D(i.h(0,"Subtype"),"/Image")){j=A.ah(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.J(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.bg(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.Y(q,j,h)],o))}for(k=A.pZ(i),j=k.$ti,k=new A.dq(k.a(),j.i("dq<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.wK(a5,h))return B.cs
for(h=h.gaS(),h=h.gq(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.dy.C(0,f))a5.cu(e,a2)
if(f==="UserUnit"){g=b.a
d=A.hx(A.J(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.y(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.h()
A.ae(A.ar(a4,new A.bl(a1.aO(a),null)),new A.mY(b,a4,new A.mZ(a4,a2,c)),t.P)
return c},
wK(a,b){return!b.u("G")&&B.a.Z(A.b(["TR","TR2"],t.s),new A.m0(a,b))},
pZ(a){return new A.cE(A.xu(a),t.n3)},
xu(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$pZ(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gau()
r=6
return b.eM(o.cr(o,A.u0(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.eM(J.uG(s,A.u0(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
w0(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.kF(a5,a4)
r=new A.kG(s)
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
if(j){h=J.v(o)
m=h.gk(o)===2
if(m){l=h.h(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.aq(o)===2){f="/ICCBased"===(k?l:J.W(o,0))
if(f){g=J.W(o,1)
i=g instanceof A.t}}if(i){i=f?g:J.W(o,1)
e=a5.h(0,t.A.a(i).a)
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
a2=new A.kE(a5,a6,a4,a0,a1,p)
if(a2.d5("/JPXDecode"))return a4.u("Decode")?a3:a2
return B.a.C(B.c5,r.$1("BitsPerComponent"))?a2:a3},
xP(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bA(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.ar(s*q)):s
n=p?Math.max(1,B.c.ar(r*q)):r
if((b.c.u("SMask")?s*r:o*n)>25e6)return j
m=A.wF(a,b,o,n)
if(m==null)return j
l=A.tF(m,p?B.bW:B.aj,e)
k=!b.d5("/DCTDecode")&&!b.d5("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.fB(o,n,l)},
wF(a,b,c,d){var s,r
if(b.c.u("SMask")){s=A.t0(a,b.eR(!0),b.d,b.e)
if(!A.tf(s)){if(!A.xS(s))return null
return c===s.b&&d===s.c?s:A.xM(a,s,c,d)}}r=A.t0(a,b.eR(!1),c,d)
return A.tf(r)?r:null},
t0(a,b,c,d){return A.ae(A.ar(a,new A.bl(b,null)),new A.lU(a,c,d),t.C)},
xM(a,b,c,d){return A.ae(A.dK(a),new A.mW(a,b,c,d),t.C)},
t_(a,b,c,d){return A.q9(a,c,d,new A.lR(a,b,c,d),!1)},
tf(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
xS(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bm(0,null,B.b.cR(s.byteLength,q))*q
if(B.b.a9(p,4)!==0)A.r(A.aQ("The number of bytes to view must be a multiple of 4",null))
o=J.po(B.e.gH(s),s.byteOffset+0*q,B.b.a1(p,4))
n=new A.n1(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.t.ad(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.t.aG(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.i(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.t.ad(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.i(m)
m[g]=255}return k!=null},
p2:function p2(a){this.a=a},
n6:function n6(a,b){this.a=a
this.b=b},
n5:function n5(a,b,c){this.a=a
this.b=b
this.c=c},
n4:function n4(a,b,c){this.a=a
this.b=b
this.c=c},
n7:function n7(a,b,c){this.a=a
this.b=b
this.c=c},
mZ:function mZ(a,b,c){this.a=a
this.b=b
this.c=c},
n_:function n_(a,b,c){this.a=a
this.b=b
this.c=c},
n0:function n0(a,b){this.a=a
this.b=b},
mY:function mY(a,b,c){this.a=a
this.b=b
this.c=c},
mX:function mX(a,b,c){this.a=a
this.b=b
this.c=c},
m0:function m0(a,b){this.a=a
this.b=b},
kE:function kE(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kF:function kF(a,b){this.a=a
this.b=b},
kG:function kG(a){this.a=a},
lU:function lU(a,b,c){this.a=a
this.b=b
this.c=c},
lT:function lT(a,b,c){this.a=a
this.b=b
this.c=c},
mW:function mW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mV:function mV(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lR:function lR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n1:function n1(a){this.a=a},
vw(a,b,c){var s,r,q,p,o,n=A.hy(32),m=new A.jh(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.e9(A.ps(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.b.B(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.a.E(e,new A.au("Tadb"))
B.a.E(e,A.hy(4))
r=A.fJ(k)
q=A.fJ(j)
p=A.fJ(h)
o=A.fJ(g)
return new A.jg(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.fJ(A.rt(f,new Uint8Array(16),e))+">>")},
rt(a,b,c){var s,r=A.q(b,t.S)
B.a.E(r,c)
s=new Uint8Array(A.K(r))
a.dv(s)
return B.e.cO(s,16)},
ru(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.q(a,f)
B.a.E(e,b)
B.a.E(e,c)
s=new Uint8Array(A.K(B.av.a7(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.q(a,f)
B.a.E(p,s)
B.a.E(p,c)
o=A.ps(A.Y(s,0,16))
n=A.Y(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.a.E(m,p)
p=A.q(n,f)
B.a.E(p,m)
k=new Uint8Array(A.K(p))
new A.e9(o).dv(k)
j=new Uint8Array(k.subarray(16,A.bM(16,null,k.length)))
p=A.ac(j)
o=new A.c5(j,0,16,p.i("c5<C.E>"))
o.dV(j,0,16,p.i("C.E"))
i=B.b.a9(o.ac(0,new A.ji()),3)
o=[B.av,B.bh,B.bi]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.es()
g=o.bO(h)
if(g.w)A.r(A.N("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.dY(j,0,p)
g.bh()
s=new Uint8Array(A.K(h.a.a))
if(q>=64){if(p===0)A.r(A.U())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.bM(0,32,s.length)))}},
hy(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.ue().iB(4294967296))
return J.bt(B.t.gH(new Uint32Array(A.K(r))))},
fJ(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
jg:function jg(a,b){this.a=a
this.b=b},
jh:function jh(a){this.a=a},
ji:function ji(){},
bf(a){var s=t.S
s=new A.be(a,A.y(s,s),A.y(s,s))
s.fE(a)
return s},
ds(a){var s,r,q,p
A:{if(a instanceof A.t){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaS(),r=r.gq(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.J(p)+" "+A.ds(a))}s="<<"+B.a.dH(s)+">>"
break A}if(t.j.b(a)){s="["+J.ii(a,A.yU(),t.N).an(0," ")+"]"
break A}s=A.J(a)
break A}return s},
ql(a,b){var s
A:{if(a instanceof A.t){s=b.u(a.a)
break A}if(t.f.b(a)){s=a.gau()
s=s.Z(s,new A.oH(b))
break A}if(t.j.b(a)){s=J.pn(a,new A.oI(b))
break A}s=!1
break A}return s},
ib(a,b){var s,r,q
A:{if(a instanceof A.t){s=a.a
r=b.h(0,s)
r=new A.t(r==null?s:r)
break A}if(t.f.b(a)){r=a.fd(0,new A.oW(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.w(a);q.l();)r.push(A.ib(q.gn(),b))
break A}r=a
break A}return r},
w1(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
t:function t(a){this.a=a},
be:function be(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jk:function jk(){},
bS:function bS(a){this.a=a},
oH:function oH(a){this.a=a},
oI:function oI(a){this.a=a},
oW:function oW(a){this.a=a},
a2:function a2(a,b){this.a=a
this.b=b},
ow(){var s=0,r=A.xt(t.o),q,p,o
var $async$ow=A.y4(function(a,b){if(a===1)return A.wo(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.wn(A.u1(A.cH(o.pdfAppStartPdfium()),t.X),$async$ow)
case 2:q=t.S
q=new A.ox(new A.f5(A.cH(o.pdfAppPdfium),A.y(q,q)))
if(typeof q=="function")A.r(A.aQ("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.wt,q)
p[$.id()]=q
o.onmessage=p
o.postMessage(A.qh(A.ah(["isReady",!0],t.N,t.y)),A.b([],t.kG))
return A.wp(null,r)}})
return A.wq($async$ow,r)},
ox:function ox(a){this.a=a},
vI(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
a0.toString
t.f.a(a0)
s=new A.jJ()
r=a0.h(0,"text")
r.toString
A.ao(r)
q=A.b([],t.u)
p=a0.h(0,"box")
p.toString
o=t.j
p=J.w(o.a(p))
while(p.l())q.push(s.$1(p.gn()))
p=s.$1(a0.h(0,"baseline"))
n=s.$1(a0.h(0,"size"))
m=a0.h(0,"color")
m.toString
m=B.c.v(A.aj(m))
l=a0.h(0,"family")
l.toString
A.ao(l)
k=a0.h(0,"isBold")
k.toString
A.cG(k)
j=a0.h(0,"isItalic")
j.toString
A.cG(j)
i=a0.h(0,"isRightToLeft")
i.toString
A.cG(i)
h=a0.h(0,"isRightAligned")
h.toString
A.cG(h)
g=A.b([],t.ip)
f=a0.h(0,"letters")
f.toString
f=J.w(o.a(f))
while(f.l()){e=f.gn()
e.toString
o.a(e)
d=J.v(e)
c=d.h(e,0)
c.toString
A.ao(c)
b=s.$1(d.h(e,1))
a=s.$1(d.h(e,2))
d=d.h(e,3)
d.toString
g.push(new A.fs([A.cG(d),b,a,c]))}return new A.cz(r,q,p,n,m,l,k,j,i,h,g)},
z4(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="Pattern matching error",a4=J.v(b0),a5=a4.gk(b0)===4,a6=a2,a7=a2,a8=a2
if(a5){s=a4.h(b0,0)
a6=a4.h(b0,1)
a7=a4.h(b0,2)
a8=a4.h(b0,3)}else s=a2
if(!a5)throw A.e(A.N(a3))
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
if(!a5)throw A.e(A.N(a3))
m=new A.ph()
a4=new A.au(A.q3(a9.a))
a4=a4.an(a4," ")
if(typeof n!=="number")return n.aW()
if(typeof s!=="number")return A.H(s)
if(typeof a7!=="number")return A.H(a7)
if(typeof q!=="number")return q.aW()
if(typeof a6!=="number")return A.H(a6)
if(typeof a8!=="number")return A.H(a8)
if(typeof p!=="number")return p.fl()
if(typeof o!=="number")return o.fl()
a5=a9.c
l=a9.d
k=t.s
j=A.b(["/Text ["+a4+"]","/Box ["+new A.a9(A.b([(n-s)/a7,(q-a6)/a8,p/a7,o/a8],t.u),t.n4.a(m),t.mK).an(0," ")+"]","/Baseline "+A.J(m.$1((a5-a6)/a8)),"/Size "+A.J(m.$1(l/a8)),"/Color "+(a9.e>>>0),"/Look ["+B.a.bH(B.al,a9.f)+" "+new A.a9(A.b([a9.r,a9.w,a9.x,a9.y],t.df),t.nZ.a(new A.pf()),t.iS).an(0," ")+"]"],k)
i=new A.bn("")
h=A.rW(a9)
for(a4=a5-1,g=0;a5=h.length,g<a5;g=f){f=g+255
e=B.a.ah(h,g,Math.min(f,a5))
d=b2.$1(A.wN(a9,e))
a5=b1.bl(B.a.gW(e).a,a4,1,1)
c=A.T(a5)
b=c.i("n(1)").a(new A.pg())
a=A.b([],k)
for(a0=1;a0<=e.length;++a0)a.push(B.h.bI(B.b.fh(a0,16),2,"0"))
a1=B.a.dH(a)
a5="q BT 3 Tr /"+d+" "+B.c.aI(l,4)+" Tf "+new A.a9(a5,b,c.i("a9<1,n>")).an(0," ")+" Tm <"+a1+"> Tj ET Q\n"
i.a+=a5}a4=B.a.an(j," ")
return new A.fi(i.A(0)+"EMC\n","/EditedLine <<"+a4+">> BDC\n")},
q3(a){var s,r,q,p=A.b([],t.t)
for(s=new A.eZ(a);s.l();){r=s.d
if(r>=55296&&r<=57343)p.push(65533)
else{if(r>=32)q=r>=127&&r<=159||r===8232||r===8233
else q=!0
if(!q)p.push(r)}}return A.c4(p,0,null)},
rW(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.cy,a0=A.q(A.al(a1.z,0,t.ce),a)
B.a.al(a0,new A.lB())
s=A.b([],t.lr)
for(a=A.al(a0,0,a),r=J.w(a.a),q=a.b,a=new A.Q(r,q,A.f(a).i("Q<1>")),p=t.S,o=t.t;a.l();){n=a.c
n=n>=0?new A.u(q+n,r.gn()):A.r(A.U())
m=n.b.b
n=n.a+1
l=a0.length
if(n<l){if(!(n>=0))return A.a(a0,n)
k=a0[n].b.a[1]}else k=m.a[2]
n=m.a
j=Math.max(k-n[1],0)
l=A.q(new A.cx(A.q3(n[3])),p)
i=n[0]&&B.a.Z(l,new A.lC())?A.b([32],o):l
if(n[0]){l=A.T(i).i("bd<1>")
h=l.i("a9<a3.E,c>")
g=A.q(new A.a9(new A.bd(i,l),l.i("c(a3.E)").a(A.yM()),h),h.i("a3.E"))}else g=i
f=n[0]?g.length-1:0
e=n[1]
for(n=A.al(g,0,p),l=J.w(n.a),h=n.b,n=new A.Q(l,h,A.f(n).i("Q<1>"));n.l();){d=n.c
d=d>=0?new A.u(h+d,l.gn()):A.r(A.U())
c=d.a===f
b=c?j:0
B.a.p(s,new A.fq(e,d.b,b))
if(c)e+=j}}return s},
wN(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n",a3=new A.mc(a7),a4=a7.b,a5=a4.length,a6=a5===4
if(a6){if(1>=a5)return A.a(a4,1)
s=a4[1]
if(3>=a5)return A.a(a4,3)
r=a4[3]}else{s=null
r=null}if(!a6)throw A.e(A.N("Pattern matching error"))
if(typeof s!=="number")return A.H(s)
a5=a7.c-s
if(typeof r!=="number")return A.H(r)
q=a3.$1(a5-r)
p=a3.$1(a5)
a5=A.T(a8)
a6=t.s
a5=A.b(["0",q,a3.$1(new A.a9(a8,a5.i("j(1)").a(new A.ma()),a5.i("a9<1,j>")).ac(0,B.I)),p],a6)
o=A.b(["1"],a6)
for(n=1;n<=a8.length;++n)o.push("/u"+n)
m=t.N
l=t.K
o=A.ah(["Type","/Encoding","Differences",o],m,l)
k=a8.length
j=A.b([],a6)
for(i=a8.length,h=0;h<a8.length;a8.length===i||(0,A.I)(a8),++h)j.push(a3.$1(a8[h].c))
g=A.ah(["Type","/Font","Subtype","/Type3","FontBBox",a5,"FontMatrix",B.c1,"Resources",B.x,"Encoding",o,"FirstChar","1","LastChar",""+k,"Widths",j],m,l)
f=new A.mb()
a5=A.b([],a6)
for(o=A.al(a8,0,t.bJ),m=J.w(o.a),l=o.b,o=new A.Q(m,l,A.f(o).i("Q<1>")),k=t.gS,j=k.i("aU<C.E>"),k=k.i("C.E");o.l();){i=o.c
i=i>=0?new A.u(l+i,m.gn()):A.r(A.U())
e=A.J(f.$2(i.a+1,2))
d=A.b([],a6)
for(i=new A.au(A.dP(i.b.b)),i=new A.aU(i,i.gk(0),j);i.l();){c=i.d
d.push(f.$2(c==null?k.a(c):c,4))}a5.push("<"+e+"> <"+B.a.dH(d)+">")}b=new A.bn(a2)
for(o=a2,a=0;m=a5.length,a<m;a=a0){a0=a+100
a1=B.a.ah(a5,a,Math.min(a0,m))
o=""+a1.length+" beginbfchar\n"+B.a.an(a1,"\n")+"\nendbfchar\n"
o=b.a+=o}b.a=o+"endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n"
a5=B.n.a7(b.A(0))
a6=A.b([],a6)
for(o=a8.length,m=a7.d,h=0;h<a8.length;a8.length===o||(0,A.I)(a8),++h){l=A.J(Math.max(1,B.c.ar(a8[h].c/m*1000)))
a6.push(l+" 0 0 "+q+" "+l+" "+p+" d1")}return new A.fo(g,a5,a6)},
tR(a,b){var s,r=!1
if(b.a==="BDC"){s=b.b
if(s.length>1){r=B.a.gW(s)
r=B.j.a5(A.Y(a.a,r.b,r.c))==="/EditedLine"}}return r},
qn(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0={}
a0.a=null
s=a1.a
r=a1.b
a0.a=r
q=t.S
p=A.y(q,t.L)
o=A.y(q,t.y)
for(q=A.al(r,0,t.e),n=J.w(q.a),m=q.b,q=new A.Q(n,m,A.f(q).i("Q<1>")),l=s.a,k=t.t;q.l();){j=q.c
j=j>=0?new A.u(m+j,n.gn()):A.r(A.U())
i=j.a
for(j=j.b.w,h=j.length,g=0;g<j.length;j.length===h||(0,A.I)(j),++g){f=j[g]
e=o.h(0,f)
if(e==null){e=s.gb_()
if(!(f>=0&&f<e.length))return A.a(e,f)
e=e[f]
d=!1
if(e.a==="BDC"){e=e.b
if(e.length>1){e=B.a.gW(e)
e=B.j.a5(A.Y(l,e.b,e.c))==="/EditedLine"}else e=d}else e=d
o.m(0,f,e)}if(e){e=p.h(0,f)
if(e==null){e=A.b([],k)
p.m(0,f,e)}J.b_(e,i)}}}q=A.b([],t.gC)
for(n=new A.aA(p,p.$ti.i("aA<1,2>")).gq(0);n.l();){m=n.d
f=m.a
c=m.b
m=J.aa(c)
if(!B.a.h(a0.a,m.gW(c)).b&&m.az(c,1).ab(0,new A.pi(a0))){m=s.gb_()
if(!(f>=0&&f<m.length))return A.a(m,f)
b=A.wM(s,B.a.gR(m[f].b))
if(b!=null){a=A.wJ(s,f)
if(a!=null){if(!(f<m.length))return A.a(m,f)
q.push(new A.ft([a,c,b,f,m[f].c]))}}}}return q},
wJ(a,b){var s,r,q,p,o,n,m,l=null
for(s=a.gb_(),s=A.bo(s,b+1,l,A.T(s).c),r=s.$ti,s=new A.aU(s,s.gk(0),r.i("aU<a3.E>")),r=r.i("a3.E"),q=0,p=!1;s.l();){o=s.d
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
wM(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
if(a0.a!==B.aV)return b
s=A.y(t.N,t.v)
for(r=a0.d,q=a.a,p=0;o=p+1,n=r.length,o<n;p+=2){if(!(p<n))return A.a(r,p)
n=r[p]
n=B.j.a5(A.Y(q,n.b,n.c))
if(!(o<r.length))return A.a(r,o)
s.m(0,n,r[o])}m=new A.m6(s,a)
l=new A.m5(s,a)
k=m.$1("/Text")
j=m.$1("/Box")
i=m.$1("/Look")
h=l.$1("/Baseline")
g=l.$1("/Size")
f=l.$1("/Color")
s=J.v(k)
e=!1
if(s.gk(k)!==0)if(s.ab(k,new A.m2())){s=J.v(j)
if(s.gk(j)===4)if(s.ab(j,new A.m3()))if(s.h(j,2)>0)if(s.h(j,3)>0)if(h>-2)if(h<2)if(g>0)if(g<1000)if(f>=0)if(f<=4294967295){s=J.v(i)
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
for(r=k.length,d=0;d<k.length;k.length===r||(0,A.I)(k),++d)s.push(B.c.v(k[d]))
c=A.c4(s,0,b)
if(c!==A.q3(c))return b
return new A.m4(c,j,h,new A.m7(),g,f,i)},
cz:function cz(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
jJ:function jJ(){},
ph:function ph(){},
pf:function pf(){},
pg:function pg(){},
lB:function lB(){},
lC:function lC(){},
mc:function mc(a){this.a=a},
ma:function ma(){},
mb:function mb(){},
pi:function pi(a){this.a=a},
m6:function m6(a,b){this.a=a
this.b=b},
m5:function m5(a,b){this.a=a
this.b=b},
m2:function m2(){},
m3:function m3(){},
m7:function m7(){},
m4:function m4(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
u6(a){return v.mangledGlobalNames[a]},
ys(a){var s=A.tJ(a.dL(a.gk(0)).fi(),1)
return s},
tJ(a,b){var s=A.wi(a,b)
return s},
wi(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
e+=f}f=B.b.a9(f,65521)
e=B.b.a9(e,65521)}return(e<<16|f)>>>0},
yt(a,b){var s,r,q,p=a.length
if(p>=32)return A.wD(a,b)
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
ws(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
wD(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.ts
if(c7==null)c7=$.ts=A.ws(B.w)
s=c8.length
r=J.qx(B.e.gH(c8),c8.byteOffset,s)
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
bE(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gM(),l=a.gU(),k=l==null?null:l.gM()
if(k==null)k=a.gM()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.ga3():a.h(0,0)
b.m(0,0,A.e4(!B.b4.C(0,k)?B.c.bk(r):r,k,m))}else if(n===2){r=s>2?a.ga3():a.h(0,0)
b.m(0,0,A.e4(!B.b4.C(0,k)?B.c.bk(r):r,k,m))
b.m(0,1,A.e4(s===2?a.h(0,1):a.gF(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.e4(a.h(0,q),k,m))
else if(s===2){p=A.e4(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.e4(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.e4(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
bF(a,b,c,d){var s,r=null,q=a.gU(),p=q==null?r:q.gM()
if(p==null)p=a.gM()
if(c==null)c=a.gM()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.a4()
return q}switch(c.a){case 3:s=new A.eq(new Uint8Array(d))
return A.bE(a,s,0)
case 0:return A.bE(a,new A.el(d,0),0)
case 1:return A.bE(a,new A.en(d,0),0)
case 2:q=d<3?1:2
s=new A.ep(d,new Uint8Array(q))
return A.bE(a,s,0)
case 4:s=new A.em(new Uint16Array(d))
return A.bE(a,s,0)
case 5:s=new A.eo(new Uint32Array(d))
return A.bE(a,s,0)
case 6:s=new A.ek(new Int8Array(d))
return A.bE(a,s,0)
case 7:s=new A.ei(new Int16Array(d))
return A.bE(a,s,0)
case 8:s=new A.ej(new Int32Array(d))
return A.bE(a,s,0)
case 9:s=new A.ef(new Uint16Array(d))
return A.bE(a,s,0)
case 10:s=new A.eg(new Float32Array(d))
return A.bE(a,s,0)
case 11:s=new A.eh(new Float64Array(d))
return A.bE(a,s,0)}},
ak(a){return a.gk(a)<3?a.gI():0.299*a.gI()+0.587*a.gO()+0.114*a.gN()},
cm(a){var s,r,q,p=$.qv()
p.$flags&2&&A.i(p)
p[0]=a
p=$.uw()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.az==null)A.aM()
r=s>>>23&511
p=$.qP.bV()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.v3(s)},
v3(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.b.bM(o+(B.b.a_(1,s-1)-1)+(B.b.b6(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
aM(){var s,r,q,p,o,n=$.az
if(n!=null)return n
s=new Uint32Array(65536)
$.az=J.uC(B.t.gH(s),0,null)
n=new Uint16Array(512)
$.qP.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.v4(r)
n=$.az
n.toString
return n},
v4(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
yT(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
try{s=null
switch(b4){case"inspect":s=A.yD(b3,A.bx(b5.h(0,b0)))
break
case"arrange":r=A.b([],t.gy)
n=b5.h(0,"sources")
n.toString
l=t.j
n=J.w(l.a(n))
j=t.f
i=t.p
while(n.l()){q=n.gn()
g=q
g.toString
j.a(g)
e=g.h(0,"bytes")
e.toString
J.b_(r,new A.bl(i.a(e),A.fE(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.w(l.a(n))
j=t.q
while(n.l()){o=n.gn()
i=o
i.toString
a3=J.qz(l.a(i),j)
i=a3.a
g=J.v(i)
e=g.gk(i)===3
a4=a9
a5=a9
if(e){c=a3.$ti.y[1]
q=c.a(g.h(i,0))
a4=c.a(g.h(i,1))
a5=c.a(g.h(i,2))
a5=a5}else q=a9
if(!e)A.r(A.N(b2))
J.b_(p,new A.dL(J.pr(q),J.pr(a4),J.pr(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.y7(b3,r,p,A.cG(n))
break
case"copyForPrinter":s=A.yg(b3,A.bx(b5.h(0,b0)))
break
case"pictureToPdf":r=A.pF(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.aj(p)
n=b5.h(0,"height")
n.toString
A.aj(n)
l=A.i3(b5.h(0,"pageWidth"))
if(l==null)l=a9
j=A.i3(b5.h(0,"pageHeight"))
s=A.yN(r,n,j==null?a9:j,l,p)
break
case"readFields":s=A.yP(b3,A.bx(b5.h(0,b0)))
break
case"fill":r=A.bx(b5.h(0,b0))
n=A.b([],t.fT)
p=b5.h(0,"values")
p.toString
l=t.j
p=J.w(l.a(p))
while(p.l()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.v(j)
g=i.gk(j)===3
a6=a9
a7=a9
if(g){b=i.h(j,0)
a6=i.h(j,1)
a7=i.h(j,2)}else b=a9
if(!g)A.r(A.N(b2))
b.toString
J.b_(n,new A.ex(A.ao(b),A.fE(a6),A.rT(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.yp(b3,r,n,A.vE(p,l.a(j)))
break
case"readComments":s=A.yO(b3,A.bx(b5.h(0,b0)))
break
case"changeComments":r=A.bx(b5.h(0,b0))
l=A.b([],t.hd)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.w(n.a(p))
i=t.f
while(p.l()){k=p.gn()
g=k
g.toString
J.b_(l,i.a(g))}p=b5.h(0,"texts")
p.toString
g=t.N
p=i.a(p).dr(0,g,g)
i=b5.h(0,"removed")
i.toString
j=A.aT(J.qz(n.a(i),g),g)
s=A.yb(b3,r,l,j,p)
break
case"shrink":r=A.bx(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.yW(b3,r,A.ao(p))
break
case"crop":r=A.bx(b5.h(0,b0))
i=A.y(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.w(n.a(p))
l=t.u
while(p.l()){h=p.gn()
j=h
j.toString
j=J.W(n.a(j),0)
j.toString
j=B.c.v(A.aj(j))
g=A.b([],l)
e=J.W(h,1)
e.toString
e=J.w(n.a(e))
while(e.l()){f=e.gn()
c=f
c.toString
J.b_(g,A.aj(c))}J.e8(i,j,g)}s=A.yi(b3,r,i)
break
case"readPageItems":r=A.bx(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.yQ(b3,r,B.c.v(A.aj(p)))
break
case"editPages":r=A.bx(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.w(t.j.a(p))
while(p.l()){d=p.gn()
J.b_(e,A.vo(d))}s=A.yn(b3,r,e)
break
case"drawWithout":r=A.bx(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.v(A.aj(p))
c=A.a0(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.w(l.a(n))
while(n.l()){b=n.gn()
j=b
j.toString
J.b_(c,B.c.v(A.aj(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.w(l.a(n))
while(n.l()){a0=n.gn()
l=a0
l.toString
J.b_(a,A.aj(l))}n=b5.h(0,"scale")
n.toString
n=A.ym(b3,r,p,c,a,A.aj(n))
s=A.ah(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.bx(b5.h(0,b0))
p=A.fE(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.yV(b3,r,p,A.cG(n))
break
default:r=A.cO(b4,"method",a9)
s=A.r(r)}a1=s
s=A.ah(["value",a1],t.N,t.X)
return s}catch(a8){s=A.aI(a8)
if(s instanceof A.L){a2=s
s=a2
return A.ah(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.pz.prototype={}
J.hf.prototype={
S(a,b){return a===b},
gG(a){return A.eW(a)},
A(a){return"Instance of '"+A.hw(a)+"'"},
gaj(a){return A.cg(A.pX(this))}}
J.hh.prototype={
A(a){return String(a)},
gG(a){return a?519018:218159},
gaj(a){return A.cg(t.y)},
$ia4:1,
$ip:1}
J.eE.prototype={
S(a,b){return null==b},
A(a){return"null"},
gG(a){return 0},
$ia4:1,
$iaw:1}
J.eG.prototype={$iag:1}
J.cs.prototype={
gG(a){return 0},
A(a){return String(a)}}
J.hu.prototype={}
J.ca.prototype={}
J.bX.prototype={
A(a){var s=a[$.ua()]
if(s==null)s=a[$.id()]
if(s==null)return this.fA(a)
return"JavaScript function for "+J.ci(s)},
$ibU:1}
J.dG.prototype={
gG(a){return 0},
A(a){return String(a)}}
J.dH.prototype={
gG(a){return 0},
A(a){return String(a)}}
J.z.prototype={
cp(a,b){return new A.bN(a,A.T(a).i("@<1>").K(b).i("bN<1,2>"))},
p(a,b){A.T(a).c.a(b)
a.$flags&1&&A.i(a,29)
a.push(b)},
iF(a,b){a.$flags&1&&A.i(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.jj(b,null))
return a.splice(b,1)[0]},
dC(a,b,c){A.T(a).c.a(c)
a.$flags&1&&A.i(a,"insert",2)
if(b<0||b>a.length)throw A.e(A.jj(b,null))
a.splice(b,0,c)},
bn(a,b,c){var s,r,q
A.T(a).i("d<1>").a(c)
a.$flags&2&&A.i(a,"setAll")
A.vy(b,0,a.length,"index")
for(s=J.w(c);s.l();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
dN(a,b){A.T(a).i("p(1)").a(b)
a.$flags&1&&A.i(a,16)
this.hB(a,b,!0)},
hB(a,b,c){var s,r,q,p,o
A.T(a).i("p(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.e(A.a8(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
by(a,b){var s=A.T(a)
return new A.a1(a,s.i("p(1)").a(b),s.i("a1<1>"))},
cr(a,b,c){var s=A.T(a)
return new A.bR(a,s.K(c).i("d<1>(2)").a(b),s.i("@<1>").K(c).i("bR<1,2>"))},
E(a,b){var s
A.T(a).i("d<1>").a(b)
a.$flags&1&&A.i(a,"addAll",2)
if(Array.isArray(b)){this.fJ(a,b)
return}for(s=J.w(b);s.l();)a.push(s.gn())},
fJ(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.a8(a))
for(r=0;r<s;++r)a.push(b[r])},
bC(a){a.$flags&1&&A.i(a,"clear","clear")
a.length=0},
a8(a,b){var s,r
A.T(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.e(A.a8(a))}},
aT(a,b,c){var s=A.T(a)
return new A.a9(a,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("a9<1,2>"))},
an(a,b){var s,r=A.eI(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.J(a[s]))
return r.join(b)},
dH(a){return this.an(a,"")},
cG(a,b){return A.bo(a,0,A.i6(b,"count",t.S),A.T(a).c)},
az(a,b){return A.bo(a,b,null,A.T(a).c)},
ac(a,b){var s,r,q
A.T(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.e(A.U())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.e(A.a8(a))}return r},
dA(a,b,c,d){var s,r,q
d.a(b)
A.T(a).K(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.e(A.a8(a))}return r},
a0(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ah(a,b,c){var s=a.length
if(b>s)throw A.e(A.as(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.e(A.as(c,b,s,"end",null))
if(b===c)return A.b([],A.T(a))
return A.b(a.slice(b,c),A.T(a))},
cO(a,b){return this.ah(a,b,null)},
c8(a,b,c){A.bm(b,c,a.length)
return A.bo(a,b,c,A.T(a).c)},
gW(a){if(a.length>0)return a[0]
throw A.e(A.U())},
gR(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.U())},
gcM(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.e(A.U())
throw A.e(A.v5())},
ad(a,b,c,d,e){var s,r,q,p
A.T(a).i("d<1>").a(d)
a.$flags&2&&A.i(a,5)
A.bm(b,c,a.length)
s=c-b
if(s===0)return
A.aC(e,"skipCount")
r=A.f(d)
r=A.dz(J.dw(d.a,e),r.c,r.y[1])
r=A.q(r,A.f(r).i("d.E"))
r.$flags=1
q=r
if(s>q.length)throw A.e(A.qS())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
aG(a,b,c,d){var s,r,q=A.T(a)
q.i("1?").a(d)
a.$flags&2&&A.i(a,"fillRange")
A.bm(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
Z(a,b){var s,r
A.T(a).i("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.a8(a))}return!1},
ab(a,b){var s,r
A.T(a).i("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.a8(a))}return!0},
gff(a){return new A.bd(a,A.T(a).i("bd<1>"))},
al(a,b){var s,r,q,p,o,n=A.T(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.i(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.x3()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.aw()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.e3(b,2))
if(p>0)this.hC(a,p)},
bo(a){return this.al(a,null)},
hC(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bH(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.D(a[s],b))return s}return-1},
C(a,b){var s
for(s=0;s<a.length;++s)if(J.D(a[s],b))return!0
return!1},
gJ(a){return a.length===0},
A(a){return A.py(a,"[","]")},
gq(a){return new J.cP(a,a.length,A.T(a).i("cP<1>"))},
gG(a){return A.eW(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.i(a,"set length","change the length of")
if(b<0)throw A.e(A.as(b,0,null,"newLength",null))
if(b>a.length)A.T(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.e(A.i7(a,b))
return a[b]},
m(a,b,c){A.T(a).c.a(c)
a.$flags&2&&A.i(a)
if(!(b>=0&&b<a.length))throw A.e(A.i7(a,b))
a[b]=c},
$iaJ:1,
$iG:1,
$id:1,
$im:1}
J.hg.prototype={
iO(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.hw(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.iR.prototype={}
J.cP.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.I(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iB:1}
J.cV.prototype={
ai(a,b){var s
A.aj(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcC(b)
if(this.gcC(a)===s)return 0
if(this.gcC(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcC(a){return a===0?1/a<0:a<0},
v(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.aD(""+a+".toInt()"))},
aN(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.aD(""+a+".ceil()"))},
bk(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.aD(""+a+".floor()"))},
ar(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.aD(""+a+".round()"))},
iG(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
V(a,b,c){if(this.ai(b,c)>0)throw A.e(A.cK(b))
if(this.ai(a,b)<0)return b
if(this.ai(a,c)>0)return c
return a},
aI(a,b){var s
if(b>20)throw A.e(A.as(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcC(a))return"-"+s
return s},
fh(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.e(A.as(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.r(A.aD("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.h.aa("0",o)},
A(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gG(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a9(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
cR(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.eF(a,b)},
a1(a,b){return(a|0)===a?a/b|0:this.eF(a,b)},
eF(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.aD("Result of truncating division is "+A.J(s)+": "+A.J(a)+" ~/ "+b))},
a_(a,b){if(b<0)throw A.e(A.cK(b))
return b>31?0:a<<b>>>0},
bt(a,b){return b>31?0:a<<b>>>0},
bM(a,b){var s
if(b<0)throw A.e(A.cK(b))
if(a>0)s=this.bu(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
B(a,b){var s
if(a>0)s=this.bu(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
b6(a,b){if(0>b)throw A.e(A.cK(b))
return this.bu(a,b)},
bu(a,b){return b>31?0:a>>>b},
gaj(a){return A.cg(t.q)},
$ib6:1,
$ij:1,
$ix:1}
J.dF.prototype={
fp(a){return-a},
gf_(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a1(q,4294967296)
s+=32}return s-Math.clz32(q)},
gaj(a){return A.cg(t.S)},
$ia4:1,
$ic:1}
J.eF.prototype={
gaj(a){return A.cg(t.V)},
$ia4:1}
J.cq.prototype={
eO(a,b){return new A.hX(b,a,0)},
f4(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.av(a,r-s)},
ft(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.cW){s=b.e
s=!(s==null?b.e=b.fV():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.h2(a,b)}},
h2(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.pm(b,a),s=s.gq(s),r=0,q=1;s.l();){p=s.gn()
o=p.gcN()
n=p.gcq()
q=n-o
if(q===0&&r===o)continue
B.a.p(m,this.bp(a,r,o))
r=n}if(r<a.length||q>0)B.a.p(m,this.av(a,r))
return m},
dT(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bp(a,b,c){return a.substring(b,A.bm(b,c,a.length))},
av(a,b){return this.bp(a,b,null)},
dP(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.v9(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.va(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
aa(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.bf)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
bI(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aa(c,s)+a},
iv(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
C(a,b){return A.yX(a,b,0)},
ai(a,b){var s
A.ao(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
A(a){return a},
gG(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gaj(a){return A.cg(t.N)},
gk(a){return a.length},
h(a,b){if(b>=a.length)throw A.e(A.i7(a,b))
return a[b]},
$iaJ:1,
$ia4:1,
$ib6:1,
$ij9:1,
$in:1}
A.dg.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.v(b)
r=s.gk(b)
if(r===0)return
q=l.a+r
if(l.b.length<q)l.ef(q)
if(t.p.b(b))B.e.aq(l.b,l.a,q,b)
else for(p=0;p<r;++p){o=l.b
n=l.a+p
m=s.h(b,p)
o.$flags&2&&A.i(o)
if(!(n>=0&&n<o.length))return A.a(o,n)
o[n]=m}l.a=q},
hW(a){var s=this,r=s.b,q=s.a
if(r.length===q)s.ef(q)
r=s.b
q=s.a
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=a
s.a=q+1},
ef(a){var s,r,q,p=a*2
if(p<1024)p=1024
else{s=p-1
s|=B.b.B(s,1)
s|=s>>>2
s|=s>>>4
s|=s>>>8
p=((s|s>>>16)>>>0)+1}r=new Uint8Array(p)
q=this.b
B.e.aq(r,0,q.length,q)
this.b=r},
ba(){var s,r=this
if(r.a===0)return $.dv()
s=J.bu(B.e.gH(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dv()
return s},
gk(a){return this.a},
$ipv:1}
A.cA.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.K(b))
B.a.p(this.b,s)
this.a=this.a+s.length},
ba(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dv()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.bC(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.I)(s),++o,p=m){n=s[o]
m=p+n.length
B.e.aq(q,p,m,n)}l.a=0
B.a.bC(s)
return q},
gk(a){return this.a},
$ipv:1}
A.cB.prototype={
gq(a){return new A.ed(J.w(this.gaY()),A.f(this).i("ed<1,2>"))},
gk(a){return J.aq(this.gaY())},
gJ(a){return J.qE(this.gaY())},
az(a,b){var s=A.f(this)
return A.dz(J.dw(this.gaY(),b),s.c,s.y[1])},
a0(a,b){return A.f(this).y[1].a(J.ih(this.gaY(),b))},
gW(a){return A.f(this).y[1].a(J.cN(this.gaY()))},
gR(a){return A.f(this).y[1].a(J.pq(this.gaY()))},
C(a,b){return J.qB(this.gaY(),b)},
A(a){return J.ci(this.gaY())}}
A.ed.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iB:1}
A.cQ.prototype={
gaY(){return this.a}}
A.f8.prototype={$iG:1}
A.f7.prototype={
h(a,b){return this.$ti.y[1].a(J.W(this.a,b))},
m(a,b,c){var s=this.$ti
J.e8(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.uK(this.a,b)},
p(a,b){var s=this.$ti
J.b_(this.a,s.c.a(s.y[1].a(b)))},
al(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.k7(this,b)
J.qF(this.a,s)},
c8(a,b,c){var s=this.$ti
return A.dz(J.uJ(this.a,b,c),s.c,s.y[1])},
ad(a,b,c,d,e){var s=this.$ti
J.uL(this.a,b,c,A.dz(s.i("d<2>").a(d),s.y[1],s.c),e)},
aq(a,b,c,d){return this.ad(0,b,c,d,0)},
$iG:1,
$im:1}
A.k7.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.bN.prototype={
cp(a,b){return new A.bN(this.a,this.$ti.i("@<1>").K(b).i("bN<1,2>"))},
gaY(){return this.a}}
A.bH.prototype={
dr(a,b,c){return new A.bH(this.a,this.$ti.i("@<1,2>").K(b).K(c).i("bH<1,2,3,4>"))},
u(a){return this.a.u(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
E(a,b){var s=this.$ti
this.a.E(0,new A.bH(s.i("A<3,4>").a(b),s.i("bH<3,4,1,2>")))},
ag(a,b){return this.$ti.i("4?").a(this.a.ag(0,b))},
a8(a,b){this.a.a8(0,new A.ir(this,this.$ti.i("~(3,4)").a(b)))},
ga6(){var s=this.$ti
return A.dz(this.a.ga6(),s.c,s.y[2])},
gau(){var s=this.$ti
return A.dz(this.a.gau(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gaS(){var s=this.a.gaS(),r=this.$ti.i("Z<3,4>"),q=A.f(s)
return A.j0(s,q.K(r).i("1(d.E)").a(new A.iq(this)),q.i("d.E"),r)}}
A.ir.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.iq.prototype={
$1(a){var s=this.a.$ti
s.i("Z<1,2>").a(a)
return new A.Z(s.y[2].a(a.a),s.y[3].a(a.b),s.i("Z<3,4>"))},
$S(){return this.a.$ti.i("Z<3,4>(Z<1,2>)")}}
A.cr.prototype={
A(a){return"LateInitializationError: "+this.a}}
A.au.prototype={
gk(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.jl.prototype={}
A.G.prototype={}
A.a3.prototype={
gq(a){var s=this
return new A.aU(s,s.gk(s),A.f(s).i("aU<a3.E>"))},
gJ(a){return this.gk(this)===0},
gW(a){if(this.gk(this)===0)throw A.e(A.U())
return this.a0(0,0)},
gR(a){var s=this
if(s.gk(s)===0)throw A.e(A.U())
return s.a0(0,s.gk(s)-1)},
C(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.D(r.a0(0,s),b))return!0
if(q!==r.gk(r))throw A.e(A.a8(r))}return!1},
ab(a,b){var s,r,q=this
A.f(q).i("p(a3.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.a0(0,r)))return!1
if(s!==q.gk(q))throw A.e(A.a8(q))}return!0},
Z(a,b){var s,r,q=this
A.f(q).i("p(a3.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.a0(0,r)))return!0
if(s!==q.gk(q))throw A.e(A.a8(q))}return!1},
an(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.J(p.a0(0,0))
if(o!==p.gk(p))throw A.e(A.a8(p))
for(r=s,q=1;q<o;++q){r=r+b+A.J(p.a0(0,q))
if(o!==p.gk(p))throw A.e(A.a8(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.J(p.a0(0,q))
if(o!==p.gk(p))throw A.e(A.a8(p))}return r.charCodeAt(0)==0?r:r}},
by(a,b){return this.fz(0,A.f(this).i("p(a3.E)").a(b))},
aT(a,b,c){var s=A.f(this)
return new A.a9(this,s.K(c).i("1(a3.E)").a(b),s.i("@<a3.E>").K(c).i("a9<1,2>"))},
ac(a,b){var s,r,q,p=this
A.f(p).i("a3.E(a3.E,a3.E)").a(b)
s=p.gk(p)
if(s===0)throw A.e(A.U())
r=p.a0(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.a0(0,q))
if(s!==p.gk(p))throw A.e(A.a8(p))}return r},
az(a,b){return A.bo(this,b,null,A.f(this).i("a3.E"))},
b1(a,b){var s=A.q(this,A.f(this).i("a3.E"))
return s},
bw(a){return this.b1(0,!0)}}
A.c5.prototype={
dV(a,b,c,d){var s,r=this.b
A.aC(r,"start")
s=this.c
if(s!=null){A.aC(s,"end")
if(r>s)throw A.e(A.as(r,0,s,"start",null))}},
gh7(){var s=J.aq(this.a),r=this.c
if(r==null||r>s)return s
return r},
ghM(){var s=J.aq(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.aq(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a0(a,b){var s=this,r=s.ghM()+b
if(b<0||r>=s.gh7())throw A.e(A.hb(b,s.gk(0),s,null,"index"))
return J.ih(s.a,r)},
az(a,b){var s,r,q=this
A.aC(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bQ(q.$ti.i("bQ<1>"))
return A.bo(q.a,s,r,q.$ti.c)},
cG(a,b){var s,r,q,p=this
A.aC(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.bo(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.bo(p.a,r,q,p.$ti.c)}},
b1(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.v(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.iQ(0,n):J.qV(0,n)}r=A.eI(s,m.a0(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.m(r,q,m.a0(n,o+q))
if(m.gk(n)<l)throw A.e(A.a8(p))}return r},
bw(a){return this.b1(0,!0)}}
A.aU.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.v(q),o=p.gk(q)
if(r.b!==o)throw A.e(A.a8(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a0(q,s);++r.c
return!0},
$iB:1}
A.c_.prototype={
gq(a){var s=this.a
return new A.cZ(s.gq(s),this.b,A.f(this).i("cZ<1,2>"))},
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gW(a){var s=this.a
return this.b.$1(s.gW(s))},
gR(a){var s=this.a
return this.b.$1(s.gR(s))},
a0(a,b){var s=this.a
return this.b.$1(s.a0(s,b))}}
A.bP.prototype={$iG:1}
A.cZ.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iB:1}
A.a9.prototype={
gk(a){return J.aq(this.a)},
a0(a,b){return this.b.$1(J.ih(this.a,b))}}
A.a1.prototype={
gq(a){return new A.bB(J.w(this.a),this.b,this.$ti.i("bB<1>"))},
aT(a,b,c){var s=this.$ti
return new A.c_(this,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("c_<1,2>"))}}
A.bB.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iB:1}
A.bR.prototype={
gq(a){return new A.ew(J.w(this.a),this.b,B.as,this.$ti.i("ew<1,2>"))}}
A.ew.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.w(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iB:1}
A.f3.prototype={
gq(a){return new A.df(J.w(this.a),this.b,this.$ti.i("df<1>"))}}
A.df.prototype={
l(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.l()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iB:1}
A.c3.prototype={
az(a,b){A.ea(b,"count",t.S)
A.aC(b,"count")
return new A.c3(this.a,this.b+b,A.f(this).i("c3<1>"))},
gq(a){var s=this.a
return new A.f0(s.gq(s),this.b,A.f(this).i("f0<1>"))}}
A.dD.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
az(a,b){A.ea(b,"count",t.S)
A.aC(b,"count")
return new A.dD(this.a,this.b+b,this.$ti)},
$iG:1}
A.f0.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iB:1}
A.bQ.prototype={
gq(a){return B.as},
gJ(a){return!0},
gk(a){return 0},
gW(a){throw A.e(A.U())},
gR(a){throw A.e(A.U())},
a0(a,b){throw A.e(A.as(b,0,0,"index",null))},
C(a,b){return!1},
ab(a,b){this.$ti.i("p(1)").a(b)
return!0},
Z(a,b){this.$ti.i("p(1)").a(b)
return!1},
by(a,b){this.$ti.i("p(1)").a(b)
return this},
aT(a,b,c){this.$ti.K(c).i("1(2)").a(b)
return new A.bQ(c.i("bQ<0>"))},
az(a,b){A.aC(b,"count")
return this},
b1(a,b){var s=J.iQ(0,this.$ti.c)
return s},
bw(a){return this.b1(0,!0)}}
A.et.prototype={
l(){return!1},
gn(){throw A.e(A.U())},
$iB:1}
A.cT.prototype={
gk(a){return J.aq(this.a)},
gJ(a){return J.qE(this.a)},
gW(a){return new A.u(this.b,J.cN(this.a))},
a0(a,b){return new A.u(b+this.b,J.ih(this.a,b))},
C(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.dr(s)){A.l(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.aW()
n=J.dw(this.a,p-this.b)
q=n.gq(n)
return q.l()&&J.D(q.gn(),o)}return!1},
az(a,b){A.ea(b,"count",t.S)
A.aC(b,"count")
return new A.cT(J.dw(this.a,b),b+this.b,A.f(this).i("cT<1>"))},
gq(a){return new A.Q(J.w(this.a),this.b,A.f(this).i("Q<1>"))}}
A.dC.prototype={
gR(a){var s,r=this.a,q=J.v(r),p=q.gk(r)
if(p<=0)throw A.e(A.U())
s=q.gR(r)
if(p!==q.gk(r))throw A.e(A.a8(this))
return new A.u(p-1+this.b,s)},
C(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.dr(s)){A.l(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.aW()
q=o-this.b
m=this.a
p=J.v(m)
return q<p.gk(m)&&J.D(p.a0(m,q),n)}return!1},
az(a,b){A.ea(b,"count",t.S)
A.aC(b,"count")
return new A.dC(J.dw(this.a,b),this.b+b,this.$ti)},
$iG:1}
A.Q.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.u(this.b+s,this.a.gn()):A.r(A.U())},
$iB:1}
A.af.prototype={
sk(a,b){throw A.e(A.aD("Cannot change the length of a fixed-length list"))},
p(a,b){A.ac(a).i("af.E").a(b)
throw A.e(A.aD("Cannot add to a fixed-length list"))}}
A.bA.prototype={
m(a,b,c){A.f(this).i("bA.E").a(c)
throw A.e(A.aD("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.e(A.aD("Cannot change the length of an unmodifiable list"))},
p(a,b){A.f(this).i("bA.E").a(b)
throw A.e(A.aD("Cannot add to an unmodifiable list"))},
al(a,b){A.f(this).i("c(bA.E,bA.E)?").a(b)
throw A.e(A.aD("Cannot modify an unmodifiable list"))},
ad(a,b,c,d,e){A.f(this).i("d<bA.E>").a(d)
throw A.e(A.aD("Cannot modify an unmodifiable list"))},
aq(a,b,c,d){return this.ad(0,b,c,d,0)}}
A.dR.prototype={}
A.bd.prototype={
gk(a){return J.aq(this.a)},
a0(a,b){var s=this.a,r=J.v(s)
return r.a0(s,r.gk(s)-1-b)}}
A.fC.prototype={}
A.u.prototype={$r:"+(1,2)",$s:1}
A.fi.prototype={$r:"+after,before(1,2)",$s:2}
A.cD.prototype={$r:"+bounds,type(1,2)",$s:3}
A.fj.prototype={$r:"+box,id(1,2)",$s:4}
A.fk.prototype={$r:"+bytes,dictionary(1,2)",$s:5}
A.fl.prototype={$r:"+dictionary,jpeg(1,2)",$s:6}
A.dl.prototype={$r:"+dots,jpeg(1,2)",$s:7}
A.dW.prototype={$r:"+height,width(1,2)",$s:8}
A.fm.prototype={$r:"+isAfterGap,places(1,2)",$s:9}
A.dm.prototype={$r:"+(1,2,3)",$s:10}
A.fn.prototype={$r:"+above,number,object(1,2,3)",$s:11}
A.dn.prototype={$r:"+above,page,value(1,2,3)",$s:12}
A.dX.prototype={$r:"+bytes,filter,number(1,2,3)",$s:13}
A.fo.prototype={$r:"+dictionary,names,shapes(1,2,3)",$s:14}
A.ce.prototype={$r:"+end,start,text(1,2,3)",$s:15}
A.dY.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:16}
A.dp.prototype={$r:"+font,isDownward,scale(1,2,3)",$s:17}
A.fp.prototype={$r:"+line,picture,rect(1,2,3)",$s:18}
A.fq.prototype={$r:"+start,unicode,width(1,2,3)",$s:19}
A.fr.prototype={$r:"+end,first,pieces,start(1,2,3,4)",$s:20}
A.fs.prototype={$r:"+isRightToLeft,left,right,text(1,2,3,4)",$s:21}
A.ft.prototype={$r:"+end,ids,line,mark,start(1,2,3,4,5)",$s:22}
A.fu.prototype={
gk(a){return this.a[1]},
$r:"+file,length,pages,password,sum(1,2,3,4,5)",
$s:23}
A.dA.prototype={
dr(a,b,c){var s=A.f(this)
return A.r1(this,s.c,s.y[1],b,c)},
gJ(a){return this.gk(this)===0},
A(a){return A.pC(this)},
m(a,b,c){var s=A.f(this)
s.c.a(b)
s.y[1].a(c)
A.pw()},
ag(a,b){A.pw()},
E(a,b){A.f(this).i("A<1,2>").a(b)
A.pw()},
gaS(){return new A.cE(this.ie(),A.f(this).i("cE<Z<1,2>>"))},
ie(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaS(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga6(),o=o.gq(o),n=A.f(s),m=n.y[1],n=n.i("Z<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.Z(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
fd(a,b,c,d){var s=A.y(c,d)
this.a8(0,new A.ix(this,A.f(this).K(c).K(d).i("Z<1,2>(3,4)").a(b),s))
return s},
$iA:1}
A.ix.prototype={
$2(a,b){var s=A.f(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.f(this.a).i("~(1,2)")}}
A.ax.prototype={
gk(a){return this.b.length},
gei(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
u(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.u(b))return null
return this.b[this.a[b]]},
a8(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.gei()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga6(){return new A.dj(this.gei(),this.$ti.i("dj<1>"))},
gau(){return new A.dj(this.b,this.$ti.i("dj<2>"))}}
A.dj.prototype={
gk(a){return this.a.length},
gJ(a){return 0===this.a.length},
gq(a){var s=this.a
return new A.cb(s,s.length,this.$ti.i("cb<1>"))}}
A.cb.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iB:1}
A.bJ.prototype={
be(){var s=this,r=s.$map
if(r==null){r=new A.cX(s.$ti.i("cX<1,2>"))
A.tH(s.a,r)
s.$map=r}return r},
u(a){return this.be().u(a)},
h(a,b){return this.be().h(0,b)},
a8(a,b){this.$ti.i("~(1,2)").a(b)
this.be().a8(0,b)},
ga6(){var s=this.be()
return new A.a_(s,A.f(s).i("a_<1>"))},
gau(){var s=this.be()
return new A.aB(s,A.f(s).i("aB<2>"))},
gk(a){return this.be().a}}
A.dB.prototype={
p(a,b){A.f(this).c.a(b)
A.uX()}}
A.aS.prototype={
gk(a){return this.b},
gJ(a){return this.b===0},
gc3(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.cb(s,s.length,r.$ti.i("cb<1>"))},
C(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
dO(a){return A.aT(this,this.$ti.c)}}
A.bj.prototype={
gk(a){return this.a.length},
gJ(a){return this.a.length===0},
gc3(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.cb(s,s.length,this.$ti.i("cb<1>"))},
be(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cX(o.$ti.i("cX<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
C(a,b){return this.be().u(b)},
dO(a){return A.aT(this,this.$ti.c)}}
A.he.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.bW&&this.a.S(0,b.a)&&A.qe(this)===A.qe(b)},
gG(a){return A.hp(this.a,A.qe(this),B.y,B.y)},
A(a){var s=B.a.an([A.cg(this.$ti.c)],", ")
return this.a.A(0)+" with "+("<"+s+">")}}
A.bW.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.yF(A.nr(this.a),this.$ti)}}
A.je.prototype={
$0(){return B.c.bk(1000*this.a.now())},
$S:12}
A.f_.prototype={}
A.jB.prototype={
b0(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.eU.prototype={
A(a){return"Null check operator used on a null value"}}
A.hj.prototype={
A(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.hG.prototype={
A(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.j2.prototype={
A(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.ev.prototype={}
A.fw.prototype={
A(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$icy:1}
A.aR.prototype={
A(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.u7(r==null?"unknown":r)+"'"},
$ibU:1,
giQ(){return this},
$C:"$1",
$R:1,
$D:null}
A.fS.prototype={$C:"$0",$R:0}
A.fT.prototype={$C:"$2",$R:2}
A.hE.prototype={}
A.hD.prototype={
A(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.u7(s)+"'"}}
A.dy.prototype={
S(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dy))return!1
return this.$_target===b.$_target&&this.a===b.a},
gG(a){return(A.fM(this.a)^A.eW(this.$_target))>>>0},
A(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.hw(this.a)+"'")}}
A.hz.prototype={
A(a){return"RuntimeError: "+this.a}}
A.bk.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
ga6(){return new A.a_(this,A.f(this).i("a_<1>"))},
gau(){return new A.aB(this,A.f(this).i("aB<2>"))},
gaS(){return new A.aA(this,A.f(this).i("aA<1,2>"))},
u(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.ip(a)},
ip(a){var s=this.d
if(s==null)return!1
return this.c1(this.dX(s,a),a)>=0},
E(a,b){A.f(this).i("A<1,2>").a(b).a8(0,new A.iT(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.iq(b)},
iq(a){var s,r,q=this.d
if(q==null)return null
s=this.dX(q,a)
r=this.c1(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.f(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.dW(s==null?q.b=q.d6():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.dW(r==null?q.c=q.d6():r,b,c)}else q.is(b,c)},
is(a,b){var s,r,q,p,o=this,n=A.f(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.d6()
r=o.cB(a)
q=s[r]
if(q==null)s[r]=[o.d7(a,b)]
else{p=o.c1(q,a)
if(p>=0)q[p].b=b
else q.push(o.d7(a,b))}},
ag(a,b){var s=this
if(typeof b=="string")return s.ex(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.ex(s.c,b)
else return s.ir(b)},
ir(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cB(a)
r=n[s]
q=o.c1(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.eJ(p)
if(r.length===0)delete n[s]
return p.b},
a8(a,b){var s,r,q=this
A.f(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.a8(q))
s=s.c}},
dW(a,b,c){var s,r=A.f(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.d7(b,c)
else s.b=c},
ex(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.eJ(s)
delete a[b]
return s.b},
em(){this.r=this.r+1&1073741823},
d7(a,b){var s=this,r=A.f(s),q=new A.iW(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.em()
return q},
eJ(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.em()},
cB(a){return J.b5(a)&1073741823},
dX(a,b){return a[this.cB(b)]},
c1(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
A(a){return A.pC(this)},
d6(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ipB:1}
A.iT.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.f(this.a).i("~(1,2)")}}
A.iW.prototype={}
A.a_.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.V(s,s.r,s.e,this.$ti.i("V<1>"))},
C(a,b){return this.a.u(b)},
a8(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.e(A.a8(s))
r=r.c}}}
A.V.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a8(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iB:1}
A.aB.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aK(s,s.r,s.e,this.$ti.i("aK<1>"))},
a8(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.e(A.a8(s))
r=r.c}}}
A.aK.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a8(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iB:1}
A.aA.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.cY(s,s.r,s.e,this.$ti.i("cY<1,2>"))}}
A.cY.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a8(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.Z(s.a,s.b,r.$ti.i("Z<1,2>"))
r.c=s.c
return!0}},
$iB:1}
A.cX.prototype={
cB(a){return A.ye(a)&1073741823},
c1(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1}}
A.oe.prototype={
$1(a){return this.a(a)},
$S:87}
A.of.prototype={
$2(a,b){return this.a(a,b)},
$S:104}
A.og.prototype={
$1(a){return this.a(A.ao(a))},
$S:109}
A.a5.prototype={
A(a){return this.eH(!1)},
eH(a){var s,r,q,p,o,n=this.hd(),m=this.cf(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.rp(o):l+A.J(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
hd(){var s,r=this.$s
while($.kK.length<=r)B.a.p($.kK,null)
s=$.kK[r]
if(s==null){s=this.fU()
B.a.m($.kK,r,s)}return s},
fU(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.iP(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(j,q,r[s])}}j=A.ve(j,!1,k)
j.$flags=3
return j}}
A.b1.prototype={
cf(){return[this.a,this.b]},
S(a,b){if(b==null)return!1
return b instanceof A.b1&&this.$s===b.$s&&J.D(this.a,b.a)&&J.D(this.b,b.b)},
gG(a){return A.hp(this.$s,this.a,this.b,B.y)}}
A.aX.prototype={
cf(){return[this.a,this.b,this.c]},
S(a,b){var s=this
if(b==null)return!1
return b instanceof A.aX&&s.$s===b.$s&&J.D(s.a,b.a)&&J.D(s.b,b.b)&&J.D(s.c,b.c)},
gG(a){var s=this
return A.hp(s.$s,s.a,s.b,s.c)}}
A.cd.prototype={
cf(){return this.a},
S(a,b){if(b==null)return!1
return b instanceof A.cd&&this.$s===b.$s&&A.w2(this.a,b.a)},
gG(a){return A.hp(this.$s,A.E(this.a),B.y,B.y)}}
A.cW.prototype={
A(a){return"RegExp/"+this.a+"/"+this.b.flags},
gen(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.qX(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
fV(){var s,r=this.a
if(!B.h.C(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
dz(a){var s=this.b.exec(a)
if(s==null)return null
return new A.fd(s)},
eO(a,b){return new A.hI(this,b,0)},
ha(a,b){var s,r=this.gen()
if(r==null)r=A.fD(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.fd(s)},
$ij9:1,
$ivz:1}
A.fd.prototype={
gcN(){return this.b.index},
gcq(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$idI:1,
$ieY:1}
A.hI.prototype={
gq(a){return new A.hJ(this.a,this.b,this.c)}}
A.hJ.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.ha(l,s)
if(p!=null){m.d=p
o=p.gcq()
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
$iB:1}
A.f2.prototype={
gcq(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.e(A.jj(b,null))
return this.c},
$idI:1,
gcN(){return this.a}}
A.hX.prototype={
gq(a){return new A.hY(this.a,this.b,this.c)},
gW(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.f2(r,s)
throw A.e(A.U())}}
A.hY.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.f2(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iB:1}
A.k8.prototype={
bV(){var s=this.b
if(s===this)throw A.e(A.iU(""))
return s}}
A.ct.prototype={
gaj(a){return B.dF},
co(a,b,c){A.bD(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
eW(a){return this.co(a,0,null)},
eU(a,b,c){A.bD(a,b,c)
if(c==null)c=B.b.a1(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cn(a,b,c){A.bD(a,b,c)
if(c==null)c=B.b.a1(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
eV(a){return this.cn(a,0,null)},
cm(a,b,c){A.bD(a,b,c)
c=B.b.a1(a.byteLength-b,4)
return new Float32Array(a,b,c)},
eS(a){return this.cm(a,0,null)},
hX(a,b,c){A.bD(a,b,c)
c=B.b.a1(a.byteLength-b,8)
return new Float64Array(a,b,c)},
eT(a){return this.hX(a,0,null)},
cl(a,b,c){A.bD(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
eQ(a){return this.cl(a,0,null)},
$ia4:1,
$ict:1,
$ieb:1}
A.dJ.prototype={$idJ:1}
A.eP.prototype={
gH(a){if(((a.$flags|0)&2)!==0)return new A.i2(a.buffer)
else return a.buffer},
hq(a,b,c,d){var s=A.as(b,0,c,d,null)
throw A.e(s)},
e3(a,b,c,d){if(b>>>0!==b||b>c)this.hq(a,b,c,d)}}
A.i2.prototype={
co(a,b,c){var s=A.r3(this.a,b,c)
s.$flags=3
return s},
eW(a){return this.co(0,0,null)},
eU(a,b,c){var s=A.vl(this.a,b,c)
s.$flags=3
return s},
cn(a,b,c){var s=A.vm(this.a,b,c)
s.$flags=3
return s},
eV(a){return this.cn(0,0,null)},
cm(a,b,c){var s=A.vj(this.a,b,c)
s.$flags=3
return s},
eS(a){return this.cm(0,0,null)},
eT(a){var s=A.vk(this.a,0,null)
s.$flags=3
return s},
cl(a,b,c){var s=A.vh(this.a,b,c)
s.$flags=3
return s},
eQ(a){return this.cl(0,0,null)},
$ieb:1}
A.eJ.prototype={
gaj(a){return B.dG},
$ia4:1,
$ipu:1}
A.aL.prototype={
gk(a){return a.length},
eA(a,b,c,d,e){var s,r,q=a.length
this.e3(a,b,q,"start")
this.e3(a,c,q,"end")
if(b>c)throw A.e(A.as(b,0,c,null,null))
s=c-b
if(e<0)throw A.e(A.aQ(e,null))
r=d.length
if(r-e<s)throw A.e(A.N("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaJ:1,
$iba:1}
A.cu.prototype={
h(a,b){A.cf(b,a,a.length)
return a[b]},
m(a,b,c){A.a6(c)
a.$flags&2&&A.i(a)
A.cf(b,a,a.length)
a[b]=c},
ad(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.i(a,5)
if(t.dQ.b(d)){this.eA(a,b,c,d,e)
return}this.dU(a,b,c,d,e)},
aq(a,b,c,d){return this.ad(a,b,c,d,0)},
$iG:1,
$id:1,
$im:1}
A.bb.prototype={
m(a,b,c){A.l(c)
a.$flags&2&&A.i(a)
A.cf(b,a,a.length)
a[b]=c},
ad(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.i(a,5)
if(t.aj.b(d)){this.eA(a,b,c,d,e)
return}this.dU(a,b,c,d,e)},
aq(a,b,c,d){return this.ad(a,b,c,d,0)},
$iG:1,
$id:1,
$im:1}
A.eK.prototype={
gaj(a){return B.dH},
ah(a,b,c){return new Float32Array(a.subarray(b,A.bM(b,c,a.length)))},
$ia4:1,
$iiC:1}
A.eL.prototype={
gaj(a){return B.dI},
ah(a,b,c){return new Float64Array(a.subarray(b,A.bM(b,c,a.length)))},
$ia4:1,
$iiD:1}
A.eM.prototype={
gaj(a){return B.dJ},
h(a,b){A.cf(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int16Array(a.subarray(b,A.bM(b,c,a.length)))},
$ia4:1,
$iiL:1}
A.eN.prototype={
gaj(a){return B.dK},
h(a,b){A.cf(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int32Array(a.subarray(b,A.bM(b,c,a.length)))},
$ia4:1,
$iiM:1}
A.eO.prototype={
gaj(a){return B.dL},
h(a,b){A.cf(b,a,a.length)
return a[b]},
ah(a,b,c){return new Int8Array(a.subarray(b,A.bM(b,c,a.length)))},
$ia4:1,
$iiN:1}
A.eQ.prototype={
gaj(a){return B.dN},
h(a,b){A.cf(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint16Array(a.subarray(b,A.bM(b,c,a.length)))},
$ia4:1,
$ijD:1}
A.eR.prototype={
gaj(a){return B.dO},
h(a,b){A.cf(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint32Array(a.subarray(b,A.bM(b,c,a.length)))},
$ia4:1,
$idQ:1}
A.eS.prototype={
gaj(a){return B.dP},
gk(a){return a.length},
h(a,b){A.cf(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.bM(b,c,a.length)))},
$ia4:1,
$ijE:1}
A.d_.prototype={
gaj(a){return B.dQ},
gk(a){return a.length},
h(a,b){A.cf(b,a,a.length)
return a[b]},
ah(a,b,c){return new Uint8Array(a.subarray(b,A.bM(b,c,a.length)))},
cO(a,b){return this.ah(a,b,null)},
$ia4:1,
$id_:1,
$iR:1}
A.fe.prototype={}
A.ff.prototype={}
A.fg.prototype={}
A.fh.prototype={}
A.bz.prototype={
i(a){return A.fA(v.typeUniverse,this,a)},
K(a){return A.rP(v.typeUniverse,this,a)}}
A.hO.prototype={}
A.i_.prototype={
A(a){return A.aY(this.a,null)}}
A.hN.prototype={
A(a){return this.a}}
A.dZ.prototype={$ic8:1}
A.k4.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:37}
A.k3.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:113}
A.k5.prototype={
$0(){this.a.$0()},
$S:42}
A.k6.prototype={
$0(){this.a.$0()},
$S:42}
A.kO.prototype={
fH(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.e3(new A.kP(this,b),0),a)
else throw A.e(A.aD("`setTimeout()` not found."))},
i_(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.e(A.aD("Canceling a timer."))}}
A.kP.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:4}
A.hK.prototype={
ds(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.e0(a)
else{s=r.a
if(q.i("cR<1>").b(a))s.e2(a)
else s.e6(a)}},
dt(a,b){var s
if(b==null)b=A.ip(a)
s=this.a
if(this.b)s.cW(new A.bh(a,b))
else s.cT(new A.bh(a,b))}}
A.lm.prototype={
$1(a){return this.a.$2(0,a)},
$S:21}
A.ln.prototype={
$2(a,b){this.a.$2(1,new A.ev(a,t.l.a(b)))},
$S:107}
A.nl.prototype={
$2(a,b){this.a(A.l(a),b)},
$S:142}
A.dq.prototype={
gn(){var s=this.b
return s==null?this.$ti.c.a(s):s},
hD(a,b){var s,r,q
a=A.l(a)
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
o.d=null}q=o.hD(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.rJ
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
o.a=A.rJ
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.N("sync*"))}return!1},
eM(a){var s,r,q=this
if(a instanceof A.cE){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.p(r,q.a)
q.a=s
return 2}else{q.d=J.w(a)
return 2}},
$iB:1}
A.cE.prototype={
gq(a){return new A.dq(this.a(),this.$ti.i("dq<1>"))}}
A.bh.prototype={
A(a){return A.J(this.a)},
$iad:1,
gbN(){return this.b}}
A.hM.prototype={
dt(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.N("Future already completed"))
s.cT(A.x2(a,b))},
f2(a){return this.dt(a,null)}}
A.f6.prototype={
ds(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.N("Future already completed"))
s.e0(r.i("1/").a(a))}}
A.dh.prototype={
iz(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.dj(s,t.iW.a(this.d),a.a,t.y,t.K)},
il(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.hE(l,q,m,a.b,o,n,t.l)
else p=l.dj(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.aI(s))){if((r.c&1)!==0)throw A.e(A.aQ("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aQ("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.aE.prototype={
fg(a,b,c){var s,r,q,p=this.$ti
p.K(c).i("1/(2)").a(a)
s=$.ai
if(s===B.E){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.e(A.cO(b,"onError",u.c))}else{r=p.c
a=s.ew(s,c.i("@<0/>").K(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.xG(b,s)}q=new A.aE(s,c.i("aE<0>"))
r=b==null?1:3
this.cS(new A.dh(q,r,a,b,p.i("@<1>").K(c).i("dh<1,2>")))
return q},
eG(a,b,c){var s,r=this.$ti
r.K(c).i("1/(2)").a(a)
s=new A.aE($.ai,c.i("aE<0>"))
this.cS(new A.dh(s,19,a,b,r.i("@<1>").K(c).i("dh<1,2>")))
return s},
hJ(a){this.a=this.a&1|16
this.c=a},
cc(a){this.a=a.a&30|this.a&1
this.c=a.c},
cS(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.m.a(r.c)
if((s.a&24)===0){s.cS(a)
return}r.cc(s)}q=r.b
q.bW(q,new A.kc(r,a))}},
er(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.m.a(m.c)
if((n.a&24)===0){n.er(a)
return}m.cc(n)}l.a=m.cj(a)
s=m.b
s.bW(s,new A.kg(l,m))}},
ci(){var s=t.F.a(this.c)
this.c=null
return this.cj(s)},
cj(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
e6(a){var s,r=this
r.$ti.c.a(a)
s=r.ci()
r.a=8
r.c=a
A.dT(r,s)},
fT(a){var s=this.ci()
this.cc(a)
A.dT(this,s)},
cW(a){var s=this.ci()
this.hJ(a)
A.dT(this,s)},
e0(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("cR<1>").b(a)){this.e2(a)
return}this.fK(a)},
fK(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bW(s,new A.ke(r,a))},
e2(a){A.pK(this.$ti.i("cR<1>").a(a),this,!1)
return},
cT(a){var s
this.a^=2
s=this.b
s.bW(s,new A.kd(this,a))},
$icR:1}
A.kc.prototype={
$0(){A.dT(this.a,this.b)},
$S:4}
A.kg.prototype={
$0(){A.dT(this.b,this.a.a)},
$S:4}
A.kf.prototype={
$0(){A.pK(this.a.a,this.b,!0)},
$S:4}
A.ke.prototype={
$0(){this.a.e6(this.b)},
$S:4}
A.kd.prototype={
$0(){this.a.cW(this.b)},
$S:4}
A.kj.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dk(p,t.mY.a(q.d),t.z)}catch(o){s=A.aI(o)
r=A.dt(o)
if(k.c&&t.w.a(k.b.a.c).a===s){q=k.a
q.c=t.w.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.ip(q)
n=k.a
n.c=new A.bh(q,p)
q=n}q.b=!0
return}if(j instanceof A.aE&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.w.a(j.c)
q.b=!0}return}if(j instanceof A.aE){m=k.b.a
l=new A.aE(m.b,m.$ti)
j.fg(new A.kk(l,m),new A.kl(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:4}
A.kk.prototype={
$1(a){this.a.fT(this.b)},
$S:37}
A.kl.prototype={
$2(a,b){A.fD(a)
t.l.a(b)
this.a.cW(new A.bh(a,b))},
$S:74}
A.ki.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.dj(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.aI(k)
r=A.dt(k)
q=s
p=r
if(p==null)p=A.ip(q)
o=this.a
o.c=new A.bh(q,p)
o.b=!0}},
$S:4}
A.kh.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.w.a(l.a.a.c)
p=l.b
if(p.a.iz(s)&&p.a.e!=null){p.c=p.a.il(s)
p.b=!1}}catch(o){r=A.aI(o)
q=A.dt(o)
p=t.w.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.ip(p)
m=l.b
m.c=new A.bh(p,n)
p=m}p.b=!0}},
$S:4}
A.hL.prototype={}
A.hW.prototype={}
A.jO.prototype={
iI(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.dk(o,a,t.o)
return q}catch(p){s=A.aI(p)
r=A.dt(p)
o.d3(o,s,r)}},
eZ(a,b){return new A.jQ(this,this.ev(this,b.i("0()").a(a),b),b)},
hY(a){return new A.jP(this,this.ev(this,t.M.a(a),t.o))},
h(a,b){var s,r
while(!1){s=null.giX(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
d3(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.xK(b,c)
return}r=s.gdR()
q=r.giU()
p=$.ai
try{$.ai=q
s.ik(r,r.gda(),a,b,c)
$.ai=p}catch(m){o=A.aI(m)
n=A.dt(m)
$.ai=p
l=b===o?c:n
q.d3(r,o,l)}},
dk(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.ai
if(r===a)return b.$0()
s=r
$.ai=a
try{r=b.$0()
return r}finally{$.ai=s}q=null.gdR()
return null.iV(q,q.gda(),a,b)},
dj(a,b,c,d,e){var s,r,q
d.i("@<0>").K(e).i("1(2)").a(b)
e.a(c)
r=$.ai
if(r===a)return b.$1(c)
s=r
$.ai=a
try{r=b.$1(c)
return r}finally{$.ai=s}q=null.gdR()
return null.ik(q,q.gda(),a,b,c)},
hE(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").K(f).K(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.ai
if(r===a)return b.$2(c,d)
s=r
$.ai=a
try{r=b.$2(c,d)
return r}finally{$.ai=s}q=null.gdR()
return null.iW(q,q.gda(),a,b,c,d)},
ev(a,b,c){c.i("0()").a(b)
return b},
ew(a,b,c,d){c.i("@<0>").K(d).i("1(2)").a(b)
return b},
eu(a,b,c,d,e){c.i("@<0>").K(d).K(e).i("1(2,3)").a(b)
return b},
h8(a,b,c){return null},
bW(a,b){A.xL(a,t.M.a(b))
return},
ea(a,b,c){t.M.a(c)
return A.rx(b,B.E!==a?a.eZ(c,t.o):c)}}
A.jQ.prototype={
$0(){var s=this.a
return s.dk(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.jP.prototype={
$0(){return this.a.iI(this.b)},
$S:4}
A.mT.prototype={
$0(){A.v2(this.a,this.b)},
$S:4}
A.dU.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
ga6(){return new A.di(this,this.$ti.i("di<1>"))},
gau(){var s=this.$ti
return A.j0(new A.di(this,s.i("di<1>")),new A.kr(this),s.c,s.y[1])},
u(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.fX(a)},
fX(a){var s=this.d
if(s==null)return!1
return this.bc(this.ee(s,a),a)>=0},
E(a,b){this.$ti.i("A<1,2>").a(b).a8(0,new A.kq(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.pL(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.pL(q,b)
return r}else return this.hh(b)},
hh(a){var s,r,q=this.d
if(q==null)return null
s=this.ee(q,a)
r=this.bc(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.e_(s==null?m.b=A.pM():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.e_(r==null?m.c=A.pM():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.pM()
p=A.fM(b)&1073741823
o=q[p]
if(o==null){A.pN(q,p,[b,c]);++m.a
m.e=null}else{n=m.bc(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
ag(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.bQ(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.bQ(s.c,b)
else return s.di(b)},
di(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=A.fM(a)&1073741823
r=n[s]
q=o.bc(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
a8(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.e8()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.a8(m))}},
e8(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.eI(i.a,null,!1,t.z)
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
e_(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.pN(a,b,c)},
bQ(a,b){var s
if(a!=null&&a[b]!=null){s=this.$ti.y[1].a(A.pL(a,b))
delete a[b];--this.a
this.e=null
return s}else return null},
ee(a,b){return a[A.fM(b)&1073741823]}}
A.kr.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.kq.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.dV.prototype={
bc(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.di.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.fa(s,s.e8(),this.$ti.i("fa<1>"))},
C(a,b){return this.a.u(b)}}
A.fa.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.a8(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iB:1}
A.bq.prototype={
eo(){return new A.bq(A.f(this).i("bq<1>"))},
gq(a){var s=this,r=new A.cc(s,s.r,A.f(s).i("cc<1>"))
r.c=s.e
return r},
gk(a){return this.a},
gJ(a){return this.a===0},
gc3(a){return this.a!==0},
C(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.U.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.U.a(r[b])!=null}else return this.fW(b)},
fW(a){var s=this.d
if(s==null)return!1
return this.bc(s[this.cX(a)],a)>=0},
gW(a){var s=this.e
if(s==null)throw A.e(A.N("No elements"))
return A.f(this).c.a(s.a)},
gR(a){var s=this.f
if(s==null)throw A.e(A.N("No elements"))
return A.f(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.f(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.dZ(s==null?q.b=A.pP():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.dZ(r==null?q.c=A.pP():r,b)}else return q.fI(b)},
fI(a){var s,r,q,p=this
A.f(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.pP()
r=p.cX(a)
q=s[r]
if(q==null)s[r]=[p.cV(a)]
else{if(p.bc(q,a)>=0)return!1
q.push(p.cV(a))}return!0},
ag(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.bQ(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.bQ(s.c,b)
else return s.di(b)},
di(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.cX(a)
r=n[s]
q=o.bc(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.e5(p)
return!0},
dZ(a,b){A.f(this).c.a(b)
if(t.U.a(a[b])!=null)return!1
a[b]=this.cV(b)
return!0},
bQ(a,b){var s
if(a==null)return!1
s=t.U.a(a[b])
if(s==null)return!1
this.e5(s)
delete a[b]
return!0},
e4(){this.r=this.r+1&1073741823},
cV(a){var s,r=this,q=new A.hP(A.f(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.e4()
return q},
e5(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.e4()},
cX(a){return J.b5(a)&1073741823},
bc(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
$iqZ:1}
A.hP.prototype={}
A.cc.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.a8(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iB:1}
A.C.prototype={
gq(a){return new A.aU(a,this.gk(a),A.ac(a).i("aU<C.E>"))},
a0(a,b){return this.h(a,b)},
gJ(a){return this.gk(a)===0},
gW(a){if(this.gk(a)===0)throw A.e(A.U())
return this.h(a,0)},
gR(a){if(this.gk(a)===0)throw A.e(A.U())
return this.h(a,this.gk(a)-1)},
C(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.D(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.e(A.a8(a))}return!1},
Z(a,b){var s,r
A.ac(a).i("p(C.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.e(A.a8(a))}return!1},
an(a,b){var s
if(this.gk(a)===0)return""
s=A.pI("",a,b)
return s.charCodeAt(0)==0?s:s},
by(a,b){var s=A.ac(a)
return new A.a1(a,s.i("p(C.E)").a(b),s.i("a1<C.E>"))},
aT(a,b,c){var s=A.ac(a)
return new A.a9(a,s.K(c).i("1(C.E)").a(b),s.i("@<C.E>").K(c).i("a9<1,2>"))},
cr(a,b,c){var s=A.ac(a)
return new A.bR(a,s.K(c).i("d<1>(C.E)").a(b),s.i("@<C.E>").K(c).i("bR<1,2>"))},
ac(a,b){var s,r,q,p=this
A.ac(a).i("C.E(C.E,C.E)").a(b)
s=p.gk(a)
if(s===0)throw A.e(A.U())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gk(a))throw A.e(A.a8(a))}return r},
az(a,b){return A.bo(a,b,null,A.ac(a).i("C.E"))},
cG(a,b){return A.bo(a,0,A.i6(b,"count",t.S),A.ac(a).i("C.E"))},
b1(a,b){var s,r,q,p,o=this
if(o.gJ(a)){s=J.iQ(0,A.ac(a).i("C.E"))
return s}r=o.h(a,0)
q=A.eI(o.gk(a),r,!0,A.ac(a).i("C.E"))
for(p=1;p<o.gk(a);++p)B.a.m(q,p,o.h(a,p))
return q},
bw(a){return this.b1(a,!0)},
p(a,b){var s
A.ac(a).i("C.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.m(a,s,b)},
cp(a,b){return new A.bN(a,A.ac(a).i("@<C.E>").K(b).i("bN<1,2>"))},
al(a,b){var s,r=A.ac(a)
r.i("c(C.E,C.E)?").a(b)
s=b==null?A.yc():b
A.hC(a,0,this.gk(a)-1,s,r.i("C.E"))},
ah(a,b,c){var s,r=this.gk(a)
if(c==null)c=r
A.bm(b,c,r)
s=A.q(this.c8(a,b,c),A.ac(a).i("C.E"))
return s},
c8(a,b,c){A.bm(b,c,this.gk(a))
return A.bo(a,b,c,A.ac(a).i("C.E"))},
aG(a,b,c,d){var s,r,q=A.ac(a)
q.i("C.E?").a(d)
s=d==null?q.i("C.E").a(d):d
A.bm(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
ad(a,b,c,d,e){var s,r,q,p,o
A.ac(a).i("d<C.E>").a(d)
A.bm(b,c,this.gk(a))
s=c-b
if(s===0)return
A.aC(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dw(d,e).b1(0,!1)
r=0}p=J.v(q)
if(r+s>p.gk(q))throw A.e(A.qS())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
aq(a,b,c,d){return this.ad(a,b,c,d,0)},
dB(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.D(this.h(a,s),b))return s
return-1},
bH(a,b){return this.dB(a,b,0)},
bn(a,b,c){var s,r
A.ac(a).i("d<C.E>").a(c)
if(t.j.b(c))this.aq(a,b,b+c.length,c)
else for(s=J.w(c);s.l();b=r){r=b+1
this.m(a,b,s.gn())}},
gff(a){return new A.bd(a,A.ac(a).i("bd<C.E>"))},
A(a){return A.py(a,"[","]")},
$iG:1,
$id:1,
$im:1}
A.O.prototype={
dr(a,b,c){var s=A.f(this)
return A.r1(this,s.i("O.K"),s.i("O.V"),b,c)},
a8(a,b){var s,r,q,p=A.f(this)
p.i("~(O.K,O.V)").a(b)
for(s=this.ga6(),s=s.gq(s),p=p.i("O.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
E(a,b){A.f(this).i("A<O.K,O.V>").a(b).a8(0,new A.iY(this))},
fj(a,b,c){var s,r=this,q=A.f(r)
q.i("O.K").a(a)
q.i("O.V(O.V)").a(b)
q.i("O.V()?").a(c)
if(r.u(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("O.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.e(A.cO(a,"key","Key not in map."))},
gaS(){var s=this.ga6(),r=A.f(this).i("Z<O.K,O.V>"),q=A.f(s)
return A.j0(s,q.K(r).i("1(d.E)").a(new A.iZ(this)),q.i("d.E"),r)},
fd(a,b,c,d){var s,r,q,p,o,n=A.f(this)
n.K(c).K(d).i("Z<1,2>(O.K,O.V)").a(b)
s=A.y(c,d)
for(r=this.ga6(),r=r.gq(r),n=n.i("O.V");r.l();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
dN(a,b){var s,r,q,p,o,n=this,m=A.f(n)
m.i("p(O.K,O.V)").a(b)
s=A.b([],m.i("z<O.K>"))
for(r=n.ga6(),r=r.gq(r),m=m.i("O.V");r.l();){q=r.gn()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.p(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.I)(s),++o)n.ag(0,s[o])},
u(a){return this.ga6().C(0,a)},
gk(a){var s=this.ga6()
return s.gk(s)},
gJ(a){var s=this.ga6()
return s.gJ(s)},
gau(){return new A.fb(this,A.f(this).i("fb<O.K,O.V>"))},
A(a){return A.pC(this)},
$iA:1}
A.iY.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.i("O.K").a(a),r.i("O.V").a(b))},
$S(){return A.f(this.a).i("~(O.K,O.V)")}}
A.iZ.prototype={
$1(a){var s=this.a,r=A.f(s)
r.i("O.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("O.V").a(s)
return new A.Z(a,s,r.i("Z<O.K,O.V>"))},
$S(){return A.f(this.a).i("Z<O.K,O.V>(O.K)")}}
A.j_.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.J(a)
r.a=(r.a+=s)+": "
s=A.J(b)
r.a+=s},
$S:33}
A.fb.prototype={
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gW(a){var s=this.a,r=s.ga6()
r=s.h(0,r.gW(r))
return r==null?this.$ti.y[1].a(r):r},
gR(a){var s=this.a,r=s.ga6()
r=s.h(0,r.gR(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.ga6()
return new A.fc(r.gq(r),s,this.$ti.i("fc<1,2>"))}}
A.fc.prototype={
l(){var s=this,r=s.a
if(r.l()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iB:1}
A.c2.prototype={
gJ(a){return this.gk(this)===0},
gc3(a){return this.gk(this)!==0},
E(a,b){var s
for(s=J.w(A.f(this).i("d<1>").a(b));s.l();)this.p(0,s.gn())},
i3(a){var s
for(s=J.w(a);s.l();)if(!this.C(0,s.gn()))return!1
return!0},
bj(a){var s,r,q=this.dO(0)
for(s=this.gq(this);s.l();){r=s.gn()
if(a.C(0,r))q.ag(0,r)}return q},
aT(a,b,c){var s=A.f(this)
return new A.bP(this,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("bP<1,2>"))},
A(a){return A.py(this,"{","}")},
by(a,b){var s=A.f(this)
return new A.a1(this,s.i("p(1)").a(b),s.i("a1<1>"))},
ac(a,b){var s,r
A.f(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.l())throw A.e(A.U())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
ab(a,b){var s
A.f(this).i("p(1)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
Z(a,b){var s
A.f(this).i("p(1)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
az(a,b){return A.rw(this,b,A.f(this).c)},
gW(a){var s=this.gq(this)
if(!s.l())throw A.e(A.U())
return s.gn()},
gR(a){var s,r=this.gq(this)
if(!r.l())throw A.e(A.U())
do s=r.gn()
while(r.l())
return s},
a0(a,b){var s,r
A.aC(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.hb(b,b-r,this,null,"index"))},
$iG:1,
$id:1,
$iaW:1}
A.fv.prototype={
bj(a){var s,r,q,p=this,o=p.eo()
for(s=A.aF(p,p.r,A.f(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.C(0,q))o.p(0,q)}return o},
dO(a){var s=this.eo()
s.E(0,this)
return s}}
A.i1.prototype={
a7(a){var s,r,q=a.length,p=A.bm(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.cO(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.i0.prototype={
a7(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bm(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.iE("Invalid value in input: "+p,null,null))
return this.fZ(a,0,r)}}return A.c4(a,0,r)},
fZ(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.dP((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.fR.prototype={$ibK:1}
A.ee.prototype={}
A.av.prototype={
bO(a){A.f(this).i("bK<av.T>").a(a)
throw A.e(A.aD("This converter does not support chunked conversions: "+this.A(0)))}}
A.fY.prototype={}
A.iG.prototype={
A(a){return"element"}}
A.h2.prototype={
fY(a,b,c){var s,r,q,p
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
case"/":break}if(p!=null){if(q==null)q=new A.bn("")
if(r>b)q.a+=B.h.bp(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.h.bp(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.hk.prototype={
a5(a){var s
t.L.a(a)
s=B.bX.a7(a)
return s}}
A.hm.prototype={}
A.hl.prototype={}
A.hH.prototype={
a7(a){var s,r,q,p=a.length,o=A.bm(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.kR(s)
if(r.he(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.dn()}return B.e.ah(s,0,r.b)}}
A.kR.prototype={
dn(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
hT(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.dn()
return!1}},
he(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.hT(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.dn()}else if(n<=2047){m=k.b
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
A.fX.prototype={
$0(){var s=this
return A.r(A.aQ("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:34}
A.b7.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.b7&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gG(a){return A.hp(this.a,this.b,B.y,B.y)},
ai(a,b){var s
t.cs.a(b)
s=B.b.ai(this.a,b.a)
if(s!==0)return s
return B.b.ai(this.b,b.b)},
iN(){var s=this
if(s.c)return s
return new A.b7(s.a,s.b,!0)},
A(a){var s=this,r=A.qM(A.hv(s)),q=A.bO(A.rn(s)),p=A.bO(A.rj(s)),o=A.bO(A.rk(s)),n=A.bO(A.rm(s)),m=A.bO(A.ro(s)),l=A.iy(A.rl(s)),k=s.b,j=k===0?"":A.iy(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
iM(){var s=this,r=A.hv(s)>=-9999&&A.hv(s)<=9999?A.qM(A.hv(s)):A.v_(A.hv(s)),q=A.bO(A.rn(s)),p=A.bO(A.rj(s)),o=A.bO(A.rk(s)),n=A.bO(A.rm(s)),m=A.bO(A.ro(s)),l=A.iy(A.rl(s)),k=s.b,j=k===0?"":A.iy(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ib6:1}
A.cl.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.cl&&this.a===b.a},
gG(a){return B.b.gG(this.a)},
ai(a,b){return B.b.ai(this.a,t.jS.a(b).a)},
A(a){var s,r,q,p,o,n=this.a,m=B.b.a1(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.b.a1(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.b.a1(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.h.bI(B.b.A(n%1e6),6,"0")},
$ib6:1}
A.ka.prototype={
A(a){return this.b4()}}
A.ad.prototype={
gbN(){return A.vs(this)}}
A.fP.prototype={
A(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.iB(s)
return"Assertion failed"}}
A.c8.prototype={}
A.bv.prototype={
gd_(){return"Invalid argument"+(!this.a?"(s)":"")},
gcZ(){return""},
A(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.J(p),n=s.gd_()+q+o
if(!s.a)return n
return n+s.gcZ()+": "+A.iB(s.gdD())},
gdD(){return this.b}}
A.c1.prototype={
gdD(){return A.i3(this.b)},
gd_(){return"RangeError"},
gcZ(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.J(q):""
else if(q==null)s=": Not greater than or equal to "+A.J(r)
else if(q>r)s=": Not in inclusive range "+A.J(r)+".."+A.J(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.J(r)
return s}}
A.ha.prototype={
gdD(){return A.l(this.b)},
gd_(){return"RangeError"},
gcZ(){if(A.l(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ic1:1,
gk(a){return this.f}}
A.f4.prototype={
A(a){return"Unsupported operation: "+this.a}}
A.hF.prototype={
A(a){return"UnimplementedError: "+this.a}}
A.de.prototype={
A(a){return"Bad state: "+this.a}}
A.fV.prototype={
A(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.iB(s)+"."}}
A.hq.prototype={
A(a){return"Out of Memory"},
gbN(){return null},
$iad:1}
A.f1.prototype={
A(a){return"Stack Overflow"},
gbN(){return null},
$iad:1}
A.kb.prototype={
A(a){return"Exception: "+this.a}}
A.bT.prototype={
A(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.h.bp(e,0,75)+"..."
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
k=""}return g+l+B.h.bp(e,i,j)+k+"\n"+B.h.aa(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.J(f)+")"):g}}
A.d.prototype={
cp(a,b){return A.dz(this,A.f(this).i("d.E"),b)},
aT(a,b,c){var s=A.f(this)
return A.j0(this,s.K(c).i("1(d.E)").a(b),s.i("d.E"),c)},
by(a,b){var s=A.f(this)
return new A.a1(this,s.i("p(d.E)").a(b),s.i("a1<d.E>"))},
cr(a,b,c){var s=A.f(this)
return new A.bR(this,s.K(c).i("d<1>(d.E)").a(b),s.i("@<d.E>").K(c).i("bR<1,2>"))},
C(a,b){var s
for(s=this.gq(this);s.l();)if(J.D(s.gn(),b))return!0
return!1},
ac(a,b){var s,r
A.f(this).i("d.E(d.E,d.E)").a(b)
s=this.gq(this)
if(!s.l())throw A.e(A.U())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
dA(a,b,c,d){var s,r
d.a(b)
A.f(this).K(d).i("1(1,d.E)").a(c)
for(s=this.gq(this),r=b;s.l();)r=c.$2(r,s.gn())
return r},
ab(a,b){var s
A.f(this).i("p(d.E)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
an(a,b){var s,r,q=this.gq(this)
if(!q.l())return""
s=J.ci(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.ci(q.gn())
while(q.l())}else{r=s
do r=r+b+J.ci(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
Z(a,b){var s
A.f(this).i("p(d.E)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
b1(a,b){var s=A.f(this).i("d.E")
if(b)s=A.q(this,s)
else{s=A.q(this,s)
s.$flags=1
s=s}return s},
bw(a){return this.b1(0,!0)},
gk(a){var s,r=this.gq(this)
for(s=0;r.l();)++s
return s},
gJ(a){return!this.gq(this).l()},
az(a,b){return A.rw(this,b,A.f(this).i("d.E"))},
gW(a){var s=this.gq(this)
if(!s.l())throw A.e(A.U())
return s.gn()},
gR(a){var s,r=this.gq(this)
if(!r.l())throw A.e(A.U())
do s=r.gn()
while(r.l())
return s},
ig(a,b,c){var s,r=A.f(this)
r.i("p(d.E)").a(b)
r.i("d.E()?").a(c)
for(r=this.gq(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
a0(a,b){var s,r
A.aC(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.hb(b,b-r,this,null,"index"))},
A(a){return A.v6(this,"(",")")}}
A.f9.prototype={
a0(a,b){var s=this.a
if(0>b||b>=s)A.r(A.hb(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.Z.prototype={
A(a){return"MapEntry("+A.J(this.a)+": "+A.J(this.b)+")"}}
A.aw.prototype={
gG(a){return A.o.prototype.gG.call(this,0)},
A(a){return"null"}}
A.o.prototype={$io:1,
S(a,b){return this===b},
gG(a){return A.eW(this)},
A(a){return"Instance of '"+A.hw(this)+"'"},
gaj(a){return A.yx(this)},
toString(){return this.A(this)}}
A.hZ.prototype={
A(a){return""},
$icy:1}
A.jp.prototype={
gia(){var s,r=this.b
if(r==null)r=$.pG.$0()
s=r-this.a
if($.qo()===1e6)return s
return s*1000}}
A.cx.prototype={
gq(a){return new A.eZ(this.a)},
gR(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.e(A.N("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.rX(q,r)}return r}}
A.eZ.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.rX(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iB:1}
A.bn.prototype={
gk(a){return this.a.length},
A(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.j1.prototype={
A(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.ov.prototype={
$1(a){var s,r,q,p
if(A.tk(a))return a
s=this.a
if(s.u(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga6(),s=s.gq(s);s.l();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.m(0,a,p)
B.a.E(p,J.ii(a,this,t.z))
return p}else return a},
$S:13}
A.oJ.prototype={
$1(a){return this.a.ds(this.b.i("0/?").a(a))},
$S:21}
A.oK.prototype={
$1(a){if(a==null)return this.a.f2(new A.j1(a===undefined))
return this.a.f2(a)},
$S:21}
A.nA.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.tj(a))return a
s=this.a
a.toString
if(s.u(a))return s.h(0,a)
if(a instanceof Date)return new A.b7(A.qN(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.e(A.aQ("structured clone of RegExp",null))
if(a instanceof Promise)return A.u1(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.y(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.aa(o),q=s.gq(o);q.l();)n.push(A.tC(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.l(a.length)
for(s=J.v(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:13}
A.ku.prototype={
fF(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.e(A.aD("No source of cryptographically secure random numbers available."))},
iB(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.e(A.vx("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.i(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.l(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bu(B.cw.gH(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.fZ.prototype={}
A.iH.prototype={
fC(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.e(B.bP)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.e(B.bR)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.e(B.bQ)
j=B.b.a_(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.jL.prototype={}
A.l8.prototype={
i5(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.Q
try{s=A.yz("zlib",!1,r,new A.l9(this,a,b,!1,!1))
return s}finally{a.sdq(q)}},
h1(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=a.c,h=a.d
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
if(B.b.a9(o*256+n,31)!==0)return!1
if((n>>>5&1)!==0){if(p-i<4)return!1
i=a.dM()
r=this.a
A.r(A.io("zlib stream needs a preset dictionary"))
if(A.tJ(r,1)!==i)A.r(A.io("zlib stream needs another preset dictionary"))}m=b instanceof A.cw&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cw(new Uint8Array(i),B.D)}l=new A.iJ(a,i,!0)
l.hI(r)
l.hl()
k=l.c.bJ()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.dM()
break A}if(!l.f){b.b2(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.b2(k)
return!1}a.dM()
s=k
break A}if(s!=null)b.b2(s)
return!0}}
A.l9.prototype={
$0(){var s=this
return s.a.h1(s.b,s.c,s.d,s.e)},
$S:61}
A.jN.prototype={}
A.la.prototype={
ic(a,b,c,d,e){var s=b.a
b.a=B.Q
try{this.hU(a,b,c,e)}finally{b.sdq(s)}},
hU(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.D(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.b.a9(q+o,31)!==0;)++p
b.D(o)
n=a.c
m=A.ys(a)
a.c=n
o=d==null?15:d
l=a.gk(0)
A.v0(a,this.a,l,6,b,o)
b.b3(m)}}
A.dS.prototype={
b4(){return"_DeflateFlushMode."+this.b}}
A.iz.prototype={
hn(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.e(A.aQ("Invalid Deflate parameters",null))
r=m.hi(a)
if(r==null)return!1
$.ck.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(c!=null&&c>=0){s=c+262
q=9
for(;;){if(!(q<d&&B.b.bt(1,q)<=s))break;++q}s=c+2
p=10
for(;;){if(!(p<14&&B.b.bt(1,p)<s))break;++p}o=p
d=q}else o=14
m.as=d
s=m.Q=B.b.bt(1,d)
m.at=s-1
m.db=15
m.cy=32768
m.dx=32767
m.dy=5
m.ax=new Uint8Array(s*2)
m.ch=new Uint16Array(s)
m.CW=new Uint16Array(32768)
s=m.y1=B.b.bt(1,o)
n=s*4
m.f=new Uint8Array(n)
m.r=n
m.cs=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.uv()
s=m.R8
s.a=m.p2
s.c=$.uu()
s=m.RG
s.a=m.p3
s.c=$.ut()
m.aF=m.aE=0
m.c_=8
m.eg()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
h3(a){var s,r,q,p,o=this,n=o.x
n===$&&A.h()
if(n!==0)o.d1()
n=o.a
s=n.c
n=n.d
n===$&&A.h()
r=!0
if(s>=n){n=o.k2
n===$&&A.h()
if(n===0)n=a!==B.ab&&o.c!==666
else n=r}else n=r
if(n){switch($.ck.bV().e){case 0:q=o.h6(a)
break
case 1:q=o.h4(a)
break
case 2:q=o.h5(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.e7){o.ae(2,3)
n=$.pl()
o.bB(256,n)
o.eY()
s=o.c_
s===$&&A.h()
r=o.aF
r===$&&A.h()
if(1+s+10-r<9){o.ae(2,3)
o.bB(256,n)
o.eY()}o.c_=7}else{o.eI(0,0,!1)
if(a===B.e8){n=o.cy
n===$&&A.h()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.h()
s.$flags&2&&A.i(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.d1()}}if(a!==B.a2)return 0
return 1},
eg(){var s=this,r=s.p1
r===$&&A.h()
B.q.aG(r,0,572,0)
r=s.p2
r===$&&A.h()
B.q.aG(r,0,60,0)
r=s.p3
r===$&&A.h()
B.q.aG(r,0,38,0)
r=s.p1
r.$flags&2&&A.i(r)
r[512]=1
s.y2=s.ct=s.aZ=s.bG=0},
df(a,b){var s,r,q,p,o,n,m=this.ry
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
o=A.qO(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.qO(a,s,m[r],p))break
o=m[r]
q&2&&A.i(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.i(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
ey(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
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
fL(){var s,r,q=this,p=q.p1
p===$&&A.h()
s=q.p4.b
s===$&&A.h()
q.ey(p,s)
s=q.p2
s===$&&A.h()
p=q.R8.b
p===$&&A.h()
q.ey(s,p)
q.RG.cU(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.h()
s=$.qr()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.aZ
p===$&&A.h()
q.aZ=p+(3*(r+1)+5+5+4)
return r},
hF(a,b,c){var s,r,q,p,o=this
o.ae(a-257,5)
s=b-1
o.ae(s,5)
o.ae(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.h()
p=$.qr()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.ae(q[p],3)}q=o.p1
q===$&&A.h()
o.ez(q,a-1)
q=o.p2
q===$&&A.h()
o.ez(q,s)},
ez(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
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
g.ae(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.h()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.ae(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.h()
g.ae(m[32]&65535,m[33]&65535)
g.ae(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.h()
g.ae(m[34]&65535,m[35]&65535)
g.ae(n-3,3)}else{m===$&&A.h()
g.ae(m[36]&65535,m[37]&65535)
g.ae(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
hx(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.h()
r=q.x
r===$&&A.h()
B.e.ad(s,r,r+c,a,b)
q.x=q.x+c},
aK(a){var s,r=this.f
r===$&&A.h()
s=this.x
s===$&&A.h()
this.x=s+1
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bB(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.ae(s&65535,b[r]&65535)},
ae(a,b){var s,r=this,q=r.aF
q===$&&A.h()
s=r.aE
if(q>16-b){s===$&&A.h()
q=r.aE=(s|B.b.a_(a,q)&65535)>>>0
r.aK(q)
r.aK(A.b2(q,8))
r.aE=A.b2(a,16-r.aF)
r.aF=r.aF+(b-16)}else{s===$&&A.h()
r.aE=(s|B.b.a_(a,q)&65535)>>>0
r.aF=q+b}},
bX(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.h()
s=n.cs
s===$&&A.h()
r=n.y2
r===$&&A.h()
r=s+r*2
s=A.b2(a,8)
m.$flags&2&&A.i(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cs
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
m[s]=r+1}else{m=n.ct
m===$&&A.h()
n.ct=m+1
m=n.p1
m===$&&A.h()
s=$.qt()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.i(m)
m[s]=r+1
r=n.p2
r===$&&A.h()
s=A.rC(a-1)*2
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
r=$.pk()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.b2(p,3)
r=n.ct
r===$&&A.h()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.h()
return m===s-1},
e7(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.h()
if(j!==0){s=0
do{j=k.f
j===$&&A.h()
r=k.cs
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
if(o===0)k.bB(n,a)
else{j=$.qt()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bB(m+256+1,a)
j=$.qs()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.ur()
if(!(m<j.length))return A.a(j,m)
k.ae(n-j[m],l)}--o
m=A.rC(o)
k.bB(m,b)
j=$.pk()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.uq()
if(!(m<j.length))return A.a(j,m)
k.ae(o-j[m],l)}}}while(s<k.y2)}k.bB(256,a)
if(513>=a.length)return A.a(a,513)
k.c_=a[513]},
fq(){var s,r,q,p,o
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.h()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.h()
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.h()
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.b2(o,2)?0:1},
eY(){var s=this,r=s.aF
r===$&&A.h()
if(r===16){r=s.aE
r===$&&A.h()
s.aK(r)
s.aK(A.b2(r,8))
s.aF=s.aE=0}else if(r>=8){r=s.aE
r===$&&A.h()
s.aK(r)
s.aE=A.b2(s.aE,8)
s.aF=s.aF-8}},
e1(){var s=this,r=s.aF
r===$&&A.h()
if(r>8){r=s.aE
r===$&&A.h()
s.aK(r)
s.aK(A.b2(r,8))}else if(r>0){r=s.aE
r===$&&A.h()
s.aK(r)}s.aF=s.aE=0},
bd(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.h()
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.h()
m=r-m
r=n.k4
r===$&&A.h()
if(r>0){if(n.y===2)n.fq()
n.p4.cU(n)
n.R8.cU(n)
q=n.fL()
r=n.aZ
r===$&&A.h()
p=A.b2(r+3+7,3)
r=n.bG
r===$&&A.h()
o=A.b2(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.eI(s,m,a)
else if(o===p){n.ae(2+(a?1:0),3)
n.e7($.pl(),$.qu())}else{n.ae(4+(a?1:0),3)
m=n.p4.b
m===$&&A.h()
s=n.R8.b
s===$&&A.h()
n.hF(m+1,s+1,q+1)
s=n.p1
s===$&&A.h()
m=n.p2
m===$&&A.h()
n.e7(s,m)}n.eg()
if(a)n.e1()
n.fr=n.id
n.d1()},
h6(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.h()
s=m-5
s=65535>s?s:65535
for(m=a===B.ab;;){r=n.k2
r===$&&A.h()
if(r<=1){n.d0()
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
n.bd(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.h()
if(r-q>=o-262)n.bd(!1)}m=a===B.a2
n.bd(m)
return m?3:1},
eI(a,b,c){var s,r=this
r.ae(c?1:0,3)
r.e1()
r.c_=8
r.aK(b)
r.aK(A.b2(b,8))
s=(~b>>>0)+65536&65535
r.aK(s)
r.aK(A.b2(s,8))
s=r.ax
s===$&&A.h()
r.hx(s,a,b)},
d0(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
B.e.ad(r,0,s,r,s)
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
l=h.hz(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.h()
i=B.b.a_(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.h()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
h4(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a===B.ab,r=0;;){q=i.k2
q===$&&A.h()
if(q<262){i.d0()
q=i.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=i.cx
q===$&&A.h()
p=i.dy
p===$&&A.h()
p=B.b.a_(q,p)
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
if(q!==2)i.fx=i.el(r)}q=i.fx
q===$&&A.h()
p=i.id
if(q>=3){p===$&&A.h()
k=i.bX(p-i.k1,q-3)
q=i.k2
p=i.fx
q-=p
i.k2=q
o=$.ck.b
if(o===$.ck)A.r(A.iU(""))
if(p<=o.b&&q>=3){q=i.fx=p-1
do{p=i.id=i.id+1
o=i.cx
o===$&&A.h()
n=i.dy
n===$&&A.h()
n=B.b.a_(o,n)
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
m=B.b.a_(n,m);++q
if(!(q<o))return A.a(p,q)
q=p[q]
p=i.dx
p===$&&A.h()
i.cx=((m^q&255)&p)>>>0}}else{q=i.ax
q===$&&A.h()
p===$&&A.h()
if(!(p>=0&&p<q.length))return A.a(q,p)
k=i.bX(0,q[p]&255)
i.k2=i.k2-1
i.id=i.id+1}if(k)i.bd(!1)}s=a===B.a2
i.bd(s)
return s?3:1},
h5(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.ab,r=0;;){q=h.k2
q===$&&A.h()
if(q<262){h.d0()
q=h.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=h.cx
q===$&&A.h()
p=h.dy
p===$&&A.h()
p=B.b.a_(q,p)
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
if(r!==0){o=$.ck.b
if(o===$.ck)A.r(A.iU(""))
if(q<o.b){q=h.id
q===$&&A.h()
p=h.Q
p===$&&A.h()
p=(q-r&65535)<=p-262
q=p}else q=p}else q=p
p=2
if(q){q=h.ok
q===$&&A.h()
if(q!==2){q=h.el(r)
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
j=h.bX(q-1-h.fy,p-3)
p=h.k2
q=h.k3
h.k2=p-(q-1)
q=h.k3=q-2
do{p=h.id=h.id+1
if(p<=k){o=h.cx
o===$&&A.h()
n=h.dy
n===$&&A.h()
n=B.b.a_(o,n)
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
if(j)h.bd(!1)}else{q=h.go
q===$&&A.h()
if(q!==0){q=h.ax
q===$&&A.h()
p=h.id
p===$&&A.h();--p
if(!(p>=0&&p<q.length))return A.a(q,p)
if(h.bX(0,q[p]&255))h.bd(!1)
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
h.bX(0,s[q]&255)
h.go=0}s=a===B.a2
h.bd(s)
return s?3:1},
el(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.ck.bV().d,a0=b.id
a0===$&&A.h()
s=b.k3
s===$&&A.h()
r=b.Q
r===$&&A.h()
r-=262
q=a0>r?a0-r:0
p=$.ck.bV().c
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
if(b.k3>=$.ck.bV().a)a=a>>>2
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
hz(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.h()
s=r>=s}else s=!0
if(s)return 0
q=m.a.dL(c)
p=q.gk(0)
if(p===0)return 0
o=q.fi()
n=o.length
if(p>n)p=n
B.e.aq(a,b,b+p,o)
m.e+=p
m.d=A.yt(o,m.d)
return p},
d1(){var s,r=this,q=r.x
q===$&&A.h()
s=r.f
s===$&&A.h()
r.b.c5(s,q)
s=r.w
s===$&&A.h()
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
hi(a){switch(a){case 0:return new A.bp(0,0,0,0,0)
case 1:return new A.bp(4,4,8,4,1)
case 2:return new A.bp(4,5,16,8,1)
case 3:return new A.bp(4,6,32,32,1)
case 4:return new A.bp(4,4,16,16,2)
case 5:return new A.bp(8,16,32,32,2)
case 6:return new A.bp(8,16,128,128,2)
case 7:return new A.bp(8,32,128,256,2)
case 8:return new A.bp(32,128,258,1024,2)
case 9:return new A.bp(32,258,258,4096,2)}return null}}
A.bp.prototype={}
A.kt.prototype={
hg(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a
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
e=a4.aZ
e===$&&A.h()
a4.aZ=e+a*(m+b)
if(k){e=a4.bG
e===$&&A.h()
if(!(d<r.length))return A.a(r,d)
a4.bG=e+a*(r[d]+b)}}if(g===0)return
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
if(j!==m){e=a4.aZ
e===$&&A.h()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.aZ=e+(m-j)*a3[n]
a3.$flags&2&&A.i(a3)
a3[k]=m}--f}}},
cU(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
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
f=a1.aZ
f===$&&A.h()
a1.aZ=f-1
if(i){f=a1.bG
f===$&&A.h();++h
if(!(h<r.length))return A.a(r,h)
a1.bG=f-r[h]}}a.b=j
for(k=B.b.a1(h,2);k>=1;--k)a1.df(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.i(p)
p[1]=i
a1.df(a0,1)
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
a1.df(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.hg(a1)
A.vP(a0,j,a1.rx)}}
A.kN.prototype={}
A.iJ.prototype={
hI(a){return},
h_(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gk(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.b2(A.Y(p,s,s+r))
if(b>r)q.c.cK(a,b-r)
return!0},
gaX(){var s=this.a
if(s==null)return s
s.d===$&&A.h()
return s},
hl(){var s,r,q,p=this
p.y=p.x=0
if(p.gaX()==null)return
s=p.c
if(!(s instanceof A.cw)){p.d=s
p.c=A.j7(B.D,32768)
p.w=0}try{for(;;){r=p.gaX()
q=r.c
r=r.d
r===$&&A.h()
if(!(q<r))break
if(!p.ht())return
p.ed(32768)}}finally{p.ed(0)
p.c=s
p.d=null}},
ed(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.lC.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.bJ()
o.b2(A.Y(q,0,r))
p=A.j7(B.D,2097152)
p.b2(A.Y(q,r,null))
this.c=p},
ht(){var s,r,q,p=this,o=p.gaX()
if(o!=null){s=o.c
r=o.d
r===$&&A.h()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aL(3)
s=(q&1)===0
switch(B.b.B(q,1)){case 0:if(p.hv()===-1)return!1
break
case 1:if(p.eb($.ud(),$.uc())===-1)return!1
break
case 2:if(p.hu()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
aL(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.y,s<a){s=o.gaX()
r=s.c
s=s.d
s===$&&A.h()
if(r>=s)return-1
s=o.gaX()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.x
r=o.y
o.x=(s|B.b.a_(q,r))>>>0
o.y=r+8}r=o.x
p=B.b.bt(1,a)
o.x=B.b.bu(r,a)
o.y=s-a
return(r&p-1)>>>0},
dh(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.h()
s=a.b
while(m.y<s){r=m.gaX()
q=r.c
r=r.d
r===$&&A.h()
if(q>=r)break
r=m.gaX()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.x
q=m.y
m.x=(r|B.b.a_(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.b.a_(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.b.bu(r,n)
m.y-=n
return o&65535},
hv(){var s,r,q=this
q.y=q.x=0
s=q.aL(16)
if(s!==(q.aL(16)^65535)>>>0)return-1
if(s>q.gaX().gk(0))return-1
r=q.gaX().dL(s)
q.c.dQ(r)
return 0},
hu(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aL(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.aL(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.aL(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.aL(3)
if(o===-1)return-1
n=B.aR[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.eE(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bu(B.e.gH(l),0,f)
j=J.bu(B.e.gH(l),f,s)
if(g.hm(n,m,l)===-1)return-1
i=g.eD(k)
n=i==null
h=n?null:g.eD(j)
if(n||h==null)return-1
return g.eb(i,h)},
eE(a,b){var s,r
t.L.a(a)
try{s=A.px(a,b)
return s}catch(r){if(A.aI(r) instanceof A.bT)throw r
else throw r}},
eD(a){return this.eE(a,!1)},
eb(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.dh(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.D(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.aT,r)
q=i.aL(B.aT[r])
if(q<0)return-1
if(!(r<29))return A.a(B.aS,r)
p=B.aS[r]+q
o=i.dh(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.ak,o)
n=i.aL(B.ak[o])
if(n<0)return-1
m=B.ck[o]+n
if(m>=1){l=i.c
l=m>l.gk(l)-i.w}else l=!0
if(l){if(!i.h_(m,p))return-1
continue}i.c.cK(m,p)}while(l=i.y,l>=8){i.y=l-8
l=i.gaX()
k=l.c
if(1>=k)l.c=0
else{j=l.d
j===$&&A.h()
if(1<=k-j)l.c=j
else l.c=k-1}}return 0},
hm(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.dh(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.aL(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aL(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aL(7)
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
A.jK.prototype={
i4(a,b){var s,r=null
t.L.a(a)
s=A.j7(B.D,b>=0&&b<32768?b:r)
this.i6(A.iK(a,B.D,r,r),s,b,!1,r,!1)
return s.bJ()},
i6(a,b,c,d,e,f){return A.yj(b,c,new A.jM(this,a,!1,!1,e))}}
A.jM.prototype={
$1(a){var s=this
return A.z5(null).i5(s.b,a,s.d,s.e,s.c)},
$S:69}
A.hn.prototype={
cb(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.e(A.pt("The decoded data is larger than the "+s+" bytes allowed"))}},
gk(a){return this.b.b},
D(a){this.cb(1)
this.b.D(a)},
c5(a,b){t.L.a(a)
this.cb(a.length)
this.b.c5(a,b)},
b2(a){return this.c5(a,null)},
dQ(a){this.cb(a.gk(0))
this.b.dQ(a)},
cK(a,b){this.cb(b)
this.b.cK(a,b)},
cP(a,b){return this.b.cP(a,b)}}
A.dx.prototype={}
A.fN.prototype={}
A.fO.prototype={}
A.ec.prototype={
b4(){return"ByteOrder."+this.b}}
A.k9.prototype={}
A.hc.prototype={
gk(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
fw(a,b){var s,r=this,q=r.b
if(q==null)return A.iK(A.b([],t.t),B.D,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.h()
a=s-b}return A.iK(q,r.a,a,b)},
cF(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
fi(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gk(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.e(A.as(q,0,r,"position",null))
return J.bu(B.e.gH(n),o.b.byteOffset+o.c,s)}}
A.hd.prototype={
dM(){var s=this,r=s.cF(),q=s.cF(),p=s.cF(),o=s.cF()
if(s.a===B.Q)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dL(a){var s=this,r=s.fw(a,s.c)
s.c=s.c+r.gk(0)
return r},
sdq(a){this.a=t.aO.a(a)}}
A.cw.prototype={
bJ(){return J.bu(B.e.gH(this.c),this.c.byteOffset,this.b)},
D(a){var s,r,q=this
if(q.b===q.c.length)q.hb()
s=q.c
r=q.b++
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
c5(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.ce(r-p)
B.e.aq(q,s,r,a)
o.b+=b},
b2(a){return this.c5(a,null)},
dQ(a){var s,r,q,p,o=this,n=a.gk(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.ce(r-p)
p=a.b
if(p!=null)B.e.ad(q,s,r,p,a.c)
o.b+=n
return},
cK(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.ce(r-p)
o=s-a
if(a>=b)B.e.ad(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.i(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
cP(a,b){var s=this
if(b==null)b=s.b
else if(b<0)b=s.b+b
return J.bu(B.e.gH(s.c),s.c.byteOffset+a,b-a)},
ce(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.e.aq(s,0,this.b,r)
this.c=s},
hb(){return this.ce(null)},
gk(a){return this.b}}
A.d0.prototype={
b3(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.Q){s.D(q)
s.D(p)
s.D(o)
s.D(r)}else{s.D(r)
s.D(o)
s.D(p)
s.D(q)}},
bJ(){return this.cP(0,this.gk(this))},
sdq(a){this.a=t.aO.a(a)}}
A.b8.prototype={
S(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.b8){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gG(a){return A.E(this.a)},
A(a){return A.wV(this.a)}}
A.es.prototype={$ibK:1}
A.cS.prototype={
a7(a){var s,r,q,p
t.L.a(a)
s=new A.es()
r=this.bO(s)
if(r.w)A.r(A.N("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.dY(a,0,p)
r.bh()
p=s.a
p.toString
return p}}
A.h1.prototype={
dY(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.e.ad(r,s,o,a,p)
n.e=o
return}B.e.ad(r,s,q,a,p)
p+=q-s
n.dg()}},
dg(){var s,r=this,q=r.f,p=r.c,o=B.ad===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.i(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.fk(q)},
bh(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.r(A.aD("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.i(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.e.aG(s,q,p,0)
j.dg()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.e.aG(s,r,n,0)
m=B.b.a1(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.ad===s
p=n+4
k=r.$flags|0
if(s===B.R){k&2&&A.i(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.i(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.dg()
j.e=0
s=j.a
r=j.fM()
if(s.a!=null)A.r(A.N("add may only be called once."))
s.a=new A.b8(r)},
fM(){var s,r,q,p,o,n,m
if(this.b===$.ub())return J.bt(B.t.gH(this.gdu()))
s=this.gdu()
r=s.byteLength
q=new Uint8Array(r)
p=J.ig(B.e.gH(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.i(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.hQ.prototype={
bO(a){var s,r,q,p
t.E.a(a)
s=new Uint32Array(A.K(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.hR(s,r,a,B.R,J.ig(B.e.gH(q)),q,p,8)}}
A.hS.prototype={
fk(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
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
for(d=l,p=0;p<64;p+=8){c=(e+(((h>>>6|h<<26)^(h>>>11|h<<21)^(h>>>25|h<<7))>>>0)>>>0)+(((h&g^~h&f)>>>0)+(B.o[p]+s[p]>>>0)>>>0)>>>0
i=i+c>>>0
b=d&k
e=c+((((d>>>2|d<<30)^(d>>>13|d<<19)^(d>>>22|d<<10))>>>0)+((b^d&j^k&j)>>>0)>>>0)>>>0
q=p+1
if(!(q<64))return A.a(B.o,q)
c=(f+(((i>>>6|i<<26)^(i>>>11|i<<21)^(i>>>25|i<<7))>>>0)>>>0)+(((i&h^~i&g)>>>0)+(B.o[q]+s[q]>>>0)>>>0)>>>0
j=j+c>>>0
q=e&d
f=c+((((e>>>2|e<<30)^(e>>>13|e<<19)^(e>>>22|e<<10))>>>0)+((q^e&k^b)>>>0)>>>0)>>>0
b=p+2
if(!(b<64))return A.a(B.o,b)
c=(g+(((j>>>6|j<<26)^(j>>>11|j<<21)^(j>>>25|j<<7))>>>0)>>>0)+(((j&i^~j&h)>>>0)+(B.o[b]+s[b]>>>0)>>>0)>>>0
k=k+c>>>0
b=f&e
g=c+((((f>>>2|f<<30)^(f>>>13|f<<19)^(f>>>22|f<<10))>>>0)+((b^f&d^q)>>>0)>>>0)>>>0
q=p+3
if(!(q<64))return A.a(B.o,q)
c=(h+(((k>>>6|k<<26)^(k>>>11|k<<21)^(k>>>25|k<<7))>>>0)>>>0)+(((k&j^~k&i)>>>0)+(B.o[q]+s[q]>>>0)>>>0)>>>0
d=d+c>>>0
q=g&f
h=c+((((g>>>2|g<<30)^(g>>>13|g<<19)^(g>>>22|g<<10))>>>0)+((q^g&e^b)>>>0)>>>0)>>>0
b=p+4
if(!(b<64))return A.a(B.o,b)
c=(i+(((d>>>6|d<<26)^(d>>>11|d<<21)^(d>>>25|d<<7))>>>0)>>>0)+(((d&k^~d&j)>>>0)+(B.o[b]+s[b]>>>0)>>>0)>>>0
e=e+c>>>0
b=h&g
i=c+((((h>>>2|h<<30)^(h>>>13|h<<19)^(h>>>22|h<<10))>>>0)+((b^h&f^q)>>>0)>>>0)>>>0
q=p+5
if(!(q<64))return A.a(B.o,q)
c=(j+(((e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7))>>>0)>>>0)+(((e&d^~e&k)>>>0)+(B.o[q]+s[q]>>>0)>>>0)>>>0
f=f+c>>>0
q=i&h
j=c+((((i>>>2|i<<30)^(i>>>13|i<<19)^(i>>>22|i<<10))>>>0)+((q^i&g^b)>>>0)>>>0)>>>0
b=p+6
if(!(b<64))return A.a(B.o,b)
c=(k+(((f>>>6|f<<26)^(f>>>11|f<<21)^(f>>>25|f<<7))>>>0)>>>0)+(((f&e^~f&d)>>>0)+(B.o[b]+s[b]>>>0)>>>0)>>>0
g=g+c>>>0
b=j&i
k=c+((((j>>>2|j<<30)^(j>>>13|j<<19)^(j>>>22|j<<10))>>>0)+((b^j&h^q)>>>0)>>>0)>>>0
q=p+7
if(!(q<64))return A.a(B.o,q)
c=(d+(((g>>>6|g<<26)^(g>>>11|g<<21)^(g>>>25|g<<7))>>>0)>>>0)+(((g&f^~g&e)>>>0)+(B.o[q]+s[q]>>>0)>>>0)>>>0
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
A.hR.prototype={
gdu(){return this.y}}
A.hT.prototype={
bO(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.K(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.hA(s,r,q,a,B.R,J.ig(B.e.gH(p)),p,o,16)}}
A.hU.prototype={
bO(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.K(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.hB(s,r,q,a,B.R,J.ig(B.e.gH(p)),p,o,16)}}
A.hV.prototype={
gdu(){return J.po(B.t.gH(this.y),0,this.gf3())},
fk(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4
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
B.t.aq(r,12,28,q)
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
i=$.ux()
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
A.hA.prototype={
gf3(){return 12}}
A.hB.prototype={
gf3(){return 16}}
A.a7.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.h(0,this.a)},
$iB:1}
A.bI.prototype={
b4(){return"ChannelOrder."+this.b}}
A.ef.prototype={
a4(){return new A.ef(new Uint16Array(A.K(this.a)))},
gM(){return B.O},
gk(a){return this.a.length},
gL(){return 1},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.az
r=r!=null?r:A.aM()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.cm(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s,r=this.a
if(!B.q.gJ(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.az
s=s!=null?s:A.aM()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.az
r=r!=null?r:A.aM()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.az
r=r!=null?r:A.aM()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.az
r=r!=null?r:A.aM()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.az
r=r!=null?r:A.aM()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.az
r=r!=null?r:A.aM()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.az
r=r!=null?r:A.aM()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga2(){return this.gF()/1},
ga3(){return this.a.length===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.eg.prototype={
a4(){return new A.eg(new Float32Array(A.K(this.a)))},
gM(){return B.L},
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga2(){return this.gF()/1},
ga3(){var s=this.a,r=s.length
if(r===2)if(!B.z.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ak(this)
return s},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.eh.prototype={
a4(){return new A.eh(new Float64Array(A.K(this.a)))},
gM(){return B.M},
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga2(){return this.gF()/1},
ga3(){var s=this.a,r=s.length
if(r===2)if(!B.an.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ak(this)
return s},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.ei.prototype={
a4(){return new A.ei(new Int16Array(A.K(this.a)))},
gM(){return B.Y},
gk(a){return this.a.length},
gL(){return 32767},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s=this.a
if(!B.ao.gJ(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga2(){return this.gF()/32767},
ga3(){var s=this.a,r=s.length
if(r===2)if(!B.ao.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ak(this)
return s},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.ej.prototype={
a4(){return new A.ej(new Int32Array(A.K(this.a)))},
gM(){return B.Z},
gk(a){return this.a.length},
gL(){return 2147483647},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga2(){return this.gF()/2147483647},
ga3(){var s=this.a,r=s.length
if(r===2)if(!B.a0.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ak(this)
return s},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.ek.prototype={
a4(){return new A.ek(new Int8Array(A.K(this.a)))},
gM(){return B.X},
gk(a){return this.a.length},
gL(){return 127},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s=this.a
if(!B.ap.gJ(s)){if(0>=s.length)return A.a(s,0)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga2(){return this.gF()/127},
ga3(){var s=this.a,r=s.length
if(r===2)if(!B.ap.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ak(this)
return s},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.el.prototype={
a4(){var s=this.b
s===$&&A.h()
return new A.el(this.a,s)},
gM(){return B.J},
gL(){return 1},
gU(){return null},
bq(a){var s
if(a<this.a){s=this.b
s===$&&A.h()
s=B.b.b6(s,7-a)&1}else s=0
return s},
fR(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.h()
this.b=b!==0?(s|B.b.a_(1,a))>>>0:(s&~(B.b.a_(1,a)&255))>>>0},
h(a,b){return this.bq(b)},
m(a,b,c){return this.fR(b,c)},
gI(){return this.bq(0)},
gO(){return this.bq(this.a===2?0:1)},
gN(){return this.bq(this.a===2?0:2)},
gF(){return this.bq(this.a===2?1:3)},
ga2(){return this.bq(this.a===2?1:3)/1},
ga3(){return this.a===2?this.bq(0):A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1,
gk(a){return this.a}}
A.em.prototype={
a4(){return new A.em(new Uint16Array(A.K(this.a)))},
gM(){return B.V},
gk(a){return this.a.length},
gL(){return 65535},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga2(){return this.gF()/65535},
ga3(){var s=this.a,r=s.length
if(r===2)if(!B.q.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ak(this)
return s},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.en.prototype={
a4(){var s=this.b
s===$&&A.h()
return new A.en(this.a,s)},
gM(){return B.K},
gL(){return 3},
gU(){return null},
br(a){var s
if(a<this.a){s=this.b
s===$&&A.h()
s=B.b.b6(s,6-(a<<1>>>0))&3}else s=0
return s},
fS(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.aJ,a)
s=B.aJ[a]
r=B.c.v(b)
q=this.b
q===$&&A.h()
this.b=(q&s|B.b.a_(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.br(b)},
m(a,b,c){return this.fS(b,c)},
gI(){return this.br(0)},
gO(){return this.br(this.a===2?0:1)},
gN(){return this.br(this.a===2?0:2)},
gF(){return this.br(this.a===2?1:3)},
ga2(){return this.br(this.a===2?1:3)/3},
ga3(){return this.a===2?this.br(0):A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1,
gk(a){return this.a}}
A.eo.prototype={
a4(){return new A.eo(new Uint32Array(A.K(this.a)))},
gM(){return B.W},
gk(a){return this.a.length},
gL(){return 4294967295},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga2(){return this.gF()/4294967295},
ga3(){var s=this.a,r=s.length
if(r===2)if(!B.t.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ak(this)
return s},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.ep.prototype={
a4(){return new A.ep(this.a,new Uint8Array(A.K(this.b)))},
gM(){return B.N},
gL(){return 15},
gU(){return null},
bs(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.b.b6(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.b.b6(s[1],4-((a&1)<<2))&15}}return s},
hG(a,b){var s,r,q,p
if(a>=this.a)return
s=B.b.V(B.c.v(b),0,15)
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
h(a,b){return this.bs(b)},
m(a,b,c){return this.hG(b,c)},
gI(){return this.bs(0)},
gO(){return this.bs(this.a===2?0:1)},
gN(){return this.bs(this.a===2?0:2)},
gF(){return this.bs(this.a===2?1:3)},
ga2(){return this.bs(this.a===2?1:3)/15},
ga3(){return this.a===2?this.bs(0):A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1,
gk(a){return this.a}}
A.eq.prototype={
a4(){return new A.eq(new Uint8Array(A.K(this.a)))},
gM(){return B.p},
gk(a){return this.a.length},
gL(){return 255},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.v(c)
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
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
ga2(){return this.gF()/255},
ga3(){var s=this.a,r=s.length
if(r===2)if(!B.e.gJ(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.ak(this)
return s},
gq(a){return new A.a7(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.er.prototype={
a4(){return new A.er(this.a)},
gM(){return B.p},
gk(a){return 4},
gL(){return 255},
gU(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.b.bu((this.a&B.b.bt(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gI(){return this.h(0,0)},
gO(){return this.h(0,1)},
gN(){return this.h(0,2)},
gF(){return this.h(0,3)},
ga2(){return this.gF()/255},
ga3(){return A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===q.gk(q)){s=b.gG(b)
r=A.q(q,A.f(q).i("d.E"))
s=s===A.E(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
$iM:1}
A.fW.prototype={
gF(){return 255},
ga2(){return 1},
gk(a){return 3}}
A.aN.prototype={
b4(){return"Format."+this.b}}
A.h_.prototype={
c9(a){var s=$.uz()
if(!s.u(a))return"<unknown>"
return s.h(0,a).a},
A(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.V(s,s.r,s.e,A.f(s).i("V<1>")),q=t.S,p=t.r,o=t.N,n=t.c,m="";r.l();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.V(l,l.r,l.e,A.f(l).i("V<1>"));l.l();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.c9(j)+"\n"):m+("\t"+e.c9(j)+": "+i.A(0)+"\n")}for(l=k.b.a,j=new A.V(l,l.r,l.e,A.f(l).i("V<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.u(h))l.m(0,h,new A.cn(A.y(q,p),new A.bV(A.y(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.V(h,h.r,h.e,A.f(h).i("V<1>"));h.l();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.c9(f)+"\n"):m+("\t"+e.c9(f)+": "+i.A(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aO(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.ao(19789)
a8.ao(42)
a8.b3(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.cn(A.y(t.S,t.r),new A.bV(A.y(t.N,t.c))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.e.gJ(q)&&r!=null
if(p){r.m(0,513,A.qQ(0))
r.m(0,514,A.qQ(q.length))}else if(r!=null){o=r.a
o.ag(0,513)
o.ag(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.V(s,s.r,s.e,A.f(s).i("V<1>"));o.l();){m=o.d
if(m!=="ifd0")B.a.p(n,m)}o=t.N
m=t.S
l=A.y(o,m)
for(k=n.length,j=t.r,i=t.c,h=8,g=0;g<n.length;n.length===k||(0,A.I)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.u("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.co(c))}else e.a.ag(0,34665)
if(d.u("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.co(c))}else e.a.ag(0,40965)
if(d.u("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.co(c))}else e.a.ag(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aK(e,e.r,e.e,A.f(e).i("aK<2>"));e.l();){c=e.d
b=c.gbb().a
if(!(b<14))return A.a(B.B,b)
a=B.B[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.V(d,d.r,d.e,A.f(d).i("V<1>")),c=f+".";e.l();){b=e.d
if(!d.u(b))d.m(0,b,new A.cn(A.y(m,j),new A.bV(A.y(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aK(a0,a0.r,a0.e,A.f(a0).i("aK<2>"));b.l();){a0=b.d
a2=a0.gbb().a
if(!(a2<14))return A.a(B.B,a2)
a=B.B[a2]*a0.gk(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).bK(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.u("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.bK(c)}if(e.u("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.bK(c)}if(e.u("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.bK(c)}d=l.h(0,f)
d.toString
a6.eK(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.b3(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.b3(d)}a6.eL(a8,a5)
for(d=new A.V(e,e.r,e.e,A.f(e).i("V<1>")),c=f+".";d.l();){b=d.d
if(!e.u(b))e.m(0,b,new A.cn(A.y(m,j),new A.bV(A.y(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.eK(a8,a0,b+2+12*a0.a.a+4)
a8.b3(0)
a6.eL(a8,a0)}}if(p)a8.b2(q)
a8.b=a7},
eK(a,b,c){var s,r,q,p,o,n,m=b.a
a.ao(m.a)
for(m=new A.V(m,m.r,m.e,A.f(m).i("V<1>"));m.l();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gbb()===B.P?B.m:r.gbb()
o=q&&r.gbb()===B.P?1:r.gk(r)
a.ao(s)
a.ao(p.a)
a.b3(o)
s=r.gbb().a
if(!(s<14))return A.a(B.B,s)
n=B.B[s]*r.gk(r)
if(n<=4){r.aO(a)
while(n<4){a.D(0);++n}}else{a.b3(c)
c+=n}}return c},
eL(a,b){var s,r,q
for(s=b.a,s=new A.aK(s,s.r,s.e,A.f(s).i("aK<2>"));s.l();){r=s.d
q=r.gbb().a
if(!(q<14))return A.a(B.B,q)
if(B.B[q]*r.gk(r)>4)r.aO(a)}}}
A.h0.prototype={}
A.bV.prototype={
gJ(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aK(r,r.r,r.e,A.f(r).i("aK<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gJ(0)))return!1}return!0},
h(a,b){var s
A.ao(b)
s=this.a
if(!s.u(b))s.m(0,b,new A.cn(A.y(t.S,t.r),new A.bV(A.y(t.N,t.c))))
s=s.h(0,b)
s.toString
return s}}
A.cn.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.cp.prototype={
b4(){return"IfdValueType."+this.b}}
A.dE.prototype={
A(a){return""},
S(a,b){var s=this
if(b==null)return!1
return b instanceof A.dE&&s.gbb()===b.gbb()&&s.gk(s)===b.gk(b)&&s.gG(s)===b.gG(b)},
gG(a){return 0},
bK(a){}}
A.co.prototype={
gbb(){return B.m},
gk(a){return this.a.length},
S(a,b){var s,r
if(b==null)return!1
if(b instanceof A.co){s=this.a
r=b.a
s=s.length===r.length&&A.E(s)===A.E(r)}else s=!1
return s},
gG(a){return A.E(this.a)},
bK(a){var s=this.a
s.$flags&2&&A.i(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aO(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.b3(r[s])},
A(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.J(s)
return s}}
A.iA.prototype={}
A.hi.prototype={
b4(){return"JpegChroma."+this.b}}
A.iS.prototype={
fs(a){a=B.b.v(B.b.V(a,1,100))
if(this.Q===a)return
this.ho(a<50?B.c.bk(5000/a):B.b.bk(200-a*2))
this.Q=a},
ib(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gcJ()<1||b3.gcA()<1||b3.a==null)A.r(A.qR("Cannot encode an empty image"))
s=A.r4(!0)
b2.bf(s,216)
b2.bf(s,224)
s.ao(16)
s.D(74)
s.D(70)
s.D(73)
s.D(70)
s.D(0)
s.D(1)
s.D(1)
s.D(0)
s.ao(1)
s.ao(1)
s.D(0)
s.D(0)
r=b3.e
b2.hR(s,r==null?b3.e=new A.h_(A.y(t.N,t.c)):r)
b2.hQ(s)
r=b3.gcJ()
q=b3.gcA()
b2.bf(s,192)
s.ao(17)
s.D(8)
s.ao(q)
s.ao(r)
s.D(3)
s.D(1)
r=b4===B.aj
s.D(r?17:34)
s.D(0)
s.D(2)
s.D(17)
s.D(1)
s.D(3)
s.D(17)
s.D(1)
b2.hP(s)
b2.bf(s,218)
s.ao(12)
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
p=b3.gcJ()
o=b3.gcA()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.bP(b3,g,h,p,o,n,m,l,B.S)
f=b2.e
f===$&&A.h()
e=b2.r
e===$&&A.h()
k=b2.b5(s,n,r,k,f,e)
e=b2.f
e===$&&A.h()
f=b2.w
f===$&&A.h()
j=b2.b5(s,m,q,j,e,f)
i=b2.b5(s,l,q,i,b2.f,b2.w)}}else{r=t.pk
n=J.iP(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.iP(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.iP(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.bP(b3,g,h,p,o,e,a,a0,B.S)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.bP(b3,a1,h,p,o,a2,a3,a4,B.S)
a5=n[2]
a6=m[2]
a7=l[2]
b2.bP(b3,g,f,p,o,a5,a6,a7,B.S)
a8=n[3]
a9=m[3]
b0=l[3]
b2.bP(b3,a1,f,p,o,a8,a9,b0,B.S)
b2.ec(c,a,a3,a6,a9)
b2.ec(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.h()
a7=b2.r
a7===$&&A.h()
k=b2.b5(s,a8,r,b2.b5(s,a5,r,b2.b5(s,a2,r,b2.b5(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.h()
b0=b2.w
b0===$&&A.h()
j=b2.b5(s,c,q,j,a7,b0)
i=b2.b5(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.b9(s,B.b.a_(1,b1)-1,b1)
b2.bf(s,217)
return J.bu(B.e.gH(s.c),0,s.a)},
bP(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gM()===B.p){s=a.a
s=(s==null?c:s.gU())==null&&a.gdJ()>=3}else s=!1
if(s){s=a.a
this.fN(J.bt(s.gH(s)),a.a.gaH(),a.gdJ(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aJ(m,n,q)
if(q==null)q=new A.dO()
l=q.gU()
l=l==null?c:l.gM()
k=(l==null?q.gM():l)!==B.p?q.aD(B.p):q
j=B.c.v(k.gI())
i=k.gk(k)<3?j:B.c.v(k.gO())
h=k.gk(k)<3?j:B.c.v(k.gN())
if(k.gk(k)===2||k.gk(k)>3){g=k.gk(k)===2?k.h(0,1)/k.gL():k.ga2()
f=1-g
j=B.b.V(B.c.ar(j*g+a6.h(0,0)*f),0,255)
i=B.b.V(B.c.ar(i*g+a6.h(0,1)*f),0,255)
h=B.b.V(B.c.ar(h*g+a6.h(0,2)*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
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
fN(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.h(0,0),a2=b4.h(0,1),a3=b4.h(0,2)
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
h=B.b.V(B.c.ar(h*d+a1*c),0,255)
f=B.b.V(B.c.ar(f*d+a2*c),0,255)
e=B.b.V(B.c.ar(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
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
ec(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.b.a9(r,8)<4?b:c
else q=B.b.a9(r,8)<4?d:e
p=(B.b.a1(B.b.a9(r,32),8)<<4>>>0)+(B.b.a9(r,4)<<1>>>0)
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
bf(a,b){a.D(255)
a.D(b&255)},
ho(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.c.bk((B.cc[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a_[q]
r&2&&A.i(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.c.bk((B.c4[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a_[n]
o&2&&A.i(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a_,i)
f=B.a_[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.aK[h]
c=B.aK[g]
l&2&&A.i(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.i(k)
k[i]=1/(f*d*c*8);++i}},
cd(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.ks(l,s)},
hp(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.i(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
hc(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
hR(a,b){var s,r
if(b.gJ(0))return
s=A.r4(!1)
b.aO(s)
r=J.bu(B.e.gH(s.c),0,s.a)
this.bf(a,225)
a.ao(r.length+8)
a.b3(1165519206)
a.ao(0)
a.b2(r)},
hQ(a){var s,r,q
this.bf(a,219)
a.ao(132)
a.D(0)
for(s=this.a,r=0;r<64;++r)a.D(s[r])
a.D(1)
for(s=this.b,q=0;q<64;++q)a.D(s[q])},
hP(a){var s,r,q,p,o,n,m,l
this.bf(a,196)
a.ao(418)
a.D(0)
for(s=0;s<16;){++s
a.D(B.aU[s])}for(r=0;r<=11;++r)a.D(B.a7[r])
a.D(16)
for(q=0;q<16;){++q
a.D(B.aI[q])}for(p=0;p<=161;++p)a.D(B.aL[p])
a.D(1)
for(o=0;o<16;){++o
a.D(B.aP[o])}for(n=0;n<=11;++n)a.D(B.a7[n])
a.D(17)
for(m=0;m<16;){++m
a.D(B.aM[m])}for(l=0;l<=161;++l)a.D(B.aQ[l])},
b5(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.hc(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a_[r]
p=d[r]
s&2&&A.i(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.b9(a,a2.a[0],a2.b[0])
else{n=B.b.gf_(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.b9(a,q[n],a2.b[n])
e.b9(a,A.vb(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.b9(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.b.B(j,4)
for(h=1;h<=i;++h)e.b9(a,q[240],p[240])
j&=15}g=c[k]
n=B.b.gf_(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.b9(a,q[f],p[f])
e.b9(a,g>0?g:g+B.b.a_(1,n)-1,n)
l=k+1}if(m!==63)e.b9(a,q[0],p[0])
return s},
b9(a,b,c){var s,r,q=this
q.as=(B.b.a_(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.b.b6(q.as,s)&255
a.D(r)
if(r===255)a.D(0)}q.as=(q.as&B.b.a_(1,s)-1)>>>0}}
A.ks.prototype={
gk(a){return this.b}}
A.iF.prototype={
b4(){return"FrameType."+this.b}}
A.ey.prototype={
fD(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.a.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.e(A.qR("An Image can only have 1-4 channels."))
if(a8===3)a9=B.af
else if(a8===4)a9=B.ae
else{s=a8===1?B.aB:B.aA
a9=s}if(a8===1)a9=B.aB
else if(a8===2)a9=B.aA
else if(a8===3){if(a9!==B.af&&a9!==B.az)a9=B.af}else if(a8===4)if(a9!==B.aw&&a9!==B.ae&&a9!==B.ax&&a9!==B.ay)a9=B.ae
if(b4<0||a5<0)A.r(A.aQ("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.h0(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bt(s.gH(s))
q=J.bu(b,c,null)
if(a1===B.J)b2=B.c.aN(b4*a8/8)
else if(a1===B.K){s=B.c.aN(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.N)s=B.c.aN(s/2)
else{p=B.cv.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaH()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.e.aq(r,m,m+n,A.Y(q,l,l+n))
if(a8===3&&a9===B.az)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
j.sI(j.gN())
j.sN(i)}else{s=a8===4
if(s&&a9===B.ax)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
h=j.gO()
g=j.gN()
j.sI(j.gF())
j.sO(g)
j.sN(h)
j.sF(i)}else if(s&&a9===B.ay)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
h=j.gO()
g=j.gN()
j.sI(j.gF())
j.sO(i)
j.sN(h)
j.sF(g)}else if(s&&a9===B.aw)for(s=e.a,s=s.gq(s);s.l();){j=s.gn()
i=j.gI()
h=j.gO()
g=j.gN()
f=j.gF()
j.sI(g)
j.sO(h)
j.sN(i)
j.sF(f)}}},
h0(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.c.aN(a*d/8)
r=new A.ez(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aN(a/8)
r=new A.ez(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aN(a*(d<<1>>>0)/8)
r=new A.eB(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aN(a/4)
r=new A.eB(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aN(a*1.5):B.c.aN(a/2)
r=new A.eC(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aN(a/2)
r=new A.eC(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.eD(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.eD(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.eA(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.eA(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.h9(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.h8(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.h6(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.h7(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.h3(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.h4(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.h5(new Float64Array(a*b*4*d),a,b,d)
break}},
A(a){var s=this
return"Image("+s.gcJ()+", "+s.gcA()+", "+s.gM().b+", "+s.gdJ()+")"},
gcJ(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gcA(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gM(){var s=this.a
s=s==null?null:s.gM()
return s==null?B.p:s},
gq(a){var s=this.a
return s.gq(s)},
gdJ(){var s=this.a
s=s==null?null:s.gU()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.aO.prototype={
gU(){return null}}
A.h3.prototype={
gM(){return B.O},
gH(a){return B.q.gH(this.d)},
gaH(){return this.a*this.c*2},
gq(a){return A.r5(this)},
gk(a){return this.d.byteLength},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.d2)||c.d!==this)c=A.r5(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.h4.prototype={
gM(){return B.L},
gH(a){return B.z.gH(this.d)},
gq(a){return A.r6(this)},
gk(a){return this.d.byteLength},
gaH(){return this.a*this.c*4},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.d3)||c.d!==this)c=A.r6(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.h5.prototype={
gM(){return B.M},
gH(a){return B.an.gH(this.d)},
gk(a){return this.d.byteLength},
gq(a){return A.r7(this)},
gaH(){return this.a*this.c*8},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.d4)||c.d!==this)c=A.r7(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.h6.prototype={
gM(){return B.Y},
gH(a){return B.ao.gH(this.d)},
gq(a){return A.r8(this)},
gk(a){return this.d.byteLength},
gaH(){return this.a*this.c*2},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.d5)||c.d!==this)c=A.r8(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.h7.prototype={
gM(){return B.Z},
gH(a){return B.a0.gH(this.d)},
gaH(){return this.a*this.c*4},
gq(a){return A.r9(this)},
gk(a){return this.d.byteLength},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.d6)||c.d!==this)c=A.r9(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.h8.prototype={
gM(){return B.X},
gH(a){return B.ap.gH(this.d)},
gaH(){return this.a*this.c},
gq(a){return A.ra(this)},
gk(a){return this.d.byteLength},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.d7)||c.d!==this)c=A.ra(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.ez.prototype={
iR(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.ic()
this.d=s},
gM(){return B.J},
gk(a){var s=this.d
s===$&&A.h()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?1:s},
gH(a){var s=this.d
s===$&&A.h()
return B.e.gH(s)},
gq(a){return A.rb(this)},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.d8)||c.f!==this)c=A.rb(this)
c.a=a
c.b=b
s=c.f
r=b*s.e
c.e=r
s=a*s.c
c.c=r+B.b.B(s,3)
c.d=s&7
return c},
A(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gaH(){return this.e},
gU(){return this.f}}
A.eA.prototype={
gM(){return B.V},
gH(a){return B.q.gH(this.d)},
gL(){var s=this.e
s=s==null?null:s.gL()
return s==null?65535:s},
gaH(){return this.a*this.c*2},
gq(a){return A.rc(this)},
gk(a){return this.d.byteLength},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.d9)||c.d!==this)c=A.rc(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gU(){return this.e}}
A.eB.prototype={
iS(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.ic()
this.d=s},
gM(){return B.K},
gH(a){var s=this.d
s===$&&A.h()
return B.e.gH(s)},
gq(a){return A.rd(this)},
gk(a){var s=this.d
s===$&&A.h()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?3:s},
aJ(a,b,c){var s,r,q
if(c==null||!(c instanceof A.da)||c.f!==this)c=A.rd(this)
c.a=a
c.b=b
s=c.gf0()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.b.B(q,3)
c.d=q&7
return c},
A(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gaH(){return this.e},
gU(){return this.f}}
A.h9.prototype={
gM(){return B.W},
gH(a){return B.t.gH(this.d)},
gaH(){return this.a*this.c*4},
gq(a){return A.re(this)},
gk(a){return this.d.byteLength},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.db)||c.d!==this)c=A.re(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.eC.prototype={
iT(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.ic()
this.d=s},
gM(){return B.N},
gH(a){var s=this.d
s===$&&A.h()
return B.e.gH(s)},
gq(a){return A.rf(this)},
gk(a){var s=this.d
s===$&&A.h()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?15:s},
aJ(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dc)||c.e!==this)c=A.rf(this)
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
A(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gaH(){return this.e},
gU(){return this.f}}
A.eD.prototype={
gM(){return B.p},
gH(a){return B.e.gH(this.d)},
gaH(){return this.a*this.c},
gq(a){return A.rg(this)},
gk(a){return this.d.byteLength},
gL(){var s=this.e
s=s==null?null:s.gL()
return s==null?255:s},
aJ(a,b,c){var s,r
if(c==null||!(c instanceof A.dd)||c.d!==this)c=A.rg(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gU(){return this.e}}
A.d2.prototype={
a4(){var s=this
return new A.d2(s.a,s.b,s.c,s.d)},
gM(){return B.O},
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
r=$.az
r=r!=null?r:A.aM()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.cm(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gI(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.az
r=r!=null?r:A.aM()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sI(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.cm(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aM()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aM()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cm(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.cm(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aM()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aM()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cm(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.cm(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aM()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aM()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.cm(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.cm(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga2(){return this.gF()/1},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d2){s=A.q(n,A.f(n).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=J.v(b)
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
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.d3.prototype={
a4(){var s=this
return new A.d3(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gU(){return null},
gL(){return 1},
gM(){return B.L},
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
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga2(){return this.gF()/1},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d3){s=A.q(n,A.f(n).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=J.v(b)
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
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.d4.prototype={
a4(){var s=this
return new A.d4(s.a,s.b,s.c,s.d)},
gk(a){return this.d.c},
gU(){return null},
gL(){return 1},
gM(){return B.M},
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
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
ga2(){return this.gF()/1},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d4){s=A.q(n,A.f(n).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=J.v(b)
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
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.d5.prototype={
a4(){var s=this
return new A.d5(s.a,s.b,s.c,s.d)},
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
r=B.c.v(c)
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
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga2(){return this.gF()/32767},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d5){s=A.q(n,A.f(n).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=J.v(b)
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
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.d6.prototype={
a4(){var s=this
return new A.d6(s.a,s.b,s.c,s.d)},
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
r=B.c.v(c)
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
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga2(){return this.gF()/2147483647},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d6){s=A.q(n,A.f(n).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=J.v(b)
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
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.d7.prototype={
a4(){var s=this
return new A.d7(s.a,s.b,s.c,s.d)},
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
r=B.c.v(c)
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
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga2(){return this.gF()/127},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d7){s=A.q(n,A.f(n).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=J.v(b)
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
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.d8.prototype={
a4(){var s=this
return new A.d8(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gU(){return this.f.f},
gL(){var s=this.f.f
s=s==null?null:s.gL()
return s==null?1:s},
gM(){return B.J},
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
dc(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.h()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.b.b6(s[q],p)&1},
aA(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dc(a):0
else s=r.c6(this.dc(0),a)
return s},
bS(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.h()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.V(B.c.v(b),0,1)
if(!(r>=0&&r<8))return A.a(B.aO,r)
o=B.aO[r]
n=B.b.a_(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aA(b)},
m(a,b,c){return this.bS(b,c)},
gI(){return this.aA(0)},
sI(a){this.bS(0,a)},
gO(){return this.f.c===2?this.aA(0):this.aA(1)},
sO(a){this.bS(this.f.c===2?0:1,a)},
gN(){return this.f.c===2?this.aA(0):this.aA(2)},
sN(a){this.bS(this.f.c===2?0:2,a)},
gF(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.c7(s.dc(0))
else{q=r.c
if(q===2)r=s.aA(1)
else r=q<4?r.gL():s.aA(3)}return r},
sF(a){this.bS(this.f.c===2?1:3,a)},
ga2(){return this.gF()/this.f.gL()},
ga3(){return this.f.c===2?this.aA(0):A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d8){s=A.q(p,A.f(p).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.v(b)
if(s.gk(b)!==q)return!1
if(p.aA(0)!==s.h(b,0))return!1
if(q>1){if(p.aA(1)!==s.h(b,1))return!1
if(q>2){if(p.aA(2)!==s.h(b,2))return!1
if(q>3)if(p.aA(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.d9.prototype={
a4(){var s=this
return new A.d9(s.a,s.b,s.c,s.d)},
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
aP(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.c6(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aP(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.v(c)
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
s=q.fo(r[s])
r=s}return r},
sI(a){var s,r,q=this.d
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
s=p.fn(q[s])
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
s=p.fm(q[s])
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
q=p}else q=q.gL()}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.c7(q[s])
q=s}return q},
sF(a){var s,r=this.d,q=r.c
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
ga2(){return this.gF()/this.d.gL()},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d9){s=A.q(p,A.f(p).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.v(b)
if(s.gk(b)!==q)return!1
if(p.aP(0)!==s.h(b,0))return!1
if(q>1){if(p.aP(1)!==s.h(b,1))return!1
if(q>2){if(p.aP(2)!==s.h(b,2))return!1
if(q>3)if(p.aP(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.da.prototype={
a4(){var s=this
return new A.da(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gU(){return this.f.f},
gL(){var s=this.f.f
s=s==null?null:s.gL()
return s==null?3:s},
gM(){return B.K},
gf0(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gf0()
s.d=r&7
s.c=s.e+B.b.B(r,3)}r=s.c
q=q.d
q===$&&A.h()
return r<q.length},
dd(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.h()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.b6(s[r],q)&3},
aB(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dd(a):0
else s=r.c6(this.dd(0),a)
return s},
bT(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.h()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.V(B.c.v(b),0,3)
o=B.b.B(r,1)
if(!(o<4))return A.a(B.aH,o)
n=B.aH[o]
o=B.b.a_(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.aB(b)},
m(a,b,c){return this.bT(b,c)},
gI(){return this.aB(0)},
sI(a){this.bT(0,a)},
gO(){return this.f.c===2?this.aB(0):this.aB(1)},
sO(a){this.bT(this.f.c===2?0:1,a)},
gN(){return this.f.c===2?this.aB(0):this.aB(2)},
sN(a){this.bT(this.f.c===2?0:2,a)},
gF(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.c7(s.dd(0))
else{q=r.c
if(q===2)r=s.aB(1)
else r=q<4?r.gL():s.aB(3)}return r},
sF(a){this.bT(this.f.c===2?1:3,a)},
ga2(){return this.gF()/this.f.gL()},
ga3(){return this.f.c===2?this.aB(0):A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.da){s=A.q(p,A.f(p).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.v(b)
if(s.gk(b)!==q)return!1
if(p.aB(0)!==s.h(b,0))return!1
if(q>1){if(p.aB(1)!==s.h(b,1))return!1
if(q>2){if(p.aB(2)!==s.h(b,2))return!1
if(q>3)if(p.aB(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.db.prototype={
a4(){var s=this
return new A.db(s.a,s.b,s.c,s.d)},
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
r=B.c.v(c)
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
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.v(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga2(){return this.gF()/4294967295},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.db){s=A.q(n,A.f(n).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=J.v(b)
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
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.dc.prototype={
a4(){var s=this
return new A.dc(s.a,s.b,s.c,s.d,s.e)},
gk(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gU(){return this.e.f},
gL(){var s=this.e.f
s=s==null?null:s.gL()
return s==null?15:s},
gM(){return B.N},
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
de(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.h()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.b6(s[r],q)&15},
aC(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.de(a):0
else s=r.c6(this.de(0),a)
return s},
bU(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.h()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.b.V(B.c.v(b),0,15)
o=r===4?15:240
n=B.b.a_(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aC(b)},
m(a,b,c){return this.bU(b,c)},
gI(){return this.aC(0)},
sI(a){this.bU(0,a)},
gO(){return this.e.c===2?this.aC(0):this.aC(1)},
sO(a){this.bU(this.e.c===2?0:1,a)},
gN(){return this.e.c===2?this.aC(0):this.aC(2)},
sN(a){this.bU(this.e.c===2?0:2,a)},
gF(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.c7(s.de(0))
else{q=r.c
if(q===2)r=s.aC(1)
else r=q<4?r.gL():s.aC(3)}return r},
sF(a){this.bU(this.e.c===2?1:3,a)},
ga2(){return this.gF()/this.e.gL()},
ga3(){return this.e.c===2?this.aC(0):A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dc){s=A.q(p,A.f(p).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){q=p.e.c
s=J.v(b)
if(s.gk(b)!==q)return!1
if(p.aC(0)!==s.h(b,0))return!1
if(q>1){if(p.aC(1)!==s.h(b,1))return!1
if(q>2){if(p.aC(2)!==s.h(b,2))return!1
if(q>3)if(p.aC(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.dd.prototype={
a4(){var s=this
return new A.dd(s.a,s.b,s.c,s.d)},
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
aP(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.c6(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aP(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.c.v(B.c.V(c,0,255))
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
s=q.fo(r[s])
r=s}return r},
sI(a){var s,r,q=this.d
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
s=p.fn(q[s])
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
s=p.fm(q[s])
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
s=p.c7(q[s])
q=s}return q},
sF(a){var s,r=this.d,q=r.c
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
ga2(){return this.gF()/this.d.gL()},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a7(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dd){s=A.q(p,A.f(p).i("d.E"))
s=A.E(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.E(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.v(b)
if(s.gk(b)!==q)return!1
if(p.aP(0)!==s.h(b,0))return!1
if(q>1){if(p.aP(1)!==s.h(b,1))return!1
if(q>2){if(p.aP(2)!==s.h(b,2))return!1
if(q>3)if(p.aP(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.E(s)},
aD(a){return A.bF(this,null,a,null)},
$iB:1,
$iM:1,
$iF:1}
A.dO.prototype={
a4(){return new A.dO()},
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
gF(){return 0},
sF(a){},
ga2(){return 0},
ga3(){return 0},
gn(){return this},
l(){return!1},
S(a,b){if(b==null)return!1
return b instanceof A.dO},
gG(a){return 0},
gq(a){return new A.a7(this)},
aD(a){return this},
$iB:1,
$iM:1,
$iF:1}
A.iI.prototype={
A(a){return"ImageException: "+this.a}}
A.j6.prototype={
D(a){var s,r=this,q=r.a
if(q===r.c.length)r.ep(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.i(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
b2(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.ep(r)
r=p.c
q=p.a
B.e.aq(r,q,q+s,a)
p.a+=s},
ao(a){var s=this
if(s.b){s.D(B.b.B(a,8)&255)
s.D(a&255)
return}s.D(a&255)
s.D(B.b.B(a,8)&255)},
b3(a){var s=this
if(s.b){s.D(B.b.B(a,24)&255)
s.D(B.b.B(a,16)&255)
s.D(B.b.B(a,8)&255)
s.D(a&255)
return}s.D(a&255)
s.D(B.b.B(a,8)&255)
s.D(B.b.B(a,16)&255)
s.D(B.b.B(a,24)&255)},
ep(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.e.aq(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.P.prototype={
b4(){return"PdfEditReason."+this.b}}
A.e9.prototype={
dv(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.pj(),b0=$.u9(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.e(A.N("Pattern matching error"))
r=A.cj(b6,0)
q=A.cj(b6,4)
p=A.cj(b6,8)
o=A.cj(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.cj(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.cj(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.cj(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.cj(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.im(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.ca()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.ca()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.ca()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.ca()
o=(g^d)>>>0
A.ik(b6,k,a2)
A.ik(b6,j,a3)
A.ik(b6,i,a4)
A.ik(b6,h,o)}}}
A.im.prototype={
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
$S:36}
A.ij.prototype={
$1(a){var s,r,q,p=$.pj(),o=a>>>24,n=p.length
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
A.il.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:14}
A.fU.prototype={
A(a){return this.b.A(0)},
fc(a,b,c){var s=this,r=s.a.bx(a,b),q=r.a,p=r.b,o=new A.iw(),n=new A.iv()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cD(a,b){return this.fc(a,b,0)},
i9(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.is(b)+" RG "+B.c.aI(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.I)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.fc(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.am(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.a.cO(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.e(A.N("Pattern matching error"))
if(typeof f!=="number")return f.P()
if(typeof h!=="number")return A.H(h)
if(typeof i!=="number")return i.P()
if(typeof g!=="number")return A.H(g)
e.bR(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.am(o[l],B.a.gR(o),"l")
s.a+="S\n"}},
i7(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.is(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.I)(a),++q){p=a[q]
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
if(!n)throw A.e(A.N("Pattern matching error"))
if(typeof k!=="number")return k.aa()
p=B.c.aI(B.c.V(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.P()
p=m+k*c
A.a6(j)
this.am(j,p,"m")
if(typeof l!=="number")return A.H(l)
this.am(j+l,p,"l")
s.a+="S\n"}},
i8(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
if(!r)throw A.e(A.N("Pattern matching error"))
n=new A.it(f)
m=new A.iu(f)
h.cD(s,q)
h.cD(f.d+f.b,f.c+f.a)
s=h.b
r=A.is(b)+" rg "+A.is(A.uW(b))+" RG "+B.c.aI(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.am(A.a6(r),A.a6(q),"m")
q=n.$1(16)
r=m.$1(1)
h.am(A.a6(q),A.a6(r),g)
h.bR(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.am(A.a6(r),A.a6(q),g)
h.bR(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.am(A.a6(q),A.a6(r),g)
r=n.$1(5)
q=m.$1(19)
h.am(A.a6(r),A.a6(q),g)
q=n.$1(5)
r=m.$1(15)
h.am(A.a6(q),A.a6(r),g)
r=n.$1(4)
q=m.$1(15)
h.am(A.a6(r),A.a6(q),g)
h.bR(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.am(A.a6(q),A.a6(r),g)
h.bR(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.dq,B.dr,B.dp],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.am(A.a6(j),A.a6(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.am(A.a6(p),A.a6(i),g)}s.a+="S\n"},
bR(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.am(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.am(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.am(c,d,"c")},
am(a,b,c){var s,r,q
this.c=new A.u(a,b)
s=this.a.bx(a,b)
r=this.b
q=B.c.aI(s.a,3)+" "+B.c.aI(s.b,3)+" "+c+"\n"
r.a+=q}}
A.iw.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:40}
A.iv.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:40}
A.it.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:9}
A.iu.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:9}
A.oM.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.d)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cz(m))B.a.E(l,a.Y(m,new A.oL(o,m),n))
return l},
$S:46}
A.oL.prototype={
$1(a){return A.xD(this.a,a,this.b)},
$S:78}
A.np.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.e(B.bI)
s=A.y(h,t.hW)
r=new A.nq(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.I)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.a.p(r.$1(B.c.v(A.aj(n))).a,o)}for(h=this.b.gaS(),q=h.a,n=A.f(h),h=new A.cZ(q.gq(q),h.b,n.i("cZ<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.tl(l)
if(!q.C(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.aF(q,q.r,A.f(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.tl(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.a8(0,new A.no(a))
return a.ap()},
$S:7}
A.nq.prototype={
$1(a){var s,r
this.a.bZ(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.cC(A.b([],t.hd),A.y(r,t.N),A.a0(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:99}
A.no.prototype={
$2(a,b){return A.wy(this.a,A.l(a),t.hW.a(b))},
$S:101}
A.cC.prototype={}
A.bC.prototype={
gcQ(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.e6()
r.d=s
q=s}return q},
gc4(){var s=this.gcQ(),r=B.am.h(0,s)
if(r==null)s=B.dz.C(0,s)?"other":null
else s=r
return s},
gf1(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gcQ()!==3&&!s.cv("Cap")},
cv(a){return!J.D(A.dN(this.a,a,new A.jR(this),t.S),0)},
cH(a){return A.dN(this.a,a,new A.k2(this),t.N)},
bL(a,b){return!J.D(A.dN(this.a,a,new A.jX(this,b),t.S),0)},
gf6(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
giy(){return A.dM(this.a,new A.jU(this))},
dI(a){var s,r=this.a,q=t.S,p=A.dN(r,a,new A.jT(this),q)
if(J.D(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.l(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bm()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.l(p)],t.a),t.n)}},
iE(a){var s,r,q=null,p=this.a,o=A.am(p,16,new A.jV(this),t.H),n=J.v(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.e(A.N("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bE(s,l,k,j)
r=a.aV(Math.min(A.aZ(s),A.aZ(k)),Math.max(A.aZ(l),A.aZ(j)))
if(typeof s!=="number")return s.aW()
if(typeof k!=="number")return A.H(k)
if(typeof l!=="number")return l.aW()
if(typeof j!=="number")return A.H(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
iw(a){var s,r,q,p,o,n,m=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.am(s,32,new A.jS(this,n,a),o))
return m},
fv(a){var s,r,q,p,o,n,m,l=new A.jZ(this,a),k=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.aq(n)
if(m!==0)k.push(n)}return k},
gfu(){return A.am(this.a,12,new A.jY(this),t.V)},
iJ(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.am(s,16,new A.k0(this),r)},
bC(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.cv(p))o.bL(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.jR.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.k2.prototype={
$1(a){var s=this.a
return A.dM(s.a,new A.k1(s,a))},
$S:22}
A.k1.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:6}
A.jX.prototype={
$1(a){var s=this.a
return A.pE(s.a,this.b,new A.jW(s,a),t.S)},
$S:1}
A.jW.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.jU.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:6}
A.jT.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.jV.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.by(r,a,4)},
$S:8}
A.jS.prototype={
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
if(!f)throw A.e(A.N("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.a.bo(j)
i=A.b([r,p,n,l],g)
B.a.bo(i)
return this.c.bE(B.a.gW(j),B.a.gW(i),B.a.gR(j),B.a.gR(i))},
$S:8}
A.jZ.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.am(n,m*8,new A.k_(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.v(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.aV(s.h(l,q),s.h(l,q+1))
B.a.E(n,A.b([p.a,p.b],o))}return n},
$S:8}
A.k_.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.by(r,a,q*2)},
$S:8}
A.jY.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.a.gR(A.by(q,a,3))
r=A.at("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s").dz(r.giy())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.yl(s)},
$S:44}
A.k0.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.ak(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:1}
A.mH.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gc4()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.cv("IRT")
r=a.dI("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.cH("Contents")
p=A.at("\\r\\n|\\r")
o=A.b4(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.iE(n)
l=a.iw(n)
n=a.fv(n)
k=e==="drawing"?a.gfu():1
j=a.iJ()
i=a.cH("T")
h=A.to(a.cH("M"))
if(h==null)h=A.to(a.cH("CreationDate"))
g.c.m(0,q,A.ah(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gf1(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:10}
A.lu.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.aT(new A.a_(r,A.f(r).i("a_<1>")),j),r.E(0,s.a),r=A.aF(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.e(B.a6)
if(!A.i5(l,a,p,new A.lq(s,p)))throw A.e(B.a6)}r=s.a
if(r.a!==0)A.xH(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.r(new A.cr("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.b3(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.I)(k),++n)A.we(l,a,o,k[n])},
$S:3}
A.lq.prototype={
$1(a){var s,r,q,p
if(a.gc4()==null)throw A.e(B.a6)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gf1())A.r(B.bF)
r=A.at("\\r\\n|\\n")
q=!1
if(a.bL("Contents",A.b4(s,r,"\r")))if(a.bL("M",A.tw(new A.b7(Date.now(),0,!1)))){if(a.cv("RC")){p=B.b8.fY(s,0,s.length)
r=p==null?s:p
r=a.bL("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.b4(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.r(B.bA)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.e(B.bp)},
$S:10}
A.lv.prototype={
$1(a){return J.D(t.d2.a(a).h(0,"kind"),"highlight")},
$S:117}
A.mO.prototype={
$1(a){var s,r,q,p=this,o=a.dI(a.gcQ()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.dI("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:10}
A.mP.prototype={
$2(a,b){A.l(a)
return A.l(b)-a},
$S:6}
A.mQ.prototype={
$1(a){return a.bC(0)},
$S:10}
A.lf.prototype={
$1(a){return B.am.h(0,A.l(a))===this.a},
$S:0}
A.lg.prototype={
$0(){return A.r(B.v)},
$S:34}
A.lh.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.b.a1(J.aq(this.c),2)],t.a),t.S)+1},
$S:1}
A.li.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.lj.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.lk.prototype={
$2(a,b){A.ao(a)
A.ao(b)
if(b.length!==0&&!this.a.bL(a,b))throw A.e(B.v)},
$S:75}
A.ll.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.lX.prototype={
$1(a){return this.a.Y(this.b,new A.lZ(this.c,t.aG.a(a)),t.o)},
$S:84}
A.lZ.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.i5(s,a,o,new A.lY(p,o))},
$S:2}
A.lY.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:10}
A.lV.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gc4()==null||b.gf6())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:35}
A.lW.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gf6())throw A.e(B.v)},
$S:35}
A.mG.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.bs(s==null?""+b:s,null)},
$S:6}
A.mg.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.dL.prototype={}
A.kL.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.e(B.bs)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.ar(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
cL(a,b){var s=this.e,r=new A.u(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).Y(b,new A.kM(this),t.R)
s.m(0,r,q)
s=q}else s=q
return s},
bh(){var s,r,q,p,o,n,m,l,k=this.c
k=A.q(new A.aB(k,A.f(k).i("aB<2>")),t.nP)
B.a.E(k,this.d)
s=k.length
r=t.a
q=t.n
p=0
for(;p<k.length;k.length===s||(0,A.I)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.ag(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.kM.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.b3(s,a)},
$S:15}
A.lF.prototype={
$1(a){return A.l(a)+1},
$S:1}
A.lG.prototype={
$0(){return 0},
$S:12}
A.lI.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.fF(r.b,a,r.c,null)
s=A.T(a)
B.a.E(r.d,new A.a9(a,s.i("c(1)").a(new A.lO(r.a)),s.i("a9<1,c>")))},
$S:25}
A.lO.prototype={
$1(a){var s
A.l(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.lJ.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.v(a)
if(s.gJ(a))return
A.y1(r.b,r.c,a,new A.lK(a,r.d),b)
B.a.E(r.e,s.aT(a,new A.lL(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:66}
A.lK.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.v(s),q=0;q<r.gk(s);++q)p.push(q)
A.fF(a,p,this.b,null)},
$S:23}
A.lL.prototype={
$1(a){var s
A.l(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.lM.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.bw(a)
for(r=A.T(s),q=r.c,r=r.i("c5<1>"),p=0;p<s.length;p+=20){o=new A.c5(s,p,null,r)
o.dV(s,p,null,q)
b.$1(o.cG(0,20).bw(0))}},
$S:70}
A.lN.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.aa(a),q=r.gq(a),p=n.b;q.l();){o=q.gn()
if(!p.C(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.by(a,p.gbD(p)),n.d)},
$S:71}
A.lH.prototype={
$1(a){var s,r
t.L.a(a)
s=A.y3(this.a,a)
r=A.T(a)
B.a.E(this.b,new A.a1(a,r.i("p(1)").a(new A.lE(s)),r.i("a1<1>")))
this.c.$2$isTidy(s,!0)},
$S:25}
A.lE.prototype={
$1(a){return!J.qB(this.a,A.l(a))},
$S:0}
A.nd.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(S)").a(c)
return A.ae(A.dK(this.a),new A.ne(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:73}
A.ne.prototype={
$1(a){A.fF(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(S)")}}
A.nc.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.v(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gk(s);++n){if(o)A.tE(a,n)
if(a.Y(n,new A.n9(q),p))B.a.p(c,n)
A.tI(a,n,null)}m=a.ap()
p=e.d
l=e.e
k=A.u4(m,new A.na(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.ar(o.a,new A.bl(k,null))
B.a.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.w(p.$1$3(j,c,new A.nb(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.l();){f=p.gn()
A.fF(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.tB(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:23}
A.n9.prototype={
$1(a){return A.oc(this.a,a)},
$S:0}
A.na.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.n8(),t.p)},
$S:14}
A.n8.prototype={
$1(a){return a.ap()},
$S:7}
A.nb.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.al(this.a,0,t.S),r=J.w(s.a),q=s.b,s=new A.Q(r,q,A.f(s).i("Q<1>")),p=this.b,o=this.c,n=J.v(o);s.l();){m=s.c
m=m>=0?new A.u(q+m,r.gn()):A.r(A.U())
l=m.b
m=A.fI(a,m.a,!1)
k=A.fI(p,n.h(o,l),!0)
if(!A.tO(A.qi(m),A.qi(k)))j.push(l)}return j},
$S:24}
A.nh.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.fF(p,o,a,null)
s=A.rZ(a)
if(s===0)return B.a8
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.fI(a,q,!1))
for(q=0;q<o.length;++q)A.tE(a,q)
return A.ae(A.dK(p.a),new A.ng(a,o,s,r),t.L)},
$S:24}
A.ng.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.fF(m.a,k,a,null)
if(A.rZ(a)===m.c)return B.a8
l=A.b([],l)
for(k=A.al(s,0,t.S),s=J.w(k.a),q=k.b,k=new A.Q(s,q,A.f(k).i("Q<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.u(q+o,s.gn()):A.r(A.U())
r=o.a
n=A.fI(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.u5(n,p[r]))l.push(o.b)}return l},
$S:24}
A.mh.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.aq(s.d),s.e],t.a),t.S)},
$S:1}
A.mS.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.Y(p,new A.mR(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.D(r,0))throw A.e(B.aE)
try{n.j("FPDFPage_InsertObject",A.b([a,A.mA(n,r,s.bl(0,s.gbv()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.r(B.A)}finally{m.j("FPDF_CloseXObject",A.b([A.l(r)],l),t.n)}},
$S:2}
A.mR.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.b3(s,a)},
$S:72}
A.lS.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.oc(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gX()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gX()],s),r)
this.b.p(0,this.c)},
$S:3}
A.m9.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.am(q,16,new A.m8(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.b.a9(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.m8.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:3}
A.mL.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.e(B.ah)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.y(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.al(m,0,l),j=J.w(k.a),i=k.b,k=new A.Q(j,i,A.f(k).i("Q<1>"));k.l();){h=k.c
h=h>=0?new A.u(i+h,j.gn()):A.r(A.U())
g=h.a
f=h.b
if(f.a===0&&!p.u(f.b))p.m(0,f.b,g)
else B.a.p(n,g)}if(!(m.length===q&&new A.aA(p,p.$ti.i("aA<1,2>")).ab(0,new A.mJ()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.hZ(e))k.push(e)
d=A.qU(new A.a1(k,t.gw.a(p.gbi()),t.o4),a6)
if(d!=null)throw A.e(A.bi(B.d7,a2,a2,B.f,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.e(A.bi(B.d8,a2,a2,B.f,a2,B.a.gW(k)+1))
if(k.length!==0)return A.pU(s,m)}c=A.rY(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.u(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.a.E(a3,c)
b=A.tm(a7,a3)
a3=A.aT(n,a6)
a3.E(0,b)
for(a4=A.al(m,0,l),a5=J.w(a4.a),a6=a4.b,a4=new A.Q(a5,a6,A.f(a4).i("Q<1>"));a4.l();){o=a4.c
o=o>=0?new A.u(a6+o,a5.gn()):A.r(A.U())
a=o.a
f=o.b
a0=f.c
if(!a3.C(0,a)&&B.b.a9(a0,4)===0)continue
A.t4(a7,a,s.cL(f.a,f.b),a0)}a1=b.a===0?a7.ap():A.yS(a7.ap(),new A.mK(s))
a3=s.c
return A.u8(a1,a7,new A.aB(a3,A.f(a3).i("aB<2>")))},
$S:7}
A.mJ.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:77}
A.mK.prototype={
$0(){var s=this.a
return A.ae(A.ar(s.a,B.a.gW(s.b)),new A.mI(),t.p)},
$S:14}
A.mI.prototype={
$1(a){return a.ap()},
$S:7}
A.mF.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.m1.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.tm(a,A.rY(o,n,A.cU(n.length,t.S),a,!0))
for(n=A.al(n,0,t.aK),s=J.w(n.a),r=n.b,n=new A.Q(s,r,A.f(n).i("Q<1>"));n.l();){q=n.c
q=q>=0?new A.u(r+q,s.gn()):A.r(A.U())
p=q.b
A.t4(a,q.a,o.cL(p.a,p.b),p.c)}o=o.c
return A.u8(a.ap(),a,new A.aB(o,A.f(o).i("aB<2>")))},
$S:7}
A.ex.prototype={}
A.bL.prototype={
im(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.jn(e,this)
p=new A.jo(e,this)
o=J.v(a)
n=Math.max(J.qC(q.$1(o.h(a,0))),0)
m=Math.min(J.qA(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.qC(p.$1(o.h(a,1))),0)
k=Math.min(J.qA(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.jm.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.v(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.e(A.N("Pattern matching error"))
n.toString
r=B.c.v(A.aj(n))
q=A.b([],t.u)
p.toString
s=J.w(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.aj(m))}s=this.a
o.toString
l=B.c.v(A.aj(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.bL(r,q,s[l])},
$S:58}
A.jn.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:9}
A.jo.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:9}
A.fB.prototype={
gio(){return""+this.c+":"+this.d},
gc4(){var s=B.l.h(0,this.f)
s.toString
return s},
git(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="comboBox"){s=B.l.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gc0(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gX(),q.e],t.a),t.S)
q.r!==$&&A.e6()
q.r=r
p=r}return p},
gdF(){return(this.gc0()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gfa(){var s=B.l.h(0,this.f)
s.toString
return s==="text"&&(this.gc0()&4096)!==0},
gdE(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gX(),this.e],t.a),t.S)!==0},
gaU(){var s,r=this,q=r.w
if(q===$){s=A.dM(r.a.a,new A.l4(r))
r.w!==$&&A.e6()
r.w=s
q=s}return q},
giK(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.dM(this.a.a,new A.l6(this)):""},
gdK(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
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
if(k===0){k=r.e=q.cE(m)
if(k===0)A.r(B.U)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.dM(q,new A.l5(i,l)));++l}j=s}else j=B.f
i.x!==$&&A.e6()
h=i.x=j}return h},
gcI(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.gdK(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cE(n)
if(k===0)A.r(B.U)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.dM(o,new A.l7(j))},
gij(){return A.am(this.a.a,4,new A.l3(this),t.jX)},
hj(a){return!J.D(A.dN(this.a.a,a,new A.kZ(this),t.S),0)},
geq(){return A.dN(this.a.a,"MaxLen",new A.l0(this),t.I)},
hw(){var s,r,q,p=this
if(p.gdF()||(p.gc0()&8388608)!==0)return null
p.dl(B.h.aa("i",5000))
s=p.a
r=s.a
q=A.dM(r,new A.l1(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gX()],t.a),t.S)
return q>0&&q<5000?q:null},
d2(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gX(),this.e],t.a),t.S)===0)throw A.e(A.bi(B.cM,null,this.gaU(),B.f,null,null))},
dl(a){var s,r,q=this
q.d2()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gX(),q.b],t.a),t.S)
A.pE(r,a,new A.l2(q),t.o)},
hH(a){var s,r,q,p,o=this
if(o.gdE()===a)return
o.d2()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gX(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gX()],q),p)
if(o.gdE()===a)return
s=o.gc4()==="radioButton"&&!a?B.cO:B.aX
throw A.e(A.bi(s,null,o.gaU(),B.f,null,null))},
fQ(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.gdK(),h=B.a.bH(i,a)
if(h<0){i=B.l.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gc0()&262144)===0)throw A.e(A.eu('"'+a+'" is not one of the choices of "'+k.gaU()+'".'))
return k.eB(a)}k.d2()
if((k.gc0()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cE(n)
if(l===0)A.r(B.U)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gX(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gX()],r),q)
if(k.gcI()!==a)throw A.e(A.bi(B.aX,null,k.gaU(),B.f,null,null))},
eB(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.at("[\u2018\u2019\u201a\u2032]")
l=A.b4(a,l,"'")
s=A.at("[\u201c\u201d\u201e\u2033]")
l=A.b4(l,s,'"')
s=A.at("[\u2010-\u2015\u2212]")
l=A.b4(l,s,"-")
s=A.at("[\xa0\u2000-\u200a\u202f]")
l=A.b4(l,s," ")
s=A.at("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
l=A.b4(l,s,"")
l=A.b4(l,"\u2026","...")
s=A.at(m)
r=o.gfa()?"\r":" "
q=A.b4(l,s,r)
if(o.gcI()===q)return
if(!o.fO(q)){l=o.git()?B.cQ:B.aY
throw A.e(A.bi(l,n,o.gaU(),B.f,n,n))}p=o.geq()
if(p!=null&&new A.cx(q).gk(0)>p)throw A.e(A.bi(B.cR,n,o.gaU(),B.f,p,n))
o.dl(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gX()],t.a),t.S)
l=o.gcI()
s=A.at(m)
l=A.b4(l,s,"\n")
s=A.at(m)
if(l!==A.b4(q,s,"\n"))throw A.e(A.bi(B.cS,n,o.gaU(),B.f,n,n))},
fO(a){var s,r,q,p=new A.kY()
if(new A.cx(a).Z(0,new A.kT(p)))return!1
s=t.mO
r=s.i("a1<d.E>")
q=A.aT(new A.a1(new A.cx(a),s.i("p(d.E)").a(new A.kU(p)),r),r.i("d.E"))
if(q.a===0)return!0
p=new A.kW(this)
return q.ab(0,new A.kV(p.$1(" "),p))}}
A.l4.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gX(),s.e,a,b],t.a),t.S)},
$S:6}
A.l6.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gX(),s.e,a,b],t.a),t.S)},
$S:6}
A.l5.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gX(),s.e,this.b,a,b],t.a),t.S)},
$S:6}
A.l7.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gX(),s.e,a,b],t.a),t.S)},
$S:6}
A.l3.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gX(),r.e,a],t.a),t.S)===0)return null
s=B.a.gcM(A.by(p,a,1))
return s>0?s:null},
$S:89}
A.kZ.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.l0.prototype={
$1(a){var s=this.a
return A.am(s.a.a,4,new A.l_(s,a),t.I)},
$S:39}
A.l_.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.v(B.a.gcM(A.by(q,a,1)))
return s>0?s:null},
$S:39}
A.l1.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gX(),s.b,a,b],t.a),t.S)},
$S:6}
A.l2.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gX(),s.b,a],t.a),t.n)},
$S:2}
A.kY.prototype={
$1(a){return a<127},
$S:0}
A.kT.prototype={
$1(a){var s
A.l(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.kU.prototype={
$1(a){return!this.a.$1(A.l(a))},
$S:0}
A.kW.prototype={
$1(a){var s,r=this.a
r.dl(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gX()],t.a),t.S)
return A.tD(s,new A.kX(r))},
$S:112}
A.kX.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gX(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.kV.prototype={
$1(a){return!A.u5(this.a,this.b.$1(A.dP(A.l(a))))},
$S:0}
A.nf.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.oc(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gX()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gX()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gX()],s),r)}},
$S:2}
A.oR.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.d),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cz(r))continue
A.q5(a,r,new A.oP(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.D(o[s].h(0,"page"),r))break A
A.q5(a,r,new A.oQ(p,a,r,o))}++r}return o},
$S:46}
A.oP.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.pV(s.b,a,q,new A.oO(s.d,q,r,A.b3(r,a)))},
$S:2}
A.oO.prototype={
$1(a){var s,r,q,p=this,o=a.gaU(),n=a.f,m=B.l.h(0,n)
m.toString
s=A.q6(p.c,a.e,p.d)
r=a.gcI()
q=B.l.h(0,n)
q.toString
if(q!=="checkBox"){n=B.l.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.gdE()
B.a.p(p.a,A.ah(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.giK(),"options",a.gdK(),"isReadOnly",a.gdF(),"isMultiline",a.gfa(),"fontSize",a.gij()],t.N,t.X))},
$S:26}
A.oQ.prototype={
$1(a){var s=this
A.pV(s.b,a,s.c,new A.oN(s.a,s.d))},
$S:2}
A.oN.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.l.h(0,a.f)
s.toString
if(s==="text"){s=a.geq()
if(s==null)s=a.hj("T")?null:a.hw()}else s=null
r.m(0,"maxLength",s)
return s},
$S:26}
A.nN.prototype={
$1(a){return isFinite(A.a6(a))},
$S:27}
A.nQ.prototype={
$1$1(a,b){var s=this
b.i("0(S)").a(a)
return A.ae(A.ar(s.a,s.b),new A.nR(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:130}
A.nR.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.bC)
s=this.a
if(s.length!==0)A.ww(a,s)
a.dw()
s=this.b
new A.a_(s,A.f(s).i("a_<1>")).a8(0,a.gi0())
return this.c.$1(a)},
$S(){return this.d.i("0(S)")}}
A.nT.prototype={
$2(a,b){var s,r,q,p,o=A.y(t.S,t.fu)
for(s=J.w(t.Y.a(b)),r=this.a;s.l();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.vR(a,q,p))}return o},
$S:141}
A.nW.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.nY(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.u(s.d.length===0?p:A.u4(p,new A.nZ(r),!1),o)},
$S:143}
A.nY.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gJ(p)){s=q.c
s=new A.a_(s,A.f(s).i("a_<1>"))}else s=p
r=q.a.$2(a,s)
A.wf(a,q.c,p)
a.dw()
return new A.u(a.ap(),r)},
$S:59}
A.nZ.prototype={
$0(){return this.a.$1$1(new A.nX(),t.p)},
$S:14}
A.nX.prototype={
$1(a){return a.ap()},
$S:7}
A.nU.prototype={
$2(a,b){t.Y.a(b)
return A.ae(A.ar(this.a,new A.bl(a,this.b.b)),new A.nV(this.c,b),t.e5)},
$S:60}
A.nV.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:41}
A.nS.prototype={
$1(a){var s,r,q,p
A.l(a)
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
if(A.tO(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.f7(r,q)
s=q}else s=!0
return s},
$S:0}
A.nO.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:41}
A.nP.prototype={
$2(a,b){var s,r
A.l(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.f7(s,r))throw A.e(A.bi(B.cT,null,null,B.f,null,a+1))},
$S:62}
A.aG.prototype={
fG(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.Y(b,new A.kw(a),t.R),f=A.fI(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.I)(c),++p){for(o=A.q2(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.a.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.I)(c),++p)for(s=A.q2(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.I)(s),++l){q=s[l]
B.e.aG(f,q.a,q.b,0)}s=A.qi(f)
this.b!==$&&A.ic()
this.b=s},
f7(a,b){t.W.a(a)
return A.cU(a.length,t.S).Z(0,new A.kx(this,a,b))}}
A.kw.prototype={
$1(a){return A.b3(this.a.a,a)},
$S:15}
A.kx.prototype={
$1(a){var s,r
A.l(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
if(!s[a].c.gf8()){s=this.a.a
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=this.c.a
if(!(a<r.length))return A.a(r,a)
r=s===r[a]
s=r}else s=!1
return s},
$S:0}
A.lb.prototype={
$2(a,b){var s,r,q,p,o,n
A.l(a)
t.W.a(b)
for(p=J.w(b),o=this.a,n=this.b;p.l();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.tY(n,r))}A.wh(n,a,b,o,this.c.C(0,a))},
$S:63}
A.lp.prototype={
$1(a){var s=this
A.pV(s.a,a,s.b,new A.lo(s.c,s.d,s.e))},
$S:2}
A.lo.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.gdF())A.r(A.bi(B.cN,null,a.gaU(),B.f,null,null))
q=r.b
p=r.c
r=a.f
o=B.l.h(0,r)
o.toString
if(o!=="checkBox"){o=B.l.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.r(A.eu('"'+a.gaU()+'" can only be ticked or not.'))
a.hH(p)}else{if(q==null)A.r(A.eu('"'+a.gaU()+'" needs text.'))
o=B.l.h(0,r)
o.toString
if(o!=="comboBox"){r=B.l.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.fQ(q)
else a.eB(q)}}catch(n){r=A.aI(n)
if(r instanceof A.L){s=r
if(s.a!==B.aY)throw A.e(s.eX(A.b([a.gio()],t.s)))
this.c.m(0,l,s)}else throw n}m.ag(0,l)},
$S:26}
A.le.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.b3(a,a1)
for(s=J.w(d.b),r=d.d,q=t.a,p=t.n,o=!d.c,n=!0;s.l();){m=s.gn()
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
if(!j)throw A.e(A.N("Pattern matching error"))
e=a0.bl(f,i,h,g)
if(!o||A.rR(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.tM(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.mA(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.r(B.A)},
$S:3}
A.lQ.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.b3(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.aa(s),q=r.gq(s);q.l();){p=q.gn()
for(o=A.rR(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){l=o[m]
k=l.b
if(p.im(k))a3.push(new A.u(l.a,k))}}if(a3.length===0)return B.a1
j=A.qa(a0,a4,0,!0)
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
if(!n)throw A.e(A.N("Pattern matching error"))
o=r.h(0,h)
o.toString
a1.j("FPDFPage_InsertObject",A.b([a4,A.mA(a1,o,a2.bl(d,g,f,e))],q),p)}c=A.qa(a0,a4,0,!0)
a0=A.a0(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.I)(a3),++m){s=a3[m]
b=A.q2(a2,s.b,-1)
if(b.length!==0&&B.a.ab(b,new A.lP(j,c)))a0.p(0,s.a)}return a0},
$S:64}
A.lP.prototype={
$1(a){return A.xf(this.a,this.b,t.k.a(a))},
$S:65}
A.mU.prototype={
$1(a){return B.c.v(B.c.V(a,0,600))},
$S:28}
A.pa.prototype={
$1(a){return!this.a.C(0,A.l(a))},
$S:0}
A.pc.prototype={
$1(a){A.l(a)
return this.a.bj(this.b).C(0,A.ds(this.c.h(0,a)))},
$S:0}
A.p9.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.t))return b
this.a.m(0,a.a,b)
return a},
$S:67}
A.pd.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.aT(A.mC(this.a,a),t.S),r.E(0,b),r=A.aF(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
s.push(new A.t(p==null?q.a(p):p))}return s},
$S:68}
A.pb.prototype={
$1(a){return!this.a.$1(A.l(a))},
$S:0}
A.mp.prototype={
$1(a){var s=this.a.h(0,A.l(a))
return J.D((t.G.b(s)?s:B.x).h(0,"Type"),"/OCG")},
$S:0}
A.L.prototype={
eX(a){var s=this
return new A.L(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
A(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.J(r==null?"":r)}}
A.bl.prototype={}
A.S.prototype={
gX(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.ck(512)
r=n.ak(s,4)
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
dw(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.ag(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
bZ(a){A.l(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.e(A.eu("There is no page "+(a+1)+"."))},
Y(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.D(s,0))throw A.e(A.bi(B.dk,null,null,B.f,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.l(s)],q),t.n)}},
cz(a){return A.am(this.a,8,new A.j5(this,a),t.y)},
hZ(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bz(a){var s,r,q=this.a,p=this.b,o=q.dS(p,a)
if(o==null)throw A.e(B.F)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.wW(o))throw A.e(B.bl)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.fP(o)
return o},
ap(){return this.bz(!1)},
fP(a){var s,r=this,q=null
try{q=A.ae(A.ar(r.a,new A.bl(a,r.d)),new A.j4(r),t.I)}catch(s){if(!(A.aI(s) instanceof A.L))throw s}if(J.D(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.e(B.bH)},
bh(){var s,r,q,p,o=this
o.dw()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.j3.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.j5.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.j4.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:43}
A.oS.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.e(B.bB)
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
if(!q)throw A.e(A.N("Pattern matching error"))
return new A.bw(m,n,o,p,B.b.a9(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:15}
A.ok.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.ol(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.b.V(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.tx(a0),b=l.$1(16),a=A.i4(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.i4(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.xy(r,q)}else r=!1
q=A.yr(a0)
p=this.b.a
p=A.x5(p)||A.wU(p)
return A.ah(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:38}
A.ol.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.aV.prototype={
gf8(){return A.cU(this.b*this.c,t.S).ab(0,new A.jd(this))}}
A.jd.prototype={
$1(a){var s=this.a.a,r=A.l(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.oi.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.ak(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bm()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.P()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.e8(k,r,q[p])
p=i
if(typeof p!=="number")return p.P()
q=h.c
r=i
if(typeof r!=="number")return r.P();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.e8(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.P()
J.e8(k,r+2,B.e.h(h.c,i))
r=i
if(typeof r!=="number")return r.P()
q=h.c
p=i
if(typeof p!=="number")return p.P()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.e8(k,r+3,q[p])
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
if(J.D(s,0))throw A.e(B.bx)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.l(s)],q),p)===0)throw A.e(B.T)}finally{m.j("FPDFBitmap_Destroy",A.b([A.l(s)],q),t.n)}},
$S:3}
A.oj.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.oC.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.Y(0,new A.oB(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.e(B.T)
return s},
$S:43}
A.oB.prototype={
$1(a){A.tN(this.a,a,this.b,B.aN)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.r(B.A)},
$S:3}
A.mB.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.oh.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.nm.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.by(s,a,4)},
$S:8}
A.od.prototype={
$1(a){return A.i9(this.a,this.b,A.l(a))},
$S:0}
A.o6.prototype={
$1(a){return A.oc(this.a,a)},
$S:0}
A.o7.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.jc(m,A.b([l],t.t),new A.o2(m,a,k),j)
q=n.d
p=t.P
a.Y(0,new A.o3(m,q),p)
s=a.Y(0,new A.o4(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.D(r,0))throw A.e(B.aC)
try{k.Y(l,new A.o5(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.l(r)],o),t.n)}},
$S:45}
A.o2.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.o3.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.q1(n,a,new A.o1(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.r(B.A)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.e(B.aC)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:3}
A.o1.prototype={
$1(a){var s=this.a
return s==null?!A.i9(this.b,this.c,a):!s.C(0,a)},
$S:0}
A.o4.prototype={
$1(a){return A.b3(this.a,a)},
$S:15}
A.o5.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.q1(n,a,new A.o_(n,a))
else A.ta(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.ht(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.o0(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.l(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.r(B.A)},
$S:3}
A.o_.prototype={
$1(a){return A.i9(this.a,this.b,a)},
$S:0}
A.o0.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.nv.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.b3(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.gX()],d),c)
s=A.b([],t.lU)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.i9(g,a,p)){n=q==null?null:q.C(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.q6(g,m,f)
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
i=l[3]}if(!k)throw A.e(A.N("Pattern matching error"))
g.j("FPDFPage_CloseAnnot",A.b([m],d),c)
n=new A.nw(Math.min(4,4000/Math.max(A.aZ(j),A.aZ(i))))
k=n.$1(j)
if(typeof k!=="number")return k.bm()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.bm()
k=k<1}else k=!0
if(k)continue
h=A.q9(g,n.$1(j),n.$1(i),new A.nt(o,n,f,g,e,a),!1)
if(!h.gf8())B.a.p(s,new A.u(h,f.bl(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.gX()],d),c)
return s},
$S:145}
A.nw.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:28}
A.nt.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gbF()),o=r.$1(q.gbv())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.gX(),a,s.f,J.e7(r.$1(q.b)),J.e7(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.nu.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.q1(j,a,new A.ns(j,a))
else A.ta(j,a,k)
for(k=J.w(l.c),q=t.a,p=t.n,o=l.d;k.l();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.tY(o,m)
try{A.tM(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.l(r)],q),p)}}},
$S:3}
A.ns.prototype={
$1(a){return A.i9(this.a,this.b,a)},
$S:0}
A.nK.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.A)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.A)},
$S:3}
A.p0.prototype={
$1(a){var s,r
A.l(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.nC.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(h.a){r=h.c
B.e.aG(h.b.ak(a,r),0,r,255)}r=h.b
q=h.d
p=h.e
o=t.a
s=r.j("FPDFBitmap_CreateEx",A.b([q,p,4,a,q*4],o),t.S)
if(J.D(s,0))throw A.e(B.ag)
try{h.f.$1(s)}finally{r.j("FPDFBitmap_Destroy",A.b([A.l(s)],o),t.n)}o=h.c
n=new Uint8Array(A.K(r.ak(a,o)))
for(r=n.length,m=n.$flags|0,l=0;l<o;l+=4){if(!(l<r))return A.a(n,l)
k=n[l]
j=l+2
if(!(j<r))return A.a(n,j)
i=n[j]
m&2&&A.i(n)
n[l]=i
n[j]=k}return new A.aV(n,q,p)},
$S:16}
A.on.prototype={
$1(a){var s
A.l(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.nE.prototype={
$1(a){return A.qa(this.a,a,this.b,this.c)},
$S:47}
A.nD.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gX()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gX(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gX()],n),m)}},
$S:2}
A.nF.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.e.aG(p.ak(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.D(s,0))throw A.e(B.ag)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.l(s)],r),t.n)}return new Uint8Array(A.K(p.ak(a,q)))},
$S:47}
A.nz.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.ah)
s=this.a
s.a8(0,new A.ny(a,s,this.b))
return a.ap()},
$S:7}
A.ny.prototype={
$2(a,b){var s
A.l(a)
t.H.a(b)
s=this.a
s.bZ(a)
if(this.b.a>1&&!s.cz(a))return
s.Y(a,new A.nx(this.c,a,b),t.o)},
$S:48}
A.nx.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.b3(c,a5),a0=J.v(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.r(A.N(d))
r=Math.max(A.aZ(s),0)
q=Math.max(A.aZ(a2),0)
if(typeof s!=="number")return s.P()
if(typeof a3!=="number")return A.H(a3)
p=Math.min(s+a3,a.gbF())
if(typeof a2!=="number")return a2.P()
if(typeof a4!=="number")return A.H(a4)
o=Math.min(a2+a4,a.gbv())
a0=p-r
if(!(a0>=3&&o-q>=3))A.r(A.bi(B.da,e,e,B.f,e,this.b+1))
n=a.bl(r,q,a0,o-q)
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
if(!a1)A.r(A.N(d))
if(typeof j!=="number")return j.P()
if(typeof h!=="number")return A.H(h)
if(typeof l!=="number")return A.H(l)
g=j+h+l
if(typeof i!=="number")return i.P()
if(typeof m!=="number")return A.H(m)
if(typeof k!=="number")return A.H(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.eV.prototype={}
A.nM.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="FPDF_GetPageCount",a0=a4.a,a1=a4.b,a2=t.a,a3=t.S
if(a0.j("FPDF_GetFormType",A.b([a1],a2),a3)===2)throw A.e(B.ah)
n=a0.j("FPDF_GetSecurityHandlerRevision",A.b([a1],a2),a3)>=0
s=A.bf(a4.bz(!0))
r=n?A.bf(a4.ap()):s
q=A.qk(s)
m=t.gi
p=new A.ky(A.b([],t.jY),A.y(a3,t.X),new A.iV(A.y(a3,m),A.a0(a3),A.a0(a3),A.a0(a3),A.y(a3,m),A.y(a3,m)))
m=t.db
l=A.y(a3,m)
for(k=b.a,j=k.length,i=b.b,h=0;h<k.length;k.length===j||(0,A.I)(k),++h){g=k[h]
f=g.a
if(f<0||f>=a0.j(a,A.b([a1],a2),a3))A.r(A.eu("There is no page "+(f+1)+"."))
if(J.aq(q)!==a0.j(a,A.b([a1],a2),a3))throw A.e(A.cJ("The pages are not in order."))
l.m(0,f,a4.Y(f,new A.nL(i,g,A.xC(s,J.W(q,f)),f,a4,s,r,q,p),m))}try{A.yR(p.c,p.b,r,q,s)}catch(e){a0=A.aI(e)
if(a0 instanceof A.ab){o=a0
throw A.e(A.cJ(o.a))}else throw e}d=n?A.xp(i,b.c,r,p.a):A.xz(r,p.a)
c=A.y5(r,p,d)
A.wz(i,new A.bl(c,b.c.b),l)
return c},
$S:7}
A.nL.prototype={
$1(a){var s=this,r=s.a,q=s.b,p=s.c,o=s.d,n=new A.eV(o,A.z3(r,A.ia(r,a),q.b,p),q.c)
q=s.w
if(!(o>=0&&o<q.length))return A.a(q,o)
A.wx(s.e,a,p,s.f,s.r,q[o],n,s.x)
return A.wL(r,a,n)},
$S:76}
A.ky.prototype={
aR(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.j7(B.Q,r<32768?r+64:p)
B.ea.ic(A.iK(c,B.D,p,p),q,p,!1,15)
B.a.p(s,new A.fk(q.bJ(),b))
return new A.t(-s.length)}}
A.lr.prototype={
$1(a){A.l(a)
return a<0||a>=this.a.length},
$S:0}
A.lw.prototype={
$1(a){var s=A.y(t.N,t.X),r=this.b.h(0,a)
if(r instanceof A.t)r=this.a.h(0,r.a)
if(t.G.b(r))s.E(0,r)
return s},
$S:49}
A.ls.prototype={
$1(a){return B.c.aI(A.a6(a),4)},
$S:11}
A.lt.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.ms.a(a)
s=g.a
r=g.c
do q="NewText"+s.a++
while(r.u(q))
s=t.N
p=A.y(s,t.A)
for(o=a.c,n=A.aT(o,s),n=A.aF(n,n.r,A.f(n).c),m=g.d,l=t.X,k=n.$ti.c;n.l();){j=n.d
if(j==null)j=k.a(j)
p.m(0,j,m.aR(0,A.y(s,l),B.n.a7(j)))}g.b.a=!0
n=A.bZ(a.a,s,l)
k=A.y(s,t.ls)
for(o=A.al(o,0,s),j=J.w(o.a),i=o.b,o=new A.Q(j,i,A.f(o).i("Q<1>"));o.l();){h=o.c
h=h>=0?new A.u(i+h,j.gn()):A.r(A.U())
k.m(0,"u"+(h.a+1),p.h(0,h.b))}n.m(0,"CharProcs",k)
n.m(0,"ToUnicode",m.aR(0,A.y(s,l),a.b))
r.m(0,q,n)
return q},
$S:79}
A.mD.prototype={
$1(a){var s,r
A.l(a)
s=this.a.a
r=s.gb_()
if(!(a>=0&&a<r.length))return A.a(r,a)
return A.tR(s,r[a])},
$S:0}
A.mx.prototype={
$1(a){var s
A.l(a)
s=this.a.a.gb_()
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:80}
A.my.prototype={
$1(a){t.a7.a(a)
return a.a==="BDC"&&a.b.length>1},
$S:81}
A.mz.prototype={
$1(a){var s
if(a.a==="BDC"){s=A.iO(a.b,t.v)
s=(s==null?null:s.a)===B.H}else s=!1
if(s){s=B.a.gR(a.b)
s=B.h.av(B.j.a5(A.Y(this.a.a.a,s.b,s.c)),1)}else s=null
return s},
$S:82}
A.ld.prototype={
$1(a){var s=this.a
return A.ah(["Type","/XObject","Subtype","/Image","Width",""+s.b,"Height",""+s.a,"BitsPerComponent","8","ColorSpace",a],t.N,t.X)},
$S:49}
A.lc.prototype={
$1(a){return A.l(a)<255},
$S:0}
A.nj.prototype={
$1(a){return A.l(a)!==this.a.a},
$S:0}
A.nk.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:83}
A.ni.prototype={
$1(a){return this.a.u(B.h.av(A.ao(a),1))},
$S:50}
A.mu.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.Y(0,new A.mt(s,o),t.P)
m=A.bf(a.ap())
o=m.h(0,B.a.gW(A.qk(m)))
o.toString
r=t.f
o=r.a(o).h(0,"Annots")
q=o instanceof A.t?m.h(0,o.a):o
q.toString
o=t.j
o.a(q)
n=this.c.b
l=A.f(n).i("a_<1>")
k=A.aT(new A.a_(n,l),l.i("d.E"))
l=A.b([],t.gY)
for(q=J.w(q),n=m.b,j=m.a;q.l();){i=q.gn()
if(i instanceof A.t){h=i.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a2(j,h)
h.t()
h.t()
h.t()
h=h.T()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.t){h=g.a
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
if(d)if(e instanceof A.t){f=e.a
h=!k.C(0,f)}}if(h){if(n.u(f)){h=n.h(0,f)
h.toString
h=new A.a2(j,h)
h.t()
h.t()
h.t()
h=h.T()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.t){h=c.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a2(j,h)
h.t()
h.t()
h.t()
h=h.T()
c=h}else c=b}h=m.bA(f)
d=[]
if(o.b(c))B.a.E(d,c)
else if(c!=null)d.push(c)
d.push("/ASCIIHexDecode")
d.push("/FlateDecode")
l.push(new A.dX(h,d,f))}}if(l.length!==s.length)throw A.e(B.F)
return l},
$S:85}
A.mt.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.I)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.D(r,0))throw A.e(B.F)
try{if(!J.D(A.c0(n,J.bt(B.z.gH(new Float32Array(A.K(A.b([0,1,1,0],k))))),new A.mr(n,r),j),0)){h=A.q(new A.au(A.wj(s.a)),j)
h.push(0)
g=!J.D(A.c0(n,J.bt(B.q.gH(new Uint16Array(A.K(h)))),new A.ms(n,r),j),0)}else g=!1
q=g
if(!q)throw A.e(B.F)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.l(r)],m),l)}}},
$S:3}
A.mr.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.ms.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.lA.prototype={
$1(a){this.a.a8(0,new A.lz(a,this.b))},
$S:23}
A.lz.prototype={
$2(a,b){this.a.Y(A.l(a),new A.ly(this.b,t.db.a(b)),t.P)},
$S:86}
A.ly.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a,j=t.a,i=t.S,h=k.j("FPDFPage_CountObjects",A.b([a],j),i),g=this.b,f=J.v(g)
if(h!==f.gk(g))throw A.e(A.cJ(""+h+" objects instead of "+f.gk(g)))
for(g=A.al(g,0,t.cL),f=J.w(g.a),s=g.b,g=new A.Q(f,s,A.f(g).i("Q<1>"));g.l();){r=g.c
r=r>=0?new A.u(s+r,f.gn()):A.r(A.U())
q=r.a
p=r.b
r=k.j("FPDFPage_GetObject",A.b([a,q],j),i)
o=k.j("FPDFPageObj_GetType",A.b([r],j),i)
r=A.e2(k,r)
if(o===p.b){n=p.a
A:{if(n==null){o=!0
break A}m={}
m.a=null
m.a=n
o=A.cU(4,i).ab(0,new A.lx(m,new A.cD(r,o)))
break A}l=o}else l=!1
if(!l)throw A.e(A.cJ("Object "+q+" is at "+A.J(r)+" and not "+A.J(p.a)))}},
$S:3}
A.lx.prototype={
$1(a){A.l(a)
return Math.abs(J.W(this.b.a,a)-J.W(this.a.a,a))<0.2},
$S:0}
A.nJ.prototype={
$1(a){var s=this,r=s.a
a.bZ(r)
return a.Y(r,new A.nH(s.b,s.c,s.d,s.e,a),t.C)},
$S:29}
A.nH.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.ia(g,a)
for(s=i.b,s=A.aF(s,s.r,A.f(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.l();){n=s.d
if(n==null)n=p.a(n)
if(n<0||n>=f.length)throw A.e(B.aF)
if(n>>>0!==n||n>=f.length)return A.a(f,n)
if(g.j("FPDFPage_RemoveObject",A.b([a,f[n]],r),q)!==0){if(n>>>0!==n||n>=f.length)return A.a(f,n)
g.j("FPDFPageObj_Destroy",A.b([f[n]],r),o)}}m=A.b3(g,a)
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
j=l[3]}if(!r)throw A.e(A.N("Pattern matching error"))
s=new A.nI(i.d)
return A.q9(g,Math.max(1,A.aZ(s.$1(k))),Math.max(1,A.aZ(s.$1(j))),new A.nG(h,s,m,g,a,i.e),!0)},
$S:16}
A.nI.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:28}
A.nG.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gbF()),j=m.$1(l.gbv())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.e7(m.$1(r.b)),J.e7(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.gX()],q),p)
l.j("FPDF_FFLDraw",A.b([o.gX(),a,s,J.e7(m.$1(r.b)),J.e7(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.gX()],q),p)}},
$S:2}
A.bw.prototype={
bx(a,b){var s,r=this
switch(B.b.a9(r.e,4)){case 0:s=new A.u(r.a+a,r.d-b)
break
case 1:s=new A.u(r.a+b,r.b+a)
break
case 2:s=new A.u(r.c-a,r.b+b)
break
default:s=new A.u(r.c-b,r.d-a)
break}return s},
aV(a,b){var s,r=this
switch(B.b.a9(r.e,4)){case 0:s=new A.u(a-r.a,r.d-b)
break
case 1:s=new A.u(b-r.b,a-r.a)
break
case 2:s=new A.u(r.c-a,b-r.b)
break
default:s=new A.u(r.d-b,r.c-a)
break}return s},
gbF(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gbv(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
bE(a,b,c,d){var s=this.aV(a,b),r=s.a,q=s.b,p=this.aV(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
bl(a,b,c,d){var s=b+d,r=this.bx(a,s),q=r.a,p=r.b,o=this.bx(a+c,s),n=this.bx(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.nn.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.bY:A.by(s,a,4)},
$S:8}
A.oA.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.ci:A.by(s,a,6)},
$S:8}
A.o8.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.a.gcM(A.by(s,a,1))},
$S:44}
A.pe.prototype={
$1(a){var s,r,q
t.H.a(a)
s=this.a
r=(s.d+s.b)/2
q=(s.c+s.a)/2
s=J.v(a)
return r>=s.h(a,0)&&r<=s.h(a,2)&&q>=s.h(a,1)&&q<=s.h(a,3)},
$S:51}
A.oo.prototype={
$1(a){var s,r
A.l(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.oV.prototype={
$1(a){var s,r=this.a
a.bZ(r)
s=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.wI(a,this.b,r)
return a.Y(r,new A.oU(this.c,s),t.G)},
$S:38}
A.oU.prototype={
$1(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.b3(g,a0),e=A.ia(g,a0),d=this.b,c=d!=null&&A.tP(g,d,e),b=A.xo(g,a0,f,e,d),a=c?A.y6(g,f,e,d):B.cp
d=t.S
s=A.a0(d)
for(r=a.gau(),r=r.gq(r),q=t.L;r.l();){p=r.gn().h(0,"ids")
p.toString
s.E(0,q.a(p))}r=A.b([],t.ax)
for(q=A.al(e,0,d),p=J.w(q.a),o=q.b,q=new A.Q(p,o,A.f(q).i("Q<1>")),n=t.a;q.l();){m=q.c
m=m>=0?new A.u(o+m,p.gn()):A.r(A.U())
l=m.a
k=m.b
if(g.j("FPDFPageObj_GetType",A.b([k],n),d)!==1&&!s.C(0,l)){j=A.q0(f,A.e2(g,k))
if(j!=null)r.push(new A.fj(j,l))}}g=f.gbF()
d=f.gbv()
g=b.length===0&&a.gJ(a)&&B.a.Z(r,new A.oT(g*d))
d=t.d
s=A.b([],d)
if(c){d=A.b([],d)
for(q=b.length,i=0;i<b.length;b.length===q||(0,A.I)(b),++i)d.push(b[i].iL())
B.a.E(d,a.gau())
B.a.E(s,d)}d=A.b([],t.ic)
if(c)for(q=r.length,p=t.N,o=t.K,i=0;i<r.length;r.length===q||(0,A.I)(r),++i){n=r[i]
h=n.a
m=J.v(h)
if(Math.min(m.h(h,2),m.h(h,3))>=3)d.push(A.ah(["id",n.b,"box",h],p,o))}return A.ah(["canEdit",c,"isScan",g,"lines",s,"pictures",d],t.N,t.X)},
$S:90}
A.oT.prototype={
$1(a){var s=t.bi.a(a).a,r=J.v(s)
return r.h(s,2)*r.h(s,3)>this.a*0.8},
$S:91}
A.mE.prototype={
$0(){return $.mo=null},
$S:4}
A.lD.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a
if(l.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.qy(B.e.gH(new Uint8Array(A.K(l.ak(a,16)))))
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
if(!r)throw A.e(A.N("Pattern matching error"))
if(typeof o!=="number")return o.a_()
if(typeof n!=="number")return n.a_()
if(typeof q!=="number")return q.a_()
if(typeof p!=="number")return A.H(p)
return(o<<24|n<<16|q<<8|p)>>>0},
$S:1}
A.mv.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.c4(s.ak(a,r-1),0,null)},
$S:22}
A.mw.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.mq.prototype={
$1(b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=0,b=d.b,a=d.c,a0=t.a,a1=t.S,a2=d.a,a3=d.d,a4=d.e,a5=b3+8,a6=b3+16,a7=b3+24,a8=b3+32,a9=b3+40,b0=b.a,b1=t.eb,b2=t.k5
for(;;){f=c
e=b.j("FPDFText_CountChars",A.b([a],a0),a1)
if(typeof f!=="number")return f.bm()
if(!(f<e))break
A:{s=b.j("FPDFText_GetUnicode",A.b([a,A.l(c)],a0),a1)
r=b.j("FPDFText_IsGenerated",A.b([a,A.l(c)],a0),a1)===1?0:b.j("FPDFText_GetTextObject",A.b([a,A.l(c)],a0),a1)
if(J.D(r,0)){a2.a=a2.a||J.D(s,32)
break A}f=b1.a(A.cH(b0.memory).buffer)
f=new Uint8Array(f,b3,48)
B.e.aG(f,0,48,0)
b.j("FPDFText_GetCharBox",A.b([a,A.l(c),b3,a5,a6,a7],a0),a1)
b.j("FPDFText_GetCharOrigin",A.b([a,A.l(c),a8,a9],a0),a1)
q=null
p=null
o=null
n=null
m=null
l=null
f=b1.a(A.cH(b0.memory).buffer)
f=new Uint8Array(f,b3,48)
k=J.uD(B.e.gH(new Uint8Array(A.K(f))))
f=J.aq(k)===6
if(f){q=J.W(k,0)
p=J.W(k,1)
o=J.W(k,2)
n=J.W(k,3)
m=J.W(k,4)
l=J.W(k,5)}if(!f)throw A.e(A.N("Pattern matching error"))
j=null
i=null
h=a3.aV(m,l)
j=h.a
i=h.b
g=b.j("FPDFText_HasUnicodeMapError",A.b([a,A.l(c)],a0),a1)===1
f=a4.h(0,r)
if(f==null){f=A.b([],b2)
a4.m(0,r,f)}e=g?0:s
B.a.p(f,new A.bY(e,a2.b++,j,i,a3.bE(q,o,p,n),a2.a))
a2.a=!1}f=c
if(typeof f!=="number")return f.P()
c=f+1}},
$S:3}
A.iV.prototype={}
A.oX.prototype={
$1(a){t.gi.a(a)
return a.gc3(a)},
$S:92}
A.mN.prototype={
$2(a,b){var s,r,q,p=this
if(a instanceof A.t){s=p.b.h(0,a.a)
s=s==null?null:s.C(0,b)
s=s!==!0}else s=!0
if(s)return
r=p.a.a
s=p.c
q=p.d
for(;;){if(!(r>=0&&q.p(0,r)))break
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r].a}},
$S:33}
A.mM.prototype={
$2(a,b){return B.b3.C(0,A.ao(a))},
$S:93}
A.n3.prototype={
$1(a){var s=this.a
return s.u(a)?s.h(0,a):this.b.h(0,a)},
$S:94}
A.n2.prototype={
$1(a){return a instanceof A.t?this.a.$1(a.a):a},
$S:13}
A.ob.prototype={
$1(a){return t.f.b(a)&&J.D(a.h(0,"Subtype"),"/Form")&&!a.u("Resources")},
$S:5}
A.bY.prototype={}
A.X.prototype={
bY(a,b){var s=this.d
return a*Math.cos(s)+b*Math.sin(s)},
gaM(){var s,r,q=this,p=q.z
if(p===$){s=q.d
r=Math.cos(s)
s=Math.sin(s)
q.z!==$&&A.e6()
p=q.z=q.c*r-q.b*s}return p},
gaQ(){var s,r,q,p=this,o=p.Q
if(o===$){s=A.tn(p.r,p.geP())
if(s==null){r=p.b
q=p.c
s=new A.u(p.bY(r,q),p.bY(r,q))}p.Q!==$&&A.e6()
o=p.Q=s}return o},
gc2(){return this.r==null&&B.a.ab(this.w,new A.jz())},
gf9(){return B.a.ab(this.w,new A.jA())}}
A.jz.prototype={
$1(a){var s=t.iM.a(a).a
return s<=32||s===160},
$S:31}
A.jA.prototype={
$1(a){return A.fL(t.iM.a(a).a)},
$S:31}
A.c7.prototype={
iL(){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.y(t.fz,t.S)
for(s=this.a,r=J.aa(s),q=r.gq(s);q.l();){p=q.gn()
g.fj(new A.u(p.x,p.y),new A.jr(p),new A.js(p))}o=new A.aA(g,g.$ti.i("aA<1,2>")).ac(0,new A.jt()).a
n=o.b
m=r.ac(s,new A.ju())
l=A.z_(this)
q=A.b([],t.b)
for(p=r.gq(s);p.l();){k=p.gn().r
if(k!=null)q.push(k)}p=t.lg
k=t.nE
j=new A.a9(q,p.a(new A.jv()),k).ac(0,B.a3)
i=new A.a9(q,p.a(new A.jw()),k).ac(0,B.a3)
h=A.b([],t.t)
for(s=r.gq(s);s.l();)h.push(s.gn().a)
s=A.b([j,i,new A.a9(q,p.a(new A.jx()),k).ac(0,B.I)-j,new A.a9(q,p.a(new A.jy()),k).ac(0,B.I)-i],t.u)
r=m.c
q=!m.e&&Math.abs(m.d)<0.01
return A.ah(["ids",h,"text",l.a,"isRightToLeft",l.b,"box",s,"baseline",r,"isLevel",q,"size",m.f,"color",o.a,"isBold",n.b,"isItalic",n.c,"family",n.a],t.N,t.X)}}
A.jr.prototype={
$1(a){return A.l(a)+this.a.w.length},
$S:1}
A.js.prototype={
$0(){return this.a.w.length},
$S:12}
A.jt.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:97}
A.ju.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return b.w.length>a.w.length?b:a},
$S:98}
A.jv.prototype={
$1(a){return J.W(t.H.a(a),0)},
$S:17}
A.jw.prototype={
$1(a){return J.W(t.H.a(a),1)},
$S:17}
A.jx.prototype={
$1(a){var s
t.H.a(a)
s=J.v(a)
return s.h(a,0)+s.h(a,2)},
$S:17}
A.jy.prototype={
$1(a){var s
t.H.a(a)
s=J.v(a)
return s.h(a,1)+s.h(a,3)},
$S:17}
A.ou.prototype={
$1(a){return B.c.ar(a.d*50)},
$S:100}
A.op.prototype={
$2(a,b){var s,r,q,p=t.B
p.a(a)
p.a(b)
p=this.a
s=p.$1(a)
p=p.$1(b)
if(typeof s!=="number")return s.aW()
if(typeof p!=="number")return A.H(p)
r=s-p
if(r!==0)return r
q=B.c.ai(a.gaM(),b.gaM())
return q!==0?q:a.a-b.a},
$S:18}
A.oq.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ai(a.gaQ().a,b.gaQ().a)},
$S:18}
A.or.prototype={
$1(a){var s,r,q,p
t.g.a(a)
s=this.a
r=J.aa(a)
q=s.f
p=Math.max(r.gR(a).f,q)
return p<Math.min(r.gR(a).f,q)*1.7&&s.gaQ().a-A.t1(a)<p*1.3},
$S:102}
A.os.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:18}
A.ot.prototype={
$2(a,b){var s=t.p3
s.a(a)
s.a(b)
return J.cN(a.a).a-J.cN(b.a).a},
$S:103}
A.m_.prototype={
$1(a){return t.B.a(a).gaQ().b},
$S:30}
A.km.prototype={
iA(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a5.gc2()?0.15:0.9,a3=this.a,a4=a3.length
for(s=this.b*a2,r=0;r<a4;){q=B.b.a1(r+a4,2)
if(!(q<a3.length))return A.a(a3,q)
if(a3[q].a[1].gaM()<a5.gaM()-s)r=q+1
else a4=q}for(a3=A.bo(a3,r,null,A.T(a3).c),p=a3.$ti,a3=new A.aU(a3,a3.gk(0),p.i("aU<a3.E>")),o=a5.w,n=a5.d,p=p.i("a3.E"),m=a5.f,l=null,k=1/0;a3.l();){j=a3.d
j=(j==null?p.a(j):j).a
i=j[2]
h=j[1]
g=j[3]
f=j[0]
j=h.gaM()
e=a5.gaM()
if(j>e+s)break
if(Math.abs(h.d-n)>0.02)continue
d=a5.gaQ()
c=d.a
d=d.b
q=(c+d)/2
b=h.f
a=b*(a5.gc2()?0.7:0.4)
if(q<g-a||q>f+a)continue
a0=Math.abs(e-j)
if(o.length===0)a1=d-c<b&&m>b*0.8&&m<b*1.25
else a1=!0
if(a0<b*(a1?a2:0.15)&&a0<k){k=a0
l=i}}return l}}
A.kn.prototype={
$1(a){return t.B.a(a).gaQ().a},
$S:30}
A.ko.prototype={
$2(a,b){var s=t.hB
s.a(a)
s.a(b)
return B.c.ai(a.a[1].gaM(),b.a[1].gaM())},
$S:105}
A.kp.prototype={
$2(a,b){return Math.max(A.a6(a),J.cN(t.g.a(b)).f)},
$S:144}
A.an.prototype={
iu(a,b,c){var s,r,q,p,o=this,n=A.rH(b,c)
o.b=Math.min(o.b,n.a)
o.c=Math.max(o.c,n.b)
o.e=b.b
s=o.w
r=b.a
B.a.p(s,A.rV(r))
q=o.a.a
if(!(A.fL(q)&&!A.fL(r)))p=(q===1575||q===1570||q===1571||q===1573)&&r===1604
else p=!0
if(!p)return
o.a=b
r=A.T(s).i("bd<1>")
r=A.q(new A.bd(s,r),r.i("a3.E"))
B.a.bn(s,0,r)},
gdG(){var s=this.a.a
return s===32||s===160||s===9}}
A.p3.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ai(a.gaQ().a,b.gaQ().a)},
$S:18}
A.p4.prototype={
$1(a){return A.t8(t.x.a(a).a.a)},
$S:19}
A.p5.prototype={
$1(a){return A.t7(t.x.a(a).a.a)},
$S:19}
A.p6.prototype={
$1(a){return t.B.a(a).w.length===0},
$S:108}
A.p7.prototype={
$1(a){return t.B.a(a).f},
$S:30}
A.mf.prototype={
$1(a){var s=t.x.a(a).a.a
return A.qm(s)!==s},
$S:19}
A.mj.prototype={
$1(a){return!t.x.a(a).gdG()},
$S:19}
A.mk.prototype={
$2(a,b){var s=t.x
return s.a(a).d-s.a(b).d},
$S:52}
A.mi.prototype={
$1(a){var s=a.b,r=this.a
r=(r.b+r.c)/2
return Math.max(0,Math.max(s-r,r-a.c))},
$S:110}
A.ml.prototype={
$2(a,b){var s,r,q,p=t.x
p.a(a)
p.a(b)
p=this.a
s=J.pp(p.$1(b),p.$1(a))
if(s!==0)return s<0?b:a
p=b.b
r=b.c
q=this.b
q=(q.b+q.c)/2
return Math.abs((p+r)/2-q)<Math.abs((a.b+a.c)/2-q)?b:a},
$S:111}
A.mm.prototype={
$2(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.ai((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.d-b.d},
$S:52}
A.p_.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.a0(t.S)
r=f.a
q=[b]
B.a.E(q,A.xs(r,a))
r.cu(q,s)
q=f.b
if(!s.Z(0,q.gbD(q)))return b
q=t.N
p=t.X
o=A.bZ(b,q,p)
n=J.w(f.c?B.c8:c.ga6())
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
h=new A.a2(m,h)
h.t()
h.t()
h.t()
h=h.T()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.t){h=g.a
if(k.u(h)){h=k.h(0,h)
h.toString
h=new A.a2(r,h)
h.t()
h.t()
h.t()
h=h.T()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.ga6().ab(0,g.gbi())
else h=!1
if(h){h=A.eH(q,p)
h.E(0,i)
if(e.b(g))h.E(0,g)
o.m(0,j,h)}}return o},
$S:53}
A.oY.prototype={
$1(a){var s=this.a.h(0,A.l(a))
return t.f.b(s)&&J.D(s.h(0,"Type"),"/Pages")&&s.u("Parent")&&s.u("Resources")},
$S:0}
A.oZ.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.u("Resources")?b:c},
$S:53}
A.d1.prototype={}
A.j8.prototype={}
A.kH.prototype={
ek(a,b){var s,r=this.a,q=this.b.h(0,a)
if(q instanceof A.t)q=r.h(0,q.a)
A:{if(t.f.b(q)){s=q.h(0,B.h.av(b,1))
r=s instanceof A.t?r.h(0,s.a):s
break A}r=null
break A}return r},
iD(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2=A.b([],t.pl),b3=b0.c,b4=b3.gb_(),b5=A.b([],t.pa),b6=new A.dp(b1,!1,1)
for(s=A.al(b4,0,t.a7),r=J.w(s.a),q=s.b,s=new A.Q(r,q,A.f(s).i("Q<1>")),p=t.v,o=b3.gf5(),n=t.f,m=b3.a,l=t.S,k=b0.a,j=k.b,k=k.a,i=B.a8,h=0,g=!1;s.l();){f=s.c
f=f>=0?new A.u(q+f,r.gn()):A.r(A.U())
e=f.a
d=f.b
c=d.a
b=d.b
a=A.iO(b,p)
if("q"===c){B.a.p(b5,b6)
continue}a0="Q"===c
if(a0&&b5.length===0){++h
continue}if(a0){if(0>=b5.length)return A.a(b5,-1)
b6=b5.pop()
continue}if("BT"===c){g=!0
continue}if("ET"===c){g=!1
continue}if("Tz"===c&&a!=null){if(a.a===B.a9){f=A.hx(B.j.a5(A.Y(m,a.b,a.c)))
if(f==null)f=0}else f=0
b6=new A.dp(b6.a,b6.b,f/100)
continue}if("Tf"===c){f=b.length
f=f>1&&b[f-2].a===B.H}else f=!1
if(f){f=b.length
a1=f-2
if(!(a1>=0))return A.a(b,a1)
a1=b[a1]
a2=B.j.a5(A.Y(m,a1.b,a1.c))
a3=b0.ek("Font",a2)
a4=b1
if(n.b(a3)){f=a3.h(0,"Encoding")
if(f instanceof A.t){f=f.a
if(j.u(f)){f=j.h(0,f)
f.toString
f=new A.a2(k,f)
f.t()
f.t()
f.t()
f=f.T()}else f=a4
a4=f}else a4=f}a5=n.b(a4)?a4.h(0,"WMode"):b1
f=B.h.f4(A.J(a4),"-V")||J.D(a5,"1")
b6=new A.dp(B.h.av(a2,1),f,b6.c)
continue}if("BMC"===c||"BDC"===c){if(i.length>200)throw A.e(B.e2)
f=A.q(i,l)
f.push(e)
i=f
continue}if("EMC"===c){f=i.length
if(f!==0)i=B.a.ah(i,0,f-1)
continue}f=!1
if("Tj"===c||"'"===c||'"'===c||"TJ"===c)if(a!=null)f=a.a===B.aa?B.a.Z(a.d,o):b3.cw(a)
if(f){a6=b0.hf(e)
B.a.p(b2,new A.d1(d,!0,b6.c,b0.ej(a),a6.a,a6.b,b6.b,i,b1,b6.a))
continue}if("BI"===c){B.a.p(b2,new A.d1(d,!1,1,0,0,!1,!1,i,b1,b1))
continue}if("Do"===c)f=(a==null?b1:a.a)===B.H
else f=!1
if(f){a7=B.j.a5(A.Y(m,a.b,a.c))
a8=b0.ek("XObject",a7)
f=!1
if(n.b(a8)){a9=a8.h(0,"Subtype")
if(a9==null)a1=a8.u("Subtype")
else a1=!0
if(a1)f="/Image"===a9}if(f)B.a.p(b2,new A.d1(d,!1,1,0,0,!1,!1,i,B.h.av(a7,1),b1))}}s=B.h.aa("q\n",h+1)
r=g?"ET\n":""
return new A.j8(b3,b2,b0.b,s,"\n"+r+B.h.aa("EMC\n",i.length)+B.h.aa("Q\n",b5.length+1))},
ej(a){var s,r
if(a.a!==B.aa)return 0
s=a.d
r=A.T(s)
return new A.f3(s,r.i("p(1)").a(new A.kI(this)),r.i("f3<1>")).dA(0,0,new A.kJ(this),t.V)},
hf(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gb_(),r=A.bo(r,a+1,null,A.T(r).c),q=r.$ti,r=new A.aU(r,r.gk(0),q.i("aU<a3.E>")),q=q.i("a3.E"),p=s.gf5(),o=0;r.l();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.dD.C(0,m))return B.b2
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.ej(B.a.gR(l))
n=B.a.gR(l)
if(n.a===B.aa?B.a.Z(n.d,p):s.cw(n))return new A.u(o,!0)}return B.b2}}
A.kI.prototype={
$1(a){return!this.a.c.cw(t.v.a(a))},
$S:54}
A.kJ.prototype={
$2(a,b){return A.a6(a)+this.a.c.fe(t.v.a(b))},
$S:114}
A.ab.prototype={
A(a){return this.a}}
A.cv.prototype={
b4(){return"OperandKind."+this.b}}
A.aP.prototype={}
A.b9.prototype={}
A.hr.prototype={
gb_(){var s,r=this,q=r.c
if(q===$){s=r.hy()
r.c!==$&&A.e6()
r.c=s
q=s}return q},
fe(a){var s
if(a.a===B.a9){s=A.hx(B.j.a5(A.Y(this.a,a.b,a.c)))
if(s==null)s=0}else s=0
return s},
cw(a){var s,r,q,p,o
t.v.a(a)
if(a.a!==B.aq)return!1
s=this.a
r=a.b
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===40)return a.c-r>2
for(p=r+1,r=a.c-1;p<r;++p){if(!(p<q))return A.a(s,p)
o=s[p]
if(!(o===32||o===10||o===13||o===9||o===12||o===0))return!0}return!1},
hy(){var s,r,q,p,o,n,m,l=this,k=A.b([],t.fI),j=t.aX,i=A.b([],j)
for(s=l.a,r=s.length;;){l.d9()
q=l.b
if(q>=r)return k
p=l.d8(0)
if(p!=null){if(i.length>1e6)throw A.e(B.e6)
B.a.p(i,p)
continue}o=l.b
n=B.j.a5(A.Y(s,q,o===q?l.b=o+1:o))
if(n==="BI")l.hK()
if(B.dE.C(0,n)){o=l.d
m=i.length
o+=1+m
l.d=o
if(o>2e6)throw A.e(B.e_)
q=m===0?q:B.a.gW(i).b
B.a.p(k,new A.b9(n,i,q,l.b))}i=A.b([],j)}},
d8(a){var s,r,q,p,o,n,m,l,k,j=this
if(a>60)throw A.e(B.dS)
s=j.b
r=j.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
if(47===p){j.b=s+1
j.eC()
return new A.aP(B.H,s,j.b,B.G)}if(40===p){j.hL()
return new A.aP(B.aq,s,j.b,B.G)}if(91===p){j.b=s+1
o=j.eh(93,a)
return new A.aP(B.aa,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.eh(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.aP(B.aV,s,r?j.b=m+1:m,o)}if(n){l=B.e.dB(r,62,s)
if(l<0)throw A.e(B.b7)
r=l+1
j.b=r
return new A.aP(B.aq,s,r,B.G)}j.eC()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.aP(B.a9,s,q,B.G)
return B.dv.C(0,B.j.a5(A.Y(r,s,q)))?new A.aP(B.aW,s,j.b,B.G):null},
eh(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.aX)
for(s=b+1,r=m.a,q=r.length;;){m.d9()
p=m.b
if(p>=q)throw A.e(B.e1)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.d8(s)
n=m.b
if(n===p)throw A.e(B.e0)
if(++m.d>2e6)throw A.e(B.dW)
B.a.p(l,o==null?new A.aP(B.aW,p,n,B.G):o)}},
d9(){var s,r,q,p,o=this
for(s=o.a,r=s.length;q=o.b,q<r;){if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(p===37)for(;;){if(q<r){if(!(q<r))return A.a(s,q)
p=s[q]
p=p!==10&&p!==13}else p=!1
if(!p)break;++q
o.b=q}else if(p===32||p===10||p===13||p===9||p===12||p===0)o.b=q+1
else return}},
eC(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(s<p){if(!(s>=0&&s<p))return A.a(q,s)
r=!A.vp(q[s])}else r=!1
if(!r)break
this.b=s+1}},
hL(){var s,r,q,p,o,n,m=this
for(s=m.a,r=s.length,q=0;p=m.b,p<r;){o=p+1
m.b=o
if(!(p>=0&&p<r))return A.a(s,p)
n=s[p]
if(n===92)m.b=o+1
if(n===40)++q
if(n===41){--q
p=q===0}else p=!1
if(p)return}throw A.e(B.b7)},
hK(){var s,r,q,p,o,n=this
for(s=n.a,r=s.length;;){n.d9()
q=n.b
if(q>=r)throw A.e(B.b6)
if(!(q>=0))return A.a(s,q)
if(s[q]===73){p=q+1
p=p<r&&s[p]===68}else p=!1
if(p)break
n.d8(0)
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
q=p&&n.hr(q,12)}else q=o
o=q}}if(!o)continue
n.b+=2
return}throw A.e(B.b6)},
hr(a,b){var s,r,q=this.a,p=q.length,o=a+b,n=a
for(;;){if(!(n<o&&n<p))break
if(!(n>=0&&n<p))return A.a(q,n)
s=q[n]
if(s<=126){if(s<32)r=!(s===32||s===10||s===13||s===9||s===12||s===0)
else r=!1
r=r||s===0}else r=!0
if(r)return!1;++n}return!0}}
A.p8.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.t)m=n.h(0,m.a)
A:{if(m==null){n=B.cd
break A}if(t.j.b(m)){s=[]
for(r=J.w(m),q=n.b,n=n.a;r.l();){p=r.gn()
if(p instanceof A.t){o=p.a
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
$S:115}
A.me.prototype={
$1(a){return A.l(a)!==62},
$S:0}
A.md.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.e(B.dV)
while(s=n.length,s<5)B.a.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.aG,o)
s.push(B.b.a9(B.b.cR(r,B.aG[o]),256))}this.b.p(0,s)
B.a.bC(n)},
$S:4}
A.p1.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.i4(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.e(B.bO)
s=n.b
if(s!=null&&A.i4(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.r(B.bt)
l=$.qw()
if(!l.b.test(q)||B.a4.a7(q).length>127)A.r(B.bL)}return n.d.dS(k,!0)},
$S:116}
A.kz.prototype={
iH(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.hA(),g=i.b8(h.h(0,"Root")),f=i.b8(h.h(0,"Info")),e=i.b8(h.h(0,"ID"))
if(g.length===0||e.length===0)A.b0()
s=t.S
r=A.y(s,s)
s=i.c
s.p(0,new Uint8Array(A.K(new A.au("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.V(q,q.r,q.e,A.f(q).i("V<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.hS(p,g===A.J(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.a_(r,r.$ti.i("a_<1>")).gR(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bn(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.h.bI(A.J(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.h.f4(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.p(0,new Uint8Array(A.K(new A.au(l.A(0)))))
return s.ba()},
hA(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.c4(l,k<100?0:k-100,m)
l=A.at("startxref\\s+(\\d+)\\s+%%EOF\\s*$").dz(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.b0()
n.f=A.bs(s,m)
if(n.af()!=="xref")A.b0()
for(r=n.af(),l=n.d;r!=="trailer";r=n.af()){q=A.bs(r,m)
for(k=q+A.bs(n.af(),m),p=q;p<k;++p){o=A.bs(n.af(),m)
n.af()
if(n.af()==="n")l.m(0,p,o)}}return n.cY()},
hS(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.a.bC(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.af()!==s)A.b0()
if(e.af()!=="0")A.b0()
if(e.af()!=="obj")A.b0()
e.b7()
r=e.f
q=e.gd4()
p=q?e.cY():B.cn
if(!q)e.dm()
o=e.f
n=e.af()==="stream"
m=e.b8(p.h(0,"Type"))
l=e.b8(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.u("U")){if(p.u("EFF")&&e.b8(p.h(0,"EFF"))!==e.b8(p.h(0,"StmF")))A.rG()
return!1}k=new A.kC(e,r)
if(b&&e.b!=null&&!p.u("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.K(new A.au(s+" 0 obj\r\n"))))
e.e9(r,o)
d.p(0,new Uint8Array(A.K(new A.au("\r\nendobj\r\n"))))
return!0}if(B.h.C(l,"/Crypt"))A.rG()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.b0()
h=A.Y(e.a,j,j+e.hO(i))
g=h.length
e.f=j+g
if(e.af()!=="endstream")A.b0()
if(m==="/Metadata"&&l.length===0&&!B.e.gJ(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.fb(h)
h=f==null?h:f
B.a.p(d,new A.dm(i.a,i.b,new Uint8Array(A.K(new A.au(""+h.length)))))
B.a.al(d,new A.kD())
d=e.c
d.p(0,new Uint8Array(A.K(new A.au(s+" 0 obj\r\n"))))
e.e9(r,o)
d.p(0,new Uint8Array(A.K(new A.au("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.K(new A.au("\r\nendstream\r\nendobj\r\n"))))
return!0},
e9(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.I)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.Y(p,o,m.a))
q.p(0,m.c)}q.p(0,A.Y(p,o,b))},
hO(a){var s,r,q,p,o=this,n=o.b8(t.k.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.bs(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.bs(r,null))
o.f=q==null?A.b0():q
if(0>=m)return A.a(n,0)
if(o.af()!==r)A.b0()
if(o.af()!=="0")A.b0()
if(o.af()!=="obj")A.b0()
p=A.bs(o.af(),null)
o.f=s
return p},
b8(a){return a==null?"":A.c4(this.a,a.a,a.b)},
cY(){var s,r,q,p,o,n,m,l=this,k=A.y(t.N,t.k)
l.b7()
if(!l.gd4())A.b0()
l.f+=2
l.b7()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.b0()
o=B.h.av(l.af(),1)
l.b7()
n=l.f
l.dm()
k.m(0,o,new A.u(n,l.f))
l.b7()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.u("ByteRange")||B.dC.C(0,l.b8(k.h(0,"Type")))
else s=!1
if(s)B.a.dN(l.e,new A.kA(m))
return k},
dm(){var s,r,q,p,o,n,m,l,k,j=this
j.b7()
s=j.a
r=j.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=p===40
if(!o)n=p===60&&!j.gd4()
else n=!0
if(n){m=o?j.hs():j.hk()
s=j.b
l=s==null?null:s.fb(m)
if(l!=null){s=j.f
q=o?A.w_(l):new Uint8Array(A.K(new A.au(A.fJ(l))))
B.a.p(j.e,new A.dm(r,s,q))}}else if(p===60)j.cY()
else if(p===91){++j.f
j.b7()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.dm()
j.b7()}j.f=r+1}else{if(j.af().length===0)A.b0()
if(p<48||p>57)return
k=j.f
if(j.af()!=="0"||j.af()!=="R")j.f=k}},
hk(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.bs(A.dP(s),16)
if(l==null)l=r
else{B.a.p(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.a.p(p,l<<4>>>0)
return new Uint8Array(A.K(p))},
hs(){var s,r,q,p,o,n,m=this,l=A.b([],t.t)
for(s=++m.f,r=m.a,q=r.length,p=1;;s=++m.f){if(!(s>=0&&s<q))return A.a(r,s)
o=r[s]
if(o===40)++p
if(o===41){--p
n=p===0}else n=!1
if(n)break
if(o===92){m.f=s+1
m.h9(l)}else if(o===13){++s
if(!(s<q))return A.a(r,s)
if(r[s]===10)m.f=s
B.a.p(l,10)}else B.a.p(l,o)}m.f=s+1
return new Uint8Array(A.K(l))},
h9(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.kB()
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
if(s[r]===10)l.f=r}else if(p!==10){switch(A.dP(p)){case"n":s=10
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
af(){var s,r,q,p,o=this
o.b7()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.dB.C(0,p)))break
p=++o.f}return A.c4(r,s,o.f)},
b7(){var s,r,q=this.a,p=q.length
for(;;){s=this.f
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===0||r===9||r===12))break
this.f=s+1}},
gd4(){var s=this.a,r=this.f,q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
if(s[r]===60){++r
if(!(r<q))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
return s}}
A.kC.prototype={
$1(a){var s=this.b+2
return B.a.dC(this.a.e,0,new A.dm(s,s,new Uint8Array(A.K(new A.au(a)))))},
$S:55}
A.kD.prototype={
$2(a,b){var s=t.kW
return B.b.ai(s.a(a).a,s.a(b).a)},
$S:118}
A.kA.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:119}
A.kB.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.hs.prototype={}
A.jb.prototype={
$1(a){var s=this.b
B.e.bn(this.a.ak(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.ja.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.uE(B.e.gH(new Uint8Array(A.K(this.c.ak(a,q)))),0,B.b.a1(q,2))
r=B.q.bH(s,0)
return A.c4(s,0,r<0?s.length:r)},
$S:22}
A.f5.prototype={
j(a,b,c){var s,r,q,p,o
A.q7(c,t.n,"T","_call")
t.oT.a(b)
s=A.cH(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.I)(b),++p)r.push(b[p])
o=A.rU(s[a].apply(s,r))
return c.a(o==null?null:A.l(o))},
ck(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.e(B.ag)
return s},
ak(a,b){return A.r3(t.eb.a(A.cH(this.a.memory).buffer),a,b)},
cE(a){var s,r=this,q=r.ck(512),p=r.ak(q,4)
p.$flags&2&&A.i(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
dS(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.cA(n)
n=new A.jI(o,m)
q=o.a
if(typeof n=="function")A.r(A.aQ("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.wu,n)
p[$.id()]=n
s=A.l(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.D(A.jc(o,A.b([1,s],t.t),new A.jH(o,a,r),t.S),0)?m.ba():null
return n}finally{q.removeFunction(s)}},
i2(a){return this.j("FPDF_CloseXObject",A.b([A.l(a)],t.a),t.n)},
ix(a,b,c){var s,r,q=this,p=new A.jG(q,b),o=q.a
if(typeof p=="function")A.r(A.aQ("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.wv,p)
r[$.id()]=p
s=A.l(o.addFunction(r,"iiiii"))
try{p=A.jc(q,A.b([c,s,0],t.t),new A.jF(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.jI.prototype={
$3(a,b,c){A.l(a)
this.b.p(0,new Uint8Array(A.K(this.a.ak(A.l(b),A.l(c)))))
return 1},
$S:120}
A.jH.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.jG.prototype={
$4(a,b,c,d){var s
A.l(a)
A.l(b)
A.l(c)
A.l(d)
s=this.a
B.e.bn(s.ak(c,d),0,s.ak(this.b+b,d))
return 1},
$S:36}
A.jF.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.oE.prototype={
$1(a){return B.c.aI(A.a6(a),2)},
$S:11}
A.oG.prototype={
$1(a){return this.a.p(0,B.n.a7(a))},
$S:55}
A.oF.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.a.p(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:121}
A.p2.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.e(B.bv)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.bf(a.bz(!0))
return new A.u(r,s>=0?A.bf(a.ap()):null)},
$S:122}
A.n6.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.Y(0,new A.n5(this.b,o,a),t.P)
return A.bf(a.ap())},
$S:123}
A.n5.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aK(s,s.r,s.e,A.f(s).i("aK<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.c0(r,m.b,new A.n4(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.r(B.A)},
$S:3}
A.n4.prototype={
$1(a){return this.a.ix(this.b,a,this.c.b.length)},
$S:1}
A.n7.prototype={
$2(a,b){var s,r
A.l(a)
A.l(b)
s=this.a.bA(b)
r=A.bZ(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.bg(0,b,r,s)},
$S:124}
A.mZ.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.am(s,24,new A.n_(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.am(s,8,new A.n0(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.e(A.N(c))
if(l!==1000003||e.b.C(0,k))return
b=J.v(o)
s=b.gk(o)===4
j=d
i=d
h=d
if(s){g=b.h(o,0)
j=b.h(o,1)
i=b.h(o,2)
h=b.h(o,3)}else g=d
if(!s)throw A.e(A.N(c))
b=e.c
f=b.h(0,k)
if(f==null)f=new A.dW(0,0)
if(typeof g!=="number")return g.aa()
if(typeof j!=="number")return j.aa()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.aa()
if(typeof h!=="number")return h.aa()
b.m(0,k,new A.dW(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:48}
A.n_.prototype={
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
if(!q)A.r(A.N(g))
f=J.v(r)
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.r(A.N(g))
if(typeof m!=="number")return m.aa()
if(typeof i!=="number")return A.H(i)
if(typeof p!=="number")return p.aa()
if(typeof k!=="number")return A.H(k)
if(typeof l!=="number")return A.H(l)
if(typeof j!=="number")return A.H(j)
if(typeof o!=="number")return o.aa()
if(typeof n!=="number")return n.aa()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:8}
A.n0.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.qy(B.e.gH(new Uint8Array(A.K(s.ak(a,8)))))},
$S:125}
A.mY.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.Y(k,new A.mX(o,n,m),l)},
$S:45}
A.mX.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:3}
A.m0.prototype={
$1(a){var s,r=this.b.h(0,A.ao(a))
if(r instanceof A.t)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.u("FunctionType")
else s=!0
return s},
$S:50}
A.kE.prototype={
d5(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.t)r=this.a.h(0,r.a)
s=J.cL(r)
if(!s.S(r,a))s=t.j.b(r)&&s.C(r,a)
else s=!0
return s},
eR(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bA(a2),a4=t.N,a5=t.X,a6=A.y(a4,a5)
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
m=A.r_([a2],s)
a1.cu(a6,m)
l=m.ac(0,B.ac)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.K(new A.au("/P Do")))
s=A.y(s,t._)
g=new A.bS(s)
r=t.K
g.aR(0,l,A.ah(["Type","/Catalog","Pages",new A.t(k)],a4,r))
g.aR(0,k,A.ah(["Type","/Pages","Count","1","Kids",A.b([new A.t(j)],t.cH)],a4,r))
g.aR(0,j,A.ah(["Type","/Page","Parent",new A.t(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.t(i),"Resources",A.ah(["XObject",A.ah(["P",new A.t(a2)],a4,t.A)],a4,t.bS)],a4,r))
g.bg(0,i,A.ah(["Length",""+h.length],a4,a4),h)
for(r=A.aF(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.Y(n,c,b)],e))}}g.bg(0,a2,a6,a3)
return g.aO(A.ah(["Root",new A.t(l)],a4,a5))},
fB(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.y(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.fl(k,c)}}
A.kF.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.t?this.a.h(0,s.a):s},
$S:126}
A.kG.prototype={
$1(a){var s=A.eX(A.J(this.a.$1(a)),null)
return s==null?0:s},
$S:127}
A.lU.prototype={
$1(a){return a.Y(0,new A.lT(this.a,this.b,this.c),t.C)},
$S:29}
A.lT.prototype={
$1(a){return A.t_(this.a,a,this.b,this.c)},
$S:16}
A.mW.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.Y(0,new A.mV(a,s.b,r,s.c,s.d),t.C)},
$S:29}
A.mV.prototype={
$1(a){var s=this
A.tN(s.a,a,s.b,B.aN)
return A.t_(s.c,a,s.d,s.e)},
$S:16}
A.lR.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.n1.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.jg.prototype={
fb(a){var s,r,q=a.length,p=16-B.b.a9(q,16),o=A.hy(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.e.bn(r,0,o)
B.e.bn(r,16,a)
B.e.aG(r,q,s,p)
this.a.dv(r)
return r}}
A.jh.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.a4.a7(a)
r=A.hy(8)
q=A.hy(8)
p=A.q(A.ru(s,r,b),t.S)
B.a.E(p,r)
B.a.E(p,q)
o=new Uint8Array(A.K(p))
p=A.ps(A.ru(s,q,b))
return new A.u(o,A.rt(new A.e9(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.a8)},
$S:128}
A.ji.prototype={
$2(a,b){return A.l(a)+A.l(b)},
$S:6}
A.t.prototype={}
A.be.prototype={
fE(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.j.a5(A.Y(j,i<64?0:i-64,k)),g=A.bs(B.a.gW(B.h.ft(B.h.dP(B.h.av(h,B.h.iv(h,"startxref")+9)),A.at("\\s"))),k),f=new A.a2(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.bs(s,k)
q=A.bs(f.t(),k)
for(p=0;p<q;++p){o=A.bs(f.t(),k)
f.t()
if(f.t()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.T()))
l.d!==$&&A.ic()
l.d=i
i=A.f(j).i("aA<1,2>")
n=A.q(new A.aA(j,i),i.i("d.E"))
B.a.al(n,new A.jk())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.u(b)?this.es(b).T():null},
ii(a){return a instanceof A.t?this.h(0,a.a):a},
bA(a){var s,r,q=this.es(a)
q.T()
q.t()
s=q.b
r=this.c.h(0,a)
r.toString
return A.Y(this.a,s+2,r-21)},
cu(a,b){var s,r,q,p,o,n,m,l,k
t.nO.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.t){n=m.a
if(b.C(0,n))continue
if(p.u(n)){l=p.h(0,n)
l.toString
l=new A.a2(o,l)
l.t()
l.t()
l.t()
k=l.T()}else k=null
if(q.b(k)&&B.a.C(B.cj,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.a.E(s,m.gau())
else if(r.b(m))B.a.E(s,m)}},
es(a){var s=this.b.h(0,a)
s.toString
s=new A.a2(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.jk.prototype={
$2(a,b){var s=t.p6
return B.b.ai(s.a(a).b,s.a(b).b)},
$S:129}
A.bS.prototype={
bg(a,b,c,d){var s=t.h,r=A.b([B.n.a7(""+b+" 0 obj\r\n"),B.n.a7(A.ds(c))],s)
if(d!=null)B.a.E(r,A.b([B.n.a7("stream\r\n"),d,B.n.a7("\r\nendstream")],s))
r.push(B.n.a7("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
aR(a,b,c){return this.bg(0,b,c,null)},
eN(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.V(s,s.r,s.e,A.f(s).i("V<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.l();){m=r.d
if(c.u(m))this.aR(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.Y(q,l,k)],n))}}},
aO(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.cA(A.b([],t.h))
s.p(0,B.n.a7("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.f(r).i("a_<1>")
p=A.q(new A.a_(r,q),q.i("d.E"))
B.a.bo(p)
o=new A.bn("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.h.bI(""+s.gk(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.a.a8(q,s.ghV(s))}j=s.gk(0)
r=A.bZ(a,t.N,t.X)
r.m(0,"Size",""+(B.a.gR(p)+1))
r="trailer\r\n"+A.ds(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.n.a7(o.A(0)))
return s.ba()}}
A.oH.prototype={
$1(a){return A.ql(a,this.a)},
$S:56}
A.oI.prototype={
$1(a){return A.ql(a,this.a)},
$S:56}
A.oW.prototype={
$2(a,b){return new A.Z(A.ao(a),A.ib(b,this.a),t.eB)},
$S:131}
A.a2.prototype={
cg(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
t(){var s,r,q,p,o,n=this
n.cg()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.w1(o)}else o=!1
if(!o)break;++r
n.b=r}return B.j.a5(A.Y(q,s,r))},
T(){var s,r,q,p,o,n,m,l,k=this,j=A.dP(k.cg()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.y(t.N,t.X)
while(k.cg()!==62)q.m(0,B.h.av(k.t(),1),k.T())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.cg()!==93)p.push(k.T());++k.b
return p}if(i){o=k.b
s=k.a
r=B.e.dB(s,62,o)+1
k.b=r
return B.j.a5(A.Y(s,o,r))}if("("===j)return k.hN()
n=k.t()
m=A.eX(n,null)
l=k.b
if(m==null)return n
if(k.t()==="0"&&k.t()==="R")return new A.t(m)
k.b=l
return n},
hN(){var s,r,q=this,p=q.b,o=q.a,n=o.length,m=p,l=0
do{s=q.b=m+1
if(!(m>=0&&m<n))return A.a(o,m)
r=o[m]
if(r===92){m=q.b=s+1
s=m}else m=s
if(r===40)++l
if(r===41)--l}while(l>0)
return B.j.a5(A.Y(o,p,s))}}
A.ox.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.tC(A.cH(a).data)
k.toString
s=t.d2.a(k)
r=J.W(s,"id")
try{k=J.W(s,"method")
k.toString
A.ao(k)
m=J.W(s,"request")
m.toString
q=A.yT(this.a,k,t.f.a(m))
p=J.W(q,"value")
k=t.kG
o=t.p.b(p)?A.b([A.cH(p.buffer)],k):A.b([],k)
v.G.postMessage(A.qh(A.ah(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.aI(l)
v.G.postMessage(A.qh(A.ah(["id",r,"crash",A.J(n)],t.N,t.X)),A.b([],t.kG))}},
$S:132}
A.cz.prototype={}
A.jJ.prototype={
$1(a){a.toString
return A.aj(a)},
$S:133}
A.ph.prototype={
$1(a){return B.c.aI(A.a6(a),6)},
$S:11}
A.pf.prototype={
$1(a){return A.cG(a)?1:0},
$S:134}
A.pg.prototype={
$1(a){return B.c.aI(A.a6(a),4)},
$S:11}
A.lB.prototype={
$2(a,b){var s,r,q=t.cy
q.a(a)
q.a(b)
q=a.b.a
s=b.b.a
r=B.c.ai(q[1]+q[2],s[1]+s[2])
return r!==0?r:a.a-b.a},
$S:135}
A.lC.prototype={
$1(a){return A.l(a)>65535},
$S:0}
A.mc.prototype={
$1(a){return B.c.aI(a/this.a.d*1000,1)},
$S:11}
A.ma.prototype={
$1(a){return t.bJ.a(a).c},
$S:136}
A.mb.prototype={
$2(a,b){return B.h.bI(B.b.fh(a,16),b,"0").toUpperCase()},
$S:137}
A.pi.prototype={
$1(a){var s
A.l(a)
s=this.a.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a].b},
$S:0}
A.m6.prototype={
$1(a){var s,r,q,p,o,n=A.b([],t.u),m=this.a.h(0,a)
m=m==null?null:m.d
if(m==null)m=B.G
s=m.length
r=this.b.a
q=0
for(;q<m.length;m.length===s||(0,A.I)(m),++q){p=m[q]
if(p.a===B.a9){o=A.hx(B.j.a5(A.Y(r,p.b,p.c)))
if(o==null)o=0}else o=0
n.push(o)}return n},
$S:138}
A.m5.prototype={
$1(a){var s=this.a
if(s.h(0,a)==null)s=0
else{s=s.h(0,a)
s.toString
s=this.b.fe(s)}return s},
$S:139}
A.m2.prototype={
$1(a){A.a6(a)
return a>=32&&a<=65535},
$S:27}
A.m3.prototype={
$1(a){A.a6(a)
return a>-2&&a<2},
$S:27}
A.m7.prototype={
$1(a){return B.c.iG(a*1000)/1000},
$S:9}
A.m4.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
t.H.a(a)
s=J.v(a)
r=s.gk(a)===4
q=e
p=e
o=e
if(r){n=s.h(a,0)
q=s.h(a,1)
p=s.h(a,2)
o=s.h(a,3)}else n=e
if(!r)throw A.e(A.N("Pattern matching error"))
s=f.b
r=s.length
if(0>=r)return A.a(s,0)
m=s[0]
if(typeof p!=="number")return A.H(p)
if(typeof n!=="number")return n.P()
if(1>=r)return A.a(s,1)
l=s[1]
if(typeof o!=="number")return A.H(o)
if(typeof q!=="number")return q.P()
if(2>=r)return A.a(s,2)
k=s[2]
if(3>=r)return A.a(s,3)
s=A.b([n+m*p,q+l*o,k*p,s[3]*o],t.u)
k=f.d.$1(f.e*o)
l=B.c.v(f.f)
m=f.r
r=m.length
if(0>=r)return A.a(m,0)
j=B.c.v(m[0])
if(!(j>=0&&j<3))return A.a(B.al,j)
j=B.al[j]
if(1>=r)return A.a(m,1)
i=m[1]
if(2>=r)return A.a(m,2)
h=m[2]
if(3>=r)return A.a(m,3)
g=m[3]
if(4>=r)return A.a(m,4)
return new A.cz(f.a,s,q+f.c*o,k,l,j,i===1,h===1,g===1,m[4]===1,B.ce)},
$S:140};(function aliases(){var s=J.cs.prototype
s.fA=s.A
s=A.C.prototype
s.dU=s.ad
s=A.d.prototype
s.fz=s.by})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"x3","v8",57)
r(A.cA.prototype,"ghV","p",25)
q(A.bH.prototype,"gbi","u",5)
p(A,"xl","vr",12)
q(A.ax.prototype,"gbi","u",5)
q(A.bJ.prototype,"gbi","u",5)
r(A.aS.prototype,"gbD","C",5)
r(A.bj.prototype,"gbD","C",5)
q(A.bk.prototype,"gbi","u",5)
o(A,"y8","vK",20)
o(A,"y9","vL",20)
o(A,"ya","vM",20)
p(A,"tz","xT",4)
s(A,"yc","vd",57)
q(A.dU.prototype,"gbi","u",5)
r(A.bq.prototype,"gbD","C",5)
q(A.O.prototype,"gbi","u",5)
o(A,"tA","vN",1)
n(A,"yK",2,null,["$1$2","$2"],["tW",function(a,b){return A.tW(a,b,t.q)}],32,0)
n(A,"tU",2,null,["$1$2","$2"],["tV",function(a,b){return A.tV(a,b,t.q)}],32,0)
o(A,"yd","tb",51)
q(A.S.prototype,"gi0","bZ",2)
o(A,"tZ","pW",5)
m(A.bw.prototype,"giC",0,4,null,["$4"],["bl"],88,0,0)
o(A,"yL","xa",0)
o(A,"yM","qm",1)
l(A.X.prototype,"geP","bY",95)
q(A.hr.prototype,"gf5","cw",54)
q(A.f5.prototype,"gi1","i2",2)
o(A,"u0","pZ",106)
o(A,"yU","ds",96)
q(A.be.prototype,"gih","ii",13)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.o,null)
q(A.o,[A.pz,J.hf,A.f_,J.cP,A.dg,A.cA,A.d,A.ed,A.aR,A.O,A.ad,A.C,A.jl,A.aU,A.cZ,A.bB,A.ew,A.df,A.f0,A.et,A.Q,A.af,A.bA,A.a5,A.dA,A.cb,A.c2,A.jB,A.j2,A.ev,A.fw,A.iW,A.V,A.aK,A.cY,A.cW,A.fd,A.hJ,A.f2,A.hY,A.k8,A.i2,A.bz,A.hO,A.i_,A.kO,A.hK,A.dq,A.bh,A.hM,A.dh,A.aE,A.hL,A.hW,A.jO,A.fa,A.hP,A.cc,A.fc,A.av,A.fR,A.ee,A.iG,A.kR,A.b7,A.cl,A.ka,A.hq,A.f1,A.kb,A.bT,A.Z,A.aw,A.hZ,A.jp,A.eZ,A.bn,A.j1,A.ku,A.fZ,A.iH,A.jL,A.jN,A.iz,A.bp,A.kt,A.kN,A.iJ,A.jK,A.d0,A.k9,A.hd,A.b8,A.es,A.a7,A.bV,A.h0,A.cn,A.dE,A.iA,A.ks,A.iI,A.j6,A.e9,A.fU,A.cC,A.bC,A.dL,A.kL,A.ex,A.bL,A.fB,A.aG,A.L,A.bl,A.S,A.aV,A.eV,A.ky,A.bw,A.iV,A.bY,A.X,A.c7,A.km,A.an,A.d1,A.j8,A.kH,A.ab,A.aP,A.b9,A.hr,A.kz,A.hs,A.kE,A.jg,A.t,A.be,A.bS,A.a2,A.cz])
q(J.hf,[J.hh,J.eE,J.eG,J.dG,J.dH,J.cV,J.cq])
q(J.eG,[J.cs,J.z,A.ct,A.eP])
q(J.cs,[J.hu,J.ca,J.bX])
r(J.hg,A.f_)
r(J.iR,J.z)
q(J.cV,[J.dF,J.eF])
q(A.d,[A.cB,A.G,A.c_,A.a1,A.bR,A.f3,A.c3,A.cT,A.dj,A.hI,A.hX,A.cE,A.cx,A.ef,A.eg,A.eh,A.ei,A.ej,A.ek,A.el,A.em,A.en,A.eo,A.ep,A.eq,A.er,A.ey,A.aO,A.d2,A.d3,A.d4,A.d5,A.d6,A.d7,A.d8,A.d9,A.da,A.db,A.dc,A.dd,A.dO])
q(A.cB,[A.cQ,A.fC])
r(A.f8,A.cQ)
r(A.f7,A.fC)
q(A.aR,[A.fT,A.iq,A.he,A.fS,A.hE,A.oe,A.og,A.k4,A.k3,A.lm,A.kk,A.kr,A.iZ,A.ov,A.oJ,A.oK,A.nA,A.jM,A.im,A.ij,A.it,A.iu,A.oM,A.oL,A.np,A.nq,A.jR,A.k2,A.jX,A.jW,A.jT,A.jV,A.jS,A.jZ,A.k_,A.jY,A.k0,A.mH,A.lu,A.lq,A.lv,A.mO,A.mQ,A.lf,A.lh,A.li,A.lj,A.ll,A.lX,A.lZ,A.lY,A.mg,A.kM,A.lF,A.lI,A.lO,A.lJ,A.lK,A.lL,A.lN,A.lH,A.lE,A.nd,A.ne,A.nc,A.n9,A.n8,A.nb,A.nh,A.ng,A.mh,A.mS,A.mR,A.lS,A.m9,A.m8,A.mL,A.mJ,A.mI,A.mF,A.m1,A.jm,A.jn,A.jo,A.l3,A.kZ,A.l0,A.l_,A.l2,A.kY,A.kT,A.kU,A.kW,A.kX,A.kV,A.nf,A.oR,A.oP,A.oO,A.oQ,A.oN,A.nN,A.nQ,A.nR,A.nW,A.nY,A.nX,A.nV,A.nS,A.nO,A.kw,A.kx,A.lp,A.lo,A.le,A.lQ,A.lP,A.mU,A.pa,A.pc,A.pb,A.mp,A.j3,A.j5,A.j4,A.oS,A.ok,A.ol,A.jd,A.oi,A.oj,A.oC,A.oB,A.mB,A.oh,A.nm,A.od,A.o6,A.o7,A.o2,A.o3,A.o1,A.o4,A.o5,A.o_,A.o0,A.nv,A.nw,A.nt,A.nu,A.ns,A.nK,A.p0,A.nC,A.on,A.nE,A.nD,A.nF,A.nz,A.nx,A.nM,A.nL,A.lr,A.lw,A.ls,A.lt,A.mD,A.mx,A.my,A.mz,A.ld,A.lc,A.nj,A.ni,A.mu,A.mt,A.mr,A.ms,A.lA,A.ly,A.lx,A.nJ,A.nH,A.nI,A.nG,A.nn,A.oA,A.o8,A.pe,A.oo,A.oV,A.oU,A.oT,A.lD,A.mv,A.mw,A.mq,A.oX,A.n3,A.n2,A.ob,A.jz,A.jA,A.jr,A.jv,A.jw,A.jx,A.jy,A.ou,A.or,A.m_,A.kn,A.p4,A.p5,A.p6,A.p7,A.mf,A.mj,A.mi,A.p_,A.oY,A.oZ,A.kI,A.p8,A.me,A.p1,A.kC,A.kA,A.kB,A.jb,A.ja,A.jI,A.jH,A.jG,A.jF,A.oE,A.oG,A.oF,A.p2,A.n6,A.n5,A.n4,A.n_,A.n0,A.mY,A.mX,A.m0,A.kF,A.kG,A.lU,A.lT,A.mW,A.mV,A.lR,A.n1,A.jh,A.oH,A.oI,A.ox,A.jJ,A.ph,A.pf,A.pg,A.lC,A.mc,A.ma,A.pi,A.m6,A.m5,A.m2,A.m3,A.m7,A.m4])
q(A.fT,[A.k7,A.ir,A.ix,A.iT,A.of,A.ln,A.nl,A.kl,A.kq,A.iY,A.j_,A.iw,A.iv,A.no,A.k1,A.jU,A.mP,A.lk,A.lV,A.lW,A.mG,A.lM,A.l4,A.l6,A.l5,A.l7,A.l1,A.nT,A.nU,A.nP,A.lb,A.p9,A.pd,A.ny,A.nk,A.lz,A.mN,A.mM,A.jt,A.ju,A.op,A.oq,A.os,A.ot,A.ko,A.kp,A.p3,A.mk,A.ml,A.mm,A.kJ,A.kD,A.n7,A.mZ,A.ji,A.jk,A.oW,A.lB,A.mb])
r(A.bN,A.f7)
q(A.O,[A.bH,A.bk,A.dU])
q(A.ad,[A.cr,A.c8,A.hj,A.hG,A.hz,A.hN,A.fP,A.bv,A.f4,A.hF,A.de,A.fV])
r(A.dR,A.C)
r(A.au,A.dR)
q(A.G,[A.a3,A.bQ,A.a_,A.aB,A.aA,A.di,A.fb])
q(A.a3,[A.c5,A.a9,A.bd,A.f9])
r(A.bP,A.c_)
r(A.dD,A.c3)
r(A.dC,A.cT)
q(A.a5,[A.b1,A.aX,A.cd])
q(A.b1,[A.u,A.fi,A.cD,A.fj,A.fk,A.fl,A.dl,A.dW,A.fm])
q(A.aX,[A.dm,A.fn,A.dn,A.dX,A.fo,A.ce,A.dY,A.dp,A.fp,A.fq])
q(A.cd,[A.fr,A.fs,A.ft,A.fu])
q(A.dA,[A.ax,A.bJ])
q(A.c2,[A.dB,A.fv])
q(A.dB,[A.aS,A.bj])
r(A.bW,A.he)
q(A.fS,[A.je,A.k5,A.k6,A.kP,A.kc,A.kg,A.kf,A.ke,A.kd,A.kj,A.ki,A.kh,A.jQ,A.jP,A.mT,A.fX,A.l9,A.il,A.lg,A.lG,A.na,A.mK,A.nZ,A.mE,A.js,A.md])
r(A.eU,A.c8)
q(A.hE,[A.hD,A.dy])
r(A.cX,A.bk)
r(A.dJ,A.ct)
q(A.eP,[A.eJ,A.aL])
q(A.aL,[A.fe,A.fg])
r(A.ff,A.fe)
r(A.cu,A.ff)
r(A.fh,A.fg)
r(A.bb,A.fh)
q(A.cu,[A.eK,A.eL])
q(A.bb,[A.eM,A.eN,A.eO,A.eQ,A.eR,A.eS,A.d_])
r(A.dZ,A.hN)
r(A.f6,A.hM)
r(A.dV,A.dU)
r(A.bq,A.fv)
q(A.av,[A.i1,A.i0,A.h2,A.hH,A.cS])
r(A.fY,A.ee)
r(A.hk,A.fY)
r(A.hm,A.i1)
r(A.hl,A.i0)
q(A.bv,[A.c1,A.ha])
r(A.l8,A.jL)
r(A.la,A.jN)
q(A.ka,[A.dS,A.ec,A.bI,A.aN,A.cp,A.hi,A.iF,A.P,A.cv])
q(A.d0,[A.hn,A.cw])
r(A.dx,A.bT)
q(A.dx,[A.fN,A.fO])
r(A.hc,A.hd)
r(A.h1,A.fR)
q(A.cS,[A.hQ,A.hT,A.hU])
q(A.h1,[A.hS,A.hV])
r(A.hR,A.hS)
q(A.hV,[A.hA,A.hB])
r(A.fW,A.er)
r(A.h_,A.bV)
r(A.co,A.dE)
r(A.iS,A.iA)
q(A.aO,[A.h3,A.h4,A.h5,A.h6,A.h7,A.h8,A.ez,A.eA,A.eB,A.h9,A.eC,A.eD])
r(A.f5,A.hs)
s(A.dR,A.bA)
s(A.fC,A.C)
s(A.fe,A.C)
s(A.ff,A.af)
s(A.fg,A.C)
s(A.fh,A.af)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",j:"double",x:"num",n:"String",p:"bool",aw:"Null",m:"List",o:"Object",A:"Map",ag:"JSObject"},mangledNames:{},types:["p(c)","c(c)","~(c)","aw(c)","~()","p(o?)","c(c,c)","R(S)","m<j>(c)","j(j)","~(bC)","n(j)","c()","o?(o?)","R()","bw(c)","aV(c)","j(m<j>)","c(X,X)","p(an)","~(~())","~(@)","n(c)","~(S)","m<c>(S)","~(m<c>)","~(fB)","p(j)","c(j)","aV(S)","j(X)","p(bY)","0^(0^,0^)<x>","~(o?,o?)","0&()","~(c,bC)","c(c,c,c,c)","aw(@)","A<n,o?>(S)","c?(c)","j(j?,j)","A<c,aG>(S)","aw()","c(S)","j(c)","aw(S)","m<A<n,o?>>(S)","R(c)","~(c,m<j>)","A<n,o?>(n)","p(n)","p(m<j>)","c(an,an)","A<n,o?>(A<n,o?>,A<n,o?>,A<n,o?>)","p(aP)","~(n)","p(@)","c(@,@)","bL(o?)","+(R,A<c,aG>)(S)","A<c,aG>(R,d<c>)","p()","~(c,aG)","~(c,m<bL>)","aW<c>(c)","p(+(c,c))","~(m<c>{isTidy:p})","o?(o?,A<n,o?>)","m<o?>(o?,d<c>)","p(d0)","~(d<c>,~(m<c>))","~(d<c>)","bw?(c)","0^(S,m<c>,0^(S))<o?>","aw(o,cy)","~(n,n)","m<+bounds,type(m<j>?,c)>(c)","p(Z<c,c>)","m<A<n,o?>>(c)","n(+dictionary,names,shapes(A<n,o?>,R,m<n>))","b9(c)","p(b9)","n?(b9)","c(+end,start,text(c,c,n),+end,start,text(c,c,n))","~(~(c,bC))","m<+bytes,filter,number(R,o,c)>(S)","~(c,m<+bounds,type(m<j>?,c)>)","@(@)","m<j>(j,j,j,j)","j?(c)","A<n,o?>(c)","p(+box,id(m<j>,c))","p(aW<n>)","p(n,o?)","o?(c)","j(j,j)","n(o?)","Z<+(c,+family,isBold,isItalic(n,p,p)),c>(Z<+(c,+family,isBold,isItalic(n,p,p)),c>,Z<+(c,+family,isBold,isItalic(n,p,p)),c>)","X(X,X)","cC(c)","c(X)","~(c,cC)","p(m<X>)","c(c7,c7)","@(@,n)","c(+end,first,pieces,start(j,X,m<X>,j),+end,first,pieces,start(j,X,m<X>,j))","d<A<n,o?>>(o?)","aw(@,cy)","p(X)","@(n)","j(an)","an(an,an)","R(n)","aw(~())","j(j,aP)","m<o?>(n)","R?(S)","p(A<o?,o?>)","c(+(c,c,R),+(c,c,R))","p(+(c,c,R))","c(c,c,c)","~(n[R?])","+(be,be?)(S)","be(S)","~(c,c)","dQ(c)","o?(n)","c(n)","+(R,R)(n[m<c>])","c(Z<c,c>,Z<c,c>)","0^(0^(S))<o?>","Z<n,o?>(@,@)","~(ag)","j(o?)","c(p)","c(+(c,+isRightToLeft,left,right,text(p,j,j,n)),+(c,+isRightToLeft,left,right,text(p,j,j,n)))","j(+start,unicode,width(j,c,j))","n(c,c)","m<j>(n)","j(n)","cz(m<j>)","A<c,aG>(S,d<c>)","~(c,@)","+(R,A<c,aG>)({onTop!aW<c>})","j(j,m<X>)","m<+(aV,m<j>)>(c)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.u&&a.b(c.a)&&b.b(c.b),"2;after,before":(a,b)=>c=>c instanceof A.fi&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.cD&&a.b(c.a)&&b.b(c.b),"2;box,id":(a,b)=>c=>c instanceof A.fj&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.fk&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.fl&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.dl&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.dW&&a.b(c.a)&&b.b(c.b),"2;isAfterGap,places":(a,b)=>c=>c instanceof A.fm&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.dm&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,number,object":(a,b,c)=>d=>d instanceof A.fn&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,page,value":(a,b,c)=>d=>d instanceof A.dn&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.dX&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;dictionary,names,shapes":(a,b,c)=>d=>d instanceof A.fo&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.ce&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dY&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;font,isDownward,scale":(a,b,c)=>d=>d instanceof A.dp&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;line,picture,rect":(a,b,c)=>d=>d instanceof A.fp&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unicode,width":(a,b,c)=>d=>d instanceof A.fq&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;end,first,pieces,start":a=>b=>b instanceof A.fr&&A.oD(a,b.a),"4;isRightToLeft,left,right,text":a=>b=>b instanceof A.fs&&A.oD(a,b.a),"5;end,ids,line,mark,start":a=>b=>b instanceof A.ft&&A.oD(a,b.a),"5;file,length,pages,password,sum":a=>b=>b instanceof A.fu&&A.oD(a,b.a)}}
A.wb(v.typeUniverse,JSON.parse('{"bX":"cs","hu":"cs","ca":"cs","zd":"ct","hh":{"p":[],"a4":[]},"eE":{"aw":[],"a4":[]},"eG":{"ag":[]},"cs":{"ag":[]},"z":{"m":["1"],"G":["1"],"ag":[],"d":["1"],"aJ":["1"]},"hg":{"f_":[]},"iR":{"z":["1"],"m":["1"],"G":["1"],"ag":[],"d":["1"],"aJ":["1"]},"cP":{"B":["1"]},"cV":{"j":[],"x":[],"b6":["x"]},"dF":{"j":[],"c":[],"x":[],"b6":["x"],"a4":[]},"eF":{"j":[],"x":[],"b6":["x"],"a4":[]},"cq":{"n":[],"b6":["n"],"j9":[],"aJ":["@"],"a4":[]},"dg":{"pv":[]},"cA":{"pv":[]},"cB":{"d":["2"]},"ed":{"B":["2"]},"cQ":{"cB":["1","2"],"d":["2"],"d.E":"2"},"f8":{"cQ":["1","2"],"cB":["1","2"],"G":["2"],"d":["2"],"d.E":"2"},"f7":{"C":["2"],"m":["2"],"cB":["1","2"],"G":["2"],"d":["2"]},"bN":{"f7":["1","2"],"C":["2"],"m":["2"],"cB":["1","2"],"G":["2"],"d":["2"],"C.E":"2","d.E":"2"},"bH":{"O":["3","4"],"A":["3","4"],"O.K":"3","O.V":"4"},"cr":{"ad":[]},"au":{"C":["c"],"bA":["c"],"m":["c"],"G":["c"],"d":["c"],"C.E":"c","bA.E":"c"},"G":{"d":["1"]},"a3":{"G":["1"],"d":["1"]},"c5":{"a3":["1"],"G":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"aU":{"B":["1"]},"c_":{"d":["2"],"d.E":"2"},"bP":{"c_":["1","2"],"G":["2"],"d":["2"],"d.E":"2"},"cZ":{"B":["2"]},"a9":{"a3":["2"],"G":["2"],"d":["2"],"d.E":"2","a3.E":"2"},"a1":{"d":["1"],"d.E":"1"},"bB":{"B":["1"]},"bR":{"d":["2"],"d.E":"2"},"ew":{"B":["2"]},"f3":{"d":["1"],"d.E":"1"},"df":{"B":["1"]},"c3":{"d":["1"],"d.E":"1"},"dD":{"c3":["1"],"G":["1"],"d":["1"],"d.E":"1"},"f0":{"B":["1"]},"bQ":{"G":["1"],"d":["1"],"d.E":"1"},"et":{"B":["1"]},"cT":{"d":["+(c,1)"],"d.E":"+(c,1)"},"dC":{"cT":["1"],"G":["+(c,1)"],"d":["+(c,1)"],"d.E":"+(c,1)"},"Q":{"B":["+(c,1)"]},"dR":{"C":["1"],"bA":["1"],"m":["1"],"G":["1"],"d":["1"]},"bd":{"a3":["1"],"G":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"u":{"b1":[],"a5":[]},"fi":{"b1":[],"a5":[]},"cD":{"b1":[],"a5":[]},"fj":{"b1":[],"a5":[]},"fk":{"b1":[],"a5":[]},"fl":{"b1":[],"a5":[]},"dl":{"b1":[],"a5":[]},"dW":{"b1":[],"a5":[]},"fm":{"b1":[],"a5":[]},"dm":{"aX":[],"a5":[]},"fn":{"aX":[],"a5":[]},"dn":{"aX":[],"a5":[]},"dX":{"aX":[],"a5":[]},"fo":{"aX":[],"a5":[]},"ce":{"aX":[],"a5":[]},"dY":{"aX":[],"a5":[]},"dp":{"aX":[],"a5":[]},"fp":{"aX":[],"a5":[]},"fq":{"aX":[],"a5":[]},"fr":{"cd":[],"a5":[]},"fs":{"cd":[],"a5":[]},"ft":{"cd":[],"a5":[]},"fu":{"cd":[],"a5":[]},"dA":{"A":["1","2"]},"ax":{"dA":["1","2"],"A":["1","2"]},"dj":{"d":["1"],"d.E":"1"},"cb":{"B":["1"]},"bJ":{"dA":["1","2"],"A":["1","2"]},"dB":{"c2":["1"],"aW":["1"],"G":["1"],"d":["1"]},"aS":{"dB":["1"],"c2":["1"],"aW":["1"],"G":["1"],"d":["1"]},"bj":{"dB":["1"],"c2":["1"],"aW":["1"],"G":["1"],"d":["1"]},"he":{"aR":[],"bU":[]},"bW":{"aR":[],"bU":[]},"eU":{"c8":[],"ad":[]},"hj":{"ad":[]},"hG":{"ad":[]},"fw":{"cy":[]},"aR":{"bU":[]},"fS":{"aR":[],"bU":[]},"fT":{"aR":[],"bU":[]},"hE":{"aR":[],"bU":[]},"hD":{"aR":[],"bU":[]},"dy":{"aR":[],"bU":[]},"hz":{"ad":[]},"bk":{"O":["1","2"],"pB":["1","2"],"A":["1","2"],"O.K":"1","O.V":"2"},"a_":{"G":["1"],"d":["1"],"d.E":"1"},"V":{"B":["1"]},"aB":{"G":["1"],"d":["1"],"d.E":"1"},"aK":{"B":["1"]},"aA":{"G":["Z<1,2>"],"d":["Z<1,2>"],"d.E":"Z<1,2>"},"cY":{"B":["Z<1,2>"]},"cX":{"bk":["1","2"],"O":["1","2"],"pB":["1","2"],"A":["1","2"],"O.K":"1","O.V":"2"},"b1":{"a5":[]},"aX":{"a5":[]},"cd":{"a5":[]},"cW":{"vz":[],"j9":[]},"fd":{"eY":[],"dI":[]},"hI":{"d":["eY"],"d.E":"eY"},"hJ":{"B":["eY"]},"f2":{"dI":[]},"hX":{"d":["dI"],"d.E":"dI"},"hY":{"B":["dI"]},"dJ":{"ct":[],"ag":[],"eb":[],"a4":[]},"ct":{"ag":[],"eb":[],"a4":[]},"eP":{"ag":[]},"i2":{"eb":[]},"eJ":{"pu":[],"ag":[],"a4":[]},"aL":{"ba":["1"],"ag":[],"aJ":["1"]},"cu":{"C":["j"],"aL":["j"],"m":["j"],"ba":["j"],"G":["j"],"ag":[],"aJ":["j"],"d":["j"],"af":["j"]},"bb":{"C":["c"],"aL":["c"],"m":["c"],"ba":["c"],"G":["c"],"ag":[],"aJ":["c"],"d":["c"],"af":["c"]},"eK":{"cu":[],"iC":[],"C":["j"],"aL":["j"],"m":["j"],"ba":["j"],"G":["j"],"ag":[],"aJ":["j"],"d":["j"],"af":["j"],"a4":[],"C.E":"j","af.E":"j"},"eL":{"cu":[],"iD":[],"C":["j"],"aL":["j"],"m":["j"],"ba":["j"],"G":["j"],"ag":[],"aJ":["j"],"d":["j"],"af":["j"],"a4":[],"C.E":"j","af.E":"j"},"eM":{"bb":[],"iL":[],"C":["c"],"aL":["c"],"m":["c"],"ba":["c"],"G":["c"],"ag":[],"aJ":["c"],"d":["c"],"af":["c"],"a4":[],"C.E":"c","af.E":"c"},"eN":{"bb":[],"iM":[],"C":["c"],"aL":["c"],"m":["c"],"ba":["c"],"G":["c"],"ag":[],"aJ":["c"],"d":["c"],"af":["c"],"a4":[],"C.E":"c","af.E":"c"},"eO":{"bb":[],"iN":[],"C":["c"],"aL":["c"],"m":["c"],"ba":["c"],"G":["c"],"ag":[],"aJ":["c"],"d":["c"],"af":["c"],"a4":[],"C.E":"c","af.E":"c"},"eQ":{"bb":[],"jD":[],"C":["c"],"aL":["c"],"m":["c"],"ba":["c"],"G":["c"],"ag":[],"aJ":["c"],"d":["c"],"af":["c"],"a4":[],"C.E":"c","af.E":"c"},"eR":{"bb":[],"dQ":[],"C":["c"],"aL":["c"],"m":["c"],"ba":["c"],"G":["c"],"ag":[],"aJ":["c"],"d":["c"],"af":["c"],"a4":[],"C.E":"c","af.E":"c"},"eS":{"bb":[],"jE":[],"C":["c"],"aL":["c"],"m":["c"],"ba":["c"],"G":["c"],"ag":[],"aJ":["c"],"d":["c"],"af":["c"],"a4":[],"C.E":"c","af.E":"c"},"d_":{"bb":[],"R":[],"C":["c"],"aL":["c"],"m":["c"],"ba":["c"],"G":["c"],"ag":[],"aJ":["c"],"d":["c"],"af":["c"],"a4":[],"C.E":"c","af.E":"c"},"hN":{"ad":[]},"dZ":{"c8":[],"ad":[]},"dq":{"B":["1"]},"cE":{"d":["1"],"d.E":"1"},"bh":{"ad":[]},"f6":{"hM":["1"]},"aE":{"cR":["1"]},"dU":{"O":["1","2"],"A":["1","2"]},"dV":{"dU":["1","2"],"O":["1","2"],"A":["1","2"],"O.K":"1","O.V":"2"},"di":{"G":["1"],"d":["1"],"d.E":"1"},"fa":{"B":["1"]},"bq":{"c2":["1"],"qZ":["1"],"aW":["1"],"G":["1"],"d":["1"]},"cc":{"B":["1"]},"C":{"m":["1"],"G":["1"],"d":["1"]},"O":{"A":["1","2"]},"fb":{"G":["2"],"d":["2"],"d.E":"2"},"fc":{"B":["2"]},"c2":{"aW":["1"],"G":["1"],"d":["1"]},"fv":{"c2":["1"],"aW":["1"],"G":["1"],"d":["1"]},"i1":{"av":["n","m<c>"]},"i0":{"av":["m<c>","n"]},"fR":{"bK":["m<c>"]},"fY":{"ee":["n","m<c>"]},"h2":{"av":["n","n"],"av.T":"n"},"hk":{"ee":["n","m<c>"]},"hm":{"av":["n","m<c>"],"av.T":"m<c>"},"hl":{"av":["m<c>","n"],"av.T":"n"},"hH":{"av":["n","m<c>"],"av.T":"m<c>"},"b7":{"b6":["b7"]},"j":{"x":[],"b6":["x"]},"cl":{"b6":["cl"]},"c":{"x":[],"b6":["x"]},"m":{"G":["1"],"d":["1"]},"x":{"b6":["x"]},"eY":{"dI":[]},"aW":{"G":["1"],"d":["1"]},"n":{"b6":["n"],"j9":[]},"fP":{"ad":[]},"c8":{"ad":[]},"bv":{"ad":[]},"c1":{"ad":[]},"ha":{"c1":[],"ad":[]},"f4":{"ad":[]},"hF":{"ad":[]},"de":{"ad":[]},"fV":{"ad":[]},"hq":{"ad":[]},"f1":{"ad":[]},"f9":{"a3":["1"],"G":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"hZ":{"cy":[]},"cx":{"d":["c"],"d.E":"c"},"eZ":{"B":["c"]},"iN":{"m":["c"],"G":["c"],"d":["c"]},"R":{"m":["c"],"G":["c"],"d":["c"]},"jE":{"m":["c"],"G":["c"],"d":["c"]},"iL":{"m":["c"],"G":["c"],"d":["c"]},"jD":{"m":["c"],"G":["c"],"d":["c"]},"iM":{"m":["c"],"G":["c"],"d":["c"]},"dQ":{"m":["c"],"G":["c"],"d":["c"]},"iC":{"m":["j"],"G":["j"],"d":["j"]},"iD":{"m":["j"],"G":["j"],"d":["j"]},"hn":{"d0":[]},"hc":{"hd":[]},"cw":{"d0":[]},"es":{"bK":["b8"]},"cS":{"av":["m<c>","b8"]},"h1":{"bK":["m<c>"]},"hQ":{"cS":[],"av":["m<c>","b8"],"av.T":"b8"},"hS":{"bK":["m<c>"]},"hR":{"bK":["m<c>"]},"hT":{"cS":[],"av":["m<c>","b8"],"av.T":"b8"},"hU":{"cS":[],"av":["m<c>","b8"],"av.T":"b8"},"hV":{"bK":["m<c>"]},"hA":{"bK":["m<c>"]},"hB":{"bK":["m<c>"]},"a7":{"B":["x"]},"ef":{"M":[],"d":["x"],"d.E":"x"},"eg":{"M":[],"d":["x"],"d.E":"x"},"eh":{"M":[],"d":["x"],"d.E":"x"},"ei":{"M":[],"d":["x"],"d.E":"x"},"ej":{"M":[],"d":["x"],"d.E":"x"},"ek":{"M":[],"d":["x"],"d.E":"x"},"el":{"M":[],"d":["x"],"d.E":"x"},"em":{"M":[],"d":["x"],"d.E":"x"},"en":{"M":[],"d":["x"],"d.E":"x"},"eo":{"M":[],"d":["x"],"d.E":"x"},"ep":{"M":[],"d":["x"],"d.E":"x"},"eq":{"M":[],"d":["x"],"d.E":"x"},"er":{"M":[],"d":["x"],"d.E":"x"},"fW":{"M":[],"d":["x"],"d.E":"x"},"h_":{"bV":[]},"co":{"dE":[]},"ey":{"d":["F"],"d.E":"F"},"aO":{"d":["F"]},"h3":{"aO":[],"d":["F"],"d.E":"F"},"h4":{"aO":[],"d":["F"],"d.E":"F"},"h5":{"aO":[],"d":["F"],"d.E":"F"},"h6":{"aO":[],"d":["F"],"d.E":"F"},"h7":{"aO":[],"d":["F"],"d.E":"F"},"h8":{"aO":[],"d":["F"],"d.E":"F"},"ez":{"aO":[],"d":["F"],"d.E":"F"},"eA":{"aO":[],"d":["F"],"d.E":"F"},"eB":{"aO":[],"d":["F"],"d.E":"F"},"h9":{"aO":[],"d":["F"],"d.E":"F"},"eC":{"aO":[],"d":["F"],"d.E":"F"},"eD":{"aO":[],"d":["F"],"d.E":"F"},"d2":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"d3":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"d4":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"d5":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"d6":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"d7":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"d8":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"d9":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"da":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"db":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"dc":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"dd":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"dO":{"F":[],"M":[],"d":["x"],"B":["F"],"d.E":"x"},"f5":{"hs":[]},"F":{"M":[],"B":["F"],"d":["x"]}}'))
A.wa(v.typeUniverse,JSON.parse('{"dR":1,"fC":2,"aL":1,"fv":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aH
return{w:s("bh"),lo:s("eb"),fW:s("pu"),aO:s("ec"),gS:s("au"),i:s("M"),bP:s("b6<@>"),O:s("aS<n>"),cs:s("b7"),jS:s("cl"),D:s("G<@>"),mF:s("L"),Q:s("ad"),ga:s("ex"),pk:s("iC"),kI:s("iD"),Z:s("bU"),aD:s("bJ<aN,c>"),mj:s("bJ<c,n>"),J:s("bj<c>"),c:s("cn"),r:s("dE"),id:s("bW<j>"),a7:s("b9"),m6:s("iL"),bW:s("iM"),jx:s("iN"),bx:s("d<A<n,o?>>"),kk:s("d<j>"),e7:s("d<@>"),Y:s("d<c>"),fT:s("z<ex>"),f0:s("z<ey>"),fI:s("z<b9>"),kG:s("z<ag>"),k5:s("z<bY>"),b0:s("z<m<X>>"),b:s("z<m<j>>"),ic:s("z<A<n,o>>"),d:s("z<A<n,o?>>"),hd:s("z<A<o?,o?>>"),e1:s("z<S>"),aX:s("z<aP>"),aq:s("z<eV>"),bw:s("z<dL>"),gy:s("z<bl>"),cY:s("z<aV>"),pl:s("z<d1>"),ax:s("z<+box,id(m<j>,c)>"),lU:s("z<+(aV,m<j>)>"),jY:s("z<+bytes,dictionary(R,A<n,o?>)>"),iX:s("z<+isAfterGap,places(p,m<an>)>"),hV:s("z<+(c,m<j>)>"),hD:s("z<+(c,c)>"),cR:s("z<+bounds,type(m<j>?,c)>"),aA:s("z<+(o?,m<n>)>"),gY:s("z<+bytes,filter,number(R,o,c)>"),lr:s("z<+start,unicode,width(j,c,j)>"),i5:s("z<+above,page,value(c,o?,o?)>"),oO:s("z<+above,number,object(c,c?,A<o?,o?>)>"),eL:s("z<+(c,c,R)>"),hR:s("z<+end,start,text(c,c,n)>"),pa:s("z<+font,isDownward,scale(n?,p,j)>"),nQ:s("z<+line,picture,rect(cz?,aV,m<j>)>"),ip:s("z<+isRightToLeft,left,right,text(p,j,j,n)>"),iP:s("z<+end,first,pieces,start(j,X,m<X>,j)>"),gC:s("z<+end,ids,line,mark,start(c,m<c>,cz(m<j>),c,c)>"),cH:s("z<t>"),ne:s("z<aW<c>>"),a5:s("z<bL>"),s:s("z<n>"),gK:s("z<c7>"),nq:s("z<X>"),h:s("z<R>"),jN:s("z<an>"),df:s("z<p>"),u:s("z<j>"),dG:s("z<@>"),t:s("z<c>"),dM:s("z<o?>"),oa:s("z<p?>"),kN:s("z<c?>"),a:s("z<x>"),iy:s("aJ<@>"),T:s("eE"),bp:s("ag"),dY:s("bX"),dX:s("ba<@>"),iM:s("bY"),ov:s("m<bY>"),jj:s("m<m<j>>"),fS:s("m<A<n,o?>>"),iU:s("m<+(aV,m<j>)>"),db:s("m<+bounds,type(m<j>?,c)>"),jZ:s("m<+bytes,filter,number(R,o,c)>"),W:s("m<bL>"),bF:s("m<n>"),g:s("m<X>"),_:s("m<R>"),H:s("m<j>"),j:s("m<@>"),L:s("m<c>"),oT:s("m<x>"),p6:s("Z<c,c>"),aw:s("Z<+(c,+family,isBold,isItalic(n,p,p)),c>"),eB:s("Z<n,o?>"),bS:s("A<n,t>"),f:s("A<@,@>"),e5:s("A<c,aG>"),mV:s("A<c,c>"),G:s("A<n,o?>"),o_:s("A<c,o?>"),d2:s("A<o?,o?>"),iS:s("a9<p,c>"),mK:s("a9<j,n>"),nE:s("a9<m<j>,j>"),eb:s("dJ"),dQ:s("cu"),aj:s("bb"),ho:s("d_"),P:s("aw"),K:s("o"),nP:s("S"),v:s("aP"),lC:s("cw"),aK:s("dL"),R:s("bw"),C:s("aV"),e:s("d1"),f7:s("c1"),lZ:s("zg"),dN:s("+()"),bi:s("+box,id(m<j>,c)"),gk:s("+dictionary,jpeg(A<n,o?>,R)"),iR:s("+(be,be?)"),gm:s("+(R,A<c,aG>)"),du:s("+bytes,dictionary(R,A<n,o?>)"),kM:s("+height,width(j,j)"),fz:s("+(c,+family,isBold,isItalic(n,p,p))"),cy:s("+(c,+isRightToLeft,left,right,text(p,j,j,n))"),k:s("+(c,c)"),cL:s("+bounds,type(m<j>?,c)"),fe:s("+(o?,o?)"),ms:s("+dictionary,names,shapes(A<n,o?>,R,m<n>)"),jT:s("+bytes,filter,number(R,o,c)"),bJ:s("+start,unicode,width(j,c,j)"),kW:s("+(c,c,R)"),cV:s("+end,start,text(c,c,n)"),ce:s("+isRightToLeft,left,right,text(p,j,j,n)"),hB:s("+end,first,pieces,start(j,X,m<X>,j)"),A:s("t"),lu:s("eY"),l_:s("bd<+isAfterGap,places(p,m<an>)>"),mO:s("cx"),m5:s("be"),gi:s("aW<n>"),nO:s("aW<c>"),E:s("bK<b8>"),l:s("cy"),fb:s("bL"),N:s("n"),n4:s("n(j)"),p3:s("c7"),B:s("X"),aJ:s("a4"),do:s("c8"),hM:s("jD"),mC:s("dQ"),nn:s("jE"),p:s("R"),cx:s("ca"),hw:s("a1<m<X>>"),ar:s("a1<an>"),o4:s("a1<c>"),m:s("aE<@>"),mp:s("dV<o?,o?>"),fu:s("aG"),hW:s("cC"),x:s("an"),n3:s("cE<A<n,o?>>"),y:s("p"),as:s("p(m<X>)"),iW:s("p(o)"),gx:s("p(an)"),gw:s("p(c)"),V:s("j"),lg:s("j(m<j>)"),z:s("@"),mY:s("@()"),mq:s("@(o)"),ng:s("@(o,cy)"),S:s("c"),nZ:s("c(p)"),cX:s("cR<aw>?"),mU:s("ag?"),X:s("o?"),iI:s("bw?"),ls:s("t?"),jv:s("n?"),nh:s("R?"),F:s("dh<@,@>?"),U:s("hP?"),fU:s("p?"),jX:s("j?"),I:s("c?"),n:s("x?"),q:s("x"),o:s("~"),M:s("~()"),fM:s("~(m<c>)"),aG:s("~(c,bC)"),lD:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.bT=J.hf.prototype
B.a=J.z.prototype
B.b=J.dF.prototype
B.c=J.cV.prototype
B.h=J.cq.prototype
B.bU=J.bX.prototype
B.bV=J.eG.prototype
B.cw=A.eJ.prototype
B.z=A.eK.prototype
B.an=A.eL.prototype
B.ao=A.eM.prototype
B.a0=A.eN.prototype
B.ap=A.eO.prototype
B.q=A.eQ.prototype
B.t=A.eR.prototype
B.e=A.d_.prototype
B.b0=J.hu.prototype
B.ar=J.ca.prototype
B.D=new A.ec(0,"littleEndian")
B.Q=new A.ec(1,"bigEndian")
B.I=new A.bW(A.tU(),t.id)
B.ac=new A.bW(A.tU(),A.aH("bW<c>"))
B.a3=new A.bW(A.yK(),t.id)
B.as=new A.et(A.aH("et<0&>"))
B.R=new A.fZ()
B.ad=new A.fZ()
B.eb=new A.iG()
B.b8=new A.h2()
B.at=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.b9=function() {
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
B.be=function(getTagFallback) {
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
B.ba=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bd=function(hooks) {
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
B.bc=function(hooks) {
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
B.bb=function(hooks) {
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
B.au=function(hooks) { return hooks; }

B.j=new A.hk()
B.n=new A.hm()
B.bf=new A.hq()
B.y=new A.jl()
B.a4=new A.hH()
B.bg=new A.jK()
B.E=new A.jO()
B.av=new A.hQ()
B.bh=new A.hT()
B.bi=new A.hU()
B.a5=new A.hZ()
B.ae=new A.bI(0,"rgba")
B.aw=new A.bI(1,"bgra")
B.ax=new A.bI(2,"abgr")
B.ay=new A.bI(3,"argb")
B.af=new A.bI(4,"rgb")
B.az=new A.bI(5,"bgr")
B.aA=new A.bI(6,"grayAlpha")
B.aB=new A.bI(7,"red")
B.S=new A.fW(4294967295)
B.bj=new A.cl(0)
B.bk=new A.cl(2e7)
B.d3=new A.P(34,"commentNotAdded")
B.f=s([],t.s)
B.v=new A.L(B.d3,null,null,null,B.f,null)
B.cH=new A.P(10,"formUnchangeable")
B.bl=new A.L(B.cH,null,null,null,B.f,null)
B.cU=new A.P(24,"pictureNotAdded")
B.T=new A.L(B.cU,null,null,null,B.f,null)
B.di=new A.P(49,"passwordTooLong")
B.bm=new A.L(B.di,null,null,null,B.f,null)
B.cG=new A.P(1,"emptyFile")
B.bn=new A.L(B.cG,null,null,null,B.f,null)
B.d9=new A.P(40,"orderFailed")
B.bo=new A.L(B.d9,null,null,null,B.f,null)
B.d_=new A.P(30,"commentLocked")
B.bp=new A.L(B.d_,null,null,null,B.f,null)
B.d2=new A.P(33,"commentNotRemoved")
B.bq=new A.L(B.d2,null,null,null,B.f,null)
B.dh=new A.P(48,"passwordLetters")
B.br=new A.L(B.dh,null,null,null,B.f,null)
B.u=new A.P(0,"unexpected")
B.bs=new A.L(B.u,null,null,null,B.f,"A chosen page has no file.")
B.cW=new A.P(27,"formNotCopied")
B.aC=new A.L(B.cW,null,null,null,B.f,null)
B.df=new A.P(46,"isOwnerPassword")
B.bt=new A.L(B.df,null,null,null,B.f,null)
B.dg=new A.P(47,"passwordMissing")
B.bu=new A.L(B.dg,null,null,null,B.f,null)
B.db=new A.P(42,"formPicturesFixed")
B.bv=new A.L(B.db,null,null,null,B.f,null)
B.bw=new A.L(B.u,null,null,null,B.f,"The next text is missing.")
B.cV=new A.P(25,"pictureTooLarge")
B.bx=new A.L(B.cV,null,null,null,B.f,null)
B.cI=new A.P(11,"noMemory")
B.ag=new A.L(B.cI,null,null,null,B.f,null)
B.dm=new A.P(8,"notWritten")
B.F=new A.L(B.dm,null,null,null,B.f,null)
B.by=new A.L(B.u,null,null,null,B.f,"The comment has no place on the page.")
B.bz=new A.L(B.u,null,null,null,B.f,"The comment has no size on the page.")
B.dc=new A.P(43,"notAllowed")
B.aD=new A.L(B.dc,null,null,null,B.f,null)
B.d1=new A.P(32,"commentTextFailed")
B.bA=new A.L(B.d1,null,null,null,B.f,null)
B.dl=new A.P(7,"pageWithoutSize")
B.bB=new A.L(B.dl,null,null,null,B.f,null)
B.d6=new A.P(37,"formPagesFixed")
B.ah=new A.L(B.d6,null,null,null,B.f,null)
B.cK=new A.P(13,"formNotFillable")
B.bC=new A.L(B.cK,null,null,null,B.f,null)
B.bD=new A.L(B.u,null,null,null,B.f,"A field to fill in is not in this PDF.")
B.aZ=new A.P(26,"pageUnchangeable")
B.A=new A.L(B.aZ,null,null,null,B.f,null)
B.cL=new A.P(14,"noFields")
B.bE=new A.L(B.cL,null,null,null,B.f,null)
B.ai=new A.L(B.u,null,null,null,B.f,"The picture is not valid.")
B.d0=new A.P(31,"commentTextLocked")
B.bF=new A.L(B.d0,null,null,null,B.f,null)
B.bG=new A.L(B.u,null,null,null,B.f,"The picture has no size on the page.")
B.dn=new A.P(9,"unusualLock")
B.bH=new A.L(B.dn,null,null,null,B.f,null)
B.cX=new A.P(28,"noCommentsInForm")
B.bI=new A.L(B.cX,null,null,null,B.f,null)
B.d5=new A.P(36,"pageNotCopied")
B.aE=new A.L(B.d5,null,null,null,B.f,null)
B.cY=new A.P(29,"commentMissing")
B.a6=new A.L(B.cY,null,null,null,B.f,null)
B.b_=new A.P(4,"unknownProtection")
B.bJ=new A.L(B.b_,null,null,null,B.f,null)
B.aF=new A.L(B.u,null,null,null,B.f,"There is no such text or picture.")
B.d4=new A.P(35,"noPages")
B.bK=new A.L(B.d4,null,null,null,B.f,null)
B.de=new A.P(45,"limitsWouldGetLost")
B.bL=new A.L(B.de,null,null,null,B.f,null)
B.bM=new A.L(B.u,null,null,null,B.f,"Could not make a new PDF.")
B.bN=new A.L(B.u,null,null,null,B.f,"The page size is not valid.")
B.dd=new A.P(44,"limits")
B.bO=new A.L(B.dd,null,null,null,B.f,null)
B.cJ=new A.P(12,"formNotOpened")
B.U=new A.L(B.cJ,null,null,null,B.f,null)
B.bP=new A.bT("Invalid Huffman code length",null,null)
B.bQ=new A.bT("Incomplete Huffman table",null,null)
B.bR=new A.bT("Oversubscribed Huffman table",null,null)
B.J=new A.aN(0,"uint1")
B.K=new A.aN(1,"uint2")
B.L=new A.aN(10,"float32")
B.M=new A.aN(11,"float64")
B.N=new A.aN(2,"uint4")
B.p=new A.aN(3,"uint8")
B.V=new A.aN(4,"uint16")
B.W=new A.aN(5,"uint32")
B.X=new A.aN(6,"int8")
B.Y=new A.aN(7,"int16")
B.Z=new A.aN(8,"int32")
B.O=new A.aN(9,"float16")
B.bS=new A.iF(2,"sequence")
B.d=new A.cp(0,"none")
B.k=new A.cp(2,"ascii")
B.i=new A.cp(3,"short")
B.m=new A.cp(4,"long")
B.r=new A.cp(5,"rational")
B.P=new A.cp(7,"undefined")
B.aj=new A.hi(0,"yuv444")
B.bW=new A.hi(1,"yuv420")
B.bX=new A.hl(!1)
B.bY=s([0,0,0,0],t.u)
B.bZ=s([0,0,0,0],t.t)
B.aG=s([16777216,65536,256,1],t.t)
B.c_=s([16,8,0],t.t)
B.c0=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.aH=s([252,243,207,63],t.t)
B.c1=s(["0.001","0","0","0.001","0","0"],t.s)
B.aI=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.c2=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.c3=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.aJ=s([63,207,243,252],t.t)
B.c4=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.a7=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.c5=s([8,16],t.t)
B.c6=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.aK=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.c7=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.aL=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.B=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.a_=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.c8=s(["Font"],t.s)
B.aM=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.c9=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.o=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.ak=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.aN=s([1,0,0,1,0,0],t.u)
B.aO=s([254,253,251,247,239,223,191,127],t.t)
B.ca=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.cb=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.aP=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.aQ=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.cc=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.cf=s([],t.k5)
B.cg=s([],t.d)
B.G=s([],t.aX)
B.a8=s([],t.t)
B.cd=s([],t.dM)
B.ce=s([],t.ip)
B.ch=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.ci=s([0,0,0,0,0,0],t.u)
B.cj=s(["/Page","/Pages"],t.s)
B.w=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.aR=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.aS=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.ck=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.al=s(["plain","serif","fixed"],t.s)
B.cl=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.cm=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.aT=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.aU=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.l=new A.bJ([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.am=new A.bJ([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.C={}
B.x=new A.ax(B.C,[],A.aH("ax<n,o?>"))
B.cn=new A.ax(B.C,[],A.aH("ax<n,+(c,c)>"))
B.cq=new A.ax(B.C,[],A.aH("ax<c,m<bY>>"))
B.cp=new A.ax(B.C,[],A.aH("ax<c,A<n,o?>>"))
B.cr=new A.ax(B.C,[],A.aH("ax<c,+dictionary,jpeg(A<n,o?>,R)>"))
B.cs=new A.ax(B.C,[],A.aH("ax<c,+height,width(j,j)>"))
B.co=new A.ax(B.C,[],A.aH("ax<o?,o?>"))
B.cz={high:0,medium:1,low:2}
B.du=new A.dl(200,85)
B.dt=new A.dl(150,75)
B.ds=new A.dl(100,60)
B.ct=new A.ax(B.cz,[B.du,B.dt,B.ds],A.aH("ax<n,+dots,jpeg(c,c)>"))
B.cu=new A.bJ([B.J,1,B.K,3,B.N,15,B.p,255,B.V,65535,B.W,4294967295,B.X,127,B.Y,32767,B.Z,2147483647,B.O,1,B.L,1,B.M,1],t.aD)
B.cv=new A.bJ([B.J,1,B.K,1,B.N,1,B.p,1,B.V,2,B.W,4,B.X,1,B.Y,2,B.Z,4,B.O,2,B.L,4,B.M,8],t.aD)
B.a9=new A.cv(0,"number")
B.H=new A.cv(1,"name")
B.aq=new A.cv(2,"string")
B.aa=new A.cv(3,"list")
B.aV=new A.cv(4,"dictionary")
B.aW=new A.cv(5,"other")
B.cM=new A.P(15,"fieldNotFillable")
B.cN=new A.P(16,"fieldReadOnly")
B.aX=new A.P(17,"fieldUnchangeable")
B.cO=new A.P(18,"choiceStays")
B.aY=new A.P(19,"letters")
B.cP=new A.P(2,"needsPassword")
B.cQ=new A.P(20,"choiceLetters")
B.cR=new A.P(21,"tooManyLetters")
B.cS=new A.P(22,"textTooLong")
B.cT=new A.P(23,"stampHidden")
B.cZ=new A.P(3,"wrongPassword")
B.d7=new A.P(38,"deleteDamagedPageToo")
B.d8=new A.P(39,"pagesFixedByDamage")
B.da=new A.P(41,"cropTooSmall")
B.dj=new A.P(5,"notPdf")
B.dk=new A.P(6,"pageDamaged")
B.b1=new A.u(0,0)
B.b2=new A.u(0,!1)
B.dp=new A.u(11,11)
B.dq=new A.u(5,15)
B.dr=new A.u(8,15)
B.cC={ActualText:0,Alt:1,E:2,T:3}
B.b3=new A.aS(B.cC,4,t.O)
B.cE={true:0,false:1,null:2}
B.dv=new A.aS(B.cE,3,t.O)
B.cx={"/Form":0,"/Type3":1}
B.dw=new A.aS(B.cx,2,t.O)
B.dx=new A.bj([1,3],t.J)
B.b4=new A.bj([B.O,B.L,B.M],A.aH("bj<aN>"))
B.cy={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.dy=new A.aS(B.cy,8,t.O)
B.dz=new A.bj([3,4,5,6,7,8,11,13,14,17,18,28],t.J)
B.dA=new A.bj([null,"1"],A.aH("bj<n?>"))
B.dB=new A.bj([40,41,47,60,62,91,93],t.J)
B.cA={"/ActualText":0,"/Alt":1,"/E":2}
B.b5=new A.aS(B.cA,3,t.O)
B.a1=new A.aS(B.C,0,A.aH("aS<c>"))
B.cF={"/Sig":0,"/DocTimeStamp":1}
B.dC=new A.aS(B.cF,2,t.O)
B.cD={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.dD=new A.aS(B.cD,8,t.O)
B.cB={q:0,Q:1,BT:2,ET:3,Tz:4,Tf:5,BMC:6,BDC:7,EMC:8,Td:9,TD:10,Tm:11,"T*":12,Tj:13,TJ:14,"'":15,'"':16,BI:17,Do:18}
B.dE=new A.aS(B.cB,19,t.O)
B.dF=A.bG("eb")
B.dG=A.bG("pu")
B.dH=A.bG("iC")
B.dI=A.bG("iD")
B.dJ=A.bG("iL")
B.dK=A.bG("iM")
B.dL=A.bG("iN")
B.dM=A.bG("o")
B.dN=A.bG("jD")
B.dO=A.bG("dQ")
B.dP=A.bG("jE")
B.dQ=A.bG("R")
B.dR=new A.ab("A description is in another object.")
B.dS=new A.ab("Lists are too deep.")
B.dT=new A.ab("It is too large.")
B.dU=new A.ab("This is not base 85.")
B.b6=new A.ab("A picture has no end.")
B.dV=new A.ab("The last letters are missing.")
B.dW=new A.ab("Its lists are too long.")
B.dX=new A.ab("It is in another file.")
B.dY=new A.ab("This is not a stream.")
B.dZ=new A.ab("It is damaged.")
B.e_=new A.ab("It has too many instructions.")
B.b7=new A.ab("A string has no end.")
B.e0=new A.ab("A list has a wrong bracket.")
B.e1=new A.ab("A list has no end.")
B.e2=new A.ab("Marks are too deep.")
B.e3=new A.ab("A part is missing.")
B.e4=new A.ab("This is not a hex digit.")
B.e5=new A.ab("It is packed like a picture.")
B.e6=new A.ab("Too much is in front of an instruction.")
B.ab=new A.dS(0,"none")
B.e7=new A.dS(1,"partial")
B.e8=new A.dS(2,"full")
B.a2=new A.dS(3,"finish")
B.e9=new A.l8(null)
B.ea=new A.la(null)})();(function staticFields(){$.kv=null
$.bg=A.b([],A.aH("z<o>"))
$.ri=null
$.jf=0
$.pG=A.xl()
$.qJ=null
$.qI=null
$.tK=null
$.ty=null
$.u2=null
$.nB=null
$.om=null
$.qf=null
$.kK=A.b([],A.aH("z<m<o>?>"))
$.e_=null
$.fG=null
$.fH=null
$.pY=!1
$.ai=B.E
$.ck=A.pJ()
$.ts=null
$.pT=null
$.az=null
$.qP=A.pJ()
$.mo=null
$.t5=null})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"z9","ua",()=>A.o9("_$dart_dartClosure"))
s($,"z8","id",()=>A.o9("_$dart_dartClosure_dartJSInterop"))
s($,"zu","dv",()=>A.vn(0))
s($,"zN","uy",()=>A.b([new J.hg()],A.aH("z<f_>")))
s($,"zj","ug",()=>A.c9(A.jC({
toString:function(){return"$receiver$"}})))
s($,"zk","uh",()=>A.c9(A.jC({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"zl","ui",()=>A.c9(A.jC(null)))
s($,"zm","uj",()=>A.c9(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"zp","um",()=>A.c9(A.jC(void 0)))
s($,"zq","un",()=>A.c9(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"zo","ul",()=>A.c9(A.ry(null)))
s($,"zn","uk",()=>A.c9(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"zs","up",()=>A.c9(A.ry(void 0)))
s($,"zr","uo",()=>A.c9(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"zt","qp",()=>A.vJ())
s($,"zK","ie",()=>A.fM(B.dM))
s($,"zh","qo",()=>{A.vt()
return $.jf})
s($,"zf","uf",()=>{var r=new A.ku(new DataView(new ArrayBuffer(A.wA(8))))
r.fF()
return r})
s($,"za","ub",()=>A.uQ(B.q.gH(A.ho(A.b([1],t.t))),0,null).getInt8(0)===1?B.ad:B.R)
s($,"zB","qs",()=>A.eT(B.c0))
s($,"zA","pk",()=>A.eT(B.ak))
s($,"zz","us",()=>A.eT(B.c3))
s($,"zy","qr",()=>A.eT(B.aR))
s($,"zv","qq",()=>A.eT(B.c7))
s($,"zC","qt",()=>A.eT(B.c9))
s($,"zx","ur",()=>A.ho(B.c2))
s($,"zw","uq",()=>A.ho(B.c6))
s($,"zH","pl",()=>A.ho(B.ca))
s($,"zF","qu",()=>A.ho(B.cb))
s($,"zG","uv",()=>A.pQ($.pl(),$.qs(),257,286,15))
s($,"zE","uu",()=>A.pQ($.qu(),$.pk(),0,30,15))
s($,"zD","ut",()=>A.pQ(null,$.us(),0,19,7))
s($,"zc","ud",()=>A.px(B.cm,!1))
s($,"zb","uc",()=>A.px(B.ch,!1))
s($,"zM","ux",()=>A.r2(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"zP","uz",()=>{var r=null,q="ISOSpeed"
return A.ah([11,A.k("ProcessingSoftware",B.k,r),254,A.k("SubfileType",B.m,1),255,A.k("OldSubfileType",B.m,1),256,A.k("ImageWidth",B.m,1),257,A.k("ImageLength",B.m,1),258,A.k("BitsPerSample",B.i,1),259,A.k("Compression",B.i,1),262,A.k("PhotometricInterpretation",B.i,1),263,A.k("Thresholding",B.i,1),264,A.k("CellWidth",B.i,1),265,A.k("CellLength",B.i,1),266,A.k("FillOrder",B.i,1),269,A.k("DocumentName",B.k,r),270,A.k("ImageDescription",B.k,r),271,A.k("Make",B.k,r),272,A.k("Model",B.k,r),273,A.k("StripOffsets",B.m,r),274,A.k("Orientation",B.i,1),277,A.k("SamplesPerPixel",B.i,1),278,A.k("RowsPerStrip",B.m,1),279,A.k("StripByteCounts",B.m,1),280,A.k("MinSampleValue",B.i,1),281,A.k("MaxSampleValue",B.i,1),282,A.k("XResolution",B.r,1),283,A.k("YResolution",B.r,1),284,A.k("PlanarConfiguration",B.i,1),285,A.k("PageName",B.k,r),286,A.k("XPosition",B.r,1),287,A.k("YPosition",B.r,1),290,A.k("GrayResponseUnit",B.i,1),291,A.k("GrayResponseCurve",B.d,r),292,A.k("T4Options",B.d,r),293,A.k("T6Options",B.d,r),296,A.k("ResolutionUnit",B.i,1),297,A.k("PageNumber",B.i,2),300,A.k("ColorResponseUnit",B.d,r),301,A.k("TransferFunction",B.i,768),305,A.k("Software",B.k,r),306,A.k("DateTime",B.k,r),315,A.k("Artist",B.k,r),316,A.k("HostComputer",B.k,r),317,A.k("Predictor",B.i,1),318,A.k("WhitePoint",B.r,2),319,A.k("PrimaryChromaticities",B.r,6),320,A.k("ColorMap",B.i,r),321,A.k("HalftoneHints",B.i,2),322,A.k("TileWidth",B.m,1),323,A.k("TileLength",B.m,1),324,A.k("TileOffsets",B.m,r),325,A.k("TileByteCounts",B.m,r),326,A.k("BadFaxLines",B.d,r),327,A.k("CleanFaxData",B.d,r),328,A.k("ConsecutiveBadFaxLines",B.d,r),332,A.k("InkSet",B.d,r),333,A.k("InkNames",B.d,r),334,A.k("NumberofInks",B.d,r),336,A.k("DotRange",B.d,r),337,A.k("TargetPrinter",B.k,r),338,A.k("ExtraSamples",B.i,r),339,A.k("SampleFormat",B.i,1),340,A.k("SMinSampleValue",B.d,r),341,A.k("SMaxSampleValue",B.d,r),342,A.k("TransferRange",B.d,r),343,A.k("ClipPath",B.d,r),512,A.k("JPEGProc",B.d,r),513,A.k("JPEGInterchangeFormat",B.d,r),514,A.k("JPEGInterchangeFormatLength",B.d,r),529,A.k("YCbCrCoefficients",B.r,3),530,A.k("YCbCrSubSampling",B.i,1),531,A.k("YCbCrPositioning",B.i,1),532,A.k("ReferenceBlackWhite",B.r,6),700,A.k("ApplicationNotes",B.i,1),18246,A.k("Rating",B.i,1),33421,A.k("CFARepeatPatternDim",B.d,r),33422,A.k("CFAPattern",B.d,r),33423,A.k("BatteryLevel",B.d,r),33432,A.k("Copyright",B.k,r),33434,A.k("ExposureTime",B.r,1),33437,A.k("FNumber",B.r,r),33723,A.k("IPTC-NAA",B.m,1),34665,A.k("ExifOffset",B.d,r),34675,A.k("InterColorProfile",B.d,r),34850,A.k("ExposureProgram",B.i,1),34852,A.k("SpectralSensitivity",B.k,r),34853,A.k("GPSOffset",B.d,r),34855,A.k(q,B.m,1),34856,A.k("OECF",B.d,r),34864,A.k("SensitivityType",B.i,1),34866,A.k("RecommendedExposureIndex",B.m,1),34867,A.k(q,B.m,1),36864,A.k("ExifVersion",B.P,r),36867,A.k("DateTimeOriginal",B.k,r),36868,A.k("DateTimeDigitized",B.k,r),36880,A.k("OffsetTime",B.k,r),36881,A.k("OffsetTimeOriginal",B.k,r),36882,A.k("OffsetTimeDigitized",B.k,r),37121,A.k("ComponentsConfiguration",B.P,r),37122,A.k("CompressedBitsPerPixel",B.d,r),37377,A.k("ShutterSpeedValue",B.d,r),37378,A.k("ApertureValue",B.d,r),37379,A.k("BrightnessValue",B.d,r),37380,A.k("ExposureBiasValue",B.d,r),37381,A.k("MaxApertureValue",B.d,r),37382,A.k("SubjectDistance",B.d,r),37383,A.k("MeteringMode",B.d,r),37384,A.k("LightSource",B.d,r),37385,A.k("Flash",B.d,r),37386,A.k("FocalLength",B.d,r),37396,A.k("SubjectArea",B.d,r),37500,A.k("MakerNote",B.P,r),37510,A.k("UserComment",B.P,r),37520,A.k("SubSecTime",B.d,r),37521,A.k("SubSecTimeOriginal",B.d,r),37522,A.k("SubSecTimeDigitized",B.d,r),40091,A.k("XPTitle",B.d,r),40092,A.k("XPComment",B.d,r),40093,A.k("XPAuthor",B.d,r),40094,A.k("XPKeywords",B.d,r),40095,A.k("XPSubject",B.d,r),40960,A.k("FlashPixVersion",B.d,r),40961,A.k("ColorSpace",B.i,1),40962,A.k("ExifImageWidth",B.i,1),40963,A.k("ExifImageLength",B.i,1),40964,A.k("RelatedSoundFile",B.d,r),40965,A.k("InteroperabilityOffset",B.d,r),41483,A.k("FlashEnergy",B.d,r),41484,A.k("SpatialFrequencyResponse",B.d,r),41486,A.k("FocalPlaneXResolution",B.d,r),41487,A.k("FocalPlaneYResolution",B.d,r),41488,A.k("FocalPlaneResolutionUnit",B.d,r),41492,A.k("SubjectLocation",B.d,r),41493,A.k("ExposureIndex",B.d,r),41495,A.k("SensingMethod",B.d,r),41728,A.k("FileSource",B.d,r),41729,A.k("SceneType",B.d,r),41730,A.k("CVAPattern",B.d,r),41985,A.k("CustomRendered",B.d,r),41986,A.k("ExposureMode",B.d,r),41987,A.k("WhiteBalance",B.d,r),41988,A.k("DigitalZoomRatio",B.d,r),41989,A.k("FocalLengthIn35mmFilm",B.d,r),41990,A.k("SceneCaptureType",B.d,r),41991,A.k("GainControl",B.d,r),41992,A.k("Contrast",B.d,r),41993,A.k("Saturation",B.d,r),41994,A.k("Sharpness",B.d,r),41995,A.k("DeviceSettingDescription",B.d,r),41996,A.k("SubjectDistanceRange",B.d,r),42016,A.k("ImageUniqueID",B.d,r),42032,A.k("CameraOwnerName",B.k,r),42033,A.k("BodySerialNumber",B.k,r),42034,A.k("LensSpecification",B.d,r),42035,A.k("LensMake",B.k,r),42036,A.k("LensModel",B.k,r),42037,A.k("LensSerialNumber",B.k,r),42240,A.k("Gamma",B.r,1),50341,A.k("PrintIM",B.d,r),59932,A.k("Padding",B.d,r),59933,A.k("OffsetSchema",B.d,r),65e3,A.k("OwnerName",B.k,r),65001,A.k("SerialNumber",B.k,r)],t.S,A.aH("h0"))})
s($,"zI","qv",()=>A.vi(1))
s($,"zJ","uw",()=>A.vH(B.z.gH($.qv()),0,null))
s($,"z6","pj",()=>new A.il().$0())
s($,"z7","u9",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aH("z<dQ>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.pj(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.uN((A.qG(k)<<24|k<<16|k<<8|A.qG(k)^k)>>>0,m))}j.push(A.r2(p))}return j})
s($,"zL","qw",()=>A.at("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$"))
s($,"ze","ue",()=>$.uf())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.ct,ArrayBuffer:A.dJ,ArrayBufferView:A.eP,DataView:A.eJ,Float32Array:A.eK,Float64Array:A.eL,Int16Array:A.eM,Int32Array:A.eN,Int8Array:A.eO,Uint16Array:A.eQ,Uint32Array:A.eR,Uint8ClampedArray:A.eS,CanvasPixelArray:A.eS,Uint8Array:A.d_})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aL.$nativeSuperclassTag="ArrayBufferView"
A.fe.$nativeSuperclassTag="ArrayBufferView"
A.ff.$nativeSuperclassTag="ArrayBufferView"
A.cu.$nativeSuperclassTag="ArrayBufferView"
A.fg.$nativeSuperclassTag="ArrayBufferView"
A.fh.$nativeSuperclassTag="ArrayBufferView"
A.bb.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.ow
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()