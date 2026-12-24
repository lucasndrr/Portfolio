// Nested 1: arches inside arches, always moving toward you. The name changes colour with every band it crosses. Photos come out of the centre.
HEADERS.push({name:'Nested 1',diff:1,hint:'Move to bend the tunnel. Scroll or drag to go faster or backwards. Click for a burst',touch:'Drag to bend the tunnel and change its speed. Tap for a burst',make(root){
 const G=make2D(root),x=G.x;const PAT=[.13,.13,.13,.13,.13,.13,.66],SUM=PAT.reduce((a,b)=>a+b,0),CUM=PAT.reduce((a,b)=>[...a,a.at(-1)+b],[0]);let u=.55,v=.24,cx=0,cy=0,vx=0,vy=0,burst=0,px=.0,py=0;
 // layer k: how deep it is, and whether it is a colour band or a photo
 const at=k=>Math.floor(k/7)*SUM+CUM[mod(k,7)];
 return{frame(t,dt,P){G.fit();const {W,H}=G,port=W/H<.9;const live=P.has&&(!P.touch||P.down||P.idle<1);const tx=live?P.nx:Math.sin(t*.47)*.62,ty=live?P.ny:Math.sin(t*.71+1)*.5;
  vx+=((tx-cx)*34-vx*8.5)*dt;vy+=((ty-cy)*34-vy*8.5)*dt;cx+=vx*dt;cy+=vy*dt;
  for(const p of P.taps)burst=2.6;burst=damp(burst,0,1.9,dt);v+=(-P.wheel*-.0011)+(P.down?-P.dy*.0045:0);v=clamp(v,-1.8,2.2);v=damp(v,CALM?.05:.24,1.3,dt);u+=(v+burst)*dt;
  if(window.NODRAW)return;x.setTransform(G.d,0,0,G.d,0,0);
  const a0=port?W*1.55:Math.max(W*.62,H*.86);const fs0=port?W*.255:W*.138;x.textAlign='center';x.textBaseline='alphabetic';
  // first layer that still covers the screen
  let k=Math.floor(u/SUM)*7-9;while(at(k+1)-u<-1.15)k++;k-=1;let n=0;const T=(fill)=>{x.fillStyle=fill;if(port){x.font=`700 ${fs0}px Asul`;x.fillText('LUCAS',W/2,H*.5-fs0*.06);x.fillText('NDRN',W/2,H*.5+fs0*.76)}else{x.font=`700 ${fs0}px Asul`;x.fillText('LUCASNDRN',W/2,H*.52+fs0*.33)}};
  for(;n<34;n++,k++){const d=at(k)-u,s=Math.exp(-d*1.45);const hw=a0*s*.62;if(hw<2.2)break;const w=hw*2,h=w*ARCH;const far=clamp(1-Math.min(1,s*.82));const X=W/2+cx*W*(port?.30:.27)*far,Y=H*.5+cy*H*.24*far;const yb=Y+h*.47;const kind=mod(k,7);
   x.save();const p=new Path2D();if(n===0)p.rect(0,0,W,H);else archP(p,X,yb,w,h);x.clip(p);
   if(kind===6){const im=IMGS[mod(Math.floor(k/7)*5+3,NP)];cover(x,im,X-w/2,yb-h,w,h,1.02);x.globalCompositeOperation='difference';T('#f4efe6')}else{const odd=kind%2;x.fillStyle=odd?INK:RED;x.fillRect(0,0,W,H);T(odd?BO:INK)}x.restore()}},off(){G.off()}}}});
