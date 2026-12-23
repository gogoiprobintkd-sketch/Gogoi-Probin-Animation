// Extra helpers for the newer styles
const shp=(k,p,f,s,w)=>{poly(k,p,1);k.lineJoin='round';if(f){k.fillStyle=f;k.fill()}if(s){k.strokeStyle=s;k.lineWidth=w||3;k.stroke()}};
const lin=(k,p,s,w)=>{poly(k,p);k.lineCap=k.lineJoin='round';k.strokeStyle=s;k.lineWidth=w;k.stroke()};
const dot=(k,x,y,r,f,s,w)=>{k.beginPath();k.arc(x,y,Math.max(0,r),0,TAU);if(f){k.fillStyle=f;k.fill()}if(s){k.strokeStyle=s;k.lineWidth=w;k.stroke()}};
const smooth=(p,n=10)=>curve(p,1,n);
// Tapered limb: points are [x,y,width]
function limb(p,n=8){const q=curve(p.map(a=>[a[0],a[1]]),0,n),N=q.length,L=[],Rr=[];q.forEach((a,i)=>{const u=i/(N-1)*(p.length-1),k=Math.min(p.length-2,u|0),w=(p[k][2]+(p[k+1][2]-p[k][2])*(u-k))/2,A=q[Math.max(0,i-1)],B=q[Math.min(N-1,i+1)],t=Math.atan2(B[1]-A[1],B[0]-A[0]);L.push([a[0]+Math.sin(t)*w,a[1]-Math.cos(t)*w]);Rr.push([a[0]-Math.sin(t)*w,a[1]+Math.cos(t)*w])});
 const e=q[N-1],r=p[p.length-1][2]/2,t=Math.atan2(e[1]-q[N-2][1],e[0]-q[N-2][0]),cap=[];if(r>3)for(let i=1;i<6;i++){const a=t-Math.PI/2+i/6*Math.PI;cap.push([e[0]+Math.cos(a)*r,e[1]+Math.sin(a)*r])}return[...L,...cap,...Rr.reverse()]}
const petal=(x,y,t,l,w,sharp=.85)=>{const o=[];for(let i=0;i<=12;i++){const u=i/12;o.push([u*l,Math.sin(Math.PI*Math.pow(u,sharp))*w/2])}return[...o,...o.slice(1,-1).reverse().map(q=>[q[0],-q[1]])].map(([u,v])=>[x+u*Math.cos(t)-v*Math.sin(t),y+u*Math.sin(t)+v*Math.cos(t)])};
const mv=(p,dx,dy,s=1,fl=1)=>p.map(q=>[q[0]*s*fl+dx,q[1]*s+dy,...(q[2]!=null?[q[2]*s]:[])]);
// Marks that follow the outline of a shape, ring after ring inward (distance field)
function rings(p,band,step,draw,start=.6){const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.floor(Math.min(...xs))-3,y0=Math.floor(Math.min(...ys))-3,w=Math.ceil(Math.max(...xs))-x0+4,h=Math.ceil(Math.max(...ys))-y0+4,m=layer(w,h);m.translate(-x0,-y0);shp(m,p,'#000');const a=m.getImageData(0,0,w,h).data,d=new Float32Array(w*h);
 for(let i=0;i<w*h;i++)d[i]=a[i*4+3]>127?1e6:0;const g=(x,y)=>x<0||y<0||x>=w||y>=h?0:d[y*w+x],q=Math.SQRT2;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(d[i])d[i]=Math.min(d[i],g(x-1,y)+1,g(x,y-1)+1,g(x-1,y-1)+q,g(x+1,y-1)+q)}
 for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;if(d[i])d[i]=Math.min(d[i],g(x+1,y)+1,g(x,y+1)+1,g(x+1,y+1)+q,g(x-1,y+1)+q)}
 const cell=step/1.5,G=new Map;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const v=d[y*w+x];if(v<band*start)continue;const k=Math.round(v/band-start),e=v-(k+start)*band;if(Math.abs(e)>.6)continue;const cx=x/cell|0,cy=y/cell|0;let ok=1;for(let j=-2;j<3&&ok;j++)for(let i=-2;i<3&&ok;i++){const s=G.get((cy+j)*9999+cx+i);if(s)for(const z of s)if(z[2]==k?(z[0]-x)**2+(z[1]-y)**2<step*step:(z[0]-x)**2+(z[1]-y)**2<(band*.6)**2){ok=0;break}}
  if(!ok)continue;const key=cy*9999+cx;(G.get(key)||G.set(key,[]).get(key)).push([x,y,k]);const gx=g(x+3,y)-g(x-3,y),gy=g(x,y+3)-g(x,y-3);draw(x+x0,y+y0,Math.atan2(gx,-gy),k,v)}}
const dash=(k,x,y,t,l,w,s)=>{k.strokeStyle=s;k.lineWidth=w;k.lineCap='round';k.beginPath();k.moveTo(x-Math.cos(t)*l/2,y-Math.sin(t)*l/2);k.lineTo(x+Math.cos(t)*l/2,y+Math.sin(t)*l/2);k.stroke()};
function vig(c,a=.4,col='0,0,0'){const g=c.createRadialGradient(W/2,H/2,520,W/2,H/2,1180);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(1,`rgba(${col},${a})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
