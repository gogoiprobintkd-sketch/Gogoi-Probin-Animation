// GAMOSA, Assam: red extra-weft motifs on white cotton, shown half woven on the loom
const G=6,GW=W/G,GH=H/G,FELL=133,RED=[205,22,38],GOLD=[222,150,30];
const m=layer(GW,GH);m.fillStyle='#0a3a30';
// ---- motif chart, one pixel = one thread crossing ----
const k=layer(GW,GH);k.fillStyle='#f00';const px=(x,y,w=1,h=1)=>k.fillRect(Math.round(x),Math.round(y),w,h);
const loz=(cx,cy,r,f)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=Math.abs(x)+Math.abs(y);if(d<=r&&f(Math.abs(x),Math.abs(y),d))px(cx+x,cy+y)}};
for(const y of[4,5,29,30])px(0,y,GW,1);
for(let x=0;x<GW;x++)for(let y=0;y<19;y++){const u=Math.abs((x+160)%20-10),v=Math.abs(y-9);const d=u+v;if(d<=3||(d>=6&&d<=8)||(u>=8&&v>=7&&u+v>=16))px(x,8+y)}
for(const y of[118,119])px(0,y,GW,1);for(let x=0;x<GW;x++)for(let y=0;y<11;y++){const u=Math.abs((x+160)%16-8);if(Math.abs(u-y*.8)<1.7||(y>7&&u<2)||(y<3&&u>6))px(x,121+y)}
const CY=74;
loz(160,CY,36,(x,y,d)=>d>=33||(d>=26&&d<=28)||(d<=22&&((x+y)%6<3)&&!(x<2||y<2)&&d>6)||d<=4||(d<=24&&(x<1||y<1)&&d>6));
for(const s of[-1,1])for(let i=0;i<4;i++){for(let q=0;q<5;q++){px(160+s*(10+i*7)-(s<0?q:0)+(s>0?q:0),CY-36+i*7+4-q);px(160+s*(10+i*7)+s*q,CY+36-i*7-4+q)}px(160+s*(15+i*7)-1,CY-37+i*7-0,3,2);px(160+s*(15+i*7)-1,CY+36-i*7,3,2)}
// Rhino as a silhouette, sampled down to threads
function rhino(cx,f){const b=layer(GW*4,GH*4),T=p=>p.map(([x,y])=>[(cx+f*x)*4,(CY+y)*4]);b.fillStyle='#000';const sh=p=>{poly(b,T(p),1);b.fill()};
 sh(curve([[-30,-12],[-20,-18],[-4,-17],[10,-19],[20,-16],[27,-10],[33,-6],[38,-1],[40,6],[37,10],[29,10],[23,8],[18,14],[-28,16],[-34,6],[-34,-4]],1));sh([[35,-3],[41,-15],[42,-14],[40,2]]);sh([[18,-14],[16,-23],[22,-21],[24,-13]]);
 sh([[-32,8],[-19,8],[-20,30],[-31,30]]);sh([[8,8],[20,8],[19,30],[9,30]]);sh([[-14,10],[-6,10],[-7,28],[-14,28]]);sh([[-3,10],[5,10],[4,28],[-2,28]]);sh([[-33,-6],[-39,2],[-39,12],[-37,12],[-36,3],[-31,0]]);
 b.globalCompositeOperation='destination-out';b.lineWidth=6;const l=p=>{poly(b,T(p));b.stroke()};l([[-14,-19],[-17,-4],[-14,16]]);l([[9,-20],[6,-5],[10,14]]);l([[21,-15],[18,-4],[22,9]]);l([[-14,7],[8,7]]);[[-25,-6],[-25,2],[-5,-8],[-5,0],[1,-4]].forEach(([x,y])=>b.fillRect((cx+f*x-1)*4,(CY+y-1)*4,8,8));b.fillRect((cx+f*30-1)*4,(CY-3)*4,8,8);
 const d=b.getImageData(0,0,GW*4,GH*4).data;for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){let s=0;for(let j=0;j<4;j++)for(let i=0;i<4;i++)s+=d[((y*4+j)*GW*4+x*4+i)*4+3]>128;if(s>8)px(x,y)}}
