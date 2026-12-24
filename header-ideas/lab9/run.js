// Loads the photos, tracks the pointer, runs one header at a time.
{const S=document.getElementById('stage'),$=i=>document.getElementById(i);let cur=null,k=0,t=0,last=0,manual=false,overlay=null;
const P={x:0,y:0,nx:0,ny:0,has:false,down:false,dx:0,dy:0,mx:0,my:0,wheel:0,idle:9,taps:[],ups:[],downs:[],touch:false};window.P=P;
const REDUCE=matchMedia('(prefers-reduced-motion:reduce)').matches;window.CALM=REDUCE;
let sx=0,sy=0,st=0,far=0;
const pos=e=>{const r=S.getBoundingClientRect(),k=S._k||1;return[(e.clientX-r.left)/k,(e.clientY-r.top)/k,{width:S.clientWidth,height:S.clientHeight}]};
const move=(x,y,W,H)=>{if(P.has){P.mx+=x-P.x;P.my+=y-P.y;if(P.down){P.dx+=x-P.x;P.dy+=y-P.y;far=Math.max(far,Math.hypot(x-sx,y-sy))}}P.x=x;P.y=y;P.nx=x/W*2-1;P.ny=y/H*2-1;P.has=true;P.idle=0};
const down=(x,y,W,H,touch)=>{if(touch)P.has=false;move(x,y,W,H);P.down=true;P.touch=touch;sx=x;sy=y;st=performance.now();far=0;P.downs.push({x,y})};
const up=(force)=>{if(!P.down)return;P.down=false;const tap=force||(far<9&&performance.now()-st<450);P.ups.push({x:P.x,y:P.y,tap});if(tap)P.taps.push({x:P.x,y:P.y});P.idle=0};
// Computer view: a 1280 x 720 screen scaled to fit. Phone view: a 390 x 760 screen. On a matching device it simply fills the window.
let view='pc';const fitStage=()=>{const A=$('area'),w=A.clientWidth,h=A.clientHeight;let W=w,H=h,k=1;if(view==='pc'&&(w<900||h>w)){W=1280;H=720;k=Math.min(w/W,h/H)}else if(view==='phone'&&w>560){W=390;H=760;k=Math.min(w/W,h/H,1.15)}S._k=k;S.style.width=W+'px';S.style.height=H+'px';S.style.transform=`translate(${(w-W*k)/2}px,${(h-H*k)/2}px) scale(${k})`;document.body.dataset.view=view;$('turn').hidden=!(view==='pc'&&h>w*1.1&&w<900)};
const setView=v=>{view=v;for(const b of document.querySelectorAll('#vw button'))b.setAttribute('aria-pressed',b.dataset.v===v);fitStage();if(cur)start(k)};addEventListener('resize',fitStage);for(const b of document.querySelectorAll('#vw button'))b.onclick=()=>setView(b.dataset.v);fitStage();
window.IN={move,down,up,S};
S.addEventListener('pointerdown',e=>{const[x,y,r]=pos(e);try{S.setPointerCapture(e.pointerId)}catch{}down(x,y,r.width,r.height,e.pointerType==='touch')});
S.addEventListener('pointermove',e=>{const[x,y,r]=pos(e);move(x,y,r.width,r.height)});
S.addEventListener('pointerup',()=>up());S.addEventListener('pointercancel',()=>up());S.addEventListener('pointerleave',()=>{if(!P.down)P.has=false});
S.addEventListener('wheel',e=>{e.preventDefault();P.wheel+=e.deltaY*(e.deltaMode?16:1);P.idle=0},{passive:false});
const step=dt=>{t+=dt;P.idle+=dt;
  if(overlay&&!overlay.isConnected)overlay=null;
  if(overlay&&P.taps.length){overlay.close();overlay=null;P.taps.length=0}
  if(cur)cur.frame(t,dt,P);P.dx=P.dy=P.mx=P.my=P.wheel=0;P.taps.length=P.ups.length=P.downs.length=0};
window.showPhoto=(i,x,y)=>{overlay=openPhoto(S,i,x,y)};
const start=n=>{if(cur){try{cur.off()}catch{}}overlay=null;S.innerHTML='<div class="top"><b>LN</b><span>Menu</span></div>';S.style.cursor='default';k=mod(n,HEADERS.length);const h=HEADERS[k];S.style.setProperty('--fg',h.diff?'#fff':h.fg||'#efe6d3');S.firstChild.style.mixBlendMode=h.diff?'difference':'normal';t=0;P.wheel=0;P.taps.length=0;$('nm').textContent=`${k+1}. ${h.name}`;$('ht').textContent=matchMedia('(hover:none)').matches?h.touch:h.hint;
  try{cur=h.make(S)}catch(e){cur=null;console.error(e);tag(S,'inset:0;display:grid;place-items:center;padding:24px;text-align:center','This header needs WebGL 2, which this browser has turned off.')}history.replaceState(null,'','#'+(k+1))};
let slow=0,seen=0;
// if the screen can't keep up, draw a little smaller
const pace=ms=>{if(ms>200||t<1)return;seen++;slow+=ms;if(seen>=45){const a=slow/seen;if(a>23&&window.GCUR&&GCUR.scale>.42)GCUR.scale*=.82;seen=slow=0}};
const loop=n=>{if(!manual){const ms=n-last,dt=Math.min(.05,ms/1000||.016);last=n;if(!document.hidden)pace(ms);step(dt)}requestAnimationFrame(loop)};
$('prev').onclick=()=>start(k-1);$('next').onclick=()=>start(k+1);
addEventListener('keydown',e=>{if(e.key==='ArrowLeft')start(k-1);if(e.key==='ArrowRight')start(k+1);if(e.key==='Escape'&&overlay){overlay.close();overlay=null}});
// used only to film the page frame by frame
window.LAB={setView,manual(v){manual=v},step,start,get cur(){return cur}};
let done=0;const load=s=>new Promise((r,j)=>{const im=new Image();im.onload=()=>{done++;$('pc').textContent=`${done} of ${PHOTO.length}`;r(im)};im.onerror=j;im.src=s});
Promise.all(PHOTO.map(p=>load(`img/b${p.f}.jpg`)).concat(document.fonts.load('700 100px Asul'),document.fonts.load('400 100px Asul'),document.fonts.load('500 14px DM'))).then(a=>{IMGS.push(...a.slice(0,PHOTO.length));const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d',{willReadFrequently:true});IMGS.forEach(im=>{x.drawImage(im,0,0,4,4);const d=x.getImageData(0,0,4,4).data;let r=0,g=0,b=0;for(let i=0;i<64;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}AVG.push([r,g,b].map(v=>Math.pow(v/16/255,2.0)))});
  $('wait').remove();start((parseInt(location.hash.slice(1))||1)-1);requestAnimationFrame(loop);window.READY=true}).catch(()=>{$('wait').textContent='The photos could not load. Reload the page.'})}
