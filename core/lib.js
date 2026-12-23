// Shared helpers. Every picture is drawn from a fixed seed, so a frame always comes out the same.
const W=1920,H=1080,TAU=Math.PI*2;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let R=rng(7);const rr=(a,b)=>a+(b-a)*R();
const layer=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
const poly=(c,p,close)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(close)c.closePath()};
// Smooth curve through points, returned as many small points
function curve(p,close,n=12){const o=[],N=p.length,g=i=>close?p[(i+N)%N]:p[Math.max(0,Math.min(N-1,i))];
 for(let i=0;i<(close?N:N-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}
 if(!close)o.push(p[N-1]);return o}
// Points at equal spacing along a line, with direction
function along(p,step,close){const o=[];let need=0;const q=close?[...p,p[0]]:p;for(let i=0;i<q.length-1;i++){const[a,b]=[q[i],q[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!l)continue;while(need<=l){const t=need/l;o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0])]);need+=step}need-=l}return o}
function grain(c,amt,size=1){const w=Math.ceil(W/size),h=Math.ceil(H/size),g=layer(w,h),d=g.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=R()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=R()*amt}g.putImageData(d,0,0);c.drawImage(g.canvas,0,0,W,H)}
