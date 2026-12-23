// THOLU BOMMALATA, Andhra Pradesh: jointed see-through leather puppets, dyed, punched with holes, lit from behind
R=rng(9);const LX=960,LY=640;const g0=c.createRadialGradient(LX,LY,30,LX,LY,1150);g0.addColorStop(0,'#fffbe0');g0.addColorStop(.18,'#ffe89a');g0.addColorStop(.45,'#ffb545');g0.addColorStop(.75,'#d8621a');g0.addColorStop(1,'#5e1a0c');c.fillStyle=g0;c.fillRect(0,0,W,H);
c.globalAlpha=.05;for(let x=0;x<W;x+=4){c.fillStyle=x%8?'#fff':'#7a3000';c.fillRect(x,0,1.4,H)}for(let y=0;y<H;y+=4){c.fillStyle=y%8?'#fff':'#7a3000';c.fillRect(0,y,W,1.4)}c.globalAlpha=1;
const K='#1b0806',RED='#d3171b',GRN='#0b7a3b',YEL='#ffc21a',SKN='#ef8f2a',BLU='#17489c',CRM='#ffe6ac',MAR='#7c0f2a';
const holes=[];const pt=(x,y,r)=>holes.push([x,y,r]);
function puppet(draw,x,y,s,fl,rot=0){const l=layer();holes.length=0;l.translate(x,y);l.rotate(rot);l.scale(s*fl,s);draw(l);l.globalCompositeOperation='destination-out';holes.forEach(h=>dot(l,h[0],h[1],h[2],'#000'));l.setTransform(1,0,0,1,0,0);
 l.globalCompositeOperation='source-atop';for(let i=0;i<500;i++){l.globalAlpha=rr(.02,.07);dot(l,rr(0,W),rr(0,H),rr(10,70),R()<.5?'#fff0c0':'#3a0a00')}l.globalAlpha=1;
 // soft second shadow, then the coloured light through the skin
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.3;c.filter='blur(9px)';c.drawImage(l.canvas,(x-LX)*.03,(y-LY)*.03-8);c.restore();
 c.save();c.globalCompositeOperation='multiply';c.filter='blur(.7px)';c.drawImage(l.canvas,0,0);c.restore();c.save();c.globalAlpha=.42;c.filter='blur(.5px)';c.drawImage(l.canvas,0,0);c.restore()}
