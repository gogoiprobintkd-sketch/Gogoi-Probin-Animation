// GAMOSA motion test: 10 s, 60 fps. frame(i) draws any frame on its own.
const c=document.getElementById('c').getContext('2d',{willReadFrequently:false});
const FPS=60,DUR=10,G=18,U=6,GW=320,GH=180,RED=[205,20,38],GOLD=[224,150,28];
const hash=(x,y,s=0)=>{let n=Math.imul(x+1,374761393)+Math.imul(y+1,668265263)+Math.imul(s+1,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),io=t=>{t=cl(t);return t*t*t*(t*(6*t-15)+10)},mix=(a,b,t)=>a+(b-a)*t;
// ---------- Motif chart: one cell = one thread crossing ----------
const CY=90,raster=layer(160*4,GH*4);
function rhino(put,cx,f,ph,nod){const b=raster,W4=640;b.globalCompositeOperation='source-over';b.clearRect(0,0,W4,GH*4);const ox=80,by=Math.abs(Math.sin(ph))*-1.2;
 const T=(p,dy=0)=>p.map(([x,y])=>[(ox+x)*4,(CY+y+dy)*4]),sh=(p,dy)=>{poly(b,T(p,dy),1);b.fill()};b.fillStyle='#000';
 const leg=(hx,w,h,a)=>{const k=Math.sin(a)*7,l=Math.max(0,Math.cos(a))*3.2*(ph?1:0);sh([[hx-w/2-.5,7],[hx+w/2+.5,7],[hx+w/2+k,h-l],[hx-w/2+k,h-l]])};
 leg(-10,8,28,ph+Math.PI);leg(2,8,28,ph);leg(-26,12,30,ph);leg(14,12,30,ph+Math.PI);
 sh(curve([[-30,-12],[-20,-18],[-4,-17],[10,-19],[19,-16],[23,-8],[23,6],[18,14],[-28,16],[-34,6],[-34,-4]],1),by);
 const hd=by+nod;sh(curve([[16,-15],[22,-14],[27,-10],[33,-6],[38,-1],[40,6],[37,10],[29,10],[21,8],[16,6]],1),hd);sh([[35,-3],[41,-15],[42,-14],[40,2]],hd);sh([[18,-12],[16,-22],[22,-20],[24,-11]],hd);
 const tl=Math.sin(ph*1.5)*3;sh([[-33,-6],[-39-tl*.4,2],[-39-tl,12],[-36.5-tl,12],[-36,3],[-31,0]],by);
 b.globalCompositeOperation='destination-out';b.lineWidth=6;const l=(p,d=by)=>{poly(b,T(p,d));b.stroke()};l([[-14,-19],[-17,-4],[-14,16]]);l([[9,-20],[6,-5],[10,14]]);l([[21,-16],[18,-4],[21,9]],hd);l([[-14,7],[8,7]]);
 const eye=(x,y,d)=>b.fillRect((ox+x-1)*4,(Math.round(CY+y+d)-1)*4,8,8);[[-25,-6],[-25,2],[-5,-8],[-5,0],[1,-4]].forEach(([x,y])=>eye(x,y,by));eye(30,-2,hd);
 const d=b.getImageData(0,0,W4,GH*4).data;for(let y=CY-26;y<CY+32;y++)for(let x=0;x<160;x++){let s=0;for(let j=0;j<4;j++)for(let i=0;i<4;i++)s+=d[((y*4+j)*W4+x*4+i)*4+3]>128;if(s>8)put(f>0?cx-ox+x:cx+ox-x,y)}}
function chart(a){// a: life of the motifs. walk = leg phase, flow = centre rings, slide = small crosses
 const m=new Uint8Array(GW*GH),px=(x,y,w=1,h=1)=>{x=Math.round(x);y=Math.round(y);for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<GW&&j<GH)m[j*GW+i]=1};
 const loz=(cx,cy,r,f)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.abs(x)+Math.abs(y);if(d<=r&&f(Math.abs(x),Math.abs(y),d))px(cx+x,cy+y)}};
 // borders, mirrored top and bottom
 for(let x=0;x<GW;x++)for(let y=0;y<46;y++){let r=0;if([1,2,17,18,42,43].includes(y))r=1;
  if(y>=4&&y<15){const v=y-4,u=Math.abs((x+160)%16-8);r=Math.abs(u-v*.8)<1.7||(v>7&&u<2)||(v<3&&u>6)}
  if(y>=21&&y<40){const v=Math.abs(y-30),u=Math.abs((x+160)%20-10),d=u+v;r=d<=3||(d>=6&&d<=8)||(u>=8&&v>=7&&u+v>=16)}
  if(r){m[y*GW+x]=1;m[(GH-1-y)*GW+x]=1}}
 const fl=a.flow|0;loz(160,CY,36,(x,y,d)=>d>=33||(d>=26&&d<=28)||(d<=22&&(((x+y-fl)%6+6)%6<3)&&!(x<2||y<2)&&d>6)||d<=4||(d<=24&&(x<1||y<1)&&d>6));
 const ray=a.flow?(a.flow>>1)%3:0;for(const s of[-1,1])for(const v of[-1,1])for(let i=0;i<4;i++){const bx=10+i*7,by=36-i*7;for(let q=0;q<5;q++)px(160+s*(bx+q+ray*.7),CY+v*(by-4+q+ray*.7));px(160+s*(bx+5+ray*.7)-1,CY+v*(by+1+ray*.7)-(v<0?1:0),3,2)}
 rhino(px,77,1,a.walk,a.nod);rhino(px,243,-1,a.walk,a.nod);
 for(const cx of[18,302]){px(cx,CY-28,1,58);for(let i=0;i<6;i++){const y=CY+22-i*8,w=Math.round(Math.sin(a.sway+i*.7)*1.3*(a.walk?1:0));for(let q=1;q<11-i;q++){px(cx-q,y-q*.6+w*q/10,1,2);px(cx+q,y-q*.6-w*q/10,1,2)}const e=11-i;loz(cx-e,Math.round(y-e*.6+w),2,()=>1);loz(cx+e,Math.round(y-e*.6-w),2,()=>1)}loz(cx,CY-32,5,(x,y,d)=>d!=3);px(cx-6,CY+30,13,2)}
 for(const cx of[120,200])for(const y of[CY-31,CY+31])loz(cx,y,5,(x,y,d)=>d!=3);
 for(let i=0;i<27;i++){const x=8+i*12;if(x>104&&x<216)continue;loz(x,CY-39,1,()=>1);loz(x,CY+39,1,()=>1)}
 return m}
