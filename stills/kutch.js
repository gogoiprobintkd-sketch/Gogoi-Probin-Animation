// KUTCH, Gujarat: thread and mirror work, every mark is a single stitch
c.fillStyle='#17142f';c.fillRect(0,0,W,H);
for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){const v=((x+y)/4)%2?1:-1;c.fillStyle=v>0?`rgba(130,120,200,${rr(.05,.14)})`:`rgba(0,0,10,${rr(.12,.3)})`;c.fillRect(x,y,v>0?4:3,v>0?2:4)}
const C={m:'#e6186d',o:'#ff7a1a',y:'#ffc928',g:'#19a65a',t:'#16b9b4',w:'#fff4e0',r:'#d8202f',b:'#2b6fe0',v:'#8c2fb5'};
const shade=(h,f)=>{const n=parseInt(h.slice(1),16);return'rgb('+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,f>1?v+(255-v)*(f-1):v*f))|0).join()+')'};
c.lineCap='round';
function S(x,y,t,l,w,col){const X=Math.cos(t)*l/2,Y=Math.sin(t)*l/2,ln=(dx,dy,wd,cl)=>{c.strokeStyle=cl;c.lineWidth=wd;c.beginPath();c.moveTo(x-X+dx,y-Y+dy);c.lineTo(x+X+dx,y+Y+dy);c.stroke()};const f=rr(.88,1.06);ln(1.5,2.6,w+1,'rgba(0,0,8,.5)');ln(0,0,w,shade(col,f*.8));ln(-.4,-.7,w*.62,shade(col,f));ln(-.7,-1.2,w*.2,shade(col,1.5))}
// chain stitch: each link is a small open loop
function chain(p,col,sz=9,close=1){along(p,sz*1.05,close).forEach(([x,y,t])=>{for(const e of[-1,1])S(x-Math.sin(t)*e*sz*.24,y+Math.cos(t)*e*sz*.24,t+e*.36,sz*1.25,sz*.36,col)})}
function satin(p,ang,cols,len=17,gap=5.2){const P=new Path2D();p.forEach((q,i)=>i?P.lineTo(...q):P.moveTo(...q));P.closePath();const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);c.fillStyle=shade(cols[0],.42);c.fill(P);
 const D=Math.hypot(x1-x0,y1-y0)/2+20,mx=(x0+x1)/2,my=(y0+y1)/2;let row=0;for(let v=-D;v<D;v+=gap,row++)for(let u=-D+(row%2)*len/2;u<D;u+=len*.97){const bend=Math.sin(u/90)*7,x=mx+Math.cos(ang)*u-Math.sin(ang)*(v+bend),y=my+Math.sin(ang)*u+Math.cos(ang)*(v+bend);if(c.isPointInPath(P,x,y))S(x+rr(-.6,.6),y+rr(-.6,.6),ang+Math.cos(u/90)*.08+rr(-.04,.04),len,gap*.92,cols[Math.floor(row/6)%cols.length])}}
function mirror(x,y,r,col,col2){c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();const g=c.createLinearGradient(x-r,y-r,x+r,y+r);const o=rr(-.1,.1);g.addColorStop(0,'#f7fbff');g.addColorStop(.32+o,'#9fb6cf');g.addColorStop(.36+o,'#eef6ff');g.addColorStop(.58+o,'#dbe9f7');g.addColorStop(.62+o,'#5f7796');g.addColorStop(1,'#c9d8ea');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(x-r*.32,y-r*.36,r*.32,r*.15,-.8,0,TAU);c.fill();c.restore();
 const n=Math.round(TAU*r/5);for(let i=0;i<n;i++){const t=i/n*TAU;S(x+Math.cos(t)*(r+2),y+Math.sin(t)*(r+2),t,11,4.4,col)}if(col2){const q=Array.from({length:40},(_,i)=>[x+Math.cos(i/40*TAU)*(r+12),y+Math.sin(i/40*TAU)*(r+12)]);chain(q,col2,7)}}
