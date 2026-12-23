// WARLI, Maharashtra: rice-paste white on a red mud wall
c.fillStyle='#8a3518';c.fillRect(0,0,W,H);
for(let i=0;i<900;i++){const x=rr(0,W),y=rr(0,H),r=rr(40,190),g=c.createRadialGradient(x,y,0,x,y,r);const k=R()<.5?'60,16,6':'190,84,40';g.addColorStop(0,`rgba(${k},.10)`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
c.lineCap='round';
for(let i=0;i<700;i++){const x=rr(0,W),y=rr(0,H),a=rr(-.5,.5),l=rr(8,34);c.strokeStyle=R()<.5?'rgba(228,160,95,.17)':'rgba(50,12,4,.22)';c.lineWidth=rr(1,2.2);c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
grain(c,26,2);
const w=layer();w.strokeStyle=w.fillStyle='#fbf1df';w.lineCap=w.lineJoin='round';
const J=1.1,ln=(p,lw=3)=>{const q=[];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/14));for(let k=0;k<n;k++)q.push([a[0]+(b[0]-a[0])*k/n+rr(-J,J)*.7,a[1]+(b[1]-a[1])*k/n+rr(-J,J)*.7])}q.push(p[p.length-1]);w.lineWidth=lw*rr(.88,1.12);poly(w,q);w.stroke()};
const fl=p=>{poly(w,p.map(q=>[q[0]+rr(-J,J)*.6,q[1]+rr(-J,J)*.6]),1);w.fill()};
const dot=(x,y,r)=>{w.beginPath();w.ellipse(x,y,r,r*rr(.93,1.07),0,0,TAU);w.fill()};
// person: feet at x,y. s=height, a=rotation, arms/legs = [[elbow],[hand]] in units of s
function man(x,y,s,a=0,o={}){const C=Math.cos(a),S=Math.sin(a),f=o.flip?-1:1,T=(u,v)=>[x+(u*f*C-v*S)*s,y+(u*f*S+v*C)*s];
 const hip=-.36,wst=-.53,sh=-.74;fl([T(-.13,sh),T(.13,sh),T(0,wst+.02)]);fl([T(-.11,hip),T(.11,hip),T(0,wst-.02)]);
 dot(...T(.02,-.89),s*.068);ln([T(0,sh),T(.015,-.84)],s*.03);
 if(o.bun)dot(...T(-.085,-.93),s*.036);
 (o.legs||[[[-.07,hip],[-.13,-.18],[-.09,0],[-.02,0]],[[.07,hip],[.13,-.19],[.08,0],[.15,0]]]).forEach(l=>ln(l.map(p=>T(...p)),s*.031));
 (o.arms||[]).forEach(l=>ln([T(l[0][0]<0?-.12:.12,sh),...l.map(p=>T(...p))],s*.027));return T}
// Spiral of dancers, feet to the middle, hands joined
const cx=960,cy=500,sp=[];let th=.3;while(th<TAU*2.02){const r=102+th/TAU*94;sp.push([cx+Math.cos(th)*r,cy+Math.sin(th)*r,th]);th+=43/(r+40)}
let prev;sp.forEach(([x,y,t],i)=>{const T=man(x,y,75,t+Math.PI/2,{bun:i%2,flip:0,legs:i%2?[[[-.06,-.36],[-.15,-.2],[-.05,0]],[[.06,-.36],[.02,-.17],[.13,-.02]]]:[[[-.06,-.36],[-.02,-.18],[-.12,0]],[[.06,-.36],[.16,-.2],[.08,0]]]});
 const L=T(-.12,-.74),Q=T(.12,-.74);if(prev)ln([prev,[(prev[0]+L[0])/2-Math.cos(t)*15,(prev[1]+L[1])/2-Math.sin(t)*15],L],2.4);prev=Q});
