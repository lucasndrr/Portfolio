// Banner 1: the photo is a heavy cloth banner hung in the arch, in front of the name. Real cloth: it catches the air, you can grab it, lift it, or pull it down.
HEADERS.push({name:'Banner 1',hint:'Grab the cloth to lift it. Click, or pull it down, and the next one drops in',touch:'Grab the cloth to lift it. Tap, and the next one drops in',make(root){
 const G=makeGL(root,{aa:true}),gl=G.gl;const NX=34,NY=46,N=NX*NY;
 const cloths=[];let lay=null,cur=0,tx=null,size='';
 const bg=G.fs(`in vec2 v;out vec4 o;uniform vec2 uR,uNP,uNS;uniform float uT,uS;uniform vec3 uTint;uniform vec2 uC;uniform sampler2D uN,uSh;
 void main(){vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);vec2 u=p/uR;float sh=textureLod(uSh,vec2(u.x,1.-u.y),1.8).r*.45+textureLod(uSh,vec2(u.x,1.-u.y),3.4).r*.55;
  float no=fbm(p/uS*.006)*.7+fbm(p/uS*.05)*.22+vn(p/uS*.8)*.08;vec3 c=vec3(.034,.029,.024)*(.45+no);
  float lg=exp(-pow(length((p-vec2(uR.x*.36,-uR.y*.02))/vec2(uR.x*.62,uR.y*.95)),2.)*1.3);c*=.30+2.0*lg;
  c+=uTint*.075*exp(-pow(length((p-uC)/vec2(uR.y*.62,uR.y*.7)),2.));
  vec2 t=(p-uNP)/uNS;if(all(greaterThan(t,vec2(0)))&&all(lessThan(t,vec2(1)))){float m=textureLod(uN,t,0.).a;float e=textureLod(uN,t-vec2(.0016,.0022),1.).a;vec3 b=vec3(.80,.73,.60)*(.36+.66*lg)*(.9+.18*fbm(p/uS*.03));c=mix(c,b,m);}
  c*=1.-.90*sh;vec2 q=u*2.-1.;c*=1.-dot(q,q)*.16;c=pow(aces(c*1.3),vec3(1./2.2));c+=(h21(gl_FragCoord.xy+uT)-.5)*.016;o=vec4(c,1);}`);
 const VS=`#version 300 es
 precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aU;uniform vec2 uR;uniform vec4 uM;uniform vec2 uC;out vec3 vN,vP;out vec2 vU;
 void main(){vec3 p=aP;if(uM.x>.5)p.xy+=vec2(uM.y,uM.z)+p.z*vec2(.30,.42);else{float k=1.+p.z/1500.;p.xy=uC+(p.xy-uC)*k;}vN=aN;vP=aP;vU=aU;gl_Position=vec4(p.x/uR.x*2.-1.,1.-p.y/uR.y*2.,-p.z/3000.-uM.w,1);}`;
 const cl=G.prog(VS,FH+GLSL_ARCH+`in vec3 vN,vP;in vec2 vU;out vec4 o;uniform sampler2DArray uP;uniform float uL,uS;uniform vec3 uEye;uniform vec3 uBack;
 void main(){vec2 a=vec2(vU.x-.5,(1.-vU.y)*1.37);float d=arch(a,.5,1.37);float w=fwidth(d);float al=smoothstep(w,-w,d);if(al<.01)discard;
  vec3 n=normalize(vN);bool bk=n.z<0.;if(bk)n=-n;vec3 L=normalize(vec3(-.42,-.62,.66));float df=max(dot(n,L),0.);vec3 V=normalize(uEye-vP);
  vec2 th=vU*vec2(430.,590.);float wv=(sin(th.x*6.283)*.5+.5)*(sin(th.y*6.283)*.5+.5);float fa=clamp(1.-fwidth(th.x)*1.1,0.,1.);
  vec3 c=pow(texture(uP,vec3(vU,uL)).rgb,vec3(2.2));vec3 back=uBack*.5+c*.16;
  if(bk)c=back*.55;
  c*=mix(1.,.72+.5*wv,fa*.7);float hem=smoothstep(-.012,-.016,d)*smoothstep(-.021,-.017,d);
  float lit=.20+1.22*pow(df,1.7);float sheen=pow(1.-max(dot(n,V),0.),3.)*.35;float sp=pow(max(dot(n,normalize(L+V)),0.),14.)*.10;
  c=c*lit+(sp+sheen*df)*mix(vec3(1.),c*3.,.5)*.5;c*=1.-hem*.35;c=pow(aces(c*1.32),vec3(1./2.2));o=vec4(c*al,al);}`);
 const sd=G.prog(VS,FH+GLSL_ARCH+`in vec2 vU;out vec4 o;void main(){if(arch(vec2(vU.x-.5,(1.-vU.y)*1.37),.5,1.37)>0.)discard;o=vec4(1);}`);
 G.photos(0);const S=G.target(2,512,512);
 const idx=[];for(let j=0;j<NY-1;j++)for(let i=0;i<NX-1;i++){const a=j*NX+i;idx.push(a,a+1,a+NX,a+1,a+NX+1,a+NX)}
 const cons=[];const add=(a,b,k)=>cons.push([a,b,k]);for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*NX+i;if(i<NX-1)add(a,a+1,1);if(j<NY-1)add(a,a+NX,1);if(i<NX-1&&j<NY-1){add(a,a+NX+1,.5);add(a+1,a+NX,.5)}if(i<NX-2)add(a,a+2,.22);if(j<NY-2)add(a,a+2*NX,.22)}
 const A=new Int32Array(cons.map(c=>c[0])),Bn=new Int32Array(cons.map(c=>c[1])),K=new Float32Array(cons.map(c=>c[2]));
 const eb=gl.createBuffer();
 const mk=(l,drop)=>{const c={l,p:new Float32Array(N*3),q:new Float32Array(N*3),im:new Float32Array(N),R:new Float32Array(cons.length),free:false,age:0,n:new Float32Array(N*3),uv:new Float32Array(N*2),v:new Float32Array(N*6),grab:null,drop};
  c.va=gl.createVertexArray();gl.bindVertexArray(c.va);c.b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,c.b);gl.bufferData(gl.ARRAY_BUFFER,c.v.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){c.uv[(j*NX+i)*2]=i/(NX-1);c.uv[(j*NX+i)*2+1]=j/(NY-1)}c.ub=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,c.ub);gl.bufferData(gl.ARRAY_BUFFER,c.uv,gl.STATIC_DRAW);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.FLOAT,false,8,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,eb);if(!eb.done){gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);eb.done=1}gl.bindVertexArray(null);
  const {w,h,x,y}=lay;for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=j*NX+i,u=i/(NX-1),v=j/(NY-1);c.p[k*3]=x+(u-.5)*w;c.p[k*3+1]=y+v*h;c.p[k*3+2]=2;const d=sdArch(u-.5,(1-v)*ARCH,.5,ARCH);c.im[k]=(d>-.034&&(1-v)*ARCH>ARCH-1.2649*.5)?0:1}
  for(let m=0;m<cons.length;m++){const a=A[m]*3,b=Bn[m]*3;c.R[m]=Math.hypot(c.p[a]-c.p[b],c.p[a+1]-c.p[b+1])*(Bn[m]===A[m]+1||Bn[m]===A[m]+2?1.05:1.008)}
  // the new banner comes in rolled up at the top and drops open
  if(drop)for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=j*NX+i;if(c.im[k]){const v=j/(NY-1);c.p[k*3+1]=y+h*.30*(1-Math.exp(-v*2.4))+h*.05*Math.sin(v*34);c.p[k*3+2]=14+18*(1+Math.cos(v*34))}}
  c.q.set(c.p);return c};
 const build=()=>{const W=G.W,H=G.H,port=W/H<.9;const h=port?Math.min(H*.56,W*.72*ARCH):H*.82,w=h/ARCH;lay={w,h,x:port?W*.5:W*.5,y:port?H*.5-h/2:H*.105,port};
  const nw=port?W*.90:Math.min(W*.90,H*1.62);let nb=nameBlock(Math.min(2048,nw*G.dpr));let nh=nw*nb.height/nb.width;let yy=port?null:H*.5-nh/2+4;
  if(port){// phone: LUCAS behind the point of the arch, NDRN behind its foot
    const c=document.createElement('canvas'),k=c.getContext('2d');c.width=Math.round(Math.min(2048,nw*G.dpr));c.height=Math.round(c.width*(H*.80/nw));const put=(s,top)=>{k.fillStyle='#fff';k.font='700 200px Asul';const m=k.measureText(s),bw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,f=c.width/bw,a=m.actualBoundingBoxAscent*f,d=Math.max(0,m.actualBoundingBoxDescent)*f;k.font=`700 ${200*f}px Asul`;k.fillText(s,m.actualBoundingBoxLeft*f,top?a:c.height-d)};put('LUCAS',true);put('NDRN',false);nb=c;nh=H*.80;yy=H*.5-nh/2}
  if(!port&&nh>H*.84){const f=H*.84/nh;nh*=f;lay.nw=nw*1;yy=H*.5-nh/2+8}
  lay.nx=(W-nw)/2;lay.nw=nw;lay.nh=nh;lay.ny=yy;gl.activeTexture(gl.TEXTURE1);tx&&gl.deleteTexture(tx);tx=G.tex(1,nb);const same=size===W+'x'+H;size=W+'x'+H;if(same&&cloths.length)return;while(cloths.length){const c=cloths.pop();gl.deleteVertexArray(c.va)}cloths.push(mk(cur%NP,false))};
 const step=(c,t,P)=>{const h=1/60,p=c.p,q=c.q,im=c.im,g=c.free?2300:1500,sc=lay.h/600;const w0=CALM?.25:1;const gust=(Math.sin(t*.9)+Math.sin(t*1.7+1.3)*.6+Math.max(0,Math.sin(t*.37))*1.4)*w0;
  const px=P.x,py=P.y,vx=c.vx||0,vy=c.vy||0,rr=(110*sc)**2;
  for(let k=0;k<N;k++){if(!im[k]&&!c.free)continue;const a=k*3;const X=p[a],Y=p[a+1],Z=p[a+2];const dr=c.free?.995:.986;let nx=X+(X-q[a])*dr,ny=Y+(Y-q[a+1])*dr,nz=Z+(Z-q[a+2])*dr;ny+=g*sc*h*h;
   const s=Math.sin(X*.011/sc+t*1.6)*Math.cos(Y*.008/sc-t*1.25);nz+=(s*420+gust*170-Z*(c.free?0:3.2))*h*h*sc;nx+=(Math.sin(Y*.01/sc+t*1.1)*46+gust*20)*h*h*sc;
   if(P.has&&!c.grab&&!c.free){const dx=X-px,dy=Y-py,d2=dx*dx+dy*dy;if(d2<rr*4){const f=Math.exp(-d2/rr);nx+=vx*f*.020;ny+=vy*f*.012;nz+=Math.min(9,Math.hypot(vx,vy)*.05)*f*sc}}
   q[a]=X;q[a+1]=Y;q[a+2]=Z;p[a]=nx;p[a+1]=ny;p[a+2]=nz}
  if(c.grab){for(const [k,f,ox,oy] of c.grab){const a=k*3;p[a]=lerp(p[a],px+ox,f*.55);p[a+1]=lerp(p[a+1],py+oy,f*.55);p[a+2]=lerp(p[a+2],95*sc,f*.35)}}
  const R=c.R,M=cons.length;for(let it=0;it<7;it++)for(let m=0;m<M;m++){const a=A[m]*3,b=Bn[m]*3,wa=c.free?1:im[A[m]],wb=c.free?1:im[Bn[m]],s=wa+wb;if(!s)continue;const dx=p[b]-p[a],dy=p[b+1]-p[a+1],dz=p[b+2]-p[a+2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6;let e=(l-R[m])/l*K[m]/s;if(K[m]<.3&&l>R[m])e*=.2;const ux=dx*e,uy=dy*e,uz=dz*e;p[a]+=ux*wa;p[a+1]+=uy*wa;p[a+2]+=uz*wa;p[b]-=ux*wb;p[b+1]-=uy*wb;p[b+2]-=uz*wb}
  for(let k=0;k<N;k++){const a=k*3+2;if(p[a]<1)p[a]=1}};
 const mesh=c=>{const p=c.p,v=c.v;for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=j*NX+i,l=(j*NX+Math.max(0,i-1))*3,r=(j*NX+Math.min(NX-1,i+1))*3,u=(Math.max(0,j-1)*NX+i)*3,d=(Math.min(NY-1,j+1)*NX+i)*3;const ax=p[r]-p[l],ay=p[r+1]-p[l+1],az=p[r+2]-p[l+2],bx=p[d]-p[u],by=p[d+1]-p[u+1],bz=p[d+2]-p[u+2];let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const L=Math.hypot(nx,ny,nz)||1;v[k*6]=p[k*3];v[k*6+1]=p[k*3+1];v[k*6+2]=p[k*3+2];v[k*6+3]=nx/L;v[k*6+4]=ny/L;v[k*6+5]=nz/L}gl.bindBuffer(gl.ARRAY_BUFFER,c.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,v)};
 let acc=0,gx=0,gy=0,tint=[0,0,0],auto=11;
 const drop=()=>{const c=cloths.at(-1);if(c.free)return;c.free=true;c.grab=null;c.age=0;cur++;cloths.push(mk(cur%NP,true));auto=11};
 return{frame(t,dt,P){if(G.fit()||!lay)build();const c=cloths.at(-1);c.vx=lerp(c.vx||0,P.mx/Math.max(dt,.008),.4);c.vy=lerp(c.vy||0,P.my/Math.max(dt,.008),.4);
  const over=Math.abs(P.x-lay.x)<lay.w*.5&&P.y>lay.y&&P.y<lay.y+lay.h;root.style.cursor=c.grab?'grabbing':over?'grab':'default';
  for(const d of P.downs){if(!over)continue;gx=d.x;gy=d.y;const r=lay.w*.12,g=[];for(let k=0;k<N;k++){if(!c.im[k])continue;const dx=c.p[k*3]-d.x,dy=c.p[k*3+1]-d.y,f=Math.exp(-(dx*dx+dy*dy)/(r*r));if(f>.12)g.push([k,f,dx,dy])}if(g.length)c.grab=g}
  if(c.grab&&Math.hypot(P.x-gx,P.y-gy)>lay.h*.62&&P.y>gy)drop();
  if(!P.down)c.grab=null;for(const p of P.taps)if(Math.abs(p.x-lay.x)<lay.w*.5&&p.y>lay.y&&p.y<lay.y+lay.h)drop();
  if(P.idle>2&&!CALM){auto-=dt;if(auto<0)drop()}else auto=Math.max(auto,6);
  acc+=dt;while(acc>=1/60){for(const k of cloths)step(k,t,P);acc-=1/60}
  for(let i=cloths.length-2;i>=0;i--){const k=cloths[i];k.age+=dt;if(k.age>1.8){gl.deleteVertexArray(k.va);gl.deleteBuffer(k.b);gl.deleteBuffer(k.ub);cloths.splice(i,1)}}
  const av=AVG[c.l];tint=tint.map((v,i)=>damp(v,av[i],3,dt));if(window.NODRAW)return;cloths.forEach(mesh);const W=G.W,H=G.H;
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);S.begin();sd.use();sd.u('uR',W,H);sd.u('uM',1,12*lay.h/600,20*lay.h/600,0);for(const k of cloths){gl.bindVertexArray(k.va);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0)}S.end();
  gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const d=G.dpr;bg.use();bg.u('uR',G.w,G.h);bg.u('uS',d*Math.max(.7,H/736));bg.u('uT',t%50);bg.u('uNP',lay.nx*d,lay.ny*d);bg.u('uNS',lay.nw*d,lay.nh*d);bg.u('uTint',...tint);bg.u('uC',lay.x*d,(lay.y+lay.h*.5)*d);bg.i('uN',1);bg.i('uSh',2);G.quad();
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);cl.use();cl.u('uR',W,H);cl.u('uM',0,0,0,0);cl.u('uC',lay.x,H*.5);cl.u('uS',d);cl.u('uEye',W/2,H/2,1400);cl.i('uP',0);for(const k of cloths){cl.u('uL',k.l);cl.u('uM',0,0,0,k.free?.3:0);cl.u('uBack',...AVG[k.l]);gl.bindVertexArray(k.va);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0)}gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND)},off(){G.off()}}}});
