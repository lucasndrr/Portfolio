// Walk 1: a real 3D nave. Every bay has two arched windows, each one a photograph that lights the stone.
HEADERS.push({name:'Walk 1',hint:'Scroll or drag to walk. Move to look around. Click a window to step up to it',touch:'Drag to walk and look. Tap a window to step up to it',make(root){
 const G=makeGL(root,{scale:(window.devicePixelRatio||1)>1.4?.72:(window.FILM||1)}),gl=G.gl;const Wd=3.2,L=3.5,HW=1.12,HH=HW*2*ARCH,Y0=.7;
 const pr=G.fs(`in vec2 v;out vec4 o;uniform vec2 uR;uniform vec3 uC;uniform mat3 uM;uniform float uF,uT,uTZ,uTW,uTR,uTA,uFace;uniform vec3 uHot;uniform vec3 uAvg[16];uniform sampler2DArray uP;uniform sampler2D uTx;
 const float W=3.2,SP=3.75,L=3.5,HW=1.12,HH=HW*2.*1.37,Y0=.7,DP=.16;
 struct Hit{float t;int k;vec3 p;vec3 n;};
 int lay(float b,float s){return int(mod(b*3.+(s>0.?0.:7.),16.));}
 Hit trace(vec3 r,vec3 d){float tf=d.y<-1e-4?-r.y/d.y:1e4;float tw=abs(d.x)>1e-4?(sign(d.x)*W-r.x)/d.x:1e4;
  float tv=1e4;vec3 nv=vec3(0,-1,0);float a=max(dot(d.xy,d.xy),1e-5);
  for(float s=-1.;s<2.;s+=2.){vec2 c=vec2(-s*.3*W,SP),q=r.xy-c;float b=dot(q,d.xy),e=dot(q,q)-1.69*W*W;float t=(-b+sqrt(max(b*b-a*e,0.)))/a;if(t<tv){tv=t;vec2 h=q+d.xy*t;nv=vec3(-normalize(h),0);}}
  if(tv<min(tf,tw)&&r.y+d.y*tv>SP)return Hit(tv,2,r+d*tv,nv);
  if(tf<tw)return Hit(tf,0,r+d*tf,vec3(0,1,0));
  return Hit(tw,1,r+d*tw,vec3(-sign(d.x),0,0));}
 vec3 pic(vec3 p,float s,float zc,int l,float lod){vec2 uv=vec2(.5-s*(p.z-zc)/(2.*HW),1.-(p.y-Y0)/HH);return pow(textureLod(uP,vec3(uv,float(l)),lod).rgb,vec3(2.2));}
 float hot(float b,float s){return (abs(b-uHot.x)<.5&&s*uHot.y>0.)?uHot.z:0.;}
 // sunlight: falls from the right-hand windows down across the nave, coloured by the photo
 vec3 beam(vec3 p,float lod){vec3 c=vec3(0);float b=floor((p.z)/L),zc=(b+.5)*L;
  for(float s=-1.;s<2.;s+=2.){float yw=p.y+.95*(W-s*p.x);float d=arch(vec2(p.z-zc,yw-Y0),HW,HH);float m=smoothstep(.10,-.16,d)*(s>0.?1.:.32);if(m>0.)c+=m*pic(vec3(0,yw,p.z),s,zc,lay(b,s),lod)*(1.+hot(b,s)*.8);}return c;}
 vec3 stoneLight(vec3 p,vec3 n){vec3 c=vec3(0);float b0=floor(p.z/L);
  for(float j=-1.;j<2.;j++)for(float s=-1.;s<2.;s+=2.){float b=b0+j;vec3 w=vec3(s*W,Y0+HH*.5,(b+.5)*L)-p;float d2=dot(w,w);vec3 l=w/sqrt(d2);c+=uAvg[lay(b,s)]*(1.+hot(b,s)*1.4)*max(0.,dot(n,l)*.8+.2)*max(0.,l.x*s)/(1.+d2*.16);}
  return c*1.75;}
 float blocks(vec2 u,float t){float r=floor(u.y);u.x+=mod(r,2.)*.5;vec2 f=fract(u),i=floor(u);vec2 e=min(f,1.-f)*vec2(1.7,1.);float j=smoothstep(.0,.045,min(e.x,e.y));return mix(1.,mix(.45,1.,j)*(.8+.4*h21(i+3.)),exp(-t*.07));}
 vec3 surf(Hit h,vec3 r,vec3 d,float lb){vec3 p=h.p,n=h.n;float b=floor(p.z/L),zc=(b+.5)*L,zl=p.z-zc;float s=p.x>0.?1.:-1.;
  if(h.k==1){float a=arch(vec2(zl,p.y-Y0),HW,HH);int l=lay(b,s);float px=h.t*uF*2./uR.y/max(.2,abs(d.x))*.8;float cov=smoothstep(px,-px,a);vec3 wc=vec3(0);
   if(cov>0.){float t2=(s*(W+DP)-r.x)/d.x;vec3 q=r+d*t2;float a2=arch(vec2(q.z-zc,q.y-Y0),HW,HH);
    float lod=log2(max(1.,t2*uF*520./uR.y/max(.25,sqrt(abs(d.x)))))+lb;q.z=clamp(q.z,zc-HW,zc+HW);vec3 c=pic(q,s,zc,l,lod);float sh=smoothstep(0.02,-.10,a2);c*=(1.5+hot(b,s)*.9)*mix(.35,1.,sh);
    vec3 g=(uAvg[l]*1.1+.01)*(.35+.65*clamp(1.-a2/DP,0.,1.))*vec3(.75,.7,.62);wc=mix(c,g,smoothstep(-px,px,a2));if(cov>.995)return wc;}
   float cz=(abs(zl)-L*.5+.27)/.27;float col=1.;if(cz>0.){float cc=clamp(cz,0.,1.);n=normalize(vec3(-s*(cc+.05),0.,-sign(zl)*sqrt(max(0.,1.-cc*cc))));col=smoothstep(0.,.25,cz)*.75+.25;}
   float g=mix(blocks(vec2(p.z*1.15,p.y*1.9),h.t),1.,step(0.,cz));float no=fbm(p.zy*5.)*.5+.72;
   vec3 li=stoneLight(p+n*.02,n)+uAvg[l]*exp(-max(a,0.)*4.5)*1.1+vec3(.005,.0046,.004);
   return mix(li*g*no*col*vec3(.60,.55,.48),wc,cov);}
  float rib=(abs(zl)-L*.5+.27)/.27;float an=atan(p.y-SP,abs(p.x));float no=fbm(vec2(p.z*3.,an*9.))*.5+.7;float g=mix(blocks(vec2(p.z*1.1,an*9.),h.t),1.,step(0.,rib));vec3 li=stoneLight(p,n)+vec3(.006);float col=1.;
  if(rib>0.){n=normalize(mix(n,vec3(0,0,-sign(zl)),1.-rib));li=stoneLight(p+n*.02,n)*1.5+.006;col=smoothstep(0.,.3,rib)*.7+.3;}
  float ridge=smoothstep(.0,.12,abs(p.x));return li*g*no*col*(.55+.45*ridge)*vec3(.62,.58,.52);}
 vec3 far(vec3 d){float g=pow(max(d.z,0.),26.);return vec3(.006,.005,.0045)+vec3(.95,.74,.48)*g*.10;}
 float name(vec3 r,vec3 d,out float t,float lod){t=(r.z+uTZ-r.z)/d.z;if(d.z<.05)return 0.;vec3 p=r+d*t;vec2 u=vec2(p.x/uTW+.5,1.-(p.y-.62)/(uTW*uTR));if(any(lessThan(u,vec2(0)))||any(greaterThan(u,vec2(1))))return 0.;return textureLod(uTx,u,lod).a;}
 void main(){vec2 q=(gl_FragCoord.xy*2.-uR)/uR.y;vec3 d=normalize(uM*vec3(q*uF,1.));vec3 r=uC;Hit h=trace(r,d);vec3 c;
  if(h.k==0){vec3 p=h.p;vec2 u=p.xz*vec2(.78,.78);vec2 id=floor(u);vec2 f=fract(u);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));float fd=exp(-h.t*.10);float j=mix(1.,smoothstep(.0,.028,e),fd);
   float wet=smoothstep(.30,.62,fbm(p.xz*.55+4.));float nd=exp(-h.t*.16);vec3 n=normalize(vec3((vn(p.xz*7.)-.5)*.035*nd+(h21(id)-.5)*.02*nd,1.,(vn(p.xz*7.+9.)-.5)*.035*nd+(h21(id+7.)-.5)*.02*nd));
   vec3 al=vec3(.40,.37,.33)*(.7+.5*h21(id))*(.7+.6*fbm(p.xz*4.))*mix(.35,1.,j);
   c=al*(stoneLight(p,vec3(0,1,0))*.7+beam(p,3.2)*1.9);
   vec3 rd=reflect(d,n);rd.y=abs(rd.y)+.001;Hit g=trace(p+vec3(0,.002,0),rd);vec3 rc=surf(g,p,rd,mix(3.2,1.2,wet));rc=mix(far(rd),rc,exp(-(g.t+h.t)*.05));
   float tt;vec3 rr=p;float mz=(uC.z+uTZ-p.z);if(rd.z>.05&&mz>0.){tt=mz/rd.z;vec3 w=p+rd*tt;vec2 uu=vec2(w.x/uTW+.5,1.-(w.y-.62)/(uTW*uTR));if(tt<g.t&&all(greaterThan(uu,vec2(0)))&&all(lessThan(uu,vec2(1))))rc=mix(rc,vec3(.86,.80,.68),textureLod(uTx,uu,mix(4.,2.2,wet)).a*uTA*.8);}
   float fr=mix(.10,1.,pow(1.-max(0.,-d.y),4.))*mix(.45,1.,wet)*mix(.6,1.,j);c=mix(c,rc,clamp(fr,0.,.92));}
  else c=surf(h,r,d,0.);
  c=mix(far(d),c,exp(-h.t*.045));
  float tn;float m=name(r,d,tn,log2(max(1.,uTZ*uF*2./uR.y*1100./uTW)));float mt=(d.z>.05)?uTZ/d.z:1e4;
  if(m>0.&&tn<h.t+.01){vec3 p=r+d*tn;vec3 lc=vec3(.90,.84,.72)*.95+stoneLight(p,vec3(0,0,-1))*.25;c=mix(c,lc,m*uTA);}
  // light in the air
  vec3 a=vec3(0);float T=min(h.t,20.),dt=T/9.,ji=h21(gl_FragCoord.xy+fract(uT)*61.);for(float i=0.;i<9.;i++){vec3 p=r+d*(i+ji)*dt;if(p.y>0.&&p.y<SP+2.)a+=beam(p,5.)*exp(-(i+ji)*dt*.06);}c+=a*dt*.034;
  float vg=1.-dot(q*vec2(.42*uR.y/uR.x*1.6,.55),q*vec2(.42*uR.y/uR.x*1.6,.55))*.55;c*=clamp(vg,0.,1.);c=pow(aces(c*1.25),vec3(1./2.2));c+=(h21(gl_FragCoord.xy+uT)-.5)*.022;o=vec4(c,1);}`);
 G.photos(0);const nb=nameBlock(1100);const ntx=G.tex(1,nb);const NR=nb.height/nb.width;
 let z=0,vz=0,yaw=0,pit=0,x=0,y=1.75,look=0,lp=0,focus=null,fa=0,hotB=0,hotS=1,hotA=0;const fov=()=>{const as=G.W/G.H;return as>1?Math.tan(31*Math.PI/180):Math.tan(37*Math.PI/180)};
 const basis=(ya,pi)=>{const cy=Math.cos(ya),sy=Math.sin(ya),cp=Math.cos(pi),sp=Math.sin(pi);return{f:[sy*cp,sp,cy*cp],r:[cy,0,-sy],u:[-sy*sp,cp,-cy*sp]}};
 const pick=(px,py,B)=>{const as=G.W/G.H,F=fov(),qx=(px/G.W*2-1)*as*F,qy=-(py/G.H*2-1)*F;const d=[0,1,2].map(i=>B.r[i]*qx+B.u[i]*qy+B.f[i]);const s=d[0]>0?1:-1;const t=(s*Wd-x)/d[0];if(!(t>0)||t>60)return null;const yy=y+d[1]*t,zz=z+d[2]*t,b=Math.floor(zz/L);return sdArch(zz-(b+.5)*L,yy-Y0,HW,HH)<0?{b,s}:null};
 return{frame(t,dt,P){G.fit();const as=G.W/G.H;const auto=CALM?0:.42;
  const push=(-P.wheel*-.0045)+(P.down?-P.dy*.012:0);if(push&&focus&&Math.abs(push)>.02)focus=null;
  if(!focus){vz+=push*2.4;vz=clamp(vz,-9,9)}vz=damp(vz,focus?0:auto,focus?6:1.7,dt);z+=vz*dt;if(z<0&&vz<0)z+=L*16;if(z>L*160&&!focus)z-=L*80;
  if(P.down&&P.touch)look=clamp(look-P.dx*.004,-1.1,1.1);else if(!P.down)look=damp(look,0,P.touch?.8:4,dt);
  const px=P.has&&!P.touch?P.nx:Math.sin(t*.23)*.35,py=P.has&&!P.touch?P.ny:Math.sin(t*.17)*.2;
  let ty=px*.42+look,tp=-py*.13+(as<1?.10:.06),tx=Math.sin(z*.35)*.12,tyy=1.75+Math.sin(z*2.1)*.018;
  let B=basis(yaw,pit);
  for(const p of P.taps){if(focus){focus=null;continue}const h=pick(p.x,p.y,B);if(h)focus=h}
  if(focus){const Hh=HH*.5/(fov()*.80),Ww=HW/(fov()*as*.80),D=Math.max(Hh,Ww);tx=focus.s*(Wd-Math.min(D,5.6));tyy=Y0+HH*.5;ty=focus.s*Math.PI/2+px*.05;tp=-py*.04;const zc=(focus.b+.5)*L;z=damp(z,zc,3.2,dt)}
  fa=damp(fa,focus?1:0,3.2,dt);const kk=focus?3.2:3;yaw=damp(yaw,ty,kk,dt);pit=damp(pit,tp,kk,dt);x=damp(x,clamp(tx,-2.6,2.6),kk,dt);y=damp(y,tyy,kk,dt);
  const h=focus||(P.has&&P.idle<4?pick(P.x,P.y,B):null);if(h&&(h.b!==hotB||h.s!==hotS)){if(hotA<.08){hotB=h.b;hotS=h.s}else hotA=damp(hotA,0,16,dt)}else hotA=damp(hotA,h?1:0,6,dt);root.style.cursor=h&&!P.touch?'pointer':'default';
  B=basis(yaw,pit);gl.viewport(0,0,G.w,G.h);pr.use();pr.u('uR',G.w,G.h);pr.u('uC',x,y,z);pr.u('uM',[...B.r,...B.u,...B.f]);pr.u('uF',fov());pr.u('uT',t%100);
  const tz=as>1?6.2:9.4,tw=as>1?3.9:3.7;pr.u('uTZ',tz);pr.u('uTW',tw);pr.u('uTR',NR);pr.u('uTA',(1-fa));pr.u('uHot',hotB,hotS,hotA);pr.u('uAvg',new Float32Array(AVG.flat()),3);pr.i('uP',0);pr.i('uTx',1);G.quad()},off(){G.off()}}}});
