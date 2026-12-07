import{At as e,Fn as t,Nt as n,Pt as r,Rt as i,Tt as a,Ut as o,Xt as s,Zt as c,cn as l,dt as u,ft as d,kt as f,ln as p,on as m,un as h,wt as g,yt as _,zt as v}from"./index-uvZVAXvW.js";var y=10*Math.PI/180;function b(e,t,n=new i){let r=new i().makeRotationY(-e);return n.makeRotationX(t).multiply(r)}function x(e){let t=[...e].sort((e,t)=>e[0]-t[0]||e[1]-t[1]);if(t.length<3)return t;let n=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),r=[];for(let e of t){for(;r.length>=2&&n(r[r.length-2],r[r.length-1],e)<=0;)r.pop();r.push(e)}let i=[];for(let e=t.length-1;e>=0;e--){let r=t[e];for(;i.length>=2&&n(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}return[...r.slice(0,-1),...i.slice(0,-1)]}function S(e,t,n){let r=b(t,n),i=e.getAttribute(`position`),a=new p,o=[];for(let e=0;e<i.count;e++)a.fromBufferAttribute(i,e).applyMatrix4(r),o.push([a.x,a.y]);return x(o)}function C(e){if(e.length===0)return{x0:-.5,x1:.5,y0:0,y1:1};let t={x0:1/0,x1:-1/0,y0:1/0,y1:-1/0};for(let[n,r]of e)t.x0=Math.min(t.x0,n),t.x1=Math.max(t.x1,n),t.y0=Math.min(t.y0,r),t.y1=Math.max(t.y1,r);return t}function w(e,t,n,r=32){let[i,a,o,s]=t,c=a-i,l=s-o,u=(t,i,a,o)=>{let s=[0,0],u=0;for(let d=1;d<r;d++){let f=d/r*Math.PI/2,p=Math.cos(f),m=Math.sin(f),h=1/0;for(let[n,r]of e)h=Math.min(h,(n-t)*a*p+(r-i)*o*m);if(h-=n,!(h>0))continue;let g=Math.min(h/p,c/2),_=Math.min(h/m,l/2);g*_>u&&(u=g*_,s=[g/c,_/l])}return s};return[...u(i,o,1,1),...u(a,o,-1,1),...u(i,s,1,-1),...u(a,s,-1,-1)]}function T(e,t){return Math.ceil(e/t)*t}function E(e,t={}){let n=t.texels??256,r=t.pad??8,i=t.maxWidth??2048,a=e.map(e=>{let t=Math.max(1e-6,e.x1-e.x0),a=Math.max(1e-6,e.y1-e.y0),o=Math.min(n/Math.sqrt(t*a),(i-2*r)/t,(i-2*r)/a);return{w:Math.ceil(t*o)+2*r,h:Math.ceil(a*o)+2*r,k:o}}),o=a.map((e,t)=>t).sort((e,t)=>a[t].h-a[e].h||e-t),s=e=>{let t=Array(a.length),n=0,r=0,i=0;for(let s of o){let o=a[s];n+o.w>e&&n>0&&(r+=i,n=0,i=0),t[s]={x:n,y:r,w:o.w,h:o.h,k:o.k},n+=o.w,i=Math.max(i,o.h)}return{width:e,half:T(Math.max(1,r+i),64),slots:t}},c=s(i);for(let e=T(a.reduce((e,t)=>Math.max(e,t.w),1),64);e<i;e+=64){let t=s(e);t.width*t.half<c.width*c.half&&(c=t)}return{width:c.width,height:c.half*2,normalY:c.half,pad:r,slots:c.slots}}function D(e,t,n,r,i){let a=C(e),o=n.pad,s=r/t.k,c=1/Math.cos(i),l=(t.x+o-r)/n.width,u=(t.x+o+(a.x1-a.x0)*t.k+r)/n.width,d=(t.y+o-r)/n.height,f=(t.y+o+(a.y1-a.y0)*t.k+r)/n.height,p=[a.x0-s,a.x1+s,(a.y0-s)*c,(a.y1+s)*c],m=w(e.map(([e,t])=>[e,t*c]),p,s);return{rect:p,uv:[l,u,d,f],cuts:m,elevation:i}}function O(e,n,r=1){let i=e.length,a=new Float32Array(i*4),o=new Float32Array(i*4),s=new Float32Array(i*4),c=new Float32Array(i*4),l=new Float32Array(i*4),d=new Float32Array(i*4),f=t(r),p=new _;for(let t=0;t<i;t++){let r=e[t],i=n[r.kind]??n[0],m=i[Math.min(i.length-1,Math.floor(f()*i.length))],h=f()<.5,g=r.height/100,_=g*(.9+f()*.2);u(a,t*4,r.x,r.y,r.z-15),a[t*4+3]=m.elevation;let[v,y,b,x]=m.rect,[S,C,w,T]=m.uv;o.set(h?[-y*_,-v*_,b*g,x*g]:[v*_,y*_,b*g,x*g],t*4),s.set(h?[C,S,w,T]:[S,C,w,T],t*4);let E=m.cuts;l.set(h?[E[2],E[3],E[0],E[1]]:[E[0],E[1],E[2],E[3]],t*4),d.set(h?[E[6],E[7],E[4],E[5]]:[E[4],E[5],E[6],E[7]],t*4),r.color===void 0?p.setRGB(.82+r.tint*.3,.86+r.tint*7%1*.26,.8+r.tint*3%1*.2):p.setHex(r.color),c.set([p.r,p.g,p.b,h?-1:1],t*4)}return{count:i,base:a,rect:o,uv:s,tint:c,cutBottom:l,cutTop:d}}var k=`
attribute vec4 aBase;
attribute vec4 aRect;
attribute vec4 aUv;
attribute vec4 aTint;
attribute vec4 aCutB;
attribute vec4 aCutT;
uniform float uKeyReach;
varying vec2 vUv;
varying vec4 vTint;
varying float vKeyDim;
varying vec3 vR;
varying vec3 vU;
varying vec3 vZ;
#include <common>
#include <fog_pars_vertex>

void main() {
  vec3 base = (modelMatrix * vec4(aBase.xyz, 1.0)).xyz;
  // Turn about world up to face the camera.
  vec3 toCam = cameraPosition - base;
  toCam.y = 0.0;
  float l = length(toCam);
  vec3 f = l > 1e-4 ? toCam / l : vec3(0.0, 0.0, 1.0);
  vec3 r = vec3(f.z, 0.0, -f.x);
  // The card's octagon: position.xy is a corner (0 or 1 each), z says which edge the vertex lies on
  // (0: the bottom or top edge, moved in along x by the corner's cut; 1: a side, moved along y).
  vec4 cuts = position.y < 0.5 ? aCutB : aCutT;
  vec2 cut = position.x < 0.5 ? cuts.xy : cuts.zw;
  vec2 q = position.xy + (1.0 - 2.0 * position.xy) * cut * vec2(1.0 - position.z, position.z);
  vec3 world = base + r * mix(aRect.x, aRect.y, q.x) + vec3(0.0, mix(aRect.z, aRect.w, q.y), 0.0);
  vUv = vec2(mix(aUv.x, aUv.y, q.x), mix(aUv.z, aUv.w, q.y));
  vTint = aTint;
  // The picture's axes (right, up, toward the viewer: its camera was aBase.w above the horizontal), view space.
  float se = sin(aBase.w);
  float ce = cos(aBase.w);
  mat3 toView = mat3(viewMatrix);
  vR = toView * r;
  vU = toView * (vec3(0.0, ce, 0.0) - f * se);
  vZ = toView * (vec3(0.0, se, 0.0) + f * ce);
  vKeyDim = uKeyReach > 0.0 ? 1.0 - 0.92 * smoothstep(uKeyReach, uKeyReach * 1.8, length(base.xz)) : 1.0;
  vec4 mvPosition = viewMatrix * vec4(world, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,A=`
uniform sampler2D uAtlas;
uniform vec2 uAtlasSize;
uniform float uNormalV;
varying vec2 vUv;
varying vec4 vTint;
varying float vKeyDim;
varying vec3 vR;
varying vec3 vU;
varying vec3 vZ;
#include <common>
#include <fog_pars_fragment>
#include <lights_pars_begin>

void main() {
  vec4 c = texture2D(uAtlas, vUv);
  // Mipmaps average the outline away: lift the alpha with the mip level, then sharpen the cutout.
  vec2 t = vUv * uAtlasSize;
  vec2 dx = dFdx(t);
  vec2 dy = dFdy(t);
  float lod = max(0.0, 0.5 * log2(max(dot(dx, dx), dot(dy, dy))));
  float a = c.a * (1.0 + 0.3 * lod);
  a = clamp((a - 0.5) / max(fwidth(a), 1e-4) + 0.5, 0.0, 1.0);
  if (a < 0.35) discard;
  // Colour is stored as its square root over a clear background: unmix the background, square.
  vec3 albedo = c.rgb / max(c.a, 1e-4);
  albedo = albedo * albedo * vTint.rgb;
  vec4 nt = texture2D(uAtlas, vUv + vec2(0.0, uNormalV));
  vec3 nv = nt.rgb / max(nt.a, 1e-4) * 2.0 - 1.0;
  nv.x *= vTint.w;
  vec3 n = normalize(nv.x * vR + nv.y * vU + nv.z * vZ);
  // Lambert, as the 3D plants: the directional lights, ambient and the hemisphere sky fill.
  vec3 direct = vec3(0.0);
  #if NUM_DIR_LIGHTS > 0
  #pragma unroll_loop_start
  for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
    direct += saturate(dot(n, directionalLights[i].direction)) * directionalLights[i].color;
  }
  #pragma unroll_loop_end
  #endif
  vec3 irradiance = direct * vKeyDim + ambientLightColor;
  #if NUM_HEMI_LIGHTS > 0
  #pragma unroll_loop_start
  for (int i = 0; i < NUM_HEMI_LIGHTS; i++) {
    irradiance += getHemisphereLightIrradiance(hemisphereLights[i], n);
  }
  #pragma unroll_loop_end
  #endif
  gl_FragColor = vec4(albedo * irradiance * RECIPROCAL_PI, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`,j=`
varying vec3 vColor;
varying vec3 vNormal;
void main() {
  #ifdef USE_COLOR
  vColor = color;
  #else
  vColor = vec3(1.0);
  #endif
  vNormal = normalMatrix * normal;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,M=`
uniform float uNormals;
varying vec3 vColor;
varying vec3 vNormal;
void main() {
  gl_FragColor = uNormals > 0.5 ? vec4(normalize(vNormal) * 0.5 + 0.5, 1.0) : vec4(sqrt(max(vColor, vec3(0.0))), 1.0);
}
`,N=null;function P(){let e=e=>new c({vertexShader:j,fragmentShader:M,uniforms:{uNormals:{value:e}},vertexColors:!0});return N??=[e(0),e(1)],N}var F=[0,0,0,1,0,0,1,0,1,1,1,1,1,1,0,0,1,0,0,1,1,0,0,1];function I(e,t){return Array.from({length:t},(n,r)=>r/t*Math.PI*2+e*.61)}function L(t,u,p={}){let x=u.map(e=>e.elevation??p.elevation??y),w=u.map((e,t)=>I(t,Math.max(1,e.views??2))),T=u.flatMap((e,t)=>w[t].map(n=>S(e.geometry,n,x[t]))),j=T.map(C),M=E(j,{texels:p.texels}),N=M.pad/2,L=0,R=O(t,w.map((e,t)=>e.map(()=>D(T[L],M.slots[L++],M,N,x[t]))),p.seed),z=new e;z.setAttribute(`position`,new g(F,3)),z.setIndex([0,1,2,0,2,3,0,3,4,0,4,5,0,5,6,0,6,7]),z.setAttribute(`aBase`,new f(R.base,4)),z.setAttribute(`aRect`,new f(R.rect,4)),z.setAttribute(`aUv`,new f(R.uv,4)),z.setAttribute(`aTint`,new f(R.tint,4)),z.setAttribute(`aCutB`,new f(R.cutBottom,4)),z.setAttribute(`aCutT`,new f(R.cutTop,4)),z.instanceCount=R.count;let B=new a(M.width,M.height);B.minFilter=r,B.magFilter=n,B.generateMipmaps=!0,B.name=`${p.name??`impostors`}:atlas`;let V={...m.merge([d.lights,d.fog]),uAtlas:{value:B},uAtlasSize:{value:new l(M.width,M.height)},uNormalV:{value:M.normalY/M.height},uKeyReach:{value:p.keyReach??0}},H=new c({vertexShader:k,fragmentShader:A,uniforms:V,lights:!0,fog:!0,alphaToCoverage:!0});H.name=`${p.name??`impostors`}:cards`;let U=new v(z,H);U.name=p.name??`impostors`,U.frustumCulled=!1;let W=!1,G=R.count,K=null,q=()=>{W=!1},J=e=>{if(W)return;W=!0,K||(K=e.domElement,K.addEventListener(`webglcontextrestored`,q));let t=new s,n=new o(0,M.width,M.height,0,1,4e3);n.position.set(0,0,2e3);let r=P(),a=0,c=new i;u.forEach((e,n)=>{for(let o of w[n]){let s=j[a],l=M.slots[a++];for(let a of[0,1]){let u=new i().makeTranslation(l.x+M.pad-s.x0*l.k,l.y+M.pad-s.y0*l.k+a*M.normalY,0);u.multiply(c.makeScale(l.k,l.k,l.k)).multiply(b(o,x[n]));let d=new v(e.geometry,r[a]);d.matrixAutoUpdate=!1,d.matrix.copy(u),d.frustumCulled=!1,t.add(d)}}});let l=new h(M.width,M.height,{samples:4,generateMipmaps:!1,depthBuffer:!0}),d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.getClearColor(new _),y=e.getClearAlpha(),S=e.autoClear;if(e.setRenderTarget(l),e.setClearColor(0,0),e.clear(!0,!0,!1),e.autoClear=!1,e.render(t,n),e.autoClear=S,e.setClearColor(g,y),e.setRenderTarget(d,f,m),e.copyTextureToTexture(l.texture,B),l.dispose(),p.disposeSources??!0)for(let e of u)e.geometry.dispose()};return U.onBeforeRender=e=>J(e),{mesh:U,atlas:M,get count(){return G},setCount(e){G=Math.max(0,Math.min(R.count,Math.round(e))),z.instanceCount=G,U.visible=G>0},get baked(){return W},bake:J,dispose(){if(K?.removeEventListener(`webglcontextrestored`,q),z.dispose(),H.dispose(),B.dispose(),p.disposeSources??!0)for(let e of u)e.geometry.dispose()}}}export{L as t};
