// Built by tool/build_engine_worker.dart. Source d810c1d9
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
if(a[b]!==s){A.yS(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.q2(b)
return new s(c,this)}:function(){if(s===null)s=A.q2(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.q2(a).prototype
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
qc(a,b,c,d){return{i:a,p:b,e:c,x:d}},
o4(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.q8==null){A.yr()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.rr("Return interceptor for "+A.L(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.ku
if(o==null)o=$.ku=A.o3(n)
p=q[o]}if(p!=null)return p
p=A.yz(a)
if(p!=null)return p
if(typeof a=="function")return B.bU
s=Object.getPrototypeOf(a)
if(s==null)return B.b0
if(s===Object.prototype)return B.b0
if(typeof q=="function"){o=$.ku
if(o==null)o=$.ku=A.o3(n)
Object.defineProperty(q,o,{value:B.ar,enumerable:false,writable:true,configurable:true})
return B.ar}return B.ar},
qN(a,b){if(a<0||a>4294967295)throw A.e(A.ar(a,0,4294967295,"length",null))
return J.uY(new Array(a),b)},
iP(a,b){if(a<0)throw A.e(A.aQ("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("y<0>"))},
iO(a,b){if(a<0)throw A.e(A.aQ("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("y<0>"))},
uY(a,b){var s=A.b(a,b.i("y<0>"))
s.$flags=1
return s},
uZ(a,b){var s=t.bP
return J.pk(s.a(a),s.a(b))},
qO(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
v_(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.qO(r))break;++b}return b},
v0(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.qO(q))break}return b},
cI(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dD.prototype
return J.eE.prototype}if(typeof a=="string")return J.cp.prototype
if(a==null)return J.eD.prototype
if(typeof a=="boolean")return J.hf.prototype
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bV.prototype
if(typeof a=="symbol")return J.dF.prototype
if(typeof a=="bigint")return J.dE.prototype
return a}if(a instanceof A.o)return a
return J.o4(a)},
w(a){if(typeof a=="string")return J.cp.prototype
if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bV.prototype
if(typeof a=="symbol")return J.dF.prototype
if(typeof a=="bigint")return J.dE.prototype
return a}if(a instanceof A.o)return a
return J.o4(a)},
ab(a){if(a==null)return a
if(Array.isArray(a))return J.y.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bV.prototype
if(typeof a=="symbol")return J.dF.prototype
if(typeof a=="bigint")return J.dE.prototype
return a}if(a instanceof A.o)return a
return J.o4(a)},
yk(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dD.prototype
return J.eE.prototype}if(a==null)return a
if(!(a instanceof A.o))return J.c9.prototype
return a},
q6(a){if(typeof a=="number")return J.cR.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.c9.prototype
return a},
yl(a){if(typeof a=="number")return J.cR.prototype
if(typeof a=="string")return J.cp.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.c9.prototype
return a},
ym(a){if(typeof a=="string")return J.cp.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.c9.prototype
return a},
cg(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bV.prototype
if(typeof a=="symbol")return J.dF.prototype
if(typeof a=="bigint")return J.dE.prototype
return a}if(a instanceof A.o)return a
return J.o4(a)},
E(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cI(a).S(a,b)},
e5(a){if(typeof a=="number")return-a
return J.yk(a).fp(a)},
W(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.yw(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.w(a).h(a,b)},
e6(a,b,c){return J.ab(a).m(a,b,c)},
b_(a,b){return J.ab(a).p(a,b)},
ur(a,b){return J.ab(a).E(a,b)},
ph(a,b){return J.ym(a).eN(a,b)},
pi(a,b){return J.ab(a).a_(a,b)},
id(a){return J.cg(a).eP(a)},
qp(a,b,c){return J.cg(a).ck(a,b,c)},
us(a){return J.cg(a).eR(a)},
ut(a,b,c){return J.cg(a).cl(a,b,c)},
uu(a){return J.cg(a).eS(a)},
uv(a,b,c){return J.cg(a).eT(a,b,c)},
qq(a){return J.cg(a).eU(a)},
pj(a,b,c){return J.cg(a).cm(a,b,c)},
br(a){return J.cg(a).eV(a)},
bs(a,b,c){return J.cg(a).cn(a,b,c)},
qr(a,b){return J.ab(a).co(a,b)},
qs(a){return J.q6(a).aL(a)},
pk(a,b){return J.yl(a).ah(a,b)},
qt(a,b){return J.w(a).C(a,b)},
ie(a,b){return J.ab(a).a0(a,b)},
uw(a,b){return J.ab(a).af(a,b)},
ux(a,b,c){return J.ab(a).cq(a,b,c)},
qu(a){return J.q6(a).bk(a)},
qv(a,b){return J.ab(a).a5(a,b)},
du(a){return J.ab(a).gW(a)},
b5(a){return J.cI(a).gG(a)},
qw(a){return J.w(a).gJ(a)},
u(a){return J.ab(a).gq(a)},
pl(a){return J.ab(a).gR(a)},
ap(a){return J.w(a).gk(a)},
uy(a){return J.ab(a).gff(a)},
uz(a){return J.cI(a).gai(a)},
ig(a,b,c){return J.ab(a).aS(a,b,c)},
uA(a,b){return J.w(a).sk(a,b)},
uB(a,b,c,d,e){return J.ab(a).ac(a,b,c,d,e)},
dv(a,b){return J.ab(a).aw(a,b)},
qx(a,b){return J.ab(a).ak(a,b)},
uC(a,b){return J.ab(a).cG(a,b)},
ih(a){return J.q6(a).v(a)},
ch(a){return J.cI(a).A(a)},
hd:function hd(){},
hf:function hf(){},
eD:function eD(){},
eF:function eF(){},
cr:function cr(){},
hs:function hs(){},
c9:function c9(){},
bV:function bV(){},
dE:function dE(){},
dF:function dF(){},
y:function y(a){this.$ti=a},
he:function he(){},
iQ:function iQ(a){this.$ti=a},
cL:function cL(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cR:function cR(){},
dD:function dD(){},
eE:function eE(){},
cp:function cp(){}},A={pt:function pt(){},
eb(a,b,c){if(t.D.b(a))return new A.f6(a,b.i("@<0>").K(c).i("f6<1,2>"))
return new A.cM(a,b.i("@<0>").K(c).i("cM<1,2>"))},
qQ(a){return new A.cq("Field '"+a+"' has been assigned during initialization.")},
iT(a){return new A.cq("Field '"+a+"' has not been initialized.")},
v2(a){return new A.cq("Field '"+a+"' has already been initialized.")},
c5(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
jp(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
i4(a,b,c){return a},
q9(a){var s,r
for(s=$.bg.length,r=0;r<s;++r)if(a===$.bg[r])return!0
return!1},
bK(a,b,c,d){A.aC(b,"start")
if(c!=null){A.aC(c,"end")
if(b>c)A.r(A.ar(b,0,c,"start",null))}return new A.c4(a,b,c,d.i("c4<0>"))},
j_(a,b,c,d){if(t.D.b(a))return new A.bN(a,b,c.i("@<0>").K(d).i("bN<1,2>"))
return new A.bY(a,b,c.i("@<0>").K(d).i("bY<1,2>"))},
ro(a,b,c){var s="count"
if(t.D.b(a)){A.e8(b,s,t.S)
A.aC(b,s)
return new A.dB(a,b,c.i("dB<0>"))}A.e8(b,s,t.S)
A.aC(b,s)
return new A.c3(a,b,c.i("c3<0>"))},
al(a,b,c){return new A.dA(a,b,c.i("dA<0>"))},
T(){return new A.da("No element")},
uW(){return new A.da("Too many elements")},
qK(){return new A.da("Too few elements")},
hB(a,b,c,d,e){if(c-b<=32)A.vs(a,b,c,d,e)
else A.vr(a,b,c,d,e)},
vs(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.w(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.aO()
o=o>0}else o=!1
if(!o)break
n=p-1
r.m(a,p,r.h(a,n))
p=n}r.m(a,p,q)}},
vr(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.b.a1(a5-a4+1,6),i=a4+j,h=a5-j,g=B.b.a1(a4+a5,2),f=g-j,e=g+j,d=J.w(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
if(typeof a2!=="number")return a2.aO()
if(a2>0){s=b
b=c
c=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aO()
if(a2>0){s=a1
a1=a0
a0=s}a2=a6.$2(c,a)
if(typeof a2!=="number")return a2.aO()
if(a2>0){s=a
a=c
c=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aO()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(c,a0)
if(typeof a2!=="number")return a2.aO()
if(a2>0){s=a0
a0=c
c=s}a2=a6.$2(a,a0)
if(typeof a2!=="number")return a2.aO()
if(a2>0){s=a0
a0=a
a=s}a2=a6.$2(b,a1)
if(typeof a2!=="number")return a2.aO()
if(a2>0){s=a1
a1=b
b=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aO()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aO()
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
A.hB(a3,a4,r-2,a6,a7)
A.hB(a3,q+2,a5,a6,a7)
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
break}}A.hB(a3,r,q,a6,a7)}else A.hB(a3,r,q,a6,a7)},
dc:function dc(a){this.a=0
this.b=a},
cz:function cz(a){this.a=0
this.b=a},
cA:function cA(){},
ec:function ec(a,b){this.a=a
this.$ti=b},
cM:function cM(a,b){this.a=a
this.$ti=b},
f6:function f6(a,b){this.a=a
this.$ti=b},
f5:function f5(){},
k6:function k6(a,b){this.a=a
this.b=b},
bL:function bL(a,b){this.a=a
this.$ti=b},
bF:function bF(a,b){this.a=a
this.$ti=b},
iq:function iq(a,b){this.a=a
this.b=b},
ip:function ip(a){this.a=a},
cq:function cq(a){this.a=a},
au:function au(a){this.a=a},
jk:function jk(){},
F:function F(){},
a3:function a3(){},
c4:function c4(a,b,c,d){var _=this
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
bY:function bY(a,b,c){this.a=a
this.b=b
this.$ti=c},
bN:function bN(a,b,c){this.a=a
this.b=b
this.$ti=c},
cV:function cV(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a9:function a9(a,b,c){this.a=a
this.b=b
this.$ti=c},
a2:function a2(a,b,c){this.a=a
this.b=b
this.$ti=c},
bz:function bz(a,b,c){this.a=a
this.b=b
this.$ti=c},
bP:function bP(a,b,c){this.a=a
this.b=b
this.$ti=c},
ev:function ev(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
f1:function f1(a,b,c){this.a=a
this.b=b
this.$ti=c},
db:function db(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
c3:function c3(a,b,c){this.a=a
this.b=b
this.$ti=c},
dB:function dB(a,b,c){this.a=a
this.b=b
this.$ti=c},
eZ:function eZ(a,b,c){this.a=a
this.b=b
this.$ti=c},
bO:function bO(a){this.$ti=a},
es:function es(a){this.$ti=a},
cP:function cP(a,b,c){this.a=a
this.b=b
this.$ti=c},
dA:function dA(a,b,c){this.a=a
this.b=b
this.$ti=c},
P:function P(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
ae:function ae(){},
by:function by(){},
dP:function dP(){},
bd:function bd(a,b){this.a=a
this.$ti=b},
fA:function fA(){},
pq(){throw A.e(A.aD("Cannot modify unmodifiable Map"))},
uN(){throw A.e(A.aD("Cannot modify constant Set"))},
tZ(a){var s=A.tY(a)
if(s!=null)return s
return"minified:"+a},
yw(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
L(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ch(a)
return s},
eV(a){var s,r=$.ra
if(r==null)r=$.ra=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
eW(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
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
hv(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.h.dO(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
hu(a){var s,r,q,p
if(a instanceof A.o)return A.aY(A.ah(a),null)
s=J.cI(a)
if(s===B.bT||s===B.bV||t.cx.b(a)){r=B.at(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aY(A.ah(a),null)},
rh(a){var s,r,q
if(a==null||typeof a=="number"||A.mj(a))return J.ch(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aR)return a.A(0)
if(a instanceof A.a5)return a.eG(!0)
s=$.up()
for(r=0;r<1;++r){q=s[r].iO(a)
if(q!=null)return q}return"Instance of '"+A.hu(a)+"'"},
vh(){return Date.now()},
vj(){var s,r
if($.je!==0)return
$.je=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.je=1e6
$.pA=new A.jd(r)},
r9(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
vk(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.H)(a),++r){q=a[r]
if(!A.dn(q))throw A.e(A.cH(q))
if(q<=65535)B.a.p(p,q)
else if(q<=1114111){B.a.p(p,55296+(B.b.B(q-65536,10)&1023))
B.a.p(p,56320+(q&1023))}else throw A.e(A.cH(q))}return A.r9(p)},
ri(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.dn(q))throw A.e(A.cH(q))
if(q<0)throw A.e(A.cH(q))
if(q>65535)return A.vk(a)}return A.r9(a)},
vl(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
dN(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.B(s,10)|55296)>>>0,s&1023|56320)}}throw A.e(A.ar(a,0,1114111,null,null))},
rk(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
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
ht(a){return a.c?A.bc(a).getUTCFullYear()+0:A.bc(a).getFullYear()+0},
rf(a){return a.c?A.bc(a).getUTCMonth()+1:A.bc(a).getMonth()+1},
rb(a){return a.c?A.bc(a).getUTCDate()+0:A.bc(a).getDate()+0},
rc(a){return a.c?A.bc(a).getUTCHours()+0:A.bc(a).getHours()+0},
re(a){return a.c?A.bc(a).getUTCMinutes()+0:A.bc(a).getMinutes()+0},
rg(a){return a.c?A.bc(a).getUTCSeconds()+0:A.bc(a).getSeconds()+0},
rd(a){return a.c?A.bc(a).getUTCMilliseconds()+0:A.bc(a).getMilliseconds()+0},
vi(a){var s=a.$thrownJsError
if(s==null)return null
return A.dr(s)},
rj(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.ao(a,s)
a.$thrownJsError=s
s.stack=b.A(0)}},
I(a){throw A.e(A.cH(a))},
a(a,b){if(a==null)J.ap(a)
throw A.e(A.i5(a,b))},
i5(a,b){var s,r="index"
if(!A.dn(b))return new A.bt(!0,b,r,null)
s=A.l(J.ap(a))
if(b<0||b>=s)return A.h9(b,s,a,null,r)
return A.ji(b,r)},
ya(a,b,c){if(a>c)return A.ar(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ar(b,a,c,"end",null)
return new A.bt(!0,b,"end",null)},
cH(a){return new A.bt(!0,a,null,null)},
aZ(a){return a},
e(a){return A.ao(a,new Error())},
ao(a,b){var s
if(a==null)a=new A.c7()
b.dartException=a
s=A.yT
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
yT(){return J.ch(this.dartException)},
r(a,b){throw A.ao(a,b==null?new Error():b)},
i(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.r(A.wv(a,b,c),s)},
wv(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.f2("'"+s+"': Cannot "+o+" "+l+k+n)},
H(a){throw A.e(A.a6(a))},
c8(a){var s,r,q,p,o,n
a=A.tV(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.jA(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
jB(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
rq(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
pu(a,b){var s=b==null,r=s?null:b.method
return new A.hh(a,r,s?null:b.receiver)},
aH(a){var s
if(a==null)return new A.j1(a)
if(a instanceof A.eu){s=a.a
return A.cJ(a,s==null?A.fB(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.cJ(a,a.dartException)
return A.xQ(a)},
cJ(a,b){if(t.Q.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
xQ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.B(r,16)&8191)===10)switch(q){case 438:return A.cJ(a,A.pu(A.L(s)+" (Error "+q+")",null))
case 445:case 5007:A.L(s)
return A.cJ(a,new A.eT())}}if(a instanceof TypeError){p=$.u7()
o=$.u8()
n=$.u9()
m=$.ua()
l=$.ud()
k=$.ue()
j=$.uc()
$.ub()
i=$.ug()
h=$.uf()
g=p.aY(s)
if(g!=null)return A.cJ(a,A.pu(A.at(s),g))
else{g=o.aY(s)
if(g!=null){g.method="call"
return A.cJ(a,A.pu(A.at(s),g))}else if(n.aY(s)!=null||m.aY(s)!=null||l.aY(s)!=null||k.aY(s)!=null||j.aY(s)!=null||m.aY(s)!=null||i.aY(s)!=null||h.aY(s)!=null){A.at(s)
return A.cJ(a,new A.eT())}}return A.cJ(a,new A.hF(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.f_()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cJ(a,new A.bt(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.f_()
return a},
dr(a){var s
if(a instanceof A.eu)return a.b
if(a==null)return new A.fu(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.fu(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
fK(a){if(a==null)return J.b5(a)
if(typeof a=="object")return A.eV(a)
return J.b5(a)},
y4(a){if(typeof a=="number")return B.c.gG(a)
if(a instanceof A.hZ)return A.eV(a)
if(a instanceof A.a5)return a.gG(a)
return A.fK(a)},
tA(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
yg(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
wW(a,b,c,d,e,f){t.Z.a(a)
switch(A.l(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.ka("Unsupported number of arguments for wrapped closure"))},
e1(a,b){var s=a.$identity
if(!!s)return s
s=A.y5(a,b)
a.$identity=s
return s},
y5(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.wW)},
uL(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.hC().constructor.prototype):Object.create(new A.dx(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.qD(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.uH(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.qD(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
uH(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.uE)}throw A.e("Error in functionType of tearoff")},
uI(a,b,c,d){var s=A.qC
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
qD(a,b,c,d){if(c)return A.uK(a,b,d)
return A.uI(b.length,d,a,b)},
uJ(a,b,c,d){var s=A.qC,r=A.uF
switch(b?-1:a){case 0:throw A.e(new A.hy("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
uK(a,b,c){var s,r
if($.qA==null)$.qA=A.qz("interceptor")
if($.qB==null)$.qB=A.qz("receiver")
s=b.length
r=A.uJ(s,c,a,b)
return r},
q2(a){return A.uL(a)},
uE(a,b){return A.fy(v.typeUniverse,A.ah(a.a),b)},
qC(a){return a.a},
uF(a){return a.b},
qz(a){var s,r,q,p=new A.dx("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aQ("Field name "+a+" not found.",null))},
o3(a){return v.getIsolateTag(a)},
zG(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
yz(a){var s,r,q,p,o,n=A.at($.tD.$1(a)),m=$.nv[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.og[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.fC($.tr.$2(a,n))
if(q!=null){m=$.nv[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.og[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.os(s)
$.nv[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.og[n]=s
return s}if(p==="-"){o=A.os(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.tR(a,s)
if(p==="*")throw A.e(A.rr(n))
if(v.leafTags[n]===true){o=A.os(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.tR(a,s)},
tR(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.qc(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
os(a){return J.qc(a,!1,null,!!a.$iba)},
yA(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.os(s)
else return J.qc(s,c,null,null)},
yr(){if(!0===$.q8)return
$.q8=!0
A.ys()},
ys(){var s,r,q,p,o,n,m,l
$.nv=Object.create(null)
$.og=Object.create(null)
A.yq()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.tU.$1(o)
if(n!=null){m=A.yA(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
yq(){var s,r,q,p,o,n,m=B.b9()
m=A.e_(B.ba,A.e_(B.bb,A.e_(B.au,A.e_(B.au,A.e_(B.bc,A.e_(B.bd,A.e_(B.be(B.at),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.tD=new A.o8(p)
$.tr=new A.o9(o)
$.tU=new A.oa(n)},
e_(a,b){return a(b)||b},
vT(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.E(r,b[s]))return!1}return!0},
y7(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
qP(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.iD("Illegal RegExp pattern ("+String(o)+")",a,null))},
yO(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.cS){s=B.h.av(a,c)
return b.b.test(s)}else return!J.ph(b,B.h.av(a,c)).gJ(0)},
tz(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
tV(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
b4(a,b,c){var s
if(typeof b=="string")return A.yQ(a,b,c)
if(b instanceof A.cS){s=b.gem()
s.lastIndex=0
return a.replace(s,A.tz(c))}return A.yP(a,b,c)},
yP(a,b,c){var s,r,q,p
for(s=J.ph(b,a),s=s.gq(s),r=0,q="";s.l();){p=s.gn()
q=q+a.substring(r,p.gcN())+c
r=p.gcp()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
yQ(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.tV(b),"g"),A.tz(c))},
v:function v(a,b){this.a=a
this.b=b},
fg:function fg(a,b){this.a=a
this.b=b},
cC:function cC(a,b){this.a=a
this.b=b},
fh:function fh(a,b){this.a=a
this.b=b},
fi:function fi(a,b){this.a=a
this.b=b},
fj:function fj(a,b){this.a=a
this.b=b},
dh:function dh(a,b){this.a=a
this.b=b},
dU:function dU(a,b){this.a=a
this.b=b},
fk:function fk(a,b){this.a=a
this.b=b},
di:function di(a,b,c){this.a=a
this.b=b
this.c=c},
fl:function fl(a,b,c){this.a=a
this.b=b
this.c=c},
dj:function dj(a,b,c){this.a=a
this.b=b
this.c=c},
dV:function dV(a,b,c){this.a=a
this.b=b
this.c=c},
fm:function fm(a,b,c){this.a=a
this.b=b
this.c=c},
cd:function cd(a,b,c){this.a=a
this.b=b
this.c=c},
dW:function dW(a,b,c){this.a=a
this.b=b
this.c=c},
dk:function dk(a,b,c){this.a=a
this.b=b
this.c=c},
fn:function fn(a,b,c){this.a=a
this.b=b
this.c=c},
fo:function fo(a,b,c){this.a=a
this.b=b
this.c=c},
fp:function fp(a){this.a=a},
fq:function fq(a){this.a=a},
fr:function fr(a){this.a=a},
fs:function fs(a){this.a=a},
dy:function dy(){},
iw:function iw(a,b,c){this.a=a
this.b=b
this.c=c},
ax:function ax(a,b,c){this.a=a
this.b=b
this.$ti=c},
df:function df(a,b){this.a=a
this.$ti=b},
ca:function ca(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bH:function bH(a,b){this.a=a
this.$ti=b},
dz:function dz(){},
aS:function aS(a,b,c){this.a=a
this.b=b
this.$ti=c},
bj:function bj(a,b){this.a=a
this.$ti=b},
hc:function hc(){},
bU:function bU(a,b){this.a=a
this.$ti=b},
jd:function jd(a){this.a=a},
eY:function eY(){},
jA:function jA(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eT:function eT(){},
hh:function hh(a,b,c){this.a=a
this.b=b
this.c=c},
hF:function hF(a){this.a=a},
j1:function j1(a){this.a=a},
eu:function eu(a,b){this.a=a
this.b=b},
fu:function fu(a){this.a=a
this.b=null},
aR:function aR(){},
fQ:function fQ(){},
fR:function fR(){},
hD:function hD(){},
hC:function hC(){},
dx:function dx(a,b){this.a=a
this.b=b},
hy:function hy(a){this.a=a},
bk:function bk(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iS:function iS(a){this.a=a},
iV:function iV(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a_:function a_(a,b){this.a=a
this.$ti=b},
U:function U(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aB:function aB(a,b){this.a=a
this.$ti=b},
aJ:function aJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aA:function aA(a,b){this.a=a
this.$ti=b},
cU:function cU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cT:function cT(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
o8:function o8(a){this.a=a},
o9:function o9(a){this.a=a},
oa:function oa(a){this.a=a},
a5:function a5(){},
b1:function b1(){},
aX:function aX(){},
cc:function cc(){},
cS:function cS(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
fb:function fb(a){this.b=a},
hH:function hH(a,b,c){this.a=a
this.b=b
this.c=c},
hI:function hI(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
f0:function f0(a,b){this.a=a
this.c=b},
hW:function hW(a,b,c){this.a=a
this.b=b
this.c=c},
hX:function hX(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
yS(a){throw A.ao(A.qQ(a),new Error())},
h(){throw A.ao(A.iT(""),new Error())},
ia(){throw A.ao(A.v2(""),new Error())},
e4(){throw A.ao(A.qQ(""),new Error())},
pD(){var s=new A.k7()
return s.b=s},
k7:function k7(){this.b=null},
wq(a){return a},
bB(a,b,c){},
J(a){var s,r,q
if(t.iy.b(a))return a
s=J.w(a)
r=A.eH(s.gk(a),null,!1,t.z)
for(q=0;q<s.gk(a);++q)B.a.m(r,q,s.h(a,q))
return r},
v7(a,b,c){A.bB(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
v8(a){return new Float32Array(a)},
v9(a,b,c){A.bB(a,b,c)
c=B.b.a1(a.byteLength-b,4)
return new Float32Array(a,b,c)},
va(a,b,c){A.bB(a,b,c)
c=B.b.a1(a.byteLength-b,8)
return new Float64Array(a,b,c)},
hm(a){return new Uint16Array(A.J(a))},
vb(a,b,c){A.bB(a,b,c)
if(c==null)c=B.b.a1(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
qV(a){return new Uint32Array(A.J(a))},
vc(a,b,c){A.bB(a,b,c)
if(c==null)c=B.b.a1(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
vd(a){return new Uint8Array(a)},
eS(a){return new Uint8Array(A.J(a))},
qW(a,b,c){A.bB(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
ce(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.i5(b,a))},
pP(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.ya(a,b,c))
if(b==null)return c
return b},
cs:function cs(){},
dH:function dH(){},
eO:function eO(){},
i1:function i1(a){this.a=a},
eI:function eI(){},
aK:function aK(){},
ct:function ct(){},
bb:function bb(){},
eJ:function eJ(){},
eK:function eK(){},
eL:function eL(){},
eM:function eM(){},
eN:function eN(){},
eP:function eP(){},
eQ:function eQ(){},
eR:function eR(){},
cW:function cW(){},
fc:function fc(){},
fd:function fd(){},
fe:function fe(){},
ff:function ff(){},
pB(a,b){var s=b.c
return s==null?b.c=A.fw(a,"cN",[b.x]):s},
rn(a){var s=a.w
if(s===6||s===7)return A.rn(a.x)
return s===11||s===12},
vq(a){return a.as},
ox(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aG(a){return A.kP(v.typeUniverse,a,!1)},
yv(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cG(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cG(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cG(a1,s,a3,a4)
if(r===s)return a2
return A.rE(a1,r,!0)
case 7:s=a2.x
r=A.cG(a1,s,a3,a4)
if(r===s)return a2
return A.rD(a1,r,!0)
case 8:q=a2.y
p=A.dZ(a1,q,a3,a4)
if(p===q)return a2
return A.fw(a1,a2.x,p)
case 9:o=a2.x
n=A.cG(a1,o,a3,a4)
m=a2.y
l=A.dZ(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.pL(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.dZ(a1,j,a3,a4)
if(i===j)return a2
return A.rF(a1,k,i)
case 11:h=a2.x
g=A.cG(a1,h,a3,a4)
f=a2.y
e=A.xL(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.rC(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.dZ(a1,d,a3,a4)
o=a2.x
n=A.cG(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.pM(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.fO("Attempted to substitute unexpected RTI kind "+a0))}},
dZ(a,b,c,d){var s,r,q,p,o=b.length,n=A.kR(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cG(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
xM(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.kR(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cG(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
xL(a,b,c,d){var s,r=b.a,q=A.dZ(a,r,c,d),p=b.b,o=A.dZ(a,p,c,d),n=b.c,m=A.xM(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.hN()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
nl(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.yo(s)
return a.$S()}return null},
yu(a,b){var s
if(A.rn(b))if(a instanceof A.aR){s=A.nl(a)
if(s!=null)return s}return A.ah(a)},
ah(a){if(a instanceof A.o)return A.f(a)
if(Array.isArray(a))return A.V(a)
return A.pS(J.cI(a))},
V(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
f(a){var s=a.$ti
return s!=null?s:A.pS(a)},
pS(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.wS(a,s)},
wS(a,b){var s=a instanceof A.aR?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.w2(v.typeUniverse,s.name)
b.$ccache=r
return r},
yo(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.kP(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
yn(a){return A.cf(A.f(a))},
q7(a){var s=A.nl(a)
return A.cf(s==null?A.ah(a):s)},
pZ(a){var s
if(a instanceof A.a5)return A.ye(a.$r,a.ce())
s=a instanceof A.aR?A.nl(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.uz(a).a
if(Array.isArray(a))return A.V(a)
return A.ah(a)},
cf(a){var s=a.r
return s==null?a.r=new A.hZ(a):s},
ye(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.fy(v.typeUniverse,A.pZ(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.rH(v.typeUniverse,s,A.pZ(q[r]))}return A.fy(v.typeUniverse,s,a)},
bE(a){return A.cf(A.kP(v.typeUniverse,a,!1))},
wR(a){var s=this
s.b=A.xH(s)
return s.b(a)},
xH(a){var s,r,q,p,o
if(a===t.K)return A.x4
if(A.ds(a))return A.x9
s=a.w
if(s===6)return A.wK
if(s===1)return A.t6
if(s===7)return A.wZ
r=A.xG(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.ds)){a.f="$i"+q
if(q==="m")return A.x2
if(a===t.bp)return A.x0
return A.x8}}else if(s===10){p=A.y7(a.x,a.y)
o=p==null?A.t6:p
return o==null?A.fB(o):o}return A.wI},
xG(a){if(a.w===8){if(a===t.S)return A.dn
if(a===t.V||a===t.q)return A.x3
if(a===t.N)return A.x7
if(a===t.y)return A.mj}return null},
wQ(a){var s=this,r=A.wH
if(A.ds(s))r=A.wc
else if(s===t.K)r=A.fB
else if(A.e3(s)){r=A.wJ
if(s===t.I)r=A.wa
else if(s===t.jv)r=A.fC
else if(s===t.fU)r=A.rL
else if(s===t.n)r=A.pO
else if(s===t.jX)r=A.rM
else if(s===t.mU)r=A.wb}else if(s===t.S)r=A.l
else if(s===t.N)r=A.at
else if(s===t.y)r=A.dm
else if(s===t.q)r=A.aj
else if(s===t.V)r=A.a7
else if(s===t.bp)r=A.cF
s.a=r
return s.a(a)},
wI(a){var s=this
if(a==null)return A.e3(s)
return A.tJ(v.typeUniverse,A.yu(a,s),s)},
wK(a){if(a==null)return!0
return this.x.b(a)},
x8(a){var s,r=this
if(a==null)return A.e3(r)
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.cI(a)[s]},
x2(a){var s,r=this
if(a==null)return A.e3(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.cI(a)[s]},
x0(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
t5(a){if(typeof a=="object"){if(a instanceof A.o)return t.bp.b(a)
return!0}if(typeof a=="function")return!0
return!1},
wH(a){var s=this
if(a==null){if(A.e3(s))return a}else if(s.b(a))return a
throw A.ao(A.rU(a,s),new Error())},
wJ(a){var s=this
if(a==null||s.b(a))return a
throw A.ao(A.rU(a,s),new Error())},
rU(a,b){return new A.dX("TypeError: "+A.rt(a,A.aY(b,null)))},
q1(a,b,c,d){if(A.tJ(v.typeUniverse,a,b))return a
throw A.ao(A.vV("The type argument '"+A.aY(a,null)+"' is not a subtype of the type variable bound '"+A.aY(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
rt(a,b){return A.iA(a)+": type '"+A.aY(A.pZ(a),null)+"' is not a subtype of type '"+b+"'"},
vV(a){return new A.dX("TypeError: "+a)},
bp(a,b){return new A.dX("TypeError: "+A.rt(a,b))},
wZ(a){var s=this
return s.x.b(a)||A.pB(v.typeUniverse,s).b(a)},
x4(a){return a!=null},
fB(a){if(a!=null)return a
throw A.ao(A.bp(a,"Object"),new Error())},
x9(a){return!0},
wc(a){return a},
t6(a){return!1},
mj(a){return!0===a||!1===a},
dm(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ao(A.bp(a,"bool"),new Error())},
rL(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ao(A.bp(a,"bool?"),new Error())},
a7(a){if(typeof a=="number")return a
throw A.ao(A.bp(a,"double"),new Error())},
rM(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ao(A.bp(a,"double?"),new Error())},
dn(a){return typeof a=="number"&&Math.floor(a)===a},
l(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ao(A.bp(a,"int"),new Error())},
wa(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ao(A.bp(a,"int?"),new Error())},
x3(a){return typeof a=="number"},
aj(a){if(typeof a=="number")return a
throw A.ao(A.bp(a,"num"),new Error())},
pO(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ao(A.bp(a,"num?"),new Error())},
x7(a){return typeof a=="string"},
at(a){if(typeof a=="string")return a
throw A.ao(A.bp(a,"String"),new Error())},
fC(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ao(A.bp(a,"String?"),new Error())},
cF(a){if(A.t5(a))return a
throw A.ao(A.bp(a,"JSObject"),new Error())},
wb(a){if(a==null)return a
if(A.t5(a))return a
throw A.ao(A.bp(a,"JSObject?"),new Error())},
ti(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aY(a[q],b)
return s},
xv(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.ti(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aY(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
rY(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(l===8){p=A.xP(a.x)
o=a.y
return o.length>0?p+("<"+A.ti(o,b)+">"):p}if(l===10)return A.xv(a,b)
if(l===11)return A.rY(a,b,null)
if(l===12)return A.rY(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
xP(a){var s=A.tY(a)
if(s!=null)return s
return"minified:"+a},
w3(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
w2(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.kP(a,b,!1)
else if(typeof m=="number"){s=m
r=A.fx(a,5,"#")
q=A.kR(s)
for(p=0;p<s;++p)q[p]=r
o=A.fw(a,b,q)
n[b]=o
return o}else return m},
w1(a,b){return A.rI(a.tR,b)},
w0(a,b){return A.rI(a.eT,b)},
kP(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.rG(a,null,b,!1)
r.set(b,s)
return s},
fy(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.rG(a,b,c,!0)
q.set(c,r)
return r},
rH(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.pL(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
rG(a,b,c,d){return A.vO(A.vI(a,b,c,d))},
cE(a,b){b.a=A.wQ
b.b=A.wR
return b},
fx(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bx(null,null)
s.w=b
s.as=c
r=A.cE(a,s)
a.eC.set(c,r)
return r},
rE(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.vZ(a,b,r,c)
a.eC.set(r,s)
return s},
vZ(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.ds(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.e3(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bx(null,null)
q.w=6
q.x=b
q.as=c
return A.cE(a,q)},
rD(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.vX(a,b,r,c)
a.eC.set(r,s)
return s},
vX(a,b,c,d){var s,r
if(d){s=b.w
if(A.ds(b)||b===t.K)return b
else if(s===1)return A.fw(a,"cN",[b])
else if(b===t.P||b===t.T)return t.cX}r=new A.bx(null,null)
r.w=7
r.x=b
r.as=c
return A.cE(a,r)},
w_(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bx(null,null)
s.w=13
s.x=b
s.as=q
r=A.cE(a,s)
a.eC.set(q,r)
return r},
fv(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
vW(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
fw(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.fv(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bx(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cE(a,r)
a.eC.set(p,q)
return q},
pL(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.fv(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bx(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cE(a,o)
a.eC.set(q,n)
return n},
rF(a,b,c){var s,r,q="+"+(b+"("+A.fv(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bx(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cE(a,s)
a.eC.set(q,r)
return r},
rC(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.fv(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.fv(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.vW(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bx(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cE(a,p)
a.eC.set(r,o)
return o},
pM(a,b,c,d){var s,r=b.as+("<"+A.fv(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.vY(a,b,c,r,d)
a.eC.set(r,s)
return s},
vY(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.kR(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cG(a,b,r,0)
m=A.dZ(a,c,r,0)
return A.pM(a,n,m,c!==m)}}l=new A.bx(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cE(a,l)},
vI(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
vO(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.vK(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.rw(a,r,l,k,!1)
else if(q===46)r=A.rw(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dg(a.u,a.e,k.pop()))
break
case 94:k.push(A.w_(a.u,k.pop()))
break
case 35:k.push(A.fx(a.u,5,"#"))
break
case 64:k.push(A.fx(a.u,2,"@"))
break
case 126:k.push(A.fx(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.vM(a,k)
break
case 38:A.vL(a,k)
break
case 63:p=a.u
k.push(A.rE(p,A.dg(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.rD(p,A.dg(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.vJ(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.rx(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.vP(a.u,a.e,o)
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
return A.dg(a.u,a.e,m)},
vK(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
rw(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.w3(s,o.x)[p]
if(n==null)A.r('No "'+p+'" in "'+A.vq(o)+'"')
d.push(A.fy(s,o,n))}else d.push(p)
return m},
vM(a,b){var s,r=a.u,q=A.rv(a,b),p=b.pop()
if(typeof p=="string")b.push(A.fw(r,p,q))
else{s=A.dg(r,a.e,p)
switch(s.w){case 11:b.push(A.pM(r,s,q,a.n))
break
default:b.push(A.pL(r,s,q))
break}}},
vJ(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.rv(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dg(p,a.e,o)
q=new A.hN()
q.a=s
q.b=n
q.c=m
b.push(A.rC(p,r,q))
return
case-4:b.push(A.rF(p,b.pop(),s))
return
default:throw A.e(A.fO("Unexpected state under `()`: "+A.L(o)))}},
vL(a,b){var s=b.pop()
if(0===s){b.push(A.fx(a.u,1,"0&"))
return}if(1===s){b.push(A.fx(a.u,4,"1&"))
return}throw A.e(A.fO("Unexpected extended operation "+A.L(s)))},
rv(a,b){var s=b.splice(a.p)
A.rx(a.u,a.e,s)
a.p=b.pop()
return s},
dg(a,b,c){if(typeof c=="string")return A.fw(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.vN(a,b,c)}else return c},
rx(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dg(a,b,c[s])},
vP(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dg(a,b,c[s])},
vN(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.fO("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.fO("Bad index "+c+" for "+b.A(0)))},
tJ(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ay(a,b,null,c,null)
r.set(c,s)}return s},
ay(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.ds(d))return!0
s=b.w
if(s===4)return!0
if(A.ds(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ay(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.ay(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.ay(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ay(a,b.x,c,d,e))return!1
return A.ay(a,A.pB(a,b),c,d,e)}if(s===6)return A.ay(a,p,c,d,e)&&A.ay(a,b.x,c,d,e)
if(q===7){if(A.ay(a,b,c,d.x,e))return!0
return A.ay(a,b,c,A.pB(a,d),e)}if(q===6)return A.ay(a,b,c,p,e)||A.ay(a,b,c,d.x,e)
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
if(!A.ay(a,j,c,i,e)||!A.ay(a,i,e,j,c))return!1}return A.t4(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.t4(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.x_(a,b,c,d,e)}if(o&&q===10)return A.x5(a,b,c,d,e)
return!1},
t4(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
x_(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.fy(a,b,r[o])
return A.rK(a,p,null,c,d.y,e)}return A.rK(a,b.y,null,c,d.y,e)},
rK(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ay(a,b[s],d,e[s],f))return!1
return!0},
x5(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ay(a,r[s],c,q[s],e))return!1
return!0},
e3(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.ds(a))if(s!==6)r=s===7&&A.e3(a.x)
return r},
ds(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
rI(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
kR(a){return a>0?new Array(a):v.typeUniverse.sEA},
bx:function bx(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
hN:function hN(){this.c=this.b=this.a=null},
hZ:function hZ(a){this.a=a},
hM:function hM(){},
dX:function dX(a){this.a=a},
vz(){var s,r,q
if(self.scheduleImmediate!=null)return A.xZ()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.e1(new A.k3(s),1)).observe(r,{childList:true})
return new A.k2(s,r,q)}else if(self.setImmediate!=null)return A.y_()
return A.y0()},
vA(a){self.scheduleImmediate(A.e1(new A.k4(t.M.a(a)),0))},
vB(a){self.setImmediate(A.e1(new A.k5(t.M.a(a)),0))},
vC(a){A.rp(B.bj,t.M.a(a))},
rp(a,b){var s=B.b.a1(a.a,1000)
return A.vU(s<0?0:s,b)},
vU(a,b){var s=new A.kN()
s.fH(a,b)
return s},
xk(a){return new A.hJ(new A.aE($.ai,a.i("aE<0>")),a.i("hJ<0>"))},
wg(a,b){a.$2(0,null)
b.b=!0
return b.a},
wd(a,b){A.wh(a,b)},
wf(a,b){b.ds(a)},
we(a,b){b.dt(A.aH(a),A.dr(a))},
wh(a,b){var s,r,q=new A.ll(b),p=new A.lm(b)
if(a instanceof A.aE)a.eF(q,p,t.z)
else{s=t.z
if(a instanceof A.aE)a.fg(q,p,s)
else{r=new A.aE($.ai,t.m)
r.a=8
r.c=a
r.eF(q,p,s)}}},
xV(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.ai
return r.es(r,t.lD.a(new A.nf(s)),t.o,t.S,t.z)},
rB(a,b,c){return 0},
io(a){var s
if(t.Q.b(a)){s=a.gbN()
if(s!=null)return s}return B.a4},
wT(a,b){var s=$.ai
if(s===B.E)return null
s.h8(s,a,b)
return null},
wU(a,b){if($.ai!==B.E)A.wT(a,b)
if(b==null)if(t.Q.b(a)){b=a.gbN()
if(b==null){A.rj(a,B.a4)
b=B.a4}}else b=B.a4
else if(t.Q.b(a))A.rj(a,b)
return new A.bh(a,b)},
pE(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.m;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.vt()
b.cT(new A.bh(new A.bt(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.eq(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.cg()
b.cb(n.a)
A.dR(b,p)
return}b.a^=2
o=b.b
o.bW(o,new A.ke(n,b))},
dR(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.w,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.d3(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.dR(e.a,d)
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
if((d&15)===8)new A.ki(q,e,n).$0()
else if(o){if((d&1)!==0)new A.kh(q,j).$0()}else if((d&2)!==0)new A.kg(e,q).$0()
if(h!=null)$.ai=h
d=q.c
if(d instanceof A.aE){p=q.a.$ti
p=p.i("cN<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.ci(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.pE(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.ci(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
xw(a,b){var s=t.ng
if(s.b(a))return b.es(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.ev(b,s.a(a),t.z,t.K)
throw A.e(A.cK(a,"onError",u.c))},
xn(){var s,r
for(s=$.dY;s!=null;s=$.dY){$.fF=null
r=s.b
$.dY=r
if(r==null)$.fE=null
s.a.$0()}},
xJ(){$.pT=!0
try{A.xn()}finally{$.fF=null
$.pT=!1
if($.dY!=null)$.qh().$1(A.ts())}},
tj(a){var s=new A.hK(a),r=$.fE
if(r==null){$.dY=$.fE=s
if(!$.pT)$.qh().$1(A.ts())}else $.fE=r.b=s},
xD(a){var s,r,q,p=$.dY
if(p==null){A.tj(a)
$.fF=$.fE
return}s=new A.hK(a)
r=$.fF
if(r==null){s.b=p
$.dY=$.fF=s}else{q=r.b
s.b=q
$.fF=r.b=s
if(q==null)$.fE=s}},
za(a,b){A.i4(a,"stream",t.K)
return new A.hV(b.i("hV<0>"))},
vw(a,b){var s=$.ai
if(s===B.E)return s.e9(s,a,t.M.a(b))
return s.e9(s,a,t.M.a(s.hY(b)))},
xA(a,b){A.xD(new A.mO(a,b))},
xB(a,b){if(B.E!==a)b=a.eY(b,t.o)
A.tj(b)},
k3:function k3(a){this.a=a},
k2:function k2(a,b,c){this.a=a
this.b=b
this.c=c},
k4:function k4(a){this.a=a},
k5:function k5(a){this.a=a},
kN:function kN(){this.b=null},
kO:function kO(a,b){this.a=a
this.b=b},
hJ:function hJ(a,b){this.a=a
this.b=!1
this.$ti=b},
ll:function ll(a){this.a=a},
lm:function lm(a){this.a=a},
nf:function nf(a){this.a=a},
dl:function dl(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
cD:function cD(a,b){this.a=a
this.$ti=b},
bh:function bh(a,b){this.a=a
this.b=b},
hL:function hL(){},
f4:function f4(a,b){this.a=a
this.$ti=b},
dd:function dd(a,b,c,d,e){var _=this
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
kb:function kb(a,b){this.a=a
this.b=b},
kf:function kf(a,b){this.a=a
this.b=b},
ke:function ke(a,b){this.a=a
this.b=b},
kd:function kd(a,b){this.a=a
this.b=b},
kc:function kc(a,b){this.a=a
this.b=b},
ki:function ki(a,b,c){this.a=a
this.b=b
this.c=c},
kj:function kj(a,b){this.a=a
this.b=b},
kk:function kk(a){this.a=a},
kh:function kh(a,b){this.a=a
this.b=b},
kg:function kg(a,b){this.a=a
this.b=b},
hK:function hK(a){this.a=a
this.b=null},
hV:function hV(a){this.$ti=a},
jN:function jN(){},
jP:function jP(a,b,c){this.a=a
this.b=b
this.c=c},
jO:function jO(a,b){this.a=a
this.b=b},
mO:function mO(a,b){this.a=a
this.b=b},
pF(a,b){var s=a[b]
return s===a?null:s},
pH(a,b,c){if(c==null)a[b]=a
else a[b]=c},
pG(){var s=Object.create(null)
A.pH(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
eG(a,b){return new A.bk(a.i("@<0>").K(b).i("bk<1,2>"))},
ag(a,b,c){return b.i("@<0>").K(c).i("pv<1,2>").a(A.tA(a,new A.bk(b.i("@<0>").K(c).i("bk<1,2>"))))},
z(a,b){return new A.bk(a.i("@<0>").K(b).i("bk<1,2>"))},
iW(a){return new A.bo(a.i("bo<0>"))},
a0(a){return new A.bo(a.i("bo<0>"))},
qS(a,b){return b.i("qR<0>").a(A.yg(a,new A.bo(b.i("bo<0>"))))},
pJ(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aP(a,b,c){var s=new A.cb(a,b,c.i("cb<0>"))
s.c=a.e
return s},
qM(a,b){var s=J.u(a.a)
if(new A.bz(s,a.b,a.$ti.i("bz<1>")).l())return s.gn()
return null},
iN(a,b){if(a.length===0)return null
return B.a.gR(a)},
qL(a,b,c){var s
A.aC(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
bX(a,b,c){var s=A.eG(b,c)
s.E(0,a)
return s},
qT(a,b){var s,r,q=A.iW(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.H)(a),++r)q.p(0,b.a(a[r]))
return q},
aT(a,b){var s=A.iW(b)
s.E(0,a)
return s},
v3(a,b){var s=t.bP
return J.pk(s.a(a),s.a(b))},
pw(a){var s,r
if(A.q9(a))return"{...}"
s=new A.bm("")
try{r={}
B.a.p($.bg,a)
s.a+="{"
r.a=!0
a.a5(0,new A.iZ(r,s))
s.a+="}"}finally{if(0>=$.bg.length)return A.a($.bg,-1)
$.bg.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
v6(a,b,c){var s,r,q,p,o,n=b.a,m=new A.U(n,n.r,n.e,b.$ti.i("U<1>"))
n=A.V(c)
s=new J.cL(c,c.length,n.i("cL<1>"))
r=m.l()
q=s.l()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.l()
q=s.l()}if(r||q)throw A.e(A.aQ("Iterables do not have same length.",null))},
dS:function dS(){},
kq:function kq(a){this.a=a},
kp:function kp(a){this.a=a},
dT:function dT(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
de:function de(a,b){this.a=a
this.$ti=b},
f8:function f8(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bo:function bo(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hO:function hO(a){this.a=a
this.c=this.b=null},
cb:function cb(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
G:function G(){},
N:function N(){},
iX:function iX(a){this.a=a},
iY:function iY(a){this.a=a},
iZ:function iZ(a,b){this.a=a
this.b=b},
f9:function f9(a,b){this.a=a
this.$ti=b},
fa:function fa(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
c2:function c2(){},
ft:function ft(){},
i0:function i0(){},
i_:function i_(){},
fP:function fP(){},
ed:function ed(){},
av:function av(){},
fW:function fW(){},
iF:function iF(){},
h0:function h0(){},
hi:function hi(){},
hk:function hk(){},
hj:function hj(a){this.a=a},
hG:function hG(){},
kQ:function kQ(a){this.b=0
this.c=a},
bq(a,b){var s=A.eW(a,b)
if(s!=null)return s
throw A.e(A.iD(a,null,null))},
yb(a){var s=A.hv(a)
if(s!=null)return s
throw A.e(A.iD("Invalid double",a,null))},
uS(a,b){a=A.ao(a,new Error())
if(a==null)a=A.fB(a)
a.stack=b.A(0)
throw a},
eH(a,b,c,d){var s,r=c?J.iP(a,d):J.qN(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
v4(a,b,c){var s,r,q=A.b([],c.i("y<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.H)(a),++r)B.a.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
v5(a,b,c){var s
if(b)s=A.q(a,c)
else{s=A.q(a,c)
s.$flags=1
s=s}return s},
q(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("y<0>"))
s=A.b([],b.i("y<0>"))
for(r=J.u(a);r.l();)B.a.p(s,r.gn())
return s},
cx(a,b,c){var s,r,q,p,o
A.aC(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.e(A.ar(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.ri(b>0||c<o?p.slice(b,c):p)}if(t.ho.b(a))return A.vv(a,b,c)
if(r)a=J.uC(a,c)
if(b>0)a=J.dv(a,b)
s=A.q(a,t.S)
return A.ri(s)},
vv(a,b,c){var s=a.length
if(b>=s)return""
return A.vl(a,b,c==null||c>s?s:c)},
as(a){return new A.cS(a,A.qP(a,!1,!0,!1,!1,""))},
pC(a,b,c){var s=J.u(b)
if(!s.l())return a
if(c.length===0){do a+=A.L(s.gn())
while(s.l())}else{a+=A.L(s.gn())
while(s.l())a=a+c+A.L(s.gn())}return a},
vt(){return A.dr(new Error())},
qF(a,b){var s="microsecond"
if(b>999)throw A.e(A.ar(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.e(A.ar(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.e(A.cK(b,s,"Time including microseconds is outside valid range"))
return a},
uO(a,b,c,d,e,f){var s=A.rk(a,b,c,d,e,f,0,0,!1)
return new A.b7(s==null?new A.fV(a,b,c,d,e,f,0,0).$0():s,0,!1)},
uP(a,b,c,d,e,f){var s=A.rk(a,b,c,d,e,f,0,0,!0)
return new A.b7(s==null?new A.fV(a,b,c,d,e,f,0,0).$0():s,0,!0)},
qE(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
uQ(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
ix(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
bM(a){if(a>=10)return""+a
return"0"+a},
iA(a){if(typeof a=="number"||A.mj(a)||a==null)return J.ch(a)
if(typeof a=="string")return JSON.stringify(a)
return A.rh(a)},
uT(a,b){A.i4(a,"error",t.K)
A.i4(b,"stackTrace",t.l)
A.uS(a,b)},
fO(a){return new A.fN(a)},
aQ(a,b){return new A.bt(!1,null,b,a)},
cK(a,b,c){return new A.bt(!0,a,b,c)},
e8(a,b,c){return a},
vn(a){var s=null
return new A.c_(s,s,!1,s,s,a)},
ji(a,b){return new A.c_(null,null,!0,a,b,"Value not in range")},
ar(a,b,c,d,e){return new A.c_(b,c,!0,a,d,"Invalid value")},
vo(a,b,c,d){if(a<b||a>c)throw A.e(A.ar(a,b,c,d,null))
return a},
c0(a,b,c){if(0>a||a>c)throw A.e(A.ar(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.ar(b,a,c,"end",null))
return b}return c},
aC(a,b){if(a<0)throw A.e(A.ar(a,0,null,b,null))
return a},
h9(a,b,c,d,e){return new A.h8(b,!0,a,e,"Index out of range")},
aD(a){return new A.f2(a)},
rr(a){return new A.hE(a)},
Q(a){return new A.da(a)},
a6(a){return new A.fT(a)},
iD(a,b,c){return new A.bR(a,b,c)},
cQ(a,b){if(a<=0)return new A.bO(b.i("bO<0>"))
if(!b.i("0(c)").b(A.tt()))throw A.e(A.aQ("Generator must be supplied or element type must allow integers","generator"))
return new A.f7(a,A.tt(),b.i("f7<0>"))},
uX(a,b,c){var s,r
if(A.q9(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.p($.bg,a)
try{A.xa(a,s)}finally{if(0>=$.bg.length)return A.a($.bg,-1)
$.bg.pop()}r=A.pC(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ps(a,b,c){var s,r
if(A.q9(a))return b+"..."+c
s=new A.bm(b)
B.a.p($.bg,a)
try{r=s
r.a=A.pC(r.a,a,", ")}finally{if(0>=$.bg.length)return A.a($.bg,-1)
$.bg.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
vD(a){return A.l(a)},
xa(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.L(l.gn())
B.a.p(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gn();++j
if(!l.l()){if(j<=4){B.a.p(b,A.L(p))
return}r=A.L(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gn();++j
for(;l.l();p=o,o=n){n=l.gn();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.a.p(b,"...")
return}}q=A.L(p)
r=A.L(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.p(b,m)
B.a.p(b,q)
B.a.p(b,r)},
qU(a,b,c,d,e){return new A.bF(a,b.i("@<0>").K(c).K(d).K(e).i("bF<1,2,3,4>"))},
hn(a,b,c,d){var s
if(B.y===c){s=J.b5(a)
b=J.b5(b)
return A.jp(A.c5(A.c5($.ic(),s),b))}if(B.y===d){s=J.b5(a)
b=J.b5(b)
c=J.b5(c)
return A.jp(A.c5(A.c5(A.c5($.ic(),s),b),c))}s=J.b5(a)
b=J.b5(b)
c=J.b5(c)
d=J.b5(d)
d=A.jp(A.c5(A.c5(A.c5(A.c5($.ic(),s),b),c),d))
return d},
C(a){var s,r,q=$.ic()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.H)(a),++r)q=A.c5(q,J.b5(a[r]))
return A.jp(q)},
rO(a,b){return 65536+((a&1023)<<10)+(b&1023)},
fV:function fV(a,b,c,d,e,f,g,h){var _=this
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
ck:function ck(a){this.a=a},
k9:function k9(){},
ac:function ac(){},
fN:function fN(a){this.a=a},
c7:function c7(){},
bt:function bt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
c_:function c_(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
h8:function h8(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
f2:function f2(a){this.a=a},
hE:function hE(a){this.a=a},
da:function da(a){this.a=a},
fT:function fT(a){this.a=a},
ho:function ho(){},
f_:function f_(){},
ka:function ka(a){this.a=a},
bR:function bR(a,b,c){this.a=a
this.b=b
this.c=c},
d:function d(){},
f7:function f7(a,b,c){this.a=a
this.b=b
this.$ti=c},
Z:function Z(a,b,c){this.a=a
this.b=b
this.$ti=c},
aw:function aw(){},
o:function o(){},
hY:function hY(){},
jo:function jo(){this.b=this.a=0},
c1:function c1(a){this.a=a},
hx:function hx(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bm:function bm(a){this.a=a},
j0:function j0(a){this.a=a},
wj(a,b,c){t.Z.a(a)
if(A.l(c)>=1)return a.$1(b)
return a.$0()},
wk(a,b,c,d,e){t.Z.a(a)
A.l(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
wl(a,b,c,d,e,f){t.Z.a(a)
A.l(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
tc(a){return a==null||A.mj(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
qa(a){if(A.tc(a))return a
return new A.op(new A.dT(t.mp)).$1(a)},
tT(a,b){var s=new A.aE($.ai,b.i("aE<0>")),r=new A.f4(s,b.i("f4<0>"))
a.then(A.e1(new A.oC(r,b),1),A.e1(new A.oD(r),1))
return s},
tb(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
tv(a){if(A.tb(a))return a
return new A.nu(new A.dT(t.mp)).$1(a)},
op:function op(a){this.a=a},
oC:function oC(a,b){this.a=a
this.b=b},
oD:function oD(a){this.a=a},
nu:function nu(a){this.a=a},
tN(a,b,c){A.q1(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
tM(a,b,c){A.q1(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
kt:function kt(a){this.a=a},
uG(a,b,c){return J.qp(a,b,c)},
Y(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.c0(b,c,B.b.cR(a.byteLength,s))
return J.bs(B.e.gH(a),a.byteOffset+b*s,(c-b)*s)},
vx(a,b,c){return J.pj(a,b,c)},
fX:function fX(){},
pr(a,b){var s=new A.iG()
s.fC(a,b)
return s},
iG:function iG(){this.a=$
this.b=0
this.c=2147483647},
jK:function jK(){},
yY(a){return B.e9},
l7:function l7(a){this.a=a},
l8:function l8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jM:function jM(){},
l9:function l9(a){this.a=a},
uR(a,b,c,d,e,f){var s=A.pI(),r=A.pI(),q=A.pI(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.iy(a,e,s,r,q,p,o,n)
s.hn(d,b,c,f)
s.h3(B.a1)
return s},
qG(a,b,c,d){var s,r=b*2,q=a.length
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
pI(){return new A.ks()},
vF(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.vG(n,m)
a.$flags&2&&A.i(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
vG(a,b){var s,r=0
do{s=A.b2(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.b2(r,1)},
ru(a){var s,r
if(a<256){s=$.qi()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.qi()
r=256+A.b2(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
pK(a,b,c,d,e){return new A.kM(a,b,c,d,e)},
b2(a,b){if(a>=0)return B.b.bM(a,b)
else return B.b.bM(a,b)+B.b.bt(2,(~b>>>0)+65536&65535)},
dQ:function dQ(a,b){this.a=a
this.b=b},
iy:function iy(a,b,c,d,e,f,g,h){var _=this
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
_.aE=_.aD=_.c_=_.cs=_.bG=_.aX=_.cr=_.y2=_.y1=_.xr=$},
bn:function bn(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ks:function ks(){this.c=this.b=this.a=$},
kM:function kM(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
iI:function iI(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
jJ:function jJ(){},
jL:function jL(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
y9(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b<0)throw A.e(A.cK(b,"maxOutputSize","is negative"))
s=new A.hl(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.e(A.pn(p+b+" bytes allowed"))
throw q}if(s.e)throw A.e(A.pn(p+b+" bytes allowed"))
return r},
hl:function hl(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
im(a){return new A.dw(a,null,null)},
pn(a){return new A.fM(a,null,null)},
dw:function dw(a,b,c){this.a=a
this.b=b
this.c=c},
fL:function fL(){},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
ea:function ea(a,b){this.a=a
this.b=b},
yp(a,b,c,d){var s,r,q,p=!1,o=new A.k8($.pN)
$.pN=o
try{if(d.$0())return!0
if(p){r=A.im("Invalid "+a+" data")
throw A.e(r)}return!1}catch(q){s=A.aH(q)
r=s
if(!(r instanceof A.dw||r instanceof A.fL||r instanceof A.bR||t.f7.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.fM
if(r)throw q
if(s instanceof A.fL)return!1
if(s instanceof A.dw){if(p)throw q
return!1}if(p){r=A.im("Invalid "+a+" data: "+A.L(s))
throw A.e(r)}return!1}finally{$.pN=o.a}},
k8:function k8(a){this.a=a},
iJ(a,b,c,d){var s,r,q,p,o=new A.ha(b)
if(d==null)d=0
A.aC(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.J(a))
p=J.bs(B.e.gH(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
ha:function ha(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
hb:function hb(){},
j6(a,b){var s=b==null?32768:b
return new A.cv(new Uint8Array(s),a)},
cv:function cv(a,b){this.b=0
this.c=a
this.a=b},
cX:function cX(){},
wM(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.cx(l,0,null)},
b8:function b8(a){this.a=a},
er:function er(){this.a=null},
cO:function cO(){},
h_:function h_(){},
hP:function hP(){},
hR:function hR(){},
hQ:function hQ(a,b,c,d,e,f,g,h){var _=this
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
hS:function hS(){},
hT:function hT(){},
hU:function hU(){},
hz:function hz(a,b,c,d,e,f,g,h,i){var _=this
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
a8:function a8(a){this.a=-1
this.b=a},
bG:function bG(a,b){this.a=a
this.b=b},
ee:function ee(a){this.a=a},
ef:function ef(a){this.a=a},
eg:function eg(a){this.a=a},
eh:function eh(a){this.a=a},
ei:function ei(a){this.a=a},
ej:function ej(a){this.a=a},
ek:function ek(a,b){this.a=a
this.b=b},
el:function el(a){this.a=a},
em:function em(a,b){this.a=a
this.b=b},
en:function en(a){this.a=a},
eo:function eo(a,b){this.a=a
this.b=b},
ep:function ep(a){this.a=a},
eq:function eq(a){this.a=a},
fU:function fU(a){this.a=a},
e2(a,b,c){var s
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
aM:function aM(a,b){this.a=a
this.b=b},
fY:function fY(a){this.b=null
this.a=a},
k(a,b,c){return new A.fZ(a,b)},
fZ:function fZ(a,b){this.a=a
this.b=b},
bT:function bT(a){this.a=a},
cm:function cm(a,b){this.a=a
this.b=b},
qI(a){var s=new Uint32Array(1)
s[0]=a
return new A.cn(s)},
co:function co(a,b){this.a=a
this.b=b},
dC:function dC(){},
cn:function cn(a){this.a=a},
iz:function iz(){},
v1(a,b){return a>0?a:a+B.b.Z(1,b)-1},
hg:function hg(a,b){this.a=a
this.b=b},
iR:function iR(a,b,c,d,e,f,g){var _=this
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
kr:function kr(a,b){this.a=a
this.b=b},
iE:function iE(a,b){this.a=a
this.b=b},
ex:function ex(){var _=this
_.e=_.c=_.a=null
_.x=$},
aN:function aN(){},
h1:function h1(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
h2:function h2(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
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
ey:function ey(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
ez:function ez(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
eA:function eA(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
h7:function h7(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eB:function eB(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
eC:function eC(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
qY(a){return new A.cZ(-1,0,-a.c,a)},
cZ:function cZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qZ(a){return new A.d_(-1,0,-a.c,a)},
d_:function d_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r_(a){return new A.d0(-1,0,-a.c,a)},
d0:function d0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r0(a){return new A.d1(-1,0,-a.c,a)},
d1:function d1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r1(a){return new A.d2(-1,0,-a.c,a)},
d2:function d2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r2(a){return new A.d3(-1,0,-a.c,a)},
d3:function d3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r3(a){return new A.d4(-1,0,0,-1,0,a)},
d4:function d4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
r4(a){return new A.d5(-1,0,-a.c,a)},
d5:function d5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r5(a){return new A.d6(-1,0,0,-2,0,a)},
d6:function d6(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
r6(a){return new A.d7(-1,0,-a.c,a)},
d7:function d7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r7(a){return new A.d8(-1,0,0,-(a.c<<2>>>0),a)},
d8:function d8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
r8(a){return new A.d9(-1,0,-a.c,a)},
d9:function d9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dM:function dM(){},
qJ(a){return new A.iH(a)},
iH:function iH(a){this.a=a},
qX(a){return new A.j5(a,new Uint8Array(8192))},
j5:function j5(a,b){this.a=0
this.b=a
this.c=b},
O:function O(a,b){this.a=a
this.b=b},
ci(a,b){var s,r,q,p,o=a.length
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
ij(a,b,c){var s,r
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
pm(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.e(A.cK(l,"key length",null))
s=new A.ii()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.ci(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.b.a9(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.c9()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.b.a9(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
qy(a){return(a<<1^B.b.B(a,7)*283)&255},
uD(a,b){return(B.b.bu(a,b)|B.b.Z(a,32-b))>>>0},
e7:function e7(a){this.a=a},
il:function il(a){this.a=a},
ii:function ii(){},
ik:function ik(){},
uM(a){var s=B.b.B(a,16),r=B.b.B(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.ar(s)<<16|B.c.ar(r*0.3)<<8|B.c.ar(q*0.3))>>>0},
ir(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.an((B.b.B(a,B.c_[s])&255)/255,3))
return B.a.am(r," ")},
fS:function fS(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
iv:function iv(){},
iu:function iu(){},
is:function is(a){this.a=a},
it:function it(a){this.a=a},
yF(a,b){return A.ad(A.aq(a,b),new A.oF(a),t.fS)},
y1(a,b,c,d,e){return A.ad(A.aq(a,b),new A.nj(c,e,d),t.p)},
td(a){var s,r,q,p,o,n,m,l,k=A.b([],t.kN)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.eW(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.dn(n)
if(m){o=n==null?A.l(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.dn(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.v(o,l==null?A.l(l):l)
break A}k=A.r(B.a5)}return k},
i3(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.E(r,0))return!1
try{d.$1(new A.bA(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.l(r)],s),t.n)}return!0},
xt(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.cg
s=A.b3(a,b)
r=t.G
q=A.z(h,r)
p=A.z(h,h)
for(o=0;o<g;++o)A.i3(a,b,o,new A.mC(p,o,q,c,s))
for(n=q.$ti,m=new A.aA(q,n.i("aA<1,2>")).gq(0);m.l();){l=m.d
o=l.a
k=l.b
j=A.qS([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.u(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.q(new A.aB(q,n.i("aB<2>")),r)
return h},
wo(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.pD()
a.Y(b,new A.lt(r,a.a,s),t.P)
if(B.a.a_(r.c,new A.lu())){r=s.b
if(r===s)A.r(new A.cq("Local '' has not been initialized."))
A.wy(a,b,r)}},
xx(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.a0(m))
for(s=0;s<l;++s)A.i3(a,b,s,new A.mJ(k,s))
r=A.aT(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].a_(0,r.gbD(r)))r.p(0,s)}}while(r.a>q)
k=A.q(r,A.f(r).c)
B.a.ak(k,new A.mK())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.H)(k),++p){o=k[p]
A.i3(a,b,o,new A.mL())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.e(B.bq)}},
w4(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.at(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.v(A.aj(c4))
q=A.pV(c8.h(0,"rect"))
c4=t.b
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.u(a2.a(a1))
while(a1.l())a0.push(A.pV(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.u(a2.a(a0))
while(a0.l()){a3=A.pV(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.aj(c4)
a4=A.pO(c8.h(0,"changedAt"))
m=A.tp(a4==null?new A.b7(Date.now(),0,!1):new A.b7(A.qF(B.c.v(a4),0),0,!1))
switch(s){case"note":c4=A.t3(q)
break
case"drawing":if(J.ap(o)!==0){c4=n
if(typeof c4!=="number")return c4.aO()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.ap(p)!==0&&J.uw(p,A.y3())
break}if(!c4)throw A.e(B.bz)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.am.ga7().ie(0,new A.le(s),new A.lf())],c4),a0)
if(J.E(l,0))throw A.e(B.v)
try{k=new A.bA(c5,c6,l)
if(J.E(s,"note")){a1=J.W(q,0)
a2=J.W(q,1)
a3=c7.bx(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.fS(new A.bu(a5,a6,a5,a6,0),new A.bm(""),B.b1)}else a7=new A.fS(c7,new A.bm(""),B.b1)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.i7(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.i8(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.H)(h),++a8){i=h[a8]
if(A.bZ(c5,J.br(B.z.gH(new Float32Array(A.J(A.tm(c7,i))))),new A.lg(c5,l,i),a0)===0)A.r(B.v)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.l(l),0,0,A.a7(n)],c4),a0)===0)A.r(B.v)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.E(s,c3)){a1=J.E(s,"underline")?0.92:0.56
j.i6(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.H)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.ap(c)===4
if(b0){g=J.W(c,0)
f=J.W(c,1)
e=J.W(c,2)
d=J.W(c,3)}if(!b0){h=A.Q("Pattern matching error")
throw A.e(h)}b0=j
b0.cD(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.P()
if(typeof b2!=="number")return A.I(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.P()
if(typeof b4!=="number")return A.I(b4)
b0.cD(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.P()
if(typeof b1!=="number")return A.I(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.P()
if(typeof b7!=="number")return A.I(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.P()
if(typeof b9!=="number")return A.I(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.P()
if(typeof c1!=="number")return A.I(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.bZ(c5,J.br(B.z.gH(new Float32Array(A.J(A.tm(c7,b))))),new A.lh(c5,l),a0)===0)A.r(B.v)}}h=r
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
if(A.hr(c5,A.b([a1,a2,a9,h],t.u),new A.li(c5,l),a0)===0)A.r(B.v)
h=c8.h(0,"text")
h.toString
A.at(h)
a1=A.as("\\r\\n|\\n")
h=A.b4(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ag(["Contents",h,"T",A.at(a1),"CreationDate",m,"M",m],a2,a2)
J.qv(a,new A.lj(k))
if(!J.E(s,c3))if(A.py(c5,A.L(j),new A.lk(c5,l),a0)===0)A.r(B.v)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.l(l)],c4),t.n)}},
pV(a){var s,r,q=A.b([],t.u)
a.toString
s=J.u(t.j.a(a))
while(s.l()){r=s.gn()
r.toString
A.aj(r)
q.push(isFinite(r)?r:A.r(B.by))}return q},
t3(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,2)>0&&s.h(a,3)>0},
tm(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.w(b),r=0;r<s.gk(b);r+=2){q=a.bx(s.h(b,r),s.h(b,r+1))
B.a.E(o,A.b([q.a,q.b],p))}return o},
wy(a,b,c){var s=t.S,r=A.z(s,s)
s=new A.lU(a,b,a.a)
s.$1(new A.lS(c,r))
A.fG(a,b,!1)
s.$1(new A.lT(r,c))},
tp(a){var s=B.h.bp(a.iN().iM(),0,19),r=A.as("[-T:]")
return"D:"+A.b4(s,r,"")+"+00'00'"},
th(a){var s,r,q,p,o,n,m,l,k,j=A.as("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?").dz(a)
if(j==null)return null
s=new A.mB(j)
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
if(k)return A.uO(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.aa()
s=s.$2(10,0)
if(typeof s!=="number")return A.I(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.uP(r,q,p,o,n-(k*60+s)*l,m).a},
oF:function oF(a){this.a=a},
oE:function oE(a,b){this.a=a
this.b=b},
nj:function nj(a,b,c){this.a=a
this.b=b
this.c=c},
nk:function nk(a,b){this.a=a
this.b=b},
ni:function ni(a){this.a=a},
cB:function cB(a,b,c){this.a=a
this.b=b
this.c=c},
bA:function bA(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jQ:function jQ(a){this.a=a},
k1:function k1(a){this.a=a},
k0:function k0(a,b){this.a=a
this.b=b},
jW:function jW(a,b){this.a=a
this.b=b},
jV:function jV(a,b){this.a=a
this.b=b},
jT:function jT(a){this.a=a},
jS:function jS(a){this.a=a},
jU:function jU(a){this.a=a},
jR:function jR(a,b,c){this.a=a
this.b=b
this.c=c},
jY:function jY(a,b){this.a=a
this.b=b},
jZ:function jZ(a,b,c){this.a=a
this.b=b
this.c=c},
jX:function jX(a){this.a=a},
k_:function k_(a){this.a=a},
mC:function mC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lt:function lt(a,b,c){this.a=a
this.b=b
this.c=c},
lp:function lp(a,b){this.a=a
this.b=b},
lu:function lu(){},
mJ:function mJ(a,b){this.a=a
this.b=b},
mK:function mK(){},
mL:function mL(){},
le:function le(a){this.a=a},
lf:function lf(){},
lg:function lg(a,b,c){this.a=a
this.b=b
this.c=c},
lh:function lh(a,b){this.a=a
this.b=b},
li:function li(a,b){this.a=a
this.b=b},
lj:function lj(a){this.a=a},
lk:function lk(a,b){this.a=a
this.b=b},
lU:function lU(a,b,c){this.a=a
this.b=b
this.c=c},
lW:function lW(a,b){this.a=a
this.b=b},
lV:function lV(a,b){this.a=a
this.b=b},
lS:function lS(a,b){this.a=a
this.b=b},
lT:function lT(a,b){this.a=a
this.b=b},
mB:function mB(a){this.a=a},
yh(a){var s,r,q,p,o,n,m=new A.jo()
$.qg()
s=$.pA.$0()
m.a=s
m.b=null
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.gi9()<2e5))break
if(!a.cz(n))s.push(n);++n}return s},
wX(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.i6(a,"xref",s)))q=116===r&&A.i6(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.i6(a,"endobj",s))return!0}return!1},
wL(a){var s,r,q,p=new A.mc(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
mc:function mc(a){this.a=a},
xY(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.e(B.bK)
s=A.rA(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.H)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.W(s,q)
h=A.l(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.r(A.et("There is no page "+(h+1)+"."))
n=i
m=d&&J.E(q,0)
if(!m){h=n
h=A.i2(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.e(B.aD)}r=d?A.xu(s,c):A.pQ(s,c)
return r}finally{s.bh()}},
y6(a,b){var s,r,q,p,o,n,m,l=A.rA(a,A.b([b],t.gy))
try{s=J.W(l,0)
if(!A.tq(s))throw A.e(B.aD)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.bm()
if(!(n<m))break
J.b_(r,new A.dJ(0,q,0))
n=q
if(typeof n!=="number")return n.P()
q=n+1}r=A.pQ(l,r)
return r}finally{l.bh()}},
rA(a,b){return new A.kK(a,b,A.z(t.S,t.nP),A.b([],t.e1),A.z(t.k,t.R))},
rP(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.k,a2=A.z(a1,t.mV),a3=t.S,a4=A.z(a1,a3)
for(a1=J.u(a7);a1.l();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.v(q,a4.fj(new A.v(q,p),new A.lC(),new A.lD()))
n=a2.h(0,o)
if(n==null){n=A.z(a3,a3)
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
for(n=k.ga7(),n=n.gq(n);n.l();)a5.cL(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.wx(j,l.a.ga7()):B.aa
g=new A.lG(l,a5,j,a8,m)
f=A.a0(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.H)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.lJ()
a=new A.lK(new A.lF(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.ga7())
continue}a0=A.b([],a1)
b.$2(l.a.ga7(),new A.lE(j,a0,g))
a.$1(a0)}return m},
xS(a,b,c,d,e){var s=a.a,r=new A.n8(s)
r.$1$3(b,c,new A.n7(c,e,s,r,b,a,d),t.o)},
xU(a,b){return A.ad(A.dI(a.a),new A.nc(a,b),t.L)},
rQ(a){var s,r,q,p,o=a.ap()
for(s=0,r=0;r<2;++r){q=B.cl[r]
for(p=A.fI(o,q,0);p>=0;p=A.fI(o,q,p+1))++s}return s},
fD(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.jb(q,b,new A.md(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.ap(b))throw A.e(B.aE)
for(p=A.al(b,0,n),o=J.u(p.a),n=p.b,p=new A.P(o,n,A.f(p).i("P<1>"));p.l();){s=p.c
s=s>=0?new A.v(n+s,o.gn()):A.r(A.T())
A.xz(a,s.b,c,l+s.a)}},
xz(a,b,c,d){return c.Y(d,new A.mN(c,a,b),t.o)},
wx(a,b){var s,r,q,p=A.a0(t.S)
for(s=b.gq(b),r=t.P;s.l();){q=s.gn()
a.Y(q,new A.lP(a,p,q),r)}return p},
rW(a,b,c,d){return a.Y(b,new A.m5(a,c,d),t.o)},
xu(a,b){return A.ad(A.aq(a.a,B.a.gW(a.b)),new A.mG(a,b),t.p)},
te(a,b){var s,r,q,p,o,n,m=a.a,l=A.xh(b),k=A.qT(b,A.V(b).c).bj(l),j=A.q(k,A.f(k).c)
B.a.bo(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.H)(j),++q){p=j[q]
o=B.a.bH(b,p)
B.a.iF(b,o)
n=p===0?0:B.a.bH(b,p-1)+1
B.a.dB(b,n,p)
if(o===n)continue
if(A.bZ(m,J.br(B.a0.gH(new Int32Array(A.J(A.b([o],s))))),new A.mA(m,a,n),r)===0)throw A.e(B.bo)}return A.qT(j,A.V(j).c)},
xh(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.eH(j,-1,!1,i)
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
pQ(a,b){return A.ad(A.dI(a.a),new A.lZ(a,b),t.p)},
dJ:function dJ(a,b,c){this.a=a
this.b=b
this.c=c},
kK:function kK(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kL:function kL(a){this.a=a},
lC:function lC(){},
lD:function lD(){},
lF:function lF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lL:function lL(a){this.a=a},
lG:function lG(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lH:function lH(a,b){this.a=a
this.b=b},
lI:function lI(a){this.a=a},
lJ:function lJ(){},
lK:function lK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lE:function lE(a,b,c){this.a=a
this.b=b
this.c=c},
lB:function lB(a){this.a=a},
n8:function n8(a){this.a=a},
n9:function n9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n7:function n7(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
n4:function n4(a){this.a=a},
n5:function n5(a,b,c){this.a=a
this.b=b
this.c=c},
n3:function n3(){},
n6:function n6(a,b,c){this.a=a
this.b=b
this.c=c},
nc:function nc(a,b){this.a=a
this.b=b},
nb:function nb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
md:function md(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mN:function mN(a,b,c){this.a=a
this.b=b
this.c=c},
mM:function mM(a){this.a=a},
lP:function lP(a,b,c){this.a=a
this.b=b
this.c=c},
m5:function m5(a,b,c){this.a=a
this.b=b
this.c=c},
m4:function m4(a,b,c){this.a=a
this.b=b
this.c=c},
mG:function mG(a,b){this.a=a
this.b=b},
mE:function mE(){},
mF:function mF(a){this.a=a},
mD:function mD(){},
mA:function mA(a,b,c){this.a=a
this.b=b
this.c=c},
lZ:function lZ(a,b){this.a=a
this.b=b},
vu(a,b){var s,r=A.b([],t.cY)
for(s=J.u(b);s.l();)r.push(A.pz(s.gn()))
r=J.ig(a,new A.jl(r),t.fb)
r=A.q(r,r.$ti.i("a3.E"))
return r},
pR(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bm()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.l(i)],l),k)
if(J.E(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.l(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.l(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.cE(g)
if(o===0)A.r(B.U)}r=new A.fz(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.l.u(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.l(s)],l),h)}}q=i
if(typeof q!=="number")return q.P()
i=q+1}},
q_(a,b,c){return a.Y(b,new A.na(a,c),t.o)},
yG(a,b){return A.ad(A.aq(a,b),new A.oK(a),t.fS)},
yf(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.z(t.S,t.W)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.H)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.a.af(o,new A.nH())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.e(B.bG)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.a.p(o,p)}s=new A.nK(a,b,a0,c)
r=new A.nN(c)
o=new A.nQ(s,r,c,a1)
n=new A.nO(a,b,r)
d.a=null
l=o.$1$onTop(B.aa)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("a_<1>")
j=new A.nM(d,n.$2(k,new A.a_(c,m)),c)
i=m.i("a2<d.E>")
h=A.q(new A.a2(new A.a_(c,m),m.i("p(d.E)").a(j),i),i.i("d.E"))
if(h.length===0)return k
d.a.E(0,s.$1$1(new A.nI(r,h),t.e5))
s=A.V(h)
r=s.i("a2<1>")
g=A.aT(new A.a2(h,s.i("p(1)").a(j),r),r.i("d.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.qv(n.$2(e,g),new A.nJ(d,c))
return e},
vH(a,b,c){var s=new A.aF(A.b([],t.t))
s.fG(a,b,c)
return s},
w5(a,b,c){var s,r=A.z(t.C,t.S)
try{b.a5(0,new A.la(r,a,c))}finally{s=r
new A.aB(s,A.f(s).i("aB<2>")).a5(0,a.a.gi1())}},
wm(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.e(B.bE)
s=t.N
r=A.z(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.H)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.a0(t.I)
for(n=new A.U(r,r.r,r.e,r.$ti.i("U<1>"));n.l();)q.p(0,A.eW(B.a.gW(n.d.split(":")),null))
m=A.z(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.C(0,j))continue
A.q_(a,j,new A.lo(a,j,r,k,m))}}if(r.a!==0)throw A.e(B.bD)
if(m.a!==0)throw A.e(m.gau().gW(0).eW(A.v5(m.ga7(),!0,s)))},
w7(a,b,c,d,e){var s=A.wt(a,b,c,d)
if(s.gc3(s))if(e)A.tu(a,b,a,b,s)
else A.tB(a,b,s)
a.Y(b,new A.ld(a,c,e,d),t.P)},
wt(a,b,c,d){return a.Y(b,new A.lN(a,c,d),t.nO)},
rJ(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
if(a8){if(0>=a7)return A.a(b2,0)
a3=b2[0]
if(1>=a7)return A.a(b2,1)
a4=b2[1]
if(2>=a7)return A.a(b2,2)
a5=b2[2]
if(3>=a7)return A.a(b2,3)
a6=b2[3]}if(!a8)throw A.e(A.Q(a2))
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
if(J.E(q,0))break A
try{p=a9.j("FPDFAnnot_GetSubtype",A.b([A.l(q)],a7),a8)
if(J.E(p,20)!==b3||J.E(p,2)||J.E(p,16))break A
if((a9.j("FPDFAnnot_GetFlags",A.b([A.l(q)],a7),a8)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.q0(a9,q,b1)
d=J.ap(k)===4
if(d){o=J.W(k,0)
n=J.W(k,1)
m=J.W(k,2)
l=J.W(k,3)}if(!d){d=A.Q(a2)
throw A.e(d)}d=a3
c=o
c=Math.max(A.aZ(d),A.aZ(c))
d=a4
b=n
j=A.b([c,Math.max(A.aZ(d),A.aZ(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.P()
if(typeof d!=="number")return A.I(d)
c=o
a=m
if(typeof c!=="number")return c.P()
if(typeof a!=="number")return A.I(a)
a=Math.min(b+d,c+a)
c=J.W(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.P()
if(typeof b!=="number")return A.I(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.P()
if(typeof a1!=="number")return A.I(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.W(j,1)],f)
if(J.W(i,0)>0&&J.W(i,1)>0){d=r
c=A.q(j,e)
h=c
J.ur(h,i)
J.b_(s,new A.v(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.l(q)],a7),g)}}d=r
if(typeof d!=="number")return d.P()
r=d+1}return s},
pY(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.w(b),h=i.gk(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.e(A.Q("Pattern matching error"))
r=600/a.gbF()
q=600/a.gbv()
p=new A.mP()
if(typeof s!=="number")return s.aa()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.I(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.aa()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.I(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.hD)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.v((h+o)*4,(h+n)*4))}return i},
x6(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
ew:function ew(a,b,c){this.a=a
this.b=b
this.c=c},
bJ:function bJ(a,b,c){this.a=a
this.b=b
this.c=c},
jl:function jl(a){this.a=a},
jm:function jm(a,b){this.a=a
this.b=b},
jn:function jn(a,b){this.a=a
this.b=b},
fz:function fz(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
l3:function l3(a){this.a=a},
l5:function l5(a){this.a=a},
l4:function l4(a,b){this.a=a
this.b=b},
l6:function l6(a){this.a=a},
l2:function l2(a){this.a=a},
kY:function kY(a){this.a=a},
l_:function l_(a){this.a=a},
kZ:function kZ(a,b){this.a=a
this.b=b},
l0:function l0(a){this.a=a},
l1:function l1(a){this.a=a},
kX:function kX(){},
kS:function kS(a){this.a=a},
kT:function kT(a){this.a=a},
kV:function kV(a){this.a=a},
kW:function kW(a){this.a=a},
kU:function kU(a,b){this.a=a
this.b=b},
na:function na(a,b){this.a=a
this.b=b},
oK:function oK(a){this.a=a},
oI:function oI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oH:function oH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oJ:function oJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oG:function oG(a,b){this.a=a
this.b=b},
nH:function nH(){},
nK:function nK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nL:function nL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nN:function nN(a){this.a=a},
nQ:function nQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nS:function nS(a,b,c){this.a=a
this.b=b
this.c=c},
nT:function nT(a){this.a=a},
nR:function nR(){},
nO:function nO(a,b,c){this.a=a
this.b=b
this.c=c},
nP:function nP(a,b){this.a=a
this.b=b},
nM:function nM(a,b,c){this.a=a
this.b=b
this.c=c},
nI:function nI(a,b){this.a=a
this.b=b},
nJ:function nJ(a,b){this.a=a
this.b=b},
aF:function aF(a){this.a=a
this.b=$},
kv:function kv(a){this.a=a},
kw:function kw(a,b,c){this.a=a
this.b=b
this.c=c},
la:function la(a,b,c){this.a=a
this.b=b
this.c=c},
lo:function lo(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ln:function ln(a,b,c){this.a=a
this.b=b
this.c=c},
ld:function ld(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lN:function lN(a,b,c){this.a=a
this.b=b
this.c=c},
lM:function lM(a,b){this.a=a
this.b=b},
mP:function mP(){},
u_(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.fI(b2,"/Type/OCG",0)<0)return b2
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
l=A.my(s,m.h(0,b1))
k=A.t8(s)
j=k.$ti
i=j.i("a2<d.E>")
h=A.q(new A.a2(k,j.i("p(d.E)").a(new A.p4(l)),i),i.i("d.E"))
if(h.length===0)return b2
k=t.N
g=A.a0(k)
f=A.a0(k)
for(j=b4.a,j=new A.aJ(j,j.r,j.e,b4.$ti.i("aJ<1>"));j.l();){e=A.bf(j.d.bz(!0))
i=e.d
i===$&&A.h()
i=i.h(0,"Root")
if(i instanceof A.t){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a1(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9}i=(q.b(i)?i:B.x).h(0,b0)
if(i instanceof A.t){i=i.a
d=e.b
if(d.u(i)){i=d.h(0,i)
i.toString
i=new A.a1(e.a,i)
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
i=new A.a1(e.a,i)
i.t()
i.t()
i.t()
i=i.T()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.x
a=A.my(e,b.h(0,"ON"))
a0=A.my(e,b.h(0,"OFF"))
for(i=A.t8(e),d=J.u(i.a),i=new A.bz(d,i.b,i.$ti.i("bz<1>")),a1=e.b,a2=e.a;i.l();){a3=d.gn()
if(!a0.C(0,a3))a4=!J.E(b.h(0,"BaseState"),"/OFF")||a.C(0,a3)
else a4=!1
a5=a4?g:f
if(a1.u(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a1(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.T()}else a3=a9
a5.p(0,A.dq(a3))}}j=t.S
i=new A.p6(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.bf(b3.bz(!0)):s)
d=t.X
a6=A.z(j,d)
a1=new A.p3(a6)
a2=new A.p7(s)
a3=m.h(0,"D")
b=a3 instanceof A.t?s.h(0,a3.a):a3
b=q.b(b)?b:B.x
q=m.h(0,"D")
a3=A.bX(b,k,d)
a5=A.V(h)
a7=a5.i("p(1)")
a5=a5.i("a2<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.a2(h,a7.a(new A.p5(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.a2(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.bX(o,k,d)
d=A.bX(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.bQ(A.z(j,t._))
j.eM(0,s,a6)
return j.aM(r)},
t8(a){var s=a.b,r=A.f(s).i("a_<1>")
return new A.a2(new A.a_(s,r),r.i("p(d.E)").a(new A.ml(a)),r.i("a2<d.E>"))},
my(a,b){var s,r,q=A.a0(t.S),p=b instanceof A.t?a.h(0,b.a):b
if(t.j.b(p))for(s=J.u(p);s.l();){r=s.gn()
if(r instanceof A.t)q.p(0,r.a)}return q},
p4:function p4(a){this.a=a},
p6:function p6(a,b,c){this.a=a
this.b=b
this.c=c},
p3:function p3(a){this.a=a},
p7:function p7(a){this.a=a},
p5:function p5(a){this.a=a},
ml:function ml(a){this.a=a},
bi(a,b,c,d,e,f){return new A.K(a,f,c,e,d,b)},
et(a){return new A.K(B.u,null,null,null,B.f,a)},
bv(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.bl(t.p.a(s),A.fC(a.h(0,"password")))},
dI(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.e(B.bM)
return new A.S(a,s,0,null)},
aq(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.e(B.bn)
s=a.cj(k)
B.e.bn(a.aj(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.dL(a,r,new A.j2(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.cP:B.cZ
break
case 5:k=B.b_
break
default:k=B.dj
break}throw A.e(A.bi(k,m,m,B.f,m,m))}return new A.S(a,o,s,r)},
wN(a){var s,r,q,p,o,n,m
for(s=A.fI(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.fI(a,"/XFA",p)){p=s+4
if(p<r){o=new A.au(" [<")
if(!(p<r))return A.a(a,p)
o=!o.C(o,a[p])}else o=!0
if(o)continue
n=A.xd(a," obj",s)
m=n<0?-1:A.fI(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.i(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
fI(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.i6(a,b,r))return r
return-1},
xd(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.i6(a,b,s))return s
return-1},
i6(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
ad(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.bh()}},
b3(a,b){return A.am(a,16,new A.oL(a,b),t.R)},
i2(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
tq(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
xp(a,b){var s
try{A.aq(a,new A.bl(b.a,null)).bh()
return!1}catch(s){if(A.aH(s) instanceof A.K)return!0
else throw s}},
yt(a,b){return A.ad(A.aq(a,b),new A.oe(a,b),t.G)},
K:function K(a,b,c,d,e,f){var _=this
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
j2:function j2(a,b,c){this.a=a
this.b=b
this.c=c},
j4:function j4(a,b){this.a=a
this.b=b},
j3:function j3(a){this.a=a},
oL:function oL(a,b){this.a=a
this.b=b},
oe:function oe(a,b){this.a=a
this.b=b},
of:function of(a,b){this.a=a
this.b=b},
pz(a){var s,r,q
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
tG(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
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
try{A.am(j,s,new A.oc(k,j,s,r),t.P)
A.hr(j,d,new A.od(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.l(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.l(r)],m),t.n)}},
tP(a,b){return A.ad(A.dI(a.a),new A.ow(a,b),t.S)},
mw(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.hr(a,c,new A.mx(a,r),s)
return r},
tF(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.E(a6,0))throw A.e(B.T)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.ap(m)===6
if(h){s=J.W(m,0)
r=J.W(m,1)
q=J.W(m,2)
p=J.W(m,3)
o=J.W(m,4)
n=J.W(m,5)}if(!h){a5=A.Q("Pattern matching error")
throw A.e(a5)}h=o
g=o
f=s
if(typeof g!=="number")return g.P()
if(typeof f!=="number")return A.I(f)
e=o
d=q
if(typeof e!=="number")return e.P()
if(typeof d!=="number")return A.I(d)
c=o
b=s
if(typeof c!=="number")return c.P()
if(typeof b!=="number")return A.I(b)
a=q
if(typeof a!=="number")return A.I(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.a.bo(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.P()
if(typeof c!=="number")return A.I(c)
d=n
e=p
if(typeof d!=="number")return d.P()
if(typeof e!=="number")return A.I(e)
f=n
g=r
if(typeof f!=="number")return f.P()
if(typeof g!=="number")return A.I(g)
h=p
if(typeof h!=="number")return A.I(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.a.bo(a2)
k=a2
j=!J.E(A.hr(a3,A.b([J.du(l),J.pl(k),J.pl(l),J.du(k)],a0),new A.ob(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.l(a6),196],a4),a5)!==0
if(!j)throw A.e(B.T)
i=A.mw(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.l(a6),A.l(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.l(i)],a4),t.n)
throw A.e(B.T)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.l(a6)],a4),t.n)}},
i7(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.E(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.l(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.l(q)],s),t.n)}},
q0(a,b,c){var s,r=null,q=A.am(a,16,new A.ng(a,b),t.H),p=J.w(q),o=p.gk(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.e(A.Q("Pattern matching error"))
return c.bE(s,l,m,n)},
o6(a,b){var s=t.S
return A.cQ(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).a_(0,new A.o7(a,b))},
pX(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
t1(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.l();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
tB(a,b,c){var s=a.a
if(!a.Y(b,new A.o0(s),t.y))return
A.ad(A.dI(s),new A.o1(s,b,a,c),t.P)},
tu(a,b,c,d,e){var s=c.a
c.Y(d,new A.no(e,s,a.Y(b,new A.np(s,a,e),t.iU),c),t.P)},
tx(a,b){a.Y(b,new A.nE(a.a),t.P)},
tX(a,b){var s=a.length
return s===b.length&&A.cQ(s,t.S).af(0,new A.oU(a,b))},
q3(a,b,c,d,e){var s=b*c*4
return A.am(a,s,new A.nw(e,a,s,b,c,d),t.C)},
qb(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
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
tH(a,b){return A.cQ(1e4,t.S).af(0,new A.oh(a,b))},
fG(a,b,c){return a.Y(b,new A.ny(a,0,c),t.p)},
q4(a,b,c,d){return A.tw(a,new A.nx(a,b,B.b.a9(-c,4),d))},
tw(a,b){var s=a.a
return A.am(s,144e4,new A.nz(s,b),t.p)},
aV:function aV(a,b,c){this.a=a
this.b=b
this.c=c},
jc:function jc(a){this.a=a},
oc:function oc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
od:function od(a,b){this.a=a
this.b=b},
ow:function ow(a,b){this.a=a
this.b=b},
ov:function ov(a,b,c){this.a=a
this.b=b
this.c=c},
mx:function mx(a,b){this.a=a
this.b=b},
ob:function ob(a,b){this.a=a
this.b=b},
ng:function ng(a,b){this.a=a
this.b=b},
o7:function o7(a,b){this.a=a
this.b=b},
o0:function o0(a){this.a=a},
o1:function o1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nX:function nX(a,b,c){this.a=a
this.b=b
this.c=c},
nY:function nY(a,b){this.a=a
this.b=b},
nW:function nW(a,b,c){this.a=a
this.b=b
this.c=c},
nZ:function nZ(a){this.a=a},
o_:function o_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nU:function nU(a,b){this.a=a
this.b=b},
nV:function nV(a,b){this.a=a
this.b=b},
np:function np(a,b,c){this.a=a
this.b=b
this.c=c},
nq:function nq(a){this.a=a},
nn:function nn(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
no:function no(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nm:function nm(a,b){this.a=a
this.b=b},
nE:function nE(a){this.a=a},
oU:function oU(a,b){this.a=a
this.b=b},
nw:function nw(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
oh:function oh(a,b){this.a=a
this.b=b},
ny:function ny(a,b,c){this.a=a
this.b=b
this.c=c},
nx:function nx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nz:function nz(a,b){this.a=a
this.b=b},
y8(a,b,c){return A.ad(A.aq(a,b),new A.nt(c,a),t.p)},
nt:function nt(a,b){this.a=a
this.b=b},
ns:function ns(a,b,c){this.a=a
this.b=b
this.c=c},
nr:function nr(a,b,c){this.a=a
this.b=b
this.c=c},
ve(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
a.toString
s=t.j
s.a(a)
r=J.w(a)
q=r.gk(a)===3
p=d
o=d
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=d
if(!q)throw A.e(A.Q("Pattern matching error"))
n.toString
r=B.c.v(A.aj(n))
q=A.a0(t.S)
p.toString
m=J.u(s.a(p))
while(m.l()){l=m.gn()
l.toString
q.p(0,B.c.v(A.aj(l)))}m=A.b([],t.nQ)
o.toString
k=J.u(s.a(o))
j=t.u
while(k.l()){i=k.gn()
h=A.b([],j)
i.toString
s.a(i)
g=J.w(i)
f=g.h(i,0)
f.toString
f=J.u(s.a(f))
while(f.l()){e=f.gn()
e.toString
h.push(A.aj(e))}f=A.pz(g.h(i,1))
m.push(new A.fn(g.h(i,2)==null?d:A.vy(g.h(i,2)),f,h))}return new A.eU(r,q,m)},
yd(a,b,c){return A.ad(A.aq(a,b),new A.nG(c,a,b),t.p)},
dp(a){return new A.K(B.aZ,null,null,null,B.f,a)},
tg(a,b){var s,r,q
try{r=A.px(a,b)
return r}catch(q){r=A.aH(q)
if(r instanceof A.aa){s=r
throw A.e(A.dp(s.a))}else throw q}},
wn(c8,c9,d0,d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0="Properties",c1="Font",c2="FPDF_GetSecurityHandlerRevision",c3="Resources",c4=c8.a,c5=A.tg(d0,d2),c6=A.i8(c4,c9),c7=d3.b
if(c7.a!==0&&!A.tI(c4,c5,c6))throw A.e(A.dp("The page is drawn in another way than its instructions say."))
if(c7.a_(0,new A.lq(c6)))throw A.e(B.aF)
s=A.xT(c4,d0,c5,c6,c7)
r=d1.h(0,d2)
r.toString
q=t.G
q.a(r)
p=t.N
o=t.X
n=A.bX(r,p,o)
if(c7.a!==0){n.ag(0,"Thumb")
n.ag(0,"PieceInfo")}m=A.z(p,o)
l=c5.c
k=l.h(0,"XObject")
if(k instanceof A.t)k=d0.h(0,k.a)
if(q.b(k))m.E(0,k)
j=A.z(p,o)
i=l.h(0,c0)
if(i instanceof A.t)i=d0.h(0,i.a)
if(q.b(i))j.E(0,i)
h=A.z(p,o)
g=l.h(0,c1)
if(g instanceof A.t)g=d0.h(0,g.a)
if(q.b(g))h.E(0,g)
f=A.xo(d0,c5,c7)
e=A.tO(c5,c7).bj(f)
q=d4.c
q.d.m(0,d2,e)
d=!A.tE(d0,l)
l=A.a0(p)
for(c=A.aP(c7,c7.r,A.f(c7).c),b=c5.b,a=c.$ti.c;c.l();){a0=c.d
if(a0==null)a0=a.a(a0)
if(a0>>>0!==a0||a0>=b.length)return A.a(b,a0)
a1=b[a0].x
if(a1!=null){a0=d&&!e.C(0,a1)
a2=a1}else{a2=b9
a0=!1}if(a0)l.p(0,a2)}for(c=A.aP(l,l.r,l.$ti.c),b=c.$ti.c,a=q.b;c.l();){a0=c.d
a3=m.ag(0,a0==null?b.a(a0):a0)
if(a3 instanceof A.t)a.p(0,a3.a)}for(c=A.aP(f,f.r,A.f(f).c),b=c.$ti.c,a=q.c;c.l();){a0=c.d
a4=j.ag(0,a0==null?b.a(a0):a0)
if(a4 instanceof A.t)a.p(0,a4.a)}a5=A.xr(c5,c7)
a5.a5(0,h.giE(h))
q.a.m(0,d2,A.xm(d0,c5,c7))
a6=new A.dc($.dt())
c7=d3.c
if(c7.length===0)a6.p(0,s)
else{a7={}
a8=A.b3(c4,c9)
a6.p(0,B.n.a8(c5.d))
a6.p(0,s)
a6.p(0,B.n.a8(c5.e))
a7.a=0
for(q=c7.length,a9=0;a9<c7.length;c7.length===q||(0,A.H)(c7),++a9){c=c7[a9]
b0=c.c
b1=c.a
do a2="New"+a7.a++
while(m.u(a2))
m.m(0,a2,A.w6(d4,c.b))
c=J.w(b0)
b=c.gk(b0)===4
b2=b9
b3=b9
b4=b9
if(b){b5=c.h(b0,0)
b2=c.h(b0,1)
b3=c.h(b0,2)
b4=c.h(b0,3)}else b5=b9
if(!b)throw A.e(A.Q("Pattern matching error"))
c=a8.bl(b5,b2,b3,b4)
b=A.V(c)
a=b.i("n(1)").a(new A.lr())
b6=b1==null||b1.y.length===0?b9:A.yX(b1,b0,a8,new A.ls(a7,h,d4))
a0=b6==null
b7=a0?b9:b6.b
if(b7==null)b7=""
b=new A.a9(c,a,b.i("a9<1,n>")).am(0," ")
c=a0?b9:b6.a
if(c==null)c=""
a6.p(0,B.n.a8(b7+"q "+b+" cm /"+a2+" Do Q\n"+c))}}n.m(0,"Contents",d4.aQ(0,A.z(p,o),a6.b8()))
if(c7.length!==0||l.a!==0||f.a!==0||a5.a!==0){b8=A.tK(d1,r)
c7=c8.b
q=t.a
l=t.S
if(c4.j(c2,A.b([c7],q),l)>=0&&!r.u(c3)||r.h(0,c3) instanceof A.t)if(c4.j(c2,A.b([c7],q),l)>=0&&A.t2(b8))throw A.e(A.dp("Its lists hold locked text."))
c7=A.bX(b8,p,o)
c7.m(0,"XObject",m)
if(h.a!==0||b8.u(c1))c7.m(0,c1,h)
if(f.a!==0)c7.m(0,c0,j)
n.m(0,c3,c7)}d4.b.m(0,d2,n)},
t2(a){var s
A:{if(t.f.b(a)){s=a.gau()
s=s.a_(s,A.tQ())
break A}if(t.j.b(a)){s=J.pi(a,A.tQ())
break A}if(typeof a=="string"){s=B.h.dS(a,"(")||B.h.dS(a,"<")
break A}s=!1
break A}return s},
xr(a,b){var s,r,q,p,o,n,m,l,k,j=A.a0(t.S)
for(s=A.pc(a),r=s.length,q=0;q<s.length;s.length===r||(0,A.H)(s),++q){p=s[q].a[1]
if(b.f2(p))j.E(0,p)}s=t.N
o=A.a0(s)
n=A.a0(s)
for(s=A.al(a.b,0,t.e),r=J.u(s.a),m=s.b,s=new A.P(r,m,A.f(s).i("P<1>"));s.l();){l=s.c
l=l>=0?new A.v(m+l,r.gn()):A.r(A.T())
k=l.b.y
if(k!=null)(j.C(0,l.a)?o:n).p(0,k)}return o.bj(n)},
ta(a,b){var s,r,q,p,o=A.a0(t.S)
for(s=A.aP(b,b.r,A.f(b).c),r=a.b,q=s.$ti.c;s.l();){p=s.d
if(p==null)p=q.a(p)
if(p>>>0!==p||p>=r.length)return A.a(r,p)
o.E(0,r[p].w)}s=o.$ti
r=s.i("bN<1,b9>")
return new A.a2(new A.bN(o,s.i("b9(1)").a(new A.mt(a)),r),r.i("p(d.E)").a(new A.mu()),r.i("a2<d.E>"))},
xm(a,b,c){var s,r,q,p,o,n,m,l,k=t.N,j=A.a0(k)
for(s=A.ta(b,c),r=J.u(s.a),s=new A.bz(r,s.b,s.$ti.i("bz<1>")),q=b.a.a;s.l();){p=r.gn().b
if(B.a.gR(p).a===B.H){o=A.rV(a,b,B.a.gR(p)).h(0,"MCID")
if(typeof o=="string")j.p(0,o)
else j.E(0,A.a0(k))}else for(n=0;m=n+1,m<B.a.gR(p).d.length;n+=2){l=B.a.gR(p).d
if(!(n<l.length))return A.a(l,n)
l=l[n]
if(B.j.a6(A.Y(q,l.b,l.c))==="/MCID"){l=B.a.gR(p).d
if(!(m<l.length))return A.a(l,m)
m=l[m]
j.p(0,B.j.a6(A.Y(q,m.b,m.c)))}}}return j},
xo(a,b,c){var s,r,q,p,o,n,m,l=A.aT(A.ta(b,c),t.a7),k=new A.mv(b),j=t.N,i=A.a0(j)
for(s=b.a.gb7(),r=s.length,q=0;q<s.length;s.length===r||(0,A.H)(s),++q){p=s[q]
if(!l.C(0,p)){o=k.$1(p)
if(o!=null)i.p(0,o)}}j=A.a0(j)
for(l=A.aP(l,l.r,A.f(l).c),s=l.$ti.c;l.l();){r=l.d
if(r==null)r=s.a(r)
if(A.to(a,b,r)!=null){n=k.$1(r)
if(n!=null){r=!i.C(0,n)
m=n}else{m=null
r=!1}if(r)j.p(0,m)}}return j},
rV(a,b,c){var s,r,q,p=b.c.h(0,"Properties")
if(p instanceof A.t)p=a.h(0,p.a)
s=t.f
if(s.b(p)){r=p.h(0,B.h.av(B.j.a6(A.Y(b.a.a,c.b,c.c)),1))
q=r instanceof A.t?a.h(0,r.a):r}else q=null
return s.b(q)?q:B.co},
w6(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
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
m[k]=s[i]}p=new A.lc(e)
f=B.e.a_(m,new A.lb())?a.aQ(0,p.$1("/DeviceGray"),m):null
p=A.bX(p.$1("/DeviceRGB"),t.N,t.X)
if(f!=null)p.m(0,"SMask",f)
return a.aQ(0,p,n)},
xT(a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a8.a,a1=a8.b,a2=A.b([],t.hR),a3=t.S,a4=A.a0(a3),a5=A.a0(a3)
for(a3=A.pc(a8),s=a3.length,r=0;r<a3.length;a3.length===s||(0,A.H)(a3),++r){q=a3[r].a
p=q[1]
o=q[3]
n=q[0]
if(!b0.f2(p))continue
a5.E(0,p)
B.a.p(a2,new A.cd(n,o," "))}for(a3=b0.bj(a5),a3=A.aP(a3,a3.r,A.f(a3).c),s=t.s,q=a3.$ti.c,m=a0.a;a3.l();){l=a3.d
if(l==null)l=q.a(l)
if(l>>>0!==l||l>=a1.length)return A.a(a1,l)
k=a1[l]
j=k.a
i=j.a
h=j.b
a4.E(0,k.w)
g=A.b([],s)
if(i==="'")g.push("T*")
if(i==='"'&&h.length>=3){f=h.length
e=f-3
if(!(e>=0))return A.a(h,e)
e=h[e]
e=B.j.a6(A.Y(m,e.b,e.c))
f=h.length
d=f-2
if(!(d>=0))return A.a(h,d)
d=h[d]
g.push(e+" Tw "+B.j.a6(A.Y(m,d.b,d.c))+" Tc T*")}if(k.b&&k.f)g.push(A.xR(a6,a9,a1,l))
B.a.p(a2,new A.cd(j.d,j.c," "+B.a.am(g," ")+" "))}for(a3=A.aP(a4,a4.r,a4.$ti.c),s=a3.$ti.c;a3.l();){q=a3.d
if(q==null)q=s.a(q)
l=a0.gb7()
if(q>>>0!==q||q>=l.length)return A.a(l,q)
c=A.to(a7,a8,l[q])
if(c!=null)B.a.p(a2,c)}B.a.ak(a2,new A.ne())
b=new A.dc($.dt())
for(a3=a2.length,a=0,r=0;r<a2.length;a2.length===a3||(0,A.H)(a2),++r,a=n){s=a2[r]
n=s.a
b.p(0,A.Y(m,a,s.b))
b.p(0,B.n.a8(s.c))}b.p(0,A.Y(m,a,null))
return b.b8()},
xR(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.e(B.bw)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.ot(a,b[a0])
d=J.w(r)
s=d.gk(r)===6
q=g
p=g
o=g
if(s){n=d.h(r,0)
q=d.h(r,1)
p=d.h(r,4)
o=d.h(r,5)}else n=g
if(!s)throw A.e(A.Q(f))
if(!(e>=0&&e<b.length))return A.a(b,e)
m=A.ot(a,b[e])
d=J.w(m)
s=d.gk(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.e(A.Q(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.q5(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.q5(a,b[e])
if(typeof n!=="number")return n.aa()
if(typeof q!=="number")return q.aa()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.e(A.dp("The text has no size."))
if(typeof l!=="number")return l.ba()
if(typeof p!=="number")return A.I(p)
if(typeof k!=="number")return k.ba()
if(typeof o!=="number")return A.I(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.an(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
to(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(c.a!=="BDC"||c.b.length<2)return null
s=b.a
r=B.a.gR(c.b)
if(A.yx(s,c))return new A.cd(r.c,r.b,"<<>>")
if(r.a===B.H){q=A.rV(a,b,r)
if(!B.b5.a_(0,new A.nd(q)))return null
p=q.h(0,"MCID")
o=typeof p=="string"?"<</MCID "+p+">>":"<<>>"
return new A.cd(r.c,r.b,o)}o=A.b([],t.s)
for(n=r.d,m=s.a,l=0;k=l+1,j=n.length,k<j;l+=2){if(!(l<j))return A.a(n,l)
j=n[l]
if(!B.b5.C(0,B.j.a6(A.Y(m,j.b,j.c)))){if(!(l<n.length))return A.a(n,l)
j=n[l]
j=B.j.a6(A.Y(m,j.b,j.c))
if(!(k<n.length))return A.a(n,k)
k=n[k]
o.push(j+" "+B.j.a6(A.Y(m,k.b,k.c)))}}if(o.length===(j/2|0))return null
return new A.cd(r.c,r.b,"<<"+B.a.am(o," ")+">>")},
xq(a,b){var s,r,q,p,o=a.b,n=new A.a_(o,A.f(o).i("a_<1>")).ab(0,B.ac)+1
o=A.b([],t.gY)
for(s=A.al(b,0,t.du),r=J.u(s.a),q=s.b,s=new A.P(r,q,A.f(s).i("P<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.T())
o.push(new A.dV(p.b.a,"/FlateDecode",n+p.a))}return o},
xg(a,b,c,d){return A.ad(A.aq(a,b),new A.mq(a,d,c),t.jZ)},
w9(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.j.a6(m)},
xW(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.z(a0,a0)
for(s=t.jT,r=A.al(a4,0,s),q=J.u(r.a),p=r.b,r=new A.P(q,p,A.f(r).i("P<1>"));r.l();){o=r.c
o=o>=0?new A.v(p+o,q.gn()):A.r(A.T())
a1.m(0,-o.a-1,o.b.c)}r=t.X
q=A.z(a0,r)
for(p=a3.b,p=new A.aA(p,A.f(p).i("aA<1,2>")).gq(0);p.l();){o=p.d
q.m(0,o.a,A.i9(o.b,a1))}p=t.G
o=A.z(a0,p)
for(s=A.al(a4,0,s),n=J.u(s.a),m=s.b,s=new A.P(n,m,A.f(s).i("P<1>")),l=a3.a,k=t.N;s.l();){j=s.c
j=j>=0?new A.v(m+j,n.gn()):A.r(A.T())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.i9(l[i].b,a1)
j.toString
p.a(j)
g=A.eG(k,r)
g.E(0,j)
g.m(0,"Filter",h.b)
g.m(0,"Length",""+h.a.length)
o.m(0,h.c,g)}a1=A.z(a0,t._)
f=new A.bQ(a1)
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
m=new A.a1(n,m)
m.t()
m.t()
m.t()
m=m.T()}else m=null
d.push(m)}}for(s=new A.U(p,p.r,p.e,A.f(p).i("U<1>")),r=a2.c,m=t.h;s.l();){l=s.d
if(!e.C(0,l))continue
if(q.u(l))f.aQ(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.m(0,l,A.b([A.Y(n,k,j)],m))}}for(a1=J.u(a4);a1.l();){s=a1.gn()
b=s.c
a=s.a
if(e.C(0,b))f.bg(0,b,o.h(0,b),a)}return f.aM(a0)},
wC(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.S,a0=A.a0(a)
for(s=A.al(A.i8(a1,a2),0,a),r=J.u(s.a),q=s.b,s=new A.P(r,q,A.f(s).i("P<1>")),p=a3.b;s.l();){o=s.c
o=o>=0?new A.v(q+o,r.gn()):A.r(A.T())
if(p.C(0,o.a))a0.p(0,o.b)}n=A.b3(a1,a2).giB()
s=t.cR
r=A.b([],s)
for(q=t.a,m=0;m<a1.j("FPDFPage_CountObjects",A.b([a2],q),a);++m){l=a1.j("FPDFPage_GetObject",A.b([a2,m],q),a)
p=a0.C(0,l)
if(!p){p=a1.j("FPDFPageObj_GetType",A.b([l],q),a)
r.push(new A.cC(A.e0(a1,l),p))}}for(a=a3.c,a0=a.length,q=t.u,k=0;k<a.length;a.length===a0||(0,A.H)(a),++k){p=a[k]
j=p.c
i=p.a
p=A.b([],s)
o=J.w(j)
h=n.$4(o.h(j,0),o.h(j,1),o.h(j,2),o.h(j,3))
o=J.w(h)
if(o.gk(h)===6){g=o.h(h,0)
f=o.h(h,1)
e=o.h(h,2)
d=o.h(h,3)
c=o.h(h,4)
b=o.h(h,5)
p.push(new A.cC(A.b([c+Math.min(g,0)+Math.min(e,0),b+Math.min(f,0)+Math.min(d,0),c+Math.max(g,0)+Math.max(e,0),b+Math.max(f,0)+Math.max(d,0)],q),3))}if(i!=null)for(m=0;m<A.yV(i);++m)p.push(new A.cC(null,1))
B.a.E(r,p)}return r},
wp(a,b,c){return A.ad(A.aq(a,b),new A.ly(c,a),t.o)},
yc(a,b,c,d,e,f){return A.ad(A.aq(a,b),new A.nD(c,a,d,e,f),t.C)},
eU:function eU(a,b,c){this.a=a
this.b=b
this.c=c},
nG:function nG(a,b,c){this.a=a
this.b=b
this.c=c},
nF:function nF(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
kx:function kx(a,b,c){this.a=a
this.b=b
this.c=c},
lq:function lq(a){this.a=a},
lr:function lr(){},
ls:function ls(a,b,c){this.a=a
this.b=b
this.c=c},
mt:function mt(a){this.a=a},
mu:function mu(){},
mv:function mv(a){this.a=a},
lc:function lc(a){this.a=a},
lb:function lb(){},
ne:function ne(){},
nd:function nd(a){this.a=a},
mq:function mq(a,b,c){this.a=a
this.b=b
this.c=c},
mp:function mp(a,b){this.a=a
this.b=b},
mn:function mn(a,b){this.a=a
this.b=b},
mo:function mo(a,b){this.a=a
this.b=b},
ly:function ly(a,b){this.a=a
this.b=b},
lx:function lx(a,b){this.a=a
this.b=b},
lw:function lw(a,b){this.a=a
this.b=b},
lv:function lv(a,b){this.a=a
this.b=b},
nD:function nD(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nB:function nB(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nC:function nC(a){this.a=a},
nA:function nA(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bu:function bu(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
i8(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.dx.C(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
e0(a,b){return A.am(a,16,new A.nh(a,b),t.H)},
ot(a,b){return A.am(a,24,new A.ou(a,b),t.H)},
q5(a,b){return A.am(a,4,new A.o2(a,b),t.V)},
yW(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g="FPDFPageObj_GetType",f=A.pc(a0),e=t.S,d=A.a0(e)
for(s=f.length,r=0;r<f.length;f.length===s||(0,A.H)(f),++r)d.E(0,f[r].a[1])
s=A.b([],t.b)
for(q=A.aP(c,c.r,A.f(c).c),p=q.$ti.c,o=t.a;q.l();){n=q.d
if(n==null)n=p.a(n)
m=!1
if(n>=0)if(n<b.length)if(!d.C(0,n)){if(n>>>0!==n||n>=b.length)return A.a(b,n)
m=a.j(g,A.b([b[n]],o),e)!==1}if(m){if(n>>>0!==n||n>=b.length)return A.a(b,n)
s.push(A.e0(a,b[n]))}}q=A.aT(c,e)
for(p=f.length,r=0;r<f.length;f.length===p||(0,A.H)(f),++r){n=f[r].a
if(J.pi(n[1],c.gbD(c)))q.E(0,n[1])}if(s.length===0)return q
q=A.aT(q,e)
for(p=A.al(b,0,e),n=J.u(p.a),m=p.b,p=new A.P(n,m,A.f(p).i("P<1>"));p.l();){l=p.c
l=l>=0?new A.v(m+l,n.gn()):A.r(A.T())
k=l.a
j=l.b
if(!d.C(0,k)&&a.j(g,A.b([j],o),e)===1&&a.j("FPDFTextObj_GetTextRenderMode",A.b([j],o),e)===3){i=A.e0(a,j)
l={}
l.a=l.b=l.c=l.d=null
h=J.w(i)
if(h.gk(i)===4){l.d=h.h(i,0)
l.c=h.h(i,1)
l.b=h.h(i,2)
l.a=h.h(i,3)
if(B.a.a_(s,new A.p8(l)))q.p(0,k)}}}return q},
tI(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cQ(r,t.S).af(0,new A.oi(b,a,c))},
yH(a,b,c){return A.ad(A.aq(a,b),new A.oO(c,b,a),t.G)},
xX(b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="Pattern matching error",b6=A.z(t.S,t.G)
for(s=A.pc(c0),r=s.length,q=t.N,p=t.X,o=0;o<s.length;s.length===r||(0,A.H)(s),++o){n=s[o].a
m=n[1]
l=n[2]
n=J.ab(m)
k=A.e0(b7,B.a.h(b9,n.gW(m)))
j=A.pW(b8,k)
if(j==null)continue
i=A.ot(b7,B.a.h(b9,n.gW(m)))
h=J.w(i)
g=h.gk(i)===6
f=b4
e=b4
d=b4
c=b4
b=b4
if(g){a=h.h(i,0)
f=h.h(i,1)
e=h.h(i,2)
d=h.h(i,3)
c=h.h(i,4)
b=h.h(i,5)}else a=b4
if(!g)throw A.e(A.Q(b5))
a0=b8.aU(c,b)
a1=a0.a
a2=a0.b
if(typeof c!=="number")return c.P()
if(typeof a!=="number")return A.I(a)
if(typeof b!=="number")return b.P()
if(typeof f!=="number")return A.I(f)
a3=b8.aU(c+a,b+f)
a4=a3.a
if(typeof e!=="number")return A.I(e)
if(typeof d!=="number")return A.I(d)
a5=b8.aU(c+e,b+d)
a6=a5.b
h=J.w(k)
g=h.gk(k)===4
a7=b4
a8=b4
a9=b4
if(g){b0=h.h(k,0)
a7=h.h(k,1)
a8=h.h(k,2)
a9=h.h(k,3)}else b0=b4
if(!g)throw A.e(A.Q(b5))
b1=l.$1(b8.bE(b0,a7,a8,a9))
b2=a4>a1&&a6<a2&&Math.abs(a3.b-a2)<0.01*(a4-a1)&&Math.abs(a5.a-a1)<0.01*(a2-a6)
n=n.gW(m)
h=b1.a
g=b1.x
b3=b2?b1.b:j
b6.m(0,n,A.ag(["ids",m,"text",h,"isRightToLeft",g,"box",b3,"area",j,"baseline",b1.c,"isLevel",b2,"size",b1.d,"color",b1.e,"isBold",b1.r,"isItalic",b1.w,"family",b1.f],q,p))}return b6},
xs(a,b){var s,r,q,p,o=b.a,n=b.b,m=A.xN(o),l=$.rX
if(l!=null)l.i_()
$.rX=A.vw(B.bk,new A.mz())
s=$.mk
l=!1
if(s!=null){l=s.a
l=l[1]===o.length&&l[4]===m&&l[3]==n
r=s}else r=null
if(l){l=r.a
return new A.v(l[0],l[2])}$.mk=null
q=A.bf(a.bz(!0))
p=A.qd(q)
$.mk=new A.fs([q,o.length,p,n,m])
return new A.v(q,p)},
xN(a){var s,r,q,p
for(s=a.length,r=1,q=0,p=0;p<s;++p){r=r*31+a[p]&268435455
q=q+r&268435455}return r*16777216+(q&16777215)},
wz(a,b,c){var s,r,q=null,p=null,o=A.xs(a,b)
q=o.a
p=o.b
if(J.ap(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.px(q,J.W(p,c))
return s}catch(r){if(A.aH(r) instanceof A.aa)return null
else throw r}},
pW(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.w(b),f=g.gk(b)===4,e=i,d=i,c=i
if(f){s=g.h(b,0)
e=g.h(b,1)
d=g.h(b,2)
c=g.h(b,3)}else s=i
if(!f)throw A.e(A.Q(h))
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
if(!f)throw A.e(A.Q(h))
m=Math.max(A.aZ(n),0)
l=Math.max(A.aZ(q),0)
if(typeof n!=="number")return n.P()
if(typeof p!=="number")return A.I(p)
k=Math.min(n+p,a.gbF())
if(typeof q!=="number")return q.P()
if(typeof o!=="number")return A.I(o)
j=Math.min(q+o,a.gbv())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
xf(c0,c1,c2,c3,c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7="FPDFTextObj_GetTextRenderMode",b8=A.xe(c0,c1,c2),b9=A.b([],t.nq)
for(s=t.S,r=A.al(c3,0,s),q=J.u(r.a),p=r.b,r=new A.P(q,p,A.f(r).i("P<1>")),o=t.a,n=t.e,m=c4==null;r.l();){l=r.c
l=l>=0?new A.v(p+l,q.gn()):A.r(A.T())
k=l.a
j=l.b
if(c0.j("FPDFPageObj_GetType",A.b([j],o),s)!==1||c0.j(b7,A.b([j],o),s)>2)continue
if(m)l=b6
else{l=A.qL(c4.b,k,n)
l=l==null?b6:l.r}if(l===!0)continue
i=A.ot(c0,j)
l=J.w(i)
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
if(!h)throw A.e(A.Q("Pattern matching error"))
a=A.q5(c0,j)
a0=c2.aU(d,c)
a1=a0.a
a2=a0.b
if(typeof d!=="number")return d.P()
if(typeof b!=="number")return A.I(b)
if(typeof c!=="number")return c.P()
if(typeof g!=="number")return A.I(g)
a3=c2.aU(d+b,c+g)
if(typeof f!=="number")return A.I(f)
if(typeof e!=="number")return A.I(e)
a4=c2.aU(d+f,c+e)
l=a3.a-a1
h=a3.b-a2
a5=Math.sqrt(l*l+h*h)
a6=a4.a-a1
a7=a4.b-a2
a8=Math.abs(a)*Math.sqrt(a6*a6+a7*a7)
if(!(a5>0&&a8>0.5))continue
a9=a<0?-1:1
b0=A.e0(c0,j)
b1=A.pW(c2,b0)
b2=J.w(b0)
b3=b2.h(b0,2)<=b2.h(b0,0)||b2.h(b0,3)<=b2.h(b0,1)
if(b1==null&&!b3)continue
b4=c0.j("FPDFTextObj_GetFont",A.b([j],o),s)
b2=Math.atan2(h*a9,l*a9)
b5=b8.h(0,j)
if(b5==null)b5=B.cf
B.a.p(b9,new A.X(k,a1,a2,b2,l*a7-h*a6>0,a8,b1,b5,A.ws(c0,j),A.xi(c0,b4,c0.j(b7,A.b([j],o),s)===2)))}return A.yy(b9)},
ws(a,b){return A.am(a,16,new A.lA(a,b),t.S)},
xi(a,b,c){var s,r,q,p,o,n
if(b===0)return new A.dW("plain",c,!1)
s=t.a
r=t.S
q=a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],s),r)
p=q<=1?"":A.am(a,q,new A.mr(a,b,q),t.N).toLowerCase()
s=new A.ms(a.j("FPDFFont_GetFlags",A.b([b],s),r))
o=B.h.C(p,A.as("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe"))
r=c||s.$1(262144)||B.h.C(p,A.as("bold|black|heavy"))
n=s.$1(64)||B.h.C(p,A.as("italic|oblique"))
if(s.$1(1)||B.h.C(p,A.as("mono|courier|consolas|menlo")))s="fixed"
else{if(!o)s=s.$1(2)||B.h.C(p,A.as("serif|times|georgia|garamond|cambria|palatino|roman|bookman"))
else s=!1
s=s?"serif":"plain"}return new A.dW(s,r,n)},
xe(a,b,c){var s,r=t.a,q=t.S,p=a.j("FPDFText_LoadPage",A.b([b],r),q)
if(J.E(p,0))return B.cq
s=A.z(q,t.ov)
try{q={}
q.a=!1
q.b=0
A.am(a,48,new A.mm(q,a,p,c,s),t.P)}finally{a.j("FPDFText_ClosePage",A.b([A.l(p)],r),t.n)}return s},
nh:function nh(a,b){this.a=a
this.b=b},
ou:function ou(a,b){this.a=a
this.b=b},
o2:function o2(a,b){this.a=a
this.b=b},
p8:function p8(a){this.a=a},
oi:function oi(a,b,c){this.a=a
this.b=b
this.c=c},
oO:function oO(a,b,c){this.a=a
this.b=b
this.c=c},
oN:function oN(a,b){this.a=a
this.b=b},
oM:function oM(a){this.a=a},
mz:function mz(){},
lA:function lA(a,b){this.a=a
this.b=b},
mr:function mr(a,b,c){this.a=a
this.b=b
this.c=c},
ms:function ms(a){this.a=a},
mm:function mm(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
tO(a,b){var s,r,q,p,o,n,m,l=A.a0(t.N)
for(s=A.al(a.b,0,t.e),r=J.u(s.a),q=s.b,s=new A.P(r,q,A.f(s).i("P<1>"));s.l();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.r(A.T())
if(!b.C(0,p.a)){p=p.b.x
if(p!=null)l.p(0,p)}}for(s=a.a,r=s.gb7(),q=r.length,p=t.v,s=s.a,o=0;o<r.length;r.length===q||(0,A.H)(r),++o){n=r[o]
m=n.b
if(n.a==="BDC"){n=A.iN(m,p)
n=(n==null?null:n.a)===B.H}else n=!1
if(n){n=B.a.gR(m)
l.p(0,B.h.av(B.j.a6(A.Y(s,n.b,n.c)),1))}}return l},
yI(a,b,c,d,e){var s,r,q,p,o,n,m,l=a.a
if(new A.aB(l,A.f(l).i("aB<2>")).a_(0,new A.oQ()))A.xy(l,e,c,b)
for(l=[new A.v("XObject",a.b),new A.v("Properties",a.c)],s=l.length,r=a.d,q=0;q<s;++q){p=l[q]
o=p.b
if(o.gJ(o))continue
for(p=o.bj(A.xK(p.a,o,r,e,d,b)),n=A.f(p),m=new A.cb(p,p.r,n.i("cb<1>")),m.c=p.e,n=n.c;m.l();){p=m.d
b.m(0,p==null?n.a(p):p,null)}}},
xy(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a6.d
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
n=A.b([new A.dj(-1,a3,r.h(0,"K"))],a4)
for(m=t.j,l=a6.b,k=a6.a;j=n.length,j!==0;){i={}
i.a=null
if(0>=j)return A.a(n,-1)
h=n.pop()
g=h.c
f=h.b
i.a=h.a
e=new A.mI(i,a5,q,p)
if(typeof g=="string"){e.$2(f,g)
continue}j=g instanceof A.t
if(j&&!o.p(0,g.a))continue
if(j){d=g.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a1(k,d)
d.t()
d.t()
d.t()
d=d.T()
c=d}else c=a3}else c=g
if(m.b(c)){j=A.b([],a4)
for(d=J.u(c);d.l();){b=d.gn()
j.push(new A.dj(i.a,f,b))}B.a.E(n,j)}else if(s.b(c))if(c.u("MCID")){j=c.h(0,"Pg")
if(j==null)j=f
d=c.h(0,"MCID")
if(d instanceof A.t){d=d.a
if(l.u(d)){d=l.h(0,d)
d.toString
d=new A.a1(k,d)
d.t()
d.t()
d.t()
d=d.T()}else d=a3}e.$2(j,d)}else if(c.u("K")){j=j?g.a:a3
B.a.p(q,new A.fl(i.a,j,c))
j=c.h(0,"K")
d=c.h(0,"Pg")
if(d==null)d=f
B.a.p(n,new A.dj(q.length-1,d,j))}}for(a4=A.aP(p,p.r,p.$ti.c),s=t.G,m=t.N,l=t.X,k=a7.b,j=a4.$ti.c,d=a7.a;a4.l();){a=a4.d
if(a==null)a=j.a(a)
if(a>>>0!==a||a>=q.length)return A.a(q,a)
a0=q[a]
a1=a0.b
if(!B.b3.a_(0,a0.c.gbi()))continue
if(a1==null)throw A.e(B.dR)
if(k.u(a1)){a=k.h(0,a1)
a.toString
a=new A.a1(d,a)
a.t()
a.t()
a.t()
a=a.T()}else a=a3
a.toString
s.a(a)
a2=A.eG(m,l)
a2.E(0,a)
a2.dM(0,new A.mH())
a8.m(0,a1,a2)}},
xK(c0,c1,c2,c3,c4,c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=new A.mZ(c5,c3),b5=new A.mY(b4),b6=t.S,b7=A.a0(b6),b8=A.aT(c4,b6),b9=A.a0(b6)
for(o=c4.length,n=t.t,m=t.f,l=t.N,k=0;k<c4.length;c4.length===o||(0,A.H)(c4),++k){s=c4[k]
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
d=A.z(l,b6)
for(a0=f.gaR(),a0=a0.gq(a0);a0.l();){a1=a0.gn()
a2=a1.a
a3=a1.b
if(a3 instanceof A.t&&c1.C(0,a3.a))d.m(0,A.L(a2),a3.a)}r=d
if(r.a===0)continue
q=c2.h(0,s)
if(q==null)try{q=A.tO(A.px(c3,s),B.aa)}catch(a4){if(A.aH(a4) instanceof A.aa){d=r
a0=A.iW(l)
a0.E(0,new A.a_(d,A.f(d).i("a_<1>")))
p=a0
q=p}else throw a4}b.toString
if(A.tE(c3,m.a(b))){d=r
a0=A.iW(l)
a0.E(0,new A.a_(d,A.f(d).i("a_<1>")))
q=a0}d=A.b([],n)
for(a0=r,a0=new A.cU(a0,a0.r,a0.e,A.f(a0).i("cU<1,2>"));a0.l();){a1=a0.d
a5=a1.a
g=a1.b
if(q.C(0,a5))d.push(g)}b7.E(0,d)}for(p=c3.b,p=new A.U(p,p.r,p.e,A.f(p).i("U<1>")),b6=t.j,o=t.aA;p.l();){n=p.d
a6=A.b([new A.v(b4.$1(n),B.f)],o)
while(d=a6.length,d!==0){if(0>=d)return A.a(a6,-1)
a7=a6.pop()
a3=a7.a
a8=a7.b
if(m.b(a3)){d=A.b([],o)
for(a0=a3.gaR(),a0=a0.gq(a0);a0.l();){a1=a0.gn()
a2=a1.a
a3=a1.b
a1=A.q(a8,l)
a1.push(A.L(a2))
d.push(new A.v(a3,a1))}B.a.E(a6,d)}else if(b6.b(a3)){d=A.b([],o)
for(a0=J.u(a3);a0.l();){a9=a0.gn()
a1=A.q(a8,l)
a1.push("")
d.push(new A.v(a9,a1))}B.a.E(a6,d)}else if(a3 instanceof A.t){b0=b8.C(0,n)
b1=b9.C(0,n)
d=a3.a
if(c1.C(0,d)){if(b0){a0=J.w(a8)
a0=a0.gk(a8)===3&&a0.h(a8,0)==="Resources"&&a0.h(a8,1)===c0}else a0=!1
b2=!0
if(!a0)if(b1){a0=J.w(a8)
if(a0.gk(a8)!==1)a0=a0.gk(a8)===2&&a0.h(a8,0)===c0
else a0=b2
b2=a0}else b2=!1
if(!b2)b7.p(0,d)}else if(b9.C(0,d)){d=!1
if(b0){a0=J.w(a8)
if(a0.h(a8,0)==="Resources")if(a0.gk(a8)!==1)d=a0.gk(a8)===2&&a0.h(a8,1)===c0
else d=!0}if(!d)if(b1){d=J.w(a8)
d=d.gk(a8)===1&&d.h(a8,0)===c0
b3=d}else b3=!1
else b3=!0
if(!b3)return c1}}}}return b7},
tE(a,b){var s,r=b.h(0,"XObject")
if(r instanceof A.t)r=a.h(0,r.a)
A:{if(t.f.b(r)){s=r.gau()
s=s.aS(s,a.gig(),t.X).a_(0,new A.o5())
break A}s=!1
break A}return s},
iU:function iU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oQ:function oQ(){},
mI:function mI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mH:function mH(){},
mZ:function mZ(a,b){this.a=a
this.b=b},
mY:function mY(a){this.a=a},
o5:function o5(){},
tf(a,b){var s,r,q,p,o,n,m,l,k,j=null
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
if(!r)throw A.e(A.Q("Pattern matching error"))
s=b.$2(n,q)
if(typeof n!=="number")return n.P()
if(typeof p!=="number")return A.I(p)
r=n+p
m=b.$2(r,q)
if(typeof q!=="number")return q.P()
if(typeof o!=="number")return A.I(o)
l=q+o
k=A.b([s,m,b.$2(n,l),b.$2(r,l)],t.u)
return new A.v(B.a.ab(k,B.a2),B.a.ab(k,B.I))},
yy(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=t.b0,a=A.b([],b),a0=t.nq,a1=A.b([],a0)
for(s=a2.length,r=0;r<a2.length;a2.length===s||(0,A.H)(a2),++r){q=a2[r]
if(!q.gc2()&&!q.gf9())a1.push(q)}p=new A.oo()
B.a.ak(a1,new A.oj(p))
for(s=t.as,o=t.hw,n=t.g,m=0;m<a1.length;m=l){l=m+1
for(;;){k=a1.length
j=!1
if(l<k){if(!(l>=0))return A.a(a1,l)
k=p.$1(a1[l])
if(!(m>=0&&m<a1.length))return A.a(a1,m)
if(J.E(k,p.$1(a1[m]))){k=a1.length
if(!(l<k))return A.a(a1,l)
i=a1[l]
if(!(m<k))return A.a(a1,m)
if(i.e===a1[m].e){k=i.gaK()
if(!(m<a1.length))return A.a(a1,m)
j=a1[m].gaK()
i=a1.length
if(!(m<i))return A.a(a1,m)
h=a1[m]
if(!(l<i))return A.a(a1,l)
h=k-j<0.15*Math.min(h.f,a1[l].f)
k=h}else k=j}else k=j}else k=j
if(!k)break;++l}g=B.a.bb(a1,m,l)
B.a.ak(g,new A.ok())
f=A.b([],b)
for(k=g.length,r=0;r<g.length;g.length===k||(0,A.H)(g),++r){q=g[r]
e=A.qM(new A.a2(f,s.a(new A.ol(q)),o),n)
if(e==null)B.a.p(f,A.b([q],a0))
else J.b_(e,q)}B.a.E(a,f)}d=A.b([],a0)
c=A.vE(a)
for(b=a2.length,r=0;r<a2.length;a2.length===b||(0,A.H)(a2),++r){q=a2[r]
if(!q.gc2()&&!q.gf9())continue
e=c.iz(q)
if(e!=null)J.b_(e,q)
else if(!q.gc2()&&q.r!=null)B.a.p(d,q)}B.a.E(a,A.xb(d))
b=A.b([],t.gK)
for(a0=a.length,r=0;r<a.length;a.length===a0||(0,A.H)(a),++r){e=a[r]
J.qx(e,new A.om())
b.push(new A.c6(e))}B.a.ak(b,new A.on())
return b},
rT(a){return J.ig(a,new A.lX(),t.V).ab(0,B.I)},
vE(a){var s,r,q,p,o,n,m=A.b([],t.iP)
for(s=a.length,r=t.V,q=0;q<a.length;a.length===s||(0,A.H)(a),++q){p=a[q]
o=J.ab(p)
n=o.gW(p)
o=o.aS(p,new A.km(),r).ab(0,B.a2)
m.push(new A.fp([A.rT(p),n,p,o]))}B.a.ak(m,new A.kn())
return new A.kl(m,B.a.cu(a,0,new A.ko(),r))},
xb(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.b0)
for(s=a.length,r=t.nq,q=t.g,p=0;p<a.length;a.length===s||(0,A.H)(a),++p){o=a[p]
n=A.iN(i,q)
m=!1
if(n!=null){l=J.ab(n)
if(Math.abs(l.gR(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gR(n).gaK()-o.gaK())<0.15*k){j=o.gaP()
k=Math.max(j.a,l.gR(n).gaP().a)-Math.min(j.b,l.gR(n).gaP().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.b_(n,o)
else B.a.p(i,A.b([o],r))}return i},
fJ(a){var s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
rZ(a){var s=!0
if(!(a>=1424&&a<=2303&&!A.wY(a)))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
wY(a){var s=!0
if(!(a>=48&&a<=57))if(!(a>=1632&&a<=1641))s=a>=1776&&a<=1785
return s},
t_(a){var s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.fJ(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
rz(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.tf(o,b.geO())
s.toString
break A}s=a.c
r=a.d
r=new A.v(b.bY(s,r),b.bY(s,r))
s=r
break A}return s},
rN(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
x1(a){var s
A.l(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
yR(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.a,a3=A.q(a2,t.B)
B.a.ak(a3,new A.oX())
s=t.jN
r=A.b([],s)
for(q=a3.length,p=t.t,o=0;o<a3.length;a3.length===q||(0,A.H)(a3),++o){n=a3[o]
for(m=n.w,l=m.length,k=null,j=0;j<m.length;m.length===l||(0,A.H)(m),++j,k=i){i=m[j]
if(k!=null&&k.c===i.c&&k.d===i.d&&k.b===i.b-1)B.a.gR(r).it(0,i,n)
else{h=A.rz(i,n)
g=i.b
B.a.p(r,new A.an(i,h.a,h.b,g,g,i.f,A.b([A.rN(i.a)],p)))}}}a3=t.gx
q=t.ar
f=new A.a2(r,a3.a(new A.oY()),q).gk(0)
e=new A.a2(r,a3.a(new A.oZ()),q).gk(0)
d=e>f
s=A.b([],s)
for(a3=r.length,o=0;o<r.length;r.length===a3||(0,A.H)(r),++o){c=r[o]
if(B.a.af(c.w,A.yC()))s.push(c)}a3=J.ab(a2)
if(a3.a_(a2,new A.p_())&&r.length===0||s.length<r.length*0.8)return new A.v("",d)
b=a3.aS(a2,new A.p0(),t.V).ab(0,B.I)
if(e===0){for(a=1;a<s.length;++a){a2=s[a]
a2.r=A.t0(s[a-1],a2,b,!1)}a0=s}else a0=A.wO(s,b,d)
a1=new A.bm("")
for(a2=a0.length,o=0,a3="";o<a0.length;a0.length===a2||(0,A.H)(a0),++o){c=a0[o]
if(c.r)a1.a=a3+" "
a3=A.cx(c.w,0,null)
a3=a1.a+=a3}a2=B.h.dO(a1.A(0))
a3=A.as(" {2,}")
return new A.v(A.b4(a2,a3," "),d)},
t0(a,b,c,d){var s,r,q
if(a.gdF()||b.gdF())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.d<b.d?new A.v(a,b):new A.v(b,a)
q=r.b
if(q.d!==r.a.e+1)return s>c*0.25
if(B.a.a_(A.b([a,b],t.jN),new A.mb())&&d)return s>c*0.2
return q.f&&s>c*0.05},
qf(a){var s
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
wO(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.jN,d=A.b([],e)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.H)(a),++r){q=a[r]
if(!A.fJ(q.a.a))d.push(q)}s=A.b([],e)
for(p=a.length,r=0;r<a.length;a.length===p||(0,A.H)(a),++r){q=a[r]
if(A.fJ(q.a.a))s.push(q)}p=t.ar
o=A.q(new A.a2(d,t.gx.a(new A.mf()),p),p.i("d.E"))
if(o.length===0)return a
B.a.ak(s,new A.mg())
for(p=s.length,r=0;r<s.length;s.length===p||(0,A.H)(s),++r){n=s[r]
B.a.E(B.a.ab(o,new A.mh(new A.me(n),n)).w,n.w)}B.a.ak(d,new A.mi())
s=A.b([],t.oa)
for(p=d.length,r=0;r<d.length;d.length===p||(0,A.H)(d),++r){m=d[r].a.a
if(A.rZ(m))m=!0
else{l=!0
if(!A.t_(m))if(!(m>=48&&m<=57))if(!(m>=1632&&m<=1641))m=m>=1776&&m<=1785
else m=l
else m=l
else m=l
m=m?!1:null}s.push(m)}for(k=0;p=s.length,k<p;++k){if(!(k>=0))return A.a(s,k)
if(s[k]!=null)continue
j=k
for(;;){m=j<p
if(!(m&&s[j]==null))break;++j}i=k>0?s[k-1]:c
B.a.aF(s,k,j,i==(m?s[j]:c)?i:c)
k=j-1}h=A.b([],t.iX)
for(k=0;k<d.length;++k){if(!(k<s.length))return A.a(s,k)
p=s[k]
p.toString
if(p){m=d[k].w
if(0>=m.length)return A.a(m,0)
B.a.m(m,0,A.qf(m[0]))}if(k>0){m=k-1
l=d.length
if(!(m<l))return A.a(d,m)
m=d[m]
if(!(k<l))return A.a(d,k)
g=A.t0(m,d[k],b,!0)}else g=!1
if(k!==0){m=s.length
if(!(k<m))return A.a(s,k)
l=s[k]
f=k-1
if(!(f>=0&&f<m))return A.a(s,f)
f=l!=s[f]
m=f}else m=!0
if(m){if(!(k<d.length))return A.a(d,k)
B.a.p(h,new A.fk(g,A.b([d[k]],e)))}else{m=d.length
if(p){l=k-1
if(!(l>=0&&l<m))return A.a(d,l)
l=d[l]
m=l}else{if(!(k<m))return A.a(d,k)
m=d[k]}m.r=g
if(p){p=B.a.gR(h)
if(!(k<d.length))return A.a(d,k)
B.a.dB(p.b,0,d[k])}else{p=B.a.gR(h)
if(!(k<d.length))return A.a(d,k)
B.a.p(p.b,d[k])}}}for(k=1;k<h.length;++k){d=B.a.gW(h[c?k-1:k].b)
if(!(k<h.length))return A.a(h,k)
d.r=h[k].a}e=A.b([],e)
d=J.u(c?new A.bd(h,t.l_):h)
while(d.l())B.a.E(e,d.gn().b)
return e},
bW:function bW(a,b,c,d,e,f){var _=this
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
jy:function jy(){},
jz:function jz(){},
c6:function c6(a){this.a=a},
jq:function jq(a){this.a=a},
jr:function jr(a){this.a=a},
js:function js(){},
jt:function jt(){},
ju:function ju(){},
jv:function jv(){},
jw:function jw(){},
jx:function jx(){},
oo:function oo(){},
oj:function oj(a){this.a=a},
ok:function ok(){},
ol:function ol(a){this.a=a},
om:function om(){},
on:function on(){},
lX:function lX(){},
kl:function kl(a,b){this.a=a
this.b=b},
km:function km(){},
kn:function kn(){},
ko:function ko(){},
an:function an(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=!1
_.w=g},
oX:function oX(){},
oY:function oY(){},
oZ:function oZ(){},
p_:function p_(){},
p0:function p0(){},
mb:function mb(){},
mf:function mf(){},
mg:function mg(){},
me:function me(a){this.a=a},
mh:function mh(a,b){this.a=a
this.b=b},
mi:function mi(){},
tW(a,b,c){var s,r,q,p,o,n,m,l,k=A.bf(a),j=A.a0(t.S)
for(s=k.b,r=new A.U(s,s.r,s.e,A.f(s).i("U<1>")),q=t.G,p=k.a;r.l();){o=r.d
if(s.u(o)){n=s.h(0,o)
n.toString
n=new A.a1(p,n)
n.t()
n.t()
n.t()
m=n.T()}else m=null
if(q.b(m)&&B.dw.C(0,m.h(0,"Subtype"))&&!m.u("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.bf(b.$0())
return A.tn(k,l,new A.oT(k,j,c,l))},
yJ(a,b){var s=A.bf(a),r=s.b
if(!new A.a_(r,A.f(r).i("a_<1>")).a_(0,new A.oR(s)))return a
return A.tn(s,A.bf(b.$0()),new A.oS())},
tn(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.z(d,c),a=A.a0(d)
for(s=a0.b,r=A.f(s),q=new A.U(s,s.r,s.e,r.i("U<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.l();){k=q.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a1(m,j)
j.t()
j.t()
j.t()
i=j.T()}else i=null
if(n.u(k)){j=n.h(0,k)
j.toString
j=new A.a1(l,j)
j.t()
j.t()
j.t()
h=j.T()}else h=null
if(!o.b(i)||!J.E(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.t9(a0,i)
f=a2.$3(i,g,A.t9(a1,h))
if(A.dq(f)===A.dq(g))continue
j=A.eG(p,c)
j.E(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.ct(f,a)}if(b.a===0)return m
d=A.z(d,t._)
e=new A.bQ(d)
e.eM(0,a0,b)
for(c=r.i("a_<1>"),c=a.bj(A.aT(new A.a_(s,c),c.i("d.E"))),c=A.aP(c,c.r,A.f(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.l();){p=c.d
if(p==null)p=s.a(p)
if(n.u(p)){o=n.h(0,p)
o.toString
o=new A.a1(l,o)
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
return e.aM(d)},
t9(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.t){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a1(n,r)
r.t()
r.t()
r.t()
r=r.T()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.t){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a1(n,r)
r.t()
r.t()
r.t()
r=r.T()
m=r}else m=null}++l}return B.x},
xj(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.t)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.u(k),r=t.G,q=a.b,p=a.a;s.l();){o=s.gn()
if(o instanceof A.t){n=o.a
if(q.u(n)){n=q.h(0,n)
n.toString
n=new A.a1(p,n)
n.t()
n.t()
n.t()
n=n.T()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
oT:function oT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
oR:function oR(a){this.a=a},
oS:function oS(){},
qd(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.a0(t.S),h=a.d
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
m=new A.a1(p,m)
m.t()
m.t()
m.t()
l=m.T()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.t){m=k.a
if(q.u(m)){m=q.h(0,m)
m.toString
m=new A.a1(p,m)
m.t()
m.t()
m.t()
m=m.T()
k=m}else k=null}if(h.b(k))B.a.E(r,J.uy(k))
else B.a.p(j,o)}return j},
tK(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.t){r=s.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a1(n,r)
r.t()
r.t()
r.t()
r=r.T()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.t){r=m.a
if(o.u(r)){r=o.h(0,r)
r.toString
r=new A.a1(n,r)
r.t()
r.t()
r.t()
r=r.T()
m=r}else m=null}++l}return B.x},
px(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.t)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.u(r),o=a.b,n=a.a;p.l();){m=p.gn()
if(m instanceof A.t){l=m.a
if(o.u(l)){l=o.h(0,l)
l.toString
l=new A.a1(n,l)
l.t()
l.t()
l.t()
l=l.T()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.r(B.e3))}else{k=f.h(0,g)
if(k instanceof A.t){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.dc($.dt())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.H)(q),++h){i.p(0,A.yU(a,q[h],Math.max(0,33554432-i.gk(0))))
i.hW(10)}return new A.kG(a,A.tK(a,f),new A.hp(i.b8())).iC()},
cY:function cY(a,b,c,d,e,f,g,h,i,j){var _=this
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
j7:function j7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kG:function kG(a,b,c){this.a=a
this.b=b
this.c=c},
kH:function kH(a){this.a=a},
kI:function kI(a){this.a=a},
rs(a){return new A.aa(a)},
vg(a){return a===32||a===10||a===13||a===9||a===12||a===0},
vf(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.vg(a)
break A}return s},
yU(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.e(B.dY)
s=new A.p1(a,g)
if(g.u("F"))throw A.e(B.dX)
r=s.$1("DecodeParms")
q=a.bA(b)
for(p=t.X,o=A.al(s.$1("Filter"),0,p),n=J.u(o.a),m=o.b,o=new A.P(n,m,A.f(o).i("P<1>")),l=a.b,k=a.a;o.l();q=j){j=o.c
j=j>=0?new A.v(m+j,n.gn()):A.r(A.T())
i=j.b
h=A.qL(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.t){j=j.a
if(l.u(j)){j=l.h(0,j)
j.toString
j=new A.a1(k,j)
j.t()
j.t()
j.t()
j=j.T()}else j=null}j=!B.dA.C(0,j)}else j=!1
if(j)throw A.e(B.e5)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.wP(q,c)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.wG(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.wF(q)
break A}j=A.r(A.rs("It is packed with "+A.L(i)+"."))}}if(q.length>c)throw A.e(B.dT)
return q},
wP(a,b){var s,r,q,p
try{s=B.bg.i3(a,b)
if(J.ap(s)===0&&a.length>16)throw A.e(B.dZ)
return s}catch(q){p=A.aH(q)
if(p instanceof A.aa)throw q
else{r=p
p=A.rs("It is damaged: "+A.L(r))
throw A.e(p)}}},
wG(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.ah(a),r=s.i("p(G.E)").a(new A.ma()),s=new A.db(B.e.gq(a),r,s.i("db<G.E>"));s.l();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.eW(A.dN(r),16)
n.push(r==null?A.r(B.e4):r)}}if((n.length&1)===1)B.a.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.J(o))},
wF(a){var s,r,q,p=new A.dc($.dt()),o=A.b([],t.t),n=new A.m9(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.bZ)
else if(q<33||q>117)throw A.e(B.dU)
else{B.a.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.b8()},
aa:function aa(a){this.a=a},
cu:function cu(a,b){this.a=a
this.b=b},
aO:function aO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b9:function b9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hp:function hp(a){var _=this
_.a=a
_.b=0
_.c=$
_.d=0},
p1:function p1(a,b){this.a=a
this.b=b},
ma:function ma(){},
m9:function m9(a,b){this.a=a
this.b=b},
yM(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.r(B.bu)
s=$.qo()
if(!s.b.test(c))A.r(B.br)
if(B.a3.a8(c).length>127)A.r(B.bm)}q.a=null
q.b=-4
r=A.ad(A.aq(a,b),new A.oV(q,c,b,a),t.nh)
if(r==null)throw A.e(B.F)
q=p?null:A.vm(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.ky(r,q,new A.cz(p),A.z(s,s),A.b([],t.eL)).iH()},
oV:function oV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vQ(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.a.E(n,p)}n.push(41)
return new Uint8Array(A.J(n))},
ry(){return A.r(B.bJ)},
b0(){return A.r(B.F)},
ky:function ky(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
kB:function kB(a,b){this.a=a
this.b=b},
kC:function kC(){},
kz:function kz(a){this.a=a},
kA:function kA(){},
am(a,b,c,d){var s,r=a.cj(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.l(r)],t.a),t.n)}},
bZ(a,b,c,d){return A.am(a,b.length,new A.ja(a,b,c,d),d)},
jb(a,b,c,d){return A.bZ(a,J.br(B.a0.gH(new Int32Array(A.J(b)))),c,d)},
hr(a,b,c,d){return A.bZ(a,J.br(B.z.gH(new Float32Array(A.J(b)))),c,d)},
dL(a,b,c,d){var s=A.q(B.a3.a8(b),t.S)
s.push(0)
return A.bZ(a,new Uint8Array(A.J(s)),c,d)},
py(a,b,c,d){var s=A.q(new A.au(b),t.S)
s.push(0)
return A.bZ(a,J.br(B.q.gH(new Uint16Array(A.J(s)))),c,d)},
bw(a,b,c){return B.z.bw(J.us(B.e.gH(new Uint8Array(A.J(a.aj(b,c*4))))))},
dK(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.am(a,s,new A.j9(b,s,a),t.N)},
hq:function hq(){},
ja:function ja(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
j9:function j9(a,b,c){this.a=a
this.b=b
this.c=c},
f3:function f3(a,b){this.a=a
this.b=b},
jH:function jH(a,b){this.a=a
this.b=b},
jG:function jG(a,b,c){this.a=a
this.b=b
this.c=c},
jF:function jF(a,b){this.a=a
this.b=b},
jE:function jE(a,b){this.a=a
this.b=b},
yE(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!(c>0&&b>0&&isFinite(c)&&isFinite(b)))throw A.e(B.bN)
s=A.ty(a,B.aj,88)
r=B.n.a8("q "+(B.c.an(c,2)+" 0 0 "+B.c.an(b,2)+" 0 0")+" cm /P Do Q")
q=new A.cz(A.b([],t.h))
p=A.b([],t.t)
o=new A.oz(q)
n=new A.oy(p,q,o)
o.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
n.$1("<</Type/Catalog/Pages 2 0 R>>")
n.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
n.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+B.c.an(c,2)+" "+B.c.an(b,2)+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
n.$2("<</Length "+r.length+">>",r)
n.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
m=q.gk(0)
o.$1("xref\n0 "+(p.length+1)+"\n0000000000 65535 f \n")
for(l=p.length,k=0;j=p.length,k<j;p.length===l||(0,A.H)(p),++k)o.$1(B.h.bI(B.b.A(p[k]),10,"0")+" 00000 n \n")
o.$1("trailer\n<</Size "+(j+1)+"/Root 1 0 R>>\nstartxref\n"+m+"\n%%EOF\n")
return q.b8()},
ty(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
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
r[o]=j}}s=new A.ex()
s.fD(e,B.e.gH(r),0,e,B.p,0,0,B.bS,b,e,0,3,e,e,B.p,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.iR(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.cc(B.aU,B.a6)
q.f=q.cc(B.aP,B.a6)
q.r=q.cc(B.aI,B.aL)
q.w=q.cc(B.aM,B.aQ)
q.hp()
q.fs(a1)
return q.ia(s,a0)},
oz:function oz(a){this.a=a},
oy:function oy(a,b,c){this.a=a
this.b=b
this.c=c},
yN(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.ct.h(0,c)
h.toString
s=A.ad(A.aq(a,b),new A.oW(a),t.iR)
r=s.a
q=s.b
p=A.z(t.S,t.gk)
for(o=A.xE(a,r).gaR(),o=o.gq(o),n=h.a,h=h.b;o.l();){m=o.gn()
l=m.a
k=m.b
j=A.vR(r,l)
i=j==null?null:A.xF(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.tk(r,p):A.xO(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
tk(a,b){var s,r,q,p,o,n,m,l,k,j=A.z(t.S,t._),i=new A.bQ(j)
for(s=a.b,r=new A.U(s,s.r,s.e,A.f(s).i("U<1>")),q=a.a,p=a.c,o=t.h;r.l();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.Y(q,l,k)],o))}else i.bg(0,n,m.a,m.b)}j=a.d
j===$&&A.h()
return i.aM(j)},
xO(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.tk(c,B.cr)
s=A.ad(A.aq(a,b),new A.n1(a,a0),t.m5)
r=c.b
q=A.f(r)
p=new A.a_(r,q.i("a_<1>")).ab(0,B.ac)
o=A.b([],t.t)
for(n=s.b,m=new A.U(n,n.r,n.e,A.f(n).i("U<1>")),l=t.f,k=s.a;m.l();){j=m.d
if(j>p){if(n.u(j)){i=n.h(0,j)
i.toString
i=new A.a1(k,i)
i.t()
i.t()
i.t()
i=i.T()}else i=null
i=l.b(i)&&J.E(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.a.bo(o)
if(o.length!==a0.a)throw A.e(B.F)
n=t.S
h=A.eG(n,n)
A.v6(h,new A.a_(a0,A.f(a0).i("a_<1>")),o)
n=A.z(n,t._)
g=new A.bQ(n)
for(q=new A.U(r,r.r,r.e,q.i("U<1>")),o=c.a,m=c.c,k=t.h;q.l();){j=q.d
if(h.u(j))continue
if(r.u(j)){i=r.h(0,j)
i.toString
i=new A.a1(o,i)
i.t()
i.t()
i.t()
f=i.T()}else f=null
if(!A.qe(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.Y(o,i,e)],k))}else{d=l.b(f)&&f.u("Length")
i=A.i9(f,h)
g.bg(0,j,i,d?c.bA(j):null)}}h.a5(0,new A.n2(s,g,a0))
r=c.d
r===$&&A.h()
return g.aM(r)},
xE(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.z(a,t._),a1=new A.bQ(a0),a2=A.a0(a),a3=b.a=1
for(s=a5.b,r=new A.U(s,s.r,s.e,A.f(s).i("U<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.l();){k=r.d
if(s.u(k)){j=s.h(0,k)
j.toString
j=new A.a1(q,j)
j.t()
j.t()
j.t()
i=j.T()}else i=null
if(n.b(i)&&J.E(i.h(0,"Subtype"),"/Image")){j=A.ag(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.L(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.bg(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.Y(q,j,h)],o))}for(k=A.pU(i),j=k.$ti,k=new A.dl(k.a(),j.i("dl<1>")),j=j.c;k.l();){h=k.b
if(h==null)h=j.a(h)
if(A.wB(a5,h))return B.cs
for(h=h.gaR(),h=h.gq(h);h.l();){g=h.gn()
f=g.a
e=g.b
if(B.dy.C(0,f))a5.ct(e,a2)
if(f==="UserUnit"){g=b.a
d=A.hv(A.L(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.z(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.h()
A.ad(A.aq(a4,new A.bl(a1.aM(a),null)),new A.mT(b,a4,new A.mU(a4,a2,c)),t.P)
return c},
wB(a,b){return!b.u("G")&&B.a.a_(A.b(["TR","TR2"],t.s),new A.lY(a,b))},
pU(a){return new A.cD(A.xl(a),t.n3)},
xl(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$pU(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gau()
r=6
return b.eL(o.cq(o,A.tS(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.eL(J.ux(s,A.tS(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
vR(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.kE(a5,a4)
r=new A.kF(s)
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
if(j){h=J.w(o)
m=h.gk(o)===2
if(m){l=h.h(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.ap(o)===2){f="/ICCBased"===(k?l:J.W(o,0))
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
a2=new A.kD(a5,a6,a4,a0,a1,p)
if(a2.d5("/JPXDecode"))return a4.u("Decode")?a3:a2
return B.a.C(B.c5,r.$1("BitsPerComponent"))?a2:a3},
xF(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bA(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.ar(s*q)):s
n=p?Math.max(1,B.c.ar(r*q)):r
if((b.c.u("SMask")?s*r:o*n)>25e6)return j
m=A.ww(a,b,o,n)
if(m==null)return j
l=A.ty(m,p?B.bW:B.aj,e)
k=!b.d5("/DCTDecode")&&!b.d5("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.fB(o,n,l)},
ww(a,b,c,d){var s,r
if(b.c.u("SMask")){s=A.rS(a,b.eQ(!0),b.d,b.e)
if(!A.t7(s)){if(!A.xI(s))return null
return c===s.b&&d===s.c?s:A.xC(a,s,c,d)}}r=A.rS(a,b.eQ(!1),c,d)
return A.t7(r)?r:null},
rS(a,b,c,d){return A.ad(A.aq(a,new A.bl(b,null)),new A.lR(a,c,d),t.C)},
xC(a,b,c,d){return A.ad(A.dI(a),new A.mR(a,b,c,d),t.C)},
rR(a,b,c,d){return A.q3(a,c,d,new A.lO(a,b,c,d),!1)},
t7(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
xI(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.c0(0,null,B.b.cR(s.byteLength,q))*q
if(B.b.a9(p,4)!==0)A.r(A.aQ("The number of bytes to view must be a multiple of 4",null))
o=J.pj(B.e.gH(s),s.byteOffset+0*q,B.b.a1(p,4))
n=new A.mX(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.t.ac(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.t.aF(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.i(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.t.ac(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.i(m)
m[g]=255}return k!=null},
oW:function oW(a){this.a=a},
n1:function n1(a,b){this.a=a
this.b=b},
n0:function n0(a,b,c){this.a=a
this.b=b
this.c=c},
n_:function n_(a,b,c){this.a=a
this.b=b
this.c=c},
n2:function n2(a,b,c){this.a=a
this.b=b
this.c=c},
mU:function mU(a,b,c){this.a=a
this.b=b
this.c=c},
mV:function mV(a,b,c){this.a=a
this.b=b
this.c=c},
mW:function mW(a,b){this.a=a
this.b=b},
mT:function mT(a,b,c){this.a=a
this.b=b
this.c=c},
mS:function mS(a,b,c){this.a=a
this.b=b
this.c=c},
lY:function lY(a,b){this.a=a
this.b=b},
kD:function kD(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kE:function kE(a,b){this.a=a
this.b=b},
kF:function kF(a){this.a=a},
lR:function lR(a,b,c){this.a=a
this.b=b
this.c=c},
lQ:function lQ(a,b,c){this.a=a
this.b=b
this.c=c},
mR:function mR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mQ:function mQ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lO:function lO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mX:function mX(a){this.a=a},
vm(a,b,c){var s,r,q,p,o,n=A.hw(32),m=new A.jg(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.e7(A.pm(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.b.B(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.a.E(e,new A.au("Tadb"))
B.a.E(e,A.hw(4))
r=A.fH(k)
q=A.fH(j)
p=A.fH(h)
o=A.fH(g)
return new A.jf(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.fH(A.rl(f,new Uint8Array(16),e))+">>")},
rl(a,b,c){var s,r=A.q(b,t.S)
B.a.E(r,c)
s=new Uint8Array(A.J(r))
a.dv(s)
return B.e.cO(s,16)},
rm(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.q(a,f)
B.a.E(e,b)
B.a.E(e,c)
s=new Uint8Array(A.J(B.av.a8(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.q(a,f)
B.a.E(p,s)
B.a.E(p,c)
o=A.pm(A.Y(s,0,16))
n=A.Y(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.a.E(m,p)
p=A.q(n,f)
B.a.E(p,m)
k=new Uint8Array(A.J(p))
new A.e7(o).dv(k)
j=new Uint8Array(k.subarray(16,A.pP(16,null,k.length)))
p=A.ah(j)
o=new A.c4(j,0,16,p.i("c4<G.E>"))
o.dU(j,0,16,p.i("G.E"))
i=B.b.a9(o.ab(0,new A.jh()),3)
o=[B.av,B.bh,B.bi]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.er()
g=o.bO(h)
if(g.w)A.r(A.Q("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.dX(j,0,p)
g.bh()
s=new Uint8Array(A.J(h.a.a))
if(q>=64){if(p===0)A.r(A.T())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.pP(0,32,s.length)))}},
hw(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.u5().iA(4294967296))
return J.br(B.t.gH(new Uint32Array(A.J(r))))},
fH(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
jf:function jf(a,b){this.a=a
this.b=b},
jg:function jg(a){this.a=a},
jh:function jh(){},
bf(a){var s=t.S
s=new A.be(a,A.z(s,s),A.z(s,s))
s.fE(a)
return s},
dq(a){var s,r,q,p
A:{if(a instanceof A.t){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaR(),r=r.gq(r);r.l();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.L(p)+" "+A.dq(a))}s="<<"+B.a.dG(s)+">>"
break A}if(t.j.b(a)){s="["+J.ig(a,A.yL(),t.N).am(0," ")+"]"
break A}s=A.L(a)
break A}return s},
qe(a,b){var s
A:{if(a instanceof A.t){s=b.u(a.a)
break A}if(t.f.b(a)){s=a.gau()
s=s.a_(s,new A.oA(b))
break A}if(t.j.b(a)){s=J.pi(a,new A.oB(b))
break A}s=!1
break A}return s},
i9(a,b){var s,r,q
A:{if(a instanceof A.t){s=a.a
r=b.h(0,s)
r=new A.t(r==null?s:r)
break A}if(t.f.b(a)){r=a.fd(0,new A.oP(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.u(a);q.l();)r.push(A.i9(q.gn(),b))
break A}r=a
break A}return r},
vS(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
t:function t(a){this.a=a},
be:function be(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
jj:function jj(){},
bQ:function bQ(a){this.a=a},
oA:function oA(a){this.a=a},
oB:function oB(a){this.a=a},
oP:function oP(a){this.a=a},
a1:function a1(a,b){this.a=a
this.b=b},
oq(){var s=0,r=A.xk(t.o),q,p,o
var $async$oq=A.xV(function(a,b){if(a===1)return A.we(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.wd(A.tT(A.cF(o.pdfAppStartPdfium()),t.X),$async$oq)
case 2:q=t.S
q=new A.or(new A.f3(A.cF(o.pdfAppPdfium),A.z(q,q)))
if(typeof q=="function")A.r(A.aQ("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.wj,q)
p[$.ib()]=q
o.onmessage=p
o.postMessage(A.qa(A.ag(["isReady",!0],t.N,t.y)),A.b([],t.kG))
return A.wf(null,r)}})
return A.wg($async$oq,r)},
or:function or(a){this.a=a},
vy(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
a.toString
t.f.a(a)
s=new A.jI()
r=a.h(0,"text")
r.toString
A.at(r)
q=A.b([],t.u)
p=a.h(0,"box")
p.toString
o=t.j
p=J.u(o.a(p))
while(p.l())q.push(s.$1(p.gn()))
p=s.$1(a.h(0,"baseline"))
n=s.$1(a.h(0,"size"))
m=a.h(0,"color")
m.toString
m=B.c.v(A.aj(m))
l=a.h(0,"family")
l.toString
A.at(l)
k=a.h(0,"isBold")
k.toString
A.dm(k)
j=a.h(0,"isItalic")
j.toString
A.dm(j)
i=a.h(0,"isRightToLeft")
i.toString
A.dm(i)
h=A.b([],t.ip)
g=a.h(0,"letters")
g.toString
g=J.u(o.a(g))
while(g.l()){f=g.gn()
f.toString
o.a(f)
e=J.w(f)
d=e.h(f,0)
d.toString
A.at(d)
c=s.$1(e.h(f,1))
b=s.$1(e.h(f,2))
e=e.h(f,3)
e.toString
h.push(new A.fr([A.dm(e),c,b,d]))}return new A.cy(r,q,p,n,m,l,k,j,i,h)},
yX(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3="Pattern matching error",a4=J.w(b0),a5=a4.gk(b0)===4,a6=a2,a7=a2,a8=a2
if(a5){s=a4.h(b0,0)
a6=a4.h(b0,1)
a7=a4.h(b0,2)
a8=a4.h(b0,3)}else s=a2
if(!a5)throw A.e(A.Q(a3))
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
if(!a5)throw A.e(A.Q(a3))
m=new A.pb()
a4=new A.au(a9.a)
a4=a4.am(a4," ")
if(typeof n!=="number")return n.ba()
if(typeof s!=="number")return A.I(s)
if(typeof a7!=="number")return A.I(a7)
if(typeof q!=="number")return q.ba()
if(typeof a6!=="number")return A.I(a6)
if(typeof a8!=="number")return A.I(a8)
if(typeof p!=="number")return p.fl()
if(typeof o!=="number")return o.fl()
a5=a9.c
l=a9.d
k=t.s
j=A.b(["/Text ["+a4+"]","/Box ["+new A.a9(A.b([(n-s)/a7,(q-a6)/a8,p/a7,o/a8],t.u),t.n4.a(m),t.mK).am(0," ")+"]","/Baseline "+A.L(m.$1((a5-a6)/a8)),"/Size "+A.L(m.$1(l/a8)),"/Color "+(a9.e&16777215),"/Look ["+B.a.bH(B.al,a9.f)+" "+new A.a9(A.b([a9.r,a9.w,a9.x],t.df),t.nZ.a(new A.p9()),t.iS).am(0," ")+"]"],k)
i=new A.bm("")
h=A.wr(a9)
for(a4=a5-1,g=0;a5=h.length,g<a5;g=f){f=g+255
e=B.a.bb(h,g,Math.min(f,a5))
d=b2.$1(A.wE(a9,e))
a5=b1.bl(B.a.gW(e).a,a4,1,1)
c=A.V(a5)
b=c.i("n(1)").a(new A.pa())
a=A.b([],k)
for(a0=1;a0<=e.length;++a0)a.push(B.h.bI(B.b.fh(a0,16),2,"0"))
a1=B.a.dG(a)
a5="q BT 3 Tr /"+d+" "+B.c.an(l,4)+" Tf "+new A.a9(a5,b,c.i("a9<1,n>")).am(0," ")+" Tm <"+a1+"> Tj ET Q\n"
i.a+=a5}a4=B.a.am(j," ")
return new A.fg(i.A(0)+"EMC\n","/EditedLine <<"+a4+">> BDC\n")},
yV(a){return B.c.aL(B.a.cu(a.y,0,new A.p2(),t.S)/255)},
wr(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=t.cy,b=A.q(A.al(a.y,0,t.ce),c)
B.a.ak(b,new A.lz())
s=A.b([],t.lr)
for(c=A.al(b,0,c),r=J.u(c.a),q=c.b,c=new A.P(r,q,A.f(c).i("P<1>")),p=t.S;c.l();){o=c.c
o=o>=0?new A.v(q+o,r.gn()):A.r(A.T())
n=o.b.b
o=o.a+1
m=b.length
if(o<m){if(!(o>=0))return A.a(b,o)
l=b[o].b.a[1]}else l=n.a[2]
o=n.a
k=Math.max(l-o[1],0)
m=A.q(new A.c1(o[3]),p)
if(o[0]){j=A.V(m).i("bd<1>")
i=j.i("a9<a3.E,c>")
h=A.q(new A.a9(new A.bd(m,j),j.i("c(a3.E)").a(A.yD()),i),i.i("a3.E"))}else h=m
g=o[0]?h.length-1:0
f=o[1]
for(o=A.al(h,0,p),m=J.u(o.a),j=o.b,o=new A.P(m,j,A.f(o).i("P<1>"));o.l();){i=o.c
i=i>=0?new A.v(j+i,m.gn()):A.r(A.T())
e=i.a===g
d=e?k:0
B.a.p(s,new A.fo(f,i.b,d))
if(e)f+=k}}return s},
wE(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n",a3=new A.m8(a7),a4=a7.b,a5=a4.length,a6=a5===4
if(a6){if(1>=a5)return A.a(a4,1)
s=a4[1]
if(3>=a5)return A.a(a4,3)
r=a4[3]}else{s=null
r=null}if(!a6)throw A.e(A.Q("Pattern matching error"))
if(typeof s!=="number")return A.I(s)
a5=a7.c-s
if(typeof r!=="number")return A.I(r)
q=a3.$1(a5-r)
p=a3.$1(a5)
a5=A.V(a8)
a6=t.s
a5=A.b(["0",q,a3.$1(new A.a9(a8,a5.i("j(1)").a(new A.m6()),a5.i("a9<1,j>")).ab(0,B.I)),p],a6)
o=A.b(["1"],a6)
for(n=1;n<=a8.length;++n)o.push("/u"+n)
m=t.N
l=t.K
o=A.ag(["Type","/Encoding","Differences",o],m,l)
k=a8.length
j=A.b([],a6)
for(i=a8.length,h=0;h<a8.length;a8.length===i||(0,A.H)(a8),++h)j.push(a3.$1(a8[h].c))
g=A.ag(["Type","/Font","Subtype","/Type3","FontBBox",a5,"FontMatrix",B.c1,"Resources",B.x,"Encoding",o,"FirstChar","1","LastChar",""+k,"Widths",j],m,l)
f=new A.m7()
a5=A.b([],a6)
for(o=A.al(a8,0,t.bJ),m=J.u(o.a),l=o.b,o=new A.P(m,l,A.f(o).i("P<1>")),k=t.gS,j=k.i("aU<G.E>"),k=k.i("G.E");o.l();){i=o.c
i=i>=0?new A.v(l+i,m.gn()):A.r(A.T())
e=A.L(f.$2(i.a+1,2))
d=A.b([],a6)
for(i=new A.au(A.dN(i.b.b)),i=new A.aU(i,i.gk(0),j);i.l();){c=i.d
d.push(f.$2(c==null?k.a(c):c,4))}a5.push("<"+e+"> <"+B.a.dG(d)+">")}b=new A.bm(a2)
for(o=a2,a=0;m=a5.length,a<m;a=a0){a0=a+100
a1=B.a.bb(a5,a,Math.min(a0,m))
o=""+a1.length+" beginbfchar\n"+B.a.am(a1,"\n")+"\nendbfchar\n"
o=b.a+=o}b.a=o+"endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n"
a5=B.n.a8(b.A(0))
a6=A.b([],a6)
for(o=a8.length,m=a7.d,h=0;h<a8.length;a8.length===o||(0,A.H)(a8),++h){l=A.L(Math.max(1,B.c.ar(a8[h].c/m*1000)))
a6.push(l+" 0 0 "+q+" "+l+" "+p+" d1")}return new A.fm(g,a5,a6)},
yx(a,b){var s,r=!1
if(b.a==="BDC"){s=b.b
if(s.length>1){r=B.a.gW(s)
r=B.j.a6(A.Y(a.a,r.b,r.c))==="/EditedLine"}}return r},
pc(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a={}
a.a=null
s=a0.a
r=a0.b
a.a=r
q=A.z(t.S,t.L)
for(p=A.al(r,0,t.e),o=J.u(p.a),n=p.b,p=new A.P(o,n,A.f(p).i("P<1>")),m=s.a,l=t.t;p.l();){k=p.c
k=k>=0?new A.v(n+k,o.gn()):A.r(A.T())
j=k.a
for(k=k.b.w,i=k.length,h=0;h<k.length;k.length===i||(0,A.H)(k),++h){g=k[h]
f=s.gb7()
if(!(g>=0&&g<f.length))return A.a(f,g)
f=f[g]
e=!1
if(f.a==="BDC"){f=f.b
if(f.length>1){f=B.a.gW(f)
f=B.j.a6(A.Y(m,f.b,f.c))==="/EditedLine"}else f=e}else f=e
if(f){f=q.h(0,g)
if(f==null){f=A.b([],l)
q.m(0,g,f)}J.b_(f,j)}}}p=A.b([],t.ie)
for(o=new A.aA(q,q.$ti.i("aA<1,2>")).gq(0);o.l();){n=o.d
g=n.a
d=n.b
n=J.ab(d)
if(!B.a.h(a.a,n.gW(d)).b&&n.aw(d,1).af(0,new A.pd(a))){n=s.gb7()
if(!(g>=0&&g<n.length))return A.a(n,g)
c=A.wD(s,B.a.gR(n[g].b))
if(c!=null){b=A.wA(s,g)
if(b!=null){if(!(g<n.length))return A.a(n,g)
p.push(new A.fq([b,d,c,n[g].c]))}}}}return p},
wA(a,b){var s,r,q,p,o,n,m,l=null
for(s=a.gb7(),s=A.bK(s,b+1,l,A.V(s).c),r=s.$ti,s=new A.aU(s,s.gk(0),r.i("aU<a3.E>")),r=r.i("a3.E"),q=0,p=!1;s.l();){o=s.d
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
wD(a,b){var s,r,q,p,o,n,m,l,k,j,i,h
if(b.a!==B.aV)return null
s=A.z(t.N,t.v)
for(r=b.d,q=a.a,p=0;o=p+1,n=r.length,o<n;p+=2){if(!(p<n))return A.a(r,p)
n=r[p]
n=B.j.a6(A.Y(q,n.b,n.c))
if(!(o<r.length))return A.a(r,o)
s.m(0,n,r[o])}r=new A.m2(s,a)
s=new A.m1(s,a)
m=r.$1("/Text")
l=r.$1("/Box")
k=r.$1("/Look")
j=s.$1("/Baseline")
i=s.$1("/Size")
r=J.w(m)
h=!1
if(r.gk(m)!==0)if(r.af(m,new A.m_())){r=J.w(l)
if(r.gk(l)===4)if(r.h(l,2)>0)if(r.h(l,3)>0){r=J.w(k)
r=r.gk(k)===4&&r.h(k,0)>=0&&r.h(k,0)<3&&i>0}else r=h
else r=h
else r=h
h=r}if(!h)return null
return new A.m0(m,l,j,new A.m3(),i,s,k)},
cy:function cy(a,b,c,d,e,f,g,h,i,j){var _=this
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
jI:function jI(){},
pb:function pb(){},
p9:function p9(){},
pa:function pa(){},
p2:function p2(){},
lz:function lz(){},
m8:function m8(a){this.a=a},
m6:function m6(){},
m7:function m7(){},
pd:function pd(a){this.a=a},
m2:function m2(a,b){this.a=a
this.b=b},
m1:function m1(a,b){this.a=a
this.b=b},
m_:function m_(){},
m3:function m3(){},
m0:function m0(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
tY(a){return v.mangledGlobalNames[a]},
yi(a){var s=A.tC(a.dK(a.gk(0)).fi(),1)
return s},
tC(a,b){var s=A.w8(a,b)
return s},
w8(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
yj(a,b){var s,r,q,p=a.length
if(p>=32)return A.wu(a,b)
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
wi(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
wu(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.tl
if(c7==null)c7=$.tl=A.wi(B.w)
s=c8.length
r=J.qp(B.e.gH(c8),c8.byteOffset,s)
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
bC(a,b,c){var s,r,q,p,o,n=b.gk(b),m=b.gM(),l=a.gU(),k=l==null?null:l.gM()
if(k==null)k=a.gM()
s=a.gk(a)
if(n===1){r=a.gk(a)>2?a.ga3():a.h(0,0)
b.m(0,0,A.e2(!B.b4.C(0,k)?B.c.bk(r):r,k,m))}else if(n===2){r=s>2?a.ga3():a.h(0,0)
b.m(0,0,A.e2(!B.b4.C(0,k)?B.c.bk(r):r,k,m))
b.m(0,1,A.e2(s===2?a.h(0,1):a.gF(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.e2(a.h(0,q),k,m))
else if(s===2){p=A.e2(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.e2(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.e2(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
bD(a,b,c,d){var s,r=null,q=a.gU(),p=q==null?r:q.gM()
if(p==null)p=a.gM()
if(c==null)c=a.gM()
d=a.gk(a)
if(c===p&&d===a.gk(a)){q=a.a4()
return q}switch(c.a){case 3:s=new A.ep(new Uint8Array(d))
return A.bC(a,s,0)
case 0:return A.bC(a,new A.ek(d,0),0)
case 1:return A.bC(a,new A.em(d,0),0)
case 2:q=d<3?1:2
s=new A.eo(d,new Uint8Array(q))
return A.bC(a,s,0)
case 4:s=new A.el(new Uint16Array(d))
return A.bC(a,s,0)
case 5:s=new A.en(new Uint32Array(d))
return A.bC(a,s,0)
case 6:s=new A.ej(new Int8Array(d))
return A.bC(a,s,0)
case 7:s=new A.eh(new Int16Array(d))
return A.bC(a,s,0)
case 8:s=new A.ei(new Int32Array(d))
return A.bC(a,s,0)
case 9:s=new A.ee(new Uint16Array(d))
return A.bC(a,s,0)
case 10:s=new A.ef(new Float32Array(d))
return A.bC(a,s,0)
case 11:s=new A.eg(new Float64Array(d))
return A.bC(a,s,0)}},
ak(a){return a.gk(a)<3?a.gI():0.299*a.gI()+0.587*a.gO()+0.114*a.gN()},
cl(a){var s,r,q,p=$.qn()
p.$flags&2&&A.i(p)
p[0]=a
p=$.un()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.az==null)A.aL()
r=s>>>23&511
p=$.qH.bV()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.uU(s)},
uU(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.b.bM(o+(B.b.Z(1,s-1)-1)+(B.b.b3(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
aL(){var s,r,q,p,o,n=$.az
if(n!=null)return n
s=new Uint32Array(65536)
$.az=J.ut(B.t.gH(s),0,null)
n=new Uint16Array(512)
$.qH.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.uV(r)
n=$.az
n.toString
return n},
uV(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
yK(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
try{s=null
switch(b4){case"inspect":s=A.yt(b3,A.bv(b5.h(0,b0)))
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
J.b_(r,new A.bl(i.a(e),A.fC(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.u(l.a(n))
j=t.q
while(n.l()){o=n.gn()
i=o
i.toString
a3=J.qr(l.a(i),j)
i=a3.a
g=J.w(i)
e=g.gk(i)===3
a4=a9
a5=a9
if(e){c=a3.$ti.y[1]
q=c.a(g.h(i,0))
a4=c.a(g.h(i,1))
a5=c.a(g.h(i,2))
a5=a5}else q=a9
if(!e)A.r(A.Q(b2))
J.b_(p,new A.dJ(J.ih(q),J.ih(a4),J.ih(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.xY(b3,r,p,A.dm(n))
break
case"copyForPrinter":s=A.y6(b3,A.bv(b5.h(0,b0)))
break
case"pictureToPdf":r=A.pz(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.aj(p)
n=b5.h(0,"height")
n.toString
s=A.yE(r,A.aj(n),p)
break
case"readFields":s=A.yG(b3,A.bv(b5.h(0,b0)))
break
case"fill":r=A.bv(b5.h(0,b0))
n=A.b([],t.fT)
p=b5.h(0,"values")
p.toString
l=t.j
p=J.u(l.a(p))
while(p.l()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.w(j)
g=i.gk(j)===3
a6=a9
a7=a9
if(g){b=i.h(j,0)
a6=i.h(j,1)
a7=i.h(j,2)}else b=a9
if(!g)A.r(A.Q(b2))
b.toString
J.b_(n,new A.ew(A.at(b),A.fC(a6),A.rL(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.yf(b3,r,n,A.vu(p,l.a(j)))
break
case"readComments":s=A.yF(b3,A.bv(b5.h(0,b0)))
break
case"changeComments":r=A.bv(b5.h(0,b0))
l=A.b([],t.hd)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.u(n.a(p))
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
j=A.aT(J.qr(n.a(i),g),g)
s=A.y1(b3,r,l,j,p)
break
case"shrink":r=A.bv(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.yN(b3,r,A.at(p))
break
case"crop":r=A.bv(b5.h(0,b0))
i=A.z(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.u(n.a(p))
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
e=J.u(n.a(e))
while(e.l()){f=e.gn()
c=f
c.toString
J.b_(g,A.aj(c))}J.e6(i,j,g)}s=A.y8(b3,r,i)
break
case"readPageItems":r=A.bv(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.yH(b3,r,B.c.v(A.aj(p)))
break
case"editPages":r=A.bv(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.u(t.j.a(p))
while(p.l()){d=p.gn()
J.b_(e,A.ve(d))}s=A.yd(b3,r,e)
break
case"drawWithout":r=A.bv(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.v(A.aj(p))
c=A.a0(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.u(l.a(n))
while(n.l()){b=n.gn()
j=b
j.toString
J.b_(c,B.c.v(A.aj(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.u(l.a(n))
while(n.l()){a0=n.gn()
l=a0
l.toString
J.b_(a,A.aj(l))}n=b5.h(0,"scale")
n.toString
n=A.yc(b3,r,p,c,a,A.aj(n))
s=A.ag(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.bv(b5.h(0,b0))
p=A.fC(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.yM(b3,r,p,A.dm(n))
break
default:r=A.cK(b4,"method",a9)
s=A.r(r)}a1=s
s=A.ag(["value",a1],t.N,t.X)
return s}catch(a8){s=A.aH(a8)
if(s instanceof A.K){a2=s
s=a2
return A.ag(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.pt.prototype={}
J.hd.prototype={
S(a,b){return a===b},
gG(a){return A.eV(a)},
A(a){return"Instance of '"+A.hu(a)+"'"},
gai(a){return A.cf(A.pS(this))}}
J.hf.prototype={
A(a){return String(a)},
gG(a){return a?519018:218159},
gai(a){return A.cf(t.y)},
$ia4:1,
$ip:1}
J.eD.prototype={
S(a,b){return null==b},
A(a){return"null"},
gG(a){return 0},
$ia4:1,
$iaw:1}
J.eF.prototype={$iaf:1}
J.cr.prototype={
gG(a){return 0},
A(a){return String(a)}}
J.hs.prototype={}
J.c9.prototype={}
J.bV.prototype={
A(a){var s=a[$.u1()]
if(s==null)s=a[$.ib()]
if(s==null)return this.fA(a)
return"JavaScript function for "+J.ch(s)},
$ibS:1}
J.dE.prototype={
gG(a){return 0},
A(a){return String(a)}}
J.dF.prototype={
gG(a){return 0},
A(a){return String(a)}}
J.y.prototype={
co(a,b){return new A.bL(a,A.V(a).i("@<1>").K(b).i("bL<1,2>"))},
p(a,b){A.V(a).c.a(b)
a.$flags&1&&A.i(a,29)
a.push(b)},
iF(a,b){a.$flags&1&&A.i(a,"removeAt",1)
if(b<0||b>=a.length)throw A.e(A.ji(b,null))
return a.splice(b,1)[0]},
dB(a,b,c){A.V(a).c.a(c)
a.$flags&1&&A.i(a,"insert",2)
if(b<0||b>a.length)throw A.e(A.ji(b,null))
a.splice(b,0,c)},
bn(a,b,c){var s,r,q
A.V(a).i("d<1>").a(c)
a.$flags&2&&A.i(a,"setAll")
A.vo(b,0,a.length,"index")
for(s=J.u(c);s.l();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
dM(a,b){A.V(a).i("p(1)").a(b)
a.$flags&1&&A.i(a,16)
this.hB(a,b,!0)},
hB(a,b,c){var s,r,q,p,o
A.V(a).i("p(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.e(A.a6(a))}o=s.length
if(o===r)return
this.sk(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
by(a,b){var s=A.V(a)
return new A.a2(a,s.i("p(1)").a(b),s.i("a2<1>"))},
cq(a,b,c){var s=A.V(a)
return new A.bP(a,s.K(c).i("d<1>(2)").a(b),s.i("@<1>").K(c).i("bP<1,2>"))},
E(a,b){var s
A.V(a).i("d<1>").a(b)
a.$flags&1&&A.i(a,"addAll",2)
if(Array.isArray(b)){this.fJ(a,b)
return}for(s=J.u(b);s.l();)a.push(s.gn())},
fJ(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.a6(a))
for(r=0;r<s;++r)a.push(b[r])},
bC(a){a.$flags&1&&A.i(a,"clear","clear")
a.length=0},
a5(a,b){var s,r
A.V(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.e(A.a6(a))}},
aS(a,b,c){var s=A.V(a)
return new A.a9(a,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("a9<1,2>"))},
am(a,b){var s,r=A.eH(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.L(a[s]))
return r.join(b)},
dG(a){return this.am(a,"")},
cG(a,b){return A.bK(a,0,A.i4(b,"count",t.S),A.V(a).c)},
aw(a,b){return A.bK(a,b,null,A.V(a).c)},
ab(a,b){var s,r,q
A.V(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.e(A.T())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.e(A.a6(a))}return r},
cu(a,b,c,d){var s,r,q
d.a(b)
A.V(a).K(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.e(A.a6(a))}return r},
a0(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
bb(a,b,c){var s=a.length
if(b>s)throw A.e(A.ar(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.e(A.ar(c,b,s,"end",null))
if(b===c)return A.b([],A.V(a))
return A.b(a.slice(b,c),A.V(a))},
cO(a,b){return this.bb(a,b,null)},
gW(a){if(a.length>0)return a[0]
throw A.e(A.T())},
gR(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.T())},
gcM(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.e(A.T())
throw A.e(A.uW())},
ac(a,b,c,d,e){var s,r,q,p
A.V(a).i("d<1>").a(d)
a.$flags&2&&A.i(a,5)
A.c0(b,c,a.length)
s=c-b
if(s===0)return
A.aC(e,"skipCount")
r=A.f(d)
r=A.eb(J.dv(d.a,e),r.c,r.y[1])
r=A.q(r,A.f(r).i("d.E"))
r.$flags=1
q=r
if(s>q.length)throw A.e(A.qK())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
aF(a,b,c,d){var s,r,q=A.V(a)
q.i("1?").a(d)
a.$flags&2&&A.i(a,"fillRange")
A.c0(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
a_(a,b){var s,r
A.V(a).i("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.a6(a))}return!1},
af(a,b){var s,r
A.V(a).i("p(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.a6(a))}return!0},
gff(a){return new A.bd(a,A.V(a).i("bd<1>"))},
ak(a,b){var s,r,q,p,o,n=A.V(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.i(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.wV()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.aO()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.e1(b,2))
if(p>0)this.hC(a,p)},
bo(a){return this.ak(a,null)},
hC(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bH(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.E(a[s],b))return s}return-1},
C(a,b){var s
for(s=0;s<a.length;++s)if(J.E(a[s],b))return!0
return!1},
gJ(a){return a.length===0},
A(a){return A.ps(a,"[","]")},
gq(a){return new J.cL(a,a.length,A.V(a).i("cL<1>"))},
gG(a){return A.eV(a)},
gk(a){return a.length},
sk(a,b){a.$flags&1&&A.i(a,"set length","change the length of")
if(b<0)throw A.e(A.ar(b,0,null,"newLength",null))
if(b>a.length)A.V(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.e(A.i5(a,b))
return a[b]},
m(a,b,c){A.V(a).c.a(c)
a.$flags&2&&A.i(a)
if(!(b>=0&&b<a.length))throw A.e(A.i5(a,b))
a[b]=c},
$iaI:1,
$iF:1,
$id:1,
$im:1}
J.he.prototype={
iO(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.hu(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.iQ.prototype={}
J.cL.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.H(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iB:1}
J.cR.prototype={
ah(a,b){var s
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
aL(a){var s,r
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
V(a,b,c){if(this.ah(b,c)>0)throw A.e(A.cH(b))
if(this.ah(a,b)<0)return b
if(this.ah(a,c)>0)return c
return a},
an(a,b){var s
if(b>20)throw A.e(A.ar(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcC(a))return"-"+s
return s},
fh(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.e(A.ar(b,2,36,"radix",null))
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
return this.eE(a,b)},
a1(a,b){return(a|0)===a?a/b|0:this.eE(a,b)},
eE(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.aD("Result of truncating division is "+A.L(s)+": "+A.L(a)+" ~/ "+b))},
Z(a,b){if(b<0)throw A.e(A.cH(b))
return b>31?0:a<<b>>>0},
bt(a,b){return b>31?0:a<<b>>>0},
bM(a,b){var s
if(b<0)throw A.e(A.cH(b))
if(a>0)s=this.bu(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
B(a,b){var s
if(a>0)s=this.bu(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
b3(a,b){if(0>b)throw A.e(A.cH(b))
return this.bu(a,b)},
bu(a,b){return b>31?0:a>>>b},
gai(a){return A.cf(t.q)},
$ib6:1,
$ij:1,
$ix:1}
J.dD.prototype={
fp(a){return-a},
geZ(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a1(q,4294967296)
s+=32}return s-Math.clz32(q)},
gai(a){return A.cf(t.S)},
$ia4:1,
$ic:1}
J.eE.prototype={
gai(a){return A.cf(t.V)},
$ia4:1}
J.cp.prototype={
eN(a,b){return new A.hW(b,a,0)},
f4(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.av(a,r-s)},
ft(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.cS){s=b.e
s=!(s==null?b.e=b.fV():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.h2(a,b)}},
h2(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.ph(b,a),s=s.gq(s),r=0,q=1;s.l();){p=s.gn()
o=p.gcN()
n=p.gcp()
q=n-o
if(q===0&&r===o)continue
B.a.p(m,this.bp(a,r,o))
r=n}if(r<a.length||q>0)B.a.p(m,this.av(a,r))
return m},
dS(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bp(a,b,c){return a.substring(b,A.c0(b,c,a.length))},
av(a,b){return this.bp(a,b,null)},
dO(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.v_(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.v0(p,r):o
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
iu(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
C(a,b){return A.yO(a,b,0)},
ah(a,b){var s
A.at(b)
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
gai(a){return A.cf(t.N)},
gk(a){return a.length},
h(a,b){if(b>=a.length)throw A.e(A.i5(a,b))
return a[b]},
$iaI:1,
$ia4:1,
$ib6:1,
$ij8:1,
$in:1}
A.dc.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.w(b)
r=s.gk(b)
if(r===0)return
q=l.a+r
if(l.b.length<q)l.ee(q)
if(t.p.b(b))B.e.aq(l.b,l.a,q,b)
else for(p=0;p<r;++p){o=l.b
n=l.a+p
m=s.h(b,p)
o.$flags&2&&A.i(o)
if(!(n>=0&&n<o.length))return A.a(o,n)
o[n]=m}l.a=q},
hW(a){var s=this,r=s.b,q=s.a
if(r.length===q)s.ee(q)
r=s.b
q=s.a
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=a
s.a=q+1},
ee(a){var s,r,q,p=a*2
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
b8(){var s,r=this
if(r.a===0)return $.dt()
s=J.bs(B.e.gH(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dt()
return s},
gk(a){return this.a},
$ipp:1}
A.cz.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.J(b))
B.a.p(this.b,s)
this.a=this.a+s.length},
b8(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dt()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.bC(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.H)(s),++o,p=m){n=s[o]
m=p+n.length
B.e.aq(q,p,m,n)}l.a=0
B.a.bC(s)
return q},
gk(a){return this.a},
$ipp:1}
A.cA.prototype={
gq(a){return new A.ec(J.u(this.gaW()),A.f(this).i("ec<1,2>"))},
gk(a){return J.ap(this.gaW())},
gJ(a){return J.qw(this.gaW())},
aw(a,b){var s=A.f(this)
return A.eb(J.dv(this.gaW(),b),s.c,s.y[1])},
a0(a,b){return A.f(this).y[1].a(J.ie(this.gaW(),b))},
gW(a){return A.f(this).y[1].a(J.du(this.gaW()))},
gR(a){return A.f(this).y[1].a(J.pl(this.gaW()))},
C(a,b){return J.qt(this.gaW(),b)},
A(a){return J.ch(this.gaW())}}
A.ec.prototype={
l(){return this.a.l()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iB:1}
A.cM.prototype={
gaW(){return this.a}}
A.f6.prototype={$iF:1}
A.f5.prototype={
h(a,b){return this.$ti.y[1].a(J.W(this.a,b))},
m(a,b,c){var s=this.$ti
J.e6(this.a,b,s.c.a(s.y[1].a(c)))},
sk(a,b){J.uA(this.a,b)},
p(a,b){var s=this.$ti
J.b_(this.a,s.c.a(s.y[1].a(b)))},
ak(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.k6(this,b)
J.qx(this.a,s)},
ac(a,b,c,d,e){var s=this.$ti
J.uB(this.a,b,c,A.eb(s.i("d<2>").a(d),s.y[1],s.c),e)},
aq(a,b,c,d){return this.ac(0,b,c,d,0)},
$iF:1,
$im:1}
A.k6.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.bL.prototype={
co(a,b){return new A.bL(this.a,this.$ti.i("@<1>").K(b).i("bL<1,2>"))},
gaW(){return this.a}}
A.bF.prototype={
dr(a,b,c){return new A.bF(this.a,this.$ti.i("@<1,2>").K(b).K(c).i("bF<1,2,3,4>"))},
u(a){return this.a.u(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
E(a,b){var s=this.$ti
this.a.E(0,new A.bF(s.i("A<3,4>").a(b),s.i("bF<3,4,1,2>")))},
ag(a,b){return this.$ti.i("4?").a(this.a.ag(0,b))},
a5(a,b){this.a.a5(0,new A.iq(this,this.$ti.i("~(3,4)").a(b)))},
ga7(){var s=this.$ti
return A.eb(this.a.ga7(),s.c,s.y[2])},
gau(){var s=this.$ti
return A.eb(this.a.gau(),s.y[1],s.y[3])},
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gaR(){var s=this.a.gaR(),r=this.$ti.i("Z<3,4>"),q=A.f(s)
return A.j_(s,q.K(r).i("1(d.E)").a(new A.ip(this)),q.i("d.E"),r)}}
A.iq.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.ip.prototype={
$1(a){var s=this.a.$ti
s.i("Z<1,2>").a(a)
return new A.Z(s.y[2].a(a.a),s.y[3].a(a.b),s.i("Z<3,4>"))},
$S(){return this.a.$ti.i("Z<3,4>(Z<1,2>)")}}
A.cq.prototype={
A(a){return"LateInitializationError: "+this.a}}
A.au.prototype={
gk(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.jk.prototype={}
A.F.prototype={}
A.a3.prototype={
gq(a){var s=this
return new A.aU(s,s.gk(s),A.f(s).i("aU<a3.E>"))},
gJ(a){return this.gk(this)===0},
gW(a){if(this.gk(this)===0)throw A.e(A.T())
return this.a0(0,0)},
gR(a){var s=this
if(s.gk(s)===0)throw A.e(A.T())
return s.a0(0,s.gk(s)-1)},
C(a,b){var s,r=this,q=r.gk(r)
for(s=0;s<q;++s){if(J.E(r.a0(0,s),b))return!0
if(q!==r.gk(r))throw A.e(A.a6(r))}return!1},
af(a,b){var s,r,q=this
A.f(q).i("p(a3.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(!b.$1(q.a0(0,r)))return!1
if(s!==q.gk(q))throw A.e(A.a6(q))}return!0},
a_(a,b){var s,r,q=this
A.f(q).i("p(a3.E)").a(b)
s=q.gk(q)
for(r=0;r<s;++r){if(b.$1(q.a0(0,r)))return!0
if(s!==q.gk(q))throw A.e(A.a6(q))}return!1},
am(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.L(p.a0(0,0))
if(o!==p.gk(p))throw A.e(A.a6(p))
for(r=s,q=1;q<o;++q){r=r+b+A.L(p.a0(0,q))
if(o!==p.gk(p))throw A.e(A.a6(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.L(p.a0(0,q))
if(o!==p.gk(p))throw A.e(A.a6(p))}return r.charCodeAt(0)==0?r:r}},
by(a,b){return this.fz(0,A.f(this).i("p(a3.E)").a(b))},
aS(a,b,c){var s=A.f(this)
return new A.a9(this,s.K(c).i("1(a3.E)").a(b),s.i("@<a3.E>").K(c).i("a9<1,2>"))},
ab(a,b){var s,r,q,p=this
A.f(p).i("a3.E(a3.E,a3.E)").a(b)
s=p.gk(p)
if(s===0)throw A.e(A.T())
r=p.a0(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.a0(0,q))
if(s!==p.gk(p))throw A.e(A.a6(p))}return r},
aw(a,b){return A.bK(this,b,null,A.f(this).i("a3.E"))},
aZ(a,b){var s=A.q(this,A.f(this).i("a3.E"))
return s},
bw(a){return this.aZ(0,!0)}}
A.c4.prototype={
dU(a,b,c,d){var s,r=this.b
A.aC(r,"start")
s=this.c
if(s!=null){A.aC(s,"end")
if(r>s)throw A.e(A.ar(r,0,s,"start",null))}},
gh7(){var s=J.ap(this.a),r=this.c
if(r==null||r>s)return s
return r},
ghM(){var s=J.ap(this.a),r=this.b
if(r>s)return s
return r},
gk(a){var s,r=J.ap(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a0(a,b){var s=this,r=s.ghM()+b
if(b<0||r>=s.gh7())throw A.e(A.h9(b,s.gk(0),s,null,"index"))
return J.ie(s.a,r)},
aw(a,b){var s,r,q=this
A.aC(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.bO(q.$ti.i("bO<1>"))
return A.bK(q.a,s,r,q.$ti.c)},
cG(a,b){var s,r,q,p=this
A.aC(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.bK(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.bK(p.a,r,q,p.$ti.c)}},
aZ(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.w(n),l=m.gk(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.iP(0,n):J.qN(0,n)}r=A.eH(s,m.a0(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.m(r,q,m.a0(n,o+q))
if(m.gk(n)<l)throw A.e(A.a6(p))}return r},
bw(a){return this.aZ(0,!0)}}
A.aU.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.w(q),o=p.gk(q)
if(r.b!==o)throw A.e(A.a6(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a0(q,s);++r.c
return!0},
$iB:1}
A.bY.prototype={
gq(a){var s=this.a
return new A.cV(s.gq(s),this.b,A.f(this).i("cV<1,2>"))},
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
A.bN.prototype={$iF:1}
A.cV.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iB:1}
A.a9.prototype={
gk(a){return J.ap(this.a)},
a0(a,b){return this.b.$1(J.ie(this.a,b))}}
A.a2.prototype={
gq(a){return new A.bz(J.u(this.a),this.b,this.$ti.i("bz<1>"))},
aS(a,b,c){var s=this.$ti
return new A.bY(this,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("bY<1,2>"))}}
A.bz.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iB:1}
A.bP.prototype={
gq(a){return new A.ev(J.u(this.a),this.b,B.as,this.$ti.i("ev<1,2>"))}}
A.ev.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
l(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.l();){q.d=null
if(s.l()){q.c=null
p=J.u(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iB:1}
A.f1.prototype={
gq(a){return new A.db(J.u(this.a),this.b,this.$ti.i("db<1>"))}}
A.db.prototype={
l(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.l()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iB:1}
A.c3.prototype={
aw(a,b){A.e8(b,"count",t.S)
A.aC(b,"count")
return new A.c3(this.a,this.b+b,A.f(this).i("c3<1>"))},
gq(a){var s=this.a
return new A.eZ(s.gq(s),this.b,A.f(this).i("eZ<1>"))}}
A.dB.prototype={
gk(a){var s=this.a,r=s.gk(s)-this.b
if(r>=0)return r
return 0},
aw(a,b){A.e8(b,"count",t.S)
A.aC(b,"count")
return new A.dB(this.a,this.b+b,this.$ti)},
$iF:1}
A.eZ.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gn(){return this.a.gn()},
$iB:1}
A.bO.prototype={
gq(a){return B.as},
gJ(a){return!0},
gk(a){return 0},
gW(a){throw A.e(A.T())},
gR(a){throw A.e(A.T())},
a0(a,b){throw A.e(A.ar(b,0,0,"index",null))},
C(a,b){return!1},
af(a,b){this.$ti.i("p(1)").a(b)
return!0},
a_(a,b){this.$ti.i("p(1)").a(b)
return!1},
by(a,b){this.$ti.i("p(1)").a(b)
return this},
aS(a,b,c){this.$ti.K(c).i("1(2)").a(b)
return new A.bO(c.i("bO<0>"))},
aw(a,b){A.aC(b,"count")
return this},
aZ(a,b){var s=J.iP(0,this.$ti.c)
return s},
bw(a){return this.aZ(0,!0)}}
A.es.prototype={
l(){return!1},
gn(){throw A.e(A.T())},
$iB:1}
A.cP.prototype={
gk(a){return J.ap(this.a)},
gJ(a){return J.qw(this.a)},
gW(a){return new A.v(this.b,J.du(this.a))},
a0(a,b){return new A.v(b+this.b,J.ie(this.a,b))},
C(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.dn(s)){A.l(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.ba()
n=J.dv(this.a,p-this.b)
q=n.gq(n)
return q.l()&&J.E(q.gn(),o)}return!1},
aw(a,b){A.e8(b,"count",t.S)
A.aC(b,"count")
return new A.cP(J.dv(this.a,b),b+this.b,A.f(this).i("cP<1>"))},
gq(a){return new A.P(J.u(this.a),this.b,A.f(this).i("P<1>"))}}
A.dA.prototype={
gR(a){var s,r=this.a,q=J.w(r),p=q.gk(r)
if(p<=0)throw A.e(A.T())
s=q.gR(r)
if(p!==q.gk(r))throw A.e(A.a6(this))
return new A.v(p-1+this.b,s)},
C(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.dn(s)){A.l(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.ba()
q=o-this.b
m=this.a
p=J.w(m)
return q<p.gk(m)&&J.E(p.a0(m,q),n)}return!1},
aw(a,b){A.e8(b,"count",t.S)
A.aC(b,"count")
return new A.dA(J.dv(this.a,b),this.b+b,this.$ti)},
$iF:1}
A.P.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.v(this.b+s,this.a.gn()):A.r(A.T())},
$iB:1}
A.ae.prototype={
sk(a,b){throw A.e(A.aD("Cannot change the length of a fixed-length list"))},
p(a,b){A.ah(a).i("ae.E").a(b)
throw A.e(A.aD("Cannot add to a fixed-length list"))}}
A.by.prototype={
m(a,b,c){A.f(this).i("by.E").a(c)
throw A.e(A.aD("Cannot modify an unmodifiable list"))},
sk(a,b){throw A.e(A.aD("Cannot change the length of an unmodifiable list"))},
p(a,b){A.f(this).i("by.E").a(b)
throw A.e(A.aD("Cannot add to an unmodifiable list"))},
ak(a,b){A.f(this).i("c(by.E,by.E)?").a(b)
throw A.e(A.aD("Cannot modify an unmodifiable list"))},
ac(a,b,c,d,e){A.f(this).i("d<by.E>").a(d)
throw A.e(A.aD("Cannot modify an unmodifiable list"))},
aq(a,b,c,d){return this.ac(0,b,c,d,0)}}
A.dP.prototype={}
A.bd.prototype={
gk(a){return J.ap(this.a)},
a0(a,b){var s=this.a,r=J.w(s)
return r.a0(s,r.gk(s)-1-b)}}
A.fA.prototype={}
A.v.prototype={$r:"+(1,2)",$s:1}
A.fg.prototype={$r:"+after,before(1,2)",$s:2}
A.cC.prototype={$r:"+bounds,type(1,2)",$s:3}
A.fh.prototype={$r:"+box,id(1,2)",$s:4}
A.fi.prototype={$r:"+bytes,dictionary(1,2)",$s:5}
A.fj.prototype={$r:"+dictionary,jpeg(1,2)",$s:6}
A.dh.prototype={$r:"+dots,jpeg(1,2)",$s:7}
A.dU.prototype={$r:"+height,width(1,2)",$s:8}
A.fk.prototype={$r:"+isAfterGap,places(1,2)",$s:9}
A.di.prototype={$r:"+(1,2,3)",$s:10}
A.fl.prototype={$r:"+above,number,object(1,2,3)",$s:11}
A.dj.prototype={$r:"+above,page,value(1,2,3)",$s:12}
A.dV.prototype={$r:"+bytes,filter,number(1,2,3)",$s:13}
A.fm.prototype={$r:"+dictionary,names,shapes(1,2,3)",$s:14}
A.cd.prototype={$r:"+end,start,text(1,2,3)",$s:15}
A.dW.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:16}
A.dk.prototype={$r:"+font,isDownward,scale(1,2,3)",$s:17}
A.fn.prototype={$r:"+line,picture,rect(1,2,3)",$s:18}
A.fo.prototype={$r:"+start,unicode,width(1,2,3)",$s:19}
A.fp.prototype={$r:"+end,first,pieces,start(1,2,3,4)",$s:20}
A.fq.prototype={$r:"+end,ids,line,start(1,2,3,4)",$s:21}
A.fr.prototype={$r:"+isRightToLeft,left,right,text(1,2,3,4)",$s:22}
A.fs.prototype={
gk(a){return this.a[1]},
$r:"+file,length,pages,password,sum(1,2,3,4,5)",
$s:23}
A.dy.prototype={
dr(a,b,c){var s=A.f(this)
return A.qU(this,s.c,s.y[1],b,c)},
gJ(a){return this.gk(this)===0},
A(a){return A.pw(this)},
m(a,b,c){var s=A.f(this)
s.c.a(b)
s.y[1].a(c)
A.pq()},
ag(a,b){A.pq()},
E(a,b){A.f(this).i("A<1,2>").a(b)
A.pq()},
gaR(){return new A.cD(this.ic(),A.f(this).i("cD<Z<1,2>>"))},
ic(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaR(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.ga7(),o=o.gq(o),n=A.f(s),m=n.y[1],n=n.i("Z<1,2>")
case 2:if(!o.l()){r=3
break}l=o.gn()
k=s.h(0,l)
r=4
return a.b=new A.Z(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
fd(a,b,c,d){var s=A.z(c,d)
this.a5(0,new A.iw(this,A.f(this).K(c).K(d).i("Z<1,2>(3,4)").a(b),s))
return s},
$iA:1}
A.iw.prototype={
$2(a,b){var s=A.f(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.f(this.a).i("~(1,2)")}}
A.ax.prototype={
gk(a){return this.b.length},
geh(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
u(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.u(b))return null
return this.b[this.a[b]]},
a5(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.geh()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
ga7(){return new A.df(this.geh(),this.$ti.i("df<1>"))},
gau(){return new A.df(this.b,this.$ti.i("df<2>"))}}
A.df.prototype={
gk(a){return this.a.length},
gJ(a){return 0===this.a.length},
gq(a){var s=this.a
return new A.ca(s,s.length,this.$ti.i("ca<1>"))}}
A.ca.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iB:1}
A.bH.prototype={
be(){var s=this,r=s.$map
if(r==null){r=new A.cT(s.$ti.i("cT<1,2>"))
A.tA(s.a,r)
s.$map=r}return r},
u(a){return this.be().u(a)},
h(a,b){return this.be().h(0,b)},
a5(a,b){this.$ti.i("~(1,2)").a(b)
this.be().a5(0,b)},
ga7(){var s=this.be()
return new A.a_(s,A.f(s).i("a_<1>"))},
gau(){var s=this.be()
return new A.aB(s,A.f(s).i("aB<2>"))},
gk(a){return this.be().a}}
A.dz.prototype={
p(a,b){A.f(this).c.a(b)
A.uN()}}
A.aS.prototype={
gk(a){return this.b},
gJ(a){return this.b===0},
gc3(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.ca(s,s.length,r.$ti.i("ca<1>"))},
C(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
dN(a){return A.aT(this,this.$ti.c)}}
A.bj.prototype={
gk(a){return this.a.length},
gJ(a){return this.a.length===0},
gc3(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.ca(s,s.length,this.$ti.i("ca<1>"))},
be(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cT(o.$ti.i("cT<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.H)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
C(a,b){return this.be().u(b)},
dN(a){return A.aT(this,this.$ti.c)}}
A.hc.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.bU&&this.a.S(0,b.a)&&A.q7(this)===A.q7(b)},
gG(a){return A.hn(this.a,A.q7(this),B.y,B.y)},
A(a){var s=B.a.am([A.cf(this.$ti.c)],", ")
return this.a.A(0)+" with "+("<"+s+">")}}
A.bU.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.yv(A.nl(this.a),this.$ti)}}
A.jd.prototype={
$0(){return B.c.bk(1000*this.a.now())},
$S:11}
A.eY.prototype={}
A.jA.prototype={
aY(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.eT.prototype={
A(a){return"Null check operator used on a null value"}}
A.hh.prototype={
A(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.hF.prototype={
A(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.j1.prototype={
A(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.eu.prototype={}
A.fu.prototype={
A(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$icw:1}
A.aR.prototype={
A(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.tZ(r==null?"unknown":r)+"'"},
$ibS:1,
giQ(){return this},
$C:"$1",
$R:1,
$D:null}
A.fQ.prototype={$C:"$0",$R:0}
A.fR.prototype={$C:"$2",$R:2}
A.hD.prototype={}
A.hC.prototype={
A(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.tZ(s)+"'"}}
A.dx.prototype={
S(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dx))return!1
return this.$_target===b.$_target&&this.a===b.a},
gG(a){return(A.fK(this.a)^A.eV(this.$_target))>>>0},
A(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.hu(this.a)+"'")}}
A.hy.prototype={
A(a){return"RuntimeError: "+this.a}}
A.bk.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
ga7(){return new A.a_(this,A.f(this).i("a_<1>"))},
gau(){return new A.aB(this,A.f(this).i("aB<2>"))},
gaR(){return new A.aA(this,A.f(this).i("aA<1,2>"))},
u(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.io(a)},
io(a){var s=this.d
if(s==null)return!1
return this.c1(this.dW(s,a),a)>=0},
E(a,b){A.f(this).i("A<1,2>").a(b).a5(0,new A.iS(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.ip(b)},
ip(a){var s,r,q=this.d
if(q==null)return null
s=this.dW(q,a)
r=this.c1(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.f(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.dV(s==null?q.b=q.d6():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.dV(r==null?q.c=q.d6():r,b,c)}else q.ir(b,c)},
ir(a,b){var s,r,q,p,o=this,n=A.f(o)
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
if(typeof b=="string")return s.ew(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.ew(s.c,b)
else return s.iq(b)},
iq(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cB(a)
r=n[s]
q=o.c1(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.eI(p)
if(r.length===0)delete n[s]
return p.b},
a5(a,b){var s,r,q=this
A.f(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.a6(q))
s=s.c}},
dV(a,b,c){var s,r=A.f(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.d7(b,c)
else s.b=c},
ew(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.eI(s)
delete a[b]
return s.b},
el(){this.r=this.r+1&1073741823},
d7(a,b){var s=this,r=A.f(s),q=new A.iV(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.el()
return q},
eI(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.el()},
cB(a){return J.b5(a)&1073741823},
dW(a,b){return a[this.cB(b)]},
c1(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.E(a[r].a,b))return r
return-1},
A(a){return A.pw(this)},
d6(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ipv:1}
A.iS.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.f(this.a).i("~(1,2)")}}
A.iV.prototype={}
A.a_.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.U(s,s.r,s.e,this.$ti.i("U<1>"))},
C(a,b){return this.a.u(b)},
a5(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.e(A.a6(s))
r=r.c}}}
A.U.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a6(q))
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
return new A.aJ(s,s.r,s.e,this.$ti.i("aJ<1>"))},
a5(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.e(A.a6(s))
r=r.c}}}
A.aJ.prototype={
gn(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a6(q))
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
return new A.cU(s,s.r,s.e,this.$ti.i("cU<1,2>"))}}
A.cU.prototype={
gn(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.a6(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.Z(s.a,s.b,r.$ti.i("Z<1,2>"))
r.c=s.c
return!0}},
$iB:1}
A.cT.prototype={
cB(a){return A.y4(a)&1073741823},
c1(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.E(a[r].a,b))return r
return-1}}
A.o8.prototype={
$1(a){return this.a(a)},
$S:77}
A.o9.prototype={
$2(a,b){return this.a(a,b)},
$S:99}
A.oa.prototype={
$1(a){return this.a(A.at(a))},
$S:66}
A.a5.prototype={
A(a){return this.eG(!1)},
eG(a){var s,r,q,p,o,n=this.hd(),m=this.ce(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.rh(o):l+A.L(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
hd(){var s,r=this.$s
while($.kJ.length<=r)B.a.p($.kJ,null)
s=$.kJ[r]
if(s==null){s=this.fU()
B.a.m($.kJ,r,s)}return s},
fU(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.iO(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(j,q,r[s])}}j=A.v4(j,!1,k)
j.$flags=3
return j}}
A.b1.prototype={
ce(){return[this.a,this.b]},
S(a,b){if(b==null)return!1
return b instanceof A.b1&&this.$s===b.$s&&J.E(this.a,b.a)&&J.E(this.b,b.b)},
gG(a){return A.hn(this.$s,this.a,this.b,B.y)}}
A.aX.prototype={
ce(){return[this.a,this.b,this.c]},
S(a,b){var s=this
if(b==null)return!1
return b instanceof A.aX&&s.$s===b.$s&&J.E(s.a,b.a)&&J.E(s.b,b.b)&&J.E(s.c,b.c)},
gG(a){var s=this
return A.hn(s.$s,s.a,s.b,s.c)}}
A.cc.prototype={
ce(){return this.a},
S(a,b){if(b==null)return!1
return b instanceof A.cc&&this.$s===b.$s&&A.vT(this.a,b.a)},
gG(a){return A.hn(this.$s,A.C(this.a),B.y,B.y)}}
A.cS.prototype={
A(a){return"RegExp/"+this.a+"/"+this.b.flags},
gem(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.qP(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
fV(){var s,r=this.a
if(!B.h.C(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
dz(a){var s=this.b.exec(a)
if(s==null)return null
return new A.fb(s)},
eN(a,b){return new A.hH(this,b,0)},
ha(a,b){var s,r=this.gem()
if(r==null)r=A.fB(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.fb(s)},
$ij8:1,
$ivp:1}
A.fb.prototype={
gcN(){return this.b.index},
gcp(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$idG:1,
$ieX:1}
A.hH.prototype={
gq(a){return new A.hI(this.a,this.b,this.c)}}
A.hI.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.ha(l,s)
if(p!=null){m.d=p
o=p.gcp()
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
A.f0.prototype={
gcp(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.e(A.ji(b,null))
return this.c},
$idG:1,
gcN(){return this.a}}
A.hW.prototype={
gq(a){return new A.hX(this.a,this.b,this.c)},
gW(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.f0(r,s)
throw A.e(A.T())}}
A.hX.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.f0(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iB:1}
A.k7.prototype={
bV(){var s=this.b
if(s===this)throw A.e(A.iT(""))
return s}}
A.cs.prototype={
gai(a){return B.dF},
cn(a,b,c){A.bB(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
eV(a){return this.cn(a,0,null)},
eT(a,b,c){A.bB(a,b,c)
if(c==null)c=B.b.a1(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cm(a,b,c){A.bB(a,b,c)
if(c==null)c=B.b.a1(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
eU(a){return this.cm(a,0,null)},
cl(a,b,c){A.bB(a,b,c)
c=B.b.a1(a.byteLength-b,4)
return new Float32Array(a,b,c)},
eR(a){return this.cl(a,0,null)},
hX(a,b,c){A.bB(a,b,c)
c=B.b.a1(a.byteLength-b,8)
return new Float64Array(a,b,c)},
eS(a){return this.hX(a,0,null)},
ck(a,b,c){A.bB(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
eP(a){return this.ck(a,0,null)},
$ia4:1,
$ics:1,
$ie9:1}
A.dH.prototype={$idH:1}
A.eO.prototype={
gH(a){if(((a.$flags|0)&2)!==0)return new A.i1(a.buffer)
else return a.buffer},
hq(a,b,c,d){var s=A.ar(b,0,c,d,null)
throw A.e(s)},
e2(a,b,c,d){if(b>>>0!==b||b>c)this.hq(a,b,c,d)}}
A.i1.prototype={
cn(a,b,c){var s=A.qW(this.a,b,c)
s.$flags=3
return s},
eV(a){return this.cn(0,0,null)},
eT(a,b,c){var s=A.vb(this.a,b,c)
s.$flags=3
return s},
cm(a,b,c){var s=A.vc(this.a,b,c)
s.$flags=3
return s},
eU(a){return this.cm(0,0,null)},
cl(a,b,c){var s=A.v9(this.a,b,c)
s.$flags=3
return s},
eR(a){return this.cl(0,0,null)},
eS(a){var s=A.va(this.a,0,null)
s.$flags=3
return s},
ck(a,b,c){var s=A.v7(this.a,b,c)
s.$flags=3
return s},
eP(a){return this.ck(0,0,null)},
$ie9:1}
A.eI.prototype={
gai(a){return B.dG},
$ia4:1,
$ipo:1}
A.aK.prototype={
gk(a){return a.length},
ez(a,b,c,d,e){var s,r,q=a.length
this.e2(a,b,q,"start")
this.e2(a,c,q,"end")
if(b>c)throw A.e(A.ar(b,0,c,null,null))
s=c-b
if(e<0)throw A.e(A.aQ(e,null))
r=d.length
if(r-e<s)throw A.e(A.Q("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaI:1,
$iba:1}
A.ct.prototype={
h(a,b){A.ce(b,a,a.length)
return a[b]},
m(a,b,c){A.a7(c)
a.$flags&2&&A.i(a)
A.ce(b,a,a.length)
a[b]=c},
ac(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.i(a,5)
if(t.dQ.b(d)){this.ez(a,b,c,d,e)
return}this.dT(a,b,c,d,e)},
aq(a,b,c,d){return this.ac(a,b,c,d,0)},
$iF:1,
$id:1,
$im:1}
A.bb.prototype={
m(a,b,c){A.l(c)
a.$flags&2&&A.i(a)
A.ce(b,a,a.length)
a[b]=c},
ac(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.i(a,5)
if(t.aj.b(d)){this.ez(a,b,c,d,e)
return}this.dT(a,b,c,d,e)},
aq(a,b,c,d){return this.ac(a,b,c,d,0)},
$iF:1,
$id:1,
$im:1}
A.eJ.prototype={
gai(a){return B.dH},
$ia4:1,
$iiB:1}
A.eK.prototype={
gai(a){return B.dI},
$ia4:1,
$iiC:1}
A.eL.prototype={
gai(a){return B.dJ},
h(a,b){A.ce(b,a,a.length)
return a[b]},
$ia4:1,
$iiK:1}
A.eM.prototype={
gai(a){return B.dK},
h(a,b){A.ce(b,a,a.length)
return a[b]},
$ia4:1,
$iiL:1}
A.eN.prototype={
gai(a){return B.dL},
h(a,b){A.ce(b,a,a.length)
return a[b]},
$ia4:1,
$iiM:1}
A.eP.prototype={
gai(a){return B.dN},
h(a,b){A.ce(b,a,a.length)
return a[b]},
$ia4:1,
$ijC:1}
A.eQ.prototype={
gai(a){return B.dO},
h(a,b){A.ce(b,a,a.length)
return a[b]},
$ia4:1,
$idO:1}
A.eR.prototype={
gai(a){return B.dP},
gk(a){return a.length},
h(a,b){A.ce(b,a,a.length)
return a[b]},
$ia4:1,
$ijD:1}
A.cW.prototype={
gai(a){return B.dQ},
gk(a){return a.length},
h(a,b){A.ce(b,a,a.length)
return a[b]},
bb(a,b,c){return new Uint8Array(a.subarray(b,A.pP(b,c,a.length)))},
cO(a,b){return this.bb(a,b,null)},
$ia4:1,
$icW:1,
$iR:1}
A.fc.prototype={}
A.fd.prototype={}
A.fe.prototype={}
A.ff.prototype={}
A.bx.prototype={
i(a){return A.fy(v.typeUniverse,this,a)},
K(a){return A.rH(v.typeUniverse,this,a)}}
A.hN.prototype={}
A.hZ.prototype={
A(a){return A.aY(this.a,null)}}
A.hM.prototype={
A(a){return this.a}}
A.dX.prototype={$ic7:1}
A.k3.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:37}
A.k2.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:89}
A.k4.prototype={
$0(){this.a.$0()},
$S:43}
A.k5.prototype={
$0(){this.a.$0()},
$S:43}
A.kN.prototype={
fH(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.e1(new A.kO(this,b),0),a)
else throw A.e(A.aD("`setTimeout()` not found."))},
i_(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.e(A.aD("Canceling a timer."))}}
A.kO.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:4}
A.hJ.prototype={
ds(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.e_(a)
else{s=r.a
if(q.i("cN<1>").b(a))s.e1(a)
else s.e5(a)}},
dt(a,b){var s
if(b==null)b=A.io(a)
s=this.a
if(this.b)s.cW(new A.bh(a,b))
else s.cT(new A.bh(a,b))}}
A.ll.prototype={
$1(a){return this.a.$2(0,a)},
$S:21}
A.lm.prototype={
$2(a,b){this.a.$2(1,new A.eu(a,t.l.a(b)))},
$S:145}
A.nf.prototype={
$2(a,b){this.a(A.l(a),b)},
$S:143}
A.dl.prototype={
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
if(p==null||p.length===0){o.a=A.rB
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
o.a=A.rB
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.Q("sync*"))}return!1},
eL(a){var s,r,q=this
if(a instanceof A.cD){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.p(r,q.a)
q.a=s
return 2}else{q.d=J.u(a)
return 2}},
$iB:1}
A.cD.prototype={
gq(a){return new A.dl(this.a(),this.$ti.i("dl<1>"))}}
A.bh.prototype={
A(a){return A.L(this.a)},
$iac:1,
gbN(){return this.b}}
A.hL.prototype={
dt(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.Q("Future already completed"))
s.cT(A.wU(a,b))},
f1(a){return this.dt(a,null)}}
A.f4.prototype={
ds(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.Q("Future already completed"))
s.e_(r.i("1/").a(a))}}
A.dd.prototype={
iy(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.dj(s,t.iW.a(this.d),a.a,t.y,t.K)},
ik(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.hE(l,q,m,a.b,o,n,t.l)
else p=l.dj(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.aH(s))){if((r.c&1)!==0)throw A.e(A.aQ("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aQ("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.aE.prototype={
fg(a,b,c){var s,r,q,p=this.$ti
p.K(c).i("1/(2)").a(a)
s=$.ai
if(s===B.E){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.e(A.cK(b,"onError",u.c))}else{r=p.c
a=s.ev(s,c.i("@<0/>").K(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.xw(b,s)}q=new A.aE(s,c.i("aE<0>"))
r=b==null?1:3
this.cS(new A.dd(q,r,a,b,p.i("@<1>").K(c).i("dd<1,2>")))
return q},
eF(a,b,c){var s,r=this.$ti
r.K(c).i("1/(2)").a(a)
s=new A.aE($.ai,c.i("aE<0>"))
this.cS(new A.dd(s,19,a,b,r.i("@<1>").K(c).i("dd<1,2>")))
return s},
hJ(a){this.a=this.a&1|16
this.c=a},
cb(a){this.a=a.a&30|this.a&1
this.c=a.c},
cS(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.m.a(r.c)
if((s.a&24)===0){s.cS(a)
return}r.cb(s)}q=r.b
q.bW(q,new A.kb(r,a))}},
eq(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.m.a(m.c)
if((n.a&24)===0){n.eq(a)
return}m.cb(n)}l.a=m.ci(a)
s=m.b
s.bW(s,new A.kf(l,m))}},
cg(){var s=t.F.a(this.c)
this.c=null
return this.ci(s)},
ci(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
e5(a){var s,r=this
r.$ti.c.a(a)
s=r.cg()
r.a=8
r.c=a
A.dR(r,s)},
fT(a){var s=this.cg()
this.cb(a)
A.dR(this,s)},
cW(a){var s=this.cg()
this.hJ(a)
A.dR(this,s)},
e_(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("cN<1>").b(a)){this.e1(a)
return}this.fK(a)},
fK(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.bW(s,new A.kd(r,a))},
e1(a){A.pE(this.$ti.i("cN<1>").a(a),this,!1)
return},
cT(a){var s
this.a^=2
s=this.b
s.bW(s,new A.kc(this,a))},
$icN:1}
A.kb.prototype={
$0(){A.dR(this.a,this.b)},
$S:4}
A.kf.prototype={
$0(){A.dR(this.b,this.a.a)},
$S:4}
A.ke.prototype={
$0(){A.pE(this.a.a,this.b,!0)},
$S:4}
A.kd.prototype={
$0(){this.a.e5(this.b)},
$S:4}
A.kc.prototype={
$0(){this.a.cW(this.b)},
$S:4}
A.ki.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dk(p,t.mY.a(q.d),t.z)}catch(o){s=A.aH(o)
r=A.dr(o)
if(k.c&&t.w.a(k.b.a.c).a===s){q=k.a
q.c=t.w.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.io(q)
n=k.a
n.c=new A.bh(q,p)
q=n}q.b=!0
return}if(j instanceof A.aE&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.w.a(j.c)
q.b=!0}return}if(j instanceof A.aE){m=k.b.a
l=new A.aE(m.b,m.$ti)
j.fg(new A.kj(l,m),new A.kk(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:4}
A.kj.prototype={
$1(a){this.a.fT(this.b)},
$S:37}
A.kk.prototype={
$2(a,b){A.fB(a)
t.l.a(b)
this.a.cW(new A.bh(a,b))},
$S:69}
A.kh.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.dj(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.aH(k)
r=A.dr(k)
q=s
p=r
if(p==null)p=A.io(q)
o=this.a
o.c=new A.bh(q,p)
o.b=!0}},
$S:4}
A.kg.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.w.a(l.a.a.c)
p=l.b
if(p.a.iy(s)&&p.a.e!=null){p.c=p.a.ik(s)
p.b=!1}}catch(o){r=A.aH(o)
q=A.dr(o)
p=t.w.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.io(p)
m=l.b
m.c=new A.bh(p,n)
p=m}p.b=!0}},
$S:4}
A.hK.prototype={}
A.hV.prototype={}
A.jN.prototype={
iI(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.dk(o,a,t.o)
return q}catch(p){s=A.aH(p)
r=A.dr(p)
o.d3(o,s,r)}},
eY(a,b){return new A.jP(this,this.eu(this,b.i("0()").a(a),b),b)},
hY(a){return new A.jO(this,this.eu(this,t.M.a(a),t.o))},
h(a,b){var s,r
while(!1){s=null.giX(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
d3(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.xA(b,c)
return}r=s.gdQ()
q=r.giU()
p=$.ai
try{$.ai=q
s.ij(r,r.gda(),a,b,c)
$.ai=p}catch(m){o=A.aH(m)
n=A.dr(m)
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
return r}finally{$.ai=s}q=null.gdQ()
return null.iV(q,q.gda(),a,b)},
dj(a,b,c,d,e){var s,r,q
d.i("@<0>").K(e).i("1(2)").a(b)
e.a(c)
r=$.ai
if(r===a)return b.$1(c)
s=r
$.ai=a
try{r=b.$1(c)
return r}finally{$.ai=s}q=null.gdQ()
return null.ij(q,q.gda(),a,b,c)},
hE(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").K(f).K(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.ai
if(r===a)return b.$2(c,d)
s=r
$.ai=a
try{r=b.$2(c,d)
return r}finally{$.ai=s}q=null.gdQ()
return null.iW(q,q.gda(),a,b,c,d)},
eu(a,b,c){c.i("0()").a(b)
return b},
ev(a,b,c,d){c.i("@<0>").K(d).i("1(2)").a(b)
return b},
es(a,b,c,d,e){c.i("@<0>").K(d).K(e).i("1(2,3)").a(b)
return b},
h8(a,b,c){return null},
bW(a,b){A.xB(a,t.M.a(b))
return},
e9(a,b,c){t.M.a(c)
return A.rp(b,B.E!==a?a.eY(c,t.o):c)}}
A.jP.prototype={
$0(){var s=this.a
return s.dk(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.jO.prototype={
$0(){return this.a.iI(this.b)},
$S:4}
A.mO.prototype={
$0(){A.uT(this.a,this.b)},
$S:4}
A.dS.prototype={
gk(a){return this.a},
gJ(a){return this.a===0},
ga7(){return new A.de(this,this.$ti.i("de<1>"))},
gau(){var s=this.$ti
return A.j_(new A.de(this,s.i("de<1>")),new A.kq(this),s.c,s.y[1])},
u(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.fX(a)},
fX(a){var s=this.d
if(s==null)return!1
return this.bc(this.ed(s,a),a)>=0},
E(a,b){this.$ti.i("A<1,2>").a(b).a5(0,new A.kp(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.pF(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.pF(q,b)
return r}else return this.hh(b)},
hh(a){var s,r,q=this.d
if(q==null)return null
s=this.ed(q,a)
r=this.bc(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.dZ(s==null?m.b=A.pG():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.dZ(r==null?m.c=A.pG():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.pG()
p=A.fK(b)&1073741823
o=q[p]
if(o==null){A.pH(q,p,[b,c]);++m.a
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
s=A.fK(a)&1073741823
r=n[s]
q=o.bc(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
a5(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.e7()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.a6(m))}},
e7(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.eH(i.a,null,!1,t.z)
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
dZ(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.pH(a,b,c)},
bQ(a,b){var s
if(a!=null&&a[b]!=null){s=this.$ti.y[1].a(A.pF(a,b))
delete a[b];--this.a
this.e=null
return s}else return null},
ed(a,b){return a[A.fK(b)&1073741823]}}
A.kq.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.kp.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.dT.prototype={
bc(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.de.prototype={
gk(a){return this.a.a},
gJ(a){return this.a.a===0},
gq(a){var s=this.a
return new A.f8(s,s.e7(),this.$ti.i("f8<1>"))},
C(a,b){return this.a.u(b)}}
A.f8.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.a6(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iB:1}
A.bo.prototype={
en(){return new A.bo(A.f(this).i("bo<1>"))},
gq(a){var s=this,r=new A.cb(s,s.r,A.f(s).i("cb<1>"))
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
a5(a,b){var s,r,q=this,p=A.f(q)
p.i("~(1)").a(b)
s=q.e
r=q.r
for(p=p.c;s!=null;){b.$1(p.a(s.a))
if(r!==q.r)throw A.e(A.a6(q))
s=s.b}},
gW(a){var s=this.e
if(s==null)throw A.e(A.Q("No elements"))
return A.f(this).c.a(s.a)},
gR(a){var s=this.f
if(s==null)throw A.e(A.Q("No elements"))
return A.f(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.f(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.dY(s==null?q.b=A.pJ():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.dY(r==null?q.c=A.pJ():r,b)}else return q.fI(b)},
fI(a){var s,r,q,p=this
A.f(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.pJ()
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
o.e4(p)
return!0},
dY(a,b){A.f(this).c.a(b)
if(t.U.a(a[b])!=null)return!1
a[b]=this.cV(b)
return!0},
bQ(a,b){var s
if(a==null)return!1
s=t.U.a(a[b])
if(s==null)return!1
this.e4(s)
delete a[b]
return!0},
e3(){this.r=this.r+1&1073741823},
cV(a){var s,r=this,q=new A.hO(A.f(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.e3()
return q},
e4(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.e3()},
cX(a){return J.b5(a)&1073741823},
bc(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.E(a[r].a,b))return r
return-1},
$iqR:1}
A.hO.prototype={}
A.cb.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.a6(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iB:1}
A.G.prototype={
gq(a){return new A.aU(a,this.gk(a),A.ah(a).i("aU<G.E>"))},
a0(a,b){return this.h(a,b)},
gJ(a){return this.gk(a)===0},
gW(a){if(this.gk(a)===0)throw A.e(A.T())
return this.h(a,0)},
gR(a){if(this.gk(a)===0)throw A.e(A.T())
return this.h(a,this.gk(a)-1)},
C(a,b){var s,r=this.gk(a)
for(s=0;s<r;++s){if(J.E(this.h(a,s),b))return!0
if(r!==this.gk(a))throw A.e(A.a6(a))}return!1},
a_(a,b){var s,r
A.ah(a).i("p(G.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gk(a))throw A.e(A.a6(a))}return!1},
am(a,b){var s
if(this.gk(a)===0)return""
s=A.pC("",a,b)
return s.charCodeAt(0)==0?s:s},
by(a,b){var s=A.ah(a)
return new A.a2(a,s.i("p(G.E)").a(b),s.i("a2<G.E>"))},
aS(a,b,c){var s=A.ah(a)
return new A.a9(a,s.K(c).i("1(G.E)").a(b),s.i("@<G.E>").K(c).i("a9<1,2>"))},
cq(a,b,c){var s=A.ah(a)
return new A.bP(a,s.K(c).i("d<1>(G.E)").a(b),s.i("@<G.E>").K(c).i("bP<1,2>"))},
ab(a,b){var s,r,q,p=this
A.ah(a).i("G.E(G.E,G.E)").a(b)
s=p.gk(a)
if(s===0)throw A.e(A.T())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gk(a))throw A.e(A.a6(a))}return r},
aw(a,b){return A.bK(a,b,null,A.ah(a).i("G.E"))},
cG(a,b){return A.bK(a,0,A.i4(b,"count",t.S),A.ah(a).i("G.E"))},
aZ(a,b){var s,r,q,p,o=this
if(o.gJ(a)){s=J.iP(0,A.ah(a).i("G.E"))
return s}r=o.h(a,0)
q=A.eH(o.gk(a),r,!0,A.ah(a).i("G.E"))
for(p=1;p<o.gk(a);++p)B.a.m(q,p,o.h(a,p))
return q},
bw(a){return this.aZ(a,!0)},
p(a,b){var s
A.ah(a).i("G.E").a(b)
s=this.gk(a)
this.sk(a,s+1)
this.m(a,s,b)},
co(a,b){return new A.bL(a,A.ah(a).i("@<G.E>").K(b).i("bL<1,2>"))},
ak(a,b){var s,r=A.ah(a)
r.i("c(G.E,G.E)?").a(b)
s=b==null?A.y2():b
A.hB(a,0,this.gk(a)-1,s,r.i("G.E"))},
aF(a,b,c,d){var s,r,q=A.ah(a)
q.i("G.E?").a(d)
s=d==null?q.i("G.E").a(d):d
A.c0(b,c,this.gk(a))
for(r=b;r<c;++r)this.m(a,r,s)},
ac(a,b,c,d,e){var s,r,q,p,o
A.ah(a).i("d<G.E>").a(d)
A.c0(b,c,this.gk(a))
s=c-b
if(s===0)return
A.aC(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dv(d,e).aZ(0,!1)
r=0}p=J.w(q)
if(r+s>p.gk(q))throw A.e(A.qK())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
aq(a,b,c,d){return this.ac(a,b,c,d,0)},
dA(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gk(a);++s)if(J.E(this.h(a,s),b))return s
return-1},
bH(a,b){return this.dA(a,b,0)},
bn(a,b,c){var s,r
A.ah(a).i("d<G.E>").a(c)
if(t.j.b(c))this.aq(a,b,b+c.length,c)
else for(s=J.u(c);s.l();b=r){r=b+1
this.m(a,b,s.gn())}},
gff(a){return new A.bd(a,A.ah(a).i("bd<G.E>"))},
A(a){return A.ps(a,"[","]")},
$iF:1,
$id:1,
$im:1}
A.N.prototype={
dr(a,b,c){var s=A.f(this)
return A.qU(this,s.i("N.K"),s.i("N.V"),b,c)},
a5(a,b){var s,r,q,p=A.f(this)
p.i("~(N.K,N.V)").a(b)
for(s=this.ga7(),s=s.gq(s),p=p.i("N.V");s.l();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
E(a,b){A.f(this).i("A<N.K,N.V>").a(b).a5(0,new A.iX(this))},
fj(a,b,c){var s,r=this,q=A.f(r)
q.i("N.K").a(a)
q.i("N.V(N.V)").a(b)
q.i("N.V()?").a(c)
if(r.u(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("N.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.e(A.cK(a,"key","Key not in map."))},
gaR(){var s=this.ga7(),r=A.f(this).i("Z<N.K,N.V>"),q=A.f(s)
return A.j_(s,q.K(r).i("1(d.E)").a(new A.iY(this)),q.i("d.E"),r)},
fd(a,b,c,d){var s,r,q,p,o,n=A.f(this)
n.K(c).K(d).i("Z<1,2>(N.K,N.V)").a(b)
s=A.z(c,d)
for(r=this.ga7(),r=r.gq(r),n=n.i("N.V");r.l();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
dM(a,b){var s,r,q,p,o,n=this,m=A.f(n)
m.i("p(N.K,N.V)").a(b)
s=A.b([],m.i("y<N.K>"))
for(r=n.ga7(),r=r.gq(r),m=m.i("N.V");r.l();){q=r.gn()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.p(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.H)(s),++o)n.ag(0,s[o])},
u(a){return this.ga7().C(0,a)},
gk(a){var s=this.ga7()
return s.gk(s)},
gJ(a){var s=this.ga7()
return s.gJ(s)},
gau(){return new A.f9(this,A.f(this).i("f9<N.K,N.V>"))},
A(a){return A.pw(this)},
$iA:1}
A.iX.prototype={
$2(a,b){var s=this.a,r=A.f(s)
s.m(0,r.i("N.K").a(a),r.i("N.V").a(b))},
$S(){return A.f(this.a).i("~(N.K,N.V)")}}
A.iY.prototype={
$1(a){var s=this.a,r=A.f(s)
r.i("N.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("N.V").a(s)
return new A.Z(a,s,r.i("Z<N.K,N.V>"))},
$S(){return A.f(this.a).i("Z<N.K,N.V>(N.K)")}}
A.iZ.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.L(a)
r.a=(r.a+=s)+": "
s=A.L(b)
r.a+=s},
$S:33}
A.f9.prototype={
gk(a){var s=this.a
return s.gk(s)},
gJ(a){var s=this.a
return s.gJ(s)},
gW(a){var s=this.a,r=s.ga7()
r=s.h(0,r.gW(r))
return r==null?this.$ti.y[1].a(r):r},
gR(a){var s=this.a,r=s.ga7()
r=s.h(0,r.gR(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.ga7()
return new A.fa(r.gq(r),s,this.$ti.i("fa<1,2>"))}}
A.fa.prototype={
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
for(s=J.u(A.f(this).i("d<1>").a(b));s.l();)this.p(0,s.gn())},
f2(a){var s
for(s=J.u(a);s.l();)if(!this.C(0,s.gn()))return!1
return!0},
bj(a){var s,r,q=this.dN(0)
for(s=this.gq(this);s.l();){r=s.gn()
if(a.C(0,r))q.ag(0,r)}return q},
aS(a,b,c){var s=A.f(this)
return new A.bN(this,s.K(c).i("1(2)").a(b),s.i("@<1>").K(c).i("bN<1,2>"))},
A(a){return A.ps(this,"{","}")},
by(a,b){var s=A.f(this)
return new A.a2(this,s.i("p(1)").a(b),s.i("a2<1>"))},
ab(a,b){var s,r
A.f(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.l())throw A.e(A.T())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
af(a,b){var s
A.f(this).i("p(1)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
a_(a,b){var s
A.f(this).i("p(1)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
aw(a,b){return A.ro(this,b,A.f(this).c)},
gW(a){var s=this.gq(this)
if(!s.l())throw A.e(A.T())
return s.gn()},
gR(a){var s,r=this.gq(this)
if(!r.l())throw A.e(A.T())
do s=r.gn()
while(r.l())
return s},
a0(a,b){var s,r
A.aC(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.h9(b,b-r,this,null,"index"))},
$iF:1,
$id:1,
$iaW:1}
A.ft.prototype={
bj(a){var s,r,q,p=this,o=p.en()
for(s=A.aP(p,p.r,A.f(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.C(0,q))o.p(0,q)}return o},
dN(a){var s=this.en()
s.E(0,this)
return s}}
A.i0.prototype={
a8(a){var s,r,q=a.length,p=A.c0(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.cK(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.i_.prototype={
a8(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.c0(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.iD("Invalid value in input: "+p,null,null))
return this.fZ(a,0,r)}}return A.cx(a,0,r)},
fZ(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.dN((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.fP.prototype={$ibI:1}
A.ed.prototype={}
A.av.prototype={
bO(a){A.f(this).i("bI<av.T>").a(a)
throw A.e(A.aD("This converter does not support chunked conversions: "+this.A(0)))}}
A.fW.prototype={}
A.iF.prototype={
A(a){return"element"}}
A.h0.prototype={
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
case"/":break}if(p!=null){if(q==null)q=new A.bm("")
if(r>b)q.a+=B.h.bp(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.h.bp(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.hi.prototype={
a6(a){var s
t.L.a(a)
s=B.bX.a8(a)
return s}}
A.hk.prototype={}
A.hj.prototype={}
A.hG.prototype={
a8(a){var s,r,q,p=a.length,o=A.c0(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.kQ(s)
if(r.he(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.dn()}return B.e.bb(s,0,r.b)}}
A.kQ.prototype={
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
A.fV.prototype={
$0(){var s=this
return A.r(A.aQ("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:34}
A.b7.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.b7&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gG(a){return A.hn(this.a,this.b,B.y,B.y)},
ah(a,b){var s
t.cs.a(b)
s=B.b.ah(this.a,b.a)
if(s!==0)return s
return B.b.ah(this.b,b.b)},
iN(){var s=this
if(s.c)return s
return new A.b7(s.a,s.b,!0)},
A(a){var s=this,r=A.qE(A.ht(s)),q=A.bM(A.rf(s)),p=A.bM(A.rb(s)),o=A.bM(A.rc(s)),n=A.bM(A.re(s)),m=A.bM(A.rg(s)),l=A.ix(A.rd(s)),k=s.b,j=k===0?"":A.ix(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
iM(){var s=this,r=A.ht(s)>=-9999&&A.ht(s)<=9999?A.qE(A.ht(s)):A.uQ(A.ht(s)),q=A.bM(A.rf(s)),p=A.bM(A.rb(s)),o=A.bM(A.rc(s)),n=A.bM(A.re(s)),m=A.bM(A.rg(s)),l=A.ix(A.rd(s)),k=s.b,j=k===0?"":A.ix(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ib6:1}
A.ck.prototype={
S(a,b){if(b==null)return!1
return b instanceof A.ck&&this.a===b.a},
gG(a){return B.b.gG(this.a)},
ah(a,b){return B.b.ah(this.a,t.jS.a(b).a)},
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
A.k9.prototype={
A(a){return this.b1()}}
A.ac.prototype={
gbN(){return A.vi(this)}}
A.fN.prototype={
A(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.iA(s)
return"Assertion failed"}}
A.c7.prototype={}
A.bt.prototype={
gd_(){return"Invalid argument"+(!this.a?"(s)":"")},
gcZ(){return""},
A(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.L(p),n=s.gd_()+q+o
if(!s.a)return n
return n+s.gcZ()+": "+A.iA(s.gdC())},
gdC(){return this.b}}
A.c_.prototype={
gdC(){return A.pO(this.b)},
gd_(){return"RangeError"},
gcZ(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.L(q):""
else if(q==null)s=": Not greater than or equal to "+A.L(r)
else if(q>r)s=": Not in inclusive range "+A.L(r)+".."+A.L(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.L(r)
return s}}
A.h8.prototype={
gdC(){return A.l(this.b)},
gd_(){return"RangeError"},
gcZ(){if(A.l(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ic_:1,
gk(a){return this.f}}
A.f2.prototype={
A(a){return"Unsupported operation: "+this.a}}
A.hE.prototype={
A(a){return"UnimplementedError: "+this.a}}
A.da.prototype={
A(a){return"Bad state: "+this.a}}
A.fT.prototype={
A(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.iA(s)+"."}}
A.ho.prototype={
A(a){return"Out of Memory"},
gbN(){return null},
$iac:1}
A.f_.prototype={
A(a){return"Stack Overflow"},
gbN(){return null},
$iac:1}
A.ka.prototype={
A(a){return"Exception: "+this.a}}
A.bR.prototype={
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
k=""}return g+l+B.h.bp(e,i,j)+k+"\n"+B.h.aa(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.L(f)+")"):g}}
A.d.prototype={
co(a,b){return A.eb(this,A.f(this).i("d.E"),b)},
aS(a,b,c){var s=A.f(this)
return A.j_(this,s.K(c).i("1(d.E)").a(b),s.i("d.E"),c)},
by(a,b){var s=A.f(this)
return new A.a2(this,s.i("p(d.E)").a(b),s.i("a2<d.E>"))},
cq(a,b,c){var s=A.f(this)
return new A.bP(this,s.K(c).i("d<1>(d.E)").a(b),s.i("@<d.E>").K(c).i("bP<1,2>"))},
C(a,b){var s
for(s=this.gq(this);s.l();)if(J.E(s.gn(),b))return!0
return!1},
ab(a,b){var s,r
A.f(this).i("d.E(d.E,d.E)").a(b)
s=this.gq(this)
if(!s.l())throw A.e(A.T())
r=s.gn()
while(s.l())r=b.$2(r,s.gn())
return r},
cu(a,b,c,d){var s,r
d.a(b)
A.f(this).K(d).i("1(1,d.E)").a(c)
for(s=this.gq(this),r=b;s.l();)r=c.$2(r,s.gn())
return r},
af(a,b){var s
A.f(this).i("p(d.E)").a(b)
for(s=this.gq(this);s.l();)if(!b.$1(s.gn()))return!1
return!0},
am(a,b){var s,r,q=this.gq(this)
if(!q.l())return""
s=J.ch(q.gn())
if(!q.l())return s
if(b.length===0){r=s
do r+=J.ch(q.gn())
while(q.l())}else{r=s
do r=r+b+J.ch(q.gn())
while(q.l())}return r.charCodeAt(0)==0?r:r},
a_(a,b){var s
A.f(this).i("p(d.E)").a(b)
for(s=this.gq(this);s.l();)if(b.$1(s.gn()))return!0
return!1},
aZ(a,b){var s=A.f(this).i("d.E")
if(b)s=A.q(this,s)
else{s=A.q(this,s)
s.$flags=1
s=s}return s},
bw(a){return this.aZ(0,!0)},
gk(a){var s,r=this.gq(this)
for(s=0;r.l();)++s
return s},
gJ(a){return!this.gq(this).l()},
aw(a,b){return A.ro(this,b,A.f(this).i("d.E"))},
gW(a){var s=this.gq(this)
if(!s.l())throw A.e(A.T())
return s.gn()},
gR(a){var s,r=this.gq(this)
if(!r.l())throw A.e(A.T())
do s=r.gn()
while(r.l())
return s},
ie(a,b,c){var s,r=A.f(this)
r.i("p(d.E)").a(b)
r.i("d.E()?").a(c)
for(r=this.gq(this);r.l();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
a0(a,b){var s,r
A.aC(b,"index")
s=this.gq(this)
for(r=b;s.l();){if(r===0)return s.gn();--r}throw A.e(A.h9(b,b-r,this,null,"index"))},
A(a){return A.uX(this,"(",")")}}
A.f7.prototype={
a0(a,b){var s=this.a
if(0>b||b>=s)A.r(A.h9(b,s,this,null,"index"))
return this.b.$1(b)},
gk(a){return this.a}}
A.Z.prototype={
A(a){return"MapEntry("+A.L(this.a)+": "+A.L(this.b)+")"}}
A.aw.prototype={
gG(a){return A.o.prototype.gG.call(this,0)},
A(a){return"null"}}
A.o.prototype={$io:1,
S(a,b){return this===b},
gG(a){return A.eV(this)},
A(a){return"Instance of '"+A.hu(this)+"'"},
gai(a){return A.yn(this)},
toString(){return this.A(this)}}
A.hY.prototype={
A(a){return""},
$icw:1}
A.jo.prototype={
gi9(){var s,r=this.b
if(r==null)r=$.pA.$0()
s=r-this.a
if($.qg()===1e6)return s
return s*1000}}
A.c1.prototype={
gq(a){return new A.hx(this.a)},
gR(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.e(A.Q("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.rO(q,r)}return r}}
A.hx.prototype={
gn(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.rO(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iB:1}
A.bm.prototype={
gk(a){return this.a.length},
A(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.j0.prototype={
A(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.op.prototype={
$1(a){var s,r,q,p
if(A.tc(a))return a
s=this.a
if(s.u(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.ga7(),s=s.gq(s);s.l();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.m(0,a,p)
B.a.E(p,J.ig(a,this,t.z))
return p}else return a},
$S:12}
A.oC.prototype={
$1(a){return this.a.ds(this.b.i("0/?").a(a))},
$S:21}
A.oD.prototype={
$1(a){if(a==null)return this.a.f1(new A.j0(a===undefined))
return this.a.f1(a)},
$S:21}
A.nu.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.tb(a))return a
s=this.a
a.toString
if(s.u(a))return s.h(0,a)
if(a instanceof Date)return new A.b7(A.qF(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.e(A.aQ("structured clone of RegExp",null))
if(a instanceof Promise)return A.tT(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.z(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.ab(o),q=s.gq(o);q.l();)n.push(A.tv(q.gn()))
for(m=0;m<s.gk(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.l(a.length)
for(s=J.w(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:12}
A.kt.prototype={
fF(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.e(A.aD("No source of cryptographically secure random numbers available."))},
iA(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.e(A.vn("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.i(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.l(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bs(B.cw.gH(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.fX.prototype={}
A.iG.prototype={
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
j=B.b.Z(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.jK.prototype={}
A.l7.prototype={
i4(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.Q
try{s=A.yp("zlib",!1,r,new A.l8(this,a,b,!1,!1))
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
i=a.dL()
r=this.a
A.r(A.im("zlib stream needs a preset dictionary"))
if(A.tC(r,1)!==i)A.r(A.im("zlib stream needs another preset dictionary"))}m=b instanceof A.cv&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cv(new Uint8Array(i),B.D)}l=new A.iI(a,i,!0)
l.hI(r)
l.hl()
k=l.c.bJ()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.dL()
break A}if(!l.f){b.b_(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.b_(k)
return!1}a.dL()
s=k
break A}if(s!=null)b.b_(s)
return!0}}
A.l8.prototype={
$0(){var s=this
return s.a.h1(s.b,s.c,s.d,s.e)},
$S:112}
A.jM.prototype={}
A.l9.prototype={
ib(a,b,c,d,e){var s=b.a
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
m=A.yi(a)
a.c=n
o=d==null?15:d
l=a.gk(0)
A.uR(a,this.a,l,6,b,o)
b.b0(m)}}
A.dQ.prototype={
b1(){return"_DeflateFlushMode."+this.b}}
A.iy.prototype={
hn(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.e(A.aQ("Invalid Deflate parameters",null))
r=m.hi(a)
if(r==null)return!1
$.cj.b=r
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
m.cr=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.um()
s=m.R8
s.a=m.p2
s.c=$.ul()
s=m.RG
s.a=m.p3
s.c=$.uk()
m.aE=m.aD=0
m.c_=8
m.ef()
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
if(n){switch($.cj.bV().e){case 0:q=o.h6(a)
break
case 1:q=o.h4(a)
break
case 2:q=o.h5(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.e7){o.ad(2,3)
n=$.pg()
o.bB(256,n)
o.eX()
s=o.c_
s===$&&A.h()
r=o.aE
r===$&&A.h()
if(1+s+10-r<9){o.ad(2,3)
o.bB(256,n)
o.eX()}o.c_=7}else{o.eH(0,0,!1)
if(a===B.e8){n=o.cy
n===$&&A.h()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.h()
s.$flags&2&&A.i(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.d1()}}if(a!==B.a1)return 0
return 1},
ef(){var s=this,r=s.p1
r===$&&A.h()
B.q.aF(r,0,572,0)
r=s.p2
r===$&&A.h()
B.q.aF(r,0,60,0)
r=s.p3
r===$&&A.h()
B.q.aF(r,0,38,0)
r=s.p1
r.$flags&2&&A.i(r)
r[512]=1
s.y2=s.cs=s.aX=s.bG=0},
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
o=A.qG(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.qG(a,s,m[r],p))break
o=m[r]
q&2&&A.i(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.i(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
ex(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a.length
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
q.ex(p,s)
s=q.p2
s===$&&A.h()
p=q.R8.b
p===$&&A.h()
q.ex(s,p)
q.RG.cU(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.h()
s=$.qj()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.aX
p===$&&A.h()
q.aX=p+(3*(r+1)+5+5+4)
return r},
hF(a,b,c){var s,r,q,p,o=this
o.ad(a-257,5)
s=b-1
o.ad(s,5)
o.ad(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.h()
p=$.qj()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.ad(q[p],3)}q=o.p1
q===$&&A.h()
o.ey(q,a-1)
q=o.p2
q===$&&A.h()
o.ey(q,s)},
ey(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.length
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
g.ad(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.h()
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.ad(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.h()
g.ad(m[32]&65535,m[33]&65535)
g.ad(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.h()
g.ad(m[34]&65535,m[35]&65535)
g.ad(n-3,3)}else{m===$&&A.h()
g.ad(m[36]&65535,m[37]&65535)
g.ad(n-11,7)}}}if(l===0){q=k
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
B.e.ac(s,r,r+c,a,b)
q.x=q.x+c},
aI(a){var s,r=this.f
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
this.ad(s&65535,b[r]&65535)},
ad(a,b){var s,r=this,q=r.aE
q===$&&A.h()
s=r.aD
if(q>16-b){s===$&&A.h()
q=r.aD=(s|B.b.Z(a,q)&65535)>>>0
r.aI(q)
r.aI(A.b2(q,8))
r.aD=A.b2(a,16-r.aE)
r.aE=r.aE+(b-16)}else{s===$&&A.h()
r.aD=(s|B.b.Z(a,q)&65535)>>>0
r.aE=q+b}},
bX(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.h()
s=n.cr
s===$&&A.h()
r=n.y2
r===$&&A.h()
r=s+r*2
s=A.b2(a,8)
m.$flags&2&&A.i(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cr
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
m[s]=r+1}else{m=n.cs
m===$&&A.h()
n.cs=m+1
m=n.p1
m===$&&A.h()
s=$.ql()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.i(m)
m[s]=r+1
r=n.p2
r===$&&A.h()
s=A.ru(a-1)*2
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
r=$.pf()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.b2(p,3)
r=n.cs
r===$&&A.h()
q=n.y2
if(r<q/2&&p<(m-s)/2)return!0
m=q}s=n.y1
s===$&&A.h()
return m===s-1},
e6(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.h()
if(j!==0){s=0
do{j=k.f
j===$&&A.h()
r=k.cr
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
else{j=$.ql()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bB(m+256+1,a)
j=$.qk()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.ui()
if(!(m<j.length))return A.a(j,m)
k.ad(n-j[m],l)}--o
m=A.ru(o)
k.bB(m,b)
j=$.pf()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.uh()
if(!(m<j.length))return A.a(j,m)
k.ad(o-j[m],l)}}}while(s<k.y2)}k.bB(256,a)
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
eX(){var s=this,r=s.aE
r===$&&A.h()
if(r===16){r=s.aD
r===$&&A.h()
s.aI(r)
s.aI(A.b2(r,8))
s.aE=s.aD=0}else if(r>=8){r=s.aD
r===$&&A.h()
s.aI(r)
s.aD=A.b2(s.aD,8)
s.aE=s.aE-8}},
e0(){var s=this,r=s.aE
r===$&&A.h()
if(r>8){r=s.aD
r===$&&A.h()
s.aI(r)
s.aI(A.b2(r,8))}else if(r>0){r=s.aD
r===$&&A.h()
s.aI(r)}s.aE=s.aD=0},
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
r=n.aX
r===$&&A.h()
p=A.b2(r+3+7,3)
r=n.bG
r===$&&A.h()
o=A.b2(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.eH(s,m,a)
else if(o===p){n.ad(2+(a?1:0),3)
n.e6($.pg(),$.qm())}else{n.ad(4+(a?1:0),3)
m=n.p4.b
m===$&&A.h()
s=n.R8.b
s===$&&A.h()
n.hF(m+1,s+1,q+1)
s=n.p1
s===$&&A.h()
m=n.p2
m===$&&A.h()
n.e6(s,m)}n.ef()
if(a)n.e0()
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
if(r-q>=o-262)n.bd(!1)}m=a===B.a1
n.bd(m)
return m?3:1},
eH(a,b,c){var s,r=this
r.ad(c?1:0,3)
r.e0()
r.c_=8
r.aI(b)
r.aI(A.b2(b,8))
s=(~b>>>0)+65536&65535
r.aI(s)
r.aI(A.b2(s,8))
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
B.e.ac(r,0,s,r,s)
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
i=B.b.Z(j,i);++q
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
p=B.b.Z(q,p)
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
if(q!==2)i.fx=i.ek(r)}q=i.fx
q===$&&A.h()
p=i.id
if(q>=3){p===$&&A.h()
k=i.bX(p-i.k1,q-3)
q=i.k2
p=i.fx
q-=p
i.k2=q
o=$.cj.b
if(o===$.cj)A.r(A.iT(""))
if(p<=o.b&&q>=3){q=i.fx=p-1
do{p=i.id=i.id+1
o=i.cx
o===$&&A.h()
n=i.dy
n===$&&A.h()
n=B.b.Z(o,n)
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
m=B.b.Z(n,m);++q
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
i.id=i.id+1}if(k)i.bd(!1)}s=a===B.a1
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
p=B.b.Z(q,p)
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
if(r!==0){o=$.cj.b
if(o===$.cj)A.r(A.iT(""))
if(q<o.b){q=h.id
q===$&&A.h()
p=h.Q
p===$&&A.h()
p=(q-r&65535)<=p-262
q=p}else q=p}else q=p
p=2
if(q){q=h.ok
q===$&&A.h()
if(q!==2){q=h.ek(r)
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
n=B.b.Z(o,n)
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
h.go=0}s=a===B.a1
h.bd(s)
return s?3:1},
ek(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.cj.bV().d,a0=b.id
a0===$&&A.h()
s=b.k3
s===$&&A.h()
r=b.Q
r===$&&A.h()
r-=262
q=a0>r?a0-r:0
p=$.cj.bV().c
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
if(b.k3>=$.cj.bV().a)a=a>>>2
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
q=m.a.dK(c)
p=q.gk(0)
if(p===0)return 0
o=q.fi()
n=o.length
if(p>n)p=n
B.e.aq(a,b,b+p,o)
m.e+=p
m.d=A.yj(o,m.d)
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
hi(a){switch(a){case 0:return new A.bn(0,0,0,0,0)
case 1:return new A.bn(4,4,8,4,1)
case 2:return new A.bn(4,5,16,8,1)
case 3:return new A.bn(4,6,32,32,1)
case 4:return new A.bn(4,4,16,16,2)
case 5:return new A.bn(8,16,32,32,2)
case 6:return new A.bn(8,16,128,128,2)
case 7:return new A.bn(8,32,128,256,2)
case 8:return new A.bn(32,128,258,1024,2)
case 9:return new A.bn(32,258,258,4096,2)}return null}}
A.bn.prototype={}
A.ks.prototype={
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
e=a4.aX
e===$&&A.h()
a4.aX=e+a*(m+b)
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
if(j!==m){e=a4.aX
e===$&&A.h()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.aX=e+(m-j)*a3[n]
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
f=a1.aX
f===$&&A.h()
a1.aX=f-1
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
A.vF(a0,j,a1.rx)}}
A.kM.prototype={}
A.iI.prototype={
hI(a){return},
h_(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gk(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.b_(A.Y(p,s,s+r))
if(b>r)q.c.cK(a,b-r)
return!0},
gaV(){var s=this.a
if(s==null)return s
s.d===$&&A.h()
return s},
hl(){var s,r,q,p=this
p.y=p.x=0
if(p.gaV()==null)return
s=p.c
if(!(s instanceof A.cv)){p.d=s
p.c=A.j6(B.D,32768)
p.w=0}try{for(;;){r=p.gaV()
q=r.c
r=r.d
r===$&&A.h()
if(!(q<r))break
if(!p.ht())return
p.ec(32768)}}finally{p.ec(0)
p.c=s
p.d=null}},
ec(a){var s,r,q,p,o=this.d
if(o==null)return
s=t.lC.a(this.c)
r=s.b-a
if(r<(a===0?1:1048576))return
q=s.bJ()
o.b_(A.Y(q,0,r))
p=A.j6(B.D,2097152)
p.b_(A.Y(q,r,null))
this.c=p},
ht(){var s,r,q,p=this,o=p.gaV()
if(o!=null){s=o.c
r=o.d
r===$&&A.h()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aJ(3)
s=(q&1)===0
switch(B.b.B(q,1)){case 0:if(p.hv()===-1)return!1
break
case 1:if(p.ea($.u4(),$.u3())===-1)return!1
break
case 2:if(p.hu()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
aJ(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.y,s<a){s=o.gaV()
r=s.c
s=s.d
s===$&&A.h()
if(r>=s)return-1
s=o.gaV()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.x
r=o.y
o.x=(s|B.b.Z(q,r))>>>0
o.y=r+8}r=o.x
p=B.b.bt(1,a)
o.x=B.b.bu(r,a)
o.y=s-a
return(r&p-1)>>>0},
dh(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.h()
s=a.b
while(m.y<s){r=m.gaV()
q=r.c
r=r.d
r===$&&A.h()
if(q>=r)break
r=m.gaV()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.x
q=m.y
m.x=(r|B.b.Z(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.b.Z(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.b.bu(r,n)
m.y-=n
return o&65535},
hv(){var s,r,q=this
q.y=q.x=0
s=q.aJ(16)
if(s!==(q.aJ(16)^65535)>>>0)return-1
if(s>q.gaV().gk(0))return-1
r=q.gaV().dK(s)
q.c.dP(r)
return 0},
hu(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aJ(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.aJ(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.aJ(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.aJ(3)
if(o===-1)return-1
n=B.aR[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.eD(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bs(B.e.gH(l),0,f)
j=J.bs(B.e.gH(l),f,s)
if(g.hm(n,m,l)===-1)return-1
i=g.eC(k)
n=i==null
h=n?null:g.eC(j)
if(n||h==null)return-1
return g.ea(i,h)},
eD(a,b){var s,r
t.L.a(a)
try{s=A.pr(a,b)
return s}catch(r){if(A.aH(r) instanceof A.bR)throw r
else throw r}},
eC(a){return this.eD(a,!1)},
ea(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.dh(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.D(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.aT,r)
q=i.aJ(B.aT[r])
if(q<0)return-1
if(!(r<29))return A.a(B.aS,r)
p=B.aS[r]+q
o=i.dh(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.ak,o)
n=i.aJ(B.ak[o])
if(n<0)return-1
m=B.ck[o]+n
if(m>=1){l=i.c
l=m>l.gk(l)-i.w}else l=!0
if(l){if(!i.h_(m,p))return-1
continue}i.c.cK(m,p)}while(l=i.y,l>=8){i.y=l-8
l=i.gaV()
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
o=k.aJ(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aJ(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.i(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aJ(7)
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
A.jJ.prototype={
i3(a,b){var s,r=null
t.L.a(a)
s=A.j6(B.D,b>=0&&b<32768?b:r)
this.i5(A.iJ(a,B.D,r,r),s,b,!1,r,!1)
return s.bJ()},
i5(a,b,c,d,e,f){return A.y9(b,c,new A.jL(this,a,!1,!1,e))}}
A.jL.prototype={
$1(a){var s=this
return A.yY(null).i4(s.b,a,s.d,s.e,s.c)},
$S:130}
A.hl.prototype={
ca(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.e(A.pn("The decoded data is larger than the "+s+" bytes allowed"))}},
gk(a){return this.b.b},
D(a){this.ca(1)
this.b.D(a)},
c5(a,b){t.L.a(a)
this.ca(a.length)
this.b.c5(a,b)},
b_(a){return this.c5(a,null)},
dP(a){this.ca(a.gk(0))
this.b.dP(a)},
cK(a,b){this.ca(b)
this.b.cK(a,b)},
cP(a,b){return this.b.cP(a,b)}}
A.dw.prototype={}
A.fL.prototype={}
A.fM.prototype={}
A.ea.prototype={
b1(){return"ByteOrder."+this.b}}
A.k8.prototype={}
A.ha.prototype={
gk(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
fw(a,b){var s,r=this,q=r.b
if(q==null)return A.iJ(A.b([],t.t),B.D,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.h()
a=s-b}return A.iJ(q,r.a,a,b)},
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
if(q<0)throw A.e(A.ar(q,0,r,"position",null))
return J.bs(B.e.gH(n),o.b.byteOffset+o.c,s)}}
A.hb.prototype={
dL(){var s=this,r=s.cF(),q=s.cF(),p=s.cF(),o=s.cF()
if(s.a===B.Q)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dK(a){var s=this,r=s.fw(a,s.c)
s.c=s.c+r.gk(0)
return r},
sdq(a){this.a=t.aO.a(a)}}
A.cv.prototype={
bJ(){return J.bs(B.e.gH(this.c),this.c.byteOffset,this.b)},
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
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.cd(r-p)
B.e.aq(q,s,r,a)
o.b+=b},
b_(a){return this.c5(a,null)},
dP(a){var s,r,q,p,o=this,n=a.gk(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.cd(r-p)
p=a.b
if(p!=null)B.e.ac(q,s,r,p,a.c)
o.b+=n
return},
cK(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.cd(r-p)
o=s-a
if(a>=b)B.e.ac(q,s,r,q,o)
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
return J.bs(B.e.gH(s.c),s.c.byteOffset+a,b-a)},
cd(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.e.aq(s,0,this.b,r)
this.c=s},
hb(){return this.cd(null)},
gk(a){return this.b}}
A.cX.prototype={
b0(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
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
gG(a){return A.C(this.a)},
A(a){return A.wM(this.a)}}
A.er.prototype={$ibI:1}
A.cO.prototype={
a8(a){var s,r,q,p
t.L.a(a)
s=new A.er()
r=this.bO(s)
if(r.w)A.r(A.Q("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.dX(a,0,p)
r.bh()
p=s.a
p.toString
return p}}
A.h_.prototype={
dX(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.e.ac(r,s,o,a,p)
n.e=o
return}B.e.ac(r,s,q,a,p)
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
if(q>p-j.x){B.e.aF(s,q,p,0)
j.dg()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.e.aF(s,r,n,0)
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
if(s.a!=null)A.r(A.Q("add may only be called once."))
s.a=new A.b8(r)},
fM(){var s,r,q,p,o,n,m
if(this.b===$.u2())return J.br(B.t.gH(this.gdu()))
s=this.gdu()
r=s.byteLength
q=new Uint8Array(r)
p=J.id(B.e.gH(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.i(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.hP.prototype={
bO(a){var s,r,q,p
t.E.a(a)
s=new Uint32Array(A.J(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.hQ(s,r,a,B.R,J.id(B.e.gH(q)),q,p,8)}}
A.hR.prototype={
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
A.hQ.prototype={
gdu(){return this.y}}
A.hS.prototype={
bO(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.J(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.hz(s,r,q,a,B.R,J.id(B.e.gH(p)),p,o,16)}}
A.hT.prototype={
bO(a){var s,r,q,p,o
t.E.a(a)
s=new Uint32Array(A.J(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.hA(s,r,q,a,B.R,J.id(B.e.gH(p)),p,o,16)}}
A.hU.prototype={
gdu(){return J.pj(B.t.gH(this.y),0,this.gf3())},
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
i=$.uo()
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
A.hz.prototype={
gf3(){return 12}}
A.hA.prototype={
gf3(){return 16}}
A.a8.prototype={
l(){var s=this.b
return++this.a<s.gk(s)},
gn(){return this.b.h(0,this.a)},
$iB:1}
A.bG.prototype={
b1(){return"ChannelOrder."+this.b}}
A.ee.prototype={
a4(){return new A.ee(new Uint16Array(A.J(this.a)))},
gM(){return B.O},
gk(a){return this.a.length},
gL(){return 1},
gU(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.az
r=r!=null?r:A.aL()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.cl(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gI(){var s,r=this.a
if(!B.q.gJ(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.az
s=s!=null?s:A.aL()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gO(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.az
r=r!=null?r:A.aL()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.az
r=r!=null?r:A.aL()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gN(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.az
r=r!=null?r:A.aL()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.az
r=r!=null?r:A.aL()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.az
r=r!=null?r:A.aL()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.az
r=r!=null?r:A.aL()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga2(){return this.gF()/1},
ga3(){return this.a.length===2?this.gI():A.ak(this)},
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.ef.prototype={
a4(){return new A.ef(new Float32Array(A.J(this.a)))},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.eg.prototype={
a4(){return new A.eg(new Float64Array(A.J(this.a)))},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.eh.prototype={
a4(){return new A.eh(new Int16Array(A.J(this.a)))},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.ei.prototype={
a4(){return new A.ei(new Int32Array(A.J(this.a)))},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.ej.prototype={
a4(){return new A.ej(new Int8Array(A.J(this.a)))},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.ek.prototype={
a4(){var s=this.b
s===$&&A.h()
return new A.ek(this.a,s)},
gM(){return B.J},
gL(){return 1},
gU(){return null},
bq(a){var s
if(a<this.a){s=this.b
s===$&&A.h()
s=B.b.b3(s,7-a)&1}else s=0
return s},
fR(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.h()
this.b=b!==0?(s|B.b.Z(1,a))>>>0:(s&~(B.b.Z(1,a)&255))>>>0},
h(a,b){return this.bq(b)},
m(a,b,c){return this.fR(b,c)},
gI(){return this.bq(0)},
gO(){return this.bq(this.a===2?0:1)},
gN(){return this.bq(this.a===2?0:2)},
gF(){return this.bq(this.a===2?1:3)},
ga2(){return this.bq(this.a===2?1:3)/1},
ga3(){return this.a===2?this.bq(0):A.ak(this)},
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1,
gk(a){return this.a}}
A.el.prototype={
a4(){return new A.el(new Uint16Array(A.J(this.a)))},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.em.prototype={
a4(){var s=this.b
s===$&&A.h()
return new A.em(this.a,s)},
gM(){return B.K},
gL(){return 3},
gU(){return null},
br(a){var s
if(a<this.a){s=this.b
s===$&&A.h()
s=B.b.b3(s,6-(a<<1>>>0))&3}else s=0
return s},
fS(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.aJ,a)
s=B.aJ[a]
r=B.c.v(b)
q=this.b
q===$&&A.h()
this.b=(q&s|B.b.Z(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.br(b)},
m(a,b,c){return this.fS(b,c)},
gI(){return this.br(0)},
gO(){return this.br(this.a===2?0:1)},
gN(){return this.br(this.a===2?0:2)},
gF(){return this.br(this.a===2?1:3)},
ga2(){return this.br(this.a===2?1:3)/3},
ga3(){return this.a===2?this.br(0):A.ak(this)},
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1,
gk(a){return this.a}}
A.en.prototype={
a4(){return new A.en(new Uint32Array(A.J(this.a)))},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.eo.prototype={
a4(){return new A.eo(this.a,new Uint8Array(A.J(this.b)))},
gM(){return B.N},
gL(){return 15},
gU(){return null},
bs(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.b.b3(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.b.b3(s[1],4-((a&1)<<2))&15}}return s},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1,
gk(a){return this.a}}
A.ep.prototype={
a4(){return new A.ep(new Uint8Array(A.J(this.a)))},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===this.a.length){s=b.gG(b)
r=A.q(this,A.f(this).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.eq.prototype={
a4(){return new A.eq(this.a)},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.i.b(b))if(b.gk(b)===q.gk(q)){s=b.gG(b)
r=A.q(q,A.f(q).i("d.E"))
s=s===A.C(r)}return s},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
$iM:1}
A.fU.prototype={
gF(){return 255},
ga2(){return 1},
gk(a){return 3}}
A.aM.prototype={
b1(){return"Format."+this.b}}
A.fY.prototype={
c8(a){var s=$.uq()
if(!s.u(a))return"<unknown>"
return s.h(0,a).a},
A(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.U(s,s.r,s.e,A.f(s).i("U<1>")),q=t.S,p=t.r,o=t.N,n=t.c,m="";r.l();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.U(l,l.r,l.e,A.f(l).i("U<1>"));l.l();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.c8(j)+"\n"):m+("\t"+e.c8(j)+": "+i.A(0)+"\n")}for(l=k.b.a,j=new A.U(l,l.r,l.e,A.f(l).i("U<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.u(h))l.m(0,h,new A.cm(A.z(q,p),new A.bT(A.z(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.U(h,h.r,h.e,A.f(h).i("U<1>"));h.l();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.c8(f)+"\n"):m+("\t"+e.c8(f)+": "+i.A(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aM(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.ao(19789)
a8.ao(42)
a8.b0(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.cm(A.z(t.S,t.r),new A.bT(A.z(t.N,t.c))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.e.gJ(q)&&r!=null
if(p){r.m(0,513,A.qI(0))
r.m(0,514,A.qI(q.length))}else if(r!=null){o=r.a
o.ag(0,513)
o.ag(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.U(s,s.r,s.e,A.f(s).i("U<1>"));o.l();){m=o.d
if(m!=="ifd0")B.a.p(n,m)}o=t.N
m=t.S
l=A.z(o,m)
for(k=n.length,j=t.r,i=t.c,h=8,g=0;g<n.length;n.length===k||(0,A.H)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.u("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.cn(c))}else e.a.ag(0,34665)
if(d.u("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.cn(c))}else e.a.ag(0,40965)
if(d.u("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.cn(c))}else e.a.ag(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aJ(e,e.r,e.e,A.f(e).i("aJ<2>"));e.l();){c=e.d
b=c.gb9().a
if(!(b<14))return A.a(B.B,b)
a=B.B[b]*c.gk(c)
if(a>4)h+=a}for(e=new A.U(d,d.r,d.e,A.f(d).i("U<1>")),c=f+".";e.l();){b=e.d
if(!d.u(b))d.m(0,b,new A.cm(A.z(m,j),new A.bT(A.z(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aJ(a0,a0.r,a0.e,A.f(a0).i("aJ<2>"));b.l();){a0=b.d
a2=a0.gb9().a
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
a6.eJ(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.b0(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.b0(d)}a6.eK(a8,a5)
for(d=new A.U(e,e.r,e.e,A.f(e).i("U<1>")),c=f+".";d.l();){b=d.d
if(!e.u(b))e.m(0,b,new A.cm(A.z(m,j),new A.bT(A.z(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.eJ(a8,a0,b+2+12*a0.a.a+4)
a8.b0(0)
a6.eK(a8,a0)}}if(p)a8.b_(q)
a8.b=a7},
eJ(a,b,c){var s,r,q,p,o,n,m=b.a
a.ao(m.a)
for(m=new A.U(m,m.r,m.e,A.f(m).i("U<1>"));m.l();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gb9()===B.P?B.m:r.gb9()
o=q&&r.gb9()===B.P?1:r.gk(r)
a.ao(s)
a.ao(p.a)
a.b0(o)
s=r.gb9().a
if(!(s<14))return A.a(B.B,s)
n=B.B[s]*r.gk(r)
if(n<=4){r.aM(a)
while(n<4){a.D(0);++n}}else{a.b0(c)
c+=n}}return c},
eK(a,b){var s,r,q
for(s=b.a,s=new A.aJ(s,s.r,s.e,A.f(s).i("aJ<2>"));s.l();){r=s.d
q=r.gb9().a
if(!(q<14))return A.a(B.B,q)
if(B.B[q]*r.gk(r)>4)r.aM(a)}}}
A.fZ.prototype={}
A.bT.prototype={
gJ(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aJ(r,r.r,r.e,A.f(r).i("aJ<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gJ(0)))return!1}return!0},
h(a,b){var s
A.at(b)
s=this.a
if(!s.u(b))s.m(0,b,new A.cm(A.z(t.S,t.r),new A.bT(A.z(t.N,t.c))))
s=s.h(0,b)
s.toString
return s}}
A.cm.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.co.prototype={
b1(){return"IfdValueType."+this.b}}
A.dC.prototype={
A(a){return""},
S(a,b){var s=this
if(b==null)return!1
return b instanceof A.dC&&s.gb9()===b.gb9()&&s.gk(s)===b.gk(b)&&s.gG(s)===b.gG(b)},
gG(a){return 0},
bK(a){}}
A.cn.prototype={
gb9(){return B.m},
gk(a){return this.a.length},
S(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cn){s=this.a
r=b.a
s=s.length===r.length&&A.C(s)===A.C(r)}else s=!1
return s},
gG(a){return A.C(this.a)},
bK(a){var s=this.a
s.$flags&2&&A.i(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aM(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.b0(r[s])},
A(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.L(s)
return s}}
A.iz.prototype={}
A.hg.prototype={
b1(){return"JpegChroma."+this.b}}
A.iR.prototype={
fs(a){a=B.b.v(B.b.V(a,1,100))
if(this.Q===a)return
this.ho(a<50?B.c.bk(5000/a):B.b.bk(200-a*2))
this.Q=a},
ia(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gcJ()<1||b3.gcA()<1||b3.a==null)A.r(A.qJ("Cannot encode an empty image"))
s=A.qX(!0)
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
b2.hR(s,r==null?b3.e=new A.fY(A.z(t.N,t.c)):r)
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
k=b2.b2(s,n,r,k,f,e)
e=b2.f
e===$&&A.h()
f=b2.w
f===$&&A.h()
j=b2.b2(s,m,q,j,e,f)
i=b2.b2(s,l,q,i,b2.f,b2.w)}}else{r=t.pk
n=J.iO(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.iO(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.iO(4,r)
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
b2.eb(c,a,a3,a6,a9)
b2.eb(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.h()
a7=b2.r
a7===$&&A.h()
k=b2.b2(s,a8,r,b2.b2(s,a5,r,b2.b2(s,a2,r,b2.b2(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.h()
b0=b2.w
b0===$&&A.h()
j=b2.b2(s,c,q,j,a7,b0)
i=b2.b2(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.b6(s,B.b.Z(1,b1)-1,b1)
b2.bf(s,217)
return J.bs(B.e.gH(s.c),0,s.a)},
bP(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gM()===B.p){s=a.a
s=(s==null?c:s.gU())==null&&a.gdI()>=3}else s=!1
if(s){s=a.a
this.fN(J.br(s.gH(s)),a.a.gaG(),a.gdI(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aH(m,n,q)
if(q==null)q=new A.dM()
l=q.gU()
l=l==null?c:l.gM()
k=(l==null?q.gM():l)!==B.p?q.aC(B.p):q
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
eb(a,b,c,d,e){var s,r,q,p,o,n,m,l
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
cc(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.kr(l,s)},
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
s=A.qX(!1)
b.aM(s)
r=J.bs(B.e.gH(s.c),0,s.a)
this.bf(a,225)
a.ao(r.length+8)
a.b0(1165519206)
a.ao(0)
a.b_(r)},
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
a.D(B.aU[s])}for(r=0;r<=11;++r)a.D(B.a6[r])
a.D(16)
for(q=0;q<16;){++q
a.D(B.aI[q])}for(p=0;p<=161;++p)a.D(B.aL[p])
a.D(1)
for(o=0;o<16;){++o
a.D(B.aP[o])}for(n=0;n<=11;++n)a.D(B.a6[n])
a.D(17)
for(m=0;m<16;){++m
a.D(B.aM[m])}for(l=0;l<=161;++l)a.D(B.aQ[l])},
b2(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.hc(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a_[r]
p=d[r]
s&2&&A.i(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.b6(a,a2.a[0],a2.b[0])
else{n=B.b.geZ(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.b6(a,q[n],a2.b[n])
e.b6(a,A.v1(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.b6(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.b.B(j,4)
for(h=1;h<=i;++h)e.b6(a,q[240],p[240])
j&=15}g=c[k]
n=B.b.geZ(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.b6(a,q[f],p[f])
e.b6(a,g>0?g:g+B.b.Z(1,n)-1,n)
l=k+1}if(m!==63)e.b6(a,q[0],p[0])
return s},
b6(a,b,c){var s,r,q=this
q.as=(B.b.Z(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.b.b3(q.as,s)&255
a.D(r)
if(r===255)a.D(0)}q.as=(q.as&B.b.Z(1,s)-1)>>>0}}
A.kr.prototype={
gk(a){return this.b}}
A.iE.prototype={
b1(){return"FrameType."+this.b}}
A.ex.prototype={
fD(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.a.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.e(A.qJ("An Image can only have 1-4 channels."))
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
r=J.br(s.gH(s))
q=J.bs(b,c,null)
if(a1===B.J)b2=B.c.aL(b4*a8/8)
else if(a1===B.K){s=B.c.aL(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.N)s=B.c.aL(s/2)
else{p=B.cv.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaG()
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
switch(c.a){case 0:if(e==null){s=B.c.aL(a*d/8)
r=new A.ey(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aL(a/8)
r=new A.ey(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aL(a*(d<<1>>>0)/8)
r=new A.eA(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aL(a/4)
r=new A.eA(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aL(a*1.5):B.c.aL(a/2)
r=new A.eB(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aL(a/2)
r=new A.eB(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.eC(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.eC(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.ez(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.ez(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.h7(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.h6(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.h4(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.h5(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.h1(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.h2(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.h3(new Float64Array(a*b*4*d),a,b,d)
break}},
A(a){var s=this
return"Image("+s.gcJ()+", "+s.gcA()+", "+s.gM().b+", "+s.gdI()+")"},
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
gdI(){var s=this.a
s=s==null?null:s.gU()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.aN.prototype={
gU(){return null}}
A.h1.prototype={
gM(){return B.O},
gH(a){return B.q.gH(this.d)},
gaG(){return this.a*this.c*2},
gq(a){return A.qY(this)},
gk(a){return this.d.byteLength},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.cZ)||c.d!==this)c=A.qY(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.h2.prototype={
gM(){return B.L},
gH(a){return B.z.gH(this.d)},
gq(a){return A.qZ(this)},
gk(a){return this.d.byteLength},
gaG(){return this.a*this.c*4},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.d_)||c.d!==this)c=A.qZ(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.h3.prototype={
gM(){return B.M},
gH(a){return B.an.gH(this.d)},
gk(a){return this.d.byteLength},
gq(a){return A.r_(this)},
gaG(){return this.a*this.c*8},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.d0)||c.d!==this)c=A.r_(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.h4.prototype={
gM(){return B.Y},
gH(a){return B.ao.gH(this.d)},
gq(a){return A.r0(this)},
gk(a){return this.d.byteLength},
gaG(){return this.a*this.c*2},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.d1)||c.d!==this)c=A.r0(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.h5.prototype={
gM(){return B.Z},
gH(a){return B.a0.gH(this.d)},
gaG(){return this.a*this.c*4},
gq(a){return A.r1(this)},
gk(a){return this.d.byteLength},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.d2)||c.d!==this)c=A.r1(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.h6.prototype={
gM(){return B.X},
gH(a){return B.ap.gH(this.d)},
gaG(){return this.a*this.c},
gq(a){return A.r2(this)},
gk(a){return this.d.byteLength},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.d3)||c.d!==this)c=A.r2(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.ey.prototype={
iR(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.ia()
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
gq(a){return A.r3(this)},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.d4)||c.f!==this)c=A.r3(this)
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
gaG(){return this.e},
gU(){return this.f}}
A.ez.prototype={
gM(){return B.V},
gH(a){return B.q.gH(this.d)},
gL(){var s=this.e
s=s==null?null:s.gL()
return s==null?65535:s},
gaG(){return this.a*this.c*2},
gq(a){return A.r4(this)},
gk(a){return this.d.byteLength},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.d5)||c.d!==this)c=A.r4(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gU(){return this.e}}
A.eA.prototype={
iS(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.ia()
this.d=s},
gM(){return B.K},
gH(a){var s=this.d
s===$&&A.h()
return B.e.gH(s)},
gq(a){return A.r5(this)},
gk(a){var s=this.d
s===$&&A.h()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?3:s},
aH(a,b,c){var s,r,q
if(c==null||!(c instanceof A.d6)||c.f!==this)c=A.r5(this)
c.a=a
c.b=b
s=c.gf_()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.b.B(q,3)
c.d=q&7
return c},
A(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gaG(){return this.e},
gU(){return this.f}}
A.h7.prototype={
gM(){return B.W},
gH(a){return B.t.gH(this.d)},
gaG(){return this.a*this.c*4},
gq(a){return A.r6(this)},
gk(a){return this.d.byteLength},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.d7)||c.d!==this)c=A.r6(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.eB.prototype={
iT(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.ia()
this.d=s},
gM(){return B.N},
gH(a){var s=this.d
s===$&&A.h()
return B.e.gH(s)},
gq(a){return A.r7(this)},
gk(a){var s=this.d
s===$&&A.h()
return s.byteLength},
gL(){var s=this.f
s=s==null?null:s.gL()
return s==null?15:s},
aH(a,b,c){var s,r,q
if(c==null||!(c instanceof A.d8)||c.e!==this)c=A.r7(this)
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
gaG(){return this.e},
gU(){return this.f}}
A.eC.prototype={
gM(){return B.p},
gH(a){return B.e.gH(this.d)},
gaG(){return this.a*this.c},
gq(a){return A.r8(this)},
gk(a){return this.d.byteLength},
gL(){var s=this.e
s=s==null?null:s.gL()
return s==null?255:s},
aH(a,b,c){var s,r
if(c==null||!(c instanceof A.d9)||c.d!==this)c=A.r8(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
A(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gU(){return this.e}}
A.cZ.prototype={
a4(){var s=this
return new A.cZ(s.a,s.b,s.c,s.d)},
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
r=r!=null?r:A.aL()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.cl(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gI(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.az
r=r!=null?r:A.aL()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sI(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.cl(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gO(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aL()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aL()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sO(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cl(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.cl(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gN(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aL()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aL()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sN(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cl(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.cl(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aL()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.az
s=s!=null?s:A.aL()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.cl(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.cl(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga2(){return this.gF()/1},
ga3(){return this.d.c===2?this.gI():A.ak(this)},
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cZ){s=A.q(n,A.f(n).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=J.w(b)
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
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d_.prototype={
a4(){var s=this
return new A.d_(s.a,s.b,s.c,s.d)},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d_){s=A.q(n,A.f(n).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=J.w(b)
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
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d0.prototype={
a4(){var s=this
return new A.d0(s.a,s.b,s.c,s.d)},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d0){s=A.q(n,A.f(n).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=J.w(b)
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
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d1.prototype={
a4(){var s=this
return new A.d1(s.a,s.b,s.c,s.d)},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d1){s=A.q(n,A.f(n).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=J.w(b)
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
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d2.prototype={
a4(){var s=this
return new A.d2(s.a,s.b,s.c,s.d)},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d2){s=A.q(n,A.f(n).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=J.w(b)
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
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d3.prototype={
a4(){var s=this
return new A.d3(s.a,s.b,s.c,s.d)},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d3){s=A.q(n,A.f(n).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=J.w(b)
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
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d4.prototype={
a4(){var s=this
return new A.d4(s.a,s.b,s.c,s.d,s.e,s.f)},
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
return B.b.b3(s[q],p)&1},
az(a){var s=this.f,r=s.f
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
n=B.b.Z(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.az(b)},
m(a,b,c){return this.bS(b,c)},
gI(){return this.az(0)},
sI(a){this.bS(0,a)},
gO(){return this.f.c===2?this.az(0):this.az(1)},
sO(a){this.bS(this.f.c===2?0:1,a)},
gN(){return this.f.c===2?this.az(0):this.az(2)},
sN(a){this.bS(this.f.c===2?0:2,a)},
gF(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.c7(s.dc(0))
else{q=r.c
if(q===2)r=s.az(1)
else r=q<4?r.gL():s.az(3)}return r},
sF(a){this.bS(this.f.c===2?1:3,a)},
ga2(){return this.gF()/this.f.gL()},
ga3(){return this.f.c===2?this.az(0):A.ak(this)},
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d4){s=A.q(p,A.f(p).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.w(b)
if(s.gk(b)!==q)return!1
if(p.az(0)!==s.h(b,0))return!1
if(q>1){if(p.az(1)!==s.h(b,1))return!1
if(q>2){if(p.az(2)!==s.h(b,2))return!1
if(q>3)if(p.az(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d5.prototype={
a4(){var s=this
return new A.d5(s.a,s.b,s.c,s.d)},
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
aN(a){var s,r=this.d,q=r.e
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
h(a,b){return this.aN(b)},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d5){s=A.q(p,A.f(p).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.w(b)
if(s.gk(b)!==q)return!1
if(p.aN(0)!==s.h(b,0))return!1
if(q>1){if(p.aN(1)!==s.h(b,1))return!1
if(q>2){if(p.aN(2)!==s.h(b,2))return!1
if(q>3)if(p.aN(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d6.prototype={
a4(){var s=this
return new A.d6(s.a,s.b,s.c,s.d,s.e,s.f)},
gk(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gU(){return this.f.f},
gL(){var s=this.f.f
s=s==null?null:s.gL()
return s==null?3:s},
gM(){return B.K},
gf_(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gn(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gf_()
s.d=r&7
s.c=s.e+B.b.B(r,3)}r=s.c
q=q.d
q===$&&A.h()
return r<q.length},
dd(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.h()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.b.b3(s[r],q)&3},
aA(a){var s=this.f,r=s.f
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
o=B.b.Z(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.aA(b)},
m(a,b,c){return this.bT(b,c)},
gI(){return this.aA(0)},
sI(a){this.bT(0,a)},
gO(){return this.f.c===2?this.aA(0):this.aA(1)},
sO(a){this.bT(this.f.c===2?0:1,a)},
gN(){return this.f.c===2?this.aA(0):this.aA(2)},
sN(a){this.bT(this.f.c===2?0:2,a)},
gF(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.c7(s.dd(0))
else{q=r.c
if(q===2)r=s.aA(1)
else r=q<4?r.gL():s.aA(3)}return r},
sF(a){this.bT(this.f.c===2?1:3,a)},
ga2(){return this.gF()/this.f.gL()},
ga3(){return this.f.c===2?this.aA(0):A.ak(this)},
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d6){s=A.q(p,A.f(p).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.w(b)
if(s.gk(b)!==q)return!1
if(p.aA(0)!==s.h(b,0))return!1
if(q>1){if(p.aA(1)!==s.h(b,1))return!1
if(q>2){if(p.aA(2)!==s.h(b,2))return!1
if(q>3)if(p.aA(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d7.prototype={
a4(){var s=this
return new A.d7(s.a,s.b,s.c,s.d)},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d7){s=A.q(n,A.f(n).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=J.w(b)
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
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d8.prototype={
a4(){var s=this
return new A.d8(s.a,s.b,s.c,s.d,s.e)},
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
return B.b.b3(s[r],q)&15},
aB(a){var s=this.e,r=s.f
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
n=B.b.Z(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aB(b)},
m(a,b,c){return this.bU(b,c)},
gI(){return this.aB(0)},
sI(a){this.bU(0,a)},
gO(){return this.e.c===2?this.aB(0):this.aB(1)},
sO(a){this.bU(this.e.c===2?0:1,a)},
gN(){return this.e.c===2?this.aB(0):this.aB(2)},
sN(a){this.bU(this.e.c===2?0:2,a)},
gF(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.c7(s.de(0))
else{q=r.c
if(q===2)r=s.aB(1)
else r=q<4?r.gL():s.aB(3)}return r},
sF(a){this.bU(this.e.c===2?1:3,a)},
ga2(){return this.gF()/this.e.gL()},
ga3(){return this.e.c===2?this.aB(0):A.ak(this)},
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d8){s=A.q(p,A.f(p).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){q=p.e.c
s=J.w(b)
if(s.gk(b)!==q)return!1
if(p.aB(0)!==s.h(b,0))return!1
if(q>1){if(p.aB(1)!==s.h(b,1))return!1
if(q>2){if(p.aB(2)!==s.h(b,2))return!1
if(q>3)if(p.aB(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.d9.prototype={
a4(){var s=this
return new A.d9(s.a,s.b,s.c,s.d)},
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
aN(a){var s,r=this.d,q=r.e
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
h(a,b){return this.aN(b)},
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
gq(a){return new A.a8(this)},
S(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d9){s=A.q(p,A.f(p).i("d.E"))
s=A.C(s)
r=A.q(b,A.f(b).i("d.E"))
return s===A.C(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.w(b)
if(s.gk(b)!==q)return!1
if(p.aN(0)!==s.h(b,0))return!1
if(q>1){if(p.aN(1)!==s.h(b,1))return!1
if(q>2){if(p.aN(2)!==s.h(b,2))return!1
if(q>3)if(p.aN(3)!==s.h(b,3))return!1}}return!0}return!1},
gG(a){var s=A.q(this,A.f(this).i("d.E"))
return A.C(s)},
aC(a){return A.bD(this,null,a,null)},
$iB:1,
$iM:1,
$iD:1}
A.dM.prototype={
a4(){return new A.dM()},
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
return b instanceof A.dM},
gG(a){return 0},
gq(a){return new A.a8(this)},
aC(a){return this},
$iB:1,
$iM:1,
$iD:1}
A.iH.prototype={
A(a){return"ImageException: "+this.a}}
A.j5.prototype={
D(a){var s,r=this,q=r.a
if(q===r.c.length)r.eo(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.i(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
b_(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.eo(r)
r=p.c
q=p.a
B.e.aq(r,q,q+s,a)
p.a+=s},
ao(a){var s=this
if(s.b){s.D(B.b.B(a,8)&255)
s.D(a&255)
return}s.D(a&255)
s.D(B.b.B(a,8)&255)},
b0(a){var s=this
if(s.b){s.D(B.b.B(a,24)&255)
s.D(B.b.B(a,16)&255)
s.D(B.b.B(a,8)&255)
s.D(a&255)
return}s.D(a&255)
s.D(B.b.B(a,8)&255)
s.D(B.b.B(a,16)&255)
s.D(B.b.B(a,24)&255)},
eo(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.e.aq(q,0,this.a,s)
this.c=q},
gk(a){return this.a}}
A.O.prototype={
b1(){return"PdfEditReason."+this.b}}
A.e7.prototype={
dv(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.pe(),b0=$.u0(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
if(b2){if(0>=b1)return A.a(b0,0)
s=b0[0]
if(1>=b1)return A.a(b0,1)
b3=b0[1]
if(2>=b1)return A.a(b0,2)
b4=b0[2]
if(3>=b1)return A.a(b0,3)
b5=b0[3]
b1=b4}else{b1=b4
s=a5}if(!b2)throw A.e(A.Q("Pattern matching error"))
r=A.ci(b6,0)
q=A.ci(b6,4)
p=A.ci(b6,8)
o=A.ci(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.ci(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.ci(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.ci(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.ci(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.il(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.c9()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.c9()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.c9()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.c9()
o=(g^d)>>>0
A.ij(b6,k,a2)
A.ij(b6,j,a3)
A.ij(b6,i,a4)
A.ij(b6,h,o)}}}
A.il.prototype={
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
A.ii.prototype={
$1(a){var s,r,q,p=$.pe(),o=a>>>24,n=p.length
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
A.ik.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:13}
A.fS.prototype={
A(a){return this.b.A(0)},
fc(a,b,c){var s=this,r=s.a.bx(a,b),q=r.a,p=r.b,o=new A.iv(),n=new A.iu()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cD(a,b){return this.fc(a,b,0)},
i8(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.ir(b)+" RG "+B.c.an(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.H)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.fc(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.al(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.a.cO(o,n)
m=j.length>=4
i=d
h=d
g=d
if(m){f=j[0]
i=j[1]
h=j[2]
g=j[3]}else f=d
if(!m)throw A.e(A.Q("Pattern matching error"))
if(typeof f!=="number")return f.P()
if(typeof h!=="number")return A.I(h)
if(typeof i!=="number")return i.P()
if(typeof g!=="number")return A.I(g)
e.bR(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.al(o[l],B.a.gR(o),"l")
s.a+="S\n"}},
i6(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.ir(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.H)(a),++q){p=a[q]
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
if(!n)throw A.e(A.Q("Pattern matching error"))
if(typeof k!=="number")return k.aa()
p=B.c.an(B.c.V(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.P()
p=m+k*c
A.a7(j)
this.al(j,p,"m")
if(typeof l!=="number")return A.I(l)
this.al(j+l,p,"l")
s.a+="S\n"}},
i7(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
if(!r)throw A.e(A.Q("Pattern matching error"))
n=new A.is(f)
m=new A.it(f)
h.cD(s,q)
h.cD(f.d+f.b,f.c+f.a)
s=h.b
r=A.ir(b)+" rg "+A.ir(A.uM(b))+" RG "+B.c.an(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.al(A.a7(r),A.a7(q),"m")
q=n.$1(16)
r=m.$1(1)
h.al(A.a7(q),A.a7(r),g)
h.bR(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.al(A.a7(r),A.a7(q),g)
h.bR(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.al(A.a7(q),A.a7(r),g)
r=n.$1(5)
q=m.$1(19)
h.al(A.a7(r),A.a7(q),g)
q=n.$1(5)
r=m.$1(15)
h.al(A.a7(q),A.a7(r),g)
r=n.$1(4)
q=m.$1(15)
h.al(A.a7(r),A.a7(q),g)
h.bR(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.al(A.a7(q),A.a7(r),g)
h.bR(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.dq,B.dr,B.dp],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.al(A.a7(j),A.a7(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.al(A.a7(p),A.a7(i),g)}s.a+="S\n"},
bR(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.al(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.al(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.al(c,d,"c")},
al(a,b,c){var s,r,q
this.c=new A.v(a,b)
s=this.a.bx(a,b)
r=this.b
q=B.c.an(s.a,3)+" "+B.c.an(s.b,3)+" "+c+"\n"
r.a+=q}}
A.iv.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:40}
A.iu.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:40}
A.is.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:9}
A.it.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:9}
A.oF.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.d)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cz(m))B.a.E(l,a.Y(m,new A.oE(o,m),n))
return l},
$S:30}
A.oE.prototype={
$1(a){return A.xt(this.a,a,this.b)},
$S:87}
A.nj.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.e(B.bI)
s=A.z(h,t.hW)
r=new A.nk(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.H)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.a.p(r.$1(B.c.v(A.aj(n))).a,o)}for(h=this.b.gaR(),q=h.a,n=A.f(h),h=new A.cV(q.gq(q),h.b,n.i("cV<1,2>")),q=this.c,n=n.y[1];h.l();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.td(l)
if(!q.C(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.aP(q,q.r,A.f(q).c),q=h.$ti.c;h.l();){n=h.d
i=A.td(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.a5(0,new A.ni(a))
return a.ap()},
$S:7}
A.nk.prototype={
$1(a){var s,r
this.a.bZ(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.cB(A.b([],t.hd),A.z(r,t.N),A.a0(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:101}
A.ni.prototype={
$2(a,b){return A.wo(this.a,A.l(a),t.hW.a(b))},
$S:104}
A.cB.prototype={}
A.bA.prototype={
gcQ(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.e4()
r.d=s
q=s}return q},
gc4(){var s=this.gcQ(),r=B.am.h(0,s)
if(r==null)s=B.dz.C(0,s)?"other":null
else s=r
return s},
gf0(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gcQ()!==3&&!s.cv("Cap")},
cv(a){return!J.E(A.dL(this.a,a,new A.jQ(this),t.S),0)},
cH(a){return A.dL(this.a,a,new A.k1(this),t.N)},
bL(a,b){return!J.E(A.dL(this.a,a,new A.jW(this,b),t.S),0)},
gf6(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gix(){return A.dK(this.a,new A.jT(this))},
dH(a){var s,r=this.a,q=t.S,p=A.dL(r,a,new A.jS(this),q)
if(J.E(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.l(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bm()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.l(p)],t.a),t.n)}},
iD(a){var s,r,q=null,p=this.a,o=A.am(p,16,new A.jU(this),t.H),n=J.w(o),m=n.gk(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.e(A.Q("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.bE(s,l,k,j)
r=a.aU(Math.min(A.aZ(s),A.aZ(k)),Math.max(A.aZ(l),A.aZ(j)))
if(typeof s!=="number")return s.ba()
if(typeof k!=="number")return A.I(k)
if(typeof l!=="number")return l.ba()
if(typeof j!=="number")return A.I(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
iv(a){var s,r,q,p,o,n,m=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.am(s,32,new A.jR(this,n,a),o))
return m},
fv(a){var s,r,q,p,o,n,m,l=new A.jY(this,a),k=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.ap(n)
if(m!==0)k.push(n)}return k},
gfu(){return A.am(this.a,12,new A.jX(this),t.V)},
iJ(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.am(s,16,new A.k_(this),r)},
bC(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.cv(p))o.bL(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.jQ.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.k1.prototype={
$1(a){var s=this.a
return A.dK(s.a,new A.k0(s,a))},
$S:22}
A.k0.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:6}
A.jW.prototype={
$1(a){var s=this.a
return A.py(s.a,this.b,new A.jV(s,a),t.S)},
$S:1}
A.jV.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.jT.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:6}
A.jS.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.jU.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bw(r,a,4)},
$S:8}
A.jR.prototype={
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
if(!f)throw A.e(A.Q("Pattern matching error"))
g=t.u
j=A.b([k,q,o,m],g)
B.a.bo(j)
i=A.b([r,p,n,l],g)
B.a.bo(i)
return this.c.bE(B.a.gW(j),B.a.gW(i),B.a.gR(j),B.a.gR(i))},
$S:8}
A.jY.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.am(n,m*8,new A.jZ(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.w(l),r=this.b,q=0;q<s.gk(l);q+=2){p=r.aU(s.h(l,q),s.h(l,q+1))
B.a.E(n,A.b([p.a,p.b],o))}return n},
$S:8}
A.jZ.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bw(r,a,q*2)},
$S:8}
A.jX.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.a.gR(A.bw(q,a,3))
r=A.as("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s").dz(r.gix())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.yb(s)},
$S:32}
A.k_.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.aj(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:1}
A.mC.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gc4()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.cv("IRT")
r=a.dH("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.cH("Contents")
p=A.as("\\r\\n|\\r")
o=A.b4(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.iD(n)
l=a.iv(n)
n=a.fv(n)
k=e==="drawing"?a.gfu():1
j=a.iJ()
i=a.cH("T")
h=A.th(a.cH("M"))
if(h==null)h=A.th(a.cH("CreationDate"))
g.c.m(0,q,A.ag(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gf0(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:10}
A.lt.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.aT(new A.a_(r,A.f(r).i("a_<1>")),j),r.E(0,s.a),r=A.aP(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.e(B.a5)
if(!A.i3(l,a,p,new A.lp(s,p)))throw A.e(B.a5)}r=s.a
if(r.a!==0)A.xx(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.r(new A.cq("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.b3(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.H)(k),++n)A.w4(l,a,o,k[n])},
$S:3}
A.lp.prototype={
$1(a){var s,r,q,p
if(a.gc4()==null)throw A.e(B.a5)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gf0())A.r(B.bF)
r=A.as("\\r\\n|\\n")
q=!1
if(a.bL("Contents",A.b4(s,r,"\r")))if(a.bL("M",A.tp(new A.b7(Date.now(),0,!1)))){if(a.cv("RC")){p=B.b8.fY(s,0,s.length)
r=p==null?s:p
r=a.bL("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.b4(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.r(B.bA)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.e(B.bp)},
$S:10}
A.lu.prototype={
$1(a){return J.E(t.d2.a(a).h(0,"kind"),"highlight")},
$S:117}
A.mJ.prototype={
$1(a){var s,r,q,p=this,o=a.dH(a.gcQ()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.dH("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:10}
A.mK.prototype={
$2(a,b){A.l(a)
return A.l(b)-a},
$S:6}
A.mL.prototype={
$1(a){return a.bC(0)},
$S:10}
A.le.prototype={
$1(a){return B.am.h(0,A.l(a))===this.a},
$S:0}
A.lf.prototype={
$0(){return A.r(B.v)},
$S:34}
A.lg.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.b.a1(J.ap(this.c),2)],t.a),t.S)+1},
$S:1}
A.lh.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.li.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.lj.prototype={
$2(a,b){A.at(a)
A.at(b)
if(b.length!==0&&!this.a.bL(a,b))throw A.e(B.v)},
$S:75}
A.lk.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.lU.prototype={
$1(a){return this.a.Y(this.b,new A.lW(this.c,t.aG.a(a)),t.o)},
$S:96}
A.lW.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.i3(s,a,o,new A.lV(p,o))},
$S:2}
A.lV.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:10}
A.lS.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gc4()==null||b.gf6())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:35}
A.lT.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gf6())throw A.e(B.v)},
$S:35}
A.mB.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.bq(s==null?""+b:s,null)},
$S:6}
A.mc.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.dJ.prototype={}
A.kK.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.e(B.bs)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.aq(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
cL(a,b){var s=this.e,r=new A.v(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).Y(b,new A.kL(this),t.R)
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
for(;p<k.length;k.length===s||(0,A.H)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.ag(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.kL.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.b3(s,a)},
$S:15}
A.lC.prototype={
$1(a){return A.l(a)+1},
$S:1}
A.lD.prototype={
$0(){return 0},
$S:11}
A.lF.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.fD(r.b,a,r.c,null)
s=A.V(a)
B.a.E(r.d,new A.a9(a,s.i("c(1)").a(new A.lL(r.a)),s.i("a9<1,c>")))},
$S:25}
A.lL.prototype={
$1(a){var s
A.l(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.lG.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.w(a)
if(s.gJ(a))return
A.xS(r.b,r.c,a,new A.lH(a,r.d),b)
B.a.E(r.e,s.aS(a,new A.lI(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:61}
A.lH.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.w(s),q=0;q<r.gk(s);++q)p.push(q)
A.fD(a,p,this.b,null)},
$S:23}
A.lI.prototype={
$1(a){var s
A.l(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.lJ.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.bw(a)
for(r=A.V(s),q=r.c,r=r.i("c4<1>"),p=0;p<s.length;p+=20){o=new A.c4(s,p,null,r)
o.dU(s,p,null,q)
b.$1(o.cG(0,20).bw(0))}},
$S:70}
A.lK.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.ab(a),q=r.gq(a),p=n.b;q.l();){o=q.gn()
if(!p.C(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.by(a,p.gbD(p)),n.d)},
$S:71}
A.lE.prototype={
$1(a){var s,r
t.L.a(a)
s=A.xU(this.a,a)
r=A.V(a)
B.a.E(this.b,new A.a2(a,r.i("p(1)").a(new A.lB(s)),r.i("a2<1>")))
this.c.$2$isTidy(s,!0)},
$S:25}
A.lB.prototype={
$1(a){return!J.qt(this.a,A.l(a))},
$S:0}
A.n8.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(S)").a(c)
return A.ad(A.dI(this.a),new A.n9(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:74}
A.n9.prototype={
$1(a){A.fD(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(S)")}}
A.n7.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.w(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gk(s);++n){if(o)A.tx(a,n)
if(a.Y(n,new A.n4(q),p))B.a.p(c,n)
A.tB(a,n,null)}m=a.ap()
p=e.d
l=e.e
k=A.tW(m,new A.n5(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.aq(o.a,new A.bl(k,null))
B.a.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.u(p.$1$3(j,c,new A.n6(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.l();){f=p.gn()
A.fD(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.tu(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:23}
A.n4.prototype={
$1(a){return A.o6(this.a,a)},
$S:0}
A.n5.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.n3(),t.p)},
$S:13}
A.n3.prototype={
$1(a){return a.ap()},
$S:7}
A.n6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.al(this.a,0,t.S),r=J.u(s.a),q=s.b,s=new A.P(r,q,A.f(s).i("P<1>")),p=this.b,o=this.c,n=J.w(o);s.l();){m=s.c
m=m>=0?new A.v(q+m,r.gn()):A.r(A.T())
l=m.b
m=A.fG(a,m.a,!1)
k=A.fG(p,n.h(o,l),!0)
if(!A.tH(A.qb(m),A.qb(k)))j.push(l)}return j},
$S:24}
A.nc.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.fD(p,o,a,null)
s=A.rQ(a)
if(s===0)return B.a7
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.fG(a,q,!1))
for(q=0;q<o.length;++q)A.tx(a,q)
return A.ad(A.dI(p.a),new A.nb(a,o,s,r),t.L)},
$S:24}
A.nb.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.fD(m.a,k,a,null)
if(A.rQ(a)===m.c)return B.a7
l=A.b([],l)
for(k=A.al(s,0,t.S),s=J.u(k.a),q=k.b,k=new A.P(s,q,A.f(k).i("P<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.v(q+o,s.gn()):A.r(A.T())
r=o.a
n=A.fG(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.tX(n,p[r]))l.push(o.b)}return l},
$S:24}
A.md.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.ap(s.d),s.e],t.a),t.S)},
$S:1}
A.mN.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.Y(p,new A.mM(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.E(r,0))throw A.e(B.aE)
try{n.j("FPDFPage_InsertObject",A.b([a,A.mw(n,r,s.bl(0,s.gbv()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.r(B.A)}finally{m.j("FPDF_CloseXObject",A.b([A.l(r)],l),t.n)}},
$S:2}
A.mM.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.b3(s,a)},
$S:84}
A.lP.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.o6(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gX()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gX()],s),r)
this.b.p(0,this.c)},
$S:3}
A.m5.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.am(q,16,new A.m4(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.b.a9(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.m4.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:3}
A.mG.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.e(B.ah)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.z(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.al(m,0,l),j=J.u(k.a),i=k.b,k=new A.P(j,i,A.f(k).i("P<1>"));k.l();){h=k.c
h=h>=0?new A.v(i+h,j.gn()):A.r(A.T())
g=h.a
f=h.b
if(f.a===0&&!p.u(f.b))p.m(0,f.b,g)
else B.a.p(n,g)}if(!(m.length===q&&new A.aA(p,p.$ti.i("aA<1,2>")).af(0,new A.mE()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.hZ(e))k.push(e)
d=A.qM(new A.a2(k,t.gw.a(p.gbi()),t.o4),a6)
if(d!=null)throw A.e(A.bi(B.d7,a2,a2,B.f,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.e(A.bi(B.d8,a2,a2,B.f,a2,B.a.gW(k)+1))
if(k.length!==0)return A.pQ(s,m)}c=A.rP(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.u(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.a.E(a3,c)
b=A.te(a7,a3)
a3=A.aT(n,a6)
a3.E(0,b)
for(a4=A.al(m,0,l),a5=J.u(a4.a),a6=a4.b,a4=new A.P(a5,a6,A.f(a4).i("P<1>"));a4.l();){o=a4.c
o=o>=0?new A.v(a6+o,a5.gn()):A.r(A.T())
a=o.a
f=o.b
a0=f.c
if(!a3.C(0,a)&&B.b.a9(a0,4)===0)continue
A.rW(a7,a,s.cL(f.a,f.b),a0)}a1=b.a===0?a7.ap():A.yJ(a7.ap(),new A.mF(s))
a3=s.c
return A.u_(a1,a7,new A.aB(a3,A.f(a3).i("aB<2>")))},
$S:7}
A.mE.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:73}
A.mF.prototype={
$0(){var s=this.a
return A.ad(A.aq(s.a,B.a.gW(s.b)),new A.mD(),t.p)},
$S:13}
A.mD.prototype={
$1(a){return a.ap()},
$S:7}
A.mA.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.lZ.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.te(a,A.rP(o,n,A.cQ(n.length,t.S),a,!0))
for(n=A.al(n,0,t.aK),s=J.u(n.a),r=n.b,n=new A.P(s,r,A.f(n).i("P<1>"));n.l();){q=n.c
q=q>=0?new A.v(r+q,s.gn()):A.r(A.T())
p=q.b
A.rW(a,q.a,o.cL(p.a,p.b),p.c)}o=o.c
return A.u_(a.ap(),a,new A.aB(o,A.f(o).i("aB<2>")))},
$S:7}
A.ew.prototype={}
A.bJ.prototype={
il(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.jm(e,this)
p=new A.jn(e,this)
o=J.w(a)
n=Math.max(J.qu(q.$1(o.h(a,0))),0)
m=Math.min(J.qs(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.qu(p.$1(o.h(a,1))),0)
k=Math.min(J.qs(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.jl.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.w(a)
q=r.gk(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.e(A.Q("Pattern matching error"))
n.toString
r=B.c.v(A.aj(n))
q=A.b([],t.u)
p.toString
s=J.u(s.a(p))
while(s.l()){m=s.gn()
m.toString
q.push(A.aj(m))}s=this.a
o.toString
l=B.c.v(A.aj(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.bJ(r,q,s[l])},
$S:57}
A.jm.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:9}
A.jn.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:9}
A.fz.prototype={
gim(){return""+this.c+":"+this.d},
gc4(){var s=B.l.h(0,this.f)
s.toString
return s},
gis(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="comboBox"){s=B.l.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gc0(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.gX(),q.e],t.a),t.S)
q.r!==$&&A.e4()
q.r=r
p=r}return p},
gdE(){return(this.gc0()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gfa(){var s=B.l.h(0,this.f)
s.toString
return s==="text"&&(this.gc0()&4096)!==0},
gdD(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.gX(),this.e],t.a),t.S)!==0},
gaT(){var s,r=this,q=r.w
if(q===$){s=A.dK(r.a.a,new A.l3(r))
r.w!==$&&A.e4()
r.w=s
q=s}return q},
giK(){var s=this.f,r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.dK(this.a.a,new A.l5(this)):""},
gdJ(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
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
s.push(A.dK(q,new A.l4(i,l)));++l}j=s}else j=B.f
i.x!==$&&A.e4()
h=i.x=j}return h},
gcI(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.gdJ(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cE(n)
if(k===0)A.r(B.U)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.l.h(0,s)
r.toString
if(r!=="checkBox"){s=B.l.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.dK(o,new A.l6(j))},
gii(){return A.am(this.a.a,4,new A.l2(this),t.jX)},
hj(a){return!J.E(A.dL(this.a.a,a,new A.kY(this),t.S),0)},
gep(){return A.dL(this.a.a,"MaxLen",new A.l_(this),t.I)},
hw(){var s,r,q,p=this
if(p.gdE()||(p.gc0()&8388608)!==0)return null
p.dl(B.h.aa("i",5000))
s=p.a
r=s.a
q=A.dK(r,new A.l0(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.gX()],t.a),t.S)
return q>0&&q<5000?q:null},
d2(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.gX(),this.e],t.a),t.S)===0)throw A.e(A.bi(B.cM,null,this.gaT(),B.f,null,null))},
dl(a){var s,r,q=this
q.d2()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.gX(),q.b],t.a),t.S)
A.py(r,a,new A.l1(q),t.o)},
hH(a){var s,r,q,p,o=this
if(o.gdD()===a)return
o.d2()
s=o.a
r=s.a
q=t.a
p=t.S
r.j("FORM_OnChar",A.b([s.gX(),o.b,32,0],q),p)
r.j("FORM_ForceToKillFocus",A.b([s.gX()],q),p)
if(o.gdD()===a)return
s=o.gc4()==="radioButton"&&!a?B.cO:B.aX
throw A.e(A.bi(s,null,o.gaT(),B.f,null,null))},
fQ(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.gdJ(),h=B.a.bH(i,a)
if(h<0){i=B.l.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gc0()&262144)===0)throw A.e(A.et('"'+a+'" is not one of the choices of "'+k.gaT()+'".'))
return k.eA(a)}k.d2()
if((k.gc0()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cE(n)
if(l===0)A.r(B.U)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.gX(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.gX()],r),q)
if(k.gcI()!==a)throw A.e(A.bi(B.aX,null,k.gaT(),B.f,null,null))},
eA(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.as("[\u2018\u2019\u201a\u2032]")
l=A.b4(a,l,"'")
s=A.as("[\u201c\u201d\u201e\u2033]")
l=A.b4(l,s,'"')
s=A.as("[\u2010-\u2015\u2212]")
l=A.b4(l,s,"-")
s=A.as("[\xa0\u2000-\u200a\u202f]")
l=A.b4(l,s," ")
s=A.as("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
l=A.b4(l,s,"")
l=A.b4(l,"\u2026","...")
s=A.as(m)
r=o.gfa()?"\r":" "
q=A.b4(l,s,r)
if(o.gcI()===q)return
if(!o.fO(q)){l=o.gis()?B.cQ:B.aY
throw A.e(A.bi(l,n,o.gaT(),B.f,n,n))}p=o.gep()
if(p!=null&&new A.c1(q).gk(0)>p)throw A.e(A.bi(B.cR,n,o.gaT(),B.f,p,n))
o.dl(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.gX()],t.a),t.S)
l=o.gcI()
s=A.as(m)
l=A.b4(l,s,"\n")
s=A.as(m)
if(l!==A.b4(q,s,"\n"))throw A.e(A.bi(B.cS,n,o.gaT(),B.f,n,n))},
fO(a){var s,r,q,p=new A.kX()
if(new A.c1(a).a_(0,new A.kS(p)))return!1
s=t.mO
r=s.i("a2<d.E>")
q=A.aT(new A.a2(new A.c1(a),s.i("p(d.E)").a(new A.kT(p)),r),r.i("d.E"))
if(q.a===0)return!0
p=new A.kV(this)
return q.af(0,new A.kU(p.$1(" "),p))}}
A.l3.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.gX(),s.e,a,b],t.a),t.S)},
$S:6}
A.l5.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.gX(),s.e,a,b],t.a),t.S)},
$S:6}
A.l4.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.gX(),s.e,this.b,a,b],t.a),t.S)},
$S:6}
A.l6.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.gX(),s.e,a,b],t.a),t.S)},
$S:6}
A.l2.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.gX(),r.e,a],t.a),t.S)===0)return null
s=B.a.gcM(A.bw(p,a,1))
return s>0?s:null},
$S:109}
A.kY.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.l_.prototype={
$1(a){var s=this.a
return A.am(s.a.a,4,new A.kZ(s,a),t.I)},
$S:39}
A.kZ.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.v(B.a.gcM(A.bw(q,a,1)))
return s>0?s:null},
$S:39}
A.l0.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.gX(),s.b,a,b],t.a),t.S)},
$S:6}
A.l1.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.gX(),s.b,a],t.a),t.n)},
$S:2}
A.kX.prototype={
$1(a){return a<127},
$S:0}
A.kS.prototype={
$1(a){var s
A.l(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.kT.prototype={
$1(a){return!this.a.$1(A.l(a))},
$S:0}
A.kV.prototype={
$1(a){var s,r=this.a
r.dl(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.gX()],t.a),t.S)
return A.tw(s,new A.kW(r))},
$S:113}
A.kW.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.gX(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.kU.prototype={
$1(a){return!A.tX(this.a,this.b.$1(A.dN(A.l(a))))},
$S:0}
A.na.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.o6(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.gX()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.gX()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.gX()],s),r)}},
$S:2}
A.oK.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.d),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cz(r))continue
A.q_(a,r,new A.oI(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.E(o[s].h(0,"page"),r))break A
A.q_(a,r,new A.oJ(p,a,r,o))}++r}return o},
$S:30}
A.oI.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.pR(s.b,a,q,new A.oH(s.d,q,r,A.b3(r,a)))},
$S:2}
A.oH.prototype={
$1(a){var s,r,q,p=this,o=a.gaT(),n=a.f,m=B.l.h(0,n)
m.toString
s=A.q0(p.c,a.e,p.d)
r=a.gcI()
q=B.l.h(0,n)
q.toString
if(q!=="checkBox"){n=B.l.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.gdD()
B.a.p(p.a,A.ag(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.giK(),"options",a.gdJ(),"isReadOnly",a.gdE(),"isMultiline",a.gfa(),"fontSize",a.gii()],t.N,t.X))},
$S:26}
A.oJ.prototype={
$1(a){var s=this
A.pR(s.b,a,s.c,new A.oG(s.a,s.d))},
$S:2}
A.oG.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.l.h(0,a.f)
s.toString
if(s==="text"){s=a.gep()
if(s==null)s=a.hj("T")?null:a.hw()}else s=null
r.m(0,"maxLength",s)
return s},
$S:26}
A.nH.prototype={
$1(a){return isFinite(A.a7(a))},
$S:41}
A.nK.prototype={
$1$1(a,b){var s=this
b.i("0(S)").a(a)
return A.ad(A.aq(s.a,s.b),new A.nL(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:142}
A.nL.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.bC)
s=this.a
if(s.length!==0)A.wm(a,s)
a.dw()
s=this.b
new A.a_(s,A.f(s).i("a_<1>")).a5(0,a.gi0())
return this.c.$1(a)},
$S(){return this.d.i("0(S)")}}
A.nN.prototype={
$2(a,b){var s,r,q,p,o=A.z(t.S,t.fu)
for(s=J.u(t.Y.a(b)),r=this.a;s.l();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.vH(a,q,p))}return o},
$S:144}
A.nQ.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.nS(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.v(s.d.length===0?p:A.tW(p,new A.nT(r),!1),o)},
$S:58}
A.nS.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gJ(p)){s=q.c
s=new A.a_(s,A.f(s).i("a_<1>"))}else s=p
r=q.a.$2(a,s)
A.w5(a,q.c,p)
a.dw()
return new A.v(a.ap(),r)},
$S:59}
A.nT.prototype={
$0(){return this.a.$1$1(new A.nR(),t.p)},
$S:13}
A.nR.prototype={
$1(a){return a.ap()},
$S:7}
A.nO.prototype={
$2(a,b){t.Y.a(b)
return A.ad(A.aq(this.a,new A.bl(a,this.b.b)),new A.nP(this.c,b),t.e5)},
$S:60}
A.nP.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:42}
A.nM.prototype={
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
if(A.tH(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.f7(r,q)
s=q}else s=!0
return s},
$S:0}
A.nI.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:42}
A.nJ.prototype={
$2(a,b){var s,r
A.l(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.f7(s,r))throw A.e(A.bi(B.cT,null,null,B.f,null,a+1))},
$S:62}
A.aF.prototype={
fG(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.Y(b,new A.kv(a),t.R),f=A.fG(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.H)(c),++p){for(o=A.pY(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.a.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.H)(c),++p)for(s=A.pY(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.H)(s),++l){q=s[l]
B.e.aF(f,q.a,q.b,0)}s=A.qb(f)
this.b!==$&&A.ia()
this.b=s},
f7(a,b){t.W.a(a)
return A.cQ(a.length,t.S).a_(0,new A.kw(this,a,b))}}
A.kv.prototype={
$1(a){return A.b3(this.a.a,a)},
$S:15}
A.kw.prototype={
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
A.la.prototype={
$2(a,b){var s,r,q,p,o,n
A.l(a)
t.W.a(b)
for(p=J.u(b),o=this.a,n=this.b;p.l();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.tP(n,r))}A.w7(n,a,b,o,this.c.C(0,a))},
$S:63}
A.lo.prototype={
$1(a){var s=this
A.pR(s.a,a,s.b,new A.ln(s.c,s.d,s.e))},
$S:2}
A.ln.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.gdE())A.r(A.bi(B.cN,null,a.gaT(),B.f,null,null))
q=r.b
p=r.c
r=a.f
o=B.l.h(0,r)
o.toString
if(o!=="checkBox"){o=B.l.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.r(A.et('"'+a.gaT()+'" can only be ticked or not.'))
a.hH(p)}else{if(q==null)A.r(A.et('"'+a.gaT()+'" needs text.'))
o=B.l.h(0,r)
o.toString
if(o!=="comboBox"){r=B.l.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.fQ(q)
else a.eA(q)}}catch(n){r=A.aH(n)
if(r instanceof A.K){s=r
if(s.a!==B.aY)throw A.e(s.eW(A.b([a.gim()],t.s)))
this.c.m(0,l,s)}else throw n}m.ag(0,l)},
$S:26}
A.ld.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.b3(a,a1)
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
if(!j)throw A.e(A.Q("Pattern matching error"))
e=a0.bl(f,i,h,g)
if(!o||A.rJ(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.tF(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.mw(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.r(B.A)},
$S:3}
A.lN.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.b3(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.ab(s),q=r.gq(s);q.l();){p=q.gn()
for(o=A.rJ(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.H)(o),++m){l=o[m]
k=l.b
if(p.il(k))a3.push(new A.v(l.a,k))}}if(a3.length===0)return B.aa
j=A.q4(a0,a4,0,!0)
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
if(!n)throw A.e(A.Q("Pattern matching error"))
o=r.h(0,h)
o.toString
a1.j("FPDFPage_InsertObject",A.b([a4,A.mw(a1,o,a2.bl(d,g,f,e))],q),p)}c=A.q4(a0,a4,0,!0)
a0=A.a0(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.H)(a3),++m){s=a3[m]
b=A.pY(a2,s.b,-1)
if(b.length!==0&&B.a.af(b,new A.lM(j,c)))a0.p(0,s.a)}return a0},
$S:64}
A.lM.prototype={
$1(a){return A.x6(this.a,this.b,t.k.a(a))},
$S:65}
A.mP.prototype={
$1(a){return B.c.v(B.c.V(a,0,600))},
$S:27}
A.p4.prototype={
$1(a){return!this.a.C(0,A.l(a))},
$S:0}
A.p6.prototype={
$1(a){A.l(a)
return this.a.bj(this.b).C(0,A.dq(this.c.h(0,a)))},
$S:0}
A.p3.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.t))return b
this.a.m(0,a.a,b)
return a},
$S:67}
A.p7.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.aT(A.my(this.a,a),t.S),r.E(0,b),r=A.aP(r,r.r,A.f(r).c),q=r.$ti.c;r.l();){p=r.d
s.push(new A.t(p==null?q.a(p):p))}return s},
$S:68}
A.p5.prototype={
$1(a){return!this.a.$1(A.l(a))},
$S:0}
A.ml.prototype={
$1(a){var s=this.a.h(0,A.l(a))
return J.E((t.G.b(s)?s:B.x).h(0,"Type"),"/OCG")},
$S:0}
A.K.prototype={
eW(a){var s=this
return new A.K(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
A(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.L(r==null?"":r)}}
A.bl.prototype={}
A.S.prototype={
gX(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.cj(512)
r=n.aj(s,4)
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
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.e(A.et("There is no page "+(a+1)+"."))},
Y(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.E(s,0))throw A.e(A.bi(B.dk,null,null,B.f,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.l(s)],q),t.n)}},
cz(a){return A.am(this.a,8,new A.j4(this,a),t.y)},
hZ(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bz(a){var s,r,q=this.a,p=this.b,o=q.dR(p,a)
if(o==null)throw A.e(B.F)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.wN(o))throw A.e(B.bl)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.fP(o)
return o},
ap(){return this.bz(!1)},
fP(a){var s,r=this,q=null
try{q=A.ad(A.aq(r.a,new A.bl(a,r.d)),new A.j3(r),t.I)}catch(s){if(!(A.aH(s) instanceof A.K))throw s}if(J.E(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.e(B.bH)},
bh(){var s,r,q,p,o=this
o.dw()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.j2.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.j4.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.j3.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:38}
A.oL.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.e(B.bB)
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
if(!q)throw A.e(A.Q("Pattern matching error"))
return new A.bu(m,n,o,p,B.b.a9(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:15}
A.oe.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.of(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.b.V(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.tq(a0),b=l.$1(16),a=A.i2(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.i2(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.xp(r,q)}else r=!1
q=A.yh(a0)
p=this.b.a
p=A.wX(p)||A.wL(p)
return A.ag(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:44}
A.of.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.aV.prototype={
gf8(){return A.cQ(this.b*this.c,t.S).af(0,new A.jc(this))}}
A.jc.prototype={
$1(a){var s=this.a.a,r=A.l(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.oc.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.aj(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bm()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.P()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.e6(k,r,q[p])
p=i
if(typeof p!=="number")return p.P()
q=h.c
r=i
if(typeof r!=="number")return r.P();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.e6(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.P()
J.e6(k,r+2,B.e.h(h.c,i))
r=i
if(typeof r!=="number")return r.P()
q=h.c
p=i
if(typeof p!=="number")return p.P()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.e6(k,r+3,q[p])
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
if(J.E(s,0))throw A.e(B.bx)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.l(s)],q),p)===0)throw A.e(B.T)}finally{m.j("FPDFBitmap_Destroy",A.b([A.l(s)],q),t.n)}},
$S:3}
A.od.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.ow.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.Y(0,new A.ov(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.e(B.T)
return s},
$S:38}
A.ov.prototype={
$1(a){A.tG(this.a,a,this.b,B.aN)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.r(B.A)},
$S:3}
A.mx.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.ob.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.ng.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bw(s,a,4)},
$S:8}
A.o7.prototype={
$1(a){return A.i7(this.a,this.b,A.l(a))},
$S:0}
A.o0.prototype={
$1(a){return A.o6(this.a,a)},
$S:0}
A.o1.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.jb(m,A.b([l],t.t),new A.nX(m,a,k),j)
q=n.d
p=t.P
a.Y(0,new A.nY(m,q),p)
s=a.Y(0,new A.nZ(m),t.R)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.E(r,0))throw A.e(B.aC)
try{k.Y(l,new A.o_(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.l(r)],o),t.n)}},
$S:45}
A.nX.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.nY.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.pX(n,a,new A.nW(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.r(B.A)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.e(B.aC)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:3}
A.nW.prototype={
$1(a){var s=this.a
return s==null?!A.i7(this.b,this.c,a):!s.C(0,a)},
$S:0}
A.nZ.prototype={
$1(a){return A.b3(this.a,a)},
$S:15}
A.o_.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.pX(n,a,new A.nU(n,a))
else A.t1(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.hr(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.nV(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.l(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.r(B.A)},
$S:3}
A.nU.prototype={
$1(a){return A.i7(this.a,this.b,a)},
$S:0}
A.nV.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.np.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.b3(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.gX()],d),c)
s=A.b([],t.lU)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.i7(g,a,p)){n=q==null?null:q.C(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.q0(g,m,f)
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
i=l[3]}if(!k)throw A.e(A.Q("Pattern matching error"))
g.j("FPDFPage_CloseAnnot",A.b([m],d),c)
n=new A.nq(Math.min(4,4000/Math.max(A.aZ(j),A.aZ(i))))
k=n.$1(j)
if(typeof k!=="number")return k.bm()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.bm()
k=k<1}else k=!0
if(k)continue
h=A.q3(g,n.$1(j),n.$1(i),new A.nn(o,n,f,g,e,a),!1)
if(!h.gf8())B.a.p(s,new A.v(h,f.bl(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.gX()],d),c)
return s},
$S:72}
A.nq.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:27}
A.nn.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gbF()),o=r.$1(q.gbv())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.gX(),a,s.f,J.e5(r.$1(q.b)),J.e5(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.no.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.pX(j,a,new A.nm(j,a))
else A.t1(j,a,k)
for(k=J.u(l.c),q=t.a,p=t.n,o=l.d;k.l();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.tP(o,m)
try{A.tF(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.l(r)],q),p)}}},
$S:3}
A.nm.prototype={
$1(a){return A.i7(this.a,this.b,a)},
$S:0}
A.nE.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.A)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.r(B.A)},
$S:3}
A.oU.prototype={
$1(a){var s,r
A.l(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.nw.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(h.a){r=h.c
B.e.aF(h.b.aj(a,r),0,r,255)}r=h.b
q=h.d
p=h.e
o=t.a
s=r.j("FPDFBitmap_CreateEx",A.b([q,p,4,a,q*4],o),t.S)
if(J.E(s,0))throw A.e(B.ag)
try{h.f.$1(s)}finally{r.j("FPDFBitmap_Destroy",A.b([A.l(s)],o),t.n)}o=h.c
n=new Uint8Array(A.J(r.aj(a,o)))
for(r=n.length,m=n.$flags|0,l=0;l<o;l+=4){if(!(l<r))return A.a(n,l)
k=n[l]
j=l+2
if(!(j<r))return A.a(n,j)
i=n[j]
m&2&&A.i(n)
n[l]=i
n[j]=k}return new A.aV(n,q,p)},
$S:14}
A.oh.prototype={
$1(a){var s
A.l(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.ny.prototype={
$1(a){return A.q4(this.a,a,this.b,this.c)},
$S:46}
A.nx.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.gX()],n),m)
q.j("FPDF_FFLDraw",A.b([r.gX(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.gX()],n),m)}},
$S:2}
A.nz.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.e.aF(p.aj(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.E(s,0))throw A.e(B.ag)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.l(s)],r),t.n)}return new Uint8Array(A.J(p.aj(a,q)))},
$S:46}
A.nt.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.e(B.ah)
s=this.a
s.a5(0,new A.ns(a,s,this.b))
return a.ap()},
$S:7}
A.ns.prototype={
$2(a,b){var s
A.l(a)
t.H.a(b)
s=this.a
s.bZ(a)
if(this.b.a>1&&!s.cz(a))return
s.Y(a,new A.nr(this.c,a,b),t.o)},
$S:47}
A.nr.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.b3(c,a5),a0=J.w(b),a1=a0.gk(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.r(A.Q(d))
r=Math.max(A.aZ(s),0)
q=Math.max(A.aZ(a2),0)
if(typeof s!=="number")return s.P()
if(typeof a3!=="number")return A.I(a3)
p=Math.min(s+a3,a.gbF())
if(typeof a2!=="number")return a2.P()
if(typeof a4!=="number")return A.I(a4)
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
if(!a1)A.r(A.Q(d))
if(typeof j!=="number")return j.P()
if(typeof h!=="number")return A.I(h)
if(typeof l!=="number")return A.I(l)
g=j+h+l
if(typeof i!=="number")return i.P()
if(typeof m!=="number")return A.I(m)
if(typeof k!=="number")return A.I(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.eU.prototype={}
A.nG.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="FPDF_GetPageCount",a0=a4.a,a1=a4.b,a2=t.a,a3=t.S
if(a0.j("FPDF_GetFormType",A.b([a1],a2),a3)===2)throw A.e(B.ah)
n=a0.j("FPDF_GetSecurityHandlerRevision",A.b([a1],a2),a3)>=0
s=A.bf(a4.bz(!0))
r=n?A.bf(a4.ap()):s
q=A.qd(s)
m=t.gi
p=new A.kx(A.b([],t.jY),A.z(a3,t.X),new A.iU(A.z(a3,m),A.a0(a3),A.a0(a3),A.z(a3,m)))
m=t.db
l=A.z(a3,m)
for(k=b.a,j=k.length,i=b.b,h=0;h<k.length;k.length===j||(0,A.H)(k),++h){g=k[h]
f=g.a
if(f<0||f>=a0.j(a,A.b([a1],a2),a3))A.r(A.et("There is no page "+(f+1)+"."))
if(J.ap(q)!==a0.j(a,A.b([a1],a2),a3))throw A.e(A.dp("The pages are not in order."))
l.m(0,f,a4.Y(f,new A.nF(i,g,s,q,f,a4,r,p),m))}try{A.yI(p.c,p.b,r,q,s)}catch(e){a0=A.aH(e)
if(a0 instanceof A.aa){o=a0
throw A.e(A.dp(o.a))}else throw e}d=n?A.xg(i,b.c,r,p.a):A.xq(r,p.a)
c=A.xW(r,p,d)
A.wp(i,new A.bl(c,b.c.b),l)
return c},
$S:7}
A.nF.prototype={
$1(a){var s,r=this,q=r.a,p=A.i8(q,a),o=r.b,n=r.c,m=r.d,l=r.e
if(!(l>=0&&l<m.length))return A.a(m,l)
s=new A.eU(l,A.yW(q,p,o.b,A.tg(n,m[l])),o.c)
if(!(l<m.length))return A.a(m,l)
A.wn(r.f,a,n,r.r,m[l],s,r.w)
return A.wC(q,a,s)},
$S:76}
A.kx.prototype={
aQ(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.j6(B.Q,r<32768?r+64:p)
B.ea.ib(A.iJ(c,B.D,p,p),q,p,!1,15)
B.a.p(s,new A.fi(q.bJ(),b))
return new A.t(-s.length)}}
A.lq.prototype={
$1(a){A.l(a)
return a<0||a>=this.a.length},
$S:0}
A.lr.prototype={
$1(a){return B.c.an(A.a7(a),4)},
$S:16}
A.ls.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
t.ms.a(a)
s=this.a
r=this.b
do q="NewText"+s.a++
while(r.u(q))
s=t.N
p=A.z(s,t.A)
for(o=a.c,n=A.aT(o,s),n=A.aP(n,n.r,A.f(n).c),m=this.c,l=t.X,k=n.$ti.c;n.l();){j=n.d
if(j==null)j=k.a(j)
p.m(0,j,m.aQ(0,A.z(s,l),B.n.a8(j)))}n=A.bX(a.a,s,l)
k=A.z(s,t.ls)
for(o=A.al(o,0,s),j=J.u(o.a),i=o.b,o=new A.P(j,i,A.f(o).i("P<1>"));o.l();){h=o.c
h=h>=0?new A.v(i+h,j.gn()):A.r(A.T())
k.m(0,"u"+(h.a+1),p.h(0,h.b))}n.m(0,"CharProcs",k)
n.m(0,"ToUnicode",m.aQ(0,A.z(s,l),a.b))
r.m(0,q,n)
return q},
$S:78}
A.mt.prototype={
$1(a){var s
A.l(a)
s=this.a.a.gb7()
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:79}
A.mu.prototype={
$1(a){t.a7.a(a)
return a.a==="BDC"&&a.b.length>1},
$S:80}
A.mv.prototype={
$1(a){var s
if(a.a==="BDC"){s=A.iN(a.b,t.v)
s=(s==null?null:s.a)===B.H}else s=!1
if(s){s=B.a.gR(a.b)
s=B.h.av(B.j.a6(A.Y(this.a.a.a,s.b,s.c)),1)}else s=null
return s},
$S:81}
A.lc.prototype={
$1(a){var s=this.a
return A.ag(["Type","/XObject","Subtype","/Image","Width",""+s.b,"Height",""+s.a,"BitsPerComponent","8","ColorSpace",a],t.N,t.X)},
$S:82}
A.lb.prototype={
$1(a){return A.l(a)<255},
$S:0}
A.ne.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:83}
A.nd.prototype={
$1(a){return this.a.u(B.h.av(A.at(a),1))},
$S:48}
A.mq.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.Y(0,new A.mp(s,o),t.P)
m=A.bf(a.ap())
o=m.h(0,B.a.gW(A.qd(m)))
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
for(q=J.u(q),n=m.b,j=m.a;q.l();){i=q.gn()
if(i instanceof A.t){h=i.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a1(j,h)
h.t()
h.t()
h.t()
h=h.T()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.t){h=g.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a1(j,h)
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
h=new A.a1(j,h)
h.t()
h.t()
h.t()
h=h.T()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.t){h=c.a
if(n.u(h)){h=n.h(0,h)
h.toString
h=new A.a1(j,h)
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
l.push(new A.dV(h,d,f))}}if(l.length!==s.length)throw A.e(B.F)
return l},
$S:85}
A.mp.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.H)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.E(r,0))throw A.e(B.F)
try{if(!J.E(A.bZ(n,J.br(B.z.gH(new Float32Array(A.J(A.b([0,1,1,0],k))))),new A.mn(n,r),j),0)){h=A.q(new A.au(A.w9(s.a)),j)
h.push(0)
g=!J.E(A.bZ(n,J.br(B.q.gH(new Uint16Array(A.J(h)))),new A.mo(n,r),j),0)}else g=!1
q=g
if(!q)throw A.e(B.F)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.l(r)],m),l)}}},
$S:3}
A.mn.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.mo.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.ly.prototype={
$1(a){this.a.a5(0,new A.lx(a,this.b))},
$S:23}
A.lx.prototype={
$2(a,b){this.a.Y(A.l(a),new A.lw(this.b,t.db.a(b)),t.P)},
$S:86}
A.lw.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a,j=t.a,i=t.S,h=k.j("FPDFPage_CountObjects",A.b([a],j),i),g=this.b,f=J.w(g)
if(h!==f.gk(g))throw A.e(A.dp(""+h+" objects instead of "+f.gk(g)))
for(g=A.al(g,0,t.cL),f=J.u(g.a),s=g.b,g=new A.P(f,s,A.f(g).i("P<1>"));g.l();){r=g.c
r=r>=0?new A.v(s+r,f.gn()):A.r(A.T())
q=r.a
p=r.b
r=k.j("FPDFPage_GetObject",A.b([a,q],j),i)
o=k.j("FPDFPageObj_GetType",A.b([r],j),i)
r=A.e0(k,r)
if(o===p.b){n=p.a
A:{if(n==null){o=!0
break A}m={}
m.a=null
m.a=n
o=A.cQ(4,i).af(0,new A.lv(m,new A.cC(r,o)))
break A}l=o}else l=!1
if(!l)throw A.e(A.dp("Object "+q+" is at "+A.L(r)+" and not "+A.L(p.a)))}},
$S:3}
A.lv.prototype={
$1(a){A.l(a)
return Math.abs(J.W(this.b.a,a)-J.W(this.a.a,a))<0.2},
$S:0}
A.nD.prototype={
$1(a){var s=this,r=s.a
a.bZ(r)
return a.Y(r,new A.nB(s.b,s.c,s.d,s.e,a),t.C)},
$S:28}
A.nB.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.i8(g,a)
for(s=i.b,s=A.aP(s,s.r,A.f(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.l();){n=s.d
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
j=l[3]}if(!r)throw A.e(A.Q("Pattern matching error"))
s=new A.nC(i.d)
return A.q3(g,Math.max(1,A.aZ(s.$1(k))),Math.max(1,A.aZ(s.$1(j))),new A.nA(h,s,m,g,a,i.e),!0)},
$S:14}
A.nC.prototype={
$1(a){return B.c.ar(a*this.a)},
$S:27}
A.nA.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gbF()),j=m.$1(l.gbv())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.e5(m.$1(r.b)),J.e5(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.gX()],q),p)
l.j("FPDF_FFLDraw",A.b([o.gX(),a,s,J.e5(m.$1(r.b)),J.e5(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.gX()],q),p)}},
$S:2}
A.bu.prototype={
bx(a,b){var s,r=this
switch(B.b.a9(r.e,4)){case 0:s=new A.v(r.a+a,r.d-b)
break
case 1:s=new A.v(r.a+b,r.b+a)
break
case 2:s=new A.v(r.c-a,r.b+b)
break
default:s=new A.v(r.c-b,r.d-a)
break}return s},
aU(a,b){var s,r=this
switch(B.b.a9(r.e,4)){case 0:s=new A.v(a-r.a,r.d-b)
break
case 1:s=new A.v(b-r.b,a-r.a)
break
case 2:s=new A.v(r.c-a,b-r.b)
break
default:s=new A.v(r.d-b,r.c-a)
break}return s},
gbF(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gbv(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
bE(a,b,c,d){var s=this.aU(a,b),r=s.a,q=s.b,p=this.aU(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
bl(a,b,c,d){var s=b+d,r=this.bx(a,s),q=r.a,p=r.b,o=this.bx(a+c,s),n=this.bx(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.nh.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.bY:A.bw(s,a,4)},
$S:8}
A.ou.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.ci:A.bw(s,a,6)},
$S:8}
A.o2.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.a.gcM(A.bw(s,a,1))},
$S:32}
A.p8.prototype={
$1(a){var s,r,q
t.H.a(a)
s=this.a
r=(s.d+s.b)/2
q=(s.c+s.a)/2
s=J.w(a)
return r>=s.h(a,0)&&r<=s.h(a,2)&&q>=s.h(a,1)&&q<=s.h(a,3)},
$S:49}
A.oi.prototype={
$1(a){var s,r
A.l(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.oO.prototype={
$1(a){var s,r=this.a
a.bZ(r)
s=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.wz(a,this.b,r)
return a.Y(r,new A.oN(this.c,s),t.G)},
$S:44}
A.oN.prototype={
$1(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.b3(g,a0),e=A.i8(g,a0),d=this.b,c=d!=null&&A.tI(g,d,e),b=A.xf(g,a0,f,e,d),a=c?A.xX(g,f,e,d):B.cp
d=t.S
s=A.a0(d)
for(r=a.gau(),r=r.gq(r),q=t.L;r.l();){p=r.gn().h(0,"ids")
p.toString
s.E(0,q.a(p))}r=A.b([],t.ax)
for(q=A.al(e,0,d),p=J.u(q.a),o=q.b,q=new A.P(p,o,A.f(q).i("P<1>")),n=t.a;q.l();){m=q.c
m=m>=0?new A.v(o+m,p.gn()):A.r(A.T())
l=m.a
k=m.b
if(g.j("FPDFPageObj_GetType",A.b([k],n),d)!==1&&!s.C(0,l)){j=A.pW(f,A.e0(g,k))
if(j!=null)r.push(new A.fh(j,l))}}g=f.gbF()
d=f.gbv()
g=b.length===0&&a.gJ(a)&&B.a.a_(r,new A.oM(g*d))
d=t.d
s=A.b([],d)
if(c){d=A.b([],d)
for(q=b.length,i=0;i<b.length;b.length===q||(0,A.H)(b),++i)d.push(b[i].iL())
B.a.E(d,a.gau())
B.a.E(s,d)}d=A.b([],t.ic)
if(c)for(q=r.length,p=t.N,o=t.K,i=0;i<r.length;r.length===q||(0,A.H)(r),++i){n=r[i]
h=n.a
m=J.w(h)
if(Math.min(m.h(h,2),m.h(h,3))>=3)d.push(A.ag(["id",n.b,"box",h],p,o))}return A.ag(["canEdit",c,"isScan",g,"lines",s,"pictures",d],t.N,t.X)},
$S:90}
A.oM.prototype={
$1(a){var s=t.bi.a(a).a,r=J.w(s)
return r.h(s,2)*r.h(s,3)>this.a*0.8},
$S:91}
A.mz.prototype={
$0(){return $.mk=null},
$S:4}
A.lA.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a
if(l.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.qq(B.e.gH(new Uint8Array(A.J(l.aj(a,16)))))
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
if(!r)throw A.e(A.Q("Pattern matching error"))
if(typeof o!=="number")return o.Z()
if(typeof n!=="number")return n.Z()
if(typeof q!=="number")return q.Z()
if(typeof p!=="number")return A.I(p)
return(o<<24|n<<16|q<<8|p)>>>0},
$S:1}
A.mr.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.cx(s.aj(a,r-1),0,null)},
$S:22}
A.ms.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.mm.prototype={
$1(b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=0,b=d.b,a=d.c,a0=t.a,a1=t.S,a2=d.a,a3=d.d,a4=d.e,a5=b3+8,a6=b3+16,a7=b3+24,a8=b3+32,a9=b3+40,b0=b.a,b1=t.eb,b2=t.k5
for(;;){f=c
e=b.j("FPDFText_CountChars",A.b([a],a0),a1)
if(typeof f!=="number")return f.bm()
if(!(f<e))break
A:{s=b.j("FPDFText_GetUnicode",A.b([a,A.l(c)],a0),a1)
r=b.j("FPDFText_IsGenerated",A.b([a,A.l(c)],a0),a1)===1?0:b.j("FPDFText_GetTextObject",A.b([a,A.l(c)],a0),a1)
if(J.E(r,0)){a2.a=a2.a||J.E(s,32)
break A}f=b1.a(A.cF(b0.memory).buffer)
f=new Uint8Array(f,b3,48)
B.e.aF(f,0,48,0)
b.j("FPDFText_GetCharBox",A.b([a,A.l(c),b3,a5,a6,a7],a0),a1)
b.j("FPDFText_GetCharOrigin",A.b([a,A.l(c),a8,a9],a0),a1)
q=null
p=null
o=null
n=null
m=null
l=null
f=b1.a(A.cF(b0.memory).buffer)
f=new Uint8Array(f,b3,48)
k=J.uu(B.e.gH(new Uint8Array(A.J(f))))
f=J.ap(k)===6
if(f){q=J.W(k,0)
p=J.W(k,1)
o=J.W(k,2)
n=J.W(k,3)
m=J.W(k,4)
l=J.W(k,5)}if(!f)throw A.e(A.Q("Pattern matching error"))
j=null
i=null
h=a3.aU(m,l)
j=h.a
i=h.b
g=b.j("FPDFText_HasUnicodeMapError",A.b([a,A.l(c)],a0),a1)===1
f=a4.h(0,r)
if(f==null){f=A.b([],b2)
a4.m(0,r,f)}e=g?0:s
B.a.p(f,new A.bW(e,a2.b++,j,i,a3.bE(q,o,p,n),a2.a))
a2.a=!1}f=c
if(typeof f!=="number")return f.P()
c=f+1}},
$S:3}
A.iU.prototype={}
A.oQ.prototype={
$1(a){t.gi.a(a)
return a.gc3(a)},
$S:92}
A.mI.prototype={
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
A.mH.prototype={
$2(a,b){return B.b3.C(0,A.at(a))},
$S:93}
A.mZ.prototype={
$1(a){var s=this.a
return s.u(a)?s.h(0,a):this.b.h(0,a)},
$S:94}
A.mY.prototype={
$1(a){return a instanceof A.t?this.a.$1(a.a):a},
$S:12}
A.o5.prototype={
$1(a){return t.f.b(a)&&J.E(a.h(0,"Subtype"),"/Form")&&!a.u("Resources")},
$S:5}
A.bW.prototype={}
A.X.prototype={
bY(a,b){var s=this.d
return a*Math.cos(s)+b*Math.sin(s)},
gaK(){var s,r,q=this,p=q.z
if(p===$){s=q.d
r=Math.cos(s)
s=Math.sin(s)
q.z!==$&&A.e4()
p=q.z=q.c*r-q.b*s}return p},
gaP(){var s,r,q,p=this,o=p.Q
if(o===$){s=A.tf(p.r,p.geO())
if(s==null){r=p.b
q=p.c
s=new A.v(p.bY(r,q),p.bY(r,q))}p.Q!==$&&A.e4()
o=p.Q=s}return o},
gc2(){return this.r==null&&B.a.af(this.w,new A.jy())},
gf9(){return B.a.af(this.w,new A.jz())}}
A.jy.prototype={
$1(a){var s=t.iM.a(a).a
return s<=32||s===160},
$S:50}
A.jz.prototype={
$1(a){return A.fJ(t.iM.a(a).a)},
$S:50}
A.c6.prototype={
iL(){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.z(t.fz,t.S)
for(s=this.a,r=J.ab(s),q=r.gq(s);q.l();){p=q.gn()
g.fj(new A.v(p.x,p.y),new A.jq(p),new A.jr(p))}o=new A.aA(g,g.$ti.i("aA<1,2>")).ab(0,new A.js()).a
n=o.b
m=r.ab(s,new A.jt())
l=A.yR(this)
q=A.b([],t.b)
for(p=r.gq(s);p.l();){k=p.gn().r
if(k!=null)q.push(k)}p=t.lg
k=t.nE
j=new A.a9(q,p.a(new A.ju()),k).ab(0,B.a2)
i=new A.a9(q,p.a(new A.jv()),k).ab(0,B.a2)
h=A.b([],t.t)
for(s=r.gq(s);s.l();)h.push(s.gn().a)
s=A.b([j,i,new A.a9(q,p.a(new A.jw()),k).ab(0,B.I)-j,new A.a9(q,p.a(new A.jx()),k).ab(0,B.I)-i],t.u)
r=m.c
q=!m.e&&Math.abs(m.d)<0.01
return A.ag(["ids",h,"text",l.a,"isRightToLeft",l.b,"box",s,"baseline",r,"isLevel",q,"size",m.f,"color",o.a,"isBold",n.b,"isItalic",n.c,"family",n.a],t.N,t.X)}}
A.jq.prototype={
$1(a){return A.l(a)+this.a.w.length},
$S:1}
A.jr.prototype={
$0(){return this.a.w.length},
$S:11}
A.js.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:146}
A.jt.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return b.w.length>a.w.length?b:a},
$S:98}
A.ju.prototype={
$1(a){return J.W(t.H.a(a),0)},
$S:17}
A.jv.prototype={
$1(a){return J.W(t.H.a(a),1)},
$S:17}
A.jw.prototype={
$1(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,0)+s.h(a,2)},
$S:17}
A.jx.prototype={
$1(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,1)+s.h(a,3)},
$S:17}
A.oo.prototype={
$1(a){return B.c.ar(a.d*50)},
$S:100}
A.oj.prototype={
$2(a,b){var s,r,q,p=t.B
p.a(a)
p.a(b)
p=this.a
s=p.$1(a)
p=p.$1(b)
if(typeof s!=="number")return s.ba()
if(typeof p!=="number")return A.I(p)
r=s-p
if(r!==0)return r
q=B.c.ah(a.gaK(),b.gaK())
return q!==0?q:a.a-b.a},
$S:18}
A.ok.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ah(a.gaP().a,b.gaP().a)},
$S:18}
A.ol.prototype={
$1(a){var s,r,q,p
t.g.a(a)
s=this.a
r=J.ab(a)
q=s.f
p=Math.max(r.gR(a).f,q)
return p<Math.min(r.gR(a).f,q)*1.7&&s.gaP().a-A.rT(a)<p*1.3},
$S:102}
A.om.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:18}
A.on.prototype={
$2(a,b){var s=t.p3
s.a(a)
s.a(b)
return J.du(a.a).a-J.du(b.a).a},
$S:103}
A.lX.prototype={
$1(a){return t.B.a(a).gaP().b},
$S:29}
A.kl.prototype={
iz(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a5.gc2()?0.15:0.9,a3=this.a,a4=a3.length
for(s=this.b*a2,r=0;r<a4;){q=B.b.a1(r+a4,2)
if(!(q<a3.length))return A.a(a3,q)
if(a3[q].a[1].gaK()<a5.gaK()-s)r=q+1
else a4=q}for(a3=A.bK(a3,r,null,A.V(a3).c),p=a3.$ti,a3=new A.aU(a3,a3.gk(0),p.i("aU<a3.E>")),o=a5.w,n=a5.d,p=p.i("a3.E"),m=a5.f,l=null,k=1/0;a3.l();){j=a3.d
j=(j==null?p.a(j):j).a
i=j[2]
h=j[1]
g=j[3]
f=j[0]
j=h.gaK()
e=a5.gaK()
if(j>e+s)break
if(Math.abs(h.d-n)>0.02)continue
d=a5.gaP()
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
A.km.prototype={
$1(a){return t.B.a(a).gaP().a},
$S:29}
A.kn.prototype={
$2(a,b){var s=t.hB
s.a(a)
s.a(b)
return B.c.ah(a.a[1].gaK(),b.a[1].gaK())},
$S:105}
A.ko.prototype={
$2(a,b){return Math.max(A.a7(a),J.du(t.g.a(b)).f)},
$S:106}
A.an.prototype={
it(a,b,c){var s,r,q,p,o=this,n=A.rz(b,c)
o.b=Math.min(o.b,n.a)
o.c=Math.max(o.c,n.b)
o.e=b.b
s=o.w
r=b.a
B.a.p(s,A.rN(r))
q=o.a.a
if(!(A.fJ(q)&&!A.fJ(r)))p=(q===1575||q===1570||q===1571||q===1573)&&r===1604
else p=!0
if(!p)return
o.a=b
r=A.V(s).i("bd<1>")
r=A.q(new A.bd(s,r),r.i("a3.E"))
B.a.bn(s,0,r)},
gdF(){var s=this.a.a
return s===32||s===160||s===9}}
A.oX.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.ah(a.gaP().a,b.gaP().a)},
$S:18}
A.oY.prototype={
$1(a){return A.t_(t.x.a(a).a.a)},
$S:19}
A.oZ.prototype={
$1(a){return A.rZ(t.x.a(a).a.a)},
$S:19}
A.p_.prototype={
$1(a){return t.B.a(a).w.length===0},
$S:108}
A.p0.prototype={
$1(a){return t.B.a(a).f},
$S:29}
A.mb.prototype={
$1(a){var s=t.x.a(a).a.a
return A.qf(s)!==s},
$S:19}
A.mf.prototype={
$1(a){return!t.x.a(a).gdF()},
$S:19}
A.mg.prototype={
$2(a,b){var s=t.x
return s.a(a).d-s.a(b).d},
$S:51}
A.me.prototype={
$1(a){var s=a.b,r=this.a
r=(r.b+r.c)/2
return Math.max(0,Math.max(s-r,r-a.c))},
$S:110}
A.mh.prototype={
$2(a,b){var s,r,q,p=t.x
p.a(a)
p.a(b)
p=this.a
s=J.pk(p.$1(b),p.$1(a))
if(s!==0)return s<0?b:a
p=b.b
r=b.c
q=this.b
q=(q.b+q.c)/2
return Math.abs((p+r)/2-q)<Math.abs((a.b+a.c)/2-q)?b:a},
$S:111}
A.mi.prototype={
$2(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.ah((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.d-b.d},
$S:51}
A.oT.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.a0(t.S)
r=f.a
q=[b]
B.a.E(q,A.xj(r,a))
r.ct(q,s)
q=f.b
if(!s.a_(0,q.gbD(q)))return b
q=t.N
p=t.X
o=A.bX(b,q,p)
n=J.u(f.c?B.c8:c.ga7())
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
h=new A.a1(m,h)
h.t()
h.t()
h.t()
h=h.T()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.t){h=g.a
if(k.u(h)){h=k.h(0,h)
h.toString
h=new A.a1(r,h)
h.t()
h.t()
h.t()
h=h.T()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.ga7().af(0,g.gbi())
else h=!1
if(h){h=A.eG(q,p)
h.E(0,i)
if(e.b(g))h.E(0,g)
o.m(0,j,h)}}return o},
$S:52}
A.oR.prototype={
$1(a){var s=this.a.h(0,A.l(a))
return t.f.b(s)&&J.E(s.h(0,"Type"),"/Pages")&&s.u("Parent")&&s.u("Resources")},
$S:0}
A.oS.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.u("Resources")?b:c},
$S:52}
A.cY.prototype={}
A.j7.prototype={}
A.kG.prototype={
ej(a,b){var s,r=this.a,q=this.b.h(0,a)
if(q instanceof A.t)q=r.h(0,q.a)
A:{if(t.f.b(q)){s=q.h(0,B.h.av(b,1))
r=s instanceof A.t?r.h(0,s.a):s
break A}r=null
break A}return r},
iC(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2=A.b([],t.pl),b3=b0.c,b4=b3.gb7(),b5=A.b([],t.pa),b6=new A.dk(b1,!1,1)
for(s=A.al(b4,0,t.a7),r=J.u(s.a),q=s.b,s=new A.P(r,q,A.f(s).i("P<1>")),p=t.v,o=b3.gf5(),n=t.f,m=b3.a,l=t.S,k=b0.a,j=k.b,k=k.a,i=B.a7,h=0,g=!1;s.l();){f=s.c
f=f>=0?new A.v(q+f,r.gn()):A.r(A.T())
e=f.a
d=f.b
c=d.a
b=d.b
a=A.iN(b,p)
if("q"===c){B.a.p(b5,b6)
continue}a0="Q"===c
if(a0&&b5.length===0){++h
continue}if(a0){if(0>=b5.length)return A.a(b5,-1)
b6=b5.pop()
continue}if("BT"===c){g=!0
continue}if("ET"===c){g=!1
continue}if("Tz"===c&&a!=null){if(a.a===B.a8){f=A.hv(B.j.a6(A.Y(m,a.b,a.c)))
if(f==null)f=0}else f=0
b6=new A.dk(b6.a,b6.b,f/100)
continue}if("Tf"===c){f=b.length
f=f>1&&b[f-2].a===B.H}else f=!1
if(f){f=b.length
a1=f-2
if(!(a1>=0))return A.a(b,a1)
a1=b[a1]
a2=B.j.a6(A.Y(m,a1.b,a1.c))
a3=b0.ej("Font",a2)
a4=b1
if(n.b(a3)){f=a3.h(0,"Encoding")
if(f instanceof A.t){f=f.a
if(j.u(f)){f=j.h(0,f)
f.toString
f=new A.a1(k,f)
f.t()
f.t()
f.t()
f=f.T()}else f=a4
a4=f}else a4=f}a5=n.b(a4)?a4.h(0,"WMode"):b1
f=B.h.f4(A.L(a4),"-V")||J.E(a5,"1")
b6=new A.dk(B.h.av(a2,1),f,b6.c)
continue}if("BMC"===c||"BDC"===c){if(i.length>200)throw A.e(B.e2)
f=A.q(i,l)
f.push(e)
i=f
continue}if("EMC"===c){f=i.length
if(f!==0)i=B.a.bb(i,0,f-1)
continue}f=!1
if("Tj"===c||"'"===c||'"'===c||"TJ"===c)if(a!=null)f=a.a===B.a9?B.a.a_(a.d,o):b3.cw(a)
if(f){a6=b0.hf(e)
B.a.p(b2,new A.cY(d,!0,b6.c,b0.ei(a),a6.a,a6.b,b6.b,i,b1,b6.a))
continue}if("BI"===c){B.a.p(b2,new A.cY(d,!1,1,0,0,!1,!1,i,b1,b1))
continue}if("Do"===c)f=(a==null?b1:a.a)===B.H
else f=!1
if(f){a7=B.j.a6(A.Y(m,a.b,a.c))
a8=b0.ej("XObject",a7)
f=!1
if(n.b(a8)){a9=a8.h(0,"Subtype")
if(a9==null)a1=a8.u("Subtype")
else a1=!0
if(a1)f="/Image"===a9}if(f)B.a.p(b2,new A.cY(d,!1,1,0,0,!1,!1,i,B.h.av(a7,1),b1))}}s=B.h.aa("q\n",h+1)
r=g?"ET\n":""
return new A.j7(b3,b2,b0.b,s,"\n"+r+B.h.aa("EMC\n",i.length)+B.h.aa("Q\n",b5.length+1))},
ei(a){var s,r
if(a.a!==B.a9)return 0
s=a.d
r=A.V(s)
return new A.f1(s,r.i("p(1)").a(new A.kH(this)),r.i("f1<1>")).cu(0,0,new A.kI(this),t.V)},
hf(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gb7(),r=A.bK(r,a+1,null,A.V(r).c),q=r.$ti,r=new A.aU(r,r.gk(0),q.i("aU<a3.E>")),q=q.i("a3.E"),p=s.gf5(),o=0;r.l();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.dD.C(0,m))return B.b2
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.ei(B.a.gR(l))
n=B.a.gR(l)
if(n.a===B.a9?B.a.a_(n.d,p):s.cw(n))return new A.v(o,!0)}return B.b2}}
A.kH.prototype={
$1(a){return!this.a.c.cw(t.v.a(a))},
$S:53}
A.kI.prototype={
$2(a,b){return A.a7(a)+this.a.c.fe(t.v.a(b))},
$S:114}
A.aa.prototype={
A(a){return this.a}}
A.cu.prototype={
b1(){return"OperandKind."+this.b}}
A.aO.prototype={}
A.b9.prototype={}
A.hp.prototype={
gb7(){var s,r=this,q=r.c
if(q===$){s=r.hy()
r.c!==$&&A.e4()
r.c=s
q=s}return q},
fe(a){var s
if(a.a===B.a8){s=A.hv(B.j.a6(A.Y(this.a,a.b,a.c)))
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
n=B.j.a6(A.Y(s,q,o===q?l.b=o+1:o))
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
j.eB()
return new A.aO(B.H,s,j.b,B.G)}if(40===p){j.hL()
return new A.aO(B.aq,s,j.b,B.G)}if(91===p){j.b=s+1
o=j.eg(93,a)
return new A.aO(B.a9,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.eg(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.aO(B.aV,s,r?j.b=m+1:m,o)}if(n){l=B.e.dA(r,62,s)
if(l<0)throw A.e(B.b7)
r=l+1
j.b=r
return new A.aO(B.aq,s,r,B.G)}j.eB()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.aO(B.a8,s,q,B.G)
return B.dv.C(0,B.j.a6(A.Y(r,s,q)))?new A.aO(B.aW,s,j.b,B.G):null},
eg(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.aX)
for(s=b+1,r=m.a,q=r.length;;){m.d9()
p=m.b
if(p>=q)throw A.e(B.e1)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.d8(s)
n=m.b
if(n===p)throw A.e(B.e0)
if(++m.d>2e6)throw A.e(B.dW)
B.a.p(l,o==null?new A.aO(B.aW,p,n,B.G):o)}},
d9(){var s,r,q,p,o=this
for(s=o.a,r=s.length;q=o.b,q<r;){if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(p===37)for(;;){if(q<r){if(!(q<r))return A.a(s,q)
p=s[q]
p=p!==10&&p!==13}else p=!1
if(!p)break;++q
o.b=q}else if(p===32||p===10||p===13||p===9||p===12||p===0)o.b=q+1
else return}},
eB(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(s<p){if(!(s>=0&&s<p))return A.a(q,s)
r=!A.vf(q[s])}else r=!1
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
A.p1.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.t)m=n.h(0,m.a)
A:{if(m==null){n=B.cd
break A}if(t.j.b(m)){s=[]
for(r=J.u(m),q=n.b,n=n.a;r.l();){p=r.gn()
if(p instanceof A.t){o=p.a
if(q.u(o)){o=q.h(0,o)
o.toString
o=new A.a1(n,o)
o.t()
o.t()
o.t()
o=o.T()}else o=null}else o=p
s.push(o)}n=s
break A}n=[m]
break A}return n},
$S:115}
A.ma.prototype={
$1(a){return A.l(a)!==62},
$S:0}
A.m9.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.e(B.dV)
while(s=n.length,s<5)B.a.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.aG,o)
s.push(B.b.a9(B.b.cR(r,B.aG[o]),256))}this.b.p(0,s)
B.a.bC(n)},
$S:4}
A.oV.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.i2(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.e(B.bO)
s=n.b
if(s!=null&&A.i2(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
l=$.qo()
if(!l.b.test(q)||B.a3.a8(q).length>127)A.r(B.bL)}return n.d.dR(k,!0)},
$S:116}
A.ky.prototype={
iH(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.hA(),g=i.b5(h.h(0,"Root")),f=i.b5(h.h(0,"Info")),e=i.b5(h.h(0,"ID"))
if(g.length===0||e.length===0)A.b0()
s=t.S
r=A.z(s,s)
s=i.c
s.p(0,new Uint8Array(A.J(new A.au("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.U(q,q.r,q.e,A.f(q).i("U<1>"));q.l();){p=q.d
o=s.gk(s)
if(i.hS(p,g===A.L(p)+" 0 R"))r.m(0,p,o)}n=s.gk(s)
m=new A.a_(r,r.$ti.i("a_<1>")).gR(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bm(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.h.bI(A.L(o),10,"0")+" 00000 n\r\n"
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
s.p(0,new Uint8Array(A.J(new A.au(l.A(0)))))
return s.b8()},
hA(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.cx(l,k<100?0:k-100,m)
l=A.as("startxref\\s+(\\d+)\\s+%%EOF\\s*$").dz(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.b0()
n.f=A.bq(s,m)
if(n.ae()!=="xref")A.b0()
for(r=n.ae(),l=n.d;r!=="trailer";r=n.ae()){q=A.bq(r,m)
for(k=q+A.bq(n.ae(),m),p=q;p<k;++p){o=A.bq(n.ae(),m)
n.ae()
if(n.ae()==="n")l.m(0,p,o)}}return n.cY()},
hS(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.a.bC(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.ae()!==s)A.b0()
if(e.ae()!=="0")A.b0()
if(e.ae()!=="obj")A.b0()
e.b4()
r=e.f
q=e.gd4()
p=q?e.cY():B.cn
if(!q)e.dm()
o=e.f
n=e.ae()==="stream"
m=e.b5(p.h(0,"Type"))
l=e.b5(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.u("U")){if(p.u("EFF")&&e.b5(p.h(0,"EFF"))!==e.b5(p.h(0,"StmF")))A.ry()
return!1}k=new A.kB(e,r)
if(b&&e.b!=null&&!p.u("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.J(new A.au(s+" 0 obj\r\n"))))
e.e8(r,o)
d.p(0,new Uint8Array(A.J(new A.au("\r\nendobj\r\n"))))
return!0}if(B.h.C(l,"/Crypt"))A.ry()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.b0()
h=A.Y(e.a,j,j+e.hO(i))
g=h.length
e.f=j+g
if(e.ae()!=="endstream")A.b0()
if(m==="/Metadata"&&l.length===0&&!B.e.gJ(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.fb(h)
h=f==null?h:f
B.a.p(d,new A.di(i.a,i.b,new Uint8Array(A.J(new A.au(""+h.length)))))
B.a.ak(d,new A.kC())
d=e.c
d.p(0,new Uint8Array(A.J(new A.au(s+" 0 obj\r\n"))))
e.e8(r,o)
d.p(0,new Uint8Array(A.J(new A.au("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.J(new A.au("\r\nendstream\r\nendobj\r\n"))))
return!0},
e8(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.H)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.Y(p,o,m.a))
q.p(0,m.c)}q.p(0,A.Y(p,o,b))},
hO(a){var s,r,q,p,o=this,n=o.b5(t.k.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.bq(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.bq(r,null))
o.f=q==null?A.b0():q
if(0>=m)return A.a(n,0)
if(o.ae()!==r)A.b0()
if(o.ae()!=="0")A.b0()
if(o.ae()!=="obj")A.b0()
p=A.bq(o.ae(),null)
o.f=s
return p},
b5(a){return a==null?"":A.cx(this.a,a.a,a.b)},
cY(){var s,r,q,p,o,n,m,l=this,k=A.z(t.N,t.k)
l.b4()
if(!l.gd4())A.b0()
l.f+=2
l.b4()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.b0()
o=B.h.av(l.ae(),1)
l.b4()
n=l.f
l.dm()
k.m(0,o,new A.v(n,l.f))
l.b4()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.u("ByteRange")||B.dC.C(0,l.b5(k.h(0,"Type")))
else s=!1
if(s)B.a.dM(l.e,new A.kz(m))
return k},
dm(){var s,r,q,p,o,n,m,l,k,j=this
j.b4()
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
q=o?A.vQ(l):new Uint8Array(A.J(new A.au(A.fH(l))))
B.a.p(j.e,new A.di(r,s,q))}}else if(p===60)j.cY()
else if(p===91){++j.f
j.b4()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.dm()
j.b4()}j.f=r+1}else{if(j.ae().length===0)A.b0()
if(p<48||p>57)return
k=j.f
if(j.ae()!=="0"||j.ae()!=="R")j.f=k}},
hk(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.bq(A.dN(s),16)
if(l==null)l=r
else{B.a.p(p,(l<<4|r)>>>0)
l=null}}o=++q.f}q.f=o+1
if(l!=null)B.a.p(p,l<<4>>>0)
return new Uint8Array(A.J(p))},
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
return new Uint8Array(A.J(l))},
h9(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.a
r=l.f
q=s.length
if(!(r>=0&&r<q))return A.a(s,r)
p=s[r]
o=new A.kA()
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
if(s[r]===10)l.f=r}else if(p!==10){switch(A.dN(p)){case"n":s=10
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
ae(){var s,r,q,p,o=this
o.b4()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.dB.C(0,p)))break
p=++o.f}return A.cx(r,s,o.f)},
b4(){var s,r,q=this.a,p=q.length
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
A.kB.prototype={
$1(a){var s=this.b+2
return B.a.dB(this.a.e,0,new A.di(s,s,new Uint8Array(A.J(new A.au(a)))))},
$S:54}
A.kC.prototype={
$2(a,b){var s=t.kW
return B.b.ah(s.a(a).a,s.a(b).a)},
$S:118}
A.kz.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:119}
A.kA.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.hq.prototype={}
A.ja.prototype={
$1(a){var s=this.b
B.e.bn(this.a.aj(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.j9.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.uv(B.e.gH(new Uint8Array(A.J(this.c.aj(a,q)))),0,B.b.a1(q,2))
r=B.q.bH(s,0)
return A.cx(s,0,r<0?s.length:r)},
$S:22}
A.f3.prototype={
j(a,b,c){var s,r,q,p,o
A.q1(c,t.n,"T","_call")
t.oT.a(b)
s=A.cF(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.H)(b),++p)r.push(b[p])
o=A.rM(s[a].apply(s,r))
return c.a(o==null?null:A.l(o))},
cj(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.e(B.ag)
return s},
aj(a,b){return A.qW(t.eb.a(A.cF(this.a.memory).buffer),a,b)},
cE(a){var s,r=this,q=r.cj(512),p=r.aj(q,4)
p.$flags&2&&A.i(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
dR(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.cz(n)
n=new A.jH(o,m)
q=o.a
if(typeof n=="function")A.r(A.aQ("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.wk,n)
p[$.ib()]=n
s=A.l(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.E(A.jb(o,A.b([1,s],t.t),new A.jG(o,a,r),t.S),0)?m.b8():null
return n}finally{q.removeFunction(s)}},
i2(a){return this.j("FPDF_CloseXObject",A.b([A.l(a)],t.a),t.n)},
iw(a,b,c){var s,r,q=this,p=new A.jF(q,b),o=q.a
if(typeof p=="function")A.r(A.aQ("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.wl,p)
r[$.ib()]=p
s=A.l(o.addFunction(r,"iiiii"))
try{p=A.jb(q,A.b([c,s,0],t.t),new A.jE(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.jH.prototype={
$3(a,b,c){A.l(a)
this.b.p(0,new Uint8Array(A.J(this.a.aj(A.l(b),A.l(c)))))
return 1},
$S:120}
A.jG.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.jF.prototype={
$4(a,b,c,d){var s
A.l(a)
A.l(b)
A.l(c)
A.l(d)
s=this.a
B.e.bn(s.aj(c,d),0,s.aj(this.b+b,d))
return 1},
$S:36}
A.jE.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.oz.prototype={
$1(a){return this.a.p(0,B.n.a8(a))},
$S:54}
A.oy.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.a.p(r,q.gk(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:121}
A.oW.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.e(B.bv)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.bf(a.bz(!0))
return new A.v(r,s>=0?A.bf(a.ap()):null)},
$S:122}
A.n1.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.Y(0,new A.n0(this.b,o,a),t.P)
return A.bf(a.ap())},
$S:123}
A.n0.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aJ(s,s.r,s.e,A.f(s).i("aJ<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.l();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.bZ(r,m.b,new A.n_(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.r(B.A)},
$S:3}
A.n_.prototype={
$1(a){return this.a.iw(this.b,a,this.c.b.length)},
$S:1}
A.n2.prototype={
$2(a,b){var s,r
A.l(a)
A.l(b)
s=this.a.bA(b)
r=A.bX(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.bg(0,b,r,s)},
$S:124}
A.mU.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.am(s,24,new A.mV(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.am(s,8,new A.mW(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.e(A.Q(c))
if(l!==1000003||e.b.C(0,k))return
b=J.w(o)
s=b.gk(o)===4
j=d
i=d
h=d
if(s){g=b.h(o,0)
j=b.h(o,1)
i=b.h(o,2)
h=b.h(o,3)}else g=d
if(!s)throw A.e(A.Q(c))
b=e.c
f=b.h(0,k)
if(f==null)f=new A.dU(0,0)
if(typeof g!=="number")return g.aa()
if(typeof j!=="number")return j.aa()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.aa()
if(typeof h!=="number")return h.aa()
b.m(0,k,new A.dU(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:47}
A.mV.prototype={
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
if(!q)A.r(A.Q(g))
f=J.w(r)
q=f.gk(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.r(A.Q(g))
if(typeof m!=="number")return m.aa()
if(typeof i!=="number")return A.I(i)
if(typeof p!=="number")return p.aa()
if(typeof k!=="number")return A.I(k)
if(typeof l!=="number")return A.I(l)
if(typeof j!=="number")return A.I(j)
if(typeof o!=="number")return o.aa()
if(typeof n!=="number")return n.aa()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:8}
A.mW.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.qq(B.e.gH(new Uint8Array(A.J(s.aj(a,8)))))},
$S:125}
A.mT.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.Y(k,new A.mS(o,n,m),l)},
$S:45}
A.mS.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:3}
A.lY.prototype={
$1(a){var s,r=this.b.h(0,A.at(a))
if(r instanceof A.t)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.u("FunctionType")
else s=!0
return s},
$S:48}
A.kD.prototype={
d5(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.t)r=this.a.h(0,r.a)
s=J.cI(r)
if(!s.S(r,a))s=t.j.b(r)&&s.C(r,a)
else s=!0
return s},
eQ(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bA(a2),a4=t.N,a5=t.X,a6=A.z(a4,a5)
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
m=A.qS([a2],s)
a1.ct(a6,m)
l=m.ab(0,B.ac)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.J(new A.au("/P Do")))
s=A.z(s,t._)
g=new A.bQ(s)
r=t.K
g.aQ(0,l,A.ag(["Type","/Catalog","Pages",new A.t(k)],a4,r))
g.aQ(0,k,A.ag(["Type","/Pages","Count","1","Kids",A.b([new A.t(j)],t.cH)],a4,r))
g.aQ(0,j,A.ag(["Type","/Page","Parent",new A.t(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.t(i),"Resources",A.ag(["XObject",A.ag(["P",new A.t(a2)],a4,t.A)],a4,t.bS)],a4,r))
g.bg(0,i,A.ag(["Length",""+h.length],a4,a4),h)
for(r=A.aP(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.l();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.Y(n,c,b)],e))}}g.bg(0,a2,a6,a3)
return g.aM(A.ag(["Root",new A.t(l)],a4,a5))},
fB(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.z(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.fj(k,c)}}
A.kE.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.t?this.a.h(0,s.a):s},
$S:126}
A.kF.prototype={
$1(a){var s=A.eW(A.L(this.a.$1(a)),null)
return s==null?0:s},
$S:127}
A.lR.prototype={
$1(a){return a.Y(0,new A.lQ(this.a,this.b,this.c),t.C)},
$S:28}
A.lQ.prototype={
$1(a){return A.rR(this.a,a,this.b,this.c)},
$S:14}
A.mR.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.Y(0,new A.mQ(a,s.b,r,s.c,s.d),t.C)},
$S:28}
A.mQ.prototype={
$1(a){var s=this
A.tG(s.a,a,s.b,B.aN)
return A.rR(s.c,a,s.d,s.e)},
$S:14}
A.lO.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.mX.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.jf.prototype={
fb(a){var s,r,q=a.length,p=16-B.b.a9(q,16),o=A.hw(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.e.bn(r,0,o)
B.e.bn(r,16,a)
B.e.aF(r,q,s,p)
this.a.dv(r)
return r}}
A.jg.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.a3.a8(a)
r=A.hw(8)
q=A.hw(8)
p=A.q(A.rm(s,r,b),t.S)
B.a.E(p,r)
B.a.E(p,q)
o=new Uint8Array(A.J(p))
p=A.pm(A.rm(s,q,b))
return new A.v(o,A.rl(new A.e7(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.a7)},
$S:128}
A.jh.prototype={
$2(a,b){return A.l(a)+A.l(b)},
$S:6}
A.t.prototype={}
A.be.prototype={
fE(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.j.a6(A.Y(j,i<64?0:i-64,k)),g=A.bq(B.a.gW(B.h.ft(B.h.dO(B.h.av(h,B.h.iu(h,"startxref")+9)),A.as("\\s"))),k),f=new A.a1(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.bq(s,k)
q=A.bq(f.t(),k)
for(p=0;p<q;++p){o=A.bq(f.t(),k)
f.t()
if(f.t()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.T()))
l.d!==$&&A.ia()
l.d=i
i=A.f(j).i("aA<1,2>")
n=A.q(new A.aA(j,i),i.i("d.E"))
B.a.ak(n,new A.jj())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.u(b)?this.er(b).T():null},
ih(a){return a instanceof A.t?this.h(0,a.a):a},
bA(a){var s,r,q=this.er(a)
q.T()
q.t()
s=q.b
r=this.c.h(0,a)
r.toString
return A.Y(this.a,s+2,r-21)},
ct(a,b){var s,r,q,p,o,n,m,l,k
t.nO.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.t){n=m.a
if(b.C(0,n))continue
if(p.u(n)){l=p.h(0,n)
l.toString
l=new A.a1(o,l)
l.t()
l.t()
l.t()
k=l.T()}else k=null
if(q.b(k)&&B.a.C(B.cj,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.a.E(s,m.gau())
else if(r.b(m))B.a.E(s,m)}},
er(a){var s=this.b.h(0,a)
s.toString
s=new A.a1(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.jj.prototype={
$2(a,b){var s=t.p6
return B.b.ah(s.a(a).b,s.a(b).b)},
$S:129}
A.bQ.prototype={
bg(a,b,c,d){var s=t.h,r=A.b([B.n.a8(""+b+" 0 obj\r\n"),B.n.a8(A.dq(c))],s)
if(d!=null)B.a.E(r,A.b([B.n.a8("stream\r\n"),d,B.n.a8("\r\nendstream")],s))
r.push(B.n.a8("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
aQ(a,b,c){return this.bg(0,b,c,null)},
eM(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.U(s,s.r,s.e,A.f(s).i("U<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.l();){m=r.d
if(c.u(m))this.aQ(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.Y(q,l,k)],n))}}},
aM(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.cz(A.b([],t.h))
s.p(0,B.n.a8("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.f(r).i("a_<1>")
p=A.q(new A.a_(r,q),q.i("d.E"))
B.a.bo(p)
o=new A.bm("xref\r\n0 1\r\n0000000000 65535 f\r\n")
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
B.a.a5(q,s.ghV(s))}j=s.gk(0)
r=A.bX(a,t.N,t.X)
r.m(0,"Size",""+(B.a.gR(p)+1))
r="trailer\r\n"+A.dq(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.n.a8(o.A(0)))
return s.b8()}}
A.oA.prototype={
$1(a){return A.qe(a,this.a)},
$S:55}
A.oB.prototype={
$1(a){return A.qe(a,this.a)},
$S:55}
A.oP.prototype={
$2(a,b){return new A.Z(A.at(a),A.i9(b,this.a),t.eB)},
$S:131}
A.a1.prototype={
cf(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
t(){var s,r,q,p,o,n=this
n.cf()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.vS(o)}else o=!1
if(!o)break;++r
n.b=r}return B.j.a6(A.Y(q,s,r))},
T(){var s,r,q,p,o,n,m,l,k=this,j=A.dN(k.cf()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.z(t.N,t.X)
while(k.cf()!==62)q.m(0,B.h.av(k.t(),1),k.T())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.cf()!==93)p.push(k.T());++k.b
return p}if(i){o=k.b
s=k.a
r=B.e.dA(s,62,o)+1
k.b=r
return B.j.a6(A.Y(s,o,r))}if("("===j)return k.hN()
n=k.t()
m=A.eW(n,null)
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
return B.j.a6(A.Y(o,p,s))}}
A.or.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.tv(A.cF(a).data)
k.toString
s=t.d2.a(k)
r=J.W(s,"id")
try{k=J.W(s,"method")
k.toString
A.at(k)
m=J.W(s,"request")
m.toString
q=A.yK(this.a,k,t.f.a(m))
p=J.W(q,"value")
k=t.kG
o=t.p.b(p)?A.b([A.cF(p.buffer)],k):A.b([],k)
v.G.postMessage(A.qa(A.ag(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.aH(l)
v.G.postMessage(A.qa(A.ag(["id",r,"crash",A.L(n)],t.N,t.X)),A.b([],t.kG))}},
$S:132}
A.cy.prototype={}
A.jI.prototype={
$1(a){a.toString
return A.aj(a)},
$S:133}
A.pb.prototype={
$1(a){return B.c.an(A.a7(a),6)},
$S:16}
A.p9.prototype={
$1(a){return A.dm(a)?1:0},
$S:134}
A.pa.prototype={
$1(a){return B.c.an(A.a7(a),4)},
$S:16}
A.p2.prototype={
$2(a,b){return A.l(a)+new A.c1(t.ce.a(b).a[3]).gk(0)},
$S:135}
A.lz.prototype={
$2(a,b){var s,r,q=t.cy
q.a(a)
q.a(b)
q=a.b.a
s=b.b.a
r=B.c.ah(q[1]+q[2],s[1]+s[2])
return r!==0?r:a.a-b.a},
$S:136}
A.m8.prototype={
$1(a){return B.c.an(a/this.a.d*1000,1)},
$S:16}
A.m6.prototype={
$1(a){return t.bJ.a(a).c},
$S:137}
A.m7.prototype={
$2(a,b){return B.h.bI(B.b.fh(a,16),b,"0").toUpperCase()},
$S:138}
A.pd.prototype={
$1(a){var s
A.l(a)
s=this.a.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a].b},
$S:0}
A.m2.prototype={
$1(a){var s,r,q,p,o,n=A.b([],t.u),m=this.a.h(0,a)
m=m==null?null:m.d
if(m==null)m=B.G
s=m.length
r=this.b.a
q=0
for(;q<m.length;m.length===s||(0,A.H)(m),++q){p=m[q]
if(p.a===B.a8){o=A.hv(B.j.a6(A.Y(r,p.b,p.c)))
if(o==null)o=0}else o=0
n.push(o)}return n},
$S:139}
A.m1.prototype={
$1(a){var s=this.a
if(s.h(0,a)==null)s=0
else{s=s.h(0,a)
s.toString
s=this.b.fe(s)}return s},
$S:140}
A.m_.prototype={
$1(a){A.a7(a)
return a>=32&&a<=65535},
$S:41}
A.m3.prototype={
$1(a){return B.c.iG(a*1000)/1000},
$S:9}
A.m0.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.H.a(a)
s=J.w(a)
r=s.gk(a)===4
q=d
p=d
o=d
if(r){n=s.h(a,0)
q=s.h(a,1)
p=s.h(a,2)
o=s.h(a,3)}else n=d
if(!r)throw A.e(A.Q("Pattern matching error"))
s=A.b([],t.t)
for(r=e.a,m=r.length,l=0;l<r.length;r.length===m||(0,A.H)(r),++l)s.push(B.c.v(r[l]))
s=A.cx(s,0,d)
r=e.b
m=r.length
if(0>=m)return A.a(r,0)
k=r[0]
if(typeof p!=="number")return A.I(p)
if(typeof n!=="number")return n.P()
if(1>=m)return A.a(r,1)
j=r[1]
if(typeof o!=="number")return A.I(o)
if(typeof q!=="number")return q.P()
if(2>=m)return A.a(r,2)
i=r[2]
if(3>=m)return A.a(r,3)
r=A.b([n+k*p,q+j*o,i*p,r[3]*o],t.u)
i=e.d.$1(e.e*o)
j=J.ih(e.f.$1("/Color"))
k=e.r
m=k.length
if(0>=m)return A.a(k,0)
h=B.c.v(k[0])
if(!(h>=0&&h<3))return A.a(B.al,h)
h=B.al[h]
if(1>=m)return A.a(k,1)
g=k[1]
if(2>=m)return A.a(k,2)
f=k[2]
if(3>=m)return A.a(k,3)
return new A.cy(s,r,q+e.c*o,i,(j&16777215|4278190080)>>>0,h,g===1,f===1,k[3]===1,B.ce)},
$S:141};(function aliases(){var s=J.cr.prototype
s.fA=s.A
s=A.G.prototype
s.dT=s.ac
s=A.d.prototype
s.fz=s.by})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"wV","uZ",56)
r(A.cz.prototype,"ghV","p",25)
q(A.bF.prototype,"gbi","u",5)
p(A,"xc","vh",11)
q(A.ax.prototype,"gbi","u",5)
q(A.bH.prototype,"gbi","u",5)
r(A.aS.prototype,"gbD","C",5)
r(A.bj.prototype,"gbD","C",5)
var k
q(k=A.bk.prototype,"gbi","u",5)
r(k,"giE","ag","2?(o?)")
o(A,"xZ","vA",20)
o(A,"y_","vB",20)
o(A,"y0","vC",20)
p(A,"ts","xJ",4)
s(A,"y2","v3",56)
q(A.dS.prototype,"gbi","u",5)
r(A.bo.prototype,"gbD","C",5)
q(A.N.prototype,"gbi","u",5)
o(A,"tt","vD",1)
n(A,"yB",2,null,["$1$2","$2"],["tN",function(a,b){return A.tN(a,b,t.q)}],31,0)
n(A,"tL",2,null,["$1$2","$2"],["tM",function(a,b){return A.tM(a,b,t.q)}],31,0)
o(A,"y3","t3",49)
q(A.S.prototype,"gi0","bZ",2)
o(A,"tQ","t2",5)
m(A.bu.prototype,"giB",0,4,null,["$4"],["bl"],88,0,0)
o(A,"yC","x1",0)
o(A,"yD","qf",1)
l(A.X.prototype,"geO","bY",95)
q(A.hp.prototype,"gf5","cw",53)
q(A.f3.prototype,"gi1","i2",2)
o(A,"tS","pU",107)
o(A,"yL","dq",97)
q(A.be.prototype,"gig","ih",12)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.o,null)
q(A.o,[A.pt,J.hd,A.eY,J.cL,A.dc,A.cz,A.d,A.ec,A.aR,A.N,A.ac,A.G,A.jk,A.aU,A.cV,A.bz,A.ev,A.db,A.eZ,A.es,A.P,A.ae,A.by,A.a5,A.dy,A.ca,A.c2,A.jA,A.j1,A.eu,A.fu,A.iV,A.U,A.aJ,A.cU,A.cS,A.fb,A.hI,A.f0,A.hX,A.k7,A.i1,A.bx,A.hN,A.hZ,A.kN,A.hJ,A.dl,A.bh,A.hL,A.dd,A.aE,A.hK,A.hV,A.jN,A.f8,A.hO,A.cb,A.fa,A.av,A.fP,A.ed,A.iF,A.kQ,A.b7,A.ck,A.k9,A.ho,A.f_,A.ka,A.bR,A.Z,A.aw,A.hY,A.jo,A.hx,A.bm,A.j0,A.kt,A.fX,A.iG,A.jK,A.jM,A.iy,A.bn,A.ks,A.kM,A.iI,A.jJ,A.cX,A.k8,A.hb,A.b8,A.er,A.a8,A.bT,A.fZ,A.cm,A.dC,A.iz,A.kr,A.iH,A.j5,A.e7,A.fS,A.cB,A.bA,A.dJ,A.kK,A.ew,A.bJ,A.fz,A.aF,A.K,A.bl,A.S,A.aV,A.eU,A.kx,A.bu,A.iU,A.bW,A.X,A.c6,A.kl,A.an,A.cY,A.j7,A.kG,A.aa,A.aO,A.b9,A.hp,A.ky,A.hq,A.kD,A.jf,A.t,A.be,A.bQ,A.a1,A.cy])
q(J.hd,[J.hf,J.eD,J.eF,J.dE,J.dF,J.cR,J.cp])
q(J.eF,[J.cr,J.y,A.cs,A.eO])
q(J.cr,[J.hs,J.c9,J.bV])
r(J.he,A.eY)
r(J.iQ,J.y)
q(J.cR,[J.dD,J.eE])
q(A.d,[A.cA,A.F,A.bY,A.a2,A.bP,A.f1,A.c3,A.cP,A.df,A.hH,A.hW,A.cD,A.c1,A.ee,A.ef,A.eg,A.eh,A.ei,A.ej,A.ek,A.el,A.em,A.en,A.eo,A.ep,A.eq,A.ex,A.aN,A.cZ,A.d_,A.d0,A.d1,A.d2,A.d3,A.d4,A.d5,A.d6,A.d7,A.d8,A.d9,A.dM])
q(A.cA,[A.cM,A.fA])
r(A.f6,A.cM)
r(A.f5,A.fA)
q(A.aR,[A.fR,A.ip,A.hc,A.fQ,A.hD,A.o8,A.oa,A.k3,A.k2,A.ll,A.kj,A.kq,A.iY,A.op,A.oC,A.oD,A.nu,A.jL,A.il,A.ii,A.is,A.it,A.oF,A.oE,A.nj,A.nk,A.jQ,A.k1,A.jW,A.jV,A.jS,A.jU,A.jR,A.jY,A.jZ,A.jX,A.k_,A.mC,A.lt,A.lp,A.lu,A.mJ,A.mL,A.le,A.lg,A.lh,A.li,A.lk,A.lU,A.lW,A.lV,A.mc,A.kL,A.lC,A.lF,A.lL,A.lG,A.lH,A.lI,A.lK,A.lE,A.lB,A.n8,A.n9,A.n7,A.n4,A.n3,A.n6,A.nc,A.nb,A.md,A.mN,A.mM,A.lP,A.m5,A.m4,A.mG,A.mE,A.mD,A.mA,A.lZ,A.jl,A.jm,A.jn,A.l2,A.kY,A.l_,A.kZ,A.l1,A.kX,A.kS,A.kT,A.kV,A.kW,A.kU,A.na,A.oK,A.oI,A.oH,A.oJ,A.oG,A.nH,A.nK,A.nL,A.nQ,A.nS,A.nR,A.nP,A.nM,A.nI,A.kv,A.kw,A.lo,A.ln,A.ld,A.lN,A.lM,A.mP,A.p4,A.p6,A.p5,A.ml,A.j2,A.j4,A.j3,A.oL,A.oe,A.of,A.jc,A.oc,A.od,A.ow,A.ov,A.mx,A.ob,A.ng,A.o7,A.o0,A.o1,A.nX,A.nY,A.nW,A.nZ,A.o_,A.nU,A.nV,A.np,A.nq,A.nn,A.no,A.nm,A.nE,A.oU,A.nw,A.oh,A.ny,A.nx,A.nz,A.nt,A.nr,A.nG,A.nF,A.lq,A.lr,A.ls,A.mt,A.mu,A.mv,A.lc,A.lb,A.nd,A.mq,A.mp,A.mn,A.mo,A.ly,A.lw,A.lv,A.nD,A.nB,A.nC,A.nA,A.nh,A.ou,A.o2,A.p8,A.oi,A.oO,A.oN,A.oM,A.lA,A.mr,A.ms,A.mm,A.oQ,A.mZ,A.mY,A.o5,A.jy,A.jz,A.jq,A.ju,A.jv,A.jw,A.jx,A.oo,A.ol,A.lX,A.km,A.oY,A.oZ,A.p_,A.p0,A.mb,A.mf,A.me,A.oT,A.oR,A.oS,A.kH,A.p1,A.ma,A.oV,A.kB,A.kz,A.kA,A.ja,A.j9,A.jH,A.jG,A.jF,A.jE,A.oz,A.oy,A.oW,A.n1,A.n0,A.n_,A.mV,A.mW,A.mT,A.mS,A.lY,A.kE,A.kF,A.lR,A.lQ,A.mR,A.mQ,A.lO,A.mX,A.jg,A.oA,A.oB,A.or,A.jI,A.pb,A.p9,A.pa,A.m8,A.m6,A.pd,A.m2,A.m1,A.m_,A.m3,A.m0])
q(A.fR,[A.k6,A.iq,A.iw,A.iS,A.o9,A.lm,A.nf,A.kk,A.kp,A.iX,A.iZ,A.iv,A.iu,A.ni,A.k0,A.jT,A.mK,A.lj,A.lS,A.lT,A.mB,A.lJ,A.l3,A.l5,A.l4,A.l6,A.l0,A.nN,A.nO,A.nJ,A.la,A.p3,A.p7,A.ns,A.ne,A.lx,A.mI,A.mH,A.js,A.jt,A.oj,A.ok,A.om,A.on,A.kn,A.ko,A.oX,A.mg,A.mh,A.mi,A.kI,A.kC,A.n2,A.mU,A.jh,A.jj,A.oP,A.p2,A.lz,A.m7])
r(A.bL,A.f5)
q(A.N,[A.bF,A.bk,A.dS])
q(A.ac,[A.cq,A.c7,A.hh,A.hF,A.hy,A.hM,A.fN,A.bt,A.f2,A.hE,A.da,A.fT])
r(A.dP,A.G)
r(A.au,A.dP)
q(A.F,[A.a3,A.bO,A.a_,A.aB,A.aA,A.de,A.f9])
q(A.a3,[A.c4,A.a9,A.bd,A.f7])
r(A.bN,A.bY)
r(A.dB,A.c3)
r(A.dA,A.cP)
q(A.a5,[A.b1,A.aX,A.cc])
q(A.b1,[A.v,A.fg,A.cC,A.fh,A.fi,A.fj,A.dh,A.dU,A.fk])
q(A.aX,[A.di,A.fl,A.dj,A.dV,A.fm,A.cd,A.dW,A.dk,A.fn,A.fo])
q(A.cc,[A.fp,A.fq,A.fr,A.fs])
q(A.dy,[A.ax,A.bH])
q(A.c2,[A.dz,A.ft])
q(A.dz,[A.aS,A.bj])
r(A.bU,A.hc)
q(A.fQ,[A.jd,A.k4,A.k5,A.kO,A.kb,A.kf,A.ke,A.kd,A.kc,A.ki,A.kh,A.kg,A.jP,A.jO,A.mO,A.fV,A.l8,A.ik,A.lf,A.lD,A.n5,A.mF,A.nT,A.mz,A.jr,A.m9])
r(A.eT,A.c7)
q(A.hD,[A.hC,A.dx])
r(A.cT,A.bk)
r(A.dH,A.cs)
q(A.eO,[A.eI,A.aK])
q(A.aK,[A.fc,A.fe])
r(A.fd,A.fc)
r(A.ct,A.fd)
r(A.ff,A.fe)
r(A.bb,A.ff)
q(A.ct,[A.eJ,A.eK])
q(A.bb,[A.eL,A.eM,A.eN,A.eP,A.eQ,A.eR,A.cW])
r(A.dX,A.hM)
r(A.f4,A.hL)
r(A.dT,A.dS)
r(A.bo,A.ft)
q(A.av,[A.i0,A.i_,A.h0,A.hG,A.cO])
r(A.fW,A.ed)
r(A.hi,A.fW)
r(A.hk,A.i0)
r(A.hj,A.i_)
q(A.bt,[A.c_,A.h8])
r(A.l7,A.jK)
r(A.l9,A.jM)
q(A.k9,[A.dQ,A.ea,A.bG,A.aM,A.co,A.hg,A.iE,A.O,A.cu])
q(A.cX,[A.hl,A.cv])
r(A.dw,A.bR)
q(A.dw,[A.fL,A.fM])
r(A.ha,A.hb)
r(A.h_,A.fP)
q(A.cO,[A.hP,A.hS,A.hT])
q(A.h_,[A.hR,A.hU])
r(A.hQ,A.hR)
q(A.hU,[A.hz,A.hA])
r(A.fU,A.eq)
r(A.fY,A.bT)
r(A.cn,A.dC)
r(A.iR,A.iz)
q(A.aN,[A.h1,A.h2,A.h3,A.h4,A.h5,A.h6,A.ey,A.ez,A.eA,A.h7,A.eB,A.eC])
r(A.f3,A.hq)
s(A.dP,A.by)
s(A.fA,A.G)
s(A.fc,A.G)
s(A.fd,A.ae)
s(A.fe,A.G)
s(A.ff,A.ae)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",j:"double",x:"num",n:"String",p:"bool",aw:"Null",m:"List",o:"Object",A:"Map",af:"JSObject"},mangledNames:{},types:["p(c)","c(c)","~(c)","aw(c)","~()","p(o?)","c(c,c)","R(S)","m<j>(c)","j(j)","~(bA)","c()","o?(o?)","R()","aV(c)","bu(c)","n(j)","j(m<j>)","c(X,X)","p(an)","~(~())","~(@)","n(c)","~(S)","m<c>(S)","~(m<c>)","~(fz)","c(j)","aV(S)","j(X)","m<A<n,o?>>(S)","0^(0^,0^)<x>","j(c)","~(o?,o?)","0&()","~(c,bA)","c(c,c,c,c)","aw(@)","c(S)","c?(c)","j(j?,j)","p(j)","A<c,aF>(S)","aw()","A<n,o?>(S)","aw(S)","R(c)","~(c,m<j>)","p(n)","p(m<j>)","p(bW)","c(an,an)","A<n,o?>(A<n,o?>,A<n,o?>,A<n,o?>)","p(aO)","~(n)","p(@)","c(@,@)","bJ(o?)","+(R,A<c,aF>)({onTop!aW<c>})","+(R,A<c,aF>)(S)","A<c,aF>(R,d<c>)","~(m<c>{isTidy:p})","~(c,aF)","~(c,m<bJ>)","aW<c>(c)","p(+(c,c))","@(n)","o?(o?,A<n,o?>)","m<o?>(o?,d<c>)","aw(o,cw)","~(d<c>,~(m<c>))","~(d<c>)","m<+(aV,m<j>)>(c)","p(Z<c,c>)","0^(S,m<c>,0^(S))<o?>","~(n,n)","m<+bounds,type(m<j>?,c)>(c)","@(@)","n(+dictionary,names,shapes(A<n,o?>,R,m<n>))","b9(c)","p(b9)","n?(b9)","A<n,o?>(n)","c(+end,start,text(c,c,n),+end,start,text(c,c,n))","bu?(c)","m<+bytes,filter,number(R,o,c)>(S)","~(c,m<+bounds,type(m<j>?,c)>)","m<A<n,o?>>(c)","m<j>(j,j,j,j)","aw(~())","A<n,o?>(c)","p(+box,id(m<j>,c))","p(aW<n>)","p(n,o?)","o?(c)","j(j,j)","~(~(c,bA))","n(o?)","X(X,X)","@(@,n)","c(X)","cB(c)","p(m<X>)","c(c6,c6)","~(c,cB)","c(+end,first,pieces,start(j,X,m<X>,j),+end,first,pieces,start(j,X,m<X>,j))","j(j,m<X>)","d<A<n,o?>>(o?)","p(X)","j?(c)","j(an)","an(an,an)","p()","R(n)","j(j,aO)","m<o?>(n)","R?(S)","p(A<o?,o?>)","c(+(c,c,R),+(c,c,R))","p(+(c,c,R))","c(c,c,c)","~(n[R?])","+(be,be?)(S)","be(S)","~(c,c)","dO(c)","o?(n)","c(n)","+(R,R)(n[m<c>])","c(Z<c,c>,Z<c,c>)","p(cX)","Z<n,o?>(@,@)","~(af)","j(o?)","c(p)","c(c,+isRightToLeft,left,right,text(p,j,j,n))","c(+(c,+isRightToLeft,left,right,text(p,j,j,n)),+(c,+isRightToLeft,left,right,text(p,j,j,n)))","j(+start,unicode,width(j,c,j))","n(c,c)","m<j>(n)","j(n)","cy(m<j>)","0^(0^(S))<o?>","~(c,@)","A<c,aF>(S,d<c>)","aw(@,cw)","Z<+(c,+family,isBold,isItalic(n,p,p)),c>(Z<+(c,+family,isBold,isItalic(n,p,p)),c>,Z<+(c,+family,isBold,isItalic(n,p,p)),c>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.v&&a.b(c.a)&&b.b(c.b),"2;after,before":(a,b)=>c=>c instanceof A.fg&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.cC&&a.b(c.a)&&b.b(c.b),"2;box,id":(a,b)=>c=>c instanceof A.fh&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.fi&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.fj&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.dh&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.dU&&a.b(c.a)&&b.b(c.b),"2;isAfterGap,places":(a,b)=>c=>c instanceof A.fk&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.di&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,number,object":(a,b,c)=>d=>d instanceof A.fl&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,page,value":(a,b,c)=>d=>d instanceof A.dj&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.dV&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;dictionary,names,shapes":(a,b,c)=>d=>d instanceof A.fm&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.cd&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dW&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;font,isDownward,scale":(a,b,c)=>d=>d instanceof A.dk&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;line,picture,rect":(a,b,c)=>d=>d instanceof A.fn&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unicode,width":(a,b,c)=>d=>d instanceof A.fo&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;end,first,pieces,start":a=>b=>b instanceof A.fp&&A.ox(a,b.a),"4;end,ids,line,start":a=>b=>b instanceof A.fq&&A.ox(a,b.a),"4;isRightToLeft,left,right,text":a=>b=>b instanceof A.fr&&A.ox(a,b.a),"5;file,length,pages,password,sum":a=>b=>b instanceof A.fs&&A.ox(a,b.a)}}
A.w1(v.typeUniverse,JSON.parse('{"bV":"cr","hs":"cr","c9":"cr","z5":"cs","hf":{"p":[],"a4":[]},"eD":{"aw":[],"a4":[]},"eF":{"af":[]},"cr":{"af":[]},"y":{"m":["1"],"F":["1"],"af":[],"d":["1"],"aI":["1"]},"he":{"eY":[]},"iQ":{"y":["1"],"m":["1"],"F":["1"],"af":[],"d":["1"],"aI":["1"]},"cL":{"B":["1"]},"cR":{"j":[],"x":[],"b6":["x"]},"dD":{"j":[],"c":[],"x":[],"b6":["x"],"a4":[]},"eE":{"j":[],"x":[],"b6":["x"],"a4":[]},"cp":{"n":[],"b6":["n"],"j8":[],"aI":["@"],"a4":[]},"dc":{"pp":[]},"cz":{"pp":[]},"cA":{"d":["2"]},"ec":{"B":["2"]},"cM":{"cA":["1","2"],"d":["2"],"d.E":"2"},"f6":{"cM":["1","2"],"cA":["1","2"],"F":["2"],"d":["2"],"d.E":"2"},"f5":{"G":["2"],"m":["2"],"cA":["1","2"],"F":["2"],"d":["2"]},"bL":{"f5":["1","2"],"G":["2"],"m":["2"],"cA":["1","2"],"F":["2"],"d":["2"],"G.E":"2","d.E":"2"},"bF":{"N":["3","4"],"A":["3","4"],"N.K":"3","N.V":"4"},"cq":{"ac":[]},"au":{"G":["c"],"by":["c"],"m":["c"],"F":["c"],"d":["c"],"G.E":"c","by.E":"c"},"F":{"d":["1"]},"a3":{"F":["1"],"d":["1"]},"c4":{"a3":["1"],"F":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"aU":{"B":["1"]},"bY":{"d":["2"],"d.E":"2"},"bN":{"bY":["1","2"],"F":["2"],"d":["2"],"d.E":"2"},"cV":{"B":["2"]},"a9":{"a3":["2"],"F":["2"],"d":["2"],"d.E":"2","a3.E":"2"},"a2":{"d":["1"],"d.E":"1"},"bz":{"B":["1"]},"bP":{"d":["2"],"d.E":"2"},"ev":{"B":["2"]},"f1":{"d":["1"],"d.E":"1"},"db":{"B":["1"]},"c3":{"d":["1"],"d.E":"1"},"dB":{"c3":["1"],"F":["1"],"d":["1"],"d.E":"1"},"eZ":{"B":["1"]},"bO":{"F":["1"],"d":["1"],"d.E":"1"},"es":{"B":["1"]},"cP":{"d":["+(c,1)"],"d.E":"+(c,1)"},"dA":{"cP":["1"],"F":["+(c,1)"],"d":["+(c,1)"],"d.E":"+(c,1)"},"P":{"B":["+(c,1)"]},"dP":{"G":["1"],"by":["1"],"m":["1"],"F":["1"],"d":["1"]},"bd":{"a3":["1"],"F":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"v":{"b1":[],"a5":[]},"fg":{"b1":[],"a5":[]},"cC":{"b1":[],"a5":[]},"fh":{"b1":[],"a5":[]},"fi":{"b1":[],"a5":[]},"fj":{"b1":[],"a5":[]},"dh":{"b1":[],"a5":[]},"dU":{"b1":[],"a5":[]},"fk":{"b1":[],"a5":[]},"di":{"aX":[],"a5":[]},"fl":{"aX":[],"a5":[]},"dj":{"aX":[],"a5":[]},"dV":{"aX":[],"a5":[]},"fm":{"aX":[],"a5":[]},"cd":{"aX":[],"a5":[]},"dW":{"aX":[],"a5":[]},"dk":{"aX":[],"a5":[]},"fn":{"aX":[],"a5":[]},"fo":{"aX":[],"a5":[]},"fp":{"cc":[],"a5":[]},"fq":{"cc":[],"a5":[]},"fr":{"cc":[],"a5":[]},"fs":{"cc":[],"a5":[]},"dy":{"A":["1","2"]},"ax":{"dy":["1","2"],"A":["1","2"]},"df":{"d":["1"],"d.E":"1"},"ca":{"B":["1"]},"bH":{"dy":["1","2"],"A":["1","2"]},"dz":{"c2":["1"],"aW":["1"],"F":["1"],"d":["1"]},"aS":{"dz":["1"],"c2":["1"],"aW":["1"],"F":["1"],"d":["1"]},"bj":{"dz":["1"],"c2":["1"],"aW":["1"],"F":["1"],"d":["1"]},"hc":{"aR":[],"bS":[]},"bU":{"aR":[],"bS":[]},"eT":{"c7":[],"ac":[]},"hh":{"ac":[]},"hF":{"ac":[]},"fu":{"cw":[]},"aR":{"bS":[]},"fQ":{"aR":[],"bS":[]},"fR":{"aR":[],"bS":[]},"hD":{"aR":[],"bS":[]},"hC":{"aR":[],"bS":[]},"dx":{"aR":[],"bS":[]},"hy":{"ac":[]},"bk":{"N":["1","2"],"pv":["1","2"],"A":["1","2"],"N.K":"1","N.V":"2"},"a_":{"F":["1"],"d":["1"],"d.E":"1"},"U":{"B":["1"]},"aB":{"F":["1"],"d":["1"],"d.E":"1"},"aJ":{"B":["1"]},"aA":{"F":["Z<1,2>"],"d":["Z<1,2>"],"d.E":"Z<1,2>"},"cU":{"B":["Z<1,2>"]},"cT":{"bk":["1","2"],"N":["1","2"],"pv":["1","2"],"A":["1","2"],"N.K":"1","N.V":"2"},"b1":{"a5":[]},"aX":{"a5":[]},"cc":{"a5":[]},"cS":{"vp":[],"j8":[]},"fb":{"eX":[],"dG":[]},"hH":{"d":["eX"],"d.E":"eX"},"hI":{"B":["eX"]},"f0":{"dG":[]},"hW":{"d":["dG"],"d.E":"dG"},"hX":{"B":["dG"]},"dH":{"cs":[],"af":[],"e9":[],"a4":[]},"cs":{"af":[],"e9":[],"a4":[]},"eO":{"af":[]},"i1":{"e9":[]},"eI":{"po":[],"af":[],"a4":[]},"aK":{"ba":["1"],"af":[],"aI":["1"]},"ct":{"G":["j"],"aK":["j"],"m":["j"],"ba":["j"],"F":["j"],"af":[],"aI":["j"],"d":["j"],"ae":["j"]},"bb":{"G":["c"],"aK":["c"],"m":["c"],"ba":["c"],"F":["c"],"af":[],"aI":["c"],"d":["c"],"ae":["c"]},"eJ":{"ct":[],"iB":[],"G":["j"],"aK":["j"],"m":["j"],"ba":["j"],"F":["j"],"af":[],"aI":["j"],"d":["j"],"ae":["j"],"a4":[],"G.E":"j","ae.E":"j"},"eK":{"ct":[],"iC":[],"G":["j"],"aK":["j"],"m":["j"],"ba":["j"],"F":["j"],"af":[],"aI":["j"],"d":["j"],"ae":["j"],"a4":[],"G.E":"j","ae.E":"j"},"eL":{"bb":[],"iK":[],"G":["c"],"aK":["c"],"m":["c"],"ba":["c"],"F":["c"],"af":[],"aI":["c"],"d":["c"],"ae":["c"],"a4":[],"G.E":"c","ae.E":"c"},"eM":{"bb":[],"iL":[],"G":["c"],"aK":["c"],"m":["c"],"ba":["c"],"F":["c"],"af":[],"aI":["c"],"d":["c"],"ae":["c"],"a4":[],"G.E":"c","ae.E":"c"},"eN":{"bb":[],"iM":[],"G":["c"],"aK":["c"],"m":["c"],"ba":["c"],"F":["c"],"af":[],"aI":["c"],"d":["c"],"ae":["c"],"a4":[],"G.E":"c","ae.E":"c"},"eP":{"bb":[],"jC":[],"G":["c"],"aK":["c"],"m":["c"],"ba":["c"],"F":["c"],"af":[],"aI":["c"],"d":["c"],"ae":["c"],"a4":[],"G.E":"c","ae.E":"c"},"eQ":{"bb":[],"dO":[],"G":["c"],"aK":["c"],"m":["c"],"ba":["c"],"F":["c"],"af":[],"aI":["c"],"d":["c"],"ae":["c"],"a4":[],"G.E":"c","ae.E":"c"},"eR":{"bb":[],"jD":[],"G":["c"],"aK":["c"],"m":["c"],"ba":["c"],"F":["c"],"af":[],"aI":["c"],"d":["c"],"ae":["c"],"a4":[],"G.E":"c","ae.E":"c"},"cW":{"bb":[],"R":[],"G":["c"],"aK":["c"],"m":["c"],"ba":["c"],"F":["c"],"af":[],"aI":["c"],"d":["c"],"ae":["c"],"a4":[],"G.E":"c","ae.E":"c"},"hM":{"ac":[]},"dX":{"c7":[],"ac":[]},"dl":{"B":["1"]},"cD":{"d":["1"],"d.E":"1"},"bh":{"ac":[]},"f4":{"hL":["1"]},"aE":{"cN":["1"]},"dS":{"N":["1","2"],"A":["1","2"]},"dT":{"dS":["1","2"],"N":["1","2"],"A":["1","2"],"N.K":"1","N.V":"2"},"de":{"F":["1"],"d":["1"],"d.E":"1"},"f8":{"B":["1"]},"bo":{"c2":["1"],"qR":["1"],"aW":["1"],"F":["1"],"d":["1"]},"cb":{"B":["1"]},"G":{"m":["1"],"F":["1"],"d":["1"]},"N":{"A":["1","2"]},"f9":{"F":["2"],"d":["2"],"d.E":"2"},"fa":{"B":["2"]},"c2":{"aW":["1"],"F":["1"],"d":["1"]},"ft":{"c2":["1"],"aW":["1"],"F":["1"],"d":["1"]},"i0":{"av":["n","m<c>"]},"i_":{"av":["m<c>","n"]},"fP":{"bI":["m<c>"]},"fW":{"ed":["n","m<c>"]},"h0":{"av":["n","n"],"av.T":"n"},"hi":{"ed":["n","m<c>"]},"hk":{"av":["n","m<c>"],"av.T":"m<c>"},"hj":{"av":["m<c>","n"],"av.T":"n"},"hG":{"av":["n","m<c>"],"av.T":"m<c>"},"b7":{"b6":["b7"]},"j":{"x":[],"b6":["x"]},"ck":{"b6":["ck"]},"c":{"x":[],"b6":["x"]},"m":{"F":["1"],"d":["1"]},"x":{"b6":["x"]},"eX":{"dG":[]},"aW":{"F":["1"],"d":["1"]},"n":{"b6":["n"],"j8":[]},"fN":{"ac":[]},"c7":{"ac":[]},"bt":{"ac":[]},"c_":{"ac":[]},"h8":{"c_":[],"ac":[]},"f2":{"ac":[]},"hE":{"ac":[]},"da":{"ac":[]},"fT":{"ac":[]},"ho":{"ac":[]},"f_":{"ac":[]},"f7":{"a3":["1"],"F":["1"],"d":["1"],"d.E":"1","a3.E":"1"},"hY":{"cw":[]},"c1":{"d":["c"],"d.E":"c"},"hx":{"B":["c"]},"iM":{"m":["c"],"F":["c"],"d":["c"]},"R":{"m":["c"],"F":["c"],"d":["c"]},"jD":{"m":["c"],"F":["c"],"d":["c"]},"iK":{"m":["c"],"F":["c"],"d":["c"]},"jC":{"m":["c"],"F":["c"],"d":["c"]},"iL":{"m":["c"],"F":["c"],"d":["c"]},"dO":{"m":["c"],"F":["c"],"d":["c"]},"iB":{"m":["j"],"F":["j"],"d":["j"]},"iC":{"m":["j"],"F":["j"],"d":["j"]},"hl":{"cX":[]},"ha":{"hb":[]},"cv":{"cX":[]},"er":{"bI":["b8"]},"cO":{"av":["m<c>","b8"]},"h_":{"bI":["m<c>"]},"hP":{"cO":[],"av":["m<c>","b8"],"av.T":"b8"},"hR":{"bI":["m<c>"]},"hQ":{"bI":["m<c>"]},"hS":{"cO":[],"av":["m<c>","b8"],"av.T":"b8"},"hT":{"cO":[],"av":["m<c>","b8"],"av.T":"b8"},"hU":{"bI":["m<c>"]},"hz":{"bI":["m<c>"]},"hA":{"bI":["m<c>"]},"a8":{"B":["x"]},"ee":{"M":[],"d":["x"],"d.E":"x"},"ef":{"M":[],"d":["x"],"d.E":"x"},"eg":{"M":[],"d":["x"],"d.E":"x"},"eh":{"M":[],"d":["x"],"d.E":"x"},"ei":{"M":[],"d":["x"],"d.E":"x"},"ej":{"M":[],"d":["x"],"d.E":"x"},"ek":{"M":[],"d":["x"],"d.E":"x"},"el":{"M":[],"d":["x"],"d.E":"x"},"em":{"M":[],"d":["x"],"d.E":"x"},"en":{"M":[],"d":["x"],"d.E":"x"},"eo":{"M":[],"d":["x"],"d.E":"x"},"ep":{"M":[],"d":["x"],"d.E":"x"},"eq":{"M":[],"d":["x"],"d.E":"x"},"fU":{"M":[],"d":["x"],"d.E":"x"},"fY":{"bT":[]},"cn":{"dC":[]},"ex":{"d":["D"],"d.E":"D"},"aN":{"d":["D"]},"h1":{"aN":[],"d":["D"],"d.E":"D"},"h2":{"aN":[],"d":["D"],"d.E":"D"},"h3":{"aN":[],"d":["D"],"d.E":"D"},"h4":{"aN":[],"d":["D"],"d.E":"D"},"h5":{"aN":[],"d":["D"],"d.E":"D"},"h6":{"aN":[],"d":["D"],"d.E":"D"},"ey":{"aN":[],"d":["D"],"d.E":"D"},"ez":{"aN":[],"d":["D"],"d.E":"D"},"eA":{"aN":[],"d":["D"],"d.E":"D"},"h7":{"aN":[],"d":["D"],"d.E":"D"},"eB":{"aN":[],"d":["D"],"d.E":"D"},"eC":{"aN":[],"d":["D"],"d.E":"D"},"cZ":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d_":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d0":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d1":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d2":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d3":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d4":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d5":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d6":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d7":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d8":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"d9":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"dM":{"D":[],"M":[],"d":["x"],"B":["D"],"d.E":"x"},"f3":{"hq":[]},"D":{"M":[],"B":["D"],"d":["x"]}}'))
A.w0(v.typeUniverse,JSON.parse('{"dP":1,"fA":2,"aK":1,"ft":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aG
return{w:s("bh"),lo:s("e9"),fW:s("po"),aO:s("ea"),gS:s("au"),i:s("M"),bP:s("b6<@>"),O:s("aS<n>"),cs:s("b7"),jS:s("ck"),D:s("F<@>"),mF:s("K"),Q:s("ac"),ga:s("ew"),pk:s("iB"),kI:s("iC"),Z:s("bS"),aD:s("bH<aM,c>"),mj:s("bH<c,n>"),J:s("bj<c>"),c:s("cm"),r:s("dC"),id:s("bU<j>"),a7:s("b9"),m6:s("iK"),bW:s("iL"),jx:s("iM"),bx:s("d<A<n,o?>>"),kk:s("d<j>"),e7:s("d<@>"),Y:s("d<c>"),fT:s("y<ew>"),f0:s("y<ex>"),fI:s("y<b9>"),kG:s("y<af>"),k5:s("y<bW>"),b0:s("y<m<X>>"),b:s("y<m<j>>"),ic:s("y<A<n,o>>"),d:s("y<A<n,o?>>"),hd:s("y<A<o?,o?>>"),e1:s("y<S>"),aX:s("y<aO>"),aq:s("y<eU>"),bw:s("y<dJ>"),gy:s("y<bl>"),cY:s("y<aV>"),pl:s("y<cY>"),ax:s("y<+box,id(m<j>,c)>"),lU:s("y<+(aV,m<j>)>"),jY:s("y<+bytes,dictionary(R,A<n,o?>)>"),iX:s("y<+isAfterGap,places(p,m<an>)>"),hV:s("y<+(c,m<j>)>"),hD:s("y<+(c,c)>"),cR:s("y<+bounds,type(m<j>?,c)>"),aA:s("y<+(o?,m<n>)>"),gY:s("y<+bytes,filter,number(R,o,c)>"),lr:s("y<+start,unicode,width(j,c,j)>"),i5:s("y<+above,page,value(c,o?,o?)>"),oO:s("y<+above,number,object(c,c?,A<o?,o?>)>"),eL:s("y<+(c,c,R)>"),hR:s("y<+end,start,text(c,c,n)>"),pa:s("y<+font,isDownward,scale(n?,p,j)>"),nQ:s("y<+line,picture,rect(cy?,aV,m<j>)>"),ip:s("y<+isRightToLeft,left,right,text(p,j,j,n)>"),iP:s("y<+end,first,pieces,start(j,X,m<X>,j)>"),ie:s("y<+end,ids,line,start(c,m<c>,cy(m<j>),c)>"),cH:s("y<t>"),ne:s("y<aW<c>>"),a5:s("y<bJ>"),s:s("y<n>"),gK:s("y<c6>"),nq:s("y<X>"),h:s("y<R>"),jN:s("y<an>"),df:s("y<p>"),u:s("y<j>"),dG:s("y<@>"),t:s("y<c>"),dM:s("y<o?>"),oa:s("y<p?>"),kN:s("y<c?>"),a:s("y<x>"),iy:s("aI<@>"),T:s("eD"),bp:s("af"),dY:s("bV"),dX:s("ba<@>"),iM:s("bW"),ov:s("m<bW>"),jj:s("m<m<j>>"),fS:s("m<A<n,o?>>"),iU:s("m<+(aV,m<j>)>"),db:s("m<+bounds,type(m<j>?,c)>"),jZ:s("m<+bytes,filter,number(R,o,c)>"),W:s("m<bJ>"),bF:s("m<n>"),g:s("m<X>"),_:s("m<R>"),H:s("m<j>"),j:s("m<@>"),L:s("m<c>"),oT:s("m<x>"),p6:s("Z<c,c>"),aw:s("Z<+(c,+family,isBold,isItalic(n,p,p)),c>"),eB:s("Z<n,o?>"),bS:s("A<n,t>"),f:s("A<@,@>"),e5:s("A<c,aF>"),mV:s("A<c,c>"),G:s("A<n,o?>"),o_:s("A<c,o?>"),d2:s("A<o?,o?>"),iS:s("a9<p,c>"),mK:s("a9<j,n>"),nE:s("a9<m<j>,j>"),eb:s("dH"),dQ:s("ct"),aj:s("bb"),ho:s("cW"),P:s("aw"),K:s("o"),nP:s("S"),v:s("aO"),lC:s("cv"),aK:s("dJ"),R:s("bu"),C:s("aV"),e:s("cY"),f7:s("c_"),lZ:s("z8"),dN:s("+()"),bi:s("+box,id(m<j>,c)"),gk:s("+dictionary,jpeg(A<n,o?>,R)"),iR:s("+(be,be?)"),gm:s("+(R,A<c,aF>)"),du:s("+bytes,dictionary(R,A<n,o?>)"),kM:s("+height,width(j,j)"),fz:s("+(c,+family,isBold,isItalic(n,p,p))"),cy:s("+(c,+isRightToLeft,left,right,text(p,j,j,n))"),k:s("+(c,c)"),cL:s("+bounds,type(m<j>?,c)"),fe:s("+(o?,o?)"),ms:s("+dictionary,names,shapes(A<n,o?>,R,m<n>)"),jT:s("+bytes,filter,number(R,o,c)"),bJ:s("+start,unicode,width(j,c,j)"),kW:s("+(c,c,R)"),cV:s("+end,start,text(c,c,n)"),ce:s("+isRightToLeft,left,right,text(p,j,j,n)"),hB:s("+end,first,pieces,start(j,X,m<X>,j)"),A:s("t"),lu:s("eX"),l_:s("bd<+isAfterGap,places(p,m<an>)>"),mO:s("c1"),m5:s("be"),gi:s("aW<n>"),nO:s("aW<c>"),E:s("bI<b8>"),l:s("cw"),fb:s("bJ"),N:s("n"),n4:s("n(j)"),p3:s("c6"),B:s("X"),aJ:s("a4"),do:s("c7"),hM:s("jC"),mC:s("dO"),nn:s("jD"),p:s("R"),cx:s("c9"),hw:s("a2<m<X>>"),ar:s("a2<an>"),o4:s("a2<c>"),m:s("aE<@>"),mp:s("dT<o?,o?>"),fu:s("aF"),hW:s("cB"),x:s("an"),n3:s("cD<A<n,o?>>"),y:s("p"),as:s("p(m<X>)"),iW:s("p(o)"),gx:s("p(an)"),gw:s("p(c)"),V:s("j"),lg:s("j(m<j>)"),z:s("@"),mY:s("@()"),mq:s("@(o)"),ng:s("@(o,cw)"),S:s("c"),nZ:s("c(p)"),cX:s("cN<aw>?"),mU:s("af?"),X:s("o?"),iI:s("bu?"),ls:s("t?"),jv:s("n?"),nh:s("R?"),F:s("dd<@,@>?"),U:s("hO?"),fU:s("p?"),jX:s("j?"),I:s("c?"),n:s("x?"),q:s("x"),o:s("~"),M:s("~()"),fM:s("~(m<c>)"),aG:s("~(c,bA)"),lD:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.bT=J.hd.prototype
B.a=J.y.prototype
B.b=J.dD.prototype
B.c=J.cR.prototype
B.h=J.cp.prototype
B.bU=J.bV.prototype
B.bV=J.eF.prototype
B.cw=A.eI.prototype
B.z=A.eJ.prototype
B.an=A.eK.prototype
B.ao=A.eL.prototype
B.a0=A.eM.prototype
B.ap=A.eN.prototype
B.q=A.eP.prototype
B.t=A.eQ.prototype
B.e=A.cW.prototype
B.b0=J.hs.prototype
B.ar=J.c9.prototype
B.D=new A.ea(0,"littleEndian")
B.Q=new A.ea(1,"bigEndian")
B.I=new A.bU(A.tL(),t.id)
B.ac=new A.bU(A.tL(),A.aG("bU<c>"))
B.a2=new A.bU(A.yB(),t.id)
B.as=new A.es(A.aG("es<0&>"))
B.R=new A.fX()
B.ad=new A.fX()
B.eb=new A.iF()
B.b8=new A.h0()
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

B.j=new A.hi()
B.n=new A.hk()
B.bf=new A.ho()
B.y=new A.jk()
B.a3=new A.hG()
B.bg=new A.jJ()
B.E=new A.jN()
B.av=new A.hP()
B.bh=new A.hS()
B.bi=new A.hT()
B.a4=new A.hY()
B.ae=new A.bG(0,"rgba")
B.aw=new A.bG(1,"bgra")
B.ax=new A.bG(2,"abgr")
B.ay=new A.bG(3,"argb")
B.af=new A.bG(4,"rgb")
B.az=new A.bG(5,"bgr")
B.aA=new A.bG(6,"grayAlpha")
B.aB=new A.bG(7,"red")
B.S=new A.fU(4294967295)
B.bj=new A.ck(0)
B.bk=new A.ck(2e7)
B.d3=new A.O(34,"commentNotAdded")
B.f=s([],t.s)
B.v=new A.K(B.d3,null,null,null,B.f,null)
B.cH=new A.O(10,"formUnchangeable")
B.bl=new A.K(B.cH,null,null,null,B.f,null)
B.cU=new A.O(24,"pictureNotAdded")
B.T=new A.K(B.cU,null,null,null,B.f,null)
B.di=new A.O(49,"passwordTooLong")
B.bm=new A.K(B.di,null,null,null,B.f,null)
B.cG=new A.O(1,"emptyFile")
B.bn=new A.K(B.cG,null,null,null,B.f,null)
B.d9=new A.O(40,"orderFailed")
B.bo=new A.K(B.d9,null,null,null,B.f,null)
B.d_=new A.O(30,"commentLocked")
B.bp=new A.K(B.d_,null,null,null,B.f,null)
B.d2=new A.O(33,"commentNotRemoved")
B.bq=new A.K(B.d2,null,null,null,B.f,null)
B.dh=new A.O(48,"passwordLetters")
B.br=new A.K(B.dh,null,null,null,B.f,null)
B.u=new A.O(0,"unexpected")
B.bs=new A.K(B.u,null,null,null,B.f,"A chosen page has no file.")
B.cW=new A.O(27,"formNotCopied")
B.aC=new A.K(B.cW,null,null,null,B.f,null)
B.df=new A.O(46,"isOwnerPassword")
B.bt=new A.K(B.df,null,null,null,B.f,null)
B.dg=new A.O(47,"passwordMissing")
B.bu=new A.K(B.dg,null,null,null,B.f,null)
B.db=new A.O(42,"formPicturesFixed")
B.bv=new A.K(B.db,null,null,null,B.f,null)
B.bw=new A.K(B.u,null,null,null,B.f,"The next text is missing.")
B.cV=new A.O(25,"pictureTooLarge")
B.bx=new A.K(B.cV,null,null,null,B.f,null)
B.cI=new A.O(11,"noMemory")
B.ag=new A.K(B.cI,null,null,null,B.f,null)
B.dm=new A.O(8,"notWritten")
B.F=new A.K(B.dm,null,null,null,B.f,null)
B.by=new A.K(B.u,null,null,null,B.f,"The comment has no place on the page.")
B.bz=new A.K(B.u,null,null,null,B.f,"The comment has no size on the page.")
B.dc=new A.O(43,"notAllowed")
B.aD=new A.K(B.dc,null,null,null,B.f,null)
B.d1=new A.O(32,"commentTextFailed")
B.bA=new A.K(B.d1,null,null,null,B.f,null)
B.dl=new A.O(7,"pageWithoutSize")
B.bB=new A.K(B.dl,null,null,null,B.f,null)
B.d6=new A.O(37,"formPagesFixed")
B.ah=new A.K(B.d6,null,null,null,B.f,null)
B.cK=new A.O(13,"formNotFillable")
B.bC=new A.K(B.cK,null,null,null,B.f,null)
B.bD=new A.K(B.u,null,null,null,B.f,"A field to fill in is not in this PDF.")
B.aZ=new A.O(26,"pageUnchangeable")
B.A=new A.K(B.aZ,null,null,null,B.f,null)
B.cL=new A.O(14,"noFields")
B.bE=new A.K(B.cL,null,null,null,B.f,null)
B.ai=new A.K(B.u,null,null,null,B.f,"The picture is not valid.")
B.d0=new A.O(31,"commentTextLocked")
B.bF=new A.K(B.d0,null,null,null,B.f,null)
B.bG=new A.K(B.u,null,null,null,B.f,"The picture has no size on the page.")
B.dn=new A.O(9,"unusualLock")
B.bH=new A.K(B.dn,null,null,null,B.f,null)
B.cX=new A.O(28,"noCommentsInForm")
B.bI=new A.K(B.cX,null,null,null,B.f,null)
B.d5=new A.O(36,"pageNotCopied")
B.aE=new A.K(B.d5,null,null,null,B.f,null)
B.cY=new A.O(29,"commentMissing")
B.a5=new A.K(B.cY,null,null,null,B.f,null)
B.b_=new A.O(4,"unknownProtection")
B.bJ=new A.K(B.b_,null,null,null,B.f,null)
B.aF=new A.K(B.u,null,null,null,B.f,"There is no such text or picture.")
B.d4=new A.O(35,"noPages")
B.bK=new A.K(B.d4,null,null,null,B.f,null)
B.de=new A.O(45,"limitsWouldGetLost")
B.bL=new A.K(B.de,null,null,null,B.f,null)
B.bM=new A.K(B.u,null,null,null,B.f,"Could not make a new PDF.")
B.bN=new A.K(B.u,null,null,null,B.f,"The page size is not valid.")
B.dd=new A.O(44,"limits")
B.bO=new A.K(B.dd,null,null,null,B.f,null)
B.cJ=new A.O(12,"formNotOpened")
B.U=new A.K(B.cJ,null,null,null,B.f,null)
B.bP=new A.bR("Invalid Huffman code length",null,null)
B.bQ=new A.bR("Incomplete Huffman table",null,null)
B.bR=new A.bR("Oversubscribed Huffman table",null,null)
B.J=new A.aM(0,"uint1")
B.K=new A.aM(1,"uint2")
B.L=new A.aM(10,"float32")
B.M=new A.aM(11,"float64")
B.N=new A.aM(2,"uint4")
B.p=new A.aM(3,"uint8")
B.V=new A.aM(4,"uint16")
B.W=new A.aM(5,"uint32")
B.X=new A.aM(6,"int8")
B.Y=new A.aM(7,"int16")
B.Z=new A.aM(8,"int32")
B.O=new A.aM(9,"float16")
B.bS=new A.iE(2,"sequence")
B.d=new A.co(0,"none")
B.k=new A.co(2,"ascii")
B.i=new A.co(3,"short")
B.m=new A.co(4,"long")
B.r=new A.co(5,"rational")
B.P=new A.co(7,"undefined")
B.aj=new A.hg(0,"yuv444")
B.bW=new A.hg(1,"yuv420")
B.bX=new A.hj(!1)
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
B.a6=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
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
B.a7=s([],t.t)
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
B.l=new A.bH([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.am=new A.bH([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.C={}
B.x=new A.ax(B.C,[],A.aG("ax<n,o?>"))
B.cn=new A.ax(B.C,[],A.aG("ax<n,+(c,c)>"))
B.cq=new A.ax(B.C,[],A.aG("ax<c,m<bW>>"))
B.cp=new A.ax(B.C,[],A.aG("ax<c,A<n,o?>>"))
B.cr=new A.ax(B.C,[],A.aG("ax<c,+dictionary,jpeg(A<n,o?>,R)>"))
B.cs=new A.ax(B.C,[],A.aG("ax<c,+height,width(j,j)>"))
B.co=new A.ax(B.C,[],A.aG("ax<o?,o?>"))
B.cz={high:0,medium:1,low:2}
B.du=new A.dh(200,85)
B.dt=new A.dh(150,75)
B.ds=new A.dh(100,60)
B.ct=new A.ax(B.cz,[B.du,B.dt,B.ds],A.aG("ax<n,+dots,jpeg(c,c)>"))
B.cu=new A.bH([B.J,1,B.K,3,B.N,15,B.p,255,B.V,65535,B.W,4294967295,B.X,127,B.Y,32767,B.Z,2147483647,B.O,1,B.L,1,B.M,1],t.aD)
B.cv=new A.bH([B.J,1,B.K,1,B.N,1,B.p,1,B.V,2,B.W,4,B.X,1,B.Y,2,B.Z,4,B.O,2,B.L,4,B.M,8],t.aD)
B.a8=new A.cu(0,"number")
B.H=new A.cu(1,"name")
B.aq=new A.cu(2,"string")
B.a9=new A.cu(3,"list")
B.aV=new A.cu(4,"dictionary")
B.aW=new A.cu(5,"other")
B.cM=new A.O(15,"fieldNotFillable")
B.cN=new A.O(16,"fieldReadOnly")
B.aX=new A.O(17,"fieldUnchangeable")
B.cO=new A.O(18,"choiceStays")
B.aY=new A.O(19,"letters")
B.cP=new A.O(2,"needsPassword")
B.cQ=new A.O(20,"choiceLetters")
B.cR=new A.O(21,"tooManyLetters")
B.cS=new A.O(22,"textTooLong")
B.cT=new A.O(23,"stampHidden")
B.cZ=new A.O(3,"wrongPassword")
B.d7=new A.O(38,"deleteDamagedPageToo")
B.d8=new A.O(39,"pagesFixedByDamage")
B.da=new A.O(41,"cropTooSmall")
B.dj=new A.O(5,"notPdf")
B.dk=new A.O(6,"pageDamaged")
B.b1=new A.v(0,0)
B.b2=new A.v(0,!1)
B.dp=new A.v(11,11)
B.dq=new A.v(5,15)
B.dr=new A.v(8,15)
B.cC={ActualText:0,Alt:1,E:2,T:3}
B.b3=new A.aS(B.cC,4,t.O)
B.cE={true:0,false:1,null:2}
B.dv=new A.aS(B.cE,3,t.O)
B.cx={"/Form":0,"/Type3":1}
B.dw=new A.aS(B.cx,2,t.O)
B.dx=new A.bj([1,3],t.J)
B.b4=new A.bj([B.O,B.L,B.M],A.aG("bj<aM>"))
B.cy={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.dy=new A.aS(B.cy,8,t.O)
B.dz=new A.bj([3,4,5,6,7,8,11,13,14,17,18,28],t.J)
B.dA=new A.bj([null,"1"],A.aG("bj<n?>"))
B.dB=new A.bj([40,41,47,60,62,91,93],t.J)
B.cA={"/ActualText":0,"/Alt":1,"/E":2}
B.b5=new A.aS(B.cA,3,t.O)
B.aa=new A.aS(B.C,0,A.aG("aS<c>"))
B.cF={"/Sig":0,"/DocTimeStamp":1}
B.dC=new A.aS(B.cF,2,t.O)
B.cD={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.dD=new A.aS(B.cD,8,t.O)
B.cB={q:0,Q:1,BT:2,ET:3,Tz:4,Tf:5,BMC:6,BDC:7,EMC:8,Td:9,TD:10,Tm:11,"T*":12,Tj:13,TJ:14,"'":15,'"':16,BI:17,Do:18}
B.dE=new A.aS(B.cB,19,t.O)
B.dF=A.bE("e9")
B.dG=A.bE("po")
B.dH=A.bE("iB")
B.dI=A.bE("iC")
B.dJ=A.bE("iK")
B.dK=A.bE("iL")
B.dL=A.bE("iM")
B.dM=A.bE("o")
B.dN=A.bE("jC")
B.dO=A.bE("dO")
B.dP=A.bE("jD")
B.dQ=A.bE("R")
B.dR=new A.aa("A description is in another object.")
B.dS=new A.aa("Lists are too deep.")
B.dT=new A.aa("It is too large.")
B.dU=new A.aa("This is not base 85.")
B.b6=new A.aa("A picture has no end.")
B.dV=new A.aa("The last letters are missing.")
B.dW=new A.aa("Its lists are too long.")
B.dX=new A.aa("It is in another file.")
B.dY=new A.aa("This is not a stream.")
B.dZ=new A.aa("It is damaged.")
B.e_=new A.aa("It has too many instructions.")
B.b7=new A.aa("A string has no end.")
B.e0=new A.aa("A list has a wrong bracket.")
B.e1=new A.aa("A list has no end.")
B.e2=new A.aa("Marks are too deep.")
B.e3=new A.aa("A part is missing.")
B.e4=new A.aa("This is not a hex digit.")
B.e5=new A.aa("It is packed like a picture.")
B.e6=new A.aa("Too much is in front of an instruction.")
B.ab=new A.dQ(0,"none")
B.e7=new A.dQ(1,"partial")
B.e8=new A.dQ(2,"full")
B.a1=new A.dQ(3,"finish")
B.e9=new A.l7(null)
B.ea=new A.l9(null)})();(function staticFields(){$.ku=null
$.bg=A.b([],A.aG("y<o>"))
$.ra=null
$.je=0
$.pA=A.xc()
$.qB=null
$.qA=null
$.tD=null
$.tr=null
$.tU=null
$.nv=null
$.og=null
$.q8=null
$.kJ=A.b([],A.aG("y<m<o>?>"))
$.dY=null
$.fE=null
$.fF=null
$.pT=!1
$.ai=B.E
$.cj=A.pD()
$.tl=null
$.pN=null
$.az=null
$.qH=A.pD()
$.mk=null
$.rX=null})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"z1","u1",()=>A.o3("_$dart_dartClosure"))
s($,"z0","ib",()=>A.o3("_$dart_dartClosure_dartJSInterop"))
s($,"zm","dt",()=>A.vd(0))
s($,"zF","up",()=>A.b([new J.he()],A.aG("y<eY>")))
s($,"zb","u7",()=>A.c8(A.jB({
toString:function(){return"$receiver$"}})))
s($,"zc","u8",()=>A.c8(A.jB({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"zd","u9",()=>A.c8(A.jB(null)))
s($,"ze","ua",()=>A.c8(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"zh","ud",()=>A.c8(A.jB(void 0)))
s($,"zi","ue",()=>A.c8(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"zg","uc",()=>A.c8(A.rq(null)))
s($,"zf","ub",()=>A.c8(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"zk","ug",()=>A.c8(A.rq(void 0)))
s($,"zj","uf",()=>A.c8(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"zl","qh",()=>A.vz())
s($,"zC","ic",()=>A.fK(B.dM))
s($,"z9","qg",()=>{A.vj()
return $.je})
s($,"z7","u6",()=>{var r=new A.kt(new DataView(new ArrayBuffer(A.wq(8))))
r.fF()
return r})
s($,"z2","u2",()=>A.uG(B.q.gH(A.hm(A.b([1],t.t))),0,null).getInt8(0)===1?B.ad:B.R)
s($,"zt","qk",()=>A.eS(B.c0))
s($,"zs","pf",()=>A.eS(B.ak))
s($,"zr","uj",()=>A.eS(B.c3))
s($,"zq","qj",()=>A.eS(B.aR))
s($,"zn","qi",()=>A.eS(B.c7))
s($,"zu","ql",()=>A.eS(B.c9))
s($,"zp","ui",()=>A.hm(B.c2))
s($,"zo","uh",()=>A.hm(B.c6))
s($,"zz","pg",()=>A.hm(B.ca))
s($,"zx","qm",()=>A.hm(B.cb))
s($,"zy","um",()=>A.pK($.pg(),$.qk(),257,286,15))
s($,"zw","ul",()=>A.pK($.qm(),$.pf(),0,30,15))
s($,"zv","uk",()=>A.pK(null,$.uj(),0,19,7))
s($,"z4","u4",()=>A.pr(B.cm,!1))
s($,"z3","u3",()=>A.pr(B.ch,!1))
s($,"zE","uo",()=>A.qV(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"zH","uq",()=>{var r=null,q="ISOSpeed"
return A.ag([11,A.k("ProcessingSoftware",B.k,r),254,A.k("SubfileType",B.m,1),255,A.k("OldSubfileType",B.m,1),256,A.k("ImageWidth",B.m,1),257,A.k("ImageLength",B.m,1),258,A.k("BitsPerSample",B.i,1),259,A.k("Compression",B.i,1),262,A.k("PhotometricInterpretation",B.i,1),263,A.k("Thresholding",B.i,1),264,A.k("CellWidth",B.i,1),265,A.k("CellLength",B.i,1),266,A.k("FillOrder",B.i,1),269,A.k("DocumentName",B.k,r),270,A.k("ImageDescription",B.k,r),271,A.k("Make",B.k,r),272,A.k("Model",B.k,r),273,A.k("StripOffsets",B.m,r),274,A.k("Orientation",B.i,1),277,A.k("SamplesPerPixel",B.i,1),278,A.k("RowsPerStrip",B.m,1),279,A.k("StripByteCounts",B.m,1),280,A.k("MinSampleValue",B.i,1),281,A.k("MaxSampleValue",B.i,1),282,A.k("XResolution",B.r,1),283,A.k("YResolution",B.r,1),284,A.k("PlanarConfiguration",B.i,1),285,A.k("PageName",B.k,r),286,A.k("XPosition",B.r,1),287,A.k("YPosition",B.r,1),290,A.k("GrayResponseUnit",B.i,1),291,A.k("GrayResponseCurve",B.d,r),292,A.k("T4Options",B.d,r),293,A.k("T6Options",B.d,r),296,A.k("ResolutionUnit",B.i,1),297,A.k("PageNumber",B.i,2),300,A.k("ColorResponseUnit",B.d,r),301,A.k("TransferFunction",B.i,768),305,A.k("Software",B.k,r),306,A.k("DateTime",B.k,r),315,A.k("Artist",B.k,r),316,A.k("HostComputer",B.k,r),317,A.k("Predictor",B.i,1),318,A.k("WhitePoint",B.r,2),319,A.k("PrimaryChromaticities",B.r,6),320,A.k("ColorMap",B.i,r),321,A.k("HalftoneHints",B.i,2),322,A.k("TileWidth",B.m,1),323,A.k("TileLength",B.m,1),324,A.k("TileOffsets",B.m,r),325,A.k("TileByteCounts",B.m,r),326,A.k("BadFaxLines",B.d,r),327,A.k("CleanFaxData",B.d,r),328,A.k("ConsecutiveBadFaxLines",B.d,r),332,A.k("InkSet",B.d,r),333,A.k("InkNames",B.d,r),334,A.k("NumberofInks",B.d,r),336,A.k("DotRange",B.d,r),337,A.k("TargetPrinter",B.k,r),338,A.k("ExtraSamples",B.i,r),339,A.k("SampleFormat",B.i,1),340,A.k("SMinSampleValue",B.d,r),341,A.k("SMaxSampleValue",B.d,r),342,A.k("TransferRange",B.d,r),343,A.k("ClipPath",B.d,r),512,A.k("JPEGProc",B.d,r),513,A.k("JPEGInterchangeFormat",B.d,r),514,A.k("JPEGInterchangeFormatLength",B.d,r),529,A.k("YCbCrCoefficients",B.r,3),530,A.k("YCbCrSubSampling",B.i,1),531,A.k("YCbCrPositioning",B.i,1),532,A.k("ReferenceBlackWhite",B.r,6),700,A.k("ApplicationNotes",B.i,1),18246,A.k("Rating",B.i,1),33421,A.k("CFARepeatPatternDim",B.d,r),33422,A.k("CFAPattern",B.d,r),33423,A.k("BatteryLevel",B.d,r),33432,A.k("Copyright",B.k,r),33434,A.k("ExposureTime",B.r,1),33437,A.k("FNumber",B.r,r),33723,A.k("IPTC-NAA",B.m,1),34665,A.k("ExifOffset",B.d,r),34675,A.k("InterColorProfile",B.d,r),34850,A.k("ExposureProgram",B.i,1),34852,A.k("SpectralSensitivity",B.k,r),34853,A.k("GPSOffset",B.d,r),34855,A.k(q,B.m,1),34856,A.k("OECF",B.d,r),34864,A.k("SensitivityType",B.i,1),34866,A.k("RecommendedExposureIndex",B.m,1),34867,A.k(q,B.m,1),36864,A.k("ExifVersion",B.P,r),36867,A.k("DateTimeOriginal",B.k,r),36868,A.k("DateTimeDigitized",B.k,r),36880,A.k("OffsetTime",B.k,r),36881,A.k("OffsetTimeOriginal",B.k,r),36882,A.k("OffsetTimeDigitized",B.k,r),37121,A.k("ComponentsConfiguration",B.P,r),37122,A.k("CompressedBitsPerPixel",B.d,r),37377,A.k("ShutterSpeedValue",B.d,r),37378,A.k("ApertureValue",B.d,r),37379,A.k("BrightnessValue",B.d,r),37380,A.k("ExposureBiasValue",B.d,r),37381,A.k("MaxApertureValue",B.d,r),37382,A.k("SubjectDistance",B.d,r),37383,A.k("MeteringMode",B.d,r),37384,A.k("LightSource",B.d,r),37385,A.k("Flash",B.d,r),37386,A.k("FocalLength",B.d,r),37396,A.k("SubjectArea",B.d,r),37500,A.k("MakerNote",B.P,r),37510,A.k("UserComment",B.P,r),37520,A.k("SubSecTime",B.d,r),37521,A.k("SubSecTimeOriginal",B.d,r),37522,A.k("SubSecTimeDigitized",B.d,r),40091,A.k("XPTitle",B.d,r),40092,A.k("XPComment",B.d,r),40093,A.k("XPAuthor",B.d,r),40094,A.k("XPKeywords",B.d,r),40095,A.k("XPSubject",B.d,r),40960,A.k("FlashPixVersion",B.d,r),40961,A.k("ColorSpace",B.i,1),40962,A.k("ExifImageWidth",B.i,1),40963,A.k("ExifImageLength",B.i,1),40964,A.k("RelatedSoundFile",B.d,r),40965,A.k("InteroperabilityOffset",B.d,r),41483,A.k("FlashEnergy",B.d,r),41484,A.k("SpatialFrequencyResponse",B.d,r),41486,A.k("FocalPlaneXResolution",B.d,r),41487,A.k("FocalPlaneYResolution",B.d,r),41488,A.k("FocalPlaneResolutionUnit",B.d,r),41492,A.k("SubjectLocation",B.d,r),41493,A.k("ExposureIndex",B.d,r),41495,A.k("SensingMethod",B.d,r),41728,A.k("FileSource",B.d,r),41729,A.k("SceneType",B.d,r),41730,A.k("CVAPattern",B.d,r),41985,A.k("CustomRendered",B.d,r),41986,A.k("ExposureMode",B.d,r),41987,A.k("WhiteBalance",B.d,r),41988,A.k("DigitalZoomRatio",B.d,r),41989,A.k("FocalLengthIn35mmFilm",B.d,r),41990,A.k("SceneCaptureType",B.d,r),41991,A.k("GainControl",B.d,r),41992,A.k("Contrast",B.d,r),41993,A.k("Saturation",B.d,r),41994,A.k("Sharpness",B.d,r),41995,A.k("DeviceSettingDescription",B.d,r),41996,A.k("SubjectDistanceRange",B.d,r),42016,A.k("ImageUniqueID",B.d,r),42032,A.k("CameraOwnerName",B.k,r),42033,A.k("BodySerialNumber",B.k,r),42034,A.k("LensSpecification",B.d,r),42035,A.k("LensMake",B.k,r),42036,A.k("LensModel",B.k,r),42037,A.k("LensSerialNumber",B.k,r),42240,A.k("Gamma",B.r,1),50341,A.k("PrintIM",B.d,r),59932,A.k("Padding",B.d,r),59933,A.k("OffsetSchema",B.d,r),65e3,A.k("OwnerName",B.k,r),65001,A.k("SerialNumber",B.k,r)],t.S,A.aG("fZ"))})
s($,"zA","qn",()=>A.v8(1))
s($,"zB","un",()=>A.vx(B.z.gH($.qn()),0,null))
s($,"yZ","pe",()=>new A.ik().$0())
s($,"z_","u0",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aG("y<dO>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.pe(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.uD((A.qy(k)<<24|k<<16|k<<8|A.qy(k)^k)>>>0,m))}j.push(A.qV(p))}return j})
s($,"zD","qo",()=>A.as("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$"))
s($,"z6","u5",()=>$.u6())})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.cs,ArrayBuffer:A.dH,ArrayBufferView:A.eO,DataView:A.eI,Float32Array:A.eJ,Float64Array:A.eK,Int16Array:A.eL,Int32Array:A.eM,Int8Array:A.eN,Uint16Array:A.eP,Uint32Array:A.eQ,Uint8ClampedArray:A.eR,CanvasPixelArray:A.eR,Uint8Array:A.cW})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aK.$nativeSuperclassTag="ArrayBufferView"
A.fc.$nativeSuperclassTag="ArrayBufferView"
A.fd.$nativeSuperclassTag="ArrayBufferView"
A.ct.$nativeSuperclassTag="ArrayBufferView"
A.fe.$nativeSuperclassTag="ArrayBufferView"
A.ff.$nativeSuperclassTag="ArrayBufferView"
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
var s=A.oq
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()