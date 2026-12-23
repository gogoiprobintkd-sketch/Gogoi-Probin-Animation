// SANJHI, Mathura: hand-cut paper sheets stacked with light behind them
const g0=c.createRadialGradient(960,430,60,960,470,1050);g0.addColorStop(0,'#fff4bd');g0.addColorStop(.25,'#ffd45a');g0.addColorStop(.62,'#ff9a2e');g0.addColorStop(1,'#e8541f');c.fillStyle=g0;c.fillRect(0,0,W,H);
const HOLE='destination-out';
const shape=(k,p)=>{poly(k,p,1);k.fill()};
const leafP=(x,y,t,l,w)=>{const o=[];for(let i=0;i<=10;i++){const u=i/10;o.push([u*l,Math.sin(Math.PI*Math.pow(u,.85))*w/2])}return[...o,...o.slice(1,-1).reverse().map(q=>[q[0],-q[1]])].map(([u,v])=>[x+u*Math.cos(t)-v*Math.sin(t),y+u*Math.sin(t)+v*Math.cos(t)])};
const leaf=(k,...a)=>shape(k,leafP(...a)),disc=(k,x,y,r)=>{k.beginPath();k.arc(x,y,r,0,TAU);k.fill()};
const flo=(k,x,y,r,n=6,t=0)=>{for(let i=0;i<n;i++)leaf(k,x+Math.cos(t+i/n*TAU)*r*.22,y+Math.sin(t+i/n*TAU)*r*.22,t+i/n*TAU,r*.8,r*3.1/n)};
const line=(k,p,w)=>{poly(k,p);k.lineWidth=w;k.lineCap=k.lineJoin='round';k.stroke()};
function sheet(col,hi,draw,blur=26,dy=13){const k=layer();k.fillStyle=k.strokeStyle='#000';draw(k,()=>k.globalCompositeOperation=HOLE,()=>k.globalCompositeOperation='source-over');
 const tint=(cc,tex)=>{const l=layer();l.drawImage(k.canvas,0,0);l.globalCompositeOperation='source-atop';l.fillStyle=cc;l.fillRect(0,0,W,H);if(tex){for(let i=0;i<5000;i++){l.strokeStyle=R()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.07)';l.lineWidth=1;const x=rr(0,W),y=rr(0,H),a=rr(0,TAU);l.beginPath();l.moveTo(x,y);l.lineTo(x+Math.cos(a)*18,y+Math.sin(a)*18);l.stroke()}}return l.canvas};
 c.save();c.shadowColor='rgba(40,0,20,.55)';c.shadowBlur=blur;c.shadowOffsetY=dy;c.shadowOffsetX=5;c.drawImage(tint(col),0,0);c.restore();c.drawImage(tint(hi),-1.6,-1.8);c.drawImage(tint(col,1),0,0)}
c.save();c.shadowColor='#fff6c8';c.shadowBlur=90;c.fillStyle='#fffbe3';c.beginPath();c.arc(960,400,150,0,TAU);c.fill();c.restore();
// 1. Temple town
sheet('#ff8330','#ffb878',(k,cut,add)=>{const pts=[[0,H],[0,640]];k.fillRect(0,700,W,400);
 const tower=(x,w,h,b)=>{k.fillRect(x-w/2,b-h,w,h+200);const y=b-h,r=w*.62;shape(k,curve([[x-w*.5,y],[x-r,y-w*.34],[x-w*.34,y-w*.74],[x,y-w*1.12],[x+w*.34,y-w*.74],[x+r,y-w*.34],[x+w*.5,y]],0));k.fillRect(x-w*.66,y-6,w*1.32,14);line(k,[[x,y-w],[x,y-w*1.5]],4);disc(k,x,y-w*1.28,6);
  cut();for(let j=0;j<h/64;j++){const n=Math.max(1,Math.round(w/44));for(let i=0;i<n;i++){const X=x-w/2+(i+.5)*w/n,Y=y+30+j*64;k.beginPath();k.moveTo(X-9,Y+34);k.lineTo(X-9,Y+12);k.quadraticCurveTo(X-9,Y+2,X,Y-6);k.quadraticCurveTo(X+9,Y+2,X+9,Y+12);k.lineTo(X+9,Y+34);k.fill()}}for(let i=-1;i<2;i++)leaf(k,x+i*w*.2,y-w*.16,-Math.PI/2+i*.14,w*.5,w*.12);add()};
 [[420,90,130,690],[560,130,230,700],[700,70,130,700],[1230,80,150,700],[1370,140,250,700],[1520,90,150,690]].forEach(t=>tower(...t))});
// 2. Groves
sheet('#e5383f','#ff8078',(k,cut,add)=>{k.fillRect(0,770,W,400);const crowns=[[330,640,120],[500,705,92],[1650,650,125],[1460,710,90],[820,765,60],[1110,765,62]];
 crowns.forEach(([x,y,r])=>{for(let i=0;i<12;i++)disc(k,x+Math.cos(i/12*TAU)*r*.72,y+Math.sin(i/12*TAU)*r*.62,r*.36);disc(k,x,y,r*.8);k.fillRect(x-9,y,18,200)});
 cut();crowns.forEach(([x,y,r])=>{for(let q=1;q<=3;q++){const n=q*7;for(let i=0;i<n;i++){const t=i/n*TAU+q*.3;leaf(k,x+Math.cos(t)*r*q*.27,y+Math.sin(t)*r*q*.25,t,r*.2,r*.095)}}flo(k,x,y,r*.2)});
 for(let i=0;i<60;i++)leaf(k,20+i*33,812,-.6-(i%2)*1.9,22,8);add()});
// 3. Cows on the bank
function cow(k,cut,add,x,y,s,f){const T=p=>p.map(([u,v])=>[x+u*s*f,y+v*s]);
 shape(k,curve(T([[-50,-64],[-20,-62],[8,-66],[20,-78],[32,-72],[42,-84],[52,-94],[64,-90],[74,-74],[84,-66],[82,-57],[70,-56],[58,-60],[50,-46],[44,-34],[42,-14],[43,0],[33,0],[32,-16],[26,-30],[0,-27],[-26,-30],[-32,-16],[-31,0],[-41,0],[-43,-18],[-50,-34],[-56,-50]]),1));
 shape(k,curve(T([[18,-34],[24,-14],[22,0],[13,0],[13,-16],[6,-32]]),1));shape(k,curve(T([[-20,-34],[-20,-15],[-17,0],[-26,0],[-30,-16],[-36,-32]]),1));
 line(k,curve(T([[53,-91],[47,-106],[56,-117]])),4.2*s);line(k,curve(T([[60,-92],[64,-106],[76,-110]])),4.2*s);shape(k,leafP(...T([[52,-86]])[0],f>0?Math.PI*.9:.1*Math.PI,20*s,10*s));
 line(k,curve(T([[-52,-58],[-64,-44],[-60,-20]])),3.4*s);leaf(k,...T([[-60,-24]])[0],Math.PI/2,18*s,10*s);
 cut();flo(k,...T([[-32,-47]])[0],14*s,8);flo(k,...T([[-2,-47]])[0],12*s,7);[[-17,-56],[-17,-38],[13,-58],[14,-40],[-46,-52]].forEach(p=>disc(k,...T([p])[0],2.6*s));
 for(let i=0;i<6;i++)leaf(k,...T([[30+i*3.4,-68+i*5.2]])[0],f>0?2.6:.55,10*s,4*s);leaf(k,...T([[62,-76]])[0],f>0?.3:Math.PI-.3,9*s,5*s);disc(k,...T([[79,-63]])[0],1.6*s);add()}
sheet('#a4185a','#e0609a',(k,cut,add)=>{shape(k,[...curve([[0,850],[300,838],[620,868],[960,852],[1300,870],[1620,838],[1920,850]]),[W,H],[0,H]]);cow(k,cut,add,760,868,2.05,1);cow(k,cut,add,1190,874,2.05,-1);cow(k,cut,add,975,880,1.25,1);
 cut();for(let i=0;i<46;i++){const x=240+i*32;leaf(k,x,926,-Math.PI/2+(i%2?.5:-.5),24,9)}add()});
// 4. Tree, branches, peacock
sheet('#0f5f86','#4db0cf',(k,cut,add)=>{
 const trunk=(f)=>{const T=p=>p.map(([x,y])=>[f>0?x:W-x,y]);shape(k,[...curve(T([[200,1080],[262,880],[250,700],[286,520],[262,330],[240,120]])),...curve(T([[330,120],[336,320],[352,520],[334,700],[352,880],[430,1080]]))]);
  const br=[[[300,520],[440,470],[600,486],[760,440]],f>0?[[300,340],[390,250],[480,215],[560,150]]:[[300,340],[430,250],[560,235],[690,170]],[[290,420],[380,360],[470,352]]];
  br.forEach((b,j)=>{const p=curve(T(b));p.forEach((q,i)=>disc(k,q[0],q[1],(j==2?9:15)*(1-i/p.length*.75)));if(!(f>0&&j==0))along(p,30).slice(3).forEach((q,i)=>{for(const e of[-1,1])leaf(k,q[0],q[1],q[2]+e*(1+.25*Math.sin(i)),j==2?46:60,j==2?20:26)});else along(p,34).slice(3).forEach((q,i)=>{if(q[0]>690||q[0]<470)leaf(k,q[0],q[1],q[2]-1,48,21);leaf(k,q[0],q[1],q[2]+1.1,48,21)});const e=p[p.length-1];flo(k,e[0],e[1],54,8);
   cut();along(p,30).slice(3).forEach((q,i)=>{for(const s of[-1,1])if(!(f>0&&j==0&&s<0&&q[0]>470&&q[0]<690))leaf(k,q[0]+Math.cos(q[2]+s)*17,q[1]+Math.sin(q[2]+s)*17,q[2]+s*(1+.25*Math.sin(i)),j==2?20:28,j==2?5:7)});disc(k,e[0],e[1],9);add()});
  cut();for(let y=180;y<1000;y+=58){const X=T([[298+Math.sin(y/90)*9,y]])[0][0];leaf(k,X-14,y,Math.PI/2-.2,40,8);leaf(k,X+13,y+28,Math.PI/2+.2,40,8)}add()};
 trunk(1);trunk(-1);
 // peacock on the left branch
 const tail=curve([[560,440],[520,500],[470,600],[424,720],[400,830],[430,900],[500,912],[560,850],[596,740],[620,610],[628,500],[620,440]],1);shape(k,tail);
 shape(k,curve([[556,452],[566,404],[610,372],[640,340],[644,300],[640,268],[656,244],[682,242],[698,258],[724,272],[696,276],[684,296],[684,350],[672,404],[640,452],[600,470]],1));
 for(let i=0;i<5;i++){const t=-2.25+i*.27,x=666+Math.cos(t)*56,y=246+Math.sin(t)*56;line(k,[[666,246],[x,y]],3.6);disc(k,x,y,7.5)}
 cut();disc(k,676,259,5);for(let r=0;r<5;r++){const n=3+(r>>1);for(let i=0;i<n;i++){const t=1.8+(i-(n-1)/2)*(.17-.019*r),d=95+r*80,x=588+Math.cos(t)*d,y=430+Math.sin(t)*d;k.beginPath();k.arc(x,y,9+r*2.1,0,TAU);k.fill();add();disc(k,x,y,4+r);cut();leaf(k,x-Math.cos(t)*(34+r*3),y-Math.sin(t)*(34+r*3),t,22,6)}}
 for(let j=0;j<4;j++)for(let i=0;i<4;i++)leaf(k,584+i*19-j*3,398+j*17+(i%2)*5,.9,17,6.5);for(let i=0;i<5;i++)line(k,curve([[650,300+i*17],[662,307+i*17],[676,300+i*17]]),3);add();
 // lotus edge
 for(let i=0;i<17;i++){const x=i*122-16;for(const t of[-1.1,1.1,-.6,.6,0])leaf(k,x,1060,-Math.PI/2+t,t?96:112,42)}k.fillRect(0,1030,W,60);cut();for(let i=0;i<17;i++){const x=i*122-16;for(const t of[-.62,0,.62])leaf(k,x+Math.sin(t)*36,1060-Math.cos(t)*36,-Math.PI/2+t,50,11)}add()},30,16);
// 5. Front arch with lattice
const base=curve([[214,930],[214,620],[236,440],[330,290],[520,190],[760,140],[960,72],[1160,140],[1400,190],[1590,290],[1684,440],[1706,620],[1706,930]],0,16),nodes=along(base,Math.floor(1)),L=nodes.length,N=27,arch=[];
for(let i=0;i<N;i++){const a=nodes[Math.floor(i*(L-1)/N)],b=nodes[Math.floor((i+1)*(L-1)/N)],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,r=Math.hypot(b[0]-a[0],b[1]-a[1])/2,t=Math.atan2(a[1]-my,a[0]-mx);for(let q=0;q<14;q++){const u=t+q/14*Math.PI;arch.push([mx+Math.cos(u)*r,my+Math.sin(u)*r*.9])}}
arch.push([1706,930],[1706,1004],[214,1004]);
sheet('#0b2a4a','#3f7fae',(k,cut,add)=>{k.fillRect(0,0,W,H);cut();shape(k,arch);const t=layer();t.fillStyle='#000';shape(t,arch);const m=t.getImageData(0,0,W,H).data,inside=(x,y)=>x<0||y<0||x>=W||y>=H||m[((y|0)*W+(x|0))*4+3]>0,free=(x,y,r)=>{if(x<r+20||y<r+20||x>W-r-20||y>H-r-20)return 0;for(let i=0;i<14;i++)if(inside(x+Math.cos(i/14*TAU)*(r+17),y+Math.sin(i/14*TAU)*(r+17)))return 0;return 1};
 const S=60;for(let j=0;j<=H/S;j++)for(let i=0;i<=W/S;i++){const x=i*S,y=j*S;if(free(x,y,25))for(let q=0;q<8;q++)leaf(k,x+Math.cos(q/8*TAU)*6,y+Math.sin(q/8*TAU)*6,q/8*TAU,19,8.5);else if(free(x,y,8))disc(k,x,y,6);if(free(x+S/2,y+S/2,11))shape(k,[[x+S/2,y+S/2-13],[x+S/2+13,y+S/2],[x+S/2,y+S/2+13],[x+S/2-13,y+S/2]])}add()},40,20);
grain(c,12,1);{const v=c.createRadialGradient(960,470,500,960,520,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,4,20,.45)');c.fillStyle=v;c.fillRect(0,0,W,H)}
document.title='ok';
