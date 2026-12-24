// Carved 1: the name is cut into a stone wall, the photo is a stone relief. Your light brings out the carving, gilds the letters and gives the photo its colour.
HEADERS.push({name:'Carved 1',hint:'Move your light over the stone. Click to flood the carving with colour',touch:'Drag your light over the stone. Tap to flood it with colour',make(root){
 const G=makeGL(root,{scale:(window.devicePixelRatio||1)>1.4?.75:(window.FILM||1)}),gl=G.gl;
 const pr=G.fs(`in vec2 v;out vec4 o;uniform vec2 uR,uA;uniform float uS,uT,uAW,uAH,uL0,uL1,uX,uFl,uFlR,uLI;uniform vec2 uFlP;uniform vec3 uL;uniform sampler2D uD,uG;uniform sampler2DArray uP;
 // uA: centre-bottom of the arch in px, uS: px scale
 float reliefH(vec2 uv){float a=dot(textureLod(uP,vec3(uv,uL0),2.6).rgb,vec3(.3,.55,.15)),b=dot(textureLod(uP,vec3(uv,uL1),2.6).rgb,vec3(.3,.55,.15));float c=dot(textureLod(uP,vec3(uv,uL0),1.).rgb,vec3(.3,.55,.15)),d=dot(textureLod(uP,vec3(uv,uL1),1.).rgb,vec3(.3,.55,.15));return mix(mix(a,b,uX),mix(c,d,uX),.35);}
 float aD(vec2 p){return arch(vec2(p.x-uA.x,uA.y-p.y),uAW*.5,uAH);}
 vec2 aUV(vec2 p){return vec2((p.x-uA.x)/uAW+.5,1.-(uA.y-p.y)/uAH);}
 vec4 joint(vec2 p){vec2 b=vec2(330.,150.)*uS;vec2 u=(p-vec2(uR.x*.5,uA.y+20.*uS))/b;float r=floor(u.y);u.x+=mod(r,2.)*.5+.25;vec2 f=fract(u),i=floor(u);vec2 e=min(f,1.-f)*b;return vec4(min(e.x,e.y),i,r);}
 // height of the wall in px (0 = surface, negative = cut in)
 float H(vec2 p){float h=0.;vec4 j=joint(p);h-=smoothstep(3.6*uS,0.,j.x+(vn(p/uS*.11)-.5)*3.*uS)*4.5*uS;h+=(fbm(p/uS*.014+j.y*7.)-.5)*6.*uS+(fbm(p/uS*.09)-.5)*1.5*uS+(vn(p/uS*.7)-.5)*.32*uS;
  float t=textureLod(uD,p/uR,0.).r;h=mix(h,h*.35,smoothstep(0.,.1,t));h-=t*19.*uS;
  float a=aD(p);if(a<1.*uS){float in_=smoothstep(1.*uS,-2.*uS,a);float r=reliefH(aUV(p));float hh=(-26.+r*24.+(vn(p/uS*.5)-.5)*.8)*uS;h=mix(h,hh,in_);}
  h-=smoothstep(3.2*uS,0.,abs(a-15.*uS))*4.*uS;return h;}
 float HS(vec2 p){float h=-textureLod(uD,p/uR,0.).r*19.*uS,a=aD(p);if(a<0.)h=(-26.+reliefH(aUV(p))*24.)*uS;return h;}
 void main(){vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);float e=1.1*max(1.,uS);float h=H(p);vec3 n=normalize(vec3(-(H(p+vec2(e,0))-H(p-vec2(e,0)))/(2.*e),-(H(p+vec2(0,e))-H(p-vec2(0,e)))/(2.*e),1.));
  vec3 P=vec3(p,h),Lv=uL-P;float dl=length(Lv);vec3 L=Lv/dl;
  // short shadow walk across the carving
  float sh=1.,ji=h21(gl_FragCoord.xy+uT);vec2 dir=Lv.xy;float ln=length(dir);float mx=min(ln,60.*uS);for(float i=0.;i<9.;i++){float q=(i+ji+.3)/9.*mx;vec2 s=p+dir/max(ln,1.)*q;float rz=h+Lv.z*q/max(ln,1.);sh=min(sh,1.-smoothstep(0.,5.*uS,HS(s)-rz-.8*uS)*.9);}
  float fall=1./(1.+pow(dl/(235.*uS),2.));fall*=fall+.22;float df=max(dot(n,L),0.);
  float a=aD(p),ina=smoothstep(1.*uS,-1.*uS,a);float t=textureLod(uD,p/uR,0.).r;float ins=smoothstep(.02,.10,t);
  float st=.62+.55*fbm(p/uS*.012)+.18*(fbm(p/uS*.2)-.5);vec4 j=joint(p);st*=.86+.25*h21(j.yz);st*=mix(.55,1.,smoothstep(0.,5.*uS,j.x));
  vec3 alb=vec3(.52,.47,.40)*st;float spec=.05,gls=8.;
  // letters: dark stone until your light gilds them
  float g=texture(uG,vec2(p.x/uR.x,p.y/uR.y)).r;vec3 gold=vec3(1.,.66,.26);float gm=ins*smoothstep(.04,.5,g+(vn(p/uS*.09)-.5)*.35);
  alb=mix(alb,vec3(.86,.80,.68),ins*.75);alb=mix(alb,gold*.95,gm);spec=mix(spec,1.5,gm);gls=mix(gls,26.,gm);
  float fl=smoothstep(0.,150.*uS,uFlR-distance(p,uFlP))*uFl;float gl2=smoothstep(300.*uS,90.*uS,length(p-uL.xy))*uLI;float col=clamp(max(fl,gl2),0.,1.)*ina;
  vec2 uv=aUV(p);vec3 ph=mix(pow(texture(uP,vec3(uv,uL0)).rgb,vec3(2.2)),pow(texture(uP,vec3(uv,uL1)).rgb,vec3(2.2)),uX);
  float lum=dot(ph,vec3(.3,.55,.15));alb=mix(alb,vec3(.50,.45,.38)*(.55+.9*sqrt(lum)),ina);
  vec3 LC=vec3(1.,.76,.48)*2.5*uLI;vec3 V=vec3(0,0,1);float sp=pow(max(dot(n,normalize(L+V)),0.),gls)*spec;
  vec3 mo=vec3(.34,.42,.60)*(max(dot(n,normalize(vec3(-.55,-.72,.42))),0.)*.22+.036);float ao=mix(1.,.55,ins*smoothstep(.1,1.,t))*mix(1.,smoothstep(0.,-22.*uS,a)*.6+.4,ina);
  vec3 c=alb*(LC*df*fall*sh+mo*ao);c+=mix(vec3(1.),gold,gm)*sp*fall*sh*LC*.7;
  vec3 pc=ph*(1.15+.35*(df-.5)*gl2)*mix(.4,1.,smoothstep(1.*uS,-26.*uS,a));c=mix(c,pc,col);
  c+=ina*uFl*exp(-pow((uFlR-distance(p,uFlP))/(16.*uS),2.))*vec3(1.,.72,.4)*.13*step(uFlR,uAH*1.6);
  vec2 q=p/uR*2.-1.;c*=1.-dot(q,q)*.24;c=pow(aces(c*1.15),vec3(1./2.2));c+=(h21(gl_FragCoord.xy+uT)-.5)*.018;o=vec4(c,1);}`);
 G.photos(0);let dt_=null,lay=null,l0=3,l1=8,x=0,fl=0,flr=0,flp=[0,0],nextFlood=5,flood=false,fT=0,Lx=0,Ly=0,li=0;const gc=document.createElement('canvas');gc.width=192;gc.height=108;const gx=gc.getContext('2d',{willReadFrequently:true});let gt=null;const ga=new Float32Array(192*108);const gpx=new Uint8Array(192*108*4);
 // exact distance to the letter edge gives a true V-shaped chisel cut
 const edt=(f,n,m)=>{const d=new Float32Array(Math.max(n,m)),v=new Int32Array(Math.max(n,m)),z=new Float32Array(Math.max(n,m)+1);const one=(get,set,len)=>{let k=0;v[0]=0;z[0]=-1e9;z[1]=1e9;for(let q=1;q<len;q++){const fq=get(q)+q*q;let s;do{const r=v[k];s=(fq-get(r)-r*r)/(2*q-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=1e9}k=0;for(let q=0;q<len;q++){while(z[k+1]<q)k++;const r=v[k];d[q]=(q-r)*(q-r)+get(r)}for(let q=0;q<len;q++)set(q,d[q])};const t=new Float32Array(Math.max(n,m));for(let c=0;c<n;c++){for(let r=0;r<m;r++)t[r]=f[r*n+c];one(q=>t[q],(q,a)=>f[q*n+c]=a,m)}for(let r=0;r<m;r++){for(let c=0;c<n;c++)t[c]=f[r*n+c];one(q=>t[q],(q,a)=>f[r*n+q]=a,n)}};
 const build=()=>{const W=G.w,H=G.h,port=W/H<.9;const Q=Math.min(1,1500/W),w=Math.round(W*Q),h=Math.round(H*Q);const c=document.createElement('canvas');c.width=w;c.height=h;const k=c.getContext('2d',{willReadFrequently:true});k.fillStyle='#fff';
  const put=(s,x0,x1,cy,al)=>{k.font='700 200px Asul';const m=k.measureText(s),bw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,bh=m.actualBoundingBoxAscent;let f=(x1-x0)/bw;k.font=`700 ${200*f}px Asul`;k.fillText(s,x0+m.actualBoundingBoxLeft*f,cy+bh*f/2);return bh*f};
  let ah,aw,ay,S,ax=W/2;if(port){const hh=put('LUCAS',w*.09,w*.91,h*.165);put('NDRN',w*.09,w*.91,h*.865);ah=H*.52;aw=ah/ARCH;if(aw>W*.70){aw=W*.70;ah=aw*ARCH}ay=H*.515+ah/2;S=W/520}else{ah=Math.min(H*.80,W*.52);aw=ah/ARCH;S=W/1280;const x0=w*.055,x1=Math.min(w*.565,x0+h*.98);const cy=h*.525,h1=(x1-x0)*.29;put('LUCAS',x0,x1,cy-h1*.70);put('NDRN',x0,x1,cy+h1*.70);ay=H*.525+ah/2;ax=W*.775}
  const im=k.getImageData(0,0,w,h).data,f=new Float32Array(w*h);for(let i=0;i<w*h;i++)f[i]=im[i*4+3]>127?1e9:0;edt(f,w,h);const cut=(port?w*.028:w*.017);const f2=new Float32Array(w*h);for(let i=0;i<w*h;i++){const a=im[i*4+3]/255;f2[i]=Math.min(1,Math.max(0,Math.sqrt(f[i])-.5+(a<1?a*.5:0))/cut)}
  // blur a little so the facets stay smooth
  let R=f2;for(let n=0;n<3;n++){const B=new Float32Array(w*h);for(let r=1;r<h-1;r++)for(let q=1;q<w-1;q++){const i=r*w+q;B[i]=(R[i]*4+(R[i-1]+R[i+1]+R[i-w]+R[i+w])*2+R[i-w-1]+R[i-w+1]+R[i+w-1]+R[i+w+1])/16}R=B}
  gl.activeTexture(gl.TEXTURE1);dt_=dt_||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,dt_);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,w,h,0,gl.RED,gl.FLOAT,R);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  lay={ah,aw,ax,ay,S,port};ga.fill(0)};
 return{frame(t,dt,P){if(G.fit()||!lay)build();const W=G.w,H=G.h,k=W/G.W,S=lay.S;
  const auto=!P.has&&!(P.touch&&(P.down||P.idle<2.5));let tx,ty;if(auto){const a=CALM?.9:t*.42;tx=W*(.5+.38*Math.sin(a-1.1));ty=H*(.48+.24*Math.sin(a*1.7+.6))}else{tx=P.x*k;ty=P.y*k}
  if(t<dt*1.5){Lx=tx;Ly=ty}const kk=auto?2:9;Lx=damp(Lx,tx,kk,dt);Ly=damp(Ly,ty,kk,dt);li=damp(li,1,1.6,dt);
  // gold stays for a while where the light has been
  const gw=192,gh=108,rx=(lay.port?115:120)*S/W*gw,ry=(lay.port?115:120)*S/H*gh,cx=Lx/W*gw,cy=Ly/H*gh,dc=Math.exp(-dt*.20);for(let r=0,i=0;r<gh;r++)for(let q=0;q<gw;q++,i++){const e=((q-cx)/rx)**2+((r-cy)/ry)**2;let v=ga[i]*dc;if(e<4)v=Math.min(1,v+Math.exp(-e*1.4)*dt*5);ga[i]=v;gpx[i*4]=v*255;gpx[i*4+3]=255}
  for(const p of P.taps){flp=[p.x*k,p.y*k];if(!flood){flood=true;flr=0;fl=1;fT=0}else fT=99}
  if(!CALM&&!flood){nextFlood-=dt;if(nextFlood<0){flood=true;flr=0;fl=1;fT=0;flp=[lay.ax,lay.ay-lay.ah*.5]}}
  if(flood){flr+=dt*lay.ah*.95;fT+=dt;if(fT>5){fl=damp(fl,0,2.6,dt);if(fl<.01){fl=0;flood=false;nextFlood=6;x=0.0001}}}
  if(x>0){x=Math.min(1,x+dt/1.1);if(x>=1){l0=l1;l1=mod(l1+1,NP);x=0}}
  if(window.NODRAW)return;gl.activeTexture(gl.TEXTURE2);if(!gt){gt=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,gt);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}gl.bindTexture(gl.TEXTURE_2D,gt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,192,108,0,gl.RGBA,gl.UNSIGNED_BYTE,gpx);
  gl.viewport(0,0,W,H);pr.use();const fk=1+(CALM?0:.035*Math.sin(t*11)+.03*Math.sin(t*17.3));pr.u('uR',W,H);pr.u('uA',lay.ax,lay.ay);pr.u('uS',S);pr.u('uT',t%50);pr.u('uAW',lay.aw);pr.u('uAH',lay.ah);pr.u('uL0',l0);pr.u('uL1',l1);pr.u('uX',smooth(0,1,x));pr.u('uFl',fl);pr.u('uFlR',flr);pr.u('uFlP',...flp);pr.u('uLI',li*fk);pr.u('uL',Lx,Ly,78*S);pr.i('uP',0);pr.i('uD',1);pr.i('uG',2);G.quad()},off(){G.off()}}}});
