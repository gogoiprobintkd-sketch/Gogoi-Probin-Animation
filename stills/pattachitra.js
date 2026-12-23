// PATTACHITRA, Odisha: earth colours on gummed cloth, thick then thin black line, a floral border on every side
R=rng(12);const K='#15100f',RD='#b3201c',YL='#e9a81c',WH='#f4e9cf',IN='#1f3a78',GN='#1f6b45',OR='#dd5a1c',PK='#e58a7c';
c.fillStyle=RD;c.fillRect(0,0,W,H);
const pearl=(p,step,r,col=WH)=>along(p,step).forEach(q=>dot(c,q[0],q[1],r,col));
const two=(p,f,w=5)=>{shp(c,p,f,K,w)};
const flw=(x,y,r,a,b,n=8,t=0)=>{for(let i=0;i<n;i++)two(petal(x,y,t+i/n*TAU,r,r*5/n,1.2),a,2.6);for(let i=0;i<n;i++)lin(c,[[x+Math.cos(t+i/n*TAU)*r*.35,y+Math.sin(t+i/n*TAU)*r*.35],[x+Math.cos(t+i/n*TAU)*r*.72,y+Math.sin(t+i/n*TAU)*r*.72]],K,1.6);dot(c,x,y,r*.3,b,K,2.4);dot(c,x,y,r*.1,K)};
// field of small creepers
for(let j=0;j<8;j++)for(let i=0;i<15;i++){const x=190+i*110+(j%2)*55,y=205+j*98;for(let k=0;k<5;k++)shp(c,petal(x,y,k/5*TAU-1.57,14,10),'#d9502f');dot(c,x,y,4,YL)}
// ground
two(smooth([[130,900],[500,872],[960,884],[1420,870],[1800,900],[1800,980],[130,980]]),GN,5);for(let x=170;x<1770;x+=26){const y=918+Math.sin(x*.05)*6;for(const a of[-2.1,-1.57,-1.04])shp(c,petal(x,y+10,a,26,8),x/26%2>1?'#58a05c':'#2f8a55',K,1.4)}
// trees
function tree(x,f){const tr=[[x,900,52],[x+f*10,760,38],[x-f*8,620,34],[x+f*4,470,24]];two(limb(tr),'#7a3a1c');pearl(curve(tr.map(q=>[q[0],q[1]])).slice(2),15,2.6);
 const cl=[[0,-470],[-104,-420],[104,-420],[-150,-310],[150,-310],[0,-360],[-78,-262],[78,-262]];cl.forEach(([dx,dy],i)=>{const X=x+dx,Y=900+dy;lin(c,curve([[x+f*2,560],[(x+X)/2,(Y+580)/2+10],[X,Y]]),'#7a3a1c',9)});cl.forEach(([dx,dy],i)=>{const X=x+dx,Y=900+dy;for(let r=2;r>=0;r--){const n=[6,11,16][r];for(let k=0;k<n;k++){const t=k/n*TAU+r*.3,d=r*21;const lp=petal(X+Math.cos(t)*d,Y+Math.sin(t)*d,t,38,19);shp(c,lp,[ '#6db35a','#2f8a4d',GN][r],K,2);lin(c,[[X+Math.cos(t)*(d+6),Y+Math.sin(t)*(d+6)],[X+Math.cos(t)*(d+28),Y+Math.sin(t)*(d+28)]],'#d8e8a0',1.4)}}flw(X,Y,18,i%2?OR:WH,YL,7)})}