const punch=(p,step,r,close)=>along(p,step,close).forEach(q=>pt(q[0],q[1],r));
const inset=(p,f)=>{const cx=p.reduce((a,q)=>a+q[0],0)/p.length,cy=p.reduce((a,q)=>a+q[1],0)/p.length;return p.map(q=>[cx+(q[0]-cx)*f,cy+(q[1]-cy)*f])};
const flor=(k,x,y,r,a,b)=>{for(let i=0;i<8;i++)shp(k,petal(x,y,i/8*TAU,r,r*.6),a,K,2.2);dot(k,x,y,r*.3,b,K,2);for(let i=0;i<8;i++)pt(x+Math.cos(i/8*TAU)*r*.62,y+Math.sin(i/8*TAU)*r*.62,r*.09);pt(x,y,r*.12)};
const joint=(k,x,y)=>{dot(k,x,y,9,YEL,K,3);pt(x,y,3)};
const bangle=(k,x,y,t,w)=>{for(const d of[-9,0,9]){const X=x+Math.cos(t)*d,Y=y+Math.sin(t)*d;lin(k,[[X-Math.sin(t)*w,Y+Math.cos(t)*w],[X+Math.sin(t)*w,Y-Math.cos(t)*w]],K,9);lin(k,[[X-Math.sin(t)*w,Y+Math.cos(t)*w],[X+Math.sin(t)*w,Y-Math.cos(t)*w]],YEL,5)}};
function arm(k,p,col){shp(k,limb(p),col,K,4);const a=p[1];bangle(k,(p[0][0]+a[0])/2,(p[0][1]+a[1])/2,Math.atan2(a[1]-p[0][1],a[0]-p[0][0]),p[0][2]*.46)}
const king=k=>{// faces right; origin at the waist
 // back arm on hip
 arm(k,[[-52,-196,48],[-128,-110,38],[-60,-34,30]],SKN);
 // sash tails
 for(const[q,cc]of[[[[-40,0],[-92,70],[-150,190],[-196,290]],GRN],[[[-20,0],[-70,110],[-104,240],[-120,330]],RED]]){const p=limb(q.map((a,i)=>[...a,26+i*13]));shp(k,p,cc,K,4);punch(curve(q),17,3.6);shp(k,mv(petal(0,0,Math.PI/2+.4,54,40),q[3][0],q[3][1]-10),YEL,K,3)}
 // legs
 const L1=[[-28,60,86],[-66,190,62],[-60,330,40]],L2=[[36,60,90],[104,180,64],[66,330,40]];for(const L of[L1,L2]){shp(k,limb(L),BLU,K,4.5);const m=curve(L.map(q=>[q[0],q[1]]));for(const o of[-16,0,16])punch(m.slice(3).map(q=>[q[0]+o,q[1]]),20,3);bangle(k,L[2][0],L[2][1]-14,1.57,24);const f=L[2];shp(k,smooth([[f[0]-20,f[1]-4],[f[0]+20,f[1]-6],[f[0]+60,f[1]+22],[f[0]+98,f[1]+8],[f[0]+92,f[1]+36],[f[0]+30,f[1]+44],[f[0]-22,f[1]+38]]),RED,K,4);punch([[f[0]-8,f[1]+22],[f[0]+74,f[1]+26]],13,2.6)}
 // skirt
 const sk=smooth([[-64,-30],[64,-30],[108,60],[140,170],[60,196],[-20,186],[-104,192],[-126,160],[-92,50]]);shp(k,sk,RED,K,5);for(let i=0;i<7;i++){const u=(i+.5)/7,x0=-50+100*u,x1=-108+236*u;lin(k,curve([[x0,-16],[(x0+x1)/2+4,70],[x1,150]]),K,2.6);if(i<6)punch(curve([[x0+9,6],[(x0+x1)/2+16,80],[x1+18,134]]),17,3.4)}lin(k,curve([[-116,150],[-20,166],[60,174],[134,152]]),K,22);lin(k,curve([[-116,150],[-20,166],[60,174],[134,152]]),YEL,14);punch(curve([[-114,150],[-20,166],[60,174],[130,152]]),13,3);
 // torso
 const to=smooth([[-70,-212],[0,-232],[66,-206],[62,-120],[54,-30],[-52,-30],[-62,-120]]);shp(k,to,GRN,K,5);flor(k,2,-106,31,YEL,RED);for(const s of[-1,1])punch(curve([[s*50,-190],[s*42,-110],[s*40,-46]]),14,3);for(let j=0;j<3;j++){const p=curve([[-44+j*9,-214],[0,-172+j*-6-8],[44-j*9,-214]]);lin(k,p,K,9);lin(k,p,[YEL,CRM,RED][j],5)}
 shp(k,[[-62,-44],[62,-44],[66,-14],[-66,-14]],YEL,K,4);punch([[-54,-29],[58,-29]],15,4);
 // neck and head
 shp(k,limb([[0,-214,44],[4,-262,42]]),SKN,K,4);
 const hd=smooth([[-50,-300],[-46,-372],[6,-394],[52,-382],[58,-346],[90,-316],[62,-300],[70,-286],[58,-272],[50,-248],[10,-240],[-34,-256]]);shp(k,hd,SKN,K,5);
 shp(k,smooth([[-56,-392],[-20,-380],[-26,-330],[-30,-270],[-66,-236],[-86,-290],[-78,-350]]),K);
 dot(k,28,-336,22,CRM,K,5);dot(k,33,-335,9.5,K);lin(k,curve([[2,-372],[30,-378],[56,-364]]),K,8);
 shp(k,smooth([[60,-296],[36,-300],[8,-286],[-14,-312],[-4,-278],[30,-280],[56,-284]]),K);lin(k,[[48,-272],[66,-278]],RED,7);
 dot(k,-20,-282,21,YEL,K,4);for(let i=0;i<8;i++)pt(-20+Math.cos(i/8*TAU)*13,-282+Math.sin(i/8*TAU)*13,2.6);pt(-20,-282,4);shp(k,petal(-20,-262,1.57,34,22),RED,K,3);
 // crown
 const cr=smooth([[-64,-384],[56,-392],[66,-430],[44,-474],[18,-540],[4,-600],[-12,-540],[-46,-476],[-76,-426]]);shp(k,cr,YEL,K,5);lin(k,[[-64,-398],[60,-404]],K,20);lin(k,[[-64,-398],[60,-404]],RED,13);punch([[-56,-398],[56,-404]],13,3.2);flor(k,-4,-446,24,RED,GRN);punch(curve([[-44,-470],[-14,-530],[4,-580]]),12,2.6);punch(curve([[36,-470],[14,-530],[4,-580]]),12,2.6);dot(k,4,-606,10,RED,K,3);
 // front arm with sword
 arm(k,[[56,-196,50],[142,-176,40],[212,-262,28]],SKN);joint(k,56,-196);joint(k,142,-176);
 const sw=limb([[214,-276,22],[262,-370,26],[354,-446,24],[420,-466,3]]);shp(k,sw,CRM,K,4);punch(curve([[226,-300],[266,-372],[350,-440]]),17,3);dot(k,214,-268,19,SKN,K,4);lin(k,[[190,-290],[240,-262]],K,14);lin(k,[[190,-290],[240,-262]],YEL,8);
 joint(k,-52,-196);joint(k,-26,50);joint(k,34,50)};
