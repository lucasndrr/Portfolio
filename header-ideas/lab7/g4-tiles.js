// Tiles 1: a medieval tiled floor used as a graphic system. Every tile flips on its own, and together they build patterns, the name and the photos.
HEADERS.push({name:'Tiles 1',diff:1,hint:'Move over the tiles to flip them. Click and a wave rebuilds the whole wall',touch:'Slide over the tiles to flip them. Tap and a wave rebuilds the whole wall',make(root){
 const G=make2D(root),x=G.x;let C=10,R=6,c=128,ox=0,oy=0,cells=[],sc=0,wave=null,clock=0,port=false,round=0;const Q=Math.PI/2;
 const rot=(k,f)=>{x.save();x.translate(.5,.5);x.rotate(k*Q);x.translate(-.5,-.5);f();x.restore()};
 // the shapes, each drawn in a 1 x 1 tile
 const S={
  leaf(){x.beginPath();x.arc(1,0,1,Math.PI/2,Math.PI);x.arc(0,1,1,-Math.PI/2,0);x.closePath();x.fill()},
  quarter(){x.beginPath();x.moveTo(0,0);x.arc(0,0,1,0,Q);x.closePath();x.fill()},
  arch(){x.beginPath();x.moveTo(0,1);x.lineTo(0,.6325);x.arc(.65,.6325,.65,Math.PI,Math.PI+1.3376);x.arc(.35,.6325,.65,-1.3376,0);x.lineTo(1,1);x.closePath();x.fill()},
  halfarch(){x.beginPath();x.moveTo(0,1);x.arc(1.3,1,1.3,Math.PI,Math.PI+.6931);x.arc(1.3-.0,1,0,0,0);x.lineTo(1,1);x.closePath();x.fill()},
  lozenge(){x.beginPath();x.moveTo(.5,0);x.lineTo(1,.5);x.lineTo(.5,1);x.lineTo(0,.5);x.closePath();x.fill()},
  diag(){x.beginPath();x.moveTo(0,0);x.lineTo(1,0);x.lineTo(0,1);x.closePath();x.fill()},
  rings(a,b){for(let i=0;i<5;i++){x.fillStyle=i%2?b:a;x.beginPath();x.moveTo(0,0);x.arc(0,0,1-i*.2,0,Q);x.closePath();x.fill()}},
  cross(){x.beginPath();for(let k=0;k<4;k++){const a=k*Q,p=(u,v)=>[.5+u*Math.cos(a)-v*Math.sin(a),.5+u*Math.sin(a)+v*Math.cos(a)];x.moveTo(.5,.5);x.lineTo(...p(.5,-.30));x.lineTo(...p(.5,.30));x.closePath()}x.fill()},
  ogee(){x.beginPath();x.moveTo(.5,0);x.arc(1,.0,.5,Math.PI,Q,true);x.arc(1,1,.5,-Q,-Math.PI,true);x.arc(0,1,.5,0,-Q,true);x.arc(0,0,.5,Q,0,true);x.closePath();x.fill()}};
 const build=()=>{const {W,H}=G;port=W/H<.9;C=port?6:10;c=W/C;R=Math.ceil(H/c-.02);oy=(H-R*c)/2;cells=[];for(let j=0;j<R;j++)for(let i=0;i<C;i++)cells.push({i,j,s:0,n:0,p:1,d:0,hot:0,hv:0,a:Math.random()<.5?0:1})};
 const h=(i,j,k)=>{const v=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};
 const glyphs={};const letter=(ch,l,t,w,hh)=>{const g=GL.grenze[ch];if(!glyphs[ch]){let a=1e9,b=-1e9,u=1e9,v=-1e9;for(const q of g.c)for(let i=1;i<q.length;i+=2){a=Math.min(a,q[i]);b=Math.max(b,q[i]);u=Math.min(u,q[i+1]);v=Math.max(v,q[i+1])}glyphs[ch]={a,b,u,v}}const m=glyphs[ch],p=new Path2D();const s=(hh*.80)/(m.v-m.u),sx=Math.min(s*1.25,(w*.86)/(m.b-m.a));glyph(p,g.c,l+w/2-(m.a+m.b)/2*sx,t+hh/2-(m.u+m.v)/2*s,sx,s);return p};
 // what tile (i,j) shows in pattern k. Drawn in tile space (0..1), photos and letters in screen space
 const paint=(q,k)=>{const {i,j}=q;const kk=k%6,rd=Math.floor(k/6);const par=(i+j)%2,m=x.getTransform();
  const pal=[[INK,RED],[RED,BO],[INK,BO],[BO,INK],[BO,RED],[RED,INK]];
  const base=(a)=>{x.fillStyle=a;x.fillRect(-.012,-.012,1.024,1.024)};
  const photo=(im,bi,bj,bw,bh)=>{const X=-(i-bi),Y=-(j-bj);cover(x,im,X,Y,bw,bh,1.02,.5,.36)};
  if(kk===0){ // four-leaf floor
   const big=((i>>1)+(j>>1))%2;const [a,b]=big?[RED,INK]:[INK,BO];base(a);x.fillStyle=b;rot((i%2)^(j%2),()=>S.leaf());}
  else if(kk===1){ // the name
   const top=Math.max(0,Math.floor((R-4)/2)+(port?0:0));const n=port?[['LU',0],['CAS',1]]:0;let L=null;if(!port){const r=j-top;if(r>=0&&r<2&&i<10)L=['LUCAS'[i>>1],(i>>1)*2,top];else if(r>=2&&r<4&&i<8)L=['NDRN'[i>>1],(i>>1)*2,top+2]}else{const rows=['LUC','AS*','NDR','N**'],tp=Math.max(0,Math.floor((R-8)/2)),r=j-tp;if(r>=0&&r<8){const ch=rows[r>>1][i>>1];if(ch!=='*')L=[ch,(i>>1)*2,tp+(r>>1)*2]}}
   if(L){const alt=((L[1]>>1)+(L[2]>>1))%2,[a,b]=alt?[RED,BO]:[INK,BO];base(a);x.save();x.beginPath();x.rect(-.012,-.012,1.024,1.024);x.clip();const p=letter(L[0],-(i-L[1]),-(j-L[2]),2,2);x.fillStyle=b;x.fill(p);x.restore()}
   else{const hd=h(i,j,rd);base(par?RED:INK);if(hd>.25){x.fillStyle=par?INK:RED;rot((i+j*2)%4,()=>S.quarter())}}}
  else if(kk===2){ // arched windows, two tiles wide and three high
   const bw=2,bh=3,bi=Math.floor(i/bw)*bw,off=Math.floor((R-6)/2)*0,bj=Math.floor(j/bh)*bh;const id=(bi/2*3+bj/3*5+rd*4+1)%NP;const [a]=[[INK],[RED]][((bi>>1)+bj/3)%2];base(a);x.save();x.beginPath();x.rect(-.012,-.012,1.024,1.024);x.clip();const p=new Path2D();archP(p,-(i-bi)+bw/2,-(j-bj)+bh-.0,bw*.90,bh-.14);x.clip(p);photo(IMGS[id],bi,bj,bw,bh);x.restore()}
  else if(kk===3){ // loose geometry
   const v=h(i,j,rd+3),u=h(j,i,rd+9),[a,b]=pal[Math.floor(u*6)];base(a);x.fillStyle=b;const r=Math.floor(h(i+5,j,rd)*4);if(v<.22)rot(r,()=>S.rings(b,a));else if(v<.40)rot(r,()=>S.quarter());else if(v<.54)S.arch();else if(v<.68)S.lozenge();else if(v<.80)S.cross();else if(v<.9)rot(r,()=>S.diag());else S.ogee()}
  else if(kk===4){ // one photo seen through all the leaves
   base(INK);x.save();rot((i%2)^(j%2),()=>{x.beginPath();x.arc(1,0,1,Math.PI/2,Math.PI);x.arc(0,1,1,-Math.PI/2,0);x.closePath()});x.clip();photo(IMGS[[10,0,9,1][rd%4]],0,0,C,R);x.restore()}
  else{ // crosses and lozenges, like a coat of arms
   const [a,b]=par?[BO,RED]:[RED,INK];base(a);x.fillStyle=b;par?S.lozenge():S.cross()}};
 const go=(px,py)=>{wave={x:px,y:py};sc=(sc+1)%48;for(const q of cells){const d=Math.hypot((q.i+.5)*c-px,oy+(q.j+.5)*c-py)/c;q.q=[...(q.q||[]),{t:d*.075,to:sc}]}clock=0};
 return{frame(t,dt,P){if(G.fit()||!cells.length){const a=G.W/C;if(!cells.length||Math.abs(a-c)>.5)build()}clock+=dt;const {W,H}=G;
  for(const p of P.taps)go(p.x,p.y);if(clock>4.2&&!CALM)go(round%2?W*.9:W*.1,(round++%3)*H*.5);
  const live=P.has&&(!P.touch||P.down)&&P.idle<1;
  for(const q of cells){if(q.q&&q.q.length){q.q[0].t-=dt;for(const e of q.q.slice(1))e.t-=dt;if(q.q[0].t<=0&&q.p>=1){q.n=q.q.shift().to;q.p=0;q.ax=(q.i+q.j)%2}}
   if(q.p<1){q.p=Math.min(1,q.p+dt/.46);if(q.p>=1)q.s=q.n}
   const over=live&&P.x>=q.i*c&&P.x<(q.i+1)*c&&P.y>=oy+q.j*c&&P.y<oy+(q.j+1)*c;if(over&&!q.was)q.ho=1.15;q.was=over;q.ho=Math.max(0,(q.ho||0)-(over?0:dt));q.hot=damp(q.hot,q.ho>0?1:0,11,dt)}
  if(window.NODRAW)return;x.setTransform(G.d,0,0,G.d,0,0);x.fillStyle=INK;x.fillRect(0,0,W,H);
  const face=(q,s,f,ax)=>{x.save();x.translate(q.i*c+c/2,oy+q.j*c+c/2);ax?x.scale(1,Math.max(.001,Math.abs(f))):x.scale(Math.max(.001,Math.abs(f)),1);x.translate(-c/2,-c/2);x.scale(c,c);x.beginPath();x.rect(-.012,-.012,1.024,1.024);x.clip();s==='h'?(()=>{const im=IMGS[(q.i*3+q.j*7+2)%NP];x.fillStyle=(q.i+q.j)%2?RED:BO;x.fillRect(0,0,1,1);const p=new Path2D();archP(p,.5,.95,.66,.90);x.clip(p);cover(x,im,.17,.05,.66,.9)})():paint(q,s);const k=1-Math.abs(f);if(k>.02){x.fillStyle=`rgba(0,0,0,${k*.45})`;x.fillRect(-.01,-.01,1.02,1.02)}x.restore()};
  for(const q of cells){let s=q.s,f=1;if(q.p<1){const e=easeIO(q.p);f=Math.cos(e*Math.PI);s=e<.5?q.s:q.n}if(q.hot>.01){const g=Math.cos(q.hot*Math.PI);if(q.hot>.5)s='h';f*=Math.abs(g)<.001?.001:Math.abs(g)}face(q,s,f,q.p<1?q.ax:(q.i+q.j)%2)}},off(){G.off()}}}});
