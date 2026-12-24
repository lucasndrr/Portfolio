// Helpers for the flat, graphic headers: a crisp 2D canvas and letters as outlines that can be bent and stretched.
const INK='#100e0c',RED='#c3101c',BO='#efe6d3';
function make2D(root){const c=document.createElement('canvas');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';root.appendChild(c);const x=c.getContext('2d');const G={c,x,W:0,H:0,d:1};
  G.fit=()=>{const r={width:root.clientWidth,height:root.clientHeight},d=window.FILM?1.5:Math.min((window.devicePixelRatio||1)*(root._k||1),2.5),w=Math.round(r.width*d),h=Math.round(r.height*d);const ch=w!==c.width||h!==c.height;if(ch){c.width=w;c.height=h}G.W=r.width;G.H=r.height;G.d=d;x.setTransform(d,0,0,d,0,0);return ch};G.off=()=>c.remove();return G}
// letters of a word: position and advance, in thousandths of the type size
function setWord(f,s,track=0){let x=0;const o=[];for(let i=0;i<s.length;i++){const g=GL[f][s[i]];o.push({ch:s[i],x,a:g.a,c:g.c});x+=g.a+track+((GL[f].kern||{})[s[i]+s[i+1]]||0)}o.w=x-track;return o}
// outline as a path. mx,my can remap every point (stretching stems, slicing, waving)
function glyph(p,c,ox,oy,sx,sy=sx,my=null){const X=v=>ox+v*sx,Y=v=>oy+(my?my(v):v)*sy;for(const q of c){const t=q[0];if(t==='M')p.moveTo(X(q[1]),Y(q[2]));else if(t==='L')p.lineTo(X(q[1]),Y(q[2]));else if(t==='Q')p.quadraticCurveTo(X(q[1]),Y(q[2]),X(q[3]),Y(q[4]));else if(t==='C')p.bezierCurveTo(X(q[1]),Y(q[2]),X(q[3]),Y(q[4]),X(q[5]),Y(q[6]));else p.closePath()}return p}
function word(p,f,s,ox,oy,size,track=0){const w=setWord(f,s,track);for(const g of w)glyph(p,g.c,ox+g.x*size/1000,oy,size/1000);return w.w*size/1000}
const wordW=(f,s,track=0)=>setWord(f,s,track).w/1000;
// pointed arch as a canvas path, x centred, y = foot
function archP(p,cx,yb,w,h){const a=w/2,R=1.3*a,q=1.2649*a;const ys=yb-h+q,al=Math.atan2(q,.3*a);p.moveTo(cx-a,yb);p.lineTo(cx-a,ys);p.arc(cx+.3*a,ys,R,Math.PI,Math.PI+al*0+Math.acos(.3/1.3)*0+Math.asin(0)+ (Math.PI-Math.acos(-.3/1.3)),false);p.arc(cx-.3*a,ys,R,-Math.acos(.3/1.3),0,false);p.lineTo(cx+a,yb);p.closePath();return p}
// draw a photo to fill a box
function cover(x,im,l,t,w,h,z=1,fx=.5,fy=.4){const s=Math.max(w/im.width,h/im.height)*z,iw=im.width*s,ih=im.height*s;x.drawImage(im,l-(iw-w)*fx,t-(ih-h)*fy,iw,ih)}
const spring=(o,to,k,c,dt)=>{const n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;for(let i=0;i<n;i++){o.v+=((to-o.p)*k-o.v*c)*h;o.p+=o.v*h}return o.p};