const tiger=k=>{// faces left; origin mid-body
 const leg=(p,f)=>{shp(k,limb(p),f,K,4.5);const m=curve(p.map(q=>[q[0],q[1]]));along(m,30).slice(1).forEach(q=>lin(k,[[q[0]-Math.sin(q[2])*18,q[1]+Math.cos(q[2])*18],[q[0]+4,q[1]+4]],K,6));const e=p.at(-1);shp(k,smooth([[e[0]+20,e[1]-18],[e[0]-22,e[1]-18],[e[0]-50,e[1]+10],[e[0]-40,e[1]+24],[e[0]+20,e[1]+24]]),f,K,4);for(const d of[-34,-20,-6])lin(k,[[e[0]+d,e[1]+8],[e[0]+d-5,e[1]+24]],K,4)};
 // tail
 const tq=[[232,-60,34],[330,-90,30],[366,-200,28],[310,-280,26],[330,-350,30]];shp(k,limb(tq),YEL,K,4.5);along(curve(tq.map(q=>[q[0],q[1]])),34).slice(1).forEach(q=>lin(k,[[q[0]-Math.sin(q[2])*13,q[1]+Math.cos(q[2])*13],[q[0]+Math.sin(q[2])*13,q[1]-Math.cos(q[2])*13]],K,9));
 leg([[-128,-10,50],[-134,24,82],[-196,120,50],[-250,206,38]],SKN);leg([[186,-20,60],[196,20,110],[250,120,52],[196,236,40]],SKN);
 const b=smooth([[-196,-104],[-90,-116],[40,-92],[170,-124],[252,-70],[262,20],[210,76],[80,58],[-40,82],[-160,76],[-214,0]]);shp(k,b,YEL,K,5.5);
 for(let i=0;i<9;i++){const x=-130+i*42;shp(k,limb([[x,-98+Math.sin(i)*8,13],[x+12,-56,17],[x-4,-14,3]]),K);if(i<8)shp(k,limb([[x+14,66,4],[x+26,34,14],[x+16,8,3]]),K)}for(let i=0;i<8;i++){pt(-108+i*42,-40,6.5);pt(-108+i*42,-20,4.6);pt(-108+i*42,-60,4.6);pt(-110+i*42,14,4.6)}
 leg([[-158,-32,34],[-154,14,96],[-120,150,52],[-150,236,40]],YEL);leg([[206,-60,40],[204,0,128],[150,140,58],[128,236,40]],YEL);joint(k,-150,24);joint(k,196,14);
 // head
 for(const x of[-322,-226]){dot(k,x,-222,28,YEL,K,5);dot(k,x,-222,13,RED,K,3)}
 const h=smooth([[-196,-60],[-190,-160],[-236,-226],[-310,-226],[-352,-176],[-384,-140],[-398,-106],[-372,-84],[-316,-92],[-330,-40],[-376,-30],[-350,2],[-290,10],[-226,-10]]);shp(k,h,YEL,K,5.5);
 shp(k,smooth([[-384,-88],[-316,-94],[-296,-74],[-318,-38],[-368,-30],[-340,-56]]),RED,K,4);for(const[x,y,d]of[[-374,-86,1],[-350,-88,1],[-326,-90,1],[-356,-34,-1],[-334,-38,-1]])shp(k,[[x-8,y],[x+8,y],[x,y+22*d]],CRM,K,2);
 dot(k,-296,-158,27,CRM,K,6);dot(k,-303,-156,11,K);lin(k,curve([[-336,-190],[-300,-202],[-262,-184]]),K,10);dot(k,-388,-118,14,K);for(const[x,y]of[[-272,-218],[-250,-208]])lin(k,[[x,y],[x+7,y+30]],K,8);for(let i=0;i<3;i++)lin(k,curve([[-250+i*6,-112+i*24],[-222,-118+i*24],[-198,-108+i*24]]),K,8);for(let i=0;i<6;i++)pt(-346+(i%3)*15,-122+(i/3|0)*14,3);
 for(let i=0;i<7;i++){const a=-1.9+i*.62;}
 const col=curve([[-194,-170],[-168,-90],[-186,6]]);lin(k,col,K,34);lin(k,col,RED,24);punch(col,17,5)};
