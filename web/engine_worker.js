// Built by tool/build_engine_worker.dart. Source e44ca159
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
if(a[b]!==s){A.o4(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.c(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.jd(b)
return new s(c,this)}:function(){if(s===null)s=A.jd(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.jd(a).prototype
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
ji(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ii(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.jf==null){A.nQ()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.k7("Return interceptor for "+A.z(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fT
if(o==null)o=$.fT=A.ih(n)
p=q[o]}if(p!=null)return p
p=A.nX(a)
if(p!=null)return p
if(typeof a=="function")return B.aL
s=Object.getPrototypeOf(a)
if(s==null)return B.ag
if(s===Object.prototype)return B.ag
if(typeof q=="function"){o=$.fT
if(o==null)o=$.fT=A.ih(n)
Object.defineProperty(q,o,{value:B.T,enumerable:false,writable:true,configurable:true})
return B.T}return B.T},
jD(a,b){if(a<0||a>4294967295)throw A.f(A.a9(a,0,4294967295,"length",null))
return J.lG(new Array(a),b)},
iO(a,b){if(a<0)throw A.f(A.az("Length must be a non-negative integer: "+a,null))
return A.c(new Array(a),b.h("w<0>"))},
f3(a,b){if(a<0)throw A.f(A.az("Length must be a non-negative integer: "+a,null))
return A.c(new Array(a),b.h("w<0>"))},
lG(a,b){var s=A.c(a,b.h("w<0>"))
s.$flags=1
return s},
lH(a,b){var s=t.e8
return J.lm(s.a(a),s.a(b))},
bR(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cS.prototype
return J.e7.prototype}if(typeof a=="string")return J.aU.prototype
if(a==null)return J.cT.prototype
if(typeof a=="boolean")return J.e6.prototype
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aC.prototype
if(typeof a=="symbol")return J.c1.prototype
if(typeof a=="bigint")return J.c0.prototype
return a}if(a instanceof A.t)return a
return J.ii(a)},
A(a){if(typeof a=="string")return J.aU.prototype
if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aC.prototype
if(typeof a=="symbol")return J.c1.prototype
if(typeof a=="bigint")return J.c0.prototype
return a}if(a instanceof A.t)return a
return J.ii(a)},
ao(a){if(a==null)return a
if(Array.isArray(a))return J.w.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aC.prototype
if(typeof a=="symbol")return J.c1.prototype
if(typeof a=="bigint")return J.c0.prototype
return a}if(a instanceof A.t)return a
return J.ii(a)},
nK(a){if(typeof a=="number")return J.bl.prototype
if(a==null)return a
if(!(a instanceof A.t))return J.b1.prototype
return a},
nL(a){if(typeof a=="number")return J.bl.prototype
if(typeof a=="string")return J.aU.prototype
if(a==null)return a
if(!(a instanceof A.t))return J.b1.prototype
return a},
nM(a){if(typeof a=="string")return J.aU.prototype
if(a==null)return a
if(!(a instanceof A.t))return J.b1.prototype
return a},
dF(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.aC.prototype
if(typeof a=="symbol")return J.c1.prototype
if(typeof a=="bigint")return J.c0.prototype
return a}if(a instanceof A.t)return a
return J.ii(a)},
F(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bR(a).L(a,b)},
K(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.nW(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.A(a).i(a,b)},
dG(a,b,c){return J.ao(a).m(a,b,c)},
dH(a,b){return J.ao(a).J(a,b)},
lf(a,b){return J.ao(a).aB(a,b)},
lg(a,b){return J.nM(a).by(a,b)},
lh(a){return J.dF(a).cm(a)},
li(a,b,c){return J.dF(a).b5(a,b,c)},
lj(a,b,c){return J.dF(a).cn(a,b,c)},
lk(a,b,c){return J.dF(a).co(a,b,c)},
co(a){return J.dF(a).cp(a)},
dI(a,b,c){return J.dF(a).b6(a,b,c)},
ll(a,b){return J.ao(a).b7(a,b)},
lm(a,b){return J.nL(a).an(a,b)},
jo(a,b){return J.A(a).O(a,b)},
eQ(a,b){return J.ao(a).W(a,b)},
jp(a){return J.ao(a).gbE(a)},
aw(a){return J.bR(a).gB(a)},
jq(a){return J.A(a).gH(a)},
S(a){return J.ao(a).gn(a)},
jr(a){return J.ao(a).gcv(a)},
ac(a){return J.A(a).gj(a)},
ln(a){return J.bR(a).gX(a)},
lo(a,b,c){return J.ao(a).ap(a,b,c)},
lp(a,b,c,d,e){return J.ao(a).a5(a,b,c,d,e)},
bT(a,b){return J.ao(a).a7(a,b)},
iL(a){return J.nK(a).p(a)},
cp(a){return J.bR(a).q(a)},
e3:function e3(){},
e6:function e6(){},
cT:function cT(){},
cV:function cV(){},
aV:function aV(){},
ei:function ei(){},
b1:function b1(){},
aC:function aC(){},
c0:function c0(){},
c1:function c1(){},
w:function w(a){this.$ti=a},
e5:function e5(){},
f4:function f4(a){this.$ti=a},
cr:function cr(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bl:function bl(){},
cS:function cS(){},
e7:function e7(){},
aU:function aU(){}},A={iP:function iP(){},
eS(a,b,c){if(t.Q.b(a))return new A.dk(a,b.h("@<0>").N(c).h("dk<1,2>"))
return new A.bd(a,b.h("@<0>").N(c).h("bd<1,2>"))},
jF(a){return new A.c2("Field '"+a+"' has been assigned during initialization.")},
jG(a){return new A.c2("Field '"+a+"' has not been initialized.")},
lJ(a){return new A.c2("Field '"+a+"' has already been initialized.")},
aI(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
fq(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
hZ(a,b,c){return a},
jg(a){var s,r
for(s=$.ak.length,r=0;r<s;++r)if(a===$.ak[r])return!0
return!1},
c8(a,b,c,d){A.a_(b,"start")
if(c!=null){A.a_(c,"end")
if(b>c)A.y(A.a9(b,0,c,"start",null))}return new A.bI(a,b,c,d.h("bI<0>"))},
lM(a,b,c,d){if(t.Q.b(a))return new A.bg(a,b,c.h("@<0>").N(d).h("bg<1,2>"))
return new A.aE(a,b,c.h("@<0>").N(d).h("aE<1,2>"))},
k3(a,b,c){var s="count"
if(t.Q.b(a)){A.cq(b,s,t.S)
A.a_(b,s)
return new A.bY(a,b,c.h("bY<0>"))}A.cq(b,s,t.S)
A.a_(b,s)
return new A.aH(a,b,c.h("aH<0>"))},
f_(a,b,c){return new A.bX(a,b,c.h("bX<0>"))},
aT(){return new A.bH("No element")},
lE(){return new A.bH("Too many elements")},
jC(){return new A.bH("Too few elements")},
ey:function ey(a){this.a=0
this.b=a},
b3:function b3(){},
ct:function ct(a,b){this.a=a
this.$ti=b},
bd:function bd(a,b){this.a=a
this.$ti=b},
dk:function dk(a,b){this.a=a
this.$ti=b},
dj:function dj(){},
aA:function aA(a,b){this.a=a
this.$ti=b},
c2:function c2(a){this.a=a},
be:function be(a){this.a=a},
fn:function fn(){},
p:function p(){},
a4:function a4(){},
bI:function bI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
bp:function bp(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aE:function aE(a,b,c){this.a=a
this.b=b
this.$ti=c},
bg:function bg(a,b,c){this.a=a
this.b=b
this.$ti=c},
cY:function cY(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aF:function aF(a,b,c){this.a=a
this.b=b
this.$ti=c},
aj:function aj(a,b,c){this.a=a
this.b=b
this.$ti=c},
dh:function dh(a,b,c){this.a=a
this.b=b
this.$ti=c},
aH:function aH(a,b,c){this.a=a
this.b=b
this.$ti=c},
bY:function bY(a,b,c){this.a=a
this.b=b
this.$ti=c},
de:function de(a,b,c){this.a=a
this.b=b
this.$ti=c},
aB:function aB(a){this.$ti=a},
cJ:function cJ(a){this.$ti=a},
bk:function bk(a,b,c){this.a=a
this.b=b
this.$ti=c},
bX:function bX(a,b,c){this.a=a
this.b=b
this.$ti=c},
ag:function ag(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
a7:function a7(){},
b2:function b2(){},
c9:function c9(){},
dA:function dA(){},
lx(){throw A.f(A.aL("Cannot modify unmodifiable Map"))},
ly(){throw A.f(A.aL("Cannot modify constant Set"))},
l0(a){var s=A.l_(a)
if(s!=null)return s
return"minified:"+a},
nW(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
z(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.cp(a)
return s},
da(a){var s,r=$.jZ
if(r==null)r=$.jZ=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
m_(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.a(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
ej(a){var s,r,q,p
if(a instanceof A.t)return A.aa(A.ae(a),null)
s=J.bR(a)
if(s===B.aK||s===B.aM||t.ak.b(a)){r=B.U(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aa(A.ae(a),null)},
k_(a){var s,r,q
if(a==null||typeof a=="number"||A.hM(a))return J.cp(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aN)return a.q(0)
if(a instanceof A.b4)return a.ci(!0)
s=$.ld()
for(r=0;r<1;++r){q=s[r].dU(a)
if(q!=null)return q}return"Instance of '"+A.ej(a)+"'"},
jY(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
m1(a){var s,r,q,p=A.c([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.af)(a),++r){q=a[r]
if(!A.dC(q))throw A.f(A.b7(q))
if(q<=65535)B.d.J(p,q)
else if(q<=1114111){B.d.J(p,55296+(B.a.u(q-65536,10)&1023))
B.d.J(p,56320+(q&1023))}else throw A.f(A.b7(q))}return A.jY(p)},
m0(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.dC(q))throw A.f(A.b7(q))
if(q<0)throw A.f(A.b7(q))
if(q>65535)return A.m1(a)}return A.jY(a)},
m2(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
k0(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.u(s,10)|55296)>>>0,s&1023|56320)}}throw A.f(A.a9(a,0,1114111,null,null))},
c7(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
lZ(a){var s=A.c7(a).getUTCFullYear()+0
return s},
lX(a){var s=A.c7(a).getUTCMonth()+1
return s},
lT(a){var s=A.c7(a).getUTCDate()+0
return s},
lU(a){var s=A.c7(a).getUTCHours()+0
return s},
lW(a){var s=A.c7(a).getUTCMinutes()+0
return s},
lY(a){var s=A.c7(a).getUTCSeconds()+0
return s},
lV(a){var s=A.c7(a).getUTCMilliseconds()+0
return s},
lS(a){var s=a.$thrownJsError
if(s==null)return null
return A.cm(s)},
k1(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.N(a,s)
a.$thrownJsError=s
s.stack=b.q(0)}},
ab(a){throw A.f(A.b7(a))},
a(a,b){if(a==null)J.ac(a)
throw A.f(A.i1(a,b))},
i1(a,b){var s,r="index"
if(!A.dC(b))return new A.ap(!0,b,r,null)
s=A.j(J.ac(a))
if(b<0||b>=s)return A.e2(b,s,a,null,r)
return A.iY(b,r)},
nH(a,b,c){if(a>c)return A.a9(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.a9(b,a,c,"end",null)
return new A.ap(!0,b,"end",null)},
b7(a){return new A.ap(!0,a,null,null)},
i_(a){return a},
f(a){return A.N(a,new Error())},
N(a,b){var s
if(a==null)a=new A.aJ()
b.dartException=a
s=A.o5
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
o5(){return J.cp(this.dartException)},
y(a,b){throw A.N(a,b==null?new Error():b)},
i(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.y(A.mO(a,b,c),s)},
mO(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.dg("'"+s+"': Cannot "+o+" "+l+k+n)},
af(a){throw A.f(A.a5(a))},
aK(a){var s,r,q,p,o,n
a=A.kZ(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.c([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fr(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fs(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
k6(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
iQ(a,b){var s=b==null,r=s?null:b.method
return new A.e8(a,r,s?null:b.receiver)},
bb(a){var s
if(a==null)return new A.fe(a)
if(a instanceof A.cK){s=a.a
return A.b9(a,s==null?A.dB(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.b9(a,a.dartException)
return A.nw(a)},
b9(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
nw(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.u(r,16)&8191)===10)switch(q){case 438:return A.b9(a,A.iQ(A.z(s)+" (Error "+q+")",null))
case 445:case 5007:A.z(s)
return A.b9(a,new A.d7())}}if(a instanceof TypeError){p=$.l2()
o=$.l3()
n=$.l4()
m=$.l5()
l=$.l8()
k=$.l9()
j=$.l7()
$.l6()
i=$.lb()
h=$.la()
g=p.ae(s)
if(g!=null)return A.b9(a,A.iQ(A.b6(s),g))
else{g=o.ae(s)
if(g!=null){g.method="call"
return A.b9(a,A.iQ(A.b6(s),g))}else if(n.ae(s)!=null||m.ae(s)!=null||l.ae(s)!=null||k.ae(s)!=null||j.ae(s)!=null||m.ae(s)!=null||i.ae(s)!=null||h.ae(s)!=null){A.b6(s)
return A.b9(a,new A.d7())}}return A.b9(a,new A.er(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.df()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.b9(a,new A.ap(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.df()
return a},
cm(a){var s
if(a instanceof A.cK)return a.b
if(a==null)return new A.dv(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.dv(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
eN(a){if(a==null)return J.aw(a)
if(typeof a=="object")return A.da(a)
return J.aw(a)},
nE(a){if(typeof a=="number")return B.b.gB(a)
if(a instanceof A.eH)return A.da(a)
if(a instanceof A.b4)return a.gB(a)
return A.eN(a)},
kR(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.m(0,a[s],a[r])}return b},
n3(a,b,c,d,e,f){t.Z.a(a)
switch(A.j(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.fH("Unsupported number of arguments for wrapped closure"))},
ck(a,b){var s=a.$identity
if(!!s)return s
s=A.nF(a,b)
a.$identity=s
return s},
nF(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.n3)},
lw(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.em().constructor.prototype):Object.create(new A.bU(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.jw(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.ls(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.jw(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
ls(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.lq)}throw A.f("Error in functionType of tearoff")},
lt(a,b,c,d){var s=A.jv
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
jw(a,b,c,d){if(c)return A.lv(a,b,d)
return A.lt(b.length,d,a,b)},
lu(a,b,c,d){var s=A.jv,r=A.lr
switch(b?-1:a){case 0:throw A.f(new A.el("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
lv(a,b,c){var s,r
if($.jt==null)$.jt=A.js("interceptor")
if($.ju==null)$.ju=A.js("receiver")
s=b.length
r=A.lu(s,c,a,b)
return r},
jd(a){return A.lw(a)},
lq(a,b){return A.dz(v.typeUniverse,A.ae(a.a),b)},
jv(a){return a.a},
lr(a){return a.b},
js(a){var s,r,q,p=new A.bU("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.az("Field name "+a+" not found.",null))},
ih(a){return v.getIsolateTag(a)},
or(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
nX(a){var s,r,q,p,o,n=A.b6($.kT.$1(a)),m=$.i2[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.it[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.eJ($.kJ.$2(a,n))
if(q!=null){m=$.i2[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.it[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.ix(s)
$.i2[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.it[n]=s
return s}if(p==="-"){o=A.ix(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.kW(a,s)
if(p==="*")throw A.f(A.k7(n))
if(v.leafTags[n]===true){o=A.ix(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.kW(a,s)},
kW(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.ji(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
ix(a){return J.ji(a,!1,null,!!a.$iah)},
nY(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.ix(s)
else return J.ji(s,c,null,null)},
nQ(){if(!0===$.jf)return
$.jf=!0
A.nR()},
nR(){var s,r,q,p,o,n,m,l
$.i2=Object.create(null)
$.it=Object.create(null)
A.nP()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.kY.$1(o)
if(n!=null){m=A.nY(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
nP(){var s,r,q,p,o,n,m=B.aj()
m=A.cj(B.ak,A.cj(B.al,A.cj(B.V,A.cj(B.V,A.cj(B.am,A.cj(B.an,A.cj(B.ao(B.U),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.kT=new A.ik(p)
$.kJ=new A.il(o)
$.kY=new A.im(n)},
cj(a,b){return a(b)||b},
nG(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
jE(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.jz("Illegal RegExp pattern ("+String(o)+")",a,null))},
o1(a,b,c){var s=a.indexOf(b,c)
return s>=0},
kQ(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
kZ(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
ba(a,b,c){var s
if(typeof b=="string")return A.o3(a,b,c)
if(b instanceof A.cU){s=b.gc5()
s.lastIndex=0
return a.replace(s,A.kQ(c))}return A.o2(a,b,c)},
o2(a,b,c){var s,r,q,p
for(s=J.lg(b,a),s=s.gn(s),r=0,q="";s.l();){p=s.gt()
q=q+a.substring(r,p.gbO())+c
r=p.gbD()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
o3(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.kZ(b),"g"),A.kQ(c))},
P:function P(a,b){this.a=a
this.b=b},
cI:function cI(){},
bK:function bK(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aP:function aP(a,b){this.a=a
this.$ti=b},
bV:function bV(){},
bW:function bW(a,b,c){this.a=a
this.b=b
this.$ti=c},
bZ:function bZ(a,b){this.a=a
this.$ti=b},
dc:function dc(){},
fr:function fr(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
d7:function d7(){},
e8:function e8(a,b,c){this.a=a
this.b=b
this.c=c},
er:function er(a){this.a=a},
fe:function fe(a){this.a=a},
cK:function cK(a,b){this.a=a
this.b=b},
dv:function dv(a){this.a=a
this.b=null},
aN:function aN(){},
dM:function dM(){},
dN:function dN(){},
ep:function ep(){},
em:function em(){},
bU:function bU(a,b){this.a=a
this.b=b},
el:function el(a){this.a=a},
aD:function aD(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
f9:function f9(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
bn:function bn(a,b){this.a=a
this.$ti=b},
L:function L(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
fa:function fa(a,b){this.a=a
this.$ti=b},
a8:function a8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cW:function cW(a,b){this.a=a
this.$ti=b},
cX:function cX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bm:function bm(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ik:function ik(a){this.a=a},
il:function il(a){this.a=a},
im:function im(a){this.a=a},
b4:function b4(){},
cc:function cc(){},
cU:function cU(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
eC:function eC(a){this.b=a},
et:function et(a,b,c){this.a=a
this.b=b
this.c=c},
eu:function eu(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
eo:function eo(a,b){this.a=a
this.c=b},
eE:function eE(a,b,c){this.a=a
this.b=b
this.c=c},
eF:function eF(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
o4(a){throw A.N(A.jF(a),new Error())},
E(){throw A.N(A.jG(""),new Error())},
jl(){throw A.N(A.lJ(""),new Error())},
jk(){throw A.N(A.jF(""),new Error())},
me(){var s=new A.fF()
return s.b=s},
fF:function fF(){this.b=null},
bO(a,b,c){},
a0(a){var s,r,q
if(t.aP.b(a))return a
s=J.A(a)
r=A.ea(s.gj(a),null,!1,t.z)
for(q=0;q<s.gj(a);++q)B.d.m(r,q,s.i(a,q))
return r},
lN(a){return new Float32Array(a)},
lO(a,b,c){A.bO(a,b,c)
c=B.a.aa(a.byteLength-b,4)
return new Float32Array(a,b,c)},
lP(a,b,c){A.bO(a,b,c)
if(c==null)c=B.a.aa(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
lQ(a,b,c){A.bO(a,b,c)
c=B.a.aa(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
lR(a){return new Uint8Array(a)},
jI(a,b,c){A.bO(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
aM(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.i1(b,a))},
mM(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.f(A.nH(a,b,c))
if(b==null)return c
return b},
aY:function aY(){},
c4:function c4(){},
d3:function d3(){},
eI:function eI(a){this.a=a},
eb:function eb(){},
Z:function Z(){},
aZ:function aZ(){},
ai:function ai(){},
cZ:function cZ(){},
d_:function d_(){},
d0:function d0(){},
d1:function d1(){},
d2:function d2(){},
d4:function d4(){},
d5:function d5(){},
d6:function d6(){},
bq:function bq(){},
dq:function dq(){},
dr:function dr(){},
ds:function ds(){},
dt:function dt(){},
iZ(a,b){var s=b.c
return s==null?b.c=A.dx(a,"bi",[b.x]):s},
k2(a){var s=a.w
if(s===6||s===7)return A.k2(a.x)
return s===11||s===12},
m4(a){return a.as},
b8(a){return A.h_(v.typeUniverse,a,!1)},
bP(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bP(a1,s,a3,a4)
if(r===s)return a2
return A.kf(a1,r,!0)
case 7:s=a2.x
r=A.bP(a1,s,a3,a4)
if(r===s)return a2
return A.ke(a1,r,!0)
case 8:q=a2.y
p=A.ci(a1,q,a3,a4)
if(p===q)return a2
return A.dx(a1,a2.x,p)
case 9:o=a2.x
n=A.bP(a1,o,a3,a4)
m=a2.y
l=A.ci(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.j3(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.ci(a1,j,a3,a4)
if(i===j)return a2
return A.kg(a1,k,i)
case 11:h=a2.x
g=A.bP(a1,h,a3,a4)
f=a2.y
e=A.nt(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.kd(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.ci(a1,d,a3,a4)
o=a2.x
n=A.bP(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.j4(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.dL("Attempted to substitute unexpected RTI kind "+a0))}},
ci(a,b,c,d){var s,r,q,p,o=b.length,n=A.h1(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bP(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
nu(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.h1(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bP(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
nt(a,b,c,d){var s,r=b.a,q=A.ci(a,r,c,d),p=b.b,o=A.ci(a,p,c,d),n=b.c,m=A.nu(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.eA()
s.a=q
s.b=o
s.c=m
return s},
c(a,b){a[v.arrayRti]=b
return a},
kL(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.nO(s)
return a.$S()}return null},
nV(a,b){var s
if(A.k2(b))if(a instanceof A.aN){s=A.kL(a)
if(s!=null)return s}return A.ae(a)},
ae(a){if(a instanceof A.t)return A.h(a)
if(Array.isArray(a))return A.X(a)
return A.j9(J.bR(a))},
X(a){var s=a[v.arrayRti],r=t.q
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
h(a){var s=a.$ti
return s!=null?s:A.j9(a)},
j9(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.n_(a,s)},
n_(a,b){var s=a instanceof A.aN?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.my(v.typeUniverse,s.name)
b.$ccache=r
return r},
nO(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.h_(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
nN(a){return A.bQ(A.h(a))},
jb(a){var s
if(a instanceof A.b4)return A.nI(a.$r,a.c2())
s=a instanceof A.aN?A.kL(a):null
if(s!=null)return s
if(t.dm.b(a))return J.ln(a).a
if(Array.isArray(a))return A.X(a)
return A.ae(a)},
bQ(a){var s=a.r
return s==null?a.r=new A.eH(a):s},
nI(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.dz(v.typeUniverse,A.jb(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.ki(v.typeUniverse,s,A.jb(q[r]))}return A.dz(v.typeUniverse,s,a)},
av(a){return A.bQ(A.h_(v.typeUniverse,a,!1))},
mZ(a){var s=this
s.b=A.nr(s)
return s.b(a)},
nr(a){var s,r,q,p,o
if(a===t.K)return A.n9
if(A.bS(a))return A.nd
s=a.w
if(s===6)return A.mV
if(s===1)return A.kz
if(s===7)return A.n4
r=A.nq(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bS)){a.f="$i"+q
if(q==="o")return A.n7
if(a===t.m)return A.n6
return A.nc}}else if(s===10){p=A.nG(a.x,a.y)
o=p==null?A.kz:p
return o==null?A.dB(o):o}return A.mT},
nq(a){if(a.w===8){if(a===t.S)return A.dC
if(a===t.i||a===t.o)return A.n8
if(a===t.N)return A.nb
if(a===t.y)return A.hM}return null},
mY(a){var s=this,r=A.mS
if(A.bS(s))r=A.mD
else if(s===t.K)r=A.dB
else if(A.cn(s)){r=A.mU
if(s===t.I)r=A.mB
else if(s===t.dk)r=A.eJ
else if(s===t.fQ)r=A.kn
else if(s===t.n)r=A.kp
else if(s===t.cD)r=A.ko
else if(s===t.bX)r=A.mC}else if(s===t.S)r=A.j
else if(s===t.N)r=A.b6
else if(s===t.y)r=A.km
else if(s===t.o)r=A.bN
else if(s===t.i)r=A.cf
else if(s===t.m)r=A.cg
s.a=r
return s.a(a)},
mT(a){var s=this
if(a==null)return A.cn(s)
return A.kU(v.typeUniverse,A.nV(a,s),s)},
mV(a){if(a==null)return!0
return this.x.b(a)},
nc(a){var s,r=this
if(a==null)return A.cn(r)
s=r.f
if(a instanceof A.t)return!!a[s]
return!!J.bR(a)[s]},
n7(a){var s,r=this
if(a==null)return A.cn(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.t)return!!a[s]
return!!J.bR(a)[s]},
n6(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.t)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
ky(a){if(typeof a=="object"){if(a instanceof A.t)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
mS(a){var s=this
if(a==null){if(A.cn(s))return a}else if(s.b(a))return a
throw A.N(A.kt(a,s),new Error())},
mU(a){var s=this
if(a==null||s.b(a))return a
throw A.N(A.kt(a,s),new Error())},
kt(a,b){return new A.cd("TypeError: "+A.k8(a,A.aa(b,null)))},
nD(a,b,c,d){if(A.kU(v.typeUniverse,a,b))return a
throw A.N(A.mq("The type argument '"+A.aa(a,null)+"' is not a subtype of the type variable bound '"+A.aa(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
k8(a,b){return A.eU(a)+": type '"+A.aa(A.jb(a),null)+"' is not a subtype of type '"+b+"'"},
mq(a){return new A.cd("TypeError: "+a)},
an(a,b){return new A.cd("TypeError: "+A.k8(a,b))},
n4(a){var s=this
return s.x.b(a)||A.iZ(v.typeUniverse,s).b(a)},
n9(a){return a!=null},
dB(a){if(a!=null)return a
throw A.N(A.an(a,"Object"),new Error())},
nd(a){return!0},
mD(a){return a},
kz(a){return!1},
hM(a){return!0===a||!1===a},
km(a){if(!0===a)return!0
if(!1===a)return!1
throw A.N(A.an(a,"bool"),new Error())},
kn(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.N(A.an(a,"bool?"),new Error())},
cf(a){if(typeof a=="number")return a
throw A.N(A.an(a,"double"),new Error())},
ko(a){if(typeof a=="number")return a
if(a==null)return a
throw A.N(A.an(a,"double?"),new Error())},
dC(a){return typeof a=="number"&&Math.floor(a)===a},
j(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.N(A.an(a,"int"),new Error())},
mB(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.N(A.an(a,"int?"),new Error())},
n8(a){return typeof a=="number"},
bN(a){if(typeof a=="number")return a
throw A.N(A.an(a,"num"),new Error())},
kp(a){if(typeof a=="number")return a
if(a==null)return a
throw A.N(A.an(a,"num?"),new Error())},
nb(a){return typeof a=="string"},
b6(a){if(typeof a=="string")return a
throw A.N(A.an(a,"String"),new Error())},
eJ(a){if(typeof a=="string")return a
if(a==null)return a
throw A.N(A.an(a,"String?"),new Error())},
cg(a){if(A.ky(a))return a
throw A.N(A.an(a,"JSObject"),new Error())},
mC(a){if(a==null)return a
if(A.ky(a))return a
throw A.N(A.an(a,"JSObject?"),new Error())},
kG(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aa(a[q],b)
return s},
nk(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.kG(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aa(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
kv(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.c([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.d.J(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aa(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aa(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aa(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aa(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aa(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aa(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aa(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aa(a.x,b)+">"
if(l===8){p=A.nv(a.x)
o=a.y
return o.length>0?p+("<"+A.kG(o,b)+">"):p}if(l===10)return A.nk(a,b)
if(l===11)return A.kv(a,b,null)
if(l===12)return A.kv(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
nv(a){var s=A.l_(a)
if(s!=null)return s
return"minified:"+a},
mz(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
my(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.h_(a,b,!1)
else if(typeof m=="number"){s=m
r=A.dy(a,5,"#")
q=A.h1(s)
for(p=0;p<s;++p)q[p]=r
o=A.dx(a,b,q)
n[b]=o
return o}else return m},
mx(a,b){return A.kj(a.tR,b)},
mw(a,b){return A.kj(a.eT,b)},
h_(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.kh(a,null,b,!1)
r.set(b,s)
return s},
dz(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.kh(a,b,c,!0)
q.set(c,r)
return r},
ki(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.j3(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
kh(a,b,c,d){return A.mn(A.mh(a,b,c,d))},
b5(a,b){b.a=A.mY
b.b=A.mZ
return b},
dy(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ar(null,null)
s.w=b
s.as=c
r=A.b5(a,s)
a.eC.set(c,r)
return r},
kf(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.mu(a,b,r,c)
a.eC.set(r,s)
return s},
mu(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bS(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.cn(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.ar(null,null)
q.w=6
q.x=b
q.as=c
return A.b5(a,q)},
ke(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.ms(a,b,r,c)
a.eC.set(r,s)
return s},
ms(a,b,c,d){var s,r
if(d){s=b.w
if(A.bS(b)||b===t.K)return b
else if(s===1)return A.dx(a,"bi",[b])
else if(b===t.P||b===t.T)return t.eH}r=new A.ar(null,null)
r.w=7
r.x=b
r.as=c
return A.b5(a,r)},
mv(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ar(null,null)
s.w=13
s.x=b
s.as=q
r=A.b5(a,s)
a.eC.set(q,r)
return r},
dw(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
mr(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
dx(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.dw(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ar(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.b5(a,r)
a.eC.set(p,q)
return q},
j3(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.dw(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ar(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.b5(a,o)
a.eC.set(q,n)
return n},
kg(a,b,c){var s,r,q="+"+(b+"("+A.dw(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ar(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.b5(a,s)
a.eC.set(q,r)
return r},
kd(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.dw(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.dw(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.mr(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ar(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.b5(a,p)
a.eC.set(r,o)
return o},
j4(a,b,c,d){var s,r=b.as+("<"+A.dw(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.mt(a,b,c,r,d)
a.eC.set(r,s)
return s},
mt(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.h1(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bP(a,b,r,0)
m=A.ci(a,c,r,0)
return A.j4(a,n,m,c!==m)}}l=new A.ar(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.b5(a,l)},
mh(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
mn(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.mj(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.kb(a,r,l,k,!1)
else if(q===46)r=A.kb(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bM(a.u,a.e,k.pop()))
break
case 94:k.push(A.mv(a.u,k.pop()))
break
case 35:k.push(A.dy(a.u,5,"#"))
break
case 64:k.push(A.dy(a.u,2,"@"))
break
case 126:k.push(A.dy(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.ml(a,k)
break
case 38:A.mk(a,k)
break
case 63:p=a.u
k.push(A.kf(p,A.bM(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.ke(p,A.bM(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.mi(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.kc(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.mo(a.u,a.e,o)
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
return A.bM(a.u,a.e,m)},
mj(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
kb(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.mz(s,o.x)[p]
if(n==null)A.y('No "'+p+'" in "'+A.m4(o)+'"')
d.push(A.dz(s,o,n))}else d.push(p)
return m},
ml(a,b){var s,r=a.u,q=A.ka(a,b),p=b.pop()
if(typeof p=="string")b.push(A.dx(r,p,q))
else{s=A.bM(r,a.e,p)
switch(s.w){case 11:b.push(A.j4(r,s,q,a.n))
break
default:b.push(A.j3(r,s,q))
break}}},
mi(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.ka(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bM(p,a.e,o)
q=new A.eA()
q.a=s
q.b=n
q.c=m
b.push(A.kd(p,r,q))
return
case-4:b.push(A.kg(p,b.pop(),s))
return
default:throw A.f(A.dL("Unexpected state under `()`: "+A.z(o)))}},
mk(a,b){var s=b.pop()
if(0===s){b.push(A.dy(a.u,1,"0&"))
return}if(1===s){b.push(A.dy(a.u,4,"1&"))
return}throw A.f(A.dL("Unexpected extended operation "+A.z(s)))},
ka(a,b){var s=b.splice(a.p)
A.kc(a.u,a.e,s)
a.p=b.pop()
return s},
bM(a,b,c){if(typeof c=="string")return A.dx(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.mm(a,b,c)}else return c},
kc(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bM(a,b,c[s])},
mo(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bM(a,b,c[s])},
mm(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.dL("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.dL("Bad index "+c+" for "+b.q(0)))},
kU(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.R(a,b,null,c,null)
r.set(c,s)}return s},
R(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bS(d))return!0
s=b.w
if(s===4)return!0
if(A.bS(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.R(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.R(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.R(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.R(a,b.x,c,d,e))return!1
return A.R(a,A.iZ(a,b),c,d,e)}if(s===6)return A.R(a,p,c,d,e)&&A.R(a,b.x,c,d,e)
if(q===7){if(A.R(a,b,c,d.x,e))return!0
return A.R(a,b,c,A.iZ(a,d),e)}if(q===6)return A.R(a,b,c,p,e)||A.R(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.c)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.R(a,j,c,i,e)||!A.R(a,i,e,j,c))return!1}return A.kx(a,b.x,c,d.x,e)}if(q===11){if(b===t.c)return!0
if(p)return!1
return A.kx(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.n5(a,b,c,d,e)}if(o&&q===10)return A.na(a,b,c,d,e)
return!1},
kx(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.R(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.R(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.R(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.R(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.R(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
n5(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.dz(a,b,r[o])
return A.kl(a,p,null,c,d.y,e)}return A.kl(a,b.y,null,c,d.y,e)},
kl(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.R(a,b[s],d,e[s],f))return!1
return!0},
na(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.R(a,r[s],c,q[s],e))return!1
return!0},
cn(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.bS(a))if(s!==6)r=s===7&&A.cn(a.x)
return r},
bS(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
kj(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
h1(a){return a>0?new Array(a):v.typeUniverse.sEA},
ar:function ar(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
eA:function eA(){this.c=this.b=this.a=null},
eH:function eH(a){this.a=a},
ez:function ez(){},
cd:function cd(a){this.a=a},
ma(){var s,r,q
if(self.scheduleImmediate!=null)return A.nA()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.ck(new A.fC(s),1)).observe(r,{childList:true})
return new A.fB(s,r,q)}else if(self.setImmediate!=null)return A.nB()
return A.nC()},
mb(a){self.scheduleImmediate(A.ck(new A.fD(t.M.a(a)),0))},
mc(a){self.setImmediate(A.ck(new A.fE(t.M.a(a)),0))},
md(a){t.M.a(a)
A.mp(0,a)},
mp(a,b){var s=new A.fW()
s.cP(a,b)
return s},
nh(a){return new A.ev(new A.U($.M,a.h("U<0>")),a.h("ev<0>"))},
mH(a,b){a.$2(0,null)
b.b=!0
return b.a},
mE(a,b){A.mI(a,b)},
mG(a,b){b.bA(a)},
mF(a,b){b.bB(A.bb(a),A.cm(a))},
mI(a,b){var s,r,q=new A.hm(b),p=new A.hn(b)
if(a instanceof A.U)a.cf(q,p,t.z)
else{s=t.z
if(a instanceof A.U)a.cz(q,p,s)
else{r=new A.U($.M,t._)
r.a=8
r.c=a
r.cf(q,p,s)}}},
ny(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.M
return r.c8(r,t.as.a(new A.hY(s)),t.H,t.S,t.z)},
eR(a){var s
if(t.C.b(a)){s=a.gaK()
if(s!=null)return s}return B.K},
n0(a,b){var s=$.M
if(s===B.A)return null
s.d5(s,a,b)
return null},
n1(a,b){if($.M!==B.A)A.n0(a,b)
if(b==null)if(t.C.b(a)){b=a.gaK()
if(b==null){A.k1(a,B.K)
b=B.K}}else b=B.K
else if(t.C.b(a))A.k1(a,b)
return new A.al(a,b)},
j_(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.m5()
b.bi(new A.al(new A.ap(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.c7(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.b1()
b.b_(n.a)
A.ca(b,p)
return}b.a^=2
o=b.b
o.aQ(o,new A.fL(n,b))},
ca(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.v,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.c3(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.ca(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.M
if(h!==i)$.M=i
else h=null
d=d.c
if((d&15)===8)new A.fP(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fO(q,j).$0()}else if((d&2)!==0)new A.fN(e,q).$0()
if(h!=null)$.M=h
d=q.c
if(d instanceof A.U){p=q.a.$ti
p=p.h("bi<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.b2(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.j_(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.b2(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
nl(a,b){var s=t.U
if(s.b(a))return b.c8(b,s.a(a),t.z,t.K,t.l)
s=t.w
if(s.b(a))return b.c9(b,s.a(a),t.z,t.K)
throw A.f(A.dJ(a,"onError",u.c))},
ni(){var s,r
for(s=$.ch;s!=null;s=$.ch){$.dE=null
r=s.b
$.ch=r
if(r==null)$.dD=null
s.a.$0()}},
ns(){$.ja=!0
try{A.ni()}finally{$.dE=null
$.ja=!1
if($.ch!=null)$.jm().$1(A.kK())}},
kH(a){var s=new A.ew(a),r=$.dD
if(r==null){$.ch=$.dD=s
if(!$.ja)$.jm().$1(A.kK())}else $.dD=r.b=s},
np(a){var s,r,q,p=$.ch
if(p==null){A.kH(a)
$.dE=$.dD
return}s=new A.ew(a)
r=$.dE
if(r==null){s.b=p
$.ch=$.dE=s}else{q=r.b
s.b=q
$.dE=r.b=s
if(q==null)$.dD=s}},
oa(a,b){A.hZ(a,"stream",t.K)
return new A.eD(b.h("eD<0>"))},
nn(a,b){A.np(new A.hS(a,b))},
no(a,b){if(B.A!==a)b=a.dz(b,t.H)
A.kH(b)},
fC:function fC(a){this.a=a},
fB:function fB(a,b,c){this.a=a
this.b=b
this.c=c},
fD:function fD(a){this.a=a},
fE:function fE(a){this.a=a},
fW:function fW(){},
fX:function fX(a,b){this.a=a
this.b=b},
ev:function ev(a,b){this.a=a
this.b=!1
this.$ti=b},
hm:function hm(a){this.a=a},
hn:function hn(a){this.a=a},
hY:function hY(a){this.a=a},
al:function al(a,b){this.a=a
this.b=b},
ex:function ex(){},
di:function di(a,b){this.a=a
this.$ti=b},
bJ:function bJ(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
U:function U(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
fI:function fI(a,b){this.a=a
this.b=b},
fM:function fM(a,b){this.a=a
this.b=b},
fL:function fL(a,b){this.a=a
this.b=b},
fK:function fK(a,b){this.a=a
this.b=b},
fJ:function fJ(a,b){this.a=a
this.b=b},
fP:function fP(a,b,c){this.a=a
this.b=b
this.c=c},
fQ:function fQ(a,b){this.a=a
this.b=b},
fR:function fR(a){this.a=a},
fO:function fO(a,b){this.a=a
this.b=b},
fN:function fN(a,b){this.a=a
this.b=b},
ew:function ew(a){this.a=a
this.b=null},
eD:function eD(a){this.$ti=a},
fz:function fz(){},
fA:function fA(a,b,c){this.a=a
this.b=b
this.c=c},
hS:function hS(a,b){this.a=a
this.b=b},
k9(a,b){var s=a[b]
return s===a?null:s},
j1(a,b,c){if(c==null)a[b]=a
else a[b]=c},
j0(){var s=Object.create(null)
A.j1(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
bo(a,b,c){return b.h("@<0>").N(c).h("iR<1,2>").a(A.kR(a,new A.aD(b.h("@<0>").N(c).h("aD<1,2>"))))},
V(a,b){return new A.aD(a.h("@<0>").N(b).h("aD<1,2>"))},
jH(a){return new A.ay(a.h("ay<0>"))},
fb(a){return new A.ay(a.h("ay<0>"))},
j2(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
mg(a,b,c){var s=new A.bL(a,b,c.h("bL<0>"))
s.c=a.e
return s},
iS(a,b){var s,r,q=A.jH(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.af)(a),++r)q.J(0,b.a(a[r]))
return q},
lK(a,b){var s=A.jH(b)
s.aB(0,a)
return s},
iT(a){var s,r
if(A.jg(a))return"{...}"
s=new A.en("")
try{r={}
B.d.J($.ak,a)
s.a+="{"
r.a=!0
a.aG(0,new A.fc(r,s))
s.a+="}"}finally{if(0>=$.ak.length)return A.a($.ak,-1)
$.ak.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
dm:function dm(){},
cb:function cb(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
dn:function dn(a,b){this.a=a
this.$ti=b},
dp:function dp(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ay:function ay(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eB:function eB(a){this.a=a
this.c=this.b=null},
bL:function bL(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
v:function v(){},
aW:function aW(){},
fc:function fc(a,b){this.a=a
this.b=b},
aG:function aG(){},
du:function du(){},
fZ:function fZ(){},
fY:function fY(){},
cu:function cu(){},
dQ:function dQ(){},
dS:function dS(){},
e9:function e9(){},
f8:function f8(){},
f7:function f7(a){this.a=a},
fw:function fw(){},
h0:function h0(a){this.b=0
this.c=a},
lA(a,b){a=A.N(a,new Error())
if(a==null)a=A.dB(a)
a.stack=b.q(0)
throw a},
ea(a,b,c,d){var s,r=c?J.iO(a,d):J.jD(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
lL(a,b,c){var s,r,q=A.c([],c.h("w<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.af)(a),++r)B.d.J(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
l(a,b){var s,r
if(Array.isArray(a))return A.c(a.slice(0),b.h("w<0>"))
s=A.c([],b.h("w<0>"))
for(r=J.S(a);r.l();)B.d.J(s,r.gt())
return s},
k5(a,b,c){var s,r
A.a_(b,"start")
s=c-b
if(s<0)throw A.f(A.a9(c,b,null,"end",null))
if(s===0)return""
if(t.bm.b(a))return A.m7(a,b,c)
r=t.S
a=A.c8(a,0,A.hZ(c,"count",r),A.ae(a).h("v.E"))
r=A.l(b>0?J.bT(a,b):a,r)
return A.m0(r)},
m7(a,b,c){var s=a.length
if(b>=s)return""
return A.m2(a,b,c==null||c>s?s:c)},
b_(a){return new A.cU(a,A.jE(a,!1,!0,!1,!1,""))},
k4(a,b,c){var s=J.S(b)
if(!s.l())return a
if(c.length===0){do a+=A.z(s.gt())
while(s.l())}else{a+=A.z(s.gt())
while(s.l())a=a+c+A.z(s.gt())}return a},
m5(){return A.cm(new Error())},
lz(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
jx(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
dR(a){if(a>=10)return""+a
return"0"+a},
eU(a){if(typeof a=="number"||A.hM(a)||a==null)return J.cp(a)
if(typeof a=="string")return JSON.stringify(a)
return A.k_(a)},
lB(a,b){A.hZ(a,"error",t.K)
A.hZ(b,"stackTrace",t.l)
A.lA(a,b)},
dL(a){return new A.dK(a)},
az(a,b){return new A.ap(!1,null,b,a)},
dJ(a,b,c){return new A.ap(!0,a,b,c)},
cq(a,b,c){return a},
iY(a,b){return new A.db(null,null,!0,a,b,"Value not in range")},
a9(a,b,c,d,e){return new A.db(b,c,!0,a,d,"Invalid value")},
bE(a,b,c){if(0>a||a>c)throw A.f(A.a9(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.a9(b,a,c,"end",null))
return b}return c},
a_(a,b){if(a<0)throw A.f(A.a9(a,0,null,b,null))
return a},
e2(a,b,c,d,e){return new A.e1(b,!0,a,e,"Index out of range")},
aL(a){return new A.dg(a)},
k7(a){return new A.eq(a)},
ad(a){return new A.bH(a)},
a5(a){return new A.dO(a)},
jz(a,b,c){return new A.eX(a,b,c)},
e4(a,b){if(a<=0)return new A.aB(b.h("aB<0>"))
if(!b.h("0(d)").b(A.kM()))throw A.f(A.az("Generator must be supplied or element type must allow integers","generator"))
return new A.dl(a,A.kM(),b.h("dl<0>"))},
lF(a,b,c){var s,r
if(A.jg(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.c([],t.s)
B.d.J($.ak,a)
try{A.ne(a,s)}finally{if(0>=$.ak.length)return A.a($.ak,-1)
$.ak.pop()}r=A.k4(b,t.V.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
iN(a,b,c){var s,r
if(A.jg(a))return b+"..."+c
s=new A.en(b)
B.d.J($.ak,a)
try{r=s
r.a=A.k4(r.a,a,", ")}finally{if(0>=$.ak.length)return A.a($.ak,-1)
$.ak.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
mf(a){return A.j(a)},
ne(a,b){var s,r,q,p,o,n,m,l=a.gn(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.l())return
s=A.z(l.gt())
B.d.J(b,s)
k+=s.length+2;++j}if(!l.l()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gt();++j
if(!l.l()){if(j<=4){B.d.J(b,A.z(p))
return}r=A.z(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gt();++j
for(;l.l();p=o,o=n){n=l.gt();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.d.J(b,"...")
return}}q=A.z(p)
r=A.z(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.d.J(b,m)
B.d.J(b,q)
B.d.J(b,r)},
jJ(a,b,c,d){var s
if(B.z===c){s=B.a.gB(a)
b=J.aw(b)
return A.fq(A.aI(A.aI($.eP(),s),b))}if(B.z===d){s=B.a.gB(a)
b=J.aw(b)
c=J.aw(c)
return A.fq(A.aI(A.aI(A.aI($.eP(),s),b),c))}s=B.a.gB(a)
b=J.aw(b)
c=J.aw(c)
d=J.aw(d)
d=A.fq(A.aI(A.aI(A.aI(A.aI($.eP(),s),b),c),d))
return d},
n(a){var s,r,q=$.eP()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.af)(a),++r)q=A.aI(q,J.aw(a[r]))
return A.fq(q)},
mN(a,b){return 65536+((a&1023)<<10)+(b&1023)},
bf:function bf(a,b,c){this.a=a
this.b=b
this.c=c},
fG:function fG(){},
H:function H(){},
dK:function dK(a){this.a=a},
aJ:function aJ(){},
ap:function ap(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
db:function db(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
e1:function e1(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
dg:function dg(a){this.a=a},
eq:function eq(a){this.a=a},
bH:function bH(a){this.a=a},
dO:function dO(a){this.a=a},
ee:function ee(){},
df:function df(){},
fH:function fH(a){this.a=a},
eX:function eX(a,b,c){this.a=a
this.b=b
this.c=c},
b:function b(){},
dl:function dl(a,b,c){this.a=a
this.b=b
this.$ti=c},
aX:function aX(a,b,c){this.a=a
this.b=b
this.$ti=c},
O:function O(){},
t:function t(){},
eG:function eG(){},
bG:function bG(a){this.a=a},
ek:function ek(a){var _=this
_.a=a
_.c=_.b=0
_.d=-1},
en:function en(a){this.a=a},
fd:function fd(a){this.a=a},
mJ(a,b,c){t.Z.a(a)
if(A.j(c)>=1)return a.$1(b)
return a.$0()},
mK(a,b,c,d,e){t.Z.a(a)
A.j(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
kC(a){return a==null||A.hM(a)||typeof a=="number"||typeof a=="string"||t.gj.b(a)||t.p.b(a)||t.go.b(a)||t.dQ.b(a)||t.h7.b(a)||t.an.b(a)||t.bv.b(a)||t.B.b(a)||t.gN.b(a)||t.J.b(a)||t.h.b(a)},
jh(a){if(A.kC(a))return a
return new A.iu(new A.cb(t.A)).$1(a)},
kX(a,b){var s=new A.U($.M,b.h("U<0>")),r=new A.di(s,b.h("di<0>"))
a.then(A.ck(new A.iA(r,b),1),A.ck(new A.iB(r),1))
return s},
kB(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
kN(a){if(A.kB(a))return a
return new A.i0(new A.cb(t.A)).$1(a)},
iu:function iu(a){this.a=a},
iA:function iA(a,b){this.a=a
this.b=b},
iB:function iB(a){this.a=a},
i0:function i0(a){this.a=a},
B:function B(a){this.a=-1
this.b=a},
ax:function ax(a,b){this.a=a
this.b=b},
cv:function cv(a){this.a=a},
cw:function cw(a){this.a=a},
cx:function cx(a){this.a=a},
cy:function cy(a){this.a=a},
cz:function cz(a){this.a=a},
cA:function cA(a){this.a=a},
cB:function cB(a,b){this.a=a
this.b=b},
cC:function cC(a){this.a=a},
cD:function cD(a,b){this.a=a
this.b=b},
cE:function cE(a){this.a=a},
cF:function cF(a,b){this.a=a
this.b=b},
cG:function cG(a){this.a=a},
cH:function cH(a){this.a=a},
dP:function dP(a){this.a=a},
cl(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.aS.i(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*85
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42+B.a.u(A.j(a),1)
case 7:return a*10922+B.a.u(A.j(a),1)
case 8:return a*715827882+B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.u(A.j(a),2)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8+B.a.u(A.j(a),1)
case 7:return a*2184+B.a.u(A.j(a),1)
case 8:return a*143165576+B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/15}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.u(A.j(a),6)
case 2:return B.a.u(A.j(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.a.u(A.j(a),1)
case 7:return a*128+B.a.u(A.j(a),1)
case 8:return a*8421504+B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.u(A.j(a),14)
case 2:return B.a.u(A.j(a),12)
case 3:return B.a.u(A.j(a),8)
case 4:return a
case 5:return a*65537
case 6:return B.a.u(A.j(a),9)
case 7:return B.a.u(A.j(a),1)
case 8:return a*32768+B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.u(A.j(a),30)
case 2:return B.a.u(A.j(a),28)
case 3:return B.a.u(A.j(a),24)
case 4:return B.a.u(A.j(a),16)
case 5:return a
case 6:return B.a.u(A.j(a),25)
case 7:return B.a.u(A.j(a),17)
case 8:return B.a.u(A.j(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.u(A.j(a),5)
case 2:return a<=0?0:B.a.u(A.j(a),3)
case 3:return a<=0?0:a*2+B.a.u(A.j(a),6)
case 4:return a<=0?0:a*516+B.a.u(A.j(a),5)
case 5:return a<=0?0:a*33818640+B.a.u(A.j(a),3)
case 6:return a
case 7:return a<0?a*256:a*258+B.a.u(A.j(a),6)
case 8:return a<0?a*16777216:a*16909320+B.a.u(A.j(a),4)
case 9:case 10:case 11:return a<0?a/128:a/127}break
case 7:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.u(A.j(a),13)
case 2:return a<=0?0:B.a.u(A.j(a),11)
case 3:return a<=0?0:B.a.u(A.j(a),7)
case 4:return a<=0?0:a*2+B.a.u(A.j(a),14)
case 5:return a<=0?0:a*131076+B.a.u(A.j(a),13)
case 6:return B.a.u(A.j(a),8)
case 7:return a
case 8:return a<0?a*65536:a*65538+B.a.u(A.j(a),14)
case 9:case 10:case 11:return a<0?a/32768:a/32767}break
case 8:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.u(A.j(a),29)
case 2:return a<=0?0:B.a.u(A.j(a),27)
case 3:return a<=0?0:B.a.u(A.j(a),23)
case 4:return a<=0?0:B.a.u(A.j(a),15)
case 5:return a<=0?0:a*2+B.a.u(A.j(a),30)
case 6:return B.a.u(A.j(a),24)
case 7:return B.a.u(A.j(a),16)
case 8:return a
case 9:case 10:case 11:return a<0?a/2147483648:a/2147483647}break
case 9:case 10:case 11:switch(c.a){case 0:return a<=0?0:1
case 1:return B.b.p(B.b.M(a,0,1)*3)
case 2:return B.b.p(B.b.M(a,0,1)*15)
case 3:return B.b.p(B.b.M(a,0,1)*255)
case 4:return B.b.p(B.b.M(a,0,1)*65535)
case 5:return B.b.p(B.b.M(a,0,1)*4294967295)
case 6:return B.b.p(a<0?B.b.M(a,-1,1)*128:B.b.M(a,-1,1)*127)
case 7:return B.b.p(a<0?B.b.M(a,-1,1)*32768:B.b.M(a,-1,1)*32767)
case 8:return B.b.p(a<0?B.b.M(a,-1,1)*2147483648:B.b.M(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
a2:function a2(a,b){this.a=a
this.b=b},
dT:function dT(a){this.b=null
this.a=a},
e(a,b,c){return new A.dU(a,b)},
dU:function dU(a,b){this.a=a
this.b=b},
aQ:function aQ(a){this.a=a},
bj:function bj(a,b){this.a=a
this.b=b},
jA(a){var s=new Uint32Array(1)
s[0]=a
return new A.aR(s)},
aS:function aS(a,b){this.a=a
this.b=b},
c_:function c_(){},
aR:function aR(a){this.a=a},
eT:function eT(){},
lI(a,b){return a>0?a:a+B.a.a6(1,b)-1},
f5:function f5(a,b){this.a=a
this.b=b},
f6:function f6(a,b,c,d,e,f,g){var _=this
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
fS:function fS(a,b){this.a=a
this.b=b},
eY:function eY(a,b){this.a=a
this.b=b},
cM:function cM(){var _=this
_.e=_.c=_.a=null
_.x=$},
a3:function a3(){},
dV:function dV(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dW:function dW(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dX:function dX(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dY:function dY(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dZ:function dZ(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
e_:function e_(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
cN:function cN(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
cO:function cO(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
cP:function cP(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
e0:function e0(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
cQ:function cQ(a,b,c,d,e){var _=this
_.d=$
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e},
cR:function cR(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
jM(a){return new A.bs(-1,0,-a.c,a)},
bs:function bs(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jN(a){return new A.bt(-1,0,-a.c,a)},
bt:function bt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jO(a){return new A.bu(-1,0,-a.c,a)},
bu:function bu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jP(a){return new A.bv(-1,0,-a.c,a)},
bv:function bv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jQ(a){return new A.bw(-1,0,-a.c,a)},
bw:function bw(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jR(a){return new A.bx(-1,0,-a.c,a)},
bx:function bx(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jS(a){return new A.by(-1,0,0,-1,0,a)},
by:function by(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
jT(a){return new A.bz(-1,0,-a.c,a)},
bz:function bz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jU(a){return new A.bA(-1,0,0,-2,0,a)},
bA:function bA(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
jV(a){return new A.bB(-1,0,-a.c,a)},
bB:function bB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jW(a){return new A.bC(-1,0,0,-(a.c<<2>>>0),a)},
bC:function bC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jX(a){return new A.bD(-1,0,-a.c,a)},
bD:function bD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
c6:function c6(){},
jB(a){return new A.eZ(a)},
eZ:function eZ(a){this.a=a},
jK(a){return new A.fg(a,new Uint8Array(8192))},
fg:function fg(a,b){this.a=0
this.b=a
this.c=b},
nz(a,b,c,d){var s,r,q,p,o,n,m,l=c.length
if(l===0)throw A.f(B.ay)
q=t.S
s=new A.fV(a,b,A.V(q,t.eI))
try{for(p=t.a,o=0;o<c.length;c.length===l||(0,A.af)(c),++o){r=c[o]
n=J.K(s,r.a)
m=r.b
if(m<0||m>=n.a.k("FPDF_GetPageCount",A.c([n.b],p),q))A.y(A.a6("There is no page "+(m+1)+" in this PDF.",null))}l=d?A.nj(s,c):A.mR(s,c)
return l}finally{s.bz()}},
j5(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.dL,a2=A.V(a1,t.bS),a3=t.S,a4=A.V(a1,a3)
for(a1=J.S(a7);a1.l();){s=a1.gt()
if(s>>>0!==s||s>=a6.length)return A.a(a6,s)
r=a6[s]
q=r.a
p=r.b
o=new A.P(q,a4.dV(new A.P(q,p),new A.hs(),new A.ht()))
n=a2.i(0,o)
if(n==null){n=A.V(a3,a3)
a2.m(0,o,n)
o=n}else o=n
o.m(0,p,s)}a1=t.t
m=A.c([],a1)
for(s=new A.cW(a2,a2.$ti.h("cW<1,2>")).gn(0),o=t.a;s.l();){l={}
n=s.d
n.toString
l.a=null
q=n.a.a
k=n.b
l.a=k
j=a5.i(0,q)
n=j.a
i=j.b
h=n.k("FPDF_GetFormType",A.c([i],o),a3)!==0?A.mP(j,k.gaj()):B.aV
g=new A.hv(l,j,a8,a5,m)
f=A.fb(a3)
for(e=a6.length,d=0;d<a6.length;a6.length===e||(0,A.af)(a6),++d){c=a6[d]
if(c.a===q)f.J(0,c.b)}f=f.a
i=n.k("FPDF_GetPageCount",A.c([i],o),a3)
b=new A.hw()
a=new A.hx(g,h,b)
if(!a9||f>=i){a.$1(l.a.gaj())
continue}a0=A.c([],a1)
b.$2(l.a.gaj(),new A.hu(j,a0,g))
a.$1(a0)}return m},
ku(a,b){var s
for(s=0;s<b;++s)A.kS(a,s)},
nx(a,b){return A.bc(A.ec(a.a),new A.hX(a,b),t.L)},
kq(a){var s,r,q,p,o=a.aI()
for(s=0,r=0;r<2;++r){q=B.aR[r]
for(p=A.eM(o,q,0);p>=0;p=A.eM(o,q,p+1))++s}return s},
eK(a,b,c){var s="FPDF_GetPageCount",r=c.a,q=c.b,p=t.a,o=t.S,n=r.k(s,A.c([q],p),o)
if(A.fk(r,b,new A.hL(r,c,a,b,n),o)===0||r.k(s,A.c([q],p),o)!==n+J.ac(b))throw A.f(B.aw)},
mP(a,b){var s,r,q,p=A.fb(t.S)
for(s=b.gn(b),r=t.P;s.l();){q=s.gt()
a.a3(q,new A.hF(a,p,q),r)}return p},
j7(a,b,c,d){return a.a3(b,new A.hI(a,c,d),t.H)},
kw(a,b){return a.a3(b,new A.hJ(a),t.R)},
nj(a,b){return A.bc(A.ed(a.a,B.d.gbE(a.b)),new A.hP(a,b),t.p)},
mW(a){var s=B.ap.dA(a.aI())
return A.b_("/Type/Pages(?![A-Za-z])").by(0,s).aR(0,new A.hK(s))},
kD(a,b){var s,r,q,p,o,n,m=a.a,l=A.ng(b),k=A.iS(b,A.X(b).c).dB(l),j=A.l(k,A.h(k).c)
B.d.bf(j)
for(k=j.length,s=t.t,r=t.S,q=0;q<j.length;j.length===k||(0,A.af)(j),++q){p=j[q]
o=B.d.aT(b,p)
B.d.dR(b,o)
n=p===0?0:B.d.aT(b,p-1)+1
B.d.dI(b,n,p)
if(o===n)continue
if(A.eh(m,J.co(B.J.gI(new Int32Array(A.a0(A.c([o],s))))),new A.hN(m,a,n),r)===0)throw A.f(B.az)}return A.iS(j,A.X(j).c)},
ng(a){var s,r,q,p,o,n,m,l,k=A.c([],t.t),j=a.length,i=t.S,h=A.ea(j,-1,!1,i)
for(s=0;r=a.length,s<r;++s){q=k.length
for(p=q,o=0;o<p;){n=B.a.aa(o+p,2)
if(!(n<q))return A.a(k,n)
m=k[n]
if(!(m<r))return A.a(a,m)
if(a[m]<a[s])o=n+1
else p=n}if(o>0){r=o-1
if(!(r<q))return A.a(k,r)
B.d.m(h,s,k[r])}if(o===k.length)B.d.J(k,s)
else B.d.m(k,o,s)}l=A.fb(i)
s=k.length===0?-1:B.d.gcv(k)
while(s>=0){if(!(s<a.length))return A.a(a,s)
l.J(0,a[s])
if(!(s<j))return A.a(h,s)
s=h[s]}return l},
nm(a,b,c,d){var s=a.a,r=d.b,q=t.a,p=t.S,o=d.a.k("FPDF_GetPageCount",A.c([r],q),p),n=t.t
A.j5(a,b,A.c([c],n),d,!1)
A.fk(s,A.c([o],n),new A.hR(s,d,c),p)
s.k("FPDFPage_Delete",A.c([r,c+1],q),t.n)},
mR(a,b){return A.bc(A.ec(a.a),new A.hG(a,b),t.p)},
d8:function d8(a,b,c){this.a=a
this.b=b
this.c=c},
fV:function fV(a,b,c){this.a=a
this.b=b
this.c=c},
hs:function hs(){},
ht:function ht(){},
hv:function hv(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hA:function hA(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hB:function hB(a){this.a=a},
hw:function hw(){},
hx:function hx(a,b,c){this.a=a
this.b=b
this.c=c},
hz:function hz(a){this.a=a},
hy:function hy(a){this.a=a},
hu:function hu(a,b,c){this.a=a
this.b=b
this.c=c},
hq:function hq(a){this.a=a},
hr:function hr(a){this.a=a},
hX:function hX(a,b){this.a=a
this.b=b},
hW:function hW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hL:function hL(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hF:function hF(a,b,c){this.a=a
this.b=b
this.c=c},
hI:function hI(a,b,c){this.a=a
this.b=b
this.c=c},
hH:function hH(a,b,c){this.a=a
this.b=b
this.c=c},
hJ:function hJ(a){this.a=a},
hP:function hP(a,b){this.a=a
this.b=b},
hO:function hO(a){this.a=a},
hK:function hK(a){this.a=a},
hN:function hN(a,b,c){this.a=a
this.b=b
this.c=c},
hR:function hR(a,b,c){this.a=a
this.b=b
this.c=c},
hG:function hG(a,b){this.a=a
this.b=b},
m6(a){var s,r,q,p,o,n,m
a.toString
s=t.j
s.a(a)
r=J.A(a)
q=r.gj(a)===3
p=null
o=null
if(q){n=r.i(a,0)
p=r.i(a,1)
o=r.i(a,2)}else n=null
if(!q)throw A.f(A.ad("Pattern matching error"))
n.toString
r=B.b.p(A.bN(n))
q=A.c([],t.u)
p.toString
s=J.S(s.a(p))
while(s.l()){m=s.gt()
m.toString
q.push(A.bN(m))}return new A.am(r,q,A.jL(o))},
j8(a,b,c,d){var s,r,q,p,o,n=a.a,m=n,l=t.a,k=t.S,j=m.k("FPDFPage_GetAnnotCount",A.c([b],l),k),i=0,h=t.n,g=a.b
for(;;){q=i
if(typeof q!=="number")return q.bM()
if(!(q<j))break
A:{s=m.k("FPDFPage_GetAnnot",A.c([b,A.j(i)],l),k)
if(J.F(s,0))break A
try{if(m.k("FPDFAnnot_GetSubtype",A.c([A.j(s)],l),k)!==20)break A
if((m.k("FPDFAnnot_GetFlags",A.c([A.j(s)],l),k)&34)!==0)break A
q=i
p=s
o=a.d
if(o===0){o=a.d=n.aH(g)
if(o===0)A.y(B.o)}r=new A.ce(a,b,c,q,p,n.k("FPDFAnnot_GetFormFieldType",A.c([o,p],l),k))
if(B.i.U(r.f))d.$1(r)}finally{m.k("FPDFPage_CloseAnnot",A.c([A.j(s)],l),h)}}q=i
if(typeof q!=="number")return q.V()
i=q+1}},
jc(a,b,c){return a.a3(b,new A.hT(a,c),t.H)},
o_(a,b){return A.bc(A.ed(a,b),new A.iG(a),t.aS)},
nJ(a,b,c,d){return A.bc(A.ed(a,b),new A.i8(c,d),t.p)},
mL(a,b){var s,r,q,p,o,n,m,l,k=a.a,j=a.b,i=t.a,h=t.S
if(k.k("FPDF_GetFormType",A.c([j],i),h)===0)throw A.f(B.aD)
s=A.V(t.N,t.hh)
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.af)(b),++q){p=b[q]
s.m(0,p.a,p)}r=A.fb(t.I)
for(o=new A.L(s,s.r,s.e,s.$ti.h("L<1>"));o.l();)r.J(0,A.m_(B.d.gbE(o.d.split(":")),null))
for(o=[!1,!0],n=o.length,q=0;q<n;++q){m=o[q]
for(l=0;l<k.k("FPDF_GetPageCount",A.c([j],i),h);++l){if(!r.O(0,l))continue
A.jc(a,l,new A.hp(a,l,s,m))}}if(s.a!==0)throw A.f(B.aH)},
mA(a,b,c){var s,r,q,p,o,n,m,l=a.a3(b,new A.hh(a),t.R)
for(s=J.S(c);s.l();){r=s.gt().b
q=!0
if(B.d.ao(r,new A.hi())){p=r.length
if(2>=p)return A.a(r,2)
if(!(r[2]<=0)){if(3>=p)return A.a(r,3)
q=r[3]<=0}}if(q)throw A.f(B.aC)}s=new A.hj(a,b,l)
o=A.j6(a,b)
s.$2$onTop(c,!1)
if(A.kr(a,b,l,o,c,!0).length!==0){n=A.kr(a,b,l,o,c,!1)
if(n.length!==0){a.aE()
A.kS(a,b)
s.$2$onTop(n,!1)}}q=new A.hl(a,b,c,o,l)
m=q.$0()
if(J.ac(m)===0)return
s.$2$onTop(m,!0)
if(J.ac(q.$0())!==0)throw A.f(A.a6("Something added to page "+(b+1)+" cannot be seen there. Move it, then try again.",null))},
j6(a,b){var s
a.aE()
s=A.eL(a,b,0,!0)
a.aE()
return s},
kr(a,b,c,d,e,f){var s=A.j6(a,b),r=A.c([],t.d)
a.a3(b,new A.hD(a,e,c,d,s,r,f,b),t.P)
a.aE()
return r},
kk(b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7="Pattern matching error",a8=null,a9=null,b0=null,b1=null,b2=b7.length,b3=b2===4
if(b3){if(0>=b2)return A.a(b7,0)
a8=b7[0]
if(1>=b2)return A.a(b7,1)
a9=b7[1]
if(2>=b2)return A.a(b7,2)
b0=b7[2]
if(3>=b2)return A.a(b7,3)
b1=b7[3]}if(!b3)throw A.f(A.ad(a7))
s=A.c([],t.au)
r=0
b2=t.a
b3=t.S
b=t.n
a=t.u
a0=t.i
for(;;){a1=r
a2=b4.k("FPDFPage_GetAnnotCount",A.c([b5],b2),b3)
if(typeof a1!=="number")return a1.bM()
if(!(a1<a2))break
A:{q=b4.k("FPDFPage_GetAnnot",A.c([b5,A.j(r)],b2),b3)
if(J.F(q,0))break A
try{p=b4.k("FPDFAnnot_GetSubtype",A.c([A.j(q)],b2),b3)
if(J.F(p,20)!==b8||J.F(p,2)||J.F(p,16))break A
if((b4.k("FPDFAnnot_GetFlags",A.c([A.j(q)],b2),b3)&34)!==0)break A
o=null
n=null
m=null
l=null
k=A.kE(b4,q)
a1=J.ac(k)===4
if(a1){o=J.K(k,0)
n=J.K(k,1)
m=J.K(k,2)
l=J.K(k,3)}if(!a1){a1=A.ad(a7)
throw A.f(a1)}j=null
i=null
h=null
g=null
f=b6.ct(o,l,m,n)
a1=J.ac(f)===4
if(a1){j=J.K(f,0)
i=J.K(f,1)
h=J.K(f,2)
g=J.K(f,3)}if(!a1){a1=A.ad(a7)
throw A.f(a1)}a1=a8
a2=j
a2=Math.max(A.i_(a1),A.i_(a2))
a1=a9
a3=i
e=A.c([a2,Math.max(A.i_(a1),A.i_(a3))],a)
a3=a8
a1=b0
if(typeof a3!=="number")return a3.V()
if(typeof a1!=="number")return A.ab(a1)
a2=j
a4=h
if(typeof a2!=="number")return a2.V()
if(typeof a4!=="number")return A.ab(a4)
a4=Math.min(a3+a1,a2+a4)
a2=J.K(e,0)
a1=a9
a3=b1
if(typeof a1!=="number")return a1.V()
if(typeof a3!=="number")return A.ab(a3)
a5=i
a6=g
if(typeof a5!=="number")return a5.V()
if(typeof a6!=="number")return A.ab(a6)
d=A.c([a4-a2,Math.min(a1+a3,a5+a6)-J.K(e,1)],a)
if(J.K(d,0)>0&&J.K(d,1)>0){a1=r
a2=A.l(e,a0)
c=a2
J.lf(c,d)
J.dH(s,new A.P(a1,c))}}finally{b4.k("FPDFPage_CloseAnnot",A.c([A.j(q)],b2),b)}}a1=r
if(typeof a1!=="number")return a1.V()
r=a1+1}return s},
kE(a,b){return A.br(a,16,new A.hQ(a,b),t.x)},
ks(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=J.A(a1),f=g.gj(a1)===4,e=h,d=h,c=h
if(f){s=g.i(a1,0)
e=g.i(a1,1)
d=g.i(a1,2)
c=g.i(a1,3)}else s=h
if(!f)throw A.f(A.ad("Pattern matching error"))
g=(a0.e&1)===0
r=600/(g?a0.c-a0.a:a0.d-a0.b)
q=600/(g?a0.d-a0.b:a0.c-a0.a)
p=new A.hE()
if(typeof s!=="number")return s.V()
if(typeof d!=="number")return A.ab(d)
o=p.$1((s+d)*r+1)
if(typeof e!=="number")return e.V()
if(typeof c!=="number")return A.ab(c)
n=p.$1((e+c)*q+1)
for(m=p.$1(e*q-1),g=s*r-1,f=a.length,l=b.length;m<n;++m){k=m*600
j=p.$1(g)
if(typeof j!=="number")return A.ab(j)
i=(k+j)*4
k=(k+o)*4
for(;i<k;++i){if(i>>>0!==i||i>=f)return A.a(a,i)
j=a[i]
if(i>>>0!==i||i>=l)return A.a(b,i)
if(j!==b[i])return!0}}return!1},
cL:function cL(a,b,c){this.a=a
this.b=b
this.c=c},
am:function am(a,b,c){this.a=a
this.b=b
this.c=c},
fo:function fo(a,b){this.a=a
this.b=b},
fp:function fp(a,b){this.a=a
this.b=b},
ce:function ce(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
hd:function hd(a){this.a=a},
hf:function hf(a){this.a=a},
he:function he(a,b){this.a=a
this.b=b},
hg:function hg(a){this.a=a},
h8:function h8(a){this.a=a},
ha:function ha(a){this.a=a},
h9:function h9(a,b){this.a=a
this.b=b},
hb:function hb(a){this.a=a},
hc:function hc(a){this.a=a},
h7:function h7(){},
h2:function h2(a){this.a=a},
h3:function h3(a){this.a=a},
h5:function h5(a){this.a=a},
h6:function h6(a){this.a=a},
h4:function h4(a,b){this.a=a
this.b=b},
hT:function hT(a,b){this.a=a
this.b=b},
iG:function iG(a){this.a=a},
iE:function iE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iD:function iD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iF:function iF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iC:function iC(a,b){this.a=a
this.b=b},
i8:function i8(a,b){this.a=a
this.b=b},
i7:function i7(a){this.a=a},
hp:function hp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ho:function ho(a,b){this.a=a
this.b=b},
hh:function hh(a){this.a=a},
hi:function hi(){},
hj:function hj(a,b,c){this.a=a
this.b=b
this.c=c},
hk:function hk(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hl:function hl(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
hD:function hD(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
hC:function hC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hQ:function hQ(a,b){this.a=a
this.b=b},
hE:function hE(){},
a6(a,b){return new A.G(a,b)},
iU(a){var s
a.toString
t.f.a(a)
s=a.i(0,"bytes")
s.toString
return new A.d9(t.p.a(s),A.eJ(a.i(0,"password")))},
ec(a){var s=a.k("FPDF_CreateNewDocument",A.c([],t.a),t.S)
if(s===0)throw A.f(B.av)
return new A.Q(a,s,0)},
ed(a,b){var s,r,q,p,o,n,m=b.a,l=m.length
if(l===0)throw A.f(B.aA)
s=a.b4(l)
B.h.bN(a.af(s,l),0,m)
r=b.b
q=r==null
p=t.S
o=q?a.k("FPDF_LoadMemDocument64",A.c([s,l,0],t.a),p):A.iX(a,r,new A.ff(a,s,m),p)
if(o===0){l=t.a
n=a.k("FPDF_GetLastError",A.c([],l),p)
a.k("free",A.c([s],l),t.n)
switch(n){case 4:l=q?"This PDF needs a password.":"The password is not correct."
break
case 5:l="This PDF uses a kind of protection that is not supported."
break
default:l="This file is not a PDF, or it is damaged."
break}throw A.f(A.a6(l,null))}return new A.Q(a,o,s)},
mX(a){var s,r,q,p,o,n,m
for(s=A.eM(a,"/XFA",0),r=a.length,q=!1;s>=0;s=A.eM(a,"/XFA",p)){p=s+4
if(p<r){o=new A.be(" [<")
if(!(p<r))return A.a(a,p)
o=!o.O(o,a[p])}else o=!0
if(o)continue
n=A.nf(a," obj",s)
m=n<0?-1:A.eM(a,"/Fields",n)
if(m<0||m>s)continue
o=s+3
a.$flags&2&&A.i(a)
if(!(o<r))return A.a(a,o)
a[o]=120
q=!0}return q},
eM(a,b,c){var s,r,q=new A.be(b),p=a.length,o=b.length,n=p-o
for(s=c;s<=n;++s){if(!(s>=0&&s<p))return A.a(a,s)
r=a[s]
if(0>=o)return A.a(b,0)
if(r===b.charCodeAt(0)&&A.kA(a,q,s))return s}return-1},
nf(a,b,c){var s,r,q,p,o=new A.be(b)
for(s=b.length,r=c-s,q=a.length;r>=0;--r){if(!(r<q))return A.a(a,r)
p=a[r]
if(0>=s)return A.a(b,0)
if(p===b.charCodeAt(0)&&A.kA(a,o,r))return r}return-1},
kA(a,b,c){var s,r,q,p,o
for(s=b.a,r=s.length,q=a.length,p=0;p<r;++p){o=c+p
if(!(o>=0&&o<q))return A.a(a,o)
if(a[o]!==s.charCodeAt(p))return!1}return!0},
bc(a,b,c){var s
try{s=b.$1(a)
return s}finally{a.bz()}},
iH(a,b){return A.br(a,16,new A.iI(a,b),t.R)},
nU(a,b){return A.bc(A.ed(a,b),new A.ir(a),t.eE)},
G:function G(a,b){this.a=a
this.b=b},
d9:function d9(a,b){this.a=a
this.b=b},
Q:function Q(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=0},
ff:function ff(a,b,c){this.a=a
this.b=b
this.c=c},
iI:function iI(a,b){this.a=a
this.b=b},
ir:function ir(a){this.a=a},
is:function is(a,b){this.a=a
this.b=b},
jL(a){var s,r,q
a.toString
t.f.a(a)
s=a.i(0,"pixels")
s.toString
t.p.a(s)
r=a.i(0,"width")
r.toString
r=B.b.p(A.bN(r))
q=a.i(0,"height")
q.toString
return new A.fl(s,r,B.b.p(A.bN(q)))},
nS(a,b,c,d){return A.kI(a,c,d,new A.iq(a,b))},
nT(a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a6.a,a3=t.a,a4=t.S,a5=a2.k("FPDFPage_CreateAnnot",A.c([a7,13],a3),a4)
if(J.F(a5,0))throw A.f(B.L)
try{s=null
r=null
q=null
p=null
o=null
n=null
m=a9
i=J.ac(m)===6
if(i){s=J.K(m,0)
r=J.K(m,1)
q=J.K(m,2)
p=J.K(m,3)
o=J.K(m,4)
n=J.K(m,5)}if(!i){a4=A.ad("Pattern matching error")
throw A.f(a4)}i=o
h=o
g=s
if(typeof h!=="number")return h.V()
if(typeof g!=="number")return A.ab(g)
f=o
e=q
if(typeof f!=="number")return f.V()
if(typeof e!=="number")return A.ab(e)
d=o
c=s
if(typeof d!=="number")return d.V()
if(typeof c!=="number")return A.ab(c)
b=q
if(typeof b!=="number")return A.ab(b)
a=t.u
a0=A.c([i,h+g,f+e,d+c+b],a)
B.d.bf(a0)
l=a0
b=n
c=n
d=r
if(typeof c!=="number")return c.V()
if(typeof d!=="number")return A.ab(d)
e=n
f=p
if(typeof e!=="number")return e.V()
if(typeof f!=="number")return A.ab(f)
g=n
h=r
if(typeof g!=="number")return g.V()
if(typeof h!=="number")return A.ab(h)
i=p
if(typeof i!=="number")return A.ab(i)
a1=A.c([b,c+d,e+f,g+h+i],a)
B.d.bf(a1)
k=a1
j=!J.F(A.iW(a2,A.c([J.jp(l),J.jr(k),J.jr(l),J.jp(k)],a),new A.io(a2,a5),a4),0)&&a2.k("FPDFAnnot_SetFlags",A.c([A.j(a5),196],a3),a4)!==0
if(!j)throw A.f(B.L)
A.kI(a6,a8,a9,new A.ip(a2,a5))}finally{a2.k("FPDFPage_CloseAnnot",A.c([A.j(a5)],a3),t.n)}},
kI(a,b,c,d){var s,r,q,p,o,n,m,l,k={},j=a.a
k.a=k.b=k.c=null
p=b.a
k.c=p
o=k.b=b.b
n=k.a=b.c
s=o*n*4
if(o<=0||n<=0||p.length!==s)throw A.f(B.a2)
m=t.a
l=t.S
r=j.k("FPDFPageObj_NewImageObj",A.c([a.b],m),l)
q=!1
try{A.br(j,s,new A.hU(k,j,s,r),t.P)
A.iW(j,c,new A.hV(j,r),l)
q=d.$1(r)
if(!q)throw A.f(B.L)}finally{if(!q)j.k("FPDFPageObj_Destroy",A.c([A.j(r)],m),t.n)}},
kV(a,b,c){var s=t.a,r=t.S,q=a.k("FPDFPage_GetAnnot",A.c([b,c],s),r)
if(J.F(q,0))return!1
try{r=a.k("FPDFAnnot_GetSubtype",A.c([A.j(q)],s),r)
return r===20}finally{a.k("FPDFPage_CloseAnnot",A.c([A.j(q)],s),t.n)}},
je(a,b){var s=t.S
return A.e4(a.k("FPDFPage_GetAnnotCount",A.c([b],t.a),s),s).aR(0,new A.ij(a,b))},
kF(a,b,c){var s,r,q
for(s=t.a,r=t.S,q=a.k("FPDFPage_GetAnnotCount",A.c([b],s),r)-1;q>=0;--q)if(A.kV(a,b,q)===c)a.k("FPDFPage_RemoveAnnot",A.c([b,q],s),r)},
kS(a,b){var s=a.a
if(!a.a3(b,new A.ie(s),t.y))return
A.bc(A.ec(s),new A.ig(s,b,a),t.P)},
kP(a,b){a.a3(b,new A.i6(a.a),t.P)},
jj(a,b){var s=a.length
return s===b.length&&A.e4(s,t.S).ao(0,new A.iJ(a,b))},
eL(a,b,c,d){return a.a3(b,new A.i4(c,a,d),t.p)},
kO(a,b){var s=a.a
return A.br(s,144e4,new A.i5(s,b),t.p)},
fl:function fl(a,b,c){this.a=a
this.b=b
this.c=c},
fm:function fm(a){this.a=a},
iq:function iq(a,b){this.a=a
this.b=b},
io:function io(a,b){this.a=a
this.b=b},
ip:function ip(a,b){this.a=a
this.b=b},
hU:function hU(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hV:function hV(a,b){this.a=a
this.b=b},
ij:function ij(a,b){this.a=a
this.b=b},
ie:function ie(a){this.a=a},
ig:function ig(a,b,c){this.a=a
this.b=b
this.c=c},
ia:function ia(a,b,c){this.a=a
this.b=b
this.c=c},
ib:function ib(a){this.a=a},
ic:function ic(a){this.a=a},
id:function id(a,b,c){this.a=a
this.b=b
this.c=c},
i9:function i9(a,b){this.a=a
this.b=b},
i6:function i6(a){this.a=a},
iJ:function iJ(a,b){this.a=a
this.b=b},
i4:function i4(a,b,c){this.a=a
this.b=b
this.c=c},
i3:function i3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
i5:function i5(a,b){this.a=a
this.b=b},
c5:function c5(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
br(a,b,c,d){var s,r=a.b4(b)
try{s=c.$1(r)
return s}finally{a.k("free",A.c([A.j(r)],t.a),t.n)}},
eh(a,b,c,d){return A.br(a,b.length,new A.fj(a,b,c,d),d)},
fk(a,b,c,d){return A.eh(a,J.co(B.J.gI(new Int32Array(A.a0(b)))),c,d)},
iW(a,b,c,d){return A.eh(a,J.co(B.y.gI(new Float32Array(A.a0(b)))),c,d)},
iX(a,b,c,d){var s=A.l(B.ar.aD(b),t.S)
s.push(0)
return A.eh(a,new Uint8Array(A.a0(s)),c,d)},
iV(a,b,c){return B.y.bK(J.lh(B.h.gI(new Uint8Array(A.a0(a.af(b,c*4))))))},
eg(a,b){var s=b.$2(0,0)
if(s<=2)return""
return A.br(a,s,new A.fi(b,s,a),t.N)},
ef:function ef(){},
fj:function fj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fi:function fi(a,b,c){this.a=a
this.b=b
this.c=c},
es:function es(a,b){this.a=a
this.b=b},
fy:function fy(a,b){this.a=a
this.b=b},
fx:function fx(a,b){this.a=a
this.b=b},
nZ(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!(c>0&&b>0&&isFinite(c)&&isFinite(b)))throw A.f(B.aE)
s=A.mQ(a)
r=B.W.aD("q "+(B.b.bb(c,2)+" 0 0 "+B.b.bb(b,2)+" 0 0")+" cm /P Do Q")
q=new A.ey($.eO())
p=A.c([],t.t)
o=new A.iz(q)
n=new A.iy(p,q,o)
o.$1("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
n.$1("<</Type/Catalog/Pages 2 0 R>>")
n.$1("<</Type/Pages/Count 1/Kids[3 0 R]>>")
n.$1("<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+B.b.bb(c,2)+" "+B.b.bb(b,2)+"]/Resources<</XObject<</P 5 0 R>>>>/Contents 4 0 R>>")
n.$2("<</Length "+r.length+">>",r)
n.$2("<</Type/XObject/Subtype/Image/Width "+a.b+"/Height "+a.c+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+s.length+">>",s)
m=q.gj(0)
o.$1("xref\n0 "+(p.length+1)+"\n0000000000 65535 f \n")
for(l=p.length,k=0;j=p.length,k<j;p.length===l||(0,A.af)(p),++k)o.$1(B.m.dQ(B.a.q(p[k]),10,"0")+" 00000 n \n")
o.$1("trailer\n<</Size "+(j+1)+"/Root 1 0 R>>\nstartxref\n"+m+"\n%%EOF\n")
return q.cw()},
mQ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a.a,c=a.b,b=a.c
if(c<=0||b<=0||d.length!==c*b*4)throw A.f(B.a2)
s=c*b*3
r=new Uint8Array(s)
for(q=d.length,p=0,o=0;p<q;p+=4){n=p+3
if(!(n<q))return A.a(d,n)
m=d[n]
for(n=255*(255-m),l=m===255,k=0;k<3;++k,o=h){j=p+k
if(!(j<q))return A.a(d,j)
i=d[j]
h=o+1
j=l?i:B.a.aa(i*m+n+127,255)
if(!(o>=0&&o<s))return A.a(r,o)
r[o]=j}}s=new A.cM()
s.cN(e,B.h.gI(r),0,e,B.k,0,0,B.aJ,b,e,0,3,e,e,B.k,e,e,c,!1)
q=new Uint8Array(64)
n=new Uint8Array(64)
l=new Float32Array(64)
j=new Float32Array(64)
g=new Int32Array(64)
f=new Int32Array(64)
q=new A.f6(q,n,l,j,g,f,new Int32Array(2048))
q.e=q.b0(B.af,B.M)
q.f=q.b0(B.ac,B.M)
q.r=q.b0(B.a6,B.a9)
q.w=q.b0(B.aa,B.ad)
q.de()
q.cG(88)
return q.dC(s,B.a4)},
iz:function iz(a){this.a=a},
iy:function iy(a,b,c){this.a=a
this.b=b
this.c=c},
iv(){var s=0,r=A.nh(t.H),q,p,o
var $async$iv=A.ny(function(a,b){if(a===1)return A.mF(b,r)
for(;;)switch(s){case 0:o=v.G
s=2
return A.mE(A.kX(A.cg(o.pdfAppStartPdfium()),t.X),$async$iv)
case 2:q=t.S
q=new A.iw(new A.es(A.cg(o.pdfAppPdfium),A.V(q,q)))
if(typeof q=="function")A.y(A.az("Attempting to rewrap a JS function.",null))
p=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.mJ,q)
p[$.iK()]=q
o.onmessage=p
o.postMessage(A.jh(A.bo(["isReady",!0],t.N,t.y)),A.c([],t.O))
return A.mG(null,r)}})
return A.mH($async$iv,r)},
iw:function iw(a){this.a=a},
m9(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bE(b,c,B.a.cM(a.byteLength,s))
return J.dI(B.h.gI(a),a.byteOffset+b*s,(c-b)*s)},
m8(a){return J.lk(a,0,null)},
l_(a){return v.mangledGlobalNames[a]},
at(a,b,c){var s,r,q,p,o,n=b.gj(b),m=b.gE(),l=a.gK(),k=l==null?null:l.gE()
if(k==null)k=a.gE()
s=a.gj(a)
if(n===1){r=a.gj(a)>2?a.gR():a.i(0,0)
b.m(0,0,A.cl(!B.ah.O(0,k)?B.b.aF(r):r,k,m))}else if(n===2){r=s>2?a.gR():a.i(0,0)
b.m(0,0,A.cl(!B.ah.O(0,k)?B.b.aF(r):r,k,m))
b.m(0,1,A.cl(s===2?a.i(0,1):a.gv(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.m(0,q,A.cl(a.i(0,q),k,m))
else if(s===2){p=A.cl(a.i(0,0),k,m)
if(n===3){b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)}else{c=A.cl(a.i(0,1),k,m)
b.m(0,0,p)
b.m(0,1,p)
b.m(0,2,p)
b.m(0,3,c)}}else{for(q=0;q<s;++q)b.m(0,q,A.cl(a.i(0,q),k,m))
o=s===1?b.i(0,0):0
for(q=s;q<n;++q)b.m(0,q,q===3?c:o)}return b},
au(a,b,c,d){var s,r=null,q=a.gK(),p=q==null?r:q.gE()
if(p==null)p=a.gE()
if(c==null)c=a.gE()
d=a.gj(a)
if(c===p&&d===a.gj(a)){q=a.S()
return q}switch(c.a){case 3:s=new A.cG(new Uint8Array(d))
return A.at(a,s,0)
case 0:return A.at(a,new A.cB(d,0),0)
case 1:return A.at(a,new A.cD(d,0),0)
case 2:q=d<3?1:2
s=new A.cF(d,new Uint8Array(q))
return A.at(a,s,0)
case 4:s=new A.cC(new Uint16Array(d))
return A.at(a,s,0)
case 5:s=new A.cE(new Uint32Array(d))
return A.at(a,s,0)
case 6:s=new A.cA(new Int8Array(d))
return A.at(a,s,0)
case 7:s=new A.cy(new Int16Array(d))
return A.at(a,s,0)
case 8:s=new A.cz(new Int32Array(d))
return A.at(a,s,0)
case 9:s=new A.cv(new Uint16Array(d))
return A.at(a,s,0)
case 10:s=new A.cw(new Float32Array(d))
return A.at(a,s,0)
case 11:s=new A.cx(new Float64Array(d))
return A.at(a,s,0)}},
J(a){return a.gj(a)<3?a.gC():0.299*a.gC()+0.587*a.gG()+0.114*a.gF()},
aO(a){var s,r,q,p=$.jn()
p.$flags&2&&A.i(p)
p[0]=a
p=$.lc()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.T==null)A.a1()
r=s>>>23&511
p=$.jy.di()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.lC(s)},
lC(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.a.cH(o+(B.a.a6(1,s-1)-1)+(B.a.ah(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
a1(){var s,r,q,p,o,n=$.T
if(n!=null)return n
s=new Uint32Array(65536)
$.T=J.li(B.N.gI(s),0,null)
n=new Uint16Array(512)
$.jy.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.lD(r)
n=$.T
n.toString
return n},
lD(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
o0(a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null,a5="file",a6="Pattern matching error"
try{s=null
switch(a8){case"inspect":s=A.nU(a7,A.iU(a9.i(0,a5)))
break
case"arrange":r=A.c([],t.aO)
n=a9.i(0,"sources")
n.toString
l=t.j
n=J.S(l.a(n))
h=t.f
g=t.p
while(n.l()){q=n.gt()
f=q
f.toString
h.a(f)
e=f.i(0,"bytes")
e.toString
J.dH(r,new A.d9(g.a(e),A.eJ(f.i(0,"password"))))}p=A.c([],t.fr)
n=a9.i(0,"pages")
n.toString
n=J.S(l.a(n))
h=t.o
while(n.l()){o=n.gt()
g=o
g.toString
d=J.ll(l.a(g),h)
g=d.a
f=J.A(g)
e=f.gj(g)===3
c=a4
b=a4
if(e){a=d.$ti.y[1]
q=a.a(f.i(g,0))
c=a.a(f.i(g,1))
b=a.a(f.i(g,2))
b=b}else q=a4
if(!e)A.y(A.ad(a6))
J.dH(p,new A.d8(J.iL(q),J.iL(c),J.iL(b)))}n=a9.i(0,"keepDocument")
n.toString
s=A.nz(a7,r,p,A.km(n))
break
case"pictureToPdf":r=A.jL(a9.i(0,"picture"))
p=a9.i(0,"width")
p.toString
A.bN(p)
n=a9.i(0,"height")
n.toString
s=A.nZ(r,A.bN(n),p)
break
case"readFields":s=A.o_(a7,A.iU(a9.i(0,a5)))
break
case"fill":r=A.iU(a9.i(0,a5))
n=A.c([],t.b1)
p=a9.i(0,"values")
p.toString
h=t.j
p=J.S(h.a(p))
while(p.l()){m=p.gt()
g=m
g.toString
h.a(g)
f=J.A(g)
e=f.gj(g)===3
a0=a4
a1=a4
if(e){a2=f.i(g,0)
a0=f.i(g,1)
a1=f.i(g,2)}else a2=a4
if(!e)A.y(A.ad(a6))
a2.toString
J.dH(n,new A.cL(A.b6(a2),A.eJ(a0),A.kn(a1)))}l=A.c([],t.d)
p=a9.i(0,"stamps")
p.toString
p=J.S(h.a(p))
while(p.l()){k=p.gt()
J.dH(l,A.m6(k))}s=A.nJ(a7,r,n,l)
break
default:r=A.dJ(a8,"method",a4)
s=A.y(r)}j=s
s=A.bo(["value",j],t.N,t.X)
return s}catch(a3){s=A.bb(a3)
if(s instanceof A.G){i=s
return A.bo(["error",i.a,"fieldId",i.b],t.N,t.X)}else throw a3}}},B={}
var w=[A,J,B]
var $={}
A.iP.prototype={}
J.e3.prototype={
L(a,b){return a===b},
gB(a){return A.da(a)},
q(a){return"Instance of '"+A.ej(a)+"'"},
gX(a){return A.bQ(A.j9(this))}}
J.e6.prototype={
q(a){return String(a)},
gB(a){return a?519018:218159},
gX(a){return A.bQ(t.y)},
$ix:1,
$iD:1}
J.cT.prototype={
L(a,b){return null==b},
q(a){return"null"},
gB(a){return 0},
$ix:1,
$iO:1}
J.cV.prototype={$iI:1}
J.aV.prototype={
gB(a){return 0},
q(a){return String(a)}}
J.ei.prototype={}
J.b1.prototype={}
J.aC.prototype={
q(a){var s=a[$.l1()]
if(s==null)s=a[$.iK()]
if(s==null)return this.cL(a)
return"JavaScript function for "+J.cp(s)},
$ibh:1}
J.c0.prototype={
gB(a){return 0},
q(a){return String(a)}}
J.c1.prototype={
gB(a){return 0},
q(a){return String(a)}}
J.w.prototype={
b7(a,b){return new A.aA(a,A.X(a).h("@<1>").N(b).h("aA<1,2>"))},
J(a,b){A.X(a).c.a(b)
a.$flags&1&&A.i(a,29)
a.push(b)},
dR(a,b){a.$flags&1&&A.i(a,"removeAt",1)
if(b<0||b>=a.length)throw A.f(A.iY(b,null))
return a.splice(b,1)[0]},
dI(a,b,c){A.X(a).c.a(c)
a.$flags&1&&A.i(a,"insert",2)
if(b<0||b>a.length)throw A.f(A.iY(b,null))
a.splice(b,0,c)},
cA(a,b){var s=A.X(a)
return new A.aj(a,s.h("D(1)").a(b),s.h("aj<1>"))},
aB(a,b){var s
A.X(a).h("b<1>").a(b)
a.$flags&1&&A.i(a,"addAll",2)
if(Array.isArray(b)){this.cR(a,b)
return}for(s=J.S(b);s.l();)a.push(s.gt())},
cR(a,b){var s,r
t.q.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.a5(a))
for(r=0;r<s;++r)a.push(b[r])},
ap(a,b,c){var s=A.X(a)
return new A.aF(a,s.N(c).h("1(2)").a(b),s.h("@<1>").N(c).h("aF<1,2>"))},
a7(a,b){return A.c8(a,b,null,A.X(a).c)},
W(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gbE(a){if(a.length>0)return a[0]
throw A.f(A.aT())},
gcv(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.aT())},
gcI(a){var s=a.length
if(s===1){if(0>=s)return A.a(a,0)
return a[0]}if(s===0)throw A.f(A.aT())
throw A.f(A.lE())},
a5(a,b,c,d,e){var s,r,q,p
A.X(a).h("b<1>").a(d)
a.$flags&2&&A.i(a,5)
A.bE(b,c,a.length)
s=c-b
if(s===0)return
A.a_(e,"skipCount")
r=A.h(d)
r=A.eS(J.bT(d.a,e),r.c,r.y[1])
r=A.l(r,A.h(r).h("b.E"))
r.$flags=1
q=r
if(s>q.length)throw A.f(A.jC())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
ao(a,b){var s,r
A.X(a).h("D(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.f(A.a5(a))}return!0},
cJ(a,b){var s,r,q,p,o,n=A.X(a)
n.h("d(1,1)?").a(b)
a.$flags&2&&A.i(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.n2()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.dX()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.ck(b,2))
if(p>0)this.dk(a,p)},
bf(a){return this.cJ(a,null)},
dk(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
aT(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.a(a,s)
if(J.F(a[s],b))return s}return-1},
O(a,b){var s
for(s=0;s<a.length;++s)if(J.F(a[s],b))return!0
return!1},
gH(a){return a.length===0},
q(a){return A.iN(a,"[","]")},
gn(a){return new J.cr(a,a.length,A.X(a).h("cr<1>"))},
gB(a){return A.da(a)},
gj(a){return a.length},
i(a,b){if(!(b>=0&&b<a.length))throw A.f(A.i1(a,b))
return a[b]},
m(a,b,c){A.X(a).c.a(c)
a.$flags&2&&A.i(a)
if(!(b>=0&&b<a.length))throw A.f(A.i1(a,b))
a[b]=c},
$iY:1,
$ip:1,
$ib:1,
$io:1}
J.e5.prototype={
dU(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.ej(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.f4.prototype={}
J.cr.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.af(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iq:1}
J.bl.prototype={
an(a,b){var s
A.bN(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gba(b)
if(this.gba(a)===s)return 0
if(this.gba(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gba(a){return a===0?1/a<0:a<0},
p(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.f(A.aL(""+a+".toInt()"))},
ad(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.f(A.aL(""+a+".ceil()"))},
aF(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.f(A.aL(""+a+".floor()"))},
ar(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.aL(""+a+".round()"))},
M(a,b,c){if(B.a.an(b,c)>0)throw A.f(A.b7(b))
if(this.an(a,b)<0)return b
if(this.an(a,c)>0)return c
return a},
bb(a,b){var s
if(b>20)throw A.f(A.a9(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.gba(a))return"-"+s
return s},
q(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gB(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ab(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
cM(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.ce(a,b)},
aa(a,b){return(a|0)===a?a/b|0:this.ce(a,b)},
ce(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.aL("Result of truncating division is "+A.z(s)+": "+A.z(a)+" ~/ "+b))},
a6(a,b){if(b<0)throw A.f(A.b7(b))
return b>31?0:a<<b>>>0},
dr(a,b){return b>31?0:a<<b>>>0},
cH(a,b){var s
if(b<0)throw A.f(A.b7(b))
if(a>0)s=this.b3(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
u(a,b){var s
if(a>0)s=this.b3(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
ah(a,b){if(0>b)throw A.f(A.b7(b))
return this.b3(a,b)},
b3(a,b){return b>31?0:a>>>b},
gX(a){return A.bQ(t.o)},
$iaq:1,
$iu:1,
$ik:1}
J.cS.prototype={
gcq(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.aa(q,4294967296)
s+=32}return s-Math.clz32(q)},
gX(a){return A.bQ(t.S)},
$ix:1,
$id:1}
J.e7.prototype={
gX(a){return A.bQ(t.i)},
$ix:1}
J.aU.prototype={
by(a,b){return new A.eE(b,a,0)},
bg(a,b,c){return a.substring(b,A.bE(b,c,a.length))},
be(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.aq)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
dQ(a,b,c){var s=b-a.length
if(s<=0)return a
return this.be(c,s)+a},
dO(a,b,c){var s,r
if(c==null)c=a.length
else if(c<0||c>a.length)throw A.f(A.a9(c,0,a.length,null,null))
s=b.length
r=a.length
if(c+s>r)c=r-s
return a.lastIndexOf(b,c)},
O(a,b){return A.o1(a,b,0)},
an(a,b){var s
A.b6(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
q(a){return a},
gB(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gX(a){return A.bQ(t.N)},
gj(a){return a.length},
$iY:1,
$ix:1,
$iaq:1,
$ifh:1,
$iC:1}
A.ey.prototype={
J(a,b){var s,r,q,p,o,n,m,l=this
t.L.a(b)
s=b.length
if(s===0)return
r=l.a+s
q=l.b
p=q.length
if(p<r){o=r*2
if(o<1024)o=1024
else{n=o-1
n|=B.a.u(n,1)
n|=n>>>2
n|=n>>>4
n|=n>>>8
o=((n|n>>>16)>>>0)+1}m=new Uint8Array(o)
B.h.ac(m,0,p,q)
l.b=m
q=m}B.h.ac(q,l.a,r,b)
l.a=r},
cw(){var s,r=this
if(r.a===0)return $.eO()
s=J.dI(B.h.gI(r.b),r.b.byteOffset,r.a)
r.a=0
r.b=$.eO()
return s},
gj(a){return this.a}}
A.b3.prototype={
gn(a){return new A.ct(J.S(this.gal()),A.h(this).h("ct<1,2>"))},
gj(a){return J.ac(this.gal())},
gH(a){return J.jq(this.gal())},
a7(a,b){var s=A.h(this)
return A.eS(J.bT(this.gal(),b),s.c,s.y[1])},
W(a,b){return A.h(this).y[1].a(J.eQ(this.gal(),b))},
O(a,b){return J.jo(this.gal(),b)},
q(a){return J.cp(this.gal())}}
A.ct.prototype={
l(){return this.a.l()},
gt(){return this.$ti.y[1].a(this.a.gt())},
$iq:1}
A.bd.prototype={
gal(){return this.a}}
A.dk.prototype={$ip:1}
A.dj.prototype={
i(a,b){return this.$ti.y[1].a(J.K(this.a,b))},
m(a,b,c){var s=this.$ti
J.dG(this.a,b,s.c.a(s.y[1].a(c)))},
a5(a,b,c,d,e){var s=this.$ti
J.lp(this.a,b,c,A.eS(s.h("b<2>").a(d),s.y[1],s.c),e)},
ac(a,b,c,d){return this.a5(0,b,c,d,0)},
$ip:1,
$io:1}
A.aA.prototype={
b7(a,b){return new A.aA(this.a,this.$ti.h("@<1>").N(b).h("aA<1,2>"))},
gal(){return this.a}}
A.c2.prototype={
q(a){return"LateInitializationError: "+this.a}}
A.be.prototype={
gj(a){return this.a.length},
i(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.fn.prototype={}
A.p.prototype={}
A.a4.prototype={
gn(a){var s=this
return new A.bp(s,s.gj(s),A.h(s).h("bp<a4.E>"))},
gH(a){return this.gj(this)===0},
O(a,b){var s,r=this,q=r.gj(r)
for(s=0;s<q;++s){if(J.F(r.W(0,s),b))return!0
if(q!==r.gj(r))throw A.f(A.a5(r))}return!1},
ao(a,b){var s,r,q=this
A.h(q).h("D(a4.E)").a(b)
s=q.gj(q)
for(r=0;r<s;++r){if(!b.$1(q.W(0,r)))return!1
if(s!==q.gj(q))throw A.f(A.a5(q))}return!0},
aR(a,b){var s,r,q=this
A.h(q).h("D(a4.E)").a(b)
s=q.gj(q)
for(r=0;r<s;++r){if(b.$1(q.W(0,r)))return!0
if(s!==q.gj(q))throw A.f(A.a5(q))}return!1},
ap(a,b,c){var s=A.h(this)
return new A.aF(this,s.N(c).h("1(a4.E)").a(b),s.h("@<a4.E>").N(c).h("aF<1,2>"))},
a7(a,b){return A.c8(this,b,null,A.h(this).h("a4.E"))}}
A.bI.prototype={
cO(a,b,c,d){var s,r=this.b
A.a_(r,"start")
s=this.c
if(s!=null){A.a_(s,"end")
if(r>s)throw A.f(A.a9(r,0,s,"start",null))}},
gd4(){var s=J.ac(this.a),r=this.c
if(r==null||r>s)return s
return r},
gds(){var s=J.ac(this.a),r=this.b
if(r>s)return s
return r},
gj(a){var s,r=J.ac(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
W(a,b){var s=this,r=s.gds()+b
if(b<0||r>=s.gd4())throw A.f(A.e2(b,s.gj(0),s,null,"index"))
return J.eQ(s.a,r)},
a7(a,b){var s,r,q=this
A.a_(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.aB(q.$ti.h("aB<1>"))
return A.c8(q.a,s,r,q.$ti.c)},
dS(a,b){var s,r,q,p=this
A.a_(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.c8(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.c8(p.a,r,q,p.$ti.c)}},
aV(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.A(n),l=m.gj(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.iO(0,n):J.jD(0,n)}r=A.ea(s,m.W(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.d.m(r,q,m.W(n,o+q))
if(m.gj(n)<l)throw A.f(A.a5(p))}return r},
bK(a){return this.aV(0,!0)}}
A.bp.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s,r=this,q=r.a,p=J.A(q),o=p.gj(q)
if(r.b!==o)throw A.f(A.a5(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.W(q,s);++r.c
return!0},
$iq:1}
A.aE.prototype={
gn(a){var s=this.a
return new A.cY(s.gn(s),this.b,A.h(this).h("cY<1,2>"))},
gj(a){var s=this.a
return s.gj(s)},
gH(a){var s=this.a
return s.gH(s)},
W(a,b){var s=this.a
return this.b.$1(s.W(s,b))}}
A.bg.prototype={$ip:1}
A.cY.prototype={
l(){var s=this,r=s.b
if(r.l()){s.a=s.c.$1(r.gt())
return!0}s.a=null
return!1},
gt(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iq:1}
A.aF.prototype={
gj(a){return J.ac(this.a)},
W(a,b){return this.b.$1(J.eQ(this.a,b))}}
A.aj.prototype={
gn(a){return new A.dh(J.S(this.a),this.b,this.$ti.h("dh<1>"))},
ap(a,b,c){var s=this.$ti
return new A.aE(this,s.N(c).h("1(2)").a(b),s.h("@<1>").N(c).h("aE<1,2>"))}}
A.dh.prototype={
l(){var s,r
for(s=this.a,r=this.b;s.l();)if(r.$1(s.gt()))return!0
return!1},
gt(){return this.a.gt()},
$iq:1}
A.aH.prototype={
a7(a,b){A.cq(b,"count",t.S)
A.a_(b,"count")
return new A.aH(this.a,this.b+b,A.h(this).h("aH<1>"))},
gn(a){var s=this.a
return new A.de(s.gn(s),this.b,A.h(this).h("de<1>"))}}
A.bY.prototype={
gj(a){var s=this.a,r=s.gj(s)-this.b
if(r>=0)return r
return 0},
a7(a,b){A.cq(b,"count",t.S)
A.a_(b,"count")
return new A.bY(this.a,this.b+b,this.$ti)},
$ip:1}
A.de.prototype={
l(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.l()
this.b=0
return s.l()},
gt(){return this.a.gt()},
$iq:1}
A.aB.prototype={
gn(a){return B.ai},
gH(a){return!0},
gj(a){return 0},
W(a,b){throw A.f(A.a9(b,0,0,"index",null))},
O(a,b){return!1},
ao(a,b){this.$ti.h("D(1)").a(b)
return!0},
aR(a,b){this.$ti.h("D(1)").a(b)
return!1},
ap(a,b,c){this.$ti.N(c).h("1(2)").a(b)
return new A.aB(c.h("aB<0>"))},
a7(a,b){A.a_(b,"count")
return this}}
A.cJ.prototype={
l(){return!1},
gt(){throw A.f(A.aT())},
$iq:1}
A.bk.prototype={
gj(a){return J.ac(this.a)},
gH(a){return J.jq(this.a)},
W(a,b){return new A.P(b+this.b,J.eQ(this.a,b))},
O(a,b){var s,r,q=null,p=null,o=!1,n=b.a
if(A.dC(n)){A.j(n)
s=b.b
o=n>=this.b
p=s
q=n}if(o){if(typeof q!=="number")return q.cK()
o=J.bT(this.a,q-this.b)
r=o.gn(o)
return r.l()&&J.F(r.gt(),p)}return!1},
a7(a,b){A.cq(b,"count",t.S)
A.a_(b,"count")
return new A.bk(J.bT(this.a,b),b+this.b,A.h(this).h("bk<1>"))},
gn(a){return new A.ag(J.S(this.a),this.b,A.h(this).h("ag<1>"))}}
A.bX.prototype={
O(a,b){var s,r,q,p=null,o=null,n=!1,m=b.a
if(A.dC(m)){A.j(m)
s=b.b
n=m>=this.b
o=s
p=m}if(n){if(typeof p!=="number")return p.cK()
r=p-this.b
n=this.a
q=J.A(n)
return r<q.gj(n)&&J.F(q.W(n,r),o)}return!1},
a7(a,b){A.cq(b,"count",t.S)
A.a_(b,"count")
return new A.bX(J.bT(this.a,b),this.b+b,this.$ti)},
$ip:1}
A.ag.prototype={
l(){if(++this.c>=0&&this.a.l())return!0
this.c=-2
return!1},
gt(){var s=this.c
return s>=0?new A.P(this.b+s,this.a.gt()):A.y(A.aT())},
$iq:1}
A.a7.prototype={}
A.b2.prototype={
m(a,b,c){A.h(this).h("b2.E").a(c)
throw A.f(A.aL("Cannot modify an unmodifiable list"))},
a5(a,b,c,d,e){A.h(this).h("b<b2.E>").a(d)
throw A.f(A.aL("Cannot modify an unmodifiable list"))},
ac(a,b,c,d){return this.a5(0,b,c,d,0)}}
A.c9.prototype={}
A.dA.prototype={}
A.P.prototype={$r:"+(1,2)",$s:1}
A.cI.prototype={
q(a){return A.iT(this)},
m(a,b,c){var s=A.h(this)
s.c.a(b)
s.y[1].a(c)
A.lx()},
$iW:1}
A.bK.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iq:1}
A.aP.prototype={
aA(){var s=this,r=s.$map
if(r==null){r=new A.bm(s.$ti.h("bm<1,2>"))
A.kR(s.a,r)
s.$map=r}return r},
U(a){return this.aA().U(a)},
i(a,b){return this.aA().i(0,b)},
aG(a,b){this.$ti.h("~(1,2)").a(b)
this.aA().aG(0,b)},
gaj(){var s=this.aA()
return new A.bn(s,A.h(s).h("bn<1>"))},
gj(a){return this.aA().a}}
A.bV.prototype={
J(a,b){A.h(this).c.a(b)
A.ly()}}
A.bW.prototype={
gj(a){return this.b},
gH(a){return this.b===0},
gn(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bK(s,s.length,r.$ti.h("bK<1>"))},
O(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.bZ.prototype={
gj(a){return this.a.length},
gH(a){return this.a.length===0},
gn(a){var s=this.a
return new A.bK(s,s.length,this.$ti.h("bK<1>"))},
aA(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.bm(o.$ti.h("bm<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.af)(s),++q){p=s[q]
n.m(0,p,p)}o.$map=n}return n},
O(a,b){return this.aA().U(b)}}
A.dc.prototype={}
A.fr.prototype={
ae(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.d7.prototype={
q(a){return"Null check operator used on a null value"}}
A.e8.prototype={
q(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.er.prototype={
q(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.fe.prototype={
q(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.cK.prototype={}
A.dv.prototype={
q(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ib0:1}
A.aN.prototype={
q(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.l0(r==null?"unknown":r)+"'"},
$ibh:1,
gdW(){return this},
$C:"$1",
$R:1,
$D:null}
A.dM.prototype={$C:"$0",$R:0}
A.dN.prototype={$C:"$2",$R:2}
A.ep.prototype={}
A.em.prototype={
q(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.l0(s)+"'"}}
A.bU.prototype={
L(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bU))return!1
return this.$_target===b.$_target&&this.a===b.a},
gB(a){return(A.eN(this.a)^A.da(this.$_target))>>>0},
q(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ej(this.a)+"'")}}
A.el.prototype={
q(a){return"RuntimeError: "+this.a}}
A.aD.prototype={
gj(a){return this.a},
gaj(){return new A.bn(this,A.h(this).h("bn<1>"))},
U(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.dJ(a)},
dJ(a){var s=this.d
if(s==null)return!1
return this.aU(this.bR(s,a),a)>=0},
i(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.dK(b)},
dK(a){var s,r,q=this.d
if(q==null)return null
s=this.bR(q,a)
r=this.aU(s,a)
if(r<0)return null
return s[r].b},
m(a,b,c){var s,r,q,p,o,n,m=this,l=A.h(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.bQ(s==null?m.b=m.bo():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.bQ(r==null?m.c=m.bo():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.bo()
p=m.b9(b)
o=q[p]
if(o==null)q[p]=[m.bp(b,c)]
else{n=m.aU(o,b)
if(n>=0)o[n].b=c
else o.push(m.bp(b,c))}}},
aq(a,b){var s=this
if(typeof b=="string")return s.ca(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.ca(s.c,b)
else return s.dL(b)},
dL(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.b9(a)
r=n[s]
q=o.aU(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.cj(p)
if(r.length===0)delete n[s]
return p.b},
aG(a,b){var s,r,q=this
A.h(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.a5(q))
s=s.c}},
bQ(a,b,c){var s,r=A.h(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.bp(b,c)
else s.b=c},
ca(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.cj(s)
delete a[b]
return s.b},
c4(){this.r=this.r+1&1073741823},
bp(a,b){var s=this,r=A.h(s),q=new A.f9(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.c4()
return q},
cj(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.c4()},
b9(a){return J.aw(a)&1073741823},
bR(a,b){return a[this.b9(b)]},
aU(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.F(a[r].a,b))return r
return-1},
q(a){return A.iT(this)},
bo(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iiR:1}
A.f9.prototype={}
A.bn.prototype={
gj(a){return this.a.a},
gH(a){return this.a.a===0},
gn(a){var s=this.a
return new A.L(s,s.r,s.e,this.$ti.h("L<1>"))},
O(a,b){return this.a.U(b)}}
A.L.prototype={
gt(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.a5(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iq:1}
A.fa.prototype={
gj(a){return this.a.a},
gH(a){return this.a.a===0},
gn(a){var s=this.a
return new A.a8(s,s.r,s.e,this.$ti.h("a8<1>"))}}
A.a8.prototype={
gt(){return this.d},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.a5(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iq:1}
A.cW.prototype={
gj(a){return this.a.a},
gH(a){return this.a.a===0},
gn(a){var s=this.a
return new A.cX(s,s.r,s.e,this.$ti.h("cX<1,2>"))}}
A.cX.prototype={
gt(){var s=this.d
s.toString
return s},
l(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.a5(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.aX(s.a,s.b,r.$ti.h("aX<1,2>"))
r.c=s.c
return!0}},
$iq:1}
A.bm.prototype={
b9(a){return A.nE(a)&1073741823},
aU(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.F(a[r].a,b))return r
return-1}}
A.ik.prototype={
$1(a){return this.a(a)},
$S:30}
A.il.prototype={
$2(a,b){return this.a(a,b)},
$S:32}
A.im.prototype={
$1(a){return this.a(A.b6(a))},
$S:42}
A.b4.prototype={
q(a){return this.ci(!1)},
ci(a){var s,r,q,p,o,n=this.d8(),m=this.c2(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.k_(o):l+A.z(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
d8(){var s,r=this.$s
while($.fU.length<=r)B.d.J($.fU,null)
s=$.fU[r]
if(s==null){s=this.d_()
B.d.m($.fU,r,s)}return s},
d_(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.f3(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.d.m(j,q,r[s])}}j=A.lL(j,!1,k)
j.$flags=3
return j}}
A.cc.prototype={
c2(){return[this.a,this.b]},
L(a,b){if(b==null)return!1
return b instanceof A.cc&&this.$s===b.$s&&J.F(this.a,b.a)&&J.F(this.b,b.b)},
gB(a){return A.jJ(this.$s,this.a,this.b,B.z)}}
A.cU.prototype={
q(a){return"RegExp/"+this.a+"/"+this.b.flags},
gc5(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.jE(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
by(a,b){return new A.et(this,b,0)},
d6(a,b){var s,r=this.gc5()
if(r==null)r=A.dB(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.eC(s)},
$ifh:1,
$im3:1}
A.eC.prototype={
gbO(){return this.b.index},
gbD(){var s=this.b
return s.index+s[0].length},
$ic3:1,
$ibF:1}
A.et.prototype={
gn(a){return new A.eu(this.a,this.b,this.c)}}
A.eu.prototype={
gt(){var s=this.d
return s==null?t.e.a(s):s},
l(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.d6(l,s)
if(p!=null){m.d=p
o=p.gbD()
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
$iq:1}
A.eo.prototype={
gbD(){return this.a+this.c.length},
$ic3:1,
gbO(){return this.a}}
A.eE.prototype={
gn(a){return new A.eF(this.a,this.b,this.c)}}
A.eF.prototype={
l(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.eo(s,o)
q.c=r===q.c?r+1:r
return!0},
gt(){var s=this.d
s.toString
return s},
$iq:1}
A.fF.prototype={
di(){var s=this.b
if(s===this)throw A.f(A.jG(""))
return s}}
A.aY.prototype={
gX(a){return B.aW},
b6(a,b,c){A.bO(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
cp(a){return this.b6(a,0,null)},
cn(a,b,c){A.bO(a,b,c)
if(c==null)c=B.a.aa(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
co(a,b,c){A.bO(a,b,c)
c=B.a.aa(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
b5(a,b,c){A.bO(a,b,c)
c=B.a.aa(a.byteLength-b,4)
return new Float32Array(a,b,c)},
cm(a){return this.b5(a,0,null)},
$ix:1,
$iaY:1,
$ics:1}
A.c4.prototype={$ic4:1}
A.d3.prototype={
gI(a){if(((a.$flags|0)&2)!==0)return new A.eI(a.buffer)
else return a.buffer},
df(a,b,c,d){var s=A.a9(b,0,c,d,null)
throw A.f(s)},
bW(a,b,c,d){if(b>>>0!==b||b>c)this.df(a,b,c,d)}}
A.eI.prototype={
b6(a,b,c){var s=A.jI(this.a,b,c)
s.$flags=3
return s},
cp(a){return this.b6(0,0,null)},
cn(a,b,c){var s=A.lP(this.a,b,c)
s.$flags=3
return s},
co(a,b,c){var s=A.lQ(this.a,b,c)
s.$flags=3
return s},
b5(a,b,c){var s=A.lO(this.a,b,c)
s.$flags=3
return s},
cm(a){return this.b5(0,0,null)},
$ics:1}
A.eb.prototype={
gX(a){return B.aX},
$ix:1,
$iiM:1}
A.Z.prototype={
gj(a){return a.length},
cc(a,b,c,d,e){var s,r,q=a.length
this.bW(a,b,q,"start")
this.bW(a,c,q,"end")
if(b>c)throw A.f(A.a9(b,0,c,null,null))
s=c-b
r=d.length
if(r-e<s)throw A.f(A.ad("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iY:1,
$iah:1}
A.aZ.prototype={
i(a,b){A.aM(b,a,a.length)
return a[b]},
m(a,b,c){A.cf(c)
a.$flags&2&&A.i(a)
A.aM(b,a,a.length)
a[b]=c},
a5(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.i(a,5)
if(t.d4.b(d)){this.cc(a,b,c,d,e)
return}this.bP(a,b,c,d,e)},
ac(a,b,c,d){return this.a5(a,b,c,d,0)},
$ip:1,
$ib:1,
$io:1}
A.ai.prototype={
m(a,b,c){A.j(c)
a.$flags&2&&A.i(a)
A.aM(b,a,a.length)
a[b]=c},
a5(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.i(a,5)
if(t.eB.b(d)){this.cc(a,b,c,d,e)
return}this.bP(a,b,c,d,e)},
ac(a,b,c,d){return this.a5(a,b,c,d,0)},
$ip:1,
$ib:1,
$io:1}
A.cZ.prototype={
gX(a){return B.aY},
$ix:1,
$ieV:1}
A.d_.prototype={
gX(a){return B.aZ},
$ix:1,
$ieW:1}
A.d0.prototype={
gX(a){return B.b_},
i(a,b){A.aM(b,a,a.length)
return a[b]},
$ix:1,
$if0:1}
A.d1.prototype={
gX(a){return B.b0},
i(a,b){A.aM(b,a,a.length)
return a[b]},
$ix:1,
$if1:1}
A.d2.prototype={
gX(a){return B.b1},
i(a,b){A.aM(b,a,a.length)
return a[b]},
$ix:1,
$if2:1}
A.d4.prototype={
gX(a){return B.b3},
i(a,b){A.aM(b,a,a.length)
return a[b]},
$ix:1,
$ift:1}
A.d5.prototype={
gX(a){return B.b4},
i(a,b){A.aM(b,a,a.length)
return a[b]},
$ix:1,
$ifu:1}
A.d6.prototype={
gX(a){return B.b5},
gj(a){return a.length},
i(a,b){A.aM(b,a,a.length)
return a[b]},
$ix:1,
$ifv:1}
A.bq.prototype={
gX(a){return B.b6},
gj(a){return a.length},
i(a,b){A.aM(b,a,a.length)
return a[b]},
$ix:1,
$ibq:1,
$ias:1}
A.dq.prototype={}
A.dr.prototype={}
A.ds.prototype={}
A.dt.prototype={}
A.ar.prototype={
h(a){return A.dz(v.typeUniverse,this,a)},
N(a){return A.ki(v.typeUniverse,this,a)}}
A.eA.prototype={}
A.eH.prototype={
q(a){return A.aa(this.a,null)}}
A.ez.prototype={
q(a){return this.a}}
A.cd.prototype={$iaJ:1}
A.fC.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:20}
A.fB.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:22}
A.fD.prototype={
$0(){this.a.$0()},
$S:19}
A.fE.prototype={
$0(){this.a.$0()},
$S:19}
A.fW.prototype={
cP(a,b){if(self.setTimeout!=null)self.setTimeout(A.ck(new A.fX(this,b),0),a)
else throw A.f(A.aL("`setTimeout()` not found."))}}
A.fX.prototype={
$0(){this.b.$0()},
$S:2}
A.ev.prototype={
bA(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bU(a)
else{s=r.a
if(q.h("bi<1>").b(a))s.bV(a)
else s.bX(a)}},
bB(a,b){var s
if(b==null)b=A.eR(a)
s=this.a
if(this.b)s.bk(new A.al(a,b))
else s.bi(new A.al(a,b))}}
A.hm.prototype={
$1(a){return this.a.$2(0,a)},
$S:7}
A.hn.prototype={
$2(a,b){this.a.$2(1,new A.cK(a,t.l.a(b)))},
$S:25}
A.hY.prototype={
$2(a,b){this.a(A.j(a),b)},
$S:28}
A.al.prototype={
q(a){return A.z(this.a)},
$iH:1,
gaK(){return this.b}}
A.ex.prototype={
bB(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.ad("Future already completed"))
s.bi(A.n1(a,b))},
cs(a){return this.bB(a,null)}}
A.di.prototype={
bA(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.ad("Future already completed"))
s.bU(r.h("1/").a(a))}}
A.bJ.prototype={
dP(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.bu(s,t.bN.a(this.d),a.a,t.y,t.K)},
dF(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.U.b(q))p=l.dl(l,q,m,a.b,o,n,t.l)
else p=l.bu(l,t.w.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.bb(s))){if((r.c&1)!==0)throw A.f(A.az("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.az("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.U.prototype={
cz(a,b,c){var s,r,q,p=this.$ti
p.N(c).h("1/(2)").a(a)
s=$.M
if(s===B.A){if(b!=null&&!t.U.b(b)&&!t.w.b(b))throw A.f(A.dJ(b,"onError",u.c))}else{r=p.c
a=s.c9(s,c.h("@<0/>").N(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.nl(b,s)}q=new A.U(s,c.h("U<0>"))
r=b==null?1:3
this.bh(new A.bJ(q,r,a,b,p.h("@<1>").N(c).h("bJ<1,2>")))
return q},
cf(a,b,c){var s,r=this.$ti
r.N(c).h("1/(2)").a(a)
s=new A.U($.M,c.h("U<0>"))
this.bh(new A.bJ(s,19,a,b,r.h("@<1>").N(c).h("bJ<1,2>")))
return s},
dq(a){this.a=this.a&1|16
this.c=a},
b_(a){this.a=a.a&30|this.a&1
this.c=a.c},
bh(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.bh(a)
return}r.b_(s)}q=r.b
q.aQ(q,new A.fI(r,a))}},
c7(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.c7(a)
return}m.b_(n)}l.a=m.b2(a)
s=m.b
s.aQ(s,new A.fM(l,m))}},
b1(){var s=t.F.a(this.c)
this.c=null
return this.b2(s)},
b2(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bX(a){var s,r=this
r.$ti.c.a(a)
s=r.b1()
r.a=8
r.c=a
A.ca(r,s)},
cZ(a){var s=this.b1()
this.b_(a)
A.ca(this,s)},
bk(a){var s=this.b1()
this.dq(a)
A.ca(this,s)},
bU(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("bi<1>").b(a)){this.bV(a)
return}this.cS(a)},
cS(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.aQ(s,new A.fK(r,a))},
bV(a){A.j_(this.$ti.h("bi<1>").a(a),this,!1)
return},
bi(a){var s
this.a^=2
s=this.b
s.aQ(s,new A.fJ(this,a))},
$ibi:1}
A.fI.prototype={
$0(){A.ca(this.a,this.b)},
$S:2}
A.fM.prototype={
$0(){A.ca(this.b,this.a.a)},
$S:2}
A.fL.prototype={
$0(){A.j_(this.a.a,this.b,!0)},
$S:2}
A.fK.prototype={
$0(){this.a.bX(this.b)},
$S:2}
A.fJ.prototype={
$0(){this.a.bk(this.b)},
$S:2}
A.fP.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.cb(p,t.fO.a(q.d),t.z)}catch(o){s=A.bb(o)
r=A.cm(o)
if(k.c&&t.v.a(k.b.a.c).a===s){q=k.a
q.c=t.v.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.eR(q)
n=k.a
n.c=new A.al(q,p)
q=n}q.b=!0
return}if(j instanceof A.U&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.v.a(j.c)
q.b=!0}return}if(j instanceof A.U){m=k.b.a
l=new A.U(m.b,m.$ti)
j.cz(new A.fQ(l,m),new A.fR(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:2}
A.fQ.prototype={
$1(a){this.a.cZ(this.b)},
$S:20}
A.fR.prototype={
$2(a,b){A.dB(a)
t.l.a(b)
this.a.bk(new A.al(a,b))},
$S:27}
A.fO.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.bu(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.bb(k)
r=A.cm(k)
q=s
p=r
if(p==null)p=A.eR(q)
o=this.a
o.c=new A.al(q,p)
o.b=!0}},
$S:2}
A.fN.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.v.a(l.a.a.c)
p=l.b
if(p.a.dP(s)&&p.a.e!=null){p.c=p.a.dF(s)
p.b=!1}}catch(o){r=A.bb(o)
q=A.cm(o)
p=t.v.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.eR(p)
m=l.b
m.c=new A.al(p,n)
p=m}p.b=!0}},
$S:2}
A.ew.prototype={}
A.eD.prototype={}
A.fz.prototype={
dz(a,b){return new A.fA(this,this.dj(this,b.h("0()").a(a),b),b)},
c3(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.nn(b,c)
return}r=s.gbL()
q=r.ge0()
p=$.M
try{$.M=q
s.dE(r,r.gbq(),a,b,c)
$.M=p}catch(m){o=A.bb(m)
n=A.cm(m)
$.M=p
l=b===o?c:n
q.c3(r,o,l)}},
cb(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.M
if(r===a)return b.$0()
s=r
$.M=a
try{r=b.$0()
return r}finally{$.M=s}q=null.gbL()
return null.e1(q,q.gbq(),a,b)},
bu(a,b,c,d,e){var s,r,q
d.h("@<0>").N(e).h("1(2)").a(b)
e.a(c)
r=$.M
if(r===a)return b.$1(c)
s=r
$.M=a
try{r=b.$1(c)
return r}finally{$.M=s}q=null.gbL()
return null.dE(q,q.gbq(),a,b,c)},
dl(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").N(f).N(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.M
if(r===a)return b.$2(c,d)
s=r
$.M=a
try{r=b.$2(c,d)
return r}finally{$.M=s}q=null.gbL()
return null.e2(q,q.gbq(),a,b,c,d)},
dj(a,b,c){c.h("0()").a(b)
return b},
c9(a,b,c,d){c.h("@<0>").N(d).h("1(2)").a(b)
return b},
c8(a,b,c,d,e){c.h("@<0>").N(d).N(e).h("1(2,3)").a(b)
return b},
d5(a,b,c){return null},
aQ(a,b){A.no(a,t.M.a(b))
return}}
A.fA.prototype={
$0(){var s=this.a
return s.cb(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.hS.prototype={
$0(){A.lB(this.a,this.b)},
$S:2}
A.dm.prototype={
gj(a){return this.a},
gaj(){return new A.dn(this,this.$ti.h("dn<1>"))},
U(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.d1(a)},
d1(a){var s=this.d
if(s==null)return!1
return this.aC(this.c1(s,a),a)>=0},
i(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.k9(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.k9(q,b)
return r}else return this.da(b)},
da(a){var s,r,q=this.d
if(q==null)return null
s=this.c1(q,a)
r=this.aC(s,a)
return r<0?null:s[r+1]},
m(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.bT(s==null?m.b=A.j0():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.bT(r==null?m.c=A.j0():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.j0()
p=A.eN(b)&1073741823
o=q[p]
if(o==null){A.j1(q,p,[b,c]);++m.a
m.e=null}else{n=m.aC(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
aG(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.h("~(1,2)").a(b)
s=m.bZ()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.i(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.f(A.a5(m))}},
bZ(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.ea(i.a,null,!1,t.z)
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
bT(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.j1(a,b,c)},
c1(a,b){return a[A.eN(b)&1073741823]}}
A.cb.prototype={
aC(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.dn.prototype={
gj(a){return this.a.a},
gH(a){return this.a.a===0},
gn(a){var s=this.a
return new A.dp(s,s.bZ(),this.$ti.h("dp<1>"))},
O(a,b){return this.a.U(b)}}
A.dp.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.f(A.a5(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iq:1}
A.ay.prototype={
dg(){return new A.ay(A.h(this).h("ay<1>"))},
gn(a){var s=this,r=new A.bL(s,s.r,A.h(s).h("bL<1>"))
r.c=s.e
return r},
gj(a){return this.a},
gH(a){return this.a===0},
O(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.d0(b)},
d0(a){var s=this.d
if(s==null)return!1
return this.aC(s[this.bY(a)],a)>=0},
J(a,b){var s,r,q=this
A.h(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bS(s==null?q.b=A.j2():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bS(r==null?q.c=A.j2():r,b)}else return q.cQ(b)},
cQ(a){var s,r,q,p=this
A.h(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.j2()
r=p.bY(a)
q=s[r]
if(q==null)s[r]=[p.bj(a)]
else{if(p.aC(q,a)>=0)return!1
q.push(p.bj(a))}return!0},
bS(a,b){A.h(this).c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.bj(b)
return!0},
cW(){this.r=this.r+1&1073741823},
bj(a){var s,r=this,q=new A.eB(A.h(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.cW()
return q},
bY(a){return J.aw(a)&1073741823},
aC(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.F(a[r].a,b))return r
return-1}}
A.eB.prototype={}
A.bL.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
l(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.a5(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iq:1}
A.v.prototype={
gn(a){return new A.bp(a,this.gj(a),A.ae(a).h("bp<v.E>"))},
W(a,b){return this.i(a,b)},
gH(a){return this.gj(a)===0},
O(a,b){var s,r=this.gj(a)
for(s=0;s<r;++s){if(J.F(this.i(a,s),b))return!0
if(r!==this.gj(a))throw A.f(A.a5(a))}return!1},
ap(a,b,c){var s=A.ae(a)
return new A.aF(a,s.N(c).h("1(v.E)").a(b),s.h("@<v.E>").N(c).h("aF<1,2>"))},
a7(a,b){return A.c8(a,b,null,A.ae(a).h("v.E"))},
aV(a,b){var s,r,q,p,o=this
if(o.gH(a)){s=J.iO(0,A.ae(a).h("v.E"))
return s}r=o.i(a,0)
q=A.ea(o.gj(a),r,!0,A.ae(a).h("v.E"))
for(p=1;p<o.gj(a);++p)B.d.m(q,p,o.i(a,p))
return q},
bK(a){return this.aV(a,!0)},
b7(a,b){return new A.aA(a,A.ae(a).h("@<v.E>").N(b).h("aA<1,2>"))},
dD(a,b,c,d){var s,r,q=A.ae(a)
q.h("v.E?").a(d)
s=d==null?q.h("v.E").a(d):d
A.bE(b,c,this.gj(a))
for(r=b;r<c;++r)this.m(a,r,s)},
a5(a,b,c,d,e){var s,r,q,p,o
A.ae(a).h("b<v.E>").a(d)
A.bE(b,c,this.gj(a))
s=c-b
if(s===0)return
A.a_(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.bT(d,e).aV(0,!1)
r=0}p=J.A(q)
if(r+s>p.gj(q))throw A.f(A.jC())
if(r<b)for(o=s-1;o>=0;--o)this.m(a,b+o,p.i(q,r+o))
else for(o=0;o<s;++o)this.m(a,b+o,p.i(q,r+o))},
ac(a,b,c,d){return this.a5(a,b,c,d,0)},
aT(a,b){var s
for(s=0;s<this.gj(a);++s)if(J.F(this.i(a,s),b))return s
return-1},
bN(a,b,c){A.ae(a).h("b<v.E>").a(c)
this.ac(a,b,b+c.length,c)},
q(a){return A.iN(a,"[","]")},
$ip:1,
$ib:1,
$io:1}
A.aW.prototype={
aG(a,b){var s,r,q,p=A.h(this)
p.h("~(1,2)").a(b)
for(s=this.gaj(),s=s.gn(s),p=p.y[1];s.l();){r=s.gt()
q=this.i(0,r)
b.$2(r,q==null?p.a(q):q)}},
dV(a,b,c){var s,r=this,q=A.h(r)
q.c.a(a)
q.h("2(2)").a(b)
q.h("2()?").a(c)
if(r.U(a)){s=r.i(0,a)
q=b.$1(s==null?q.y[1].a(s):s)
r.m(0,a,q)
return q}if(c!=null){q=c.$0()
r.m(0,a,q)
return q}throw A.f(A.dJ(a,"key","Key not in map."))},
U(a){return this.gaj().O(0,a)},
gj(a){var s=this.gaj()
return s.gj(s)},
q(a){return A.iT(this)},
$iW:1}
A.fc.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.z(a)
r.a=(r.a+=s)+": "
s=A.z(b)
r.a+=s},
$S:29}
A.aG.prototype={
gH(a){return this.gj(this)===0},
aB(a,b){var s
A.h(this).h("b<1>").a(b)
for(s=b.gn(b);s.l();)this.J(0,s.gt())},
ap(a,b,c){var s=A.h(this)
return new A.bg(this,s.N(c).h("1(2)").a(b),s.h("@<1>").N(c).h("bg<1,2>"))},
q(a){return A.iN(this,"{","}")},
ao(a,b){var s
A.h(this).h("D(1)").a(b)
for(s=this.gn(this);s.l();)if(!b.$1(s.gt()))return!1
return!0},
a7(a,b){return A.k3(this,b,A.h(this).c)},
W(a,b){var s,r
A.a_(b,"index")
s=this.gn(this)
for(r=b;s.l();){if(r===0)return s.gt();--r}throw A.f(A.e2(b,b-r,this,null,"index"))},
$ip:1,
$ib:1,
$idd:1}
A.du.prototype={
dB(a){var s,r,q,p=this,o=p.dg()
for(s=A.mg(p,p.r,A.h(p).c),r=s.$ti.c;s.l();){q=s.d
if(q==null)q=r.a(q)
if(!a.O(0,q))o.J(0,q)}return o}}
A.fZ.prototype={
aD(a){var s,r,q=a.length,p=A.bE(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.f(A.dJ(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.fY.prototype={
aD(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bE(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.f(A.jz("Invalid value in input: "+p,null,null))
return this.d2(a,0,r)}}return A.k5(a,0,r)},
d2(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.k0((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.cu.prototype={}
A.dQ.prototype={}
A.dS.prototype={}
A.e9.prototype={
dA(a){var s
t.L.a(a)
s=B.aN.aD(a)
return s}}
A.f8.prototype={}
A.f7.prototype={}
A.fw.prototype={
aD(a){var s,r,q,p,o=a.length,n=A.bE(0,null,o)
if(n===0)return new Uint8Array(0)
s=n*3
r=new Uint8Array(s)
q=new A.h0(r)
if(q.d9(a,0,n)!==n){p=n-1
if(!(p>=0&&p<o))return A.a(a,p)
q.bx()}return new Uint8Array(r.subarray(0,A.mM(0,q.b,s)))}}
A.h0.prototype={
bx(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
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
dw(a,b){var s,r,q,p,o,n=this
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
return!0}else{n.bx()
return!1}},
d9(a,b,c){var s,r,q,p,o,n,m,l,k=this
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
if(k.dw(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.bx()}else if(n<=2047){m=k.b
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
A.bf.prototype={
L(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.bf)if(this.a===b.a)s=this.b===b.b
return s},
gB(a){return A.jJ(this.a,this.b,B.z,B.z)},
an(a,b){var s
t.k.a(b)
s=B.a.an(this.a,b.a)
if(s!==0)return s
return B.a.an(this.b,b.b)},
q(a){var s=this,r=A.lz(A.lZ(s)),q=A.dR(A.lX(s)),p=A.dR(A.lT(s)),o=A.dR(A.lU(s)),n=A.dR(A.lW(s)),m=A.dR(A.lY(s)),l=A.jx(A.lV(s)),k=s.b,j=k===0?"":A.jx(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"},
$iaq:1}
A.fG.prototype={
q(a){return this.aM()}}
A.H.prototype={
gaK(){return A.lS(this)}}
A.dK.prototype={
q(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.eU(s)
return"Assertion failed"}}
A.aJ.prototype={}
A.ap.prototype={
gbm(){return"Invalid argument"+(!this.a?"(s)":"")},
gbl(){return""},
q(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.z(p),n=s.gbm()+q+o
if(!s.a)return n
return n+s.gbl()+": "+A.eU(s.gbF())},
gbF(){return this.b}}
A.db.prototype={
gbF(){return A.kp(this.b)},
gbm(){return"RangeError"},
gbl(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.z(q):""
else if(q==null)s=": Not greater than or equal to "+A.z(r)
else if(q>r)s=": Not in inclusive range "+A.z(r)+".."+A.z(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.z(r)
return s}}
A.e1.prototype={
gbF(){return A.j(this.b)},
gbm(){return"RangeError"},
gbl(){if(A.j(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gj(a){return this.f}}
A.dg.prototype={
q(a){return"Unsupported operation: "+this.a}}
A.eq.prototype={
q(a){return"UnimplementedError: "+this.a}}
A.bH.prototype={
q(a){return"Bad state: "+this.a}}
A.dO.prototype={
q(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.eU(s)+"."}}
A.ee.prototype={
q(a){return"Out of Memory"},
gaK(){return null},
$iH:1}
A.df.prototype={
q(a){return"Stack Overflow"},
gaK(){return null},
$iH:1}
A.fH.prototype={
q(a){return"Exception: "+this.a}}
A.eX.prototype={
q(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.m.bg(e,0,75)+"..."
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
k=""}return g+l+B.m.bg(e,i,j)+k+"\n"+B.m.be(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.z(f)+")"):g}}
A.b.prototype={
b7(a,b){return A.eS(this,A.h(this).h("b.E"),b)},
ap(a,b,c){var s=A.h(this)
return A.lM(this,s.N(c).h("1(b.E)").a(b),s.h("b.E"),c)},
cA(a,b){var s=A.h(this)
return new A.aj(this,s.h("D(b.E)").a(b),s.h("aj<b.E>"))},
O(a,b){var s
for(s=this.gn(this);s.l();)if(J.F(s.gt(),b))return!0
return!1},
aR(a,b){var s
A.h(this).h("D(b.E)").a(b)
for(s=this.gn(this);s.l();)if(b.$1(s.gt()))return!0
return!1},
aV(a,b){var s=A.h(this).h("b.E")
if(b)s=A.l(this,s)
else{s=A.l(this,s)
s.$flags=1
s=s}return s},
gj(a){var s,r=this.gn(this)
for(s=0;r.l();)++s
return s},
gH(a){return!this.gn(this).l()},
a7(a,b){return A.k3(this,b,A.h(this).h("b.E"))},
W(a,b){var s,r
A.a_(b,"index")
s=this.gn(this)
for(r=b;s.l();){if(r===0)return s.gt();--r}throw A.f(A.e2(b,b-r,this,null,"index"))},
q(a){return A.lF(this,"(",")")}}
A.dl.prototype={
W(a,b){var s=this.a
if(0>b||b>=s)A.y(A.e2(b,s,this,null,"index"))
return this.b.$1(b)},
gj(a){return this.a}}
A.aX.prototype={
q(a){return"MapEntry("+A.z(this.a)+": "+A.z(this.b)+")"}}
A.O.prototype={
gB(a){return A.t.prototype.gB.call(this,0)},
q(a){return"null"}}
A.t.prototype={$it:1,
L(a,b){return this===b},
gB(a){return A.da(this)},
q(a){return"Instance of '"+A.ej(this)+"'"},
gX(a){return A.nN(this)},
toString(){return this.q(this)}}
A.eG.prototype={
q(a){return""},
$ib0:1}
A.bG.prototype={
gn(a){return new A.ek(this.a)}}
A.ek.prototype={
gt(){return this.d},
l(){var s,r,q,p=this,o=p.b=p.c,n=p.a,m=n.length
if(o===m){p.d=-1
return!1}if(!(o<m))return A.a(n,o)
s=n.charCodeAt(o)
r=o+1
if((s&64512)===55296&&r<m){if(!(r<m))return A.a(n,r)
q=n.charCodeAt(r)
if((q&64512)===56320){p.c=r+1
p.d=A.mN(s,q)
return!0}}p.c=r
p.d=s
return!0},
$iq:1}
A.en.prototype={
gj(a){return this.a.length},
q(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.fd.prototype={
q(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.iu.prototype={
$1(a){var s,r,q,p
if(A.kC(a))return a
s=this.a
if(s.U(a))return s.i(0,a)
if(t.f.b(a)){r={}
s.m(0,a,r)
for(s=a.gaj(),s=s.gn(s);s.l();){q=s.gt()
r[q]=this.$1(a.i(0,q))}return r}else if(t.V.b(a)){p=[]
s.m(0,a,p)
B.d.aB(p,J.lo(a,this,t.z))
return p}else return a},
$S:14}
A.iA.prototype={
$1(a){return this.a.bA(this.b.h("0/?").a(a))},
$S:7}
A.iB.prototype={
$1(a){if(a==null)return this.a.cs(new A.fd(a===undefined))
return this.a.cs(a)},
$S:7}
A.i0.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
if(A.kB(a))return a
s=this.a
a.toString
if(s.U(a))return s.i(0,a)
if(a instanceof Date){r=a.getTime()
if(r<-864e13||r>864e13)A.y(A.a9(r,-864e13,864e13,"millisecondsSinceEpoch",null))
return new A.bf(r,0,!0)}if(a instanceof RegExp)throw A.f(A.az("structured clone of RegExp",null))
if(a instanceof Promise)return A.kX(a,t.X)
q=Object.getPrototypeOf(a)
if(q===Object.prototype||q===null){p=t.X
o=A.V(p,p)
s.m(0,a,o)
n=Object.keys(a)
m=[]
for(s=J.ao(n),p=s.gn(n);p.l();)m.push(A.kN(p.gt()))
for(l=0;l<s.gj(n);++l){k=s.i(n,l)
if(!(l<m.length))return A.a(m,l)
j=m[l]
if(k!=null)o.m(0,j,this.$1(a[k]))}return o}if(a instanceof Array){i=a
o=[]
s.m(0,a,o)
h=A.j(a.length)
for(s=J.A(i),l=0;l<h;++l)o.push(this.$1(s.i(i,l)))
return o}return a},
$S:14}
A.B.prototype={
l(){var s=this.b
return++this.a<s.gj(s)},
gt(){return this.b.i(0,this.a)},
$iq:1}
A.ax.prototype={
aM(){return"ChannelOrder."+this.b}}
A.cv.prototype={
S(){return new A.cv(new Uint16Array(A.a0(this.a)))},
gE(){return B.w},
gj(a){return this.a.length},
gD(){return 1},
gK(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.T
r=r!=null?r:A.a1()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.aO(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gC(){var s,r=this.a
if(!B.p.gH(r)){if(0>=r.length)return A.a(r,0)
r=r[0]
s=$.T
s=s!=null?s:A.a1()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
gG(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.T
r=r!=null?r:A.a1()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.T
r=r!=null?r:A.a1()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.T
r=r!=null?r:A.a1()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.T
r=r!=null?r:A.a1()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.T
r=r!=null?r:A.a1()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.T
r=r!=null?r:A.a1()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gP(){return this.gv()/1},
gR(){return this.a.length===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a.length){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.cw.prototype={
S(){return new A.cw(new Float32Array(A.a0(this.a)))},
gE(){return B.t},
gj(a){return this.a.length},
gD(){return 1},
gK(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gC(){var s=this.a
if(!B.y.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gP(){return this.gv()/1},
gR(){var s=this.a,r=s.length
if(r===2)if(!B.y.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.J(this)
return s},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a.length){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.cx.prototype={
S(){return new A.cx(new Float64Array(A.a0(this.a)))},
gE(){return B.u},
gj(a){return this.a.length},
gD(){return 1},
gK(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.i(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gC(){var s=this.a
if(!B.Q.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gP(){return this.gv()/1},
gR(){var s=this.a,r=s.length
if(r===2)if(!B.Q.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.J(this)
return s},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a.length){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.cy.prototype={
S(){return new A.cy(new Int16Array(A.a0(this.a)))},
gE(){return B.G},
gj(a){return this.a.length},
gD(){return 32767},
gK(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.p(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gC(){var s=this.a
if(!B.R.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gP(){return this.gv()/32767},
gR(){var s=this.a,r=s.length
if(r===2)if(!B.R.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.J(this)
return s},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a.length){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.cz.prototype={
S(){return new A.cz(new Int32Array(A.a0(this.a)))},
gE(){return B.H},
gj(a){return this.a.length},
gD(){return 2147483647},
gK(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.p(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gC(){var s=this.a
if(!B.J.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gP(){return this.gv()/2147483647},
gR(){var s=this.a,r=s.length
if(r===2)if(!B.J.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.J(this)
return s},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a.length){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.cA.prototype={
S(){return new A.cA(new Int8Array(A.a0(this.a)))},
gE(){return B.F},
gj(a){return this.a.length},
gD(){return 127},
gK(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.p(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gC(){var s=this.a
if(!B.S.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gP(){return this.gv()/127},
gR(){var s=this.a,r=s.length
if(r===2)if(!B.S.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.J(this)
return s},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a.length){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.cB.prototype={
S(){var s=this.b
s===$&&A.E()
return new A.cB(this.a,s)},
gE(){return B.q},
gD(){return 1},
gK(){return null},
av(a){var s
if(a<this.a){s=this.b
s===$&&A.E()
s=B.a.ah(s,7-a)&1}else s=0
return s},
cX(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.E()
this.b=b!==0?(s|B.a.a6(1,a))>>>0:(s&~(B.a.a6(1,a)&255))>>>0},
i(a,b){return this.av(b)},
m(a,b,c){return this.cX(b,c)},
gC(){return this.av(0)},
gG(){return this.av(this.a===2?0:1)},
gF(){return this.av(this.a===2?0:2)},
gv(){return this.av(this.a===2?1:3)},
gP(){return this.av(this.a===2?1:3)/1},
gR(){return this.a===2?this.av(0):A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1,
gj(a){return this.a}}
A.cC.prototype={
S(){return new A.cC(new Uint16Array(A.a0(this.a)))},
gE(){return B.D},
gj(a){return this.a.length},
gD(){return 65535},
gK(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.p(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gC(){var s=this.a
if(!B.p.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gP(){return this.gv()/65535},
gR(){var s=this.a,r=s.length
if(r===2)if(!B.p.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.J(this)
return s},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a.length){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.cD.prototype={
S(){var s=this.b
s===$&&A.E()
return new A.cD(this.a,s)},
gE(){return B.r},
gD(){return 3},
gK(){return null},
aw(a){var s
if(a<this.a){s=this.b
s===$&&A.E()
s=B.a.ah(s,6-(a<<1>>>0))&3}else s=0
return s},
cY(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.a7,a)
s=B.a7[a]
r=B.b.p(b)
q=this.b
q===$&&A.E()
this.b=(q&s|B.a.a6(r&3,6-(a<<1>>>0)))>>>0},
i(a,b){return this.aw(b)},
m(a,b,c){return this.cY(b,c)},
gC(){return this.aw(0)},
gG(){return this.aw(this.a===2?0:1)},
gF(){return this.aw(this.a===2?0:2)},
gv(){return this.aw(this.a===2?1:3)},
gP(){return this.aw(this.a===2?1:3)/3},
gR(){return this.a===2?this.aw(0):A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1,
gj(a){return this.a}}
A.cE.prototype={
S(){return new A.cE(new Uint32Array(A.a0(this.a)))},
gE(){return B.E},
gj(a){return this.a.length},
gD(){return 4294967295},
gK(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.p(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gC(){var s=this.a
if(!B.N.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
gP(){return this.gv()/4294967295},
gR(){var s=this.a,r=s.length
if(r===2)if(!B.N.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.J(this)
return s},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a.length){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.cF.prototype={
S(){return new A.cF(this.a,new Uint8Array(A.a0(this.b)))},
gE(){return B.v},
gD(){return 15},
gK(){return null},
az(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.a.ah(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.a.ah(s[1],4-((a&1)<<2))&15}}return s},
dm(a,b){var s,r,q,p
if(a>=this.a)return
s=B.a.M(B.b.p(b),0,15)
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
i(a,b){return this.az(b)},
m(a,b,c){return this.dm(b,c)},
gC(){return this.az(0)},
gG(){return this.az(this.a===2?0:1)},
gF(){return this.az(this.a===2?0:2)},
gv(){return this.az(this.a===2?1:3)},
gP(){return this.az(this.a===2?1:3)/15},
gR(){return this.a===2?this.az(0):A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1,
gj(a){return this.a}}
A.cG.prototype={
S(){return new A.cG(new Uint8Array(A.a0(this.a)))},
gE(){return B.k},
gj(a){return this.a.length},
gD(){return 255},
gK(){return null},
i(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
m(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.p(c)
r.$flags&2&&A.i(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gC(){var s=this.a
if(!B.h.gH(s)){if(0>=s.length)return A.a(s,0)
s=s[0]}else s=0
return s},
gG(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gF(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
gP(){return this.gv()/255},
gR(){var s=this.a,r=s.length
if(r===2)if(!B.h.gH(s)){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.J(this)
return s},
gn(a){return new A.B(this)},
L(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===this.a.length){s=b.gB(b)
r=A.l(this,A.h(this).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.cH.prototype={
S(){return new A.cH(this.a)},
gE(){return B.k},
gj(a){return 4},
gD(){return 255},
gK(){return null},
i(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.a.b3((this.a&B.a.dr(255,s))>>>0,s)}else s=0
return s},
m(a,b,c){},
gC(){return this.i(0,0)},
gG(){return this.i(0,1)},
gF(){return this.i(0,2)},
gv(){return this.i(0,3)},
gP(){return this.gv()/255},
gR(){return A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gj(b)===q.gj(q)){s=b.gB(b)
r=A.l(q,A.h(q).h("b.E"))
s=s===A.n(r)}return s},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
$ir:1}
A.dP.prototype={
gv(){return 255},
gP(){return 1},
gj(a){return 3}}
A.a2.prototype={
aM(){return"Format."+this.b}}
A.dT.prototype={
aZ(a){var s=$.le()
if(!s.U(a))return"<unknown>"
return s.i(0,a).a},
q(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.L(s,s.r,s.e,A.h(s).h("L<1>")),q=t.S,p=t.r,o=t.N,n=t.b,m="";r.l();){l=r.d
m+=l+"\n"
k=s.i(0,l)
for(l=k.a,l=new A.L(l,l.r,l.e,A.h(l).h("L<1>"));l.l();){j=l.d
i=k.i(0,j)
m=i==null?m+("\t"+e.aZ(j)+"\n"):m+("\t"+e.aZ(j)+": "+i.q(0)+"\n")}for(l=k.b.a,j=new A.L(l,l.r,l.e,A.h(l).h("L<1>"));j.l();){h=j.d
m+=h+"\n"
if(!l.U(h))l.m(0,h,new A.bj(A.V(q,p),new A.aQ(A.V(o,n))))
g=l.i(0,h)
for(h=g.a,h=new A.L(h,h.r,h.e,A.h(h).h("L<1>"));h.l();){f=h.d
i=g.i(0,f)
m=i==null?m+("\t"+e.aZ(f)+"\n"):m+("\t"+e.aZ(f)+": "+i.q(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
bd(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.Y(19789)
a8.Y(42)
a8.au(8)
s=a6.a
if(s.i(0,"ifd0")==null)s.m(0,"ifd0",new A.bj(A.V(t.S,t.r),new A.aQ(A.V(t.N,t.b))))
r=s.i(0,"ifd1")
q=a6.b
p=q!=null&&!B.h.gH(q)&&r!=null
if(p){r.m(0,513,A.jA(0))
r.m(0,514,A.jA(q.length))}else if(r!=null){o=r.a
o.aq(0,513)
o.aq(0,514)}n=A.c(["ifd0"],t.s)
for(o=new A.L(s,s.r,s.e,A.h(s).h("L<1>"));o.l();){m=o.d
if(m!=="ifd0")B.d.J(n,m)}o=t.N
m=t.S
l=A.V(o,m)
for(k=n.length,j=t.r,i=t.b,h=8,g=0;g<n.length;n.length===k||(0,A.af)(n),++g){f=n[g]
e=s.i(0,f)
e.toString
l.m(0,f,h)
d=e.b.a
if(d.U("exif")){c=new Uint32Array(1)
c[0]=0
e.m(0,34665,new A.aR(c))}else e.a.aq(0,34665)
if(d.U("interop")){c=new Uint32Array(1)
c[0]=0
e.m(0,40965,new A.aR(c))}else e.a.aq(0,40965)
if(d.U("gps")){c=new Uint32Array(1)
c[0]=0
e.m(0,34853,new A.aR(c))}else e.a.aq(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.a8(e,e.r,e.e,A.h(e).h("a8<2>"));e.l();){c=e.d
b=c.gak().a
if(!(b<14))return A.a(B.n,b)
a=B.n[b]*c.gj(c)
if(a>4)h+=a}for(e=new A.L(d,d.r,d.e,A.h(d).h("L<1>")),c=f+".";e.l();){b=e.d
if(!d.U(b))d.m(0,b,new A.bj(A.V(m,j),new A.aQ(A.V(o,i))))
a0=d.i(0,b)
a0.toString
l.m(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.a8(a0,a0.r,a0.e,A.h(a0).h("a8<2>"));b.l();){a0=b.d
a2=a0.gak().a
if(!(a2<14))return A.a(B.n,a2)
a=B.n[a2]*a0.gj(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.i(0,513).aJ(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.i(0,f)
e=a5.b.a
if(e.U("exif")){d=a5.i(0,34665)
d.toString
c=l.i(0,f+".exif")
c.toString
d.aJ(c)}if(e.U("interop")){d=a5.i(0,40965)
d.toString
c=l.i(0,f+".interop")
c.toString
d.aJ(c)}if(e.U("gps")){d=a5.i(0,34853)
d.toString
c=l.i(0,f+".gps")
c.toString
d.aJ(c)}d=l.i(0,f)
d.toString
a6.ck(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.au(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.i(0,n[d])
d.toString
a8.au(d)}a6.cl(a8,a5)
for(d=new A.L(e,e.r,e.e,A.h(e).h("L<1>")),c=f+".";d.l();){b=d.d
if(!e.U(b))e.m(0,b,new A.bj(A.V(m,j),new A.aQ(A.V(o,i))))
a0=e.i(0,b)
a0.toString
b=l.i(0,c+b)
b.toString
a6.ck(a8,a0,b+2+12*a0.a.a+4)
a8.au(0)
a6.cl(a8,a0)}}if(p)a8.cB(q)
a8.b=a7},
ck(a,b,c){var s,r,q,p,o,n,m=b.a
a.Y(m.a)
for(m=new A.L(m,m.r,m.e,A.h(m).h("L<1>"));m.l();){s=m.d
r=b.i(0,s)
r.toString
q=s===273
p=q&&r.gak()===B.x?B.j:r.gak()
o=q&&r.gak()===B.x?1:r.gj(r)
a.Y(s)
a.Y(p.a)
a.au(o)
s=r.gak().a
if(!(s<14))return A.a(B.n,s)
n=B.n[s]*r.gj(r)
if(n<=4){r.bd(a)
while(n<4){a.A(0);++n}}else{a.au(c)
c+=n}}return c},
cl(a,b){var s,r,q
for(s=b.a,s=new A.a8(s,s.r,s.e,A.h(s).h("a8<2>"));s.l();){r=s.d
q=r.gak().a
if(!(q<14))return A.a(B.n,q)
if(B.n[q]*r.gj(r)>4)r.bd(a)}}}
A.dU.prototype={}
A.aQ.prototype={
gH(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.a8(r,r.r,r.e,A.h(r).h("a8<2>"));r.l();){s=r.d
if(!(s.a.a===0&&s.b.gH(0)))return!1}return!0}}
A.bj.prototype={
i(a,b){var s=this.a.i(0,b)
return s},
m(a,b,c){this.a.m(0,b,c)}}
A.aS.prototype={
aM(){return"IfdValueType."+this.b}}
A.c_.prototype={
q(a){return""},
L(a,b){var s=this
if(b==null)return!1
return b instanceof A.c_&&s.gak()===b.gak()&&s.gj(s)===b.gj(b)&&s.gB(s)===b.gB(b)},
gB(a){return 0},
aJ(a){}}
A.aR.prototype={
gak(){return B.j},
gj(a){return this.a.length},
L(a,b){var s,r
if(b==null)return!1
if(b instanceof A.aR){s=this.a
r=b.a
s=s.length===r.length&&A.n(s)===A.n(r)}else s=!1
return s},
gB(a){return A.n(this.a)},
aJ(a){var s=this.a
s.$flags&2&&A.i(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bd(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.au(r[s])},
q(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.z(s)
return s}}
A.eT.prototype={}
A.f5.prototype={
aM(){return"JpegChroma."+this.b}}
A.f6.prototype={
cG(a){a=B.a.p(B.a.M(a,1,100))
if(this.Q===a)return
this.dd(a<50?B.b.aF(5000/a):B.a.aF(200-a*2))
this.Q=a},
dC(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this
if(b3.gbc()<1||b3.gb8()<1||b3.a==null)A.y(A.jB("Cannot encode an empty image"))
s=A.jK(!0)
b2.am(s,216)
b2.am(s,224)
s.Y(16)
s.A(74)
s.A(70)
s.A(73)
s.A(70)
s.A(0)
s.A(1)
s.A(1)
s.A(0)
s.Y(1)
s.Y(1)
s.A(0)
s.A(0)
r=b3.e
b2.dv(s,r==null?b3.e=new A.dT(A.V(t.N,t.b)):r)
b2.du(s)
r=b3.gbc()
q=b3.gb8()
b2.am(s,192)
s.Y(17)
s.A(8)
s.Y(q)
s.Y(r)
s.A(3)
s.A(1)
r=b4===B.a4
s.A(r?17:34)
s.A(0)
s.A(2)
s.A(17)
s.A(1)
s.A(3)
s.A(17)
s.A(1)
b2.dt(s)
b2.am(s,218)
s.Y(12)
s.A(3)
s.A(1)
s.A(0)
s.A(2)
s.A(17)
s.A(3)
s.A(17)
s.A(0)
s.A(63)
s.A(0)
b2.at=b2.as=0
p=b3.gbc()
o=b3.gb8()
if(r){n=new Float32Array(64)
m=new Float32Array(64)
l=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=8)for(g=0;g<p;g+=8){b2.aL(b3,g,h,p,o,n,m,l,B.B)
f=b2.e
f===$&&A.E()
e=b2.r
e===$&&A.E()
k=b2.ag(s,n,r,k,f,e)
e=b2.f
e===$&&A.E()
f=b2.w
f===$&&A.E()
j=b2.ag(s,m,q,j,e,f)
i=b2.ag(s,l,q,i,b2.f,b2.w)}}else{r=t.B
n=J.f3(4,r)
for(d=0;d<4;++d)n[d]=new Float32Array(64)
m=J.f3(4,r)
for(d=0;d<4;++d)m[d]=new Float32Array(64)
l=J.f3(4,r)
for(d=0;d<4;++d)l[d]=new Float32Array(64)
c=new Float32Array(64)
b=new Float32Array(64)
for(r=b2.c,q=b2.d,k=0,j=0,i=0,h=0;h<o;h+=16)for(f=h+8,g=0;g<p;g+=16){e=n[0]
a=m[0]
a0=l[0]
b2.aL(b3,g,h,p,o,e,a,a0,B.B)
a1=g+8
a2=n[1]
a3=m[1]
a4=l[1]
b2.aL(b3,a1,h,p,o,a2,a3,a4,B.B)
a5=n[2]
a6=m[2]
a7=l[2]
b2.aL(b3,g,f,p,o,a5,a6,a7,B.B)
a8=n[3]
a9=m[3]
b0=l[3]
b2.aL(b3,a1,f,p,o,a8,a9,b0,B.B)
b2.c_(c,a,a3,a6,a9)
b2.c_(b,a0,a4,a7,b0)
b0=b2.e
b0===$&&A.E()
a7=b2.r
a7===$&&A.E()
k=b2.ag(s,a8,r,b2.ag(s,a5,r,b2.ag(s,a2,r,b2.ag(s,e,r,k,b0,a7),b2.e,b2.r),b2.e,b2.r),b2.e,b2.r)
a7=b2.f
a7===$&&A.E()
b0=b2.w
b0===$&&A.E()
j=b2.ag(s,c,q,j,a7,b0)
i=b2.ag(s,b,q,i,b2.f,b2.w)}}b1=8-b2.at
b2.ai(s,B.a.a6(1,b1)-1,b1)
b2.am(s,217)
return J.dI(B.h.gI(s.c),0,s.a)},
aL(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
if(a.gE()===B.k){s=a.a
s=(s==null?c:s.gK())==null&&a.gbI()>=3}else s=!1
if(s){s=a.a
this.cT(J.co(s.gI(s)),a.a.ga2(),a.gbI(),b,a0,a1,a2,a3,a4,a5,a6)
return}for(s=this.z,r=a0+1,q=c,p=0;p<64;++p){o=p>>>3
n=a0+o
m=b+(p&7)
if(n>=a2)n-=r+o-a2
if(m>=a1)m-=m-a1+1
l=a.a
q=l==null?c:l.a4(m,n,q)
if(q==null)q=new A.c6()
l=q.gK()
l=l==null?c:l.gE()
k=(l==null?q.gE():l)!==B.k?q.a1(B.k):q
j=B.b.p(k.gC())
i=k.gj(k)<3?j:B.b.p(k.gG())
h=k.gj(k)<3?j:B.b.p(k.gF())
if(k.gj(k)===2||k.gj(k)>3){g=k.gj(k)===2?k.i(0,1)/k.gD():k.gP()
f=1-g
j=B.a.M(B.b.ar(j*g+a6.i(0,0)*f),0,255)
i=B.a.M(B.b.ar(i*g+a6.i(0,1)*f),0,255)
h=B.a.M(B.b.ar(h*g+a6.i(0,2)*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
l=s[j]
e=i+256
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
d=h+512
if(!(d>=0&&d<2048))return A.a(s,d)
d=B.a.u(l+e+s[d],16)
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
l=B.a.u(d+e+s[l],16)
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
d=B.a.u(l+e+s[d],16)
a5.$flags&2&&A.i(a5)
if(!(p<64))return A.a(a5,p)
a5[p]=d-128}},
cT(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.i(0,0),a2=b4.i(0,1),a3=b4.i(0,2)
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
h=B.a.M(B.b.ar(h*d+a1*c),0,255)
f=B.a.M(B.b.ar(f*d+a2*c),0,255)
e=B.a.M(B.b.ar(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
g=a0[h]
b=f+256
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
a=e+512
if(!(a>=0&&a<2048))return A.a(a0,a)
a=B.a.u(g+b+a0[a],16)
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
g=B.a.u(a+b+a0[g],16)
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
a=B.a.u(g+b+a0[a],16)
b3.$flags&2&&A.i(b3)
if(!(n<64))return A.a(b3,n)
b3[n]=a-128}}},
c_(a,b,c,d,e){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=0;r<64;++r){if(r<32)q=B.a.ab(r,8)<4?b:c
else q=B.a.ab(r,8)<4?d:e
p=(B.a.aa(B.a.ab(r,32),8)<<4>>>0)+(B.a.ab(r,4)<<1>>>0)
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
am(a,b){a.A(255)
a.A(b&255)},
dd(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.b.aF((B.aP[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.I[q]
r&2&&A.i(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.b.aF((B.aO[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.I[n]
o&2&&A.i(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.I,i)
f=B.I[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.a8[h]
c=B.a8[g]
l&2&&A.i(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.i(k)
k[i]=1/(f*d*c*8);++i}},
b0(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.fS(l,s)},
de(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.i(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
d7(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
o=d5>0?B.b.p(d5+0.5):B.b.p(d5-0.5)
s.$flags&2&&A.i(s)
s[q]=o}return s},
dv(a,b){var s,r
if(b.gH(0))return
s=A.jK(!1)
b.bd(s)
r=J.dI(B.h.gI(s.c),0,s.a)
this.am(a,225)
a.Y(r.length+8)
a.au(1165519206)
a.Y(0)
a.cB(r)},
du(a){var s,r,q
this.am(a,219)
a.Y(132)
a.A(0)
for(s=this.a,r=0;r<64;++r)a.A(s[r])
a.A(1)
for(s=this.b,q=0;q<64;++q)a.A(s[q])},
dt(a){var s,r,q,p,o,n,m,l
this.am(a,196)
a.Y(418)
a.A(0)
for(s=0;s<16;){++s
a.A(B.af[s])}for(r=0;r<=11;++r)a.A(B.M[r])
a.A(16)
for(q=0;q<16;){++q
a.A(B.a6[q])}for(p=0;p<=161;++p)a.A(B.a9[p])
a.A(1)
for(o=0;o<16;){++o
a.A(B.ac[o])}for(n=0;n<=11;++n)a.A(B.M[n])
a.A(17)
for(m=0;m<16;){++m
a.A(B.aa[m])}for(l=0;l<=161;++l)a.A(B.ad[l])},
ag(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.d7(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.I[r]
p=d[r]
s&2&&A.i(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.ai(a,a2.a[0],a2.b[0])
else{n=B.a.gcq(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.ai(a,q[n],a2.b[n])
e.ai(a,A.lI(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.ai(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.a.u(j,4)
for(h=1;h<=i;++h)e.ai(a,q[240],p[240])
j&=15}g=c[k]
n=B.a.gcq(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.ai(a,q[f],p[f])
e.ai(a,g>0?g:g+B.a.a6(1,n)-1,n)
l=k+1}if(m!==63)e.ai(a,q[0],p[0])
return s},
ai(a,b,c){var s,r,q=this
q.as=(B.a.a6(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.a.ah(q.as,s)&255
a.A(r)
if(r===255)a.A(0)}q.as=(q.as&B.a.a6(1,s)-1)>>>0}}
A.fS.prototype={
gj(a){return this.b}}
A.eY.prototype={
aM(){return"FrameType."+this.b}}
A.cM.prototype={
cN(a,b,c,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.x
B.d.J(d===$?e.x=A.c([],t.cd):d,e)
if(a8>4)throw A.f(A.jB("An Image can only have 1-4 channels."))
if(a8===3)a9=B.P
else if(a8===4)a9=B.O
else{s=a8===1?B.a1:B.a0
a9=s}if(a8===1)a9=B.a1
else if(a8===2)a9=B.a0
else if(a8===3){if(a9!==B.P&&a9!==B.a_)a9=B.P}else if(a8===4)if(a9!==B.X&&a9!==B.O&&a9!==B.Y&&a9!==B.Z)a9=B.O
if(b4<0||a5<0)A.y(A.az("Invalid image dimensions "+b4+"x"+a5,null))
e.c=a6
e.d3(b4,a5,a1,a8,b0)
s=e.a
if(s==null)return
r=J.co(s.gI(s))
q=J.dI(b,c,null)
if(a1===B.q)b2=B.b.ad(b4*a8/8)
else if(a1===B.r){s=B.b.ad(b4*a8/4)
b2=s}else{s=b4*a8
if(a1===B.v)s=B.b.ad(s/2)
else{p=B.aT.i(0,a1)
p.toString
p=s*p
s=p}b2=s}o=e.a.ga2()
n=Math.min(b2,o)
for(m=0,l=0,k=0;k<a5;++k,l+=b2,m+=o)B.h.ac(r,m,m+n,A.m9(q,l,l+n))
if(a8===3&&a9===B.a_)for(s=e.a,s=s.gn(s);s.l();){j=s.gt()
i=j.gC()
j.sC(j.gF())
j.sF(i)}else{s=a8===4
if(s&&a9===B.Y)for(s=e.a,s=s.gn(s);s.l();){j=s.gt()
i=j.gC()
h=j.gG()
g=j.gF()
j.sC(j.gv())
j.sG(g)
j.sF(h)
j.sv(i)}else if(s&&a9===B.Z)for(s=e.a,s=s.gn(s);s.l();){j=s.gt()
i=j.gC()
h=j.gG()
g=j.gF()
j.sC(j.gv())
j.sG(i)
j.sF(h)
j.sv(g)}else if(s&&a9===B.X)for(s=e.a,s=s.gn(s);s.l();){j=s.gt()
i=j.gC()
h=j.gG()
g=j.gF()
f=j.gv()
j.sC(g)
j.sG(h)
j.sF(i)
j.sv(f)}}},
d3(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.b.ad(a*d/8)
r=new A.cN(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ad(a/8)
r=new A.cN(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.b.ad(a*(d<<1>>>0)/8)
r=new A.cP(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ad(a/4)
r=new A.cP(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.b.ad(a*1.5):B.b.ad(a/2)
r=new A.cQ(s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.ad(a/2)
r=new A.cQ(s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.cR(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.cR(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.cO(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.cO(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=new A.e0(new Uint32Array(a*b*d),a,b,d)
break
case 6:q.a=new A.e_(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.dY(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.dZ(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=new A.dV(new Uint16Array(a*b*d),a,b,d)
break
case 10:q.a=new A.dW(new Float32Array(a*b*d),a,b,d)
break
case 11:q.a=new A.dX(new Float64Array(a*b*4*d),a,b,d)
break}},
q(a){var s=this
return"Image("+s.gbc()+", "+s.gb8()+", "+s.gE().b+", "+s.gbI()+")"},
gbc(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gb8(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gE(){var s=this.a
s=s==null?null:s.gE()
return s==null?B.k:s},
gn(a){var s=this.a
return s.gn(s)},
gbI(){var s=this.a
s=s==null?null:s.gK()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s}}
A.a3.prototype={
gK(){return null}}
A.dV.prototype={
gE(){return B.w},
gI(a){return B.p.gI(this.d)},
ga2(){return this.a*this.c*2},
gn(a){return A.jM(this)},
gj(a){return this.d.byteLength},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.bs)||c.d!==this)c=A.jM(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.dW.prototype={
gE(){return B.t},
gI(a){return B.y.gI(this.d)},
gn(a){return A.jN(this)},
gj(a){return this.d.byteLength},
ga2(){return this.a*this.c*4},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.bt)||c.d!==this)c=A.jN(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.dX.prototype={
gE(){return B.u},
gI(a){return B.Q.gI(this.d)},
gj(a){return this.d.byteLength},
gn(a){return A.jO(this)},
ga2(){return this.a*this.c*8},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.bu)||c.d!==this)c=A.jO(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.dY.prototype={
gE(){return B.G},
gI(a){return B.R.gI(this.d)},
gn(a){return A.jP(this)},
gj(a){return this.d.byteLength},
ga2(){return this.a*this.c*2},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.bv)||c.d!==this)c=A.jP(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.dZ.prototype={
gE(){return B.H},
gI(a){return B.J.gI(this.d)},
ga2(){return this.a*this.c*4},
gn(a){return A.jQ(this)},
gj(a){return this.d.byteLength},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.bw)||c.d!==this)c=A.jQ(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.e_.prototype={
gE(){return B.F},
gI(a){return B.S.gI(this.d)},
ga2(){return this.a*this.c},
gn(a){return A.jR(this)},
gj(a){return this.d.byteLength},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.bx)||c.d!==this)c=A.jR(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.cN.prototype={
dY(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.jl()
this.d=s},
gE(){return B.q},
gj(a){var s=this.d
s===$&&A.E()
return s.byteLength},
gD(){var s=this.f
s=s==null?null:s.gD()
return s==null?1:s},
gI(a){var s=this.d
s===$&&A.E()
return B.h.gI(s)},
gn(a){return A.jS(this)},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.by)||c.f!==this)c=A.jS(this)
c.a=a
c.b=b
s=c.f
r=b*s.e
c.e=r
s=a*s.c
c.c=r+B.a.u(s,3)
c.d=s&7
return c},
q(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
ga2(){return this.e},
gK(){return this.f}}
A.cO.prototype={
gE(){return B.D},
gI(a){return B.p.gI(this.d)},
gD(){var s=this.e
s=s==null?null:s.gD()
return s==null?65535:s},
ga2(){return this.a*this.c*2},
gn(a){return A.jT(this)},
gj(a){return this.d.byteLength},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.bz)||c.d!==this)c=A.jT(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gK(){return this.e}}
A.cP.prototype={
dZ(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.jl()
this.d=s},
gE(){return B.r},
gI(a){var s=this.d
s===$&&A.E()
return B.h.gI(s)},
gn(a){return A.jU(this)},
gj(a){var s=this.d
s===$&&A.E()
return s.byteLength},
gD(){var s=this.f
s=s==null?null:s.gD()
return s==null?3:s},
a4(a,b,c){var s,r,q
if(c==null||!(c instanceof A.bA)||c.f!==this)c=A.jU(this)
c.a=a
c.b=b
s=c.gcr()
r=b*c.f.e
c.e=r
q=a*s
c.c=r+B.a.u(q,3)
c.d=q&7
return c},
q(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
ga2(){return this.e},
gK(){return this.f}}
A.e0.prototype={
gE(){return B.E},
gI(a){return B.N.gI(this.d)},
ga2(){return this.a*this.c*4},
gn(a){return A.jV(this)},
gj(a){return this.d.byteLength},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.bB)||c.d!==this)c=A.jV(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.cQ.prototype={
e_(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.jl()
this.d=s},
gE(){return B.v},
gI(a){var s=this.d
s===$&&A.E()
return B.h.gI(s)},
gn(a){return A.jW(this)},
gj(a){var s=this.d
s===$&&A.E()
return s.byteLength},
gD(){var s=this.f
s=s==null?null:s.gD()
return s==null?15:s},
a4(a,b,c){var s,r,q
if(c==null||!(c instanceof A.bC)||c.e!==this)c=A.jW(this)
c.a=a
c.b=b
s=c.e
r=s.c*4
q=s.e
if(r===4)s=b*q+B.a.u(a,1)
else if(r===8)s=b*q+a
else{s=b*q
s=r===16?s+(a<<1>>>0):s+B.a.u(a*r,3)}c.c=s
s=a*r
c.d=r>7?s&4:s&7
return c},
q(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
ga2(){return this.e},
gK(){return this.f}}
A.cR.prototype={
gE(){return B.k},
gI(a){return B.h.gI(this.d)},
ga2(){return this.a*this.c},
gn(a){return A.jX(this)},
gj(a){return this.d.byteLength},
gD(){var s=this.e
s=s==null?null:s.gD()
return s==null?255:s},
a4(a,b,c){var s,r
if(c==null||!(c instanceof A.bD)||c.d!==this)c=A.jX(this)
c.a=a
c.b=b
s=c.d
r=s.c
c.c=b*s.a*r+a*r
return c},
q(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gK(){return this.e}}
A.bs.prototype={
S(){var s=this
return new A.bs(s.a,s.b,s.c,s.d)},
gE(){return B.w},
gj(a){return this.d.c},
gK(){return null},
gD(){return 1},
gt(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.T
r=r!=null?r:A.a1()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.aO(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gC(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.T
r=r!=null?r:A.a1()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sC(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.aO(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gG(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.T
s=s!=null?s:A.a1()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.T
s=s!=null?s:A.a1()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.aO(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.aO(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.T
s=s!=null?s:A.a1()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.T
s=s!=null?s:A.a1()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.aO(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.aO(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.T
s=s!=null?s:A.a1()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.T
s=s!=null?s:A.a1()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.aO(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.aO(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gP(){return this.gv()/1},
gR(){return this.d.c===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.bs){s=A.l(n,A.h(n).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=J.A(b)
r=n.d
q=r.c
if(s.gj(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bt.prototype={
S(){var s=this
return new A.bt(s.a,s.b,s.c,s.d)},
gj(a){return this.d.c},
gK(){return null},
gD(){return 1},
gE(){return B.t},
gt(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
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
gC(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sC(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gG(){var s=this.d,r=s.c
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
sG(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gF(){var s=this.d,r=s.c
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
sF(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gv(){var s=this.d,r=s.c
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
sv(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gP(){return this.gv()/1},
gR(){return this.d.c===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.bt){s=A.l(n,A.h(n).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=J.A(b)
r=n.d
q=r.c
if(s.gj(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bu.prototype={
S(){var s=this
return new A.bu(s.a,s.b,s.c,s.d)},
gj(a){return this.d.c},
gK(){return null},
gD(){return 1},
gE(){return B.u},
gt(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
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
gC(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sC(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.i(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gG(){var s=this.d,r=s.c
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
sG(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gF(){var s=this.d,r=s.c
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
sF(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gv(){var s=this.d,r=s.c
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
sv(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.i(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gP(){return this.gv()/1},
gR(){return this.d.c===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.bu){s=A.l(n,A.h(n).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=J.A(b)
r=n.d
q=r.c
if(s.gj(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bv.prototype={
S(){var s=this
return new A.bv(s.a,s.b,s.c,s.d)},
gj(a){return this.d.c},
gK(){return null},
gD(){return 32767},
gE(){return B.G},
gt(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.p(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gC(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sC(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.p(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gG(){var s=this.d,r=s.c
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
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s=this.d,r=s.c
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
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gv(){var s=this.d,r=s.c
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
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gP(){return this.gv()/32767},
gR(){return this.d.c===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.bv){s=A.l(n,A.h(n).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=J.A(b)
r=n.d
q=r.c
if(s.gj(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bw.prototype={
S(){var s=this
return new A.bw(s.a,s.b,s.c,s.d)},
gj(a){return this.d.c},
gK(){return null},
gD(){return 2147483647},
gE(){return B.H},
gt(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.p(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gC(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sC(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.p(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gG(){var s=this.d,r=s.c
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
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s=this.d,r=s.c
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
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gv(){var s=this.d,r=s.c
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
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gP(){return this.gv()/2147483647},
gR(){return this.d.c===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.bw){s=A.l(n,A.h(n).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=J.A(b)
r=n.d
q=r.c
if(s.gj(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bx.prototype={
S(){var s=this
return new A.bx(s.a,s.b,s.c,s.d)},
gj(a){return this.d.c},
gK(){return null},
gD(){return 127},
gE(){return B.F},
gt(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.p(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gC(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sC(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.p(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gG(){var s=this.d,r=s.c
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
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s=this.d,r=s.c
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
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gv(){var s=this.d,r=s.c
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
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gP(){return this.gv()/127},
gR(){return this.d.c===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.bx){s=A.l(n,A.h(n).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=J.A(b)
r=n.d
q=r.c
if(s.gj(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.by.prototype={
S(){var s=this
return new A.by(s.a,s.b,s.c,s.d,s.e,s.f)},
gj(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gK(){return this.f.f},
gD(){var s=this.f.f
s=s==null?null:s.gD()
return s==null?1:s},
gE(){return B.q},
gt(){return this},
l(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0
r.c=r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.a.u(q,3)}q=r.c
p=p.d
p===$&&A.E()
return q<p.byteLength},
br(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.E()
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.a.ah(s[q],p)&1},
Z(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.br(a):0
else s=r.aX(this.br(0),a)
return s},
aN(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}m=m.d
m===$&&A.E()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.M(B.b.p(b),0,1)
if(!(r>=0&&r<8))return A.a(B.ab,r)
o=B.ab[r]
n=B.a.a6(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
i(a,b){return this.Z(b)},
m(a,b,c){return this.aN(b,c)},
gC(){return this.Z(0)},
sC(a){this.aN(0,a)},
gG(){return this.f.c===2?this.Z(0):this.Z(1)},
sG(a){this.aN(this.f.c===2?0:1,a)},
gF(){return this.f.c===2?this.Z(0):this.Z(2)},
sF(a){this.aN(this.f.c===2?0:2,a)},
gv(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.aY(s.br(0))
else{q=r.c
if(q===2)r=s.Z(1)
else r=q<4?r.gD():s.Z(3)}return r},
sv(a){this.aN(this.f.c===2?1:3,a)},
gP(){return this.gv()/this.f.gD()},
gR(){return this.f.c===2?this.Z(0):A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.by){s=A.l(p,A.h(p).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.A(b)
if(s.gj(b)!==q)return!1
if(p.Z(0)!==s.i(b,0))return!1
if(q>1){if(p.Z(1)!==s.i(b,1))return!1
if(q>2){if(p.Z(2)!==s.i(b,2))return!1
if(q>3)if(p.Z(3)!==s.i(b,3))return!1}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bz.prototype={
S(){var s=this
return new A.bz(s.a,s.b,s.c,s.d)},
gj(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gK(){return this.d.e},
gD(){var s=this.d.e
s=s==null?null:s.gD()
return s==null?65535:s},
gE(){return B.D},
gt(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
a9(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.aX(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
i(a,b){return this.a9(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.p(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gC(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cE(r[s])
r=s}return r},
sC(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.p(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gG(){var s,r=this,q=r.d,p=q.e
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
s=p.cD(q[s])
q=s}return q},
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s,r=this,q=r.d,p=q.e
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
s=p.cC(q[s])
q=s}return q},
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gv(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>3){q=q.d
p=r.c+3
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=q.gD()}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.aY(q[s])
q=s}return q},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gP(){return this.gv()/this.d.gD()},
gR(){return this.d.c===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.bz){s=A.l(p,A.h(p).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.A(b)
if(s.gj(b)!==q)return!1
if(p.a9(0)!==s.i(b,0))return!1
if(q>1){if(p.a9(1)!==s.i(b,1))return!1
if(q>2){if(p.a9(2)!==s.i(b,2))return!1
if(q>3)if(p.a9(3)!==s.i(b,3))return!1}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bA.prototype={
S(){var s=this
return new A.bA(s.a,s.b,s.c,s.d,s.e,s.f)},
gj(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gK(){return this.f.f},
gD(){var s=this.f.f
s=s==null?null:s.gD()
return s==null?3:s},
gE(){return B.r},
gcr(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gt(){return this},
l(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.gcr()
s.d=r&7
s.c=s.e+B.a.u(r,3)}r=s.c
q=q.d
q===$&&A.E()
return r<q.length},
bs(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.E()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.ah(s[r],q)&3},
a_(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.bs(a):0
else s=r.aX(this.bs(0),a)
return s},
aO(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}m=m.d
m===$&&A.E()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.M(B.b.p(b),0,3)
o=B.a.u(r,1)
if(!(o<4))return A.a(B.a5,o)
n=B.a5[o]
o=B.a.a6(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&n|o)>>>0},
i(a,b){return this.a_(b)},
m(a,b,c){return this.aO(b,c)},
gC(){return this.a_(0)},
sC(a){this.aO(0,a)},
gG(){return this.f.c===2?this.a_(0):this.a_(1)},
sG(a){this.aO(this.f.c===2?0:1,a)},
gF(){return this.f.c===2?this.a_(0):this.a_(2)},
sF(a){this.aO(this.f.c===2?0:2,a)},
gv(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.aY(s.bs(0))
else{q=r.c
if(q===2)r=s.a_(1)
else r=q<4?r.gD():s.a_(3)}return r},
sv(a){this.aO(this.f.c===2?1:3,a)},
gP(){return this.gv()/this.f.gD()},
gR(){return this.f.c===2?this.a_(0):A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.bA){s=A.l(p,A.h(p).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.A(b)
if(s.gj(b)!==q)return!1
if(p.a_(0)!==s.i(b,0))return!1
if(q>1){if(p.a_(1)!==s.i(b,1))return!1
if(q>2){if(p.a_(2)!==s.i(b,2))return!1
if(q>3)if(p.a_(3)!==s.i(b,3))return!1}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bB.prototype={
S(){var s=this
return new A.bB(s.a,s.b,s.c,s.d)},
gj(a){return this.d.c},
gK(){return null},
gD(){return 4294967295},
gE(){return B.E},
gt(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
i(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.p(c)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gC(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sC(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.p(a)
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gG(){var s=this.d,r=s.c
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
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s=this.d,r=s.c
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
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gv(){var s=this.d,r=s.c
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
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.p(a)
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gP(){return this.gv()/4294967295},
gR(){return this.d.c===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.bB){s=A.l(n,A.h(n).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=J.A(b)
r=n.d
q=r.c
if(s.gj(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.i(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.i(b,3))return!1}}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bC.prototype={
S(){var s=this
return new A.bC(s.a,s.b,s.c,s.d,s.e)},
gj(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gK(){return this.e.f},
gD(){var s=this.e.f
s=s==null?null:s.gD()
return s==null?15:s},
gE(){return B.v},
gt(){return this},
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
o===$&&A.E()
return s<o.length},
bt(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.E()
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.ah(s[r],q)&15},
a0(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.bt(a):0
else s=r.aX(this.bt(0),a)
return s},
aP(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}m=m.d
m===$&&A.E()
if(!(s>=0&&s<m.length))return A.a(m,s)
q=m[s]
p=B.a.M(B.b.p(b),0,15)
o=r===4?15:240
n=B.a.a6(p,r)
m.$flags&2&&A.i(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(q&o|n)>>>0},
i(a,b){return this.a0(b)},
m(a,b,c){return this.aP(b,c)},
gC(){return this.a0(0)},
sC(a){this.aP(0,a)},
gG(){return this.e.c===2?this.a0(0):this.a0(1)},
sG(a){this.aP(this.e.c===2?0:1,a)},
gF(){return this.e.c===2?this.a0(0):this.a0(2)},
sF(a){this.aP(this.e.c===2?0:2,a)},
gv(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.aY(s.bt(0))
else{q=r.c
if(q===2)r=s.a0(1)
else r=q<4?r.gD():s.a0(3)}return r},
sv(a){this.aP(this.e.c===2?1:3,a)},
gP(){return this.gv()/this.e.gD()},
gR(){return this.e.c===2?this.a0(0):A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.bC){s=A.l(p,A.h(p).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){q=p.e.c
s=J.A(b)
if(s.gj(b)!==q)return!1
if(p.a0(0)!==s.i(b,0))return!1
if(q>1){if(p.a0(1)!==s.i(b,1))return!1
if(q>2){if(p.a0(2)!==s.i(b,2))return!1
if(q>3)if(p.a0(3)!==s.i(b,3))return!1}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.bD.prototype={
S(){var s=this
return new A.bD(s.a,s.b,s.c,s.d)},
gj(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gK(){return this.d.e},
gD(){var s=this.d.e
s=s==null?null:s.gD()
return s==null?255:s},
gE(){return B.k},
gt(){return this},
l(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
a9(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.aX(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
i(a,b){return this.a9(b)},
m(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.p(B.b.M(c,0,255))
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gC(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.cE(r[s])
r=s}return r},
sC(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.p(B.b.M(a,0,255))
q.$flags&2&&A.i(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gG(){var s,r=this,q=r.d,p=q.e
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
s=p.cD(q[s])
q=s}return q},
sG(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(B.b.M(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.p(B.b.M(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gF(){var s,r=this,q=r.d,p=q.e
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
s=p.cC(q[s])
q=s}return q},
sF(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.p(B.b.M(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.p(B.b.M(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gv(){var s,r=this,q=r.d,p=q.e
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
s=p.aY(q[s])
q=s}return q},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.p(B.b.M(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.p(B.b.M(a,0,255))
r.$flags&2&&A.i(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gP(){return this.gv()/this.d.gD()},
gR(){return this.d.c===2?this.gC():A.J(this)},
gn(a){return new A.B(this)},
L(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.bD){s=A.l(p,A.h(p).h("b.E"))
s=A.n(s)
r=A.l(b,A.h(b).h("b.E"))
return s===A.n(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.A(b)
if(s.gj(b)!==q)return!1
if(p.a9(0)!==s.i(b,0))return!1
if(q>1){if(p.a9(1)!==s.i(b,1))return!1
if(q>2){if(p.a9(2)!==s.i(b,2))return!1
if(q>3)if(p.a9(3)!==s.i(b,3))return!1}}return!0}return!1},
gB(a){var s=A.l(this,A.h(this).h("b.E"))
return A.n(s)},
a1(a){return A.au(this,null,a,null)},
$iq:1,
$ir:1,
$im:1}
A.c6.prototype={
S(){return new A.c6()},
gj(a){return 0},
gD(){return 0},
gE(){return B.k},
gK(){return null},
i(a,b){return 0},
m(a,b,c){},
gC(){return 0},
sC(a){},
gG(){return 0},
sG(a){},
gF(){return 0},
sF(a){},
gv(){return 0},
sv(a){},
gP(){return 0},
gR(){return 0},
gt(){return this},
l(){return!1},
L(a,b){if(b==null)return!1
return b instanceof A.c6},
gB(a){return 0},
gn(a){return new A.B(this)},
a1(a){return this},
$iq:1,
$ir:1,
$im:1}
A.eZ.prototype={
q(a){return"ImageException: "+this.a}}
A.fg.prototype={
A(a){var s,r=this,q=r.a
if(q===r.c.length)r.c0(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.i(q)
if(!(s<q.length))return A.a(q,s)
q[s]=a&255},
cB(a){var s,r,q,p=this
t.L.a(a)
s=a.length
r=p.a+s
if(r>p.c.length)p.c0(r)
r=p.c
q=p.a
B.h.ac(r,q,q+s,a)
p.a+=s},
Y(a){var s=this
if(s.b){s.A(B.a.u(a,8)&255)
s.A(a&255)
return}s.A(a&255)
s.A(B.a.u(a,8)&255)},
au(a){var s=this
if(s.b){s.A(B.a.u(a,24)&255)
s.A(B.a.u(a,16)&255)
s.A(B.a.u(a,8)&255)
s.A(a&255)
return}s.A(a&255)
s.A(B.a.u(a,8)&255)
s.A(B.a.u(a,16)&255)
s.A(B.a.u(a,24)&255)},
c0(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.h.ac(q,0,this.a,s)
this.c=q},
gj(a){return this.a}}
A.d8.prototype={}
A.fV.prototype={
i(a,b){var s,r,q=this
if(b<0||b>=q.b.length)throw A.f(B.at)
s=q.c
r=s.i(0,b)
if(r==null){r=q.b
if(!(b>=0&&b<r.length))return A.a(r,b)
r=A.ed(q.a,r[b])
s.m(0,b,r)
s=r}else s=r
return s},
bz(){var s,r,q,p,o,n,m
for(s=this.c,s=new A.a8(s,s.r,s.e,A.h(s).h("a8<2>")),r=t.a,q=t.n;s.l();){p=s.d
o=p.d
if(o!==0){n=p.a
n.k("FPDFDOC_ExitFormFillEnvironment",A.c([o],r),q)
m=n.b.aq(0,o)
if(m!=null)n.k("free",A.c([m],r),q)}p.d=0
o=p.a
o.k("FPDF_CloseDocument",A.c([p.b],r),q)
p=p.c
if(p!==0)o.k("free",A.c([p],r),q)}}}
A.hs.prototype={
$1(a){return A.j(a)+1},
$S:0}
A.ht.prototype={
$0(){return 0},
$S:31}
A.hv.prototype={
$2(a,b){var s,r,q,p=this
t.L.a(a)
t.f5.a(b)
s=J.A(a)
if(s.gH(a))return
r=p.b
q=p.c
if(b==null)A.eK(r,a,q)
else A.bc(A.ec(p.d.a),new A.hA(r,a,b,q),t.P)
B.d.aB(p.e,s.ap(a,new A.hB(p.a),t.S))},
$S:24}
A.hA.prototype={
$1(a){var s,r,q,p=this,o=p.b
A.eK(p.a,o,a)
p.c.$1(a)
s=A.c([],t.t)
for(r=J.A(o),q=0;q<r.gj(o);++q)s.push(q)
A.eK(a,s,p.d)},
$S:15}
A.hB.prototype={
$1(a){var s
A.j(a)
s=this.a.a.i(0,a)
s.toString
return s},
$S:0}
A.hw.prototype={
$2(a,b){var s,r,q,p,o
t.Y.a(a)
t.f8.a(b)
s=A.l(a,A.h(a).h("b.E"))
for(r=A.X(s),q=r.c,r=r.h("bI<1>"),p=0;p<s.length;p+=20){o=new A.bI(s,p,null,r)
o.cO(s,p,null,q)
b.$1(o.dS(0,20).bK(0))}},
$S:23}
A.hx.prototype={
$1(a){var s,r,q,p,o,n
t.Y.a(a)
s=this.a
r=A.c([],t.t)
for(q=J.ao(a),p=q.gn(a),o=this.b;p.l();){n=p.gt()
if(!o.O(0,n))r.push(n)}s.$2(r,null)
this.c.$2(q.cA(a,o.gbC(o)),new A.hz(s))},
$S:26}
A.hz.prototype={
$1(a){t.L.a(a)
this.a.$2(a,new A.hy(a))},
$S:16}
A.hy.prototype={
$1(a){return A.ku(a,this.a.length)},
$S:17}
A.hu.prototype={
$1(a){var s,r
t.L.a(a)
s=A.nx(this.a,a)
r=A.X(a)
B.d.aB(this.b,new A.aj(a,r.h("D(1)").a(new A.hq(s)),r.h("aj<1>")))
this.c.$2(s,new A.hr(s))},
$S:16}
A.hq.prototype={
$1(a){return!J.jo(this.a,A.j(a))},
$S:1}
A.hr.prototype={
$1(a){var s,r,q
for(s=this.a,r=J.A(s),q=0;q<r.gj(s);++q)A.kP(a,q)
A.ku(a,r.gj(s))},
$S:17}
A.hX.prototype={
$1(a){var s,r,q=this.a,p=this.b
A.eK(q,p,a)
s=A.kq(a)
if(s===0)return B.ae
for(r=0;r<p.length;++r)A.kP(a,r)
return A.bc(A.ec(q.a),new A.hW(a,p,s,q),t.L)},
$S:18}
A.hW.prototype={
$1(a){var s,r,q,p,o,n,m=this,l=t.t,k=A.c([],l)
for(s=m.b,r=0;r<s.length;++r)k.push(r)
A.eK(m.a,k,a)
if(A.kq(a)===m.c)return B.ae
l=A.c([],l)
for(k=A.f_(s,0,t.S),s=J.S(k.a),q=k.b,k=new A.ag(s,q,A.h(k).h("ag<1>")),p=m.d;k.l();){o=k.c
o=o>=0?new A.P(q+o,s.gt()):A.y(A.aT())
n=o.b
if(A.jj(A.eL(a,o.a,0,!1),A.eL(p,n,0,!1)))l.push(n)}return l},
$S:18}
A.hL.prototype={
$1(a){var s=this
return s.a.k("FPDF_ImportPagesByIndex",A.c([s.b.b,s.c.b,a,J.ac(s.d),s.e],t.a),t.S)},
$S:0}
A.hF.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.je(p,a))return
s=t.a
r=t.n
p.k("FORM_OnAfterLoadPage",A.c([a,q.gT()],s),r)
p.k("FORM_OnBeforeClosePage",A.c([a,q.gT()],s),r)
this.b.J(0,this.c)},
$S:4}
A.hI.prototype={
$1(a){var s,r={},q=this.a.a
r.a=r.b=r.c=r.d=null
s=this.b
r.d=s.a
r.c=s.b
r.b=s.c
r.a=s.d
A.br(q,16,new A.hH(r,q,a),t.P)
q.k("FPDFPage_SetRotation",A.c([a,B.a.ab(s.e+this.c,4)],t.a),t.n)},
$S:3}
A.hH.prototype={
$1(a){var s,r=this,q=r.b,p=r.c,o=a+4,n=a+8,m=a+12,l=t.a,k=t.S
if(q.k("FPDFPage_GetMediaBox",A.c([p,a,o,n,m],l),k)===0){s=r.a
q.k("FPDFPage_SetMediaBox",A.c([p,s.d,s.c,s.b,s.a],l),t.n)}if(q.k("FPDFPage_GetCropBox",A.c([p,a,o,n,m],l),k)===0){o=r.a
q.k("FPDFPage_SetCropBox",A.c([p,o.d,o.c,o.b,o.a],l),t.n)}},
$S:4}
A.hJ.prototype={
$1(a){return A.iH(this.a.a,a)},
$S:6}
A.hP.prototype={
$1(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a7.a,a4=a7.b,a5=t.a,a6=t.S
if(a3.k("FPDF_GetFormType",A.c([a4],a5),a6)===2)throw A.f(B.au)
s=this.a
r=s.a
q=a3.k("FPDF_GetPageCount",A.c([a4],a5),a6)
p=A.V(a6,a6)
a3=t.t
o=A.c([],a3)
for(n=this.b,m=t.E,l=A.f_(n,0,m),k=J.S(l.a),j=l.b,l=new A.ag(k,j,A.h(l).h("ag<1>"));l.l();){i=l.c
i=i>=0?new A.P(j+i,k.gt()):A.y(A.aT())
h=i.a
g=i.b
if(g.a===0&&!p.U(g.b))p.m(0,g.b,h)
else B.d.J(o,h)}f=A.j5(s,n,o,a7,!1)
for(e=q-1,l=t.n;e>=0;--e)if(!p.U(e))r.k("FPDFPage_Delete",A.c([a4,e],a5),l)
a3=A.c([],a3)
for(e=0;e<q;++e){a4=p.i(0,e)
if(a4!=null)a3.push(a4)}B.d.aB(a3,f)
d=!A.e4(a3.length,a6).ao(0,new A.hO(a3))&&A.mW(a7)
c=A.kD(a7,a3)
b=A.iS(o,a6)
for(a3=A.f_(n,0,m),a4=J.S(a3.a),a5=a3.b,a3=new A.ag(a4,a5,A.h(a3).h("ag<1>")),a6=!d;a3.l();){m=a3.c
m=m>=0?new A.P(a5+m,a4.gt()):A.y(A.aT())
a=m.a
g=m.b
e=g.b
a0=g.c
m=!b.O(0,a)
if(m&&!c.O(0,a)&&B.a.ab(a0,4)===0)continue
a1=s.i(0,g.a)
a2=A.kw(a1,e)
A.j7(a7,a,a2,a0)
if(!m||!c.O(0,a)||a6)continue
if(!A.jj(A.eL(a7,a,a0,!1),A.eL(a1,e,0,!1))){A.nm(s,n,a,a7)
A.j7(a7,a,a2,a0)}}return a7.aI()},
$S:11}
A.hO.prototype={
$1(a){var s
A.j(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]===a},
$S:1}
A.hK.prototype={
$1(a){var s=this.a,r=t.e.a(a).b.index,q=B.m.bg(s,B.m.dO(s," obj",r),r)
return B.m.O(q,"/Parent")&&B.m.O(q,"/Resources")},
$S:48}
A.hN.prototype={
$1(a){return this.a.k("FPDF_MovePages",A.c([this.b.b,a,1,this.c],t.a),t.S)},
$S:0}
A.hR.prototype={
$1(a){return this.a.k("FPDF_MovePages",A.c([this.b.b,a,1,this.c],t.a),t.S)},
$S:0}
A.hG.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b
A.kD(a,A.j5(o,n,A.e4(n.length,t.S),a,!0))
for(n=A.f_(n,0,t.E),s=J.S(n.a),r=n.b,n=new A.ag(s,r,A.h(n).h("ag<1>"));n.l();){q=n.c
q=q>=0?new A.P(r+q,s.gt()):A.y(A.aT())
p=q.b
A.j7(a,q.a,A.kw(o.i(0,p.a),p.b),p.c)}return a.aI()},
$S:11}
A.cL.prototype={}
A.am.prototype={
dG(a){var s,r,q,p,o,n,m,l,k,j,i,h,g={}
t.x.a(a)
g.a=g.b=null
s=this.c
r=s.a
g.b=s.b
g.a=s.c
q=new A.fo(g,this)
p=new A.fp(g,this)
o=J.A(a)
n=q.$1(o.i(a,0))
m=q.$1(o.i(a,0)+o.i(a,2))
l=p.$1(o.i(a,1))
k=r.length
for(;;){j=p.$1(o.i(a,1)+o.i(a,3))
if(typeof j!=="number")return A.ab(j)
if(!(l<j))break
for(j=l*g.b,i=n;i<m;++i){h=(j+i)*4+3
if(!(h>=0&&h<k))return A.a(r,h)
if(r[h]>127)return!0}++l}return!1}}
A.fo.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(0>=q)return A.a(r,0)
s=r[0]
if(2>=q)return A.a(r,2)
r=r[2]
q=this.a.b
return B.a.M(B.b.ar((a-s)/r*q),0,q)},
$S:12}
A.fp.prototype={
$1(a){var s,r=this.b.b,q=r.length
if(1>=q)return A.a(r,1)
s=r[1]
if(3>=q)return A.a(r,3)
r=r[3]
q=this.a.a
return B.a.M(B.b.ar((a-s)/r*q),0,q)},
$S:12}
A.ce.prototype={
gdH(){return""+this.c+":"+this.d},
gdN(){var s=B.i.i(0,this.f)
s.toString
return s},
gaS(){var s,r,q=this,p=q.r
if(p===$){s=q.a
r=s.a.k("FPDFAnnot_GetFormFieldFlags",A.c([s.gT(),q.e],t.a),t.S)
q.r!==$&&A.jk()
q.r=r
p=r}return p},
gbH(){return(this.gaS()&1)!==0||(this.a.a.k("FPDFAnnot_GetFlags",A.c([this.e],t.a),t.S)&64)!==0},
gcu(){var s=B.i.i(0,this.f)
s.toString
return s==="text"&&(this.gaS()&4096)!==0},
gbG(){var s=this.a
return s.a.k("FPDFAnnot_IsChecked",A.c([s.gT(),this.e],t.a),t.S)!==0},
ga8(){var s,r=this,q=r.w
if(q===$){s=A.eg(r.a.a,new A.hd(r))
r.w!==$&&A.jk()
r.w=s
q=s}return q},
gdT(){var s=this.f,r=B.i.i(0,s)
r.toString
if(r!=="checkBox"){s=B.i.i(0,s)
s.toString
s=s==="radioButton"}else s=!0
return s?A.eg(this.a.a,new A.hf(this)):""},
gbJ(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h===$){s=i.f
r=B.i.i(0,s)
r.toString
if(r!=="comboBox"){s=B.i.i(0,s)
s.toString
s=s==="listBox"}else s=!0
if(s){s=A.c([],t.s)
r=i.a
q=r.a
p=i.e
o=t.a
n=t.S
m=r.b
l=0
for(;;){k=r.d
if(k===0){k=r.d=q.aH(m)
if(k===0)A.y(B.o)}if(!(l<q.k("FPDFAnnot_GetOptionCount",A.c([k,p],o),n)))break
s.push(A.eg(q,new A.he(i,l)));++l}j=s}else j=B.aQ
i.x!==$&&A.jk()
h=i.x=j}return h},
gaW(){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.e,r=t.a,q=t.S,p=j.a,o=p.a,n=p.b,m=0;l=j.gbJ(),m<l.length;++m){k=p.d
if(k===0){k=p.d=o.aH(n)
if(k===0)A.y(B.o)}if(o.k("FPDFAnnot_IsOptionSelected",A.c([k,s,m],r),q)!==0){if(!(m<l.length))return A.a(l,m)
return l[m]}}s=j.f
r=B.i.i(0,s)
r.toString
if(r!=="checkBox"){s=B.i.i(0,s)
s.toString
s=s==="radioButton"}else s=!0
if(s)return""
return A.eg(o,new A.hg(j))},
dc(a){return!J.F(A.iX(this.a.a,a,new A.h8(this),t.S),0)},
gc6(){return A.iX(this.a.a,"MaxLen",new A.ha(this),t.I)},
dh(){var s,r,q,p=this
if(p.gbH()||(p.gaS()&8388608)!==0)return null
p.bw(B.m.be("i",5000))
s=p.a
r=s.a
q=A.eg(r,new A.hb(p)).length
r.k("FORM_ForceToKillFocus",A.c([s.gT()],t.a),t.S)
return q>0&&q<5000?q:null},
bn(){var s=this.a
if(s.a.k("FORM_SetFocusedAnnot",A.c([s.gT(),this.e],t.a),t.S)===0)throw A.f(A.a6('The field "'+this.ga8()+'" cannot be filled in.',null))},
bw(a){var s,r,q,p=this
p.bn()
s=p.a
r=s.a
q=t.S
r.k("FORM_SelectAllText",A.c([s.gT(),p.b],t.a),q)
s=A.l(new A.be(a),q)
s.push(0)
A.eh(r,J.co(B.p.gI(new Uint16Array(A.a0(s)))),new A.hc(p),t.H)},
dn(a){var s,r,q,p,o=this
if(o.gbG()===a)return
o.bn()
s=o.a
r=s.a
q=t.a
p=t.S
r.k("FORM_OnChar",A.c([s.gT(),o.b,32,0],q),p)
r.k("FORM_ForceToKillFocus",A.c([s.gT()],q),p)
if(o.gbG()===a)return
throw A.f(A.a6(o.gdN()==="radioButton"&&!a?'One choice of "'+o.ga8()+'" has to stay selected.':'The field "'+o.ga8()+'" cannot be changed.',null))},
cV(a){var s,r,q,p,o,n,m,l,k=this,j="FORM_SetIndexSelected",i=k.gbJ(),h=B.d.aT(i,a)
if(h<0){i=B.i.i(0,k.f)
i.toString
if(i!=="comboBox"||(k.gaS()&262144)===0)throw A.f(A.a6('"'+a+'" is not one of the choices of "'+k.ga8()+'".',null))
return k.cd(a)}k.bn()
if((k.gaS()&2097152)!==0)for(s=k.b,r=t.a,q=t.S,p=k.a,o=p.a,n=p.b,m=0;m<i.length;++m)if(m!==h){l=p.d
if(l===0){l=p.d=o.aH(n)
if(l===0)A.y(B.o)}o.k(j,A.c([l,s,m,0],r),q)}i=k.a
s=i.a
r=t.a
q=t.S
s.k(j,A.c([i.gT(),k.b,h,1],r),q)
s.k("FORM_ForceToKillFocus",A.c([i.gT()],r),q)
if(k.gaW()!==a)throw A.f(A.a6('The field "'+k.ga8()+'" cannot be changed.',null))},
cd(a){var s,r,q,p,o=this,n="\\r\\n|\\r|\\n",m=A.b_("[\u2018\u2019\u201a\u2032]")
m=A.ba(a,m,"'")
s=A.b_("[\u201c\u201d\u201e\u2033]")
m=A.ba(m,s,'"')
s=A.b_("[\u2010-\u2015\u2212]")
m=A.ba(m,s,"-")
s=A.b_("[\xa0\u2000-\u200a\u202f]")
m=A.ba(m,s," ")
s=A.b_("[\xad\u200b\ufeff]")
m=A.ba(m,s,"")
m=A.ba(m,"\u2026","...")
s=A.b_(n)
r=o.gcu()?"\r":" "
q=A.ba(m,s,r)
if(o.gaW()===q)return
p=o.gc6()
if(p!=null&&new A.bG(q).gj(0)>p)throw A.f(A.a6('The field "'+o.ga8()+'" has room for only '+A.z(p)+" characters.",null))
if(!o.cU(q))throw A.f(A.a6('The field "'+o.ga8()+'" cannot show these letters. Put the text on the page instead.',null))
o.bw(q)
m=o.a
m.a.k("FORM_ForceToKillFocus",A.c([m.gT()],t.a),t.S)
m=o.gaW()
s=A.b_(n)
m=A.ba(m,s,"\n")
s=A.b_(n)
if(m!==A.ba(q,s,"\n"))throw A.f(A.a6('The text does not fit in the field "'+o.ga8()+'".',null))},
cU(a){var s,r,q,p=new A.h7()
if(new A.bG(a).aR(0,new A.h2(p)))return!1
s=t.al
r=s.h("aj<b.E>")
q=A.lK(new A.aj(new A.bG(a),s.h("D(b.E)").a(new A.h3(p)),r),r.h("b.E"))
if(q.a===0)return!0
p=new A.h5(this)
return q.ao(0,new A.h4(p.$1(" "),p))}}
A.hd.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.k("FPDFAnnot_GetFormFieldName",A.c([r.gT(),s.e,a,b],t.a),t.S)},
$S:5}
A.hf.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.k("FPDFAnnot_GetFormFieldExportValue",A.c([r.gT(),s.e,a,b],t.a),t.S)},
$S:5}
A.he.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.k("FPDFAnnot_GetOptionLabel",A.c([r.gT(),s.e,this.b,a,b],t.a),t.S)},
$S:5}
A.hg.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.k("FPDFAnnot_GetFormFieldValue",A.c([r.gT(),s.e,a,b],t.a),t.S)},
$S:5}
A.h8.prototype={
$1(a){var s=this.a
return s.a.a.k("FPDFAnnot_HasKey",A.c([s.e,a],t.a),t.S)},
$S:0}
A.ha.prototype={
$1(a){var s=this.a
return A.br(s.a.a,4,new A.h9(s,a),t.I)},
$S:21}
A.h9.prototype={
$1(a){var s,r=this.a,q=r.a.a
if(q.k("FPDFAnnot_GetNumberValue",A.c([r.e,this.b,a],t.a),t.S)===0)return null
s=B.b.p(B.d.gcI(A.iV(q,a,1)))
return s>0?s:null},
$S:21}
A.hb.prototype={
$2(a,b){var s=this.a,r=s.a
return r.a.k("FORM_GetFocusedText",A.c([r.gT(),s.b,a,b],t.a),t.S)},
$S:5}
A.hc.prototype={
$1(a){var s=this.a,r=s.a
return r.a.k("FORM_ReplaceSelection",A.c([r.gT(),s.b,a],t.a),t.n)},
$S:3}
A.h7.prototype={
$1(a){return a<127},
$S:1}
A.h2.prototype={
$1(a){var s
A.j(a)
if(!this.a.$1(a))s=a<160||a>255
else s=!1
return s},
$S:1}
A.h3.prototype={
$1(a){return!this.a.$1(A.j(a))},
$S:1}
A.h5.prototype={
$1(a){var s,r=this.a
r.bw(a)
s=r.a
s.a.k("FORM_ForceToKillFocus",A.c([s.gT()],t.a),t.S)
return A.kO(s,new A.h6(r))},
$S:49}
A.h6.prototype={
$1(a){var s=this.a,r=s.a
return r.a.k("FPDF_FFLDraw",A.c([r.gT(),a,s.b,0,0,600,600,0,0],t.a),t.n)},
$S:3}
A.h4.prototype={
$1(a){return!A.jj(this.a,this.b.$1(A.k0(A.j(a))))},
$S:1}
A.hT.prototype={
$1(a){var s,r,q=this.a,p=q.a
if(!A.je(p,a))return
s=t.a
r=t.n
p.k("FORM_OnAfterLoadPage",A.c([a,q.gT()],s),r)
try{this.b.$1(a)}finally{p.k("FORM_ForceToKillFocus",A.c([q.gT()],s),t.S)
p.k("FORM_OnBeforeClosePage",A.c([a,q.gT()],s),r)}},
$S:3}
A.iG.prototype={
$1(a){var s,r,q="FPDF_GetPageCount",p={},o=A.c([],t.aX),n=a.a,m=a.b,l=t.a,k=t.S
if(n.k("FPDF_GetFormType",A.c([m],l),k)===0)return o
for(s=this.a,r=0;r<n.k(q,A.c([m],l),k);++r)A.jc(a,r,new A.iE(s,a,r,o))
r=p.a=0
for(;;){if(!(r<n.k(q,A.c([m],l),k)&&p.a<o.length))break
A:{s=p.a
if(!(s<o.length))return A.a(o,s)
if(!J.F(o[s].i(0,"page"),r))break A
A.jc(a,r,new A.iF(p,a,r,o))}++r}return o},
$S:33}
A.iE.prototype={
$1(a){var s=this,r=s.a,q=s.c
A.j8(s.b,a,q,new A.iD(r,s.d,q,A.iH(r,a)))},
$S:3}
A.iD.prototype={
$1(a){var s,r,q,p,o,n=this,m=null,l=A.kE(n.a,a.e),k=J.A(l),j=k.gj(l)===4,i=m,h=m,g=m
if(j){s=k.i(l,0)
i=k.i(l,1)
h=k.i(l,2)
g=k.i(l,3)}else s=m
if(!j)throw A.f(A.ad("Pattern matching error"))
k=a.ga8()
j=a.f
r=B.i.i(0,j)
r.toString
q=n.d.ct(s,g,h,i)
p=a.gaW()
o=B.i.i(0,j)
o.toString
if(o!=="checkBox"){j=B.i.i(0,j)
j.toString
j=j==="radioButton"}else j=!0
j=j&&a.gbG()
B.d.J(n.b,A.bo(["id",""+a.c+":"+a.d,"name",k,"kind",r,"page",n.c,"rect",q,"value",p,"isChecked",j,"tickValue",a.gdT(),"options",a.gbJ(),"isReadOnly",a.gbH(),"isMultiline",a.gcu()],t.N,t.X))},
$S:9}
A.iF.prototype={
$1(a){var s=this
A.j8(s.b,a,s.c,new A.iC(s.a,s.d))},
$S:3}
A.iC.prototype={
$1(a){var s=this.b,r=this.a.a++
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=B.i.i(0,a.f)
s.toString
if(s==="text"){s=a.gc6()
if(s==null)s=a.dc("T")?null:a.dh()}else s=null
r.m(0,"maxLength",s)
return s},
$S:9}
A.i8.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=a.a,j=a.b,i=t.a,h=t.S
if(k.k("FPDF_GetFormType",A.c([j],i),h)===2)throw A.f(B.aF)
s=this.a
if(s.length!==0)A.mL(a,s)
a.aE()
r=A.V(h,t.W)
for(s=this.b,q=s.length,p=t.d,o=0;o<s.length;s.length===q||(0,A.af)(s),++o){n=s[o]
m=n.a
if(m<0||m>=k.k("FPDF_GetPageCount",A.c([j],i),h))A.y(A.a6("There is no page "+(m+1)+" in this PDF.",null))
l=r.i(0,m)
if(l==null){l=A.c([],p)
r.m(0,m,l)
m=l}else m=l
B.d.J(m,n)}r.aG(0,new A.i7(a))
return a.aI()},
$S:11}
A.i7.prototype={
$2(a,b){return A.mA(this.a,A.j(a),t.W.a(b))},
$S:47}
A.hp.prototype={
$1(a){var s=this
A.j8(s.a,a,s.b,new A.ho(s.c,s.d))},
$S:3}
A.ho.prototype={
$1(a){var s,r,q,p,o,n,m=this.a,l=""+a.c+":"+a.d,k=m.i(0,l)
if(k==null||k.c===!1!==this.b)return
try{r=k
if(a.gbH())A.y(A.a6('The field "'+a.ga8()+'" is read-only.',null))
q=r.b
p=r.c
r=a.f
o=B.i.i(0,r)
o.toString
if(o!=="checkBox"){o=B.i.i(0,r)
o.toString
o=o==="radioButton"}else o=!0
if(o){if(p==null)A.y(A.a6('The field "'+a.ga8()+'" can only be ticked or not.',null))
a.dn(p)}else{if(q==null)A.y(A.a6('The field "'+a.ga8()+'" needs text.',null))
o=B.i.i(0,r)
o.toString
if(o!=="comboBox"){r=B.i.i(0,r)
r.toString
r=r==="listBox"}else r=!0
if(r)a.cV(q)
else a.cd(q)}}catch(n){m=A.bb(n)
if(m instanceof A.G){s=m
throw A.f(A.a6(s.a,a.gdH()))}else throw n}m.aq(0,l)},
$S:9}
A.hh.prototype={
$1(a){return A.iH(this.a.a,a)},
$S:6}
A.hi.prototype={
$1(a){return isFinite(A.cf(a))},
$S:36}
A.hj.prototype={
$2$onTop(a,b){var s=this.a
return s.a3(this.b,new A.hk(t.eo.a(a),this.c,b,s),t.H)},
$S:37}
A.hk.prototype={
$1(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null
for(s=J.S(a1.a),r=a1.d,q=!a1.c,p=a1.b,o=t.u,n=r.a;s.l();){m=s.gt()
l=m.b
k=m.c
m=l.length
j=m===4
i=a2
h=a2
g=a2
if(j){if(0>=m)return A.a(l,0)
f=l[0]
if(1>=m)return A.a(l,1)
i=l[1]
if(2>=m)return A.a(l,2)
h=l[2]
if(3>=m)return A.a(l,3)
g=l[3]}else f=a2
if(!j)throw A.f(A.ad("Pattern matching error"))
A.cf(f)
A.cf(i)
A.cf(h)
m=i+A.cf(g)
e=p.bv(f,m)
d=e.a
c=e.b
b=p.bv(f+h,m)
a=p.bv(f,i)
a0=A.c([b.a-d,b.b-c,a.a-d,a.b-c,d,c],o)
if(!q||A.kk(n,a3,p,l,!1).length!==0)A.nT(r,a3,k,a0)
else A.nS(r,a3,k,a0)}if(n.k("FPDFPage_GenerateContent",A.c([a3],t.a),t.S)===0)A.y(B.C)},
$S:3}
A.hl.prototype={
$0(){var s,r,q,p,o=this,n=A.j6(o.a,o.b),m=A.c([],t.d)
for(s=J.S(o.c),r=o.d,q=o.e;s.l();){p=s.gt()
if(!p.c.gdM()&&!A.ks(r,n,q,p.b))m.push(p)}return m},
$S:38}
A.hD.prototype={
$1(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.a,a4=a3.a,a5=a4
for(p=J.S(a2.b),o=t.a,n=t.n,m=t.S,l=a2.w,k=a3.b,j=!a2.r,i=a2.f,h=a2.c,g=a2.d,f=a2.e;p.l();){e=p.gt()
d=A.kk(a5,a6,h,e.b,!0)
c=A.X(d)
b=c.h("aj<1>")
a=A.l(new A.aj(d,c.h("D(1)").a(new A.hC(e,g,f,h)),b),b.h("b.E"))
if(a.length===0)continue
B.d.J(i,e)
if(j)continue
for(e=a.length,a0=0;a0<a.length;a.length===e||(0,A.af)(a),++a0){s=null
s=a[a0].a
r=a5.k("FPDFPage_GetAnnot",A.c([a6,A.j(s)],o),m)
try{d=s
c=r
b=a3.d
if(b===0){b=a3.d=a4.aH(k)
if(b===0)A.y(B.o)}q=new A.ce(a3,a6,l,d,c,a4.k("FPDFAnnot_GetFormFieldType",A.c([b,c],o),m))
d=!1
if(B.i.U(q.f))if(q.gaW().length===0){d=q
c=d.a
b=c.a
a1=c.d
if(a1===0){c=c.d=b.aH(c.b)
if(c===0)A.y(B.o)}else c=a1
d=b.k("FPDFAnnot_IsChecked",A.c([c,d.e],o),m)===0}if(d){d=a5.k("FPDFAnnot_GetFlags",A.c([A.j(r)],o),m)
a5.k("FPDFAnnot_SetFlags",A.c([A.j(r),(d|2)>>>0],o),m)}}finally{a5.k("FPDFPage_CloseAnnot",A.c([A.j(r)],o),n)}}}},
$S:4}
A.hC.prototype={
$1(a){var s=this,r=t.bx.a(a).b
return s.a.dG(r)&&!A.ks(s.b,s.c,s.d,r)},
$S:39}
A.hQ.prototype={
$1(a){var s=this.a
s.k("FPDFAnnot_GetRect",A.c([this.b,a],t.a),t.S)
return A.iV(s,a,4)},
$S:40}
A.hE.prototype={
$1(a){return B.b.p(B.b.M(a,0,600))},
$S:12}
A.G.prototype={
q(a){return this.a}}
A.d9.prototype={}
A.Q.prototype={
gT(){var s,r,q,p,o=this,n=o.d
if(n===0){n=o.a
s=n.b4(512)
r=n.af(s,4)
r.$flags&2&&A.i(r)
if(0>=r.length)return A.a(r,0)
r[0]=2
r=t.a
q=n.k("FPDFDOC_InitFormFillEnvironment",A.c([o.b,s],r),t.S)
p=q===0
if(p)n.k("free",A.c([s],r),t.n)
else n.b.m(0,q,s)
o.d=q
if(p)throw A.f(B.o)
n=q}return n},
aE(){var s,r,q,p,o=this.d
if(o!==0){s=this.a
r=t.a
q=t.n
s.k("FPDFDOC_ExitFormFillEnvironment",A.c([o],r),q)
p=s.b.aq(0,o)
if(p!=null)s.k("free",A.c([p],r),q)}this.d=0},
a3(a,b,c){var s,r,q,p
c.h("0(d)").a(b)
r=this.a
q=t.a
s=r.k("FPDF_LoadPage",A.c([this.b,a],q),t.S)
if(J.F(s,0))throw A.f(A.a6("Page "+(a+1)+" is damaged.",null))
try{p=b.$1(s)
return p}finally{r.k("FPDF_ClosePage",A.c([A.j(s)],q),t.n)}},
aI(){var s=this.a,r=this.b,q=s.cF(r)
if(q==null)throw A.f(B.as)
if(s.k("FPDF_GetFormType",A.c([r],t.a),t.S)===3&&!A.mX(q))throw A.f(B.aG)
return q},
bz(){var s,r,q,p,o=this
o.aE()
s=o.a
r=t.a
q=t.n
s.k("FPDF_CloseDocument",A.c([o.b],r),q)
p=o.c
if(p!==0)s.k("free",A.c([p],r),q)}}
A.ff.prototype={
$1(a){return this.a.k("FPDF_LoadMemDocument64",A.c([this.b,this.c.length,a],t.a),t.S)},
$S:0}
A.iI.prototype={
$1(a){var s,r,q,p,o,n,m,l=null,k=this.a,j=this.b,i=t.a,h=t.S
if(k.k("FPDF_GetPageBoundingBox",A.c([j,a],i),h)===0)throw A.f(B.ax)
s=A.iV(k,a,4)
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
if(!q)throw A.f(A.ad("Pattern matching error"))
return new A.c5(m,n,o,p,B.a.ab(k.k("FPDFPage_GetRotation",A.c([j],i),h),4))},
$S:6}
A.ir.prototype={
$1(a){var s=this.a,r=a.b,q=t.a,p=t.S,o=s.k("FPDF_GetSecurityHandlerRevision",A.c([r],q),p),n=o>=0,m=new A.is(n,s.k("FPDF_GetDocPermissions",A.c([r],q),p)),l=a.a,k=l.k("FPDF_GetPageCount",A.c([r],q),p)
l=l.k("FPDF_GetFormType",A.c([r],q),p)
p=B.a.M(s.k("FPDF_GetSignatureCount",A.c([r],q),p),0,1048576)
s=o>=3
r=m.$1(s?1032:8)
return A.bo(["pageCount",k,"isEncrypted",n,"isDynamicForm",l===2,"certificateSignatures",p,"allowsArranging",r,"allowsFilling",m.$1(s?288:32),"allowsPrinting",m.$1(4),"allowsCopying",m.$1(16)],t.N,t.X)},
$S:41}
A.is.prototype={
$1(a){return!this.a||(this.b&a)!==0},
$S:1}
A.fl.prototype={
gdM(){return A.e4(this.b*this.c,t.S).ao(0,new A.fm(this))}}
A.fm.prototype={
$1(a){var s=this.a.a,r=A.j(a)*4+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]===0},
$S:1}
A.iq.prototype={
$1(a){this.a.a.k("FPDFPage_InsertObject",A.c([this.b,a],t.a),t.n)
return!0},
$S:1}
A.io.prototype={
$1(a){return this.a.k("FPDFAnnot_SetRect",A.c([this.b,a],t.a),t.S)},
$S:0}
A.ip.prototype={
$1(a){return this.a.k("FPDFAnnot_AppendObject",A.c([this.b,a],t.a),t.S)!==0},
$S:1}
A.hU.prototype={
$1(a){var s,r,q,p,o,n=this,m=n.b,l=n.c,k=m.af(a,l),j=!0,i=0,h=n.a
for(;;){r=i
if(typeof r!=="number")return r.bM()
if(!(r<l))break
r=i
q=h.c
p=i
if(typeof p!=="number")return p.V()
p+=2
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.dG(k,r,q[p])
p=i
if(typeof p!=="number")return p.V()
q=h.c
r=i
if(typeof r!=="number")return r.V();++r
if(r>>>0!==r||r>=q.length)return A.a(q,r)
J.dG(k,p+1,q[r])
r=i
if(typeof r!=="number")return r.V()
J.dG(k,r+2,B.h.i(h.c,i))
r=i
if(typeof r!=="number")return r.V()
q=h.c
p=i
if(typeof p!=="number")return p.V()
p+=3
if(p>>>0!==p||p>=q.length)return A.a(q,p)
J.dG(k,r+3,q[p])
if(j){r=h.c
q=i
if(typeof q!=="number")return q.V()
q+=3
if(q>>>0!==q||q>=r.length)return A.a(r,q)
o=r[q]===255}else o=!1
j=o
r=i
if(typeof r!=="number")return r.V()
i=r+4}l=h.b
h=h.a
r=j?3:4
q=t.a
p=t.S
s=m.k("FPDFBitmap_CreateEx",A.c([l,h,r,a,l*4],q),p)
if(J.F(s,0))throw A.f(B.aB)
try{if(m.k("FPDFImageObj_SetBitmap",A.c([0,0,n.d,A.j(s)],q),p)===0)throw A.f(B.L)}finally{m.k("FPDFBitmap_Destroy",A.c([A.j(s)],q),t.n)}},
$S:4}
A.hV.prototype={
$1(a){return this.a.k("FPDFPageObj_SetMatrix",A.c([this.b,a],t.a),t.S)},
$S:0}
A.ij.prototype={
$1(a){return A.kV(this.a,this.b,A.j(a))},
$S:1}
A.ie.prototype={
$1(a){return A.je(this.a,a)},
$S:1}
A.ig.prototype={
$1(a){var s,r,q,p,o=this.a,n=this.b,m=this.c,l=t.S
A.fk(o,A.c([n],t.t),new A.ia(o,a,m),l)
q=t.P
a.a3(0,new A.ib(o),q)
s=a.a3(0,new A.ic(o),t.R)
p=t.a
r=o.k("FPDF_NewXObjectFromPage",A.c([m.b,a.b,0],p),l)
if(J.F(r,0))throw A.f(B.a3)
try{m.a3(n,new A.id(o,r,s),q)}finally{o.k("FPDF_CloseXObject",A.c([A.j(r)],p),t.n)}},
$S:15}
A.ia.prototype={
$1(a){return this.a.k("FPDF_ImportPagesByIndex",A.c([this.b.b,this.c.b,a,1,0],t.a),t.S)},
$S:0}
A.ib.prototype={
$1(a){var s,r,q,p,o,n=this.a
A.kF(n,a,!1)
for(s=t.a,r=t.S,q=n.k("FPDFPage_CountObjects",A.c([a],s),r)-1,p=t.n;q>=0;--q){o=n.k("FPDFPage_GetObject",A.c([a,q],s),r)
if(n.k("FPDFPage_RemoveObject",A.c([a,o],s),r)!==0)n.k("FPDFPageObj_Destroy",A.c([o],s),p)}if(n.k("FPDFPage_GenerateContent",A.c([a],s),r)===0)A.y(B.C)
if(n.k("FPDFPage_Flatten",A.c([a,0],s),r)===0)throw A.f(B.a3)
n.k("FPDFPage_SetRotation",A.c([a,0],s),p)},
$S:4}
A.ic.prototype={
$1(a){return A.iH(this.a,a)},
$S:6}
A.id.prototype={
$1(a){var s,r,q,p,o=this.a
A.kF(o,a,!0)
r=t.a
q=t.S
s=o.k("FPDF_NewFormObjectFromXObject",A.c([this.b],r),q)
p=this.c
A.iW(o,A.c([1,0,0,1,p.a,p.b],t.u),new A.i9(o,s),q)
o.k("FPDFPage_InsertObject",A.c([a,A.j(s)],r),t.n)
if(o.k("FPDFPage_GenerateContent",A.c([a],r),q)===0)A.y(B.C)},
$S:4}
A.i9.prototype={
$1(a){return this.a.k("FPDFPageObj_SetMatrix",A.c([this.b,a],t.a),t.S)},
$S:0}
A.i6.prototype={
$1(a){var s="FPDFPage_GenerateContent",r=this.a,q=t.a,p=t.S,o=r.k("FPDFPageObj_CreateNewRect",A.c([0,0,0,0],q),p),n=t.n
r.k("FPDFPage_InsertObject",A.c([a,o],q),n)
if(r.k(s,A.c([a],q),p)===0)A.y(B.C)
if(r.k("FPDFPage_RemoveObject",A.c([a,o],q),p)!==0)r.k("FPDFPageObj_Destroy",A.c([o],q),n)
if(r.k(s,A.c([a],q),p)===0)A.y(B.C)},
$S:4}
A.iJ.prototype={
$1(a){var s,r
A.j(a)
s=this.a
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=this.b
if(!(a<r.length))return A.a(r,a)
return s===r[a]},
$S:1}
A.i4.prototype={
$1(a){var s=this.b
return A.kO(s,new A.i3(s,a,B.a.ab(-this.a,4),this.c))},
$S:13}
A.i3.prototype={
$1(a){var s=this,r=s.a,q=r.a,p=s.b,o=s.c,n=t.a,m=t.n
q.k("FPDF_RenderPageBitmap",A.c([a,p,0,0,600,600,o,1],n),m)
if(s.d&&q.k("FPDF_GetFormType",A.c([r.b],n),t.S)!==0){q.k("FORM_OnAfterLoadPage",A.c([p,r.gT()],n),m)
q.k("FPDF_FFLDraw",A.c([r.gT(),a,p,0,0,600,600,o,0],n),m)
q.k("FORM_OnBeforeClosePage",A.c([p,r.gT()],n),m)}},
$S:3}
A.i5.prototype={
$1(a){var s,r,q=144e4,p=this.a
B.h.dD(p.af(a,q),0,q,255)
r=t.a
s=p.k("FPDFBitmap_CreateEx",A.c([600,600,3,a,2400],r),t.S)
if(J.F(s,0))throw A.f(B.aI)
try{this.b.$1(s)}finally{p.k("FPDFBitmap_Destroy",A.c([A.j(s)],r),t.n)}return new Uint8Array(A.a0(p.af(a,q)))},
$S:13}
A.c5.prototype={
bv(a,b){var s,r=this
switch(B.a.ab(r.e,4)){case 0:s=new A.P(r.a+a,r.d-b)
break
case 1:s=new A.P(r.a+b,r.b+a)
break
case 2:s=new A.P(r.c-a,r.b+b)
break
default:s=new A.P(r.c-b,r.d-a)
break}return s},
cg(a,b){var s,r=this
switch(B.a.ab(r.e,4)){case 0:s=new A.P(a-r.a,r.d-b)
break
case 1:s=new A.P(b-r.b,a-r.a)
break
case 2:s=new A.P(r.c-a,b-r.b)
break
default:s=new A.P(r.d-b,r.c-a)
break}return s},
ct(a,b,c,d){var s=this.cg(a,b),r=s.a,q=s.b,p=this.cg(c,d),o=p.a,n=p.b,m=r<o?r:o,l=q<n?q:n
return A.c([m,l,Math.abs(r-o),Math.abs(q-n)],t.u)}}
A.ef.prototype={}
A.fj.prototype={
$1(a){var s=this.b
B.h.bN(this.a.af(a,s.length),0,s)
return this.c.$1(a)},
$S(){return this.d.h("0(d)")}}
A.fi.prototype={
$1(a){var s,r,q=this.b
this.a.$2(a,q)
s=J.lj(B.h.gI(new Uint8Array(A.a0(this.c.af(a,q)))),0,B.a.aa(q,2))
r=B.p.aT(s,0)
return A.k5(s,0,r<0?s.length:r)},
$S:43}
A.es.prototype={
k(a,b,c){var s,r,q,p,o
A.nD(c,t.n,"T","_call")
t.bj.a(b)
s=A.cg(this.a.wasmExports)
r=[]
for(q=b.length,p=0;p<b.length;b.length===q||(0,A.af)(b),++p)r.push(b[p])
o=A.ko(s[a].apply(s,r))
return c.a(o==null?null:A.j(o))},
b4(a){var s=this.k("calloc",A.c([a===0?1:a,1],t.a),t.S)
if(s===0)throw A.f(A.ad("Out of memory"))
return s},
af(a,b){return A.jI(t.e9.a(A.cg(this.a.memory).buffer),a,b)},
aH(a){var s,r=this,q=r.b4(512),p=r.af(q,4)
p.$flags&2&&A.i(p)
if(0>=p.length)return A.a(p,0)
p[0]=2
p=t.a
s=r.k("FPDFDOC_InitFormFillEnvironment",A.c([a,q],p),t.S)
if(s===0)r.k("free",A.c([q],p),t.n)
else r.b.m(0,s,q)
return s},
cF(a){var s,r,q,p=this,o=$.eO(),n=new A.ey(o)
o=new A.fy(p,n)
r=p.a
if(typeof o=="function")A.y(A.az("Attempting to rewrap a JS function.",null))
q=function(b,c){return function(d,e,f){return b(c,d,e,f,arguments.length)}}(A.mK,o)
q[$.iK()]=o
s=A.j(r.addFunction(q,"iiii"))
try{o=!J.F(A.fk(p,A.c([1,s],t.t),new A.fx(p,a),t.S),0)?n.cw():null
return o}finally{r.removeFunction(s)}}}
A.fy.prototype={
$3(a,b,c){A.j(a)
this.b.J(0,this.a.af(A.j(b),A.j(c)))
return 1},
$S:44}
A.fx.prototype={
$1(a){return this.a.k("FPDF_SaveAsCopy",A.c([this.b,a,0],t.a),t.S)},
$S:0}
A.iz.prototype={
$1(a){return this.a.J(0,B.W.aD(a))},
$S:45}
A.iy.prototype={
$2(a,b){var s,r=this.a,q=this.b
B.d.J(r,q.gj(q))
s=this.c
s.$1(""+r.length+" 0 obj\n"+a+"\n")
if(b!=null){s.$1("stream\n")
q.J(0,b)
s.$1("\nendstream\n")}s.$1("endobj\n")},
$1(a){return this.$2(a,null)},
$S:46}
A.iw.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=A.kN(A.cg(a).data)
k.toString
s=t.cv.a(k)
r=J.K(s,"id")
try{k=J.K(s,"method")
k.toString
A.b6(k)
m=J.K(s,"request")
m.toString
q=A.o0(this.a,k,t.f.a(m))
p=J.K(q,"value")
k=t.O
o=t.p.b(p)?A.c([A.cg(p.buffer)],k):A.c([],k)
v.G.postMessage(A.jh(A.bo(["id",r,"answer",q],t.N,t.X)),t.a6.a(o))}catch(l){n=A.bb(l)
v.G.postMessage(A.jh(A.bo(["id",r,"crash",A.z(n)],t.N,t.X)),A.c([],t.O))}},
$S:35};(function aliases(){var s=J.aV.prototype
s.cL=s.q
s=A.v.prototype
s.bP=s.a5})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers._static_1,p=hunkHelpers._static_0
s(J,"n2","lH",34)
r(A.bW.prototype,"gbC","O",10)
r(A.bZ.prototype,"gbC","O",10)
q(A,"nA","mb",8)
q(A,"nB","mc",8)
q(A,"nC","md",8)
p(A,"kK","ns",2)
r(A.ay.prototype,"gbC","O",10)
q(A,"kM","mf",0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.t,null)
q(A.t,[A.iP,J.e3,A.dc,J.cr,A.ey,A.b,A.ct,A.H,A.v,A.fn,A.bp,A.cY,A.dh,A.de,A.cJ,A.ag,A.a7,A.b2,A.b4,A.cI,A.bK,A.aG,A.fr,A.fe,A.cK,A.dv,A.aN,A.aW,A.f9,A.L,A.a8,A.cX,A.cU,A.eC,A.eu,A.eo,A.eF,A.fF,A.eI,A.ar,A.eA,A.eH,A.fW,A.ev,A.al,A.ex,A.bJ,A.U,A.ew,A.eD,A.fz,A.dp,A.eB,A.bL,A.dQ,A.cu,A.h0,A.bf,A.fG,A.ee,A.df,A.fH,A.eX,A.aX,A.O,A.eG,A.ek,A.en,A.fd,A.B,A.aQ,A.dU,A.bj,A.c_,A.eT,A.fS,A.eZ,A.fg,A.d8,A.fV,A.cL,A.am,A.ce,A.G,A.d9,A.Q,A.fl,A.c5,A.ef])
q(J.e3,[J.e6,J.cT,J.cV,J.c0,J.c1,J.bl,J.aU])
q(J.cV,[J.aV,J.w,A.aY,A.d3])
q(J.aV,[J.ei,J.b1,J.aC])
r(J.e5,A.dc)
r(J.f4,J.w)
q(J.bl,[J.cS,J.e7])
q(A.b,[A.b3,A.p,A.aE,A.aj,A.aH,A.bk,A.et,A.eE,A.bG,A.cv,A.cw,A.cx,A.cy,A.cz,A.cA,A.cB,A.cC,A.cD,A.cE,A.cF,A.cG,A.cH,A.cM,A.a3,A.bs,A.bt,A.bu,A.bv,A.bw,A.bx,A.by,A.bz,A.bA,A.bB,A.bC,A.bD,A.c6])
q(A.b3,[A.bd,A.dA])
r(A.dk,A.bd)
r(A.dj,A.dA)
r(A.aA,A.dj)
q(A.H,[A.c2,A.aJ,A.e8,A.er,A.el,A.ez,A.dK,A.ap,A.dg,A.eq,A.bH,A.dO])
r(A.c9,A.v)
r(A.be,A.c9)
q(A.p,[A.a4,A.aB,A.bn,A.fa,A.cW,A.dn])
q(A.a4,[A.bI,A.aF,A.dl])
r(A.bg,A.aE)
r(A.bY,A.aH)
r(A.bX,A.bk)
r(A.cc,A.b4)
r(A.P,A.cc)
r(A.aP,A.cI)
q(A.aG,[A.bV,A.du])
q(A.bV,[A.bW,A.bZ])
r(A.d7,A.aJ)
q(A.aN,[A.dM,A.dN,A.ep,A.ik,A.im,A.fC,A.fB,A.hm,A.fQ,A.iu,A.iA,A.iB,A.i0,A.hs,A.hA,A.hB,A.hx,A.hz,A.hy,A.hu,A.hq,A.hr,A.hX,A.hW,A.hL,A.hF,A.hI,A.hH,A.hJ,A.hP,A.hO,A.hK,A.hN,A.hR,A.hG,A.fo,A.fp,A.h8,A.ha,A.h9,A.hc,A.h7,A.h2,A.h3,A.h5,A.h6,A.h4,A.hT,A.iG,A.iE,A.iD,A.iF,A.iC,A.i8,A.hp,A.ho,A.hh,A.hi,A.hj,A.hk,A.hD,A.hC,A.hQ,A.hE,A.ff,A.iI,A.ir,A.is,A.fm,A.iq,A.io,A.ip,A.hU,A.hV,A.ij,A.ie,A.ig,A.ia,A.ib,A.ic,A.id,A.i9,A.i6,A.iJ,A.i4,A.i3,A.i5,A.fj,A.fi,A.fy,A.fx,A.iz,A.iy,A.iw])
q(A.ep,[A.em,A.bU])
q(A.aW,[A.aD,A.dm])
r(A.bm,A.aD)
q(A.dN,[A.il,A.hn,A.hY,A.fR,A.fc,A.hv,A.hw,A.hd,A.hf,A.he,A.hg,A.hb,A.i7])
r(A.c4,A.aY)
q(A.d3,[A.eb,A.Z])
q(A.Z,[A.dq,A.ds])
r(A.dr,A.dq)
r(A.aZ,A.dr)
r(A.dt,A.ds)
r(A.ai,A.dt)
q(A.aZ,[A.cZ,A.d_])
q(A.ai,[A.d0,A.d1,A.d2,A.d4,A.d5,A.d6,A.bq])
r(A.cd,A.ez)
q(A.dM,[A.fD,A.fE,A.fX,A.fI,A.fM,A.fL,A.fK,A.fJ,A.fP,A.fO,A.fN,A.fA,A.hS,A.ht,A.hl])
r(A.di,A.ex)
r(A.cb,A.dm)
r(A.ay,A.du)
q(A.dQ,[A.fZ,A.fY,A.fw])
r(A.dS,A.cu)
r(A.e9,A.dS)
r(A.f8,A.fZ)
r(A.f7,A.fY)
q(A.ap,[A.db,A.e1])
q(A.fG,[A.ax,A.a2,A.aS,A.f5,A.eY])
r(A.dP,A.cH)
r(A.dT,A.aQ)
r(A.aR,A.c_)
r(A.f6,A.eT)
q(A.a3,[A.dV,A.dW,A.dX,A.dY,A.dZ,A.e_,A.cN,A.cO,A.cP,A.e0,A.cQ,A.cR])
r(A.es,A.ef)
s(A.c9,A.b2)
s(A.dA,A.v)
s(A.dq,A.v)
s(A.dr,A.a7)
s(A.ds,A.v)
s(A.dt,A.a7)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{d:"int",u:"double",k:"num",C:"String",D:"bool",O:"Null",o:"List",t:"Object",W:"Map",I:"JSObject"},mangledNames:{},types:["d(d)","D(d)","~()","~(d)","O(d)","d(d,d)","c5(d)","~(@)","~(~())","~(ce)","D(t?)","as(Q)","d(u)","as(d)","t?(t?)","O(Q)","~(o<d>)","~(Q)","o<d>(Q)","O()","O(@)","d?(d)","O(~())","~(b<d>,~(o<d>))","~(o<d>,~(Q)?)","O(@,b0)","~(b<d>)","O(t,b0)","~(d,@)","~(t?,t?)","@(@)","d()","@(@,C)","o<W<C,t?>>(Q)","d(@,@)","~(I)","D(u)","~(b<am>{onTop!D})","o<am>()","D(+(d,o<u>))","o<u>(d)","W<C,t?>(Q)","@(C)","C(d)","d(d,d,d)","~(C)","~(C[as?])","~(d,o<am>)","D(bF)","as(C)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.P&&a.b(c.a)&&b.b(c.b)}}
A.mx(v.typeUniverse,JSON.parse('{"aC":"aV","ei":"aV","b1":"aV","o8":"aY","e6":{"D":[],"x":[]},"cT":{"O":[],"x":[]},"cV":{"I":[]},"aV":{"I":[]},"w":{"o":["1"],"p":["1"],"I":[],"b":["1"],"Y":["1"]},"e5":{"dc":[]},"f4":{"w":["1"],"o":["1"],"p":["1"],"I":[],"b":["1"],"Y":["1"]},"cr":{"q":["1"]},"bl":{"u":[],"k":[],"aq":["k"]},"cS":{"u":[],"d":[],"k":[],"aq":["k"],"x":[]},"e7":{"u":[],"k":[],"aq":["k"],"x":[]},"aU":{"C":[],"aq":["C"],"fh":[],"Y":["@"],"x":[]},"b3":{"b":["2"]},"ct":{"q":["2"]},"bd":{"b3":["1","2"],"b":["2"],"b.E":"2"},"dk":{"bd":["1","2"],"b3":["1","2"],"p":["2"],"b":["2"],"b.E":"2"},"dj":{"v":["2"],"o":["2"],"b3":["1","2"],"p":["2"],"b":["2"]},"aA":{"dj":["1","2"],"v":["2"],"o":["2"],"b3":["1","2"],"p":["2"],"b":["2"],"v.E":"2","b.E":"2"},"c2":{"H":[]},"be":{"v":["d"],"b2":["d"],"o":["d"],"p":["d"],"b":["d"],"v.E":"d","b2.E":"d"},"p":{"b":["1"]},"a4":{"p":["1"],"b":["1"]},"bI":{"a4":["1"],"p":["1"],"b":["1"],"b.E":"1","a4.E":"1"},"bp":{"q":["1"]},"aE":{"b":["2"],"b.E":"2"},"bg":{"aE":["1","2"],"p":["2"],"b":["2"],"b.E":"2"},"cY":{"q":["2"]},"aF":{"a4":["2"],"p":["2"],"b":["2"],"b.E":"2","a4.E":"2"},"aj":{"b":["1"],"b.E":"1"},"dh":{"q":["1"]},"aH":{"b":["1"],"b.E":"1"},"bY":{"aH":["1"],"p":["1"],"b":["1"],"b.E":"1"},"de":{"q":["1"]},"aB":{"p":["1"],"b":["1"],"b.E":"1"},"cJ":{"q":["1"]},"bk":{"b":["+(d,1)"],"b.E":"+(d,1)"},"bX":{"bk":["1"],"p":["+(d,1)"],"b":["+(d,1)"],"b.E":"+(d,1)"},"ag":{"q":["+(d,1)"]},"c9":{"v":["1"],"b2":["1"],"o":["1"],"p":["1"],"b":["1"]},"P":{"cc":[],"b4":[]},"cI":{"W":["1","2"]},"bK":{"q":["1"]},"aP":{"cI":["1","2"],"W":["1","2"]},"bV":{"aG":["1"],"dd":["1"],"p":["1"],"b":["1"]},"bW":{"bV":["1"],"aG":["1"],"dd":["1"],"p":["1"],"b":["1"]},"bZ":{"bV":["1"],"aG":["1"],"dd":["1"],"p":["1"],"b":["1"]},"d7":{"aJ":[],"H":[]},"e8":{"H":[]},"er":{"H":[]},"dv":{"b0":[]},"aN":{"bh":[]},"dM":{"bh":[]},"dN":{"bh":[]},"ep":{"bh":[]},"em":{"bh":[]},"bU":{"bh":[]},"el":{"H":[]},"aD":{"aW":["1","2"],"iR":["1","2"],"W":["1","2"]},"bn":{"p":["1"],"b":["1"],"b.E":"1"},"L":{"q":["1"]},"fa":{"p":["1"],"b":["1"],"b.E":"1"},"a8":{"q":["1"]},"cW":{"p":["aX<1,2>"],"b":["aX<1,2>"],"b.E":"aX<1,2>"},"cX":{"q":["aX<1,2>"]},"bm":{"aD":["1","2"],"aW":["1","2"],"iR":["1","2"],"W":["1","2"]},"cc":{"b4":[]},"cU":{"m3":[],"fh":[]},"eC":{"bF":[],"c3":[]},"et":{"b":["bF"],"b.E":"bF"},"eu":{"q":["bF"]},"eo":{"c3":[]},"eE":{"b":["c3"],"b.E":"c3"},"eF":{"q":["c3"]},"c4":{"aY":[],"I":[],"cs":[],"x":[]},"aY":{"I":[],"cs":[],"x":[]},"d3":{"I":[]},"eI":{"cs":[]},"eb":{"iM":[],"I":[],"x":[]},"Z":{"ah":["1"],"I":[],"Y":["1"]},"aZ":{"v":["u"],"Z":["u"],"o":["u"],"ah":["u"],"p":["u"],"I":[],"Y":["u"],"b":["u"],"a7":["u"]},"ai":{"v":["d"],"Z":["d"],"o":["d"],"ah":["d"],"p":["d"],"I":[],"Y":["d"],"b":["d"],"a7":["d"]},"cZ":{"aZ":[],"eV":[],"v":["u"],"Z":["u"],"o":["u"],"ah":["u"],"p":["u"],"I":[],"Y":["u"],"b":["u"],"a7":["u"],"x":[],"v.E":"u"},"d_":{"aZ":[],"eW":[],"v":["u"],"Z":["u"],"o":["u"],"ah":["u"],"p":["u"],"I":[],"Y":["u"],"b":["u"],"a7":["u"],"x":[],"v.E":"u"},"d0":{"ai":[],"f0":[],"v":["d"],"Z":["d"],"o":["d"],"ah":["d"],"p":["d"],"I":[],"Y":["d"],"b":["d"],"a7":["d"],"x":[],"v.E":"d"},"d1":{"ai":[],"f1":[],"v":["d"],"Z":["d"],"o":["d"],"ah":["d"],"p":["d"],"I":[],"Y":["d"],"b":["d"],"a7":["d"],"x":[],"v.E":"d"},"d2":{"ai":[],"f2":[],"v":["d"],"Z":["d"],"o":["d"],"ah":["d"],"p":["d"],"I":[],"Y":["d"],"b":["d"],"a7":["d"],"x":[],"v.E":"d"},"d4":{"ai":[],"ft":[],"v":["d"],"Z":["d"],"o":["d"],"ah":["d"],"p":["d"],"I":[],"Y":["d"],"b":["d"],"a7":["d"],"x":[],"v.E":"d"},"d5":{"ai":[],"fu":[],"v":["d"],"Z":["d"],"o":["d"],"ah":["d"],"p":["d"],"I":[],"Y":["d"],"b":["d"],"a7":["d"],"x":[],"v.E":"d"},"d6":{"ai":[],"fv":[],"v":["d"],"Z":["d"],"o":["d"],"ah":["d"],"p":["d"],"I":[],"Y":["d"],"b":["d"],"a7":["d"],"x":[],"v.E":"d"},"bq":{"ai":[],"as":[],"v":["d"],"Z":["d"],"o":["d"],"ah":["d"],"p":["d"],"I":[],"Y":["d"],"b":["d"],"a7":["d"],"x":[],"v.E":"d"},"ez":{"H":[]},"cd":{"aJ":[],"H":[]},"al":{"H":[]},"di":{"ex":["1"]},"U":{"bi":["1"]},"dm":{"aW":["1","2"],"W":["1","2"]},"cb":{"dm":["1","2"],"aW":["1","2"],"W":["1","2"]},"dn":{"p":["1"],"b":["1"],"b.E":"1"},"dp":{"q":["1"]},"ay":{"aG":["1"],"dd":["1"],"p":["1"],"b":["1"]},"bL":{"q":["1"]},"v":{"o":["1"],"p":["1"],"b":["1"]},"aW":{"W":["1","2"]},"aG":{"dd":["1"],"p":["1"],"b":["1"]},"du":{"aG":["1"],"dd":["1"],"p":["1"],"b":["1"]},"dS":{"cu":["C","o<d>"]},"e9":{"cu":["C","o<d>"]},"bf":{"aq":["bf"]},"u":{"k":[],"aq":["k"]},"d":{"k":[],"aq":["k"]},"o":{"p":["1"],"b":["1"]},"k":{"aq":["k"]},"bF":{"c3":[]},"C":{"aq":["C"],"fh":[]},"dK":{"H":[]},"aJ":{"H":[]},"ap":{"H":[]},"db":{"H":[]},"e1":{"H":[]},"dg":{"H":[]},"eq":{"H":[]},"bH":{"H":[]},"dO":{"H":[]},"ee":{"H":[]},"df":{"H":[]},"dl":{"a4":["1"],"p":["1"],"b":["1"],"b.E":"1","a4.E":"1"},"eG":{"b0":[]},"bG":{"b":["d"],"b.E":"d"},"ek":{"q":["d"]},"B":{"q":["k"]},"cv":{"r":[],"b":["k"],"b.E":"k"},"cw":{"r":[],"b":["k"],"b.E":"k"},"cx":{"r":[],"b":["k"],"b.E":"k"},"cy":{"r":[],"b":["k"],"b.E":"k"},"cz":{"r":[],"b":["k"],"b.E":"k"},"cA":{"r":[],"b":["k"],"b.E":"k"},"cB":{"r":[],"b":["k"],"b.E":"k"},"cC":{"r":[],"b":["k"],"b.E":"k"},"cD":{"r":[],"b":["k"],"b.E":"k"},"cE":{"r":[],"b":["k"],"b.E":"k"},"cF":{"r":[],"b":["k"],"b.E":"k"},"cG":{"r":[],"b":["k"],"b.E":"k"},"cH":{"r":[],"b":["k"],"b.E":"k"},"dP":{"r":[],"b":["k"],"b.E":"k"},"dT":{"aQ":[]},"aR":{"c_":[]},"cM":{"b":["m"],"b.E":"m"},"a3":{"b":["m"]},"dV":{"a3":[],"b":["m"],"b.E":"m"},"dW":{"a3":[],"b":["m"],"b.E":"m"},"dX":{"a3":[],"b":["m"],"b.E":"m"},"dY":{"a3":[],"b":["m"],"b.E":"m"},"dZ":{"a3":[],"b":["m"],"b.E":"m"},"e_":{"a3":[],"b":["m"],"b.E":"m"},"cN":{"a3":[],"b":["m"],"b.E":"m"},"cO":{"a3":[],"b":["m"],"b.E":"m"},"cP":{"a3":[],"b":["m"],"b.E":"m"},"e0":{"a3":[],"b":["m"],"b.E":"m"},"cQ":{"a3":[],"b":["m"],"b.E":"m"},"cR":{"a3":[],"b":["m"],"b.E":"m"},"bs":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bt":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bu":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bv":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bw":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bx":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"by":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bz":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bA":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bB":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bC":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"bD":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"c6":{"m":[],"r":[],"b":["k"],"q":["m"],"b.E":"k"},"es":{"ef":[]},"f2":{"o":["d"],"p":["d"],"b":["d"]},"as":{"o":["d"],"p":["d"],"b":["d"]},"fv":{"o":["d"],"p":["d"],"b":["d"]},"f0":{"o":["d"],"p":["d"],"b":["d"]},"ft":{"o":["d"],"p":["d"],"b":["d"]},"f1":{"o":["d"],"p":["d"],"b":["d"]},"fu":{"o":["d"],"p":["d"],"b":["d"]},"eV":{"o":["u"],"p":["u"],"b":["u"]},"eW":{"o":["u"],"p":["u"],"b":["u"]},"m":{"r":[],"q":["m"],"b":["k"]}}'))
A.mw(v.typeUniverse,JSON.parse('{"c9":1,"dA":2,"Z":1,"du":1,"dQ":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.b8
return{v:s("al"),J:s("cs"),h:s("iM"),G:s("r"),e8:s("aq<@>"),k:s("bf"),Q:s("p<@>"),C:s("H"),hh:s("cL"),B:s("eV"),gN:s("eW"),Z:s("bh"),D:s("aP<a2,d>"),b:s("bj"),r:s("c_"),dQ:s("f0"),an:s("f1"),gj:s("f2"),eo:s("b<am>"),bM:s("b<u>"),V:s("b<@>"),Y:s("b<d>"),b1:s("w<cL>"),cd:s("w<cM>"),O:s("w<I>"),aX:s("w<W<C,t?>>"),fr:s("w<d8>"),aO:s("w<d9>"),au:s("w<+(d,o<u>)>"),d:s("w<am>"),s:s("w<C>"),u:s("w<u>"),q:s("w<@>"),t:s("w<d>"),a6:s("w<t?>"),a:s("w<k>"),aP:s("Y<@>"),T:s("cT"),m:s("I"),c:s("aC"),aU:s("ah<@>"),aS:s("o<W<C,t?>>"),W:s("o<am>"),x:s("o<u>"),j:s("o<@>"),L:s("o<d>"),bj:s("o<k>"),f:s("W<@,@>"),bS:s("W<d,d>"),eE:s("W<C,t?>"),cv:s("W<t?,t?>"),e9:s("c4"),d4:s("aZ"),eB:s("ai"),bm:s("bq"),P:s("O"),K:s("t"),eI:s("Q"),E:s("d8"),R:s("c5"),gT:s("o9"),bQ:s("+()"),bx:s("+(d,o<u>)"),dL:s("+(d,d)"),e:s("bF"),al:s("bG"),l:s("b0"),N:s("C"),dm:s("x"),eK:s("aJ"),h7:s("ft"),bv:s("fu"),go:s("fv"),p:s("as"),ak:s("b1"),_:s("U<@>"),A:s("cb<t?,t?>"),y:s("D"),bN:s("D(t)"),i:s("u"),z:s("@"),fO:s("@()"),w:s("@(t)"),U:s("@(t,b0)"),S:s("d"),eH:s("bi<O>?"),bX:s("I?"),X:s("t?"),dk:s("C?"),F:s("bJ<@,@>?"),g:s("eB?"),fQ:s("D?"),cD:s("u?"),I:s("d?"),n:s("k?"),f5:s("~(Q)?"),o:s("k"),H:s("~"),M:s("~()"),f8:s("~(o<d>)"),as:s("~(d,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.aK=J.e3.prototype
B.d=J.w.prototype
B.a=J.cS.prototype
B.b=J.bl.prototype
B.m=J.aU.prototype
B.aL=J.aC.prototype
B.aM=J.cV.prototype
B.y=A.cZ.prototype
B.Q=A.d_.prototype
B.R=A.d0.prototype
B.J=A.d1.prototype
B.S=A.d2.prototype
B.p=A.d4.prototype
B.N=A.d5.prototype
B.h=A.bq.prototype
B.ag=J.ei.prototype
B.T=J.b1.prototype
B.ai=new A.cJ(A.b8("cJ<0&>"))
B.U=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aj=function() {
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
B.ao=function(getTagFallback) {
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
B.ak=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.an=function(hooks) {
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
B.am=function(hooks) {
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
B.al=function(hooks) {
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
B.V=function(hooks) { return hooks; }

B.ap=new A.e9()
B.W=new A.f8()
B.aq=new A.ee()
B.z=new A.fn()
B.ar=new A.fw()
B.A=new A.fz()
B.K=new A.eG()
B.O=new A.ax(0,"rgba")
B.X=new A.ax(1,"bgra")
B.Y=new A.ax(2,"abgr")
B.Z=new A.ax(3,"argb")
B.P=new A.ax(4,"rgb")
B.a_=new A.ax(5,"bgr")
B.a0=new A.ax(6,"grayAlpha")
B.a1=new A.ax(7,"red")
B.B=new A.dP(4294967295)
B.as=new A.G("The changed PDF could not be written.",null)
B.at=new A.G("A chosen page has no file.",null)
B.au=new A.G("The pages of this kind of form cannot be changed.",null)
B.a2=new A.G("The picture is not valid.",null)
B.o=new A.G("The form in this PDF could not be opened.",null)
B.av=new A.G("Could not make a new PDF.",null)
B.aw=new A.G("A page is damaged and could not be copied.",null)
B.ax=new A.G("A page has no size.",null)
B.L=new A.G("The picture could not be added.",null)
B.ay=new A.G("A PDF needs at least one page.",null)
B.az=new A.G("The pages could not be put in this order.",null)
B.aA=new A.G("This file is empty.",null)
B.aB=new A.G("The picture is too large.",null)
B.aC=new A.G("The picture has no size on the page.",null)
B.aD=new A.G("This PDF has no fields to fill in.",null)
B.aE=new A.G("The page size is not valid.",null)
B.aF=new A.G("This kind of form cannot be filled in here.",null)
B.aG=new A.G("The form in this PDF is of a kind that cannot be changed.",null)
B.C=new A.G("The page could not be changed.",null)
B.a3=new A.G("The form could not be copied.",null)
B.aH=new A.G("A field to fill in is not in this PDF.",null)
B.aI=new A.G("There is not enough memory.",null)
B.q=new A.a2(0,"uint1")
B.r=new A.a2(1,"uint2")
B.t=new A.a2(10,"float32")
B.u=new A.a2(11,"float64")
B.v=new A.a2(2,"uint4")
B.k=new A.a2(3,"uint8")
B.D=new A.a2(4,"uint16")
B.E=new A.a2(5,"uint32")
B.F=new A.a2(6,"int8")
B.G=new A.a2(7,"int16")
B.H=new A.a2(8,"int32")
B.w=new A.a2(9,"float16")
B.aJ=new A.eY(2,"sequence")
B.c=new A.aS(0,"none")
B.f=new A.aS(2,"ascii")
B.e=new A.aS(3,"short")
B.j=new A.aS(4,"long")
B.l=new A.aS(5,"rational")
B.x=new A.aS(7,"undefined")
B.a4=new A.f5(0,"yuv444")
B.aN=new A.f7(!1)
B.a5=s([252,243,207,63],t.t)
B.a6=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.a7=s([63,207,243,252],t.t)
B.aO=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.M=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.a8=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.u)
B.a9=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.n=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.I=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.aa=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.ab=s([254,253,251,247,239,223,191,127],t.t)
B.ac=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.ad=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.aP=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.aQ=s([],t.s)
B.ae=s([],t.t)
B.aR=s(["/Subtype/Form","/Subtype/Image"],t.s)
B.af=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.i=new A.aP([2,"checkBox",3,"radioButton",4,"comboBox",5,"listBox",6,"text"],A.b8("aP<d,C>"))
B.aS=new A.aP([B.q,1,B.r,3,B.v,15,B.k,255,B.D,65535,B.E,4294967295,B.F,127,B.G,32767,B.H,2147483647,B.w,1,B.t,1,B.u,1],t.D)
B.aT=new A.aP([B.q,1,B.r,1,B.v,1,B.k,1,B.D,2,B.E,4,B.F,1,B.G,2,B.H,4,B.w,2,B.t,4,B.u,8],t.D)
B.ah=new A.bZ([B.w,B.t,B.u],A.b8("bZ<a2>"))
B.aU={}
B.aV=new A.bW(B.aU,0,A.b8("bW<d>"))
B.aW=A.av("cs")
B.aX=A.av("iM")
B.aY=A.av("eV")
B.aZ=A.av("eW")
B.b_=A.av("f0")
B.b0=A.av("f1")
B.b1=A.av("f2")
B.b2=A.av("t")
B.b3=A.av("ft")
B.b4=A.av("fu")
B.b5=A.av("fv")
B.b6=A.av("as")})();(function staticFields(){$.fT=null
$.ak=A.c([],A.b8("w<t>"))
$.jZ=null
$.ju=null
$.jt=null
$.kT=null
$.kJ=null
$.kY=null
$.i2=null
$.it=null
$.jf=null
$.fU=A.c([],A.b8("w<o<t>?>"))
$.ch=null
$.dD=null
$.dE=null
$.ja=!1
$.M=B.A
$.T=null
$.jy=A.me()})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"o7","l1",()=>A.ih("_$dart_dartClosure"))
s($,"o6","iK",()=>A.ih("_$dart_dartClosure_dartJSInterop"))
s($,"om","eO",()=>A.lR(0))
s($,"oq","ld",()=>A.c([new J.e5()],A.b8("w<dc>")))
s($,"ob","l2",()=>A.aK(A.fs({
toString:function(){return"$receiver$"}})))
s($,"oc","l3",()=>A.aK(A.fs({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"od","l4",()=>A.aK(A.fs(null)))
s($,"oe","l5",()=>A.aK(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"oh","l8",()=>A.aK(A.fs(void 0)))
s($,"oi","l9",()=>A.aK(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"og","l7",()=>A.aK(A.k6(null)))
s($,"of","l6",()=>A.aK(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"ok","lb",()=>A.aK(A.k6(void 0)))
s($,"oj","la",()=>A.aK(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"ol","jm",()=>A.ma())
s($,"op","eP",()=>A.eN(B.b2))
s($,"os","le",()=>{var r=null,q="ISOSpeed"
return A.bo([11,A.e("ProcessingSoftware",B.f,r),254,A.e("SubfileType",B.j,1),255,A.e("OldSubfileType",B.j,1),256,A.e("ImageWidth",B.j,1),257,A.e("ImageLength",B.j,1),258,A.e("BitsPerSample",B.e,1),259,A.e("Compression",B.e,1),262,A.e("PhotometricInterpretation",B.e,1),263,A.e("Thresholding",B.e,1),264,A.e("CellWidth",B.e,1),265,A.e("CellLength",B.e,1),266,A.e("FillOrder",B.e,1),269,A.e("DocumentName",B.f,r),270,A.e("ImageDescription",B.f,r),271,A.e("Make",B.f,r),272,A.e("Model",B.f,r),273,A.e("StripOffsets",B.j,r),274,A.e("Orientation",B.e,1),277,A.e("SamplesPerPixel",B.e,1),278,A.e("RowsPerStrip",B.j,1),279,A.e("StripByteCounts",B.j,1),280,A.e("MinSampleValue",B.e,1),281,A.e("MaxSampleValue",B.e,1),282,A.e("XResolution",B.l,1),283,A.e("YResolution",B.l,1),284,A.e("PlanarConfiguration",B.e,1),285,A.e("PageName",B.f,r),286,A.e("XPosition",B.l,1),287,A.e("YPosition",B.l,1),290,A.e("GrayResponseUnit",B.e,1),291,A.e("GrayResponseCurve",B.c,r),292,A.e("T4Options",B.c,r),293,A.e("T6Options",B.c,r),296,A.e("ResolutionUnit",B.e,1),297,A.e("PageNumber",B.e,2),300,A.e("ColorResponseUnit",B.c,r),301,A.e("TransferFunction",B.e,768),305,A.e("Software",B.f,r),306,A.e("DateTime",B.f,r),315,A.e("Artist",B.f,r),316,A.e("HostComputer",B.f,r),317,A.e("Predictor",B.e,1),318,A.e("WhitePoint",B.l,2),319,A.e("PrimaryChromaticities",B.l,6),320,A.e("ColorMap",B.e,r),321,A.e("HalftoneHints",B.e,2),322,A.e("TileWidth",B.j,1),323,A.e("TileLength",B.j,1),324,A.e("TileOffsets",B.j,r),325,A.e("TileByteCounts",B.j,r),326,A.e("BadFaxLines",B.c,r),327,A.e("CleanFaxData",B.c,r),328,A.e("ConsecutiveBadFaxLines",B.c,r),332,A.e("InkSet",B.c,r),333,A.e("InkNames",B.c,r),334,A.e("NumberofInks",B.c,r),336,A.e("DotRange",B.c,r),337,A.e("TargetPrinter",B.f,r),338,A.e("ExtraSamples",B.e,r),339,A.e("SampleFormat",B.e,1),340,A.e("SMinSampleValue",B.c,r),341,A.e("SMaxSampleValue",B.c,r),342,A.e("TransferRange",B.c,r),343,A.e("ClipPath",B.c,r),512,A.e("JPEGProc",B.c,r),513,A.e("JPEGInterchangeFormat",B.c,r),514,A.e("JPEGInterchangeFormatLength",B.c,r),529,A.e("YCbCrCoefficients",B.l,3),530,A.e("YCbCrSubSampling",B.e,1),531,A.e("YCbCrPositioning",B.e,1),532,A.e("ReferenceBlackWhite",B.l,6),700,A.e("ApplicationNotes",B.e,1),18246,A.e("Rating",B.e,1),33421,A.e("CFARepeatPatternDim",B.c,r),33422,A.e("CFAPattern",B.c,r),33423,A.e("BatteryLevel",B.c,r),33432,A.e("Copyright",B.f,r),33434,A.e("ExposureTime",B.l,1),33437,A.e("FNumber",B.l,r),33723,A.e("IPTC-NAA",B.j,1),34665,A.e("ExifOffset",B.c,r),34675,A.e("InterColorProfile",B.c,r),34850,A.e("ExposureProgram",B.e,1),34852,A.e("SpectralSensitivity",B.f,r),34853,A.e("GPSOffset",B.c,r),34855,A.e(q,B.j,1),34856,A.e("OECF",B.c,r),34864,A.e("SensitivityType",B.e,1),34866,A.e("RecommendedExposureIndex",B.j,1),34867,A.e(q,B.j,1),36864,A.e("ExifVersion",B.x,r),36867,A.e("DateTimeOriginal",B.f,r),36868,A.e("DateTimeDigitized",B.f,r),36880,A.e("OffsetTime",B.f,r),36881,A.e("OffsetTimeOriginal",B.f,r),36882,A.e("OffsetTimeDigitized",B.f,r),37121,A.e("ComponentsConfiguration",B.x,r),37122,A.e("CompressedBitsPerPixel",B.c,r),37377,A.e("ShutterSpeedValue",B.c,r),37378,A.e("ApertureValue",B.c,r),37379,A.e("BrightnessValue",B.c,r),37380,A.e("ExposureBiasValue",B.c,r),37381,A.e("MaxApertureValue",B.c,r),37382,A.e("SubjectDistance",B.c,r),37383,A.e("MeteringMode",B.c,r),37384,A.e("LightSource",B.c,r),37385,A.e("Flash",B.c,r),37386,A.e("FocalLength",B.c,r),37396,A.e("SubjectArea",B.c,r),37500,A.e("MakerNote",B.x,r),37510,A.e("UserComment",B.x,r),37520,A.e("SubSecTime",B.c,r),37521,A.e("SubSecTimeOriginal",B.c,r),37522,A.e("SubSecTimeDigitized",B.c,r),40091,A.e("XPTitle",B.c,r),40092,A.e("XPComment",B.c,r),40093,A.e("XPAuthor",B.c,r),40094,A.e("XPKeywords",B.c,r),40095,A.e("XPSubject",B.c,r),40960,A.e("FlashPixVersion",B.c,r),40961,A.e("ColorSpace",B.e,1),40962,A.e("ExifImageWidth",B.e,1),40963,A.e("ExifImageLength",B.e,1),40964,A.e("RelatedSoundFile",B.c,r),40965,A.e("InteroperabilityOffset",B.c,r),41483,A.e("FlashEnergy",B.c,r),41484,A.e("SpatialFrequencyResponse",B.c,r),41486,A.e("FocalPlaneXResolution",B.c,r),41487,A.e("FocalPlaneYResolution",B.c,r),41488,A.e("FocalPlaneResolutionUnit",B.c,r),41492,A.e("SubjectLocation",B.c,r),41493,A.e("ExposureIndex",B.c,r),41495,A.e("SensingMethod",B.c,r),41728,A.e("FileSource",B.c,r),41729,A.e("SceneType",B.c,r),41730,A.e("CVAPattern",B.c,r),41985,A.e("CustomRendered",B.c,r),41986,A.e("ExposureMode",B.c,r),41987,A.e("WhiteBalance",B.c,r),41988,A.e("DigitalZoomRatio",B.c,r),41989,A.e("FocalLengthIn35mmFilm",B.c,r),41990,A.e("SceneCaptureType",B.c,r),41991,A.e("GainControl",B.c,r),41992,A.e("Contrast",B.c,r),41993,A.e("Saturation",B.c,r),41994,A.e("Sharpness",B.c,r),41995,A.e("DeviceSettingDescription",B.c,r),41996,A.e("SubjectDistanceRange",B.c,r),42016,A.e("ImageUniqueID",B.c,r),42032,A.e("CameraOwnerName",B.f,r),42033,A.e("BodySerialNumber",B.f,r),42034,A.e("LensSpecification",B.c,r),42035,A.e("LensMake",B.f,r),42036,A.e("LensModel",B.f,r),42037,A.e("LensSerialNumber",B.f,r),42240,A.e("Gamma",B.l,1),50341,A.e("PrintIM",B.c,r),59932,A.e("Padding",B.c,r),59933,A.e("OffsetSchema",B.c,r),65e3,A.e("OwnerName",B.f,r),65001,A.e("SerialNumber",B.f,r)],t.S,A.b8("dU"))})
s($,"on","jn",()=>A.lN(1))
s($,"oo","lc",()=>A.m8(B.y.gI($.jn())))})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({SharedArrayBuffer:A.aY,ArrayBuffer:A.c4,ArrayBufferView:A.d3,DataView:A.eb,Float32Array:A.cZ,Float64Array:A.d_,Int16Array:A.d0,Int32Array:A.d1,Int8Array:A.d2,Uint16Array:A.d4,Uint32Array:A.d5,Uint8ClampedArray:A.d6,CanvasPixelArray:A.d6,Uint8Array:A.bq})
hunkHelpers.setOrUpdateLeafTags({SharedArrayBuffer:true,ArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.Z.$nativeSuperclassTag="ArrayBufferView"
A.dq.$nativeSuperclassTag="ArrayBufferView"
A.dr.$nativeSuperclassTag="ArrayBufferView"
A.aZ.$nativeSuperclassTag="ArrayBufferView"
A.ds.$nativeSuperclassTag="ArrayBufferView"
A.dt.$nativeSuperclassTag="ArrayBufferView"
A.ai.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$2=function(a,b){return this(a,b)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.iv
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()