// ---------- Cloth, drawn once at 18 px per thread ----------
const cloth=layer(GW*G,GH*G),rgb=(a,f)=>`rgb(${a.map(v=>Math.min(255,v*f)|0)})`;
let cur=chart({flow:0,walk:0,nod:0,sway:0});const still=cur;
function cell(m,x,y){const k=cloth,X=x*G,Y=y*G,r=m[y*GW+x],up=(x+y)%2,gold=y==46||y==47||y==GH-47||y==GH-48,wv=.95+hash(0,y)*.08,wp=.95+hash(x,0,3)*.08,j=.96+hash(x,y,5)*.08;
 const weft=r||gold||up,col=r?RED:gold?GOLD:[250,246,236],f=weft?wv*j:wp*j;
 k.fillStyle=r?'#5c0610':gold?'#7a4c08':'#b9b09c';k.fillRect(X,Y,G,G);
 if(weft){for(let i=0;i<8;i++){const v=(i+.5)/8*2-1,s=.62+.46*Math.sqrt(1-v*v*.92)-v*.08;k.fillStyle=rgb(col,f*s);k.fillRect(X,Y+1+i*2,G,2)}
  k.lineWidth=1;for(let i=0;i<4;i++){const h=hash(x,y,20+i);k.strokeStyle=i%2?'rgba(255,255,255,.17)':'rgba(40,0,0,.13)';k.beginPath();k.moveTo(X+i*4.5+h*2,Y+15);k.lineTo(X+i*4.5+4+h*2,Y+3);k.stroke()}
  if(!r&&!gold){k.fillStyle='rgba(60,40,20,.13)';k.fillRect(X,Y,2,G);k.fillRect(X+G-2,Y,2,G)}else if(!up){k.fillStyle='rgba(30,0,0,.13)';k.fillRect(X+7,Y+1,3,16)}}
 else{for(let i=0;i<8;i++){const v=(i+.5)/8*2-1,s=.66+.42*Math.sqrt(1-v*v*.92)-v*.05;k.fillStyle=rgb(col,f*s);k.fillRect(X+1+i*2,Y,2,G)}k.lineWidth=1;for(let i=0;i<4;i++){const h=hash(x,y,20+i);k.strokeStyle=i%2?'rgba(255,255,255,.3)':'rgba(60,40,20,.12)';k.beginPath();k.moveTo(X+3,Y+i*4.5+3+h*2);k.lineTo(X+15,Y+i*4.5+h*2);k.stroke()}
  k.fillStyle='rgba(60,40,20,.13)';k.fillRect(X,Y,G,2);k.fillRect(X,Y+G-2,G,2)}
 if(!r&&y&&m[(y-1)*GW+x]){k.fillStyle='rgba(80,10,15,.20)';k.fillRect(X,Y,G,4)}}