rhino(77,1);rhino(243,-1);
// Flowering plants at the ends
for(const cx of[18,302]){px(cx,CY-28,1,58);for(let i=0;i<6;i++){const y=CY+22-i*8;for(let q=1;q<11-i;q++){px(cx-q,y-q*.6,1,2);px(cx+q,y-q*.6,1,2)}const e=11-i;for(const s of[-1,1])loz(cx+s*e,y-e*.6,2,()=>1)}loz(cx,CY-32,5,(x,y,d)=>d!=3);px(cx-6,CY+30,13,2)}
for(const cx of[122,198])for(const y of[CY-32,CY+34])loz(cx,y,5,(x,y,d)=>d!=3);
for(let x=8;x<GW;x+=12){if(x>104&&x<212)continue;loz(x,38,1,()=>1);loz(x+6,111,1,()=>1)}
const q=k.getImageData(0,0,GW,GH).data,red=(x,y)=>q[(y*GW+x)*4]>120;
// ---- draw the cloth, thread by thread ----
{const g=c.createLinearGradient(0,FELL*G,0,H);g.addColorStop(0,'#052019');g.addColorStop(1,'#0d4a3b');c.fillStyle=g;c.fillRect(0,0,W,H)}
const rgb=(a,f)=>`rgb(${a.map(v=>Math.min(255,v*f)|0)})`,warp=Array.from({length:GW},()=>rr(.94,1.03));
for(let x=0;x<GW;x++){const X=x*G+1;c.fillStyle='rgba(0,0,0,.35)';c.fillRect(X+2,FELL*G,4,H);c.fillStyle=rgb([244,238,224],warp[x]*.82);c.fillRect(X,FELL*G,3.4,H);c.fillStyle='rgba(255,255,255,.75)';c.fillRect(X+.8,FELL*G,1,H)}
const fell=x=>FELL+(x<206?1:0);
for(let y=0;y<FELL+1;y++){const wv=rr(.95,1.03),gold=(y>=32&&y<=33)||(y>=115&&y<=116);for(let x=0;x<GW;x++){if(y>=fell(x))continue;const X=x*G,Y=y*G,r=red(x,y),up=(x+y)%2;
 if(r||gold){const col=r?RED:GOLD,f=wv*rr(.94,1.05);c.fillStyle=rgb(col,f*.7);c.fillRect(X,Y,G,G);c.fillStyle=rgb(col,f*1.04);c.fillRect(X,Y+.6,G,G-2);c.fillStyle=`rgba(255,200,190,${up?.34:.16})`;c.fillRect(X+(up?1:0),Y+1.4,up?4:6,1);if(!red(x-1,y)&&!gold){c.fillStyle='rgba(60,0,0,.35)';c.fillRect(X,Y,1,G)}}
 else{const f=(up?wv:warp[x]);c.fillStyle=rgb([214,206,192],f);c.fillRect(X,Y,G,G);c.fillStyle=rgb([252,248,238],f);up?c.fillRect(X,Y+.8,G,G-2):c.fillRect(X+.8,Y,G-2,G);if(red(x,y-1)){c.fillStyle='rgba(90,20,20,.22)';c.fillRect(X,Y,G,2)}}}}
// Fell edge, live weft and shuttle
c.fillStyle='rgba(0,10,6,.4)';c.fillRect(0,(FELL+1)*G,206*G,7);c.fillRect(206*G,FELL*G,W,7);
const yarn=(p,w)=>{c.lineCap='round';for(const[d,cl,wd]of[[4,'rgba(0,0,0,.4)',w+1],[0,'#9c0f20',w],[-.8,'#e8283c',w*.6],[-1.6,'rgba(255,190,180,.7)',w*.2]]){poly(c,p.map(a=>[a[0],a[1]+d]));c.strokeStyle=cl;c.lineWidth=wd;c.stroke()}};
yarn(curve([[206*G,FELL*G+3],[1290,812],[1345,868],[1420,890]]),6);
c.save();c.translate(1590,892);c.rotate(-.05);c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=22;c.shadowOffsetY=16;const sg=c.createLinearGradient(0,-40,0,44);sg.addColorStop(0,'#f0b060');sg.addColorStop(.45,'#b96a28');sg.addColorStop(1,'#5e2b0c');c.fillStyle=sg;poly(c,curve([[-215,2],[-150,-30],[0,-42],[150,-30],[215,2],[150,32],[0,42],[-150,32]],1),1);c.fill();c.shadowColor='transparent';
c.strokeStyle='rgba(70,28,6,.35)';c.lineWidth=1.5;for(let i=-4;i<5;i++){poly(c,curve([[-190,i*2],[-80,i*7],[80,i*7.4],[190,i*2]]));c.stroke()}
c.fillStyle='#35160a';poly(c,curve([[-108,0],[-92,-18],[92,-18],[108,0],[92,18],[-92,18]],1),1);c.fill();for(let i=0;i<34;i++){const x=-84+i*5,h=13-Math.abs(i-17)*.25;c.strokeStyle=i%2?'#d41f33':'#a81226';c.lineWidth=5;c.beginPath();c.moveTo(x,-h);c.lineTo(x+3,h);c.stroke()}c.fillStyle='rgba(255,210,200,.3)';c.fillRect(-84,-8,168,3);c.restore();
// Bamboo rod at the bottom
{const g=c.createLinearGradient(0,985,0,1050);g.addColorStop(0,'#ffe08a');g.addColorStop(.4,'#d99a35');g.addColorStop(1,'#6e4210');c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=20;c.shadowOffsetY=10;c.fillStyle=g;c.fillRect(-20,988,W+40,58);c.restore();[190,640,1120,1610].forEach(x=>{c.fillStyle='rgba(80,42,6,.65)';c.fillRect(x,986,6,62);c.fillStyle='rgba(255,236,170,.6)';c.fillRect(x+6,986,5,62)});for(let x=0;x<W;x+=12){c.fillStyle='rgba(250,245,232,.95)';c.fillRect(x+1,984,4,66);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(x+5,988,3,58)}}
{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,240,200,.12)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,14,10,.38)');c.fillStyle=g;c.fillRect(0,0,W,H)}
document.title='ok';