tree(345,1);tree(1575,-1);
// elephant, facing left
const S=1.12,m=p=>mv(p,985,652,S);
const nails=(x,y)=>{for(const d of[-20,-4,12])two(m(petal(x+d,y+3,-1.57,15,14)),WH,2)};
const leg=(p,f)=>{two(limb(m(p)),f);const e=p.at(-1);nails(e[0],e[1]+8);for(const[d,cc]of[[-50,YL],[-36,OR],[-22,YL]]){const w=e[2]/2+2;lin(c,m([[e[0]-w,e[1]+d],[e[0]+w,e[1]+d]]),K,14*S);lin(c,m([[e[0]-w,e[1]+d],[e[0]+w,e[1]+d]]),cc,9*S)}};
leg([[-96,60,92],[-120,150,74],[-138,226,68]],'#cdbf9f');leg([[172,70,96],[196,150,74],[182,226,68]],'#cdbf9f');
lin(c,curve(m([[262,-60],[300,0],[284,80],[300,120]])),K,20);lin(c,curve(m([[262,-60],[300,0],[284,80],[300,120]])),WH,12);for(const a of[1.1,1.6,2.1])two(petal(...m([[300,116]])[0],a,44,14),K,2);
two(smooth(m([[-150,-150],[-60,-196],[60,-206],[180,-182],[258,-100],[268,20],[210,96],[60,104],[-90,96],[-170,20]])),WH,6);
leg([[-46,-30,50],[-42,34,108],[-30,150,80],[-34,232,74]],WH);leg([[196,-70,56],[208,10,126],[232,140,82],[250,232,74]],WH);
// saddle cloth
const cl=smooth(m([[-50,-196],[60,-212],[162,-192],[176,-60],[164,34],[60,48],[-44,36],[-56,-70]]));two(cl,IN,5);const cc=smooth(m([[-32,-176],[60,-190],[146,-172],[156,-60],[146,14],[60,26],[-28,18],[-36,-70]]));two(cc,OR,3.5);pearl([...cl,cl[0]].map(q=>[m([[60,-82]])[0][0]+(q[0]-m([[60,-82]])[0][0])*.92,m([[60,-82]])[0][1]+(q[1]-m([[60,-82]])[0][1])*.92]),15,4);flw(...m([[60,-80]])[0],74,YL,RD,12);for(const[a,b]of[[-10,-148],[128,-146],[126,-8],[-6,-8]])flw(...m([[a,b]])[0],24,WH,IN,7);for(let x=-34;x<164;x+=20){const q=m([[x,46]])[0];lin(c,[q,[q[0],q[1]+20]],K,3);dot(c,q[0],q[1]+26,8,YL,K,2.4)}
// howdah
two(m([[-24,-206],[144,-206],[132,-252],[-12,-252]]),YL,5);for(let i=0;i<7;i++)two(m(petal(-2+i*21,-208,-1.57,38,18)),i%2?RD:GN,2.4);for(const x of[-4,124])two(limb(m([[x,-250,13],[x,-346,11]])),OR,4);
two(smooth(m([[-54,-340],[-34,-372],[18,-398],[60,-436],[102,-398],[154,-372],[174,-340],[60,-330]])),RD,5);pearl(curve(m([[-40,-346],[60,-338],[160,-346]])),13,4);flw(...m([[60,-376]])[0],25,YL,IN,8);two(m(petal(60,-428,-1.57,30,20)),YL,3);for(let i=0;i<9;i++)two(m(petal(-46+i*26.5,-338,1.57,26,18)),i%2?YL:WH,2.2);
// traveller inside the howdah
two(smooth(m([[34,-252],[36,-292],[62,-302],[88,-290],[90,-252]])),GN,4);two(smooth(m([[36,-318],[44,-342],[70,-344],[82,-326],[74,-302],[50,-298],[28,-306]])),PK,3.5);two(smooth(m([[42,-336],[60,-356],[88,-342],[92,-312],[78,-304],[72,-328]])),K,2);shp(c,m([[36,-324],[50,-330],[64,-322],[50,-317]]),WH,K,2.4);dot(c,...m([[48,-323]])[0],3.6,K);
// head, ear, trunk raised
const tk=[[-262,-96,86],[-322,-20,62],[-372,40,46],[-430,20,38],[-438,-60,32],[-400,-112,26]];two(limb(m(tk)),WH,6);const tl=curve(m(tk).map(q=>[q[0],q[1]]));along(tl,24).slice(2).forEach((q,i)=>{const w=(34-i*.9)*S*.72;lin(c,curve([[q[0]-Math.sin(q[2])*w,q[1]+Math.cos(q[2])*w],[q[0]+Math.cos(q[2])*7,q[1]+Math.sin(q[2])*7],[q[0]+Math.sin(q[2])*w,q[1]-Math.cos(q[2])*w]]),K,2.2)});
two(smooth(m([[-130,-184],[-182,-222],[-238,-204],[-296,-160],[-316,-90],[-276,-30],[-196,-2],[-130,-30],[-104,-110]])),WH,6);
two(limb(m([[-250,-22,30],[-310,54,24],[-372,82,5]])),'#fffaf0',4.5);for(const u of[0,1]){const q=m([[-266-u*22,0+u*26]])[0];lin(c,[[q[0]-12,q[1]-12],[q[0]+12,q[1]+14]],K,11);lin(c,[[q[0]-12,q[1]-12],[q[0]+12,q[1]+14]],YL,6)}
two(smooth(m([[-150,-150],[-104,-176],[-56,-130],[-50,-50],[-84,20],[-126,-10],[-156,-70]])),PK,5);pearl(curve(m([[-134,-134],[-104,-154],[-74,-120],[-70,-54],[-90,-6]])),14,3.6);
const ey=m([[-288,-108],[-262,-128],[-228,-126],[-204,-106],[-234,-92],[-266,-94]]);shp(c,smooth(ey),'#fff',K,4);dot(c,...m([[-250,-110]])[0],10.5,K);lin(c,curve(m([[-292,-128],[-256,-150],[-206,-132]])),K,5);
// forehead cloth
two(smooth(m([[-182,-218],[-236,-200],[-268,-170],[-238,-160],[-206,-168],[-178,-190]])),RD,4);flw(...m([[-222,-190]])[0],17,YL,GN,7);pearl(curve(m([[-272,-164],[-236,-152],[-200,-160],[-172,-184]])),11,4);
// lotus in the trunk
{const[x,y]=m([[-398,-150]])[0];lin(c,[[x,y+44],[x,y]],GN,9);for(const a of[-2.9,-.24,-2.45,-.7,-2,-1.14,-1.57])two(petal(x,y+10,a,74,34),a==-1.57||a==-2||a==-1.14?PK:'#f3b7a8',3)}
// parrots
const par=(x,y,f)=>{const q=p=>mv(p,x,y,1.05,f);two(smooth(q([[-10,10],[-44,66],[-70,130],[-46,126],[-10,70],[14,30]])),GN,3.5);two(smooth(q([[34,-44],[10,-58],[-16,-40],[-26,0],[-8,36],[22,30],[36,0]])),'#4fa14f',4);two(smooth(q([[-22,-14],[-34,30],[-22,60],[2,28],[4,-6]])),GN,3);two(smooth(q([[30,-46],[52,-36],[44,-18],[30,-28]])),RD,3);dot(c,x+16*f,y-40,6,WH,K,2.4);dot(c,x+17*f,y-40,2.4,K);lin(c,curve(q([[-18,-20],[8,-14],[32,-22]])),RD,5)};
par(405,318,1);par(1512,318,-1);
// borders: plain line, creeper with flowers, line
c.fillStyle=K;c.fillRect(0,0,W,124);c.fillRect(0,H-124,W,124);c.fillRect(0,0,124,H);c.fillRect(W-124,0,124,H);
const rect=(d,s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.strokeRect(d,d,W-2*d,H-2*d)};rect(9,RD,18);rect(20,YL,5);rect(26,K,4);rect(107,YL,5);rect(116,WH,9);
for(let x=122;x<W-116;x+=16)for(const y of[116,H-116])dot(c,x,y,3,RD);for(let y=122;y<H-116;y+=16)for(const x of[116,W-116])dot(c,x,y,3,RD);
const run=(x0,y0,ux,uy,L,n)=>{const st=L/n,pt=(s,o)=>[x0+ux*s-uy*o,y0+uy*s+ux*o],w=[];for(let s=0;s<=L;s+=6)w.push(pt(s,Math.sin(s/st*Math.PI)*20));lin(c,w,'#5fae58',5);const a0=Math.atan2(uy,ux);for(let i=0;i<n;i++){const f=i%2?-1:1,s=(i+.5)*st;flw(...pt(s,-f*8),25,i%2?OR:WH,i%2?WH:RD,8,i);for(const d of[-1,1])shp(c,petal(...pt(s+d*st*.5,0),a0+(d>0?.9*f:Math.PI-.9*f),25,12),'#3f9a56',K,1.5)}};
run(124,66,1,0,W-248,24);run(124,H-66,1,0,W-248,24);run(66,124,0,1,H-248,12);run(W-66,124,0,1,H-248,12);for(const x of[66,W-66])for(const y of[66,H-66]){flw(x,y,38,YL,RD,10);}
// cloth and lacquer
c.globalAlpha=.05;for(let x=0;x<W;x+=3){c.fillStyle=x%6?'#fff':'#000';c.fillRect(x,0,1,H)}for(let y=0;y<H;y+=3){c.fillStyle=y%6?'#fff':'#000';c.fillRect(0,y,W,1)}c.globalAlpha=1;const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,220,150,.14)');g.addColorStop(.4,'rgba(255,220,150,0)');g.addColorStop(1,'rgba(40,10,0,.16)');c.fillStyle=g;c.fillRect(0,0,W,H);grain(c,14,1.5);