for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)cell(cur,x,y);
function setChart(m){for(let i=0;i<m.length;i++)if(m[i]!=cur[i]||(i>=GW&&m[i-GW]!=cur[i-GW]))cell(m,i%GW,i/GW|0);cur=m}
// Open warp threads, two states as the shed changes
const HW=60,warps=[0,1].map(s=>{const k=layer(GW*G,HW);for(let x=0;x<GW;x++){const X=x*G,hi=(x+s)%2,f=(hi?1:.7)*(.95+hash(x,0,3)*.08);k.fillStyle='rgba(0,0,0,.45)';k.fillRect(X+(hi?9:6),0,8,HW);for(let i=0;i<5;i++){const v=(i+.5)/5*2-1;k.fillStyle=rgb([250,245,232],f*(.6+.45*Math.sqrt(1-v*v*.9)));k.fillRect(X+3+i*2,0,2,HW)}}return k.canvas});
// Shuttle, drawn once, moving right
const SH=layer(1500,420);{const k=SH;k.translate(750,200);k.scale(3,3);const b=curve([[-215,2],[-150,-30],[0,-42],[150,-30],[215,2],[150,32],[0,42],[-150,32]],1);k.shadowColor='rgba(0,0,0,.6)';k.shadowBlur=40;k.shadowOffsetY=42;const g=k.createLinearGradient(0,-40,0,44);g.addColorStop(0,'#f7bd70');g.addColorStop(.42,'#bd6c29');g.addColorStop(1,'#59280b');k.fillStyle=g;poly(k,b,1);k.fill();k.shadowColor='transparent';k.save();poly(k,b,1);k.clip();
 for(let i=0;i<60;i++){const v=hash(i,1)*2-1;k.strokeStyle=i%3?'rgba(70,28,6,.22)':'rgba(255,215,150,.2)';k.lineWidth=.6+hash(i,2);poly(k,curve([[-212,v*4],[-100,v*34],[100,v*35],[212,v*4]]));k.stroke()}k.restore();
 k.strokeStyle='rgba(255,226,170,.7)';k.lineWidth=2;poly(k,curve([[-190,-10],[-130,-31],[0,-39.5],[130,-31],[190,-10]]));k.stroke();for(const s of[-1,1]){k.fillStyle='#c9ced6';poly(k,curve([[s*219,2],[s*192,-10],[s*184,2],[s*192,13]],1),1);k.fill()}
 k.fillStyle='#2b1006';const hole=curve([[-108,0],[-92,-19],[92,-19],[108,0],[92,19],[-92,19]],1);poly(k,hole,1);k.fill();for(let i=0;i<58;i++){const x=-86+i*3,h=14.5-Math.abs(i-29)*.13;const q=k.createLinearGradient(0,-h,0,h);q.addColorStop(0,'#8f0d1e');q.addColorStop(.35,'#f04a5c');q.addColorStop(1,'#6d0714');k.strokeStyle=q;k.lineWidth=2.7;k.beginPath();k.moveTo(x,-h);k.lineTo(x+2,h);k.stroke()}}
