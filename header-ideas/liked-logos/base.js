// Twelve more flat marks, from the second set of references. Each one is drawn from code, so it can move, react to the pointer and stay sharp at any size.
const TAU=Math.PI*2,Q=Math.PI/2,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,mod=(a,n)=>((a%n)+n)%n;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},io=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},ob=x=>{x=clamp(x);const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},eo=x=>1-Math.pow(1-clamp(x),4);
const INK='#100e0c',RED='#c3101c',BO='#efe6d3';
// pointed arch, centred on x, foot at y
const AR=1.3376;function arch(p,cx,yb,w,h){const a=w/2,ys=yb-h+1.2649*a;p.moveTo(cx-a,yb);p.lineTo(cx-a,ys);p.arc(cx+.3*a,ys,1.3*a,Math.PI,Math.PI+AR);p.arc(cx-.3*a,ys,1.3*a,-AR,0);p.lineTo(cx+a,yb);p.closePath()}
function glyphBox(f,s){let a=1e9,b=-1e9,u=1e9,v=-1e9,x=0;const o=[];for(let i=0;i<s.length;i++){const g=GL[f][s[i]];for(const q of g.c)for(let k=1;k<q.length;k+=2){a=Math.min(a,q[k]+x);b=Math.max(b,q[k]+x);u=Math.min(u,q[k+1]);v=Math.max(v,q[k+1])}o.push([g.c,x]);x+=g.a+((GL[f].kern||{})[s[i]+s[i+1]]||0)}return{o,a,b,u,v}}
// a word centred on 0,0 with a given height; my can stretch it
function type(p,f,s,cx,cy,h,my,wmax){const B=glyphBox(f,s),k=h/(B.v-B.u),kx=wmax?Math.min(k,wmax/(B.b-B.a)):k;for(const [c,x] of B.o)for(const q of c){const X=v=>cx+(v+x-(B.a+B.b)/2)*kx,Y=v=>my?my(v,x):cy+(v-(B.u+B.v)/2)*k,t=q[0];t==='M'?p.moveTo(X(q[1]),Y(q[2])):t==='L'?p.lineTo(X(q[1]),Y(q[2])):t==='Q'?p.quadraticCurveTo(X(q[1]),Y(q[2]),X(q[3]),Y(q[4])):t==='C'?p.bezierCurveTo(X(q[1]),Y(q[2]),X(q[3]),Y(q[4]),X(q[5]),Y(q[6])):p.closePath()}return(B.b-B.a)*kx}
const P2=f=>{const p=new Path2D();f(p);return p};
const ARC=1.37;
// bar with two pointed ends, from p to q
function bar(p,q,w){const a=Math.atan2(q[1]-p[1],q[0]-p[0]),c=Math.cos(a),s=Math.sin(a),n=[-s*w,c*w],e=[c*w,s*w];return[p,[p[0]+e[0]+n[0],p[1]+e[1]+n[1]],[q[0]-e[0]+n[0],q[1]-e[1]+n[1]],q,[q[0]-e[0]-n[0],q[1]-e[1]-n[1]],[p[0]+e[0]-n[0],p[1]+e[1]-n[1]]]}
const poly=(x,a)=>{x.beginPath();a.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath()};
const rr=(x,X,Y,w,h,r)=>{x.beginPath();x.roundRect(X,Y,w,h,r);x.fill()};
