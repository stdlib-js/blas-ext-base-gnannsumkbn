"use strict";var j=function(a,r){return function(){try{return r||a((r={exports:{}}).exports,r),r.exports}catch(s){throw (r=0, s)}};};var A=j(function(W,z){
var h=require('@stdlib/math-base-assert-is-nan/dist'),w=require('@stdlib/math-base-special-abs/dist');function I(a,r,s,g,n,b,u,l){var q,o,y,d,e,c,t,v,i,x,k,p,P;if(y=r.data,q=n.data,o=u.data,d=r.accessors[0],e=n.accessors[1],c=u.accessors[1],v=0,t=g,s===0){if(i=d(y,t),h(i)){e(q,b,v),c(o,l,0);return}e(q,b,i*a),c(o,l,a);return}for(k=0,p=0,P=0;P<a;P++)i=d(y,t),h(i)===!1&&(x=v+i,w(v)>=w(i)?k+=v-x+i:k+=i-x+v,v=x,p+=1),t+=s;e(q,b,v+k),c(o,l,p)}z.exports=I
});var R=j(function(Y,E){
var O=require('@stdlib/array-base-arraylike2object/dist'),B=require('@stdlib/math-base-assert-is-nan/dist'),D=require('@stdlib/math-base-special-abs/dist'),J=A();function K(a,r,s,g,n,b,u,l){var q,o,y,d,e,c,t,v,i,x;if(e=0,a<=0){n[b]=e,u[l]=0;return}if(o=O(r),y=O(n),d=O(u),o.accessorProtocol||y.accessorProtocol||d.accessorProtocol){J(a,o,s,g,y,b,d,l);return}if(q=g,s===0){if(B(r[q])){n[b]=e,u[l]=0;return}n[b]=r[q]*a,u[l]=a;return}for(v=0,i=0,x=0;x<a;x++)c=r[q],B(c)===!1&&(t=e+c,D(e)>=D(c)?v+=e-t+c:v+=c-t+e,e=t,i+=1),q+=s;n[b]=e+v,u[l]=i}E.exports=K
});var G=j(function(Z,F){
var L=require('@stdlib/strided-base-stride2offset/dist'),M=R();function Q(a,r,s,g,n){M(a,r,s,L(a,s),g,0,n,0)}F.exports=Q
});var T=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),H=G(),U=R();T(H,"ndarray",U);module.exports=H;
/** @license Apache-2.0 */
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
