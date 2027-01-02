// Built by tool/build_engine_worker.dart. Source 5369a31f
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
if(a[b]!==s){A.DI(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.uR(b)
return new s(c,this)}:function(){if(s===null)s=A.uR(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.uR(a).prototype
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
v3(a,b,c,d){return{i:a,p:b,e:c,x:d}},
rC(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.uY==null){A.D8()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.wh("Return interceptor for "+A.O(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.lI
if(o==null)o=$.lI=A.rB(n)
p=q[o]}if(p!=null)return p
p=A.Df(a)
if(p!=null)return p
if(typeof a=="function")return B.ci
s=Object.getPrototypeOf(a)
if(s==null)return B.bl
if(s===Object.prototype)return B.bl
if(typeof q=="function"){o=$.lI
if(o==null)o=$.lI=A.rB(n)
Object.defineProperty(q,o,{value:B.aG,enumerable:false,writable:true,configurable:true})
return B.aG}return B.aG},
vD(a,b){if(a<0||a>4294967295)throw A.f(A.aq(a,0,4294967295,"length",null))
return J.zb(new Array(a),b)},
jC(a,b){if(a<0)throw A.f(A.b8("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("A<0>"))},
jB(a,b){if(a<0)throw A.f(A.b8("Length must be a non-negative integer: "+a,null))
return A.b(new Array(a),b.i("A<0>"))},
zb(a,b){var s=A.b(a,b.i("A<0>"))
s.$flags=1
return s},
zc(a,b){var s=t.bP
return J.vl(s.a(a),s.a(b))},
vE(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
vF(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.vE(r))break;++b}return b},
zd(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.vE(q))break}return b},
d7(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.e5.prototype
return J.fc.prototype}if(typeof a=="string")return J.cP.prototype
if(a==null)return J.fb.prototype
if(typeof a=="boolean")return J.hX.prototype
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.cj.prototype
if(typeof a=="symbol")return J.e7.prototype
if(typeof a=="bigint")return J.e6.prototype
return a}if(a instanceof A.p)return a
return J.rC(a)},
w(a){if(typeof a=="string")return J.cP.prototype
if(a==null)return a
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.cj.prototype
if(typeof a=="symbol")return J.e7.prototype
if(typeof a=="bigint")return J.e6.prototype
return a}if(a instanceof A.p)return a
return J.rC(a)},
a7(a){if(a==null)return a
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.cj.prototype
if(typeof a=="symbol")return J.e7.prototype
if(typeof a=="bigint")return J.e6.prototype
return a}if(a instanceof A.p)return a
return J.rC(a)},
D1(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.e5.prototype
return J.fc.prototype}if(a==null)return a
if(!(a instanceof A.p))return J.cr.prototype
return a},
uW(a){if(typeof a=="number")return J.dh.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.cr.prototype
return a},
D2(a){if(typeof a=="number")return J.dh.prototype
if(typeof a=="string")return J.cP.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.cr.prototype
return a},
D3(a){if(typeof a=="string")return J.cP.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.cr.prototype
return a},
cD(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.cj.prototype
if(typeof a=="symbol")return J.e7.prototype
if(typeof a=="bigint")return J.e6.prototype
return a}if(a instanceof A.p)return a
return J.rC(a)},
D(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.d7(a).U(a,b)},
eE(a){if(typeof a=="number")return-a
return J.D1(a).hd(a)},
X(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.Dd(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.w(a).h(a,b)},
cE(a,b,c){return J.a7(a).m(a,b,c)},
aQ(a,b){return J.a7(a).p(a,b)},
yE(a,b){return J.a7(a).A(a,b)},
tT(a,b){return J.D3(a).cD(a,b)},
b7(a,b){return J.a7(a).J(a,b)},
j3(a){return J.cD(a).fn(a)},
vg(a,b,c){return J.cD(a).cF(a,b,c)},
yF(a){return J.cD(a).fp(a)},
yG(a,b,c){return J.cD(a).cG(a,b,c)},
vh(a){return J.cD(a).fq(a)},
yH(a,b,c){return J.cD(a).fs(a,b,c)},
vi(a){return J.cD(a).ft(a)},
tU(a,b,c){return J.cD(a).cH(a,b,c)},
bP(a){return J.cD(a).fu(a)},
bQ(a,b,c){return J.cD(a).cI(a,b,c)},
vj(a,b){return J.a7(a).cJ(a,b)},
vk(a){return J.uW(a).aW(a)},
vl(a,b){return J.D2(a).a9(a,b)},
tV(a,b){return J.w(a).u(a,b)},
j4(a,b){return J.a7(a).a6(a,b)},
hq(a,b){return J.a7(a).Y(a,b)},
tW(a,b,c){return J.a7(a).cK(a,b,c)},
vm(a){return J.uW(a).bA(a)},
tX(a,b,c,d){return J.a7(a).bI(a,b,c,d)},
vn(a,b){return J.a7(a).a4(a,b)},
yI(a){return J.w(a).gaX(a)},
da(a){return J.a7(a).gD(a)},
bn(a){return J.d7(a).gI(a)},
hr(a){return J.w(a).gL(a)},
eF(a){return J.w(a).ga2(a)},
r(a){return J.a7(a).gq(a)},
tY(a){return J.a7(a).gH(a)},
aa(a){return J.w(a).gl(a)},
yJ(a){return J.a7(a).gh1(a)},
yK(a){return J.d7(a).gaq(a)},
yL(a,b,c){return J.a7(a).bK(a,b,c)},
j5(a,b,c){return J.a7(a).aP(a,b,c)},
vo(a,b){return J.a7(a).W(a,b)},
yM(a,b){return J.w(a).sl(a,b)},
yN(a,b,c,d,e){return J.a7(a).al(a,b,c,d,e)},
dW(a,b){return J.a7(a).av(a,b)},
vp(a,b){return J.a7(a).a1(a,b)},
yO(a,b,c){return J.a7(a).ag(a,b,c)},
yP(a,b){return J.a7(a).d_(a,b)},
cF(a){return J.uW(a).B(a)},
cG(a){return J.d7(a).C(a)},
tZ(a,b){return J.a7(a).bp(a,b)},
hV:function hV(){},
hX:function hX(){},
fb:function fb(){},
fd:function fd(){},
cR:function cR(){},
ic:function ic(){},
cr:function cr(){},
cj:function cj(){},
e6:function e6(){},
e7:function e7(){},
A:function A(a){this.$ti=a},
hW:function hW(){},
jD:function jD(a){this.$ti=a},
dc:function dc(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dh:function dh(){},
e5:function e5(){},
fc:function fc(){},
cP:function cP(){}},A={u7:function u7(){},
e_(a,b,c){if(t.gt.b(a))return new A.fH(a,b.i("@<0>").N(c).i("fH<1,2>"))
return new A.dd(a,b.i("@<0>").N(c).i("dd<1,2>"))},
vH(a){return new A.cQ("Field '"+a+"' has been assigned during initialization.")},
jG(a){return new A.cQ("Field '"+a+"' has not been initialized.")},
zf(a){return new A.cQ("Field '"+a+"' has already been initialized.")},
co(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
k9(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
ey(a,b,c){return a},
v_(a){var s,r
for(s=$.bB.length,r=0;r<s;++r)if(a===$.bB[r])return!0
return!1},
aF(a,b,c,d){A.aG(b,"start")
if(c!=null){A.aG(c,"end")
if(b>c)A.q(A.aq(b,0,c,"start",null))}return new A.bx(a,b,c,d.i("bx<0>"))},
i5(a,b,c,d){if(t.gt.b(a))return new A.cd(a,b,c.i("@<0>").N(d).i("cd<1,2>"))
return new A.bS(a,b,c.i("@<0>").N(d).i("bS<1,2>"))},
ui(a,b,c){var s="takeCount"
A.dY(b,s,t.S)
A.aG(b,s)
if(t.gt.b(a))return new A.f_(a,b,c.i("f_<0>"))
return new A.dD(a,b,c.i("dD<0>"))},
wd(a,b,c){var s="count"
if(t.gt.b(a)){A.dY(b,s,t.S)
A.aG(b,s)
return new A.e3(a,b,c.i("e3<0>"))}A.dY(b,s,t.S)
A.aG(b,s)
return new A.cn(a,b,c.i("cn<0>"))},
a0(a,b,c){return new A.e2(a,b,c.i("e2<0>"))},
G(){return new A.dC("No element")},
z8(){return new A.dC("Too many elements")},
vC(){return new A.dC("Too few elements")},
ij(a,b,c,d,e){if(c-b<=32)A.zH(a,b,c,d,e)
else A.zG(a,b,c,d,e)},
zH(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.w(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.ak()
o=o>0}else o=!1
if(!o)break
n=p-1
r.m(a,p,r.h(a,n))
p=n}r.m(a,p,q)}},
zG(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.b.a3(a5-a4+1,6),i=a4+j,h=a5-j,g=B.b.a3(a4+a5,2),f=g-j,e=g+j,d=J.w(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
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
A.ij(a3,a4,r-2,a6,a7)
A.ij(a3,q+2,a5,a6,a7)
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
break}}A.ij(a3,r,q,a6,a7)}else A.ij(a3,r,q,a6,a7)},
dG:function dG(a){this.a=0
this.b=a},
d_:function d_(a){this.a=0
this.b=a},
cs:function cs(){},
eK:function eK(a,b){this.a=a
this.$ti=b},
dd:function dd(a,b){this.a=a
this.$ti=b},
fH:function fH(a,b){this.a=a
this.$ti=b},
fG:function fG(){},
li:function li(a,b){this.a=a
this.b=b},
cb:function cb(a,b){this.a=a
this.$ti=b},
c1:function c1(a,b){this.a=a
this.$ti=b},
jd:function jd(a,b){this.a=a
this.b=b},
jc:function jc(a){this.a=a},
cQ:function cQ(a){this.a=a},
aB:function aB(a){this.a=a},
k5:function k5(){},
J:function J(){},
Z:function Z(){},
bx:function bx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
aw:function aw(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bS:function bS(a,b,c){this.a=a
this.b=b
this.$ti=c},
cd:function cd(a,b,c){this.a=a
this.b=b
this.$ti=c},
dk:function dk(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
S:function S(a,b,c){this.a=a
this.b=b
this.$ti=c},
N:function N(a,b,c){this.a=a
this.b=b
this.$ti=c},
by:function by(a,b,c){this.a=a
this.b=b
this.$ti=c},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
f3:function f3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dD:function dD(a,b,c){this.a=a
this.b=b
this.$ti=c},
f_:function f_(a,b,c){this.a=a
this.b=b
this.$ti=c},
fC:function fC(a,b,c){this.a=a
this.b=b
this.$ti=c},
dE:function dE(a,b,c){this.a=a
this.b=b
this.$ti=c},
dF:function dF(a,b,c){var _=this
_.a=a
_.b=b
_.c=!1
_.$ti=c},
cn:function cn(a,b,c){this.a=a
this.b=b
this.$ti=c},
e3:function e3(a,b,c){this.a=a
this.b=b
this.$ti=c},
fz:function fz(a,b,c){this.a=a
this.b=b
this.$ti=c},
ce:function ce(a){this.$ti=a},
f0:function f0(a){this.$ti=a},
dg:function dg(a,b,c){this.a=a
this.b=b
this.$ti=c},
e2:function e2(a,b,c){this.a=a
this.b=b
this.$ti=c},
z:function z(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
an:function an(){},
bV:function bV(){},
eg:function eg(){},
aV:function aV(a,b){this.a=a
this.$ti=b},
hg:function hg(){},
u3(){throw A.f(A.aK("Cannot modify unmodifiable Map"))},
z_(){throw A.f(A.aK("Cannot modify constant Set"))},
y7(a){var s=A.y6(a)
if(s!=null)return s
return"minified:"+a},
Dd(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
O(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cG(a)
return s},
ft(a){var s,r=$.w_
if(r==null)r=$.w_=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
ee(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.a(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.f(A.aq(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
fu(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.f.ck(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
ie(a){var s,r,q,p
if(a instanceof A.p)return A.bd(A.ah(a),null)
s=J.d7(a)
if(s===B.ch||s===B.cj||t.cx.b(a)){r=B.aI(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.bd(A.ah(a),null)},
w6(a){var s,r,q
if(a==null||typeof a=="number"||A.eu(a))return J.cG(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.b9)return a.C(0)
if(a instanceof A.a4)return a.ff(!0)
s=$.yA()
for(r=0;r<1;++r){q=s[r].jW(a)
if(q!=null)return q}return"Instance of '"+A.ie(a)+"'"},
zv(){return Date.now()},
zx(){var s,r
if($.k_!==0)return
$.k_=1000
if(typeof window=="undefined")return
s=window
if(s==null)return
if(!!s.dartUseDateNowForTicks)return
r=s.performance
if(r==null)return
if(typeof r.now!="function")return
$.k_=1e6
$.uf=new A.jZ(r)},
vZ(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
zy(a){var s,r,q,p=A.b([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.u)(a),++r){q=a[r]
if(!A.d4(q))throw A.f(A.d6(q))
if(q<=65535)B.a.p(p,q)
else if(q<=1114111){B.a.p(p,55296+(B.b.E(q-65536,10)&1023))
B.a.p(p,56320+(q&1023))}else throw A.f(A.d6(q))}return A.vZ(p)},
w7(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.d4(q))throw A.f(A.d6(q))
if(q<0)throw A.f(A.d6(q))
if(q>65535)return A.zy(a)}return A.vZ(a)},
zz(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
c6(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.b.E(s,10)|55296)>>>0,s&1023|56320)}}throw A.f(A.aq(a,0,1114111,null,null))},
w9(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.b.af(h,1000)
g+=B.b.a3(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
bw(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
id(a){return a.c?A.bw(a).getUTCFullYear()+0:A.bw(a).getFullYear()+0},
w4(a){return a.c?A.bw(a).getUTCMonth()+1:A.bw(a).getMonth()+1},
w0(a){return a.c?A.bw(a).getUTCDate()+0:A.bw(a).getDate()+0},
w1(a){return a.c?A.bw(a).getUTCHours()+0:A.bw(a).getHours()+0},
w3(a){return a.c?A.bw(a).getUTCMinutes()+0:A.bw(a).getMinutes()+0},
w5(a){return a.c?A.bw(a).getUTCSeconds()+0:A.bw(a).getSeconds()+0},
w2(a){return a.c?A.bw(a).getUTCMilliseconds()+0:A.bw(a).getMilliseconds()+0},
zw(a){var s=a.$thrownJsError
if(s==null)return null
return A.dS(s)},
w8(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.ay(a,s)
a.$thrownJsError=s
s.stack=b.C(0)}},
C(a){throw A.f(A.d6(a))},
a(a,b){if(a==null)J.aa(a)
throw A.f(A.iU(a,b))},
iU(a,b){var s,r="index"
if(!A.d4(b))return new A.bR(!0,b,r,null)
s=A.m(J.aa(a))
if(b<0||b>=s)return A.hR(b,s,a,null,r)
return A.k2(b,r)},
CS(a,b,c){if(a>c)return A.aq(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.aq(b,a,c,"end",null)
return new A.bR(!0,b,"end",null)},
d6(a){return new A.bR(!0,a,null,null)},
aW(a){return a},
f(a){return A.ay(a,new Error())},
ay(a,b){var s
if(a==null)a=new A.cp()
b.dartException=a
s=A.DJ
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
DJ(){return J.cG(this.dartException)},
q(a,b){throw A.ay(a,b==null?new Error():b)},
l(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.q(A.AO(a,b,c),s)},
AO(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.fD("'"+s+"': Cannot "+o+" "+l+k+n)},
u(a){throw A.f(A.ad(a))},
cq(a){var s,r,q,p,o,n
a=A.v7(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.b([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.kE(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
kF(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
wg(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
u8(a,b){var s=b==null,r=s?null:b.method
return new A.hZ(a,r,s?null:b.receiver)},
az(a){var s
if(a==null)return new A.jN(a)
if(a instanceof A.f2){s=a.a
return A.d9(a,s==null?A.hh(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.d9(a,a.dartException)
return A.Ct(a)},
d9(a,b){if(t.fz.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
Ct(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.b.E(r,16)&8191)===10)switch(q){case 438:return A.d9(a,A.u8(A.O(s)+" (Error "+q+")",null))
case 445:case 5007:A.O(s)
return A.d9(a,new A.fs())}}if(a instanceof TypeError){p=$.yh()
o=$.yi()
n=$.yj()
m=$.yk()
l=$.yn()
k=$.yo()
j=$.ym()
$.yl()
i=$.yq()
h=$.yp()
g=p.b8(s)
if(g!=null)return A.d9(a,A.u8(A.am(s),g))
else{g=o.b8(s)
if(g!=null){g.method="call"
return A.d9(a,A.u8(A.am(s),g))}else if(n.b8(s)!=null||m.b8(s)!=null||l.b8(s)!=null||k.b8(s)!=null||j.b8(s)!=null||m.b8(s)!=null||i.b8(s)!=null||h.b8(s)!=null){A.am(s)
return A.d9(a,new A.fs())}}return A.d9(a,new A.ip(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.fA()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.d9(a,new A.bR(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.fA()
return a},
dS(a){var s
if(a instanceof A.f2)return a.b
if(a==null)return new A.ha(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.ha(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
hp(a){if(a==null)return J.bn(a)
if(typeof a=="object")return A.ft(a)
return J.bn(a)},
CM(a){if(typeof a=="number")return B.c.gI(a)
if(a instanceof A.iL)return A.ft(a)
if(a instanceof A.a4)return a.gI(a)
return A.hp(a)},
xE(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
CY(a,b){var s,r=a.length
for(s=0;s<r;++s)b.p(0,a[s])
return b},
Bh(a,b,c,d,e,f){t.Z.a(a)
switch(A.m(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.lm("Unsupported number of arguments for wrapped closure"))},
ez(a,b){var s=a.$identity
if(!!s)return s
s=A.CN(a,b)
a.$identity=s
return s},
CN(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.Bh)},
yY(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.ik().constructor.prototype):Object.create(new A.dZ(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.vv(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.yU(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.vv(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
yU(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.yR)}throw A.f("Error in functionType of tearoff")},
yV(a,b,c,d){var s=A.vu
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
vv(a,b,c,d){if(c)return A.yX(a,b,d)
return A.yV(b.length,d,a,b)},
yW(a,b,c,d){var s=A.vu,r=A.yS
switch(b?-1:a){case 0:throw A.f(new A.ig("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
yX(a,b,c){var s,r
if($.vs==null)$.vs=A.vr("interceptor")
if($.vt==null)$.vt=A.vr("receiver")
s=b.length
r=A.yW(s,c,a,b)
return r},
uR(a){return A.yY(a)},
yR(a,b){return A.he(v.typeUniverse,A.ah(a.a),b)},
vu(a){return a.a},
yS(a){return a.b},
vr(a){var s,r,q,p=new A.dZ("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.b8("Field name "+a+" not found.",null))},
rB(a){return v.getIsolateTag(a)},
EA(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
Df(a){var s,r,q,p,o,n=A.am($.xH.$1(a)),m=$.r0[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.rO[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.et($.xv.$2(a,n))
if(q!=null){m=$.r0[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.rO[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.t2(s)
$.r0[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.rO[n]=s
return s}if(p==="-"){o=A.t2(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.y_(a,s)
if(p==="*")throw A.f(A.wh(n))
if(v.leafTags[n]===true){o=A.t2(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.y_(a,s)},
y_(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.v3(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
t2(a){return J.v3(a,!1,null,!!a.$ibt)},
Dg(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.t2(s)
else return J.v3(s,c,null,null)},
D8(){if(!0===$.uY)return
$.uY=!0
A.D9()},
D9(){var s,r,q,p,o,n,m,l
$.r0=Object.create(null)
$.rO=Object.create(null)
A.D7()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.y2.$1(o)
if(n!=null){m=A.Dg(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
D7(){var s,r,q,p,o,n,m=B.bx()
m=A.ex(B.by,A.ex(B.bz,A.ex(B.aJ,A.ex(B.aJ,A.ex(B.bA,A.ex(B.bB,A.ex(B.bC(B.aI),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.xH=new A.rG(p)
$.xv=new A.rH(o)
$.y2=new A.rI(n)},
ex(a,b){return a(b)||b},
A8(a,b){var s,r
for(s=0;s<a.length;++s){r=a[s]
if(!(s<b.length))return A.a(b,s)
if(!J.D(r,b[s]))return!1}return!0},
CP(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
vG(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.jq("Illegal RegExp pattern ("+String(o)+")",a,null))},
DB(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.di){s=B.f.aB(a,c)
return b.b.test(s)}else return!J.tT(b,B.f.aB(a,c)).gL(0)},
uU(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
DF(a,b,c,d){var s=b.eH(a,d)
if(s==null)return a
return A.DH(a,s.b.index,s.gbP(),c)},
v7(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bm(a,b,c){var s
if(typeof b=="string")return A.DE(a,b,c)
if(b instanceof A.di){s=b.geU()
s.lastIndex=0
return a.replace(s,A.uU(c))}return A.DD(a,b,c)},
DD(a,b,c){var s,r,q,p
for(s=J.tT(b,a),s=s.gq(s),r=0,q="";s.k();){p=s.gn()
q=q+a.substring(r,p.gd6())+c
r=p.gbP()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
DE(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.v7(b),"g"),A.uU(c))},
BR(a){var s=a.h(0,0)
s.toString
return s},
xn(a){return a},
DC(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.BH()
for(s=b.cD(0,a),s=new A.eh(s.a,s.b,s.c),r=t.lu,q=0,p="";s.k();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.O(A.xn(B.f.bd(a,q,m)))+A.O(c.$1(o))
q=m+n[0].length}s=p+A.O(A.xn(B.f.aB(a,q)))
return s.charCodeAt(0)==0?s:s},
DG(a,b,c,d){return d===0?a.replace(b.b,A.uU(c)):A.DF(a,b,c,d)},
DH(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
v:function v(a,b){this.a=a
this.b=b},
fR:function fR(a,b){this.a=a
this.b=b},
fS:function fS(a,b){this.a=a
this.b=b},
d1:function d1(a,b){this.a=a
this.b=b},
dL:function dL(a,b){this.a=a
this.b=b},
cw:function cw(a,b){this.a=a
this.b=b},
em:function em(a,b){this.a=a
this.b=b},
fT:function fT(a,b){this.a=a
this.b=b},
fU:function fU(a,b){this.a=a
this.b=b},
dM:function dM(a,b){this.a=a
this.b=b},
en:function en(a,b){this.a=a
this.b=b},
bX:function bX(a,b,c){this.a=a
this.b=b
this.c=c},
fV:function fV(a,b,c){this.a=a
this.b=b
this.c=c},
dN:function dN(a,b,c){this.a=a
this.b=b
this.c=c},
eo:function eo(a,b,c){this.a=a
this.b=b
this.c=c},
fW:function fW(a,b,c){this.a=a
this.b=b
this.c=c},
cx:function cx(a,b,c){this.a=a
this.b=b
this.c=c},
dO:function dO(a,b,c){this.a=a
this.b=b
this.c=c},
dP:function dP(a,b,c){this.a=a
this.b=b
this.c=c},
ep:function ep(a,b,c){this.a=a
this.b=b
this.c=c},
fX:function fX(a,b,c){this.a=a
this.b=b
this.c=c},
eq:function eq(a,b,c){this.a=a
this.b=b
this.c=c},
fY:function fY(a,b,c){this.a=a
this.b=b
this.c=c},
er:function er(a,b,c){this.a=a
this.b=b
this.c=c},
fZ:function fZ(a){this.a=a},
h_:function h_(a){this.a=a},
h0:function h0(a){this.a=a},
h1:function h1(a){this.a=a},
h2:function h2(a){this.a=a},
h3:function h3(a){this.a=a},
h4:function h4(a){this.a=a},
h5:function h5(a){this.a=a},
h6:function h6(a){this.a=a},
e0:function e0(){},
jj:function jj(a,b,c){this.a=a
this.b=b
this.c=c},
au:function au(a,b,c){this.a=a
this.b=b
this.$ti=c},
dJ:function dJ(a,b){this.a=a
this.$ti=b},
ct:function ct(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
c4:function c4(a,b){this.a=a
this.$ti=b},
e1:function e1(){},
aM:function aM(a,b,c){this.a=a
this.b=b
this.$ti=c},
b0:function b0(a,b){this.a=a
this.$ti=b},
hU:function hU(){},
ci:function ci(a,b){this.a=a
this.$ti=b},
jZ:function jZ(a){this.a=a},
fx:function fx(){},
kE:function kE(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
fs:function fs(){},
hZ:function hZ(a,b,c){this.a=a
this.b=b
this.c=c},
ip:function ip(a){this.a=a},
jN:function jN(a){this.a=a},
f2:function f2(a,b){this.a=a
this.b=b},
ha:function ha(a){this.a=a
this.b=null},
b9:function b9(){},
hw:function hw(){},
hx:function hx(){},
im:function im(){},
ik:function ik(){},
dZ:function dZ(a,b){this.a=a
this.b=b},
ig:function ig(a){this.a=a},
bF:function bF(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jF:function jF(a){this.a=a},
jH:function jH(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
a8:function a8(a,b){this.a=a
this.$ti=b},
a1:function a1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
av:function av(a,b){this.a=a
this.$ti=b},
aA:function aA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aJ:function aJ(a,b){this.a=a
this.$ti=b},
ff:function ff(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dj:function dj(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
rG:function rG(a){this.a=a},
rH:function rH(a){this.a=a},
rI:function rI(a){this.a=a},
a4:function a4(){},
b5:function b5(){},
aP:function aP(){},
bk:function bk(){},
di:function di(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
fM:function fM(a){this.b=a},
is:function is(a,b,c){this.a=a
this.b=b
this.c=c},
eh:function eh(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
fB:function fB(a,b){this.a=a
this.c=b},
iH:function iH(a,b,c){this.a=a
this.b=b
this.c=c},
iI:function iI(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
DI(a){throw A.ay(A.vH(a),new Error())},
j(){throw A.ay(A.jG(""),new Error())},
dU(){throw A.ay(A.zf(""),new Error())},
ai(){throw A.ay(A.vH(""),new Error())},
um(){var s=new A.lj()
return s.b=s},
lj:function lj(){this.b=null},
AJ(a){return a},
bY(a,b,c){},
Q(a){var s,r,q
if(t.iy.b(a))return a
s=J.w(a)
r=A.aT(s.gl(a),null,!1,t.z)
for(q=0;q<s.gl(a);++q)B.a.m(r,q,s.h(a,q))
return r},
zl(a,b,c){A.bY(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
zm(a){return new Float32Array(a)},
zn(a,b,c){A.bY(a,b,c)
c=B.b.a3(a.byteLength-b,4)
return new Float32Array(a,b,c)},
zo(a,b,c){A.bY(a,b,c)
c=B.b.a3(a.byteLength-b,8)
return new Float64Array(a,b,c)},
i6(a){return new Uint16Array(A.Q(a))},
zp(a,b,c){A.bY(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
vK(a){return new Uint32Array(A.Q(a))},
zq(a,b,c){A.bY(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
zr(a){return new Uint8Array(a)},
fr(a){return new Uint8Array(A.Q(a))},
vL(a,b,c){A.bY(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
cy(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.iU(b,a))},
ca(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.CS(a,b,c))
if(b==null)return c
return b},
cT:function cT(){},
e8:function e8(){},
fn:function fn(){},
iO:function iO(a){this.a=a},
fh:function fh(){},
aU:function aU(){},
cU:function cU(){},
bv:function bv(){},
fi:function fi(){},
fj:function fj(){},
fk:function fk(){},
fl:function fl(){},
fm:function fm(){},
fo:function fo(){},
fp:function fp(){},
fq:function fq(){},
dl:function dl(){},
fN:function fN(){},
fO:function fO(){},
fP:function fP(){},
fQ:function fQ(){},
ug(a,b){var s=b.c
return s==null?b.c=A.hc(a,"de",[b.x]):s},
wb(a){var s=a.w
if(s===6||s===7)return A.wb(a.x)
return s===11||s===12},
zE(a){return a.as},
d8(a,b){var s,r=b.length
for(s=0;s<r;++s)if(!a[s].b(b[s]))return!1
return!0},
aX(a){return A.mx(v.typeUniverse,a,!1)},
Dc(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.d5(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
d5(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.d5(a1,s,a3,a4)
if(r===s)return a2
return A.wy(a1,r,!0)
case 7:s=a2.x
r=A.d5(a1,s,a3,a4)
if(r===s)return a2
return A.wx(a1,r,!0)
case 8:q=a2.y
p=A.ew(a1,q,a3,a4)
if(p===q)return a2
return A.hc(a1,a2.x,p)
case 9:o=a2.x
n=A.d5(a1,o,a3,a4)
m=a2.y
l=A.ew(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.uu(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.ew(a1,j,a3,a4)
if(i===j)return a2
return A.wz(a1,k,i)
case 11:h=a2.x
g=A.d5(a1,h,a3,a4)
f=a2.y
e=A.Cn(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.ww(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.ew(a1,d,a3,a4)
o=a2.x
n=A.d5(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.uv(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.hu("Attempted to substitute unexpected RTI kind "+a0))}},
ew(a,b,c,d){var s,r,q,p,o=b.length,n=A.mz(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.d5(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
Co(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.mz(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.d5(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
Cn(a,b,c,d){var s,r=b.a,q=A.ew(a,r,c,d),p=b.b,o=A.ew(a,p,c,d),n=b.c,m=A.Co(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.ix()
s.a=q
s.b=o
s.c=m
return s},
b(a,b){a[v.arrayRti]=b
return a},
qR(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.D5(s)
return a.$S()}return null},
Db(a,b){var s
if(A.wb(b))if(a instanceof A.b9){s=A.qR(a)
if(s!=null)return s}return A.ah(a)},
ah(a){if(a instanceof A.p)return A.h(a)
if(Array.isArray(a))return A.E(a)
return A.uE(J.d7(a))},
E(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
h(a){var s=a.$ti
return s!=null?s:A.uE(a)},
uE(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.Bd(a,s)},
Bd(a,b){var s=a instanceof A.b9?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.Ak(v.typeUniverse,s.name)
b.$ccache=r
return r},
D5(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.mx(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
D4(a){return A.cC(A.h(a))},
uX(a){var s=A.qR(a)
return A.cC(s==null?A.ah(a):s)},
uN(a){var s
if(a instanceof A.a4)return A.CW(a.$r,a.cw())
s=a instanceof A.b9?A.qR(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.yK(a).a
if(Array.isArray(a))return A.E(a)
return A.ah(a)},
cC(a){var s=a.r
return s==null?a.r=new A.iL(a):s},
CW(a,b){var s,r,q=b,p=q.length
if(p===0)return t.dN
if(0>=p)return A.a(q,0)
s=A.he(v.typeUniverse,A.uN(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.wB(v.typeUniverse,s,A.uN(q[r]))}return A.he(v.typeUniverse,s,a)},
c0(a){return A.cC(A.mx(v.typeUniverse,a,!1))},
Bc(a){var s=this
s.b=A.Ch(s)
return s.b(a)},
Ch(a){var s,r,q,p,o
if(a===t.K)return A.Bu
if(A.dT(a))return A.BA
s=a.w
if(s===6)return A.B4
if(s===1)return A.x1
if(s===7)return A.Bn
r=A.Cf(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dT)){a.f="$i"+q
if(q==="i")return A.Bs
if(a===t.bp)return A.Bq
return A.Bz}}else if(s===10){p=A.CP(a.x,a.y)
o=p==null?A.x1:p
return o==null?A.hh(o):o}return A.B2},
Cf(a){if(a.w===8){if(a===t.S)return A.d4
if(a===t.i||a===t.q)return A.Bt
if(a===t.N)return A.By
if(a===t.y)return A.eu}return null},
Bb(a){var s=this,r=A.B1
if(A.dT(s))r=A.Au
else if(s===t.K)r=A.hh
else if(A.eB(s)){r=A.B3
if(s===t.I)r=A.ux
else if(s===t.jv)r=A.et
else if(s===t.o9)r=A.wH
else if(s===t.n)r=A.iP
else if(s===t.jX)r=A.wI
else if(s===t.mU)r=A.At}else if(s===t.S)r=A.m
else if(s===t.N)r=A.am
else if(s===t.y)r=A.bb
else if(s===t.q)r=A.aj
else if(s===t.i)r=A.a5
else if(s===t.bp)r=A.d3
s.a=r
return s.a(a)},
B2(a){var s=this
if(a==null)return A.eB(s)
return A.xM(v.typeUniverse,A.Db(a,s),s)},
B4(a){if(a==null)return!0
return this.x.b(a)},
Bz(a){var s,r=this
if(a==null)return A.eB(r)
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.d7(a)[s]},
Bs(a){var s,r=this
if(a==null)return A.eB(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.d7(a)[s]},
Bq(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.p)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
x_(a){if(typeof a=="object"){if(a instanceof A.p)return t.bp.b(a)
return!0}if(typeof a=="function")return!0
return!1},
B1(a){var s=this
if(a==null){if(A.eB(s))return a}else if(s.b(a))return a
throw A.ay(A.wR(a,s),new Error())},
B3(a){var s=this
if(a==null||s.b(a))return a
throw A.ay(A.wR(a,s),new Error())},
wR(a,b){return new A.es("TypeError: "+A.wk(a,A.bd(b,null)))},
uQ(a,b,c,d){if(A.xM(v.typeUniverse,a,b))return a
throw A.ay(A.Ac("The type argument '"+A.bd(a,null)+"' is not a subtype of the type variable bound '"+A.bd(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
wk(a,b){return A.jn(a)+": type '"+A.bd(A.uN(a),null)+"' is not a subtype of type '"+b+"'"},
Ac(a){return new A.es("TypeError: "+a)},
bM(a,b){return new A.es("TypeError: "+A.wk(a,b))},
Bn(a){var s=this
return s.x.b(a)||A.ug(v.typeUniverse,s).b(a)},
Bu(a){return a!=null},
hh(a){if(a!=null)return a
throw A.ay(A.bM(a,"Object"),new Error())},
BA(a){return!0},
Au(a){return a},
x1(a){return!1},
eu(a){return!0===a||!1===a},
bb(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ay(A.bM(a,"bool"),new Error())},
wH(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ay(A.bM(a,"bool?"),new Error())},
a5(a){if(typeof a=="number")return a
throw A.ay(A.bM(a,"double"),new Error())},
wI(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ay(A.bM(a,"double?"),new Error())},
d4(a){return typeof a=="number"&&Math.floor(a)===a},
m(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ay(A.bM(a,"int"),new Error())},
ux(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ay(A.bM(a,"int?"),new Error())},
Bt(a){return typeof a=="number"},
aj(a){if(typeof a=="number")return a
throw A.ay(A.bM(a,"num"),new Error())},
iP(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ay(A.bM(a,"num?"),new Error())},
By(a){return typeof a=="string"},
am(a){if(typeof a=="string")return a
throw A.ay(A.bM(a,"String"),new Error())},
et(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ay(A.bM(a,"String?"),new Error())},
d3(a){if(A.x_(a))return a
throw A.ay(A.bM(a,"JSObject"),new Error())},
At(a){if(a==null)return a
if(A.x_(a))return a
throw A.ay(A.bM(a,"JSObject?"),new Error())},
xk(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.bd(a[q],b)
return s},
C2(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.xk(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.bd(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
wU(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.bd(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.bd(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.bd(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.bd(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.bd(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
bd(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.bd(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.bd(a.x,b)+">"
if(l===8){p=A.Cs(a.x)
o=a.y
return o.length>0?p+("<"+A.xk(o,b)+">"):p}if(l===10)return A.C2(a,b)
if(l===11)return A.wU(a,b,null)
if(l===12)return A.wU(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
Cs(a){var s=A.y6(a)
if(s!=null)return s
return"minified:"+a},
Al(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
Ak(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.mx(a,b,!1)
else if(typeof m=="number"){s=m
r=A.hd(a,5,"#")
q=A.mz(s)
for(p=0;p<s;++p)q[p]=r
o=A.hc(a,b,q)
n[b]=o
return o}else return m},
Aj(a,b){return A.wC(a.tR,b)},
Ai(a,b){return A.wC(a.eT,b)},
mx(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.wA(a,null,b,!1)
r.set(b,s)
return s},
he(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.wA(a,b,c,!0)
q.set(c,r)
return r},
wB(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.uu(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
wA(a,b,c,d){return A.A3(A.zY(a,b,c,d))},
d2(a,b){b.a=A.Bb
b.b=A.Bc
return b},
hd(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bU(null,null)
s.w=b
s.as=c
r=A.d2(a,s)
a.eC.set(c,r)
return r},
wy(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.Ag(a,b,r,c)
a.eC.set(r,s)
return s},
Ag(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dT(b))if(!(b===t.P||b===t.U))if(s!==6)r=s===7&&A.eB(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bU(null,null)
q.w=6
q.x=b
q.as=c
return A.d2(a,q)},
wx(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.Ae(a,b,r,c)
a.eC.set(r,s)
return s},
Ae(a,b,c,d){var s,r
if(d){s=b.w
if(A.dT(b)||b===t.K)return b
else if(s===1)return A.hc(a,"de",[b])
else if(b===t.P||b===t.U)return t.gK}r=new A.bU(null,null)
r.w=7
r.x=b
r.as=c
return A.d2(a,r)},
Ah(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bU(null,null)
s.w=13
s.x=b
s.as=q
r=A.d2(a,s)
a.eC.set(q,r)
return r},
hb(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
Ad(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
hc(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.hb(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bU(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.d2(a,r)
a.eC.set(p,q)
return q},
uu(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.hb(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bU(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.d2(a,o)
a.eC.set(q,n)
return n},
wz(a,b,c){var s,r,q="+"+(b+"("+A.hb(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bU(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.d2(a,s)
a.eC.set(q,r)
return r},
ww(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.hb(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.hb(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.Ad(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bU(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.d2(a,p)
a.eC.set(r,o)
return o},
uv(a,b,c,d){var s,r=b.as+("<"+A.hb(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.Af(a,b,c,r,d)
a.eC.set(r,s)
return s},
Af(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.mz(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.d5(a,b,r,0)
m=A.ew(a,c,r,0)
return A.uv(a,n,m,c!==m)}}l=new A.bU(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.d2(a,l)},
zY(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
A3(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.A_(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.wo(a,r,l,k,!1)
else if(q===46)r=A.wo(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dK(a.u,a.e,k.pop()))
break
case 94:k.push(A.Ah(a.u,k.pop()))
break
case 35:k.push(A.hd(a.u,5,"#"))
break
case 64:k.push(A.hd(a.u,2,"@"))
break
case 126:k.push(A.hd(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.A1(a,k)
break
case 38:A.A0(a,k)
break
case 63:p=a.u
k.push(A.wy(p,A.dK(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.wx(p,A.dK(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.zZ(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.wp(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.A4(a.u,a.e,o)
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
return A.dK(a.u,a.e,m)},
A_(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
wo(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.Al(s,o.x)[p]
if(n==null)A.q('No "'+p+'" in "'+A.zE(o)+'"')
d.push(A.he(s,o,n))}else d.push(p)
return m},
A1(a,b){var s,r=a.u,q=A.wn(a,b),p=b.pop()
if(typeof p=="string")b.push(A.hc(r,p,q))
else{s=A.dK(r,a.e,p)
switch(s.w){case 11:b.push(A.uv(r,s,q,a.n))
break
default:b.push(A.uu(r,s,q))
break}}},
zZ(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.wn(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dK(p,a.e,o)
q=new A.ix()
q.a=s
q.b=n
q.c=m
b.push(A.ww(p,r,q))
return
case-4:b.push(A.wz(p,b.pop(),s))
return
default:throw A.f(A.hu("Unexpected state under `()`: "+A.O(o)))}},
A0(a,b){var s=b.pop()
if(0===s){b.push(A.hd(a.u,1,"0&"))
return}if(1===s){b.push(A.hd(a.u,4,"1&"))
return}throw A.f(A.hu("Unexpected extended operation "+A.O(s)))},
wn(a,b){var s=b.splice(a.p)
A.wp(a.u,a.e,s)
a.p=b.pop()
return s},
dK(a,b,c){if(typeof c=="string")return A.hc(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.A2(a,b,c)}else return c},
wp(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dK(a,b,c[s])},
A4(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dK(a,b,c[s])},
A2(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.hu("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.hu("Bad index "+c+" for "+b.C(0)))},
xM(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.aH(a,b,null,c,null)
r.set(c,s)}return s},
aH(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dT(d))return!0
s=b.w
if(s===4)return!0
if(A.dT(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.aH(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.U){if(q===7)return A.aH(a,b,c,d.x,e)
return d===p||d===t.U||q===6}if(d===t.K){if(s===7)return A.aH(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.aH(a,b.x,c,d,e))return!1
return A.aH(a,A.ug(a,b),c,d,e)}if(s===6)return A.aH(a,p,c,d,e)&&A.aH(a,b.x,c,d,e)
if(q===7){if(A.aH(a,b,c,d.x,e))return!0
return A.aH(a,b,c,A.ug(a,d),e)}if(q===6)return A.aH(a,b,c,p,e)||A.aH(a,b,c,d.x,e)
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
if(!A.aH(a,j,c,i,e)||!A.aH(a,i,e,j,c))return!1}return A.wZ(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.wZ(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.Bp(a,b,c,d,e)}if(o&&q===10)return A.Bw(a,b,c,d,e)
return!1},
wZ(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
Bp(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.he(a,b,r[o])
return A.wG(a,p,null,c,d.y,e)}return A.wG(a,b.y,null,c,d.y,e)},
wG(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.aH(a,b[s],d,e[s],f))return!1
return!0},
Bw(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.aH(a,r[s],c,q[s],e))return!1
return!0},
eB(a){var s=a.w,r=!0
if(!(a===t.P||a===t.U))if(!A.dT(a))if(s!==6)r=s===7&&A.eB(a.x)
return r},
dT(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
wC(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
mz(a){return a>0?new Array(a):v.typeUniverse.sEA},
bU:function bU(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ix:function ix(){this.c=this.b=this.a=null},
iL:function iL(a){this.a=a},
iw:function iw(){},
es:function es(a){this.a=a},
zP(){var s,r,q
if(self.scheduleImmediate!=null)return A.CF()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.ez(new A.lf(s),1)).observe(r,{childList:true})
return new A.le(s,r,q)}else if(self.setImmediate!=null)return A.CG()
return A.CH()},
zQ(a){self.scheduleImmediate(A.ez(new A.lg(t.O.a(a)),0))},
zR(a){self.setImmediate(A.ez(new A.lh(t.O.a(a)),0))},
zS(a){A.wf(B.bH,t.O.a(a))},
wf(a,b){var s=B.b.a3(a.a,1000)
return A.Ab(s<0?0:s,b)},
Ab(a,b){var s=new A.mv()
s.hs(a,b)
return s},
BO(a){return new A.it(new A.aL($.as,a.i("aL<0>")),a.i("it<0>"))},
Ay(a,b){a.$2(0,null)
b.b=!0
return b.a},
Av(a,b){A.Az(a,b)},
Ax(a,b){b.dW(a)},
Aw(a,b){b.dX(A.az(a),A.dS(a))},
Az(a,b){var s,r,q=new A.na(b),p=new A.nb(b)
if(a instanceof A.aL)a.fe(q,p,t.z)
else{s=t.z
if(a instanceof A.aL)a.h2(q,p,s)
else{r=new A.aL($.as,t.j_)
r.a=8
r.c=a
r.fe(q,p,s)}}},
CA(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.as
return r.f1(r,t.l_.a(new A.qD(s)),t.o,t.S,t.z)},
wv(a,b,c){return 0},
jb(a){var s
if(t.fz.b(a)){s=a.gc0()
if(s!=null)return s}return B.ad},
Be(a,b){var s=$.as
if(s===B.H)return null
s.hX(s,a,b)
return null},
Bf(a,b){if($.as!==B.H)A.Be(a,b)
if(b==null)if(t.fz.b(a)){b=a.gc0()
if(b==null){A.w8(a,B.ad)
b=B.ad}}else b=B.ad
else if(t.fz.b(a))A.w8(a,b)
return new A.bD(a,b)},
un(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.j_;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.zI()
b.dh(new A.bD(new A.bR(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.eZ(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.cB()
b.ct(n.a)
A.ej(b,p)
return}b.a^=2
o=b.b
o.c9(o,new A.lq(n,b))},
ej(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.D,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.dw(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.ej(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.as
if(h!==i)$.as=i
else h=null
d=d.c
if((d&15)===8)new A.lu(q,e,n).$0()
else if(o){if((d&1)!==0)new A.lt(q,j).$0()}else if((d&2)!==0)new A.ls(e,q).$0()
if(h!=null)$.as=h
d=q.c
if(d instanceof A.aL){p=q.a.$ti
p=p.i("de<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.cC(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.un(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.cC(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
C4(a,b){var s=t.ng
if(s.b(a))return b.f1(b,s.a(a),t.z,t.K,t.l)
s=t.mq
if(s.b(a))return b.f3(b,s.a(a),t.z,t.K)
throw A.f(A.db(a,"onError",u.c))},
BS(){var s,r
for(s=$.ev;s!=null;s=$.ev){$.hk=null
r=s.b
$.ev=r
if(r==null)$.hj=null
s.a.$0()}},
Ck(){$.uF=!0
try{A.BS()}finally{$.hk=null
$.uF=!1
if($.ev!=null)$.v8().$1(A.xw())}},
xm(a){var s=new A.iu(a),r=$.hj
if(r==null){$.ev=$.hj=s
if(!$.uF)$.v8().$1(A.xw())}else $.hj=r.b=s},
Cc(a){var s,r,q,p=$.ev
if(p==null){A.xm(a)
$.hk=$.hj
return}s=new A.iu(a)
r=$.hk
if(r==null){s.b=p
$.ev=$.hk=s}else{q=r.b
s.b=q
$.hk=r.b=s
if(q==null)$.hj=s}},
E0(a,b){A.ey(a,"stream",t.K)
return new A.iG(b.i("iG<0>"))},
zL(a,b){var s=$.as
if(s===B.H)return s.eD(s,a,t.O.a(b))
return s.eD(s,a,t.O.a(s.iT(b)))},
C8(a,b){A.Cc(new A.pJ(a,b))},
C9(a,b){if(B.H!==a)b=a.fz(b,t.o)
A.xm(b)},
lf:function lf(a){this.a=a},
le:function le(a,b,c){this.a=a
this.b=b
this.c=c},
lg:function lg(a){this.a=a},
lh:function lh(a){this.a=a},
mv:function mv(){this.b=null},
mw:function mw(a,b){this.a=a
this.b=b},
it:function it(a,b){this.a=a
this.b=!1
this.$ti=b},
na:function na(a){this.a=a},
nb:function nb(a){this.a=a},
qD:function qD(a){this.a=a},
bA:function bA(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bL:function bL(a,b){this.a=a
this.$ti=b},
bD:function bD(a,b){this.a=a
this.b=b},
iv:function iv(){},
fF:function fF(a,b){this.a=a
this.$ti=b},
dH:function dH(a,b,c,d,e){var _=this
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
ln:function ln(a,b){this.a=a
this.b=b},
lr:function lr(a,b){this.a=a
this.b=b},
lq:function lq(a,b){this.a=a
this.b=b},
lp:function lp(a,b){this.a=a
this.b=b},
lo:function lo(a,b){this.a=a
this.b=b},
lu:function lu(a,b,c){this.a=a
this.b=b
this.c=c},
lv:function lv(a,b){this.a=a
this.b=b},
lw:function lw(a){this.a=a},
lt:function lt(a,b){this.a=a
this.b=b},
ls:function ls(a,b){this.a=a
this.b=b},
iu:function iu(a){this.a=a
this.b=null},
iG:function iG(a){this.$ti=a},
kZ:function kZ(){},
l0:function l0(a,b,c){this.a=a
this.b=b
this.c=c},
l_:function l_(a,b){this.a=a
this.b=b},
pJ:function pJ(a,b){this.a=a
this.b=b},
uo(a,b){var s=a[b]
return s===a?null:s},
uq(a,b,c){if(c==null)a[b]=a
else a[b]=c},
up(){var s=Object.create(null)
A.uq(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
cS(a,b){return new A.bF(a.i("@<0>").N(b).i("bF<1,2>"))},
ae(a,b,c){return b.i("@<0>").N(c).i("u9<1,2>").a(A.xE(a,new A.bF(b.i("@<0>").N(c).i("bF<1,2>"))))},
x(a,b){return new A.bF(a.i("@<0>").N(b).i("bF<1,2>"))},
ua(a){return new A.bK(a.i("bK<0>"))},
Y(a){return new A.bK(a.i("bK<0>"))},
i4(a,b){return b.i("vI<0>").a(A.CY(a,new A.bK(b.i("bK<0>"))))},
us(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aN(a,b,c){var s=new A.cu(a,b,c.i("cu<0>"))
s.c=a.e
return s},
u5(a,b){var s=J.r(a.a)
if(new A.by(s,a.b,a.$ti.i("by<1>")).k())return s.gn()
return null},
jA(a,b){if(a.length===0)return null
return B.a.gH(a)},
z9(a,b,c){var s
A.aG(b,"index")
s=a.length
if(b>=s)return null
if(!(b>=0))return A.a(a,b)
return a[b]},
bu(a,b,c){var s=A.cS(b,c)
s.A(0,a)
return s},
fg(a,b){var s,r,q=A.ua(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.u)(a),++r)q.p(0,b.a(a[r]))
return q},
aS(a,b){var s=A.ua(b)
s.A(0,a)
return s},
zh(a,b){var s=t.bP
return J.vl(s.a(a),s.a(b))},
ub(a){var s,r
if(A.v_(a))return"{...}"
s=new A.bg("")
try{r={}
B.a.p($.bB,a)
s.a+="{"
r.a=!0
a.a4(0,new A.jK(r,s))
s.a+="}"}finally{if(0>=$.bB.length)return A.a($.bB,-1)
$.bB.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
zk(a,b,c){var s,r,q,p,o,n=b.a,m=new A.a1(n,n.r,n.e,b.$ti.i("a1<1>"))
n=A.E(c)
s=new J.dc(c,c.length,n.i("dc<1>"))
r=m.k()
q=s.k()
n=n.c
for(;;){if(!(r&&q))break
p=m.d
o=s.d
a.m(0,p,o==null?n.a(o):o)
r=m.k()
q=s.k()}if(r||q)throw A.f(A.b8("Iterables do not have same length.",null))},
ek:function ek(){},
lE:function lE(a){this.a=a},
lD:function lD(a){this.a=a},
el:function el(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
dI:function dI(a,b){this.a=a
this.$ti=b},
fJ:function fJ(a,b,c){var _=this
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
iy:function iy(a){this.a=a
this.c=this.b=null},
cu:function cu(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
I:function I(){},
U:function U(){},
jI:function jI(a){this.a=a},
jJ:function jJ(a){this.a=a},
jK:function jK(a,b){this.a=a
this.b=b},
fK:function fK(a,b){this.a=a
this.$ti=b},
fL:function fL(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
cm:function cm(){},
h8:function h8(){},
iN:function iN(){},
iM:function iM(){},
hv:function hv(){},
eL:function eL(){},
aC:function aC(){},
hC:function hC(){},
js:function js(){},
hI:function hI(){},
i_:function i_(){},
i1:function i1(){},
i0:function i0(a){this.a=a},
ir:function ir(){},
my:function my(a){this.b=0
this.c=a},
bC(a,b){var s=A.ee(a,b)
if(s!=null)return s
throw A.f(A.jq(a,null,null))},
CT(a){var s=A.fu(a)
if(s!=null)return s
throw A.f(A.jq("Invalid double",a,null))},
z4(a,b){a=A.ay(a,new Error())
if(a==null)a=A.hh(a)
a.stack=b.C(0)
throw a},
aT(a,b,c,d){var s,r=c?J.jC(a,d):J.vD(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
zi(a,b,c){var s,r,q=A.b([],c.i("A<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.u)(a),++r)B.a.p(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
zj(a,b,c){var s
if(b)s=A.t(a,c)
else{s=A.t(a,c)
s.$flags=1
s=s}return s},
t(a,b){var s,r
if(Array.isArray(a))return A.b(a.slice(0),b.i("A<0>"))
s=A.b([],b.i("A<0>"))
for(r=J.r(a);r.k();)B.a.p(s,r.gn())
return s},
bI(a,b,c){var s,r,q,p,o
A.aG(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.f(A.aq(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.w7(b>0||c<o?p.slice(b,c):p)}if(t.hp.b(a))return A.zK(a,b,c)
if(r)a=J.yP(a,c)
if(b>0)a=J.dW(a,b)
s=A.t(a,t.S)
return A.w7(s)},
zK(a,b,c){var s=a.length
if(b>=s)return""
return A.zz(a,b,c==null||c>s?s:c)},
af(a,b,c,d){return new A.di(a,A.vG(a,!1,b,d,c,""))},
zD(a){return A.v7(A.am(a))},
uh(a,b,c){var s=J.r(b)
if(!s.k())return a
if(c.length===0){do a+=A.O(s.gn())
while(s.k())}else{a+=A.O(s.gn())
while(s.k())a=a+c+A.O(s.gn())}return a},
zI(){return A.dS(new Error())},
vx(a,b){var s="microsecond"
if(b>999)throw A.f(A.aq(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.f(A.aq(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.f(A.db(b,s,"Time including microseconds is outside valid range"))
return a},
z0(a,b,c,d,e,f){var s=A.w9(a,b,c,d,e,f,0,0,!1)
return new A.bp(s==null?new A.hB(a,b,c,d,e,f,0,0).$0():s,0,!1)},
z1(a,b,c,d,e,f){var s=A.w9(a,b,c,d,e,f,0,0,!0)
return new A.bp(s==null?new A.hB(a,b,c,d,e,f,0,0).$0():s,0,!0)},
vw(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
z2(a){var s=Math.abs(a),r=a<0?"-":"+"
if(s>=1e5)return r+s
return r+"0"+s},
jk(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
cc(a){if(a>=10)return""+a
return"0"+a},
jn(a){if(typeof a=="number"||A.eu(a)||a==null)return J.cG(a)
if(typeof a=="string")return JSON.stringify(a)
return A.w6(a)},
z5(a,b){A.ey(a,"error",t.K)
A.ey(b,"stackTrace",t.l)
A.z4(a,b)},
hu(a){return new A.ht(a)},
b8(a,b){return new A.bR(!1,null,b,a)},
db(a,b,c){return new A.bR(!0,a,b,c)},
dY(a,b,c){return a},
zB(a){var s=null
return new A.cl(s,s,!1,s,s,a)},
k2(a,b){return new A.cl(null,null,!0,a,b,"Value not in range")},
aq(a,b,c,d,e){return new A.cl(b,c,!0,a,d,"Invalid value")},
wa(a,b,c,d){if(a<b||a>c)throw A.f(A.aq(a,b,c,d,null))
return a},
bf(a,b,c){if(0>a||a>c)throw A.f(A.aq(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.aq(b,a,c,"end",null))
return b}return c},
aG(a,b){if(a<0)throw A.f(A.aq(a,0,null,b,null))
return a},
hR(a,b,c,d,e){return new A.hQ(b,!0,a,e,"Index out of range")},
aK(a){return new A.fD(a)},
wh(a){return new A.io(a)},
M(a){return new A.dC(a)},
ad(a){return new A.hz(a)},
jq(a,b,c){return new A.cf(a,b,c)},
cO(a,b){if(a<=0)return new A.ce(b.i("ce<0>"))
if(!b.i("0(c)").b(A.xy()))throw A.f(A.b8("Generator must be supplied or element type must allow integers","generator"))
return new A.fI(a,A.xy(),b.i("fI<0>"))},
za(a,b,c){var s,r
if(A.v_(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.b([],t.s)
B.a.p($.bB,a)
try{A.BC(a,s)}finally{if(0>=$.bB.length)return A.a($.bB,-1)
$.bB.pop()}r=A.uh(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
u6(a,b,c){var s,r
if(A.v_(a))return b+"..."+c
s=new A.bg(b)
B.a.p($.bB,a)
try{r=s
r.a=A.uh(r.a,a,", ")}finally{if(0>=$.bB.length)return A.a($.bB,-1)
$.bB.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
zT(a){return A.m(a)},
BC(a,b){var s,r,q,p,o,n,m,l=a.gq(a),k=0,j=0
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
vJ(a,b,c,d,e){return new A.c1(a,b.i("@<0>").N(c).N(d).N(e).i("c1<1,2,3,4>"))},
i7(a,b,c,d){var s
if(B.B===c){s=J.bn(a)
b=J.bn(b)
return A.k9(A.co(A.co($.j2(),s),b))}if(B.B===d){s=J.bn(a)
b=J.bn(b)
c=J.bn(c)
return A.k9(A.co(A.co(A.co($.j2(),s),b),c))}s=J.bn(a)
b=J.bn(b)
c=J.bn(c)
d=J.bn(d)
d=A.k9(A.co(A.co(A.co(A.co($.j2(),s),b),c),d))
return d},
K(a){var s,r,q=$.j2()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.u)(a),++r)q=A.co(q,J.bn(a[r]))
return A.k9(q)},
wL(a,b){return 65536+((a&1023)<<10)+(b&1023)},
hB:function hB(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
bp:function bp(a,b,c){this.a=a
this.b=b
this.c=c},
cJ:function cJ(a){this.a=a},
ll:function ll(){},
al:function al(){},
ht:function ht(a){this.a=a},
cp:function cp(){},
bR:function bR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cl:function cl(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
hQ:function hQ(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
fD:function fD(a){this.a=a},
io:function io(a){this.a=a},
dC:function dC(a){this.a=a},
hz:function hz(a){this.a=a},
i8:function i8(){},
fA:function fA(){},
lm:function lm(a){this.a=a},
cf:function cf(a,b,c){this.a=a
this.b=b
this.c=c},
e:function e(){},
fI:function fI(a,b,c){this.a=a
this.b=b
this.$ti=c},
a6:function a6(a,b,c){this.a=a
this.b=b
this.$ti=c},
aD:function aD(){},
p:function p(){},
iJ:function iJ(){},
il:function il(){this.b=this.a=0},
cY:function cY(a){this.a=a},
fw:function fw(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
bg:function bg(a){this.a=a},
jM:function jM(a){this.a=a},
AC(a,b,c){t.Z.a(a)
if(A.m(c)>=1)return a.$1(b)
return a.$0()},
AD(a,b,c,d,e){t.Z.a(a)
A.m(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
AE(a,b,c,d,e,f){t.Z.a(a)
A.m(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
xb(a){return a==null||A.eu(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.p.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.mC.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
v0(a){if(A.xb(a))return a
return new A.rZ(new A.el(t.mp)).$1(a)},
y1(a,b){var s=new A.aL($.as,b.i("aL<0>")),r=new A.fF(s,b.i("fF<0>"))
a.then(A.ez(new A.td(r,b),1),A.ez(new A.te(r),1))
return s},
xa(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
xA(a){if(A.xa(a))return a
return new A.r_(new A.el(t.mp)).$1(a)},
rZ:function rZ(a){this.a=a},
td:function td(a,b){this.a=a
this.b=b},
te:function te(a){this.a=a},
r_:function r_(a){this.a=a},
xT(a,b,c){A.uQ(c,t.q,"T","min")
return Math.min(c.a(a),c.a(b))},
xS(a,b,c){A.uQ(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
lH:function lH(a){this.a=a},
yT(a,b,c){return J.vg(a,b,c)},
a2(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bf(b,c,B.b.dd(a.byteLength,s))
return J.bQ(B.e.gK(a),a.byteOffset+b*s,(c-b)*s)},
zM(a,b,c){return J.tU(a,b,c)},
hD:function hD(){},
u4(a,b){var s=new A.jt()
s.hl(a,b)
return s},
jt:function jt(){this.a=$
this.b=0
this.c=2147483647},
kW:function kW(){},
DP(a){return B.eL},
mQ:function mQ(a){this.a=a},
mR:function mR(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
kY:function kY(){},
mS:function mS(a){this.a=a},
z3(a,b,c,d,e,f){var s=A.ur(),r=A.ur(),q=A.ur(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.jl(a,e,s,r,q,p,o,n)
s.ia(d,b,c,f)
s.hS(B.a9)
return s},
vy(a,b,c,d){var s,r=b*2,q=a.length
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
ur(){return new A.lG()},
zV(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.zW(n,m)
a.$flags&2&&A.l(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
zW(a,b){var s,r=0
do{s=A.bl(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.bl(r,1)},
wl(a){var s,r
if(a<256){s=$.v9()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.v9()
r=256+A.bl(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
ut(a,b,c,d,e){return new A.mu(a,b,c,d,e)},
bl(a,b){if(a>=0)return B.b.c_(a,b)
else return B.b.c_(a,b)+B.b.bG(2,(~b>>>0)+65536&65535)},
ei:function ei(a,b){this.a=a
this.b=b},
jl:function jl(a,b,c,d,e,f,g,h){var _=this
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
_.aO=_.aN=_.ce=_.cM=_.bQ=_.b5=_.cL=_.y2=_.y1=_.xr=$},
bJ:function bJ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lG:function lG(){this.c=this.b=this.a=$},
mu:function mu(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jv:function jv(a,b,c){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=!1
_.r=null
_.y=_.x=_.w=0},
kV:function kV(){},
kX:function kX(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
CR(a,b,c){var s,r,q,p="The decoded data is larger than the "
if(b<0)throw A.f(A.db(b,"maxOutputSize","is negative"))
s=new A.i3(a,b,a.a)
r=null
try{r=c.$1(s)}catch(q){if(s.e)throw A.f(A.u0(p+b+" bytes allowed"))
throw q}if(s.e)throw A.f(A.u0(p+b+" bytes allowed"))
return r},
i3:function i3(a,b,c){var _=this
_.b=a
_.c=b
_.d=0
_.e=!1
_.a=c},
ja(a){return new A.dX(a,null,null)},
u0(a){return new A.eH(a,null,null)},
dX:function dX(a,b,c){this.a=a
this.b=b
this.c=c},
hs:function hs(){},
eH:function eH(a,b,c){this.a=a
this.b=b
this.c=c},
eJ:function eJ(a,b){this.a=a
this.b=b},
D6(a,b,c,d){var s,r,q,p=!1,o=new A.lk($.uw)
$.uw=o
try{if(d.$0())return!0
if(p){r=A.ja("Invalid "+a+" data")
throw A.f(r)}return!1}catch(q){s=A.az(q)
r=s
if(!(r instanceof A.dX||r instanceof A.hs||r instanceof A.cf||t.b0.b(r)||t.do.b(r)))throw q
r=!0
r=s instanceof A.eH
if(r)throw q
if(s instanceof A.hs)return!1
if(s instanceof A.dX){if(p)throw q
return!1}if(p){r=A.ja("Invalid "+a+" data: "+A.O(s))
throw A.f(r)}return!1}finally{$.uw=o.a}},
lk:function lk(a){this.a=a},
jw(a,b,c,d){var s,r,q,p,o=new A.hS(b)
if(d==null)d=0
A.aG(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.p.b(a)?a:new Uint8Array(A.Q(a))
p=J.bQ(B.e.gK(q),q.byteOffset+d,c)
o.b=p
o.d=p.length
return o},
hS:function hS(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
hT:function hT(){},
jS(a,b){var s=b==null?32768:b
return new A.cW(new Uint8Array(s),a)},
cW:function cW(a,b){this.b=0
this.c=a
this.a=b},
dm:function dm(){},
B7(a){var s,r,q,p,o="0123456789abcdef",n=a.length,m=n*2,l=new Uint8Array(m)
for(s=0,r=0;s<n;++s){q=a[s]
p=r+1
if(!(r<m))return A.a(l,r)
l[r]=o.charCodeAt(q>>>4&15)
r=p+1
if(!(p<m))return A.a(l,p)
l[p]=o.charCodeAt(q&15)}return A.bI(l,0,null)},
bq:function bq(a){this.a=a},
eZ:function eZ(){this.a=null},
df:function df(){},
hH:function hH(){},
iA:function iA(){},
iC:function iC(){},
iB:function iB(a,b,c,d,e,f,g,h){var _=this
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
iD:function iD(){},
iE:function iE(){},
iF:function iF(){},
ih:function ih(a,b,c,d,e,f,g,h,i){var _=this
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
ii:function ii(a,b,c,d,e,f,g,h,i){var _=this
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
eM:function eM(a){this.a=a},
eN:function eN(a){this.a=a},
eO:function eO(a){this.a=a},
eP:function eP(a){this.a=a},
eQ:function eQ(a){this.a=a},
eR:function eR(a){this.a=a},
eS:function eS(a,b){this.a=a
this.b=b},
eT:function eT(a){this.a=a},
eU:function eU(a,b){this.a=a
this.b=b},
eV:function eV(a){this.a=a},
eW:function eW(a,b){this.a=a
this.b=b},
eX:function eX(a){this.a=a},
eY:function eY(a){this.a=a},
hA:function hA(a){this.a=a},
eA(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cU.h(0,c)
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
b_:function b_(a,b){this.a=a
this.b=b},
hE:function hE(a){this.b=null
this.a=a},
o(a,b,c){return new A.hF(a,b)},
hF:function hF(a,b){this.a=a
this.b=b},
ch:function ch(a){this.a=a},
cL:function cL(a,b){this.a=a
this.b=b},
vA(a){var s=new Uint32Array(1)
s[0]=a
return new A.cM(s)},
cN:function cN(a,b){this.a=a
this.b=b},
e4:function e4(){},
cM:function cM(a){this.a=a},
jm:function jm(){},
ze(a,b){return a>0?a:a+B.b.a5(1,b)-1},
hY:function hY(a,b){this.a=a
this.b=b},
jE:function jE(a,b,c,d,e,f,g){var _=this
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
lF:function lF(a,b){this.a=a
this.b=b},
jr:function jr(a,b){this.a=a
this.b=b},
f5:function f5(){var _=this
_.e=_.c=_.a=null
_.x=$},
b1:function b1(){},
hJ:function hJ(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hK:function hK(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hL:function hL(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hM:function hM(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hN:function hN(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
hO:function hO(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
f6:function f6(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
f7:function f7(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
f8:function f8(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
hP:function hP(a,b,c,d){var _=this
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
vN(a){return new A.dq(-1,0,-a.c,a)},
dq:function dq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vO(a){return new A.dr(-1,0,-a.c,a)},
dr:function dr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vP(a){return new A.ds(-1,0,-a.c,a)},
ds:function ds(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vQ(a){return new A.dt(-1,0,-a.c,a)},
dt:function dt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vR(a){return new A.du(-1,0,-a.c,a)},
du:function du(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vS(a){return new A.dv(-1,0,-a.c,a)},
dv:function dv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vT(a){return new A.dw(-1,0,0,-1,0,a)},
dw:function dw(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
vU(a){return new A.dx(-1,0,-a.c,a)},
dx:function dx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vV(a){return new A.dy(-1,0,0,-2,0,a)},
dy:function dy(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
vW(a){return new A.dz(-1,0,-a.c,a)},
dz:function dz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
vX(a){return new A.dA(-1,0,0,-(a.c<<2>>>0),a)},
dA:function dA(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
vY(a){return new A.dB(-1,0,-a.c,a)},
dB:function dB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ed:function ed(){},
vB(a){return new A.ju(a)},
ju:function ju(a){this.a=a},
vM(a){return new A.jR(a,new Uint8Array(8192))},
jR:function jR(a,b){this.a=0
this.b=a
this.c=b},
V:function V(a,b){this.a=a
this.b=b},
cH(a,b){var s,r,q,p,o=a.length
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
j7(a,b,c){var s,r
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
u_(a){var s,r,q,p,o,n,m,l=a.length,k=l/4|0
if(k!==4&&k!==8)throw A.f(A.db(l,"key length",null))
s=new A.j6()
l=4*(k+7)
r=new Uint32Array(l)
for(q=k===8,p=1,o=0;o<l;++o){if(o<k){n=A.cH(a,o*4)
if(!(o<l))return A.a(r,o)
r[o]=n
continue}n=o-1
if(!(n>=0))return A.a(r,n)
m=r[n]
if(B.b.af(o,k)===0){n=s.$1((m>>>24|m<<8)>>>0)
if(typeof n!=="number")return n.cq()
m=n^p<<24
p=(p<<1^(p>>>7)*283)&255}else if(q&&B.b.af(o,8)===4)m=s.$1(m)
n=o-k
if(!(n>=0))return A.a(r,n)
n=r[n]
if(!(o<l))return A.a(r,o)
r[o]=(n^m)>>>0}return r},
vq(a){return(a<<1^B.b.E(a,7)*283)&255},
yQ(a,b){return(B.b.bH(a,b)|B.b.a5(a,32-b))>>>0},
eG:function eG(a){this.a=a},
j9:function j9(a){this.a=a},
j6:function j6(){},
j8:function j8(){},
yZ(a){var s=B.b.E(a,16),r=B.b.E(a,8)&255,q=a&255
s=(s&255)*0.3
if(s+r*0.59+q*0.11<90)return 16777215
return(B.c.au(s)<<16|B.c.au(r*0.3)<<8|B.c.au(q*0.3))>>>0},
je(a){var s,r=A.b([],t.s)
for(s=0;s<3;++s)r.push(B.c.aF((B.b.E(a,B.cp[s])&255)/255,3))
return B.a.ap(r," ")},
hy:function hy(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.r=_.f=_.e=_.d=null},
ji:function ji(){},
jh:function jh(){},
jf:function jf(a){this.a=a},
jg:function jg(a){this.a=a},
Dq(a,b){return A.ak(A.ax(a,b),new A.tg(a),t.fS)},
CI(a,b,c,d,e){return A.ak(A.ax(a,b),new A.qK(c,e,d),t.p)},
xf(a){var s,r,q,p,o,n,m,l,k=A.b([],t.Q)
for(s=a.split(":"),r=s.length,q=0;q<r;++q)k.push(A.ee(s[q],null))
A:{s=k.length
p=null
o=null
r=!1
if(s===2){if(0>=s)return A.a(k,0)
n=k[0]
m=A.d4(n)
if(m){o=n==null?A.m(n):n
if(1>=s)return A.a(k,1)
p=k[1]
r=A.d4(p)}}else m=!1
if(r){if(m)l=p
else{if(1>=s)return A.a(k,1)
p=k[1]
l=p}k=new A.v(o,l==null?A.m(l):l)
break A}k=A.q(B.ae)}return k},
iT(a,b,c,d){var s=t.a,r=a.j("FPDFPage_GetAnnot",A.b([b,c],s),t.S)
if(J.D(r,0))return!1
try{d.$1(new A.bW(a,b,r))}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(r)],s),t.n)}return!0},
C0(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=t.S,g=a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),h)
if(g<=0)return B.cF
s=A.aY(a,b)
r=t.G
q=A.x(h,r)
p=A.x(h,h)
for(o=0;o<g;++o)A.iT(a,b,o,new A.pu(p,o,q,c,s))
for(n=q.$ti,m=new A.aJ(q,n.i("aJ<1,2>")).gq(0);m.k();){l=m.d
o=l.a
k=l.b
j=A.i4([o],h)
i=p.h(0,o)
for(;;){if(!(i!=null&&!q.v(i)&&j.p(0,i)))break
i=p.h(0,i)}l=q.h(0,i)
l=l==null?null:l.h(0,"id")
k.m(0,"answerTo",l==null?"":l)}h=A.t(new A.av(q,n.i("av<2>")),r)
return h},
AH(a,b,c){var s,r={}
r.a=r.b=r.c=null
r.c=c.a
r.b=c.b
r.a=c.c
s=A.um()
a.Z(b,new A.nm(r,a.a,s),t.P)
if(B.a.J(r.c,new A.nn())){r=s.b
if(r===s)A.q(new A.cQ("Local '' has not been initialized."))
A.AR(a,b,r)}},
C5(a,b,c){var s,r,q,p,o,n=t.a,m=t.S,l=a.j("FPDFPage_GetAnnotCount",A.b([b],n),m),k=A.b([],t.ne)
for(s=0;s<l;++s)k.push(A.Y(m))
for(s=0;s<l;++s)A.iT(a,b,s,new A.pE(k,s))
r=A.aS(c,m)
do{q=r.a
for(s=0;s<l;++s){if(!(s<k.length))return A.a(k,s)
if(k[s].J(0,r.gaX(r)))r.p(0,s)}}while(r.a>q)
k=A.t(r,A.h(r).c)
B.a.a1(k,new A.pF())
r=k.length
p=0
for(;p<k.length;k.length===r||(0,A.u)(k),++p){o=k[p]
A.iT(a,b,o,new A.pG())
if(a.j("FPDFPage_RemoveAnnot",A.b([b,o],n),m)===0)throw A.f(B.bO)}},
Am(c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2="FPDFAnnot_SetFlags",c3="highlight",c4=c8.h(0,"kind")
c4.toString
s=A.am(c4)
c4=c8.h(0,"color")
c4.toString
r=B.c.B(A.aj(c4))
q=A.uJ(c8.h(0,"rect"))
c4=t.b
a0=A.b([],c4)
a1=c8.h(0,"lines")
a1.toString
a2=t.j
a1=J.r(a2.a(a1))
while(a1.k())a0.push(A.uJ(a1.gn()))
p=a0
c4=A.b([],c4)
a0=c8.h(0,"strokes")
a0.toString
a0=J.r(a2.a(a0))
while(a0.k()){a3=A.uJ(a0.gn())
a1=a3.length
if(a1!==0)c4.push(a3)}o=c4
c4=c8.h(0,"strokeWidth")
c4.toString
n=A.aj(c4)
a4=A.iP(c8.h(0,"changedAt"))
m=A.xt(a4==null?new A.bp(Date.now(),0,!1):new A.bp(A.vx(B.c.B(a4),0),0,!1))
switch(s){case"note":c4=A.wY(q)
break
case"drawing":if(J.aa(o)!==0){c4=n
if(typeof c4!=="number")return c4.ak()
c4=c4>0&&isFinite(n)}else c4=!1
break
default:c4=J.aa(p)!==0&&J.hq(p,A.CL())
break}if(!c4)throw A.f(B.bY)
c4=t.a
a0=t.S
l=c5.j("FPDFPage_CreateAnnot",A.b([c6,B.aC.gaa().jb(0,new A.mW(s),new A.mX())],c4),a0)
if(J.D(l,0))throw A.f(B.y)
try{k=new A.bW(c5,c6,l)
if(J.D(s,"note")){a1=J.X(q,0)
a2=J.X(q,1)
a3=c7.bn(a1,a2)
a5=a3.a-a1
a6=a3.b+a2
a7=new A.hy(new A.bT(a5,a6,a5,a6,0),new A.bg(""),B.bm)}else a7=new A.hy(c7,new A.bg(""),B.bm)
j=a7
switch(s){case"note":h=k
h.a.j(c2,A.b([h.c,28],c4),a0)
j.j2(q,r)
break
case"drawing":h=k
h.a.j(c2,A.b([h.c,4],c4),a0)
j.j3(o,r,n)
for(h=o,a1=h.length,a8=0;a8<h.length;h.length===a1||(0,A.u)(h),++a8){i=h[a8]
if(A.ck(c5,J.bP(B.C.gK(new Float32Array(A.Q(A.xq(c7,i))))),new A.mY(c5,l,i),a0)===0)A.q(B.y)}if(c5.j("FPDFAnnot_SetBorder",A.b([A.m(l),0,0,A.a5(n)],c4),a0)===0)A.q(B.y)
break
default:a1=k
a1.a.j(c2,A.b([a1.c,4],c4),a0)
if(!J.D(s,c3)){a1=J.D(s,"underline")?0.92:0.56
j.j1(p,r,a1)}for(a1=p,a2=a1.length,a9=t.u,a8=0;a8<a1.length;a1.length===a2||(0,A.u)(a1),++a8){h=a1[a8]
g=null
f=null
e=null
d=null
c=h
b0=J.aa(c)===4
if(b0){g=J.X(c,0)
f=J.X(c,1)
e=J.X(c,2)
d=J.X(c,3)}if(!b0){h=A.M("Pattern matching error")
throw A.f(h)}b0=j
b0.cW(g,f)
b1=g
b2=e
if(typeof b1!=="number")return b1.O()
if(typeof b2!=="number")return A.C(b2)
b3=f
b4=d
if(typeof b3!=="number")return b3.O()
if(typeof b4!=="number")return A.C(b4)
b0.cW(b1+b2,b3+b4)
b4=g
b3=f
b2=g
b1=e
if(typeof b2!=="number")return b2.O()
if(typeof b1!=="number")return A.C(b1)
b0=f
b5=g
b6=f
b7=d
if(typeof b6!=="number")return b6.O()
if(typeof b7!=="number")return A.C(b7)
b8=g
b9=e
if(typeof b8!=="number")return b8.O()
if(typeof b9!=="number")return A.C(b9)
c0=f
c1=d
if(typeof c0!=="number")return c0.O()
if(typeof c1!=="number")return A.C(c1)
b=A.b([b4,b3,b2+b1,b0,b5,b6+b7,b8+b9,c0+c1],a9)
if(A.ck(c5,J.bP(B.C.gK(new Float32Array(A.Q(A.xq(c7,b))))),new A.mZ(c5,l),a0)===0)A.q(B.y)}}h=r
if(typeof h!=="number")return h.c_()
h=B.c.E(h,16)
a1=r
if(typeof a1!=="number")return a1.c_()
a1=B.c.E(a1,8)
a2=r
if(typeof a2!=="number")return a2.jX()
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
if(A.ib(c5,A.b([a1,a2,a9,h],t.u),new A.n_(c5,l),a0)===0)A.q(B.y)
h=c8.h(0,"text")
h.toString
A.am(h)
a1=A.af("\\r\\n|\\n",!0,!1,!1)
h=A.bm(h,a1,"\r")
a1=c8.h(0,"author")
a1.toString
a2=t.N
a=A.ae(["Contents",h,"T",A.am(a1),"CreationDate",m,"M",m],a2,a2)
J.vn(a,new A.n0(k))
if(!J.D(s,c3))if(A.ud(c5,A.O(j),new A.n1(c5,l),a0)===0)A.q(B.y)}finally{c5.j("FPDFPage_CloseAnnot",A.b([A.m(l)],c4),t.n)}},
uJ(a){var s,r,q=A.b([],t.u)
a.toString
s=J.r(t.j.a(a))
while(s.k()){r=s.gn()
r.toString
A.aj(r)
q.push(isFinite(r)?r:A.q(B.bX))}return q},
wY(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,2)>0&&s.h(a,3)>0},
xq(a,b){var s,r,q,p=t.u,o=A.b([],p)
for(s=J.w(b),r=0;r<s.gl(b);r+=2){q=a.bn(s.h(b,r),s.h(b,r+1))
B.a.A(o,A.b([q.a,q.b],p))}return o},
AR(a,b,c){var s=t.S,r=A.x(s,s)
s=new A.o7(a,b,a.a)
s.$1(new A.o5(c,r))
A.hl(a,b,!1)
s.$1(new A.o6(r,c))},
xt(a){var s=B.f.bd(a.jU().jT(),0,19),r=A.af("[-T:]",!0,!1,!1)
return"D:"+A.bm(s,r,"")+"+00'00'"},
xj(a){var s,r,q,p,o,n,m,l,k,j=A.af("^(?:D:)?(\\d{4})(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(\\d\\d)?(?:(Z)|([+-])(\\d\\d)'?(\\d\\d)?)?",!0,!1,!1).cO(a)
if(j==null)return null
s=new A.pt(j)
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
if(k)return A.z0(r,q,p,o,n,m).a
k=s.$2(9,0)
if(typeof k!=="number")return k.a7()
s=s.$2(10,0)
if(typeof s!=="number")return A.C(s)
if(8>=l.length)return A.a(l,8)
l=l[8]==="-"?-1:1
return A.z1(r,q,p,o,n-(k*60+s)*l,m).a},
tg:function tg(a){this.a=a},
tf:function tf(a,b){this.a=a
this.b=b},
qK:function qK(a,b,c){this.a=a
this.b=b
this.c=c},
qL:function qL(a,b){this.a=a
this.b=b},
qJ:function qJ(a){this.a=a},
d0:function d0(a,b,c){this.a=a
this.b=b
this.c=c},
bW:function bW(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
l1:function l1(a){this.a=a},
ld:function ld(a){this.a=a},
lc:function lc(a,b){this.a=a
this.b=b},
l7:function l7(a,b){this.a=a
this.b=b},
l6:function l6(a,b){this.a=a
this.b=b},
l4:function l4(a){this.a=a},
l3:function l3(a){this.a=a},
l5:function l5(a){this.a=a},
l2:function l2(a,b,c){this.a=a
this.b=b
this.c=c},
l9:function l9(a,b){this.a=a
this.b=b},
la:function la(a,b,c){this.a=a
this.b=b
this.c=c},
l8:function l8(a){this.a=a},
lb:function lb(a){this.a=a},
pu:function pu(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nm:function nm(a,b,c){this.a=a
this.b=b
this.c=c},
nh:function nh(a,b){this.a=a
this.b=b},
nn:function nn(){},
pE:function pE(a,b){this.a=a
this.b=b},
pF:function pF(){},
pG:function pG(){},
mW:function mW(a){this.a=a},
mX:function mX(){},
mY:function mY(a,b,c){this.a=a
this.b=b
this.c=c},
mZ:function mZ(a,b){this.a=a
this.b=b},
n_:function n_(a,b){this.a=a
this.b=b},
n0:function n0(a){this.a=a},
n1:function n1(a,b){this.a=a
this.b=b},
o7:function o7(a,b,c){this.a=a
this.b=b
this.c=c},
o9:function o9(a,b){this.a=a
this.b=b},
o8:function o8(a,b){this.a=a
this.b=b},
o5:function o5(a,b){this.a=a
this.b=b},
o6:function o6(a,b){this.a=a
this.b=b},
pt:function pt(a){this.a=a},
CZ(a){var s,r,q,p,o,n,m=new A.il()
$.j1()
m.ei()
s=A.b([],t.t)
r=a.a
q=a.b
p=t.a
o=t.S
n=0
for(;;){if(!(n<r.j("FPDF_GetPageCount",A.b([q],p),o)&&m.gj4()<2e5))break
if(!a.cR(n))s.push(n);++n}return s},
Bm(a){var s,r,q
for(s=a.length-1;s>=0;--s){r=a[s]
if(!(120===r&&A.iV(a,"xref",s)))q=116===r&&A.iV(a,"trailer",s)
else q=!0
if(q)return!1
if(101===r&&A.iV(a,"endobj",s))return!0}return!1},
B5(a){var s,r,q,p=new A.ou(a)
for(s=a.length,r=4096;r+4096<s;r+=4096){q=r-1
if(!(q>=0&&q<s))return A.a(a,q)
if(a[q]===0||!p.$1(r))continue
do r+=4096
while(r+4096<=s&&p.$1(r))
if(r<s){if(!(r>=0))return A.a(a,r)
q=a[r]!==0}else q=!1
if(q)return!0}return!1},
ou:function ou(a){this.a=a},
CE(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length
if(g===0)throw A.f(B.c8)
s=A.wt(a,b)
try{for(l=t.a,k=t.S,j=0;j<c.length;c.length===g||(0,A.u)(c),++j){r=c[j]
q=null
p=null
o=r
q=o.a
p=o.b
i=J.X(s,q)
h=A.m(p)
if(h<0||h>=i.a.j("FPDF_GetPageCount",A.b([i.b],l),k))A.q(A.f1("There is no page "+(h+1)+"."))
n=i
m=d&&J.D(q,0)
if(!m){h=n
h=A.iQ(h,h.a.j("FPDF_GetDocPermissions",A.b([h.b],l),k))}else h=!1
if(h)throw A.f(B.aT)}r=d?A.C1(s,c):A.uA(s,c)
return r}finally{s.bv()}},
CO(a,b){var s,r,q,p,o,n,m,l=A.wt(a,A.b([b],t.gy))
try{s=J.X(l,0)
if(!A.xu(s))throw A.f(B.aT)
r=A.b([],t.bw)
q=0
p=t.a
o=t.S
for(;;){n=q
m=s
m=m.a.j("FPDF_GetPageCount",A.b([m.b],p),o)
if(typeof n!=="number")return n.bc()
if(!(n<m))break
J.aQ(r,new A.ea(0,q,0))
n=q
if(typeof n!=="number")return n.O()
q=n+1}r=A.uA(l,r)
return r}finally{l.bv()}},
wt(a,b){return new A.mp(a,b,A.x(t.S,t.nP),A.b([],t.e1),A.x(t.m,t.V))},
wM(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.m,a2=A.x(a1,t.mV),a3=t.S,a4=A.x(a1,a3)
for(a1=J.r(a7);a1.k();){s=a1.gn()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.v(q,a4.h5(new A.v(q,p),new A.nP(),new A.nQ()))
n=a2.h(0,o)
if(n==null){n=A.x(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.b([],a1)
for(s=new A.aJ(a2,a2.$ti.i("aJ<1,2>")).gq(0),o=t.a;s.k();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.h(0,q)
for(n=k.gaa(),n=n.gq(n);n.k();)a5.d4(q,n.gn())
n=j.a
i=j.b
h=n.j("FPDF_GetFormType",A.b([i],o),a3)!==0?A.AQ(j,l.a.gaa()):B.L
g=new A.nT(l,a5,j,a8,m)
f=A.Y(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.u)(a6),++d){c=a6[d]
if(c.a===q)f.p(0,c.b)}f=f.a
i=n.j("FPDF_GetPageCount",A.b([i],o),a3)
b=new A.nW()
a=new A.nX(new A.nS(l,j,a8,m),h,b,g)
if(!a9||f>=i){a.$1(l.a.gaa())
continue}a0=A.b([],a1)
b.$2(l.a.gaa(),new A.nR(j,a0,g))
a.$1(a0)}return m},
Cw(a,b,c,d,e){var s=a.a,r=new A.qv(s)
r.$1$3(b,c,new A.qu(c,e,s,r,b,a,d),t.o)},
Cz(a,b){return A.ak(A.e9(a.a),new A.qz(a,b),t.L)},
wN(a){var s,r,q,p,o=a.az()
for(s=0,r=0;r<2;++r){q=B.cL[r]
for(p=A.hn(o,q,0);p>=0;p=A.hn(o,q,p+1))++s}return s},
hi(a,b,c,d){var s,r="FPDF_GetPageCount",q=c.a,p=c.b,o=t.a,n=t.S,m=q.j(r,A.b([p],o),n),l=d==null?m:d
if(A.jX(q,b,new A.ox(q,c,a,b,l),n)===0||q.j(r,A.b([p],o),n)!==m+J.aa(b))throw A.f(B.aU)
for(p=A.a0(b,0,n),o=J.r(p.a),n=p.b,p=new A.z(o,n,A.h(p).i("z<1>"));p.k();){s=p.c
s=s>=0?new A.v(n+s,o.gn()):A.q(A.G())
A.C7(a,s.b,c,l+s.a)}},
C7(a,b,c,d){return c.Z(d,new A.pI(c,a,b),t.o)},
AQ(a,b){var s,r,q,p=A.Y(t.S)
for(s=b.gq(b),r=t.P;s.k();){q=s.gn()
a.Z(q,new A.o2(a,p,q),r)}return p},
wT(a,b,c,d){return a.Z(b,new A.ok(a,c,d),t.o)},
C1(a,b){return A.ak(A.ax(a.a,B.a.gD(a.b)),new A.pB(a,b),t.p)},
xg(a,b){var s,r,q,p,o,n,m=a.a,l=A.BL(b),k=A.fg(b,A.E(b).c).bx(l),j=A.t(k,A.h(k).c)
B.a.aZ(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.u)(j),++q){p=j[q]
o=B.a.ah(b,p)
B.a.jK(b,o)
n=p===0?0:B.a.ah(b,p-1)+1
B.a.e1(b,n,p)
if(o===n)continue
if(A.ck(m,J.bP(B.a8.gK(new Int32Array(A.Q(A.b([o],s))))),new A.po(m,a,n),r)===0)throw A.f(B.bM)}return A.fg(j,A.E(j).c)},
BL(a){var s,r,q,p,o,n,m,l,k=A.b([],t.t),j=a.length,i=t.S,h=A.aT(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.b.a3(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.a.m(h,s,k[r])}if(o===k.length)B.a.p(k,s)
else B.a.m(k,o,s)}l=A.Y(i)
s=k.length===0?-1:B.a.gH(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.p(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
uA(a,b){return A.ak(A.e9(a.a),new A.ob(a,b),t.p)},
ea:function ea(a,b,c){this.a=a
this.b=b
this.c=c},
mp:function mp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
mq:function mq(a){this.a=a},
nP:function nP(){},
nQ:function nQ(){},
nS:function nS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nY:function nY(a){this.a=a},
nT:function nT(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nU:function nU(a,b){this.a=a
this.b=b},
nV:function nV(a){this.a=a},
nW:function nW(){},
nX:function nX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nR:function nR(a,b,c){this.a=a
this.b=b
this.c=c},
nO:function nO(a){this.a=a},
qv:function qv(a){this.a=a},
qw:function qw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qu:function qu(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
qr:function qr(a){this.a=a},
qs:function qs(a,b,c){this.a=a
this.b=b
this.c=c},
qq:function qq(){},
qt:function qt(a,b,c){this.a=a
this.b=b
this.c=c},
qz:function qz(a,b){this.a=a
this.b=b},
qy:function qy(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ox:function ox(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
pI:function pI(a,b,c){this.a=a
this.b=b
this.c=c},
pH:function pH(a){this.a=a},
o2:function o2(a,b,c){this.a=a
this.b=b
this.c=c},
ok:function ok(a,b,c){this.a=a
this.b=b
this.c=c},
oj:function oj(a,b,c){this.a=a
this.b=b
this.c=c},
pB:function pB(a,b){this.a=a
this.b=b},
pz:function pz(){},
pA:function pA(a){this.a=a},
py:function py(){},
po:function po(a,b,c){this.a=a
this.b=b
this.c=c},
ob:function ob(a,b){this.a=a
this.b=b},
zJ(a,b){var s,r=A.b([],t.cY)
for(s=J.r(b);s.k();)r.push(A.ue(s.gn()))
r=J.j5(a,new A.k6(r),t.fb)
r=A.t(r,r.$ti.i("Z.E"))
return r},
uB(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.j("FPDFPage_GetAnnotCount",A.b([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bc()
if(!(q<j))break
A:{s=m.j("FPDFPage_GetAnnot",A.b([b,A.m(i)],l),k)
if(J.D(s,0))break A
try{if(m.j("FPDFAnnot_GetSubtype",A.b([A.m(s)],l),k)!==20)break A
if((m.j("FPDFAnnot_GetFlags",A.b([A.m(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.e
if(o===0){o=a.e=n.cX(g)
if(o===0)A.q(B.Y)}r=new A.hf(a,b,c,q,p,n.j("FPDFAnnot_GetFormFieldType",A.b([o,p],l),k))
if(B.m.v(r.f))d.$1(r)}finally{m.j("FPDFPage_CloseAnnot",A.b([A.m(s)],l),h)}}q=i
if(typeof q!=="number")return q.O()
i=q+1}},
uO(a,b,c){return a.Z(b,new A.qx(a,c),t.o)},
Ds(a,b){return A.ak(A.ax(a,b),new A.tm(a),t.fS)},
CX(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d={},c=A.x(t.S,t.jK)
for(s=a1.length,r=t.a5,q=0;q<a1.length;a1.length===s||(0,A.u)(a1),++q){p=a1[q]
o=p.b
n=!0
if(B.a.Y(o,new A.rc())){m=o.length
if(2>=m)return A.a(o,2)
if(!(o[2]<=0)){if(3>=m)return A.a(o,3)
o=o[3]<=0}else o=n}else o=n
if(o)throw A.f(B.c4)
o=p.a
n=c.h(0,o)
if(n==null){n=A.b([],r)
c.m(0,o,n)
o=n}else o=n
B.a.p(o,p)}s=new A.rf(a,b,a0,c)
r=new A.ri(c)
o=new A.rl(s,r,c,a1)
n=new A.rj(a,b,r)
d.a=null
l=o.$1$onTop(B.L)
k=l.a
d.a=l.b
if(a1.length===0)return k
m=c.$ti.i("a8<1>")
j=new A.rh(d,n.$2(k,new A.a8(c,m)),c)
i=m.i("N<e.E>")
h=A.t(new A.N(new A.a8(c,m),m.i("k(e.E)").a(j),i),i.i("e.E"))
if(h.length===0)return k
d.a.A(0,s.$1$1(new A.rd(r,h),t.e5))
s=A.E(h)
r=s.i("N<1>")
g=A.aS(new A.N(h,s.i("k(1)").a(j),r),r.i("e.E"))
if(g.a===0)return k
d.b=null
f=o.$1$onTop(g)
e=f.a
d.b=f.b
J.vn(n.$2(e,g),new A.re(d,c))
return e},
zX(a,b,c){var s=new A.aO(A.b([],t.t))
s.hp(a,b,c)
return s},
An(a,b,c){var s,r=A.x(t.C,t.S)
try{b.a4(0,new A.mT(r,a,c))}finally{s=r
new A.av(s,A.h(s).i("av<2>")).a4(0,a.a.giW())}},
AG(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.a,h=a.b,g=t.a,f=t.S
if(i.j("FPDF_GetFormType",A.b([h],g),f)===0)throw A.f(B.c2)
s=t.N
r=A.x(s,t.ga)
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.u)(b),++p){o=b[p]
r.m(0,o.a,o)}q=A.Y(t.I)
for(n=new A.a1(r,r.r,r.e,r.$ti.i("a1<1>"));n.k();)q.p(0,A.ee(B.a.gD(n.d.split(":")),null))
m=A.x(s,t.mF)
for(n=[!1,!0],l=n.length,p=0;p<l;++p){k=n[p]
for(j=0;j<i.j("FPDF_GetPageCount",A.b([h],g),f);++j){if(!q.u(0,j))continue
A.uO(a,j,new A.ng(a,j,r,k,m))}}if(r.a!==0)throw A.f(B.c1)
if(m.a!==0)throw A.f(m.gaG().gD(0).fv(A.zj(m.gaa(),!0,s)))},
Ap(a,b,c,d,e){var s=A.AL(a,b,c,d)
if(s.ga2(s))if(e)A.xz(a,b,a,b,s)
else A.xF(a,b,s)
a.Z(b,new A.mV(a,c,e,d),t.P)},
AL(a,b,c,d){return a.Z(b,new A.o_(a,c,d),t.nO)},
wF(a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="Pattern matching error",a3=null,a4=null,a5=null,a6=null,a7=b2.length,a8=a7===4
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
if(typeof d!=="number")return d.bc()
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
k=A.uP(a9,q,b1)
d=J.aa(k)===4
if(d){o=J.X(k,0)
n=J.X(k,1)
m=J.X(k,2)
l=J.X(k,3)}if(!d){d=A.M(a2)
throw A.f(d)}d=a3
c=o
c=Math.max(A.aW(d),A.aW(c))
d=a4
b=n
j=A.b([c,Math.max(A.aW(d),A.aW(b))],f)
b=a3
d=a5
if(typeof b!=="number")return b.O()
if(typeof d!=="number")return A.C(d)
c=o
a=m
if(typeof c!=="number")return c.O()
if(typeof a!=="number")return A.C(a)
a=Math.min(b+d,c+a)
c=J.X(j,0)
d=a4
b=a6
if(typeof d!=="number")return d.O()
if(typeof b!=="number")return A.C(b)
a0=n
a1=l
if(typeof a0!=="number")return a0.O()
if(typeof a1!=="number")return A.C(a1)
i=A.b([a-c,Math.min(d+b,a0+a1)-J.X(j,1)],f)
if(J.X(i,0)>0&&J.X(i,1)>0){d=r
c=A.t(j,e)
h=c
J.yE(h,i)
J.aQ(s,new A.v(d,h))}}finally{a9.j("FPDFPage_CloseAnnot",A.b([A.m(q)],a7),g)}}d=r
if(typeof d!=="number")return d.O()
r=d+1}return s},
uM(a,b,c){var s,r,q,p,o,n,m,l,k,j=null,i=J.w(b),h=i.gl(b)===4,g=j,f=j,e=j
if(h){s=i.h(b,0)
g=i.h(b,1)
f=i.h(b,2)
e=i.h(b,3)}else s=j
if(!h)throw A.f(A.M("Pattern matching error"))
r=600/a.gbz()
q=600/a.gbk()
p=new A.pK()
if(typeof s!=="number")return s.a7()
o=p.$1(s*r-c)
if(typeof f!=="number")return A.C(f)
n=p.$1((s+f)*r+c)
if(typeof g!=="number")return g.a7()
m=p.$1(g*q-c)
if(typeof e!=="number")return A.C(e)
l=p.$1((g+e)*q+c)
i=A.b([],t.hD)
if(o<n)for(k=m;k<l;++k){h=k*600
i.push(new A.v((h+o)*4,(h+n)*4))}return i},
Bx(a,b,c){var s,r,q,p,o
for(s=c.a,r=c.b,q=a.length,p=b.length;s<r;++s){if(!(s>=0&&s<q))return A.a(a,s)
o=a[s]
if(!(s<p))return A.a(b,s)
if(o!==b[s])return!1}return!0},
f4:function f4(a,b,c){this.a=a
this.b=b
this.c=c},
c8:function c8(a,b,c){this.a=a
this.b=b
this.c=c},
k6:function k6(a){this.a=a},
k7:function k7(a,b){this.a=a
this.b=b},
k8:function k8(a,b){this.a=a
this.b=b},
hf:function hf(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
mM:function mM(a){this.a=a},
mO:function mO(a){this.a=a},
mN:function mN(a,b){this.a=a
this.b=b},
mP:function mP(a){this.a=a},
mL:function mL(a){this.a=a},
mG:function mG(a){this.a=a},
mI:function mI(a){this.a=a},
mH:function mH(a,b){this.a=a
this.b=b},
mJ:function mJ(a){this.a=a},
mK:function mK(a){this.a=a},
mF:function mF(){},
mA:function mA(a){this.a=a},
mB:function mB(a){this.a=a},
mD:function mD(a){this.a=a},
mE:function mE(a){this.a=a},
mC:function mC(a,b){this.a=a
this.b=b},
qx:function qx(a,b){this.a=a
this.b=b},
tm:function tm(a){this.a=a},
tk:function tk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
tj:function tj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
tl:function tl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ti:function ti(a,b){this.a=a
this.b=b},
rc:function rc(){},
rf:function rf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rg:function rg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ri:function ri(a){this.a=a},
rl:function rl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rn:function rn(a,b,c){this.a=a
this.b=b
this.c=c},
ro:function ro(a){this.a=a},
rm:function rm(){},
rj:function rj(a,b,c){this.a=a
this.b=b
this.c=c},
rk:function rk(a,b){this.a=a
this.b=b},
rh:function rh(a,b,c){this.a=a
this.b=b
this.c=c},
rd:function rd(a,b){this.a=a
this.b=b},
re:function re(a,b){this.a=a
this.b=b},
aO:function aO(a){this.a=a
this.b=$},
lJ:function lJ(a){this.a=a},
lK:function lK(a,b,c){this.a=a
this.b=b
this.c=c},
mT:function mT(a,b,c){this.a=a
this.b=b
this.c=c},
ng:function ng(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nf:function nf(a,b,c){this.a=a
this.b=b
this.c=c},
mV:function mV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
o_:function o_(a,b,c){this.a=a
this.b=b
this.c=c},
nZ:function nZ(a,b){this.a=a
this.b=b},
pK:function pK(){},
v1(a){var s,r,q,p
a.toString
t.f.a(a)
s=a.h(0,"number")
s.toString
r=B.c.B(A.aj(s))
q=a.h(0,"bytes")
if(t.p.b(q)){A.rA()
$.oi=new A.fT(q,r)}p=$.oi
if(p==null||p.b!==r)throw A.f(B.bv)
s=$.oq
if(s!=null)s.fD()
$.oq=A.zL(B.bI,A.De())
return new A.ba(p.a,A.et(a.h(0,"password")))},
rA(){var s=$.oq
if(s!=null)s.fD()
$.pn=$.oi=$.oq=null},
v5(a,b){var s,r,q,p=b.a,o=b.b,n=$.pn,m=!1
if(n!=null){m=n.a
m=m[0]===p&&m[3]==o
s=n}else s=null
if(m){m=s.a
return new A.v(m[1],m[2])}$.pn=null
r=A.bH(a.bX(!0))
q=A.xW(r)
m=$.oi
if(p===(m==null?null:m.a))$.pn=new A.h0([p,r,q,o])
return new A.v(r,q)},
hG:function hG(){},
y8(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="OCProperties",b1="OCGs"
if(A.hn(b2,"/Type/OCG",0)<0)return b2
s=A.bH(b2)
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
l=A.pc(s,m.h(0,b1))
k=A.x7(s)
j=k.$ti
i=j.i("N<e.E>")
h=A.t(new A.N(k,j.i("k(e.E)").a(new A.tH(l)),i),i.i("e.E"))
if(h.length===0)return b2
k=t.N
g=A.Y(k)
f=A.Y(k)
for(j=b4.a,j=new A.aA(j,j.r,j.e,b4.$ti.i("aA<1>"));j.k();){e=A.bH(j.d.bX(!0))
i=e.d
i===$&&A.j()
i=i.h(0,"Root")
if(i instanceof A.y){i=i.a
d=e.b
if(d.v(i)){i=d.h(0,i)
i.toString
i=new A.a3(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9}i=(q.b(i)?i:B.A).h(0,b0)
if(i instanceof A.y){i=i.a
d=e.b
if(d.v(i)){i=d.h(0,i)
i.toString
i=new A.a3(e.a,i)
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
i=new A.a3(e.a,i)
i.t()
i.t()
i.t()
i=i.V()}else i=a9
b=i}else b=i
b=q.b(b)?b:B.A
a=A.pc(e,b.h(0,"ON"))
a0=A.pc(e,b.h(0,"OFF"))
for(i=A.x7(e),d=J.r(i.a),i=new A.by(d,i.b,i.$ti.i("by<1>")),a1=e.b,a2=e.a;i.k();){a3=d.gn()
if(!a0.u(0,a3))a4=!J.D(b.h(0,"BaseState"),"/OFF")||a.u(0,a3)
else a4=!1
a5=a4?g:f
if(a1.v(a3)){a3=a1.h(0,a3)
a3.toString
a3=new A.a3(a2,a3)
a3.t()
a3.t()
a3.t()
a3=a3.V()}else a3=a9
a5.p(0,A.cB(a3))}}j=t.S
i=new A.tJ(f,g,b3.a.j("FPDF_GetSecurityHandlerRevision",A.b([b3.b],t.a),j)>=0?A.bH(b3.bX(!0)):s)
d=t.X
a6=A.x(j,d)
a1=new A.tG(a6)
a2=new A.tK(s)
a3=m.h(0,"D")
b=a3 instanceof A.y?s.h(0,a3.a):a3
b=q.b(b)?b:B.A
q=m.h(0,"D")
a3=A.bu(b,k,d)
a5=A.E(h)
a7=a5.i("k(1)")
a5=a5.i("N<1>")
a3.m(0,"ON",a2.$2(b.h(0,"ON"),new A.N(h,a7.a(new A.tI(i)),a5)))
a3.m(0,"OFF",a2.$2(b.h(0,"OFF"),new A.N(h,a7.a(i),a5)))
a8=a1.$2(q,a3)
a3=A.bu(o,k,d)
d=A.bu(m,k,d)
d.m(0,b1,a2.$2(m.h(0,b1),h))
d.m(0,"D",a8)
a3.m(0,b0,a1.$2(n,d))
a6.m(0,p,a3)
j=new A.c3(A.x(j,t._))
j.fm(0,s,a6)
return j.aS(r)},
x7(a){var s=a.b,r=A.h(s).i("a8<1>")
return new A.N(new A.a8(s,r),r.i("k(e.E)").a(new A.oZ(a)),r.i("N<e.E>"))},
pc(a,b){var s,r,q=A.Y(t.S),p=b instanceof A.y?a.h(0,b.a):b
if(t.j.b(p))for(s=J.r(p);s.k();){r=s.gn()
if(r instanceof A.y)q.p(0,r.a)}return q},
tH:function tH(a){this.a=a},
tJ:function tJ(a,b,c){this.a=a
this.b=b
this.c=c},
tG:function tG(a){this.a=a},
tK:function tK(a){this.a=a},
tI:function tI(a){this.a=a},
oZ:function oZ(a){this.a=a},
bE(a,b,c,d,e,f){return new A.P(a,f,c,e,d,b)},
f1(a){return new A.P(B.x,null,null,null,B.h,a)},
cX(a){var s
a.toString
t.f.a(a)
s=a.h(0,"bytes")
s.toString
return new A.ba(t.p.a(s),A.et(a.h(0,"password")))},
e9(a){var s=a.j("FPDF_CreateNewDocument",A.b([],t.a),t.S)
if(s===0)throw A.f(B.ca)
return new A.W(a,s,0,null)},
ax(a,b){var s,r,q,p,o,n,m=null,l=b.a,k=l.length
if(k===0)throw A.f(B.bL)
s=a.cE(k)
B.e.bq(a.ao(s,k),0,l)
r=b.b
q=r==null
p=t.S
o=q?a.j("FPDF_LoadMemDocument64",A.b([s,k,0],t.a),p):A.ec(a,r,new A.jO(a,s,l),p)
if(o===0){k=t.a
n=a.j("FPDF_GetLastError",A.b([],k),p)
a.j("free",A.b([s],k),t.n)
switch(n){case 4:k=q?B.di:B.dt
break
case 5:k=B.bk
break
default:k=B.dO
break}throw A.f(A.bE(k,m,m,B.h,m,m))}return new A.W(a,o,s,r)},
B8(a){var s,r,q,p,o,n,m
for(s=A.hn(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.hn(a,"/XFA",p)){p=s+4
if(p<r){o=new A.aB(" [<")
if(!(p<r))return A.a(a,p)
o=!o.u(o,a[p])}else o=!0
if(o)continue
n=A.BI(a," obj",s)
m=n<0?-1:A.hn(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.l(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
hn(a,b,c){var s,r
for(s=a.length-b.length,r=c;r<=s;++r)if(A.iV(a,b,r))return r
return-1},
BI(a,b,c){var s
for(s=c-b.length;s>=0;--s)if(A.iV(a,b,s))return s
return-1},
iV(a,b,c){var s,r,q=b.length,p=a.length
if(c+q>p)return!1
for(s=0;s<q;++s){r=c+s
if(!(r>=0&&r<p))return A.a(a,r)
if(a[r]!==b.charCodeAt(s))return!1}return!0},
ak(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.bv()}},
aY(a,b){return A.ap(a,16,new A.tn(a,b),t.V)},
iQ(a,b){var s=a.a.j("FPDF_GetSecurityHandlerRevision",A.b([a.b],t.a),t.S),r=s>=3?3388:60
return s>=0&&(b&r)!==r},
xu(a){var s=a.a,r=a.b,q=t.a,p=t.S,o=s.j("FPDF_GetSecurityHandlerRevision",A.b([r],q),p),n=o>=3?2052:4
return o<0||(s.j("FPDF_GetDocPermissions",A.b([r],q),p)&n)===n},
BW(a,b){var s
try{A.ax(a,new A.ba(b.a,null)).bv()
return!1}catch(s){if(A.az(s) instanceof A.P)return!0
else throw s}},
Da(a,b){return A.ak(A.ax(a,b),new A.rM(a,b),t.G)},
P:function P(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ba:function ba(a,b){this.a=a
this.b=b},
W:function W(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0},
jO:function jO(a,b,c){this.a=a
this.b=b
this.c=c},
jQ:function jQ(a,b){this.a=a
this.b=b},
jP:function jP(a){this.a=a},
tn:function tn(a,b){this.a=a
this.b=b},
rM:function rM(a,b){this.a=a
this.b=b},
rN:function rN(a,b){this.a=a
this.b=b},
ue(a){var s,r,q
a.toString
t.f.a(a)
s=a.h(0,"pixels")
s.toString
t.p.a(s)
r=a.h(0,"width")
r.toString
r=B.c.B(A.aj(r))
q=a.h(0,"height")
q.toString
return new A.b3(s,r,B.c.B(A.aj(q)))},
xK(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=c.a
k.c=p
o=k.b=c.b
n=k.a=c.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.f(B.ar)
m=t.a
l=t.S
r=j.j("FPDFPageObj_NewImageObj",A.b([a.b],m),l)
q=!1
try{A.ap(j,s,new A.rK(k,j,s,r),t.P)
A.ib(j,d,new A.rL(j,r),l)
j.j("FPDFPage_InsertObject",A.b([b,A.m(r)],m),t.n)
q=!0}finally{if(!q)j.j("FPDFPageObj_Destroy",A.b([A.m(r)],m),t.n)}},
xV(a,b){return A.ak(A.e9(a.a),new A.t5(a,b),t.S)},
pa(a,b,c){var s=t.S,r=a.j("FPDF_NewFormObjectFromXObject",A.b([b],t.a),s)
A.ib(a,c,new A.pb(a,r),s)
return r},
xJ(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=t.a,a5=t.S,a6=a3.j("FPDFPage_CreateAnnot",A.b([a8,13],a4),a5)
if(J.D(a6,0))throw A.f(B.X)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=b0
h=J.aa(m)===6
if(h){s=J.X(m,0)
r=J.X(m,1)
q=J.X(m,2)
p=J.X(m,3)
o=J.X(m,4)
n=J.X(m,5)}if(!h){a5=A.M("Pattern matching error")
throw A.f(a5)}h=o
g=o
f=s
if(typeof g!=="number")return g.O()
if(typeof f!=="number")return A.C(f)
e=o
d=q
if(typeof e!=="number")return e.O()
if(typeof d!=="number")return A.C(d)
c=o
b=s
if(typeof c!=="number")return c.O()
if(typeof b!=="number")return A.C(b)
a=q
if(typeof a!=="number")return A.C(a)
a0=t.u
a1=A.b([h,g+f,e+d,c+b+a],a0)
B.a.aZ(a1)
l=a1
a=n
b=n
c=r
if(typeof b!=="number")return b.O()
if(typeof c!=="number")return A.C(c)
d=n
e=p
if(typeof d!=="number")return d.O()
if(typeof e!=="number")return A.C(e)
f=n
g=r
if(typeof f!=="number")return f.O()
if(typeof g!=="number")return A.C(g)
h=p
if(typeof h!=="number")return A.C(h)
a2=A.b([a,b+c,d+e,f+g+h],a0)
B.a.aZ(a2)
k=a2
j=!J.D(A.ib(a3,A.b([J.da(l),J.tY(k),J.tY(l),J.da(k)],a0),new A.rJ(a3,a6),a5),0)&&a3.j("FPDFAnnot_SetFlags",A.b([A.m(a6),196],a4),a5)!==0
if(!j)throw A.f(B.X)
i=A.pa(a3,a9,b0)
if(a3.j("FPDFAnnot_AppendObject",A.b([A.m(a6),A.m(i)],a4),a5)===0){a3.j("FPDFPageObj_Destroy",A.b([A.m(i)],a4),t.n)
throw A.f(B.X)}}finally{a3.j("FPDFPage_CloseAnnot",A.b([A.m(a6)],a4),t.n)}},
iW(a,b,c){var s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnot",A.b([b,c],s),r)
if(J.D(q,0))return!1
try{r=a.j("FPDFAnnot_GetSubtype",A.b([A.m(q)],s),r)
return r===20}finally{a.j("FPDFPage_CloseAnnot",A.b([A.m(q)],s),t.n)}},
uP(a,b,c){var s,r=null,q=A.ap(a,16,new A.qH(a,b),t.H),p=J.w(q),o=p.gl(q)===4,n=r,m=r,l=r
if(o){s=p.h(q,0)
n=p.h(q,1)
m=p.h(q,2)
l=p.h(q,3)}else s=r
if(!o)throw A.f(A.M("Pattern matching error"))
return c.by(s,l,m,n)},
rE(a,b){var s=t.S
return A.cO(a.j("FPDFPage_GetAnnotCount",A.b([b],t.a),s),s).J(0,new A.rF(a,b))},
uL(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.j("FPDFPage_GetAnnotCount",A.b([b],s),r)-1;q>=0;--q)if(c.$1(q))a.j("FPDFPage_RemoveAnnot",A.b([b,q],s),r)},
wW(a,b,c){var s,r,q,p,o
for(s=c.gq(c),r=t.a,q=t.S,p=t.n;s.k();){o=a.j("FPDFPage_GetAnnot",A.b([b,s.gn()],r),q)
a.j("FPDFAnnot_SetFlags",A.b([o,(a.j("FPDFAnnot_GetFlags",A.b([o],r),q)|2)>>>0],r),q)
a.j("FPDFPage_CloseAnnot",A.b([o],r),p)}},
xF(a,b,c){var s=a.a
if(!a.Z(b,new A.rw(s),t.y))return
A.ak(A.e9(s),new A.rx(s,b,a,c),t.P)},
xz(a,b,c,d,e){var s=c.a
c.Z(d,new A.qU(e,s,a.Z(b,new A.qV(s,a,e),t.iU),c),t.P)},
xC(a,b){a.Z(b,new A.r9(a.a),t.P)},
y4(a,b){var s=a.length
return s===b.length&&A.cO(s,t.S).Y(0,new A.tx(a,b))},
uS(a,b,c,d,e){var s=b*c*4
return A.ap(a,s,new A.r1(e,a,s,b,c,d),t.C)},
v2(a){var s,r,q,p,o,n,m,l,k,j,i=new Uint32Array(1e4)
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
xL(a,b){return A.cO(1e4,t.S).Y(0,new A.rP(a,b))},
hl(a,b,c){return a.Z(b,new A.r3(a,0,c),t.p)},
uT(a,b,c,d){return A.xB(a,new A.r2(a,b,B.b.af(-c,4),d))},
xB(a,b){var s=a.a
return A.ap(s,144e4,new A.r4(s,b),t.p)},
b3:function b3(a,b,c){this.a=a
this.b=b
this.c=c},
jY:function jY(a){this.a=a},
rK:function rK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rL:function rL(a,b){this.a=a
this.b=b},
t5:function t5(a,b){this.a=a
this.b=b},
t4:function t4(a,b,c){this.a=a
this.b=b
this.c=c},
pb:function pb(a,b){this.a=a
this.b=b},
rJ:function rJ(a,b){this.a=a
this.b=b},
qH:function qH(a,b){this.a=a
this.b=b},
rF:function rF(a,b){this.a=a
this.b=b},
rw:function rw(a){this.a=a},
rx:function rx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rs:function rs(a,b,c){this.a=a
this.b=b
this.c=c},
rt:function rt(a,b){this.a=a
this.b=b},
rr:function rr(a,b,c){this.a=a
this.b=b
this.c=c},
ru:function ru(a){this.a=a},
rv:function rv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rp:function rp(a,b){this.a=a
this.b=b},
rq:function rq(a,b){this.a=a
this.b=b},
qV:function qV(a,b,c){this.a=a
this.b=b
this.c=c},
qW:function qW(a){this.a=a},
qT:function qT(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
qU:function qU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qS:function qS(a,b){this.a=a
this.b=b},
r9:function r9(a){this.a=a},
tx:function tx(a,b){this.a=a
this.b=b},
r1:function r1(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
rP:function rP(a,b){this.a=a
this.b=b},
r3:function r3(a,b,c){this.a=a
this.b=b
this.c=c},
r2:function r2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
r4:function r4(a,b){this.a=a
this.b=b},
CQ(a,b,c){return A.ak(A.ax(a,b),new A.qZ(c,a),t.p)},
qZ:function qZ(a,b){this.a=a
this.b=b},
qY:function qY(a,b,c){this.a=a
this.b=b
this.c=c},
qX:function qX(a,b,c){this.a=a
this.b=b
this.c=c},
zs(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
a.toString
s=t.j
s.a(a)
r=J.w(a)
q=r.gl(a)===3
p=d
o=d
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=d
if(!q)throw A.f(A.M("Pattern matching error"))
n.toString
r=B.c.B(A.aj(n))
q=A.Y(t.S)
p.toString
m=J.r(s.a(p))
while(m.k()){l=m.gn()
l.toString
q.p(0,B.c.B(A.aj(l)))}m=A.b([],t.nQ)
o.toString
k=J.r(s.a(o))
j=t.u
while(k.k()){i=k.gn()
h=A.b([],j)
i.toString
s.a(i)
g=J.w(i)
f=g.h(i,0)
f.toString
f=J.r(s.a(f))
while(f.k()){e=f.gn()
e.toString
h.push(A.aj(e))}f=A.ue(g.h(i,1))
m.push(new A.eq(g.h(i,2)==null?d:A.zO(g.h(i,2)),f,h))}return new A.dn(r,q,m)},
CV(a,b,c){var s=A.wm(),r=A.x(t.S,t.db),q=A.ak(A.ax(a,b),new A.rb(b,c,r,a,s),t.eu),p=q.a,o=s.a,n=A.CB(p,s,q.b?A.BK(a,b,p,o):A.xc(p,o))
A.uy(a,new A.ba(n,b.b),r)
return n},
Dr(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g="pictures",f=A.Dt(a,b,c),e=A.b([],t.lP),d=f.h(0,"lines")
d.toString
s=t.j
d=J.r(s.a(d))
r=t.f
while(d.k()){q=d.gn()
q.toString
e.push(r.a(q))}d=t.b8
p=A.b([],d)
for(o=e.length,n=t.L,m=t.S,l=t.H,k=0;k<e.length;e.length===o||(0,A.u)(e),++k){q=e[k]
j=q.h(0,"isLevel")
j.toString
if(A.bb(j)){j=q.h(0,"ids")
j.toString
n.a(j)
i=A.ua(m)
i.A(0,j)
j=q.h(0,"box")
j.toString
p.push(new A.dL(l.a(j),i))}}o=f.h(0,g)
o.toString
s.a(o)
h=A.u5(new A.N(e,t.ow.a(new A.th()),t.oy),r)
d=A.b([],d)
e=p.length
if(e!==0)for(e=A.i4([0,e/2|0,e-1],m),e=A.aN(e,e.r,e.$ti.c),s=e.$ti.c;e.k();){l=e.d
if(l==null)l=s.a(l)
if(l>>>0!==l||l>=p.length)return A.a(p,l)
d.push(p[l])}if(h!=null){e=h.h(0,"ids")
e.toString
d.push(new A.dL(B.az,A.aS(n.a(e),m)))}e=J.w(o)
if(e.ga2(o)){e=e.gD(o)
e.toString
e=r.a(e).h(0,"id")
e.toString
d.push(new A.dL(B.az,A.i4([A.m(e)],m)))}if(d.length===0||A.AF(a,b,c,d))return f
e=A.bu(f,t.N,t.X)
e.m(0,"canEdit",!1)
e.m(0,"isScan",!1)
e.m(0,"lines",B.a4)
e.m(0,g,B.a4)
return e},
AF(a,b,c,d){return A.ak(A.ax(a,b),new A.ne(b,c,d,a),t.y)},
wE(b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=b8.a,b3=A.xc(b6,b2),b4=t.S,b5=A.x(b4,b4)
for(s=t.jT,r=A.a0(b3,0,s),q=J.r(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>"));r.k();){o=r.c
o=o>=0?new A.v(p+o,q.gn()):A.q(A.G())
b5.m(0,-o.a-1,o.b.c)}r=b6.b
n=b3.length+new A.a8(r,A.h(r).i("a8<1>")).W(0,B.ab)+1
m=n+1
q=A.eD(b8.b.h(0,b7),b5)
q.toString
p=t.G
o=t.N
l=t.X
q=A.bu(p.a(q),o,l)
q.bV(0,new A.n3())
for(k=t.f,j=b6.a,i=0;i<4;++i){h=B.cC[i]
g=q
f=0
for(;;){if(!(k.b(g)&&f<100))break
e=g.h(0,h)
if(e!=null){q.m(0,h,e)
break}g=g.h(0,"Parent")
if(g instanceof A.y){d=g.a
if(r.v(d)){d=r.h(0,d)
d.toString
d=new A.a3(j,d)
d.t()
d.t()
d.t()
d=d.V()
g=d}else g=null}++f}}q.m(0,"Parent",new A.y(m))
d=A.x(b4,t._)
c=new A.c3(d)
c.aD(0,b7,q)
b=t.K
c.aD(0,n,A.ae(["Type","/Catalog","Pages",new A.y(m)],o,b))
c.aD(0,m,A.ae(["Type","/Pages","Count","1","Kids",A.b([new A.y(b7)],t.cH)],o,b))
b=A.x(b4,t.du)
for(s=A.a0(b3,0,s),a=J.r(s.a),a0=s.b,s=new A.z(a,a0,A.h(s).i("z<1>"));s.k();){a1=s.c
a1=a1>=0?new A.v(a0+a1,a.gn()):A.q(A.G())
a2=a1.a
a3=a1.b
a4=a3.a
if(!(a2>=0&&a2<b2.length))return A.a(b2,a2)
a1=A.eD(b2[a2].b,b5)
a1.toString
p.a(a1)
a5=A.cS(o,l)
a5.A(0,a1)
a5.m(0,"Filter",a3.b)
a5.m(0,"Length",""+a4.length)
b.m(0,a3.c,new A.em(a4,a5))}a6=A.i4([b7,m],b4)
a7=[q]
for(b2=t.j,b4=b6.c,b5=t.h;s=a7.length,s!==0;){if(0>=s)return A.a(a7,-1)
a8=a7.pop()
if(k.b(a8))B.a.A(a7,a8.gaG())
else if(b2.b(a8))B.a.A(a7,a8)
else if(a8 instanceof A.y&&a6.p(0,a8.a)){s=a8.a
a9=b.h(0,s)
if(a9!=null){a4=a9.a
b0=a9.b
c.b4(0,s,b0,a4)
a7.push(b0)
continue}if(r.v(s)){q=r.h(0,s)
q.toString
q=new A.a3(j,q)
q.t()
q.t()
q.t()
b1=q.V()}else b1=null
if(b1!=null)q=k.b(b1)&&B.e9.u(0,b1.h(0,"Type"))
else q=!0
if(q)continue
if(k.b(b1)&&J.D(b1.h(0,"Subtype"),"/Image")){q=A.ae(["Type","/XObject","Subtype","/Image","Width","1","Height","1","BitsPerComponent","8","ColorSpace","/DeviceGray"],o,l)
p=A.cS(o,l)
p.A(0,q)
p.m(0,"Length","1")
c.b4(0,s,p,new Uint8Array(1))
continue}q=r.h(0,s)
q.toString
p=b4.h(0,s)
p.toString
d.m(0,s,A.b([A.a2(j,q,p)],b5))
a7.push(b1)}}return c.aS(A.ae(["Root",new A.y(n)],o,l))},
cA(a){return new A.P(B.aj,null,null,null,B.h,a)},
wm(){var s=t.S,r=t.gi
return new A.iz(A.b([],t.jY),A.x(s,t.X),new A.i2(A.x(s,r),A.Y(s),A.Y(s),A.Y(s),A.x(s,r),A.x(s,r)))},
xh(a,b){var s,r,q
try{r=A.uc(a,b,null)
return r}catch(q){r=A.az(q)
if(r instanceof A.ar){s=r
throw A.f(A.cA(s.a))}else throw q}},
wJ(d9,e0,e1,e2,e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Properties",d0="Font",d1="FPDF_GetSecurityHandlerRevision",d2="Resources",d3="Its lists hold locked text.",d4={},d5=d9.a,d6=d5,d7=A.eC(d6,e0),d8=e5.b
if(d8.ga2(d8)&&!A.uZ(d6,e1,d7))throw A.f(A.cA("The page is drawn in another way than its instructions say."))
if(d8.J(0,new A.ni(d7)))throw A.f(B.aV)
l=A.Cy(d6,e2,e1,d7,d8)
k=e3.h(0,e4)
k.toString
j=t.G
j.a(k)
i=t.N
h=t.X
s=A.bu(k,i,h)
if(d8.ga2(d8)){g=s
f=J.a7(g)
f.ai(g,"Thumb")
f.ai(g,"PieceInfo")}g=A.x(i,h)
f=e1.c
e=f.h(0,"XObject")
if(e instanceof A.y)e=e2.h(0,e.a)
if(j.b(e))g.A(0,e)
d=A.xQ(e3,k)
c=new A.no(e3,d)
b=c.$1(c9)
a=c.$1(d0)
a0=A.BT(e2,e1,d8)
a1=A.xU(e1,d8).bx(a0)
j=e6.c
j.e.m(0,e4,a1)
a2=!A.xI(e2,f)
f=A.Y(i)
for(a3=d8.gq(d8),a4=e1.b;a3.k();){a5=a3.gn()
if(a5>>>0!==a5||a5>=a4.length)return A.a(a4,a5)
a6=a4[a5].x
if(a6!=null){a5=a2&&!a1.u(0,a6)
a7=a6}else{a7=c8
a5=!1}if(a5)f.p(0,a7)}for(a3=A.aN(f,f.r,f.$ti.c),a4=a3.$ti.c,a5=j.b;a3.k();){a8=a3.d
a9=g.ai(0,a8==null?a4.a(a8):a8)
if(a9 instanceof A.y)a5.p(0,a9.a)}for(a3=A.aN(a0,a0.r,A.h(a0).c),a4=a3.$ti.c,a5=j.c;a3.k();){a8=a3.d
b0=b.ai(0,a8==null?a4.a(a8):a8)
if(b0 instanceof A.y)a5.p(0,b0.a)}b1=A.BX(e1,d8)
for(a3=A.aN(b1,b1.r,A.h(b1).c),a4=a3.$ti.c,a5=j.d;a3.k();){a8=a3.d
b2=A.xO(d0,a.ai(0,a8==null?a4.a(a8):a8))
if(b2!=null)a5.p(0,b2)}j.f.m(0,e4,A.uV(e1,d8))
d4.a=b1.a!==0
j.a.m(0,e4,A.BQ(e2,e1,d8))
b3=new A.dG($.dV())
j=e5.c
if(j.length===0)b3.p(0,l)
else{b4={}
b5=A.aY(d6,e0)
b3.p(0,B.p.ae(e1.d))
b3.p(0,l)
b3.p(0,B.p.ae(e1.e))
b4.a=0
for(a3=j.length,b6=0;b6<j.length;j.length===a3||(0,A.u)(j),++b6){a4=j[b6]
b7=a4.c
b8=a4.a
do a7="New"+b4.a++
while(g.v(a7))
g.m(0,a7,A.Ao(e6,a4.b))
a4=J.w(b7)
a5=a4.gl(b7)===4
b9=c8
c0=c8
c1=c8
if(a5){c2=a4.h(b7,0)
b9=a4.h(b7,1)
c0=a4.h(b7,2)
c1=a4.h(b7,3)}else c2=c8
if(!a5)throw A.f(A.M("Pattern matching error"))
a4=b5.bC(c2,b9,c0,c1)
a5=A.E(a4)
a8=a5.i("n(1)").a(new A.nj())
c3=b8==null||b8.Q.length===0?c8:A.DO(b8,b7,b5,new A.nk(b4,d4,a,e6))
c4=c3==null
c5=c4?c8:c3.b
if(c5==null)c5=""
a5=new A.S(a4,a8,a5.i("S<1,n>")).ap(0," ")
a4=c4?c8:c3.a
if(a4==null)a4=""
b3.p(0,B.p.ae(c5+"q "+a5+" cm /"+a7+" Do Q\n"+a4))}}J.cE(s,"Contents",e6.aD(0,A.x(i,h),b3.bm()))
if(j.length!==0||f.a!==0||a0.a!==0||b1.a!==0){f=d9.b
a3=t.a
a4=t.S
if(d5.j(d1,A.b([f],a3),a4)>=0&&!k.v(d2)||k.h(0,d2) instanceof A.y)if(d5.j(d1,A.b([f],a3),a4)>=0&&A.uD(d))throw A.f(A.cA(d3))
for(k=[new A.v(d0,d4.a),new A.v(c9,a0.a!==0)],a5=k.length,b6=0;b6<a5;++b6){a8=k[b6]
c6=a8.a
if(a8.b&&d5.j(d1,A.b([f],a3),a4)>=0&&d.h(0,c6) instanceof A.y&&A.uD(c.$1(c6)))throw A.f(A.cA(d3))}k=A.bu(d,i,h)
k.m(0,"XObject",g)
if(d4.a)k.m(0,d0,a)
if(a0.a!==0)k.m(0,c9,b)
J.cE(s,d2,k)}if(d8.ga2(d8))try{d8=A.aY(d6,e0)
r=A.b([],t.nk)
for(k=j.length,b6=0;b6<j.length;j.length===k||(0,A.u)(j),++b6){q=j[b6]
p=null
o=q
p=o.a
n=p
if(n!=null)J.aQ(r,n)}A.CJ(e6.b,e3,d8,r,e4,s,e2,new A.nl(d6,e0,e5,e1))}catch(c7){r=A.az(c7)
if(r instanceof A.ar){m=r
throw A.f(A.cA(m.a))}else throw c7}e6.b.m(0,e4,s)},
uD(a){var s
A:{if(t.f.b(a)){s=a.gaG()
s=s.J(s,A.xX())
break A}if(t.j.b(a)){s=J.b7(a,A.xX())
break A}if(typeof a=="string"){s=B.f.d7(a,"(")||B.f.d7(a,"<")
break A}s=!1
break A}return s},
BX(a,b){var s,r,q,p,o,n,m,l=A.Y(t.N)
for(s=b.gq(b),r=a.b;s.k();){q=s.gn()
if(q>>>0!==q||q>=r.length)return A.a(r,q)
p=r[q]
o=p.gcj()
n=null
q=!1
m=p.y
if(m!=null){n=m==null?A.am(m):m
q=o.J(0,new A.pd(a))}if(q)l.p(0,n)}return l.a===0?l:l.bx(A.uV(a,b))},
x9(a,b){var s,r,q,p=A.Y(t.S)
for(s=b.gq(b),r=a.b;s.k();){q=s.gn()
if(q>>>0!==q||q>=r.length)return A.a(r,q)
p.A(0,r[q].gcj())}s=p.$ti
r=s.i("cd<1,bs>")
return new A.N(new A.cd(p,s.i("bs(1)").a(new A.p6(a)),r),r.i("k(e.E)").a(new A.p7()),r.i("N<e.E>"))},
BQ(a,b,c){var s,r,q,p,o,n,m,l,k=t.N,j=A.Y(k)
for(s=A.x9(b,c),r=J.r(s.a),s=new A.by(r,s.b,s.$ti.i("by<1>")),q=b.a.a;s.k();){p=r.gn().b
if(B.a.gH(p).a===B.K){o=A.wS(a,b,B.a.gH(p)).h(0,"MCID")
if(typeof o=="string")j.p(0,o)
else j.A(0,A.Y(k))}else for(n=0;m=n+1,m<B.a.gH(p).d.length;n+=2){l=B.a.gH(p).d
if(!(n<l.length))return A.a(l,n)
l=l[n]
if(B.k.ad(A.a2(q,l.b,l.c))==="/MCID"){l=B.a.gH(p).d
if(!(m<l.length))return A.a(l,m)
m=l[m]
j.p(0,B.k.ad(A.a2(q,m.b,m.c)))}}}return j},
BT(a,b,c){var s,r,q,p,o,n,m,l=A.aS(A.x9(b,c),t.a7),k=new A.p8(b),j=t.N,i=A.Y(j)
for(s=b.a.gb6(),r=s.length,q=0;q<s.length;s.length===r||(0,A.u)(s),++q){p=s[q]
if(!l.u(0,p)){o=k.$1(p)
if(o!=null)i.p(0,o)}}j=A.Y(j)
for(l=A.aN(l,l.r,A.h(l).c),s=l.$ti.c;l.k();){r=l.d
if(r==null)r=s.a(r)
if(A.xs(a,b,r)!=null){n=k.$1(r)
if(n!=null){r=!i.u(0,n)
m=n}else{m=null
r=!1}if(r)j.p(0,m)}}return j},
wS(a,b,c){var s,r,q,p=b.c.h(0,"Properties")
if(p instanceof A.y)p=a.h(0,p.a)
s=t.f
if(s.b(p)){r=p.h(0,B.f.aB(B.k.ad(A.a2(b.a.a,c.b,c.c)),1))
q=r instanceof A.y?a.h(0,r.a):r}else q=null
return s.b(q)?q:B.cQ},
Ao(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=b.a,g=b.b,f=b.c
if(g<=0||f<=0||h.length!==g*f*4)throw A.f(B.ar)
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
p[n]=l}i=B.e.J(p,new A.mU())?a.aD(0,A.xe(g,f,"/DeviceGray"),p):null
s=A.bu(A.xe(g,f,"/DeviceRGB"),t.N,t.X)
if(i!=null)s.m(0,"SMask",i)
return a.aD(0,s,q)},
xe(a,b,c){return A.ae(["Type","/XObject","Subtype","/Image","Width",""+a,"Height",""+b,"BitsPerComponent","8","ColorSpace",c],t.N,t.X)},
Cy(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a9.a,a2=a9.b,a3=A.b([],t.hR),a4=t.S,a5=A.Y(a4),a6=A.Y(a4)
for(a4=A.tO(a9),s=a4.length,r=0;r<a4.length;a4.length===s||(0,A.u)(a4),++r){q={}
p=a4[r]
q.a=null
p=p.a
o=p[1]
q.a=p[3]
n=p[4]
m=p[0]
if(!b1.iY(o))continue
a6.A(0,o)
p=B.a.h(a2,J.da(o)).gcj()
a5.A(0,p.dc(0,p.$ti.i("k(Z.E)").a(new A.qB(q))))
B.a.p(a3,new A.cx(m,n," "))}for(a4=b1.bx(a6),a4=A.aN(a4,a4.r,A.h(a4).c),s=t.s,p=a4.$ti.c,l=a1.a;a4.k();){k=a4.d
if(k==null)k=p.a(k)
if(k>>>0!==k||k>=a2.length)return A.a(a2,k)
j=a2[k]
i=j.a
h=i.a
g=i.b
a5.A(0,j.gcj())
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
f.push(d+" Tw "+B.k.ad(A.a2(l,c.b,c.c))+" Tc T*")}if(j.b&&j.f)f.push(A.Cv(a7,b0,a2,k))
B.a.p(a3,new A.cx(i.d,i.c," "+B.a.ap(f," ")+" "))}for(a4=A.aN(a5,a5.r,a5.$ti.c),s=a4.$ti.c;a4.k();){p=a4.d
if(p==null)p=s.a(p)
k=a1.gb6()
if(p>>>0!==p||p>=k.length)return A.a(k,p)
b=A.xs(a8,a9,k[p])
if(b!=null)B.a.p(a3,b)}B.a.a1(a3,new A.qC())
a=new A.dG($.dV())
for(a4=a3.length,a0=0,r=0;r<a3.length;a3.length===a4||(0,A.u)(a3),++r,a0=m){s=a3[r]
m=s.a
a.p(0,A.a2(l,a0,s.b))
a.p(0,B.p.ae(s.c))}a.p(0,A.a2(l,a0,null))
return a.bm()},
Cv(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="Pattern matching error",e=a0+1,d=c.length
for(;;){if(e<d){if(!(e>=0))return A.a(c,e)
s=!c[e].b}else s=!1
if(!s)break;++e}if(e===d)throw A.f(B.bU)
if(!(a0>=0&&a0<b.length))return A.a(b,a0)
r=A.ho(a,b[a0])
d=J.w(r)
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
m=A.ho(a,b[e])
d=J.w(m)
s=d.gl(m)===6
if(s){l=d.h(m,4)
k=d.h(m,5)}else{k=g
l=k}if(!s)throw A.f(A.M(f))
if(!(a0<b.length))return A.a(b,a0)
j=A.ry(a,b[a0])
if(!(e<b.length))return A.a(b,e)
i=A.ry(a,b[e])
if(typeof n!=="number")return n.a7()
if(typeof q!=="number")return q.a7()
h=n*n+q*q
d=!0
if(h!==0)if(j!==0){if(!(a0<c.length))return A.a(c,a0)
d=c[a0].c===0}if(d)throw A.f(A.cA("The text has no size."))
if(typeof l!=="number")return l.aC()
if(typeof p!=="number")return A.C(p)
if(typeof k!=="number")return k.aC()
if(typeof o!=="number")return A.C(o)
d=c.length
if(!(a0<d))return A.a(c,a0)
s=c[a0]
if(!(e<d))return A.a(c,e)
return"["+B.c.aF(-((l-p)*n+(k-o)*q)/h/j*1000+s.d-s.e*i*c[e].c/(j*s.c),3)+"] TJ"},
xs(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(c.a!=="BDC"||c.b.length<2)return null
s=b.a
r=B.a.gH(c.b)
if(A.xN(s,c))return new A.cx(r.c,r.b,"<<>>")
if(r.a===B.K){q=A.wS(a,b,r)
if(!B.br.J(0,new A.qA(q)))return null
p=q.h(0,"MCID")
o=typeof p=="string"?"<</MCID "+p+">>":"<<>>"
return new A.cx(r.c,r.b,o)}o=A.b([],t.s)
for(n=r.d,m=s.a,l=0;k=l+1,j=n.length,k<j;l+=2){if(!(l<j))return A.a(n,l)
j=n[l]
if(!B.br.u(0,B.k.ad(A.a2(m,j.b,j.c)))){if(!(l<n.length))return A.a(n,l)
j=n[l]
j=B.k.ad(A.a2(m,j.b,j.c))
if(!(k<n.length))return A.a(n,k)
k=n[k]
o.push(j+" "+B.k.ad(A.a2(m,k.b,k.c)))}}if(o.length===(j/2|0))return null
return new A.cx(r.c,r.b,"<<"+B.a.ap(o," ")+">>")},
xc(a,b){var s,r,q,p,o=a.b,n=new A.a8(o,A.h(o).i("a8<1>")).W(0,B.ab)+1
o=A.b([],t.gY)
for(s=A.a0(b,0,t.du),r=J.r(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.G())
o.push(new A.eo(p.b.a,"/FlateDecode",n+p.a))}return o},
BK(a,b,c,d){return A.ak(A.ax(a,b),new A.p4(a,d,c),t.jZ)},
As(a){var s,r,q,p="0123456789ABCDEF",o=a.length,n=o*2,m=new Uint8Array(n)
for(s=0;s<o;++s){r=s*2
q=a[s]>>>4
if(!(q<16))return A.a(p,q)
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q);++r
q=a[s]
if(!(r<n))return A.a(m,r)
m[r]=p.charCodeAt(q&15)}return B.k.ad(m)},
CB(a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=t.S,a1=A.x(a0,a0)
for(s=t.jT,r=A.a0(a4,0,s),q=J.r(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>"));r.k();){o=r.c
o=o>=0?new A.v(p+o,q.gn()):A.q(A.G())
a1.m(0,-o.a-1,o.b.c)}r=t.X
q=A.x(a0,r)
for(p=a3.b,p=new A.aJ(p,A.h(p).i("aJ<1,2>")).gq(0);p.k();){o=p.d
q.m(0,o.a,A.eD(o.b,a1))}p=t.G
o=A.x(a0,p)
for(s=A.a0(a4,0,s),n=J.r(s.a),m=s.b,s=new A.z(n,m,A.h(s).i("z<1>")),l=a3.a,k=t.N;s.k();){j=s.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.G())
i=j.a
h=j.b
if(!(i>=0&&i<l.length))return A.a(l,i)
j=A.eD(l[i].b,a1)
j.toString
p.a(j)
g=A.cS(k,r)
g.A(0,j)
g.m(0,"Filter",h.b)
g.m(0,"Length",""+h.a.length)
o.m(0,h.c,g)}a1=A.x(a0,t._)
f=new A.c3(a1)
e=A.Y(a0)
a0=a2.d
a0===$&&A.j()
d=[a0]
for(s=t.j,r=t.f,p=a2.b,n=a2.a;m=d.length,m!==0;){if(0>=m)return A.a(d,-1)
c=d.pop()
if(r.b(c))B.a.A(d,c.gaG())
else if(s.b(c))B.a.A(d,c)
else if(c instanceof A.y&&e.p(0,c.a)){b=c.a
m=o.h(0,b)
if(m==null)if(q.v(b))m=q.h(0,b)
else if(p.v(b)){m=p.h(0,b)
m.toString
m=new A.a3(n,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null
d.push(m)}}for(s=new A.a1(p,p.r,p.e,A.h(p).i("a1<1>")),r=a2.c,m=t.h;s.k();){l=s.d
if(!e.u(0,l))continue
if(q.v(l))f.aD(0,l,q.h(0,l))
else{k=p.h(0,l)
k.toString
j=r.h(0,l)
j.toString
a1.m(0,l,A.b([A.a2(n,k,j)],m))}}for(a1=J.r(a4);a1.k();){s=a1.gn()
b=s.c
a=s.a
if(e.u(0,b))f.b4(0,b,o.h(0,b),a)}return f.aS(a0)},
uz(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.S,a0=A.Y(a)
for(s=A.a0(A.eC(a1,a2),0,a),r=J.r(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),p=a3.b;s.k();){o=s.c
o=o>=0?new A.v(q+o,r.gn()):A.q(A.G())
if(p.u(0,o.a))a0.p(0,o.b)}n=A.aY(a1,a2).gjH()
s=t.cR
r=A.b([],s)
for(q=t.a,m=0;m<a1.j("FPDFPage_CountObjects",A.b([a2],q),a);++m){l=a1.j("FPDFPage_GetObject",A.b([a2,m],q),a)
p=a0.u(0,l)
if(!p){p=a1.j("FPDFPageObj_GetType",A.b([l],q),a)
r.push(new A.d1(A.bO(a1,l),p))}}for(a=a3.c,a0=a.length,q=t.u,k=0;k<a.length;a.length===a0||(0,A.u)(a),++k){p=a[k]
j=p.c
i=p.a
p=A.b([],s)
o=J.w(j)
h=n.$4(o.h(j,0),o.h(j,1),o.h(j,2),o.h(j,3))
o=J.w(h)
if(o.gl(h)===6){g=o.h(h,0)
f=o.h(h,1)
e=o.h(h,2)
d=o.h(h,3)
c=o.h(h,4)
b=o.h(h,5)
p.push(new A.d1(A.b([c+Math.min(g,0)+Math.min(e,0),b+Math.min(f,0)+Math.min(d,0),c+Math.max(g,0)+Math.max(e,0),b+Math.max(f,0)+Math.max(d,0)],q),3))}if(i!=null)for(m=0;m<B.c.aW(A.wK(i).length/255);++m)p.push(new A.d1(null,1))
B.a.A(r,p)}return r},
uy(a,b,c){return A.ak(A.ax(a,b),new A.nE(c,a),t.o)},
CU(a,b,c,d,e,f){return A.ak(A.ax(a,b),new A.r8(c,a,d,e,f),t.C)},
dn:function dn(a,b,c){this.a=a
this.b=b
this.c=c},
rb:function rb(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ra:function ra(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
th:function th(){},
ne:function ne(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nc:function nc(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
nd:function nd(a,b){this.a=a
this.b=b},
n3:function n3(){},
iz:function iz(a,b,c){this.a=a
this.b=b
this.c=c},
ni:function ni(a){this.a=a},
no:function no(a,b){this.a=a
this.b=b},
nj:function nj(){},
nk:function nk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nl:function nl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pd:function pd(a){this.a=a},
p6:function p6(a){this.a=a},
p7:function p7(){},
p8:function p8(a){this.a=a},
mU:function mU(){},
qB:function qB(a){this.a=a},
qC:function qC(){},
qA:function qA(a){this.a=a},
p4:function p4(a,b,c){this.a=a
this.b=b
this.c=c},
p3:function p3(a,b){this.a=a
this.b=b},
p1:function p1(a,b){this.a=a
this.b=b},
p2:function p2(a,b){this.a=a
this.b=b},
nE:function nE(a,b){this.a=a
this.b=b},
nD:function nD(a,b){this.a=a
this.b=b},
nC:function nC(a,b){this.a=a
this.b=b},
nB:function nB(a,b){this.a=a
this.b=b},
r8:function r8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
r6:function r6(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
r7:function r7(a){this.a=a},
r5:function r5(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bT:function bT(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
eC(a,b){var s,r,q,p,o,n=A.b([],t.t)
for(s=t.a,r=t.S,q=0;q<a.j("FPDFPage_CountObjects",A.b([b],s),r);++q){p=a.j("FPDFPage_GetObject",A.b([b,q],s),r)
o=B.e1.u(0,a.j("FPDFPageObj_GetType",A.b([p],s),r))
if(o)n.push(p)}return n},
bO(a,b){return A.ap(a,16,new A.qI(a,b),t.H)},
ho(a,b){return A.ap(a,24,new A.t3(a,b),t.H)},
ry(a,b){return A.ap(a,4,new A.rz(a,b),t.i)},
y9(a,b,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="FPDFPageObj_GetType"
if(a1.gL(a1)||!A.uZ(a,a2,a0))return a1
s=A.tO(a2)
r=t.S
q=A.Y(r)
for(p=s.length,o=0;o<s.length;s.length===p||(0,A.u)(s),++o)q.A(0,s[o].a[1])
p=A.Y(r)
for(n=a1.gq(a1);n.k();){m=n.gn()
if(m>=0&&m<a0.length)p.p(0,m)}for(n=s.length,o=0;o<s.length;s.length===n||(0,A.u)(s),++o){m=s[o].a
if(J.b7(m[1],a1.gaX(a1)))p.A(0,m[1])}l=A.aY(a,b)
n=A.b([],t.t)
for(m=A.a0(a0,0,r),k=J.r(m.a),j=m.b,m=new A.z(k,j,A.h(m).i("z<1>")),i=t.a;m.k();){h=m.c
h=h>=0?new A.v(j+h,k.gn()):A.q(A.G())
g=h.a
f=h.b
if(!p.u(0,g)&&!q.u(0,g)&&a.j(c,A.b([f],i),r)===1)if(A.iS(a,l,f)===B.aa)n.push(g)}if(n.length===0){r=A.aS(a1,r)
r.A(0,p)
return r}m=A.aS(a1,r)
m.A(0,p)
k=A.Y(r)
for(j=A.aN(p,p.r,p.$ti.c),h=j.$ti.c;j.k();){e=j.d
if(e==null)e=h.a(e)
if(!q.u(0,e)){if(e>>>0!==e||e>=a0.length)return A.a(a0,e)
d=a.j(c,A.b([a0[e]],i),r)!==1}else d=!1
if(d)k.p(0,e)}m.A(0,A.Cq(a,a0,n,k))
m.A(0,A.AK(a,b,l,a0,n,p,q))
return m},
Cq(a,b,c,d){var s,r,q,p=A.b([],t.b)
for(s=A.aN(d,d.r,A.h(d).c),r=s.$ti.c;s.k();){q=s.d
if(q==null)q=r.a(q)
if(q>>>0!==q||q>=b.length)return A.a(b,q)
p.push(A.bO(a,b[q]))}s=A.E(c)
return new A.N(c,s.i("k(1)").a(new A.ql(a,b,p)),s.i("N<1>"))},
AK(a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null
if(!a7.J(0,new A.nK(a2,a5)))return B.L
s=A.uG(a2,a3,a4)
r=A.fg(a6,A.E(a6).c)
q=r.gaX(r)
r=t.v
p=A.b([],r)
o=A.b([],r)
for(r=t.S,n=A.a0(a5,0,r),m=J.r(n.a),l=n.b,n=new A.z(m,l,A.h(n).i("z<1>")),k=s==null,j=t.a;n.k();){i=n.c
i=i>=0?new A.v(l+i,m.gn()):A.q(A.G())
h=i.a
g=i.b
if(a2.j("FPDFPageObj_GetType",A.b([g],j),r)!==1)f=a1
else if(q.$1(h))f=o
else{i=a7.u(0,h)||a8.u(0,h)||A.iS(a2,a4,g)===B.al?p:a1
f=i}if(f!=null)B.a.p(f,A.iR(a2,a4,h,g,k?a1:s.h(0,g),!0))}e=A.iX(p,A.xl(a2,a3,a4))
d=new A.nN(e)
c=A.wj(o,d.$1(new A.nL(a7)))
if(k||e==null)b=a1
else{n=A.b([],t.bz)
for(m=d.$1(new A.nM(a7)),l=m.length,a=0;a<m.length;m.length===l||(0,A.u)(m),++a)n.push(c.fF(m[a]))
b=n}if(b==null||B.a.u(b,a1))throw A.f(B.bW)
r=A.Y(r)
for(n=b.length,a=0;a<b.length;b.length===n||(0,A.u)(b),++a){a0=b[a]
if(a0!=null)r.A(0,a0)}return r},
Dy(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="FPDFPageObj_GetType",a=A.aY(a2,a3),a0=A.eC(a2,a3),a1=A.uG(a2,a3,a)
if(a1==null)throw A.f(B.ew)
s=t.S
r=A.Y(s)
for(q=A.tO(a5),p=q.length,o=0;o<q.length;q.length===p||(0,A.u)(q),++o)r.A(0,q[o].a[1])
n=A.b([],t.v)
m=A.b([],t.cI)
q=t.b
l=A.b([],q)
k=A.b([],q)
for(q=A.a0(a0,0,s),p=J.r(q.a),j=q.b,q=new A.z(p,j,A.h(q).i("z<1>")),i=t.a;q.k();){h=q.c
h=h>=0?new A.v(j+h,p.gn()):A.q(A.G())
g=h.a
f=h.b
if(a2.j(b,A.b([f],i),s)!==1){if(r.u(0,g))continue
e=A.dR(a,A.bO(a2,f))
if(e!=null)B.a.p(a4.u(0,g)?l:k,e)}else if(r.u(0,g)||A.iS(a2,a,f)!==B.aa)if(a4.u(0,g))B.a.p(n,A.iR(a2,a,g,f,a1.h(0,f),!0))
else{h=a1.h(0,f)
B.a.p(m,h==null?B.ax:h)}}a1.a4(0,new A.ty(A.fg(a0,A.E(a0).c),a2,m))
for(d=0;d<a2.j("FPDFPage_CountObjects",A.b([a3],i),s);++d){f=a2.j("FPDFPage_GetObject",A.b([a3,d],i),s)
if(a2.j(b,A.b([f],i),s)!==5)continue
c=A.dR(a,A.bO(a2,f))
if(c!=null)B.a.p(k,c)}return A.zF(l,n,k,m)},
uZ(a,b,c){var s=b.b.length,r=c.length
return s===r&&A.cO(r,t.S).Y(0,new A.rQ(b,a,c))},
wV(a,b,c){return B.a.J(c,new A.ow(a,b,b.gbz()*b.gbk()))},
Dt(a,b,c){return A.ak(A.ax(a,b),new A.tr(c,b,a),t.G)},
CD(d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9="Pattern matching error",d0=A.x(t.S,t.G)
for(s=A.tO(d4),r=s.length,q=t.N,p=t.X,o=d2.d-d2.b,n=(d2.e&1)===0,m=d2.c-d2.a,l=0;l<s.length;s.length===r||(0,A.u)(s),++l){k=s[l].a
j=k[1]
i=k[2]
k=J.a7(j)
h=A.bO(d1,B.a.h(d3,k.gD(j)))
g=A.dR(d2,h)
if(g==null)continue
f=A.ho(d1,B.a.h(d3,k.gD(j)))
e=J.w(f)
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
a3=d2.aR(a0,a1)
a4=a3.a
a5=a3.b
if(typeof a0!=="number")return a0.O()
if(typeof a2!=="number")return A.C(a2)
if(typeof a1!=="number")return a1.O()
if(typeof c!=="number")return A.C(c)
a6=d2.aR(a0+a2,a1+c)
a7=a6.a
if(typeof b!=="number")return A.C(b)
if(typeof a!=="number")return A.C(a)
a8=d2.aR(a0+b,a1+a)
a9=a8.b
e=J.w(h)
d=e.gl(h)===4
b0=c8
b1=c8
b2=c8
if(d){b3=e.h(h,0)
b0=e.h(h,1)
b1=e.h(h,2)
b2=e.h(h,3)}else b3=c8
if(!d)throw A.f(A.M(c9))
b4=i.$1(d2.by(b3,b0,b1,b2))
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
if(typeof b9!=="number")return b9.ak()
c4=!1
if(b9>c3-e){e=n?o:m
if(typeof c0!=="number")return c0.aC()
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
d0.m(0,k,A.ae(["ids",j,"text",e,"isRightToLeft",d,"isRightAligned",c6,"box",c7,"area",g,"baseline",b4.c,"isLevel",c5,"size",b4.d,"color",b4.e,"isBold",b4.r,"isItalic",b4.w,"family",b4.f,"runs",b4.z],q,p))}return d0},
AS(a,b,c){var s,r,q=null,p=null,o=A.v5(a,b)
q=o.a
p=o.b
if(J.aa(p)!==a.a.j("FPDF_GetPageCount",A.b([a.b],t.a),t.S))return null
try{s=A.uc(q,J.X(p,c),null)
return s}catch(r){s=A.az(r)
if(s instanceof A.c9)throw r
else if(s instanceof A.ar)return null
else throw r}},
dR(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h="Pattern matching error",g=J.w(b),f=g.gl(b)===4,e=i,d=i,c=i
if(f){s=g.h(b,0)
e=g.h(b,1)
d=g.h(b,2)
c=g.h(b,3)}else s=i
if(!f)throw A.f(A.M(h))
r=a.by(s,e,d,c)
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
m=Math.max(A.aW(n),0)
l=Math.max(A.aW(q),0)
if(typeof n!=="number")return n.O()
if(typeof p!=="number")return A.C(p)
k=Math.min(n+p,a.gbz())
if(typeof q!=="number")return q.O()
if(typeof o!=="number")return A.C(o)
j=Math.min(q+o,a.gbk())
return k>m&&j>l?A.b([m,l,k-m,j-l],t.u):i},
BJ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=A.b([],t.v)
for(s=t.S,r=A.a0(d,0,s),q=J.r(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.a,n=e.b;r.k();){m=r.c
m=m>=0?new A.v(p+m,q.gn()):A.q(A.G())
l=m.a
k=m.b
if(a.j("FPDFPageObj_GetType",A.b([k],o),s)===1){if(!(l>=0&&l<n.length))return A.a(n,l)
m=!n[l].r}else m=!1
if(m)if(A.iS(a,c,k)===B.al)j.push(A.iR(a,c,l,k,f.h(0,k),!1))}return A.iX(j,A.xl(a,b,c))},
xl(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3="Pattern matching error",b4=A.b([],t.kd),b5=t.a,b6=t.S,b7=t.H,b8=t.y,b9=1e5,c0=0
for(;;){if(!(c0<c1.j("FPDFPage_CountObjects",A.b([c2],b5),b6)&&b9>0))break
A:{s=c1.j("FPDFPage_GetObject",A.b([c2,c0],b5),b6)
if(c1.j("FPDFPageObj_GetType",A.b([s],b5),b6)!==2)break A;--b9
r=A.bO(c1,s)
q=J.w(r)
p=q.gl(r)===4
o=b2
n=b2
m=b2
if(p){l=q.h(r,0)
o=q.h(r,1)
n=q.h(r,2)
m=q.h(r,3)}else l=b2
if(!p)throw A.f(A.M(b3))
if(typeof n!=="number")return n.aC()
if(typeof l!=="number")return A.C(l)
k=n-l
if(typeof m!=="number")return m.aC()
if(typeof o!=="number")return A.C(o)
j=m-o
if(Math.max(k,j)<4)break A
i=new A.pM(c3,b4)
if(k<=3){q=(l+n)/2
i.$5$isLine(q,o,q,m,!0)
break A}else if(j<=3){q=(o+m)/2
i.$5$isLine(l,q,n,q,!0)
break A}h=A.ap(c1,8,new A.pN(c1,s),b8)
g=A.ho(c1,s)
q=J.w(g)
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
a5=A.ap(c1,8,new A.pO(c1,a4),b7)
q=J.w(a5)
p=q.gl(a5)===2
if(p){a6=q.h(a5,0)
a7=q.h(a5,1)}else{a7=b2
a6=a7}if(!p)throw A.f(A.M(b3))
if(typeof a!=="number")return a.a7()
if(typeof a6!=="number")return A.C(a6)
if(typeof e!=="number")return e.a7()
if(typeof a7!=="number")return A.C(a7)
if(typeof c!=="number")return A.C(c)
a8=a*a6+e*a7+c
if(typeof f!=="number")return f.a7()
if(typeof d!=="number")return d.a7()
if(typeof b!=="number")return A.C(b)
a9=f*a6+d*a7+b
if(a2!=null&&a1!=null&&c1.j("FPDFPathSegment_GetType",A.b([a4],b5),b6)===0){b0=Math.abs(a8-a2)
b1=Math.abs(a9-a1)
if(Math.min(b0,b1)<0.5&&Math.max(b0,b1)>=4)i.$5$isLine(a2,a1,a8,a9,h)}}}++c0}return b4},
AX(a,b,c,d){var s,r,q,p,o,n,m,l="FPDFTextObj_GetTextRenderMode",k=A.fg(c,A.E(c).c),j=A.b([],t.v)
for(s=t.S,r=A.a0(c,0,s),q=J.r(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.a;r.k();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.q(A.G())
m=n.b
if(a.j("FPDFPageObj_GetType",A.b([m],o),s)===1&&a.j(l,A.b([m],o),s)===7)j.push(A.iR(a,b,n.a,m,d.h(0,m),!0))}for(r=d.gaM(),r=r.gq(r);r.k();){q=r.gn()
m=q.a
d=q.b
if(!k.u(0,m))if(B.bq.u(0,a.j(l,A.b([m],o),s))||A.nI(a,m)>>>24===0||J.hq(d,new A.ol(b)))j.push(A.BY(m,d))}return j},
Bl(a,b){return B.bq.u(0,a.j("FPDFTextObj_GetTextRenderMode",A.b([b],t.a),t.S))||A.nI(a,b)>>>24===0},
BY(a,b){var s,r,q,p,o,n,m=J.a7(b),l=m.gD(b),k=l.c,j=l.d,i=m.gH(b).c-k,h=m.gH(b).d-j
if(i<0){i=-i
h=-h}s=A.b([],t.b)
for(m=m.gq(b);m.k();)s.push(m.gn().e)
m=t.lg
r=t.nE
q=new A.S(s,m.a(new A.pg()),r).W(0,B.r)
p=new A.S(s,m.a(new A.ph()),r).W(0,B.r)
o=new A.S(s,m.a(new A.pi()),r).W(0,B.o)-q
n=new A.S(s,m.a(new A.pj()),r).W(0,B.o)-p
r=Math.atan2(h,i)
m=i>=Math.abs(h)?n:o
s=o>0&&n>0?A.b([q,p,o,n],t.u):null
return A.uk(r,s,0,a,!1,b,new A.dO("plain",!1,!1),m,k,j)},
iS(a,b,c){var s,r,q,p,o,n,m,l,k=null,j=a.j("FPDFTextObj_GetTextRenderMode",A.b([c],t.a),t.S)
if(j!==3)s=j===0&&A.nI(a,c)>>>24===0
else s=!0
if(s)return B.aa
if(j>3)return B.eK
r=A.ho(a,c)
s=J.w(r)
q=s.gl(r)===6
p=k
o=k
n=k
if(q){m=s.h(r,0)
p=s.h(r,1)
o=s.h(r,2)
n=s.h(r,3)}else m=k
if(!q)throw A.f(A.M("Pattern matching error"))
if(!(Math.sqrt(m*m+p*p)>0&&Math.abs(A.ry(a,c))*Math.sqrt(o*o+n*n)>0.5))return B.aa
l=A.bO(a,c)
s=J.w(l)
return s.h(l,2)<=s.h(l,0)||s.h(l,3)<=s.h(l,1)||A.dR(b,l)!=null?B.al:B.aa},
iR(b7,b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="Pattern matching error",a9=A.ho(b7,c0),b0=J.w(a9),b1=b0.gl(a9)===6,b2=a7,b3=a7,b4=a7,b5=a7,b6=a7
if(b1){s=b0.h(a9,0)
b2=b0.h(a9,1)
b3=b0.h(a9,2)
b4=b0.h(a9,3)
b5=b0.h(a9,4)
b6=b0.h(a9,5)}else s=a7
if(!b1)throw A.f(A.M(a8))
r=A.ry(b7,c0)
q=b8.aR(b5,b6)
p=q.a
o=q.b
if(typeof b5!=="number")return b5.O()
if(typeof s!=="number")return A.C(s)
if(typeof b6!=="number")return b6.O()
if(typeof b2!=="number")return A.C(b2)
n=b8.aR(b5+s,b6+b2)
if(typeof b3!=="number")return A.C(b3)
if(typeof b4!=="number")return A.C(b4)
m=b8.aR(b5+b3,b6+b4)
l=r<0?-1:1
k=A.bO(b7,c0)
b0=J.w(k)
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
e=A.AY(b7,f)
d=n.b-o
c=n.a-p
b=Math.atan2(d*l,c*l)
a=m.b-o
a0=m.a-p
a1=Math.sqrt(a0*a0+a*a)
if(!c2)a2=A.dR(b8,k)
else{if(typeof i!=="number")return i.ak()
if(typeof g!=="number")return A.C(g)
if(i>g){if(typeof h!=="number")return h.ak()
if(typeof j!=="number")return A.C(j)
a2=h>j}else a2=!1
a2=a2?b8.by(g,j,i,h):a7}a3=$.yB()
if(!a3.b.test(e))a3=c1==null?B.ax:c1
else{a3=A.b([],t.E)
a4=J.r(c1==null?B.ax:c1)
while(a4.k()){a5=a4.gn()
a6=a5.a
a3.push(a6>32&&a6<256?new A.ab(0,a5.b,a5.c,a5.d,a5.e,a5.f):a5)}}return A.uk(b,a2,A.nI(b7,c0),b9,c*a-d*a0>0,a3,A.BM(b7,f,e,b7.j("FPDFTextObj_GetTextRenderMode",A.b([c0],b0),b1)===2),Math.abs(r)*a1,p,o)},
nI(a,b){return A.ap(a,16,new A.nJ(a,b),t.S)},
AY(a,b){var s=b===0?0:a.j("FPDFFont_GetBaseFontName",A.b([b,0,0],t.a),t.S)
if(s<=1)return""
return A.ap(a,s,new A.om(a,b,s),t.N)},
BM(a,b,c,d){var s,r,q,p
if(b===0)return new A.dO("plain",d,!1)
s=new A.p5(a.j("FPDFFont_GetFlags",A.b([b],t.a),t.S))
r=B.f.u(c,A.af("sans|arial|helvetica|calibri|verdana|roboto|tahoma|segoe",!0,!1,!1))
q=d||s.$1(262144)||B.f.u(c,A.af("bold|black|heavy",!0,!1,!1))
p=s.$1(64)||B.f.u(c,A.af("italic|oblique",!0,!1,!1))
if(s.$1(1)||B.f.u(c,A.af("mono|courier|consolas|menlo",!0,!1,!1)))s="fixed"
else{if(!r)s=s.$1(2)||B.f.u(c,A.af("serif|times|georgia|garamond|cambria|palatino|roman|bookman",!0,!1,!1))
else s=!1
s=s?"serif":"plain"}return new A.dO(s,q,p)},
uG(a,b,c){var s,r,q,p,o,n,m,l,k=t.a,j=t.S,i=a.j("FPDFText_LoadPage",A.b([b],k),j)
if(J.D(i,0))return B.cP
s=A.x(j,t.ov)
try{n={}
r=a.j("FPDFText_CountChars",A.b([A.m(i)],k),j)
m=r
if(typeof m!=="number")return m.ak()
if(m>2e5)return null
q=A.b([],t.t)
p=0
for(;;){m=p
l=r
if(typeof m!=="number")return m.bc()
if(typeof l!=="number")return A.C(l)
if(!(m<l))break
m=p
J.aQ(q,a.j("FPDFText_GetUnicode",A.b([A.m(i),A.m(m)],k),j))
m=p
if(typeof m!=="number")return m.O()
p=m+1}o=q
n.a=!1
n.b=0
A.ap(a,48,new A.p_(n,a,i,o,c,s),t.P)
q=s
A.Di(new A.av(q,A.h(q).i("av<2>")))}finally{a.j("FPDFText_ClosePage",A.b([A.m(i)],k),t.n)}return s},
qI:function qI(a,b){this.a=a
this.b=b},
t3:function t3(a,b){this.a=a
this.b=b},
rz:function rz(a,b){this.a=a
this.b=b},
ql:function ql(a,b,c){this.a=a
this.b=b
this.c=c},
qk:function qk(a,b){this.a=a
this.b=b},
nK:function nK(a,b){this.a=a
this.b=b},
nN:function nN(a){this.a=a},
nL:function nL(a){this.a=a},
nM:function nM(a){this.a=a},
ty:function ty(a,b,c){this.a=a
this.b=b
this.c=c},
rQ:function rQ(a,b,c){this.a=a
this.b=b
this.c=c},
ow:function ow(a,b,c){this.a=a
this.b=b
this.c=c},
tr:function tr(a,b,c){this.a=a
this.b=b
this.c=c},
tq:function tq(a,b){this.a=a
this.b=b},
to:function to(a,b){this.a=a
this.b=b},
tp:function tp(){},
pM:function pM(a,b){this.a=a
this.b=b},
pN:function pN(a,b){this.a=a
this.b=b},
pL:function pL(){},
pO:function pO(a,b){this.a=a
this.b=b},
ol:function ol(a){this.a=a},
pg:function pg(){},
ph:function ph(){},
pi:function pi(){},
pj:function pj(){},
h9:function h9(a,b){this.a=a
this.b=b},
nJ:function nJ(a,b){this.a=a
this.b=b},
om:function om(a,b,c){this.a=a
this.b=b
this.c=c},
p5:function p5(a){this.a=a},
p_:function p_(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
p0:function p0(a,b,c){this.a=a
this.b=b
this.c=c},
zg(){var s=t.S,r=t.gi
return new A.i2(A.x(s,r),A.Y(s),A.Y(s),A.Y(s),A.x(s,r),A.x(s,r))},
xO(a,b){var s,r,q,p,o,n="ToUnicode"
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
uV(a,b){var s,r,q,p,o=A.Y(t.N)
for(s=A.a0(a.b,0,t.bJ),r=J.r(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.G())
if(!b.u(0,p.a)){p=p.b.y
if(p!=null)o.p(0,p)}}return o},
xU(a,b){var s,r,q,p,o,n,m,l=A.Y(t.N)
for(s=A.a0(a.b,0,t.bJ),r=J.r(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.G())
if(!b.u(0,p.a)){p=p.b.x
if(p!=null)l.p(0,p)}}for(s=a.a,r=s.gb6(),q=r.length,p=t.A,s=s.a,o=0;o<r.length;r.length===q||(0,A.u)(r),++o){n=r[o]
m=n.b
if(n.a==="BDC"){n=A.jA(m,p)
n=(n==null?null:n.a)===B.K}else n=!1
if(n){n=B.a.gH(m)
l.p(0,B.f.aB(B.k.ad(A.a2(s,n.b,n.c)),1))}}return l},
Du(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=a.a
if(new A.av(j,A.h(j).i("av<2>")).J(0,new A.tt()))A.C6(j,e,c,b)
for(j=[new A.v("XObject",a.b),new A.v("Properties",a.c),new A.v("Font",a.d)],s=j.length,r=a.e,q=a.f,p=0;p<s;++p){o=j[p]
n=o.a
m=o.b
if(m.gL(m))continue
for(o=m.bx(A.Cm(n,m,n==="Font"?q:r,e,d,b)),l=A.h(o),k=new A.cu(o,o.r,l.i("cu<1>")),k.c=o.e,l=l.c;k.k();){o=k.d
b.m(0,o==null?l.a(o):o,null)}}},
C6(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a6.d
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
p=A.Y(a4)
o=A.Y(a4)
a4=t.i5
n=A.b([new A.dN(-1,a3,r.h(0,"K"))],a4)
for(m=t.j,l=a6.b,k=a6.a;j=n.length,j!==0;){i={}
i.a=null
if(0>=j)return A.a(n,-1)
h=n.pop()
g=h.c
f=h.b
i.a=h.a
e=new A.pD(i,a5,q,p)
if(typeof g=="string"){e.$2(f,g)
continue}j=g instanceof A.y
if(j&&!o.p(0,g.a))continue
if(j){d=g.a
if(l.v(d)){d=l.h(0,d)
d.toString
d=new A.a3(k,d)
d.t()
d.t()
d.t()
d=d.V()
c=d}else c=a3}else c=g
if(m.b(c)){j=A.b([],a4)
for(d=J.r(c);d.k();){b=d.gn()
j.push(new A.dN(i.a,f,b))}B.a.A(n,j)}else if(s.b(c))if(c.v("MCID")){j=c.h(0,"Pg")
if(j==null)j=f
d=c.h(0,"MCID")
if(d instanceof A.y){d=d.a
if(l.v(d)){d=l.h(0,d)
d.toString
d=new A.a3(k,d)
d.t()
d.t()
d.t()
d=d.V()}else d=a3}e.$2(j,d)}else if(c.v("K")){j=j?g.a:a3
B.a.p(q,new A.fV(i.a,j,c))
j=c.h(0,"K")
d=c.h(0,"Pg")
if(d==null)d=f
B.a.p(n,new A.dN(q.length-1,d,j))}}for(a4=A.aN(p,p.r,p.$ti.c),s=t.G,m=t.N,l=t.X,k=a7.b,j=a4.$ti.c,d=a7.a;a4.k();){a=a4.d
if(a==null)a=j.a(a)
if(a>>>0!==a||a>=q.length)return A.a(q,a)
a0=q[a]
a1=a0.b
if(!B.bo.J(0,a0.c.gbw()))continue
if(a1==null)throw A.f(B.ev)
if(k.v(a1)){a=k.h(0,a1)
a.toString
a=new A.a3(d,a)
a.t()
a.t()
a.t()
a=a.V()}else a=a3
a.toString
s.a(a)
a2=A.cS(m,l)
a2.A(0,a)
a2.bV(0,new A.pC())
a8.m(0,a1,a2)}},
Cm(c9,d0,d1,d2,d3,d4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=new A.qd(d4,d2),c3=t.S,c4=A.Y(c3),c5=A.aS(d3,c3),c6=A.Y(c3),c7=new A.qa(new A.qe(),A.x(c3,t.dV),c9,new A.q9(c2),d0,A.x(c3,t.y),d2),c8=A.x(c3,t.X)
c3=t.K
s=A.x(c3,t.hC)
r=A.x(c3,t.gi)
q=A.Y(c3)
for(c3=d3.length,p=t.t,o=t.f,n=d2.b,m=t.G,l=d2.a,k=0;k<d3.length;d3.length===c3||(0,A.u)(d3),++k){j=d3[k]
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
if(a4.gL(a4))continue
if(n.v(j)){d=n.h(0,j)
d.toString
d=new A.a3(l,d)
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
if(b==null){b=new A.qf(i,d2,j,c9).$0()
r.m(0,d,b)
d=b}else d=b
a7=d}if(!q.p(0,new A.v(i.b,a7)))continue
d=A.b([],p)
for(b=i.b.gaM(),b=b.gq(b),a0=!a5;b.k();){a8=b.gn()
a9=a8.a
e=a8.b
if(!a0||a7.u(0,a9))d.push(e)}c4.A(0,d)}for(c3=new A.a1(n,n.r,n.e,A.h(n).i("a1<1>")),p=t.j,n=c9==="Font",m=t.N,l=t.aA;c3.k();){d=c3.d
b0=A.b([new A.v(c2.$1(d),B.h)],l)
while(b=b0.length,b!==0){if(0>=b)return A.a(b0,-1)
b1=b0.pop()
b2=b1.a
b3=b1.b
if(n){b=J.w(b3)
b4=b.gl(b3)>1&&J.D(b.gH(b3),"ToUnicode")}else b4=!1
if(b4){b=J.w(b3)
b5=b.ag(b3,0,b.gl(b3)-1)}else b5=b3
if(o.b(b2)){b=A.b([],l)
for(a0=b2.gaM(),a0=a0.gq(a0);a0.k();){a8=a0.gn()
b6=a8.a
b2=a8.b
a8=A.t(b3,m)
a8.push(A.O(b6))
b.push(new A.v(b2,a8))}B.a.A(b0,b)}else if(p.b(b2)){b=A.b([],l)
for(a0=J.r(b2);a0.k();){b7=a0.gn()
a8=A.t(b3,m)
a8.push("")
b.push(new A.v(b7,a8))}B.a.A(b0,b)}else if(b2 instanceof A.y){b8=c5.u(0,d)
b9=c6.u(0,d)
b=b2.a
if(d0.u(0,b)){if(b8){a0=J.w(b5)
a0=a0.gl(b5)===3&&a0.h(b5,0)==="Resources"&&a0.h(b5,1)===c9}else a0=!1
c0=!0
if(!a0)if(b9){a0=J.w(b5)
if(a0.gl(b5)!==1)a0=a0.gl(b5)===2&&a0.h(b5,0)===c9
else a0=c0
c0=a0}else c0=!1
if(!c0)c4.p(0,b)}else if(c6.u(0,b)){b=!1
if(b8){a0=J.w(b5)
if(a0.h(b5,0)==="Resources")if(a0.gl(b5)!==1)b=a0.gl(b5)===2&&a0.h(b5,1)===c9
else b=!0}if(!b)if(b9){b=J.w(b5)
b=b.gl(b5)===1&&b.h(b5,0)===c9
c1=b}else c1=!1
else c1=!0
if(!c1)return d0}}}}return c4},
xI(a,b){var s,r=b.h(0,"XObject")
if(r instanceof A.y)r=a.h(0,r.a)
A:{if(t.f.b(r)){s=r.gaG()
s=s.aP(s,a.gjc(),t.X).J(0,new A.rD())
break A}s=!1
break A}return s},
i2:function i2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
tt:function tt(){},
pD:function pD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pC:function pC(){},
qd:function qd(a,b){this.a=a
this.b=b},
q9:function q9(a){this.a=a},
qe:function qe(){},
qa:function qa(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
qb:function qb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
qc:function qc(a,b){this.a=a
this.b=b},
qf:function qf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rD:function rD(){},
uk(a,b,c,d,e,f,g,h,i,j){return new A.T(d,i,j,a,e,h,b,f,c,g)},
we(a){var s,r,q
t.T.a(a)
s=a.e
r=s.length
if(2>=r)return A.a(s,2)
q=!1
if(s[2]>0){if(3>=r)return A.a(s,3)
if(s[3]>0){s=a.a
s=s!==32&&s!==160}else s=q}else s=q
return s},
j_(a,b){var s,r,q,p,o,n,m,l,k,j=null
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
if(typeof p!=="number")return A.C(p)
r=n+p
m=b.$2(r,q)
if(typeof q!=="number")return q.O()
if(typeof o!=="number")return A.C(o)
l=q+o
k=A.b([s,m,b.$2(n,l),b.$2(r,l)],t.u)
return new A.v(B.a.W(k,B.r),B.a.W(k,B.o))},
uj(a){return new A.bh(a)},
DN(a){var s,r,q,p,o,n,m,l,k=t.w,j=A.b([],k)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.u)(a),++r){q=a[r]
p=q.gb7()
if(!p.e&&Math.abs(p.d)<0.01&&q.gcd()!=null)j.push(q)}B.a.a1(j,new A.tF())
s=A.b([],k)
for(p=j.length,r=0;r<j.length;j.length===p||(0,A.u)(j),++r){q=j[r]
if(q.gfS())s.push(q)}k=A.b([],k)
for(p=j.length,r=0;r<j.length;j.length===p||(0,A.u)(j),++r){q=j[r]
if(q.gfL())k.push(q)}j=t.e
p=A.x(j,t.fH)
for(o=A.a0(s,0,j),n=J.r(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>"));o.k();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.G())
if(A.AU(s,l.a))p.m(0,l.b,B.aX)}for(j=A.a0(k,0,j),s=J.r(j.a),o=j.b,j=new A.z(s,o,A.h(j).i("z<1>"));j.k();){n=j.c
n=n>=0?new A.v(o+n,s.gn()):A.q(A.G())
q=n.b
if(q.ge4()===!1&&A.Bi(k,n.a))p.m(0,q,B.aW)}return p},
uI(a,b){return new A.bL(A.BU(a,b),t.ln)},
BU(a,b){return function(){var s=a,r=b
var q=0,p=2,o=[],n,m,l,k,j,i,h,g,f
return function $async$uI(c,d,e){if(d===1){o.push(e)
q=p}for(;;)switch(q){case 0:if(!(r>=0&&r<s.length)){A.a(s,r)
q=1
break}n=s[r].gb7()
m=n.gaj()
l=n.f
k=l*0.5,j=l*12,i=0
case 3:if(!(i<2)){q=5
break}h=B.aA[i]
g=r+h
case 6:if(!(g>=0&&g<s.length&&Math.abs(g-r)<=100)){q=7
break}if(!(g>=0&&g<s.length)){A.a(s,g)
q=1
break}f=Math.abs(s[g].gb7().gaj()-m)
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
AU(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=s.gb7().f
q=s.gcd()
p=q.a
o=q.b
for(n=A.uI(a,b),m=n.$ti,n=new A.bA(n.a(),m.i("bA<1>")),l=r*0.12,k=r*0.2,m=m.c,j=0,i=0,h=0;n.k();){g=n.b
if(g==null)g=m.a(g)
if(Math.abs(g.gb7().f-r)>k)continue
f=g.gcd()
e=Math.abs(f.a-p)<l
d=Math.abs(f.b-o)<l
if(d&&!e)++j
if(e&&!d)++i
if(e&&d&&g.gfO())++h}if(j<=i)n=j===i&&h>0&&s.gfO()
else n=!0
return n},
Bi(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=s.gb7()
q=s.gcd()
p=q.a
o=q.b
for(n=A.uI(a,b),m=n.$ti,n=new A.bA(n.a(),m.i("bA<1>")),r=r.f*0.2,m=m.c,l=0,k=0,j=!1,i=!1;n.k();){h=n.b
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
iX(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=A.Cx(a2),a=A.b([],t.c),a0=t.v,a1=A.b([],a0)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.u)(b),++r){q=b[r]
if(!q.gbS()&&!q.gfQ())a1.push(q)}s=t.B
p=t.S
o=A.x(s,p)
for(B.a.a1(a1,new A.rS()),s=A.a0(a1,0,s),n=J.r(s.a),m=s.b,s=new A.z(n,m,A.h(s).i("z<1>"));s.k();){l=s.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.G())
o.m(0,l.b,l.a)}k=new A.rY()
B.a.a1(a1,new A.rT(k))
j=A.b([],t.cU)
i=new A.mm(a3,A.x(p,t.fL))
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
if(!s)break;++g}s=B.a.ag(a1,h,g)
B.a.a1(s,new A.rU())
B.a.p(j,A.A9(s,o))}for(a1=A.cO(j.length,p),a1=a1.gq(a1);a1.k();)B.a.A(a,A.BD(j,a1.gn(),i))
if(a.length>5000)return null
e=A.b([],a0)
d=A.zU(a)
for(a0=b.length,r=0;r<b.length;b.length===a0||(0,A.u)(b),++r){q=b[r]
if(!q.gbS()&&!q.gfQ())continue
c=d.jE(q)
if(c!=null)J.aQ(c,q)
else if(!q.gbS()&&q.r!=null)B.a.p(e,q)}B.a.A(a,A.BF(e))
if(a.length>5000||B.a.J(a,new A.rV()))return null
a0=A.b([],t.w)
for(a1=a.length,r=0;r<a.length;a.length===a1||(0,A.u)(a),++r){c=a[r]
J.vp(c,new A.rW())
a0.push(A.uj(c))}B.a.a1(a0,new A.rX())
return a0},
Cx(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=A.x(t.S,t.H)
for(s=t.B,r=A.a0(a8,0,s),q=J.r(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.u;r.k();){n=r.c
n=n>=0?new A.v(p+n,q.gn()):A.q(A.G())
m=n.a
l=n.b
if(J.eF(l.w)||l.r==null)continue
for(n=[m-1,m+1],k=n.length,j=l.gcb(),i=null,h=0,g=0;g<k;++g){f=n[g]
e=!0
if(f>=0){d=a8.length
if(f<d){if(!(f>=0&&f<d))return A.a(a8,f)
e=!a8[f].gjw()}}if(e)continue
if(!(f>=0&&f<a8.length))return A.a(a8,f)
c=A.j_(a8[f].r,j)
b=c.a
a=c.b
e=l.gaH()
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
for(s=A.a0(a8,0,s),q=J.r(s.a),p=s.b,s=new A.z(q,p,A.h(s).i("z<1>"));s.k();){o=s.c
o=o>=0?new A.v(p+o,q.gn()):A.q(A.G())
m=o.a
l=o.b
if(a7.v(m)){o=a7.h(0,m)
o.toString
o=l.j9(o)}else o=l
r.push(o)}s=r}return s},
A9(a,b){var s=t.gp,r=t.B
r=new A.h7(a,A.b([],s),A.b([],s),A.x(r,t.g),A.b([],t.u),A.x(r,t.S))
r.hq(a,b)
return r},
ws(a,b,c){var s=a.a,r=b.a,q=c*0.2
return Math.abs(s[5]-r[5])>q||Math.abs(s[0]-r[0])>q},
Aa(a){var s=new A.m1(a)
return s.$1(A.xY())&&!s.$1(A.v4())&&!s.$1(A.t7())},
BD(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(!(b>=0&&b<a.length))return A.a(a,b)
s=a[b]
r=t.ho
q=A.b([],r)
p=A.b([],r)
for(r=s.a,o=r.length,n=t.v,m=t.o1,l=p.$flags|0,k=t.dL,j=t.cL,i=0;i<r.length;r.length===o||(0,A.u)(r),++i){h=r[i]
g=m.a(new A.oX(h))
l&1&&A.l(p,16)
B.a.f5(p,g,!0)
f=A.u5(new A.N(p,m.a(new A.oY(h)),k),j)
if(f!=null&&!A.Bv(a,b,f,h,c)){B.a.p(f.b,h)
f.c=Math.max(f.c,h.gbl())}else{B.a.ai(p,f)
B.a.p(q,new A.cv(s,A.b([h],n),h.gbl()))
B.a.p(p,B.a.gH(q))}}r=A.b([],t.c)
for(o=q.length,i=0;i<q.length;q.length===o||(0,A.u)(q),++i)B.a.A(r,A.Ci(s,q[i].b))
return r},
Bv(a,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
if(!(a0>=0&&a0<a.length))return A.a(a,a0)
s=a[a0]
r=B.a.gH(a1.b)
q=Math.max(r.f,a2.f)
p=s.cZ(r,a2,a1.c)
if(a3.jt(a2,a1.c,p>=0.45))return!0
if(A.Bj(a,a0,a1.c,a2))return!0
o=p>=0.35
if(o){n=s.w
m=n.h(0,r)
m.toString
n=n.h(0,a2)
n.toString
l=p>=0.6?0:5
if(Math.abs(m-n)>l)return!0
if(p<0.6&&s.jx(p))return!1}k=s.f.h(0,a2)
if(k==null)return!1
for(n=q*12,m=a2.d,j=0,i=0,h=0,g=0;g<2;++g){f=B.aA[g]
e=a0+f
for(;;){if(!(e>=0&&e<a.length&&Math.abs(e-a0)<=3))break
if(!(e>=0&&e<a.length))return A.a(a,e)
d=a[e]
l=d.a
if(Math.abs(B.a.gD(l).d-m)>0.02)break
if(Math.abs(B.a.gD(l).gaj()-a2.gaj())>n)break
c=d.jk(k,q)
b=d.ji(k,q)
if(c)++j
if(b)++i
if(c||b)++h
if(o)l=j===2||i===2
else l=h===3
if(l)return!0
e+=f}}return!1},
Bj(a,b,c,d){var s,r,q,p,o,n,m,l=d.f,k=l*0.1
for(s=c-k,l*=0.6,r=d.d,q=0;q<2;++q){p=B.aA[q]
o=b+p
for(;;){if(!(o>=0&&o<a.length&&Math.abs(o-b)<=20))break
if(!(o>=0&&o<a.length))return A.a(a,o)
n=a[o]
m=n.a
if(Math.abs(B.a.gD(m).d-r)>0.02)break
if(Math.abs(B.a.gD(m).gaj()-d.gaj())>l)break
if(n.jh(s,d.gb1()+k))return!0
o+=p}}return!1},
Ci(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.b([],t.u),a1=B.a.gD(a3).gbl()
for(s=A.a0(a3,0,t.B).av(0,1),r=J.r(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>"));s.k();){p=s.c
p=p>=0?new A.v(q+p,r.gn()):A.q(A.G())
o=p.b
p=p.a-1
if(!(p>=0&&p<a3.length))return A.a(a3,p)
B.a.p(a0,a2.cZ(a3[p],o,a1))
a1=Math.max(a1,o.gbl())}if(B.a.Y(a0,new A.q2()))return A.b([a3],t.c)
n=new A.q0()
m=n.$1(a0)
s=A.E(a3)
l=n.$1(new A.br(a3,s.i("e<d>(1)").a(a2.gjL()),s.i("br<1,d>")))
k=new A.q3()
s=t.v
j=A.b([A.b([B.a.gD(a3)],s)],t.c)
for(r=A.a0(a0,0,t.i),q=J.r(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),i=J.w(m),h=J.w(l);r.k();){g=r.c
g=g>=0?new A.v(p+g,q.gn()):A.q(A.G())
f=g.b
e=i.gl(m)+h.gl(l)-1
d=f*0.7
c=k.$2(l,d)
d=k.$2(m,d)
if(typeof d!=="number")return d.O()
b=d+c-1
if(!(e>=2&&i.gD(m)>f*0.9&&i.gH(m)<f*1.1&&h.gl(l)===0))a=(b>=3||c>0)&&b*3>=e*2
else a=!0
d=f<0.6||a
g=g.a+1
if(d){d=B.a.gH(j)
if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(d,a3[g])}else{if(!(g>=0&&g<a3.length))return A.a(a3,g)
B.a.p(j,A.b([a3[g]],s))}}return j},
cz(a,b,c){var s,r,q=a.length
for(s=0;s<q;){r=B.b.a3(s+q,2)
if(!(r<a.length))return A.a(a,r)
if(b.$1(a[r]))s=r+1
else q=r}return s},
zU(a){var s,r,q,p,o,n,m,l=A.b([],t.iP)
for(s=a.length,r=t.i,q=0;q<a.length;a.length===s||(0,A.u)(a),++q){p=a[q]
o=J.a7(p)
n=o.gD(p)
m=o.aP(p,new A.ly(),r).W(0,B.r)
l.push(new A.h1([o.aP(p,new A.lz(),r).W(0,B.o),n,p,m]))}B.a.a1(l,new A.lA())
return new A.lx(l,B.a.bI(a,0,new A.lB(),r))},
BF(a){var s,r,q,p,o,n,m,l,k,j,i=A.b([],t.c)
for(s=a.length,r=t.v,q=t.hI,p=0;p<a.length;a.length===s||(0,A.u)(a),++p){o=a[p]
n=A.jA(i,q)
m=!1
if(n!=null){l=J.a7(n)
if(Math.abs(l.gH(n).d-o.d)<0.02){k=o.f
if(Math.abs(l.gH(n).gaj()-o.gaj())<0.15*k){j=o.gaH()
k=Math.max(j.a,l.gH(n).gaH().a)-Math.min(j.b,l.gH(n).gaH().b)<k*1.3
l=k}else l=m
m=l}}if(m)J.aQ(n,o)
else B.a.p(i,A.b([o],r))}return i},
be(a){var s
A.m(a)
s=!0
if(!(a>=768&&a<=879))if(!(a>=1425&&a<=1479))if(!(a>=1552&&a<=1562))if(!(a>=1611&&a<=1631))if(a!==1648)if(!(a>=1750&&a<=1773))s=a>=1958&&a<=1968
return s},
b6(a){var s
A.m(a)
s=!0
if(!(a>=1424&&a<=2303&&!A.bN(a)&&a!==1548&&a!==1642))if(!(a>=64285&&a<=65023))s=a>=65136&&a<=65279
return s},
bN(a){var s
A.m(a)
s=!0
if(!(a>=48&&a<=57))if(a!==178)if(a!==179)if(a!==185)if(!(a>=1632&&a<=1641))if(a!==1643)if(a!==1644)s=a>=1776&&a<=1785
return s},
bc(a){var s
A.m(a)
s=!0
if(!(a>=65&&a<=90))if(!(a>=97&&a<=122))if(!(a>=192&&a<1424&&a!==215&&a!==247&&!A.be(a)))if(!(a>=2304&&a<=8191))s=a>=12352&&a<57344||a>=65536
return s},
wX(a){A.m(a)
return a>=1568&&a<=1749&&!A.be(a)&&!A.bN(a)},
Br(a){var s
A.m(a)
if(!(a>=1569&&a<=1573))s=a>=1583&&a<=1586||B.e8.u(0,a)
else s=!0
return s},
wr(a,b){var s,r,q,p,o=a.e
A:{s=o.length
r=!1
if(s===4){if(2>=s)return A.a(o,2)
q=o[2]
if(3>=s)return A.a(o,3)
p=o[3]
s=q>0||p>0}else s=r
if(s){s=A.j_(o,b.gcb())
s.toString
break A}s=a.c
r=a.d
r=new A.v(b.bj(s,r),b.bj(s,r))
s=r
break A}return s},
nF(a){var s
A:{if(65534===a||2===a||173===a){s=45
break A}if(9===a||160===a){s=32
break A}if(61623===a){s=8226
break A}s=a
break A}return s},
x0(a){var s
A.m(a)
if(a>=32)s=!(a>=57344&&a<=63743)&&a!==65535&&a!==65533
else s=!1
return s},
CC(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.xi(a,b),d=e.c,c=e.b
if(!e.a)return new A.ep(B.ba,c,"")
s=new A.qF()
r=A.E(d)
q=r.i("N<1>")
r=A.t(new A.N(d,r.i("k(1)").a(new A.qE(s)),q),q.i("e.E"))
p=A.Cg(r,a)
o=new A.bg("")
n=A.b([],t.Q)
for(r=d.length,q=t.I,m=!1,l=0,k=0;k<d.length;d.length===r||(0,A.u)(d),++k){j=d[k]
m=m||j.x||s.$1(j)
if(s.$1(j))continue
if(l>0){i=p.h(0,l)
if(i==null)i=m?1:0
i=B.f.a7(" ",i)
o.a+=i}B.a.A(n,A.aT(o.a.length-n.length,null,!1,q))
i=A.bI(j.y,0,null)
B.a.A(n,A.aT((o.a+=i).length-n.length,B.a.gD(j.d),!1,q));++l
m=!1}h=o.C(0)
g=h.length-B.f.jV(h).length
f=B.f.ck(h)
r=f.length
return new A.ep(r===0?B.ba:B.a.ag(n,g,g+r),c,f)},
Cg(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6
if(a7.length===0)return B.bf
s=a8.a
r=t.i
q=J.a7(s)
p=q.aP(s,new A.pY(),r).W(0,B.o)
o=t.cb
n=A.t(A.a0(a7,0,t.x),o)
B.a.a1(n,new A.pZ())
m=A.b([0],t.u)
l=B.a.gD(n).b.c
for(k=A.aF(n,1,null,A.E(n).c),j=k.$ti,k=new A.aw(k,k.gl(0),j.i("aw<Z.E>")),j=j.i("Z.E");k.k();){i=k.d
h=(i==null?j.a(i):i).b
B.a.p(m,(h.b-l)/p)
l=Math.max(l,h.c)}if(!B.a.J(m,new A.q_()))return B.bf
k=a7.length
j=t.S
g=A.aT(k,0,!1,j)
for(o=A.a0(n,0,o),n=J.r(o.a),i=o.b,o=new A.z(n,i,A.h(o).i("z<1>"));o.k();){f=o.c
f=f>=0?new A.v(i+f,n.gn()):A.q(A.G())
B.a.m(g,f.b.a,f.a)}o=a7.length+1
e=A.aT(o,0,!1,j)
n=a7.length+1
d=A.aT(n,0,!1,j)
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
for(s=A.a0(m,0,r),r=J.r(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),a2=0,a3=0,a4=0;s.k();){k=s.c
k=k>=0?new A.v(q+k,r.gn()):A.q(A.G())
a5=k.a
a6=k.b
if(!(a5>=0&&a5<o))return A.a(e,a5)
a2+=e[a5]
if(!(a5<n))return A.a(d,a5)
a3+=d[a5]
if(a6>1.3&&a2===1&&a4<=1e4){k=B.c.au(Math.min(1000,a6/a0))
a1.m(0,a3,k)
a4+=k}}return a1},
xP(a){var s=A.xi(a,!1).c,r=A.E(s)
return new A.S(s,r.i("+box,ids,isAfterGap,text(i<d>,i<c>,k,n)(1)").a(new A.t_()),r.i("S<1,+box,ids,isAfterGap,text(i<d>,i<c>,k,n)>"))},
xi(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=a8.a,a7=A.t(a6,t.B)
B.a.a1(a7,new A.pv())
s=t.t
r=A.b([],s)
for(q=a7.length,p=0;p<a7.length;a7.length===q||(0,A.u)(a7),++p)for(o=J.r(a7[p].w);o.k();)r.push(o.gn().a)
q=t.gw
o=t.fT
n=new A.N(r,q.a(A.v4()),o).gl(0)
m=new A.N(r,q.a(A.t7()),o).gl(0)
o=t.jN
l=A.b([],o)
for(r=a7.length,q=m>0,p=0;p<a7.length;a7.length===r||(0,A.u)(a7),++p){k=a7[p]
for(j=J.r(k.w),i=k.a,h=null,g=null;j.k();){f=j.gn()
e=!1
if(q)if(h!=null)if(f.a===32){e=f.e
if(2>=e.length)return A.a(e,2)
e=e[2]===0}if(e){g=B.a.gH(l)
continue}d=!1
if(h!=null)if(g==null){if(h.c===f.c)if(h.d===f.d)e=h.b===f.b-1||A.be(h.a)||A.be(f.a)
else e=d
else e=d
d=e}if(d)B.a.gH(l).jy(0,f,k)
else{c=A.wr(f,k)
e=A.b([i],s)
b=f.b
b=new A.a9(f,c.a,c.b,e,b,b,f.f,A.b([A.nF(f.a)],s))
b.w=g
B.a.p(l,b)}h=f
g=null}}for(a7=l.length,p=0;p<l.length;l.length===a7||(0,A.u)(l),++p)l[p].jG()
a7=J.a7(a6)
a=a7.aP(a6,new A.pw(),t.i).W(0,B.o)
a0=A.Cr(l,a)
if(m<=n)if(q){s=a9||A.Cl(l)||a0.length!==0
a1=s}else a1=!1
else a1=!0
s=A.b([],o)
for(r=l.length,p=0;q=l.length,p<q;l.length===r||(0,A.u)(l),++p){a2=l[p]
if(B.a.Y(a2.y,A.Dm()))s.push(a2)}a3=q!==0&&!a7.J(a6,new A.px())
r=A.b([],t.u)
for(a6=a7.gq(a6);a6.k();){a7=a6.gn()
if(a7.gbS()&&J.hr(a7.w))r.push(a7.gaH().a)}B.a.aZ(r)
if(m===0){for(a6=a0.length,p=0;p<a0.length;a0.length===a6||(0,A.u)(a0),++p){a7=a0[p].y
r=B.a.gD(a7)
a2=B.a.ah(B.j,r)
if(!(a2<0)){r=(a2^1)>>>0
if(!(r<12))return A.a(B.j,r)
r=B.j[r]}B.a.sD(a7,r)}for(a4=1;a4<s.length;++a4){a6=s[a4]
a6.x=A.uC(s[a4-1],a6,a,!1)}a5=s}else a5=A.B9(s,r,a,a1)
return new A.fX(a3,a1,a5)},
Cr(a,b){var s,r,q,p,o,n,m,l=A.E(a),k=l.i("N<1>"),j=A.t(new A.N(a,l.i("k(1)").a(new A.qn()),k),k.i("e.E"))
B.a.a1(j,A.iY())
l=j.length
if(l!==2)return B.aw
if(0>=l)return A.a(j,0)
s=j[0]
if(1>=l)return A.a(j,1)
r=j[1]
q=B.a.gD(s.y)
if(B.a.ah(B.j,q)<=5)l=B.a.u(B.j,q)&&(B.a.ah(B.j,q)&1)===0||B.a.gD(r.y)!==A.xd(B.j,q)
else l=!0
if(l)return B.aw
l=A.t(a,t.x)
B.a.a1(l,A.iY())
p=B.a.ah(l,s)
o=B.a.ah(l,r)
l=new A.qm(l,b)
n=B.a.Y(A.b([l.$2(p,1),l.$2(o,-1)],t.Q),new A.qo())
m=l.$2(p,-1)==null||l.$2(o,1)==null
return n&&m?j:B.aw},
Cl(a){var s,r,q,p,o,n,m,l=A.t(a,t.x)
B.a.a1(l,A.iY())
s=B.a.fU(l,new A.q6())
if(s>=0){if(!(s>=0&&s<l.length))return A.a(l,s)
r=!A.b6(l[s].a.a)}else r=!0
if(r)return!1
r=A.E(l).c
q=A.aF(l,s+1,null,r)
p=q.$ti
o=p.i("S<Z.E,c>")
n=new A.S(q,p.i("c(Z.E)").a(new A.q7()),o)
m=(n.dc(0,o.i("k(Z.E)").a(A.Dl())).gl(0)&1)===1&&A.aF(l,0,A.ey(s,"count",t.S),r).J(0,new A.q8())
return n.J(0,A.xY())&&!m},
uC(a,b,c,d){var s,r,q,p
if(a.gbB()||b.gbB())return!1
s=Math.max(a.b,b.b)-Math.min(a.c,b.c)
r=a.e<b.e?new A.v(a,b):new A.v(b,a)
q=r.b
if(q.e!==r.a.f+1)return s>c*0.25
if(B.a.J(A.b([a,b],t.jN),new A.ot())&&d)return s>c*0.2
if(q.r)p=s>c*(d?0.1:0.05)
else p=!1
return p},
DK(a,b){var s,r,q,p,o,n,m,l,k,j,i
for(s=A.E(a),r=s.c,s=s.i("bx<1>"),q=0;q<a.length;q=p+1){p=B.a.jo(a,new A.tC(),q)
if(p<0)p=a.length
A.bf(q,p,a.length)
o=new A.bx(a,q,p,s)
o.cr(a,q,p,r)
if(!o.J(0,A.t7()))continue
for(o=p-1,n=q,m=null;n<p;++n){if(!(n>=0&&n<a.length))return A.a(a,n)
l=a[n]
if(A.b6(l))m=!0
if(A.bc(l))m=!1
k=B.a.ah(B.j,l)
if(k<0)j=l
else{l=(k^1)>>>0
if(!(l<12))return A.a(B.j,l)
l=B.j[l]
j=l}k=B.a.ah(B.at,j)
if(!(k<0)){l=(k^1)>>>0
if(!(l<6))return A.a(B.at,l)
j=B.at[l]}if(!(n<a.length))return A.a(a,n)
if(j===a[n])continue
if(m==null){l=b.$1(B.a.fV(a,new A.tD(),o))
i=b.$1(n)
if(typeof l!=="number")return l.bc()
if(typeof i!=="number")return A.C(i)
m=l<i}if(m)B.a.m(a,n,j)}}},
Di(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=A.b([],t.c7),f=new A.t6()
for(s=a.a,s=new A.aA(s,s.r,s.e,a.$ti.i("aA<1>")),r=t.t,q=0;s.k();){p=s.d
for(o=J.w(p),n=0;n<o.gl(p);n=k){m=o.h(p,n)
l=n+1
k=l
for(;;){if(!(k<o.gl(p)&&A.B6(m,o.h(p,k))))break;++k}if(k===l)continue
j=A.b([],r)
for(i=o.bK(p,n,k),i=i.gq(i);i.k();)j.push(i.gn().a)
if(!B.a.J(j,A.Dk()))continue
h=A.BB(j)
j=h==null
if(j)B.a.p(g,new A.bX(p,n,k))
if(!j)q+=h?1:-1
if(h===!0)f.$1(new A.bX(p,n,k))}}if(q>0)B.a.a4(g,f)},
B6(a,b){var s,r,q,p,o=!1
if(a.c===b.c)if(a.d===b.d){o=A.b([],t.d)
for(s=a.e,r=b.e,q=0;q<4;++q){if(!(q<s.length))return A.a(s,q)
p=s[q]
if(!(q<r.length))return A.a(r,q)
o.push(p===r[q])}o=B.a.Y(o,new A.ov())}return o},
BB(a){var s,r,q,p,o,n
if(A.be(B.a.gD(a))!==A.be(B.a.gH(a)))return A.be(B.a.gD(a))
s=A.b([],t.t)
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.u)(a),++q){p=a[q]
if(!A.be(p))s.push(p)}if(s.length>2&&B.a.gD(s)===1607)return!0
if(s.length>2&&B.a.gH(s)===1607)return!1
r=t.S
o=A.aF(s,0,A.ey(s.length-1,"count",r),r).J(0,A.xZ())
n=!A.aF(s,1,null,r).J(0,A.xZ())
return!o===n?null:n},
Bk(a){return B.a.u(B.j,A.m(a))},
DL(a){return A.xd(B.j,A.m(a))},
xd(a,b){var s,r=B.a.ah(a,b)
if(r<0)s=b
else{s=(r^1)>>>0
if(!(s<a.length))return A.a(a,s)
s=a[s]}return s},
AB(a,b){var s,r=t.x
r.a(a)
r.a(b)
s=B.c.a9((a.b+a.c)/2,(b.b+b.c)/2)
return s!==0?s:a.e-b.e},
BV(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.cz(a,new A.p9(b),t.x),i=j-1,h=a.length,g=c/2,f=null,e=1/0,d=1/0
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
uK(a,b,c){var s,r,q,p,o=new A.pf(a),n=A.b([],t.t),m=A.b([],t.hD)
for(s=J.r(b.a),r=new A.by(s,b.b,b.$ti.i("by<1>"));r.k();){q=s.gn()
if(c.$1(q)){if(n.length===63)break
B.a.p(n,q)
continue}p=B.a.fU(n,new A.pe(o,q))
if(p<0)continue
if(!(p<n.length))return A.a(n,p)
B.a.p(m,new A.v(n[p],q))
B.a.sl(n,p)}return m},
Cu(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=t.S,b=A.x(c,c)
for(s=a0.length,r=A.E(a),q=r.c,r=r.i("bx<1>"),p=0;p<a0.length;a0.length===s||(0,A.u)(a0),++p){o=a0[p]
n=o.a
m=o.b
A.bf(n,m,a.length)
o=new A.bx(a,n,m,r)
o.cr(a,n,m,q)
if(o.J(0,new A.qp()))b.m(0,m,n)}l=A.x(c,t.y)
k=a.length
j=A.aT(k,0,!1,c)
for(c=a.length,i=c-1,h=k;i>=0;--i){B.a.m(j,i,h)
c=a.length
if(!(i<c))return A.a(a,i)
if(A.bc(a[i].a.a))h=i}for(i=c-1,c=a1.length,g=null;i>=0;--i){if(!(i<a.length))return A.a(a,i)
f=a[i].a.a
e=b.h(0,i)
if(e!=null){if(e>>>0!==e||e>=c)return A.a(a1,e)
s=a1[e]
d=s!=null&&A.b6(s)
if(e>>>0!==e||e>=k)return A.a(j,e)
s=!1
if(j[e]>i)if(g!=null)s=g||d
l.m(0,e,s)
l.m(0,i,s)}if(A.bc(f)||l.h(0,i)===!1)g=null
else if(A.b6(f)||A.bN(f))g=g==null?A.b6(f):g}return l},
BE(a,b,c,d){var s,r,q,p,o,n,m,l,k,j
for(s=d.length,r=0;r<2;++r){q=B.aZ[r]
p=q>0
o=p?0:a.length-1
n=!1
for(;;){if(!(o>=0&&o<a.length))break
A:{if(!(o>=0&&o<a.length))return A.a(a,o)
m=a[o]
if(A.bN(m.a.a)){if(!(o<s))return A.a(d,o)
n=d[o]
break A}l=o-q
k=!1
if(n)if(A.x3(B.a.gD(m.y))){m=a.length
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
if(n)B.a.m(b,o,!1)}o+=q}}},
Bo(a,b,c,d){var s,r,q,p,o
if(b===0||b===a.length-1)return!1
s=b-1
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=a[s]
if(A.bN(q.a.a)){p=b+1
if(!(p>=0&&p<r))return A.a(a,p)
p=!A.bN(a[p].a.a)}else p=!0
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
if(!B.ea.u(0,o)){r=!1
if(B.e2.u(0,o)){q=d.length
if(!(s<q))return A.a(d,s)
if(d[s]){s=b+1
if(!(s<q))return A.a(d,s)
s=d[s]}else s=r}else s=r}else s=!0
return s},
x3(a){var s=!0
if(!(a>=35&&a<=37))if(!(a>=162&&a<=165))if(a!==176)if(a!==177)if(a!==1642)if(!(a>=8240&&a<=8244))s=a>=8352&&a<=8399
return s},
B9(e3,e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9=null,e0=t.jN,e1=A.b([],e0),e2=A.b([],e0)
for(s=e3.length,r=0;r<e3.length;e3.length===s||(0,A.u)(e3),++r){q=e3[r]
B.a.p(A.be(q.a.a)?e2:e1,q)}s=t.ar
p=A.t(new A.N(e1,t.gx.a(new A.oA()),s),s.i("e.E"))
B.a.a1(p,A.iY())
if(p.length===0)return e3
s=A.E(p)
o=new A.S(p,s.i("d(1)").a(new A.oB()),s.i("S<1,d>")).W(0,B.o)
B.a.a1(e2,new A.oC())
for(s=e2.length,r=0;r<e2.length;e2.length===s||(0,A.u)(e2),++r){n=e2[r]
m=A.BV(p,(n.b+n.c)/2,o)
B.a.A(m.y,n.y)
B.a.A(m.d,n.d)}B.a.a1(e1,A.iY())
s=A.b([],t.oa)
for(l=e1.length,r=0;r<e1.length;e1.length===l||(0,A.u)(e1),++r){k=e1[r].a.a
if(A.b6(k))k=!0
else k=A.bc(k)||A.bN(k)?!1:d9
s.push(k)}j=new A.oQ(e4,e5,e4.length!==0||B.a.J(e1,new A.oH()))
i=new A.oy(e1,j,s)
l=t.t
k=A.b([],l)
for(h=t.x,g=A.a0(e1,0,h),f=J.r(g.a),e=g.b,g=new A.z(f,e,A.h(g).i("z<1>"));g.k();){d=g.c
d=d>=0?new A.v(e+d,f.gn()):A.q(A.G())
if(B.a.u(B.j,B.a.gD(d.b.y)))k.push(d.a)}c=new A.oW(e1)
b=new A.oV(c,e6,i)
g=e1.length
f=t.I
a=A.aT(g,d9,!1,f)
e=e1.length
a0=A.aT(e,d9,!1,f)
for(a1=1;a1<e1.length;++a1){f=a1-1
d=e1[f].a.a
if(A.b6(d)||A.bc(d))f=d
else{if(!(f<g))return A.a(a,f)
f=a[f]}B.a.m(a,a1,f)
f=e1.length
a2=f-1-a1
d=a2+1
if(!(d>=0))return A.a(e1,d)
f=e1[d].a.a
if(!(A.b6(f)||A.bc(f))){if(!(d<e))return A.a(a0,d)
f=a0[d]}B.a.m(a0,a2,f)}a3=new A.oP(e1)
f=A.b([],l)
for(e=k.length,r=0;r<k.length;k.length===e||(0,A.u)(k),++r){a1=k[r]
if(!a3.$1(a1)&&B.a.J(A.b([-1,1],l),new A.oI(i,a1,s)))f.push(a1)}if(e6&&B.a.Y(f,b)&&B.a.J(f,c)&&!B.a.Y(f,c))for(f=k.length,r=0;r<k.length;k.length===f||(0,A.u)(k),++r){a1=k[r]
if(!(a1>=0&&a1<e1.length))return A.a(e1,a1)
e=e1[a1].y
d=B.a.gD(e)
q=B.a.ah(B.j,d)
if(!(q<0)){d=(q^1)>>>0
if(!(d<12))return A.a(B.j,d)
d=B.j[d]}B.a.sD(e,d)}a4=A.b([],t.hD)
if(!e6){a5=new A.oU(e1,b)
a6=new A.oS(a,a0)
a7=B.a.Y(k,a5)
a8=new A.oz(e1)
f=t.gw
e=t.fT
d=A.uK(e1,new A.N(k,f.a(a8),e),new A.oJ(c,a5))
a9=A.E(d)
B.a.A(a4,new A.N(d,a9.i("k(1)").a(new A.oK(a7,a5,a6)),a9.i("N<1>")))
a9=A.Y(t.S)
for(d=a4.length,r=0;r<a4.length;a4.length===d||(0,A.u)(a4),++r){b0=a4[r]
a9.A(0,A.b([b0.a,b0.b],l))}B.a.A(a4,A.uK(e1,new A.N(k,f.a(new A.oL(a8,a9)),e),c))
f=A.b([],l)
for(e=a4.length,r=0;r<a4.length;a4.length===e||(0,A.u)(a4),++r){d=a4[r]
b1=d.a
b2=d.b
d=A.b([],l)
if(!c.$1(b1))d.push(b1)
if(c.$1(b2))d.push(b2)
B.a.A(f,d)}for(e=k.length,d=!a7,r=0;r<k.length;k.length===e||(0,A.u)(k),++r){a1=k[r]
a9=!1
if(!a8.$1(a1))if(a5.$1(a1))a9=!d||a6.$1(a1)
if(a9)f.push(a1)}for(e=f.length,r=0;r<f.length;f.length===e||(0,A.u)(f),++r){a1=f[r]
if(!(a1>=0&&a1<e1.length))return A.a(e1,a1)
d=e1[a1].y
a9=B.a.gD(d)
q=B.a.ah(B.j,a9)
if(!(q<0)){a9=(q^1)>>>0
if(!(a9<12))return A.a(B.j,a9)
a9=B.j[a9]}B.a.sD(d,a9)}e6=!1}if(e6){b3=A.x(t.S,t.y)
for(f=k.length,r=0;r<k.length;k.length===f||(0,A.u)(k),++r){a1=k[r]
if(a3.$1(a1)&&B.a.J(A.b([a1-1,a1+1],l),new A.oM(e1)))continue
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
if(b4||b5)b3.m(0,a1,!(c.$1(a1)?b4:b5))}for(l=A.uK(e1,new A.N(k,t.gw.a(new A.oN(e1)),t.fT),new A.oO(c)),f=l.length,r=0;r<l.length;l.length===f||(0,A.u)(l),++r){e=l[r]
b1=e.a
b2=e.b
if(b3.h(0,b1)!=null&&b3.h(0,b2)!=null&&b3.h(0,b1)!=b3.h(0,b2)){b3.m(0,b2,!0)
b3.m(0,b1,!0)}}b3.a4(0,new A.oD(s))}l=e1.length
f=t.y
b6=A.aT(l,e6,!1,f)
b7=e6?B.cO:A.Cu(e1,a4,a)
b7.a4(0,new A.oE(s))
e=t.d
d=A.b([],e)
for(a9=e1.length,r=0;r<e1.length;e1.length===a9||(0,A.u)(e1),++r)d.push(A.bN(e1[r].a.a))
for(r=0;r<2;++r){b8=B.aZ[r]
a9=b8>0
a1=a9?0:e1.length-1
b9=!1
for(;;){if(!(a1>=0&&a1<e1.length))break
A:{if(!(a1>=0&&a1<e1.length))return A.a(e1,a1)
b0=e1[a1]
if(A.bN(b0.a.a)){b9=!0
break A}c0=a1-b8
c1=!1
if(b9){if(!(a1<g))return A.a(a,a1)
c2=a[a1]
if(c2!=null){c3=!0
if(!(c2>=1536&&c2<=2303))if(!(c2>=64336&&c2<=65023))c2=c2>=65136&&c2<=65276
else c2=c3
else c2=c3}else c2=!1
if(!c2){if(A.x3(B.a.gD(b0.y))){b0=e1.length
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
if(b9)B.a.m(d,a1,!0)}a1+=b8}}a9=!e6
a1=0
c0=-1
c4=!1
for(;;){b0=e1.length
if(!(a1<b0&&a9))break
B:{if(!(a1<b0))return A.a(e1,a1)
c5=e1[a1].a.a
if(A.bc(c5)||b7.h(0,a1)===!1){if(!A.bc(c5)){if(!(a1<g))return A.a(a,a1)
b0=a[a1]
c4=b0!=null&&A.b6(b0)}else c4=!1
c0=-1}if(!(a1<s.length))return A.a(s,a1)
if(s[a1]!==!0){if(c4){if(!(a1<d.length))return A.a(d,a1)
b0=d[a1]}else b0=!1
b0=!b0}else b0=!1
if(b0)break B
if(c0>=0)B.a.aE(b6,c0,a1,!0)
B.a.m(b6,a1,!0)
c0=a1}++a1}for(d=k.length,r=0;r<k.length;k.length===d||(0,A.u)(k),++r){a1=k[r]
if(a9){if(!(a1>=0&&a1<l))return A.a(b6,a1)
b0=b6[a1]}else b0=!1
if(b0){if(!(a1>=0&&a1<e1.length))return A.a(e1,a1)
b0=e1[a1].y
c2=B.a.gD(b0)
q=B.a.ah(B.j,c2)
if(!(q<0)){c2=(q^1)>>>0
if(!(c2<12))return A.a(B.j,c2)
c2=B.j[c2]}B.a.sD(b0,c2)}}k=e1.length
c6=A.aT(k,!1,!1,f)
for(a1=0;d=s.length,a1<d;a1=c7+1){c7=a1
for(;;){if(c7<d){if(!(c7>=0&&c7<l))return A.a(b6,c7)
b0=b6[c7]&&s[c7]!==!0}else b0=!1
if(!b0)break;++c7}if(!B.a.J(B.a.ag(e1,a1,c7),new A.oF()))B.a.aE(c6,a1,c7,!0)}c8=A.aT(e1.length,!0,!1,f)
for(a1=e1.length-1,c9=d9;a1>=0;--a1){if(!(a1<e1.length))return A.a(e1,a1)
c5=e1[a1].a.a
if(A.b6(c5)||A.bc(c5)){c9=!0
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
B.a.m(c8,a1,f)}A.BE(e1,s,j,c8)
for(a1=0;g=s.length,a1<g;++a1){if(!(a1>=0))return A.a(s,a1)
if(s[a1]!=null)continue
c7=a1
for(;;){f=c7<g
if(!(f&&s[c7]==null))break;++c7}d0=a1>0?s[a1-1]:e6
d1=f?s[c7]:e6
if(!(a1<k))return A.a(c6,a1)
if(c6[a1])d2=!(c7===a1+1&&A.Bo(e1,a1,j,c8))
else d2=!1
for(g=d0==d1,f=!d2,n=a1;n<c7;++n){if(g&&f)d=d0
else{if(!(n<l))return A.a(b6,n)
d=b6[n]}B.a.m(s,n,d)}a1=c7-1}d3=A.b([],e0)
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
if(d){d=B.a.gH(d4)
if(!(d6<e1.length))return A.a(e1,d6)
B.a.e1(d,0,e1[d6])}else{d=B.a.gH(d4)
if(!(d6<e1.length))return A.a(e1,d6)
B.a.p(d,e1[d6])}}}for(d8=0;d8<d4.length;++d8){d=B.a.gD(d4[d8])
if(!(a1>=0&&a1<l))return A.a(b6,a1)
a9=b6[a1]?(d8+1)%d4.length:d8
if(!(a9<d5.length))return A.a(d5,a9)
d.x=d5[a9]}if(!(a1>=0&&a1<l))return A.a(b6,a1)
d=b6[a1]?new A.aV(d4,f):d4
B.a.A(d3,J.tW(d,new A.oG(),h))}return d3},
ab:function ab(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
T:function T(a,b,c,d,e,f,g,h,i,j){var _=this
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
kx:function kx(a){this.a=a},
kv:function kv(){},
kw:function kw(a){this.a=a},
ky:function ky(){},
kD:function kD(){},
kz:function kz(){},
kA:function kA(){},
kB:function kB(a){this.a=a},
kC:function kC(){},
bh:function bh(a){var _=this
_.a=a
_.r=_.f=_.e=_.d=_.c=_.b=$},
kk:function kk(a){this.a=a},
ki:function ki(){},
kj:function kj(){},
kf:function kf(){},
ke:function ke(){},
km:function km(){},
kl:function kl(){},
kh:function kh(a){this.a=a},
kg:function kg(){},
kn:function kn(){},
kd:function kd(a){this.a=a},
kb:function kb(){},
kc:function kc(){},
ko:function ko(a){this.a=a},
kp:function kp(a){this.a=a},
kq:function kq(){},
kr:function kr(){},
ks:function ks(){},
kt:function kt(){},
ku:function ku(){},
ka:function ka(a){this.a=a},
fe:function fe(a,b){this.a=a
this.b=b},
tF:function tF(){},
rS:function rS(){},
rY:function rY(){},
rT:function rT(a){this.a=a},
rU:function rU(){},
rV:function rV(){},
rR:function rR(){},
rW:function rW(){},
rX:function rX(){},
h7:function h7(a,b,c,d,e,f){var _=this
_.a=a
_.c=_.b=$
_.d=b
_.e=c
_.f=d
_.r=e
_.w=f},
m4:function m4(){},
m5:function m5(){},
m6:function m6(){},
m7:function m7(){},
m8:function m8(){},
m9:function m9(a){this.a=a},
mg:function mg(a,b){this.a=a
this.b=b},
mh:function mh(a,b){this.a=a
this.b=b},
mi:function mi(a,b,c){this.a=a
this.b=b
this.c=c},
md:function md(a,b){this.a=a
this.b=b},
me:function me(a,b){this.a=a
this.b=b},
mf:function mf(a,b){this.a=a
this.b=b},
m1:function m1(a){this.a=a},
m3:function m3(a){this.a=a},
m2:function m2(a){this.a=a},
ma:function ma(a){this.a=a},
mb:function mb(a){this.a=a},
mc:function mc(a){this.a=a},
mj:function mj(a){this.a=a},
mk:function mk(a){this.a=a},
ml:function ml(a,b){this.a=a
this.b=b},
oX:function oX(a){this.a=a},
oY:function oY(a){this.a=a},
q2:function q2(){},
q0:function q0(){},
q1:function q1(){},
q3:function q3(){},
q4:function q4(a){this.a=a},
cv:function cv(a,b,c){this.a=a
this.b=b
this.c=c},
mm:function mm(a,b){this.a=a
this.b=b
this.c=0},
mn:function mn(){},
mo:function mo(a){this.a=a},
lx:function lx(a,b){this.a=a
this.b=b},
ly:function ly(){},
lz:function lz(){},
lA:function lA(){},
lB:function lB(){},
lC:function lC(a,b,c){this.a=a
this.b=b
this.c=c},
a9:function a9(a,b,c,d,e,f,g,h){var _=this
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
lT:function lT(){},
lU:function lU(a){this.a=a},
lV:function lV(a){this.a=a},
lW:function lW(){},
qF:function qF(){},
qG:function qG(){},
qE:function qE(a){this.a=a},
pY:function pY(){},
pZ:function pZ(){},
q_:function q_(){},
t_:function t_(){},
pv:function pv(){},
pw:function pw(){},
px:function px(){},
qn:function qn(){},
qm:function qm(a,b){this.a=a
this.b=b},
qo:function qo(){},
q6:function q6(){},
q7:function q7(){},
q8:function q8(){},
ot:function ot(){},
tC:function tC(){},
tD:function tD(){},
t6:function t6(){},
ov:function ov(){},
p9:function p9(a){this.a=a},
pf:function pf(a){this.a=a},
pe:function pe(a,b){this.a=a
this.b=b},
qp:function qp(){},
oA:function oA(){},
oB:function oB(){},
oC:function oC(){},
oH:function oH(){},
oQ:function oQ(a,b,c){this.a=a
this.b=b
this.c=c},
oR:function oR(a){this.a=a},
oy:function oy(a,b,c){this.a=a
this.b=b
this.c=c},
oW:function oW(a){this.a=a},
oV:function oV(a,b,c){this.a=a
this.b=b
this.c=c},
oP:function oP(a){this.a=a},
oI:function oI(a,b,c){this.a=a
this.b=b
this.c=c},
oU:function oU(a,b){this.a=a
this.b=b},
oS:function oS(a,b){this.a=a
this.b=b},
oT:function oT(){},
oz:function oz(a){this.a=a},
oJ:function oJ(a,b){this.a=a
this.b=b},
oK:function oK(a,b,c){this.a=a
this.b=b
this.c=c},
oL:function oL(a,b){this.a=a
this.b=b},
oM:function oM(a){this.a=a},
oN:function oN(a){this.a=a},
oO:function oO(a){this.a=a},
oD:function oD(a){this.a=a},
oE:function oE(a){this.a=a},
oF:function oF(){},
oG:function oG(){},
zF(a,b,c,d){var s,r=A.iX(b,B.ay)
if(r==null)r=B.a6
s=A.E(b)
return new A.fy(r,A.wc(new A.S(b,s.i("i<ab>(1)").a(new A.k4()),s.i("S<1,i<ab>>"))),a,A.wc(d),c)},
wc(a){var s,r,q,p,o=A.b([],t.b)
for(s=J.r(a);s.k();)for(r=J.r(s.gn());r.k();){q=r.gn().e
p=q.length
if(2>=p)return A.a(q,2)
if(q[2]>0){if(3>=p)return A.a(q,3)
p=q[3]>0}else p=!1
if(p)o.push(q)}return o},
CJ(a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="Annots",e={},d=a5.h(0,f),c=d instanceof A.y,b=c?a1.h(0,d.a):d,a=t.j
if(!a.b(b))return
s=a6.h(0,a4)
s.toString
s=t.f.a(s).h(0,f)
if(s instanceof A.y)s=a6.h(0,s.a)
s.toString
a.a(s)
a=A.x(t.S,t.hv)
for(r=A.a0(s,0,t.z),q=J.r(r.a),p=r.b,r=new A.z(q,p,A.h(r).i("z<1>")),o=t.G,n=a6.b,m=a6.a;r.k();){l=r.c
l=l>=0?new A.v(p+l,q.gn()):A.q(A.G())
k=l.b
if(k instanceof A.y){j=k.a
if(n.v(j)){j=n.h(0,j)
j.toString
j=new A.a3(m,j)
j.t()
j.t()
j.t()
j=j.V()
i=j}else i=null}else i=k
if(o.b(i)){j=J.D(i.h(0,"Subtype"),"/Link")
h=i}else{h=null
j=!1}if(j)a.m(0,l.a,A.C_(a6,h,a2))}a.bV(0,new A.qN())
if(a.a===0)return
g=a7.$0()
e.a=0
r=A.t(b,t.X)
e.b=!0
a.a4(0,new A.qO(e,a1,b,a6,s,g,a3,new A.qQ(e),a2,a0,r))
if(e.b)return
B.a.bV(r,new A.qP())
if(c)a0.m(0,d.a,r)
else a5.m(0,f,r)},
C_(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h="QuadPoints",g={},f=new A.pr(a),e=new A.pp(c),d=f.$1(b.h(0,"Rect"))
if(d==null||J.aa(d)!==4)return B.a5
s=e.$1(d)
r=f.$1(b.h(0,h))
if(r!=null){q=J.w(r)
q=q.gl(r)===0||B.b.af(q.gl(r),8)!==0}else q=!0
if(q)return A.b([new A.cw(s,null)],t.J)
q=A.b([],t.kJ)
for(p=J.w(r),o=t.j,n=a.b,m=a.a,l=0;l<p.gl(r);l=k){k=l+8
j=e.$1(p.ag(r,l,k))
i=b.h(0,h)
if(i instanceof A.y){i=i.a
if(n.v(i)){i=n.h(0,i)
i.toString
i=new A.a3(m,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null}i.toString
q.push(new A.cw(j,J.yO(o.a(i),l,k)))}g.a=g.b=g.c=g.d=null
p=J.w(s)
o=p.gl(s)===4
if(o){g.d=p.h(s,0)
g.c=p.h(s,1)
g.b=p.h(s,2)
g.a=p.h(s,3)}if(!o)throw A.f(A.M("Pattern matching error"))
return B.a.Y(q,new A.pq(g))?q:A.b([new A.cw(s,null)],t.J)},
AI(a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=J.w(a9),a5=a4.gl(a9),a6=b0.r
if(a6===$)a6=b0.r=b0.c.length+b0.e.length+(b0.d.length+b0.f.length+b0.a.length)*5
b2.$1(a5*a6+b1.length)
s=new A.nz(a9)
a5=b0.c
r=A.E(a5)
q=r.i("N<1>")
p=A.t(new A.N(a5,r.i("k(1)").a(s),q),q.i("e.E"))
a5=b0.d
r=A.E(a5)
o=new A.N(a5,r.i("k(1)").a(new A.nt(a9)),r.i("N<1>"))
n=B.a.J(a5,new A.nu(a9))
if(p.length===0&&!o.gq(0).k()&&!n)return a3
a5=b0.e
r=A.E(a5)
q=r.i("N<1>")
m=A.t(new A.N(a5,r.i("k(1)").a(s),q),q.i("e.E"))
a5=t.b
r=A.b([],a5)
for(q=b0.f,l=q.length,k=0;k<q.length;q.length===l||(0,A.u)(q),++k){j=q[k]
if(a4.J(a9,new A.nv(j)))r.push(j)}if(r.length===0){a4=m.length
a4=a4*10>p.length+a4}else a4=!0
if(a4){if(!o.gq(0).k()){a4=p.length
a4=a4*10<=a4+m.length}else a4=!1
if(a4)return a3
a4=A.t(m,t.H)
B.a.A(a4,r)
return A.AN(a9,a4)}if(p.length===0)return B.a5
a4=A.b([],t.w)
for(r=b0.a,q=r.length,k=0;k<r.length;r.length===q||(0,A.u)(r),++k){i=r[k]
if(J.b7(i.a,new A.nw(s)))a4.push(i)}a5=A.b([],a5)
for(r=a4.length,k=0;k<a4.length;a4.length===r||(0,A.u)(a4),++k)for(q=J.r(a4[k].a);q.k();){l=q.gn().r
if(l!=null)a5.push(l)}if(a5.length===0)return B.a5
h=A.n5(a5)
a5=A.b([],t.nk)
for(r=b1.length,k=0;k<b1.length;b1.length===r||(0,A.u)(b1),++k){i=b1[k]
if(A.n4(i.b,h)>0)a5.push(i)}B.a.a1(a5,new A.nx(h))
if(a5.length===0)return B.a5
g=a8.h(0,"A")
if(g instanceof A.y)g=a7.h(0,g.a)
r=t.f.b(g)
if(r?J.D(g.h(0,"S"),"/GoTo"):a8.v("Dest"))return a3
if(r){r=g.h(0,"URI")
f=A.Aq(r instanceof A.y?a7.h(0,r.a):r)}else f=a3
if(B.a.J(a4,new A.ny()))e=""
else{r=A.b([],t.s)
for(q=a4.length,k=0;k<a4.length;a4.length===q||(0,A.u)(a4),++k){i=a4[k]
for(l=b0.giI().h(0,i),d=l.length,c=0;c<l.length;l.length===d||(0,A.u)(l),++c){b=l[c].a
a=b[3]
a0=b[2]
if(s.$1(b[0]))r.push((a0?" ":"")+a)}}e=B.a.cV(r)}a4=A.b([e],t.s)
if(f!=null)a4.push(f)
r=a4.length
k=0
for(;k<a4.length;a4.length===r||(0,A.u)(a4),++k){a1=a4[k]
b2.$1(a1.length*B.a.gD(a5).Q.length)
a2=A.BZ(a1,B.a.gD(a5))
if(a2!=null)return A.b([new A.cw(a2,a3)],t.J)}return B.a5},
AN(a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null,b=t.J,a=A.b([],b)
for(s=J.a7(a0),r=s.gq(a0);r.k();){q=r.gn()
if(B.a.J(a1,new A.o0(q)))a.push(q)}if(s.gl(a0)>1&&a.length!==0)return a.length<s.gl(a0)?a:c
p=A.n5(a1)
o=c
n=c
m=c
l=p[0]
o=p[1]
n=p[2]
m=p[3]
a=A.b([],t.b)
for(s=s.gq(a0);s.k();)a.push(s.gn().a)
k=A.n5(a)
j=c
i=c
h=c
g=k[0]
j=k[1]
i=k[2]
h=k[3]
if(typeof l!=="number")return l.aC()
f=Math.max(l-1,A.aW(g))
if(typeof o!=="number")return o.aC()
e=Math.max(o-1,A.aW(j))
if(typeof n!=="number")return A.C(n)
if(typeof g!=="number")return g.O()
if(typeof i!=="number")return A.C(i)
d=Math.min(l+n+1,g+i)
if(typeof m!=="number")return A.C(m)
if(typeof j!=="number")return j.O()
if(typeof h!=="number")return A.C(h)
return A.b([new A.cw(A.b([f,e,d-f,Math.min(o+m+1,j+h)-e],t.u),c)],b)},
BZ(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=B.f.eh(B.f.ck(a),A.af("\\s+",!0,!1,!1)),f=A.E(g)
g=new A.N(g,f.i("k(1)").a(new A.pk()),f.i("N<1>"))
f.i("n(1)").a(A.xx())
if(g.gL(0))return null
s=new A.bg("")
r=A.b([],t.t)
for(q=b.Q,p=A.a0(q,0,t.ce),o=J.r(p.a),n=p.b,p=new A.z(o,n,A.h(p).i("z<1>")),m=t.S;p.k();){l=p.c
l=l>=0?new A.v(n+l,o.gn()):A.q(A.G())
k=l.b.a[3]
s.a+=k
B.a.A(r,A.aT(k.length,l.a,!1,m))}j=A.af("(?<![\\p{L}\\p{N}\\p{M}@/_.%+=&?#~-])(?:https?://|mailto:)?"+new A.bS(g,A.xx(),f.i("bS<1,n>")).ap(0,"\\s*")+"(?!/?[\\p{L}\\p{N}\\p{M}@_%+=&#~-]|[.:?][\\p{L}\\p{N}])",!1,!1,!0).cO(s.C(0))
if(j==null)return null
g=j.b.index
f=r.length
if(!(g>=0&&g<f))return A.a(r,g)
g=r[g]
p=j.gbP()-1
if(!(p>=0&&p<f))return A.a(r,p)
i=B.a.ag(q,g,r[p]+1)
p=A.E(i)
g=p.i("d(1)")
p=p.i("S<1,d>")
h=new A.S(i,g.a(new A.pl()),p).W(0,B.r)
q=b.b
if(1>=q.length)return A.a(q,1)
f=q[1]
p=new A.S(i,g.a(new A.pm()),p).W(0,B.o)
if(3>=q.length)return A.a(q,3)
return A.b([h,f,p-h,q[3]],t.u)},
Aq(a){var s,r,q,p,o,n,m
if(typeof a!="string"||a.length<2)return null
s=B.f.bd(a,1,a.length-1)
if(B.f.d7(a,"<")){r=A.b([],t.t)
for(q=A.af("[0-9a-fA-F]{2}",!0,!1,!1).cD(0,s),q=new A.eh(q.a,q.b,q.c),p=t.lu;q.k();){o=q.d
n=(o==null?p.a(o):o).b
if(0>=n.length)return A.a(n,0)
n=n[0]
n.toString
r.push(A.bC(n,16))}m=A.bI(r,0,null)}else m=A.DC(s,A.af("\\\\([0-7]{1,3}|.)",!0,!0,!1),t.jt.a(t.po.a(new A.n2())),null)
return B.f.h0(B.f.h0(m,A.af("^(https?://|mailto:)",!1,!1,!1),""),A.af("/$",!0,!1,!1),"")},
C3(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=A.b([],t.b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.u)(a),++r)d.push(a[r].a)
q=A.n5(d)
p=e
o=e
n=e
m=q[0]
p=q[1]
o=q[2]
n=q[3]
l=b.bn(m,p)
k=l.a
j=l.b
if(typeof m!=="number")return m.O()
if(typeof o!=="number")return A.C(o)
if(typeof p!=="number")return p.O()
if(typeof n!=="number")return A.C(n)
i=b.bn(m+o,p+n)
h=i.a
g=i.b
d=A.b([],t.s)
for(s=[Math.min(k,h),Math.min(j,g),Math.max(k,h),Math.max(j,g)],f=s.length,r=0;r<f;++r)d.push(B.c.aF(s[r],3))
return d},
x2(a,b){var s=J.w(b),r=J.w(a),q=s.h(b,0)+s.h(b,2)/2-r.h(a,0),p=s.h(b,1)+s.h(b,3)/2-r.h(a,1)
return q>=0&&p>=0&&q<=r.h(a,2)&&p<=r.h(a,3)},
n4(a,b){var s=J.w(a),r=J.w(b)
return Math.max(0,Math.min(s.h(a,0)+s.h(a,2),r.h(b,0)+r.h(b,2))-Math.max(s.h(a,0),r.h(b,0)))*Math.max(0,Math.min(s.h(a,1)+s.h(a,3),r.h(b,1)+r.h(b,3))-Math.max(s.h(a,1),r.h(b,1)))},
pR(a,b){var s=J.w(a),r=s.h(a,2)*s.h(a,3)
return r===0?0:A.n4(a,b)/r},
n5(a){var s,r,q=A.E(a),p=q.i("d(1)")
q=q.i("S<1,d>")
s=new A.S(a,p.a(new A.n6()),q).W(0,B.r)
r=new A.S(a,p.a(new A.n7()),q).W(0,B.r)
return A.b([s,r,new A.S(a,p.a(new A.n8()),q).W(0,B.o)-s,new A.S(a,p.a(new A.n9()),q).W(0,B.o)-r],t.u)},
fy:function fy(a,b,c,d,e){var _=this
_.a=a
_.b=$
_.c=b
_.d=c
_.e=d
_.f=e
_.r=$},
k4:function k4(){},
qN:function qN(){},
qQ:function qQ(a){this.a=a},
qO:function qO(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
qM:function qM(){},
qP:function qP(){},
pr:function pr(a){this.a=a},
ps:function ps(){},
pp:function pp(a){this.a=a},
pq:function pq(a){this.a=a},
nz:function nz(a){this.a=a},
nA:function nA(a){this.a=a},
nt:function nt(a){this.a=a},
ns:function ns(a){this.a=a},
nu:function nu(a){this.a=a},
nr:function nr(a){this.a=a},
nv:function nv(a){this.a=a},
nw:function nw(a){this.a=a},
nq:function nq(a){this.a=a},
nx:function nx(a){this.a=a},
ny:function ny(){},
np:function np(){},
o0:function o0(a){this.a=a},
pk:function pk(){},
pl:function pl(){},
pm:function pm(){},
n2:function n2(){},
n6:function n6(){},
n7:function n7(){},
n8:function n8(){},
n9:function n9(){},
y3(a,b,c){var s,r,q,p,o,n,m,l,k=A.bH(a),j=A.Y(t.S)
for(s=k.b,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=t.G,p=k.a;r.k();){o=r.d
if(s.v(o)){n=s.h(0,o)
n.toString
n=new A.a3(p,n)
n.t()
n.t()
n.t()
m=n.V()}else m=null
if(q.b(m)&&B.e0.u(0,m.h(0,"Subtype"))&&!m.v("Resources"))j.p(0,o)}if(j.a===0)return a
l=A.bH(b.$0())
return A.xr(k,l,new A.tw(k,j,c,l))},
Dv(a,b){var s=A.bH(a),r=s.b
if(!new A.a8(r,A.h(r).i("a8<1>")).J(0,new A.tu(s)))return a
return A.xr(s,A.bH(b.$0()),new A.tv())},
xr(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=t.S,c=t.X,b=A.x(d,c),a=A.Y(d)
for(s=a0.b,r=A.h(s),q=new A.a1(s,s.r,s.e,r.i("a1<1>")),p=t.N,o=t.G,n=a1.b,m=a0.a,l=a1.a;q.k();){k=q.d
if(s.v(k)){j=s.h(0,k)
j.toString
j=new A.a3(m,j)
j.t()
j.t()
j.t()
i=j.V()}else i=null
if(n.v(k)){j=n.h(0,k)
j.toString
j=new A.a3(l,j)
j.t()
j.t()
j.t()
h=j.V()}else h=null
if(!o.b(i)||!J.D(i.h(0,"Type"),"/Page")||!o.b(h))continue
g=A.x8(a0,i)
f=a2.$3(i,g,A.x8(a1,h))
if(A.cB(f)===A.cB(g))continue
j=A.cS(p,c)
j.A(0,i)
j.m(0,"Resources",f)
b.m(0,k,j)
a1.cN(f,a)}if(b.a===0)return m
d=A.x(d,t._)
e=new A.c3(d)
e.fm(0,a0,b)
for(c=r.i("a8<1>"),c=a.bx(A.aS(new A.a8(s,c),c.i("e.E"))),c=A.aN(c,c.r,A.h(c).c),s=c.$ti.c,r=a1.c,q=t.h;c.k();){p=c.d
if(p==null)p=s.a(p)
if(n.v(p)){o=n.h(0,p)
o.toString
o=new A.a3(l,o)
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
return e.aS(d)},
x8(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.y){r=s.a
if(o.v(r)){r=o.h(0,r)
r.toString
r=new A.a3(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.y){r=m.a
if(o.v(r)){r=o.h(0,r)
r.toString
r=new A.a3(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.A},
BN(a,b){var s,r,q,p,o,n,m,l=[],k=b.h(0,"Annots")
if(k instanceof A.y)k=a.h(0,k.a)
if(t.j.b(k))for(s=J.r(k),r=t.G,q=a.b,p=a.a;s.k();){o=s.gn()
if(o instanceof A.y){n=o.a
if(q.v(n)){n=q.h(0,n)
n.toString
n=new A.a3(p,n)
n.t()
n.t()
n.t()
n=n.V()
m=n}else m=null}else m=o
if(r.b(m))l.push(m.h(0,"AP"))}return l},
tw:function tw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
tu:function tu(a){this.a=a},
tv:function tv(){},
xW(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t),i=A.Y(t.S),h=a.d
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
m=new A.a3(p,m)
m.t()
m.t()
m.t()
l=m.V()}else l=null
if(!s.b(l))continue
k=l.h(0,"Kids")
if(k instanceof A.y){m=k.a
if(q.v(m)){m=q.h(0,m)
m.toString
m=new A.a3(p,m)
m.t()
m.t()
m.t()
m=m.V()
k=m}else k=null}if(h.b(k))B.a.A(r,J.yJ(k))
else B.a.p(j,o)}return j},
xQ(a,b){var s,r,q=t.G,p=t.f,o=a.b,n=a.a,m=b,l=0
for(;;){if(!(p.b(m)&&l<100))break
s=m.h(0,"Resources")
if(s instanceof A.y){r=s.a
if(o.v(r)){r=o.h(0,r)
r.toString
r=new A.a3(n,r)
r.t()
r.t()
r.t()
r=r.V()
s=r}else s=null}if(q.b(s))return s
m=m.h(0,"Parent")
if(m instanceof A.y){r=m.a
if(o.v(r)){r=o.h(0,r)
r.toString
r=new A.a3(n,r)
r.t()
r.t()
r.t()
r=r.V()
m=r}else m=null}++l}return B.A},
uc(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g="Contents",f=a.h(0,b)
f.toString
s=t.f
s.a(f)
r=f.h(0,g)
if(r instanceof A.y)r=a.h(0,r.a)
q=A.b([],t.t)
if(t.j.b(r))for(p=J.r(r),o=a.b,n=a.a;p.k();){m=p.gn()
if(m instanceof A.y){l=m.a
if(o.v(l)){l=o.h(0,l)
l.toString
l=new A.a3(n,l)
l.t()
l.t()
l.t()
l=l.V()}else l=null
l=s.b(l)}else l=!1
if(l)q.push(m.a)
else q.push(A.q(B.eF))}else{k=f.h(0,g)
if(k instanceof A.y){j=k.a
s=r!=null}else{j=null
s=!1}if(s)q.push(j)}i=new A.dG($.dV())
for(s=q.length,h=0;h<q.length;q.length===s||(0,A.u)(q),++h){i.p(0,A.DM(a,q[h],Math.max(0,33554432-i.gl(0))))
i.iR(10)}f=c==null?A.xQ(a,f):c
s=t.N
q=t.y
return new A.lX(a,f,new A.i9(i.bm()),A.x(s,q),A.x(s,q)).jI()},
jL:function jL(a,b,c){this.a=a
this.b=b
this.c=c},
dp:function dp(a,b,c,d,e,f,g,h,i,j){var _=this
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
jT:function jT(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lX:function lX(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$
_.f=d
_.r=e},
lY:function lY(a,b){this.a=a
this.b=b},
lZ:function lZ(a){this.a=a},
m_:function m_(a){this.a=a},
wi(a){return new A.ar(a)},
zu(a){return a===32||a===10||a===13||a===9||a===12||a===0},
zt(a){var s
A:{if(40===a||41===a||91===a||93===a||60===a||62===a||47===a||37===a){s=!0
break A}s=A.zu(a)
break A}return s},
DM(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.h(0,b),f=t.f
if(!f.b(g))throw A.f(B.eB)
s=new A.tE(a,g)
if(g.v("F"))throw A.f(B.ez)
r=s.$1("DecodeParms")
q=a.bL(b)
for(p=t.X,o=A.a0(s.$1("Filter"),0,p),n=J.r(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>")),l=a.b,k=a.a;o.k();q=j){j=o.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.G())
i=j.b
h=A.z9(r,j.a,p)
if(f.b(h)){j=h.h(0,"Predictor")
if(j instanceof A.y){j=j.a
if(l.v(j)){j=l.h(0,j)
j.toString
j=new A.a3(k,j)
j.t()
j.t()
j.t()
j=j.V()}else j=null}j=!B.e6.u(0,j)}else j=!1
if(j)throw A.f(B.eH)
A:{if("/FlateDecode"===i||"/Fl"===i){j=A.Ba(q,c)
break A}if("/ASCIIHexDecode"===i||"/AHx"===i){j=A.B0(q)
break A}if("/ASCII85Decode"===i||"/A85"===i){j=A.B_(q)
break A}j=A.q(A.wi("It is packed with "+A.O(i)+"."))}}if(q.length>c)throw A.f(B.bs)
return q},
Ba(a,b){var s,r,q,p
try{s=B.bE.iZ(a,b)
if(J.aa(s)===0&&a.length>16)throw A.f(B.eC)
return s}catch(q){p=A.az(q)
if(p instanceof A.ar)throw q
else if(p instanceof A.eH)throw A.f(B.bs)
else{r=p
p=A.wi("It is damaged: "+A.O(r))
throw A.f(p)}}},
B0(a){var s,r,q,p,o=t.t,n=A.b([],o)
for(s=A.ah(a),r=s.i("k(I.E)").a(new A.os()),s=new A.dF(B.e.gq(a),r,s.i("dF<I.E>"));s.k();){r=s.gn()
if(!(r===32||r===10||r===13||r===9||r===12||r===0)){r=A.ee(A.c6(r),16)
n.push(r==null?A.q(B.eG):r)}}if((n.length&1)===1)B.a.p(n,0)
o=A.b([],o)
for(q=0;s=n.length,q<s;q+=2){r=n[q]
p=q+1
if(!(p<s))return A.a(n,p)
o.push(r*16+n[p])}return new Uint8Array(A.Q(o))},
B_(a){var s,r,q,p=new A.dG($.dV()),o=A.b([],t.t),n=new A.or(o,p)
for(s=a.length,r=0;r<s;++r){q=a[r]
if(q===126)break
if(q===32||q===10||q===13||q===9||q===12||q===0)continue
if(q===122&&o.length===0)p.p(0,B.co)
else if(q<33||q>117)throw A.f(B.ex)
else{B.a.p(o,q-33)
if(o.length===5)n.$0()}}if(o.length!==0)n.$0()
return p.bm()},
ar:function ar(a){this.a=a},
c9:function c9(a){this.a=a},
cV:function cV(a,b){this.a=a
this.b=b},
b2:function b2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bs:function bs(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i9:function i9(a){var _=this
_.a=a
_.b=0
_.c=$
_.d=0},
tE:function tE(a,b){this.a=a
this.b=b},
os:function os(){},
or:function or(a,b){this.a=a
this.b=b},
Dz(a,b,c,d){var s,r,q={},p=c==null
if(!p&&!d){if(c.length===0)A.q(B.bS)
s=$.vf()
if(!s.b.test(c))A.q(B.bP)
if(B.ac.ae(c).length>127)A.q(B.bK)}q.a=null
q.b=-4
r=A.ak(A.ax(a,b),new A.tz(q,c,b,a),t.nh)
if(r==null)throw A.f(B.I)
q=p?null:A.zA(c,q.a,q.b)
p=A.b([],t.h)
s=t.S
return new A.lL(r,q,new A.d_(p),A.x(s,s),A.b([],t.eL)).jN()},
tz:function tz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
A5(a){var s,r,q,p,o=t.t,n=A.b([40],o)
for(s=a.length,r=0;r<s;++r){q=a[r]
p=A.b([],o)
if(q===40||q===41||q===92||q===13)p.push(92)
p.push(q===13?114:q)
B.a.A(n,p)}n.push(41)
return new Uint8Array(A.Q(n))},
wq(){return A.q(B.c7)},
bj(){return A.q(B.I)},
lL:function lL(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=0},
lO:function lO(a,b){this.a=a
this.b=b},
lP:function lP(){},
lM:function lM(a){this.a=a},
lN:function lN(){},
ap(a,b,c,d){var s,r=a.cE(b)
try{s=c.$1(r)
return s}finally{a.j("free",A.b([A.m(r)],t.a),t.n)}},
ck(a,b,c,d){return A.ap(a,b.length,new A.jW(a,b,c,d),d)},
jX(a,b,c,d){return A.ck(a,J.bP(B.a8.gK(new Int32Array(A.Q(b)))),c,d)},
ib(a,b,c,d){return A.ck(a,J.bP(B.C.gK(new Float32Array(A.Q(b)))),c,d)},
ec(a,b,c,d){var s=A.t(B.ac.ae(b),t.S)
s.push(0)
return A.ck(a,new Uint8Array(A.Q(s)),c,d)},
ud(a,b,c,d){var s=A.t(new A.aB(b),t.S)
s.push(0)
return A.ck(a,J.bP(B.u.gK(new Uint16Array(A.Q(s)))),c,d)},
bG(a,b,c){return B.C.bJ(J.yF(B.e.gK(new Uint8Array(A.Q(a.ao(b,c*4))))))},
eb(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.ap(a,s,new A.jV(b,s,a),t.N)},
ia:function ia(){},
jW:function jW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jV:function jV(a,b,c){this.a=a
this.b=b
this.c=c},
fE:function fE(a,b){this.a=a
this.b=b},
kT:function kT(a,b){this.a=a
this.b=b},
kS:function kS(a,b,c){this.a=a
this.b=b
this.c=c},
kR:function kR(a,b){this.a=a
this.b=b},
kQ:function kQ(a,b){this.a=a
this.b=b},
Dp(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(d==null)d=e
if(c==null)c=b
if(!(e>0&&b>0&&d>=e&&c>=b)||!isFinite(d)||!isFinite(c))throw A.f(B.cb)
s=A.xD(a,B.as,88)
r=new A.t8()
q=B.p.ae("q "+new A.S(A.b([e,0,0,b,(d-e)/2,(c-b)/2],t.u),t.n4.a(r),t.mK).ap(0," ")+" cm /P Do Q")
p=new A.d_(A.b([],t.h))
o=A.b([],t.t)
n=new A.ta(p)
m=new A.t9(o,p,n)
n.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
m.$1("<</Type/Catalog/Pages 2 0 R>>")
m.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
m.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+A.O(r.$1(d))+" "+A.O(r.$1(c))+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
m.$2("<</Length "+q.length+">>",q)
m.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
l=p.gl(0)
n.$1("xref\n0 "+(o.length+1)+"\n0000000000 65535 f \n")
for(k=o.length,j=0;i=o.length,j<i;o.length===k||(0,A.u)(o),++j)n.$1(B.f.bU(B.b.C(o[j]),10,"0")+" 00000 n \n")
n.$1("trailer\n<</Size "+(i+1)+"/Root 1 0 R>>\nstartxref\n"+l+"\n%%EOF\n")
return p.bm()},
xD(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.f(B.ar)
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
r[o]=j}}s=new A.f5()
s.hm(e,B.e.gK(r),0,e,B.t,0,0,B.cg,b,e,0,3,e,e,B.t,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.jE(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.cu(B.be,B.af)
q.f=q.cu(B.b8,B.af)
q.r=q.cu(B.b0,B.b4)
q.w=q.cu(B.b5,B.b9)
q.ic()
q.hf(a1)
return q.j6(s,a0)},
t8:function t8(){},
ta:function ta(a){this.a=a},
t9:function t9(a,b,c){this.a=a
this.b=b
this.c=c},
DA(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h=B.cT.h(0,c)
h.toString
s=A.ak(A.ax(a,b),new A.tA(a),t.iR)
r=s.a
q=s.b
p=A.x(t.S,t.gk)
for(o=A.Cd(a,r).gaM(),o=o.gq(o),n=h.a,h=h.b;o.k();){m=o.gn()
l=m.a
k=m.b
j=A.A6(r,l)
i=j==null?null:A.Ce(a,j,k,n,h)
if(i!=null)p.m(0,l,i)}i=q==null?A.xo(r,p):A.Cp(a,b,q,p)
h=b.a
return i.length<h.length*0.99?i:h},
xo(a,b){var s,r,q,p,o,n,m,l,k,j=A.x(t.S,t._),i=new A.c3(j)
for(s=a.b,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=a.a,p=a.c,o=t.h;r.k();){n=r.d
m=b.h(0,n)
if(m==null){l=s.h(0,n)
l.toString
k=p.h(0,n)
k.toString
j.m(0,n,A.b([A.a2(q,l,k)],o))}else i.b4(0,n,m.a,m.b)}j=a.d
j===$&&A.j()
return i.aS(j)},
Cp(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a0.a===0)return A.xo(c,B.cR)
s=A.ak(A.ax(a,b),new A.qi(a,a0),t.m5)
r=c.b
q=A.h(r)
p=new A.a8(r,q.i("a8<1>")).W(0,B.ab)
o=A.b([],t.t)
for(n=s.b,m=new A.a1(n,n.r,n.e,A.h(n).i("a1<1>")),l=t.f,k=s.a;m.k();){j=m.d
if(j>p){if(n.v(j)){i=n.h(0,j)
i.toString
i=new A.a3(k,i)
i.t()
i.t()
i.t()
i=i.V()}else i=null
i=l.b(i)&&J.D(i.h(0,"Subtype"),"/Image")}else i=!1
if(i)o.push(j)}B.a.aZ(o)
if(o.length!==a0.a)throw A.f(B.I)
n=t.S
h=A.cS(n,n)
A.zk(h,new A.a8(a0,A.h(a0).i("a8<1>")),o)
n=A.x(n,t._)
g=new A.c3(n)
for(q=new A.a1(r,r.r,r.e,q.i("a1<1>")),o=c.a,m=c.c,k=t.h;q.k();){j=q.d
if(h.v(j))continue
if(r.v(j)){i=r.h(0,j)
i.toString
i=new A.a3(o,i)
i.t()
i.t()
i.t()
f=i.V()}else f=null
if(!A.v6(f,h)){i=r.h(0,j)
i.toString
e=m.h(0,j)
e.toString
n.m(0,j,A.b([A.a2(o,i,e)],k))}else{d=l.b(f)&&f.v("Length")
i=A.eD(f,h)
g.b4(0,j,i,d?c.bL(j):null)}}h.a4(0,new A.qj(s,g,a0))
r=c.d
r===$&&A.j()
return g.aS(r)},
Cd(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b={},a=t.S,a0=A.x(a,t._),a1=new A.c3(a0),a2=A.Y(a),a3=b.a=1
for(s=a5.b,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=a5.a,p=a5.c,o=t.h,n=t.f,m=t.N,l=!1;r.k();){k=r.d
if(s.v(k)){j=s.h(0,k)
j.toString
j=new A.a3(q,j)
j.t()
j.t()
j.t()
i=j.V()}else i=null
if(n.b(i)&&J.D(i.h(0,"Subtype"),"/Image")){j=A.ae(["Type","/XObject","Subtype","/Image","Width","1000003","Height",A.O(k),"ColorSpace","/DeviceGray","BitsPerComponent","8","Length","0"],m,m)
a1.b4(0,k,j,new Uint8Array(0))
l=!0}else{j=s.h(0,k)
j.toString
h=p.h(0,k)
h.toString
a0.m(0,k,A.b([A.a2(q,j,h)],o))}for(k=A.uH(i),j=k.$ti,k=new A.bA(k.a(),j.i("bA<1>")),j=j.c;k.k();){h=k.b
if(h==null)h=j.a(h)
if(A.AV(a5,h))return B.cS
for(h=h.gaM(),h=h.gq(h);h.k();){g=h.gn()
f=g.a
e=g.b
if(B.e3.u(0,f))a5.cN(e,a2)
if(f==="UserUnit"){g=b.a
d=A.fu(A.O(e))
if(d==null)d=a3
b.a=Math.max(g,d)}}}}c=A.x(a,t.kM)
if(!l)return c
a=a5.d
a===$&&A.j()
A.ak(A.ax(a4,new A.ba(a1.aS(a),null)),new A.pU(b,a4,new A.pV(a4,a2,c)),t.P)
return c},
AV(a,b){return!b.v("G")&&B.a.J(A.b(["TR","TR2"],t.s),new A.oa(a,b))},
uH(a){return new A.bL(A.BP(a),t.n3)},
BP(a){return function(){var s=a
var r=0,q=1,p=[],o,n
return function $async$uH(b,c,d){if(c===1){p.push(d)
r=q}for(;;)switch(r){case 0:n=t.G
r=n.b(s)?2:4
break
case 2:r=5
return b.b=s,1
case 5:o=s.gaG()
r=6
return b.fk(o.cK(o,A.y0(),n))
case 6:r=3
break
case 4:r=t.j.b(s)?7:8
break
case 7:r=9
return b.fk(J.tW(s,A.y0(),n))
case 9:case 8:case 3:return 0
case 1:return b.c=p.at(-1),3}}}},
A6(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4=a5.h(0,a6)
a4.toString
t.G.a(a4)
s=new A.lR(a5,a4)
r=new A.lS(s)
if(J.D(s.$1("ImageMask"),"true")||a4.v("Mask")||a4.v("F"))return a3
q=s.$1("SMask")
p=t.f
if(p.b(q)&&q.v("Matte")||!J.D(r.$1("SMaskInData"),0))return a3
o=s.$1("ColorSpace")
A:{n=!0
if("/DeviceGray"===o){p=n
break A}m=a3
l=a3
k=!1
if("/DeviceRGB"!==o){j=t.j.b(o)
i=!1
if(j){h=J.w(o)
m=h.gl(o)===2
if(m){l=h.h(o,0)
i="/CalRGB"===l}k=m}}else{j=!1
i=!0}if(i){p=!1
break A}g=a3
f=!1
i=!1
if(t.j.b(o))if(j?m:J.aa(o)===2){f="/ICCBased"===(k?l:J.X(o,0))
if(f){g=J.X(o,1)
i=g instanceof A.y}}if(i){i=f?g:J.X(o,1)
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
a2=new A.lQ(a5,a6,a4,a0,a1,p)
if(a2.dA("/JPXDecode"))return a4.v("Decode")?a3:a2
return B.a.u(B.cv,r.$1("BitsPerComponent"))?a2:a3},
Ce(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j=null,i=b.a.bL(b.b).length
if(i<3000)return j
s=b.d
r=b.e
q=Math.max(c.b/s,c.a/r)*d/72
if(!(q>0))return j
p=q<0.8
o=p?Math.max(1,B.c.au(s*q)):s
n=p?Math.max(1,B.c.au(r*q)):r
if((b.c.v("SMask")?s*r:o*n)>25e6)return j
m=A.AP(a,b,o,n)
if(m==null)return j
l=A.xD(m,p?B.ck:B.as,e)
k=!b.dA("/DCTDecode")&&!b.dA("/JPXDecode")?0.35:0.8
if(l.length>i*k)return j
return b.hk(o,n,l)},
AP(a,b,c,d){var s,r
if(b.c.v("SMask")){s=A.wP(a,b.fo(!0),b.d,b.e)
if(!A.x4(s)){if(!A.Cj(s))return null
return c===s.b&&d===s.c?s:A.Cb(a,s,c,d)}}r=A.wP(a,b.fo(!1),c,d)
return A.x4(r)?r:null},
wP(a,b,c,d){return A.ak(A.ax(a,new A.ba(b,null)),new A.o4(a,c,d),t.C)},
Cb(a,b,c,d){return A.ak(A.e9(a),new A.pQ(a,b,c,d),t.C)},
wO(a,b,c,d){return A.uS(a,c,d,new A.o1(a,b,c,d),!1)},
x4(a){var s,r,q=a.a
for(s=q.length,r=3;r<s;r+=4)if(q[r]!==255)return!1
return!0},
Cj(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c={}
c.a=null
s=c.a=a.a
r=a.b
q=s.BYTES_PER_ELEMENT
p=A.bf(0,null,B.b.dd(s.byteLength,q))*q
if(B.b.af(p,4)!==0)A.q(A.b8("The number of bytes to view must be a multiple of 4",null))
o=J.tU(B.e.gK(s),s.byteOffset+0*q,B.b.a3(p,4))
n=new A.q5(c)
for(m=o.length,l=o.$flags|0,k=null,j=0;j<m;j=i){i=j+r
h=j
for(;;){if(!(h<i&&n.$1(h)))break;++h}if(h===i){if(k!=null)B.w.al(o,j,i,o,k)
continue}if(!(h>=0&&h<m))return A.a(o,h)
B.w.aE(o,j,h,o[h])
for(g=h+1;g<i;++g)if(n.$1(g)){f=g-1
if(!(f<m))return A.a(o,f)
f=o[f]
l&2&&A.l(o)
if(!(g<m))return A.a(o,g)
o[g]=f}if(k==null)for(e=0;e<j;e=d){d=e+r
B.w.al(o,e,d,o,j)}k=j}for(m=c.a,l=m.length,f=m.$flags|0,g=3;g<l;g+=4){f&2&&A.l(m)
m[g]=255}return k!=null},
tA:function tA(a){this.a=a},
qi:function qi(a,b){this.a=a
this.b=b},
qh:function qh(a,b,c){this.a=a
this.b=b
this.c=c},
qg:function qg(a,b,c){this.a=a
this.b=b
this.c=c},
qj:function qj(a,b,c){this.a=a
this.b=b
this.c=c},
pV:function pV(a,b,c){this.a=a
this.b=b
this.c=c},
pW:function pW(a,b,c){this.a=a
this.b=b
this.c=c},
pX:function pX(a,b){this.a=a
this.b=b},
pU:function pU(a,b,c){this.a=a
this.b=b
this.c=c},
pT:function pT(a,b,c){this.a=a
this.b=b
this.c=c},
oa:function oa(a,b){this.a=a
this.b=b},
lQ:function lQ(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
lR:function lR(a,b){this.a=a
this.b=b},
lS:function lS(a){this.a=a},
o4:function o4(a,b,c){this.a=a
this.b=b
this.c=c},
o3:function o3(a,b,c){this.a=a
this.b=b
this.c=c},
pQ:function pQ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pP:function pP(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
o1:function o1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
q5:function q5(a){this.a=a},
zA(a,b,c){var s,r,q,p,o,n=A.iZ(32),m=new A.k1(n),l=m.$1(a),k=l.a,j=l.b,i=m.$2(b==null?a:b,k),h=i.a,g=i.b,f=new A.eG(A.u_(n)),e=A.b([],t.t)
for(s=0;s<4;++s)e.push(B.b.E(c,8*s)&255)
for(s=4;s<8;++s)e.push(255)
B.a.A(e,new A.aB("Tadb"))
B.a.A(e,A.iZ(4))
r=A.hm(k)
q=A.hm(j)
p=A.hm(h)
o=A.hm(g)
return new A.k0(f,"<</Filter/Standard/V 5/R 6/Length 256/P "+c+"/CF<</StdCF<</AuthEvent/DocOpen/CFM/AESV3/Length 32>>>>/StmF/StdCF/StrF/StdCF/U"+r+"/UE"+q+"/O"+p+"/OE"+o+"/Perms"+A.hm(A.wQ(f,new Uint8Array(16),e))+">>")},
hm(a){var s,r,q,p,o,n="0123456789ABCDEF"
for(s=a.length,r=0,q="<";r<s;++r,q=o){p=a[r]
o=p>>>4
if(!(o<16))return A.a(n,o)
o=q+n[o]+n[p&15]}s=q+">"
return s.charCodeAt(0)==0?s:s},
y5(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.S,e=A.t(a,f)
B.a.A(e,b)
B.a.A(e,c)
s=new Uint8Array(A.Q(B.aK.ae(e).a))
for(e=t.L,r=t.t,q=1;;++q){p=A.t(a,f)
B.a.A(p,s)
B.a.A(p,c)
o=A.u_(A.a2(s,0,16))
n=A.a2(s,16,32)
m=A.b([],r)
for(l=0;l<64;++l)B.a.A(m,p)
p=A.t(n,f)
B.a.A(p,m)
k=new Uint8Array(A.Q(p))
new A.eG(o).dZ(k)
j=new Uint8Array(k.subarray(16,A.ca(16,null,k.length)))
p=A.ah(j)
o=new A.bx(j,0,16,p.i("bx<I.E>"))
o.cr(j,0,16,p.i("I.E"))
i=B.b.af(o.W(0,new A.tB()),3)
o=[B.aK,B.bF,B.bG]
if(!(i<o.length))return A.a(o,i)
o=o[i]
e.a(j)
h=new A.eZ()
g=o.c1(h)
if(g.w)A.q(A.M("Hash.add() called after close()."))
p=j.length
g.r=g.r+p
g.em(j,0,p)
g.bv()
s=new Uint8Array(A.Q(h.a.a))
if(q>=64){if(p===0)A.q(A.G())
o=p-1
if(!(o>=0))return A.a(j,o)
o=j[o]<=q-32
p=o}else p=!1
if(p)return new Uint8Array(s.subarray(0,A.ca(0,32,s.length)))}},
wQ(a,b,c){var s,r=A.t(b,t.S)
B.a.A(r,c)
s=new Uint8Array(A.Q(r))
a.dZ(s)
return B.e.cp(s,16)},
iZ(a){var s,r=A.b([],t.t)
for(s=0;s<a;s+=4)r.push($.yz().jF(4294967296))
return J.bP(B.w.gK(new Uint32Array(A.Q(r))))},
k0:function k0(a,b){this.a=a
this.b=b},
k1:function k1(a){this.a=a},
tB:function tB(){},
bH(a){var s=t.S
s=new A.b4(a,A.x(s,s),A.x(s,s))
s.hn(a)
return s},
cB(a){var s,r,q,p
A:{if(a instanceof A.y){s=""+a.a+" 0 R"
break A}if(t.f.b(a)){s=A.b([],t.s)
for(r=a.gaM(),r=r.gq(r);r.k();){q=r.gn()
p=q.a
a=q.b
s.push("/"+A.O(p)+" "+A.cB(a))}s="<<"+B.a.cV(s)+">>"
break A}if(t.j.b(a)){s="["+J.j5(a,A.Dx(),t.N).ap(0," ")+"]"
break A}s=A.O(a)
break A}return s},
v6(a,b){var s
A:{if(a instanceof A.y){s=b.v(a.a)
break A}if(t.f.b(a)){s=a.gaG()
s=s.J(s,new A.tb(b))
break A}if(t.j.b(a)){s=J.b7(a,new A.tc(b))
break A}s=!1
break A}return s},
eD(a,b){var s,r,q
A:{if(a instanceof A.y){s=a.a
r=b.h(0,s)
r=new A.y(r==null?s:r)
break A}if(t.f.b(a)){r=a.fY(0,new A.ts(b),t.N,t.X)
break A}if(t.j.b(a)){r=[]
for(q=J.r(a);q.k();)r.push(A.eD(q.gn(),b))
break A}r=a
break A}return r},
A7(a){var s
A:{s=40===a||41===a||47===a||60===a||62===a||91===a||93===a
break A}return s},
y:function y(a){this.a=a},
b4:function b4(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=$},
k3:function k3(){},
c3:function c3(a){this.a=a},
tb:function tb(a){this.a=a},
tc:function tc(a){this.a=a},
ts:function ts(a){this.a=a},
a3:function a3(a,b){this.a=a
this.b=b},
wj(a,b){var s,r,q=A.b([],t.oO)
for(s=b.length,r=0;r<b.length;b.length===s||(0,A.u)(b),++r)q.push(A.wu(b[r]))
return new A.iq(a,q,A.x(t.B,t.eN))},
ul(a){return J.tX(a,0,new A.kO(),t.S)},
zN(a,b){var s,r,q,p,o,n,m,l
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
wu(a){var s=new A.bz(a,J.vo(a.a,new A.mt()))
s.hr(a)
return s},
x5(a){var s=$.x6.h(0,a)
if(s==null){s=$.yC()
s=s.b.test(a)
$.x6.m(0,a,s)}return s},
wD(a){var s=new A.dQ(A.b([],t.d),A.b([],t.fC))
s.de(a)
return s},
iq:function iq(a,b,c){var _=this
_.a=a
_.b=b
_.w=_.r=_.f=_.e=_.d=_.c=$
_.x=c
_.y=0},
kO:function kO(){},
kP:function kP(a){this.a=a},
kM:function kM(a,b){this.a=a
this.b=b},
kN:function kN(a,b){this.a=a
this.b=b},
kL:function kL(a){this.a=a},
kJ:function kJ(){},
kK:function kK(a,b,c){this.a=a
this.b=b
this.c=c},
kI:function kI(a){this.a=a},
iK:function iK(){},
bz:function bz(a,b){var _=this
_.a=a
_.b=b
_.c=1/0
_.d=-1/0
_.f=_.e=$},
mt:function mt(){},
ms:function ms(a){this.a=a},
mr:function mr(a,b){this.a=a
this.b=b},
dQ:function dQ(a,b){this.a=$
this.b=a
this.c=b},
t0(){var s=0,r=A.BO(t.o),q,p,o
var $async$t0=A.CA(function(a,b){if(a===1)return A.Aw(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.Av(A.y1(A.d3(o.pdfAppStartPdfium()),t.X),$async$t0)
case 2:q=t.S
q=new A.t1(new A.fE(A.d3(o.pdfAppPdfium),A.x(q,q)))
if(typeof q=="function")A.q(A.b8("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.AC,q)
p[$.j0()]=q
o.onmessage=p
o.postMessage(A.v0(A.ae(["isReady",!0],t.N,t.y)),A.b([],t.kG))
return A.Ax(null,r)}})
return A.Ay($async$t0,r)},
t1:function t1(a){this.a=a},
zO(b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null
b4.toString
t.f.a(b4)
s=new A.kU()
r=b4.h(0,"text")
r.toString
A.am(r)
q=A.b([],t.u)
p=b4.h(0,"box")
p.toString
o=t.j
p=J.r(o.a(p))
while(p.k())q.push(s.$1(p.gn()))
p=s.$1(b4.h(0,"baseline"))
n=s.$1(b4.h(0,"size"))
m=b4.h(0,"color")
m.toString
m=B.c.B(A.aj(m))
l=b4.h(0,"family")
l.toString
A.am(l)
k=b4.h(0,"isBold")
k.toString
A.bb(k)
j=b4.h(0,"isItalic")
j.toString
A.bb(j)
i=b4.h(0,"isRightToLeft")
i.toString
A.bb(i)
h=b4.h(0,"isRightAligned")
h.toString
A.bb(h)
g=A.b([],t.bo)
f=b4.h(0,"runs")
f.toString
f=J.r(o.a(f))
e=t.hf
while(f.k()){d=f.gn()
c=b3
b=!1
a=b3
a0=b3
a1=b3
a2=b3
a3=!1
if(o.b(d)){a4=J.w(d)
if(a4.gl(d)===5){a5=a4.h(d,0)
if(typeof a5=="number"){A.aj(a5)
a6=a4.h(d,1)
if(typeof a6=="number"){A.aj(a6)
a7=a4.h(d,2)
if(typeof a7=="number"){A.aj(a7)
a8=a4.h(d,3)
b=A.eu(a8)
if(b){A.bb(a8)
c=a4.h(d,4)
a3=A.eu(c)
a2=a8}a1=a7}a0=a6}a=a5}}}if(a3){a9=A.bb(b?c:J.X(d,4))
g.push(A.b([J.cF(a),J.cF(a0),J.cF(a1),a2,a9],e))}}f=A.b([],t.ip)
e=b4.h(0,"letters")
e.toString
e=J.r(o.a(e))
while(e.k()){b0=e.gn()
b0.toString
o.a(b0)
a3=J.w(b0)
a4=a3.h(b0,0)
a4.toString
A.am(a4)
b1=s.$1(a3.h(b0,1))
b2=s.$1(a3.h(b0,2))
a3=a3.h(b0,3)
a3.toString
f.push(new A.h3([A.bb(a3),b1,b2,a4]))}return new A.bi(r,q,p,n,m,l,k,j,i,h,g,f)},
DO(b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8="Pattern matching error",a9=" ",b0=J.w(b6),b1=b0.gl(b6)===4,b2=a7,b3=a7,b4=a7
if(b1){s=b0.h(b6,0)
b2=b0.h(b6,1)
b3=b0.h(b6,2)
b4=b0.h(b6,3)}else s=a7
if(!b1)throw A.f(A.M(a8))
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
if(!b1)throw A.f(A.M(a8))
m=new A.tN()
b0=b5.a
b1=new A.aB(A.pS(b0))
b1=b1.ap(b1,a9)
if(typeof n!=="number")return n.aC()
if(typeof s!=="number")return A.C(s)
if(typeof b3!=="number")return A.C(b3)
if(typeof q!=="number")return q.aC()
if(typeof b2!=="number")return A.C(b2)
if(typeof b4!=="number")return A.C(b4)
if(typeof p!=="number")return p.h8()
if(typeof o!=="number")return o.h8()
l=b5.c
k=b5.d
j=t.s
b1=A.b(["/Text ["+b1+"]","/Box ["+new A.S(A.b([(n-s)/b3,(q-b2)/b4,p/b3,o/b4],t.u),t.n4.a(m),t.mK).ap(0,a9)+"]","/Baseline "+A.O(m.$1((l-b2)/b4)),"/Size "+A.O(m.$1(k/b4)),"/Color "+(b5.e>>>0),"/Look ["+B.a.ah(B.aB,b5.f)+" "+new A.S(A.b([b5.r,b5.w,b5.x,b5.y],t.d),t.nZ.a(new A.tL()),t.iS).ap(0,a9)+"]"],j)
i=b5.z
if(i.length!==0&&A.pS(b0).length===b0.length){b0=t.t
h=A.b([],b0)
for(g=i.length,f=0;f<i.length;i.length===g||(0,A.u)(i),++f){e=i[f]
d=A.b([],b0)
for(c=J.r(e);c.k();){b=c.gn()
A:{if(A.eu(b)){b=b?1:0
break A}if(A.d4(b)){b=b>>>0
break A}b=0
break A}d.push(b)}B.a.A(h,d)}b1.push("/Runs ["+B.a.ap(h,a9)+"]")}a=new A.bg("")
a0=A.wK(b5)
for(b0=l-1,a1=0;l=a0.length,a1<l;a1=a2){a2=a1+255
a3=B.a.ag(a0,a1,Math.min(a2,l))
a4=b8.$1(A.AZ(b5,a3))
l=b7.bC(B.a.gD(a3).a,b0,1,1)
i=A.E(l)
h=i.i("n(1)").a(new A.tM())
g=A.b([],j)
for(a5=1;a5<=a3.length;++a5)g.push(B.f.bU(B.b.h3(a5,16),2,"0"))
a6=B.a.cV(g)
l="q BT 3 Tr /"+a4+" "+B.c.aF(k,4)+" Tf "+new A.S(l,h,i.i("S<1,n>")).ap(0,a9)+" Tm <"+a6+"> Tj ET Q\n"
a.a+=l}b0=B.a.ap(b1,a9)
return new A.fR(a.C(0)+"EMC\n","/EditedLine <<"+b0+">> BDC\n")},
pS(a){var s,r,q,p=A.b([],t.t)
for(s=new A.fw(a);s.k();){r=s.d
if(r>=55296&&r<=57343)p.push(65533)
else{if(r>=32)q=r>=127&&r<=159||r===8232||r===8233
else q=!0
if(!q)p.push(r)}}return A.bI(p,0,null)},
wK(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=t.cy,a0=A.t(A.a0(a1.Q,0,t.ce),a)
B.a.a1(a0,new A.nG())
s=A.b([],t.lr)
for(a=A.a0(a0,0,a),r=J.r(a.a),q=a.b,a=new A.z(r,q,A.h(a).i("z<1>")),p=t.S,o=t.t;a.k();){n=a.c
n=n>=0?new A.v(q+n,r.gn()):A.q(A.G())
m=n.b.b
n=n.a+1
l=a0.length
if(n<l){if(!(n>=0))return A.a(a0,n)
k=a0[n].b.a[1]}else k=m.a[2]
n=m.a
j=Math.max(k-n[1],0)
l=A.t(new A.cY(A.pS(n[3])),p)
i=n[0]&&B.a.J(l,new A.nH())?A.b([32],o):l
if(n[0]){l=A.E(i).i("aV<1>")
h=l.i("S<Z.E,c>")
g=A.t(new A.S(new A.aV(i,l),l.i("c(Z.E)").a(A.Do()),h),h.i("Z.E"))}else g=i
f=n[0]?g.length-1:0
e=n[1]
for(n=A.a0(g,0,p),l=J.r(n.a),h=n.b,n=new A.z(l,h,A.h(n).i("z<1>"));n.k();){d=n.c
d=d>=0?new A.v(h+d,l.gn()):A.q(A.G())
c=d.a===f
b=c?j:0
B.a.p(s,new A.fY(e,d.b,b))
if(c)e+=j}}return s},
AZ(a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n",a3=new A.op(a7),a4=a7.b,a5=a4.length,a6=a5===4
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
a5=A.E(a8)
a6=t.s
a5=A.b(["0",q,a3.$1(new A.S(a8,a5.i("d(1)").a(new A.on()),a5.i("S<1,d>")).W(0,B.o)),p],a6)
o=A.b(["1"],a6)
for(n=1;n<=a8.length;++n)o.push("/u"+n)
m=t.N
l=t.K
o=A.ae(["Type","/Encoding","Differences",o],m,l)
k=a8.length
j=A.b([],a6)
for(i=a8.length,h=0;h<a8.length;a8.length===i||(0,A.u)(a8),++h)j.push(a3.$1(a8[h].c))
g=A.ae(["Type","/Font","Subtype","/Type3","FontBBox",a5,"FontMatrix",B.cr,"Resources",B.A,"Encoding",o,"FirstChar","1","LastChar",""+k,"Widths",j],m,l)
f=new A.oo()
a5=A.b([],a6)
for(o=A.a0(a8,0,t.iH),m=J.r(o.a),l=o.b,o=new A.z(m,l,A.h(o).i("z<1>")),k=t.gS,j=k.i("aw<I.E>"),k=k.i("I.E");o.k();){i=o.c
i=i>=0?new A.v(l+i,m.gn()):A.q(A.G())
e=A.O(f.$2(i.a+1,2))
d=A.b([],a6)
for(i=new A.aB(A.c6(i.b.b)),i=new A.aw(i,i.gl(0),j);i.k();){c=i.d
d.push(f.$2(c==null?k.a(c):c,4))}a5.push("<"+e+"> <"+B.a.cV(d)+">")}b=new A.bg(a2)
for(o=a2,a=0;m=a5.length,a<m;a=a0){a0=a+100
a1=B.a.ag(a5,a,Math.min(a0,m))
o=""+a1.length+" beginbfchar\n"+B.a.ap(a1,"\n")+"\nendbfchar\n"
o=b.a+=o}b.a=o+"endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n"
a5=B.p.ae(b.C(0))
a6=A.b([],a6)
for(o=a8.length,m=a7.d,h=0;h<a8.length;a8.length===o||(0,A.u)(a8),++h){l=A.O(Math.max(1,B.c.au(a8[h].c/m*1000)))
a6.push(l+" 0 0 "+q+" "+l+" "+p+" d1")}return new A.fW(g,a5,a6)},
xN(a,b){var s,r=!1
if(b.a==="BDC"){s=b.b
if(s.length>1){r=B.a.gD(s)
r=B.k.ad(A.a2(a.a,r.b,r.c))==="/EditedLine"}}return r},
tO(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0={}
a0.a=null
s=a1.a
r=a1.b
a0.a=r
q=t.S
p=A.x(q,t.L)
o=A.x(q,t.y)
for(q=A.a0(r,0,t.bJ),n=J.r(q.a),m=q.b,q=new A.z(n,m,A.h(q).i("z<1>")),l=s.a,k=t.t;q.k();){j=q.c
j=j>=0?new A.v(m+j,n.gn()):A.q(A.G())
i=j.a
for(j=j.b.gcj(),h=j.$ti,j=new A.aw(j,j.gl(0),h.i("aw<Z.E>")),h=h.i("Z.E");j.k();){g=j.d
if(g==null)g=h.a(g)
f=o.h(0,g)
if(f==null){f=s.gb6()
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
J.aQ(g,i)}}}q=A.b([],t.gC)
for(n=new A.aJ(p,p.$ti.i("aJ<1,2>")).gq(0);n.k();){m=n.d
d=m.a
c=m.b
m=J.a7(c)
if(!B.a.h(a0.a,m.gD(c)).b&&m.av(c,1).Y(0,new A.tP(a0))){m=s.gb6()
if(!(d>=0&&d<m.length))return A.a(m,d)
b=A.AW(s,B.a.gH(m[d].b))
if(b!=null){a=A.AT(s,d)
if(a!=null){if(!(d<m.length))return A.a(m,d)
q.push(new A.h4([a,c,b,d,m[d].c]))}}}}return q},
AT(a,b){var s,r,q,p,o,n,m,l=null
for(s=a.gb6(),s=A.aF(s,b+1,l,A.E(s).c),r=s.$ti,s=new A.aw(s,s.gl(0),r.i("aw<Z.E>")),r=r.i("Z.E"),q=0,p=!1;s.k();){o=s.d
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
AW(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
if(a0.a!==B.bg)return b
s=A.x(t.N,t.A)
for(r=a0.d,q=a.a,p=0;o=p+1,n=r.length,o<n;p+=2){if(!(p<n))return A.a(r,p)
n=r[p]
n=B.k.ad(A.a2(q,n.b,n.c))
if(!(o<r.length))return A.a(r,o)
s.m(0,n,r[o])}m=new A.og(s,a)
l=new A.of(s,a)
k=m.$1("/Text")
j=m.$1("/Box")
i=m.$1("/Look")
h=l.$1("/Baseline")
g=l.$1("/Size")
f=l.$1("/Color")
s=J.w(k)
e=!1
if(s.gl(k)!==0)if(s.Y(k,new A.oc())){s=J.w(j)
if(s.gl(j)===4)if(s.Y(j,new A.od()))if(s.h(j,2)>0)if(s.h(j,3)>0)if(h>-2)if(h<2)if(g>0)if(g<1000)if(f>=0)if(f<=4294967295){s=J.w(i)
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
for(r=k.length,d=0;d<k.length;k.length===r||(0,A.u)(k),++d)s.push(B.c.B(k[d]))
c=A.bI(s,0,b)
if(c!==A.pS(c))return b
return new A.oe(c,j,h,new A.oh(),g,f,i,A.Ca(m.$1("/Runs"),c.length))},
Ca(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
if(B.b.af(a.length,5)!==0)return B.a7
s=A.b([],t.bo)
for(r=t.hf,q=0,p=0;p<a.length;p=o){o=p+5
n=B.a.ag(a,p,o)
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
if(!l)throw A.f(A.M("Pattern matching error"))
if(typeof g!=="number")return g.h9()
m=!1
if(g>=q){if(typeof k!=="number")return k.ak()
if(k>g)if(k<=b){if(typeof j!=="number")return j.h9()
m=j>=0&&j<=4294967295}}if(!m)return B.a7
m=B.c.B(g)
if(g!==m||k!==J.cF(k))return B.a7
q=J.cF(k)
B.a.p(s,A.b([m,q,J.cF(j),i===1,h===1],r))}return s},
bi:function bi(a,b,c,d,e,f,g,h,i,j,k,l){var _=this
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
kU:function kU(){},
tN:function tN(){},
tL:function tL(){},
tM:function tM(){},
nG:function nG(){},
nH:function nH(){},
op:function op(a){this.a=a},
on:function on(){},
oo:function oo(){},
tP:function tP(a){this.a=a},
og:function og(a,b){this.a=a
this.b=b},
of:function of(a,b){this.a=a
this.b=b},
oc:function oc(){},
od:function od(){},
oh:function oh(){},
oe:function oe(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
y6(a){return v.mangledGlobalNames[a]},
D_(a){var s=A.xG(a.e9(a.gl(0)).h4(),1)
return s},
xG(a,b){var s=A.Ar(a,b)
return s},
Ar(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
e+=f}f=B.b.af(f,65521)
e=B.b.af(e,65521)}return(e<<16|f)>>>0},
D0(a,b){var s,r,q,p=a.length
if(p>=32)return A.AM(a,b)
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
AA(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
AM(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.xp
if(c7==null)c7=$.xp=A.AA(B.z)
s=c8.length
r=J.vg(B.e.gK(c8),c8.byteOffset,s)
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
bZ(a,b,c){var s,r,q,p,o,n=b.gl(b),m=b.gR(),l=a.gX(),k=l==null?null:l.gR()
if(k==null)k=a.gR()
s=a.gl(a)
if(n===1){r=a.gl(a)>2?a.gab():a.h(0,0)
b.m(0,0,A.eA(!B.bp.u(0,k)?B.c.bA(r):r,k,m))}else if(n===2){r=s>2?a.gab():a.h(0,0)
b.m(0,0,A.eA(!B.bp.u(0,k)?B.c.bA(r):r,k,m))
b.m(0,1,A.eA(s===2?a.h(0,1):a.gG(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.eA(a.h(0,q),k,m))
else if(s===2){p=A.eA(a.h(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.eA(a.h(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.eA(a.h(0,q),k,m))
o=s===1?b.h(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
c_(a,b,c,d){var s,r=null,q=a.gX(),p=q==null?r:q.gR()
if(p==null)p=a.gR()
if(c==null)c=a.gR()
d=a.gl(a)
if(c===p&&d===a.gl(a)){q=a.ac()
return q}switch(c.a){case 3:s=new A.eX(new Uint8Array(d))
return A.bZ(a,s,0)
case 0:return A.bZ(a,new A.eS(d,0),0)
case 1:return A.bZ(a,new A.eU(d,0),0)
case 2:q=d<3?1:2
s=new A.eW(d,new Uint8Array(q))
return A.bZ(a,s,0)
case 4:s=new A.eT(new Uint16Array(d))
return A.bZ(a,s,0)
case 5:s=new A.eV(new Uint32Array(d))
return A.bZ(a,s,0)
case 6:s=new A.eR(new Int8Array(d))
return A.bZ(a,s,0)
case 7:s=new A.eP(new Int16Array(d))
return A.bZ(a,s,0)
case 8:s=new A.eQ(new Int32Array(d))
return A.bZ(a,s,0)
case 9:s=new A.eM(new Uint16Array(d))
return A.bZ(a,s,0)
case 10:s=new A.eN(new Float32Array(d))
return A.bZ(a,s,0)
case 11:s=new A.eO(new Float64Array(d))
return A.bZ(a,s,0)}},
at(a){return a.gl(a)<3?a.gM():0.299*a.gM()+0.587*a.gT()+0.114*a.gS()},
cK(a){var s,r,q,p=$.ve()
p.$flags&2&&A.l(p)
p[0]=a
p=$.yx()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.aI==null)A.aZ()
r=s>>>23&511
p=$.vz.c8()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.z6(s)},
z6(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.b.c_(o+(B.b.a5(1,s-1)-1)+(B.b.bf(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
aZ(){var s,r,q,p,o,n=$.aI
if(n!=null)return n
s=new Uint32Array(65536)
$.aI=J.yG(B.w.gK(s),0,null)
n=new Uint16Array(512)
$.vz.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.z7(r)
n=$.aI
n.toString
return n},
z7(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
Dw(b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="file",b1="password",b2="Pattern matching error"
if(!B.e4.u(0,b4))A.rA()
try{s=null
switch(b4){case"inspect":s=A.Da(b3,A.cX(b5.h(0,b0)))
break
case"arrange":r=A.b([],t.gy)
n=b5.h(0,"sources")
n.toString
l=t.j
n=J.r(l.a(n))
j=t.f
i=t.p
while(n.k()){q=n.gn()
g=q
g.toString
j.a(g)
e=g.h(0,"bytes")
e.toString
J.aQ(r,new A.ba(i.a(e),A.et(g.h(0,b1))))}p=A.b([],t.bw)
n=b5.h(0,"pages")
n.toString
n=J.r(l.a(n))
j=t.q
while(n.k()){o=n.gn()
i=o
i.toString
a3=J.vj(l.a(i),j)
i=a3.a
g=J.w(i)
e=g.gl(i)===3
a4=a9
a5=a9
if(e){c=a3.$ti.y[1]
q=c.a(g.h(i,0))
a4=c.a(g.h(i,1))
a5=c.a(g.h(i,2))
a5=a5}else q=a9
if(!e)A.q(A.M(b2))
J.aQ(p,new A.ea(J.cF(q),J.cF(a4),J.cF(a5)))}n=b5.h(0,"keepDocument")
n.toString
s=A.CE(b3,r,p,A.bb(n))
break
case"copyForPrinter":s=A.CO(b3,A.cX(b5.h(0,b0)))
break
case"pictureToPdf":r=A.ue(b5.h(0,"picture"))
p=b5.h(0,"width")
p.toString
A.aj(p)
n=b5.h(0,"height")
n.toString
A.aj(n)
l=A.iP(b5.h(0,"pageWidth"))
if(l==null)l=a9
j=A.iP(b5.h(0,"pageHeight"))
s=A.Dp(r,n,j==null?a9:j,l,p)
break
case"readFields":s=A.Ds(b3,A.cX(b5.h(0,b0)))
break
case"fill":r=A.cX(b5.h(0,b0))
n=A.b([],t.o4)
p=b5.h(0,"values")
p.toString
l=t.j
p=J.r(l.a(p))
while(p.k()){m=p.gn()
j=m
j.toString
l.a(j)
i=J.w(j)
g=i.gl(j)===3
a6=a9
a7=a9
if(g){b=i.h(j,0)
a6=i.h(j,1)
a7=i.h(j,2)}else b=a9
if(!g)A.q(A.M(b2))
b.toString
J.aQ(n,new A.f4(A.am(b),A.et(a6),A.wH(a7)))}p=b5.h(0,"stamps")
p.toString
l.a(p)
j=b5.h(0,"pictures")
j.toString
s=A.CX(b3,r,n,A.zJ(p,l.a(j)))
break
case"readComments":s=A.Dq(b3,A.cX(b5.h(0,b0)))
break
case"changeComments":r=A.cX(b5.h(0,b0))
l=A.b([],t.hd)
p=b5.h(0,"added")
p.toString
n=t.j
p=J.r(n.a(p))
i=t.f
while(p.k()){k=p.gn()
g=k
g.toString
J.aQ(l,i.a(g))}p=b5.h(0,"texts")
p.toString
g=t.N
p=i.a(p).dV(0,g,g)
i=b5.h(0,"removed")
i.toString
j=A.aS(J.vj(n.a(i),g),g)
s=A.CI(b3,r,l,j,p)
break
case"shrink":r=A.cX(b5.h(0,b0))
p=b5.h(0,"quality")
p.toString
s=A.DA(b3,r,A.am(p))
break
case"crop":r=A.cX(b5.h(0,b0))
i=A.x(t.S,t.H)
p=b5.h(0,"areas")
p.toString
n=t.j
p=J.r(n.a(p))
l=t.u
while(p.k()){h=p.gn()
j=h
j.toString
j=J.X(n.a(j),0)
j.toString
j=B.c.B(A.aj(j))
g=A.b([],l)
e=J.X(h,1)
e.toString
e=J.r(n.a(e))
while(e.k()){f=e.gn()
c=f
c.toString
J.aQ(g,A.aj(c))}J.cE(i,j,g)}s=A.CQ(b3,r,i)
break
case"readPageItems":r=A.v1(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
s=A.Dr(b3,r,B.c.B(A.aj(p)))
break
case"editPages":r=A.v1(b5.h(0,b0))
e=A.b([],t.aq)
p=b5.h(0,"changes")
p.toString
p=J.r(t.j.a(p))
while(p.k()){d=p.gn()
J.aQ(e,A.zs(d))}s=A.CV(b3,r,e)
break
case"drawWithout":r=A.v1(b5.h(0,b0))
p=b5.h(0,"page")
p.toString
p=B.c.B(A.aj(p))
c=A.Y(t.S)
n=b5.h(0,"ids")
n.toString
l=t.j
n=J.r(l.a(n))
while(n.k()){b=n.gn()
j=b
j.toString
J.aQ(c,B.c.B(A.aj(j)))}a=A.b([],t.u)
n=b5.h(0,"area")
n.toString
n=J.r(l.a(n))
while(n.k()){a0=n.gn()
l=a0
l.toString
J.aQ(a,A.aj(l))}n=b5.h(0,"scale")
n.toString
n=A.CU(b3,r,p,c,a,A.aj(n))
s=A.ae(["pixels",n.a,"width",n.b,"height",n.c],t.N,t.X)
break
case"setPassword":r=A.cX(b5.h(0,b0))
p=A.et(b5.h(0,b1))
n=b5.h(0,"onlyForThisApp")
n.toString
s=A.Dz(b3,r,p,A.bb(n))
break
default:r=A.db(b4,"method",a9)
s=A.q(r)}a1=s
s=A.ae(["value",a1],t.N,t.X)
return s}catch(a8){s=A.az(a8)
if(s instanceof A.P){a2=s
s=a2
return A.ae(["error",s.a.b,"page",s.b,"field",s.c,"limit",s.d,"fieldIds",s.e,"detail",s.f],t.N,t.X)}else if(s instanceof A.hG)return A.ae(["isFileGone",!0],t.N,t.X)
else throw a8}}},B={}
var w=[A,J,B]
var $={}
A.u7.prototype={}
J.hV.prototype={
U(a,b){return a===b},
gI(a){return A.ft(a)},
C(a){return"Instance of '"+A.ie(a)+"'"},
gaq(a){return A.cC(A.uE(this))}}
J.hX.prototype={
C(a){return String(a)},
gI(a){return a?519018:218159},
gaq(a){return A.cC(t.y)},
$iac:1,
$ik:1}
J.fb.prototype={
U(a,b){return null==b},
C(a){return"null"},
gI(a){return 0},
$iac:1,
$iaD:1}
J.fd.prototype={$iao:1}
J.cR.prototype={
gI(a){return 0},
C(a){return String(a)}}
J.ic.prototype={}
J.cr.prototype={}
J.cj.prototype={
C(a){var s=a[$.yb()]
if(s==null)s=a[$.j0()]
if(s==null)return this.hj(a)
return"JavaScript function for "+J.cG(s)},
$icg:1}
J.e6.prototype={
gI(a){return 0},
C(a){return String(a)}}
J.e7.prototype={
gI(a){return 0},
C(a){return String(a)}}
J.A.prototype={
cJ(a,b){return new A.cb(a,A.E(a).i("@<1>").N(b).i("cb<1,2>"))},
p(a,b){A.E(a).c.a(b)
a.$flags&1&&A.l(a,29)
a.push(b)},
jK(a,b){a.$flags&1&&A.l(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.k2(b,null))
return a.splice(b,1)[0]},
e1(a,b,c){A.E(a).c.a(c)
a.$flags&1&&A.l(a,"insert",2)
if(b<0||b>a.length)throw A.f(A.k2(b,null))
a.splice(b,0,c)},
bq(a,b,c){var s,r,q
A.E(a).i("e<1>").a(c)
a.$flags&2&&A.l(a,"setAll")
A.wa(b,0,a.length,"index")
for(s=J.r(c);s.k();b=q){r=s.gn()
q=b+1
if(!(b<a.length))return A.a(a,b)
a[b]=r}},
ai(a,b){var s
a.$flags&1&&A.l(a,"remove",1)
for(s=0;s<a.length;++s)if(J.D(a[s],b)){a.splice(s,1)
return!0}return!1},
bV(a,b){A.E(a).i("k(1)").a(b)
a.$flags&1&&A.l(a,16)
this.f5(a,b,!0)},
f5(a,b,c){var s,r,q,p,o
A.E(a).i("k(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.f(A.ad(a))}o=s.length
if(o===r)return
this.sl(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
bp(a,b){var s=A.E(a)
return new A.N(a,s.i("k(1)").a(b),s.i("N<1>"))},
cK(a,b,c){var s=A.E(a)
return new A.br(a,s.N(c).i("e<1>(2)").a(b),s.i("@<1>").N(c).i("br<1,2>"))},
A(a,b){var s
A.E(a).i("e<1>").a(b)
a.$flags&1&&A.l(a,"addAll",2)
if(Array.isArray(b)){this.hu(a,b)
return}for(s=J.r(b);s.k();)a.push(s.gn())},
hu(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.ad(a))
for(r=0;r<s;++r)a.push(b[r])},
bO(a){a.$flags&1&&A.l(a,"clear","clear")
a.length=0},
a4(a,b){var s,r
A.E(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.f(A.ad(a))}},
aP(a,b,c){var s=A.E(a)
return new A.S(a,s.N(c).i("1(2)").a(b),s.i("@<1>").N(c).i("S<1,2>"))},
ap(a,b){var s,r=A.aT(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.m(r,s,A.O(a[s]))
return r.join(b)},
cV(a){return this.ap(a,"")},
d_(a,b){return A.aF(a,0,A.ey(b,"count",t.S),A.E(a).c)},
av(a,b){return A.aF(a,b,null,A.E(a).c)},
W(a,b){var s,r,q
A.E(a).i("1(1,1)").a(b)
s=a.length
if(s===0)throw A.f(A.G())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.f(A.ad(a))}return r},
bI(a,b,c,d){var s,r,q
d.a(b)
A.E(a).N(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.f(A.ad(a))}return r},
a6(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ag(a,b,c){if(b<0||b>a.length)throw A.f(A.aq(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.f(A.aq(c,b,a.length,"end",null))
if(b===c)return A.b([],A.E(a))
return A.b(a.slice(b,c),A.E(a))},
cp(a,b){return this.ag(a,b,null)},
bK(a,b,c){A.bf(b,c,a.length)
return A.aF(a,b,c,A.E(a).c)},
gD(a){if(a.length>0)return a[0]
throw A.f(A.G())},
gH(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.G())},
gd5(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.G())
throw A.f(A.z8())},
al(a,b,c,d,e){var s,r,q,p
A.E(a).i("e<1>").a(d)
a.$flags&2&&A.l(a,5)
A.bf(b,c,a.length)
s=c-b
if(s===0)return
A.aG(e,"skipCount")
r=A.h(d)
r=A.e_(J.dW(d.a,e),r.c,r.y[1])
r=A.t(r,A.h(r).i("e.E"))
r.$flags=1
q=r
if(s>q.length)throw A.f(A.vC())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
aE(a,b,c,d){var s,r,q=A.E(a)
q.i("1?").a(d)
a.$flags&2&&A.l(a,"fillRange")
A.bf(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
J(a,b){var s,r
A.E(a).i("k(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.f(A.ad(a))}return!1},
Y(a,b){var s,r
A.E(a).i("k(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.ad(a))}return!0},
gh1(a){return new A.aV(a,A.E(a).i("aV<1>"))},
a1(a,b){var s,r,q,p,o,n=A.E(a)
n.i("c(1,1)?").a(b)
a.$flags&2&&A.l(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.Bg()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.ak()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.ez(b,2))
if(p>0)this.it(a,p)},
aZ(a){return this.a1(a,null)},
it(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
ah(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.D(a[s],b))return s}return-1},
u(a,b){var s
for(s=0;s<a.length;++s)if(J.D(a[s],b))return!0
return!1},
gL(a){return a.length===0},
ga2(a){return a.length!==0},
C(a){return A.u6(a,"[","]")},
gq(a){return new J.dc(a,a.length,A.E(a).i("dc<1>"))},
gI(a){return A.ft(a)},
gl(a){return a.length},
sl(a,b){a.$flags&1&&A.l(a,"set length","change the length of")
if(b<0)throw A.f(A.aq(b,0,null,"newLength",null))
if(b>a.length)A.E(a).c.a(null)
a.length=b},
h(a,b){if(!(b>=0&&b<a.length))throw A.f(A.iU(a,b))
return a[b]},
m(a,b,c){A.E(a).c.a(c)
a.$flags&2&&A.l(a)
if(!(b>=0&&b<a.length))throw A.f(A.iU(a,b))
a[b]=c},
jo(a,b,c){var s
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
if(s===0)throw A.f(A.G())
a.$flags&2&&A.l(a)
if(0>=s)return A.a(a,0)
a[0]=b},
sH(a,b){var s,r
A.E(a).c.a(b)
s=a.length
if(s===0)throw A.f(A.G())
r=s-1
a.$flags&2&&A.l(a)
if(!(r>=0))return A.a(a,r)
a[r]=b},
$iaR:1,
$iJ:1,
$ie:1,
$ii:1}
J.hW.prototype={
jW(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.ie(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.jD.prototype={}
J.dc.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.u(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iH:1}
J.dh.prototype={
a9(a,b){var s
A.aj(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gcU(b)
if(this.gcU(a)===s)return 0
if(this.gcU(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gcU(a){return a===0?1/a<0:a<0},
B(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.f(A.aK(""+a+".toInt()"))},
aW(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.f(A.aK(""+a+".ceil()"))},
bA(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.f(A.aK(""+a+".floor()"))},
au(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.aK(""+a+".round()"))},
jM(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
a_(a,b,c){if(this.a9(b,c)>0)throw A.f(A.d6(b))
if(this.a9(a,b)<0)return b
if(this.a9(a,c)>0)return c
return a},
aF(a,b){var s
if(b>20)throw A.f(A.aq(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gcU(a))return"-"+s
return s},
h3(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.f(A.aq(b,2,36,"radix",null))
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
o-=r.length}return s+B.f.a7("0",o)},
C(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gI(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
af(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
dd(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.fd(a,b)},
a3(a,b){return(a|0)===a?a/b|0:this.fd(a,b)},
fd(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.aK("Result of truncating division is "+A.O(s)+": "+A.O(a)+" ~/ "+b))},
a5(a,b){if(b<0)throw A.f(A.d6(b))
return b>31?0:a<<b>>>0},
bG(a,b){return b>31?0:a<<b>>>0},
c_(a,b){var s
if(b<0)throw A.f(A.d6(b))
if(a>0)s=this.bH(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
E(a,b){var s
if(a>0)s=this.bH(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bf(a,b){if(0>b)throw A.f(A.d6(b))
return this.bH(a,b)},
bH(a,b){return b>31?0:a>>>b},
gaq(a){return A.cC(t.q)},
$ibo:1,
$id:1,
$iF:1}
J.e5.prototype={
hd(a){return-a},
gfA(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.a3(q,4294967296)
s+=32}return s-Math.clz32(q)},
gaq(a){return A.cC(t.S)},
$iac:1,
$ic:1}
J.fc.prototype={
gaq(a){return A.cC(t.i)},
$iac:1}
J.cP.prototype={
dT(a,b,c){var s=b.length
if(c>s)throw A.f(A.aq(c,0,s,null,null))
return new A.iH(b,a,c)},
cD(a,b){return this.dT(a,b,0)},
fI(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.aB(a,r-s)},
h0(a,b,c){A.wa(0,0,a.length,"startIndex")
return A.DG(a,b,c,0)},
eh(a,b){var s
if(typeof b=="string")return A.b(a.split(b),t.s)
else{if(b instanceof A.di){s=b.e
s=!(s==null?b.e=b.hG():s)}else s=!1
if(s)return A.b(a.split(b.b),t.s)
else return this.hR(a,b)}},
hR(a,b){var s,r,q,p,o,n,m=A.b([],t.s)
for(s=J.tT(b,a),s=s.gq(s),r=0,q=1;s.k();){p=s.gn()
o=p.gd6()
n=p.gbP()
q=n-o
if(q===0&&r===o)continue
B.a.p(m,this.bd(a,r,o))
r=n}if(r<a.length||q>0)B.a.p(m,this.aB(a,r))
return m},
d7(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
bd(a,b,c){return a.substring(b,A.bf(b,c,a.length))},
aB(a,b){return this.bd(a,b,null)},
ck(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.vF(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.zd(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
jV(a){var s=a.trimStart(),r=s.length
if(r===0)return s
if(0>=r)return A.a(s,0)
if(s.charCodeAt(0)!==133)return s
return s.substring(J.vF(s,1))},
a7(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.bD)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
bU(a,b,c){var s=b-a.length
if(s<=0)return a
return this.a7(c,s)+a},
bR(a,b,c){var s
if(c<0||c>a.length)throw A.f(A.aq(c,0,a.length,null,null))
s=a.indexOf(b,c)
return s},
ah(a,b){return this.bR(a,b,0)},
jz(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
u(a,b){return A.DB(a,b,0)},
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
gaq(a){return A.cC(t.N)},
gl(a){return a.length},
h(a,b){if(b>=a.length)throw A.f(A.iU(a,b))
return a[b]},
$iaR:1,
$iac:1,
$ibo:1,
$ijU:1,
$in:1}
A.dG.prototype={
p(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=J.w(b)
r=s.gl(b)
if(r===0)return
q=l.a+r
if(l.b.length<q)l.eJ(q)
if(t.p.b(b))B.e.aA(l.b,l.a,q,b)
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
B.e.aA(r,0,q.length,q)
this.b=r},
bm(){var s,r=this
if(r.a===0)return $.dV()
s=J.bQ(B.e.gK(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.dV()
return s},
gl(a){return this.a},
$iu2:1}
A.d_.prototype={
p(a,b){var s
t.L.a(b)
s=t.p.b(b)?b:new Uint8Array(A.Q(b))
B.a.p(this.b,s)
this.a=this.a+s.length},
bm(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.dV()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.a.bO(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.u)(s),++o,p=m){n=s[o]
m=p+n.length
B.e.aA(q,p,m,n)}l.a=0
B.a.bO(s)
return q},
gl(a){return this.a},
$iu2:1}
A.cs.prototype={
gq(a){return new A.eK(J.r(this.gb0()),A.h(this).i("eK<1,2>"))},
gl(a){return J.aa(this.gb0())},
gL(a){return J.hr(this.gb0())},
ga2(a){return J.eF(this.gb0())},
av(a,b){var s=A.h(this)
return A.e_(J.dW(this.gb0(),b),s.c,s.y[1])},
a6(a,b){return A.h(this).y[1].a(J.j4(this.gb0(),b))},
gD(a){return A.h(this).y[1].a(J.da(this.gb0()))},
gH(a){return A.h(this).y[1].a(J.tY(this.gb0()))},
u(a,b){return J.tV(this.gb0(),b)},
C(a){return J.cG(this.gb0())}}
A.eK.prototype={
k(){return this.a.k()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iH:1}
A.dd.prototype={
gb0(){return this.a}}
A.fH.prototype={$iJ:1}
A.fG.prototype={
h(a,b){return this.$ti.y[1].a(J.X(this.a,b))},
m(a,b,c){var s=this.$ti
J.cE(this.a,b,s.c.a(s.y[1].a(c)))},
sl(a,b){J.yM(this.a,b)},
p(a,b){var s=this.$ti
J.aQ(this.a,s.c.a(s.y[1].a(b)))},
a1(a,b){var s
this.$ti.i("c(2,2)?").a(b)
s=b==null?null:new A.li(this,b)
J.vp(this.a,s)},
bK(a,b,c){var s=this.$ti
return A.e_(J.yL(this.a,b,c),s.c,s.y[1])},
al(a,b,c,d,e){var s=this.$ti
J.yN(this.a,b,c,A.e_(s.i("e<2>").a(d),s.y[1],s.c),e)},
aA(a,b,c,d){return this.al(0,b,c,d,0)},
$iJ:1,
$ii:1}
A.li.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("c(1,1)")}}
A.cb.prototype={
cJ(a,b){return new A.cb(this.a,this.$ti.i("@<1>").N(b).i("cb<1,2>"))},
gb0(){return this.a}}
A.c1.prototype={
dV(a,b,c){return new A.c1(this.a,this.$ti.i("@<1,2>").N(b).N(c).i("c1<1,2,3,4>"))},
v(a){return this.a.v(a)},
h(a,b){return this.$ti.i("4?").a(this.a.h(0,b))},
m(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.m(0,s.c.a(b),s.y[1].a(c))},
A(a,b){var s=this.$ti
this.a.A(0,new A.c1(s.i("B<3,4>").a(b),s.i("c1<3,4,1,2>")))},
ai(a,b){return this.$ti.i("4?").a(this.a.ai(0,b))},
a4(a,b){this.a.a4(0,new A.jd(this,this.$ti.i("~(3,4)").a(b)))},
gaa(){var s=this.$ti
return A.e_(this.a.gaa(),s.c,s.y[2])},
gaG(){var s=this.$ti
return A.e_(this.a.gaG(),s.y[1],s.y[3])},
gl(a){var s=this.a
return s.gl(s)},
gL(a){var s=this.a
return s.gL(s)},
ga2(a){var s=this.a
return s.ga2(s)},
gaM(){var s=this.a.gaM(),r=this.$ti.i("a6<3,4>"),q=A.h(s)
return A.i5(s,q.N(r).i("1(e.E)").a(new A.jc(this)),q.i("e.E"),r)}}
A.jd.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.jc.prototype={
$1(a){var s=this.a.$ti
s.i("a6<1,2>").a(a)
return new A.a6(s.y[2].a(a.a),s.y[3].a(a.b),s.i("a6<3,4>"))},
$S(){return this.a.$ti.i("a6<3,4>(a6<1,2>)")}}
A.cQ.prototype={
C(a){return"LateInitializationError: "+this.a}}
A.aB.prototype={
gl(a){return this.a.length},
h(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.k5.prototype={}
A.J.prototype={}
A.Z.prototype={
gq(a){var s=this
return new A.aw(s,s.gl(s),A.h(s).i("aw<Z.E>"))},
gL(a){return this.gl(this)===0},
gD(a){if(this.gl(this)===0)throw A.f(A.G())
return this.a6(0,0)},
gH(a){var s=this
if(s.gl(s)===0)throw A.f(A.G())
return s.a6(0,s.gl(s)-1)},
u(a,b){var s,r=this,q=r.gl(r)
for(s=0;s<q;++s){if(J.D(r.a6(0,s),b))return!0
if(q!==r.gl(r))throw A.f(A.ad(r))}return!1},
Y(a,b){var s,r,q=this
A.h(q).i("k(Z.E)").a(b)
s=q.gl(q)
for(r=0;r<s;++r){if(!b.$1(q.a6(0,r)))return!1
if(s!==q.gl(q))throw A.f(A.ad(q))}return!0},
J(a,b){var s,r,q=this
A.h(q).i("k(Z.E)").a(b)
s=q.gl(q)
for(r=0;r<s;++r){if(b.$1(q.a6(0,r)))return!0
if(s!==q.gl(q))throw A.f(A.ad(q))}return!1},
ap(a,b){var s,r,q,p=this,o=p.gl(p)
if(b.length!==0){if(o===0)return""
s=A.O(p.a6(0,0))
if(o!==p.gl(p))throw A.f(A.ad(p))
for(r=s,q=1;q<o;++q){r=r+b+A.O(p.a6(0,q))
if(o!==p.gl(p))throw A.f(A.ad(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.O(p.a6(0,q))
if(o!==p.gl(p))throw A.f(A.ad(p))}return r.charCodeAt(0)==0?r:r}},
bp(a,b){return this.dc(0,A.h(this).i("k(Z.E)").a(b))},
aP(a,b,c){var s=A.h(this)
return new A.S(this,s.N(c).i("1(Z.E)").a(b),s.i("@<Z.E>").N(c).i("S<1,2>"))},
W(a,b){var s,r,q,p=this
A.h(p).i("Z.E(Z.E,Z.E)").a(b)
s=p.gl(p)
if(s===0)throw A.f(A.G())
r=p.a6(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.a6(0,q))
if(s!==p.gl(p))throw A.f(A.ad(p))}return r},
av(a,b){return A.aF(this,b,null,A.h(this).i("Z.E"))},
b9(a,b){var s=A.t(this,A.h(this).i("Z.E"))
return s},
bJ(a){return this.b9(0,!0)}}
A.bx.prototype={
cr(a,b,c,d){var s,r=this.b
A.aG(r,"start")
s=this.c
if(s!=null){A.aG(s,"end")
if(r>s)throw A.f(A.aq(r,0,s,"start",null))}},
ghW(){var s=J.aa(this.a),r=this.c
if(r==null||r>s)return s
return r},
giF(){var s=J.aa(this.a),r=this.b
if(r>s)return s
return r},
gl(a){var s,r=J.aa(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
a6(a,b){var s=this,r=s.giF()+b
if(b<0||r>=s.ghW())throw A.f(A.hR(b,s.gl(0),s,null,"index"))
return J.j4(s.a,r)},
av(a,b){var s,r,q=this
A.aG(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.ce(q.$ti.i("ce<1>"))
return A.aF(q.a,s,r,q.$ti.c)},
d_(a,b){var s,r,q,p=this
A.aG(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.aF(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.aF(p.a,r,q,p.$ti.c)}},
b9(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.w(n),l=m.gl(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.jC(0,n):J.vD(0,n)}r=A.aT(s,m.a6(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.a.m(r,q,m.a6(n,o+q))
if(m.gl(n)<l)throw A.f(A.ad(p))}return r},
bJ(a){return this.b9(0,!0)}}
A.aw.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=J.w(q),o=p.gl(q)
if(r.b!==o)throw A.f(A.ad(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.a6(q,s);++r.c
return!0},
$iH:1}
A.bS.prototype={
gq(a){var s=this.a
return new A.dk(s.gq(s),this.b,A.h(this).i("dk<1,2>"))},
gl(a){var s=this.a
return s.gl(s)},
gL(a){var s=this.a
return s.gL(s)},
gD(a){var s=this.a
return this.b.$1(s.gD(s))},
gH(a){var s=this.a
return this.b.$1(s.gH(s))},
a6(a,b){var s=this.a
return this.b.$1(s.a6(s,b))}}
A.cd.prototype={$iJ:1}
A.dk.prototype={
k(){var s=this,r=s.b
if(r.k()){s.a=s.c.$1(r.gn())
return!0}s.a=null
return!1},
gn(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iH:1}
A.S.prototype={
gl(a){return J.aa(this.a)},
a6(a,b){return this.b.$1(J.j4(this.a,b))}}
A.N.prototype={
gq(a){return new A.by(J.r(this.a),this.b,this.$ti.i("by<1>"))},
aP(a,b,c){var s=this.$ti
return new A.bS(this,s.N(c).i("1(2)").a(b),s.i("@<1>").N(c).i("bS<1,2>"))}}
A.by.prototype={
k(){var s,r
for(s=this.a,r=this.b;s.k();)if(r.$1(s.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iH:1}
A.br.prototype={
gq(a){return new A.f3(J.r(this.a),this.b,B.aH,this.$ti.i("f3<1,2>"))}}
A.f3.prototype={
gn(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
k(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.k();){q.d=null
if(s.k()){q.c=null
p=J.r(r.$1(s.gn()))
q.c=p}else return!1}q.d=q.c.gn()
return!0},
$iH:1}
A.dD.prototype={
gq(a){var s=this.a
return new A.fC(s.gq(s),this.b,A.h(this).i("fC<1>"))}}
A.f_.prototype={
gl(a){var s=this.a,r=s.gl(s)
s=this.b
if(r>s)return s
return r},
$iJ:1}
A.fC.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iH:1}
A.dE.prototype={
gq(a){return new A.dF(J.r(this.a),this.b,this.$ti.i("dF<1>"))}}
A.dF.prototype={
k(){var s,r=this
if(r.c)return!1
s=r.a
if(!s.k()||!r.b.$1(s.gn())){r.c=!0
return!1}return!0},
gn(){if(this.c){this.$ti.c.a(null)
return null}return this.a.gn()},
$iH:1}
A.cn.prototype={
av(a,b){A.dY(b,"count",t.S)
A.aG(b,"count")
return new A.cn(this.a,this.b+b,A.h(this).i("cn<1>"))},
gq(a){var s=this.a
return new A.fz(s.gq(s),this.b,A.h(this).i("fz<1>"))}}
A.e3.prototype={
gl(a){var s=this.a,r=s.gl(s)-this.b
if(r>=0)return r
return 0},
av(a,b){A.dY(b,"count",t.S)
A.aG(b,"count")
return new A.e3(this.a,this.b+b,this.$ti)},
$iJ:1}
A.fz.prototype={
k(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.k()
this.b=0
return s.k()},
gn(){return this.a.gn()},
$iH:1}
A.ce.prototype={
gq(a){return B.aH},
gL(a){return!0},
gl(a){return 0},
gD(a){throw A.f(A.G())},
gH(a){throw A.f(A.G())},
a6(a,b){throw A.f(A.aq(b,0,0,"index",null))},
u(a,b){return!1},
Y(a,b){this.$ti.i("k(1)").a(b)
return!0},
J(a,b){this.$ti.i("k(1)").a(b)
return!1},
bp(a,b){this.$ti.i("k(1)").a(b)
return this},
aP(a,b,c){this.$ti.N(c).i("1(2)").a(b)
return new A.ce(c.i("ce<0>"))},
av(a,b){A.aG(b,"count")
return this},
b9(a,b){var s=J.jC(0,this.$ti.c)
return s},
bJ(a){return this.b9(0,!0)}}
A.f0.prototype={
k(){return!1},
gn(){throw A.f(A.G())},
$iH:1}
A.dg.prototype={
gl(a){return J.aa(this.a)},
gL(a){return J.hr(this.a)},
ga2(a){return J.eF(this.a)},
gD(a){return new A.v(this.b,J.da(this.a))},
a6(a,b){return new A.v(b+this.b,J.j4(this.a,b))},
u(a,b){var s,r,q,p=null,o=null,n=!1
if(t.fe.b(b)){s=b.a
if(A.d4(s)){A.m(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.aC()
n=J.dW(this.a,p-this.b)
q=n.gq(n)
return q.k()&&J.D(q.gn(),o)}return!1},
av(a,b){A.dY(b,"count",t.S)
A.aG(b,"count")
return new A.dg(J.dW(this.a,b),b+this.b,A.h(this).i("dg<1>"))},
gq(a){return new A.z(J.r(this.a),this.b,A.h(this).i("z<1>"))}}
A.e2.prototype={
gH(a){var s,r=this.a,q=J.w(r),p=q.gl(r)
if(p<=0)throw A.f(A.G())
s=q.gH(r)
if(p!==q.gl(r))throw A.f(A.ad(this))
return new A.v(p-1+this.b,s)},
u(a,b){var s,r,q,p,o=null,n=null,m=!1
if(t.fe.b(b)){s=b.a
if(A.d4(s)){A.m(s)
r=b.b
m=s>=this.b
n=r
o=s}}if(m){if(typeof o!=="number")return o.aC()
q=o-this.b
m=this.a
p=J.w(m)
return q<p.gl(m)&&J.D(p.a6(m,q),n)}return!1},
av(a,b){A.dY(b,"count",t.S)
A.aG(b,"count")
return new A.e2(J.dW(this.a,b),this.b+b,this.$ti)},
$iJ:1}
A.z.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gn(){var s=this.c
return s>=0?new A.v(this.b+s,this.a.gn()):A.q(A.G())},
$iH:1}
A.an.prototype={
sl(a,b){throw A.f(A.aK("Cannot change the length of a fixed-length list"))},
p(a,b){A.ah(a).i("an.E").a(b)
throw A.f(A.aK("Cannot add to a fixed-length list"))}}
A.bV.prototype={
m(a,b,c){A.h(this).i("bV.E").a(c)
throw A.f(A.aK("Cannot modify an unmodifiable list"))},
sl(a,b){throw A.f(A.aK("Cannot change the length of an unmodifiable list"))},
p(a,b){A.h(this).i("bV.E").a(b)
throw A.f(A.aK("Cannot add to an unmodifiable list"))},
a1(a,b){A.h(this).i("c(bV.E,bV.E)?").a(b)
throw A.f(A.aK("Cannot modify an unmodifiable list"))},
al(a,b,c,d,e){A.h(this).i("e<bV.E>").a(d)
throw A.f(A.aK("Cannot modify an unmodifiable list"))},
aA(a,b,c,d){return this.al(0,b,c,d,0)}}
A.eg.prototype={}
A.aV.prototype={
gl(a){return J.aa(this.a)},
a6(a,b){var s=this.a,r=J.w(s)
return r.a6(s,r.gl(s)-1-b)}}
A.hg.prototype={}
A.v.prototype={$r:"+(1,2)",$s:1}
A.fR.prototype={$r:"+after,before(1,2)",$s:2}
A.fS.prototype={$r:"+borrows,here(1,2)",$s:3}
A.d1.prototype={$r:"+bounds,type(1,2)",$s:4}
A.dL.prototype={$r:"+box,ids(1,2)",$s:5}
A.cw.prototype={$r:"+box,points(1,2)",$s:6}
A.em.prototype={$r:"+bytes,dictionary(1,2)",$s:7}
A.fT.prototype={$r:"+bytes,number(1,2)",$s:8}
A.fU.prototype={$r:"+dictionary,jpeg(1,2)",$s:9}
A.dM.prototype={$r:"+dots,jpeg(1,2)",$s:10}
A.en.prototype={$r:"+height,width(1,2)",$s:11}
A.bX.prototype={$r:"+(1,2,3)",$s:12}
A.fV.prototype={$r:"+above,number,object(1,2,3)",$s:13}
A.dN.prototype={$r:"+above,page,value(1,2,3)",$s:14}
A.eo.prototype={$r:"+bytes,filter,number(1,2,3)",$s:15}
A.fW.prototype={$r:"+dictionary,names,shapes(1,2,3)",$s:16}
A.cx.prototype={$r:"+end,start,text(1,2,3)",$s:17}
A.dO.prototype={$r:"+family,isBold,isItalic(1,2,3)",$s:18}
A.dP.prototype={$r:"+font,isDownward,scale(1,2,3)",$s:19}
A.ep.prototype={$r:"+ids,isRightToLeft,text(1,2,3)",$s:20}
A.fX.prototype={$r:"+isKnown,isRightToLeft,places(1,2,3)",$s:21}
A.eq.prototype={$r:"+line,picture,rect(1,2,3)",$s:22}
A.fY.prototype={$r:"+start,unicode,width(1,2,3)",$s:23}
A.er.prototype={$r:"+start,unit,width(1,2,3)",$s:24}
A.fZ.prototype={$r:"+at,bottom,isLine,top(1,2,3,4)",$s:25}
A.h_.prototype={$r:"+box,ids,isAfterGap,text(1,2,3,4)",$s:26}
A.h0.prototype={$r:"+bytes,file,pages,password(1,2,3,4)",$s:27}
A.h1.prototype={$r:"+end,first,pieces,start(1,2,3,4)",$s:28}
A.h2.prototype={$r:"+end,gaps,origin,start(1,2,3,4)",$s:29}
A.h3.prototype={$r:"+isRightToLeft,left,right,text(1,2,3,4)",$s:30}
A.h4.prototype={$r:"+end,ids,line,mark,start(1,2,3,4,5)",$s:31}
A.h5.prototype={$r:"+isLine,x1,x2,y1,y2(1,2,3,4,5)",$s:32}
A.h6.prototype={$r:"+end,isNumber,next,room,start,word(1,2,3,4,5,6)",$s:33}
A.e0.prototype={
dV(a,b,c){var s=A.h(this)
return A.vJ(this,s.c,s.y[1],b,c)},
gL(a){return this.gl(this)===0},
ga2(a){return this.gl(this)!==0},
C(a){return A.ub(this)},
m(a,b,c){var s=A.h(this)
s.c.a(b)
s.y[1].a(c)
A.u3()},
ai(a,b){A.u3()},
A(a,b){A.h(this).i("B<1,2>").a(b)
A.u3()},
gaM(){return new A.bL(this.j8(),A.h(this).i("bL<a6<1,2>>"))},
j8(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gaM(a,b,c){if(b===1){p.push(c)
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
fY(a,b,c,d){var s=A.x(c,d)
this.a4(0,new A.jj(this,A.h(this).N(c).N(d).i("a6<1,2>(3,4)").a(b),s))
return s},
$iB:1}
A.jj.prototype={
$2(a,b){var s=A.h(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.m(0,r.a,r.b)},
$S(){return A.h(this.a).i("~(1,2)")}}
A.au.prototype={
gl(a){return this.b.length},
geP(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
v(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.v(b))return null
return this.b[this.a[b]]},
a4(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.geP()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gaa(){return new A.dJ(this.geP(),this.$ti.i("dJ<1>"))},
gaG(){return new A.dJ(this.b,this.$ti.i("dJ<2>"))}}
A.dJ.prototype={
gl(a){return this.a.length},
gL(a){return 0===this.a.length},
ga2(a){return 0!==this.a.length},
gq(a){var s=this.a
return new A.ct(s,s.length,this.$ti.i("ct<1>"))}}
A.ct.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iH:1}
A.c4.prototype={
bt(){var s=this,r=s.$map
if(r==null){r=new A.dj(s.$ti.i("dj<1,2>"))
A.xE(s.a,r)
s.$map=r}return r},
v(a){return this.bt().v(a)},
h(a,b){return this.bt().h(0,b)},
a4(a,b){this.$ti.i("~(1,2)").a(b)
this.bt().a4(0,b)},
gaa(){var s=this.bt()
return new A.a8(s,A.h(s).i("a8<1>"))},
gaG(){var s=this.bt()
return new A.av(s,A.h(s).i("av<2>"))},
gl(a){return this.bt().a}}
A.e1.prototype={
p(a,b){A.h(this).c.a(b)
A.z_()}}
A.aM.prototype={
gl(a){return this.b},
gL(a){return this.b===0},
ga2(a){return this.b!==0},
gq(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.ct(s,s.length,r.$ti.i("ct<1>"))},
u(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
ec(a){return A.aS(this,this.$ti.c)}}
A.b0.prototype={
gl(a){return this.a.length},
gL(a){return this.a.length===0},
ga2(a){return this.a.length!==0},
gq(a){var s=this.a
return new A.ct(s,s.length,this.$ti.i("ct<1>"))},
bt(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.dj(o.$ti.i("dj<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.u)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
u(a,b){return this.bt().v(b)},
ec(a){return A.aS(this,this.$ti.c)}}
A.hU.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.ci&&this.a.U(0,b.a)&&A.uX(this)===A.uX(b)},
gI(a){return A.i7(this.a,A.uX(this),B.B,B.B)},
C(a){var s=B.a.ap([A.cC(this.$ti.c)],", ")
return this.a.C(0)+" with "+("<"+s+">")}}
A.ci.prototype={
$1(a){return this.a.$1$1(a,this.$ti.y[0])},
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$3(a,b,c){return this.a.$1$3(a,b,c,this.$ti.y[0])},
$S(){return A.Dc(A.qR(this.a),this.$ti)}}
A.jZ.prototype={
$0(){return B.c.bA(1000*this.a.now())},
$S:25}
A.fx.prototype={}
A.kE.prototype={
b8(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.fs.prototype={
C(a){return"Null check operator used on a null value"}}
A.hZ.prototype={
C(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ip.prototype={
C(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.jN.prototype={
C(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.f2.prototype={}
A.ha.prototype={
C(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$icZ:1}
A.b9.prototype={
C(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.y7(r==null?"unknown":r)+"'"},
$icg:1,
gjY(){return this},
$C:"$1",
$R:1,
$D:null}
A.hw.prototype={$C:"$0",$R:0}
A.hx.prototype={$C:"$2",$R:2}
A.im.prototype={}
A.ik.prototype={
C(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.y7(s)+"'"}}
A.dZ.prototype={
U(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dZ))return!1
return this.$_target===b.$_target&&this.a===b.a},
gI(a){return(A.hp(this.a)^A.ft(this.$_target))>>>0},
C(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ie(this.a)+"'")}}
A.ig.prototype={
C(a){return"RuntimeError: "+this.a}}
A.bF.prototype={
gl(a){return this.a},
gL(a){return this.a===0},
ga2(a){return this.a!==0},
gaa(){return new A.a8(this,A.h(this).i("a8<1>"))},
gaG(){return new A.av(this,A.h(this).i("av<2>"))},
gaM(){return new A.aJ(this,A.h(this).i("aJ<1,2>"))},
v(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.jp(a)},
jp(a){var s=this.d
if(s==null)return!1
return this.cg(this.el(s,a),a)>=0},
A(a,b){A.h(this).i("B<1,2>").a(b).a4(0,new A.jF(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.jq(b)},
jq(a){var s,r,q=this.d
if(q==null)return null
s=this.el(q,a)
r=this.cg(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q=this,p=A.h(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.ek(s==null?q.b=q.dC():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.ek(r==null?q.c=q.dC():r,b,c)}else q.js(b,c)},
js(a,b){var s,r,q,p,o=this,n=A.h(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.dC()
r=o.cT(a)
q=s[r]
if(q==null)s[r]=[o.dD(a,b)]
else{p=o.cg(q,a)
if(p>=0)q[p].b=b
else q.push(o.dD(a,b))}},
ai(a,b){var s=this
if(typeof b=="string")return s.f4(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.f4(s.c,b)
else return s.jr(b)},
jr(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.cT(a)
r=n[s]
q=o.cg(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.fh(p)
if(r.length===0)delete n[s]
return p.b},
a4(a,b){var s,r,q=this
A.h(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.ad(q))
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
dD(a,b){var s=this,r=A.h(s),q=new A.jH(r.c.a(a),r.y[1].a(b))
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
cT(a){return J.bn(a)&1073741823},
el(a,b){return a[this.cT(b)]},
cg(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
C(a){return A.ub(this)},
dC(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iu9:1}
A.jF.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.h(this.a).i("~(1,2)")}}
A.jH.prototype={}
A.a8.prototype={
gl(a){return this.a.a},
gL(a){return this.a.a===0},
gq(a){var s=this.a
return new A.a1(s,s.r,s.e,this.$ti.i("a1<1>"))},
u(a,b){return this.a.v(b)},
a4(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.a)
if(q!==s.r)throw A.f(A.ad(s))
r=r.c}}}
A.a1.prototype={
gn(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ad(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iH:1}
A.av.prototype={
gl(a){return this.a.a},
gL(a){return this.a.a===0},
gq(a){var s=this.a
return new A.aA(s,s.r,s.e,this.$ti.i("aA<1>"))},
a4(a,b){var s,r,q
this.$ti.i("~(1)").a(b)
s=this.a
r=s.e
q=s.r
while(r!=null){b.$1(r.b)
if(q!==s.r)throw A.f(A.ad(s))
r=r.c}}}
A.aA.prototype={
gn(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ad(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iH:1}
A.aJ.prototype={
gl(a){return this.a.a},
gL(a){return this.a.a===0},
gq(a){var s=this.a
return new A.ff(s,s.r,s.e,this.$ti.i("ff<1,2>"))}}
A.ff.prototype={
gn(){var s=this.d
s.toString
return s},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.ad(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a6(s.a,s.b,r.$ti.i("a6<1,2>"))
r.c=s.c
return!0}},
$iH:1}
A.dj.prototype={
cT(a){return A.CM(a)&1073741823},
cg(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1}}
A.rG.prototype={
$1(a){return this.a(a)},
$S:184}
A.rH.prototype={
$2(a,b){return this.a(a,b)},
$S:152}
A.rI.prototype={
$1(a){return this.a(A.am(a))},
$S:162}
A.a4.prototype={
C(a){return this.ff(!1)},
ff(a){var s,r,q,p,o,n=this.i0(),m=this.cw(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.w6(o):l+A.O(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
i0(){var s,r=this.$s
while($.m0.length<=r)B.a.p($.m0,null)
s=$.m0[r]
if(s==null){s=this.hF()
B.a.m($.m0,r,s)}return s},
hF(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.jB(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.m(j,q,r[s])}}j=A.zi(j,!1,k)
j.$flags=3
return j}}
A.b5.prototype={
cw(){return[this.a,this.b]},
U(a,b){if(b==null)return!1
return b instanceof A.b5&&this.$s===b.$s&&J.D(this.a,b.a)&&J.D(this.b,b.b)},
gI(a){return A.i7(this.$s,this.a,this.b,B.B)}}
A.aP.prototype={
cw(){return[this.a,this.b,this.c]},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.aP&&s.$s===b.$s&&J.D(s.a,b.a)&&J.D(s.b,b.b)&&J.D(s.c,b.c)},
gI(a){var s=this
return A.i7(s.$s,s.a,s.b,s.c)}}
A.bk.prototype={
cw(){return this.a},
U(a,b){if(b==null)return!1
return b instanceof A.bk&&this.$s===b.$s&&A.A8(this.a,b.a)},
gI(a){return A.i7(this.$s,A.K(this.a),B.B,B.B)}}
A.di.prototype={
C(a){return"RegExp/"+this.a+"/"+this.b.flags},
geU(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.vG(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
hG(){var s,r=this.a
if(!B.f.u(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
cO(a){var s=this.b.exec(a)
if(s==null)return null
return new A.fM(s)},
dT(a,b,c){var s=b.length
if(c>s)throw A.f(A.aq(c,0,s,null,null))
return new A.is(this,b,c)},
cD(a,b){return this.dT(0,b,0)},
eH(a,b){var s,r=this.geU()
if(r==null)r=A.hh(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.fM(s)},
$ijU:1,
$izC:1}
A.fM.prototype={
gd6(){return this.b.index},
gbP(){var s=this.b
return s.index+s[0].length},
h(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$ic5:1,
$ifv:1}
A.is.prototype={
gq(a){return new A.eh(this.a,this.b,this.c)}}
A.eh.prototype={
gn(){var s=this.d
return s==null?t.lu.a(s):s},
k(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.eH(l,s)
if(p!=null){m.d=p
o=p.gbP()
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
A.fB.prototype={
gbP(){return this.a+this.c.length},
h(a,b){if(b!==0)throw A.f(A.k2(b,null))
return this.c},
$ic5:1,
gd6(){return this.a}}
A.iH.prototype={
gq(a){return new A.iI(this.a,this.b,this.c)},
gD(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.fB(r,s)
throw A.f(A.G())}}
A.iI.prototype={
k(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.fB(s,o)
q.c=r===q.c?r+1:r
return!0},
gn(){var s=this.d
s.toString
return s},
$iH:1}
A.lj.prototype={
c8(){var s=this.b
if(s===this)throw A.f(A.jG(""))
return s}}
A.cT.prototype={
gaq(a){return B.ej},
cI(a,b,c){A.bY(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
fu(a){return this.cI(a,0,null)},
fs(a,b,c){A.bY(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
cH(a,b,c){A.bY(a,b,c)
if(c==null)c=B.b.a3(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
ft(a){return this.cH(a,0,null)},
cG(a,b,c){A.bY(a,b,c)
c=B.b.a3(a.byteLength-b,4)
return new Float32Array(a,b,c)},
fp(a){return this.cG(a,0,null)},
iS(a,b,c){A.bY(a,b,c)
c=B.b.a3(a.byteLength-b,8)
return new Float64Array(a,b,c)},
fq(a){return this.iS(a,0,null)},
cF(a,b,c){A.bY(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
fn(a){return this.cF(a,0,null)},
$iac:1,
$icT:1,
$ieI:1}
A.e8.prototype={$ie8:1}
A.fn.prototype={
gK(a){if(((a.$flags|0)&2)!==0)return new A.iO(a.buffer)
else return a.buffer},
ie(a,b,c,d){var s=A.aq(b,0,c,d,null)
throw A.f(s)},
ev(a,b,c,d){if(b>>>0!==b||b>c)this.ie(a,b,c,d)}}
A.iO.prototype={
cI(a,b,c){var s=A.vL(this.a,b,c)
s.$flags=3
return s},
fu(a){return this.cI(0,0,null)},
fs(a,b,c){var s=A.zp(this.a,b,c)
s.$flags=3
return s},
cH(a,b,c){var s=A.zq(this.a,b,c)
s.$flags=3
return s},
ft(a){return this.cH(0,0,null)},
cG(a,b,c){var s=A.zn(this.a,b,c)
s.$flags=3
return s},
fp(a){return this.cG(0,0,null)},
fq(a){var s=A.zo(this.a,0,null)
s.$flags=3
return s},
cF(a,b,c){var s=A.zl(this.a,b,c)
s.$flags=3
return s},
fn(a){return this.cF(0,0,null)},
$ieI:1}
A.fh.prototype={
gaq(a){return B.ek},
$iac:1,
$iu1:1}
A.aU.prototype={
gl(a){return a.length},
f8(a,b,c,d,e){var s,r,q=a.length
this.ev(a,b,q,"start")
this.ev(a,c,q,"end")
if(b>c)throw A.f(A.aq(b,0,c,null,null))
s=c-b
if(e<0)throw A.f(A.b8(e,null))
r=d.length
if(r-e<s)throw A.f(A.M("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iaR:1,
$ibt:1}
A.cU.prototype={
h(a,b){A.cy(b,a,a.length)
return a[b]},
m(a,b,c){A.a5(c)
a.$flags&2&&A.l(a)
A.cy(b,a,a.length)
a[b]=c},
al(a,b,c,d,e){t.kk.a(d)
a.$flags&2&&A.l(a,5)
if(t.dQ.b(d)){this.f8(a,b,c,d,e)
return}this.ej(a,b,c,d,e)},
aA(a,b,c,d){return this.al(a,b,c,d,0)},
$iJ:1,
$ie:1,
$ii:1}
A.bv.prototype={
m(a,b,c){A.m(c)
a.$flags&2&&A.l(a)
A.cy(b,a,a.length)
a[b]=c},
al(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.l(a,5)
if(t.aj.b(d)){this.f8(a,b,c,d,e)
return}this.ej(a,b,c,d,e)},
aA(a,b,c,d){return this.al(a,b,c,d,0)},
$iJ:1,
$ie:1,
$ii:1}
A.fi.prototype={
gaq(a){return B.el},
ag(a,b,c){return new Float32Array(a.subarray(b,A.ca(b,c,a.length)))},
$iac:1,
$ijo:1}
A.fj.prototype={
gaq(a){return B.em},
ag(a,b,c){return new Float64Array(a.subarray(b,A.ca(b,c,a.length)))},
$iac:1,
$ijp:1}
A.fk.prototype={
gaq(a){return B.en},
h(a,b){A.cy(b,a,a.length)
return a[b]},
ag(a,b,c){return new Int16Array(a.subarray(b,A.ca(b,c,a.length)))},
$iac:1,
$ijx:1}
A.fl.prototype={
gaq(a){return B.eo},
h(a,b){A.cy(b,a,a.length)
return a[b]},
ag(a,b,c){return new Int32Array(a.subarray(b,A.ca(b,c,a.length)))},
$iac:1,
$ijy:1}
A.fm.prototype={
gaq(a){return B.ep},
h(a,b){A.cy(b,a,a.length)
return a[b]},
ag(a,b,c){return new Int8Array(a.subarray(b,A.ca(b,c,a.length)))},
$iac:1,
$ijz:1}
A.fo.prototype={
gaq(a){return B.er},
h(a,b){A.cy(b,a,a.length)
return a[b]},
ag(a,b,c){return new Uint16Array(a.subarray(b,A.ca(b,c,a.length)))},
$iac:1,
$ikG:1}
A.fp.prototype={
gaq(a){return B.es},
h(a,b){A.cy(b,a,a.length)
return a[b]},
ag(a,b,c){return new Uint32Array(a.subarray(b,A.ca(b,c,a.length)))},
$iac:1,
$ief:1}
A.fq.prototype={
gaq(a){return B.et},
gl(a){return a.length},
h(a,b){A.cy(b,a,a.length)
return a[b]},
ag(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.ca(b,c,a.length)))},
$iac:1,
$ikH:1}
A.dl.prototype={
gaq(a){return B.eu},
gl(a){return a.length},
h(a,b){A.cy(b,a,a.length)
return a[b]},
ag(a,b,c){return new Uint8Array(a.subarray(b,A.ca(b,c,a.length)))},
cp(a,b){return this.ag(a,b,null)},
$iac:1,
$idl:1,
$ia_:1}
A.fN.prototype={}
A.fO.prototype={}
A.fP.prototype={}
A.fQ.prototype={}
A.bU.prototype={
i(a){return A.he(v.typeUniverse,this,a)},
N(a){return A.wB(v.typeUniverse,this,a)}}
A.ix.prototype={}
A.iL.prototype={
C(a){return A.bd(this.a,null)}}
A.iw.prototype={
C(a){return this.a}}
A.es.prototype={$icp:1}
A.lf.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:66}
A.le.prototype={
$1(a){var s,r
this.a.a=t.O.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:139}
A.lg.prototype={
$0(){this.a.$0()},
$S:62}
A.lh.prototype={
$0(){this.a.$0()},
$S:62}
A.mv.prototype={
hs(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.ez(new A.mw(this,b),0),a)
else throw A.f(A.aK("`setTimeout()` not found."))},
fD(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
self.clearTimeout(s)
this.b=null}else throw A.f(A.aK("Canceling a timer."))}}
A.mw.prototype={
$0(){this.a.b=null
this.b.$0()},
$S:7}
A.it.prototype={
dW(a){var s,r=this,q=r.$ti
q.i("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.ep(a)
else{s=r.a
if(q.i("de<1>").b(a))s.eu(a)
else s.ey(a)}},
dX(a,b){var s
if(b==null)b=A.jb(a)
s=this.a
if(this.b)s.dl(new A.bD(a,b))
else s.dh(new A.bD(a,b))}}
A.na.prototype={
$1(a){return this.a.$2(0,a)},
$S:41}
A.nb.prototype={
$2(a,b){this.a.$2(1,new A.f2(a,t.l.a(b)))},
$S:114}
A.qD.prototype={
$2(a,b){this.a(A.m(a),b)},
$S:121}
A.bA.prototype={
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
if(p==null||p.length===0){o.a=A.wv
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
o.a=A.wv
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.f(A.M("sync*"))}return!1},
fk(a){var s,r,q=this
if(a instanceof A.bL){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.p(r,q.a)
q.a=s
return 2}else{q.d=J.r(a)
return 2}},
$iH:1}
A.bL.prototype={
gq(a){return new A.bA(this.a(),this.$ti.i("bA<1>"))}}
A.bD.prototype={
C(a){return A.O(this.a)},
$ial:1,
gc0(){return this.b}}
A.iv.prototype={
dX(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.M("Future already completed"))
s.dh(A.Bf(a,b))},
fE(a){return this.dX(a,null)}}
A.fF.prototype={
dW(a){var s,r=this.$ti
r.i("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.M("Future already completed"))
s.ep(r.i("1/").a(a))}}
A.dH.prototype={
jD(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.dO(s,t.iW.a(this.d),a.a,t.y,t.K)},
jg(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.ng.b(q))p=l.iv(l,q,m,a.b,o,n,t.l)
else p=l.dO(l,t.mq.a(q),m,o,n)
try{o=r.$ti.i("2/").a(p)
return o}catch(s){if(t.do.b(A.az(s))){if((r.c&1)!==0)throw A.f(A.b8("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.b8("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.aL.prototype={
h2(a,b,c){var s,r,q,p=this.$ti
p.N(c).i("1/(2)").a(a)
s=$.as
if(s===B.H){if(b!=null&&!t.ng.b(b)&&!t.mq.b(b))throw A.f(A.db(b,"onError",u.c))}else{r=p.c
a=s.f3(s,c.i("@<0/>").N(r).i("1(2)").a(a),c.i("0/"),r)
if(b!=null)b=A.C4(b,s)}q=new A.aL(s,c.i("aL<0>"))
r=b==null?1:3
this.dg(new A.dH(q,r,a,b,p.i("@<1>").N(c).i("dH<1,2>")))
return q},
fe(a,b,c){var s,r=this.$ti
r.N(c).i("1/(2)").a(a)
s=new A.aL($.as,c.i("aL<0>"))
this.dg(new A.dH(s,19,a,b,r.i("@<1>").N(c).i("dH<1,2>")))
return s},
iB(a){this.a=this.a&1|16
this.c=a},
ct(a){this.a=a.a&30|this.a&1
this.c=a.c},
dg(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.j_.a(r.c)
if((s.a&24)===0){s.dg(a)
return}r.ct(s)}q=r.b
q.c9(q,new A.ln(r,a))}},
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
return}m.ct(n)}l.a=m.cC(a)
s=m.b
s.c9(s,new A.lr(l,m))}},
cB(){var s=t.F.a(this.c)
this.c=null
return this.cC(s)},
cC(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
ey(a){var s,r=this
r.$ti.c.a(a)
s=r.cB()
r.a=8
r.c=a
A.ej(r,s)},
hE(a){var s=this.cB()
this.ct(a)
A.ej(this,s)},
dl(a){var s=this.cB()
this.iB(a)
A.ej(this,s)},
ep(a){var s=this.$ti
s.i("1/").a(a)
if(s.i("de<1>").b(a)){this.eu(a)
return}this.hv(a)},
hv(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.c9(s,new A.lp(r,a))},
eu(a){A.un(this.$ti.i("de<1>").a(a),this,!1)
return},
dh(a){var s
this.a^=2
s=this.b
s.c9(s,new A.lo(this,a))},
$ide:1}
A.ln.prototype={
$0(){A.ej(this.a,this.b)},
$S:7}
A.lr.prototype={
$0(){A.ej(this.b,this.a.a)},
$S:7}
A.lq.prototype={
$0(){A.un(this.a.a,this.b,!0)},
$S:7}
A.lp.prototype={
$0(){this.a.ey(this.b)},
$S:7}
A.lo.prototype={
$0(){this.a.dl(this.b)},
$S:7}
A.lu.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.dP(p,t.mY.a(q.d),t.z)}catch(o){s=A.az(o)
r=A.dS(o)
if(k.c&&t.D.a(k.b.a.c).a===s){q=k.a
q.c=t.D.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.jb(q)
n=k.a
n.c=new A.bD(q,p)
q=n}q.b=!0
return}if(j instanceof A.aL&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.D.a(j.c)
q.b=!0}return}if(j instanceof A.aL){m=k.b.a
l=new A.aL(m.b,m.$ti)
j.h2(new A.lv(l,m),new A.lw(l),t.o)
q=k.a
q.c=l
q.b=!1}},
$S:7}
A.lv.prototype={
$1(a){this.a.hE(this.b)},
$S:66}
A.lw.prototype={
$2(a,b){A.hh(a)
t.l.a(b)
this.a.dl(new A.bD(a,b))},
$S:122}
A.lt.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.dO(l,o.i("2/(1)").a(p.d),m,o.i("2/"),n)}catch(k){s=A.az(k)
r=A.dS(k)
q=s
p=r
if(p==null)p=A.jb(q)
o=this.a
o.c=new A.bD(q,p)
o.b=!0}},
$S:7}
A.ls.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.D.a(l.a.a.c)
p=l.b
if(p.a.jD(s)&&p.a.e!=null){p.c=p.a.jg(s)
p.b=!1}}catch(o){r=A.az(o)
q=A.dS(o)
p=t.D.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.jb(p)
m=l.b
m.c=new A.bD(p,n)
p=m}p.b=!0}},
$S:7}
A.iu.prototype={}
A.iG.prototype={}
A.kZ.prototype={
jO(a){var s,r,q,p,o=this
t.O.a(a)
try{q=o.dP(o,a,t.o)
return q}catch(p){s=A.az(p)
r=A.dS(p)
o.dw(o,s,r)}},
fz(a,b){return new A.l0(this,this.f2(this,b.i("0()").a(a),b),b)},
iT(a){return new A.l_(this,this.f2(this,t.O.a(a),t.o))},
h(a,b){var s,r
while(!1){s=null.gk8(null)
if(!(b<s.length))return A.a(s,b)
r=s[b]
return r}return null},
dw(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.C8(b,c)
return}r=s.gee()
q=r.gk5()
p=$.as
try{$.as=q
s.jf(r,r.gdG(),a,b,c)
$.as=p}catch(m){o=A.az(m)
n=A.dS(m)
$.as=p
l=b===o?c:n
q.dw(r,o,l)}},
dP(a,b,c){var s,r,q
c.i("0()").a(b)
r=$.as
if(r===a)return b.$0()
s=r
$.as=a
try{r=b.$0()
return r}finally{$.as=s}q=null.gee()
return null.k6(q,q.gdG(),a,b)},
dO(a,b,c,d,e){var s,r,q
d.i("@<0>").N(e).i("1(2)").a(b)
e.a(c)
r=$.as
if(r===a)return b.$1(c)
s=r
$.as=a
try{r=b.$1(c)
return r}finally{$.as=s}q=null.gee()
return null.jf(q,q.gdG(),a,b,c)},
iv(a,b,c,d,e,f,g){var s,r,q
e.i("@<0>").N(f).N(g).i("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.as
if(r===a)return b.$2(c,d)
s=r
$.as=a
try{r=b.$2(c,d)
return r}finally{$.as=s}q=null.gee()
return null.k7(q,q.gdG(),a,b,c,d)},
f2(a,b,c){c.i("0()").a(b)
return b},
f3(a,b,c,d){c.i("@<0>").N(d).i("1(2)").a(b)
return b},
f1(a,b,c,d,e){c.i("@<0>").N(d).N(e).i("1(2,3)").a(b)
return b},
hX(a,b,c){return null},
c9(a,b){A.C9(a,t.O.a(b))
return},
eD(a,b,c){t.O.a(c)
return A.wf(b,B.H!==a?a.fz(c,t.o):c)}}
A.l0.prototype={
$0(){var s=this.a
return s.dP(s,this.b,this.c)},
$S(){return this.c.i("0()")}}
A.l_.prototype={
$0(){return this.a.jO(this.b)},
$S:7}
A.pJ.prototype={
$0(){A.z5(this.a,this.b)},
$S:7}
A.ek.prototype={
gl(a){return this.a},
gL(a){return this.a===0},
ga2(a){return this.a!==0},
gaa(){return new A.dI(this,this.$ti.i("dI<1>"))},
gaG(){var s=this.$ti
return A.i5(new A.dI(this,s.i("dI<1>")),new A.lE(this),s.c,s.y[1])},
v(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.hI(a)},
hI(a){var s=this.d
if(s==null)return!1
return this.br(this.eI(s,a),a)>=0},
A(a,b){this.$ti.i("B<1,2>").a(b).a4(0,new A.lD(this))},
h(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.uo(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.uo(q,b)
return r}else return this.i4(b)},
i4(a){var s,r,q=this.d
if(q==null)return null
s=this.eI(q,a)
r=this.br(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.eo(s==null?m.b=A.up():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.eo(r==null?m.c=A.up():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.up()
p=A.hp(b)&1073741823
o=q[p]
if(o==null){A.uq(q,p,[b,c]);++m.a
m.e=null}else{n=m.br(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
ai(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c3(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c3(s.c,b)
else return s.dN(b)},
dN(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=A.hp(a)&1073741823
r=n[s]
q=o.br(r,a)
if(q<0)return null;--o.a
o.e=null
p=r.splice(q,2)[1]
if(0===r.length)delete n[s]
return p},
a4(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.i("~(1,2)").a(b)
s=m.eA()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.h(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.f(A.ad(m))}},
eA(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.aT(i.a,null,!1,t.z)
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
this.e=null}A.uq(a,b,c)},
c3(a,b){var s
if(a!=null&&a[b]!=null){s=this.$ti.y[1].a(A.uo(a,b))
delete a[b];--this.a
this.e=null
return s}else return null},
eI(a,b){return a[A.hp(b)&1073741823]}}
A.lE.prototype={
$1(a){var s=this.a,r=s.$ti
s=s.h(0,r.c.a(a))
return s==null?r.y[1].a(s):s},
$S(){return this.a.$ti.i("2(1)")}}
A.lD.prototype={
$2(a,b){var s=this.a,r=s.$ti
s.m(0,r.c.a(a),r.y[1].a(b))},
$S(){return this.a.$ti.i("~(1,2)")}}
A.el.prototype={
br(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.dI.prototype={
gl(a){return this.a.a},
gL(a){return this.a.a===0},
ga2(a){return this.a.a!==0},
gq(a){var s=this.a
return new A.fJ(s,s.eA(),this.$ti.i("fJ<1>"))},
u(a,b){return this.a.v(b)}}
A.fJ.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.f(A.ad(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iH:1}
A.bK.prototype={
eV(){return new A.bK(A.h(this).i("bK<1>"))},
gq(a){var s=this,r=new A.cu(s,s.r,A.h(s).i("cu<1>"))
r.c=s.e
return r},
gl(a){return this.a},
gL(a){return this.a===0},
ga2(a){return this.a!==0},
u(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.nF.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.nF.a(r[b])!=null}else return this.hH(b)},
hH(a){var s=this.d
if(s==null)return!1
return this.br(s[this.dm(a)],a)>=0},
gD(a){var s=this.e
if(s==null)throw A.f(A.M("No elements"))
return A.h(this).c.a(s.a)},
gH(a){var s=this.f
if(s==null)throw A.f(A.M("No elements"))
return A.h(this).c.a(s.a)},
p(a,b){var s,r,q=this
A.h(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.en(s==null?q.b=A.us():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.en(r==null?q.c=A.us():r,b)}else return q.ht(b)},
ht(a){var s,r,q,p=this
A.h(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.us()
r=p.dm(a)
q=s[r]
if(q==null)s[r]=[p.dk(a)]
else{if(p.br(q,a)>=0)return!1
q.push(p.dk(a))}return!0},
ai(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.c3(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.c3(s.c,b)
else return s.dN(b)},
dN(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.dm(a)
r=n[s]
q=o.br(r,a)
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
dk(a){var s,r=this,q=new A.iy(A.h(r).c.a(a))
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
dm(a){return J.bn(a)&1073741823},
br(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.D(a[r].a,b))return r
return-1},
$ivI:1}
A.iy.prototype={}
A.cu.prototype={
gn(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.ad(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iH:1}
A.I.prototype={
gq(a){return new A.aw(a,this.gl(a),A.ah(a).i("aw<I.E>"))},
a6(a,b){return this.h(a,b)},
gL(a){return this.gl(a)===0},
ga2(a){return!this.gL(a)},
gD(a){if(this.gl(a)===0)throw A.f(A.G())
return this.h(a,0)},
gH(a){if(this.gl(a)===0)throw A.f(A.G())
return this.h(a,this.gl(a)-1)},
u(a,b){var s,r=this.gl(a)
for(s=0;s<r;++s){if(J.D(this.h(a,s),b))return!0
if(r!==this.gl(a))throw A.f(A.ad(a))}return!1},
Y(a,b){var s,r
A.ah(a).i("k(I.E)").a(b)
s=this.gl(a)
for(r=0;r<s;++r){if(!b.$1(this.h(a,r)))return!1
if(s!==this.gl(a))throw A.f(A.ad(a))}return!0},
J(a,b){var s,r
A.ah(a).i("k(I.E)").a(b)
s=this.gl(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gl(a))throw A.f(A.ad(a))}return!1},
ap(a,b){var s
if(this.gl(a)===0)return""
s=A.uh("",a,b)
return s.charCodeAt(0)==0?s:s},
bp(a,b){var s=A.ah(a)
return new A.N(a,s.i("k(I.E)").a(b),s.i("N<I.E>"))},
aP(a,b,c){var s=A.ah(a)
return new A.S(a,s.N(c).i("1(I.E)").a(b),s.i("@<I.E>").N(c).i("S<1,2>"))},
cK(a,b,c){var s=A.ah(a)
return new A.br(a,s.N(c).i("e<1>(I.E)").a(b),s.i("@<I.E>").N(c).i("br<1,2>"))},
W(a,b){var s,r,q,p=this
A.ah(a).i("I.E(I.E,I.E)").a(b)
s=p.gl(a)
if(s===0)throw A.f(A.G())
r=p.h(a,0)
for(q=1;q<s;++q){r=b.$2(r,p.h(a,q))
if(s!==p.gl(a))throw A.f(A.ad(a))}return r},
bI(a,b,c,d){var s,r,q
d.a(b)
A.ah(a).N(d).i("1(1,I.E)").a(c)
s=this.gl(a)
for(r=b,q=0;q<s;++q){r=c.$2(r,this.h(a,q))
if(s!==this.gl(a))throw A.f(A.ad(a))}return r},
av(a,b){return A.aF(a,b,null,A.ah(a).i("I.E"))},
d_(a,b){return A.aF(a,0,A.ey(b,"count",t.S),A.ah(a).i("I.E"))},
b9(a,b){var s,r,q,p,o=this
if(o.gL(a)){s=J.jC(0,A.ah(a).i("I.E"))
return s}r=o.h(a,0)
q=A.aT(o.gl(a),r,!0,A.ah(a).i("I.E"))
for(p=1;p<o.gl(a);++p)B.a.m(q,p,o.h(a,p))
return q},
bJ(a){return this.b9(a,!0)},
p(a,b){var s
A.ah(a).i("I.E").a(b)
s=this.gl(a)
this.sl(a,s+1)
this.m(a,s,b)},
cJ(a,b){return new A.cb(a,A.ah(a).i("@<I.E>").N(b).i("cb<1,2>"))},
a1(a,b){var s,r=A.ah(a)
r.i("c(I.E,I.E)?").a(b)
s=b==null?A.CK():b
A.ij(a,0,this.gl(a)-1,s,r.i("I.E"))},
ag(a,b,c){var s,r=this.gl(a)
if(c==null)c=r
A.bf(b,c,r)
s=A.t(this.bK(a,b,c),A.ah(a).i("I.E"))
return s},
bK(a,b,c){A.bf(b,c,this.gl(a))
return A.aF(a,b,c,A.ah(a).i("I.E"))},
aE(a,b,c,d){var s,r,q=A.ah(a)
q.i("I.E?").a(d)
s=d==null?q.i("I.E").a(d):d
A.bf(b,c,this.gl(a))
for(r=b;r<c;++r)this.m(a,r,s)},
al(a,b,c,d,e){var s,r,q,p,o
A.ah(a).i("e<I.E>").a(d)
A.bf(b,c,this.gl(a))
s=c-b
if(s===0)return
A.aG(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.dW(d,e).b9(0,!1)
r=0}p=J.w(q)
if(r+s>p.gl(q))throw A.f(A.vC())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.h(q,r+o))},
aA(a,b,c,d){return this.al(a,b,c,d,0)},
bR(a,b,c){var s
if(c<0)c=0
for(s=c;s<this.gl(a);++s)if(J.D(this.h(a,s),b))return s
return-1},
ah(a,b){return this.bR(a,b,0)},
bq(a,b,c){var s,r
A.ah(a).i("e<I.E>").a(c)
if(t.j.b(c))this.aA(a,b,b+c.length,c)
else for(s=J.r(c);s.k();b=r){r=b+1
this.m(a,b,s.gn())}},
gh1(a){return new A.aV(a,A.ah(a).i("aV<I.E>"))},
C(a){return A.u6(a,"[","]")},
$iJ:1,
$ie:1,
$ii:1}
A.U.prototype={
dV(a,b,c){var s=A.h(this)
return A.vJ(this,s.i("U.K"),s.i("U.V"),b,c)},
a4(a,b){var s,r,q,p=A.h(this)
p.i("~(U.K,U.V)").a(b)
for(s=this.gaa(),s=s.gq(s),p=p.i("U.V");s.k();){r=s.gn()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
A(a,b){A.h(this).i("B<U.K,U.V>").a(b).a4(0,new A.jI(this))},
h5(a,b,c){var s,r=this,q=A.h(r)
q.i("U.K").a(a)
q.i("U.V(U.V)").a(b)
q.i("U.V()?").a(c)
if(r.v(a)){s=r.h(0,a)
q=b.$1(s==null?q.i("U.V").a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.f(A.db(a,"key","Key not in map."))},
gaM(){var s=this.gaa(),r=A.h(this).i("a6<U.K,U.V>"),q=A.h(s)
return A.i5(s,q.N(r).i("1(e.E)").a(new A.jJ(this)),q.i("e.E"),r)},
fY(a,b,c,d){var s,r,q,p,o,n=A.h(this)
n.N(c).N(d).i("a6<1,2>(U.K,U.V)").a(b)
s=A.x(c,d)
for(r=this.gaa(),r=r.gq(r),n=n.i("U.V");r.k();){q=r.gn()
p=this.h(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.m(0,o.a,o.b)}return s},
bV(a,b){var s,r,q,p,o,n=this,m=A.h(n)
m.i("k(U.K,U.V)").a(b)
s=A.b([],m.i("A<U.K>"))
for(r=n.gaa(),r=r.gq(r),m=m.i("U.V");r.k();){q=r.gn()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.a.p(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.u)(s),++o)n.ai(0,s[o])},
v(a){return this.gaa().u(0,a)},
gl(a){var s=this.gaa()
return s.gl(s)},
gL(a){var s=this.gaa()
return s.gL(s)},
ga2(a){var s=this.gaa()
return s.ga2(s)},
gaG(){return new A.fK(this,A.h(this).i("fK<U.K,U.V>"))},
C(a){return A.ub(this)},
$iB:1}
A.jI.prototype={
$2(a,b){var s=this.a,r=A.h(s)
s.m(0,r.i("U.K").a(a),r.i("U.V").a(b))},
$S(){return A.h(this.a).i("~(U.K,U.V)")}}
A.jJ.prototype={
$1(a){var s=this.a,r=A.h(s)
r.i("U.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("U.V").a(s)
return new A.a6(a,s,r.i("a6<U.K,U.V>"))},
$S(){return A.h(this.a).i("a6<U.K,U.V>(U.K)")}}
A.jK.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.O(a)
r.a=(r.a+=s)+": "
s=A.O(b)
r.a+=s},
$S:61}
A.fK.prototype={
gl(a){var s=this.a
return s.gl(s)},
gL(a){var s=this.a
return s.gL(s)},
ga2(a){var s=this.a
return s.ga2(s)},
gD(a){var s=this.a,r=s.gaa()
r=s.h(0,r.gD(r))
return r==null?this.$ti.y[1].a(r):r},
gH(a){var s=this.a,r=s.gaa()
r=s.h(0,r.gH(r))
return r==null?this.$ti.y[1].a(r):r},
gq(a){var s=this.a,r=s.gaa()
return new A.fL(r.gq(r),s,this.$ti.i("fL<1,2>"))}}
A.fL.prototype={
k(){var s=this,r=s.a
if(r.k()){s.c=s.b.h(0,r.gn())
return!0}s.c=null
return!1},
gn(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iH:1}
A.cm.prototype={
gL(a){return this.gl(this)===0},
ga2(a){return this.gl(this)!==0},
A(a,b){var s
for(s=J.r(A.h(this).i("e<1>").a(b));s.k();)this.p(0,s.gn())},
iY(a){var s
for(s=J.r(a);s.k();)if(!this.u(0,s.gn()))return!1
return!0},
bx(a){var s,r,q=this.ec(0)
for(s=this.gq(this);s.k();){r=s.gn()
if(a.u(0,r))q.ai(0,r)}return q},
aP(a,b,c){var s=A.h(this)
return new A.cd(this,s.N(c).i("1(2)").a(b),s.i("@<1>").N(c).i("cd<1,2>"))},
C(a){return A.u6(this,"{","}")},
bp(a,b){var s=A.h(this)
return new A.N(this,s.i("k(1)").a(b),s.i("N<1>"))},
W(a,b){var s,r
A.h(this).i("1(1,1)").a(b)
s=this.gq(this)
if(!s.k())throw A.f(A.G())
r=s.gn()
while(s.k())r=b.$2(r,s.gn())
return r},
Y(a,b){var s
A.h(this).i("k(1)").a(b)
for(s=this.gq(this);s.k();)if(!b.$1(s.gn()))return!1
return!0},
J(a,b){var s
A.h(this).i("k(1)").a(b)
for(s=this.gq(this);s.k();)if(b.$1(s.gn()))return!0
return!1},
av(a,b){return A.wd(this,b,A.h(this).c)},
gD(a){var s=this.gq(this)
if(!s.k())throw A.f(A.G())
return s.gn()},
gH(a){var s,r=this.gq(this)
if(!r.k())throw A.f(A.G())
do s=r.gn()
while(r.k())
return s},
a6(a,b){var s,r
A.aG(b,"index")
s=this.gq(this)
for(r=b;s.k();){if(r===0)return s.gn();--r}throw A.f(A.hR(b,b-r,this,null,"index"))},
$iJ:1,
$ie:1,
$iaE:1}
A.h8.prototype={
bx(a){var s,r,q,p=this,o=p.eV()
for(s=A.aN(p,p.r,A.h(p).c),r=s.$ti.c;s.k();){q=s.d
if(q==null)q=r.a(q)
if(!a.u(0,q))o.p(0,q)}return o},
ec(a){var s=this.eV()
s.A(0,this)
return s}}
A.iN.prototype={
ae(a){var s,r,q=a.length,p=A.bf(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.f(A.db(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.iM.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bf(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.f(A.jq("Invalid value in input: "+p,null,null))
return this.hK(a,0,r)}}return A.bI(a,0,r)},
hK(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.c6((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.hv.prototype={$ic7:1}
A.eL.prototype={}
A.aC.prototype={
c1(a){A.h(this).i("c7<aC.T>").a(a)
throw A.f(A.aK("This converter does not support chunked conversions: "+this.C(0)))}}
A.hC.prototype={}
A.js.prototype={
C(a){return"element"}}
A.hI.prototype={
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
case"/":break}if(p!=null){if(q==null)q=new A.bg("")
if(r>b)q.a+=B.f.bd(a,b,r)
q.a+=p
b=r+1}}if(q==null)return null
if(c>b){s=B.f.bd(a,b,c)
q.a+=s}s=q.a
return s.charCodeAt(0)==0?s:s}}
A.i_.prototype={
ad(a){var s
t.L.a(a)
s=B.cl.ae(a)
return s}}
A.i1.prototype={}
A.i0.prototype={}
A.ir.prototype={
ae(a){var s,r,q,p=a.length,o=A.bf(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.my(s)
if(r.i1(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.dS()}return B.e.ag(s,0,r.b)}}
A.my.prototype={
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
A.hB.prototype={
$0(){var s=this
return A.q(A.b8("("+s.a+", "+s.b+", "+s.c+", "+s.d+", "+s.e+", "+s.f+", "+s.r+", "+s.w+")",null))},
$S:60}
A.bp.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.bp&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gI(a){return A.i7(this.a,this.b,B.B,B.B)},
a9(a,b){var s
t.cs.a(b)
s=B.b.a9(this.a,b.a)
if(s!==0)return s
return B.b.a9(this.b,b.b)},
jU(){var s=this
if(s.c)return s
return new A.bp(s.a,s.b,!0)},
C(a){var s=this,r=A.vw(A.id(s)),q=A.cc(A.w4(s)),p=A.cc(A.w0(s)),o=A.cc(A.w1(s)),n=A.cc(A.w3(s)),m=A.cc(A.w5(s)),l=A.jk(A.w2(s)),k=s.b,j=k===0?"":A.jk(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
jT(){var s=this,r=A.id(s)>=-9999&&A.id(s)<=9999?A.vw(A.id(s)):A.z2(A.id(s)),q=A.cc(A.w4(s)),p=A.cc(A.w0(s)),o=A.cc(A.w1(s)),n=A.cc(A.w3(s)),m=A.cc(A.w5(s)),l=A.jk(A.w2(s)),k=s.b,j=k===0?"":A.jk(k)
k=r+"-"+q
if(s.c)return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+"T"+o+":"+n+":"+m+"."+l+j},
$ibo:1}
A.cJ.prototype={
U(a,b){if(b==null)return!1
return b instanceof A.cJ&&this.a===b.a},
gI(a){return B.b.gI(this.a)},
a9(a,b){return B.b.a9(this.a,t.jS.a(b).a)},
C(a){var s,r,q,p,o,n=this.a,m=B.b.a3(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.b.a3(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.b.a3(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.f.bU(B.b.C(n%1e6),6,"0")},
$ibo:1}
A.ll.prototype={
C(a){return this.b_()}}
A.al.prototype={
gc0(){return A.zw(this)}}
A.ht.prototype={
C(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.jn(s)
return"Assertion failed"}}
A.cp.prototype={}
A.bR.prototype={
gds(){return"Invalid argument"+(!this.a?"(s)":"")},
gdr(){return""},
C(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.O(p),n=s.gds()+q+o
if(!s.a)return n
return n+s.gdr()+": "+A.jn(s.ge2())},
ge2(){return this.b}}
A.cl.prototype={
ge2(){return A.iP(this.b)},
gds(){return"RangeError"},
gdr(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.O(q):""
else if(q==null)s=": Not greater than or equal to "+A.O(r)
else if(q>r)s=": Not in inclusive range "+A.O(r)+".."+A.O(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.O(r)
return s}}
A.hQ.prototype={
ge2(){return A.m(this.b)},
gds(){return"RangeError"},
gdr(){if(A.m(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$icl:1,
gl(a){return this.f}}
A.fD.prototype={
C(a){return"Unsupported operation: "+this.a}}
A.io.prototype={
C(a){return"UnimplementedError: "+this.a}}
A.dC.prototype={
C(a){return"Bad state: "+this.a}}
A.hz.prototype={
C(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.jn(s)+"."}}
A.i8.prototype={
C(a){return"Out of Memory"},
gc0(){return null},
$ial:1}
A.fA.prototype={
C(a){return"Stack Overflow"},
gc0(){return null},
$ial:1}
A.lm.prototype={
C(a){return"Exception: "+this.a}}
A.cf.prototype={
C(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.f.bd(e,0,75)+"..."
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
k=""}return g+l+B.f.bd(e,i,j)+k+"\n"+B.f.a7(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.O(f)+")"):g}}
A.e.prototype={
cJ(a,b){return A.e_(this,A.h(this).i("e.E"),b)},
aP(a,b,c){var s=A.h(this)
return A.i5(this,s.N(c).i("1(e.E)").a(b),s.i("e.E"),c)},
bp(a,b){var s=A.h(this)
return new A.N(this,s.i("k(e.E)").a(b),s.i("N<e.E>"))},
cK(a,b,c){var s=A.h(this)
return new A.br(this,s.N(c).i("e<1>(e.E)").a(b),s.i("@<e.E>").N(c).i("br<1,2>"))},
u(a,b){var s
for(s=this.gq(this);s.k();)if(J.D(s.gn(),b))return!0
return!1},
W(a,b){var s,r
A.h(this).i("e.E(e.E,e.E)").a(b)
s=this.gq(this)
if(!s.k())throw A.f(A.G())
r=s.gn()
while(s.k())r=b.$2(r,s.gn())
return r},
bI(a,b,c,d){var s,r
d.a(b)
A.h(this).N(d).i("1(1,e.E)").a(c)
for(s=this.gq(this),r=b;s.k();)r=c.$2(r,s.gn())
return r},
Y(a,b){var s
A.h(this).i("k(e.E)").a(b)
for(s=this.gq(this);s.k();)if(!b.$1(s.gn()))return!1
return!0},
ap(a,b){var s,r,q=this.gq(this)
if(!q.k())return""
s=J.cG(q.gn())
if(!q.k())return s
if(b.length===0){r=s
do r+=J.cG(q.gn())
while(q.k())}else{r=s
do r=r+b+J.cG(q.gn())
while(q.k())}return r.charCodeAt(0)==0?r:r},
J(a,b){var s
A.h(this).i("k(e.E)").a(b)
for(s=this.gq(this);s.k();)if(b.$1(s.gn()))return!0
return!1},
b9(a,b){var s=A.h(this).i("e.E")
if(b)s=A.t(this,s)
else{s=A.t(this,s)
s.$flags=1
s=s}return s},
bJ(a){return this.b9(0,!0)},
gl(a){var s,r=this.gq(this)
for(s=0;r.k();)++s
return s},
gL(a){return!this.gq(this).k()},
ga2(a){return!this.gL(this)},
jQ(a,b){var s=A.h(this)
return new A.dE(this,s.i("k(e.E)").a(b),s.i("dE<e.E>"))},
av(a,b){return A.wd(this,b,A.h(this).i("e.E"))},
gD(a){var s=this.gq(this)
if(!s.k())throw A.f(A.G())
return s.gn()},
gH(a){var s,r=this.gq(this)
if(!r.k())throw A.f(A.G())
do s=r.gn()
while(r.k())
return s},
jb(a,b,c){var s,r=A.h(this)
r.i("k(e.E)").a(b)
r.i("e.E()?").a(c)
for(r=this.gq(this);r.k();){s=r.gn()
if(b.$1(s))return s}r=c.$0()
return r},
a6(a,b){var s,r
A.aG(b,"index")
s=this.gq(this)
for(r=b;s.k();){if(r===0)return s.gn();--r}throw A.f(A.hR(b,b-r,this,null,"index"))},
C(a){return A.za(this,"(",")")}}
A.fI.prototype={
a6(a,b){var s=this.a
if(0>b||b>=s)A.q(A.hR(b,s,this,null,"index"))
return this.b.$1(b)},
gl(a){return this.a}}
A.a6.prototype={
C(a){return"MapEntry("+A.O(this.a)+": "+A.O(this.b)+")"}}
A.aD.prototype={
gI(a){return A.p.prototype.gI.call(this,0)},
C(a){return"null"}}
A.p.prototype={$ip:1,
U(a,b){return this===b},
gI(a){return A.ft(this)},
C(a){return"Instance of '"+A.ie(this)+"'"},
gaq(a){return A.D4(this)},
toString(){return this.C(this)}}
A.iJ.prototype={
C(a){return""},
$icZ:1}
A.il.prototype={
gj4(){var s=this.gfH()
if($.j1()===1e6)return s
return s*1000},
gj5(){var s=this.gfH()
if($.j1()===1000)return s
return B.b.a3(s,1000)},
ei(){var s=this,r=s.b
if(r!=null){s.a=s.a+($.uf.$0()-r)
s.b=null}},
gfH(){var s=this.b
if(s==null)s=$.uf.$0()
return s-this.a}}
A.cY.prototype={
gq(a){return new A.fw(this.a)},
gH(a){var s,r,q,p=this.a,o=p.length
if(o===0)throw A.f(A.M("No elements."))
s=o-1
if(!(s>=0))return A.a(p,s)
r=p.charCodeAt(s)
if((r&64512)===56320&&o>1){s=o-2
if(!(s>=0))return A.a(p,s)
q=p.charCodeAt(s)
if((q&64512)===55296)return A.wL(q,r)}return r}}
A.fw.prototype={
gn(){return this.d},
k(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.wL(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iH:1}
A.bg.prototype={
gl(a){return this.a.length},
C(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.jM.prototype={
C(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.rZ.prototype={
$1(a){var s,r,q,p
if(A.xb(a))return a
s=this.a
if(s.v(a))return s.h(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.gaa(),s=s.gq(s);s.k();){q=s.gn()
r[q]=this.$1(a.h(0,q))}return r}else if(t.e7.b(a)){p=[]
s.m(0,a,p)
B.a.A(p,J.j5(a,this,t.z))
return p}else return a},
$S:27}
A.td.prototype={
$1(a){return this.a.dW(this.b.i("0/?").a(a))},
$S:41}
A.te.prototype={
$1(a){if(a==null)return this.a.fE(new A.jM(a===undefined))
return this.a.fE(a)},
$S:41}
A.r_.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i
if(A.xa(a))return a
s=this.a
a.toString
if(s.v(a))return s.h(0,a)
if(a instanceof Date)return new A.bp(A.vx(a.getTime(),0),0,!0)
if(a instanceof RegExp)throw A.f(A.b8("structured clone of RegExp",null))
if(a instanceof Promise)return A.y1(a,t.X)
r=Object.getPrototypeOf(a)
if(r===Object.prototype||r===null){q=t.X
p=A.x(q,q)
s.m(0,a,p)
o=Object.keys(a)
n=[]
for(s=J.a7(o),q=s.gq(o);q.k();)n.push(A.xA(q.gn()))
for(m=0;m<s.gl(o);++m){l=s.h(o,m)
if(!(m<n.length))return A.a(n,m)
k=n[m]
if(l!=null)p.m(0,k,this.$1(a[l]))}return p}if(a instanceof Array){j=a
p=[]
s.m(0,a,p)
i=A.m(a.length)
for(s=J.w(j),m=0;m<i;++m)p.push(this.$1(s.h(j,m)))
return p}return a},
$S:27}
A.lH.prototype={
ho(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.f(A.aK("No source of cryptographically secure random numbers available."))},
jF(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.f(A.zB("max must be in range 0 < max \u2264 2^32, was "+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.l(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.m(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.bQ(B.cW.gK(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.hD.prototype={}
A.jt.prototype={
hl(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.f(B.cd)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.f(B.cf)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.f(B.ce)
j=B.b.a5(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.kW.prototype={}
A.mQ.prototype={
j_(a,b,c,d,e){var s,r=!1,q=a.a
a.a=B.U
try{s=A.D6("zlib",!1,r,new A.mR(this,a,b,!1,!1))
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
if(B.b.af(o*256+n,31)!==0)return!1
if((n>>>5&1)!==0){if(p-i<4)return!1
i=a.ea()
r=this.a
A.q(A.ja("zlib stream needs a preset dictionary"))
if(A.xG(r,1)!==i)A.q(A.ja("zlib stream needs another preset dictionary"))}m=b instanceof A.cW&&b.b===0
i=m?b:j
h=j
q=a.b
q=q==null?0:q.length-a.c
if(q>=0&&q<8192)h=q<16?64:q*4
if(i==null){i=h==null?32768:h
i=new A.cW(new Uint8Array(i),B.G)}l=new A.jv(a,i,!0)
l.iA(r)
l.i8()
k=l.c.bW()
if(m){if(!l.f)return!1
i=a.b
if((i==null?0:i.length-a.c)<4)return!1
a.ea()
break A}if(!l.f){b.ba(k)
return!1}i=a.b
if((i==null?0:i.length-a.c)<4){b.ba(k)
return!1}a.ea()
s=k
break A}if(s!=null)b.ba(s)
return!0}}
A.mR.prototype={
$0(){var s=this
return s.a.hQ(s.b,s.c,s.d,s.e)},
$S:22}
A.kY.prototype={}
A.mS.prototype={
j7(a,b,c,d,e){var s=b.a
b.a=B.U
try{this.iP(a,b,c,e)}finally{b.sdU(s)}},
iP(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.F(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.b.af(q+o,31)!==0;)++p
b.F(o)
n=a.c
m=A.D_(a)
a.c=n
o=d==null?15:d
l=a.gl(0)
A.z3(a,this.a,l,6,b,o)
b.bb(m)}}
A.ei.prototype={
b_(){return"_DeflateFlushMode."+this.b}}
A.jl.prototype={
ia(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.f(A.b8("Invalid Deflate parameters",null))
r=m.i5(a)
if(r==null)return!1
$.cI.b=r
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
m.cL=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.yw()
s=m.R8
s.a=m.p2
s.c=$.yv()
s=m.RG
s.a=m.p3
s.c=$.yu()
m.aO=m.aN=0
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
if(n===0)n=a!==B.ak&&o.c!==666
else n=r}else n=r
if(n){switch($.cI.c8().e){case 0:q=o.hV(a)
break
case 1:q=o.hT(a)
break
case 2:q=o.hU(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.eI){o.am(2,3)
n=$.tS()
o.bM(256,n)
o.fw()
s=o.ce
s===$&&A.j()
r=o.aO
r===$&&A.j()
if(1+s+10-r<9){o.am(2,3)
o.bM(256,n)
o.fw()}o.ce=7}else{o.fg(0,0,!1)
if(a===B.eJ){n=o.cy
n===$&&A.j()
s=o.CW
p=0
for(;p<n;++p){s===$&&A.j()
s.$flags&2&&A.l(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.du()}}if(a!==B.a9)return 0
return 1},
eL(){var s=this,r=s.p1
r===$&&A.j()
B.u.aE(r,0,572,0)
r=s.p2
r===$&&A.j()
B.u.aE(r,0,60,0)
r=s.p3
r===$&&A.j()
B.u.aE(r,0,38,0)
r=s.p1
r.$flags&2&&A.l(r)
r[512]=1
s.y2=s.cM=s.b5=s.bQ=0},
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
o=A.vy(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.vy(a,s,m[r],p))break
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
s=$.va()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.b5
p===$&&A.j()
q.b5=p+(3*(r+1)+5+5+4)
return r},
ix(a,b,c){var s,r,q,p,o=this
o.am(a-257,5)
s=b-1
o.am(s,5)
o.am(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.j()
p=$.va()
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
B.e.al(s,r,r+c,a,b)
q.x=q.x+c},
aU(a){var s,r=this.f
r===$&&A.j()
s=this.x
s===$&&A.j()
this.x=s+1
r.$flags&2&&A.l(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
bM(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.am(s&65535,b[r]&65535)},
am(a,b){var s,r=this,q=r.aO
q===$&&A.j()
s=r.aN
if(q>16-b){s===$&&A.j()
q=r.aN=(s|B.b.a5(a,q)&65535)>>>0
r.aU(q)
r.aU(A.bl(q,8))
r.aN=A.bl(a,16-r.aO)
r.aO=r.aO+(b-16)}else{s===$&&A.j()
r.aN=(s|B.b.a5(a,q)&65535)>>>0
r.aO=q+b}},
ca(a,b){var s,r,q,p,o,n=this,m=n.f
m===$&&A.j()
s=n.cL
s===$&&A.j()
r=n.y2
r===$&&A.j()
r=s+r*2
s=A.bl(a,8)
m.$flags&2&&A.l(m)
if(!(r<m.length))return A.a(m,r)
m[r]=s
s=n.f
r=n.cL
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
m[s]=r+1}else{m=n.cM
m===$&&A.j()
n.cM=m+1
m=n.p1
m===$&&A.j()
s=$.vc()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(m,s)
r=m[s]
m.$flags&2&&A.l(m)
m[s]=r+1
r=n.p2
r===$&&A.j()
s=A.wl(a-1)*2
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
r=$.tR()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.bl(p,3)
r=n.cM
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
r=k.cL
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
if(o===0)k.bM(n,a)
else{j=$.vc()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.bM(m+256+1,a)
j=$.vb()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.ys()
if(!(m<j.length))return A.a(j,m)
k.am(n-j[m],l)}--o
m=A.wl(o)
k.bM(m,b)
j=$.tR()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.yr()
if(!(m<j.length))return A.a(j,m)
k.am(o-j[m],l)}}}while(s<k.y2)}k.bM(256,a)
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
q+=s[p];++r}this.y=q>A.bl(o,2)?0:1},
fw(){var s=this,r=s.aO
r===$&&A.j()
if(r===16){r=s.aN
r===$&&A.j()
s.aU(r)
s.aU(A.bl(r,8))
s.aO=s.aN=0}else if(r>=8){r=s.aN
r===$&&A.j()
s.aU(r)
s.aN=A.bl(s.aN,8)
s.aO=s.aO-8}},
er(){var s=this,r=s.aO
r===$&&A.j()
if(r>8){r=s.aN
r===$&&A.j()
s.aU(r)
s.aU(A.bl(r,8))}else if(r>0){r=s.aN
r===$&&A.j()
s.aU(r)}s.aO=s.aN=0},
bs(a){var s,r,q,p,o,n=this,m=n.fr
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
r=n.b5
r===$&&A.j()
p=A.bl(r+3+7,3)
r=n.bQ
r===$&&A.j()
o=A.bl(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.fg(s,m,a)
else if(o===p){n.am(2+(a?1:0),3)
n.ez($.tS(),$.vd())}else{n.am(4+(a?1:0),3)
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
for(m=a===B.ak;;){r=n.k2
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
n.bs(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.j()
if(r-q>=o-262)n.bs(!1)}m=a===B.a9
n.bs(m)
return m?3:1},
fg(a,b,c){var s,r=this
r.am(c?1:0,3)
r.er()
r.ce=8
r.aU(b)
r.aU(A.bl(b,8))
s=(~b>>>0)+65536&65535
r.aU(s)
r.aU(A.bl(s,8))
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
B.e.al(r,0,s,r,s)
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
i=B.b.a5(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.j()
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(g.c>=g.d))},
hT(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a===B.ak,r=0;;){q=i.k2
q===$&&A.j()
if(q<262){i.dt()
q=i.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=i.cx
q===$&&A.j()
p=i.dy
p===$&&A.j()
p=B.b.a5(q,p)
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
o=$.cI.b
if(o===$.cI)A.q(A.jG(""))
if(p<=o.b&&q>=3){q=i.fx=p-1
do{p=i.id=i.id+1
o=i.cx
o===$&&A.j()
n=i.dy
n===$&&A.j()
n=B.b.a5(o,n)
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
m=B.b.a5(n,m);++q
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
i.id=i.id+1}if(k)i.bs(!1)}s=a===B.a9
i.bs(s)
return s?3:1},
hU(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
for(s=a===B.ak,r=0;;){q=h.k2
q===$&&A.j()
if(q<262){h.dt()
q=h.k2
if(q<262&&s)return 0
if(q===0)break}if(q>=3){q=h.cx
q===$&&A.j()
p=h.dy
p===$&&A.j()
p=B.b.a5(q,p)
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
if(r!==0){o=$.cI.b
if(o===$.cI)A.q(A.jG(""))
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
n=B.b.a5(o,n)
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
if(j)h.bs(!1)}else{q=h.go
q===$&&A.j()
if(q!==0){q=h.ax
q===$&&A.j()
p=h.id
p===$&&A.j();--p
if(!(p>=0&&p<q.length))return A.a(q,p)
if(h.ca(0,q[p]&255))h.bs(!1)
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
h.go=0}s=a===B.a9
h.bs(s)
return s?3:1},
eS(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.cI.c8().d,a0=b.id
a0===$&&A.j()
s=b.k3
s===$&&A.j()
r=b.Q
r===$&&A.j()
r-=262
q=a0>r?a0-r:0
p=$.cI.c8().c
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
if(b.k3>=$.cI.c8().a)a=a>>>2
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
p=q.gl(0)
if(p===0)return 0
o=q.h4()
n=o.length
if(p>n)p=n
B.e.aA(a,b,b+p,o)
m.e+=p
m.d=A.D0(o,m.d)
return p},
du(){var s,r=this,q=r.x
q===$&&A.j()
s=r.f
s===$&&A.j()
r.b.cl(s,q)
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
A.lG.prototype={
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
e=a4.b5
e===$&&A.j()
a4.b5=e+a*(m+b)
if(k){e=a4.bQ
e===$&&A.j()
if(!(d<r.length))return A.a(r,d)
a4.bQ=e+a*(r[d]+b)}}if(g===0)return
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
if(j!==m){e=a4.b5
e===$&&A.j()
if(!(n>=0&&n<i))return A.a(a3,n)
a4.b5=e+(m-j)*a3[n]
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
f=a1.b5
f===$&&A.j()
a1.b5=f-1
if(i){f=a1.bQ
f===$&&A.j();++h
if(!(h<r.length))return A.a(r,h)
a1.bQ=f-r[h]}}a.b=j
for(k=B.b.a3(h,2);k>=1;--k)a1.dK(a0,k)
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
A.zV(a0,j,a1.rx)}}
A.mu.prototype={}
A.jv.prototype={
iA(a){return},
hM(a,b){var s,r,q=this,p=q.r,o=q.c,n=a-(o.gl(o)-q.w)
if(p==null||a<1||n>p.length)return!1
s=p.length-n
r=b<n?b:n
q.c.ba(A.a2(p,s,s+r))
if(b>r)q.c.d3(a,b-r)
return!0},
gb3(){var s=this.a
if(s==null)return s
s.d===$&&A.j()
return s},
i8(){var s,r,q,p=this
p.y=p.x=0
if(p.gb3()==null)return
s=p.c
if(!(s instanceof A.cW)){p.d=s
p.c=A.jS(B.G,32768)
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
o.ba(A.a2(q,0,r))
p=A.jS(B.G,2097152)
p.ba(A.a2(q,r,null))
this.c=p},
ik(){var s,r,q,p=this,o=p.gb3()
if(o!=null){s=o.c
r=o.d
r===$&&A.j()
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.aV(3)
s=(q&1)===0
switch(B.b.E(q,1)){case 0:if(p.im()===-1)return!1
break
case 1:if(p.eE($.ye(),$.yd())===-1)return!1
break
case 2:if(p.il()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
aV(a){var s,r,q,p,o=this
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
o.x=(s|B.b.a5(q,r))>>>0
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
m.x=(r|B.b.a5(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.b.a5(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.b.bH(r,n)
m.y-=n
return o&65535},
im(){var s,r,q=this
q.y=q.x=0
s=q.aV(16)
if(s!==(q.aV(16)^65535)>>>0)return-1
if(s>q.gb3().gl(0))return-1
r=q.gb3().e9(s)
q.c.ed(r)
return 0},
il(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aV(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.aV(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.aV(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.aV(3)
if(o===-1)return-1
n=B.bb[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.fc(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.bQ(B.e.gK(l),0,f)
j=J.bQ(B.e.gK(l),f,s)
if(g.i9(n,m,l)===-1)return-1
i=g.fb(k)
n=i==null
h=n?null:g.fb(j)
if(n||h==null)return-1
return g.eE(i,h)},
fc(a,b){var s,r
t.L.a(a)
try{s=A.u4(a,b)
return s}catch(r){if(A.az(r) instanceof A.cf)throw r
else throw r}},
fb(a){return this.fc(a,!1)},
eE(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(;;){s=i.dM(a)
if(s<0||s>285)return-1
if(s===256)break
if(s<256){i.c.F(s&255)
continue}r=s-257
if(!(r>=0&&r<31))return A.a(B.bd,r)
q=i.aV(B.bd[r])
if(q<0)return-1
if(!(r<29))return A.a(B.bc,r)
p=B.bc[r]+q
o=i.dM(b)
if(o<0||o>29)return-1
if(!(o>=0&&o<30))return A.a(B.au,o)
n=i.aV(B.au[o])
if(n<0)return-1
m=B.cK[o]+n
if(m>=1){l=i.c
l=m>l.gl(l)-i.w}else l=!0
if(l){if(!i.hM(m,p))return-1
continue}i.c.d3(m,p)}while(l=i.y,l>=8){i.y=l-8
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
o=k.aV(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.l(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.aV(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.l(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.aV(7)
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
A.kV.prototype={
iZ(a,b){var s,r=null
t.L.a(a)
s=A.jS(B.G,b>=0&&b<32768?b:r)
this.j0(A.jw(a,B.G,r,r),s,b,!1,r,!1)
return s.bW()},
j0(a,b,c,d,e,f){return A.CR(b,c,new A.kX(this,a,!1,!1,e))}}
A.kX.prototype={
$1(a){var s=this
return A.DP(null).j_(s.b,a,s.d,s.e,s.c)},
$S:92}
A.i3.prototype={
cs(a){var s=this.c
if((this.d+=a)>s){this.e=!0
throw A.f(A.u0("The decoded data is larger than the "+s+" bytes allowed"))}},
gl(a){return this.b.b},
F(a){this.cs(1)
this.b.F(a)},
cl(a,b){t.L.a(a)
this.cs(a.length)
this.b.cl(a,b)},
ba(a){return this.cl(a,null)},
ed(a){this.cs(a.gl(0))
this.b.ed(a)},
d3(a,b){this.cs(b)
this.b.d3(a,b)},
d8(a,b){return this.b.d8(a,b)}}
A.dX.prototype={}
A.hs.prototype={}
A.eH.prototype={}
A.eJ.prototype={
b_(){return"ByteOrder."+this.b}}
A.lk.prototype={}
A.hS.prototype={
gl(a){var s=this.b
return s==null?0:s.length-this.c},
h(a,b){var s=this.b,r=this.c+b
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
hi(a,b){var s,r=this,q=r.b
if(q==null)return A.jw(A.b([],t.t),B.G,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.j()
a=s-b}return A.jw(q,r.a,a,b)},
cY(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
h4(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gl(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.f(A.aq(q,0,r,"position",null))
return J.bQ(B.e.gK(n),o.b.byteOffset+o.c,s)}}
A.hT.prototype={
ea(){var s=this,r=s.cY(),q=s.cY(),p=s.cY(),o=s.cY()
if(s.a===B.U)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
e9(a){var s=this,r=s.hi(a,s.c)
s.c=s.c+r.gl(0)
return r},
sdU(a){this.a=t.aO.a(a)}}
A.cW.prototype={
bW(){return J.bQ(B.e.gK(this.c),this.c.byteOffset,this.b)},
F(a){var s,r,q=this
if(q.b===q.c.length)q.hZ()
s=q.c
r=q.b++
s.$flags&2&&A.l(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
cl(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.cv(r-p)
B.e.aA(q,s,r,a)
o.b+=b},
ba(a){return this.cl(a,null)},
ed(a){var s,r,q,p,o=this,n=a.gl(0)
while(s=o.b,r=s+n,q=o.c,p=q.length,r>p)o.cv(r-p)
p=a.b
if(p!=null)B.e.al(q,s,r,p,a.c)
o.b+=n
return},
d3(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.cv(r-p)
o=s-a
if(a>=b)B.e.al(q,s,r,q,o)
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
return J.bQ(B.e.gK(s.c),s.c.byteOffset+a,b-a)},
cv(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.e.aA(s,0,this.b,r)
this.c=s},
hZ(){return this.cv(null)},
gl(a){return this.b}}
A.dm.prototype={
bb(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.U){s.F(q)
s.F(p)
s.F(o)
s.F(r)}else{s.F(r)
s.F(o)
s.F(p)
s.F(q)}},
bW(){return this.d8(0,this.gl(this))},
sdU(a){this.a=t.aO.a(a)}}
A.bq.prototype={
U(a,b){var s,r,q,p,o,n,m
if(b==null)return!1
if(b instanceof A.bq){s=this.a
r=b.a
q=s.length
p=r.length
if(q!==p)return!1
for(o=0,n=0;n<q;++n){m=s[n]
if(!(n<p))return A.a(r,n)
o|=m^r[n]}return o===0}return!1},
gI(a){return A.K(this.a)},
C(a){return A.B7(this.a)}}
A.eZ.prototype={$ic7:1}
A.df.prototype={
ae(a){var s,r,q,p
t.L.a(a)
s=new A.eZ()
r=this.c1(s)
if(r.w)A.q(A.M("Hash.add() called after close()."))
q=r.r
p=a.length
r.r=q+p
r.em(a,0,p)
r.bv()
p=s.a
p.toString
return p}}
A.hH.prototype={
em(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
s=n.e
r=n.d
q=r.length
for(p=b;;s=0){o=s+c-p
if(o<q){B.e.al(r,s,o,a,p)
n.e=o
return}B.e.al(r,s,q,a,p)
p+=q-s
n.dL()}},
dL(){var s,r=this,q=r.f,p=r.c,o=B.am===r.b,n=q.$flags|0,m=q.length,l=0
do{s=p.getUint32(l*4,o)
n&2&&A.l(q)
if(!(l<m))return A.a(q,l)
q[l]=s;++l}while(l<m)
r.h6(q)},
bv(){var s,r,q,p,o,n,m,l,k,j=this
if(j.w)return
j.w=!0
if(j.r>1125899906842623)A.q(A.aK("Hashing is unsupported for messages with more than 2^53 bits."))
s=j.d
r=j.e
q=j.e=r+1
s.$flags&2&&A.l(s)
p=s.length
if(!(r>=0&&r<p))return A.a(s,r)
s[r]=128
if(q>p-j.x){B.e.aE(s,q,p,0)
j.dL()
r=j.e=0}else r=q
o=j.r*8
n=p-8
B.e.aE(s,r,n,0)
m=B.b.a3(o,4294967296)
l=o>>>0
s=j.b
r=j.c
q=B.am===s
p=n+4
k=r.$flags|0
if(s===B.V){k&2&&A.l(r,11)
r.setUint32(n,m,q)
r.setUint32(p,l,q)}else{k&2&&A.l(r,11)
r.setUint32(n,l,q)
r.setUint32(p,m,q)}j.dL()
j.e=0
s=j.a
r=j.hx()
if(s.a!=null)A.q(A.M("add may only be called once."))
s.a=new A.bq(r)},
hx(){var s,r,q,p,o,n,m
if(this.b===$.yc())return J.bP(B.w.gK(this.gdY()))
s=this.gdY()
r=s.byteLength
q=new Uint8Array(r)
p=J.j3(B.e.gK(q))
for(r=s.length,o=p.$flags|0,n=0;n<r;++n){m=s[n]
o&2&&A.l(p,11)
p.setUint32(n*4,m,!1)}return q}}
A.iA.prototype={
c1(a){var s,r,q,p
t.bL.a(a)
s=new Uint32Array(A.Q(A.b([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t)))
r=new Uint32Array(64)
q=new Uint8Array(64)
p=new Uint32Array(16)
return new A.iB(s,r,a,B.V,J.j3(B.e.gK(q)),q,p,8)}}
A.iC.prototype={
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
A.iB.prototype={
gdY(){return this.y}}
A.iD.prototype={
c1(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.Q(A.b([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.ih(s,r,q,a,B.V,J.j3(B.e.gK(p)),p,o,16)}}
A.iE.prototype={
c1(a){var s,r,q,p,o
t.bL.a(a)
s=new Uint32Array(A.Q(A.b([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t)))
r=new Uint32Array(160)
q=new Uint32Array(38)
p=new Uint8Array(128)
o=new Uint32Array(32)
return new A.ii(s,r,q,a,B.V,J.j3(B.e.gK(p)),p,o,16)}}
A.iF.prototype={
gdY(){return J.tU(B.w.gK(this.y),0,this.gfG())},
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
i=$.yy()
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
A.ih.prototype={
gfG(){return 12}}
A.ii.prototype={
gfG(){return 16}}
A.ag.prototype={
k(){var s=this.b
return++this.a<s.gl(s)},
gn(){return this.b.h(0,this.a)},
$iH:1}
A.c2.prototype={
b_(){return"ChannelOrder."+this.b}}
A.eM.prototype={
ac(){return new A.eM(new Uint16Array(A.Q(this.a)))},
gR(){return B.R},
gl(a){return this.a.length},
gP(){return 1},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.aI
r=r!=null?r:A.aZ()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.cK(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s,r=this.a
if(!B.u.gL(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.aI
s=s!=null?s:A.aZ()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gT(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aI
r=r!=null?r:A.aZ()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.aI
r=r!=null?r:A.aZ()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gS(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.aI
r=r!=null?r:A.aZ()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.aI
r=r!=null?r:A.aZ()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.aI
r=r!=null?r:A.aZ()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.aI
r=r!=null?r:A.aZ()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga8(){return this.gG()/1},
gab(){return this.a.length===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eN.prototype={
ac(){return new A.eN(new Float32Array(A.Q(this.a)))},
gR(){return B.O},
gl(a){return this.a.length},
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
gM(){var s=this.a
if(!B.C.gL(s)){if(0>=s.length)return A.a(s,0)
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
ga8(){return this.gG()/1},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.C.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.at(this)
return s},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eO.prototype={
ac(){return new A.eO(new Float64Array(A.Q(this.a)))},
gR(){return B.P},
gl(a){return this.a.length},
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
gM(){var s=this.a
if(!B.ag.gL(s)){if(0>=s.length)return A.a(s,0)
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
ga8(){return this.gG()/1},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.ag.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.at(this)
return s},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eP.prototype={
ac(){return new A.eP(new Int16Array(A.Q(this.a)))},
gR(){return B.a1},
gl(a){return this.a.length},
gP(){return 32767},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.aD.gL(s)){if(0>=s.length)return A.a(s,0)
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
ga8(){return this.gG()/32767},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.aD.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.at(this)
return s},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eQ.prototype={
ac(){return new A.eQ(new Int32Array(A.Q(this.a)))},
gR(){return B.a2},
gl(a){return this.a.length},
gP(){return 2147483647},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.a8.gL(s)){if(0>=s.length)return A.a(s,0)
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
ga8(){return this.gG()/2147483647},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.a8.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.at(this)
return s},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eR.prototype={
ac(){return new A.eR(new Int8Array(A.Q(this.a)))},
gR(){return B.a0},
gl(a){return this.a.length},
gP(){return 127},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.aE.gL(s)){if(0>=s.length)return A.a(s,0)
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
ga8(){return this.gG()/127},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.aE.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.at(this)
return s},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eS.prototype={
ac(){var s=this.b
s===$&&A.j()
return new A.eS(this.a,s)},
gR(){return B.M},
gP(){return 1},
gX(){return null},
bD(a){var s
if(a<this.a){s=this.b
s===$&&A.j()
s=B.b.bf(s,7-a)&1}else s=0
return s},
hC(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.j()
this.b=b!==0?(s|B.b.a5(1,a))>>>0:(s&~(B.b.a5(1,a)&255))>>>0},
h(a,b){return this.bD(b)},
m(a,b,c){return this.hC(b,c)},
gM(){return this.bD(0)},
gT(){return this.bD(this.a===2?0:1)},
gS(){return this.bD(this.a===2?0:2)},
gG(){return this.bD(this.a===2?1:3)},
ga8(){return this.bD(this.a===2?1:3)/1},
gab(){return this.a===2?this.bD(0):A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1,
gl(a){return this.a}}
A.eT.prototype={
ac(){return new A.eT(new Uint16Array(A.Q(this.a)))},
gR(){return B.Z},
gl(a){return this.a.length},
gP(){return 65535},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.u.gL(s)){if(0>=s.length)return A.a(s,0)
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
ga8(){return this.gG()/65535},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.u.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.at(this)
return s},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eU.prototype={
ac(){var s=this.b
s===$&&A.j()
return new A.eU(this.a,s)},
gR(){return B.N},
gP(){return 3},
gX(){return null},
bE(a){var s
if(a<this.a){s=this.b
s===$&&A.j()
s=B.b.bf(s,6-(a<<1>>>0))&3}else s=0
return s},
hD(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.b2,a)
s=B.b2[a]
r=B.c.B(b)
q=this.b
q===$&&A.j()
this.b=(q&s|B.b.a5(r&3,6-(a<<1>>>0)))>>>0},
h(a,b){return this.bE(b)},
m(a,b,c){return this.hD(b,c)},
gM(){return this.bE(0)},
gT(){return this.bE(this.a===2?0:1)},
gS(){return this.bE(this.a===2?0:2)},
gG(){return this.bE(this.a===2?1:3)},
ga8(){return this.bE(this.a===2?1:3)/3},
gab(){return this.a===2?this.bE(0):A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1,
gl(a){return this.a}}
A.eV.prototype={
ac(){return new A.eV(new Uint32Array(A.Q(this.a)))},
gR(){return B.a_},
gl(a){return this.a.length},
gP(){return 4294967295},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
if(!B.w.gL(s)){if(0>=s.length)return A.a(s,0)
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
ga8(){return this.gG()/4294967295},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.w.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.at(this)
return s},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eW.prototype={
ac(){return new A.eW(this.a,new Uint8Array(A.Q(this.b)))},
gR(){return B.Q},
gP(){return 15},
gX(){return null},
bF(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.b.bf(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.b.bf(s[1],4-((a&1)<<2))&15}}return s},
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
m(a,b,c){return this.iy(b,c)},
gM(){return this.bF(0)},
gT(){return this.bF(this.a===2?0:1)},
gS(){return this.bF(this.a===2?0:2)},
gG(){return this.bF(this.a===2?1:3)},
ga8(){return this.bF(this.a===2?1:3)/15},
gab(){return this.a===2?this.bF(0):A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1,
gl(a){return this.a}}
A.eX.prototype={
ac(){return new A.eX(new Uint8Array(A.Q(this.a)))},
gR(){return B.t},
gl(a){return this.a.length},
gP(){return 255},
gX(){return null},
h(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.c.B(c)
r.$flags&2&&A.l(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gM(){var s=this.a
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
gG(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
ga8(){return this.gG()/255},
gab(){var s=this.a,r=s.length
if(r===2)if(!B.e.gL(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.at(this)
return s},
gq(a){return new A.ag(this)},
U(a,b){var s,r
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===this.a.length){s=b.gI(b)
r=A.t(this,A.h(this).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.eY.prototype={
ac(){return new A.eY(this.a)},
gR(){return B.t},
gl(a){return 4},
gP(){return 255},
gX(){return null},
h(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.b.bH((this.a&B.b.bG(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gM(){return this.h(0,0)},
gT(){return this.h(0,1)},
gS(){return this.h(0,2)},
gG(){return this.h(0,3)},
ga8(){return this.gG()/255},
gab(){return A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.k.b(b))if(b.gl(b)===q.gl(q)){s=b.gI(b)
r=A.t(q,A.h(q).i("e.E"))
s=s===A.K(r)}return s},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
$iR:1}
A.hA.prototype={
gG(){return 255},
ga8(){return 1},
gl(a){return 3}}
A.b_.prototype={
b_(){return"Format."+this.b}}
A.hE.prototype={
co(a){var s=$.yD()
if(!s.v(a))return"<unknown>"
return s.h(0,a).a},
C(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=t.S,p=t.lD,o=t.N,n=t.r,m="";r.k();){l=r.d
m+=l+"\n"
k=s.h(0,l)
for(l=k.a,l=new A.a1(l,l.r,l.e,A.h(l).i("a1<1>"));l.k();){j=l.d
i=k.h(0,j)
m=i==null?m+("\t"+e.co(j)+"\n"):m+("\t"+e.co(j)+": "+i.C(0)+"\n")}for(l=k.b.a,j=new A.a1(l,l.r,l.e,A.h(l).i("a1<1>"));j.k();){h=j.d
m+=h+"\n"
if(!l.v(h))l.m(0,h,new A.cL(A.x(q,p),new A.ch(A.x(o,n))))
g=l.h(0,h)
for(h=g.a,h=new A.a1(h,h.r,h.e,A.h(h).i("a1<1>"));h.k();){f=h.d
i=g.h(0,f)
m=i==null?m+("\t"+e.co(f)+"\n"):m+("\t"+e.co(f)+": "+i.C(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
aS(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.aw(19789)
a8.aw(42)
a8.bb(8)
s=a6.a
if(s.h(0,"ifd0")==null)s.m(0,"ifd0",new A.cL(A.x(t.S,t.lD),new A.ch(A.x(t.N,t.r))))
r=s.h(0,"ifd1")
q=a6.b
p=q!=null&&!B.e.gL(q)&&r!=null
if(p){r.m(0,513,A.vA(0))
r.m(0,514,A.vA(q.length))}else if(r!=null){o=r.a
o.ai(0,513)
o.ai(0,514)}n=A.b(["ifd0"],t.s)
for(o=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>"));o.k();){m=o.d
if(m!=="ifd0")B.a.p(n,m)}o=t.N
m=t.S
l=A.x(o,m)
for(k=n.length,j=t.lD,i=t.r,h=8,g=0;g<n.length;n.length===k||(0,A.u)(n),++g){f=n[g]
e=s.h(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.v("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.cM(c))}else e.a.ai(0,34665)
if(d.v("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.cM(c))}else e.a.ai(0,40965)
if(d.v("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.cM(c))}else e.a.ai(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aA(e,e.r,e.e,A.h(e).i("aA<2>"));e.k();){c=e.d
b=c.gbo().a
if(!(b<14))return A.a(B.F,b)
a=B.F[b]*c.gl(c)
if(a>4)h+=a}for(e=new A.a1(d,d.r,d.e,A.h(d).i("a1<1>")),c=f+".";e.k();){b=e.d
if(!d.v(b))d.m(0,b,new A.cL(A.x(m,j),new A.ch(A.x(o,i))))
a0=d.h(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aA(a0,a0.r,a0.e,A.h(a0).i("aA<2>"));b.k();){a0=b.d
a2=a0.gbo().a
if(!(a2<14))return A.a(B.F,a2)
a=B.F[a2]*a0.gl(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.h(0,513).bY(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.h(0,f)
e=a5.b.a
if(e.v("exif")){d=a5.h(0,34665)
d.toString
c=l.h(0,f+".exif")
c.toString
d.bY(c)}if(e.v("interop")){d=a5.h(0,40965)
d.toString
c=l.h(0,f+".interop")
c.toString
d.bY(c)}if(e.v("gps")){d=a5.h(0,34853)
d.toString
c=l.h(0,f+".gps")
c.toString
d.bY(c)}d=l.h(0,f)
d.toString
a6.fi(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.bb(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.h(0,n[d])
d.toString
a8.bb(d)}a6.fj(a8,a5)
for(d=new A.a1(e,e.r,e.e,A.h(e).i("a1<1>")),c=f+".";d.k();){b=d.d
if(!e.v(b))e.m(0,b,new A.cL(A.x(m,j),new A.ch(A.x(o,i))))
a0=e.h(0,b)
a0.toString
b=l.h(0,c+b)
b.toString
a6.fi(a8,a0,b+2+12*a0.a.a+4)
a8.bb(0)
a6.fj(a8,a0)}}if(p)a8.ba(q)
a8.b=a7},
fi(a,b,c){var s,r,q,p,o,n,m=b.a
a.aw(m.a)
for(m=new A.a1(m,m.r,m.e,A.h(m).i("a1<1>"));m.k();){s=m.d
r=b.h(0,s)
r.toString
q=s===273
p=q&&r.gbo()===B.S?B.n:r.gbo()
o=q&&r.gbo()===B.S?1:r.gl(r)
a.aw(s)
a.aw(p.a)
a.bb(o)
s=r.gbo().a
if(!(s<14))return A.a(B.F,s)
n=B.F[s]*r.gl(r)
if(n<=4){r.aS(a)
while(n<4){a.F(0);++n}}else{a.bb(c)
c+=n}}return c},
fj(a,b){var s,r,q
for(s=b.a,s=new A.aA(s,s.r,s.e,A.h(s).i("aA<2>"));s.k();){r=s.d
q=r.gbo().a
if(!(q<14))return A.a(B.F,q)
if(B.F[q]*r.gl(r)>4)r.aS(a)}}}
A.hF.prototype={}
A.ch.prototype={
gL(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aA(r,r.r,r.e,A.h(r).i("aA<2>"));r.k();){s=r.d
if(!(s.a.a===0&&s.b.gL(0)))return!1}return!0},
h(a,b){var s
A.am(b)
s=this.a
if(!s.v(b))s.m(0,b,new A.cL(A.x(t.S,t.lD),new A.ch(A.x(t.N,t.r))))
s=s.h(0,b)
s.toString
return s}}
A.cL.prototype={
h(a,b){var s=this.a.h(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.cN.prototype={
b_(){return"IfdValueType."+this.b}}
A.e4.prototype={
C(a){return""},
U(a,b){var s=this
if(b==null)return!1
return b instanceof A.e4&&s.gbo()===b.gbo()&&s.gl(s)===b.gl(b)&&s.gI(s)===b.gI(b)},
gI(a){return 0},
bY(a){}}
A.cM.prototype={
gbo(){return B.n},
gl(a){return this.a.length},
U(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cM){s=this.a
r=b.a
s=s.length===r.length&&A.K(s)===A.K(r)}else s=!1
return s},
gI(a){return A.K(this.a)},
bY(a){var s=this.a
s.$flags&2&&A.l(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
aS(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.bb(r[s])},
C(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.O(s)
return s}}
A.jm.prototype={}
A.hY.prototype={
b_(){return"JpegChroma."+this.b}}
A.jE.prototype={
hf(a){a=B.b.B(B.b.a_(a,1,100))
if(this.Q===a)return
this.ib(a<50?B.c.bA(5000/a):B.b.bA(200-a*2))
this.Q=a},
j6(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gd2()<1||b3.gcS()<1||b3.a==null)A.q(A.vB("Cannot encode an empty image"))
s=A.vM(!0)
b2.bu(s,216)
b2.bu(s,224)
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
b2.iM(s,r==null?b3.e=new A.hE(A.x(t.N,t.r)):r)
b2.iL(s)
r=b3.gd2()
q=b3.gcS()
b2.bu(s,192)
s.aw(17)
s.F(8)
s.aw(q)
s.aw(r)
s.F(3)
s.F(1)
r=b4===B.as
s.F(r?17:34)
s.F(0)
s.F(2)
s.F(17)
s.F(1)
s.F(3)
s.F(17)
s.F(1)
b2.iK(s)
b2.bu(s,218)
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
p=b3.gd2()
o=b3.gcS()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.c2(b3,g,h,p,o,n,m,l,B.W)
f=b2.e
f===$&&A.j()
e=b2.r
e===$&&A.j()
k=b2.be(s,n,r,k,f,e)
e=b2.f
e===$&&A.j()
f=b2.w
f===$&&A.j()
j=b2.be(s,m,q,j,e,f)
i=b2.be(s,l,q,i,b2.f,b2.w)}}else{r=t.pk
n=J.jB(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.jB(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.jB(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.c2(b3,g,h,p,o,e,a,a0,B.W)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.c2(b3,a1,h,p,o,a2,a3,a4,B.W)
a5=n[2]
a6=m[2]
a7=l[2]
b2.c2(b3,g,f,p,o,a5,a6,a7,B.W)
a8=n[3]
a9=m[3]
b0=l[3]
b2.c2(b3,a1,f,p,o,a8,a9,b0,B.W)
b2.eF(c,a,a3,a6,a9)
b2.eF(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.j()
a7=b2.r
a7===$&&A.j()
k=b2.be(s,a8,r,b2.be(s,a5,r,b2.be(s,a2,r,b2.be(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.j()
b0=b2.w
b0===$&&A.j()
j=b2.be(s,c,q,j,a7,b0)
i=b2.be(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.bi(s,B.b.a5(1,b1)-1,b1)
b2.bu(s,217)
return J.bQ(B.e.gK(s.c),0,s.a)},
c2(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gR()===B.t){s=a.a
s=(s==null?c:s.gX())==null&&a.ge7()>=3}else s=!1
if(s){s=a.a
this.hy(J.bP(s.gK(s)),a.a.gaQ(),a.ge7(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.aT(m,n,q)
if(q==null)q=new A.ed()
l=q.gX()
l=l==null?c:l.gR()
k=(l==null?q.gR():l)!==B.t?q.aL(B.t):q
j=B.c.B(k.gM())
i=k.gl(k)<3?j:B.c.B(k.gT())
h=k.gl(k)<3?j:B.c.B(k.gS())
if(k.gl(k)===2||k.gl(k)>3){g=k.gl(k)===2?k.h(0,1)/k.gP():k.ga8()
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
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.b.af(r,8)<4?b:c
else q=B.b.af(r,8)<4?d:e
p=(B.b.a3(B.b.af(r,32),8)<<4>>>0)+(B.b.af(r,4)<<1>>>0)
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
bu(a,b){a.F(255)
a.F(b&255)},
ib(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.c.bA((B.cD[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a3[q]
r&2&&A.l(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.c.bA((B.cu[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a3[n]
o&2&&A.l(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a3,i)
f=B.a3[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.b3[h]
c=B.b3[g]
l&2&&A.l(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.l(k)
k[i]=1/(f*d*c*8);++i}},
cu(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.lF(l,s)},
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
s=A.vM(!1)
b.aS(s)
r=J.bQ(B.e.gK(s.c),0,s.a)
this.bu(a,225)
a.aw(r.length+8)
a.bb(1165519206)
a.aw(0)
a.ba(r)},
iL(a){var s,r,q
this.bu(a,219)
a.aw(132)
a.F(0)
for(s=this.a,r=0;r<64;++r)a.F(s[r])
a.F(1)
for(s=this.b,q=0;q<64;++q)a.F(s[q])},
iK(a){var s,r,q,p,o,n,m,l
this.bu(a,196)
a.aw(418)
a.F(0)
for(s=0;s<16;){++s
a.F(B.be[s])}for(r=0;r<=11;++r)a.F(B.af[r])
a.F(16)
for(q=0;q<16;){++q
a.F(B.b0[q])}for(p=0;p<=161;++p)a.F(B.b4[p])
a.F(1)
for(o=0;o<16;){++o
a.F(B.b8[o])}for(n=0;n<=11;++n)a.F(B.af[n])
a.F(17)
for(m=0;m<16;){++m
a.F(B.b5[m])}for(l=0;l<=161;++l)a.F(B.b9[l])},
be(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.i_(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a3[r]
p=d[r]
s&2&&A.l(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.bi(a,a2.a[0],a2.b[0])
else{n=B.b.gfA(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.bi(a,q[n],a2.b[n])
e.bi(a,A.ze(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.bi(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.b.E(j,4)
for(h=1;h<=i;++h)e.bi(a,q[240],p[240])
j&=15}g=c[k]
n=B.b.gfA(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.bi(a,q[f],p[f])
e.bi(a,g>0?g:g+B.b.a5(1,n)-1,n)
l=k+1}if(m!==63)e.bi(a,q[0],p[0])
return s},
bi(a,b,c){var s,r,q=this
q.as=(B.b.a5(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.b.bf(q.as,s)&255
a.F(r)
if(r===255)a.F(0)}q.as=(q.as&B.b.a5(1,s)-1)>>>0}}
A.lF.prototype={
gl(a){return this.b}}
A.jr.prototype={
b_(){return"FrameType."+this.b}}
A.f5.prototype={
hm(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.a.p(d===$?e.x=A.b([],t.f0):d,e)
if(a8>4)throw A.f(A.vB("An Image can only have 1-4 channels."))
if(a8===3)a9=B.ao
else if(a8===4)a9=B.an
else{s=a8===1?B.aR:B.aQ
a9=s}if(a8===1)a9=B.aR
else if(a8===2)a9=B.aQ
else if(a8===3){if(a9!==B.ao&&a9!==B.aP)a9=B.ao}else if(a8===4)if(a9!==B.aM&&a9!==B.an&&a9!==B.aN&&a9!==B.aO)a9=B.an
if(b4<0||a5<0)A.q(A.b8("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.hP(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.bP(s.gK(s))
q=J.bQ(b,c,null)
if(a1===B.M)b2=B.c.aW(b4*a8/8)
else if(a1===B.N){s=B.c.aW(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.Q)s=B.c.aW(s/2)
else{p=B.cV.h(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.gaQ()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.e.aA(r,m,m+n,A.a2(q,l,l+n))
if(a8===3&&a9===B.aP)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gM()
j.sM(j.gS())
j.sS(i)}else{s=a8===4
if(s&&a9===B.aN)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gM()
h=j.gT()
g=j.gS()
j.sM(j.gG())
j.sT(g)
j.sS(h)
j.sG(i)}else if(s&&a9===B.aO)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gM()
h=j.gT()
g=j.gS()
j.sM(j.gG())
j.sT(i)
j.sS(h)
j.sG(g)}else if(s&&a9===B.aM)for(s=e.a,s=s.gq(s);s.k();){j=s.gn()
i=j.gM()
h=j.gT()
g=j.gS()
f=j.gG()
j.sM(g)
j.sT(h)
j.sS(i)
j.sG(f)}}},
hP(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.c.aW(a*d/8)
r=new A.f6(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aW(a/8)
r=new A.f6(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.c.aW(a*(d<<1>>>0)/8)
r=new A.f8(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aW(a/4)
r=new A.f8(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.c.aW(a*1.5):B.c.aW(a/2)
r=new A.f9(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.c.aW(a/2)
r=new A.f9(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.fa(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.fa(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.f7(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.f7(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.hP(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.hO(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.hM(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.hN(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.hJ(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.hK(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.hL(new Float64Array(a*b*4*d),a,b,d)
break}},
C(a){var s=this
return"Image("+s.gd2()+", "+s.gcS()+", "+s.gR().b+", "+s.ge7()+")"},
gd2(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gcS(){var s=this.a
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
A.b1.prototype={
gX(){return null}}
A.hJ.prototype={
gR(){return B.R},
gK(a){return B.u.gK(this.d)},
gaQ(){return this.a*this.c*2},
gq(a){return A.vN(this)},
gl(a){return this.d.byteLength},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.dq)||c.d!==this)c=A.vN(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.hK.prototype={
gR(){return B.O},
gK(a){return B.C.gK(this.d)},
gq(a){return A.vO(this)},
gl(a){return this.d.byteLength},
gaQ(){return this.a*this.c*4},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.dr)||c.d!==this)c=A.vO(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.hL.prototype={
gR(){return B.P},
gK(a){return B.ag.gK(this.d)},
gl(a){return this.d.byteLength},
gq(a){return A.vP(this)},
gaQ(){return this.a*this.c*8},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.ds)||c.d!==this)c=A.vP(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.hM.prototype={
gR(){return B.a1},
gK(a){return B.aD.gK(this.d)},
gq(a){return A.vQ(this)},
gl(a){return this.d.byteLength},
gaQ(){return this.a*this.c*2},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.dt)||c.d!==this)c=A.vQ(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.hN.prototype={
gR(){return B.a2},
gK(a){return B.a8.gK(this.d)},
gaQ(){return this.a*this.c*4},
gq(a){return A.vR(this)},
gl(a){return this.d.byteLength},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.du)||c.d!==this)c=A.vR(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.hO.prototype={
gR(){return B.a0},
gK(a){return B.aE.gK(this.d)},
gaQ(){return this.a*this.c},
gq(a){return A.vS(this)},
gl(a){return this.d.byteLength},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.dv)||c.d!==this)c=A.vS(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.f6.prototype={
jZ(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dU()
this.d=s},
gR(){return B.M},
gl(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?1:s},
gK(a){var s=this.d
s===$&&A.j()
return B.e.gK(s)},
gq(a){return A.vT(this)},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.dw)||c.f!==this)c=A.vT(this)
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
gaQ(){return this.e},
gX(){return this.f}}
A.f7.prototype={
gR(){return B.Z},
gK(a){return B.u.gK(this.d)},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?65535:s},
gaQ(){return this.a*this.c*2},
gq(a){return A.vU(this)},
gl(a){return this.d.byteLength},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.dx)||c.d!==this)c=A.vU(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.f8.prototype={
k_(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dU()
this.d=s},
gR(){return B.N},
gK(a){var s=this.d
s===$&&A.j()
return B.e.gK(s)},
gq(a){return A.vV(this)},
gl(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?3:s},
aT(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dy)||c.f!==this)c=A.vV(this)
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
gaQ(){return this.e},
gX(){return this.f}}
A.hP.prototype={
gR(){return B.a_},
gK(a){return B.w.gK(this.d)},
gaQ(){return this.a*this.c*4},
gq(a){return A.vW(this)},
gl(a){return this.d.byteLength},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.dz)||c.d!==this)c=A.vW(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.f9.prototype={
k0(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.dU()
this.d=s},
gR(){return B.Q},
gK(a){var s=this.d
s===$&&A.j()
return B.e.gK(s)},
gq(a){return A.vX(this)},
gl(a){var s=this.d
s===$&&A.j()
return s.byteLength},
gP(){var s=this.f
s=s==null?null:s.gP()
return s==null?15:s},
aT(a,b,c){var s,r,q
if(c==null||!(c instanceof A.dA)||c.e!==this)c=A.vX(this)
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
gaQ(){return this.e},
gX(){return this.f}}
A.fa.prototype={
gR(){return B.t},
gK(a){return B.e.gK(this.d)},
gaQ(){return this.a*this.c},
gq(a){return A.vY(this)},
gl(a){return this.d.byteLength},
gP(){var s=this.e
s=s==null?null:s.gP()
return s==null?255:s},
aT(a,b,c){var s,r
if(c==null||!(c instanceof A.dB)||c.d!==this)c=A.vY(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
C(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gX(){return this.e}}
A.dq.prototype={
ac(){var s=this
return new A.dq(s.a,s.b,s.c,s.d)},
gR(){return B.R},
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
r=$.aI
r=r!=null?r:A.aZ()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.cK(c)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gM(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.aI
r=r!=null?r:A.aZ()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sM(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.cK(a)
q.$flags&2&&A.l(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gT(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aZ()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aZ()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sT(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cK(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.cK(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gS(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aZ()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aZ()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sS(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.cK(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.cK(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gG(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aZ()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.aI
s=s!=null?s:A.aZ()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.cK(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.cK(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gG()/1},
gab(){return this.d.c===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dq){s=A.t(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.w(b)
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
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.dr.prototype={
ac(){var s=this
return new A.dr(s.a,s.b,s.c,s.d)},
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
ga8(){return this.gG()/1},
gab(){return this.d.c===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dr){s=A.t(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.w(b)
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
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.ds.prototype={
ac(){var s=this
return new A.ds(s.a,s.b,s.c,s.d)},
gl(a){return this.d.c},
gX(){return null},
gP(){return 1},
gR(){return B.P},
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
ga8(){return this.gG()/1},
gab(){return this.d.c===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.ds){s=A.t(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.w(b)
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
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.dt.prototype={
ac(){var s=this
return new A.dt(s.a,s.b,s.c,s.d)},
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
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gG()/32767},
gab(){return this.d.c===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dt){s=A.t(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.w(b)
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
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.du.prototype={
ac(){var s=this
return new A.du(s.a,s.b,s.c,s.d)},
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
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gG()/2147483647},
gab(){return this.d.c===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.du){s=A.t(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.w(b)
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
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.dv.prototype={
ac(){var s=this
return new A.dv(s.a,s.b,s.c,s.d)},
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
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gG()/127},
gab(){return this.d.c===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dv){s=A.t(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.w(b)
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
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.dw.prototype={
ac(){var s=this
return new A.dw(s.a,s.b,s.c,s.d,s.e,s.f)},
gl(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gP(){var s=this.f.f
s=s==null?null:s.gP()
return s==null?1:s},
gR(){return B.M},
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
return B.b.bf(s[q],p)&1},
aI(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dH(a):0
else s=r.cm(this.dH(0),a)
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
if(!(r>=0&&r<8))return A.a(B.b7,r)
o=B.b7[r]
n=B.b.a5(p,r)
m.$flags&2&&A.l(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aI(b)},
m(a,b,c){return this.c5(b,c)},
gM(){return this.aI(0)},
sM(a){this.c5(0,a)},
gT(){return this.f.c===2?this.aI(0):this.aI(1)},
sT(a){this.c5(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aI(0):this.aI(2)},
sS(a){this.c5(this.f.c===2?0:2,a)},
gG(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.cn(s.dH(0))
else{q=r.c
if(q===2)r=s.aI(1)
else r=q<4?r.gP():s.aI(3)}return r},
sG(a){this.c5(this.f.c===2?1:3,a)},
ga8(){return this.gG()/this.f.gP()},
gab(){return this.f.c===2?this.aI(0):A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dw){s=A.t(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.w(b)
if(s.gl(b)!==q)return!1
if(p.aI(0)!==s.h(b,0))return!1
if(q>1){if(p.aI(1)!==s.h(b,1))return!1
if(q>2){if(p.aI(2)!==s.h(b,2))return!1
if(q>3)if(p.aI(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.dx.prototype={
ac(){var s=this
return new A.dx(s.a,s.b,s.c,s.d)},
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
aY(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cm(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aY(b)},
m(a,b,c){var s,r,q=this.d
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
s=p.hb(q[s])
q=s}return q},
sT(a){var s,r=this.d,q=r.c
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
s=p.cn(q[s])
q=s}return q},
sG(a){var s,r=this.d,q=r.c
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
ga8(){return this.gG()/this.d.gP()},
gab(){return this.d.c===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dx){s=A.t(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.w(b)
if(s.gl(b)!==q)return!1
if(p.aY(0)!==s.h(b,0))return!1
if(q>1){if(p.aY(1)!==s.h(b,1))return!1
if(q>2){if(p.aY(2)!==s.h(b,2))return!1
if(q>3)if(p.aY(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.dy.prototype={
ac(){var s=this
return new A.dy(s.a,s.b,s.c,s.d,s.e,s.f)},
gl(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.f.f},
gP(){var s=this.f.f
s=s==null?null:s.gP()
return s==null?3:s},
gR(){return B.N},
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
return B.b.bf(s[r],q)&3},
aJ(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dI(a):0
else s=r.cm(this.dI(0),a)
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
if(!(o<4))return A.a(B.b_,o)
n=B.b_[o]
o=B.b.a5(p,r)
m.$flags&2&&A.l(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
h(a,b){return this.aJ(b)},
m(a,b,c){return this.c6(b,c)},
gM(){return this.aJ(0)},
sM(a){this.c6(0,a)},
gT(){return this.f.c===2?this.aJ(0):this.aJ(1)},
sT(a){this.c6(this.f.c===2?0:1,a)},
gS(){return this.f.c===2?this.aJ(0):this.aJ(2)},
sS(a){this.c6(this.f.c===2?0:2,a)},
gG(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.cn(s.dI(0))
else{q=r.c
if(q===2)r=s.aJ(1)
else r=q<4?r.gP():s.aJ(3)}return r},
sG(a){this.c6(this.f.c===2?1:3,a)},
ga8(){return this.gG()/this.f.gP()},
gab(){return this.f.c===2?this.aJ(0):A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dy){s=A.t(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.w(b)
if(s.gl(b)!==q)return!1
if(p.aJ(0)!==s.h(b,0))return!1
if(q>1){if(p.aJ(1)!==s.h(b,1))return!1
if(q>2){if(p.aJ(2)!==s.h(b,2))return!1
if(q>3)if(p.aJ(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.dz.prototype={
ac(){var s=this
return new A.dz(s.a,s.b,s.c,s.d)},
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
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.c.B(a)
r.$flags&2&&A.l(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
ga8(){return this.gG()/4294967295},
gab(){return this.d.c===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.dz){s=A.t(n,A.h(n).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=J.w(b)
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
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.dA.prototype={
ac(){var s=this
return new A.dA(s.a,s.b,s.c,s.d,s.e)},
gl(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gX(){return this.e.f},
gP(){var s=this.e.f
s=s==null?null:s.gP()
return s==null?15:s},
gR(){return B.Q},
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
return B.b.bf(s[r],q)&15},
aK(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.dJ(a):0
else s=r.cm(this.dJ(0),a)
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
n=B.b.a5(p,r)
m.$flags&2&&A.l(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
h(a,b){return this.aK(b)},
m(a,b,c){return this.c7(b,c)},
gM(){return this.aK(0)},
sM(a){this.c7(0,a)},
gT(){return this.e.c===2?this.aK(0):this.aK(1)},
sT(a){this.c7(this.e.c===2?0:1,a)},
gS(){return this.e.c===2?this.aK(0):this.aK(2)},
sS(a){this.c7(this.e.c===2?0:2,a)},
gG(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.cn(s.dJ(0))
else{q=r.c
if(q===2)r=s.aK(1)
else r=q<4?r.gP():s.aK(3)}return r},
sG(a){this.c7(this.e.c===2?1:3,a)},
ga8(){return this.gG()/this.e.gP()},
gab(){return this.e.c===2?this.aK(0):A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dA){s=A.t(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){q=p.e.c
s=J.w(b)
if(s.gl(b)!==q)return!1
if(p.aK(0)!==s.h(b,0))return!1
if(q>1){if(p.aK(1)!==s.h(b,1))return!1
if(q>2){if(p.aK(2)!==s.h(b,2))return!1
if(q>3)if(p.aK(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.dB.prototype={
ac(){var s=this
return new A.dB(s.a,s.b,s.c,s.d)},
gl(a){var s=this.d,r=s.e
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
aY(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cm(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
h(a,b){return this.aY(b)},
m(a,b,c){var s,r,q=this.d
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
s=p.hb(q[s])
q=s}return q},
sT(a){var s,r=this.d,q=r.c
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
s=p.cn(q[s])
q=s}return q},
sG(a){var s,r=this.d,q=r.c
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
ga8(){return this.gG()/this.d.gP()},
gab(){return this.d.c===2?this.gM():A.at(this)},
gq(a){return new A.ag(this)},
U(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.dB){s=A.t(p,A.h(p).i("e.E"))
s=A.K(s)
r=A.t(b,A.h(b).i("e.E"))
return s===A.K(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.w(b)
if(s.gl(b)!==q)return!1
if(p.aY(0)!==s.h(b,0))return!1
if(q>1){if(p.aY(1)!==s.h(b,1))return!1
if(q>2){if(p.aY(2)!==s.h(b,2))return!1
if(q>3)if(p.aY(3)!==s.h(b,3))return!1}}return!0}return!1},
gI(a){var s=A.t(this,A.h(this).i("e.E"))
return A.K(s)},
aL(a){return A.c_(this,null,a,null)},
$iH:1,
$iR:1,
$iL:1}
A.ed.prototype={
ac(){return new A.ed()},
gl(a){return 0},
gP(){return 0},
gR(){return B.t},
gX(){return null},
h(a,b){return 0},
m(a,b,c){},
gM(){return 0},
sM(a){},
gT(){return 0},
sT(a){},
gS(){return 0},
sS(a){},
gG(){return 0},
sG(a){},
ga8(){return 0},
gab(){return 0},
gn(){return this},
k(){return!1},
U(a,b){if(b==null)return!1
return b instanceof A.ed},
gI(a){return 0},
gq(a){return new A.ag(this)},
aL(a){return this},
$iH:1,
$iR:1,
$iL:1}
A.ju.prototype={
C(a){return"ImageException: "+this.a}}
A.jR.prototype={
F(a){var s,r=this,q=r.a
if(q===r.c.length)r.eW(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.l(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
ba(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.eW(r)
r=p.c
q=p.a
B.e.aA(r,q,q+s,a)
p.a+=s},
aw(a){var s=this
if(s.b){s.F(B.b.E(a,8)&255)
s.F(a&255)
return}s.F(a&255)
s.F(B.b.E(a,8)&255)},
bb(a){var s=this
if(s.b){s.F(B.b.E(a,24)&255)
s.F(B.b.E(a,16)&255)
s.F(B.b.E(a,8)&255)
s.F(a&255)
return}s.F(a&255)
s.F(B.b.E(a,8)&255)
s.F(B.b.E(a,16)&255)
s.F(B.b.E(a,24)&255)},
eW(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.e.aA(q,0,this.a,s)
this.c=q},
gl(a){return this.a}}
A.V.prototype={
b_(){return"PdfEditReason."+this.b}}
A.eG.prototype={
dZ(b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=this.a,a7=a6.length,a8=a7-4,a9=$.tQ(),b0=$.ya(),b1=b0.length,b2=b1===4,b3=a5,b4=a5,b5=a5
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
r=A.cH(b6,0)
q=A.cH(b6,4)
p=A.cH(b6,8)
o=A.cH(b6,12)
for(b2=b6.length,n=a8+1,m=a8+2,l=a8+3,k=16;k<b2;k+=16,p=a4,q=a3,r=a2){j=A.cH(b6,k)
if(0>=a7)return A.a(a6,0)
r=(r^j^a6[0])>>>0
j=k+4
i=A.cH(b6,j)
if(1>=a7)return A.a(a6,1)
q=(q^i^a6[1])>>>0
i=k+8
h=A.cH(b6,i)
if(2>=a7)return A.a(a6,2)
p=(p^h^a6[2])>>>0
h=k+12
g=A.cH(b6,h)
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
o=(a0^e^c^b5[a]^a6[f+3])>>>0}g=new A.j9(a9)
e=g.$4(r,q,p,o)
if(!(a8>=0))return A.a(a6,a8)
d=a6[a8]
if(typeof e!=="number")return e.cq()
a2=(e^d)>>>0
d=g.$4(q,p,o,r)
if(!(n>=0))return A.a(a6,n)
e=a6[n]
if(typeof d!=="number")return d.cq()
a3=(d^e)>>>0
e=g.$4(p,o,r,q)
if(!(m>=0))return A.a(a6,m)
d=a6[m]
if(typeof e!=="number")return e.cq()
a4=(e^d)>>>0
g=g.$4(o,r,q,p)
if(!(l>=0))return A.a(a6,l)
d=a6[l]
if(typeof g!=="number")return g.cq()
o=(g^d)>>>0
A.j7(b6,k,a2)
A.j7(b6,j,a3)
A.j7(b6,i,a4)
A.j7(b6,h,o)}}}
A.j9.prototype={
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
$S:58}
A.j6.prototype={
$1(a){var s,r,q,p=$.tQ(),o=a>>>24,n=p.length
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
A.j8.prototype={
$0(){var s,r,q,p,o,n=new Uint8Array(256)
for(s=0,r=1;s<256;++s){if(!(s<256))return A.a(n,s)
n[s]=r
r^=(r<<1^(r>>>7)*283)&255}q=new Uint8Array(256)
q[0]=99
for(s=0;s<255;++s){p=n[255-s]*257
o=n[s]
if(!(o<256))return A.a(q,o)
q[o]=(p^p>>>4^p>>>5^p>>>6^p>>>7^99)>>>0}return q},
$S:24}
A.hy.prototype={
C(a){return this.b.C(0)},
fX(a,b,c){var s=this,r=s.a.bn(a,b),q=r.a,p=r.b,o=new A.ji(),n=new A.jh()
s.d=o.$2(s.d,q-c)
s.e=o.$2(s.e,p-c)
s.f=n.$2(s.f,q+c)
s.r=n.$2(s.r,p+c)},
cW(a,b){return this.fX(a,b,0)},
j3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
t.jj.a(a)
s=e.b
r=A.je(b)+" RG "+B.c.aF(c,3)+" w 1 J 1 j\n"
s.a+=r
for(r=a.length,q=c/2,p=0;p<a.length;a.length===r||(0,A.u)(a),++p){o=a[p]
for(n=0;m=o.length,n<m;n+=2){l=o[n]
k=n+1
if(!(k<m))return A.a(o,k)
e.fX(l,o[k],q)}if(0>=m)return A.a(o,0)
l=o[0]
if(1>=m)return A.a(o,1)
e.ar(l,o[1],"m")
for(n=2;m=o.length,n+3<m;n+=2){j=B.a.cp(o,n)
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
if(typeof h!=="number")return A.C(h)
if(typeof i!=="number")return i.O()
if(typeof g!=="number")return A.C(g)
e.c4(f,i,(f+h)/2,(i+g)/2)}l=m-2
if(!(l>=0))return A.a(o,l)
e.ar(o[l],B.a.gH(o),"l")
s.a+="S\n"}},
j1(a,b,c){var s,r,q,p,o,n,m,l,k,j,i=null
t.jj.a(a)
s=this.b
r=A.je(b)+" RG\n"
s.a+=r
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.u)(a),++q){p=a[q]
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
if(typeof k!=="number")return k.a7()
p=B.c.aF(B.c.a_(k*0.06,0.5,6),3)+" w\n"
s.a+=p
if(typeof m!=="number")return m.O()
p=m+k*c
A.a5(j)
this.ar(j,p,"m")
if(typeof l!=="number")return A.C(l)
this.ar(j+l,p,"l")
s.a+="S\n"}},
j2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="l",f={}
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
n=new A.jf(f)
m=new A.jg(f)
h.cW(s,q)
h.cW(f.d+f.b,f.c+f.a)
s=h.b
r=A.je(b)+" rg "+A.je(A.yZ(b))+" RG "+B.c.aF(f.b/20,3)+" w 1 J 1 j\n"
s.a+=r
r=n.$1(4)
q=m.$1(1)
h.ar(A.a5(r),A.a5(q),"m")
q=n.$1(16)
r=m.$1(1)
h.ar(A.a5(q),A.a5(r),g)
h.c4(n.$1(19),m.$1(1),n.$1(19),m.$1(4))
r=n.$1(19)
q=m.$1(12)
h.ar(A.a5(r),A.a5(q),g)
h.c4(n.$1(19),m.$1(15),n.$1(16),m.$1(15))
q=n.$1(10)
r=m.$1(15)
h.ar(A.a5(q),A.a5(r),g)
r=n.$1(5)
q=m.$1(19)
h.ar(A.a5(r),A.a5(q),g)
q=n.$1(5)
r=m.$1(15)
h.ar(A.a5(q),A.a5(r),g)
r=n.$1(4)
q=m.$1(15)
h.ar(A.a5(r),A.a5(q),g)
h.c4(n.$1(1),m.$1(15),n.$1(1),m.$1(12))
q=n.$1(1)
r=m.$1(4)
h.ar(A.a5(q),A.a5(r),g)
h.c4(n.$1(1),m.$1(1),n.$1(4),m.$1(1))
s.a+="b\n"
for(r=[B.dU,B.dV,B.dT],q=r.length,l=0;l<q;++l){p=r[l]
k=p.a
j=n.$1(5)
i=m.$1(k)
h.ar(A.a5(j),A.a5(i),"m")
p=n.$1(p.b)
i=m.$1(k)
h.ar(A.a5(p),A.a5(i),g)}s.a+="S\n"},
c4(a,b,c,d){var s=this,r=s.c,q=r.a,p=r.b
s.ar(q+(a-q)*2/3,p+(b-p)*2/3,"")
s.ar(c+(a-c)*2/3,d+(b-d)*2/3,"")
s.ar(c,d,"c")},
ar(a,b,c){var s,r,q
this.c=new A.v(a,b)
s=this.a.bn(a,b)
r=this.b
q=B.c.aF(s.a,3)+" "+B.c.aF(s.b,3)+" "+c+"\n"
r.a+=q}}
A.ji.prototype={
$2(a,b){return a==null||b<a?b:a},
$S:56}
A.jh.prototype={
$2(a,b){return a==null||b>a?b:a},
$S:56}
A.jf.prototype={
$1(a){var s=this.a
return s.d+a/20*s.b},
$S:15}
A.jg.prototype={
$1(a){var s=this.a
return s.c+a/20*s.a},
$S:15}
A.tg.prototype={
$1(a){var s,r,q,p,o,n,m,l=A.b([],t.ke)
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=t.bx,m=0;m<s.j("FPDF_GetPageCount",A.b([r],q),p);++m)if(a.cR(m))B.a.A(l,a.Z(m,new A.tf(o,m),n))
return l},
$S:55}
A.tf.prototype={
$1(a){return A.C0(this.a,a,this.b)},
$S:169}
A.qK.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=t.S
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),h)===2)throw A.f(B.c6)
s=A.x(h,t.hW)
r=new A.qL(a,s)
for(h=this.a,q=h.length,p=0;p<h.length;h.length===q||(0,A.u)(h),++p){o=h[p]
n=o.h(0,"page")
n.toString
B.a.p(r.$1(B.c.B(A.aj(n))).a,o)}for(h=this.b.gaM(),q=h.a,n=A.h(h),h=new A.dk(q.gq(q),h.b,n.i("dk<1,2>")),q=this.c,n=n.y[1];h.k();){m=h.a
if(m==null)m=n.a(m)
l=m.a
k=m.b
j=A.xf(l)
if(!q.u(0,l))r.$1(j.a).b.m(0,j.b,k)}for(h=A.aN(q,q.r,A.h(q).c),q=h.$ti.c;h.k();){n=h.d
i=A.xf(n==null?q.a(n):n)
r.$1(i.a).c.p(0,i.b)}s.a4(0,new A.qJ(a))
return a.az()},
$S:13}
A.qL.prototype={
$1(a){var s,r
this.a.cc(a)
s=this.b
r=s.h(0,a)
if(r==null){r=t.S
r=new A.d0(A.b([],t.hd),A.x(r,t.N),A.Y(r))
s.m(0,a,r)
s=r}else s=r
return s},
$S:196}
A.qJ.prototype={
$2(a,b){return A.AH(this.a,A.m(a),t.hW.a(b))},
$S:77}
A.d0.prototype={}
A.bW.prototype={
gd9(){var s,r=this,q=r.d
if(q===$){s=r.a.j("FPDFAnnot_GetSubtype",A.b([r.c],t.a),t.S)
r.d!==$&&A.ai()
r.d=s
q=s}return q},
gci(){var s=this.gd9(),r=B.aC.h(0,s)
if(r==null)s=B.e5.u(0,s)?"other":null
else s=r
return s},
gfC(){var s=this
return(s.a.j("FPDFAnnot_GetFlags",A.b([s.c],t.a),t.S)&576)===0&&s.gd9()!==3&&!s.cP("Cap")},
cP(a){return!J.D(A.ec(this.a,a,new A.l1(this),t.S),0)},
d0(a){return A.ec(this.a,a,new A.ld(this),t.N)},
bZ(a,b){return!J.D(A.ec(this.a,a,new A.l7(this,b),t.S),0)},
gfK(){return this.a.j("FPDFAnnot_GetAP",A.b([this.c,0,0,0],t.a),t.S)>2},
gjC(){return A.eb(this.a,new A.l4(this))},
e6(a){var s,r=this.a,q=t.S,p=A.ec(r,a,new A.l3(this),q)
if(J.D(p,0))return null
try{s=r.j("FPDFPage_GetAnnotIndex",A.b([this.b,A.m(p)],t.a),q)
q=s
if(typeof q!=="number")return q.bc()
q=q<0?null:s
return q}finally{r.j("FPDFPage_CloseAnnot",A.b([A.m(p)],t.a),t.n)}},
jJ(a){var s,r,q=null,p=this.a,o=A.ap(p,16,new A.l5(this),t.H),n=J.w(o),m=n.gl(o)===4,l=q,k=q,j=q
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=q
if(!m)throw A.f(A.M("Pattern matching error"))
if((p.j("FPDFAnnot_GetFlags",A.b([this.c],t.a),t.S)&16)===0)return a.by(s,l,k,j)
r=a.aR(Math.min(A.aW(s),A.aW(k)),Math.max(A.aW(l),A.aW(j)))
if(typeof s!=="number")return s.aC()
if(typeof k!=="number")return A.C(k)
if(typeof l!=="number")return l.aC()
if(typeof j!=="number")return A.C(j)
return A.b([r.a,r.b,Math.abs(s-k),Math.abs(l-j)],t.u)},
jA(a){var s,r,q,p,o,n,m=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=t.H,n=0;n<s.j("FPDFAnnot_CountAttachmentPoints",A.b([r],q),p);++n)m.push(A.ap(s,32,new A.l2(this,n,a),o))
return m},
hh(a){var s,r,q,p,o,n,m,l=new A.l9(this,a),k=A.b([],t.b)
for(s=this.a,r=this.c,q=t.a,p=t.S,o=0;o<s.j("FPDFAnnot_GetInkListCount",A.b([r],q),p);++o){n=l.$1(o)
m=J.aa(n)
if(m!==0)k.push(n)}return k},
ghg(){return A.ap(this.a,12,new A.l8(this),t.i)},
jP(){var s=this.a,r=t.S
s.j("FPDFAnnot_SetAP",A.b([this.c,0,0],t.a),r)
return A.ap(s,16,new A.lb(this),r)},
bO(a){var s,r,q,p,o=this
for(s=["Contents","RC","T"],r=s.length,q=0;q<r;++q){p=s[q]
if(o.cP(p))o.bZ(p,"")}o.a.j("FPDFAnnot_SetAP",A.b([o.c,0,0],t.a),t.S)}}
A.l1.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_HasKey",A.b([s.c,a],t.a),t.S)},
$S:1}
A.ld.prototype={
$1(a){var s=this.a
return A.eb(s.a,new A.lc(s,a))},
$S:32}
A.lc.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetStringValue",A.b([s.c,this.b,a,b],t.a),t.S)},
$S:11}
A.l7.prototype={
$1(a){var s=this.a
return A.ud(s.a,this.b,new A.l6(s,a),t.S)},
$S:1}
A.l6.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_SetStringValue",A.b([s.c,this.b,a],t.a),t.S)},
$S:1}
A.l4.prototype={
$2(a,b){var s=this.a
return s.a.j("FPDFAnnot_GetAP",A.b([s.c,0,a,b],t.a),t.S)},
$S:11}
A.l3.prototype={
$1(a){var s=this.a
return s.a.j("FPDFAnnot_GetLinkedAnnot",A.b([s.c,a],t.a),t.S)},
$S:1}
A.l5.prototype={
$1(a){var s=this.a,r=s.a
r.j("FPDFAnnot_GetRect",A.b([s.c,a],t.a),t.S)
return A.bG(r,a,4)},
$S:12}
A.l2.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.a,f=g.a
f.j("FPDFAnnot_GetAttachmentPoints",A.b([g.c,this.b,a],t.a),t.S)
s=A.bG(f,a,8)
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
B.a.aZ(j)
i=A.b([r,p,n,l],g)
B.a.aZ(i)
return this.c.by(B.a.gD(j),B.a.gD(i),B.a.gH(j),B.a.gH(i))},
$S:12}
A.l9.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n.j("FPDFAnnot_GetInkListPath",A.b([o.c,a,0,0],t.a),t.S),l=A.ap(n,m*8,new A.la(o,a,m),t.H)
o=t.u
n=A.b([],o)
for(s=J.w(l),r=this.b,q=0;q<s.gl(l);q+=2){p=r.aR(s.h(l,q),s.h(l,q+1))
B.a.A(n,A.b([p.a,p.b],o))}return n},
$S:12}
A.la.prototype={
$1(a){var s=this.a,r=s.a,q=this.c
r.j("FPDFAnnot_GetInkListPath",A.b([s.c,this.b,a,q],t.a),t.S)
return A.bG(r,a,q*2)},
$S:12}
A.l8.prototype={
$1(a){var s,r=this.a,q=r.a
if(q.j("FPDFAnnot_GetBorder",A.b([r.c,a,a+4,a+8],t.a),t.S)!==0)return B.a.gH(A.bG(q,a,3))
r=A.af("(?:^|\\s)(\\d+(?:\\.\\d+)?|\\.\\d+)\\s+w\\s",!0,!1,!1).cO(r.gjC())
if(r==null)s=null
else{r=r.b
if(1>=r.length)return A.a(r,1)
s=r[1]}return s==null?1:A.CT(s)},
$S:30}
A.lb.prototype={
$1(a){var s,r,q=this.a,p=q.a
p.j("FPDFAnnot_GetColor",A.b([q.c,0,a,a+4,a+8,a+12],t.a),t.S)
s=p.ao(a,16)
p=s.length
if(0>=p)return A.a(s,0)
q=s[0]
if(4>=p)return A.a(s,4)
r=s[4]
if(8>=p)return A.a(s,8)
return(q<<16|r<<8|s[8]|4278190080)>>>0},
$S:1}
A.pu.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="FPDFAnnot_GetFlags",e=a.gci()
if(e==null||(a.a.j(f,A.b([a.c],t.a),t.S)&34)!==0)return
s=a.cP("IRT")
r=a.e6("IRT")
if(r!=null)g.a.m(0,g.b,r)
q=a.d0("Contents")
p=A.af("\\r\\n|\\r",!0,!1,!1)
o=A.bm(q,p,"\n")
if(o.length===0)q=s||(a.a.j(f,A.b([a.c],t.a),t.S)&192)!==0
else q=!1
if(q)return
q=g.b
p=g.d
n=g.e
m=a.jJ(n)
l=a.jA(n)
n=a.hh(n)
k=e==="drawing"?a.ghg():1
j=a.jP()
i=a.d0("T")
h=A.xj(a.d0("M"))
if(h==null)h=A.xj(a.d0("CreationDate"))
g.c.m(0,q,A.ae(["id",""+p+":"+q,"page",p,"kind",e,"rect",m,"lines",l,"strokes",n,"strokeWidth",k,"color",j,"text",o,"author",i,"changedAt",h,"canChangeText",a.gfC(),"canRemove",(a.a.j(f,A.b([a.c],t.a),t.S)&192)===0],t.N,t.X))},
$S:20}
A.nm.prototype={
$1(a){var s,r,q,p,o,n,m="FPDFPage_GetAnnotCount",l=this.b,k=t.a,j=t.S,i=l.j(m,A.b([a],k),j)
for(s=this.a,r=s.b,r=A.aS(new A.a8(r,A.h(r).i("a8<1>")),j),r.A(0,s.a),r=A.aN(r,r.r,A.h(r).c),q=r.$ti.c;r.k();){p=r.d
if(p==null)p=q.a(p)
if(p<0||p>=i)throw A.f(B.ae)
if(!A.iT(l,a,p,new A.nh(s,p)))throw A.f(B.ae)}r=s.a
if(r.a!==0)A.C5(l,a,r)
r=this.c
j=l.j(m,A.b([a],k),j)
if(r.b!==r)A.q(new A.cQ("Local '' has already been initialized."))
r.b=j
if(s.c.length===0)return
o=A.aY(l,a)
for(k=s.c,j=k.length,n=0;n<k.length;k.length===j||(0,A.u)(k),++n)A.Am(l,a,o,k[n])},
$S:5}
A.nh.prototype={
$1(a){var s,r,q,p
if(a.gci()==null)throw A.f(B.ae)
s=this.a.b.h(0,this.b)
if(s!=null){if(!a.gfC())A.q(B.c3)
r=A.af("\\r\\n|\\n",!0,!1,!1)
q=!1
if(a.bZ("Contents",A.bm(s,r,"\r")))if(a.bZ("M",A.xt(new A.bp(Date.now(),0,!1)))){if(a.cP("RC")){p=B.bw.hJ(s,0,s.length)
r=p==null?s:p
r=a.bZ("RC",'<?xml version="1.0"?><body xmlns="http://www.w3.org/1999/xhtml"><p>'+A.bm(r,"\n","</p><p>")+"</p></body>")}else r=!0
q=r}if(!q)A.q(B.bZ)
return null}if((a.a.j("FPDFAnnot_GetFlags",A.b([a.c],t.a),t.S)&192)!==0)throw A.f(B.bN)},
$S:20}
A.nn.prototype={
$1(a){return J.D(t.d2.a(a).h(0,"kind"),"highlight")},
$S:156}
A.pE.prototype={
$1(a){var s,r,q,p=this,o=a.e6(a.gd9()===16?"Parent":"IRT")
if(o!=null){s=p.a
r=p.b
if(!(r<s.length))return A.a(s,r)
s[r].p(0,o)}q=a.e6("Popup")
if(q!=null){s=p.a
if(q>>>0!==q||q>=s.length)return A.a(s,q)
s[q].p(0,p.b)}},
$S:20}
A.pF.prototype={
$2(a,b){A.m(a)
return A.m(b)-a},
$S:11}
A.pG.prototype={
$1(a){return a.bO(0)},
$S:20}
A.mW.prototype={
$1(a){return B.aC.h(0,A.m(a))===this.a},
$S:0}
A.mX.prototype={
$0(){return A.q(B.y)},
$S:60}
A.mY.prototype={
$1(a){return this.a.j("FPDFAnnot_AddInkStroke",A.b([this.b,a,B.b.a3(J.aa(this.c),2)],t.a),t.S)+1},
$S:1}
A.mZ.prototype={
$1(a){return this.a.j("FPDFAnnot_AppendAttachmentPoints",A.b([this.b,a],t.a),t.S)},
$S:1}
A.n_.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.n0.prototype={
$2(a,b){A.am(a)
A.am(b)
if(b.length!==0&&!this.a.bZ(a,b))throw A.f(B.y)},
$S:164}
A.n1.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.o7.prototype={
$1(a){return this.a.Z(this.b,new A.o9(this.c,t.aG.a(a)),t.o)},
$S:165}
A.o9.prototype={
$1(a){var s,r,q,p,o
for(s=this.a,r=t.a,q=t.S,p=this.b,o=0;o<s.j("FPDFPage_GetAnnotCount",A.b([a],r),q);++o)A.iT(s,a,o,new A.o8(p,o))},
$S:2}
A.o8.prototype={
$1(a){return this.a.$2(this.b,a)},
$S:20}
A.o5.prototype={
$2(a,b){var s,r,q,p,o="FPDFAnnot_GetFlags"
if(a>=this.a||b.gci()==null||b.gfK())return
s=b.a
r=b.c
q=t.a
p=t.S
this.b.m(0,a,s.j(o,A.b([r],q),p))
s.j("FPDFAnnot_SetFlags",A.b([r,(s.j(o,A.b([r],q),p)|2)>>>0],q),p)},
$S:51}
A.o6.prototype={
$2(a,b){var s=this.a.h(0,a)
if(s!=null)b.a.j("FPDFAnnot_SetFlags",A.b([b.c,s],t.a),t.S)
if(a>=this.b&&!b.gfK())throw A.f(B.y)},
$S:51}
A.pt.prototype={
$2(a,b){var s=this.a.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
return A.bC(s==null?""+b:s,null)},
$S:11}
A.ou.prototype={
$1(a){var s,r,q,p
for(s=a+4096,r=this.a,q=r.length,p=a;p<s;++p){if(!(p<q))return A.a(r,p)
if(r[p]!==0)return!1}return!0},
$S:0}
A.ea.prototype={}
A.mp.prototype={
h(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.f(B.bQ)
s=q.c
r=s.h(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.ax(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
d4(a,b){var s=this.e,r=new A.v(a,b),q=s.h(0,r)
if(q==null){q=this.h(0,a).Z(b,new A.mq(this),t.V)
s.m(0,r,q)
s=q}else s=q
return s},
bv(){var s,r,q,p,o,n,m,l,k=this.c
k=A.t(new A.av(k,A.h(k).i("av<2>")),t.nP)
B.a.A(k,this.d)
s=k.length
r=t.a
q=t.n
p=0
for(;p<k.length;k.length===s||(0,A.u)(k),++p){o=k[p]
n=o.e
if(n!==0){m=o.a
m.j("FPDFDOC_ExitFormFillEnvironment",A.b([n],r),q)
l=m.b.ai(0,n)
if(l!=null)m.j("free",A.b([l],r),q)}o.e=0
n=o.a
n.j("FPDF_CloseDocument",A.b([o.b],r),q)
m=o.c
if(m!==0)n.j("free",A.b([m],r),q)}}}
A.mq.prototype={
$1(a){var s,r,q,p,o,n
for(s=this.a.a,r=t.a,q=t.S,p=s.j("FPDFPage_GetAnnotCount",A.b([a],r),q)-1,o=t.n;p>=0;--p){n=s.j("FPDFPage_GetAnnot",A.b([a,p],r),q)
if(n===0)s.j("FPDFPage_RemoveAnnot",A.b([a,p],r),q)
else s.j("FPDFPage_CloseAnnot",A.b([n],r),o)}return A.aY(s,a)},
$S:26}
A.nP.prototype={
$1(a){return A.m(a)+1},
$S:1}
A.nQ.prototype={
$0(){return 0},
$S:25}
A.nS.prototype={
$1(a){var s,r=this
t.L.a(a)
if(a.length===0)return
A.hi(r.b,a,r.c,null)
s=A.E(a)
B.a.A(r.d,new A.S(a,s.i("c(1)").a(new A.nY(r.a)),s.i("S<1,c>")))},
$S:37}
A.nY.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.nT.prototype={
$2$isTidy(a,b){var s,r=this
t.L.a(a)
s=J.w(a)
if(s.gL(a))return
A.Cw(r.b,r.c,a,new A.nU(a,r.d),b)
B.a.A(r.e,s.aP(a,new A.nV(r.a),t.S))},
$1(a){return this.$2$isTidy(a,!1)},
$S:197}
A.nU.prototype={
$1(a){var s,r,q,p=A.b([],t.t)
for(s=this.a,r=J.w(s),q=0;q<r.gl(s);++q)p.push(q)
A.hi(a,p,this.b,null)},
$S:36}
A.nV.prototype={
$1(a){var s
A.m(a)
s=this.a.a.h(0,a)
s.toString
return s},
$S:1}
A.nW.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.fM.a(b)
s=a.bJ(a)
for(r=A.E(s),q=r.c,r=r.i("bx<1>"),p=0;p<s.length;p+=20){o=new A.bx(s,p,null,r)
o.cr(s,p,null,q)
b.$1(o.d_(0,20).bJ(0))}},
$S:80}
A.nX.prototype={
$1(a){var s,r,q,p,o,n=this
t.Y.a(a)
s=A.b([],t.t)
for(r=J.a7(a),q=r.gq(a),p=n.b;q.k();){o=q.gn()
if(!p.u(0,o))s.push(o)}n.a.$1(s)
n.c.$2(r.bp(a,p.gaX(p)),n.d)},
$S:82}
A.nR.prototype={
$1(a){var s,r
t.L.a(a)
s=A.Cz(this.a,a)
r=A.E(a)
B.a.A(this.b,new A.N(a,r.i("k(1)").a(new A.nO(s)),r.i("N<1>")))
this.c.$2$isTidy(s,!0)},
$S:37}
A.nO.prototype={
$1(a){return!J.tV(this.a,A.m(a))},
$S:0}
A.qv.prototype={
$1$3(a,b,c,d){t.L.a(b)
d.i("0(W)").a(c)
return A.ak(A.e9(this.a),new A.qw(a,b,c,d),d)},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:89}
A.qw.prototype={
$1(a){A.hi(this.a,this.b,a,null)
return this.c.$1(a)},
$S(){return this.d.i("0(W)")}}
A.qu.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=t.t,c=A.b([],d)
for(s=e.a,r=J.w(s),q=e.c,p=t.y,o=e.b,n=0;n<r.gl(s);++n){if(o)A.xC(a,n)
if(a.Z(n,new A.qr(q),p))B.a.p(c,n)
A.xF(a,n,null)}m=a.az()
p=e.d
l=e.e
k=A.y3(m,new A.qs(p,l,s),o)
if(m===k)j=a
else{o=e.f
i=A.ax(o.a,new A.ba(k,null))
B.a.p(o.d,i)
j=i}if(c.length===0)return e.r.$1(j)
for(p=J.r(p.$1$3(j,c,new A.qt(c,l,s),t.L)),o=j.b,h=t.a,g=t.n;p.k();){f=p.gn()
A.hi(l,A.b([r.h(s,f)],d),j,f)
q.j("FPDFPage_Delete",A.b([o,f+1],h),g)
A.xz(l,r.h(s,f),j,f,null)}e.r.$1(j)},
$S:36}
A.qr.prototype={
$1(a){return A.rE(this.a,a)},
$S:0}
A.qs.prototype={
$0(){return this.a.$1$3(this.b,this.c,new A.qq(),t.p)},
$S:24}
A.qq.prototype={
$1(a){return a.az()},
$S:13}
A.qt.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=A.b([],t.t)
for(s=A.a0(this.a,0,t.S),r=J.r(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),p=this.b,o=this.c,n=J.w(o);s.k();){m=s.c
m=m>=0?new A.v(q+m,r.gn()):A.q(A.G())
l=m.b
m=A.hl(a,m.a,!1)
k=A.hl(p,n.h(o,l),!0)
if(!A.xL(A.v2(m),A.v2(k)))j.push(l)}return j},
$S:29}
A.qz.prototype={
$1(a){var s,r,q,p=this.a,o=this.b
A.hi(p,o,a,null)
s=A.wN(a)
if(s===0)return B.av
r=A.b([],t.h)
for(q=0;q<o.length;++q)r.push(A.hl(a,q,!1))
for(q=0;q<o.length;++q)A.xC(a,q)
return A.ak(A.e9(p.a),new A.qy(a,o,s,r),t.L)},
$S:29}
A.qy.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.b([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.hi(m.a,k,a,null)
if(A.wN(a)===m.c)return B.av
l=A.b([],l)
for(k=A.a0(s,0,t.S),s=J.r(k.a),q=k.b,k=new A.z(s,q,A.h(k).i("z<1>")),p=m.d;k.k();){o=k.c
o=o>=0?new A.v(q+o,s.gn()):A.q(A.G())
r=o.a
n=A.hl(a,r,!1)
if(!(r>=0&&r<p.length))return A.a(p,r)
if(A.y4(n,p[r]))l.push(o.b)}return l},
$S:29}
A.ox.prototype={
$1(a){var s=this
return s.a.j("FPDF_ImportPagesByIndex",A.b([s.b.b,s.c.b,a,J.aa(s.d),s.e],t.a),t.S)},
$S:1}
A.pI.prototype={
$1(a){var s,r,q,p,o=this.a,n=o.a,m=n,l=t.a,k=t.S
if(m.j("FPDFPage_CountObjects",A.b([a],l),k)>0)return
q=this.b
p=this.c
s=q.Z(p,new A.pH(m),t.iI)
if(s==null)return
r=m.j("FPDF_NewXObjectFromPage",A.b([o.b,q.b,p],l),k)
if(J.D(r,0))throw A.f(B.aU)
try{n.j("FPDFPage_InsertObject",A.b([a,A.pa(n,r,s.bC(0,s.gbk()-1,1,1))],l),t.n)
if(m.j("FPDFPage_GenerateContent",A.b([a],l),k)===0)A.q(B.E)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],l),t.n)}},
$S:2}
A.pH.prototype={
$1(a){var s=this.a
return s.j("FPDFPage_CountObjects",A.b([a],t.a),t.S)===0?null:A.aY(s,a)},
$S:94}
A.o2.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.rE(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.ga0()],s),r)
p.j("FORM_OnBeforeClosePage",A.b([a,q.ga0()],s),r)
this.b.p(0,this.c)},
$S:5}
A.ok.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.ap(q,16,new A.oj(r,q,a),t.P)
q.j("FPDFPage_SetRotation",A.b([a,B.b.af(s.e+this.c,4)],t.a),t.n)},
$S:2}
A.oj.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.j("FPDFPage_GetMediaBox",A.b([p,a,o,n,m],l),k)===0){s=r.a
q.j("FPDFPage_SetMediaBox",A.b([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.j("FPDFPage_GetCropBox",A.b([p,a,o,n,m],l),k)===0){o=r.a
q.j("FPDFPage_SetCropBox",A.b([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:5}
A.pB.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.j("FPDF_GetFormType",A.b([a4],a5),a6)===2)throw A.f(B.aq)
s=this.a
r=s.a
q=a3.j("FPDF_GetPageCount",A.b([a4],a5),a6)
p=A.x(a6,a6)
o=t.t
n=A.b([],o)
for(m=this.b,l=t.aK,k=A.a0(m,0,l),j=J.r(k.a),i=k.b,k=new A.z(j,i,A.h(k).i("z<1>"));k.k();){h=k.c
h=h>=0?new A.v(i+h,j.gn()):A.q(A.G())
g=h.a
f=h.b
if(f.a===0&&!p.v(f.b))p.m(0,f.b,g)
else B.a.p(n,g)}if(!(m.length===q&&new A.aJ(p,p.$ti.i("aJ<1,2>")).Y(0,new A.pz()))){k=A.b([],o)
for(e=0;e<q;++e)if(!a7.iU(e))k.push(e)
d=A.u5(new A.N(k,t.gw.a(p.gbw()),t.fT),a6)
if(d!=null)throw A.f(A.bE(B.dC,a2,a2,B.h,a2,d+1))
if(k.length!==0&&a3.j("FPDF_GetSecurityHandlerRevision",A.b([a4],a5),a6)>=0)throw A.f(A.bE(B.dD,a2,a2,B.h,a2,B.a.gD(k)+1))
if(k.length!==0)return A.uA(s,m)}c=A.wM(s,m,n,a7,!1)
for(e=q-1,a3=t.n;e>=0;--e)if(!p.v(e))r.j("FPDFPage_Delete",A.b([a4,e],a5),a3)
a3=A.b([],o)
for(e=0;e<q;++e){a4=p.h(0,e)
if(a4!=null)a3.push(a4)}B.a.A(a3,c)
b=A.xg(a7,a3)
a3=A.aS(n,a6)
a3.A(0,b)
for(a4=A.a0(m,0,l),a5=J.r(a4.a),a6=a4.b,a4=new A.z(a5,a6,A.h(a4).i("z<1>"));a4.k();){o=a4.c
o=o>=0?new A.v(a6+o,a5.gn()):A.q(A.G())
a=o.a
f=o.b
a0=f.c
if(!a3.u(0,a)&&B.b.af(a0,4)===0)continue
A.wT(a7,a,s.d4(f.a,f.b),a0)}a1=b.a===0?a7.az():A.Dv(a7.az(),new A.pA(s))
a3=s.c
return A.y8(a1,a7,new A.av(a3,A.h(a3).i("av<2>")))},
$S:13}
A.pz.prototype={
$1(a){t.p6.a(a)
return a.a===a.b},
$S:96}
A.pA.prototype={
$0(){var s=this.a
return A.ak(A.ax(s.a,B.a.gD(s.b)),new A.py(),t.p)},
$S:24}
A.py.prototype={
$1(a){return a.az()},
$S:13}
A.po.prototype={
$1(a){return this.a.j("FPDF_MovePages",A.b([this.b.b,a,1,this.c],t.a),t.S)},
$S:1}
A.ob.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.xg(a,A.wM(o,n,A.cO(n.length,t.S),a,!0))
for(n=A.a0(n,0,t.aK),s=J.r(n.a),r=n.b,n=new A.z(s,r,A.h(n).i("z<1>"));n.k();){q=n.c
q=q>=0?new A.v(r+q,s.gn()):A.q(A.G())
p=q.b
A.wT(a,q.a,o.d4(p.a,p.b),p.c)}o=o.c
return A.y8(a.az(),a,new A.av(o,A.h(o).i("av<2>")))},
$S:13}
A.f4.prototype={}
A.c8.prototype={
jj(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={}
t.H.a(a)
e.a=e.b=null
s=this.c
r=s.a
e.b=s.b
e.a=s.c
q=new A.k7(e,this)
p=new A.k8(e,this)
o=J.w(a)
n=Math.max(J.vm(q.$1(o.h(a,0))),0)
m=Math.min(J.vk(q.$1(o.h(a,0)+o.h(a,2))),e.b)
l=Math.max(J.vm(p.$1(o.h(a,1))),0)
k=Math.min(J.vk(p.$1(o.h(a,1)+o.h(a,3))),e.a)
for(o=e.b,j=r.length,i=l;i<k;++i)for(h=i*o,g=n;g<m;++g){f=(h+g)*4+3
if(!(f>=0&&f<j))return A.a(r,f)
if(r[f]>127)return!0}return!1}}
A.k6.prototype={
$1(a){var s,r,q,p,o,n,m,l
a.toString
s=t.j
s.a(a)
r=J.w(a)
q=r.gl(a)===3
p=null
o=null
if(q){n=r.h(a,0)
p=r.h(a,1)
o=r.h(a,2)}else n=null
if(!q)throw A.f(A.M("Pattern matching error"))
n.toString
r=B.c.B(A.aj(n))
q=A.b([],t.u)
p.toString
s=J.r(s.a(p))
while(s.k()){m=s.gn()
m.toString
q.push(A.aj(m))}s=this.a
o.toString
l=B.c.B(A.aj(o))
if(!(l>=0&&l<s.length))return A.a(s,l)
return new A.c8(r,q,s[l])},
$S:101}
A.k7.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
return(a-s)/r[2]*this.a.b},
$S:15}
A.k8.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
return(a-s)/r[3]*this.a.a},
$S:15}
A.hf.prototype={
gjn(){return""+this.c+":"+this.d},
gci(){var s=B.m.h(0,this.f)
s.toString
return s},
gju(){var s=this.f,r=B.m.h(0,s)
r.toString
if(r!=="comboBox"){s=B.m.h(0,s)
s.toString
s=s==="listBox"}else s=!0
return s},
gcf(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.j("FPDFAnnot_GetFormFieldFlags",A.b([s.ga0(),q.e],t.a),t.S)
q.r!==$&&A.ai()
q.r=r
p=r}return p},
ge5(){return(this.gcf()&1)!==0||(this.a.a.j("FPDFAnnot_GetFlags",A.b([this.e],t.a),t.S)&64)!==0},
gfR(){var s=B.m.h(0,this.f)
s.toString
return s==="text"&&(this.gcf()&4096)!==0},
ge3(){var s=this.a
return s.a.j("FPDFAnnot_IsChecked",A.b([s.ga0(),this.e],t.a),t.S)!==0},
gb2(){var s,r=this,q=r.w
if(q===$){s=A.eb(r.a.a,new A.mM(r))
r.w!==$&&A.ai()
r.w=s
q=s}return q},
gjR(){var s=this.f,r=B.m.h(0,s)
r.toString
if(r!=="checkBox"){s=B.m.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.eb(this.a.a,new A.mO(this)):""},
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
if(k===0){k=r.e=q.cX(m)
if(k===0)A.q(B.Y)}if(!(l<q.j("FPDFAnnot_GetOptionCount",A.b([k,p],o),n)))break
s.push(A.eb(q,new A.mN(i,l)));++l}j=s}else j=B.h
i.x!==$&&A.ai()
h=i.x=j}return h},
gd1(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.ge8(),m<l.length;++m){k=p.e
if(k===0){k=p.e=o.cX(n)
if(k===0)A.q(B.Y)}if(o.j("FPDFAnnot_IsOptionSelected",A.b([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.m.h(0,s)
r.toString
if(r!=="checkBox"){s=B.m.h(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.eb(o,new A.mP(j))},
gje(){return A.ap(this.a.a,4,new A.mL(this),t.jX)},
i6(a){return!J.D(A.ec(this.a.a,a,new A.mG(this),t.S),0)},
geX(){return A.ec(this.a.a,"MaxLen",new A.mI(this),t.I)},
io(){var s,r,q,p=this
if(p.ge5()||(p.gcf()&8388608)!==0)return null
p.dQ(B.f.a7("i",5000))
s=p.a
r=s.a
q=A.eb(r,new A.mJ(p)).length
r.j("FORM_ForceToKillFocus",A.b([s.ga0()],t.a),t.S)
return q>0&&q<5000?q:null},
dv(){var s=this.a
if(s.a.j("FORM_SetFocusedAnnot",A.b([s.ga0(),this.e],t.a),t.S)===0)throw A.f(A.bE(B.df,null,this.gb2(),B.h,null,null))},
dQ(a){var s,r,q=this
q.dv()
s=q.a
r=s.a
r.j("FORM_SelectAllText",A.b([s.ga0(),q.b],t.a),t.S)
A.ud(r,a,new A.mK(q),t.o)},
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
s=o.gci()==="radioButton"&&!a?B.dh:B.bi
throw A.f(A.bE(s,null,o.gb2(),B.h,null,null))},
hB(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.ge8(),h=B.a.ah(i,a)
if(h<0){i=B.m.h(0,k.f)
i.toString
if(i!=="comboBox"||(k.gcf()&262144)===0)throw A.f(A.f1('"'+a+'" is not one of the choices of "'+k.gb2()+'".'))
return k.f9(a)}k.dv()
if((k.gcf()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.e
if(l===0){l=p.e=o.cX(n)
if(l===0)A.q(B.Y)}o.j(j,A.b([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.j(j,A.b([i.ga0(),k.b,h,1],r),q)
s.j("FORM_ForceToKillFocus",A.b([i.ga0()],r),q)
if(k.gd1()!==a)throw A.f(A.bE(B.bi,null,k.gb2(),B.h,null,null))},
f9(a){var s,r,q,p,o=this,n=null,m="\\r\\n|\\r|\\n",l=A.af("[\u2018\u2019\u201a\u2032]",!0,!1,!1)
l=A.bm(a,l,"'")
s=A.af("[\u201c\u201d\u201e\u2033]",!0,!1,!1)
l=A.bm(l,s,'"')
s=A.af("[\u2010-\u2015\u2212]",!0,!1,!1)
l=A.bm(l,s,"-")
s=A.af("[\xa0\u2000-\u200a\u202f]",!0,!1,!1)
l=A.bm(l,s," ")
s=A.af("[\xad\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]",!0,!1,!1)
l=A.bm(l,s,"")
l=A.bm(l,"\u2026","...")
s=A.af(m,!0,!1,!1)
r=o.gfR()?"\r":" "
q=A.bm(l,s,r)
if(o.gd1()===q)return
if(!o.hz(q)){l=o.gju()?B.dj:B.bj
throw A.f(A.bE(l,n,o.gb2(),B.h,n,n))}p=o.geX()
if(p!=null&&new A.cY(q).gl(0)>p)throw A.f(A.bE(B.dk,n,o.gb2(),B.h,p,n))
o.dQ(q)
l=o.a
l.a.j("FORM_ForceToKillFocus",A.b([l.ga0()],t.a),t.S)
l=o.gd1()
s=A.af(m,!0,!1,!1)
l=A.bm(l,s,"\n")
s=A.af(m,!0,!1,!1)
if(l!==A.bm(q,s,"\n"))throw A.f(A.bE(B.dl,n,o.gb2(),B.h,n,n))},
hz(a){var s,r,q,p=new A.mF()
if(new A.cY(a).J(0,new A.mA(p)))return!1
s=t.mO
r=s.i("N<e.E>")
q=A.aS(new A.N(new A.cY(a),s.i("k(e.E)").a(new A.mB(p)),r),r.i("e.E"))
if(q.a===0)return!0
p=new A.mD(this)
return q.Y(0,new A.mC(p.$1(" "),p))}}
A.mM.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldName",A.b([r.ga0(),s.e,a,b],t.a),t.S)},
$S:11}
A.mO.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldExportValue",A.b([r.ga0(),s.e,a,b],t.a),t.S)},
$S:11}
A.mN.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetOptionLabel",A.b([r.ga0(),s.e,this.b,a,b],t.a),t.S)},
$S:11}
A.mP.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FPDFAnnot_GetFormFieldValue",A.b([r.ga0(),s.e,a,b],t.a),t.S)},
$S:11}
A.mL.prototype={
$1(a){var s,r=this.a,q=r.a,p=q.a
if(p.j("FPDFAnnot_GetFontSize",A.b([q.ga0(),r.e,a],t.a),t.S)===0)return null
s=B.a.gd5(A.bG(p,a,1))
return s>0?s:null},
$S:102}
A.mG.prototype={
$1(a){var s=this.a
return s.a.a.j("FPDFAnnot_HasKey",A.b([s.e,a],t.a),t.S)},
$S:1}
A.mI.prototype={
$1(a){var s=this.a
return A.ap(s.a.a,4,new A.mH(s,a),t.I)},
$S:50}
A.mH.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.j("FPDFAnnot_GetNumberValue",A.b([r.e,this.b,a],t.a),t.S)===0)return null
s=B.c.B(B.a.gd5(A.bG(q,a,1)))
return s>0?s:null},
$S:50}
A.mJ.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.j("FORM_GetFocusedText",A.b([r.ga0(),s.b,a,b],t.a),t.S)},
$S:11}
A.mK.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FORM_ReplaceSelection",A.b([r.ga0(),s.b,a],t.a),t.n)},
$S:2}
A.mF.prototype={
$1(a){return a<127},
$S:0}
A.mA.prototype={
$1(a){var s
A.m(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:0}
A.mB.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.mD.prototype={
$1(a){var s,r=this.a
r.dQ(a)
s=r.a
s.a.j("FORM_ForceToKillFocus",A.b([s.ga0()],t.a),t.S)
return A.xB(s,new A.mE(r))},
$S:117}
A.mE.prototype={
$1(a){var s=this.a,r=s.a
return r.a.j("FPDF_FFLDraw",A.b([r.ga0(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:2}
A.mC.prototype={
$1(a){return!A.y4(this.a,this.b.$1(A.c6(A.m(a))))},
$S:0}
A.qx.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.rE(p,a))return
s=t.a
r=t.n
p.j("FORM_OnAfterLoadPage",A.b([a,q.ga0()],s),r)
try{this.b.$1(a)}finally{p.j("FORM_ForceToKillFocus",A.b([q.ga0()],s),t.S)
p.j("FORM_OnBeforeClosePage",A.b([a,q.ga0()],s),r)}},
$S:2}
A.tm.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.b([],t.ke),n=a.a,m=a.b,l=t.a,k=t.S
if(n.j("FPDF_GetFormType",A.b([m],l),k)===0)return o
for(s=this.a,r=0;r<n.j(q,A.b([m],l),k);++r){if(!a.cR(r))continue
A.uO(a,r,new A.tk(s,a,r,o))}r=p.a=0
for(;;){if(!(r<n.j(q,A.b([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.D(o[s].h(0,"page"),r))break A
A.uO(a,r,new A.tl(p,a,r,o))}++r}return o},
$S:55}
A.tk.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.uB(s.b,a,q,new A.tj(s.d,q,r,A.aY(r,a)))},
$S:2}
A.tj.prototype={
$1(a){var s,r,q,p=this,o=a.gb2(),n=a.f,m=B.m.h(0,n)
m.toString
s=A.uP(p.c,a.e,p.d)
r=a.gd1()
q=B.m.h(0,n)
q.toString
if(q!=="checkBox"){n=B.m.h(0,n)
n.toString
n=n==="radioButton"}else n=!0
n=n&&a.ge3()
B.a.p(p.a,A.ae(["id",""+a.c+":"+a.d,"name",o,"kind",m,"page",p.b,"rect",s,"value",r,"isChecked",n,"tickValue",a.gjR(),"options",a.ge8(),"isReadOnly",a.ge5(),"isMultiline",a.gfR(),"fontSize",a.gje()],t.N,t.X))},
$S:31}
A.tl.prototype={
$1(a){var s=this
A.uB(s.b,a,s.c,new A.ti(s.a,s.d))},
$S:2}
A.ti.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.m.h(0,a.f)
s.toString
if(s==="text"){s=a.geX()
if(s==null)s=a.i6("T")?null:a.io()}else s=null
r.m(0,"maxLength",s)
return s},
$S:31}
A.rc.prototype={
$1(a){return isFinite(A.a5(a))},
$S:10}
A.rf.prototype={
$1$1(a,b){var s=this
b.i("0(W)").a(a)
return A.ak(A.ax(s.a,s.b),new A.rg(s.c,s.d,a,b),b)},
$1(a){return this.$1$1(a,t.z)},
$S:125}
A.rg.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.c0)
s=this.a
if(s.length!==0)A.AG(a,s)
a.e_()
s=this.b
new A.a8(s,A.h(s).i("a8<1>")).a4(0,a.giV())
return this.c.$1(a)},
$S(){return this.d.i("0(W)")}}
A.ri.prototype={
$2(a,b){var s,r,q,p,o=A.x(t.S,t.fu)
for(s=J.r(t.Y.a(b)),r=this.a;s.k();){q=s.gn()
p=r.h(0,q)
p.toString
o.m(0,q,A.zX(a,q,p))}return o},
$S:127}
A.rl.prototype={
$1$onTop(a){var s=this,r=s.a,q=r.$1$1(new A.rn(s.b,t.nO.a(a),s.c),t.gm),p=q.a,o=q.b
return new A.v(s.d.length===0?p:A.y3(p,new A.ro(r),!1),o)},
$S:128}
A.rn.prototype={
$1(a){var s,r,q=this,p=q.b
if(p.gL(p)){s=q.c
s=new A.a8(s,A.h(s).i("a8<1>"))}else s=p
r=q.a.$2(a,s)
A.An(a,q.c,p)
a.e_()
return new A.v(a.az(),r)},
$S:130}
A.ro.prototype={
$0(){return this.a.$1$1(new A.rm(),t.p)},
$S:24}
A.rm.prototype={
$1(a){return a.az()},
$S:13}
A.rj.prototype={
$2(a,b){t.Y.a(b)
return A.ak(A.ax(this.a,new A.ba(a,this.b.b)),new A.rk(this.c,b),t.e5)},
$S:135}
A.rk.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:49}
A.rh.prototype={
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
if(A.xL(r,p)){s=s.h(0,a)
s.toString
r=this.c.h(0,a)
r.toString
q=q.a.h(0,a)
q.toString
q=s.fN(r,q)
s=q}else s=!0
return s},
$S:0}
A.rd.prototype={
$1(a){return this.a.$2(a,this.b)},
$S:49}
A.re.prototype={
$2(a,b){var s,r
A.m(a)
t.fu.a(b)
s=this.b.h(0,a)
s.toString
r=this.a.b.h(0,a)
r.toString
if(b.fN(s,r))throw A.f(A.bE(B.dm,null,null,B.h,null,a+1))},
$S:141}
A.aO.prototype={
hp(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.Z(b,new A.lJ(a),t.V),f=A.hl(a,b,!0)
for(s=c.length,r=this.a,q=f.length,p=0;o=c.length,p<o;c.length===s||(0,A.u)(c),++p){for(o=A.uM(g,c[p].b,1),n=o.length,m=0,l=0;l<n;++l){k=o[l]
j=k.a
i=k.b
for(h=j;h<i;++h){if(!(h>=0&&h<q))return A.a(f,h)
m=m*31+f[h]&1073741823}}B.a.p(r,m)}for(p=0;p<c.length;c.length===o||(0,A.u)(c),++p)for(s=A.uM(g,c[p].b,1),r=s.length,l=0;l<s.length;s.length===r||(0,A.u)(s),++l){q=s[l]
B.e.aE(f,q.a,q.b,0)}s=A.v2(f)
this.b!==$&&A.dU()
this.b=s},
fN(a,b){t.jK.a(a)
return A.cO(a.length,t.S).J(0,new A.lK(this,a,b))}}
A.lJ.prototype={
$1(a){return A.aY(this.a.a,a)},
$S:26}
A.lK.prototype={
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
A.mT.prototype={
$2(a,b){var s,r,q,p,o,n
A.m(a)
t.jK.a(b)
for(p=J.r(b),o=this.a,n=this.b;p.k();){s=p.gn()
r=null
q=s
r=q.c
if(o.h(0,r)==null)o.m(0,r,A.xV(n,r))}A.Ap(n,a,b,o,this.c.u(0,a))},
$S:145}
A.ng.prototype={
$1(a){var s=this
A.uB(s.a,a,s.b,new A.nf(s.c,s.d,s.e))},
$S:2}
A.nf.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.h(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.ge5())A.q(A.bE(B.dg,null,a.gb2(),B.h,null,null))
q=r.b
p=r.c
r=a.f
o=B.m.h(0,r)
o.toString
if(o!=="checkBox"){o=B.m.h(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.q(A.f1('"'+a.gb2()+'" can only be ticked or not.'))
a.iz(p)}else{if(q==null)A.q(A.f1('"'+a.gb2()+'" needs text.'))
o=B.m.h(0,r)
o.toString
if(o!=="comboBox"){r=B.m.h(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.hB(q)
else a.f9(q)}}catch(n){r=A.az(n)
if(r instanceof A.P){s=r
if(s.a!==B.bj)throw A.f(s.fv(A.b([a.gjn()],t.s)))
this.c.m(0,l,s)}else throw n}m.ai(0,l)},
$S:31}
A.mV.prototype={
$1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.a,a=b.a,a0=A.aY(a,a1)
for(s=J.r(d.b),r=d.d,q=t.a,p=t.n,o=!d.c,n=!0;s.k();){m=s.gn()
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
e=a0.bC(f,i,h,g)
if(!o||A.wF(a,a1,a0,l,!1).length!==0){m=r.h(0,k)
m.toString
A.xJ(b,a1,m,e)}else{m=r.h(0,k)
m.toString
a.j("FPDFPage_InsertObject",A.b([a1,A.pa(a,m,e)],q),p)
n=!1}}if(!n)if(a.j("FPDFPage_GenerateContent",A.b([a1],q),t.S)===0)A.q(B.E)},
$S:5}
A.o_.prototype={
$1(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=this.a,a1=a0.a,a2=A.aY(a1,a4),a3=A.b([],t.hV)
for(s=this.b,r=J.a7(s),q=r.gq(s);q.k();){p=q.gn()
for(o=A.wF(a1,a4,a2,p.b,!0),n=o.length,m=0;m<o.length;o.length===n||(0,A.u)(o),++m){l=o[m]
k=l.b
if(p.jj(k))a3.push(new A.v(l.a,k))}}if(a3.length===0)return B.L
j=A.uT(a0,a4,0,!0)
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
a1.j("FPDFPage_InsertObject",A.b([a4,A.pa(a1,o,a2.bC(d,g,f,e))],q),p)}c=A.uT(a0,a4,0,!0)
a0=A.Y(t.S)
for(a1=a3.length,m=0;m<a3.length;a3.length===a1||(0,A.u)(a3),++m){s=a3[m]
b=A.uM(a2,s.b,-1)
if(b.length!==0&&B.a.Y(b,new A.nZ(j,c)))a0.p(0,s.a)}return a0},
$S:150}
A.nZ.prototype={
$1(a){return A.Bx(this.a,this.b,t.m.a(a))},
$S:48}
A.pK.prototype={
$1(a){return B.c.B(B.c.a_(a,0,600))},
$S:35}
A.hG.prototype={}
A.tH.prototype={
$1(a){return!this.a.u(0,A.m(a))},
$S:0}
A.tJ.prototype={
$1(a){A.m(a)
return this.a.bx(this.b).u(0,A.cB(this.c.h(0,a)))},
$S:0}
A.tG.prototype={
$2(a,b){t.G.a(b)
if(!(a instanceof A.y))return b
this.a.m(0,a.a,b)
return a},
$S:76}
A.tK.prototype={
$2(a,b){var s,r,q,p
t.Y.a(b)
s=[]
for(r=A.aS(A.pc(this.a,a),t.S),r.A(0,b),r=A.aN(r,r.r,A.h(r).c),q=r.$ti.c;r.k();){p=r.d
s.push(new A.y(p==null?q.a(p):p))}return s},
$S:163}
A.tI.prototype={
$1(a){return!this.a.$1(A.m(a))},
$S:0}
A.oZ.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return J.D((t.G.b(s)?s:B.A).h(0,"Type"),"/OCG")},
$S:0}
A.P.prototype={
fv(a){var s=this
return new A.P(s.a,s.b,s.c,s.d,t.bF.a(a),s.f)},
C(a){var s=this,r=s.f
if(r==null)r=s.c
if(r==null)r=s.b
return s.a.b+" "+A.O(r==null?"":r)}}
A.ba.prototype={}
A.W.prototype={
ga0(){var s,r,q,p,o=this,n=o.e
if(n===0){n=o.a
s=n.cE(512)
r=n.ao(s,4)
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
e_(){var s,r,q,p,o=this.e
if(o!==0){s=this.a
r=t.a
q=t.n
s.j("FPDFDOC_ExitFormFillEnvironment",A.b([o],r),q)
p=s.b.ai(0,o)
if(p!=null)s.j("free",A.b([p],r),q)}this.e=0},
cc(a){A.m(a)
if(a<0||a>=this.a.j("FPDF_GetPageCount",A.b([this.b],t.a),t.S))throw A.f(A.f1("There is no page "+(a+1)+"."))},
Z(a,b,c){var s,r,q,p
c.i("0(c)").a(b)
r=this.a
q=t.a
s=r.j("FPDF_LoadPage",A.b([this.b,a],q),t.S)
if(J.D(s,0))throw A.f(A.bE(B.dP,null,null,B.h,null,a+1))
try{p=b.$1(s)
return p}finally{r.j("FPDF_ClosePage",A.b([A.m(s)],q),t.n)}},
cR(a){return A.ap(this.a,8,new A.jQ(this,a),t.y)},
iU(a){var s=this.a,r=t.a,q=s.j("FPDF_LoadPage",A.b([this.b,a],r),t.S)
if(q===0)return!1
s.j("FPDF_ClosePage",A.b([q],r),t.n)
return!0},
bX(a){var s,r,q=this.a,p=this.b,o=q.eg(p,a)
if(o==null)throw A.f(B.I)
s=t.a
r=t.S
if(q.j("FPDF_GetFormType",A.b([p],s),r)===3&&!A.B8(o))throw A.f(B.bJ)
if(!a&&q.j("FPDF_GetSecurityHandlerRevision",A.b([p],s),r)>=0)this.hA(o)
return o},
az(){return this.bX(!1)},
hA(a){var s,r=this,q=null
try{q=A.ak(A.ax(r.a,new A.ba(a,r.d)),new A.jP(r),t.I)}catch(s){if(!(A.az(s) instanceof A.P))throw s}if(J.D(q,r.a.j("FPDF_GetDocPermissions",A.b([r.b],t.a),t.S)))return
throw A.f(B.c5)},
bv(){var s,r,q,p,o=this
o.e_()
s=o.a
r=t.a
q=t.n
s.j("FPDF_CloseDocument",A.b([o.b],r),q)
p=o.c
if(p!==0)s.j("free",A.b([p],r),q)}}
A.jO.prototype={
$1(a){return this.a.j("FPDF_LoadMemDocument64",A.b([this.b,this.c.length,a],t.a),t.S)},
$S:1}
A.jQ.prototype={
$1(a){var s=this.a
return s.a.j("FPDF_GetPageSizeByIndexF",A.b([s.b,this.b,a],t.a),t.S)!==0},
$S:0}
A.jP.prototype={
$1(a){return this.a.a.j("FPDF_GetDocPermissions",A.b([a.b],t.a),t.S)},
$S:75}
A.tn.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.j("FPDF_GetPageBoundingBox",A.b([j,a],i),h)===0)throw A.f(B.c_)
s=A.bG(k,a,4)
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
return new A.bT(m,n,o,p,B.b.af(k.j("FPDFPage_GetRotation",A.b([j],i),h),4))},
$S:26}
A.rM.prototype={
$1(a0){var s="FPDF_GetDocPermissions",r=this.a,q=a0.b,p=t.a,o=t.S,n=r.j("FPDF_GetSecurityHandlerRevision",A.b([q],p),o),m=n>=0,l=new A.rN(m,r.j(s,A.b([q],p),o)),k=a0.a,j=k.j("FPDF_GetPageCount",A.b([q],p),o),i=k.j("FPDF_GetFormType",A.b([q],p),o),h=B.b.a_(r.j("FPDF_GetSignatureCount",A.b([q],p),o),0,1048576),g=n>=3,f=l.$1(g?1032:8),e=l.$1(8),d=l.$1(g?288:32),c=A.xu(a0),b=l.$1(16),a=A.iQ(a0,k.j(s,A.b([q],p),o))
l=l.$1(32)
o=A.iQ(a0,k.j("FPDF_GetDocUserPermissions",A.b([q],p),o))
if(m){q=this.b
r=q.b!=null&&A.BW(r,q)}else r=!1
q=A.CZ(a0)
p=this.b.a
p=A.Bm(p)||A.B5(p)
return A.ae(["pageCount",j,"isEncrypted",m,"isDynamicForm",i===2,"certificateSignatures",h,"allowsArranging",f,"allowsChanging",e,"allowsFilling",d,"allowsPrinting",c,"allowsCopying",b,"allowsNewPassword",!a,"allowsCommenting",l,"limitsReaders",o,"needsPassword",r,"damagedPages",q,"isIncomplete",p],t.N,t.X)},
$S:47}
A.rN.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:0}
A.b3.prototype={
gfP(){return A.cO(this.b*this.c,t.S).Y(0,new A.jY(this))}}
A.jY.prototype={
$1(a){var s=this.a.a,r=A.m(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.rK.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.ao(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bc()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.O()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.cE(k,r,q[p])
p=i
if(typeof p!=="number")return p.O()
q=h.c
r=i
if(typeof r!=="number")return r.O();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.cE(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.O()
J.cE(k,r+2,B.e.h(h.c,i))
r=i
if(typeof r!=="number")return r.O()
q=h.c
p=i
if(typeof p!=="number")return p.O()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.cE(k,r+3,q[p])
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
if(J.D(s,0))throw A.f(B.bV)
try{if(m.j("FPDFImageObj_SetBitmap",A.b([0,0,n.d,A.m(s)],q),p)===0)throw A.f(B.X)}finally{m.j("FPDFBitmap_Destroy",A.b([A.m(s)],q),t.n)}},
$S:5}
A.rL.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.t5.prototype={
$1(a){var s,r=this.a,q=r.a,p=a.b,o=t.a,n=t.S
q.j("FPDF_ClosePage",A.b([q.j("FPDFPage_New",A.b([p,0,1,1],o),n)],o),t.n)
a.Z(0,new A.t4(a,this.b,q),t.P)
s=q.j("FPDF_NewXObjectFromPage",A.b([r.b,p,0],o),n)
if(s===0)throw A.f(B.X)
return s},
$S:75}
A.t4.prototype={
$1(a){A.xK(this.a,a,this.b,B.b6)
if(this.c.j("FPDFPage_GenerateContent",A.b([a],t.a),t.S)===0)A.q(B.E)},
$S:5}
A.pb.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.rJ.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.qH.prototype={
$1(a){var s=this.a
s.j("FPDFAnnot_GetRect",A.b([this.b,a],t.a),t.S)
return A.bG(s,a,4)},
$S:12}
A.rF.prototype={
$1(a){return A.iW(this.a,this.b,A.m(a))},
$S:0}
A.rw.prototype={
$1(a){return A.rE(this.a,a)},
$S:0}
A.rx.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.a,l=n.b,k=n.c,j=t.S
A.jX(m,A.b([l],t.t),new A.rs(m,a,k),j)
q=n.d
p=t.P
a.Z(0,new A.rt(m,q),p)
s=a.Z(0,new A.ru(m),t.V)
o=t.a
r=m.j("FPDF_NewXObjectFromPage",A.b([k.b,a.b,0],o),j)
if(J.D(r,0))throw A.f(B.aS)
try{k.Z(l,new A.rv(q,m,r,s),p)}finally{m.j("FPDF_CloseXObject",A.b([A.m(r)],o),t.n)}},
$S:46}
A.rs.prototype={
$1(a){return this.a.j("FPDF_ImportPagesByIndex",A.b([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:1}
A.rt.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.uL(n,a,new A.rr(this.b,n,a))
for(s=t.a,r=t.S,q=n.j("FPDFPage_CountObjects",A.b([a],s),r)-1,p=t.n;q>=0;--q){o=n.j("FPDFPage_GetObject",A.b([a,q],s),r)
if(n.j("FPDFPage_RemoveObject",A.b([a,o],s),r)!==0)n.j("FPDFPageObj_Destroy",A.b([o],s),p)}if(n.j("FPDFPage_GenerateContent",A.b([a],s),r)===0)A.q(B.E)
if(n.j("FPDFPage_Flatten",A.b([a,0],s),r)===0)throw A.f(B.aS)
n.j("FPDFPage_SetRotation",A.b([a,0],s),p)},
$S:5}
A.rr.prototype={
$1(a){var s=this.a
return s==null?!A.iW(this.b,this.c,a):!s.u(0,a)},
$S:0}
A.ru.prototype={
$1(a){return A.aY(this.a,a)},
$S:26}
A.rv.prototype={
$1(a){var s,r,q,p=this,o=p.a,n=p.b
if(o==null)A.uL(n,a,new A.rp(n,a))
else A.wW(n,a,o)
o=t.a
r=t.S
s=n.j("FPDF_NewFormObjectFromXObject",A.b([p.c],o),r)
q=p.d
A.ib(n,A.b([1,0,0,1,q.a,q.b],t.u),new A.rq(n,s),r)
n.j("FPDFPage_InsertObject",A.b([a,A.m(s)],o),t.n)
if(n.j("FPDFPage_GenerateContent",A.b([a],o),r)===0)A.q(B.E)},
$S:5}
A.rp.prototype={
$1(a){return A.iW(this.a,this.b,a)},
$S:0}
A.rq.prototype={
$1(a){return this.a.j("FPDFPageObj_SetMatrix",A.b([this.b,a],t.a),t.S)},
$S:1}
A.qV.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this.a,f=A.aY(g,a),e=this.b,d=t.a,c=t.n
g.j("FORM_OnAfterLoadPage",A.b([a,e.ga0()],d),c)
s=A.b([],t.lU)
for(r=t.S,q=this.c,p=0;p<g.j("FPDFPage_GetAnnotCount",A.b([a],d),r);++p){o={}
if(A.iW(g,a,p)){n=q==null?null:q.u(0,p)
n=n===!1}else n=!0
if(n)continue
m=g.j("FPDFPage_GetAnnot",A.b([a,p],d),r)
o.a=o.b=null
l=A.uP(g,m,f)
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
n=new A.qW(Math.min(4,4000/Math.max(A.aW(j),A.aW(i))))
k=n.$1(j)
if(typeof k!=="number")return k.bc()
if(!(k<1)){k=n.$1(i)
if(typeof k!=="number")return k.bc()
k=k<1}else k=!0
if(k)continue
h=A.uS(g,n.$1(j),n.$1(i),new A.qT(o,n,f,g,e,a),!1)
if(!h.gfP())B.a.p(s,new A.v(h,f.bC(o.b,o.a,j,i)))}g.j("FORM_OnBeforeClosePage",A.b([a,e.ga0()],d),c)
return s},
$S:182}
A.qW.prototype={
$1(a){return B.c.au(a*this.a)},
$S:35}
A.qT.prototype={
$1(a){var s=this,r=s.b,q=s.c,p=r.$1(q.gbz()),o=r.$1(q.gbk())
q=s.a
s.d.j("FPDF_FFLDraw",A.b([s.e.ga0(),a,s.f,J.eE(r.$1(q.b)),J.eE(r.$1(q.a)),p,o,0,0],t.a),t.n)},
$S:2}
A.qU.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a,j=l.b
if(k==null)A.uL(j,a,new A.qS(j,a))
else A.wW(j,a,k)
for(k=J.r(l.c),q=t.a,p=t.n,o=l.d;k.k();){n=k.gn()
s=null
m=n.a
s=n.b
r=A.xV(o,m)
try{A.xJ(o,a,r,s)}finally{j.j("FPDF_CloseXObject",A.b([A.m(r)],q),p)}}},
$S:5}
A.qS.prototype={
$1(a){return A.iW(this.a,this.b,a)},
$S:0}
A.r9.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.j("FPDFPageObj_CreateNewRect",A.b([0,0,0,0],q),p),n=t.n
r.j("FPDFPage_InsertObject",A.b([a,o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.q(B.E)
if(r.j("FPDFPage_RemoveObject",A.b([a,o],q),p)!==0)r.j("FPDFPageObj_Destroy",A.b([o],q),n)
if(r.j(s,A.b([a],q),p)===0)A.q(B.E)},
$S:5}
A.tx.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:0}
A.r1.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(h.a){r=h.c
B.e.aE(h.b.ao(a,r),0,r,255)}r=h.b
q=h.d
p=h.e
o=t.a
s=r.j("FPDFBitmap_CreateEx",A.b([q,p,4,a,q*4],o),t.S)
if(J.D(s,0))throw A.f(B.ap)
try{h.f.$1(s)}finally{r.j("FPDFBitmap_Destroy",A.b([A.m(s)],o),t.n)}o=h.c
n=new Uint8Array(A.Q(r.ao(a,o)))
for(r=n.length,m=n.$flags|0,l=0;l<o;l+=4){if(!(l<r))return A.a(n,l)
k=n[l]
j=l+2
if(!(j<r))return A.a(n,j)
i=n[j]
m&2&&A.l(n)
n[l]=i
n[j]=k}return new A.b3(n,q,p)},
$S:23}
A.rP.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<1e4))return A.a(s,a)
return Math.abs(s[a]-this.b[a])<=1296},
$S:0}
A.r3.prototype={
$1(a){return A.uT(this.a,a,this.b,this.c)},
$S:45}
A.r2.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.j("FPDF_RenderPageBitmap",A.b([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.j("FPDF_GetFormType",A.b([r.b],n),t.S)!==0){q.j("FORM_OnAfterLoadPage",A.b([p,r.ga0()],n),m)
q.j("FPDF_FFLDraw",A.b([r.ga0(),a,p,0,0,600,600,o,0],n),m)
q.j("FORM_OnBeforeClosePage",A.b([p,r.ga0()],n),m)}},
$S:2}
A.r4.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.e.aE(p.ao(a,q),0,q,255)
r=t.a
s=p.j("FPDFBitmap_CreateEx",A.b([600,600,3,a,2400],r),t.S)
if(J.D(s,0))throw A.f(B.ap)
try{this.b.$1(s)}finally{p.j("FPDFBitmap_Destroy",A.b([A.m(s)],r),t.n)}return new Uint8Array(A.Q(p.ao(a,q)))},
$S:45}
A.qZ.prototype={
$1(a){var s
if(a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2)throw A.f(B.aq)
s=this.a
s.a4(0,new A.qY(a,s,this.b))
return a.az()},
$S:13}
A.qY.prototype={
$2(a,b){var s
A.m(a)
t.H.a(b)
s=this.a
s.cc(a)
if(this.b.a>1&&!s.cR(a))return
s.Z(a,new A.qX(this.c,a,b),t.o)},
$S:43}
A.qX.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Pattern matching error",c=this.a,b=this.c,a=A.aY(c,a5),a0=J.w(b),a1=a0.gl(b)===4,a2=e,a3=e,a4=e
if(a1){s=a0.h(b,0)
a2=a0.h(b,1)
a3=a0.h(b,2)
a4=a0.h(b,3)}else s=e
if(!a1)A.q(A.M(d))
r=Math.max(A.aW(s),0)
q=Math.max(A.aW(a2),0)
if(typeof s!=="number")return s.O()
if(typeof a3!=="number")return A.C(a3)
p=Math.min(s+a3,a.gbz())
if(typeof a2!=="number")return a2.O()
if(typeof a4!=="number")return A.C(a4)
o=Math.min(a2+a4,a.gbk())
a0=p-r
if(!(a0>=3&&o-q>=3))A.q(A.bE(B.dF,e,e,B.h,e,this.b+1))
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
if(!a1)A.q(A.M(d))
if(typeof j!=="number")return j.O()
if(typeof h!=="number")return A.C(h)
if(typeof l!=="number")return A.C(l)
g=j+h+l
if(typeof i!=="number")return i.O()
if(typeof m!=="number")return A.C(m)
if(typeof k!=="number")return A.C(k)
f=i+m+k
c.j("FPDFPage_SetCropBox",A.b([a5,Math.min(j,g),Math.min(i,f),Math.max(j,g),Math.max(i,f)],t.a),t.n)
return e},
$S:2}
A.dn.prototype={}
A.rb.prototype={
$1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a="FPDF_GetPageCount",a0={},a1=a5.a,a2=a5.b,a3=t.a,a4=t.S
if(a1.j("FPDF_GetFormType",A.b([a2],a3),a4)===2)throw A.f(B.aq)
a0.a=a0.b=null
q=A.v5(a5,b.a)
p=a0.b=q.a
a0.a=q.b
A.rA()
o=a1.j("FPDF_GetSecurityHandlerRevision",A.b([a2],a3),a4)>=0
s=o?A.bH(a5.az()):p
for(n=b.b,m=n.length,l=b.c,k=b.d,j=b.e,i=t.db,h=0;h<n.length;n.length===m||(0,A.u)(n),++h){g=n[h]
f=g.a
if(f<0||f>=a1.j(a,A.b([a2],a3),a4))A.q(A.f1("There is no page "+(f+1)+"."))
if(a0.a.length!==a1.j(a,A.b([a2],a3),a4))throw A.f(A.cA("The pages are not in order."))
e=a0.b
d=a0.a
if(!(f>=0&&f<d.length))return A.a(d,f)
l.m(0,f,a5.Z(f,new A.ra(a0,k,g,A.xh(e,d[f]),f,a5,s,j),i))}try{a1=a0.b
A.Du(j.c,j.b,s,a0.a,a1)}catch(c){a1=A.az(c)
if(a1 instanceof A.ar){r=a1
throw A.f(A.cA(r.a))}else throw c}return new A.v(s,o)},
$S:199}
A.ra.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=r.d,n=r.e,m=new A.dn(n,A.y9(q,a,A.eC(q,a),p.b,o),p.c)
p=r.a
s=p.b
p=p.a
if(!(n>=0&&n<p.length))return A.a(p,n)
A.wJ(r.f,a,o,s,r.r,p[n],m,r.w)
return A.uz(q,a,m)},
$S:28}
A.th.prototype={
$1(a){var s=t.f.a(a).h(0,"isLevel")
s.toString
return!A.bb(s)},
$S:78}
A.ne.prototype={
$1(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5={}
a5.a=null
l=A.v5(a6,a4.a)
a5.a=l.a
k=l.b
j=a4.b
if(!(j>=0&&j<k.length))return A.a(k,j)
s=k[j]
i=new A.il()
$.j1()
i.ei()
for(h=A.a0(a4.c,0,t.fl),g=J.r(h.a),f=h.b,h=new A.z(g,f,A.h(h).i("z<1>")),e=t.jY,d=t.S,c=t.X,b=a4.d,a=t.db;h.k();){a0={}
a1=h.c
a1=a1>=0?new A.v(f+a1,g.gn()):A.q(A.G())
a0.a=a0.b=null
a2=a1.b
a0.b=a2.b
a0.a=a2.a
if(a1.a>0&&i.gj5()>2000)return!0
try{r=A.xh(a5.a,s)
q=new A.iz(A.b([],e),A.x(d,c),A.zg())
p=a6.Z(j,new A.nc(a0,a5,b,j,r,a6,s,q),a)
A.uy(b,new A.ba(A.wE(a5.a,s,q),null),A.ae([0,p],d,a))
return!0}catch(a3){a0=A.az(a3)
if(a0 instanceof A.P){o=a0
if(o.a!==B.aj)return!0}else throw a3}}try{n=a6.Z(j,new A.nd(b,j),a)
q=A.wm()
q.b.m(0,s,a5.a.h(0,s))
m=q
A.uy(b,new A.ba(A.wE(a5.a,s,m),null),A.ae([0,n],d,a))
return!1}catch(a3){if(A.az(a3) instanceof A.P)return!0
else throw a3}},
$S:79}
A.nc.prototype={
$1(a){var s,r=this,q=r.c,p=A.eC(q,a),o=r.a,n=r.e,m=A.y9(q,a,p,o.b,n),l=A.b([],t.nQ)
if(J.eF(o.a))J.aQ(l,new A.eq(null,new A.b3(new Uint8Array(4),1,1),o.a))
s=new A.dn(r.d,m,l)
l=r.b.a
A.wJ(r.f,a,n,l,l,r.r,s,r.w)
return A.uz(q,a,s)},
$S:28}
A.nd.prototype={
$1(a){return A.uz(this.a,a,new A.dn(this.b,B.L,B.cE))},
$S:28}
A.n3.prototype={
$2(a,b){return B.dZ.u(0,A.am(a))},
$S:44}
A.iz.prototype={
aD(a,b,c){var s,r,q,p=null
t.G.a(b)
s=this.a
t.L.a(c)
r=c.length
q=A.jS(B.U,r<32768?r+64:p)
B.eM.j7(A.jw(c,B.G,p,p),q,p,!1,15)
B.a.p(s,new A.em(q.bW(),b))
return new A.y(-s.length)}}
A.ni.prototype={
$1(a){A.m(a)
return a<0||a>=this.a.length},
$S:0}
A.no.prototype={
$1(a){var s=A.x(t.N,t.X),r=this.b.h(0,a)
if(r instanceof A.y)r=this.a.h(0,r.a)
if(t.G.b(r))s.A(0,r)
return s},
$S:81}
A.nj.prototype={
$1(a){return B.c.aF(A.a5(a),4)},
$S:19}
A.nk.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
t.ms.a(a)
s=g.a
r=g.c
do q="NewText"+s.a++
while(r.v(q))
s=t.N
p=A.x(s,t.a4)
for(o=a.c,n=A.aS(o,s),n=A.aN(n,n.r,A.h(n).c),m=g.d,l=t.X,k=n.$ti.c;n.k();){j=n.d
if(j==null)j=k.a(j)
p.m(0,j,m.aD(0,A.x(s,l),B.p.ae(j)))}g.b.a=!0
n=A.bu(a.a,s,l)
k=A.x(s,t.ls)
for(o=A.a0(o,0,s),j=J.r(o.a),i=o.b,o=new A.z(j,i,A.h(o).i("z<1>"));o.k();){h=o.c
h=h>=0?new A.v(i+h,j.gn()):A.q(A.G())
k.m(0,"u"+(h.a+1),p.h(0,h.b))}n.m(0,"CharProcs",k)
n.m(0,"ToUnicode",m.aD(0,A.x(s,l),a.b))
r.m(0,q,n)
return q},
$S:83}
A.nl.prototype={
$0(){var s=this
return A.Dy(s.a,s.b,s.c.b,s.d)},
$S:84}
A.pd.prototype={
$1(a){var s,r
A.m(a)
s=this.a.a
r=s.gb6()
if(!(a>=0&&a<r.length))return A.a(r,a)
return A.xN(s,r[a])},
$S:0}
A.p6.prototype={
$1(a){var s
A.m(a)
s=this.a.a.gb6()
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
$S:85}
A.p7.prototype={
$1(a){t.a7.a(a)
return a.a==="BDC"&&a.b.length>1},
$S:86}
A.p8.prototype={
$1(a){var s
if(a.a==="BDC"){s=A.jA(a.b,t.A)
s=(s==null?null:s.a)===B.K}else s=!1
if(s){s=B.a.gH(a.b)
s=B.f.aB(B.k.ad(A.a2(this.a.a.a,s.b,s.c)),1)}else s=null
return s},
$S:87}
A.mU.prototype={
$1(a){return A.m(a)<255},
$S:0}
A.qB.prototype={
$1(a){return A.m(a)!==this.a.a},
$S:0}
A.qC.prototype={
$2(a,b){var s=t.cV
return s.a(a).b-s.a(b).b},
$S:88}
A.qA.prototype={
$1(a){return this.a.v(B.f.aB(A.am(a),1))},
$S:39}
A.p4.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
s=this.b
a.Z(0,new A.p3(s,o),t.P)
m=A.bH(a.az())
o=m.h(0,B.a.gD(A.xW(m)))
o.toString
r=t.f
o=r.a(o).h(0,"Annots")
q=o instanceof A.y?m.h(0,o.a):o
q.toString
o=t.j
o.a(q)
n=this.c.b
l=A.h(n).i("a8<1>")
k=A.aS(new A.a8(n,l),l.i("e.E"))
l=A.b([],t.gY)
for(q=J.r(q),n=m.b,j=m.a;q.k();){i=q.gn()
if(i instanceof A.y){h=i.a
if(n.v(h)){h=n.h(0,h)
h.toString
h=new A.a3(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b}else h=i
h.toString
g=r.a(h).h(0,"AP")
if(g instanceof A.y){h=g.a
if(n.v(h)){h=n.h(0,h)
h.toString
h=new A.a3(j,h)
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
h=new A.a3(j,h)
h.t()
h.t()
h.t()
h=h.V()}else h=b
h.toString
c=r.a(h).h(0,"Filter")
if(c instanceof A.y){h=c.a
if(n.v(h)){h=n.h(0,h)
h.toString
h=new A.a3(j,h)
h.t()
h.t()
h.t()
h=h.V()
c=h}else c=b}h=m.bL(f)
d=[]
if(o.b(c))B.a.A(d,c)
else if(c!=null)d.push(c)
d.push("/ASCIIHexDecode")
d.push("/FlateDecode")
l.push(new A.eo(h,d,f))}}if(l.length!==s.length)throw A.f(B.I)
return l},
$S:90}
A.p3.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(p=this.a,o=p.length,n=this.b,m=t.a,l=t.n,k=t.u,j=t.S,i=0;i<p.length;p.length===o||(0,A.u)(p),++i){s=p[i]
r=n.j("FPDFPage_CreateAnnot",A.b([a,13],m),j)
if(J.D(r,0))throw A.f(B.I)
try{if(!J.D(A.ck(n,J.bP(B.C.gK(new Float32Array(A.Q(A.b([0,1,1,0],k))))),new A.p1(n,r),j),0)){h=A.t(new A.aB(A.As(s.a)),j)
h.push(0)
g=!J.D(A.ck(n,J.bP(B.u.gK(new Uint16Array(A.Q(h)))),new A.p2(n,r),j),0)}else g=!1
q=g
if(!q)throw A.f(B.I)}finally{n.j("FPDFPage_CloseAnnot",A.b([A.m(r)],m),l)}}},
$S:5}
A.p1.prototype={
$1(a){return this.a.j("FPDFAnnot_SetRect",A.b([this.b,a],t.a),t.S)},
$S:1}
A.p2.prototype={
$1(a){return this.a.j("FPDFAnnot_SetAP",A.b([this.b,0,a],t.a),t.S)},
$S:1}
A.nE.prototype={
$1(a){this.a.a4(0,new A.nD(a,this.b))},
$S:36}
A.nD.prototype={
$2(a,b){this.a.Z(A.m(a),new A.nC(this.b,t.db.a(b)),t.P)},
$S:91}
A.nC.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this.a,j=t.a,i=t.S,h=k.j("FPDFPage_CountObjects",A.b([a],j),i),g=this.b,f=J.w(g)
if(h!==f.gl(g))throw A.f(A.cA(""+h+" objects instead of "+f.gl(g)))
for(g=A.a0(g,0,t.nR),f=J.r(g.a),s=g.b,g=new A.z(f,s,A.h(g).i("z<1>"));g.k();){r=g.c
r=r>=0?new A.v(s+r,f.gn()):A.q(A.G())
q=r.a
p=r.b
r=k.j("FPDFPage_GetObject",A.b([a,q],j),i)
o=k.j("FPDFPageObj_GetType",A.b([r],j),i)
r=A.bO(k,r)
if(o===p.b){n=p.a
A:{if(n==null){o=!0
break A}m={}
m.a=null
m.a=n
o=A.cO(4,i).Y(0,new A.nB(m,new A.d1(r,o)))
break A}l=o}else l=!1
if(!l)throw A.f(A.cA("Object "+q+" is at "+A.O(r)+" and not "+A.O(p.a)))}},
$S:5}
A.nB.prototype={
$1(a){A.m(a)
return Math.abs(J.X(this.b.a,a)-J.X(this.a.a,a))<0.2},
$S:0}
A.r8.prototype={
$1(a){var s=this,r=s.a
a.cc(r)
return a.Z(r,new A.r6(s.b,s.c,s.d,s.e,a),t.C)},
$S:38}
A.r6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i=this,h={},g=i.a,f=A.eC(g,a)
for(s=i.b,s=A.aN(s,s.r,A.h(s).c),r=t.a,q=t.S,p=s.$ti.c,o=t.n;s.k();){n=s.d
if(n==null)n=p.a(n)
if(n<0||n>=f.length)throw A.f(B.aV)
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
j=l[3]}if(!r)throw A.f(A.M("Pattern matching error"))
s=new A.r7(i.d)
return A.uS(g,Math.max(1,A.aW(s.$1(k))),Math.max(1,A.aW(s.$1(j))),new A.r5(h,s,m,g,a,i.e),!0)},
$S:23}
A.r7.prototype={
$1(a){return B.c.au(a*this.a)},
$S:35}
A.r5.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.$1(l.gbz()),j=m.$1(l.gbk())
l=n.d
s=n.e
r=n.a
q=t.a
p=t.n
l.j("FPDF_RenderPageBitmap",A.b([a,s,J.eE(m.$1(r.b)),J.eE(m.$1(r.a)),k,j,0,1],q),p)
o=n.f
if(o.a.j("FPDF_GetFormType",A.b([o.b],q),t.S)!==0){l.j("FORM_OnAfterLoadPage",A.b([s,o.ga0()],q),p)
l.j("FPDF_FFLDraw",A.b([o.ga0(),a,s,J.eE(m.$1(r.b)),J.eE(m.$1(r.a)),k,j,0,0],q),p)
l.j("FORM_OnBeforeClosePage",A.b([s,o.ga0()],q),p)}},
$S:2}
A.bT.prototype={
bn(a,b){var s,r=this
switch(B.b.af(r.e,4)){case 0:s=new A.v(r.a+a,r.d-b)
break
case 1:s=new A.v(r.a+b,r.b+a)
break
case 2:s=new A.v(r.c-a,r.b+b)
break
default:s=new A.v(r.c-b,r.d-a)
break}return s},
aR(a,b){var s,r=this
switch(B.b.af(r.e,4)){case 0:s=new A.v(a-r.a,r.d-b)
break
case 1:s=new A.v(b-r.b,a-r.a)
break
case 2:s=new A.v(r.c-a,b-r.b)
break
default:s=new A.v(r.d-b,r.c-a)
break}return s},
gbz(){var s=this
return(s.e&1)===0?s.c-s.a:s.d-s.b},
gbk(){var s=this
return(s.e&1)===0?s.d-s.b:s.c-s.a},
by(a,b,c,d){var s=this.aR(a,b),r=s.a,q=s.b,p=this.aR(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.b([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)},
bC(a,b,c,d){var s=b+d,r=this.bn(a,s),q=r.a,p=r.b,o=this.bn(a+c,s),n=this.bn(a,b)
return A.b([o.a-q,o.b-p,n.a-q,n.b-p,q,p],t.u)}}
A.qI.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetBounds",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0?B.cn:A.bG(s,a,4)},
$S:12}
A.t3.prototype={
$1(a){var s=this.a
return s.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)===0?B.cI:A.bG(s,a,6)},
$S:12}
A.rz.prototype={
$1(a){var s=this.a
return s.j("FPDFTextObj_GetFontSize",A.b([this.b,a],t.a),t.S)===0?0:B.a.gd5(A.bG(s,a,1))},
$S:30}
A.ql.prototype={
$1(a){var s,r,q,p,o,n,m,l=null
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
r=A.bO(this.a,s[a])
s=J.w(r)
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
if(typeof o!=="number")return A.C(o)
if(typeof p!=="number")return p.O()
if(typeof n!=="number")return A.C(n)
return B.a.J(this.c,new A.qk((m+o)/2,(p+n)/2))},
$S:0}
A.qk.prototype={
$1(a){var s,r,q
t.H.a(a)
s=this.a
r=J.w(a)
q=!1
if(s>=r.h(a,0))if(s<=r.h(a,2)){s=this.b
s=s>=r.h(a,1)&&s<=r.h(a,3)}else s=q
else s=q
return s},
$S:17}
A.nK.prototype={
$1(a){var s
A.m(a)
s=this.b
if(!(a>=0&&a<s.length))return A.a(s,a)
return this.a.j("FPDFPageObj_GetType",A.b([s[a]],t.a),t.S)===1},
$S:0}
A.nN.prototype={
$1(a){var s,r,q,p,o,n,m
t.mI.a(a)
s=A.b([],t.w)
r=this.a
if(r==null)r=B.a6
q=r.length
p=t.B
o=0
for(;o<r.length;r.length===q||(0,A.u)(r),++o){n=r[o].a
m=J.a7(n)
if(m.J(n,a)){m=A.t(m.bp(n,a),p)
s.push(A.uj(m))}}return s},
$S:95}
A.nL.prototype={
$1(a){return!this.a.u(0,t.B.a(a).a)},
$S:8}
A.nM.prototype={
$1(a){return this.a.u(0,t.B.a(a).a)},
$S:8}
A.ty.prototype={
$2(a,b){A.m(a)
t.ov.a(b)
if(!this.a.u(0,a)&&!A.Bl(this.b,a))B.a.p(this.c,b)},
$S:97}
A.rQ.prototype={
$1(a){var s,r
A.m(a)
s=this.a.b
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.c
if(!(a<r.length))return A.a(r,a)
return s.b===(this.b.j("FPDFPageObj_GetType",A.b([r[a]],t.a),t.S)===1)},
$S:0}
A.ow.prototype={
$1(a){var s,r,q
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1)return!1
r=A.dR(this.b,A.bO(s,a))
if(r!=null){s=r.length
if(2>=s)return A.a(r,2)
q=r[2]
if(3>=s)return A.a(r,3)
q=q*r[3]>this.c*0.8
s=q}else s=!1
return s},
$S:0}
A.tr.prototype={
$1(a){var s,r,q={},p=this.a
a.cc(p)
q.a=null
try{s=q.a=a.a.j("FPDF_GetFormType",A.b([a.b],t.a),t.S)===2?null:A.AS(a,this.b,p)}catch(r){if(A.az(r) instanceof A.c9)return B.T
else throw r}if(s!=null&&s.b.length>2e4)return B.T
return a.Z(p,new A.tq(q,this.c),t.G)},
$S:47}
A.tq.prototype={
$1(b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="FPDFPageObj_GetType",a7="leavesWords",a8=this.b,a9=A.aY(a8,b3),b0=A.eC(a8,b3),b1=this.a,b2=b1.a
if(b2==null||!A.uZ(a8,b2,b0)){s=B.a.J(b0,new A.to(a8,a9))
b1=A.bu(B.T,t.N,t.X)
b1.m(0,"isScan",!s&&A.wV(a8,a9,b0))
return b1}r=A.uG(a8,b3,a9)
b2=r==null
q=b2?null:A.BJ(a8,b3,a9,b0,b1.a,r)
if(b2||q==null)return B.T
p=A.CD(a8,a9,b0,b1.a)
o=A.wj(A.AX(a8,a9,b0,r),B.a6)
b1=t.S
b2=A.Y(b1)
for(n=A.h(p).i("aA<2>"),m=new A.aA(p,p.r,p.e,n),l=t.L;m.k();){k=m.d.h(0,"ids")
k.toString
b2.A(0,l.a(k))}m=A.b([],t.ic)
for(k=A.a0(b0,0,b1),j=J.r(k.a),i=k.b,k=new A.z(j,i,A.h(k).i("z<1>")),h=t.a,g=t.N,f=t.K;k.k();){e=k.c
e=e>=0?new A.v(i+e,j.gn()):A.q(A.G())
d=e.a
c=e.b
if(a8.j(a6,A.b([c],h),b1)!==1&&!b2.u(0,d)){b=A.dR(a9,A.bO(a8,c))
if(b!=null){e=b.length
if(2>=e)return A.a(b,2)
a=b[2]
if(3>=e)return A.a(b,3)
if(Math.min(a,b[3])>=3)m.push(A.ae(["id",d,"box",b,"leavesWords",o.jl(b)],g,f))}}}if(q.length+p.a+m.length>5000)return B.T
a0=A.DN(q)
b2=A.b([],t.eU)
for(k=q.length,a1=0;a1<q.length;q.length===k||(0,A.u)(q),++a1){a2=q[a1]
b2.push(a2.jS(a0.h(0,a2)))}if(B.a.u(b2,null))return B.T
k=A.b([],t.ke)
for(j=A.a0(q,0,t.e),i=J.r(j.a),f=j.b,j=new A.z(i,f,A.h(j).i("z<1>")),e=t.X;j.k();){a=j.c
a=a>=0?new A.v(f+a,i.gn()):A.q(A.G())
a3=a.a
a4=A.x(g,e)
if(!(a3>=0&&a3<b2.length))return A.a(b2,a3)
a5=b2[a3]
if(a5!=null)a4.A(0,a5)
a4.m(0,a7,o.fM(a.b))
k.push(a4)}for(b2=new A.aA(p,p.r,p.e,n),n=t.v;b2.k();){j=b2.d
i=A.cS(g,e)
i.A(0,j)
f=A.b([],n)
j=j.h(0,"ids")
j.toString
j=J.r(l.a(j))
while(j.k()){a=j.gn()
if(a>>>0!==a||a>=b0.length)return A.a(b0,a)
if(a8.j(a6,A.b([b0[a]],h),b1)===1){if(a>>>0!==a||a>=b0.length)return A.a(b0,a)
a4=b0[a]
f.push(A.iR(a8,a9,a,a4,r.h(0,a4),!0))}}i.m(0,a7,o.fM(A.uj(f)))
k.push(i)}return A.ae(["canEdit",!0,"isScan",B.a.bI(k,0,new A.tp(),t.i)<a9.gbz()*a9.gbk()*0.01&&A.wV(a8,a9,b0),"lines",k,"pictures",m],g,e)},
$S:98}
A.to.prototype={
$1(a){var s,r
A.m(a)
s=this.a
if(s.j("FPDFPageObj_GetType",A.b([a],t.a),t.S)===1){r=this.b
s=A.iS(s,r,a)===B.al&&A.dR(r,A.bO(s,a))!=null}else s=!1
return s},
$S:0}
A.tp.prototype={
$2(a,b){var s,r,q,p,o
A.a5(a)
s=t.G.a(b).h(0,"box")
s.toString
t.H.a(s)
r=J.w(s)
q=r.gl(s)===4
if(q){p=r.h(s,2)
o=r.h(s,3)}else{p=null
o=null}if(!q)throw A.f(A.M("Pattern matching error"))
if(typeof p!=="number")return p.a7()
if(typeof o!=="number")return A.C(o)
return a+p*o},
$S:99}
A.pM.prototype={
$5$isLine(a,b,c,d,e){var s=this.a,r=s.aR(a,b),q=s.aR(c,d)
B.a.p(this.b,new A.h5([e,r.a,q.a,r.b,q.b]))},
$S:100}
A.pN.prototype={
$1(a){var s=this.a,r=a+4
return s.j("FPDFPath_GetDrawMode",A.b([this.b,a,r],t.a),t.S)!==0&&B.e.J(s.ao(r,4),new A.pL())},
$S:0}
A.pL.prototype={
$1(a){return A.m(a)!==0},
$S:0}
A.pO.prototype={
$1(a){var s=this.a
return s.j("FPDFPathSegment_GetPoint",A.b([this.b,a,a+4],t.a),t.S)===0?B.cm:A.bG(s,a,2)},
$S:12}
A.ol.prototype={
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
if(typeof m!=="number")return A.C(m)
p=!0
if(!(s+m<0)){if(typeof n!=="number")return n.O()
if(typeof l!=="number")return A.C(l)
if(!(n+l<0)){p=this.a
p=s>p.gbz()||n>p.gbk()}}return p},
$S:4}
A.pg.prototype={
$1(a){return J.X(t.H.a(a),0)},
$S:6}
A.ph.prototype={
$1(a){return J.X(t.H.a(a),1)},
$S:6}
A.pi.prototype={
$1(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,0)+s.h(a,2)},
$S:6}
A.pj.prototype={
$1(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,1)+s.h(a,3)},
$S:6}
A.h9.prototype={
b_(){return"_Sight."+this.b}}
A.nJ.prototype={
$1(a){var s,r,q,p,o,n,m=null,l=this.a
if(l.j("FPDFPageObj_GetFillColor",A.b([this.b,a,a+4,a+8,a+12],t.a),t.S)===0)return 4278190080
s=J.vi(B.e.gK(new Uint8Array(A.Q(l.ao(a,16)))))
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
if(typeof o!=="number")return o.a5()
if(typeof n!=="number")return n.a5()
if(typeof q!=="number")return q.a5()
if(typeof p!=="number")return A.C(p)
return(o<<24|n<<16|q<<8|p)>>>0},
$S:1}
A.om.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFFont_GetBaseFontName",A.b([this.b,a,r],t.a),t.S)
return A.bI(s.ao(a,r-1),0,null).toLowerCase()},
$S:32}
A.p5.prototype={
$1(a){var s=this.a
return s>0&&(s&a)!==0},
$S:0}
A.p_.prototype={
$1(b9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=b4.b,b6=b4.c,b7=new A.p0(b5,b6,b9),b8=b4.d
A.DK(b8,b7)
for(c=t.S,b8=A.a0(b8,0,c),b=J.r(b8.a),a=b8.b,b8=new A.z(b,a,A.h(b8).i("z<1>")),a0=b4.a,a1=b4.e,a2=t.a,a3=b4.f,a4=b9+8,a5=b9+16,a6=b9+24,a7=b9+32,a8=b9+40,a9=b5.a,b0=t.eb,b1=t.E;b8.k();){b2=b8.c
s=b2>=0?new A.v(a+b2,b.gn()):A.q(A.G())
r=null
q=null
p=s
r=p.a
q=p.b
o=b5.j("FPDFText_IsGenerated",A.b([b6,A.m(r)],a2),c)===1?0:b5.j("FPDFText_GetTextObject",A.b([b6,A.m(r)],a2),c)
if(J.D(o,0)){a0.a=a0.a||J.D(q,32)
continue}b2=b0.a(A.d3(a9.memory).buffer)
b2=new Uint8Array(b2,b9,48)
B.e.aE(b2,0,48,0)
b5.j("FPDFText_GetCharBox",A.b([b6,A.m(r),b9,a4,a5,a6],a2),c)
b5.j("FPDFText_GetCharOrigin",A.b([b6,A.m(r),a7,a8],a2),c)
n=null
m=null
l=null
k=null
j=null
i=null
b2=b0.a(A.d3(a9.memory).buffer)
b2=new Uint8Array(b2,b9,48)
h=J.vh(B.e.gK(new Uint8Array(A.Q(b2))))
b2=J.aa(h)===6
if(b2){n=J.X(h,0)
m=J.X(h,1)
l=J.X(h,2)
k=J.X(h,3)
j=J.X(h,4)
i=J.X(h,5)}if(!b2)throw A.f(A.M("Pattern matching error"))
g=null
f=null
e=a1.aR(j,i)
g=e.a
f=e.b
d=b5.j("FPDFText_HasUnicodeMapError",A.b([b6,A.m(r)],a2),c)===1
b2=a3.h(0,o)
if(b2==null){b2=A.b([],b1)
a3.m(0,o,b2)}b3=d?0:q
J.aQ(b2,new A.ab(b3,a0.b++,g,f,a1.by(n,l,m,k),a0.a))
a0.a=!1}},
$S:5}
A.p0.prototype={
$1(a){var s=this.a,r=this.c
s.j("FPDFText_GetCharOrigin",A.b([this.b,a,r,r+8],t.a),t.S)
return B.ag.gD(J.vh(B.e.gK(new Uint8Array(A.Q(s.ao(r,8))))))},
$S:30}
A.i2.prototype={}
A.tt.prototype={
$1(a){t.gi.a(a)
return a.ga2(a)},
$S:103}
A.pD.prototype={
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
$S:61}
A.pC.prototype={
$2(a,b){return B.bo.u(0,A.am(a))},
$S:44}
A.qd.prototype={
$1(a){var s=this.a
return s.v(a)?s.h(0,a):this.b.h(0,a)},
$S:104}
A.q9.prototype={
$1(a){return a instanceof A.y?this.a.$1(a.a):a},
$S:27}
A.qe.prototype={
$1$3(a,b,c,d){var s,r
d.i("B<c,0>").a(a)
d.i("0()").a(c)
if(b instanceof A.y){s=b.a
r=a.h(0,s)
if(r==null){r=c.$0()
a.m(0,s,r)
s=r}else s=r}else s=c.$0()
return s},
$3(a,b,c){return this.$1$3(a,b,c,t.z)},
$S:105}
A.qa.prototype={
$1(a){var s,r,q,p=this
t.G.a(a)
s=p.a
r=p.c
q=s.$1$3(p.b,a.h(0,r),new A.qb(p.d,a,r,p.e),t.dV)
return new A.fS(q.ga2(q)&&s.$1$3(p.f,a.h(0,"XObject"),new A.qc(p.r,a),t.y),q)},
$S:106}
A.qb.prototype={
$0(){var s,r,q,p,o,n,m=this,l=m.c,k=m.a.$1(m.b.h(0,l)),j=A.x(t.N,t.S)
if(t.f.b(k))for(s=k.gaM(),s=s.gq(s),r=m.d;s.k();){q=s.gn()
p=q.a
o=A.xO(l,q.b)
if(o!=null){q=r.u(0,o)
n=o}else{n=null
q=!1}if(q)j.m(0,A.O(p),n)}return j},
$S:107}
A.qc.prototype={
$0(){return A.xI(this.a,this.b)},
$S:22}
A.qf.prototype={
$0(){var s,r,q,p,o=this
try{s=A.uc(o.b,o.c,o.a.a)
q=o.d==="Font"?A.uV(s,B.L):A.xU(s,B.L)
return q}catch(p){if(A.az(p) instanceof A.ar){r=A.aS(o.a.b.gaa(),t.N)
return r}else throw p}},
$S:108}
A.rD.prototype={
$1(a){return t.f.b(a)&&J.D(a.h(0,"Subtype"),"/Form")&&!a.v("Resources")},
$S:3}
A.ab.prototype={}
A.T.prototype={
bj(a,b){return a*this.gdf()+b*this.gdq()},
fl(a,b){return b*this.gdf()-a*this.gdq()},
gdf(){var s,r=this,q=r.z
if(q===$){s=Math.cos(r.d)
r.z!==$&&A.ai()
r.z=s
q=s}return q},
gdq(){var s,r=this,q=r.Q
if(q===$){s=Math.sin(r.d)
r.Q!==$&&A.ai()
r.Q=s
q=s}return q},
gaj(){var s,r=this,q=r.as
if(q===$){s=r.fl(r.b,r.c)
r.as!==$&&A.ai()
r.as=s
q=s}return q},
gaH(){var s,r,q,p=this,o=p.at
if(o===$){s=A.j_(p.r,p.gcb())
if(s==null){r=p.b
q=p.c
s=new A.v(p.bj(r,q),p.bj(r,q))}p.at!==$&&A.ai()
o=p.at=s}return o},
gb1(){var s=this.gcz()
s=s==null?null:s.a[3]
return s==null?this.gaH().a:s},
gbl(){var s=this.gcz()
s=s==null?null:s.a[0]
return s==null?this.gaH().b:s},
gef(){var s=this.gcz()
s=s==null?null:s.a[1]
return s==null?B.az:s},
gh_(){var s=this.gcz()
s=s==null?null:s.a[2]
return s==null?this.gaH().a:s},
gcz(){var s,r=this,q=r.ax
if(q===$){s=new A.kx(r).$0()
r.ax!==$&&A.ai()
r.ax=s
q=s}return q},
gbS(){return this.r==null&&J.hq(this.w,new A.ky())},
gbT(){var s,r=this,q=r.ay
if(q===$){s=J.b7(r.w,new A.kD())
r.ay!==$&&A.ai()
r.ay=s
q=s}return q},
gfQ(){return J.hq(this.w,new A.kz())},
gjw(){var s,r,q,p=this,o=p.ch
if(o===$){if(p.r!=null){s=p.w
r=J.w(s)
q=r.gl(s)>1&&r.J(s,new A.kA())&&r.Y(s,new A.kB(p))}else q=!1
p.ch!==$&&A.ai()
o=p.ch=q}return o},
j9(a){var s,r,q,p=this
t.H.a(a)
s=A.b([],t.E)
for(r=J.r(p.w);r.k();){q=r.gn()
s.push(new A.ab(q.a,q.b,q.c,q.d,a,q.f))}return A.uk(p.d,p.r,p.x,p.a,p.e,s,p.y,p.f,p.b,p.c)},
gfT(){var s,r=this,q=r.CW
if(q===$){s=J.b7(r.w,new A.kC())
r.CW!==$&&A.ai()
r.CW=s
q=s}return q}}
A.kx.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j=this.a,i=J.tZ(j.w,A.Dj()),h=A.t(i,i.$ti.i("e.E"))
if(h.length===0||j.f<=0)return null
i=A.b([],t.fU)
for(s=h.length,r=j.gcb(),q=0;q<h.length;h.length===s||(0,A.u)(h),++q){p=A.j_(h[q].e,r)
p.toString
i.push(p)}B.a.a1(i,new A.kv())
o=B.a.gD(i).b
n=A.b([],t.u)
for(s=A.aF(i,1,null,t.aL),r=s.$ti,s=new A.aw(s,s.gl(0),r.i("aw<Z.E>")),p=j.f,r=r.i("Z.E");s.k();){m=s.d
if(m==null)m=r.a(m)
l=m.a
k=m.b
B.a.p(n,(l-o)/p)
o=Math.max(o,k)}s=A.E(h)
return new A.h2([o,n,new A.S(h,s.i("d(1)").a(new A.kw(j)),s.i("S<1,d>")).W(0,B.r),B.a.gD(i).a])},
$S:110}
A.kv.prototype={
$2(a,b){var s=t.aL
return B.c.a9(s.a(a).a,s.a(b).a)},
$S:111}
A.kw.prototype={
$1(a){t.T.a(a)
return this.a.bj(a.c,a.d)},
$S:112}
A.ky.prototype={
$1(a){var s=t.T.a(a).a
return s<=32||s===160},
$S:4}
A.kD.prototype={
$1(a){t.T.a(a)
return A.we(a)&&!A.x0(A.nF(a.a))},
$S:4}
A.kz.prototype={
$1(a){return A.be(t.T.a(a).a)},
$S:4}
A.kA.prototype={
$1(a){return A.be(t.T.a(a).a)},
$S:4}
A.kB.prototype={
$1(a){var s,r
t.T.a(a)
s=this.a.w
r=J.a7(s)
return a.c===r.gD(s).c&&a.d===r.gD(s).d},
$S:4}
A.kC.prototype={
$1(a){var s=t.T.a(a).a
return s>=1920&&s<=1969},
$S:4}
A.bh.prototype={
ge4(){var s,r=this,q=r.b
if(q===$){s=new A.kk(r).$0()
r.b!==$&&A.ai()
r.b=s
q=s}return q},
gfL(){var s,r=this,q=r.c
if(q===$){s=J.b7(r.a,new A.kf())
r.c!==$&&A.ai()
r.c=s
q=s}return q},
gfS(){var s,r=this,q=r.d
if(q===$){s=!r.gfL()&&J.b7(r.a,new A.km())
r.d!==$&&A.ai()
q=r.d=s}return q},
gfO(){var s,r=this,q=r.e
if(q===$){s=new A.kh(r).$0()
r.e!==$&&A.ai()
r.e=s
q=s}return q},
gb7(){var s,r=this,q=r.f
if(q===$){s=J.vo(r.a,new A.kn())
r.f!==$&&A.ai()
r.f=s
q=s}return q},
gjv(){var s=this.gb7()
return!s.e&&Math.abs(s.d)<0.01},
gcd(){var s,r=this,q=r.r
if(q===$){s=new A.kd(r).$0()
r.r!==$&&A.ai()
r.r=s
q=s}return q},
jS(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=A.x(t.mu,t.S)
for(s=d.a,r=J.a7(s),q=r.gq(s);q.k();){p=q.gn()
c.h5(new A.v(p.x,p.y),new A.ko(p),new A.kp(p))}o=new A.aJ(c,c.$ti.i("aJ<1,2>")).W(0,new A.kq()).a
n=o.a
m=o.b
l=A.CC(d,a===B.aW)
k=l.c
if(k.length>1e4)return null
q=A.b([],t.b)
for(p=r.gq(s);p.k();){j=p.gn().r
if(j!=null)q.push(j)}if(q.length===0)return null
p=t.lg
j=t.nE
i=new A.S(q,p.a(new A.kr()),j).W(0,B.r)
h=new A.S(q,p.a(new A.ks()),j).W(0,B.r)
g=A.x(t.N,t.X)
f=A.b([],t.t)
for(s=r.gq(s);s.k();)f.push(s.gn().a)
g.m(0,"ids",f)
g.m(0,"text",k)
g.m(0,"isRightToLeft",l.b)
if(a===B.aX)g.m(0,"isRightAligned",!0)
g.m(0,"box",A.b([i,h,new A.S(q,p.a(new A.kt()),j).W(0,B.o)-i,new A.S(q,p.a(new A.ku()),j).W(0,B.o)-h],t.u))
s=d.gb7()
g.m(0,"baseline",s.c)
g.m(0,"isLevel",d.gjv())
g.m(0,"size",s.f)
g.m(0,"color",n)
g.m(0,"isBold",m.b)
g.m(0,"isItalic",m.c)
g.m(0,"family",m.a)
e=d.iw(l.a,n,m)
s=e.length
if(s!==0)g.m(0,"runs",e)
return g},
iw(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
t.dW.a(a)
s=new A.bX(b,c.b,c.c)
r=A.x(t.S,t.ji)
for(q=J.r(this.a);q.k();){p=q.gn()
o=p.a
n=p.x
p=p.y
r.m(0,o,new A.bX(n,p.b,p.c))}if(new A.av(r,r.$ti.i("av<2>")).Y(0,new A.ka(s)))return B.a7
q=A.b([],t.bX)
for(p=a.length,m=0;m<a.length;a.length===p||(0,A.u)(a),++m){l=a[m]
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
if(!f.U(0,s))if(k.length!==0&&J.D(J.X(B.a.gH(k),1),i)&&f.U(0,j))J.cE(B.a.gH(k),1,h)
else B.a.p(k,A.b([i,h,f.a,f.b,f.c],r))}return k.length>200?B.a7:k}}
A.kk.prototype={
$0(){var s,r=J.tW(this.a.a,new A.ki(),t.T),q=r.$ti,p=A.i5(r,q.i("c(e.E)").a(new A.kj()),q.i("e.E"),t.S)
q=A.h(p)
r=q.i("k(e.E)")
q=q.i("N<e.E>")
s=new A.N(p,r.a(A.t7()),q).gl(0)
return s===0?null:s>new A.N(p,r.a(A.v4()),q).gl(0)},
$S:113}
A.ki.prototype={
$1(a){return t.B.a(a).w},
$S:42}
A.kj.prototype={
$1(a){return t.T.a(a).a},
$S:115}
A.kf.prototype={
$1(a){return J.b7(t.B.a(a).w,new A.ke())},
$S:8}
A.ke.prototype={
$1(a){var s=t.T.a(a).a
return A.b6(s)||A.bc(s)},
$S:4}
A.km.prototype={
$1(a){return J.b7(t.B.a(a).w,new A.kl())},
$S:8}
A.kl.prototype={
$1(a){return A.bN(t.T.a(a).a)},
$S:4}
A.kh.prototype={
$0(){var s,r,q,p,o=this.a
if(!o.gfS())return!1
s=A.b([],t.E)
for(o=J.r(o.a);o.k();)B.a.A(s,o.gn().w)
B.a.a1(s,new A.kg())
o=$.yg()
r=A.b([],t.t)
for(q=s.length,p=0;p<s.length;s.length===q||(0,A.u)(s),++p)r.push(s[p].a)
s=A.bI(r,0,null)
return o.b.test(s)},
$S:22}
A.kg.prototype={
$2(a,b){var s,r=t.T
r.a(a)
r.a(b)
r=a.e
if(0>=r.length)return A.a(r,0)
r=r[0]
s=b.e
if(0>=s.length)return A.a(s,0)
return B.c.a9(r,s[0])},
$S:116}
A.kn.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.aa(b.w)>J.aa(a.w)?b:a},
$S:53}
A.kd.prototype={
$0(){var s,r,q=A.b([],t.b)
for(s=J.r(this.a.a);s.k();){r=s.gn().r
if(r!=null)q.push(r)}if(q.length===0)q=null
else{s=t.lg
r=t.nE
r=new A.v(new A.S(q,s.a(new A.kb()),r).W(0,B.r),new A.S(q,s.a(new A.kc()),r).W(0,B.o))
q=r}return q},
$S:118}
A.kb.prototype={
$1(a){return J.X(t.H.a(a),0)},
$S:6}
A.kc.prototype={
$1(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,0)+s.h(a,2)},
$S:6}
A.ko.prototype={
$1(a){return A.m(a)+J.aa(this.a.w)},
$S:1}
A.kp.prototype={
$0(){return J.aa(this.a.w)},
$S:25}
A.kq.prototype={
$2(a,b){var s=t.aw
s.a(a)
s.a(b)
return b.b>a.b?b:a},
$S:119}
A.kr.prototype={
$1(a){return J.X(t.H.a(a),0)},
$S:6}
A.ks.prototype={
$1(a){return J.X(t.H.a(a),1)},
$S:6}
A.kt.prototype={
$1(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,0)+s.h(a,2)},
$S:6}
A.ku.prototype={
$1(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,1)+s.h(a,3)},
$S:6}
A.ka.prototype={
$1(a){return t.ji.a(a).U(0,this.a)},
$S:120}
A.fe.prototype={
b_(){return"LineWay."+this.b}}
A.tF.prototype={
$2(a,b){var s=t.e
s.a(a)
s.a(b)
return B.c.a9(a.gb7().gaj(),b.gb7().gaj())},
$S:54}
A.rS.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:14}
A.rY.prototype={
$1(a){return B.c.au(a.d*50)},
$S:123}
A.rT.prototype={
$2(a,b){var s,r,q,p=t.B
p.a(a)
p.a(b)
p=this.a
s=p.$1(a)
p=p.$1(b)
if(typeof s!=="number")return s.aC()
if(typeof p!=="number")return A.C(p)
r=s-p
if(r!==0)return r
q=B.c.a9(a.gaj(),b.gaj())
return q!==0?q:a.a-b.a},
$S:14}
A.rU.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.a9(a.gb1(),b.gb1())},
$S:14}
A.rV.prototype={
$1(a){var s=J.tX(t.hI.a(a),0,new A.rR(),t.S)
if(typeof s!=="number")return s.ak()
return s>5000},
$S:124}
A.rR.prototype={
$2(a,b){return A.m(a)+J.aa(t.B.a(b).w)},
$S:34}
A.rW.prototype={
$2(a,b){var s=t.B
return s.a(a).a-s.a(b).a},
$S:14}
A.rX.prototype={
$2(a,b){var s=t.e
s.a(a)
s.a(b)
return J.da(a.a).a-J.da(b.a).a},
$S:54}
A.h7.prototype={
hq(b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=t.u,a9=A.b([],a8)
for(s=a6.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.u)(s),++q)B.a.A(a9,s[q].gef())
p=B.a.gD(s).gbl()
for(r=t.B,o=A.a0(s,0,r).av(0,1),n=J.r(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>"));o.k();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.G())
k=l.b
j=k.gb1()
l=l.a-1
if(!(l>=0&&l<s.length))return A.a(s,l)
B.a.p(a9,(j-p)/Math.max(s[l].f,k.f))
p=Math.max(p,k.gbl())}B.a.aZ(a9)
o=a9.length
if(o<5)i=0
else{n=o/2|0
if(!(n<o))return A.a(a9,n)
i=a9[n]}o=A.E(s)
n=o.i("br<1,ab>")
m=n.i("N<e.E>")
h=new A.N(new A.br(s,o.i("e<ab>(1)").a(new A.m4()),n),n.i("k(e.E)").a(new A.m5()),m)
a9=i>0.18&&i<0.8&&h.gl(0)*2>a9.length?(i-0.1)*2:0
a6.b!==$&&A.dU()
a6.b=a9
m=new A.N(h,m.i("k(e.E)").a(new A.m6()),m.i("N<e.E>")).gl(0)
a9=h.gl(0)
a6.c!==$&&A.dU()
a6.c=m*2>a9
a9=t.v
g=A.b([A.b([B.a.gD(s)],a9)],t.c)
f=A.b([B.a.gD(s).gbl()],a8)
e=A.b([1/0],a8)
a8=a6.r
B.a.A(a8,a6.eb(B.a.gD(s)))
for(o=A.a0(s,0,r).av(0,1),n=J.r(o.a),m=o.b,o=new A.z(n,m,A.h(o).i("z<1>"));o.k();){l=o.c
l=l>=0?new A.v(m+l,n.gn()):A.q(A.G())
k=l.b
l=l.a-1
if(!(l>=0&&l<s.length))return A.a(s,l)
d=a6.cZ(s[l],k,B.a.gH(f))
if(d<0.12)B.a.p(B.a.gH(g),k)
else{B.a.p(g,A.b([k],a9))
B.a.p(f,B.a.gH(f))
B.a.p(e,d)}B.a.p(a8,d)
B.a.A(a8,a6.eb(k))
B.a.sH(f,Math.max(B.a.gH(f),k.gbl()))}for(a9=a6.d,o=a6.f,n=a6.e,c=0;m=g.length,c<=m;++c){b=c>0?g[c-1]:a7
a=c<m?g[c]:a7
m=b==null
l=m?a7:B.a.gD(b).gh_()
if(l==null)l=-1/0
j=!m
a0=j&&A.Aa(b)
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
a4=e[c]}a5=new A.h6([m,a0,a3,a4,a2,l])
if(!a1){o.m(0,B.a.gD(a),a5)
B.a.p(a9,a5)}if(j)B.a.p(n,a5)}B.a.a1(a9,new A.m7())
B.a.a1(n,new A.m8())
B.a.aZ(a8)
a8=A.t(s,r)
B.a.a1(a8,new A.m9(b1))
for(a8=A.a0(a8,0,r),a9=J.r(a8.a),s=a8.b,a8=new A.z(a9,s,A.h(a8).i("z<1>")),r=a6.w;a8.k();){o=a8.c
o=o>=0?new A.v(s+o,a9.gn()):A.q(A.G())
k=o.b
n=b1.h(0,k)
n.toString
r.m(0,k,n-o.a)}},
jk(a,b){var s=this.d
s=A.aF(s,A.cz(s,new A.mg(a,b),t.g),null,A.E(s).c)
s=s.da(0,s.$ti.i("k(Z.E)").a(new A.mh(a,b)))
return A.ui(s,5,s.$ti.i("e.E")).J(0,new A.mi(this,a,b))},
ji(a,b){var s
if(a.a[1]){s=this.e
s=A.aF(s,A.cz(s,new A.md(a,b),t.g),null,A.E(s).c)
s=s.da(0,s.$ti.i("k(Z.E)").a(new A.me(a,b)))
s=A.ui(s,5,s.$ti.i("e.E")).J(0,new A.mf(a,b))}else s=!1
return s},
jh(a,b){var s=this.a
s=A.aF(s,A.cz(s,new A.ma(a),t.B),null,A.E(s).c)
s=s.da(0,s.$ti.i("k(Z.E)").a(new A.mb(b)))
return A.ui(s,5,s.$ti.i("e.E")).J(0,new A.mc(b))},
jx(a){var s=this.r,r=t.i
return A.cz(s,new A.mj(a),r)-A.cz(s,new A.mk(a),r)>3},
cZ(a,b,c){var s,r,q,p=b.gb1(),o=Math.max(a.f,b.f),n=this.b
n===$&&A.j()
s=a.y.a==="fixed"&&b.y.a==="fixed"?0.35:0
r=a.w
q=J.w(r)
if(!(q.ga2(r)&&B.f.u("\u3001\u3002\uff0c\uff0e\uff1b\uff1a\uff01\uff1f\uff09\u300d\u300f\u3011\u300b",A.c6(q.gH(r).a)))){r=b.w
q=J.w(r)
r=q.ga2(r)&&B.f.u("\uff08\u300c\u300e\u3010\u300a",A.c6(q.gD(r).a))}else r=!0
r=r?0.5:0
return(p-c)/o-n-s-r},
eb(a){t.B.a(a)
return J.j5(a.gef(),new A.ml(this,a),t.i)}}
A.m4.prototype={
$1(a){return t.B.a(a).w},
$S:42}
A.m5.prototype={
$1(a){var s=t.T.a(a).a
return A.bc(s)||A.b6(s)},
$S:4}
A.m6.prototype={
$1(a){return A.b6(t.T.a(a).a)},
$S:4}
A.m7.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.a9(a.a[4],b.a[4])},
$S:57}
A.m8.prototype={
$2(a,b){var s=t.g
s.a(a)
s.a(b)
return B.c.a9(a.a[0],b.a[0])},
$S:57}
A.m9.prototype={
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
A.mg.prototype={
$1(a){return t.g.a(a).a[4]<this.a.a[4]-this.b*0.02},
$S:16}
A.mh.prototype={
$1(a){return t.g.a(a).a[4]<=this.a.a[4]+this.b*0.02},
$S:16}
A.mi.prototype={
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
if(A.ws(s,a,p)){s=this.a.c
s===$&&A.j()
r=!(s&&Math.abs(r[2]-q[2])<=p*0.2)
s=r}else s=o}else s=o
return s},
$S:16}
A.md.prototype={
$1(a){return t.g.a(a).a[0]<this.a.a[0]-this.b*0.04},
$S:16}
A.me.prototype={
$1(a){return t.g.a(a).a[0]<=this.a.a[0]+this.b*0.04},
$S:16}
A.mf.prototype={
$1(a){var s
t.g.a(a)
s=this.a
if(s.a[3]>=0.35&&a.a[3]<0.35)return!1
return a.a[1]&&A.ws(s,a,this.b)},
$S:16}
A.m1.prototype={
$1(a){return B.a.J(this.a,new A.m3(t.gw.a(a)))},
$S:129}
A.m3.prototype={
$1(a){return J.b7(t.B.a(a).w,new A.m2(this.a))},
$S:8}
A.m2.prototype={
$1(a){return this.a.$1(t.T.a(a).a)},
$S:4}
A.ma.prototype={
$1(a){return t.B.a(a).gb1()<this.a},
$S:8}
A.mb.prototype={
$1(a){return t.B.a(a).gb1()<this.a},
$S:8}
A.mc.prototype={
$1(a){return t.B.a(a).gbl()<=this.a},
$S:8}
A.mj.prototype={
$1(a){return A.a5(a)<=this.a*1.15},
$S:10}
A.mk.prototype={
$1(a){return A.a5(a)<this.a*0.85},
$S:10}
A.ml.prototype={
$1(a){var s,r
A.a5(a)
s=this.a.b
s===$&&A.j()
r=this.b.y.a==="fixed"?0.35:0
return a-s-r},
$S:15}
A.oX.prototype={
$1(a){var s,r,q,p,o,n
t.cL.a(a)
s=this.a
r=s.gb1()
q=a.c
p=a.b
o=B.a.gH(p)
n=a.a.b
n===$&&A.j()
if(!(r-q>=o.f*1.7*(1.3+n+1)))s=s.gbT()!==B.a.gH(p).gbT()&&s.gb1()>a.c-s.f*0.2
else s=!0
return s},
$S:59}
A.oY.prototype={
$1(a){var s,r,q,p,o
t.cL.a(a)
s=this.a
r=a.b
q=s.f
p=Math.max(B.a.gH(r).f,q)
o=Math.min(B.a.gH(r).f,q)
return s.gbT()===B.a.gH(r).gbT()&&p<o*1.7&&a.a.cZ(B.a.gH(r),s,a.c)<1.3},
$S:59}
A.q2.prototype={
$1(a){return A.a5(a)<0.6},
$S:10}
A.q0.prototype={
$1(a){var s=J.tZ(t.kk.a(a),new A.q1())
s=A.t(s,s.$ti.i("e.E"))
B.a.aZ(s)
return s},
$S:131}
A.q1.prototype={
$1(a){return A.a5(a)>0.25},
$S:10}
A.q3.prototype={
$2(a,b){t.H.a(a)
return a.length-A.cz(a,new A.q4(b),t.i)},
$S:132}
A.q4.prototype={
$1(a){return A.a5(a)<this.a},
$S:10}
A.cv.prototype={}
A.mm.prototype={
jt(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.a
if(a2.length===0||a3.gb1()<=a4)return!1
if(a1.c>1e7)return!0
s=a1.b
r=B.c.au(a3.d*50)
q=s.h(0,r)
if(q==null){p=A.b([],t.jl)
for(o=a2.length,n=0;n<a2.length;a2.length===o||(0,A.u)(a2),++n){m=a2[n].a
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
p.push(new A.fZ([f,Math.max(e,g),h,m]))}}B.a.a1(p,new A.mn())
s.m(0,r,p)
q=p}for(d=A.cz(q,new A.mo(a4),t.gJ),a2=a3.f,s=a2*0.5,a2*=0.15,r=!a5,c=0;d<q.length;++d){p=q[d].a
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
A.mn.prototype={
$2(a,b){var s=t.gJ
s.a(a)
s.a(b)
return B.c.a9(a.a[0],b.a[0])},
$S:201}
A.mo.prototype={
$1(a){return t.gJ.a(a).a[0]<this.a-0.5},
$S:134}
A.lx.prototype={
jE(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a4.gbS()?0.15:0.9,a3=this.a
for(a3=A.aF(a3,A.cz(a3,new A.lC(this,a4,a2),t.hB),null,A.E(a3).c),s=a3.$ti,a3=new A.aw(a3,a3.gl(0),s.i("aw<Z.E>")),r=a4.w,q=J.w(r),p=a4.d,o=this.b*a2,s=s.i("Z.E"),n=a4.f,m=null,l=1/0;a3.k();){k=a3.d
k=(k==null?s.a(k):k).a
j=k[2]
i=k[1]
h=k[3]
g=k[0]
k=i.gaj()
f=a4.gaj()
if(k>f+o)break
if(Math.abs(i.d-p)>0.02)continue
e=a4.gaH()
d=e.a
e=e.b
c=(d+e)/2
b=i.f
a=b*(a4.gbS()?0.7:0.4)
if(c<h-a||c>g+a)continue
a0=Math.abs(f-k)
if(!q.ga2(r))a1=e-d<b&&n>b*0.8&&n<b*1.25
else a1=!0
if(a0<b*(a1?a2:0.15)&&a0<l){l=a0
m=j}}return m}}
A.ly.prototype={
$1(a){return t.B.a(a).gaH().a},
$S:21}
A.lz.prototype={
$1(a){return t.B.a(a).gaH().b},
$S:21}
A.lA.prototype={
$2(a,b){var s=t.hB
s.a(a)
s.a(b)
return B.c.a9(a.a[1].gaj(),b.a[1].gaj())},
$S:136}
A.lB.prototype={
$2(a,b){return Math.max(A.a5(a),J.da(t.hI.a(b)).f)},
$S:137}
A.lC.prototype={
$1(a){return t.hB.a(a).a[1].gaj()<this.b.gaj()-this.a.b*this.c},
$S:138}
A.a9.prototype={
jy(a,b,c){var s,r,q,p,o=this,n=A.wr(b,c),m=n.a,l=n.b,k=o.z
if(k==null){k=B.a.gD(o.y)
s=o.b
s=o.z=A.b([new A.er(s,k,o.c-s)],t.ci)
k=s}s=b.a
B.a.p(k,new A.er(m,A.nF(s),l-m))
r=m===o.b&&l===o.c&&!B.a.J(o.y,A.Dn())
o.b=Math.min(o.b,m)
o.c=Math.max(o.c,l)
o.f=b.b
k=o.y
B.a.p(k,A.nF(s))
q=o.a.a
if(!(A.be(q)&&!A.be(s)))p=(q===1575||q===1570||q===1571||q===1573)&&s===1604&&!r
else p=!0
if(!p)return
o.a=b
s=A.E(k).i("aV<1>")
s=A.t(new A.aV(k,s),s.i("Z.E"))
B.a.bq(k,0,s)},
jG(){var s,r,q,p=this.z
if(p==null||!B.a.J(p,new A.lT()))return
if(B.a.J(p,new A.lU(p)))return
if(B.a.Y(p,new A.lV(p)))return
B.a.a1(p,new A.lW())
s=A.be(B.a.gD(p).b)&&!A.be(B.a.gH(p).b)
r=A.b([],t.t)
q=J.r(s?new A.aV(p,A.E(p).i("aV<1>")):p)
while(q.k())r.push(q.gn().b)
B.a.bq(this.y,0,r)},
gbB(){var s=this.a.a
return s===32||s===160||s===9}}
A.lT.prototype={
$1(a){return A.wX(t.jI.a(a).b)},
$S:40}
A.lU.prototype={
$1(a){return Math.abs(t.jI.a(a).c-B.a.gD(this.a).c)>0.01},
$S:40}
A.lV.prototype={
$1(a){return t.jI.a(a).a===B.a.gD(this.a).a},
$S:40}
A.lW.prototype={
$2(a,b){var s=t.jI
s.a(a)
return B.c.a9(s.a(b).a,a.a)},
$S:140}
A.qF.prototype={
$1(a){return B.a.Y(a.y,new A.qG())},
$S:9}
A.qG.prototype={
$1(a){return A.m(a)===32},
$S:0}
A.qE.prototype={
$1(a){return!this.a.$1(t.x.a(a))},
$S:9}
A.pY.prototype={
$1(a){return t.B.a(a).f},
$S:21}
A.pZ.prototype={
$2(a,b){var s=t.cb
s.a(a)
s.a(b)
return B.c.a9(a.b.b,b.b.b)},
$S:142}
A.q_.prototype={
$1(a){return A.a5(a)>1.3},
$S:10}
A.t_.prototype={
$1(a){var s,r
t.x.a(a)
s=A.bI(a.y,0,null)
r=a.x
return new A.h_([a.a.e,a.d,r,s])},
$S:143}
A.pv.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return B.c.a9(a.gaH().a,b.gaH().a)},
$S:14}
A.pw.prototype={
$1(a){return t.B.a(a).f},
$S:21}
A.px.prototype={
$1(a){return t.B.a(a).gbT()},
$S:8}
A.qn.prototype={
$1(a){return B.a.u(B.j,B.a.gD(t.x.a(a).y))},
$S:9}
A.qm.prototype={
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
q=new A.v(r,o[p])}if(A.uC(q.a,q.b,this.b,!0))o=null
else{if(!(p>=0&&p<o.length))return A.a(o,p)
o=o[p].a.a}return o},
$S:144}
A.qo.prototype={
$1(a){A.ux(a)
return a!=null&&A.bc(a)},
$S:63}
A.q6.prototype={
$1(a){var s=t.x.a(a).a.a
return A.b6(s)||A.bc(s)},
$S:9}
A.q7.prototype={
$1(a){return t.x.a(a).a.a},
$S:146}
A.q8.prototype={
$1(a){return B.a.u(B.j,t.x.a(a).a.a)},
$S:9}
A.ot.prototype={
$1(a){return B.a.u(B.j,t.x.a(a).a.a)},
$S:9}
A.tC.prototype={
$1(a){A.m(a)
return a===10||a===13},
$S:0}
A.tD.prototype={
$1(a){return A.m(a)!==32},
$S:0}
A.t6.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
t.hk.a(a)
s=a.a
r=a.b
q=a.c
p=A.b([],t.t)
for(o=J.a7(s),n=o.bK(s,r,q),n=n.gq(n);n.k();)p.push(n.gn().a)
for(n=q-1,m=r;m<q;++m){l=o.h(s,m)
k=n-m
if(!(k<p.length))return A.a(p,k)
o.m(s,m,new A.ab(p[k],l.b,l.c,l.d,l.e,l.f))}},
$S:147}
A.ov.prototype={
$1(a){return A.bb(a)},
$S:148}
A.p9.prototype={
$1(a){t.x.a(a)
return(a.b+a.c)/2<this.a},
$S:9}
A.pf.prototype={
$1(a){var s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.b.a3(B.a.ah(B.j,B.a.gD(s[a].y)),2)},
$S:1}
A.pe.prototype={
$1(a){var s=this.a
return J.D(s.$1(A.m(a)),s.$1(this.b))},
$S:0}
A.qp.prototype={
$1(a){var s=t.x.a(a).a.a
return A.b6(s)||A.bc(s)||A.bN(s)},
$S:9}
A.oA.prototype={
$1(a){return!t.x.a(a).gbB()},
$S:9}
A.oB.prototype={
$1(a){t.x.a(a)
return a.c-a.b},
$S:149}
A.oC.prototype={
$2(a,b){var s=t.x
return s.a(a).e-s.a(b).e},
$S:64}
A.oH.prototype={
$1(a){return t.x.a(a).gbB()},
$S:9}
A.oQ.prototype={
$2(a,b){var s,r
if(a.gbB()||b.gbB())return!1
if(a.w===b||b.w===a)return!0
s=this.a
r=A.cz(s,new A.oR(a),t.i)
if(r<s.length&&s[r]<(b.b+b.c)/2)return!0
s=this.b
if(A.uC(a,b,s,!0))s=!this.c||b.b-a.c>s*0.25
else s=!1
return s},
$S:151}
A.oR.prototype={
$1(a){var s=this.a
return A.a5(a)<(s.b+s.c)/2},
$S:10}
A.oy.prototype={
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
$S:11}
A.oW.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=B.a.gD(s[a].y)
return B.a.u(B.j,s)&&(B.a.ah(B.j,s)&1)===0},
$S:0}
A.oV.prototype={
$1(a){var s,r,q
A.m(a)
s=J.D(this.a.$1(a),this.b)?-1:1
r=this.c
q=r.$2(a,s)
r=r.$2(a,-s)
if(typeof q!=="number")return q.bc()
if(typeof r!=="number")return A.C(r)
return q<r},
$S:0}
A.oP.prototype={
$1(a){var s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.a.u(B.b1,B.a.gD(s[a].y))},
$S:0}
A.oI.prototype={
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
A.oU.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return!B.a.u(B.b1,B.a.gD(s[a].y))&&this.b.$1(a)},
$S:0}
A.oS.prototype={
$1(a){var s,r=this.a
if(!(a>=0&&a<r.length))return A.a(r,a)
r=r[a]
s=this.b
if(!(a<s.length))return A.a(s,a)
return B.a.J(A.b([r,s[a]],t.Q),new A.oT())},
$S:0}
A.oT.prototype={
$1(a){A.ux(a)
return a!=null&&A.b6(a)},
$S:63}
A.oz.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.a.ah(B.j,B.a.gD(s[a].y))<6},
$S:0}
A.oJ.prototype={
$1(a){return!J.D(this.a.$1(a),this.b.$1(a))},
$S:0}
A.oK.prototype={
$1(a){var s,r,q,p
t.m.a(a)
s=a.a
r=a.b
q=!0
if(!this.a){p=this.b
if(!(!p.$1(s)&&!p.$1(r))){q=this.c
q=q.$1(s)||q.$1(r)}}return q},
$S:48}
A.oL.prototype={
$1(a){A.m(a)
return this.a.$1(a)&&!this.b.u(0,a)},
$S:0}
A.oM.prototype={
$1(a){var s
A.m(a)
if(a>=0){s=this.a
s=a<s.length&&A.bN(s[a].a.a)}else s=!1
return s},
$S:0}
A.oN.prototype={
$1(a){var s
A.m(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return B.a.ah(B.j,B.a.gD(s[a].y))<6},
$S:0}
A.oO.prototype={
$1(a){return!this.a.$1(a)},
$S:0}
A.oD.prototype={
$2(a,b){A.m(a)
A.bb(b)
B.a.m(this.a,a,b)
return b},
$S:65}
A.oE.prototype={
$2(a,b){A.m(a)
A.bb(b)
B.a.m(this.a,a,b)
return b},
$S:65}
A.oF.prototype={
$1(a){return A.bc(t.x.a(a).a.a)},
$S:9}
A.oG.prototype={
$1(a){return t.af.a(a)},
$S:153}
A.fy.prototype={
giI(){var s,r,q,p,o,n,m,l=this,k=l.b
if(k===$){s=A.x(t.e,t.d4)
for(r=l.a,q=r.length,p=t.ac,o=0;o<r.length;r.length===q||(0,A.u)(r),++o){n=r[o]
m=A.t(A.xP(n),p)
s.m(0,n,m)}l.b!==$&&A.ai()
l.b=s
k=s}return k}}
A.k4.prototype={
$1(a){return t.B.a(a).w},
$S:42}
A.qN.prototype={
$2(a,b){A.m(a)
return J.hr(t.hv.a(b))},
$S:154}
A.qQ.prototype={
$1(a){if((this.a.a+=a)>5e7)throw A.f(B.eA)},
$S:2}
A.qO.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="QuadPoints"
A.m(a)
t.hv.a(b)
s=h.c
r=J.w(s)
q=r.h(s,a)
if(q instanceof A.y)q=h.b.h(0,q.a)
q.toString
p=t.G
p.a(q)
o=h.d
n=J.X(h.e,a)
if(n instanceof A.y)n=o.h(0,n.a)
n.toString
m=A.AI(o,p.a(n),b,h.f,h.r,h.w)
if(m==null)return
p=h.a.b=!1
if(m.length===0)l=null
else{q=A.bu(q,t.N,t.X)
q.m(0,"Rect",A.C3(m,h.x))
q.ai(0,g)
l=q}q=l==null
if(!q?B.a.Y(m,new A.qM()):p){p=[]
for(o=m.length,k=0;k<m.length;m.length===o||(0,A.u)(m),++k){n=m[k].b
n.toString
B.a.A(p,n)}l.m(0,g,p)}A:{j=r.h(s,a)
s=j instanceof A.y
i=s?j.a:null
if(s){h.y.m(0,i,l)
if(q)B.a.m(h.z,a,null)
break A}B.a.m(h.z,a,l)}},
$S:155}
A.qM.prototype={
$1(a){return t.W.a(a).b!=null},
$S:18}
A.qP.prototype={
$1(a){return a==null},
$S:3}
A.pr.prototype={
$1(a){var s,r,q,p,o,n,m,l=this.a,k=a instanceof A.y?l.h(0,a.a):a
A:{s=null
if(t.j.b(k)){r=A.b([],t.u)
for(q=J.a7(k),p=q.gq(k),o=l.b,l=l.a;p.k();){n=p.gn()
if(n instanceof A.y){m=n.a
if(o.v(m)){m=o.h(0,m)
m.toString
m=new A.a3(l,m)
m.t()
m.t()
m.t()
m=m.V()}else m=null}else m=n
m=A.fu(A.O(m))
if(m!=null)r.push(m)}B:{if(r.length===q.gl(k)&&B.a.Y(r,new A.ps())){l=r
break B}l=s
break B}break A}l=s
break A}return l},
$S:157}
A.ps.prototype={
$1(a){return isFinite(A.a5(a))},
$S:10}
A.pp.prototype={
$1(a){var s,r,q
t.H.a(a)
s=t.u
r=A.b([],s)
for(q=0;q<a.length;q+=2)r.push(a[q])
s=A.b([],s)
for(q=1;q<a.length;q+=2)s.push(a[q])
return this.a.by(B.a.W(r,B.r),B.a.W(s,B.r),B.a.W(r,B.o),B.a.W(s,B.o))},
$S:158}
A.pq.prototype={
$1(a){var s,r,q,p=null,o=t.iw.a(a).a,n=J.w(o),m=n.gl(o)===4,l=p,k=p,j=p
if(m){s=n.h(o,0)
l=n.h(o,1)
k=n.h(o,2)
j=n.h(o,3)}else s=p
if(!m)throw A.f(A.M("Pattern matching error"))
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
$S:159}
A.nz.prototype={
$1(a){return J.b7(this.a,new A.nA(t.H.a(a)))},
$S:17}
A.nA.prototype={
$1(a){return A.x2(t.W.a(a).a,this.a)},
$S:18}
A.nt.prototype={
$1(a){return J.b7(this.a,new A.ns(t.H.a(a)))},
$S:17}
A.ns.prototype={
$1(a){return A.pR(this.a,t.W.a(a).a)>0.5},
$S:18}
A.nu.prototype={
$1(a){return J.hq(this.a,new A.nr(t.H.a(a)))},
$S:17}
A.nr.prototype={
$1(a){return A.pR(t.W.a(a).a,this.a)>0.5},
$S:18}
A.nv.prototype={
$1(a){return A.pR(this.a,t.W.a(a).a)>0.5},
$S:18}
A.nw.prototype={
$1(a){return J.b7(t.B.a(a).w,new A.nq(this.a))},
$S:8}
A.nq.prototype={
$1(a){return this.a.$1(t.T.a(a).e)},
$S:4}
A.nx.prototype={
$2(a,b){var s,r=t.dC
r.a(a)
s=this.a
return B.c.a9(A.n4(r.a(b).b,s),A.n4(a.b,s))},
$S:160}
A.ny.prototype={
$1(a){return J.b7(t.e.a(a).a,new A.np())},
$S:161}
A.np.prototype={
$1(a){return t.B.a(a).gbT()},
$S:8}
A.o0.prototype={
$1(a){var s
t.H.a(a)
s=this.a.a
return A.x2(s,a)||A.pR(a,s)>0.5},
$S:17}
A.pk.prototype={
$1(a){return A.am(a).length!==0},
$S:39}
A.pl.prototype={
$1(a){return t.ce.a(a).a[1]},
$S:67}
A.pm.prototype={
$1(a){return t.ce.a(a).a[2]},
$S:67}
A.n2.prototype={
$1(a){var s,r=a.h(0,1)
r.toString
s=A.ee(r,8)
if(s==null){r=a.h(0,1)
r.toString}else r=A.c6(s)
return r},
$S:68}
A.n6.prototype={
$1(a){return J.X(t.H.a(a),0)},
$S:6}
A.n7.prototype={
$1(a){return J.X(t.H.a(a),1)},
$S:6}
A.n8.prototype={
$1(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,0)+s.h(a,2)},
$S:6}
A.n9.prototype={
$1(a){var s
t.H.a(a)
s=J.w(a)
return s.h(a,1)+s.h(a,3)},
$S:6}
A.tw.prototype={
$3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=t.G
e.a(a)
e.a(b)
e.a(c)
s=A.Y(t.S)
r=f.a
q=[b]
B.a.A(q,A.BN(r,a))
r.cN(q,s)
q=f.b
if(!s.J(0,q.gaX(q)))return b
q=t.N
p=t.X
o=A.bu(b,q,p)
n=J.r(f.c?B.cy:c.gaa())
m=f.d
l=m.b
m=m.a
k=r.b
r=r.a
while(n.k()){j=n.gn()
i=c.h(0,j)
if(i instanceof A.y){h=i.a
if(l.v(h)){h=l.h(0,h)
h.toString
h=new A.a3(m,h)
h.t()
h.t()
h.t()
h=h.V()
i=h}else i=null}g=b.h(0,j)
if(g instanceof A.y){h=g.a
if(k.v(h)){h=k.h(0,h)
h.toString
h=new A.a3(r,h)
h.t()
h.t()
h.t()
h=h.V()
g=h}else g=null}if(e.b(i))h=!e.b(g)||!i.gaa().Y(0,g.gbw())
else h=!1
if(h){h=A.cS(q,p)
h.A(0,i)
if(e.b(g))h.A(0,g)
o.m(0,j,h)}}return o},
$S:69}
A.tu.prototype={
$1(a){var s=this.a.h(0,A.m(a))
return t.f.b(s)&&J.D(s.h(0,"Type"),"/Pages")&&s.v("Parent")&&s.v("Resources")},
$S:0}
A.tv.prototype={
$3(a,b,c){var s=t.G
s.a(a)
s.a(b)
s.a(c)
return a.v("Resources")?b:c},
$S:69}
A.jL.prototype={}
A.dp.prototype={
gcj(){var s,r=A.b([],t.t)
for(s=this.w;s!=null;s=s.b)r.push(s.a)
return new A.aV(r,t.bs)}}
A.jT.prototype={}
A.lX.prototype={
eR(a,b){var s
if(t.f.b(a)){s=a.h(0,B.f.aB(b,1))
if(s instanceof A.y)s=this.a.h(0,s.a)}else s=null
return s},
ig(a){var s=this.f,r=s.h(0,a)
if(r==null){r=new A.lY(this,a).$0()
s.m(0,a,r)
s=r}else s=r
return s},
ih(a){var s,r,q,p,o,n=this,m=n.r,l=m.h(0,a)
if(l==null){s=n.e
l=!1
if(s===$){r=n.b.h(0,"XObject")
if(r instanceof A.y)r=n.a.h(0,r.a)
n.e!==$&&A.ai()
s=n.e=r}q=n.eR(s,a)
A:{if(t.f.b(q)){p=q.h(0,"Subtype")
if(p==null)o=q.v("Subtype")
else o=!0
if(o)l="/Image"===p}break A}m.m(0,a,l)
m=l}else m=l
return m},
jI(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null,a3=A.b([],t.pl),a4=a1.c,a5=a4.gb6(),a6=A.b([],t.pa),a7=new A.dP(a2,!1,1)
for(s=A.a0(a5,0,t.a7),r=J.r(s.a),q=s.b,s=new A.z(r,q,A.h(s).i("z<1>")),p=t.A,o=a4.gfJ(),n=a4.a,m=a2,l=0,k=!1;s.k();){j=s.c
j=j>=0?new A.v(q+j,r.gn()):A.q(A.G())
i=j.a
h=j.b
g=h.a
f=h.b
e=A.jA(f,p)
if("q"===g){B.a.p(a6,a7)
continue}d="Q"===g
if(d&&a6.length===0){++l
continue}if(d){if(0>=a6.length)return A.a(a6,-1)
a7=a6.pop()
continue}if("BT"===g){k=!0
continue}if("ET"===g){k=!1
continue}if("Tz"===g&&e!=null){if(e.a===B.ah){j=A.fu(B.k.ad(A.a2(n,e.b,e.c)))
if(j==null)j=0}else j=0
a7=new A.dP(a7.a,a7.b,j/100)
continue}if("Tf"===g){j=f.length
j=j>1&&f[j-2].a===B.K}else j=!1
if(j){j=f.length
c=j-2
if(!(c>=0))return A.a(f,c)
c=f[c]
b=B.k.ad(A.a2(n,c.b,c.c))
c=a1.ig(b)
a7=new A.dP(B.f.aB(b,1),c,a7.c)
continue}if("BMC"===g||"BDC"===g){j=m==null?a2:m.c
j=(j==null?0:j)+1
m=new A.jL(i,m,j)
if(j>201)throw A.f(B.eh)
continue}if("EMC"===g){m=m==null?a2:m.b
continue}j=!1
if("Tj"===g||"'"===g||'"'===g||"TJ"===g)if(e!=null)j=e.a===B.ai?B.a.J(e.d,o):a4.cQ(e)
if(j){a=a1.i2(i)
B.a.p(a3,new A.dp(h,!0,a7.c,a1.eQ(e),a.a,a.b,a7.b,m,a2,a7.a))
continue}if("BI"===g){B.a.p(a3,new A.dp(h,!1,1,0,0,!1,!1,m,a2,a2))
continue}if("Do"===g)j=(e==null?a2:e.a)===B.K
else j=!1
if(j){a0=B.k.ad(A.a2(n,e.b,e.c))
if(a1.ih(a0))B.a.p(a3,new A.dp(h,!1,1,0,0,!1,!1,m,B.f.aB(a0,1),a2))}}s=B.f.a7("q\n",l+1)
r=k?"ET\n":""
q=m==null?a2:m.c
return new A.jT(a4,a3,a1.b,s,"\n"+r+B.f.a7("EMC\n",q==null?0:q)+B.f.a7("Q\n",a6.length+1))},
eQ(a){var s,r
if(a.a!==B.ai)return 0
s=a.d
r=A.E(s)
return new A.dE(s,r.i("k(1)").a(new A.lZ(this)),r.i("dE<1>")).bI(0,0,new A.m_(this),t.i)},
i2(a){var s,r,q,p,o,n,m,l
for(s=this.c,r=s.gb6(),r=A.aF(r,a+1,null,A.E(r).c),q=r.$ti,r=new A.aw(r,r.gl(0),q.i("aw<Z.E>")),q=q.i("Z.E"),p=s.gfJ(),o=0;r.k();){n=r.d
if(n==null)n=q.a(n)
m=n.a
l=n.b
if(B.ec.u(0,m))return B.bn
if(m!=="Tj"&&m!=="TJ"||l.length===0)continue
o+=this.eQ(B.a.gH(l))
n=B.a.gH(l)
if(n.a===B.ai?B.a.J(n.d,p):s.cQ(n))return new A.v(o,!0)}return B.bn}}
A.lY.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.d
if(m===$){s=n.b.h(0,"Font")
if(s instanceof A.y)s=n.a.h(0,s.a)
n.d!==$&&A.ai()
m=n.d=s}r=n.eR(m,this.b)
q=t.f
if(q.b(r)){p=r.h(0,"Encoding")
o=p instanceof A.y?n.a.h(0,p.a):p}else o=null
if(!B.f.fI(A.O(o),"-V"))n=q.b(o)&&J.D(o.h(0,"WMode"),"1")
else n=!0
return n},
$S:22}
A.lZ.prototype={
$1(a){return!this.a.c.cQ(t.A.a(a))},
$S:70}
A.m_.prototype={
$2(a,b){return A.a5(a)+this.a.c.fZ(t.A.a(b))},
$S:166}
A.ar.prototype={
C(a){return this.a}}
A.c9.prototype={}
A.cV.prototype={
b_(){return"OperandKind."+this.b}}
A.b2.prototype={}
A.bs.prototype={}
A.i9.prototype={
gb6(){var s,r=this,q=r.c
if(q===$){s=r.iq()
r.c!==$&&A.ai()
r.c=s
q=s}return q},
fZ(a){var s
if(a.a===B.ah){s=A.fu(B.k.ad(A.a2(this.a,a.b,a.c)))
if(s==null)s=0}else s=0
return s},
cQ(a){var s,r,q,p,o
t.A.a(a)
if(a.a!==B.aF)return!1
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
if(p!=null){if(i.length>1e6)throw A.f(B.ei)
B.a.p(i,p)
continue}o=l.b
n=B.k.ad(A.a2(s,q,o===q?l.b=o+1:o))
if(n==="BI")l.iC()
if(B.ed.u(0,n)){o=l.d
m=i.length
o+=1+m
l.d=o
if(o>2e6)throw A.f(B.eg)
q=m===0?q:B.a.gD(i).b
B.a.p(k,new A.bs(n,i,q,l.b))}i=A.b([],j)}},
dE(a){var s,r,q,p,o,n,m,l,k,j=this
if(a>60)throw A.f(B.ee)
s=j.b
r=j.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
if(47===p){j.b=s+1
j.fa()
return new A.b2(B.K,s,j.b,B.J)}if(40===p){j.iD()
return new A.b2(B.aF,s,j.b,B.J)}if(91===p){j.b=s+1
o=j.eN(93,a)
return new A.b2(B.ai,s,j.b,o)}n=60===p
if(n){m=s+1
m=m<q&&r[m]===60}else m=!1
if(m){j.b=s+2
o=j.eN(62,a)
m=j.b
if(m<q){if(!(m>=0&&m<q))return A.a(r,m)
r=r[m]===62}else r=!1
return new A.b2(B.bg,s,r?j.b=m+1:m,o)}if(n){l=B.e.bR(r,62,s)
if(l<0)throw A.f(B.bu)
r=l+1
j.b=r
return new A.b2(B.aF,s,r,B.J)}j.fa()
q=j.b
if(q===s)return null
k=r[s]
if(k>=48&&k<=57||k===43||k===45||k===46)return new A.b2(B.ah,s,q,B.J)
return B.e_.u(0,B.k.ad(A.a2(r,s,q)))?new A.b2(B.bh,s,j.b,B.J):null},
eN(a,b){var s,r,q,p,o,n,m=this,l=A.b([],t.aX)
for(s=b+1,r=m.a,q=r.length;;){m.dF()
p=m.b
if(p>=q)throw A.f(B.eE)
if(!(p>=0))return A.a(r,p)
if(r[p]===a){m.b=p+1
return l}o=m.dE(s)
n=m.b
if(n===p)throw A.f(B.eD)
if(++m.d>2e6)throw A.f(B.ef)
B.a.p(l,o==null?new A.b2(B.bh,p,n,B.J):o)}},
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
r=!A.zt(q[s])}else r=!1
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
if(p)return}throw A.f(B.bu)},
iC(){var s,r,q,p,o,n=this
for(s=n.a,r=s.length;;){n.dF()
q=n.b
if(q>=r)throw A.f(B.bt)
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
return}throw A.f(B.bt)},
ii(a,b){var s,r,q=this.a,p=q.length,o=a+b,n=a
for(;;){if(!(n<o&&n<p))break
if(!(n>=0&&n<p))return A.a(q,n)
s=q[n]
if(s<=126){if(s<32)r=!(s===32||s===10||s===13||s===9||s===12||s===0)
else r=!1
r=r||s===0}else r=!0
if(r)return!1;++n}return!0}}
A.tE.prototype={
$1(a){var s,r,q,p,o,n=this.a,m=this.b.h(0,a)
if(m instanceof A.y)m=n.h(0,m.a)
A:{if(m==null){n=B.a4
break A}if(t.j.b(m)){s=[]
for(r=J.r(m),q=n.b,n=n.a;r.k();){p=r.gn()
if(p instanceof A.y){o=p.a
if(q.v(o)){o=q.h(0,o)
o.toString
o=new A.a3(n,o)
o.t()
o.t()
o.t()
o=o.V()}else o=null}else o=p
s.push(o)}n=s
break A}n=[m]
break A}return n},
$S:167}
A.os.prototype={
$1(a){return A.m(a)!==62},
$S:0}
A.or.prototype={
$0(){var s,r,q,p,o,n=this.a,m=n.length
if(m===1)throw A.f(B.ey)
while(s=n.length,s<5)B.a.p(n,84)
for(r=0,q=0;q<s;++q)r=r*85+n[q]
s=A.b([],t.t)
for(p=m-1,o=0;o<p;++o){if(!(o<4))return A.a(B.aY,o)
s.push(B.b.af(B.b.dd(r,B.aY[o]),256))}this.b.p(0,s)
B.a.bO(n)},
$S:7}
A.tz.prototype={
$1(a){var s,r,q,p,o,n=this,m="FPDF_GetDocUserPermissions",l=a.a,k=a.b,j=t.a,i=t.S
if(A.iQ(a,l.j("FPDF_GetDocPermissions",A.b([k],j),i)))throw A.f(B.cc)
s=n.b
if(s!=null&&A.iQ(a,l.j(m,A.b([k],j),i))){r=n.c.b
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
if(q===s)A.q(B.bR)
l=$.vf()
if(!l.b.test(q)||B.ac.ae(q).length>127)A.q(B.c9)}return n.d.eg(k,!0)},
$S:168}
A.lL.prototype={
jN(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.is(),g=i.bh(h.h(0,"Root")),f=i.bh(h.h(0,"Info")),e=i.bh(h.h(0,"ID"))
if(g.length===0||e.length===0)A.bj()
s=t.S
r=A.x(s,s)
s=i.c
s.p(0,new Uint8Array(A.Q(new A.aB("%PDF-1.7\r\n%\xe2\xe3\xcf\xd3\r\n"))))
for(q=i.d,q=new A.a1(q,q.r,q.e,A.h(q).i("a1<1>"));q.k();){p=q.d
o=s.gl(s)
if(i.iN(p,g===A.O(p)+" 0 R"))r.m(0,p,o)}n=s.gl(s)
m=new A.a8(r,r.$ti.i("a8<1>")).gH(0)+1
q=""+m
p="xref\r\n0 "+q+"\r\n"
l=new A.bg(p)
for(k=0;k<m;++k){o=r.h(0,k)
p=o==null?"0000000000 65535 f\r\n":B.f.bU(A.O(o),10,"0")+" 00000 n\r\n"
p=l.a+=p}j=i.b
q=p+("trailer\r\n<</Size "+q+"/Root "+g)
l.a=q
q+=B.f.fI(f,"R")?"/Info "+f:""
l.a=q
q+="/ID"+e
l.a=q
q+=j==null?"":"/Encrypt"+j.b
l.a=q
l.a=q+(">>\r\nstartxref\r\n"+n+"\r\n%%EOF\r\n")
s.p(0,new Uint8Array(A.Q(new A.aB(l.C(0)))))
return s.bm()},
is(){var s,r,q,p,o,n=this,m=null,l=n.a,k=l.length,j=A.bI(l,k<100?0:k-100,m)
l=A.af("startxref\\s+(\\d+)\\s+%%EOF\\s*$",!0,!1,!1).cO(j)
if(l==null)s=m
else{l=l.b
if(1>=l.length)return A.a(l,1)
s=l[1]}if(s==null)A.bj()
n.f=A.bC(s,m)
if(n.an()!=="xref")A.bj()
for(r=n.an(),l=n.d;r!=="trailer";r=n.an()){q=A.bC(r,m)
for(k=q+A.bC(n.an(),m),p=q;p<k;++p){o=A.bC(n.an(),m)
n.an()
if(n.an()==="n")l.m(0,p,o)}}return n.dn()},
iN(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.e
B.a.bO(d)
s=e.d.h(0,a)
s.toString
e.f=s
s=""+a
if(e.an()!==s)A.bj()
if(e.an()!=="0")A.bj()
if(e.an()!=="obj")A.bj()
e.bg()
r=e.f
q=e.gdz()
p=q?e.dn():B.cN
if(!q)e.dR()
o=e.f
n=e.an()==="stream"
m=e.bh(p.h(0,"Type"))
l=e.bh(p.h(0,"Filter"))
if(n&&m==="/XRef")return!1
if(l==="/Standard"&&p.v("U")){if(p.v("EFF")&&e.bh(p.h(0,"EFF"))!==e.bh(p.h(0,"StmF")))A.wq()
return!1}k=new A.lO(e,r)
if(b&&e.b!=null&&!p.v("Extensions"))k.$1("/Extensions<</ADBE<</BaseVersion/1.7/ExtensionLevel 8>>>>")
if(!n){d=e.c
d.p(0,new Uint8Array(A.Q(new A.aB(s+" 0 obj\r\n"))))
e.eB(r,o)
d.p(0,new Uint8Array(A.Q(new A.aB("\r\nendobj\r\n"))))
return!0}if(B.f.u(l,"/Crypt"))A.wq()
j=e.f+2
i=p.h(0,"Length")
if(i==null)A.bj()
h=A.a2(e.a,j,j+e.iH(i))
g=h.length
e.f=j+g
if(e.an()!=="endstream")A.bj()
if(m==="/Metadata"&&l.length===0&&!B.e.gL(h)){if(0>=g)return A.a(h,0)
if(h[0]===120)k.$1("/Filter/FlateDecode")
if(h[0]===51)k.$1("/Filter/ASCIIHexDecode")}k=e.b
f=k==null?null:k.fW(h)
h=f==null?h:f
B.a.p(d,new A.bX(i.a,i.b,new Uint8Array(A.Q(new A.aB(""+h.length)))))
B.a.a1(d,new A.lP())
d=e.c
d.p(0,new Uint8Array(A.Q(new A.aB(s+" 0 obj\r\n"))))
e.eB(r,o)
d.p(0,new Uint8Array(A.Q(new A.aB("stream\r\n"))))
d.p(0,h)
d.p(0,new Uint8Array(A.Q(new A.aB("\r\nendstream\r\nendobj\r\n"))))
return!0},
eB(a,b){var s,r,q,p,o,n,m,l
for(s=this.e,r=s.length,q=this.c,p=this.a,o=a,n=0;n<s.length;s.length===r||(0,A.u)(s),++n,o=l){m=s[n]
l=m.b
q.p(0,A.a2(p,o,m.a))
q.p(0,m.c)}q.p(0,A.a2(p,o,b))},
iH(a){var s,r,q,p,o=this,n=o.bh(t.m.a(a)).split(" "),m=n.length
if(m===1){if(0>=m)return A.a(n,0)
return A.bC(n[0],null)}s=o.f
if(0>=m)return A.a(n,0)
r=n[0]
q=o.d.h(0,A.bC(r,null))
o.f=q==null?A.bj():q
if(0>=m)return A.a(n,0)
if(o.an()!==r)A.bj()
if(o.an()!=="0")A.bj()
if(o.an()!=="obj")A.bj()
p=A.bC(o.an(),null)
o.f=s
return p},
bh(a){return a==null?"":A.bI(this.a,a.a,a.b)},
dn(){var s,r,q,p,o,n,m,l=this,k=A.x(t.N,t.m)
l.bg()
if(!l.gdz())A.bj()
l.f+=2
l.bg()
s=l.a
r=s.length
for(;;){q=l.f
if(!(q>=0&&q<r))return A.a(s,q)
p=s[q]
if(!(p!==62))break
if(p!==47)A.bj()
o=B.f.aB(l.an(),1)
l.bg()
n=l.f
l.dR()
k.m(0,o,new A.v(n,l.f))
l.bg()}l.f=q+2
m=k.h(0,"Contents")
if(m!=null)s=k.v("ByteRange")||B.eb.u(0,l.bh(k.h(0,"Type")))
else s=!1
if(s)B.a.bV(l.e,new A.lM(m))
return k},
dR(){var s,r,q,p,o,n,m,l,k,j=this
j.bg()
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
q=o?A.A5(l):new Uint8Array(A.Q(new A.aB(A.hm(l))))
B.a.p(j.e,new A.bX(r,s,q))}}else if(p===60)j.dn()
else if(p===91){++j.f
j.bg()
for(;;){r=j.f
if(!(r>=0&&r<q))return A.a(s,r)
if(!(s[r]!==93))break
j.dR()
j.bg()}j.f=r+1}else{if(j.an().length===0)A.bj()
if(p<48||p>57)return
k=j.f
if(j.an()!=="0"||j.an()!=="R")j.f=k}},
i7(){var s,r,q=this,p=A.b([],t.t),o=++q.f,n=q.a,m=n.length,l=null
for(;;){if(!(o>=0&&o<m))return A.a(n,o)
s=n[o]
if(!(s!==62))break
A:{if(s===32||s===13||s===10||s===0||s===9||s===12)break A
r=A.bC(A.c6(s),16)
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
o=new A.lN()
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
o.bg()
s=o.f
r=o.a
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
if(r[s]===47){p=s+1
o.f=p}else p=s
for(;;){if(!(p>=0&&p<q))return A.a(r,p)
p=r[p]
if(!(!(p===32||p===13||p===10||p===0||p===9||p===12)&&!B.e7.u(0,p)))break
p=++o.f}return A.bI(r,s,o.f)},
bg(){var s,r,q=this.a,p=q.length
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
A.lO.prototype={
$1(a){var s=this.b+2
return B.a.e1(this.a.e,0,new A.bX(s,s,new Uint8Array(A.Q(new A.aB(a)))))},
$S:71}
A.lP.prototype={
$2(a,b){var s=t.kW
return B.b.a9(s.a(a).a,s.a(b).a)},
$S:170}
A.lM.prototype={
$1(a){return t.kW.a(a).a===this.a.a},
$S:171}
A.lN.prototype={
$1(a){return a>=48&&a<56},
$S:0}
A.ia.prototype={}
A.jW.prototype={
$1(a){var s=this.b
B.e.bq(this.a.ao(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.i("0(c)")}}
A.jV.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.yH(B.e.gK(new Uint8Array(A.Q(this.c.ao(a,q)))),0,B.b.a3(q,2))
r=B.u.ah(s,0)
return A.bI(s,0,r<0?s.length:r)},
$S:32}
A.fE.prototype={
j(a,b,c){var s,r,q,p,o
A.uQ(c,t.n,"T","_call")
t.oT.a(b)
s=A.d3(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.u)(b),++p)r.push(b[p])
o=A.wI(s[a].apply(s,r))
return c.a(o==null?null:A.m(o))},
cE(a){var s=this.j("calloc",A.b([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.f(B.ap)
return s},
ao(a,b){return A.vL(t.eb.a(A.d3(this.a.memory).buffer),a,b)},
cX(a){var s,r=this,q=r.cE(512),p=r.ao(q,4)
p.$flags&2&&A.l(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.j("FPDFDOC_InitFormFillEnvironment",A.b([a,q],p),t.S)
if(s===0)r.j("free",A.b([q],p),t.n)
else r.b.m(0,s,q)
return s},
eg(a,b){var s,r,q,p,o=this,n=A.b([],t.h),m=new A.d_(n)
n=new A.kT(o,m)
q=o.a
if(typeof n=="function")A.q(A.b8("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e,f,g){return c(d,e,f,g,arguments.length)}}(A.AD,n)
p[$.j0()]=n
s=A.m(q.addFunction(p,"iiii"))
try{r=b?4:0
n=!J.D(A.jX(o,A.b([1,s],t.t),new A.kS(o,a,r),t.S),0)?m.bm():null
return n}finally{q.removeFunction(s)}},
iX(a){return this.j("FPDF_CloseXObject",A.b([A.m(a)],t.a),t.n)},
jB(a,b,c){var s,r,q=this,p=new A.kR(q,b),o=q.a
if(typeof p=="function")A.q(A.b8("Attempting to rewrap a JS function.",null))
r=function(d,e){return function(f,g,h,i){return d(e,f,g,h,i,arguments.length)}}(A.AE,p)
r[$.j0()]=p
s=A.m(o.addFunction(r,"iiiii"))
try{p=A.jX(q,A.b([c,s,0],t.t),new A.kQ(q,a),t.S)
return p}finally{o.removeFunction(s)}}}
A.kT.prototype={
$3(a,b,c){A.m(a)
this.b.p(0,new Uint8Array(A.Q(this.a.ao(A.m(b),A.m(c)))))
return 1},
$S:172}
A.kS.prototype={
$1(a){return this.a.j("FPDF_SaveAsCopy",A.b([this.b,a,this.c],t.a),t.S)},
$S:1}
A.kR.prototype={
$4(a,b,c,d){var s
A.m(a)
A.m(b)
A.m(c)
A.m(d)
s=this.a
B.e.bq(s.ao(c,d),0,s.ao(this.b+b,d))
return 1},
$S:58}
A.kQ.prototype={
$1(a){return this.a.j("FPDFImageObj_LoadJpegFileInline",A.b([0,0,this.b,a],t.a),t.S)},
$S:1}
A.t8.prototype={
$1(a){return B.c.aF(A.a5(a),2)},
$S:19}
A.ta.prototype={
$1(a){return this.a.p(0,B.p.ae(a))},
$S:71}
A.t9.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.a.p(r,q.gl(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.p(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:173}
A.tA.prototype={
$1(a){var s=a.b,r=t.a,q=t.S
if(a.a.j("FPDF_GetFormType",A.b([s],r),q)===2)throw A.f(B.bT)
s=this.a.j("FPDF_GetSecurityHandlerRevision",A.b([s],r),q)
r=A.bH(a.bX(!0))
return new A.v(r,s>=0?A.bH(a.az()):null)},
$S:174}
A.qi.prototype={
$1(a){var s,r,q,p,o,n
for(s=a.b,r=t.a,q=t.S,p=a.a.j("FPDF_GetPageCount",A.b([s],r),q)-1,o=this.a,n=t.n;p>=0;--p)o.j("FPDFPage_Delete",A.b([s,p],r),n)
o.j("FPDF_ClosePage",A.b([o.j("FPDFPage_New",A.b([s,0,1,1],r),q)],r),n)
a.Z(0,new A.qh(this.b,o,a),t.P)
return A.bH(a.az())},
$S:175}
A.qh.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=this.a,s=new A.aA(s,s.r,s.e,A.h(s).i("aA<2>")),r=this.b,q=this.c.b,p=t.a,o=t.S,n=t.n;s.k();){m=s.d
l=r.j("FPDFPageObj_NewImageObj",A.b([q],p),o)
r.j("FPDFPage_InsertObject",A.b([a,l],p),n)
A.ck(r,m.b,new A.qg(r,l,m),o)}if(r.j("FPDFPage_GenerateContent",A.b([a],p),o)===0)A.q(B.E)},
$S:5}
A.qg.prototype={
$1(a){return this.a.jB(this.b,a,this.c.b.length)},
$S:1}
A.qj.prototype={
$2(a,b){var s,r
A.m(a)
A.m(b)
s=this.a.bL(b)
r=A.bu(this.c.h(0,a).a,t.N,t.X)
r.m(0,"Length",""+s.length)
this.b.b4(0,b,r,s)},
$S:176}
A.pV.prototype={
$2(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="Pattern matching error",b=t.H
b.a(a0)
s=e.a
r=t.a
q=t.S
p=s.j("FPDFPageObj_GetType",A.b([a],r),q)
if(p!==3&&p!==5)return
o=A.ap(s,24,new A.pW(s,a,a0),b)
if(p===5){for(n=0;n<s.j("FPDFFormObj_CountObjects",A.b([a],r),q);++n)e.$2(s.j("FPDFFormObj_GetObject",A.b([a,n],r),q),o)
return}m=A.ap(s,8,new A.pX(s,a),t.mC)
b=m.length
s=b===2
if(s){if(0>=b)return A.a(m,0)
l=m[0]
if(1>=b)return A.a(m,1)
k=m[1]}else{k=d
l=k}if(!s)throw A.f(A.M(c))
if(l!==1000003||e.b.u(0,k))return
b=J.w(o)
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
if(f==null)f=new A.en(0,0)
if(typeof g!=="number")return g.a7()
if(typeof j!=="number")return j.a7()
s=Math.max(f.b,Math.sqrt(g*g+j*j))
if(typeof i!=="number")return i.a7()
if(typeof h!=="number")return h.a7()
b.m(0,k,new A.en(Math.max(f.a,Math.sqrt(i*i+h*h)),s))},
$S:43}
A.pW.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g="Pattern matching error",f=this.a
f.j("FPDFPageObj_GetMatrix",A.b([this.b,a],t.a),t.S)
s=A.bG(f,a,4)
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
f=J.w(r)
q=f.gl(r)===4
l=h
k=h
j=h
if(q){i=f.h(r,0)
l=f.h(r,1)
k=f.h(r,2)
j=f.h(r,3)}else i=h
if(!q)A.q(A.M(g))
if(typeof m!=="number")return m.a7()
if(typeof i!=="number")return A.C(i)
if(typeof p!=="number")return p.a7()
if(typeof k!=="number")return A.C(k)
if(typeof l!=="number")return A.C(l)
if(typeof j!=="number")return A.C(j)
if(typeof o!=="number")return o.a7()
if(typeof n!=="number")return n.a7()
return A.b([m*i+p*k,m*l+p*j,o*i+n*k,o*l+n*j],t.u)},
$S:12}
A.pX.prototype={
$1(a){var s=this.a
s.j("FPDFImageObj_GetImagePixelSize",A.b([this.b,a,a+4],t.a),t.S)
return J.vi(B.e.gK(new Uint8Array(A.Q(s.ao(a,8)))))},
$S:177}
A.pU.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=a.a,r=a.b,q=t.a,p=t.S,o=this.a,n=this.b,m=this.c,l=t.P,k=0;k<s.j("FPDF_GetPageCount",A.b([r],q),p);++k)a.Z(k,new A.pT(o,n,m),l)},
$S:46}
A.pT.prototype={
$1(a){var s,r,q,p,o,n,m,l,k
for(s=this.b,r=t.a,q=t.S,p=this.c,o=this.a,n=t.u,m=0;m<s.j("FPDFPage_CountObjects",A.b([a],r),q);++m){l=s.j("FPDFPage_GetObject",A.b([a,m],r),q)
k=o.a
p.$2(l,A.b([k,0,0,k],n))}},
$S:5}
A.oa.prototype={
$1(a){var s,r=this.b.h(0,A.am(a))
if(r instanceof A.y)r=this.a.h(0,r.a)
if(!t.j.b(r))s=t.f.b(r)&&r.v("FunctionType")
else s=!0
return s},
$S:39}
A.lQ.prototype={
dA(a){var s,r=this.c.h(0,"Filter")
if(r instanceof A.y)r=this.a.h(0,r.a)
s=J.d7(r)
if(!s.U(r,a))s=t.j.b(r)&&s.u(r,a)
else s=!0
return s},
fo(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="ColorSpace",a1=a.a,a2=a.b,a3=a1.bL(a2),a4=t.N,a5=t.X,a6=A.x(a4,a5)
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
m=A.i4([a2],s)
a1.cN(a6,m)
l=m.W(0,B.ab)+1
k=l+1
j=l+2
i=l+3
h=new Uint8Array(A.Q(new A.aB("/P Do")))
s=A.x(s,t._)
g=new A.c3(s)
r=t.K
g.aD(0,l,A.ae(["Type","/Catalog","Pages",new A.y(k)],a4,r))
g.aD(0,k,A.ae(["Type","/Pages","Count","1","Kids",A.b([new A.y(j)],t.cH)],a4,r))
g.aD(0,j,A.ae(["Type","/Page","Parent",new A.y(k),"MediaBox",A.b(["0","0","1","1"],t.s),"Contents",new A.y(i),"Resources",A.ae(["XObject",A.ae(["P",new A.y(a2)],a4,t.a4)],a4,t.bS)],a4,r))
g.b4(0,i,A.ae(["Length",""+h.length],a4,a4),h)
for(r=A.aN(m,m.r,m.$ti.c),q=r.$ti.c,n=a1.a,f=a1.b,a1=a1.c,e=t.h;r.k();){d=r.d
if(d==null)d=q.a(d)
if(d!==a2){c=f.h(0,d)
c.toString
b=a1.h(0,d)
b.toString
s.m(0,d,A.b([A.a2(n,c,b)],e))}}g.b4(0,a2,a6,a3)
return g.aS(A.ae(["Root",new A.y(l)],a4,a5))},
hk(a,b,c){var s,r,q,p,o,n,m=this,l="ColorSpace",k=A.x(t.N,t.X)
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
if(n!=null)k.m(0,o,n)}return new A.fU(k,c)}}
A.lR.prototype={
$1(a){var s=this.b.h(0,a)
return s instanceof A.y?this.a.h(0,s.a):s},
$S:178}
A.lS.prototype={
$1(a){var s=A.ee(A.O(this.a.$1(a)),null)
return s==null?0:s},
$S:179}
A.o4.prototype={
$1(a){return a.Z(0,new A.o3(this.a,this.b,this.c),t.C)},
$S:38}
A.o3.prototype={
$1(a){return A.wO(this.a,a,this.b,this.c)},
$S:23}
A.pQ.prototype={
$1(a){var s=this,r=s.a,q=t.a
r.j("FPDF_ClosePage",A.b([r.j("FPDFPage_New",A.b([a.b,0,1,1],q),t.S)],q),t.n)
return a.Z(0,new A.pP(a,s.b,r,s.c,s.d),t.C)},
$S:38}
A.pP.prototype={
$1(a){var s=this
A.xK(s.a,a,s.b,B.b6)
return A.wO(s.c,a,s.d,s.e)},
$S:23}
A.o1.prototype={
$1(a){var s=this
return s.a.j("FPDF_RenderPageBitmap",A.b([a,s.b,0,0,s.c,s.d,0,0],t.a),t.n)},
$S:2}
A.q5.prototype={
$1(a){var s=this.a.a,r=a*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:0}
A.k0.prototype={
fW(a){var s,r,q=a.length,p=16-B.b.af(q,16),o=A.iZ(16)
q=16+q
s=q+p
r=new Uint8Array(s)
B.e.bq(r,0,o)
B.e.bq(r,16,a)
B.e.aE(r,q,s,p)
this.a.dZ(r)
return r}}
A.k1.prototype={
$2(a,b){var s,r,q,p,o
t.L.a(b)
s=B.ac.ae(a)
r=A.iZ(8)
q=A.iZ(8)
p=A.t(A.y5(s,r,b),t.S)
B.a.A(p,r)
B.a.A(p,q)
o=new Uint8Array(A.Q(p))
p=A.u_(A.y5(s,q,b))
return new A.v(o,A.wQ(new A.eG(p),new Uint8Array(16),this.a))},
$1(a){return this.$2(a,B.av)},
$S:180}
A.tB.prototype={
$2(a,b){return A.m(a)+A.m(b)},
$S:11}
A.y.prototype={}
A.b4.prototype={
hn(a){var s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.length,h=B.k.ad(A.a2(j,i<64?0:i-64,k)),g=A.bC(B.a.gD(B.f.eh(B.f.ck(B.f.aB(h,B.f.jz(h,"startxref")+9)),A.af("\\s",!0,!1,!1))),k),f=new A.a3(j,g)
f.t()
for(s=f.t(),j=l.b;s!=="trailer";s=f.t()){r=A.bC(s,k)
q=A.bC(f.t(),k)
for(p=0;p<q;++p){o=A.bC(f.t(),k)
f.t()
if(f.t()==="n")j.m(0,r+p,o)}}i=t.G
i=i.a(i.a(f.V()))
l.d!==$&&A.dU()
l.d=i
i=A.h(j).i("aJ<1,2>")
n=A.t(new A.aJ(j,i),i.i("e.E"))
B.a.a1(n,new A.k3())
for(j=l.c,p=0;i=n.length,p<i;){m=n[p];++p
i=p<i?n[p].b:g
j.m(0,m.a,i)}},
h(a,b){return this.b.v(b)?this.f0(b).V():null},
jd(a){return a instanceof A.y?this.h(0,a.a):a},
bL(a){var s,r,q=this.f0(a)
q.V()
q.t()
s=q.b
r=this.c.h(0,a)
r.toString
return A.a2(this.a,s+2,r-21)},
cN(a,b){var s,r,q,p,o,n,m,l,k
t.nO.a(b)
s=[a]
for(r=t.j,q=t.f,p=this.b,o=this.a;n=s.length,n!==0;){if(0>=n)return A.a(s,-1)
m=s.pop()
if(m instanceof A.y){n=m.a
if(b.u(0,n))continue
if(p.v(n)){l=p.h(0,n)
l.toString
l=new A.a3(o,l)
l.t()
l.t()
l.t()
k=l.V()}else k=null
if(q.b(k)&&B.a.u(B.cJ,k.h(0,"Type")))continue
b.p(0,n)
s.push(k)}else if(q.b(m))B.a.A(s,m.gaG())
else if(r.b(m))B.a.A(s,m)}},
f0(a){var s=this.b.h(0,a)
s.toString
s=new A.a3(this.a,s)
s.t()
s.t()
s.t()
return s}}
A.k3.prototype={
$2(a,b){var s=t.p6
return B.b.a9(s.a(a).b,s.a(b).b)},
$S:181}
A.c3.prototype={
b4(a,b,c,d){var s=t.h,r=A.b([B.p.ae(""+b+" 0 obj\r\n"),B.p.ae(A.cB(c))],s)
if(d!=null)B.a.A(r,A.b([B.p.ae("stream\r\n"),d,B.p.ae("\r\nendstream")],s))
r.push(B.p.ae("\r\nendobj\r\n"))
this.a.m(0,b,r)
return r},
aD(a,b,c){return this.b4(0,b,c,null)},
fm(a,b,c){var s,r,q,p,o,n,m,l,k
t.o_.a(c)
for(s=b.b,r=new A.a1(s,s.r,s.e,A.h(s).i("a1<1>")),q=b.a,p=b.c,o=this.a,n=t.h;r.k();){m=r.d
if(c.v(m))this.aD(0,m,c.h(0,m))
else{l=s.h(0,m)
l.toString
k=p.h(0,m)
k.toString
o.m(0,m,A.b([A.a2(q,l,k)],n))}}},
aS(a){var s,r,q,p,o,n,m,l,k,j
t.G.a(a)
s=new A.d_(A.b([],t.h))
s.p(0,B.p.ae("%PDF-1.7\r\n%\xa1\xb3\xc5\xd7\r\n"))
r=this.a
q=A.h(r).i("a8<1>")
p=A.t(new A.a8(r,q),q.i("e.E"))
B.a.aZ(p)
o=new A.bg("xref\r\n0 1\r\n0000000000 65535 f\r\n")
for(n=0;q=p.length,n<q;++n){if(n!==0){m=p[n]
l=n-1
if(!(l>=0))return A.a(p,l)
l=m!==p[l]+1
m=l}else m=!0
if(m){k=n+1
for(;;){if(!(k<q&&p[k]===p[k-1]+1))break;++k}o.a+=""+p[n]+" "+(k-n)+"\r\n"}o.a+=B.f.bU(""+s.gl(0),10,"0")+" 00000 n\r\n"
if(!(n<p.length))return A.a(p,n)
q=r.h(0,p[n])
q.toString
B.a.a4(q,s.giQ(s))}j=s.gl(0)
r=A.bu(a,t.N,t.X)
r.m(0,"Size",""+(B.a.gH(p)+1))
r="trailer\r\n"+A.cB(r)+"\r\n"
o.a=(o.a+=r)+("startxref\r\n"+j+"\r\n%%EOF\r\n")
s.p(0,B.p.ae(o.C(0)))
return s.bm()}}
A.tb.prototype={
$1(a){return A.v6(a,this.a)},
$S:72}
A.tc.prototype={
$1(a){return A.v6(a,this.a)},
$S:72}
A.ts.prototype={
$2(a,b){return new A.a6(A.am(a),A.eD(b,this.a),t.eB)},
$S:183}
A.a3.prototype={
cA(){var s,r,q=this.a,p=q.length
for(;;){s=this.b
if(!(s>=0&&s<p))return A.a(q,s)
r=q[s]
if(!(r===32||r===13||r===10||r===9||r===0))break
this.b=s+1}return r},
t(){var s,r,q,p,o,n=this
n.cA()
s=n.b
r=n.b=s+1
q=n.a
p=q.length
for(;;){if(r<p){if(!(r>=0))return A.a(q,r)
o=q[r]
o=!(o===32||o===13||o===10||o===9||o===0)&&!A.A7(o)}else o=!1
if(!o)break;++r
n.b=r}return B.k.ad(A.a2(q,s,r))},
V(){var s,r,q,p,o,n,m,l,k=this,j=A.c6(k.cA()),i="<"===j
if(i){s=k.a
r=k.b+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]===60
s=r}else s=!1
if(s){k.b+=2
q=A.x(t.N,t.X)
while(k.cA()!==62)q.m(0,B.f.aB(k.t(),1),k.V())
k.b+=2
return q}if("["===j){++k.b
p=[]
while(k.cA()!==93)p.push(k.V());++k.b
return p}if(i){o=k.b
s=k.a
r=B.e.bR(s,62,o)+1
k.b=r
return B.k.ad(A.a2(s,o,r))}if("("===j)return k.iG()
n=k.t()
m=A.ee(n,null)
l=k.b
if(m==null)return n
if(k.t()==="0"&&k.t()==="R")return new A.y(m)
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
return B.k.ad(A.a2(o,p,s))}}
A.iq.prototype={
geO(){var s,r=this,q=r.c
if(q===$){s=A.iX(r.a,B.ay)
r.c!==$&&A.ai()
r.c=s
q=s}return q},
gdB(){var s,r=this,q=r.d
if(q===$){s=r.geO()
if(s==null)s=B.a6
r.d!==$&&A.ai()
q=r.d=s}return q},
giJ(){var s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i===$){s=A.b([],t.js)
for(r=j.gdB(),q=r.length,p=t.w,o=t.d,n=t.fC,m=0;m<r.length;r.length===q||(0,A.u)(r),++m){l=A.b([r[m]],p)
k=new A.dQ(A.b([],o),A.b([],n))
k.de(l)
s.push(k)}j.f!==$&&A.ai()
j.f=s
i=s}return i},
ges(){var s,r,q,p,o,n=this,m=n.r
if(m===$){s=A.x(t.S,t.B)
for(r=n.a,q=r.length,p=0;p<r.length;r.length===q||(0,A.u)(r),++p){o=r[p]
s.m(0,o.a,o)}n.r!==$&&A.ai()
n.r=s
m=s}return m},
eK(a){var s=this.x,r=s.h(0,a)
if(r==null){r=this.eY(a,this.b)
s.m(0,a,r)
s=r}else s=r
return s},
eY(a,b){var s,r,q,p
t.eN.a(b)
this.bN(b.length*(J.aa(a.w)+5))
s=A.b([],t.oO)
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.u)(b),++q){p=b[q]
if(p.jm(a))s.push(p)}return s},
bN(a){if((this.y+=a)>1e9)throw A.f(B.aL)},
fM(a){var s=!1
if(this.a.length!==0)if(J.eF(a.a)){s=this.fF(a)
s=s==null?null:s.a!==0
s=s!==!1}return s},
jl(a){return B.a.J(this.a,new A.kP(t.H.a(a)))},
fF(a){var s,r
try{s=this.geO()==null?null:this.hL(a)
return s}catch(r){if(A.az(r) instanceof A.iK)return null
else throw r}},
hL(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.w
if(a6===$){s=A.ul(a5.a)
a5.w!==$&&A.ai()
a5.w=s
a6=s}r=a7.a
a5.bN(a6*A.ul(r))
q=A.wu(a7)
p=new A.kM(a5,q)
o=A.b([],t.v)
for(n=a5.a,m=n.length,l=t.oO,k=0;k<n.length;n.length===m||(0,A.u)(n),++k){j=n[k]
if(a5.eY(j,A.b([q],l)).length!==0&&!p.$1(j))o.push(j)}m=t.S
l=A.Y(m)
for(i=o.length,k=0;h=o.length,k<h;o.length===i||(0,A.u)(o),++k)l.p(0,o[k].a)
a5.bN((h+A.ul(o))*500)
i=q.gh7()
o=A.iX(o,B.ay)
o=[i,A.wD(o==null?B.a6:o)]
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
s=new A.dQ(A.b([],f),A.b([],e))
s.de(b)
a5.e!==$&&A.ai()
a5.e=s
a6=s}b=a6.e0(c,g)
a=b.$ti
b=new A.bA(b.a(),a.i("bA<1>"))
a=a.c
while(b.k()){a0=b.b
if(a0==null)a0=a.a(a0)
if(!a5.eq(a0,c))l.A(0,a0)}for(b=A.a0(a5.giJ(),0,h),a=J.r(b.a),a0=b.b,b=new A.z(a,a0,A.h(b).i("z<1>"));b.k();){a1=b.c
a1=a1>=0?new A.v(a0+a1,a.gn()):A.q(A.G())
a2=a1.a
a1=a1.b.a
a1===$&&A.j()
if(a1.length*2<c.length||!d.e0(a1,g).gq(0).k())continue
a3=A.Y(m)
a4=a5.gdB()
if(!(a2>=0&&a2<a4.length))return A.a(a4,a2)
a4=J.r(a4[a2].a)
while(a4.k())a3.p(0,a4.gn().a)
if(!a5.eq(a3,a1))l.A(0,a3)}}r=A.t(r,t.B)
for(o=A.aN(l,l.r,l.$ti.c),m=o.$ti.c;o.k();){i=o.d
if(i==null)i=m.a(i)
i=a5.ges().h(0,i)
i.toString
r.push(i)}for(o=n.length,k=0;k<n.length;n.length===o||(0,A.u)(n),++k){j=n[k]
if(J.eF(j.w)||l.u(0,j.a))continue
if((a5.y+=r.length)>1e9)A.q(B.aL)
if(B.a.J(r,new A.kL(j))&&!p.$1(j))l.p(0,j.a)}return l},
eq(a,b){var s,r,q,p,o=this,n={}
t.nO.a(a)
s=n.a=null
r=A.b([],t.nw)
for(q=a.gq(a);q.k();){p=q.gn()
p=o.ges().h(0,p)
p.toString
r.push(o.eK(p))}q=r.length>=1
if(q){s=r[0]
n.a=B.a.cp(r,1)}if(!q)throw A.f(A.M("Pattern matching error"))
o.bN(s.length*B.a.bI(n.a,1,new A.kJ(),t.S))
return B.a.J(s,new A.kK(n,o,b))}}
A.kO.prototype={
$2(a,b){return A.m(a)+J.aa(t.B.a(b).w)},
$S:34}
A.kP.prototype={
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
A.kM.prototype={
$1(a){return B.a.J(this.a.eK(a),new A.kN(a,this.b))},
$S:8}
A.kN.prototype={
$1(a){var s=this.a
return t.lZ.a(a).di(s)<this.b.di(s)},
$S:73}
A.kL.prototype={
$1(a){return A.zN(this.a.r,t.B.a(a).r)},
$S:8}
A.kJ.prototype={
$2(a,b){return A.m(a)+J.aa(t.eN.a(b))},
$S:185}
A.kK.prototype={
$1(a){var s,r
t.lZ.a(a)
if(!B.a.Y(this.a.a,new A.kI(a)))return!1
s=a.gh7().a
s===$&&A.j()
r=this.c
this.b.bN(s.length*r.length)
return B.f.u(s,r)},
$S:73}
A.kI.prototype={
$1(a){return J.tV(t.eN.a(a),this.a)},
$S:186}
A.iK.prototype={}
A.bz.prototype={
hr(a){var s,r,q=this
for(s=J.r(q.a.a);s.k();){r=q.f_(s.gn())
q.c=Math.min(q.c,r.a)
q.d=Math.max(q.d,r.b)}},
gh7(){var s,r=this,q=r.e
if(q===$){s=A.wD(A.b([r.a],t.w))
r.e!==$&&A.ai()
r.e=s
q=s}return q},
ghN(){var s,r=this,q=r.f
if(q===$){s=J.tX(r.a.a,0,new A.ms(r),t.S)
r.f!==$&&A.ai()
r.f=s
q=s}return q},
f_(a){var s,r=this.b,q=A.j_(a.r,r.gcb())
if(q==null){q=a.b
s=a.c
s=new A.v(r.bj(q,s),r.bj(q,s))
r=s}else r=q
return r},
di(a){var s=this.b
return Math.abs(s.fl(a.b,a.c)-s.gaj())},
jm(a){var s,r,q,p,o,n=this,m=a.f,l=n.b,k=l.f,j=Math.max(m,k),i=Math.min(m,k)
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
if(o>=(m-k)*0.5)m=J.hr(a.w)||n.eC(a,!0)*2>=n.ghN()
else m=!1
return m},
eC(a,b){return J.tZ(a.w,new A.mr(this,b)).gl(0)},
hO(a){return this.eC(a,!1)}}
A.mt.prototype={
$2(a,b){var s=t.B
s.a(a)
s.a(b)
return J.aa(b.w)>J.aa(a.w)?b:a},
$S:53}
A.ms.prototype={
$2(a,b){return A.m(a)+this.a.hO(t.B.a(b))},
$S:34}
A.mr.prototype={
$1(a){var s,r,q
t.T.a(a)
s=a.a
if(s!==0&&!A.x5(A.c6(s)))return!1
s=this.a
r=s.b
q=r.bj(a.c,a.d)
if(this.b)s=q>s.c-r.f*0.3&&q<s.d
else s=!0
return s},
$S:4}
A.dQ.prototype={
de(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=new A.bg("")
for(s=a2.length,r=a0.c,q=a0.b,p=!1,o=0;o<a2.length;a2.length===s||(0,A.u)(a2),++o)for(n=A.xP(a2[o]),m=n.$ti,n=new A.aw(n,n.gl(0),m.i("aw<Z.E>")),m=m.i("Z.E"),l=!0;n.k();l=f){k=n.d
k=(k==null?m.a(k):k).a
j=k[3]
i=k[2]
h=k[1]
l=l||i
k=B.f.ck(j)
g=A.bm(k.toLowerCase(),"\u201c","\u201d")
k=g.length
f=k===0
if(f)continue
e=A.x5(g)
for(d=!l,c=!p,b=0;b<k;++b){if(b===0)a=!d||!e||c
else a=!1
B.a.p(q,a)
B.a.p(r,h)}a1.a+=g
p=e}B.a.p(q,!0)
s=a1.C(0)
a0.a!==$&&A.dU()
a0.a=s},
e0(a,b){return new A.bL(this.ja(a,t.lt.a(b)),t.c1)},
ja(a,b){var s=this
return function(){var r=a,q=b
var p=0,o=2,n=[],m,l,k,j,i,h,g,f,e,d,c
return function $async$e0(a0,a1,a2){if(a1===1){n.push(a2)
p=o}for(;;)A:switch(p){case 0:c=r.length
if(c===0){p=1
break}m=s.a
m===$&&A.j()
q.$1(m.length*c)
l=B.f.ah(m,r),k=t.S,j=s.c,i=t.t,h=c<4,g=s.b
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
return a0.b=A.fg(e,k),1
case 6:case 4:l=B.f.bR(m,r,l+1)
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
r=J.aa(s[a])
q=a-1
if(!(q>=0&&q<s.length))return A.a(s,q)
b.$1(r*J.aa(s[q]))
r=s.length
if(!(a<r))return A.a(s,a)
p=s[a]
if(!(q<r))return A.a(s,q)
return!J.b7(p,J.yI(s[q]))}}
A.t1.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.xA(A.d3(a).data)
k.toString
s=t.d2.a(k)
r=J.X(s,"id")
try{k=J.X(s,"method")
k.toString
A.am(k)
m=J.X(s,"request")
m.toString
q=A.Dw(this.a,k,t.f.a(m))
p=J.X(q,"value")
k=t.kG
o=t.p.b(p)?A.b([A.d3(p.buffer)],k):A.b([],k)
v.G.postMessage(A.v0(A.ae(["id",r,"answer",q],t.N,t.X)),t.dM.a(o))}catch(l){n=A.az(l)
v.G.postMessage(A.v0(A.ae(["id",r,"crash",A.O(n)],t.N,t.X)),A.b([],t.kG))}},
$S:187}
A.bi.prototype={}
A.kU.prototype={
$1(a){a.toString
return A.aj(a)},
$S:188}
A.tN.prototype={
$1(a){return B.c.aF(A.a5(a),6)},
$S:19}
A.tL.prototype={
$1(a){return A.bb(a)?1:0},
$S:189}
A.tM.prototype={
$1(a){return B.c.aF(A.a5(a),4)},
$S:19}
A.nG.prototype={
$2(a,b){var s,r,q=t.cy
q.a(a)
q.a(b)
q=a.b.a
s=b.b.a
r=B.c.a9(q[1]+q[2],s[1]+s[2])
return r!==0?r:a.a-b.a},
$S:190}
A.nH.prototype={
$1(a){return A.m(a)>65535},
$S:0}
A.op.prototype={
$1(a){return B.c.aF(a/this.a.d*1000,1)},
$S:19}
A.on.prototype={
$1(a){return t.iH.a(a).c},
$S:191}
A.oo.prototype={
$2(a,b){return B.f.bU(B.b.h3(a,16),b,"0").toUpperCase()},
$S:192}
A.tP.prototype={
$1(a){var s
A.m(a)
s=this.a.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a].b},
$S:0}
A.og.prototype={
$1(a){var s,r,q,p,o,n=A.b([],t.u),m=this.a.h(0,a)
m=m==null?null:m.d
if(m==null)m=B.J
s=m.length
r=this.b.a
q=0
for(;q<m.length;m.length===s||(0,A.u)(m),++q){p=m[q]
if(p.a===B.ah){o=A.fu(B.k.ad(A.a2(r,p.b,p.c)))
if(o==null)o=0}else o=0
n.push(o)}return n},
$S:193}
A.of.prototype={
$1(a){var s=this.a
if(s.h(0,a)==null)s=0
else{s=s.h(0,a)
s.toString
s=this.b.fZ(s)}return s},
$S:194}
A.oc.prototype={
$1(a){A.a5(a)
return a>=32&&a<=65535},
$S:10}
A.od.prototype={
$1(a){A.a5(a)
return a>-2&&a<2},
$S:10}
A.oh.prototype={
$1(a){return B.c.jM(a*1000)/1000},
$S:15}
A.oe.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
t.H.a(a)
s=J.w(a)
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
if(typeof p!=="number")return A.C(p)
if(typeof n!=="number")return n.O()
if(1>=r)return A.a(s,1)
l=s[1]
if(typeof o!=="number")return A.C(o)
if(typeof q!=="number")return q.O()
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
if(!(j>=0&&j<3))return A.a(B.aB,j)
j=B.aB[j]
if(1>=r)return A.a(m,1)
i=m[1]
if(2>=r)return A.a(m,2)
h=m[2]
if(3>=r)return A.a(m,3)
g=m[3]
if(4>=r)return A.a(m,4)
return new A.bi(f.a,s,q+f.c*o,k,l,j,i===1,h===1,g===1,m[4]===1,f.w,B.cG)},
$S:195};(function aliases(){var s=J.cR.prototype
s.hj=s.C
s=A.I.prototype
s.ej=s.al
s=A.e.prototype
s.dc=s.bp
s.da=s.jQ})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._instance_1u,p=hunkHelpers._static_0,o=hunkHelpers._static_1,n=hunkHelpers.installStaticTearOff,m=hunkHelpers.installInstanceTearOff,l=hunkHelpers._instance_2u
s(J,"Bg","zc",74)
r(J.A.prototype,"gaX","u",3)
r(A.d_.prototype,"giQ","p",37)
r(A.cs.prototype,"gaX","u",3)
q(A.c1.prototype,"gbw","v",3)
p(A,"BG","zv",25)
o(A,"BH","BR",68)
q(A.au.prototype,"gbw","v",3)
q(A.c4.prototype,"gbw","v",3)
r(A.aM.prototype,"gaX","u",3)
r(A.b0.prototype,"gaX","u",3)
q(A.bF.prototype,"gbw","v",3)
o(A,"CF","zQ",33)
o(A,"CG","zR",33)
o(A,"CH","zS",33)
p(A,"xw","Ck",7)
s(A,"CK","zh",74)
q(A.ek.prototype,"gbw","v",3)
r(A.bK.prototype,"gaX","u",3)
r(A.I.prototype,"gaX","u",3)
q(A.U.prototype,"gbw","v",3)
o(A,"xx","zD",198)
o(A,"xy","zT",1)
r(A.e.prototype,"gaX","u",3)
n(A,"Dh",2,null,["$1$2","$2"],["xT",function(a,b){return A.xT(a,b,t.q)}],52,0)
n(A,"xR",2,null,["$1$2","$2"],["xS",function(a,b){return A.xS(a,b,t.q)}],52,0)
o(A,"CL","wY",17)
p(A,"De","rA",7)
q(A.W.prototype,"giV","cc",2)
o(A,"xX","uD",3)
m(A.bT.prototype,"gjH",0,4,null,["$4"],["bC"],93,0,0)
o(A,"Dj","we",4)
o(A,"Dn","be",0)
o(A,"t7","b6",0)
o(A,"xY","bN",0)
o(A,"v4","bc",0)
o(A,"Dk","wX",0)
o(A,"xZ","Br",0)
o(A,"Dm","x0",0)
o(A,"Dl","Bk",0)
o(A,"Do","DL",1)
s(A,"iY","AB",64)
l(A.T.prototype,"gcb","bj",109)
q(A.h7.prototype,"gjL","eb",126)
q(A.i9.prototype,"gfJ","cQ",70)
q(A.fE.prototype,"giW","iX",2)
o(A,"y0","uH",200)
o(A,"Dx","cB",133)
q(A.b4.prototype,"gjc","jd",27)
q(A.iq.prototype,"giE","bN",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.p,null)
q(A.p,[A.u7,J.hV,A.fx,J.dc,A.dG,A.d_,A.e,A.eK,A.b9,A.U,A.al,A.I,A.k5,A.aw,A.dk,A.by,A.f3,A.fC,A.dF,A.fz,A.f0,A.z,A.an,A.bV,A.a4,A.e0,A.ct,A.cm,A.kE,A.jN,A.f2,A.ha,A.jH,A.a1,A.aA,A.ff,A.di,A.fM,A.eh,A.fB,A.iI,A.lj,A.iO,A.bU,A.ix,A.iL,A.mv,A.it,A.bA,A.bD,A.iv,A.dH,A.aL,A.iu,A.iG,A.kZ,A.fJ,A.iy,A.cu,A.fL,A.aC,A.hv,A.eL,A.js,A.my,A.bp,A.cJ,A.ll,A.i8,A.fA,A.lm,A.cf,A.a6,A.aD,A.iJ,A.il,A.fw,A.bg,A.jM,A.lH,A.hD,A.jt,A.kW,A.kY,A.jl,A.bJ,A.lG,A.mu,A.jv,A.kV,A.dm,A.lk,A.hT,A.bq,A.eZ,A.ag,A.ch,A.hF,A.cL,A.e4,A.jm,A.lF,A.ju,A.jR,A.eG,A.hy,A.d0,A.bW,A.ea,A.mp,A.f4,A.c8,A.hf,A.aO,A.hG,A.P,A.ba,A.W,A.b3,A.dn,A.iz,A.bT,A.i2,A.ab,A.T,A.bh,A.h7,A.cv,A.mm,A.lx,A.a9,A.fy,A.jL,A.dp,A.jT,A.lX,A.ar,A.b2,A.bs,A.i9,A.lL,A.ia,A.lQ,A.k0,A.y,A.b4,A.c3,A.a3,A.iq,A.iK,A.bz,A.dQ,A.bi])
q(J.hV,[J.hX,J.fb,J.fd,J.e6,J.e7,J.dh,J.cP])
q(J.fd,[J.cR,J.A,A.cT,A.fn])
q(J.cR,[J.ic,J.cr,J.cj])
r(J.hW,A.fx)
r(J.jD,J.A)
q(J.dh,[J.e5,J.fc])
q(A.e,[A.cs,A.J,A.bS,A.N,A.br,A.dD,A.dE,A.cn,A.dg,A.dJ,A.is,A.iH,A.bL,A.cY,A.eM,A.eN,A.eO,A.eP,A.eQ,A.eR,A.eS,A.eT,A.eU,A.eV,A.eW,A.eX,A.eY,A.f5,A.b1,A.dq,A.dr,A.ds,A.dt,A.du,A.dv,A.dw,A.dx,A.dy,A.dz,A.dA,A.dB,A.ed])
q(A.cs,[A.dd,A.hg])
r(A.fH,A.dd)
r(A.fG,A.hg)
q(A.b9,[A.hx,A.jc,A.hU,A.hw,A.im,A.rG,A.rI,A.lf,A.le,A.na,A.lv,A.lE,A.jJ,A.rZ,A.td,A.te,A.r_,A.kX,A.j9,A.j6,A.jf,A.jg,A.tg,A.tf,A.qK,A.qL,A.l1,A.ld,A.l7,A.l6,A.l3,A.l5,A.l2,A.l9,A.la,A.l8,A.lb,A.pu,A.nm,A.nh,A.nn,A.pE,A.pG,A.mW,A.mY,A.mZ,A.n_,A.n1,A.o7,A.o9,A.o8,A.ou,A.mq,A.nP,A.nS,A.nY,A.nT,A.nU,A.nV,A.nX,A.nR,A.nO,A.qv,A.qw,A.qu,A.qr,A.qq,A.qt,A.qz,A.qy,A.ox,A.pI,A.pH,A.o2,A.ok,A.oj,A.pB,A.pz,A.py,A.po,A.ob,A.k6,A.k7,A.k8,A.mL,A.mG,A.mI,A.mH,A.mK,A.mF,A.mA,A.mB,A.mD,A.mE,A.mC,A.qx,A.tm,A.tk,A.tj,A.tl,A.ti,A.rc,A.rf,A.rg,A.rl,A.rn,A.rm,A.rk,A.rh,A.rd,A.lJ,A.lK,A.ng,A.nf,A.mV,A.o_,A.nZ,A.pK,A.tH,A.tJ,A.tI,A.oZ,A.jO,A.jQ,A.jP,A.tn,A.rM,A.rN,A.jY,A.rK,A.rL,A.t5,A.t4,A.pb,A.rJ,A.qH,A.rF,A.rw,A.rx,A.rs,A.rt,A.rr,A.ru,A.rv,A.rp,A.rq,A.qV,A.qW,A.qT,A.qU,A.qS,A.r9,A.tx,A.r1,A.rP,A.r3,A.r2,A.r4,A.qZ,A.qX,A.rb,A.ra,A.th,A.ne,A.nc,A.nd,A.ni,A.no,A.nj,A.nk,A.pd,A.p6,A.p7,A.p8,A.mU,A.qB,A.qA,A.p4,A.p3,A.p1,A.p2,A.nE,A.nC,A.nB,A.r8,A.r6,A.r7,A.r5,A.qI,A.t3,A.rz,A.ql,A.qk,A.nK,A.nN,A.nL,A.nM,A.rQ,A.ow,A.tr,A.tq,A.to,A.pM,A.pN,A.pL,A.pO,A.ol,A.pg,A.ph,A.pi,A.pj,A.nJ,A.om,A.p5,A.p_,A.p0,A.tt,A.qd,A.q9,A.qe,A.qa,A.rD,A.kw,A.ky,A.kD,A.kz,A.kA,A.kB,A.kC,A.ki,A.kj,A.kf,A.ke,A.km,A.kl,A.kb,A.kc,A.ko,A.kr,A.ks,A.kt,A.ku,A.ka,A.rY,A.rV,A.m4,A.m5,A.m6,A.mg,A.mh,A.mi,A.md,A.me,A.mf,A.m1,A.m3,A.m2,A.ma,A.mb,A.mc,A.mj,A.mk,A.ml,A.oX,A.oY,A.q2,A.q0,A.q1,A.q4,A.mo,A.ly,A.lz,A.lC,A.lT,A.lU,A.lV,A.qF,A.qG,A.qE,A.pY,A.q_,A.t_,A.pw,A.px,A.qn,A.qo,A.q6,A.q7,A.q8,A.ot,A.tC,A.tD,A.t6,A.ov,A.p9,A.pf,A.pe,A.qp,A.oA,A.oB,A.oH,A.oR,A.oW,A.oV,A.oP,A.oI,A.oU,A.oS,A.oT,A.oz,A.oJ,A.oK,A.oL,A.oM,A.oN,A.oO,A.oF,A.oG,A.k4,A.qQ,A.qM,A.qP,A.pr,A.ps,A.pp,A.pq,A.nz,A.nA,A.nt,A.ns,A.nu,A.nr,A.nv,A.nw,A.nq,A.ny,A.np,A.o0,A.pk,A.pl,A.pm,A.n2,A.n6,A.n7,A.n8,A.n9,A.tw,A.tu,A.tv,A.lZ,A.tE,A.os,A.tz,A.lO,A.lM,A.lN,A.jW,A.jV,A.kT,A.kS,A.kR,A.kQ,A.t8,A.ta,A.t9,A.tA,A.qi,A.qh,A.qg,A.pW,A.pX,A.pU,A.pT,A.oa,A.lR,A.lS,A.o4,A.o3,A.pQ,A.pP,A.o1,A.q5,A.k1,A.tb,A.tc,A.kP,A.kM,A.kN,A.kL,A.kK,A.kI,A.mr,A.t1,A.kU,A.tN,A.tL,A.tM,A.nH,A.op,A.on,A.tP,A.og,A.of,A.oc,A.od,A.oh,A.oe])
q(A.hx,[A.li,A.jd,A.jj,A.jF,A.rH,A.nb,A.qD,A.lw,A.lD,A.jI,A.jK,A.ji,A.jh,A.qJ,A.lc,A.l4,A.pF,A.n0,A.o5,A.o6,A.pt,A.nW,A.mM,A.mO,A.mN,A.mP,A.mJ,A.ri,A.rj,A.re,A.mT,A.tG,A.tK,A.qY,A.n3,A.qC,A.nD,A.ty,A.tp,A.pD,A.pC,A.kv,A.kg,A.kn,A.kq,A.tF,A.rS,A.rT,A.rU,A.rR,A.rW,A.rX,A.m7,A.m8,A.m9,A.q3,A.mn,A.lA,A.lB,A.lW,A.pZ,A.pv,A.qm,A.oC,A.oQ,A.oy,A.oD,A.oE,A.qN,A.qO,A.nx,A.m_,A.lP,A.qj,A.pV,A.tB,A.k3,A.ts,A.kO,A.kJ,A.mt,A.ms,A.nG,A.oo])
r(A.cb,A.fG)
q(A.U,[A.c1,A.bF,A.ek])
q(A.al,[A.cQ,A.cp,A.hZ,A.ip,A.ig,A.iw,A.ht,A.bR,A.fD,A.io,A.dC,A.hz])
r(A.eg,A.I)
r(A.aB,A.eg)
q(A.J,[A.Z,A.ce,A.a8,A.av,A.aJ,A.dI,A.fK])
q(A.Z,[A.bx,A.S,A.aV,A.fI])
r(A.cd,A.bS)
r(A.f_,A.dD)
r(A.e3,A.cn)
r(A.e2,A.dg)
q(A.a4,[A.b5,A.aP,A.bk])
q(A.b5,[A.v,A.fR,A.fS,A.d1,A.dL,A.cw,A.em,A.fT,A.fU,A.dM,A.en])
q(A.aP,[A.bX,A.fV,A.dN,A.eo,A.fW,A.cx,A.dO,A.dP,A.ep,A.fX,A.eq,A.fY,A.er])
q(A.bk,[A.fZ,A.h_,A.h0,A.h1,A.h2,A.h3,A.h4,A.h5,A.h6])
q(A.e0,[A.au,A.c4])
q(A.cm,[A.e1,A.h8])
q(A.e1,[A.aM,A.b0])
r(A.ci,A.hU)
q(A.hw,[A.jZ,A.lg,A.lh,A.mw,A.ln,A.lr,A.lq,A.lp,A.lo,A.lu,A.lt,A.ls,A.l0,A.l_,A.pJ,A.hB,A.mR,A.j8,A.mX,A.nQ,A.qs,A.pA,A.ro,A.nl,A.qb,A.qc,A.qf,A.kx,A.kk,A.kh,A.kd,A.kp,A.lY,A.or])
r(A.fs,A.cp)
q(A.im,[A.ik,A.dZ])
r(A.dj,A.bF)
r(A.e8,A.cT)
q(A.fn,[A.fh,A.aU])
q(A.aU,[A.fN,A.fP])
r(A.fO,A.fN)
r(A.cU,A.fO)
r(A.fQ,A.fP)
r(A.bv,A.fQ)
q(A.cU,[A.fi,A.fj])
q(A.bv,[A.fk,A.fl,A.fm,A.fo,A.fp,A.fq,A.dl])
r(A.es,A.iw)
r(A.fF,A.iv)
r(A.el,A.ek)
r(A.bK,A.h8)
q(A.aC,[A.iN,A.iM,A.hI,A.ir,A.df])
r(A.hC,A.eL)
r(A.i_,A.hC)
r(A.i1,A.iN)
r(A.i0,A.iM)
q(A.bR,[A.cl,A.hQ])
r(A.mQ,A.kW)
r(A.mS,A.kY)
q(A.ll,[A.ei,A.eJ,A.c2,A.b_,A.cN,A.hY,A.jr,A.V,A.h9,A.fe,A.cV])
q(A.dm,[A.i3,A.cW])
r(A.dX,A.cf)
q(A.dX,[A.hs,A.eH])
r(A.hS,A.hT)
r(A.hH,A.hv)
q(A.df,[A.iA,A.iD,A.iE])
q(A.hH,[A.iC,A.iF])
r(A.iB,A.iC)
q(A.iF,[A.ih,A.ii])
r(A.hA,A.eY)
r(A.hE,A.ch)
r(A.cM,A.e4)
r(A.jE,A.jm)
q(A.b1,[A.hJ,A.hK,A.hL,A.hM,A.hN,A.hO,A.f6,A.f7,A.f8,A.hP,A.f9,A.fa])
r(A.c9,A.ar)
r(A.fE,A.ia)
s(A.eg,A.bV)
s(A.hg,A.I)
s(A.fN,A.I)
s(A.fO,A.an)
s(A.fP,A.I)
s(A.fQ,A.an)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",d:"double",F:"num",n:"String",k:"bool",aD:"Null",i:"List",p:"Object",B:"Map",ao:"JSObject"},mangledNames:{},types:["k(c)","c(c)","~(c)","k(p?)","k(ab)","aD(c)","d(i<d>)","~()","k(T)","k(a9)","k(d)","c(c,c)","i<d>(c)","a_(W)","c(T,T)","d(d)","k(+end,isNumber,next,room,start,word(d,k,d,d,d,d))","k(i<d>)","k(+box,points(i<d>,i<p?>?))","n(d)","~(bW)","d(T)","k()","b3(c)","a_()","c()","bT(c)","p?(p?)","i<+bounds,type(i<d>?,c)>(c)","i<c>(W)","d(c)","~(hf)","n(c)","~(~())","c(c,T)","c(d)","~(W)","~(i<c>)","b3(W)","k(n)","k(+start,unit,width(d,c,d))","~(@)","i<ab>(T)","~(c,i<d>)","k(n,p?)","a_(c)","aD(W)","B<n,p?>(W)","k(+(c,c))","B<c,aO>(W)","c?(c)","~(c,bW)","0^(0^,0^)<F>","T(T,T)","c(bh,bh)","i<B<n,p?>>(W)","d(d?,d)","c(+end,isNumber,next,room,start,word(d,k,d,d,d,d),+end,isNumber,next,room,start,word(d,k,d,d,d,d))","c(c,c,c,c)","k(cv)","0&()","~(p?,p?)","aD()","k(c?)","c(a9,a9)","~(c,k)","aD(@)","d(+isRightToLeft,left,right,text(k,d,d,n))","n(c5)","B<n,p?>(B<n,p?>,B<n,p?>,B<n,p?>)","k(b2)","~(n)","k(@)","k(bz)","c(@,@)","c(W)","p?(p?,B<n,p?>)","~(c,d0)","k(B<@,@>)","k(W)","~(e<c>,~(i<c>))","B<n,p?>(n)","~(e<c>)","n(+dictionary,names,shapes(B<n,p?>,a_,i<n>))","fy()","bs(c)","k(bs)","n?(bs)","c(+end,start,text(c,c,n),+end,start,text(c,c,n))","0^(W,i<c>,0^(W))<p?>","i<+bytes,filter,number(a_,p,c)>(W)","~(c,i<+bounds,type(i<d>?,c)>)","k(dm)","i<d>(d,d,d,d)","bT?(c)","i<bh>(k(T))","k(a6<c,c>)","~(c,i<ab>)","B<n,p?>(c)","d(d,B<n,p?>)","~(d,d,d,d{isLine!k})","c8(p?)","d?(c)","k(aE<n>)","p?(c)","0^(B<c,0^>,p?,0^())<p?>","+borrows,here(k,B<n,c>)(B<n,p?>)","B<n,c>()","aE<n>()","d(d,d)","+end,gaps,origin,start(d,i<d>,d,d)?()","c(+(d,d),+(d,d))","d(ab)","k?()","aD(@,cZ)","c(ab)","c(ab,ab)","a_(n)","+(d,d)?()","a6<+(c,+family,isBold,isItalic(n,k,k)),c>(a6<+(c,+family,isBold,isItalic(n,k,k)),c>,a6<+(c,+family,isBold,isItalic(n,k,k)),c>)","k(+(c,k,k))","~(c,@)","aD(p,cZ)","c(T)","k(i<T>)","0^(0^(W))<p?>","e<d>(T)","B<c,aO>(W,e<c>)","+(a_,B<c,aO>)({onTop!aE<c>})","k(k(c))","+(a_,B<c,aO>)(W)","i<d>(e<d>)","c(i<d>,d)","n(p?)","k(+at,bottom,isLine,top(d,d,k,d))","B<c,aO>(a_,e<c>)","c(+end,first,pieces,start(d,T,i<T>,d),+end,first,pieces,start(d,T,i<T>,d))","d(d,i<T>)","k(+end,first,pieces,start(d,T,i<T>,d))","aD(~())","c(+start,unit,width(d,c,d),+start,unit,width(d,c,d))","~(c,aO)","c(+(c,a9),+(c,a9))","+box,ids,isAfterGap,text(i<d>,i<c>,k,n)(a9)","c?(c,c)","~(c,i<c8>)","c(a9)","~(+(i<ab>,c,c))","k(k)","d(a9)","aE<c>(c)","k(a9,a9)","@(@,n)","i<a9>(i<a9>)","k(c,i<+box,points(i<d>,i<p?>?)>)","~(c,i<+box,points(i<d>,i<p?>?)>)","k(B<p?,p?>)","i<d>?(p?)","i<d>(i<d>)","k(+box,points(i<d>,i<@>))","c(bi,bi)","k(bh)","@(n)","i<p?>(p?,e<c>)","~(n,n)","~(~(c,bW))","d(d,b2)","i<p?>(n)","a_?(W)","i<B<n,p?>>(c)","c(+(c,c,a_),+(c,c,a_))","k(+(c,c,a_))","c(c,c,c)","~(n[a_?])","+(b4,b4?)(W)","b4(W)","~(c,c)","ef(c)","p?(n)","c(n)","+(a_,a_)(n[i<c>])","c(a6<c,c>,a6<c,c>)","i<+(b3,i<d>)>(c)","a6<n,p?>(@,@)","@(@)","c(c,i<bz>)","k(i<bz>)","~(ao)","d(p?)","c(k)","c(+(c,+isRightToLeft,left,right,text(k,d,d,n)),+(c,+isRightToLeft,left,right,text(k,d,d,n)))","d(+start,unicode,width(d,c,d))","n(c,c)","i<d>(n)","d(n)","bi(i<d>)","d0(c)","~(i<c>{isTidy:k})","n(n)","+(b4,k)(W)","e<B<n,p?>>(p?)","c(+at,bottom,isLine,top(d,d,k,d),+at,bottom,isLine,top(d,d,k,d))"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.v&&a.b(c.a)&&b.b(c.b),"2;after,before":(a,b)=>c=>c instanceof A.fR&&a.b(c.a)&&b.b(c.b),"2;borrows,here":(a,b)=>c=>c instanceof A.fS&&a.b(c.a)&&b.b(c.b),"2;bounds,type":(a,b)=>c=>c instanceof A.d1&&a.b(c.a)&&b.b(c.b),"2;box,ids":(a,b)=>c=>c instanceof A.dL&&a.b(c.a)&&b.b(c.b),"2;box,points":(a,b)=>c=>c instanceof A.cw&&a.b(c.a)&&b.b(c.b),"2;bytes,dictionary":(a,b)=>c=>c instanceof A.em&&a.b(c.a)&&b.b(c.b),"2;bytes,number":(a,b)=>c=>c instanceof A.fT&&a.b(c.a)&&b.b(c.b),"2;dictionary,jpeg":(a,b)=>c=>c instanceof A.fU&&a.b(c.a)&&b.b(c.b),"2;dots,jpeg":(a,b)=>c=>c instanceof A.dM&&a.b(c.a)&&b.b(c.b),"2;height,width":(a,b)=>c=>c instanceof A.en&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.bX&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,number,object":(a,b,c)=>d=>d instanceof A.fV&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;above,page,value":(a,b,c)=>d=>d instanceof A.dN&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;bytes,filter,number":(a,b,c)=>d=>d instanceof A.eo&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;dictionary,names,shapes":(a,b,c)=>d=>d instanceof A.fW&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;end,start,text":(a,b,c)=>d=>d instanceof A.cx&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;family,isBold,isItalic":(a,b,c)=>d=>d instanceof A.dO&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;font,isDownward,scale":(a,b,c)=>d=>d instanceof A.dP&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;ids,isRightToLeft,text":(a,b,c)=>d=>d instanceof A.ep&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;isKnown,isRightToLeft,places":(a,b,c)=>d=>d instanceof A.fX&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;line,picture,rect":(a,b,c)=>d=>d instanceof A.eq&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unicode,width":(a,b,c)=>d=>d instanceof A.fY&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"3;start,unit,width":(a,b,c)=>d=>d instanceof A.er&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;at,bottom,isLine,top":a=>b=>b instanceof A.fZ&&A.d8(a,b.a),"4;box,ids,isAfterGap,text":a=>b=>b instanceof A.h_&&A.d8(a,b.a),"4;bytes,file,pages,password":a=>b=>b instanceof A.h0&&A.d8(a,b.a),"4;end,first,pieces,start":a=>b=>b instanceof A.h1&&A.d8(a,b.a),"4;end,gaps,origin,start":a=>b=>b instanceof A.h2&&A.d8(a,b.a),"4;isRightToLeft,left,right,text":a=>b=>b instanceof A.h3&&A.d8(a,b.a),"5;end,ids,line,mark,start":a=>b=>b instanceof A.h4&&A.d8(a,b.a),"5;isLine,x1,x2,y1,y2":a=>b=>b instanceof A.h5&&A.d8(a,b.a),"6;end,isNumber,next,room,start,word":a=>b=>b instanceof A.h6&&A.d8(a,b.a)}}
A.Aj(v.typeUniverse,JSON.parse('{"cj":"cR","ic":"cR","cr":"cR","DX":"cT","hX":{"k":[],"ac":[]},"fb":{"aD":[],"ac":[]},"fd":{"ao":[]},"cR":{"ao":[]},"A":{"i":["1"],"J":["1"],"ao":[],"e":["1"],"aR":["1"]},"hW":{"fx":[]},"jD":{"A":["1"],"i":["1"],"J":["1"],"ao":[],"e":["1"],"aR":["1"]},"dc":{"H":["1"]},"dh":{"d":[],"F":[],"bo":["F"]},"e5":{"d":[],"c":[],"F":[],"bo":["F"],"ac":[]},"fc":{"d":[],"F":[],"bo":["F"],"ac":[]},"cP":{"n":[],"bo":["n"],"jU":[],"aR":["@"],"ac":[]},"dG":{"u2":[]},"d_":{"u2":[]},"cs":{"e":["2"]},"eK":{"H":["2"]},"dd":{"cs":["1","2"],"e":["2"],"e.E":"2"},"fH":{"dd":["1","2"],"cs":["1","2"],"J":["2"],"e":["2"],"e.E":"2"},"fG":{"I":["2"],"i":["2"],"cs":["1","2"],"J":["2"],"e":["2"]},"cb":{"fG":["1","2"],"I":["2"],"i":["2"],"cs":["1","2"],"J":["2"],"e":["2"],"I.E":"2","e.E":"2"},"c1":{"U":["3","4"],"B":["3","4"],"U.K":"3","U.V":"4"},"cQ":{"al":[]},"aB":{"I":["c"],"bV":["c"],"i":["c"],"J":["c"],"e":["c"],"I.E":"c","bV.E":"c"},"J":{"e":["1"]},"Z":{"J":["1"],"e":["1"]},"bx":{"Z":["1"],"J":["1"],"e":["1"],"e.E":"1","Z.E":"1"},"aw":{"H":["1"]},"bS":{"e":["2"],"e.E":"2"},"cd":{"bS":["1","2"],"J":["2"],"e":["2"],"e.E":"2"},"dk":{"H":["2"]},"S":{"Z":["2"],"J":["2"],"e":["2"],"e.E":"2","Z.E":"2"},"N":{"e":["1"],"e.E":"1"},"by":{"H":["1"]},"br":{"e":["2"],"e.E":"2"},"f3":{"H":["2"]},"dD":{"e":["1"],"e.E":"1"},"f_":{"dD":["1"],"J":["1"],"e":["1"],"e.E":"1"},"fC":{"H":["1"]},"dE":{"e":["1"],"e.E":"1"},"dF":{"H":["1"]},"cn":{"e":["1"],"e.E":"1"},"e3":{"cn":["1"],"J":["1"],"e":["1"],"e.E":"1"},"fz":{"H":["1"]},"ce":{"J":["1"],"e":["1"],"e.E":"1"},"f0":{"H":["1"]},"dg":{"e":["+(c,1)"],"e.E":"+(c,1)"},"e2":{"dg":["1"],"J":["+(c,1)"],"e":["+(c,1)"],"e.E":"+(c,1)"},"z":{"H":["+(c,1)"]},"eg":{"I":["1"],"bV":["1"],"i":["1"],"J":["1"],"e":["1"]},"aV":{"Z":["1"],"J":["1"],"e":["1"],"e.E":"1","Z.E":"1"},"v":{"b5":[],"a4":[]},"fR":{"b5":[],"a4":[]},"fS":{"b5":[],"a4":[]},"d1":{"b5":[],"a4":[]},"dL":{"b5":[],"a4":[]},"cw":{"b5":[],"a4":[]},"em":{"b5":[],"a4":[]},"fT":{"b5":[],"a4":[]},"fU":{"b5":[],"a4":[]},"dM":{"b5":[],"a4":[]},"en":{"b5":[],"a4":[]},"bX":{"aP":[],"a4":[]},"fV":{"aP":[],"a4":[]},"dN":{"aP":[],"a4":[]},"eo":{"aP":[],"a4":[]},"fW":{"aP":[],"a4":[]},"cx":{"aP":[],"a4":[]},"dO":{"aP":[],"a4":[]},"dP":{"aP":[],"a4":[]},"ep":{"aP":[],"a4":[]},"fX":{"aP":[],"a4":[]},"eq":{"aP":[],"a4":[]},"fY":{"aP":[],"a4":[]},"er":{"aP":[],"a4":[]},"fZ":{"bk":[],"a4":[]},"h_":{"bk":[],"a4":[]},"h0":{"bk":[],"a4":[]},"h1":{"bk":[],"a4":[]},"h2":{"bk":[],"a4":[]},"h3":{"bk":[],"a4":[]},"h4":{"bk":[],"a4":[]},"h5":{"bk":[],"a4":[]},"h6":{"bk":[],"a4":[]},"e0":{"B":["1","2"]},"au":{"e0":["1","2"],"B":["1","2"]},"dJ":{"e":["1"],"e.E":"1"},"ct":{"H":["1"]},"c4":{"e0":["1","2"],"B":["1","2"]},"e1":{"cm":["1"],"aE":["1"],"J":["1"],"e":["1"]},"aM":{"e1":["1"],"cm":["1"],"aE":["1"],"J":["1"],"e":["1"]},"b0":{"e1":["1"],"cm":["1"],"aE":["1"],"J":["1"],"e":["1"]},"hU":{"b9":[],"cg":[]},"ci":{"b9":[],"cg":[]},"fs":{"cp":[],"al":[]},"hZ":{"al":[]},"ip":{"al":[]},"ha":{"cZ":[]},"b9":{"cg":[]},"hw":{"b9":[],"cg":[]},"hx":{"b9":[],"cg":[]},"im":{"b9":[],"cg":[]},"ik":{"b9":[],"cg":[]},"dZ":{"b9":[],"cg":[]},"ig":{"al":[]},"bF":{"U":["1","2"],"u9":["1","2"],"B":["1","2"],"U.K":"1","U.V":"2"},"a8":{"J":["1"],"e":["1"],"e.E":"1"},"a1":{"H":["1"]},"av":{"J":["1"],"e":["1"],"e.E":"1"},"aA":{"H":["1"]},"aJ":{"J":["a6<1,2>"],"e":["a6<1,2>"],"e.E":"a6<1,2>"},"ff":{"H":["a6<1,2>"]},"dj":{"bF":["1","2"],"U":["1","2"],"u9":["1","2"],"B":["1","2"],"U.K":"1","U.V":"2"},"b5":{"a4":[]},"aP":{"a4":[]},"bk":{"a4":[]},"di":{"zC":[],"jU":[]},"fM":{"fv":[],"c5":[]},"is":{"e":["fv"],"e.E":"fv"},"eh":{"H":["fv"]},"fB":{"c5":[]},"iH":{"e":["c5"],"e.E":"c5"},"iI":{"H":["c5"]},"e8":{"cT":[],"ao":[],"eI":[],"ac":[]},"cT":{"ao":[],"eI":[],"ac":[]},"fn":{"ao":[]},"iO":{"eI":[]},"fh":{"u1":[],"ao":[],"ac":[]},"aU":{"bt":["1"],"ao":[],"aR":["1"]},"cU":{"I":["d"],"aU":["d"],"i":["d"],"bt":["d"],"J":["d"],"ao":[],"aR":["d"],"e":["d"],"an":["d"]},"bv":{"I":["c"],"aU":["c"],"i":["c"],"bt":["c"],"J":["c"],"ao":[],"aR":["c"],"e":["c"],"an":["c"]},"fi":{"cU":[],"jo":[],"I":["d"],"aU":["d"],"i":["d"],"bt":["d"],"J":["d"],"ao":[],"aR":["d"],"e":["d"],"an":["d"],"ac":[],"I.E":"d","an.E":"d"},"fj":{"cU":[],"jp":[],"I":["d"],"aU":["d"],"i":["d"],"bt":["d"],"J":["d"],"ao":[],"aR":["d"],"e":["d"],"an":["d"],"ac":[],"I.E":"d","an.E":"d"},"fk":{"bv":[],"jx":[],"I":["c"],"aU":["c"],"i":["c"],"bt":["c"],"J":["c"],"ao":[],"aR":["c"],"e":["c"],"an":["c"],"ac":[],"I.E":"c","an.E":"c"},"fl":{"bv":[],"jy":[],"I":["c"],"aU":["c"],"i":["c"],"bt":["c"],"J":["c"],"ao":[],"aR":["c"],"e":["c"],"an":["c"],"ac":[],"I.E":"c","an.E":"c"},"fm":{"bv":[],"jz":[],"I":["c"],"aU":["c"],"i":["c"],"bt":["c"],"J":["c"],"ao":[],"aR":["c"],"e":["c"],"an":["c"],"ac":[],"I.E":"c","an.E":"c"},"fo":{"bv":[],"kG":[],"I":["c"],"aU":["c"],"i":["c"],"bt":["c"],"J":["c"],"ao":[],"aR":["c"],"e":["c"],"an":["c"],"ac":[],"I.E":"c","an.E":"c"},"fp":{"bv":[],"ef":[],"I":["c"],"aU":["c"],"i":["c"],"bt":["c"],"J":["c"],"ao":[],"aR":["c"],"e":["c"],"an":["c"],"ac":[],"I.E":"c","an.E":"c"},"fq":{"bv":[],"kH":[],"I":["c"],"aU":["c"],"i":["c"],"bt":["c"],"J":["c"],"ao":[],"aR":["c"],"e":["c"],"an":["c"],"ac":[],"I.E":"c","an.E":"c"},"dl":{"bv":[],"a_":[],"I":["c"],"aU":["c"],"i":["c"],"bt":["c"],"J":["c"],"ao":[],"aR":["c"],"e":["c"],"an":["c"],"ac":[],"I.E":"c","an.E":"c"},"iw":{"al":[]},"es":{"cp":[],"al":[]},"bA":{"H":["1"]},"bL":{"e":["1"],"e.E":"1"},"bD":{"al":[]},"fF":{"iv":["1"]},"aL":{"de":["1"]},"ek":{"U":["1","2"],"B":["1","2"]},"el":{"ek":["1","2"],"U":["1","2"],"B":["1","2"],"U.K":"1","U.V":"2"},"dI":{"J":["1"],"e":["1"],"e.E":"1"},"fJ":{"H":["1"]},"bK":{"cm":["1"],"vI":["1"],"aE":["1"],"J":["1"],"e":["1"]},"cu":{"H":["1"]},"I":{"i":["1"],"J":["1"],"e":["1"]},"U":{"B":["1","2"]},"fK":{"J":["2"],"e":["2"],"e.E":"2"},"fL":{"H":["2"]},"cm":{"aE":["1"],"J":["1"],"e":["1"]},"h8":{"cm":["1"],"aE":["1"],"J":["1"],"e":["1"]},"iN":{"aC":["n","i<c>"]},"iM":{"aC":["i<c>","n"]},"hv":{"c7":["i<c>"]},"hC":{"eL":["n","i<c>"]},"hI":{"aC":["n","n"],"aC.T":"n"},"i_":{"eL":["n","i<c>"]},"i1":{"aC":["n","i<c>"],"aC.T":"i<c>"},"i0":{"aC":["i<c>","n"],"aC.T":"n"},"ir":{"aC":["n","i<c>"],"aC.T":"i<c>"},"bp":{"bo":["bp"]},"d":{"F":[],"bo":["F"]},"cJ":{"bo":["cJ"]},"c":{"F":[],"bo":["F"]},"i":{"J":["1"],"e":["1"]},"F":{"bo":["F"]},"fv":{"c5":[]},"aE":{"J":["1"],"e":["1"]},"n":{"bo":["n"],"jU":[]},"ht":{"al":[]},"cp":{"al":[]},"bR":{"al":[]},"cl":{"al":[]},"hQ":{"cl":[],"al":[]},"fD":{"al":[]},"io":{"al":[]},"dC":{"al":[]},"hz":{"al":[]},"i8":{"al":[]},"fA":{"al":[]},"fI":{"Z":["1"],"J":["1"],"e":["1"],"e.E":"1","Z.E":"1"},"iJ":{"cZ":[]},"cY":{"e":["c"],"e.E":"c"},"fw":{"H":["c"]},"jz":{"i":["c"],"J":["c"],"e":["c"]},"a_":{"i":["c"],"J":["c"],"e":["c"]},"kH":{"i":["c"],"J":["c"],"e":["c"]},"jx":{"i":["c"],"J":["c"],"e":["c"]},"kG":{"i":["c"],"J":["c"],"e":["c"]},"jy":{"i":["c"],"J":["c"],"e":["c"]},"ef":{"i":["c"],"J":["c"],"e":["c"]},"jo":{"i":["d"],"J":["d"],"e":["d"]},"jp":{"i":["d"],"J":["d"],"e":["d"]},"i3":{"dm":[]},"hS":{"hT":[]},"cW":{"dm":[]},"eZ":{"c7":["bq"]},"df":{"aC":["i<c>","bq"]},"hH":{"c7":["i<c>"]},"iA":{"df":[],"aC":["i<c>","bq"],"aC.T":"bq"},"iC":{"c7":["i<c>"]},"iB":{"c7":["i<c>"]},"iD":{"df":[],"aC":["i<c>","bq"],"aC.T":"bq"},"iE":{"df":[],"aC":["i<c>","bq"],"aC.T":"bq"},"iF":{"c7":["i<c>"]},"ih":{"c7":["i<c>"]},"ii":{"c7":["i<c>"]},"ag":{"H":["F"]},"eM":{"R":[],"e":["F"],"e.E":"F"},"eN":{"R":[],"e":["F"],"e.E":"F"},"eO":{"R":[],"e":["F"],"e.E":"F"},"eP":{"R":[],"e":["F"],"e.E":"F"},"eQ":{"R":[],"e":["F"],"e.E":"F"},"eR":{"R":[],"e":["F"],"e.E":"F"},"eS":{"R":[],"e":["F"],"e.E":"F"},"eT":{"R":[],"e":["F"],"e.E":"F"},"eU":{"R":[],"e":["F"],"e.E":"F"},"eV":{"R":[],"e":["F"],"e.E":"F"},"eW":{"R":[],"e":["F"],"e.E":"F"},"eX":{"R":[],"e":["F"],"e.E":"F"},"eY":{"R":[],"e":["F"],"e.E":"F"},"hA":{"R":[],"e":["F"],"e.E":"F"},"hE":{"ch":[]},"cM":{"e4":[]},"f5":{"e":["L"],"e.E":"L"},"b1":{"e":["L"]},"hJ":{"b1":[],"e":["L"],"e.E":"L"},"hK":{"b1":[],"e":["L"],"e.E":"L"},"hL":{"b1":[],"e":["L"],"e.E":"L"},"hM":{"b1":[],"e":["L"],"e.E":"L"},"hN":{"b1":[],"e":["L"],"e.E":"L"},"hO":{"b1":[],"e":["L"],"e.E":"L"},"f6":{"b1":[],"e":["L"],"e.E":"L"},"f7":{"b1":[],"e":["L"],"e.E":"L"},"f8":{"b1":[],"e":["L"],"e.E":"L"},"hP":{"b1":[],"e":["L"],"e.E":"L"},"f9":{"b1":[],"e":["L"],"e.E":"L"},"fa":{"b1":[],"e":["L"],"e.E":"L"},"dq":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"dr":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"ds":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"dt":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"du":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"dv":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"dw":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"dx":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"dy":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"dz":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"dA":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"dB":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"ed":{"L":[],"R":[],"e":["F"],"H":["L"],"e.E":"F"},"fE":{"ia":[]},"L":{"R":[],"H":["L"],"e":["F"]}}'))
A.Ai(v.typeUniverse,JSON.parse('{"eg":1,"hg":2,"aU":1,"h8":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aX
return{D:s("bD"),lo:s("eI"),fW:s("u1"),aO:s("eJ"),gS:s("aB"),k:s("R"),bP:s("bo<@>"),jC:s("au<n,p?>"),M:s("aM<n>"),cs:s("bp"),jS:s("cJ"),gt:s("J<@>"),mF:s("P"),fz:s("al"),ga:s("f4"),pk:s("jo"),kI:s("jp"),Z:s("cg"),aD:s("c4<b_,c>"),mj:s("c4<c,n>"),R:s("b0<c>"),r:s("cL"),lD:s("e4"),id:s("ci<d>"),a7:s("bs"),m6:s("jx"),bW:s("jy"),jx:s("jz"),bx:s("e<B<n,p?>>"),kk:s("e<d>"),e7:s("e<@>"),Y:s("e<c>"),o4:s("A<f4>"),f0:s("A<f5>"),fI:s("A<bs>"),kG:s("A<ao>"),E:s("A<ab>"),cI:s("A<i<ab>>"),bo:s("A<i<p>>"),c:s("A<i<T>>"),dx:s("A<i<a9>>"),nw:s("A<i<bz>>"),b:s("A<i<d>>"),fC:s("A<i<c>>"),ic:s("A<B<n,p>>"),lP:s("A<B<@,@>>"),ke:s("A<B<n,p?>>"),hd:s("A<B<p?,p?>>"),hf:s("A<p>"),e1:s("A<W>"),aX:s("A<b2>"),aq:s("A<dn>"),bw:s("A<ea>"),gy:s("A<ba>"),cY:s("A<b3>"),pl:s("A<dp>"),kJ:s("A<+box,points(i<d>,i<@>)>"),b8:s("A<+box,ids(i<d>,aE<c>)>"),J:s("A<+box,points(i<d>,i<p?>?)>"),lU:s("A<+(b3,i<d>)>"),jY:s("A<+bytes,dictionary(a_,B<n,p?>)>"),fU:s("A<+(d,d)>"),hV:s("A<+(c,i<d>)>"),hD:s("A<+(c,c)>"),cR:s("A<+bounds,type(i<d>?,c)>"),aA:s("A<+(p?,i<n>)>"),c7:s("A<+(i<ab>,c,c)>"),gY:s("A<+bytes,filter,number(a_,p,c)>"),lr:s("A<+start,unicode,width(d,c,d)>"),ci:s("A<+start,unit,width(d,c,d)>"),i5:s("A<+above,page,value(c,p?,p?)>"),mr:s("A<+above,number,object(c,c?,B<p?,p?>)>"),eL:s("A<+(c,c,a_)>"),hR:s("A<+end,start,text(c,c,n)>"),pa:s("A<+font,isDownward,scale(n?,k,d)>"),nQ:s("A<+line,picture,rect(bi?,b3,i<d>)>"),ip:s("A<+isRightToLeft,left,right,text(k,d,d,n)>"),jl:s("A<+at,bottom,isLine,top(d,d,k,d)>"),iP:s("A<+end,first,pieces,start(d,T,i<T>,d)>"),kd:s("A<+isLine,x1,x2,y1,y2(k,d,d,d,d)>"),gC:s("A<+end,ids,line,mark,start(c,i<c>,bi(i<d>),c,c)>"),gp:s("A<+end,isNumber,next,room,start,word(d,k,d,d,d,d)>"),cH:s("A<y>"),ne:s("A<aE<c>>"),a5:s("A<c8>"),s:s("A<n>"),w:s("A<bh>"),v:s("A<T>"),h:s("A<a_>"),nk:s("A<bi>"),ho:s("A<cv>"),jN:s("A<a9>"),cU:s("A<h7>"),oO:s("A<bz>"),js:s("A<dQ>"),d:s("A<k>"),u:s("A<d>"),dG:s("A<@>"),t:s("A<c>"),eU:s("A<B<n,p?>?>"),dM:s("A<p?>"),bX:s("A<+(c,k,k)?>"),bz:s("A<aE<c>?>"),oa:s("A<k?>"),Q:s("A<c?>"),a:s("A<F>"),iy:s("aR<@>"),U:s("fb"),bp:s("ao"),dY:s("cj"),dX:s("bt<@>"),T:s("ab"),fH:s("fe"),ov:s("i<ab>"),jj:s("i<i<d>>"),fS:s("i<B<n,p?>>"),hv:s("i<+box,points(i<d>,i<p?>?)>"),iU:s("i<+(b3,i<d>)>"),db:s("i<+bounds,type(i<d>?,c)>"),jZ:s("i<+bytes,filter,number(a_,p,c)>"),d4:s("i<+box,ids,isAfterGap,text(i<d>,i<c>,k,n)>"),fL:s("i<+at,bottom,isLine,top(d,d,k,d)>"),jK:s("i<c8>"),bF:s("i<n>"),hI:s("i<T>"),_:s("i<a_>"),af:s("i<a9>"),eN:s("i<bz>"),H:s("i<d>"),j:s("i<@>"),L:s("i<c>"),dW:s("i<c?>"),oT:s("i<F>"),p6:s("a6<c,c>"),aw:s("a6<+(c,+family,isBold,isItalic(n,k,k)),c>"),eB:s("a6<n,p?>"),bS:s("B<n,y>"),dV:s("B<n,c>"),f:s("B<@,@>"),e5:s("B<c,aO>"),mV:s("B<c,c>"),G:s("B<n,p?>"),o_:s("B<c,p?>"),d2:s("B<p?,p?>"),iS:s("S<k,c>"),mK:s("S<d,n>"),nE:s("S<i<d>,d>"),eb:s("e8"),dQ:s("cU"),aj:s("bv"),hp:s("dl"),P:s("aD"),K:s("p"),nP:s("W"),A:s("b2"),lC:s("cW"),aK:s("ea"),V:s("bT"),C:s("b3"),bJ:s("dp"),b0:s("cl"),nJ:s("DZ"),dN:s("+()"),iw:s("+box,points(i<d>,i<@>)"),fl:s("+box,ids(i<d>,aE<c>)"),W:s("+box,points(i<d>,i<p?>?)"),gk:s("+dictionary,jpeg(B<n,p?>,a_)"),eu:s("+(b4,k)"),iR:s("+(b4,b4?)"),gm:s("+(a_,B<c,aO>)"),du:s("+bytes,dictionary(a_,B<n,p?>)"),hC:s("+borrows,here(k,B<n,c>)"),aL:s("+(d,d)"),kM:s("+height,width(d,d)"),mu:s("+(c,+family,isBold,isItalic(n,k,k))"),cy:s("+(c,+isRightToLeft,left,right,text(k,d,d,n))"),cb:s("+(c,a9)"),m:s("+(c,c)"),nR:s("+bounds,type(i<d>?,c)"),fe:s("+(p?,p?)"),hk:s("+(i<ab>,c,c)"),ms:s("+dictionary,names,shapes(B<n,p?>,a_,i<n>)"),jT:s("+bytes,filter,number(a_,p,c)"),iH:s("+start,unicode,width(d,c,d)"),jI:s("+start,unit,width(d,c,d)"),ji:s("+(c,k,k)"),kW:s("+(c,c,a_)"),cV:s("+end,start,text(c,c,n)"),ac:s("+box,ids,isAfterGap,text(i<d>,i<c>,k,n)"),ce:s("+isRightToLeft,left,right,text(k,d,d,n)"),gJ:s("+at,bottom,isLine,top(d,d,k,d)"),hB:s("+end,first,pieces,start(d,T,i<T>,d)"),g:s("+end,isNumber,next,room,start,word(d,k,d,d,d,d)"),a4:s("y"),lu:s("fv"),fx:s("aV<i<a9>>"),bs:s("aV<c>"),mO:s("cY"),m5:s("b4"),gi:s("aE<n>"),nO:s("aE<c>"),bL:s("c7<bq>"),l:s("cZ"),fb:s("c8"),N:s("n"),po:s("n(c5)"),n4:s("n(d)"),e:s("bh"),B:s("T"),aJ:s("ac"),do:s("cp"),hM:s("kG"),mC:s("ef"),nn:s("kH"),p:s("a_"),cx:s("cr"),oy:s("N<B<@,@>>"),dL:s("N<cv>"),ar:s("N<a9>"),fT:s("N<c>"),dC:s("bi"),j_:s("aL<@>"),mp:s("el<p?,p?>"),fu:s("aO"),cL:s("cv"),hW:s("d0"),x:s("a9"),lZ:s("bz"),n3:s("bL<B<n,p?>>"),c1:s("bL<aE<c>>"),ln:s("bL<bh>"),ft:s("dQ"),y:s("k"),ow:s("k(B<@,@>)"),iW:s("k(p)"),mI:s("k(T)"),o1:s("k(cv)"),gx:s("k(a9)"),gw:s("k(c)"),i:s("d"),lg:s("d(i<d>)"),z:s("@"),mY:s("@()"),mq:s("@(p)"),ng:s("@(p,cZ)"),S:s("c"),nZ:s("c(k)"),gK:s("de<aD>?"),mU:s("ao?"),X:s("p?"),iI:s("bT?"),ls:s("y?"),jv:s("n?"),jt:s("n(c5)?"),nh:s("a_?"),F:s("dH<@,@>?"),nF:s("iy?"),o9:s("k?"),jX:s("d?"),I:s("c?"),n:s("F?"),q:s("F"),o:s("~"),O:s("~()"),fM:s("~(i<c>)"),lt:s("~(c)"),aG:s("~(c,bW)"),l_:s("~(c,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.ch=J.hV.prototype
B.a=J.A.prototype
B.b=J.e5.prototype
B.c=J.dh.prototype
B.f=J.cP.prototype
B.ci=J.cj.prototype
B.cj=J.fd.prototype
B.cW=A.fh.prototype
B.C=A.fi.prototype
B.ag=A.fj.prototype
B.aD=A.fk.prototype
B.a8=A.fl.prototype
B.aE=A.fm.prototype
B.u=A.fo.prototype
B.w=A.fp.prototype
B.e=A.dl.prototype
B.bl=J.ic.prototype
B.aG=J.cr.prototype
B.G=new A.eJ(0,"littleEndian")
B.U=new A.eJ(1,"bigEndian")
B.o=new A.ci(A.xR(),t.id)
B.ab=new A.ci(A.xR(),A.aX("ci<c>"))
B.r=new A.ci(A.Dh(),t.id)
B.aH=new A.f0(A.aX("f0<0&>"))
B.V=new A.hD()
B.am=new A.hD()
B.bv=new A.hG()
B.eN=new A.js()
B.bw=new A.hI()
B.aI=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.bx=function() {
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
B.bC=function(getTagFallback) {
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
B.by=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bB=function(hooks) {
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
B.bA=function(hooks) {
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
B.bz=function(hooks) {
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
B.aJ=function(hooks) { return hooks; }

B.k=new A.i_()
B.p=new A.i1()
B.bD=new A.i8()
B.B=new A.k5()
B.ac=new A.ir()
B.bE=new A.kV()
B.H=new A.kZ()
B.aK=new A.iA()
B.bF=new A.iD()
B.bG=new A.iE()
B.ad=new A.iJ()
B.aL=new A.iK()
B.an=new A.c2(0,"rgba")
B.aM=new A.c2(1,"bgra")
B.aN=new A.c2(2,"abgr")
B.aO=new A.c2(3,"argb")
B.ao=new A.c2(4,"rgb")
B.aP=new A.c2(5,"bgr")
B.aQ=new A.c2(6,"grayAlpha")
B.aR=new A.c2(7,"red")
B.W=new A.hA(4294967295)
B.bH=new A.cJ(0)
B.bI=new A.cJ(2e7)
B.dy=new A.V(34,"commentNotAdded")
B.h=s([],t.s)
B.y=new A.P(B.dy,null,null,null,B.h,null)
B.da=new A.V(10,"formUnchangeable")
B.bJ=new A.P(B.da,null,null,null,B.h,null)
B.dn=new A.V(24,"pictureNotAdded")
B.X=new A.P(B.dn,null,null,null,B.h,null)
B.dN=new A.V(49,"passwordTooLong")
B.bK=new A.P(B.dN,null,null,null,B.h,null)
B.d9=new A.V(1,"emptyFile")
B.bL=new A.P(B.d9,null,null,null,B.h,null)
B.dE=new A.V(40,"orderFailed")
B.bM=new A.P(B.dE,null,null,null,B.h,null)
B.du=new A.V(30,"commentLocked")
B.bN=new A.P(B.du,null,null,null,B.h,null)
B.dx=new A.V(33,"commentNotRemoved")
B.bO=new A.P(B.dx,null,null,null,B.h,null)
B.dM=new A.V(48,"passwordLetters")
B.bP=new A.P(B.dM,null,null,null,B.h,null)
B.x=new A.V(0,"unexpected")
B.bQ=new A.P(B.x,null,null,null,B.h,"A chosen page has no file.")
B.dq=new A.V(27,"formNotCopied")
B.aS=new A.P(B.dq,null,null,null,B.h,null)
B.dK=new A.V(46,"isOwnerPassword")
B.bR=new A.P(B.dK,null,null,null,B.h,null)
B.dL=new A.V(47,"passwordMissing")
B.bS=new A.P(B.dL,null,null,null,B.h,null)
B.dG=new A.V(42,"formPicturesFixed")
B.bT=new A.P(B.dG,null,null,null,B.h,null)
B.bU=new A.P(B.x,null,null,null,B.h,"The next text is missing.")
B.dp=new A.V(25,"pictureTooLarge")
B.bV=new A.P(B.dp,null,null,null,B.h,null)
B.aj=new A.V(26,"pageUnchangeable")
B.bW=new A.P(B.aj,null,null,null,B.h,"It has too much text to look through.")
B.db=new A.V(11,"noMemory")
B.ap=new A.P(B.db,null,null,null,B.h,null)
B.dR=new A.V(8,"notWritten")
B.I=new A.P(B.dR,null,null,null,B.h,null)
B.bX=new A.P(B.x,null,null,null,B.h,"The comment has no place on the page.")
B.bY=new A.P(B.x,null,null,null,B.h,"The comment has no size on the page.")
B.dH=new A.V(43,"notAllowed")
B.aT=new A.P(B.dH,null,null,null,B.h,null)
B.dw=new A.V(32,"commentTextFailed")
B.bZ=new A.P(B.dw,null,null,null,B.h,null)
B.dQ=new A.V(7,"pageWithoutSize")
B.c_=new A.P(B.dQ,null,null,null,B.h,null)
B.dB=new A.V(37,"formPagesFixed")
B.aq=new A.P(B.dB,null,null,null,B.h,null)
B.dd=new A.V(13,"formNotFillable")
B.c0=new A.P(B.dd,null,null,null,B.h,null)
B.c1=new A.P(B.x,null,null,null,B.h,"A field to fill in is not in this PDF.")
B.E=new A.P(B.aj,null,null,null,B.h,null)
B.de=new A.V(14,"noFields")
B.c2=new A.P(B.de,null,null,null,B.h,null)
B.ar=new A.P(B.x,null,null,null,B.h,"The picture is not valid.")
B.dv=new A.V(31,"commentTextLocked")
B.c3=new A.P(B.dv,null,null,null,B.h,null)
B.c4=new A.P(B.x,null,null,null,B.h,"The picture has no size on the page.")
B.dS=new A.V(9,"unusualLock")
B.c5=new A.P(B.dS,null,null,null,B.h,null)
B.dr=new A.V(28,"noCommentsInForm")
B.c6=new A.P(B.dr,null,null,null,B.h,null)
B.dA=new A.V(36,"pageNotCopied")
B.aU=new A.P(B.dA,null,null,null,B.h,null)
B.ds=new A.V(29,"commentMissing")
B.ae=new A.P(B.ds,null,null,null,B.h,null)
B.bk=new A.V(4,"unknownProtection")
B.c7=new A.P(B.bk,null,null,null,B.h,null)
B.aV=new A.P(B.x,null,null,null,B.h,"There is no such text or picture.")
B.dz=new A.V(35,"noPages")
B.c8=new A.P(B.dz,null,null,null,B.h,null)
B.dJ=new A.V(45,"limitsWouldGetLost")
B.c9=new A.P(B.dJ,null,null,null,B.h,null)
B.ca=new A.P(B.x,null,null,null,B.h,"Could not make a new PDF.")
B.cb=new A.P(B.x,null,null,null,B.h,"The page size is not valid.")
B.dI=new A.V(44,"limits")
B.cc=new A.P(B.dI,null,null,null,B.h,null)
B.dc=new A.V(12,"formNotOpened")
B.Y=new A.P(B.dc,null,null,null,B.h,null)
B.cd=new A.cf("Invalid Huffman code length",null,null)
B.ce=new A.cf("Incomplete Huffman table",null,null)
B.cf=new A.cf("Oversubscribed Huffman table",null,null)
B.M=new A.b_(0,"uint1")
B.N=new A.b_(1,"uint2")
B.O=new A.b_(10,"float32")
B.P=new A.b_(11,"float64")
B.Q=new A.b_(2,"uint4")
B.t=new A.b_(3,"uint8")
B.Z=new A.b_(4,"uint16")
B.a_=new A.b_(5,"uint32")
B.a0=new A.b_(6,"int8")
B.a1=new A.b_(7,"int16")
B.a2=new A.b_(8,"int32")
B.R=new A.b_(9,"float16")
B.cg=new A.jr(2,"sequence")
B.d=new A.cN(0,"none")
B.l=new A.cN(2,"ascii")
B.i=new A.cN(3,"short")
B.n=new A.cN(4,"long")
B.v=new A.cN(5,"rational")
B.S=new A.cN(7,"undefined")
B.as=new A.hY(0,"yuv444")
B.ck=new A.hY(1,"yuv420")
B.cl=new A.i0(!1)
B.aW=new A.fe(0,"leftward")
B.aX=new A.fe(1,"endsInColumn")
B.cm=s([0,0],t.u)
B.cn=s([0,0,0,0],t.u)
B.co=s([0,0,0,0],t.t)
B.aY=s([16777216,65536,256,1],t.t)
B.cp=s([16,8,0],t.t)
B.aZ=s([1,-1],t.t)
B.cq=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.b_=s([252,243,207,63],t.t)
B.cr=s(["0.001","0","0","0.001","0","0"],t.s)
B.b0=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.cs=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.ct=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.b1=s([60,62],t.t)
B.b2=s([63,207,243,252],t.t)
B.cu=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.af=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.cv=s([8,16],t.t)
B.at=s([8216,8217,8220,8221,8804,8805],t.t)
B.cw=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.b3=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.cx=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.b4=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.F=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.a3=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.cy=s(["Font"],t.s)
B.b5=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.cz=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.q=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.au=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.b6=s([1,0,0,1,0,0],t.u)
B.j=s([40,41,91,93,123,125,60,62,171,187,8249,8250],t.t)
B.b7=s([254,253,251,247,239,223,191,127],t.t)
B.cA=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.cB=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.b8=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.cC=s(["Resources","MediaBox","CropBox","Rotate"],t.s)
B.b9=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.cD=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.ax=s([],t.E)
B.a7=s([],t.bo)
B.cF=s([],t.ke)
B.J=s([],t.aX)
B.a6=s([],t.w)
B.aw=s([],t.jN)
B.az=s([],t.u)
B.av=s([],t.t)
B.a4=s([],t.dM)
B.ba=s([],t.Q)
B.a5=s([],t.J)
B.cE=s([],t.nQ)
B.cG=s([],t.ip)
B.ay=s([],t.kd)
B.cH=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.cI=s([0,0,0,0,0,0],t.u)
B.cJ=s(["/Page","/Pages"],t.s)
B.z=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.bb=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.aA=s([-1,1],t.t)
B.bc=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.cK=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.aB=s(["plain","serif","fixed"],t.s)
B.cL=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.cM=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.bd=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.be=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.m=new A.c4([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],t.mj)
B.aC=new A.c4([1,"note",9,"highlight",10,"underline",12,"strikeThrough",15,"drawing"],t.mj)
B.D={}
B.A=new A.au(B.D,[],t.jC)
B.cN=new A.au(B.D,[],A.aX("au<n,+(c,c)>"))
B.cP=new A.au(B.D,[],A.aX("au<c,i<ab>>"))
B.cO=new A.au(B.D,[],A.aX("au<c,k>"))
B.bf=new A.au(B.D,[],A.aX("au<c,c>"))
B.cR=new A.au(B.D,[],A.aX("au<c,+dictionary,jpeg(B<n,p?>,a_)>"))
B.cS=new A.au(B.D,[],A.aX("au<c,+height,width(d,d)>"))
B.cQ=new A.au(B.D,[],A.aX("au<p?,p?>"))
B.d_={high:0,medium:1,low:2}
B.dY=new A.dM(200,85)
B.dX=new A.dM(150,75)
B.dW=new A.dM(100,60)
B.cT=new A.au(B.d_,[B.dY,B.dX,B.dW],A.aX("au<n,+dots,jpeg(c,c)>"))
B.cX={canEdit:0,isScan:1,lines:2,pictures:3}
B.T=new A.au(B.cX,[!1,!1,B.a4,B.a4],t.jC)
B.cU=new A.c4([B.M,1,B.N,3,B.Q,15,B.t,255,B.Z,65535,B.a_,4294967295,B.a0,127,B.a1,32767,B.a2,2147483647,B.R,1,B.O,1,B.P,1],t.aD)
B.cV=new A.c4([B.M,1,B.N,1,B.Q,1,B.t,1,B.Z,2,B.a_,4,B.a0,1,B.a1,2,B.a2,4,B.R,2,B.O,4,B.P,8],t.aD)
B.ah=new A.cV(0,"number")
B.K=new A.cV(1,"name")
B.aF=new A.cV(2,"string")
B.ai=new A.cV(3,"list")
B.bg=new A.cV(4,"dictionary")
B.bh=new A.cV(5,"other")
B.df=new A.V(15,"fieldNotFillable")
B.dg=new A.V(16,"fieldReadOnly")
B.bi=new A.V(17,"fieldUnchangeable")
B.dh=new A.V(18,"choiceStays")
B.bj=new A.V(19,"letters")
B.di=new A.V(2,"needsPassword")
B.dj=new A.V(20,"choiceLetters")
B.dk=new A.V(21,"tooManyLetters")
B.dl=new A.V(22,"textTooLong")
B.dm=new A.V(23,"stampHidden")
B.dt=new A.V(3,"wrongPassword")
B.dC=new A.V(38,"deleteDamagedPageToo")
B.dD=new A.V(39,"pagesFixedByDamage")
B.dF=new A.V(41,"cropTooSmall")
B.dO=new A.V(5,"notPdf")
B.dP=new A.V(6,"pageDamaged")
B.bm=new A.v(0,0)
B.bn=new A.v(0,!1)
B.dT=new A.v(11,11)
B.dU=new A.v(5,15)
B.dV=new A.v(8,15)
B.d4={ActualText:0,Alt:1,E:2,T:3}
B.bo=new A.aM(B.d4,4,t.M)
B.d6={Annots:0,B:1,StructParents:2,AA:3,Metadata:4}
B.dZ=new A.aM(B.d6,5,t.M)
B.d7={true:0,false:1,null:2}
B.e_=new A.aM(B.d7,3,t.M)
B.cY={"/Form":0,"/Type3":1}
B.e0=new A.aM(B.cY,2,t.M)
B.e1=new A.b0([1,3],t.R)
B.e2=new A.b0([43,45,8722],t.R)
B.bp=new A.b0([B.R,B.O,B.P],A.aX("b0<b_>"))
B.cZ={AP:0,MK:1,Font:2,Pattern:3,SMask:4,Mask:5,Alternates:6,Thumb:7}
B.e3=new A.aM(B.cZ,8,t.M)
B.d1={readPageItems:0,drawWithout:1,editPages:2}
B.e4=new A.aM(B.d1,3,t.M)
B.e5=new A.b0([3,4,5,6,7,8,11,13,14,17,18,28],t.R)
B.e6=new A.b0([null,"1"],A.aX("b0<n?>"))
B.e7=new A.b0([40,41,47,60,62,91,93],t.R)
B.e8=new A.b0([1575,1577,1608,1609,1672,1681,1688],t.R)
B.bq=new A.b0([3,7],t.R)
B.d0={"/Page":0,"/Pages":1}
B.e9=new A.aM(B.d0,2,t.M)
B.d2={"/ActualText":0,"/Alt":1,"/E":2}
B.br=new A.aM(B.d2,3,t.M)
B.L=new A.aM(B.D,0,A.aX("aM<c>"))
B.ea=new A.b0([44,46,47,58,1548,8260],t.R)
B.d8={"/Sig":0,"/DocTimeStamp":1}
B.eb=new A.aM(B.d8,2,t.M)
B.d5={Td:0,TD:1,Tm:2,"T*":3,"'":4,'"':5,BT:6,ET:7}
B.ec=new A.aM(B.d5,8,t.M)
B.d3={q:0,Q:1,BT:2,ET:3,Tz:4,Tf:5,BMC:6,BDC:7,EMC:8,Td:9,TD:10,Tm:11,"T*":12,Tj:13,TJ:14,"'":15,'"':16,BI:17,Do:18}
B.ed=new A.aM(B.d3,19,t.M)
B.bs=new A.c9("It is too large.")
B.ee=new A.c9("Lists are too deep.")
B.ef=new A.c9("Its lists are too long.")
B.eg=new A.c9("It has too many instructions.")
B.eh=new A.c9("Marks are too deep.")
B.ei=new A.c9("Too much is in front of an instruction.")
B.ej=A.c0("eI")
B.ek=A.c0("u1")
B.el=A.c0("jo")
B.em=A.c0("jp")
B.en=A.c0("jx")
B.eo=A.c0("jy")
B.ep=A.c0("jz")
B.eq=A.c0("p")
B.er=A.c0("kG")
B.es=A.c0("ef")
B.et=A.c0("kH")
B.eu=A.c0("a_")
B.ev=new A.ar("A description is in another object.")
B.ew=new A.ar("It has too many letters.")
B.ex=new A.ar("This is not base 85.")
B.bt=new A.ar("A picture has no end.")
B.ey=new A.ar("The last letters are missing.")
B.ez=new A.ar("It is in another file.")
B.eA=new A.ar("It has too many links.")
B.eB=new A.ar("This is not a stream.")
B.eC=new A.ar("It is damaged.")
B.bu=new A.ar("A string has no end.")
B.eD=new A.ar("A list has a wrong bracket.")
B.eE=new A.ar("A list has no end.")
B.eF=new A.ar("A part is missing.")
B.eG=new A.ar("This is not a hex digit.")
B.eH=new A.ar("It is packed like a picture.")
B.ak=new A.ei(0,"none")
B.eI=new A.ei(1,"partial")
B.eJ=new A.ei(2,"full")
B.a9=new A.ei(3,"finish")
B.al=new A.h9(0,"seen")
B.aa=new A.h9(1,"unseen")
B.eK=new A.h9(2,"outline")
B.eL=new A.mQ(null)
B.eM=new A.mS(null)})();(function staticFields(){$.lI=null
$.bB=A.b([],t.hf)
$.w_=null
$.k_=0
$.uf=A.BG()
$.vt=null
$.vs=null
$.xH=null
$.xv=null
$.y2=null
$.r0=null
$.rO=null
$.uY=null
$.m0=A.b([],A.aX("A<i<p>?>"))
$.ev=null
$.hj=null
$.hk=null
$.uF=!1
$.as=B.H
$.cI=A.um()
$.xp=null
$.uw=null
$.aI=null
$.vz=A.um()
$.oi=null
$.pn=null
$.oq=null
$.x6=A.x(t.N,t.y)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"DT","yb",()=>A.rB("_$dart_dartClosure"))
s($,"DS","j0",()=>A.rB("_$dart_dartClosure_dartJSInterop"))
s($,"Ed","dV",()=>A.zr(0))
s($,"Ex","yA",()=>A.b([new J.hW()],A.aX("A<fx>")))
s($,"E2","yh",()=>A.cq(A.kF({
toString:function(){return"$receiver$"}})))
s($,"E3","yi",()=>A.cq(A.kF({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"E4","yj",()=>A.cq(A.kF(null)))
s($,"E5","yk",()=>A.cq(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"E8","yn",()=>A.cq(A.kF(void 0)))
s($,"E9","yo",()=>A.cq(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"E7","ym",()=>A.cq(A.wg(null)))
s($,"E6","yl",()=>A.cq(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"Eb","yq",()=>A.cq(A.wg(void 0)))
s($,"Ea","yp",()=>A.cq(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"Ec","v8",()=>A.zP())
s($,"Et","j2",()=>A.hp(B.eq))
s($,"E_","j1",()=>{A.zx()
return $.k_})
s($,"DY","yf",()=>{var r=new A.lH(new DataView(new ArrayBuffer(A.AJ(8))))
r.ho()
return r})
s($,"DU","yc",()=>A.yT(B.u.gK(A.i6(A.b([1],t.t))),0,null).getInt8(0)===1?B.am:B.V)
s($,"Ek","vb",()=>A.fr(B.cq))
s($,"Ej","tR",()=>A.fr(B.au))
s($,"Ei","yt",()=>A.fr(B.ct))
s($,"Eh","va",()=>A.fr(B.bb))
s($,"Ee","v9",()=>A.fr(B.cx))
s($,"El","vc",()=>A.fr(B.cz))
s($,"Eg","ys",()=>A.i6(B.cs))
s($,"Ef","yr",()=>A.i6(B.cw))
s($,"Eq","tS",()=>A.i6(B.cA))
s($,"Eo","vd",()=>A.i6(B.cB))
s($,"Ep","yw",()=>A.ut($.tS(),$.vb(),257,286,15))
s($,"En","yv",()=>A.ut($.vd(),$.tR(),0,30,15))
s($,"Em","yu",()=>A.ut(null,$.yt(),0,19,7))
s($,"DW","ye",()=>A.u4(B.cM,!1))
s($,"DV","yd",()=>A.u4(B.cH,!1))
s($,"Ev","yy",()=>A.vK(A.b([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)))
s($,"EB","yD",()=>{var r=null,q="ISOSpeed"
return A.ae([11,A.o("ProcessingSoftware",B.l,r),254,A.o("SubfileType",B.n,1),255,A.o("OldSubfileType",B.n,1),256,A.o("ImageWidth",B.n,1),257,A.o("ImageLength",B.n,1),258,A.o("BitsPerSample",B.i,1),259,A.o("Compression",B.i,1),262,A.o("PhotometricInterpretation",B.i,1),263,A.o("Thresholding",B.i,1),264,A.o("CellWidth",B.i,1),265,A.o("CellLength",B.i,1),266,A.o("FillOrder",B.i,1),269,A.o("DocumentName",B.l,r),270,A.o("ImageDescription",B.l,r),271,A.o("Make",B.l,r),272,A.o("Model",B.l,r),273,A.o("StripOffsets",B.n,r),274,A.o("Orientation",B.i,1),277,A.o("SamplesPerPixel",B.i,1),278,A.o("RowsPerStrip",B.n,1),279,A.o("StripByteCounts",B.n,1),280,A.o("MinSampleValue",B.i,1),281,A.o("MaxSampleValue",B.i,1),282,A.o("XResolution",B.v,1),283,A.o("YResolution",B.v,1),284,A.o("PlanarConfiguration",B.i,1),285,A.o("PageName",B.l,r),286,A.o("XPosition",B.v,1),287,A.o("YPosition",B.v,1),290,A.o("GrayResponseUnit",B.i,1),291,A.o("GrayResponseCurve",B.d,r),292,A.o("T4Options",B.d,r),293,A.o("T6Options",B.d,r),296,A.o("ResolutionUnit",B.i,1),297,A.o("PageNumber",B.i,2),300,A.o("ColorResponseUnit",B.d,r),301,A.o("TransferFunction",B.i,768),305,A.o("Software",B.l,r),306,A.o("DateTime",B.l,r),315,A.o("Artist",B.l,r),316,A.o("HostComputer",B.l,r),317,A.o("Predictor",B.i,1),318,A.o("WhitePoint",B.v,2),319,A.o("PrimaryChromaticities",B.v,6),320,A.o("ColorMap",B.i,r),321,A.o("HalftoneHints",B.i,2),322,A.o("TileWidth",B.n,1),323,A.o("TileLength",B.n,1),324,A.o("TileOffsets",B.n,r),325,A.o("TileByteCounts",B.n,r),326,A.o("BadFaxLines",B.d,r),327,A.o("CleanFaxData",B.d,r),328,A.o("ConsecutiveBadFaxLines",B.d,r),332,A.o("InkSet",B.d,r),333,A.o("InkNames",B.d,r),334,A.o("NumberofInks",B.d,r),336,A.o("DotRange",B.d,r),337,A.o("TargetPrinter",B.l,r),338,A.o("ExtraSamples",B.i,r),339,A.o("SampleFormat",B.i,1),340,A.o("SMinSampleValue",B.d,r),341,A.o("SMaxSampleValue",B.d,r),342,A.o("TransferRange",B.d,r),343,A.o("ClipPath",B.d,r),512,A.o("JPEGProc",B.d,r),513,A.o("JPEGInterchangeFormat",B.d,r),514,A.o("JPEGInterchangeFormatLength",B.d,r),529,A.o("YCbCrCoefficients",B.v,3),530,A.o("YCbCrSubSampling",B.i,1),531,A.o("YCbCrPositioning",B.i,1),532,A.o("ReferenceBlackWhite",B.v,6),700,A.o("ApplicationNotes",B.i,1),18246,A.o("Rating",B.i,1),33421,A.o("CFARepeatPatternDim",B.d,r),33422,A.o("CFAPattern",B.d,r),33423,A.o("BatteryLevel",B.d,r),33432,A.o("Copyright",B.l,r),33434,A.o("ExposureTime",B.v,1),33437,A.o("FNumber",B.v,r),33723,A.o("IPTC-NAA",B.n,1),34665,A.o("ExifOffset",B.d,r),34675,A.o("InterColorProfile",B.d,r),34850,A.o("ExposureProgram",B.i,1),34852,A.o("SpectralSensitivity",B.l,r),34853,A.o("GPSOffset",B.d,r),34855,A.o(q,B.n,1),34856,A.o("OECF",B.d,r),34864,A.o("SensitivityType",B.i,1),34866,A.o("RecommendedExposureIndex",B.n,1),34867,A.o(q,B.n,1),36864,A.o("ExifVersion",B.S,r),36867,A.o("DateTimeOriginal",B.l,r),36868,A.o("DateTimeDigitized",B.l,r),36880,A.o("OffsetTime",B.l,r),36881,A.o("OffsetTimeOriginal",B.l,r),36882,A.o("OffsetTimeDigitized",B.l,r),37121,A.o("ComponentsConfiguration",B.S,r),37122,A.o("CompressedBitsPerPixel",B.d,r),37377,A.o("ShutterSpeedValue",B.d,r),37378,A.o("ApertureValue",B.d,r),37379,A.o("BrightnessValue",B.d,r),37380,A.o("ExposureBiasValue",B.d,r),37381,A.o("MaxApertureValue",B.d,r),37382,A.o("SubjectDistance",B.d,r),37383,A.o("MeteringMode",B.d,r),37384,A.o("LightSource",B.d,r),37385,A.o("Flash",B.d,r),37386,A.o("FocalLength",B.d,r),37396,A.o("SubjectArea",B.d,r),37500,A.o("MakerNote",B.S,r),37510,A.o("UserComment",B.S,r),37520,A.o("SubSecTime",B.d,r),37521,A.o("SubSecTimeOriginal",B.d,r),37522,A.o("SubSecTimeDigitized",B.d,r),40091,A.o("XPTitle",B.d,r),40092,A.o("XPComment",B.d,r),40093,A.o("XPAuthor",B.d,r),40094,A.o("XPKeywords",B.d,r),40095,A.o("XPSubject",B.d,r),40960,A.o("FlashPixVersion",B.d,r),40961,A.o("ColorSpace",B.i,1),40962,A.o("ExifImageWidth",B.i,1),40963,A.o("ExifImageLength",B.i,1),40964,A.o("RelatedSoundFile",B.d,r),40965,A.o("InteroperabilityOffset",B.d,r),41483,A.o("FlashEnergy",B.d,r),41484,A.o("SpatialFrequencyResponse",B.d,r),41486,A.o("FocalPlaneXResolution",B.d,r),41487,A.o("FocalPlaneYResolution",B.d,r),41488,A.o("FocalPlaneResolutionUnit",B.d,r),41492,A.o("SubjectLocation",B.d,r),41493,A.o("ExposureIndex",B.d,r),41495,A.o("SensingMethod",B.d,r),41728,A.o("FileSource",B.d,r),41729,A.o("SceneType",B.d,r),41730,A.o("CVAPattern",B.d,r),41985,A.o("CustomRendered",B.d,r),41986,A.o("ExposureMode",B.d,r),41987,A.o("WhiteBalance",B.d,r),41988,A.o("DigitalZoomRatio",B.d,r),41989,A.o("FocalLengthIn35mmFilm",B.d,r),41990,A.o("SceneCaptureType",B.d,r),41991,A.o("GainControl",B.d,r),41992,A.o("Contrast",B.d,r),41993,A.o("Saturation",B.d,r),41994,A.o("Sharpness",B.d,r),41995,A.o("DeviceSettingDescription",B.d,r),41996,A.o("SubjectDistanceRange",B.d,r),42016,A.o("ImageUniqueID",B.d,r),42032,A.o("CameraOwnerName",B.l,r),42033,A.o("BodySerialNumber",B.l,r),42034,A.o("LensSpecification",B.d,r),42035,A.o("LensMake",B.l,r),42036,A.o("LensModel",B.l,r),42037,A.o("LensSerialNumber",B.l,r),42240,A.o("Gamma",B.v,1),50341,A.o("PrintIM",B.d,r),59932,A.o("Padding",B.d,r),59933,A.o("OffsetSchema",B.d,r),65e3,A.o("OwnerName",B.l,r),65001,A.o("SerialNumber",B.l,r)],t.S,A.aX("hF"))})
s($,"Er","ve",()=>A.zm(1))
s($,"Es","yx",()=>A.zM(B.C.gK($.ve()),0,null))
s($,"DQ","tQ",()=>new A.j8().$0())
s($,"DR","ya",()=>{var r,q,p,o,n,m,l,k,j=A.b([],A.aX("A<ef>"))
for(r=t.t,q=0;q<4;++q){p=A.b([],r)
for(o=$.tQ(),n=o.length,m=8*q,l=0;l<n;++l){k=o[l]
p.push(A.yQ((A.vq(k)<<24|k<<16|k<<8|A.vq(k)^k)>>>0,m))}j.push(A.vK(p))}return j})
s($,"Ey","yB",()=>A.af("wingding|webding|dingbat|icons(?!ans|erif|lab|cript)|awesome|marlett",!0,!1,!1))
s($,"E1","yg",()=>A.af("^\\D*(\\d{1,3}([, ]?\\d{3})*\\.\\d\\d|\\d{1,3}([. ]?\\d{3})*,\\d\\d)\\D*$",!0,!1,!1))
s($,"Eu","vf",()=>A.af("^[\\x20-\\x7E\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u0131\\u0134-\\u013E\\u0141-\\u0148\\u014A-\\u017E\\u0386\\u0388-\\u038A\\u038C\\u038E-\\u03A1\\u03A3-\\u03CE\\u0400-\\u0481]+$",!0,!1,!1))
s($,"Ew","yz",()=>$.yf())
s($,"Ez","yC",()=>A.af("[\\p{L}\\p{N}\\p{M}]",!0,!1,!0))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.cT,ArrayBuffer:A.e8,ArrayBufferView:A.fn,DataView:A.fh,Float32Array:A.fi,Float64Array:A.fj,Int16Array:A.fk,Int32Array:A.fl,Int8Array:A.fm,Uint16Array:A.fo,Uint32Array:A.fp,Uint8ClampedArray:A.fq,CanvasPixelArray:A.fq,Uint8Array:A.dl})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aU.$nativeSuperclassTag="ArrayBufferView"
A.fN.$nativeSuperclassTag="ArrayBufferView"
A.fO.$nativeSuperclassTag="ArrayBufferView"
A.cU.$nativeSuperclassTag="ArrayBufferView"
A.fP.$nativeSuperclassTag="ArrayBufferView"
A.fQ.$nativeSuperclassTag="ArrayBufferView"
A.bv.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.t0
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()