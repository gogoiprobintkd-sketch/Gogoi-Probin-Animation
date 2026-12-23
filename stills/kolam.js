// KOLAM, Tamil Nadu: rice flour on a washed floor; every dot is ringed and the whole knot is one unbroken line
R=rng(5);const g0=c.createRadialGradient(960,540,100,960,540,1150);g0.addColorStop(0,'#7c2a1a');g0.addColorStop(.6,'#5a1c14');g0.addColorStop(1,'#2a0d0c');c.fillStyle=g0;c.fillRect(0,0,W,H);
// swept, damp floor
for(let i=0;i<900;i++){const x=rr(-100,W),y=rr(-50,H+50),r=rr(80,420),a=rr(-.25,.25);c.strokeStyle=R()<.5?`rgba(255,170,120,${rr(.008,.03)})`:`rgba(20,0,0,${rr(.02,.07)})`;c.lineWidth=rr(2,16);c.beginPath();c.arc(x,y+r*2,r*2,-1.9+a,-1.2+a);c.stroke()}
const sh=c.createLinearGradient(0,0,1200,900);sh.addColorStop(0,'rgba(255,190,120,.20)');sh.addColorStop(.6,'rgba(255,190,120,0)');c.fillStyle=sh;c.fillRect(0,0,W,H);
// one-line kolam found by trying symmetric patterns until a single loop covers every dot
const N=4,S=102,ds=[];for(let y=-N;y<=N;y++)for(let x=-N;x<=N;x++)if(Math.abs(x)+Math.abs(y)<=N)ds.push([x,y]);const has=(x,y)=>Math.abs(x)+Math.abs(y)<=N,key=(x,y)=>x+','+y;
const D=[[0,-1],[1,0],[0,1],[-1,0]];let open;const ek=(x,y,k)=>k==1?`h${x},${y}`:k==3?`h${x-1},${y}`:k==2?`v${x},${y}`:`v${x},${y-1}`;
function orbit(x,y,k){const M=x=>x;/*4-fold turn*/let o=[];for(let i=0;i<4;i++){o.push(ek(x,y,k));[x,y]=[-y,x];k=(k+1)%4}return o}
function trace(){// state: at dot, entering midpoint a, leaving midpoint b (next clockwise or not)
 const seen=new Set,loops=[];for(const[x0,y0]of ds)for(let q=0;q<4;q++){const id0=key(x0,y0)+':'+q;if(seen.has(id0))continue;let x=x0,y=y0,q1=q,dir=1,l=[];for(let g=0;g<2000;g++){const id=key(x,y)+':'+q1;if(l.length&&id==id0&&dir==1)break;seen.add(id);
  // corner q1 lies between side q1 and side q1+1
  const a=dir>0?q1:(q1+1)%4,b=dir>0?(q1+1)%4:q1;l.push([x,y,a,b]);if(open.has(ek(x,y,b))){x+=D[b][0];y+=D[b][1];const en=(b+2)%4;/* going straight on */const ex=(dir>0)?(en+3)%4:(en+1)%4;dir=-dir;q1=dir>0?en:ex}else{q1=dir>0?(q1+1)%4:(q1+3)%4}}
  loops.push(l)}return loops}
let best=null;const reps=[];{const s=new Set;for(const[x,y]of ds)for(let k=0;k<4;k++)if(has(x+D[k][0],y+D[k][1])){const o=orbit(x,y,k);if(!o.some(e=>s.has(e))){o.forEach(e=>s.add(e));reps.push(o)}}}
for(let t=0;t<6000;t++){open=new Set;let n=0;reps.forEach(o=>{if(R()<.76)o.forEach(e=>open.add(e))});const L=trace();if(L.length==1&&L[0].length==ds.length*4&&(!best||open.size>best.size)){best=new Set(open)}}
console.log('single loop',!!best,'open',best&&best.size,'dots',ds.length);open=best||open;
const CX=960,CY=540,pts=[];trace()[0].forEach(([x,y,a,b])=>{const o=[CX+x*S,CY+y*S],ro=e=>open.has(ek(x,y,e))?.5:.41,m=[D[a][0]+D[b][0],D[a][1]+D[b][1]],k=(open.has(ek(x,y,a))&&open.has(ek(x,y,b)))?.262:.29;pts.push([o[0]+D[a][0]*S*ro(a),o[1]+D[a][1]*S*ro(a)],[o[0]+m[0]*k*S,o[1]+m[1]*k*S])});
const path=curve(pts,1,12);
// flour: grains thrown along the line, denser in the middle
function flour(p,w,den=1,col='255,250,238',close){const s=along(p,1.1,close);for(const o of[[3,5,'rgba(20,0,0,.35)',w*1.05]]){c.save();c.translate(o[0],o[1]);c.filter='blur(3px)';lin(c,close?[...p,p[0]]:p,o[2],o[3]);c.restore()}
 lin(c,close?[...p,p[0]]:p,`rgba(${col},.80)`,w*.62);s.forEach(q=>{const n=6*den;for(let i=0;i<n;i++){const g=(R()+R()+R()-1.5)/1.5,d=g*w*.78,z=rr(.6,1.9),v=1-Math.abs(g)*.5;c.fillStyle=`rgba(${R()<.2?'214,196,176':col},${v*rr(.4,1)})`;c.fillRect(q[0]-Math.sin(q[2])*d+rr(-1,1),q[1]+Math.cos(q[2])*d+rr(-1,1),z,z)}if(R()<.12){const d=rr(-1,1)*w*1.7;c.fillStyle=`rgba(${col},.5)`;c.fillRect(q[0]-Math.sin(q[2])*d,q[1]+Math.cos(q[2])*d,1.3,1.3)}})}
