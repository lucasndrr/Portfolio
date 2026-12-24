// Spire 1: blackletter with elastic stems. The letters shoot up like spires where you point, and each one is a window onto a photo.
HEADERS.push({name:'Spire 1',fg:INK,hint:'Move across: the letters shoot up under you and open onto a photo. Click for the next photo',touch:'Slide across to raise the letters. Tap for the next photo',make(root){
 const G=make2D(root),x=G.x;let rows=[],ports=false,ph=0,next=null,sh=0,first=true;const f='pirata';const XH=Math.abs(Math.min(...GL[f].u.c.flatMap(q=>q.length>2?[q[q.length-1]]:[0])));
 const lo=-XH*.36,hi=-XH*.60,ramp=S=>v=>v>lo?v:v<hi?v-S:v-S*(lo-v)/(lo-hi);
 const build=()=>{ports=G.W/G.H<.9;rows=(ports?['lucas','ndrn']:['lucasndrn']).map(s=>({w:setWord(f,s,-6),L:[...s].map(()=>({p:0,v:0,l:0}))}))};
 return{frame(t,dt,P){G.fit();if(!rows.length||(G.W/G.H<.9)!==ports)build();const {W,H}=G;const live=P.has&&(!P.touch||P.down)&&P.idle<3;sh+=dt;
  for(const p of P.taps)if(!next){next={t:0}}
  if(next){next.t+=dt;if(next.t>.42&&!next.d){next.d=1;ph=(ph+1)%NP}if(next.t>.6)next=null}
  const m=W*(ports?.045:.03),full=W-2*m;const R=rows.length;let i0=0;const geo=rows.map((r,ri)=>{const sx=full/r.w.w;const top=ports?(ri?H*.535:H*.105):H*.13,yb=ports?(ri?H*.955:H*.49):H*.945;return{sx,top,yb}});
  rows.forEach((r,ri)=>{const g=geo[ri];r.L.forEach((l,i)=>{const w=r.w[i],cx=m+(w.x+w.a/2)*g.sx,asc=(w.ch==='l'||w.ch==='d')?XH*1.45:XH*1.03;const max=Math.max(0,(g.yb-g.top)/g.sx-asc);let k;
    if(live&&(!ports||Math.abs((P.y<H*.51?0:1)-ri)<.5)){const d=(P.x-cx)/(W*(ports?.20:.105));k=.06+.94*Math.exp(-d*d)}else if(live)k=.10;
    else{const a=CALM?1.2:t*1.05;k=.5+.5*Math.sin(cx/W*5.2-a+ri*1.6);k=.06+.86*k*k}
    if(next)k=0;const dly=(ri*5+i)*.06;if(t<dly+.15&&first)k=0;l.k=k;spring(l,k*max,next?150:live?74:46,next?22:live?10.5:10,dt);l.p=Math.max(-XH*.12,l.p);l.l=damp(l.l,clamp(l.p/Math.max(1,max)),14,dt);l.max=max})});if(t>2)first=false;
  if(window.NODRAW)return;x.setTransform(G.d,0,0,G.d,0,0);x.fillStyle=BO;x.fillRect(0,0,W,H);const im=IMGS[[10,1,0,9,7,13,5,2][ph%8]];
  rows.forEach((r,ri)=>{const g=geo[ri];r.L.forEach((l,i)=>{const w=r.w[i],p=new Path2D();glyph(p,w.c,m+w.x*g.sx,g.yb,g.sx,g.sx,ramp(l.p));x.fillStyle=INK;x.fill(p);const v=smooth(.12,.92,l.l);if(v>.01){x.save();x.clip(p);const h=g.yb-g.top+90;x.beginPath();const y1=g.yb+60,yt=y1-h*v*1.12;x.rect(m+w.x*g.sx-40,yt,w.a*g.sx+80,y1-yt);x.clip();cover(x,im,0,ports?H*.05:0,W,ports?H*.92:H,1.04+.05*Math.sin(t*.2),.5,ports?.4:.36);x.restore()}})})},off(){G.off()}}}});
