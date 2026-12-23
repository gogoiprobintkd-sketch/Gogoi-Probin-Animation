// BLUE POTTERY, Jaipur: cobalt and turquoise brushed on a white quartz body, under a thick glassy glaze
R=rng(31);const CO='#12339a',TQ='#12a8b8',WH='#f3f8fb',YE='#f2b632',GR='#2f9a6a';
// one brush stroke: colour pools darker at its edge, paler in the middle
function wash(k,p,col,edge=CO,w=4){k.save();poly(k,p,1);k.clip();k.fillStyle=col;k.fill();const b=p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]);const g=k.createRadialGradient(b[0]-8,b[1]-8,2,b[0],b[1],70);g.addColorStop(0,'rgba(255,255,255,.38)');g.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=g;k.fill();poly(k,p,1);k.strokeStyle='rgba(8,24,100,.35)';k.lineWidth=12;k.stroke();k.restore();if(edge)shp(k,p,null,edge,w)}
const flower=(k,x,y,r,n,a,b,t=0)=>{for(let i=0;i<n;i++)wash(k,petal(x,y,t+i/n*TAU,r,r*4.2/n,1.5),a,CO,r*.045+1.2);for(let i=0;i<n;i++)lin(k,[[x+Math.cos(t+i/n*TAU)*r*.3,y+Math.sin(t+i/n*TAU)*r*.3],[x+Math.cos(t+i/n*TAU)*r*.68,y+Math.sin(t+i/n*TAU)*r*.68]],CO,r*.03+1);dot(k,x,y,r*.24,b,CO,r*.04+1.5)};
const T=240;function tile(k,x,y,type){k.save();k.translate(x,y);k.beginPath();k.rect(3,3,T-6,T-6);k.clip();k.fillStyle=type?'#0f8fa6':WH;k.fillRect(0,0,T,T);
 if(type){for(const[a,b]of[[0,0],[T,0],[0,T],[T,T]]){dot(k,a,b,88,CO);dot(k,a,b,76,WH);dot(k,a,b,50,CO);dot(k,a,b,28,YE)}flower(k,T/2,T/2,70,8,WH,YE);for(let i=0;i<4;i++){const a=i*Math.PI/2;wash(k,petal(T/2+Math.cos(a)*70,T/2+Math.sin(a)*70,a,46,30),CO,'#0a2270',2)}}
 else{for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;lin(k,curve([[T/2,T/2],[T/2+Math.cos(a-.2)*70,T/2+Math.sin(a-.2)*70],[T/2+Math.cos(a)*140,T/2+Math.sin(a)*140]]),CO,5);for(const s of[-1,1])wash(k,petal(T/2+Math.cos(a)*76,T/2+Math.sin(a)*76,a+s*.75,52,26),s>0?TQ:GR,CO,3)}flower(k,T/2,T/2,58,6,CO,YE,.52);for(const[a,b]of[[0,0],[T,0],[0,T],[T,T]])flower(k,a,b,54,8,TQ,CO);for(let i=0;i<4;i++){const a=i*Math.PI/2;wash(k,petal(T/2+Math.cos(a)*62,T/2+Math.sin(a)*62,a,54,34),TQ,CO,3)}}
 k.restore();
 // glazed edge and a slow, uneven shine
 const g=k.createLinearGradient(x,y,x+T,y+T);g.addColorStop(0,'rgba(255,255,255,.30)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,20,70,.26)');k.fillStyle=g;k.fillRect(x+3,y+3,T-6,T-6);k.strokeStyle='rgba(255,255,255,.55)';k.lineWidth=3;k.strokeRect(x+6,y+6,T-12,T-12)}
