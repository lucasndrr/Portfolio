// Gap 1: the name fills the screen. Wherever you point, the letters squeeze and an arch opens between them with a photo or a word.
HEADERS.push({name:'Gap 1',fg:BO,hint:'Move along the name: it opens wherever you point. Click to change the colour',touch:'Slide along the name: it opens under your finger. Tap to change the colour',make(root){
 const G=make2D(root),x=G.x;const T=[[INK,BO],[RED,BO],[BO,INK]];let th=0,wipe=null,rows=[],ports=false,size='';const words=['Concerts','People','Places'];let count=0,act=-1,hold=0,clock=0;
 const build=()=>{const p=G.W/G.H<.9;ports=p;rows=(p?['LUCAS','NDRN']:['LUCASNDRN']).map((s,r)=>{x.font='700 100px Asul';const L=[...s].map(c=>({c,w:x.measureText(c).width/100}));const u=L.reduce((a,b)=>a+b.w,0);return{s,L,u,gaps:Array.from({length:s.length-1},()=>({p:0,v:0,on:0,item:0})),y:{p:0,v:0}}})};
 const all=()=>rows.flatMap((r,i)=>r.gaps.map((g,j)=>({r:i,j,g})));
 const order=[4,1,6,3,0,7,2,5];let oi=0;
 // half of the pointed arch, thick in the middle and thin at the point, like the two halves of an O
 const half=(p,cx,yb,w,h,s,t)=>{const a=w/2,q=1.2649*a,ys=yb-h+q,X=v=>cx+s*v;const n=18;p.moveTo(X(a),yb);p.lineTo(X(a),ys);for(let i=1;i<=n;i++){const an=Math.acos(.3/1.3)*i/n;p.lineTo(X(-.3*a+1.3*a*Math.cos(an)),ys-1.3*a*Math.sin(an))}for(let i=n;i>=0;i--){const an=Math.acos(.3/1.3)*i/n,k=t*(1-.86*Math.pow(i/n,1.4));p.lineTo(X(Math.max(0,-.3*a+1.3*a*Math.cos(an)-k)),ys-(1.3*a-k*.15)*Math.sin(an)+k*.2*Math.sin(an))}p.lineTo(X(a-t),yb);p.closePath()};
 const scene=(bg,fg,t)=>{const {W,H}=G;x.fillStyle=bg;x.fillRect(0,0,W,H);const m=ports?W*.05:W*.034,full=W-2*m;const F=rows.map(r=>full/r.u);const cap=.655;
  rows.forEach((r,ri)=>{const fs=Math.min(F[ri],ports?H*.2:H*.46),ch=fs*cap,ph=ports?Math.min(H*.30,ch*2.9):Math.min(H*.80,ch*3.1),cy=(ports?H*(ri?.66:.36):H*.52)+r.y.p,yb=cy+ch/2;
   const open=r.gaps.map(g=>{const it=g.item,isW=it%2===1;const full_=isW?wordW('grenze',words[(it>>1)%3])*fs*.86+fs*.52:ph/ARCH+fs*.10;return{o:clamp(g.p,0,1.15),w:full_*clamp(g.p,0,1.15),full:full_,isW,it}});
   const used=open.reduce((a,b)=>a+b.w,0),sq=(full-used)/r.u/fs;let X=m;r.cx=[];
   r.L.forEach((l,i)=>{const w=l.w*fs*sq;x.save();x.translate(X,yb);x.scale(sq,1);x.font=`700 ${fs}px Asul`;x.fillStyle=fg;x.fillText(l.c,0,0);x.restore();X+=w;r.cx[i]=X;
    const g=open[i];if(g&&g.w>1){const c=X+g.w/2,e=clamp(g.o);const brk=smooth(.02,.22,g.o);const hw=ch/ARCH*.86;
      if(g.isW){const s=fs*.86,p=new Path2D(),wd=words[(g.it>>1)%3],ww=wordW('grenze',wd)*s;x.save();x.beginPath();x.rect(c-g.w/2+fs*.12,cy-H,Math.max(0,g.w-fs*.24),2*H);x.clip();word(p,'grenze',wd,c-ww/2,yb,s);x.fillStyle=fg;x.fill(p);x.restore()}
      else{const im=IMGS[(g.it*5+3)%NP],hh=lerp(ch*.2,ph,Math.pow(e,.8)),ww=Math.max(0,Math.min(hh/ARCH,g.w-fs*.02));if(ww>2){x.save();const p=new Path2D();archP(p,c,cy+hh/2,ww,Math.max(hh,ww*.7));x.clip(p);cover(x,im,c-ph/ARCH/2-4,cy-ph/2,ph/ARCH+8,ph,1.12-.12*e);x.restore()}}
      if(brk>0&&g.isW){const t_=ch*.13*brk,p=new Path2D();x.fillStyle=fg;const bw=ch*.50;for(const s of [-1,1])half(p,c+s*Math.max(0,g.w/2-fs*.05-bw/2),yb,bw,ch*1.02,s,t_);x.globalAlpha=brk;x.fill(p);x.globalAlpha=1}}
    if(g)X+=g.w})})};
 return{frame(t,dt,P){if(G.fit()||!rows.length)if((G.W/G.H<.9)!==ports||!rows.length)build();clock+=dt;hold+=dt;const A=all();
  for(const p of P.taps){wipe={x:p.x,y:p.y,r:0,to:(th+1)%3};hold=0}
  let want=act;const live=P.has&&P.idle<2.2&&(!P.touch||P.down);
  if(live){let b=1e9;A.forEach((a,i)=>{const r=rows[a.r];if(!r.cx)return;const gx=r.cx[a.j]+(clamp(a.g.p)*0),dy=ports?Math.abs(P.y-G.H*(a.r?.66:.36))*1.6:0;let gw=0;const d=Math.abs(P.x-gx-(i===act?a.g.w2||0:0))+dy;if(d<b){b=d;want=i}});if(act>=0&&act!==want){const a=A[act],r=rows[a.r],l=r.cx[a.j],w=(a.g.w2||0)*2;if(P.x>l-6&&P.x<l+w+6&&(!ports||Math.abs(P.y-G.H*(a.r?.66:.36))<G.H*.13))want=act}}
  else if(!CALM||act<0){if(act<0&&hold>1.3){want=(ports?[1,5,3,4,2,6]:order)[oi++%(ports?6:8)]%A.length;hold=0}else if(act>=0&&hold>2.7){want=(oi%4===3)?-1:(ports?[1,5,3,4,2,6]:order)[oi%(ports?6:8)]%A.length;oi++;hold=0}}
  if(want!==act){if(want>=0){A[want].g.item=count++}act=want;if(live)hold=0}
  A.forEach((a,i)=>{const on=i===act;spring(a.g,on?1:0,on?62:78,on?11.5:15,dt);if(!on&&a.g.p<0){a.g.p=0;a.g.v*=-.2}});
  rows.forEach((r,ri)=>{const other=rows[1-ri];const push=ports?(other.gaps.some((g,j)=>A[act]&&A[act].g===g&&g.item%2===0)?(ri?1:-1)*G.H*.045:0):0;spring(r.y,push,60,13,dt)});
  if(window.NODRAW)return;x.setTransform(G.d,0,0,G.d,0,0);scene(...T[th]);A.forEach(a=>{const it=a.g.item,isW=it%2===1,r=rows[a.r],fs=Math.min((G.W-2*(ports?G.W*.05:G.W*.034))/r.u,ports?G.H*.2:G.H*.46);a.g.w2=(isW?wordW('grenze',words[(it>>1)%3])*fs*.86+fs*.52:(ports?Math.min(G.H*.30,fs*1.9):Math.min(G.H*.8,fs*2.03))/ARCH+fs*.1)*clamp(a.g.p)/2});
  if(wipe){wipe.r+=dt/.8;const R=Math.hypot(G.W,G.H)*1.5*easeIO(clamp(wipe.r));x.save();const p=new Path2D();archP(p,wipe.x,wipe.y+R*.62,R*2/ARCH,R*2);x.clip(p);scene(...T[wipe.to]);x.restore();if(wipe.r>=1){th=wipe.to;wipe=null}}
  root.style.setProperty('--fg',T[wipe&&wipe.r>.5?wipe.to:th][1])},off(){G.off()}}}});