// sticks behind the screen
const stick=(x0,y0,x1,y1)=>{c.save();c.globalCompositeOperation='multiply';c.filter='blur(3px)';lin(c,[[x0,y0],[x1,y1]],'rgba(90,30,5,.75)',11);c.restore()};
stick(560,1090,545,560);stick(1330,1090,1330,700);stick(850,1090,768,420);stick(1560,1090,1560,700);
puppet(king,540,668,.95,1,.03);puppet(tiger,1390,700,1.16,1,-.05);
// tree and moon-flower cut-outs, small, framing the stage
const cloth=(y,f)=>{const l=layer();for(let i=0;i<20;i++){const x=i*100-20;shp(l,smooth([[x,y],[x+100,y],[x+92,y+f*58],[x+50,y+f*92],[x+8,y+f*58]]),i%2?'#8c1020':'#0d4a3a','#1b0806',4);dot(l,x+50,y+f*42,15,'#ffc21a','#1b0806',3)}l.globalCompositeOperation='destination-out';for(let i=0;i<20;i++)for(let j=0;j<7;j++){const a=j/6*Math.PI;dot(l,i*100+30+Math.cos(a)*34,y+f*(42+Math.sin(a)*30),4,'#000')}c.save();c.globalCompositeOperation='multiply';c.drawImage(l.canvas,0,0);c.restore();c.save();c.globalAlpha=.6;c.drawImage(l.canvas,0,0);c.restore()};
cloth(-6,1);const fl=layer();fl.fillStyle='rgba(40,8,4,.9)';fl.fillRect(0,1010,W,70);c.save();c.globalCompositeOperation='multiply';c.filter='blur(2px)';c.drawImage(fl.canvas,0,0);c.restore();
vig(c,.45,'40,6,0');grain(c,20,1);