c.fillStyle='#0a2450';c.fillRect(0,0,W,H);for(let j=0;j<5;j++)for(let i=0;i<8;i++)tile(c,i*T,j*T-60,(i+j)%2);
c.fillStyle='rgba(4,18,60,.38)';c.fillRect(0,0,W,H);
// plate
const X=960,Y=540,RP=492;c.save();c.filter='blur(26px)';dot(c,X+22,Y+34,RP+4,'rgba(0,8,40,.75)');c.restore();
const p=layer();dot(p,X,Y,RP,CO);dot(p,X,Y,RP-12,WH);const ring=(r,w,s)=>dot(p,X,Y,r,null,s,w);
// rim: lotus arches
const n=24;for(let i=0;i<n;i++){const a=i/n*TAU,q=[];for(let j=0;j<=16;j++){const u=j/16*2-1,r=398+76*Math.pow(1-Math.abs(u)**2.1,.62);q.push([X+Math.cos(a+u*Math.PI/n)*r,Y+Math.sin(a+u*Math.PI/n)*r])}wash(p,q,i%2?TQ:CO,CO,4);flower(p,X+Math.cos(a)*430,Y+Math.sin(a)*430,24,6,i%2?WH:'#8fd8ea',YE,a)}
ring(394,16,CO);ring(378,6,TQ);for(let i=0;i<72;i++){const a=i/72*TAU;dot(p,X+Math.cos(a)*394,Y+Math.sin(a)*394,4,WH)}ring(364,3,CO);
// tree of flowers
const bough=(q,w)=>lin(p,curve(q),CO,w);bough([[800,776],[840,738],[930,712],[1050,722],[1160,690],[1230,610]],13);bough([[930,712],[870,640],[770,610],[700,540]],9);bough([[1160,690],[1140,600],[1190,500],[1180,400]],9);bough([[770,610],[720,640],[672,630]],6);bough([[1050,722],[1084,772],[1150,786]],7);bough([[830,740],[760,730],[706,700]],6);
for(const[x,y,t]of[[900,712,-1],[980,714,1.2],[1000,716,-1.2],[860,640,1.9],[830,622,-1.1],[740,575,-.3],[745,572,2.6],[1147,570,2.7],[1165,535,-.2],[1190,470,2.9],[1186,450,.1],[1200,660,1.2],[1072,755,2.4],[1130,697,-2],[730,712,2.4],[1230,615,-.5]]){for(const d of[-.35,.35])wash(p,petal(x,y,t+d,58,24),d>0?TQ:GR,CO,3)}
flower(p,690,510,54,8,CO,YE);flower(p,1178,372,56,8,TQ,YE,.2);flower(p,1244,590,46,7,CO,YE);flower(p,666,630,36,6,TQ,YE);flower(p,1150,786,36,7,CO,YE);flower(p,702,696,34,6,YE,CO);
// bird
wash(p,smooth([[905,600],[850,660],[795,735],[738,800],[778,804],[826,775],[858,756],[838,806],[874,796],[930,730],[962,650]]),TQ,CO,5);for(const q of[[[900,640],[838,724],[768,794]],[[925,670],[886,744],[854,790]]])lin(p,curve(q),CO,4);
const bd=smooth([[1062,352],[1016,330],[966,346],[948,402],[912,470],[884,560],[900,640],[958,684],[1030,664],[1074,590],[1080,500],[1066,430]]);wash(p,bd,CO,'#0a2270',5);
p.save();poly(p,bd,1);p.clip();for(let j=0;j<8;j++)for(let i=0;i<5;i++){const x=1000+i*24-(j%2)*12-j*3,y=478+j*24;p.beginPath();p.arc(x,y,13,0,Math.PI);p.strokeStyle='#bfe8f4';p.lineWidth=3;p.stroke()}p.restore();
wash(p,smooth([[950,462],[902,540],[868,640],[840,712],[912,690],[976,620],[1000,530]]),TQ,CO,5);for(let j=0;j<4;j++)lin(p,curve([[954-j*4,500+j*26],[930-j*10,570+j*22],[890-j*8,650+j*14]]),j%2?WH:CO,4);
wash(p,smooth([[1056,362],[1096,374],[1124,404],[1088,400],[1062,400]]),YE,CO,4);dot(p,1026,372,16,WH,'#0a2270',4);dot(p,1029,372,7,'#0a2270');for(const a of[-2.2,-1.8,-1.4]){lin(p,[[990,334],[990+Math.cos(a)*54,334+Math.sin(a)*54]],CO,4);dot(p,990+Math.cos(a)*58,334+Math.sin(a)*58,8,YE,CO,3)}for(const x of[950,990])lin(p,[[x,680],[x+4,714]],CO,6);
// curve of the bowl, crackle, reflections
p.globalCompositeOperation='source-atop';let g=p.createRadialGradient(X,Y,330,X,Y,RP);g.addColorStop(0,'rgba(0,20,80,0)');g.addColorStop(.12,'rgba(0,20,80,.22)');g.addColorStop(.2,'rgba(255,255,255,.16)');g.addColorStop(.85,'rgba(0,20,80,0)');g.addColorStop(1,'rgba(0,10,60,.5)');p.fillStyle=g;p.fillRect(0,0,W,H);
g=p.createLinearGradient(X-400,Y-400,X+400,Y+400);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,15,70,.28)');p.fillStyle=g;p.fillRect(0,0,W,H);
for(let i=0;i<120;i++){let x=rr(460,1460),y=rr(40,1040),a=rr(0,TAU),q=[[x,y]];for(let j=0;j<6;j++){a+=rr(-.7,.7);x+=Math.cos(a)*22;y+=Math.sin(a)*22;q.push([x,y])}lin(p,q,'rgba(20,50,120,.13)',1)}
p.filter='blur(5px)';p.lineCap='round';p.strokeStyle='rgba(255,255,255,.85)';p.lineWidth=20;p.beginPath();p.arc(X,Y,446,-2.55,-1.95);p.stroke();p.lineWidth=12;p.beginPath();p.arc(X,Y,446,-1.86,-1.76);p.stroke();p.strokeStyle='rgba(255,255,255,.4)';p.lineWidth=10;p.beginPath();p.arc(X,Y,340,.5,1.05);p.stroke();p.filter='none';
c.drawImage(p.canvas,0,0);vig(c,.5,'0,8,40');grain(c,10,1);
