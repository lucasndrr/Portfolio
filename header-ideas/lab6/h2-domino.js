// Domino 1: rings of standing arches seen from above, running around the name. Push one and the whole ring goes down, photo side up.
HEADERS.push({name:'Domino 1',hint:'Click a standing arch to knock it over. Drag to turn the table. Click a fallen photo to open it',touch:'Tap a standing arch to push it. Tap a fallen photo to open it',make(root){
 const G=makeGL(root,{aa:true}),gl=G.gl;const T=.085,SP=.66,SH=1024;
 const VS=`#version 300 es
 precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec4 aN;layout(location=2)in vec4 iA;layout(location=3)in vec4 iB;uniform mat4 uV;uniform vec4 uSh;out vec3 vN,vW;out vec2 vU;flat out float vL;flat out float vK;out float vH;out float vY;
 void main(){float a=iB.x,ca=cos(a),sa=sin(a);vec3 p=aP;p.xy*=1.+iB.z*.05;float z=p.z-${T};vec3 q=vec3(p.x,p.y*ca-z*sa+iB.z*.16,${T}+z*ca+p.y*sa);vec3 n=vec3(aN.x,aN.y*ca-aN.z*sa,aN.z*ca+aN.y*sa);
  float c=cos(iA.z),s=sin(iA.z);vec3 w=vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c);w.xz+=iA.xy;vN=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);vW=w;vU=vec2(aP.x+.5,1.-aP.y/1.37);vL=iA.w;vK=aN.w;vH=iB.z;vY=aP.y;
  if(uSh.w>0.){vec2 g=w.xz+w.y*uSh.xy;gl_Position=vec4(g/uSh.z,0.,1.);}else gl_Position=uV*vec4(w,1.);}`;
 const solid=G.prog(VS,FH+GLSL_ARCH+`in vec3 vN,vW;in vec2 vU;flat in float vL;flat in float vK;in float vH;in float vY;out vec4 o;uniform sampler2DArray uP;uniform sampler2D uS;uniform vec4 uSh;uniform vec3 uEye;uniform vec2 uSp;uniform float uSR;
 void main(){vec3 n=normalize(vN),L=normalize(vec3(-.55,.78,.42));float df=max(dot(n,L),0.);vec3 e=normalize(uEye-vW);float r=length((vW.xz-uSp)/vec2(uSR));float pool=mix(.12,1.,smoothstep(1.25,.15,r));vec3 c;
  if(vK<.5){c=pow(texture(uP,vec3(vU,vL)).rgb,vec3(2.2));float d=arch(vec2(vU.x-.5,(1.-vU.y)*1.37),.5,1.37);c*=1.25*(.45+.75*df+.25*max(n.y,0.));c+=.05*pow(max(dot(reflect(-L,n),e),0.),24.);}
  else if(vK<1.5){vec3 k=pow(texture(uP,vec3(1.-vU.x,vU.y,mod(vL+6.,16.))).rgb,vec3(2.2));float g=dot(k,vec3(.3,.55,.15));c=vec3(.95,.86,.72)*(g*.55+.012)*(.35+.9*df);}else c=vec3(.78,.70,.56)*(.16+.95*df);
  c*=pool*mix(.62,1.,smoothstep(0.,.5,vW.y+max(n.y,0.)));c+=vH*vec3(.05,.043,.03);c=pow(aces(c*1.2),vec3(1./2.2));o=vec4(c,1);}`);
 const shadow=G.prog(VS,FH+`in vec3 vW;out vec4 o;void main(){o=vec4(1);}`);
 const floor=G.prog(`#version 300 es
 precision highp float;in vec2 p;uniform mat4 uV;out vec2 g;void main(){g=p*60.;gl_Position=uV*vec4(g.x,0.,g.y,1.);}`,FH+GLSL_ARCH+`in vec2 g;out vec4 o;uniform sampler2D uS,uC,uTx;uniform vec4 uSh;uniform vec2 uSp,uTS;uniform float uSR,uPx,uRot;
 void main(){vec2 s=g/uSh.z*.5+.5;float sh=textureLod(uS,s,1.6).r*.55+textureLod(uS,s,3.2).r*.45,ao=textureLod(uC,s,3.).r;float r=length((g-uSp)/uSR);float pool=mix(.05,1.,smoothstep(1.25,.05,r));
  float no=fbm(g*2.2)*.6+.7;vec2 q=g*.42+vec2(.5);vec2 id=floor(q),f=fract(q);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));float j=smoothstep(.0,.012+uPx*.4,e);
  vec3 c=vec3(.200,.180,.152)*no*(.85+.3*h21(id))*mix(.55,1.,j)*(.93+.14*h21(floor(g*90.)));
  float cr=cos(uRot),sr=sin(uRot);vec2 w=vec2(g.x*cr-g.y*sr,g.x*sr+g.y*cr);vec2 u=vec2(w.x/uTS.x+.5,.5-w.y/uTS.y);if(all(greaterThan(u,vec2(0)))&&all(lessThan(u,vec2(1)))){float m=texture(uTx,u).a;c=mix(c,vec3(.82,.75,.62)*(.88+.2*fbm(g*9.)),m*.96);}
  c*=pool*(1.-.86*sh)*(1.-.45*ao);c=pow(aces(c*1.35),vec3(1./2.2));c+=(h21(gl_FragCoord.xy)-.5)*.014;o=vec4(c,1);}`,['p']);
 // one arch slab
 const per=[];{const a=.5,h=ARCH,R=1.3*a,q=Math.sqrt(R*R-(R-a)**2),ys=h-q;per.push([a,0],[a,ys]);const A=Math.acos((R-a)/R);for(let i=1;i<=16;i++){const k=A*i/16;per.push([-(R-a)+R*Math.cos(k),ys+R*Math.sin(k)])}for(let i=15;i>=1;i--){const k=A*i/16;per.push([(R-a)-R*Math.cos(k),ys+R*Math.sin(k)])}per.push([-a,ys],[-a,0])}
 const V=[];const tri=(a,b,c,n,k)=>{for(const p of [a,b,c])V.push(...p,...(Array.isArray(n[0])?n[[a,b,c].indexOf(p)]:n),k)};const M=per.length;
 for(let i=0;i<M;i++){const p=per[i],q=per[(i+1)%M],c=[0,.6];tri([c[0],c[1],0],[p[0],p[1],0],[q[0],q[1],0],[0,0,-1],0);tri([c[0],c[1],T],[p[0],p[1],T],[q[0],q[1],T],[0,0,1],1);const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,n=[dy/l,-dx/l,0];tri([...p,0],[...q,0],[...q,T],n,2);tri([...p,0],[...q,T],[...p,T],n,2)}
 const NV=V.length/7,va=gl.createVertexArray();gl.bindVertexArray(va);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,28,12);
 const ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(let k=0;k<2;k++){gl.enableVertexAttribArray(2+k);gl.vertexAttribPointer(2+k,4,gl.FLOAT,false,32,k*16);gl.vertexAttribDivisor(2+k,1)}
 G.photos(0);const S1=G.target(1,SH,SH),S2=G.target(2,512,512);
 let rings=[],all=[],data,span=10,asp=0,TS=[4,3],ntx=null;
 // rounded track with even spacing; each ring is a loop of arches
 const build=()=>{const as=G.W/G.H;asp=as;const port=as<1;const bx=port?1.95:4.05,by=port?3.35:2.3,NR=3;rings=[];all=[];
  for(let k=0;k<NR;k++){const ax=bx+k*1.28,ay=by+k*1.28,pts=[];const e=2/2.7;for(let i=0;i<=1440;i++){const a=i/1440*Math.PI*2,c=Math.cos(a),s=Math.sin(a);pts.push([ax*Math.sign(c)*Math.abs(c)**e,ay*Math.sign(s)*Math.abs(s)**e])}
   const len=[0];for(let i=1;i<pts.length;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const tot=len.at(-1),n=Math.round(tot/SP),dir=k%2?-1:1,r=[];let j=0;
   for(let i=0;i<n;i++){const d=i/n*tot;while(len[j+1]<d)j++;const f=(d-len[j])/(len[j+1]-len[j]||1),p=pts[j],q=pts[j+1],p0=pts[Math.max(0,j-9)],q0=pts[Math.min(1440,j+10)];r.push({x:lerp(p[0],q[0],f),z:lerp(p[1],q[1],f),h:Math.atan2((q0[0]-p0[0])*dir,(q0[1]-p0[1])*dir),a:0,v:0,s:0,w:0,hot:0,l:(i*5+k*3)%NP})}
   if(dir<0)r.reverse();r.forEach((t,i)=>{t.r=r;t.i=i;t.next=r[(i+1)%n];t.prev=r[(i-1+n)%n];all.push(t)});r.sp=tot/n;rings.push(r)}
  span=Math.max(bx,by)+NR*1.28+2.5;data=new Float32Array(all.length*8);
  const tw=port?2.35:5.0;const nb=nameBlock(1400);TS=[tw,tw*nb.height/nb.width];if(!port&&TS[1]>3.1){TS=[3.1*nb.width/nb.height,3.1]}ntx&&gl.deleteTexture(ntx);ntx=G.tex(3,nb);
  // start with part of each ring already down
  rings.forEach((r,k)=>{const n=r.length;push(r[Math.floor(n*(.1+k*.33))],1.2)})};
 const push=(d,v=2.4)=>{if(d.s===0){d.s=1;d.v=Math.max(d.v,v)}};
 const REST=Math.PI/2-Math.asin(T/SP)*.96,HIT=Math.asin(Math.min(.95,(SP-T)/ARCH));
 const sim=dt=>{for(const r of rings){for(const d of r){if(d.s===1){d.v+=(7.5*Math.sin(d.a)+.9)*dt;d.a+=d.v*dt;const n=d.next;let lim;if(n.s===0||n.s===3){lim=HIT;if(d.a>HIT*.98&&n.s===0){push(n,Math.max(1.5,d.v*.62))}}else lim=lerp(HIT,REST,clamp(Math.pow(n.a/REST,.8)));if(d.a>lim){d.a=lim;d.v=Math.min(d.v,Math.max(n.v,0)*.9+.1)}if(d.a>=REST-.004){d.a=REST;d.s=2;d.w=0}else if(d.a>REST*.93)d.w+=dt;if(d.w>1.4){d.s=2;d.w=0}}
   else if(d.s===2){d.w+=dt;d.a=damp(d.a,REST,5,dt);const hold=r.length*.052;if(d.w>hold&&(d.prev.s===3||d.prev.s===0||d.w>hold+3)){d.s=3;d.w=0;d.a0=d.a}}
   else if(d.s===3){d.w+=dt/.75;const e=clamp(d.w);d.a=d.a0*(1-easeO(e))-Math.sin(e*Math.PI)*.03*e;if(e>=1){d.a=0;d.v=0;d.s=0;d.w=0}}}}};
 let off=0,ang=-.26,va_=0,time=0,quiet=0,cam;const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
 const view=P=>{const as=G.W/G.H,port=as<1;const pit=(port?66:61)*Math.PI/180+(P.has&&!P.touch?P.ny*.05:0),D=port?16.5:12.4,yw=(P.has&&!P.touch?P.nx*.06:0);const f=[Math.sin(yw)*Math.cos(pit),-Math.sin(pit),Math.cos(yw)*Math.cos(pit)];const r=[Math.cos(yw),0,-Math.sin(yw)],u=[f[1]*r[2]-f[2]*r[1],f[2]*r[0]-f[0]*r[2],f[0]*r[1]-f[1]*r[0]];const e=[-f[0]*D,-f[1]*D,-f[2]*D-(port?0:.15)];const fy=1/Math.tan((port?25:23)*Math.PI/180),fx=fy/as,n=1,F=60;const dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];const W=new Float32Array([r[0]*fx,u[0]*fy,f[0]*(F+n)/(F-n),f[0],r[1]*fx,u[1]*fy,f[1]*(F+n)/(F-n),f[1],r[2]*fx,u[2]*fy,f[2]*(F+n)/(F-n),f[2],-dt(r,e)*fx,-dt(u,e)*fy,-dt(f,e)*(F+n)/(F-n)-2*F*n/(F-n),-dt(f,e)]);const c=Math.cos(ang),s=Math.sin(ang);const R=new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]);return{m:mul(W,R),e:[e[0]*c-e[2]*s,e[1],e[0]*s+e[2]*c],r,u,f,ew:e,fx,fy}};
 const ray=(x,y,C)=>{const a=(x/G.W*2-1)/C.fx,b=-(y/G.H*2-1)/C.fy;let d=[0,1,2].map(i=>C.r[i]*a+C.u[i]*b+C.f[i]);const c=Math.cos(ang),s=Math.sin(ang);return[d[0]*c-d[2]*s,d[1],d[0]*s+d[2]*c]};
 // which arch is under the pointer: test the tilted plane of each slab
 const pick=(x,y,C)=>{const d=ray(x,y,C),e=C.e;let best=null,bt=1e9;for(const o of all){const ch=Math.cos(o.h),sh=Math.sin(o.h),ca=Math.cos(o.a),sa=Math.sin(o.a);const up=[sa*sh,ca,sa*ch],nr=[ca*sh,-sa,ca*ch];const q=[e[0]-o.x,e[1],e[2]-o.z];const den=nr[0]*d[0]+nr[1]*d[1]+nr[2]*d[2];if(Math.abs(den)<1e-4)continue;const t=-(nr[0]*q[0]+nr[1]*q[1]+nr[2]*q[2])/den;if(t<=0||t>bt)continue;const p=[q[0]+d[0]*t,q[1]+d[1]*t,q[2]+d[2]*t];const v=p[0]*up[0]+p[1]*up[1]+p[2]*up[2],u=p[0]*ch-p[2]*sh;const near=o.s===0?-.10:0;if(sdArch(u,v,.5,ARCH)<-near){best=o;bt=t}}return best};
 return{frame(t,dt,P){G.fit();if(Math.abs(asp-G.W/G.H)>.01)build();time=t;
  // the table turns with your hand, then swings back so the name stays readable
  if(P.down){const m=-(P.dx*(P.y>G.H*.45?1:-1))*.0034;off+=m;va_=lerp(va_,m/Math.max(dt,.008),.35)}else{off+=va_*dt;va_=damp(va_,0,2.4,dt);off=damp(off,0,.8,dt)}
  off+=P.wheel*.0006;ang=-.26+(CALM?0:Math.sin(t*.16)*.17)+off;const C=cam=view(P);
  const hov=P.has&&!P.touch&&!P.down&&P.idle<3?pick(P.x,P.y,C):null;for(const p of P.taps){const o=pick(p.x,p.y,C);if(o){if(o.s===0||o.s===3){o.s=0;o.a=Math.max(o.a,0);push(o,3.4)}else window.showPhoto(o.l,p.x,p.y)}}
  root.style.cursor=hov?'pointer':P.down?'grabbing':'grab';
  if(!CALM)rings.forEach((r,k)=>{const any=r.some(d=>d.s===1);r.q=any?0:(r.q||0)+dt;if(r.q>1.1+k*.5){r.q=0;const f=r.filter(d=>d.s===0);if(f.length>r.length*.4){let b=f[Math.floor((t*7.3+k*11)%f.length)];push(b,2)}}});
  for(let i=0;i<3;i++)sim(dt/3);
  all.forEach((o,i)=>{o.hot=damp(o.hot,o===hov?1:0,12,dt);const lean=o.s===0?o.hot*.16:0;data.set([o.x,o.z,o.h,o.l,Math.max(0,o.a)+lean,0,o.hot,0],i*8)});
  if(window.NODRAW)return;
  gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);
  const c=Math.cos(ang),s=Math.sin(ang),Lw=[-.55,.78,.42],Lx=Lw[0],Lz=Lw[2];const sh=[-Lx/Lw[1]*1.0,-Lz/Lw[1]*1.0];
  gl.disable(gl.DEPTH_TEST);for(const [T_,k] of [[S1,1],[S2,0]]){T_.begin();shadow.use();shadow.u('uSh',sh[0]*k,sh[1]*k,span,1);shadow.u('uV',C.m);gl.bindVertexArray(va);gl.drawArraysInstanced(gl.TRIANGLES,0,NV,all.length);T_.end()}
  gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
  const port=asp<1,SR=port?8.4:8.6;
  floor.use();floor.u('uV',C.m);floor.u('uSh',0,0,span,0);floor.u('uSp',0,0);floor.u('uSR',SR);floor.u('uTS',...TS);floor.u('uPx',.012);floor.u('uRot',-(-.0));floor.i('uS',1);floor.i('uC',2);floor.i('uTx',3);gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);G.quad();gl.enable(gl.DEPTH_TEST);
  solid.use();solid.u('uV',C.m);solid.u('uSh',0,0,1,0);solid.u('uEye',...C.e);solid.u('uSp',0,0);solid.u('uSR',SR);solid.i('uP',0);gl.bindVertexArray(va);gl.drawArraysInstanced(gl.TRIANGLES,0,NV,all.length)},off(){G.off()}}}});
