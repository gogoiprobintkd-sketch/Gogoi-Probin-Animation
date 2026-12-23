// GAMOSA motion 2: river, Bihu, jaapi. 10 s, 60 fps. Pictures live on a 320 x 180 thread grid.
const c=document.getElementById('c').getContext('2d');
const FPS=60,DUR=10,G=12,U=6,GW=320,GH=180,STEP=15;
const hash=(x,y,s=0)=>{let n=Math.imul(x+1,374761393)+Math.imul(y+1,668265263)+Math.imul(s+1,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),io=t=>{t=cl(t);return t*t*t*(t*(6*t-15)+10)},mix=(a,b,t)=>a+(b-a)*t,back=t=>{t=cl(t)-1;return 1+2.2*t*t*t+1.2*t*t};
// ---------- Thread tiles: white, red, gold; weft or warp on top; 8 variants ----------
const COL=[[250,246,236],[205,20,38],[232,158,28]],DK=['#b9b09c','#5c0610','#7a4c08'],V=8,atlas=layer(V*G,6*G),rgb=(a,f)=>`rgb(${a.map(v=>Math.min(255,v*f)|0)})`;
for(let k=0;k<3;k++)for(let up=0;up<2;up++)for(let v=0;v<V;v++){const a=atlas,X=v*G,Y=(k*2+up)*G,f=.95+v/V*.09,weft=k||up;a.save();a.beginPath();a.rect(X,Y,G,G);a.clip();a.fillStyle=DK[k];a.fillRect(X,Y,G,G);
 for(let i=0;i<10;i++){const u=(i+.5)/10*2-1,s=.62+.46*Math.sqrt(1-u*u*.92)-u*.07;a.fillStyle=rgb(COL[k],f*s);weft?a.fillRect(X,Y+1+i,G,1):a.fillRect(X+1+i,Y,1,G)}
 a.lineWidth=.8;for(let i=0;i<3;i++){const h=hash(v,k*2+up,i);a.strokeStyle=i%2?'rgba(255,255,255,.2)':'rgba(40,0,0,.12)';a.beginPath();if(weft){a.moveTo(X+i*4+h*2,Y+10);a.lineTo(X+i*4+3+h*2,Y+2)}else{a.moveTo(X+2,Y+i*4+3+h);a.lineTo(X+10,Y+i*4+h)}a.stroke()}
 a.fillStyle='rgba(60,30,15,.13)';if(!k)weft?(a.fillRect(X,Y,1,G),a.fillRect(X+G-1,Y,1,G)):(a.fillRect(X,Y,G,1),a.fillRect(X,Y+G-1,G,1));else if(!up)a.fillRect(X+5,Y+1,2,10);a.restore()}
const cloth=layer(GW*G,GH*G),cur=new Uint8Array(GW*GH).fill(9);
function paint(m){for(let i=0;i<m.length;i++)if(m[i]!=cur[i]){const x=i%GW,y=i/GW|0;cloth.drawImage(atlas.canvas,(hash(x,y)*V|0)*G,(m[i]*2+(x+y)%2)*G,G,G,x*G,y*G,G,G);cur[i]=m[i]}}
// ---------- Vector sketch, sampled down to threads ----------
const Q=4,k=layer(GW*Q,GH*Q),sm=layer(GW,GH);k.scale(Q,Q);k.lineCap='round';k.lineJoin='round';sm.imageSmoothingQuality='high';
const RD='#ff0000',GD='#00ff00';let ink=RD;
const on=q=>{k.globalCompositeOperation=q?'source-over':'destination-out';if(q){ink=q;k.fillStyle=k.strokeStyle=q}};
const fil=p=>{poly(k,p,1);k.fill()},lin=(p,w)=>{poly(k,p);k.lineWidth=w;k.stroke()},dsc=(x,y,r)=>{k.beginPath();k.arc(x,y,r,0,TAU);k.fill()},ring=(x,y,r,w)=>{k.beginPath();k.arc(x,y,r,0,TAU);k.lineWidth=w;k.stroke()},dia=(x,y,r)=>fil([[x-r,y],[x,y-r],[x+r,y],[x,y+r]]);
function sample(fn){k.save();k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-over';k.clearRect(0,0,GW*Q,GH*Q);k.restore();on(RD);fn();sm.clearRect(0,0,GW,GH);sm.drawImage(k.canvas,0,0,GW,GH);const d=sm.getImageData(0,0,GW,GH).data,m=new Uint8Array(GW*GH);for(let i=0;i<m.length;i++)if(d[i*4+3]>120)m[i]=d[i*4+1]>d[i*4]?2:1;return m}
// Border runs on every picture; it drifts one thread at a time
function border(m,s){for(let y=0;y<22;y++)for(let x=0;x<GW;x++){let r=0;if(y==1||y==2||y==17||y==18)r=1;else if(y==20)r=2;else if(y>=4&&y<15){const v=y-4,u=Math.abs((x+s+1600)%16-8);r=Math.abs(u-v*.8)<1.7||(v>7&&u<2)||(v<3&&u>6)?1:0}else r=0;m[y*GW+x]=r;const x2=GW-1-x;m[(GH-1-y)*GW+x2]=r}return m}
// ---------- 1. River ----------
function bird(x,y,s,f){lin([[x-9*s,y-f*5*s],[x-3*s,y-1.5*s],[x,y+1*s],[x+3*s,y-1.5*s],[x+9*s,y-f*5*s]],2*s)}
function river(n){return sample(()=>{const t=n/STEP,rise=io(t/1.9),sy=mix(122,68,rise),bx=mix(118,196,cl(t/3.6)),bob=Math.sin(t*3.4)*1.6,tilt=Math.sin(t*3.4+1)*.022;
 on(GD);dsc(160,sy,19);on(0);ring(160,sy,14.5,1.6);on(RD);dsc(160,sy,9);for(let i=0;i<24;i++){const a=i/24*TAU+t*.35,r=i%2?31:37;lin([[160+Math.cos(a)*24,sy+Math.sin(a)*24],[160+Math.cos(a)*r,sy+Math.sin(a)*r]],2)}
 // hills hide the rising sun
 on(0);k.fillRect(0,113,GW,60);const hill=[];for(let x=0;x<=GW;x+=4)hill.push([x,113-13*Math.abs(Math.sin(x/44+.5))-6*Math.sin(x/90)]);fil([...hill,[GW,120],[0,120]]);on(RD);lin(hill,2.2);lin(hill.map(p=>[p[0],p[1]+5]),1.3);on(0);k.fillRect(0,115,GW,60);
 on(RD);[[52,50,1.15,0],[84,38,.9,1.3],[262,44,1.1,2],[236,60,.8,3.4],[288,66,.8,.7]].forEach(([x,y,s,p])=>bird(x+t*5,y,s,Math.sin(t*11+p)));
 // water: broken wefts sliding both ways
 for(let j=0;j<9;j++){const y=119+j*4.6,d=j%2?1:-1,g=24+(j*7)%13;on(j%3==1?GD:RD);for(let x=-60;x<GW+60;x+=g){const X=x+((t*d*(15+j*2))%g),L=g*.56,h=Math.sin(X/19+t*3+j)*1.5;lin([[X,y+h],[X+L*.5,y+h-1.7],[X+L,y+h]],1.7)}}
 // boat
 k.save();k.translate(bx,124+bob);k.rotate(tilt);on(0);fil(curve([[-70,-19],[-44,-5],[0,0],[44,-5],[72,-22],[58,10],[0,18],[-56,10]],1));on(RD);fil(curve([[-66,-17],[-44,-3],[0,2],[44,-3],[69,-20],[54,7],[30,13],[0,15],[-30,13],[-52,7]],1));on(0);lin(curve([[-50,2],[-22,7],[0,8],[22,7],[50,1]]),1.6);on(GD);lin(curve([[-46,6],[-22,10.5],[0,11.5],[22,10.5],[46,5]]),1.7);
 on(RD);fil([...curve([[-26,0],[-25,-17],[-8,-25],[9,-17],[10,1]]),[10,2]]);on(0);for(let i=0;i<4;i++)lin([[-21+i*8,-1],[-21+i*8,-24+Math.abs(i-1.5)*3.6]],1.3);lin([[-25,-9],[10,-9]],1.3);
 const row=Math.sin(t*3.4);on(RD);fil([[33,-2],[46,-2],[43,-20],[35,-20]]);fil([[33,-19],[45,-19],[47+row*2,-37],[34+row*2,-37]]);dsc(41+row*3,-43,5);on(GD);fil([[31+row*3,-45],[51+row*3,-45],[41+row*3,-54]]);on(0);lin([[33,-19.5],[46,-19.5]],1.3);on(RD);const hx=57+row*5;lin([[44+row*2,-34],[51+row*3,-29],[hx,-33]],3);lin([[hx-6-row*2,-60],[hx+12+row*7,20]],2.2);k.restore()})}
// ---------- 2. Bihu ----------
function dancer(x,y,b,f,arm){// b: beat phase, arm 0 hips .. 1 raised
 const sw=Math.sin(b)*5*f,bob=-Math.abs(Math.sin(b))*2.6,T=p=>p.map(([u,v])=>[x+u*f,y+v+(v<-3?bob:0)]),hip=sw*.8,ch=-sw*.35;
 on(RD);fil(T(curve([[hip-9,-47],[hip+9,-47],[hip*.7+13,-26],[17-sw*.5,-3],[0-sw*.5,-1],[-17-sw*.5,-3],[hip*.7-13,-26]],1)));fil(T([[ch-10,-69],[ch+10,-69],[hip+7.5,-48],[hip-7.5,-48]]));
 on(0);lin(T([[hip-9,-47.5],[hip+9,-47.5]]),1.6);lin(T([[ch+8,-69],[hip-6,-49]]),1.8);
 on(GD);lin(T([[-14.5-sw*.45,-8],[-sw*.45,-6],[14.5-sw*.45,-8]]),2.4);on(0);lin(T([[hip*.6-12,-22],[hip*.6+12,-22]]),1.2);for(let i=-2;i<=2;i++)lin(T([[hip*.6+i*5-1.2,-14.5],[hip*.6+i*5+1.2,-14.5]]),2.2);
 const hx=ch+Math.sin(b*2)*1.4;on(RD);lin(T([[ch,-69],[hx,-74]]),4.5);dsc(...T([[hx,-79]])[0],6.6);dsc(...T([[hx-7,-81]])[0],4.4);on(GD);dsc(...T([[hx-9.5,-85]])[0],2.4);on(0);lin(T([[hx-3.4,-84],[hx-3.4,-76]]),1);
 for(const s of[-1,1]){const w=Math.sin(b*2+s)*2.5,e=[ch+s*mix(21,20,arm),mix(-58,-73,arm)],h=[mix(hip+s*9,ch+s*mix(17,14,arm)+w,arm),mix(-46,-93,arm)+w*arm];on(0);lin(T([[ch+s*10,-67],e,h]),6);on(RD);lin(T([[ch+s*9,-67],e,h]),3.7);if(arm>.4)lin(T([h,[h[0]-s*5,h[1]-3]]),2.4);on(GD);lin(T([[mix(e[0],h[0],.72)-1.6,mix(e[1],h[1],.72)],[mix(e[0],h[0],.72)+1.6,mix(e[1],h[1],.72)]]),2.6)}
}
function dhol(x,y,b,f){const hop=-Math.abs(Math.sin(b))*6,L=Math.sin(b),T=p=>p.map(([u,v])=>[x+u*f,y+v+hop]);
 on(RD);fil(T([[-9,-38],[9,-38],[13,-22],[17,-8+L*3],[9,-8+L*3],[1,-24],[-7,-8-L*3],[-15,-8-L*3],[-13,-22]]));lin(T([[13,-9+L*3],[13-L*1,-1],[18,-1]]),3.6);lin(T([[-11,-9-L*3],[-11,-1],[-6,-1]]),3.6);
 fil(T([[-11,-64],[11,-64],[9,-38],[-9,-38]]));on(0);lin(T([[-9,-38],[9,-38]]),1.4);on(RD);lin(T([[0,-64],[1+L,-69]]),5);dsc(...T([[1+L,-74]])[0],6.6);on(GD);lin(T([[-5+L,-77],[8+L,-77]]),3);lin(T([[-5+L,-77],[-12+L,-72-L*2]]),2.4);
 on(0);fil(T(curve([[-24,-55],[0,-59],[24,-55],[24,-35],[0,-31],[-24,-35]],1)));on(GD);fil(T(curve([[-20,-52],[0,-56],[20,-52],[20,-38],[0,-34],[-20,-38]],1)));on(RD);lin(T([[-20,-52],[-20,-38]]),3);lin(T([[20,-52],[20,-38]]),3);for(let i=-1;i<=1;i++)lin(T([[i*10-4,-53],[i*10+4,-37]]),1.4);
 for(const s of[-1,1]){const h=s*L>0?1:0,e=[s*19,-53-h*3],a=[s*(24+h*5),-43-h*13];on(0);lin(T([[s*11,-62],e,a]),5.6);on(RD);lin(T([[s*10,-62],e,a]),3.5);if(s>0)lin(T([a,[22,-47-h*12]]),2)}}
function bihu(n){return sample(()=>{const t=n/STEP,b=t*TAU*1.0,arm=io((Math.sin(t*2.1-1.1)+.35)*1.3);
 // sky of flowers, ground line
 for(let i=0;i<11;i++){if(i==5)continue;const x=10+i*30,o=(i%2)*7,p=1+.25*Math.sin(b*2+i);on(i%2?GD:RD);for(let q=0;q<4;q++){const a=q*Math.PI/2+Math.PI/4*(Math.floor(t*4+i)%2);dia(x+Math.cos(a)*4*p,34+o+Math.sin(a)*4*p,2.2)}on(i%2?RD:GD);dia(x,34+o,1.7)}
 on(RD);k.fillRect(0,150,GW,2);for(let i=0;i<41;i++)fil([[i*8,157],[i*8+4,153],[i*8+8,157]]);
 dancer(108,149,b,1,arm);dancer(212,149,b,-1,arm);dhol(48,149,b,1);dhol(272,149,b+Math.PI,-1);
 k.save();k.translate(160,149);k.scale(1.14,1.14);k.translate(-160,-149);dancer(160,149,b+Math.PI,1,1-arm*.75);k.restore()})}
// ---------- 3. Jaapi, seen from above ----------
function jaapi(n){return sample(()=>{const t=n/STEP,g=i=>back((t-i*.16)/.62),a=t*.3,cx=160,cy=90;
 const R1=62*g(0);if(R1>0){on(RD);dsc(cx,cy,R1);on(0);dsc(cx,cy,Math.max(0,R1-3.2));on(RD);for(let i=0;i<32;i++){const q=i/32*TAU+a,r=R1-3;fil([[cx+Math.cos(q-.085)*r,cy+Math.sin(q-.085)*r],[cx+Math.cos(q)*(r-7.5),cy+Math.sin(q)*(r-7.5)],[cx+Math.cos(q+.085)*r,cy+Math.sin(q+.085)*r]])}}
 const R2=49*g(1);if(R2>0){on(GD);ring(cx,cy,R2,2.2);for(let i=0;i<8;i++){const q=i/8*TAU+a,T=(r,o)=>[cx+Math.cos(q+o)*r,cy+Math.sin(q+o)*r];on(RD);fil(curve([T(17,0),T(R2*.62,-.24),T(R2-4,0),T(R2*.62,.24)],1));on(0);fil(curve([T(23,0),T(R2*.62,-.1),T(R2-11,0),T(R2*.62,.1)],1));on(GD);dia(...T(R2-7,Math.PI/8),3.4);on(RD);dia(...T(R2*.62,Math.PI/8),2.4)}}
 const R3=16*g(2);if(R3>0){on(0);dsc(cx,cy,R3+1.5);on(RD);dsc(cx,cy,R3);on(GD);dsc(cx,cy,R3*.72);on(RD);for(let i=0;i<6;i++)dsc(cx+Math.cos(i/6*TAU-a*2)*R3*.42,cy+Math.sin(i/6*TAU-a*2)*R3*.42,1.9);dsc(cx,cy,2)}
 // foxtail orchids growing in from both sides
 for(const s of[-1,1])for(const v of[-1,1]){const X=u=>cx+s*u,p=curve([[X(150),cy+v*8],[X(128),cy+v*20],[X(108),cy+v*38],[X(74),cy+v*55]].map(q=>q)),len=io((t-.35)/1.1),m=Math.max(2,Math.floor(p.length*len));if(len<=0)continue;on(RD);lin(p.slice(0,m),2);along(p.slice(0,m),8.5).slice(1).forEach((q,i)=>{const z=Math.sin(t*4+i*.6)*.8;for(const e of[-1,1]){on((i+(e>0))%2?GD:RD);dia(q[0]+Math.cos(q[2]+e*1.35)*6.4,q[1]+Math.sin(q[2]+e*1.35)*6.4+z,3.1)}})}
 const z=io((t-.5)/.6)*7;if(z>0)for(const s of[-1,1]){on(RD);dia(cx+s*98,cy,z);on(0);dia(cx+s*98,cy,z*.6);on(GD);dia(cx+s*98,cy,z*.34);for(const q of[-1,1]){on(RD);dia(cx+s*98,cy+q*13,z*.36);dia(cx+s*(98+q*13),cy,z*.36)}}})}
// ---------- Time ----------
const CUTS=[{t:3.05,d:.95},{t:6.35,d:.95}],SC=[{f:river,t:0},{f:bihu,t:3.2},{f:jaapi,t:6.75}],memo=new Map();
const pic=(i,t)=>{const n=Math.max(0,Math.floor((t-SC[i].t)*STEP)),key=i+'_'+n;if(!memo.has(key)){if(memo.size>6)memo.delete(memo.keys().next().value);memo.set(key,SC[i].f(n))}return memo.get(key)};
const buf=new Uint8Array(GW*GH);
function compose(t){let i=t<CUTS[0].t?0:t<CUTS[1].t?1:2,k0=CUTS.findIndex(q=>t>=q.t&&t<q.t+q.d);if(k0<0)buf.set(pic(i,t));else{const A=pic(k0,t),B=pic(k0+1,t),q=CUTS[k0],p=(t-q.t)/q.d;
  // each weft shoots across with the new picture behind a gold tip
  for(let y=0;y<GH;y++){const st=(Math.abs(y-90)/90)*.52+hash(y,k0,7)*.1,e=cl((p-st)/.38),fr=e*e*(3-2*e)*(GW+16)-8,L=y%2;for(let x=0;x<GW;x++){const u=L?x:GW-1-x,j=y*GW+x;buf[j]=u<fr-8?B[j]:u<fr&&e>0&&e<1?2:A[j]}}}
 return border(buf,Math.floor(t*STEP*.8))}
function cam(t){const a=io(t/2.3),b=io((t-3.9)/2.3),d=io((t-7.0)/1.7);let z=mix(1.9,1,a),x=mix(960,960,a),y=mix(560,540,a);z=mix(z,1.06,b);y=mix(y,552,b);const o=io((t-5.9)/1.0);z=mix(z,1,o);y=mix(y,540,o);z=mix(z,.8,d);return{z,x,y}}
const bg=layer();{const g=bg.createRadialGradient(900,440,80,960,540,1150);g.addColorStop(0,'#1c8468');g.addColorStop(1,'#04261e');bg.fillStyle=g;bg.fillRect(0,0,W,H);grain(bg,14,1)}
function draw(t){paint(compose(t));const q=cam(t),A=io((t-7.1)/1.3),Z=q.z;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(A<=0){c.drawImage(cloth.canvas,(960-q.x)*Z+960*(1-Z),(540-q.y)*Z+540*(1-Z),1920*Z,1080*Z)}
 else{c.drawImage(bg.canvas,0,0);const w=(x)=>{const e=.45+.55*x/1920;return[A*e*(30*Math.sin(x/250-t*3.3)+11*Math.sin(x/118-t*4.7+1)),A*e*(30/250*Math.cos(x/250-t*3.3)+11/118*Math.cos(x/118-t*4.7+1))]};
  const x0=960-960*Z,y0=540-540*Z,sw=2,fr=62;
  c.save();c.filter='blur(22px)';c.fillStyle=`rgba(0,12,8,${.55*A})`;c.beginPath();for(let x=0;x<=1920;x+=24){const[d]=w(x);c.lineTo(x0+x*Z+16,y0+(d+34)*Z)}for(let x=1920;x>=0;x-=24){const[d]=w(x);c.lineTo(x0+x*Z+16,y0+(1080+d+34)*Z)}c.fill();c.restore();
  // fringe on both ends
  c.lineCap='round';for(const s of[0,1])for(let i=0;i<120;i++){const y=(i+.5)*9,ex=s?1920:0,[d]=w(ex),l=(48+hash(i,s)*16),o=s?1:-1,wv=Math.sin(t*5-i*.12+s*2)*9*A;c.strokeStyle=i%5==2?'#cf1a2c':(i%2?'#f6f0e2':'#d9d0bc');c.lineWidth=4.2*Z;c.beginPath();c.moveTo(x0+ex*Z-o,y0+(y+d)*Z);c.quadraticCurveTo(x0+(ex+o*l*.5)*Z,y0+(y+d+wv*.3)*Z,x0+(ex+o*l)*Z,y0+(y+d+wv+4*A)*Z);c.stroke()}
  for(let X=Math.max(0,Math.floor(x0));X<Math.min(W,x0+1920*Z);X+=sw){const x=(X-x0)/Z,[d,s]=w(x),sx=x/1920*GW*G,ws=Math.min(sw/Z*2,GW*G-sx);if(ws<=0)break;c.drawImage(cloth.canvas,sx,0,ws,GH*G,X,y0+d*Z,sw,1080*Z);const L=s*3.1;c.fillStyle=L>0?`rgba(40,8,20,${Math.min(.42,L*1.05)})`:`rgba(255,250,232,${Math.min(.3,-L*.62)})`;c.fillRect(X,y0+d*Z,sw,1080*Z)}}
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,238,196,.12)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,16,10,.32)');c.fillStyle=g;c.fillRect(0,0,W,H)}
const frame=i=>draw(i/FPS);
(async()=>{const p=new URLSearchParams(location.search);if(!p.has('list')){const s=performance.now(),l=()=>{frame(Math.floor((performance.now()-s)/1000*FPS)%(FPS*DUR));requestAnimationFrame(l)};return l()}
 try{for(const i of p.get('list').split(',').map(Number)){frame(i);const b=await new Promise(r=>c.canvas.toBlob(r,'image/jpeg',.96));await fetch('/f/'+i,{method:'POST',body:b})}}catch(e){await fetch('/err',{method:'POST',body:String(e.stack)})}await fetch('/done',{method:'POST'})})();
