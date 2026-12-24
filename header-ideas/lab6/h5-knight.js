// Knight 1: the preloader's knight as thousands of points of light. He breaks apart and rides into the arch as a photograph; your hand melts the points into the real photo.
HEADERS.push({name:'Knight 1',hint:'Move through the knight. Click and he becomes a photo, then melt the dots with your cursor',touch:'Touch the knight. Tap and he becomes a photo, then melt the dots',make(root){
 const G=makeGL(root),gl=G.gl;let lay=null,ntx=null,va=null,cnt=0,buf=null;
 const bg=G.fs(`in vec2 v;out vec4 o;uniform vec2 uR,uNP,uNS,uAC,uM;uniform float uT,uAW,uAH,uK,uPx,uKn;uniform float uL0,uL1,uX,uMel;uniform vec3 uTint;uniform sampler2D uN,uG;uniform sampler2DArray uP;
 void main(){vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);vec2 u=p/uR;vec3 c=vec3(.0045,.004,.0036)+vec3(.015,.0125,.010)*exp(-pow(length((u-vec2(.5,.52))/vec2(.55,.6)),2.)*1.6);
  c+=uTint*.055*uK*exp(-pow(length((p-uAC)/(uR.y*.55)),2.));
  // outlined name behind everything; the line warms up near the cursor
  vec2 t=(p-uNP)/uNS;if(all(greaterThan(t,vec2(0)))&&all(lessThan(t,vec2(1)))){float m=texture(uN,t).a;float g=exp(-pow(length(p-uM)/(uR.y*.22),2.));c+=vec3(.86,.78,.64)*m*(.34+.9*g);}
  float d=arch(vec2(p.x-uAC.x,uAC.y+uAH*.5-p.y),uAW*.5,uAH);float in_=smoothstep(uPx,-uPx,d);
  if(uK>.01){vec2 q=vec2((p.x-uAC.x)/uAW+.5,(p.y-uAC.y)/uAH+.5);c=mix(c,vec3(.006),in_*uK);float r=max(texture(uG,u).r,uMel)*uK;vec3 ph=pow(mix(texture(uP,vec3(q,uL0)).rgb,texture(uP,vec3(q,uL1)).rgb,uX),vec3(2.2));c=mix(c,ph*1.12,in_*smoothstep(.12,.62,r));}
  c=pow(aces(c*1.25),vec3(1./2.2));c+=(h21(gl_FragCoord.xy+uT)-.5)*.014;o=vec4(c,1);}`);
 const pt=G.prog(`#version 300 es
 precision highp float;precision highp sampler2DArray;layout(location=0)in vec4 aA;layout(location=1)in vec2 aB;layout(location=2)in vec4 aR;uniform vec2 uR,uKC,uAC,uM,uMV;uniform float uKS,uAW,uAH,uT,uMo,uYaw,uPit,uD,uKp,uAp,uL0,uL1,uX,uBu,uMR,uIn,uSwp,uMel;uniform sampler2DArray uP;uniform sampler2D uG;out vec4 vC;out float vS;
 float hash(float n){return fract(sin(n)*43758.5453);}
 void main(){float lum=aA.w;
  // the knight, with depth, breathing and cloth moving in the wind
  vec3 k=aA.xyz;float cape=smoothstep(.05,.45,-k.x)*smoothstep(-.1,.35,k.y);k.y+=sin(k.x*9.-uT*2.4)*.010*cape+sin(uT*1.15)*.004;k.x+=sin(k.y*11.+uT*2.1)*.008*cape;k.z+=sin(k.x*8.+k.y*6.-uT*2.2)*.035*cape;
  float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uPit),sp=sin(uPit);k=vec3(k.x*cy+k.z*sy,k.y,-k.x*sy+k.z*cy);k=vec3(k.x,k.y*cp-k.z*sp,k.y*sp+k.z*cp);float per=1./(1.-k.z*.55);vec2 A=uKC+k.xy*per*uKS;
  vec2 q=aB;vec2 B=uAC+(q-.5)*vec2(uAW,uAH);
  // each point leaves in its own time, front of the horse first, and swirls across
  float del=(.5-aA.x*.9)*.42+aR.x*.22;float e=clamp((uMo*1.64-del)/1.,0.,1.);e=e*e*e*(e*(e*6.-15.)+10.);float md=sin(e*3.14159);
  vec2 p=mix(A,B,e);float an=aR.y*6.283+uT*.6+e*3.;p+=vec2(cos(an),sin(an*1.3))*md*(30.+150.*aR.z)*uD+vec2(0.,-1.)*md*70.*uD*aR.w;
  p+=vec2(cos(aR.y*40.),sin(aR.x*50.))*uBu*uD*(10.+70.*aR.z*aR.z);
  p+=(1.-uIn)*(aR.xy-.5)*uD*vec2(900.,520.)*(.4+aR.z);
  // your hand parts them
  vec2 dv=p-uM;float ds=length(dv);float f=exp(-ds*ds/(uMR*uMR));float push_=mix(1.,.30,e);p+=(dv/max(ds,1.))*f*uMR*.62*push_*(.5+aR.z)+uMV*f*.5*push_*(.3+aR.w);
  vec3 ph=mix(textureLod(uP,vec3(q,uL0),2.).rgb,textureLod(uP,vec3(q,uL1),2.).rgb,uX);float pl=dot(ph,vec3(.3,.55,.15));
  float sw=exp(-pow((aA.x*.8+aA.y*.35-uSwp)*3.2,2.));vec3 kc=mix(vec3(.80,.74,.63),vec3(1.,.95,.84),lum)*(.30+1.0*lum+.75*sw*lum+f*.9);
  float mel=smoothstep(.10,.55,max(texture(uG,p/uR).r,uMel))*step(.999,e);
  float s=mix(uKp*per*(.34+.92*sqrt(lum)),uAp*(.36+.80*sqrt(pl)),e)*(1.+md*.25)*(1.-mel);s*=smoothstep(0.,.35,uIn+aR.w*.2);
  vC=vec4(mix(kc,ph*1.18+.02,smoothstep(.25,.85,e)),mix(clamp(.30+lum,0.,1.),1.,e));vS=max(s,1.);if(s<.4)vC.a=0.;gl_PointSize=vS;gl_Position=vec4(p.x/uR.x*2.-1.,1.-p.y/uR.y*2.,0,1);}`,FH+`in vec4 vC;in float vS;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,1.-2.4/max(vS,2.4),r)*vC.a;if(vS<2.)a=vC.a*.8;o=vec4(vC.rgb*a,a);}`);
 G.photos(0);const gc=document.createElement('canvas');gc.width=160;gc.height=90;const ga=new Float32Array(160*90),gpx=new Uint8Array(160*90*4);let gt=null;
 const build=()=>{const W=G.W,H=G.H,port=W/H<.9,d=G.dpr;const ah=port?Math.min(H*.66,W*.86*ARCH):H*.86,aw=ah/ARCH;const ks=port?W*1.02:Math.min(H*1.16,W*.70);lay={port,ah:ah*d,aw:aw*d,ax:W/2*d,ay:(port?H*.52:H*.515)*d,ks:ks*d,kx:W/2*d,ky:(port?H*.52:H*.535)*d};
  // points of the knight, on a grid like the preloader
  const step_=port?4.2:3.6,cw=Math.round(732/step_),ch=Math.round(646/step_);const c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(KN,0,0,cw,ch);const im=x.getImageData(0,0,cw,ch).data;const pts=[];
  const bl=document.createElement('canvas');bl.width=cw;bl.height=ch;const bx=bl.getContext('2d',{willReadFrequently:true});bx.drawImage(KN,0,0,24,21);bx.drawImage(bl,0,0,24,21,0,0,cw,ch);const bm=bx.getImageData(0,0,cw,ch).data;
  for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const l=im[(j*cw+i)*4]/255,b=bm[(j*cw+i)*4]/255;if(l<.055)continue;pts.push([(i+.5)/cw-.5,((j+.5)/ch-.5)*ch/cw,(b-.32)*.30+(l-.5)*.04,l])}
  // same number of points on a grid filling the arch
  const n=pts.length;let st=Math.sqrt(1/ARCH*.86/n)*ARCH;const make=s=>{const r=[];const nx=Math.round(1/s),ny=Math.round(ARCH/s);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const u=(i+.5)/nx,v=(j+.5)/ny;if(sdArch(u-.5,(1-v)*ARCH,.5,ARCH)<-s*.25)r.push([u,v])}return r};let ar=make(st*1.0);for(let g=0;g<24&&ar.length>n;g++){st*=1.012;ar=make(st)}for(let g=0;g<24&&ar.length<n*.97;g++){st*=.99;const q=make(st);if(q.length>n)break;ar=q}
  const key=p=>p[0]+(p[1]||0)*.35+Math.random()*.10;const a=pts.map(p=>[key(p),p]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);while(ar.length<n)ar.push(ar[Math.floor(Math.random()*ar.length)]);const b=ar.map(p=>[key([p[0]-.5,(p[1]-.5)*1.2]),p]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
  const D=new Float32Array(n*10);for(let i=0;i<n;i++)D.set([...a[i],...b[i],Math.random(),Math.random(),Math.random(),Math.random()],i*10);cnt=n;lay.kp=ks/cw*d;lay.ap=aw*st*d;
  va=va||gl.createVertexArray();gl.bindVertexArray(va);buf=buf||gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,D,gl.STATIC_DRAW);[[0,4,0],[1,2,16],[2,4,24]].forEach(([l,s,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,40,o)});gl.bindVertexArray(null);
  // outlined LUCAS / NDRN
  const nw=(port?W*.92:Math.min(W*.90,H*1.58))*d;const f=nameBlock(Math.min(2400,nw));const o=document.createElement('canvas');o.width=f.width+12;o.height=f.height+12;const k=o.getContext('2d');const lw=Math.max(1.6,1.35*d*f.width/nw);k.fillStyle='#fff';const w=f.width;const rows=['LUCAS','NDRN'];let y=6;const g=w*.02+w*.035;rows.forEach(r=>{k.font='700 200px Asul';const m=k.measureText(r),bw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,s=w/bw;k.font=`700 ${200*s}px Asul`;k.lineWidth=lw;k.strokeStyle='#fff';k.lineJoin='round';k.strokeText(r,6+m.actualBoundingBoxLeft*s,y+m.actualBoundingBoxAscent*s);y+=(m.actualBoundingBoxAscent+Math.max(0,m.actualBoundingBoxDescent))*s+g});
  gl.activeTexture(gl.TEXTURE1);ntx&&gl.deleteTexture(ntx);ntx=G.tex(1,o);let nh=nw*o.height/o.width;lay.nw=nw;lay.nh=nh;lay.nx=(G.w-nw)/2;lay.ny=(G.h-nh)/2+(port?0:8*d)};
 let mo=0,target=0,l0=4,l1=4,x=0,bu=0,mx=-999,my=-999,sx=0,sy=0,yaw=0,pit=0,inn=0,hold=0,tint=[0,0,0],mr=0,mel=0,at=0,nexti=4,going=0;
 const adv=()=>{hold=0;if(target===0){target=1;l0=l1=nexti%NP;nexti++;x=0;ga.fill(0)}else if((nexti-4)%4===3&&mo>.9){target=0;nexti++;mel=0;ga.fill(0)}else if(mo>.9&&!going){l1=nexti%NP;nexti++;x=0;going=1;ga.fill(0)}};
 return{frame(t,dt,P){if(G.fit()||!lay)build();const d=G.dpr,k=d;hold+=dt;at+=dt;inn=Math.min(1,inn+dt/1.9);
  for(const p of P.taps)adv();if(!CALM&&P.idle>1.5&&hold>(target?7:5.5))adv();
  mo=clamp(mo+(target?1:-1)*dt/2.5);if(going){x=Math.min(1,x+dt/1.0);bu=Math.sin(x*Math.PI);if(x>=1){l0=l1;x=0;bu=0;going=0}}
  const has=P.has&&(!P.touch||P.down);let tx,ty;if(has){tx=P.x*k;ty=P.y*k}else if(!CALM&&P.idle>1.5){const a=t*.8;tx=lay.ax+Math.sin(a)*lay.aw*.42;ty=lay.ay+Math.sin(a*1.6+.5)*lay.ah*.30}else{tx=mx;ty=my}
  if(mx<-900){mx=tx;my=ty}const ox=mx,oy=my;const kk=has?14:3;mx=damp(mx,tx,kk,dt);my=damp(my,ty,kk,dt);sx=damp(sx,(mx-ox)/Math.max(dt,.008)*.10,8,dt);sy=damp(sy,(my-oy)/Math.max(dt,.008)*.10,8,dt);mr=damp(mr,(has?1:(target?.8:.42))*(lay.port?62:84)*d,5,dt);
  yaw=damp(yaw,(has?P.nx*.42:Math.sin(t*.45)*.26),3,dt);pit=damp(pit,(has?P.ny*.13:0),3,dt);
  // where you have melted the dots
  const gw=160,gh=90,R=(lay.port?74:104)*d,rx=R/G.w*gw,ry=R/G.h*gh,cx=mx/G.w*gw,cy=my/G.h*gh,dc=Math.exp(-dt*.42),on=mo>.97?1:0;for(let r=0,i=0;r<gh;r++)for(let q=0;q<gw;q++,i++){const e=((q-cx)/rx)**2+((r-cy)/ry)**2;let v=ga[i]*dc;if(on&&e<4)v=Math.min(1,v+Math.exp(-e*1.2)*dt*7);ga[i]=v;gpx[i*4]=v*255;gpx[i*4+3]=255}
  tint=tint.map((v,i)=>damp(v,AVG[l1][i],3,dt));if(window.NODRAW)return;
  gl.activeTexture(gl.TEXTURE2);if(!gt){gt=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,gt);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}gl.bindTexture(gl.TEXTURE_2D,gt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gw,gh,0,gl.RGBA,gl.UNSIGNED_BYTE,gpx);
  gl.viewport(0,0,G.w,G.h);const e=smooth(.55,1,mo);bg.use();bg.u('uR',G.w,G.h);bg.u('uNP',lay.nx,lay.ny);bg.u('uNS',lay.nw,lay.nh);bg.u('uAC',lay.ax,lay.ay);bg.u('uAW',lay.aw);bg.u('uAH',lay.ah);bg.u('uM',mx,my);bg.u('uT',t%50);bg.u('uK',e);bg.u('uPx',.8*d);bg.u('uL0',l0);bg.u('uL1',l1);bg.u('uX',smooth(.3,.7,x));bg.u('uMel',0);bg.u('uTint',...tint);bg.i('uP',0);bg.i('uN',1);bg.i('uG',2);G.quad();
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);pt.use();pt.u('uR',G.w,G.h);pt.u('uKC',lay.kx,lay.ky);pt.u('uAC',lay.ax,lay.ay);pt.u('uM',mx,my);pt.u('uMV',sx,sy);pt.u('uKS',lay.ks);pt.u('uAW',lay.aw);pt.u('uAH',lay.ah);pt.u('uT',t);pt.u('uMo',mo);pt.u('uYaw',yaw);pt.u('uPit',pit);pt.u('uD',d*G.H/736);pt.u('uKp',lay.kp*1.08);pt.u('uAp',lay.ap);pt.u('uL0',l0);pt.u('uL1',l1);pt.u('uX',smooth(.3,.7,x));pt.u('uBu',bu);pt.u('uMR',mr);pt.u('uIn',easeO(inn));pt.u('uSwp',((t*.32)%2.4)-1.2);pt.u('uMel',0);pt.i('uP',0);pt.i('uG',2);gl.bindVertexArray(va);gl.drawArrays(gl.POINTS,0,cnt);gl.disable(gl.BLEND)},off(){G.off()}}}});