// Tarpa player in the middle
man(938,556,118,0,{arms:[[[.2,-.62],[.26,-.77]],[[-.04,-.58],[.27,-.7]]]});
{const h=curve([[949,454],[980,470],[1000,502],[1018,535]]);ln(h,6);fl([[1010,520],[1042,542],[1028,558],[1003,533]]);dot(980,471,9);dot(991,486,8)}
// Tree
function tree(x,y,h,lean=0,seed=1){const top=[x+lean,y-h];const tr=curve([[x,y],[x+lean*.2+8,y-h*.35],[x+lean*.6-6,y-h*.7],top]);ln(tr,7);ln(tr.map(p=>[p[0]+4,p[1]]),4);
 for(let i=0;i<13;i++){const t=.26+i/13*.74,p=tr[Math.floor(t*(tr.length-1))];for(const d of[-1,1]){const L=h*(.44-.27*Math.abs(t-.45))*rr(.85,1.1),b=curve([p,[p[0]+d*L*.5,p[1]-L*.32],[p[0]+d*L,p[1]-L*.38+rr(-8,14)]]);ln(b,2.4);
  along(b,8).slice(2).forEach(q=>{for(const e of[-1,1])ln([q,[q[0]+Math.cos(q[2]+e*.95)*11,q[1]+Math.sin(q[2]+e*.95)*11]],2)})}}}
tree(1640,790,400,-15);tree(1440,330,185,12);tree(132,470,165,8);
// Hut
function hut(x,y,a){const b=a*.62,t=y-b;ln([[x,y],[x,t],[x+a,t],[x+a,y],[x,y]],4);const ap=[x+a/2,t-a*.48];fl([[x-a*.13,t],ap,[x+a*1.13,t]]);
 w.globalCompositeOperation='destination-out';for(let i=1;i<9;i++){const u=i/9;ln([[x-a*.13+u*a*.63,t-u*a*.48],[x-a*.13+u*a*1.0+a*.12,t+4]],2.4)}w.globalCompositeOperation='source-over';
 for(let i=1;i<14;i++)if(i<5||i>8)ln([[x+a*i/14,t+4],[x+a*i/14,y-3]],2);for(let j=1;j<5;j++){ln([[x,t+b*j/5],[x+a*5/14,t+b*j/5]],1.8);ln([[x+a*8/14,t+b*j/5],[x+a,t+b*j/5]],1.8)}}
hut(235,470,200);
// Women pounding grain
man(478,474,96,0,{bun:1,arms:[[[.2,-.6],[.29,-.78]],[[-.02,-.58],[.29,-.66]]]});ln([[505,366],[505,462]],5);fl([[488,450],[522,450],[515,474],[495,474]]);
man(546,474,96,0,{flip:1,bun:1,arms:[[[.2,-.6],[.29,-.86]],[[-.02,-.58],[.29,-.74]]]});ln([[518,362],[510,452]],5);
// Sun
dot(1735,165,40);for(let i=0;i<34;i++){const a=i/34*TAU;ln([[1735+Math.cos(a)*52,165+Math.sin(a)*52],[1735+Math.cos(a)*(i%2?74:86),165+Math.sin(a)*(i%2?74:86)]],3)}w.lineWidth=2.5;w.beginPath();w.arc(1735,165,95,0,TAU);w.stroke();
// Birds
[[430,150],[520,120],[600,165],[330,128],[1290,140],[1560,125],[1600,212]].forEach(([x,y],i)=>{const d=i%2?1:-1;fl([[x-14*d,y],[x+12*d,y-8],[x+10*d,y+8]]);dot(x+18*d,y-7,5);ln([[x+22*d,y-7],[x+31*d,y-4]],2);ln([[x,y-3],[x-10*d,y-26],[x+7*d,y-4]],2.4);ln([[x-14*d,y],[x-32*d,y-6]],2.4);ln([[x-14*d,y],[x-32*d,y+4]],2.4)});
// Bulls and ploughman
function bull(x,y,s){fl([[x-s*.5,y-s*.62],[x+s*.02,y-s*.4],[x-s*.44,y-s*.3]]);fl([[x+s*.48,y-s*.66],[x-s*.04,y-s*.42],[x+s*.42,y-s*.28]]);[[-.46,-.52],[-.38,-.3],[.4,-.3],[.46,-.34]].forEach(([a,b],i)=>ln([[x+a*s,y+b*s],[x+(a+(i%2?.05:-.03))*s,y-s*.15],[x+(a+(i%2?.0:.02))*s,y]],s*.032));
 fl([[x+s*.45,y-s*.64],[x+s*.72,y-s*.72],[x+s*.76,y-s*.6],[x+s*.5,y-s*.48]]);ln(curve([[x+s*.56,y-s*.7],[x+s*.5,y-s*.9],[x+s*.62,y-s*1.02]]),s*.03);ln(curve([[x+s*.62,y-s*.71],[x+s*.68,y-s*.88],[x+s*.8,y-s*.92]]),s*.03);ln(curve([[x-s*.5,y-s*.6],[x-s*.62,y-s*.46],[x-s*.58,y-s*.22]]),s*.025)}
