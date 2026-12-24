// Shared engine for the five headers: photos, pointer, WebGL helpers, arch shape.
const NP=16,ARCH=1.37,BONE='#efe6d3';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt)),smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const easeIO=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,easeO=x=>1-Math.pow(1-x,3);
const mod=(a,n)=>((a%n)+n)%n;
const IMGS=[],AVG=[];let KN=null;const HEADERS=[];
// the preloader's arch: two circles of radius 1.3 x half-width, straight sides
function archPath(w,h){const a=w/2,R=1.3*a,q=Math.sqrt(R*R-(R-a)*(R-a));return `M0 ${h}L0 ${q}A${R} ${R} 0 0 1 ${a} 0A${R} ${R} 0 0 1 ${w} ${q}L${w} ${h}Z`}
function sdArch(x,y,a,h){x=Math.abs(x);const ys=h-1.2649*a;const d=y>ys?Math.hypot(x+.3*a,y-ys)-1.3*a:x-a;return Math.max(d,-y)}
const GLSL_ARCH=`float arch(vec2 p,float a,float h){p.x=abs(p.x);float ys=h-1.2649*a;float d=p.y>ys?length(vec2(p.x+.3*a,p.y-ys))-1.3*a:p.x-a;return max(d,-p.y);}
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
`;
const FSV=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}`;
const FH=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;
`;
function makeGL(root,{scale=1,aa=false,alpha=false,css=''}={}){
  const c=document.createElement('canvas');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;'+css;root.appendChild(c);
  const gl=c.getContext('webgl2',{antialias:aa,alpha,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)throw Error('webgl2');
  const G=window.GCUR={c,gl,W:0,H:0,w:0,h:0,dpr:1,scale};
  G.fit=()=>{const d=Math.min((window.devicePixelRatio||1)*(root._k||1),2)*G.scale;G.W=root.clientWidth;G.H=root.clientHeight;G.dpr=d;const w=Math.max(2,Math.round(G.W*d)),h=Math.max(2,Math.round(G.H*d));G.w=w;G.h=h;if(w!==c.width||h!==c.height){c.width=w;c.height=h;return true}return false};
  G.prog=(vs,fs,attr=[])=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}attr.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const L={};
    const u=(n,...v)=>{const l=n in L?L[n]:(L[n]=gl.getUniformLocation(p,n));if(!l)return;const f=v[0];if(f&&f.length!==undefined){const k=f.length;k===9?gl.uniformMatrix3fv(l,false,f):k===16&&!v[1]?gl.uniformMatrix4fv(l,false,f):gl['uniform'+(v[1]||k)+'fv'](l,f)}else gl['uniform'+v.length+'f'](l,...v)};
    return{p,u,i:(n,x)=>{const l=n in L?L[n]:(L[n]=gl.getUniformLocation(p,n));l&&gl.uniform1i(l,x)},use(){gl.useProgram(p)}}};
  const qv=gl.createVertexArray(),qb=gl.createBuffer();gl.bindVertexArray(qv);gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  G.quad=()=>{gl.bindVertexArray(qv);gl.drawArrays(gl.TRIANGLES,0,3)};
  G.fs=src=>G.prog(FSV,FH+GLSL_ARCH+src,['p']);
  G.photos=unit=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,10,gl.RGBA8,560,768,NP);IMGS.forEach((im,i)=>gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,560,768,1,gl.RGBA,gl.UNSIGNED_BYTE,im));gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const af=gl.getExtension('EXT_texture_filter_anisotropic');af&&gl.texParameterf(gl.TEXTURE_2D_ARRAY,af.TEXTURE_MAX_ANISOTROPY_EXT,8);return t};
  G.tex=(unit,src,mip=true,t=gl.createTexture())=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);if(src){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);mip&&gl.generateMipmap(gl.TEXTURE_2D)}gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
  // small off-screen picture used for soft shadows
  G.target=(unit,w,h)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,Math.floor(Math.log2(Math.max(w,h)))+1,gl.RGBA8,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    return{t,f,w,h,begin(){gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)},end(){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);gl.viewport(0,0,G.w,G.h)}}};
  G.off=()=>{gl.getExtension('WEBGL_lose_context')?.loseContext();c.remove()};
  return G}
// LUCAS / NDRN as a two-row block, both rows the same width. Returns a canvas (white on clear)
function nameBlock(w,gap=.02){const c=document.createElement('canvas'),x=c.getContext('2d');const rows=['LUCAS','NDRN'],m=rows.map(r=>{x.font='700 200px Asul';const k=x.measureText(r);return{r,l:k.actualBoundingBoxLeft,w:k.actualBoundingBoxLeft+k.actualBoundingBoxRight,a:k.actualBoundingBoxAscent,d:Math.max(0,k.actualBoundingBoxDescent)}});
  const s=m.map(k=>w/k.w),hs=m.map((k,i)=>(k.a+k.d)*s[i]),g=w*gap+w*.035;c.width=Math.ceil(w);c.height=Math.ceil(hs[0]+hs[1]+g);x.fillStyle='#fff';let y=0;m.forEach((k,i)=>{x.font=`700 ${200*s[i]}px Asul`;x.fillText(k.r,k.l*s[i],y+k.a*s[i]);y+=hs[i]+g});return c}
const tag=(root,css,html='')=>{const d=document.createElement('div');d.style.cssText='position:absolute;'+css;d.innerHTML=html;root.appendChild(d);return d};
// open one photograph: the arch grows from where you tapped
function openPhoto(root,i,x,y){const r={width:root.clientWidth,height:root.clientHeight},h=Math.min(r.height*.86,r.width*.86*ARCH),w=h/ARCH;const b=tag(root,'inset:0;z-index:60;background:rgba(6,5,4,0);transition:background .5s;cursor:pointer');const a=tag(b,`left:${r.width/2-w/2}px;top:${r.height/2-h/2}px;width:${w}px;height:${h}px;clip-path:path('${archPath(w,h)}');background:url(img/${String(i).padStart(2,'0')}.jpg) center/cover;transform:translate(${x-r.width/2}px,${y-r.height/2}px) scale(.08);opacity:0;transition:transform .8s cubic-bezier(.2,.9,.2,1),opacity .25s`);b.offsetWidth;b.style.background='rgba(6,5,4,.86)';a.style.transform='none';a.style.opacity=1;b.close=()=>{b.style.background='rgba(6,5,4,0)';a.style.transform=`translate(${x-r.width/2}px,${y-r.height/2}px) scale(.08)`;a.style.opacity=0;b.style.pointerEvents='none';setTimeout(()=>b.remove(),700)};return b}
