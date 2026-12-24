// Ring 1: a ring of cut brush strokes turns in space around the name. The photo lives inside the ring and passes over the letters.
HEADERS.push({name:'Ring 1',fg:BO,hint:'Move to tilt the ring, drag to spin it. Click to flip it to the next photo',touch:'Drag to tilt and spin the ring. Tap to flip it to the next photo',make(root){
 const G=make2D(root),x=G.x;const N=96;let A=[],B=[],ph=0,nx=null;let grain=null;
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 // strokes: runs of a few segments with the same height, cut square at the ends
 const roll=()=>{const mk=(base,amp,every)=>{const o=[];while(o.length<N){const n=2+Math.floor(rnd()*every),h=base+(rnd()-.5)*amp,sl=(rnd()-.5)*.05;for(let i=0;i<n&&o.length<N;i++)o.push([h+sl*i/n,h+sl*(i+1)/n])}return o};A=mk(.40,.34,6);B=mk(-.30,.05,16);const q=Math.floor(rnd()*N);for(let i=0;i<14;i++){const h=-.30-(i%7<4?.14:.07);B[(q+i)%N]=[h,h]}};roll();
 let ax=.3,ay=0,vx=0,vy=0,spin=0,vs=.25,flip={p:0,v:0},flipTo=0;
 return{frame(t,dt,P){G.fit();const {W,H}=G,port=W/H<.9;const R=port?W*.40:Math.min(H*.40,W*.3),cx=W/2,cy=H*(port?.49:.51);
  const live=P.has&&(!P.touch||P.down||P.idle<1.2);let tx,ty;if(live){tx=clamp((P.x-cx)/(R*1.55),-1,1)*1.18;ty=clamp((P.y-cy)/(R*1.35),-1,1)*1.18}else{const a=CALM?.6:t*.62;const m=.72+.55*Math.sin(a*.83-.6);tx=Math.cos(a)*m;ty=Math.sin(a)*m*.95}
  const k=live?26:9,c=live?8.5:5.5;vx+=((tx-ax)*k-vx*c)*dt;vy+=((ty-ay)*k-vy*c)*dt;ax+=vx*dt;ay+=vy*dt;
  if(P.down&&Math.abs(P.dx)>0)vs=lerp(vs,P.dx/R/Math.max(dt,.008)*.9,.3);vs=damp(vs,CALM?0:.28,1.1,dt);spin+=vs*dt;
  for(const p of P.taps){flipTo+=Math.PI;nx={done:false}}spring(flip,flipTo,30,8.6,dt);if(nx&&!nx.done&&Math.abs(flip.p-flipTo)<Math.PI/2){nx.done=true;ph=(ph+1)%NP;roll()}
  if(!CALM&&!live){this.a=(this.a||0)+dt;if(this.a>6.5){this.a=0;flipTo+=Math.PI;nx={done:false}}}else this.a=0;
  if(window.NODRAW)return;x.setTransform(G.d,0,0,G.d,0,0);x.fillStyle='#a90413';x.fillRect(0,0,W,H);
  // turn: spin round its own axis, then lean toward the pointer, then the flip
  const tl=Math.hypot(ax,ay),dir=Math.atan2(ay,ax);const ct=Math.cos(tl),st=Math.sin(tl),cf=Math.cos(flip.p),sf=Math.sin(flip.p),cd=Math.cos(dir),sd=Math.sin(dir);
  const M=(X,Y,Z)=>{let a=X*cd+Y*sd,b=-X*sd+Y*cd;let c1=a*ct+Z*st,z=-a*st+Z*ct;let X2=c1*cd-b*sd,Y2=c1*sd+b*cd;return[X2,Y2*cf-z*sf,Y2*sf+z*cf]};const D=3.3;
  const pj=(q)=>{const s=D/(D-q[2]);return[cx+q[0]*R*s,cy+q[1]*R*s]};
  const back=new Path2D(),front=new Path2D();const quad=(p,a,b,c,d)=>{let s=0;const v=[a,b,c,d];for(let i=0;i<4;i++){const e=v[i],f=v[(i+1)%4];s+=e[0]*f[1]-f[0]*e[1]}if(s<0)v.reverse();p.moveTo(...v[0]);p.lineTo(...v[1]);p.lineTo(...v[2]);p.lineTo(...v[3]);p.closePath()};
  const e=.004;for(let i=0;i<N;i++){const a0=i/N*Math.PI*2+spin-e,a1=(i+1)/N*Math.PI*2+spin+e,am=(a0+a1)/2;const n=M(Math.cos(am),Math.sin(am),0),mid=M(Math.cos(am),Math.sin(am),(A[i][0]+B[i][0])/2);const fr=n[0]*(0-mid[0])+n[1]*(0-mid[1])+n[2]*(D-mid[2])>0;const c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1);quad(fr?front:back,pj(M(c0,s0,A[i][0])),pj(M(c1,s1,A[i][1])),pj(M(c1,s1,B[i][1])),pj(M(c0,s0,B[i][0])))}
  const im=IMGS[[12,0,3,13,9,10,1,5][ph%8]],bx=R*1.62;const put=(p,dk)=>{x.save();x.clip(p);cover(x,im,cx-bx,cy-bx*1.05,bx*2,bx*2.1,1.02,.5,.30);if(dk){x.fillStyle=`rgba(20,2,4,${dk})`;x.fillRect(0,0,W,H)}x.restore()};
  put(back,.30);const s=port?R*.72:R*.74,l1=wordW('cook','Lucas')*s,l2=wordW('cook','Ndrn')*s;const tp=new Path2D();word(tp,'cook','Lucas',cx-l1/2,cy-s*.10,s);word(tp,'cook','Ndrn',cx-l2/2,cy+s*.70,s);x.fillStyle='#fbeee8';x.fill(tp);put(front,0);
  if(!grain){grain=document.createElement('canvas');grain.width=grain.height=220;const g=grain.getContext('2d'),q=g.createImageData(220,220);for(let i=0;i<q.data.length;i+=4){const v=Math.random()*255;q.data[i]=q.data[i+1]=q.data[i+2]=v;q.data[i+3]=16}g.putImageData(q,0,0);grain=x.createPattern(grain,'repeat')}x.save();x.fillStyle=grain;x.globalCompositeOperation='overlay';x.fillRect(0,0,W,H);x.restore()},off(){G.off()}}}});