bull(420,900,165);bull(382,868,150);man(180,905,150,0,{arms:[[[.2,-.6],[.34,-.52]],[[-.2,-.62],[-.16,-.86]]]});ln([[232,824],[262,900],[285,905]],5);ln([[262,885],[395,805]],4);ln([[156,776],[166,700]],3);
// Women with pots
[1360,1470,1790].forEach((x,i)=>{const T=man(x,905,150,0,{bun:1,flip:i==1,arms:[[[.2,-.86],[.09,-1.02]],[[-.2,-.62],[-.17,-.42]]]});const[a,b]=T(.02,-1.05);dot(a,b,15);fl([[a-9,b-13],[a+9,b-13],[a+13,b-20],[a-13,b-20]]);dot(a,b-30,10)});
// Ground lines, crops, hens
[925,936].forEach(y=>ln([[62,y],[1858,y]],3));
for(let x=80;x<1850;x+=21){const h=rr(20,34);if(x>640&&x<1290){ln([[x,924],[x+rr(-3,3),924-h]],2.2);for(let k=1;k<4;k++)for(const e of[-1,1])ln([[x,924-h*k/4],[x+e*7,924-h*k/4-8]],1.8)}}
[[1575,908],[1640,914],[1705,906]].forEach(([x,y])=>{fl([[x-18,y-26],[x+4,y-14],[x-12,y-6]]);fl([[x+16,y-24],[x-4,y-14],[x+10,y-5]]);dot(x+20,y-31,5);ln([[x+24,y-31],[x+31,y-28]],2);ln([[x,y-8],[x-3,y+8]],2);ln([[x+5,y-8],[x+7,y+8]],2);ln([[x-18,y-26],[x-28,y-37]],2)});
// Border
const B=(x,y,a)=>{const C=Math.cos(a),S=Math.sin(a),T=(u,v)=>[x+u*C-v*S,y+u*S+v*C];fl([T(-14,12),T(14,12),T(0,-9)]);dot(...T(17,-6),2.6)};
[[30,18],[52,40]].forEach(([m])=>{w.lineWidth=3;ln([[m,m],[W-m,m],[W-m,H-m],[m,H-m],[m,m]],3.2)});
for(let x=74;x<W-50;x+=33.9){B(x,41,0);B(x,H-41,Math.PI)}for(let y=75;y<H-50;y+=34.2){B(41,y,-Math.PI/2);B(W-41,y,Math.PI/2)}
for(let x=70;x<W-90;x+=28){const u=x;ln([[u,1012],[u+14,964],[u+28,1012]],2.6);ln([[u+6,1012],[u+14,984],[u+22,1012]],2);dot(u,973,3)}
// Hand-painted wear, then lay on the wall
w.globalCompositeOperation='destination-out';for(let i=0;i<26000;i++){w.globalAlpha=rr(.15,.6);w.fillRect(rr(0,W),rr(0,H),rr(1,2.4),rr(1,2))}
c.globalAlpha=.25;c.filter='blur(3px)';c.drawImage(w.canvas,2,3);c.filter='none';c.globalAlpha=.96;c.drawImage(w.canvas,0,0);c.globalAlpha=1;
{const g=c.createRadialGradient(960,500,400,960,540,1180);g.addColorStop(0,'rgba(255,170,90,.08)');g.addColorStop(1,'rgba(30,5,0,.5)');c.fillStyle=g;c.fillRect(0,0,W,H)}
document.title='ok';