// ---------- Timeline ----------
const PT=[1.05,.92,.78,.62,.5,.42,.36,.33,.3,.3,.3,.3,.3],PA=[1,1,2,4,7,11,15,18,19,19,19,18,16],START=30;
const passes=[];{let t=.0,r=START;PT.forEach((d,i)=>{passes.push({t,d,r,a:PA[i],i});t+=d;r+=PA[i]})}
const last=passes[passes.length-1],WEAVE_END=last.t+last.d;
const REST=215,LOOSE=30;
function state(t){let p=passes[0];for(const q of passes)if(t>=q.t)p=q;const u=cl((t-p.t)/p.d),done=t>=WEAVE_END;
 const hitIn=cl((u-.62)/.18),out=cl((u-.8)/.2);let off=REST;if(u>.62)off=u<.8?mix(REST,3,hitIn*hitIn):mix(3,REST,io(out));
 const rows=p.r+(u<.8?0:p.a<4?p.a:p.a*io(out*.9+.1)),exit=done?Math.pow(t-WEAVE_END,2)*2600:0;return{p,u,done,off:off+exit,rows:done?GH:Math.min(GH,rows),dir:p.i%2?-1:1,shed:(p.i+(u>=.8?1:0))%2}}
const fellAt=t=>{let f=START;for(const p of passes){if(t>=p.t+p.d)f=p.r+p.a;else if(t>=p.t)f=p.r+p.a*io((t-p.t)/p.d)}return Math.min(f,GH)};
function camera(t){const k=io((t-1.7)/4.3),z=mix(2.55,1,k)*(1+.045*io((t-6.7)/3.3)),fy=fellAt(t)*U+62;let y=mix(fy,540,io((t-2.0)/4.0)),x=mix(690,960,k);
 for(const p of passes){const h=t-(p.t+p.d*.8);if(h>0&&h<.35)y+=Math.sin(h*42)*Math.exp(-h*16)*3.2*cl(z-.9,0,1.2)}
 const hx=960/z,hy=540/z;return{z,x:cl(x,hx,1920-hx),y:Math.max(y,hy)}}