const heap=(x,y,r,col='255,250,238')=>{c.fillStyle='rgba(20,0,0,.35)';c.beginPath();c.arc(x+3,y+4,r,0,TAU);c.fill();for(let i=0;i<r*r*5;i++){const a=rr(0,TAU),d=Math.sqrt(R())*r*(R()<.1?1.25:1);c.fillStyle=`rgba(${col},${rr(.4,1)})`;c.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d,1.7,1.7)}};
// coloured powder petals between line and rim, kept few
const cols=['255,176,32','236,38,96','32,178,170','255,98,28'];
for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;for(let j=0;j<5;j++){const t=a+(j-2)*.17,r=455-Math.abs(j-2)*12,p=petal(CX+Math.cos(t)*(r-62),CY+Math.sin(t)*(r-62),t,86,40),l=layer();shp(l,p,'#000');const X=CX+Math.cos(t)*(r-20),Y=CY+Math.sin(t)*(r-20);c.save();poly(c,p,1);c.clip();c.fillStyle=`rgba(${cols[(k+j)%4]},.8)`;c.fill();for(let i=0;i<2600;i++){c.fillStyle=`rgba(${R()<.5?cols[(k+j)%4]:R()<.5?'255,255,255':'60,0,0'},${rr(.1,.5)})`;c.fillRect(X+rr(-50,50),Y+rr(-50,50),1.8,1.8)}c.restore();flour([...p,p[0]],5,.6)}}
ds.forEach(([x,y])=>heap(CX+x*S,CY+y*S,8.5));flour(path,11,1,undefined,1);
// side creepers with lotus
for(const s of[-1,1]){const X=960+s*700;for(let k=0;k<3;k++){const y=250+k*290;for(let j=0;j<8;j++){const t=j/8*TAU;flour((p=>[...p,p[0]])(petal(X+Math.cos(t)*24,y+Math.sin(t)*24,t,78,44)),6,.8)}heap(X,y,12,'255,176,32');for(let j=0;j<8;j++){const t=(j+.5)/8*TAU;heap(X+Math.cos(t)*108,y+Math.sin(t)*108,5.5)}if(k<2)for(const q of[-1,1])flour(curve([[X+q*20,y+118],[X+q*62,y+145],[X+q*20,y+172]]),6,.8)}}
// brass lamps
const lamp=(x,y,s=1)=>{c.save();const gl=c.createRadialGradient(x,y,5,x,y,330*s);gl.addColorStop(0,'rgba(255,190,80,.62)');gl.addColorStop(.3,'rgba(255,140,40,.22)');gl.addColorStop(1,'rgba(255,120,20,0)');c.globalCompositeOperation='screen';c.fillStyle=gl;c.fillRect(x-340*s,y-340*s,680*s,680*s);c.restore();c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(15,0,0,.5)';c.filter='blur(7px)';c.beginPath();c.ellipse(9,14,60,54,0,0,TAU);c.fill();c.filter='none';const p=[];for(let i=0;i<=60;i++){const a=i/60*TAU,r=50+22*Math.pow(Math.max(0,Math.cos(a+Math.PI/2)),9);p.push([Math.cos(a)*r,Math.sin(a)*r])}const b=c.createLinearGradient(-50,-50,50,50);b.addColorStop(0,'#ffe9a0');b.addColorStop(.4,'#d9962a');b.addColorStop(1,'#6e3a0c');shp(c,p,b,'#4d2607',2);const o=c.createRadialGradient(-6,-14,4,0,0,42);o.addColorStop(0,'#ffcf5a');o.addColorStop(.6,'#a85a10');o.addColorStop(1,'#5b2c08');shp(c,p.map(q=>[q[0]*.78,q[1]*.8]),o);lin(c,[[0,6],[0,-56]],'#fff3d6',6);const f=c.createRadialGradient(0,-66,2,0,-66,30);f.addColorStop(0,'#fffef0');f.addColorStop(.4,'#ffd34a');f.addColorStop(1,'rgba(255,110,10,0)');c.fillStyle=f;c.beginPath();c.arc(0,-66,30,0,TAU);c.fill();c.restore()};
for(const s of[-1,1])for(const y of[118,962])lamp(960+s*478,y,1);
// marigolds
const mari=(x,y,r)=>{dot(c,x+4,y+6,r,'rgba(20,0,0,.4)');for(let k=4;k>0;k--)for(let i=0;i<k*5+3;i++){const a=i/(k*5+3)*TAU+k;dot(c,x+Math.cos(a)*r*k/4.6,y+Math.sin(a)*r*k/4.6,r*.24,['#ffd23a','#ffb515','#ff9a0c','#f57c00'][4-k],'rgba(150,50,0,.35)',1)}};
for(let i=0;i<26;i++){const l=i%2?-1:1;mari(960+l*rr(845,945),rr(20,1060),rr(17,27))}
vig(c,.5);grain(c,18,1);