function flower(x,y,r,n,cols,mr=.3){for(let i=0;i<n;i++){const t=i/n*TAU,wd=r*2.3/n;for(let k=-5;k<=5;k++){const u=k/5,l=(r*(1-mr))*(1-.42*u*u);S(x+Math.cos(t)*(r*mr+l/2+6)-Math.sin(t)*u*wd*(.62),y+Math.sin(t)*(r*mr+l/2+6)+Math.cos(t)*u*wd*.62,t+u*.13,l,4.4,cols[Math.abs(k)<2?1:0])}}mirror(x,y,r*mr*.82,cols[2]||C.y)}
// Borders
const tri=(x,y,t,s,col)=>{const T=(u,v)=>[x+u*Math.cos(t)-v*Math.sin(t),y+u*Math.sin(t)+v*Math.cos(t)];for(let k=-6;k<=6;k++){const u=k/6*s*.5,h=s*(1-Math.abs(k)/6.6);const a=T(u,-h/2+s/2);S(a[0],a[1],t+Math.PI/2,h,4.4,col)}};
const cs=[C.m,C.y,C.t,C.o,C.g];
const rect=m=>[[m,m],[W-m,m],[W-m,H-m],[m,H-m]];
for(let i=0;i<44;i++){const x=62+i*(W-124)/43;tri(x,38,0,34,cs[i%5]);tri(x,H-38,Math.PI,34,cs[i%5])}for(let i=1;i<24;i++){const y=62+i*(H-124)/24;tri(38,y,-Math.PI/2,34,cs[i%5]);tri(W-38,y,Math.PI/2,34,cs[i%5])}
chain(rect(16),C.o,10);chain(rect(66),C.y,10);chain(rect(78),C.m,10);
for(let i=0;i<22;i++){const x=112+i*(W-224)/21;[108,H-108].forEach(y=>i%2?mirror(x,y,13,C.y,C.m):(()=>{for(let q=0;q<8;q++)S(x+Math.cos(q/8*TAU)*12,y+Math.sin(q/8*TAU)*12,q/8*TAU,20,6,i%4?C.t:C.o)})())}
for(let i=1;i<11;i++){const y=108+i*(H-216)/11;[112,W-112].forEach(x=>i%2?(()=>{for(let q=0;q<8;q++)S(x+Math.cos(q/8*TAU)*12,y+Math.sin(q/8*TAU)*12,q/8*TAU,20,6,i%4==1?C.g:C.m)})():mirror(x,y,13,C.y,C.m))}
chain(rect(142),C.t,9);
// Elephant
const ex=915,ey=618,E=p=>p.map(([x,y])=>[ex+x*1.08,ey+y*1.02]);
const far=[[[190,40],[320,40],[330,276],[218,276]],[[-150,60],[-30,80],[-44,276],[-150,276]]];far.forEach(p=>{satin(E(p),Math.PI/2,['#0b7f86'],17,5.4);chain(E(p),C.y,8)});
const body=curve(E([[-330,-150],[-230,-215],[-90,-236],[70,-215],[170,-262],[270,-262],[350,-190],[388,-70],[398,60],[420,140],[466,168],[508,140],[512,92],[548,96],[560,160],[520,232],[440,250],[362,200],[326,90],[302,24],[256,40],[250,140],[262,290],[138,290],[134,150],[50,118],[-90,118],[-156,146],[-150,290],[-282,290],[-288,130],[-346,60],[-372,-50]]),1);
satin(body,.06,[C.t,C.t,'#27cfc4'],18,5.3);chain(body,C.y,11);
{const b=curve(E([[-330,-128],[-228,-192],[-90,-212],[70,-192],[172,-236],[262,-236],[330,-176],[362,-66],[374,60],[398,150]]));chain(b,C.m,9,0)}
satin(curve(E([[300,10],[340,60],[410,66],[452,22],[446,12],[400,34],[356,20],[326,-14]]),1),.2,[C.w],15,4.8);
const ear=curve(E([[150,-200],[230,-196],[262,-120],[244,-30],[196,28],[140,-20],[112,-110]]),1);satin(ear,1.2,[C.o,C.o,C.y],16,5.2);chain(ear,C.m,10);const ec=E([[186,-100]])[0];flower(ec[0],ec[1],56,8,[C.m,C.w,C.y]);
{const p=E([[304,-128]])[0];mirror(p[0],p[1],15,C.w,C.r)}
[[262,-206],[300,-190],[330,-160]].forEach(q=>{const p=E([q])[0];mirror(p[0],p[1],8,C.y)});
// Cloth on its back
const cl=E([[-222,-214],[-90,-236],[72,-216],[88,48],[-240,48]]);satin(cl,0,[C.r],17,5.2);const inn=E([[-200,-188],[-90,-208],[52,-190],[64,22],[-216,22]]);chain(cl,C.y,11);chain(inn,C.g,9);
for(let j=0;j<3;j++)for(let i=0;i<4;i++){const p=E([[-172+i*66,-140+j*62-(j?0:(i==1||i==2?12:0))]])[0];mirror(p[0],p[1],16,j%2?C.y:C.w,(i+j)%2?C.o:C.g)}
for(let i=0;i<14;i++){const p=E([[-232+i*24.4,54]])[0];S(p[0],p[1]+20,Math.PI/2,34,7,cs[i%5]);S(p[0]-4,p[1]+38,Math.PI/2+.2,15,4,cs[i%5]);S(p[0]+4,p[1]+38,Math.PI/2-.2,15,4,cs[i%5])}
// Canopy
{const p=E([[-196,-236],[-196,-330],[46,-330],[46,-236]]);satin(p,0,['#3a1c63'],17,5.4);[0,1,2,3].forEach(i=>{const x=E([[-196+i*80.6,0]])[0][0];chain([[x,E([[0,-232]])[0][1]],[x,E([[0,-332]])[0][1]]],C.y,10,0)});
 [-156,-75,6].forEach((x,i)=>{const q=E([[x,-284]])[0];flower(q[0],q[1],34,8,[[C.o,C.g,C.m][i],C.y,C.w])});
 const top=curve(E([[-232,-330],[-190,-372],[-120,-398],[-75,-438],[-30,-398],[40,-372],[82,-330]]),0);satin(top,Math.PI/2,[C.m],17,5.2);chain(top,C.y,11);const q=E([[-75,-368]])[0];mirror(q[0],q[1],17,C.w,C.t);const t=E([[-75,-446]])[0];mirror(t[0],t[1]-6,10,C.y);for(let i=0;i<13;i++){const e=E([[-226+i*25.2,-326]])[0];tri(e[0],e[1],Math.PI,22,cs[i%5])}}