function life(t){const a=t-7.0;if(a<=0)return still;const s=Math.floor(a*14);if(s>=36)return still;return chart({flow:s>>0,walk:.0001+s*TAU/12,nod:Math.sin(s*TAU/12)*1.2,sway:s*TAU/18})}
function draw(t){const s=state(t),q=camera(t),Z=q.z,X=x=>(x-q.x)*Z+960,Y=y=>(y-q.y)*Z+540,fy=s.rows*U;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 // loom shadow behind the threads
 const g=c.createLinearGradient(0,Y(fy),0,Y(fy+420));g.addColorStop(0,'#04211a');g.addColorStop(1,'#0f5a47');c.fillStyle=g;c.fillRect(0,0,W,H);
 const top=Y(fy);if(top<H)c.drawImage(warps[s.shed],0,0,GW*G,HW,X(0),top-1,1920*Z,H-top+2);
 if(top>0){const rows=s.rows;c.drawImage(cloth.canvas,0,0,GW*G,rows*G,X(0),Y(0),1920*Z,rows*U*Z)}
 if(top<H+300){
 {const h=16*Z,k=c.createLinearGradient(0,top,0,top+h);k.addColorStop(0,'rgba(0,12,8,.55)');k.addColorStop(1,'rgba(0,12,8,0)');c.fillStyle=k;c.fillRect(0,top,W,h)}
 // weft, shuttle
 if(!s.done){const vis=960/Z,A=q.x-vis-330,B=q.x+vis+330,k=cl(s.u/.62),e=k<.5?2*k*k*.9+.1*k:1-(2*(1-k)*(1-k)*.9+.1*(1-k)),sx=s.dir>0?mix(A,B,e):mix(B,A,e),sy=fy+100,edge=s.dir>0?A-60:B+60,tail=sx-s.dir*96;
  const lo=Math.min(LOOSE,s.off-1);if(s.u<.8&&(s.u>.02)){const pts=[];const n=40;for(let i=0;i<=n;i++){const v=i/n,x=mix(edge,s.u<.62?tail:(s.dir>0?B:A),v),d=Math.abs(x-tail);let y=fy+3+lo*io((x-edge)*s.dir/500)*.8+Math.sin(x/70)*1.6*Math.min(1,lo/20);if(s.u<.62)y=mix(sy,y,io(d/300));pts.push([X(x),Y(y)])}
   for(const[d,co,w]of[[2.6,'rgba(0,0,0,.45)',5.6],[0,'#86091a',5],[-.6,'#dd2238',3.4],[-1.4,'rgba(255,185,178,.75)',1]]){poly(c,pts.map(p=>[p[0],p[1]+d*Z]));c.lineCap=c.lineJoin='round';c.strokeStyle=co;c.lineWidth=w*Z;c.stroke()}}
  if(s.u<.64){c.save();c.translate(X(sx),Y(sy));c.scale(Z/3*s.dir,Z/3);c.rotate(-.025);c.drawImage(SH.canvas,-750,-200);c.restore()}}
 // reed: bamboo rails with fine teeth
 const ry=Y(fy+s.off);if(ry<H+20){const th=92*Z,bar=(y,h)=>{const b=c.createLinearGradient(0,y,0,y+h);b.addColorStop(0,'#ffe9a0');b.addColorStop(.3,'#e6aa42');b.addColorStop(.75,'#a9701f');b.addColorStop(1,'#5c3509');c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=16*Z;c.shadowOffsetY=8*Z;c.fillStyle=b;c.fillRect(-60,y,W+120,h);c.restore();for(let i=0;i<9;i++){const x=X(60+i*236);c.fillStyle='rgba(80,42,6,.6)';c.fillRect(x,y,5*Z,h);c.fillStyle='rgba(255,240,180,.6)';c.fillRect(x+5*Z,y,4*Z,h)}};
  const x0=Math.max(0,Math.floor((q.x-960/Z)/12)-1);for(let i=x0;i<160&&X(i*12)<W;i++){const x=X(i*12+5.6);c.fillStyle='#7a4a14';c.fillRect(x,ry+10*Z,2.2*Z,th);c.fillStyle='rgba(255,220,140,.7)';c.fillRect(x,ry+10*Z,.8*Z,th)}
  bar(ry,30*Z);bar(ry+30*Z+th-10*Z,64*Z)}}
}
function light(t){const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,238,196,.13)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,16,10,.36)');c.fillStyle=g;c.fillRect(0,0,W,H);
 const k=(t-6.35)/1.1;if(k>0&&k<1){const x=mix(-700,W+700,k),s=c.createLinearGradient(x-330,0,x+330,190);s.addColorStop(0,'rgba(255,246,214,0)');s.addColorStop(.5,'rgba(255,246,214,.34)');s.addColorStop(1,'rgba(255,246,214,0)');c.save();c.globalCompositeOperation='soft-light';c.fillStyle=s;c.fillRect(0,0,W,H);c.restore()}}
const acc=layer();
function frame(i){const t=i/FPS;setChart(life(t));const n=t<2.8?14:t<WEAVE_END+.4?8:1;if(n==1){draw(t)}else{for(let k=0;k<n;k++){draw(Math.max(0,t+(k/n-.5)*.62/FPS));acc.globalAlpha=1/(k+1);acc.drawImage(c.canvas,0,0)}acc.globalAlpha=1;c.drawImage(acc.canvas,0,0)}light(t)}
// ---------- Frame export ----------
(async()=>{const p=new URLSearchParams(location.search);if(!p.has('list')){let s=performance.now();const l=()=>{frame(Math.floor((performance.now()-s)/1000*FPS)%(FPS*DUR));requestAnimationFrame(l)};return l()}
 try{for(const i of p.get('list').split(',').map(Number)){frame(i);const b=await new Promise(r=>c.canvas.toBlob(r,'image/jpeg',.96));await fetch('/f/'+i,{method:'POST',body:b})}}catch(e){await fetch('/err',{method:'POST',body:String(e.stack)})}await fetch('/done',{method:'POST'})})();