// anklets, tail, toes
[[-216,250],[200,250]].forEach(q=>{for(let j=0;j<3;j++){const a=E([[q[0]-62,q[1]-j*13],[q[0]+58,q[1]-j*13]]);chain(a,[C.y,C.m,C.w][j],9,0)}});
{const t=curve(E([[-368,-70],[-410,0],[-402,90],[-420,130]]));chain(t,C.o,12,0);const e=t[t.length-1];for(let i=-3;i<=3;i++)S(e[0]+i*3,e[1]+17,Math.PI/2-i*.12,36,4.6,C.m)}
// Flowering vines on both sides
const vine=(pts,f)=>{const T=p=>p.map(([x,y])=>[f>0?x:W-x,y]);const p=curve(T(pts));chain(p,C.g,10,0);along(p,44).slice(1,-1).forEach(([x,y,t],i)=>{const a=t+(i%2?1:-1)*1.05;for(let k=-3;k<=3;k++)S(x+Math.cos(a)*20-Math.sin(a)*k*3.4,y+Math.sin(a)*20+Math.cos(a)*k*3.4,a+k*.1,30-Math.abs(k)*5,4.4,k%2?C.g:'#7ed348')})};
vine([[250,925],[210,800],[300,690],[240,560],[300,430],[250,310]],1);vine([[250,925],[210,800],[300,690],[240,560],[300,430],[250,310]],-1);
[[262,268,72],[1658,268,72]].forEach(([x,y,r])=>flower(x,y,r,10,[C.m,C.y,C.w]));[[352,600,50],[1568,600,50]].forEach(([x,y,r])=>flower(x,y,r,8,[C.o,C.w,C.m]));[[196,680,44],[1724,680,44]].forEach(([x,y,r])=>flower(x,y,r,8,[C.y,C.m,C.t]));[[385,382,40],[1535,382,40]].forEach(([x,y,r])=>flower(x,y,r,8,[C.b,C.w,C.o]));
flower(560,268,58,10,[C.o,C.y,C.m]);flower(1250,268,58,10,[C.b,C.w,C.y]);flower(1440,250,38,8,[C.m,C.y,C.w]);flower(430,232,34,8,[C.t,C.w,C.m]);
{const g=c.createRadialGradient(840,360,200,960,540,1200);g.addColorStop(0,'rgba(255,240,210,.10)');g.addColorStop(1,'rgba(0,0,12,.5)');c.fillStyle=g;c.fillRect(0,0,W,H)}
document.title='ok';
