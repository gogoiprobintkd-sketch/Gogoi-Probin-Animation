// GOND, Madhya Pradesh: flat bright shapes, every one filled with rows of tiny dashes and dots; a deer whose antlers grow into a tree
R=rng(21);c.fillStyle='#f7b21b';c.fillRect(0,0,W,H);
const K='#14121f',WH='#fff6e0';
const fill=(p,col,o={})=>{shp(c,p,col,o.line||K,o.w||4);rings(p,o.band||11,o.step||15,(x,y,t,k)=>{const m=(o.mode||'dash');const s=(o.cols||[WH])[k%(o.cols||[WH]).length];if(m=='dot'||(m=='mix'&&k%2))dot(c,x,y,(o.r||2.4),s);else dash(c,x,y,t+(m=='comb'?Math.PI/2:0),o.len||8,o.lw||2.6,s)},o.start||.75)};
// sun of dashes
for(let r=0;r<9;r++){const n=16+r*9,rad=22+r*15;for(let i=0;i<n;i++){const a=i/n*TAU+r*.1;dash(c,1690+Math.cos(a)*rad,205+Math.sin(a)*rad,r%2?a:a+Math.PI/2,r%2?9:10,r<6?6:4,r<6?(r%2?'#e8361f':'#ff6a13'):'#e8361f')}}
// hills
const hill=(y,a,f,ph)=>{const p=[];for(let x=-30;x<=1950;x+=30)p.push([x,y+Math.sin(x*f+ph)*a]);return[...p,[1950,1110],[-30,1110]]};
fill(hill(905,26,.006,.5),'#0d7f6a',{cols:['#ffe066',WH],band:13,step:17});
fill(hill(985,18,.009,2),'#c2185b',{cols:[WH,'#ffd23f'],mode:'mix',band:13,step:14});
// deer
const dx=-190,M=p=>mv(p,dx,20);
const leg=(p,col)=>{fill(limb(M(p)),col,{band:9,step:12,cols:[WH,'#ffd23f']});const e=M(p).at(-1);shp(c,[[e[0]-13,e[1]-6],[e[0]+13,e[1]-6],[e[0]+18,e[1]+20],[e[0]-14,e[1]+20]],K)};
leg([[1030,690,50],[1060,790,34],[1048,880,24],[1056,935,20]],'#123f9c');leg([[735,690,60],[770,780,40],[735,850,26],[748,935,20]],'#123f9c');
const body=smooth(M([[1300,470],[1262,432],[1215,396],[1172,392],[1138,455],[1095,535],[1010,580],[880,592],[750,572],[672,600],[650,680],[690,758],[800,790],[930,792],[1060,780],[1140,715],[1185,610],[1215,535],[1270,520],[1302,498]]));
fill(smooth(M([[668,610],[620,585],[590,620],[600,680],[640,665]])),'#e8361f',{band:9,step:11});
fill(body,'#1a56c8',{cols:[WH,'#ffd23f',WH,'#7fe0ff'],mode:'mix',band:11.5,step:13,len:8});
leg([[1085,655,24],[1098,700,84],[1135,790,38],[1118,870,25],[1128,935,21]],'#1a56c8');leg([[700,612,30],[704,670,112],[715,770,46],[672,850,28],[682,935,21]],'#1a56c8');
// neck collar, face
fill(limb(M([[1118,500,26],[1165,545,30],[1212,560,24]])),'#e8361f',{mode:'dot',band:10,step:11,r:3.2,cols:['#ffd23f']});
fill(petal(...M([[1172,405]])[0],2.75,82,42),'#e8361f',{band:8,step:10,len:6});
dot(c,1228+dx,467,21,WH,K,4);dot(c,1232+dx,467,9.5,K);dot(c,1297+dx,506,8,K);lin(c,curve(M([[1300,500],[1275,502],[1255,494]])),K,4);
// antler tree
const ends=[],leaves=[];
function branch(x,y,t,l,w,d,cv){const p=[[x,y,w]];let a=t,X=x,Y=y;for(let i=1;i<=4;i++){a+=cv/4;X+=Math.cos(a)*l/4;Y+=Math.sin(a)*l/4;p.push([X,Y,w*(1-i*.11)])}
 if(d){const n=d>2?3:2;for(let i=0;i<n;i++){const u=.4+.6*(i+1)/n,q=p[Math.min(4,Math.round(u*4))],s=i%2?1:-1;branch(q[0],q[1],a+s*(.5+.18*R())+(i==n-1?-s*.2:0),l*(.66+.1*R()),q[2]*.72,d-1,-cv*.7+rr(-.3,.3))}}
 for(let i=1;i<=4;i++)if(d<3)for(const s of[-1,1])leaves.push([p[i][0],p[i][1],a+s*rr(.7,1.15),rr(38,56),d]);if(!d)leaves.push([X,Y,a,56,0]);ends.push(p)}
branch(1168+dx,412,-2.3,238,30,3,-.75);branch(1190+dx,408,-.95,232,30,3,.75);branch(1178+dx,410,-1.62,150,24,2,-.15);
const LC=['#0d7f6a','#e8361f','#1a56c8','#c2185b','#2f9e3f','#ff6a13'];
const placed=[];leaves.forEach((q,i)=>{const mx=q[0]+Math.cos(q[2])*q[3]*.6,my=q[1]+Math.sin(q[2])*q[3]*.6;if(my<44||mx<30||mx>1890||(Math.hypot(mx-1690,my-205)<185)||placed.some(z=>(z[0]-mx)**2+(z[1]-my)**2<30*30))return;placed.push([mx,my]);
 const lp=petal(q[0],q[1],q[2],q[3],q[3]*.46),col=LC[(i*7+(i/5|0))%6];shp(c,lp,col,K,3);const C=Math.cos(q[2]),S=Math.sin(q[2]);for(let u=.22;u<.86;u+=.14)for(const s of[-1,1]){const h=Math.sin(Math.PI*u)*q[3]*.12;dash(c,q[0]+C*u*q[3]-S*h*s,q[1]+S*u*q[3]+C*h*s,q[2]+s*.8,5.5,2,i%3?WH:'#ffd23f')}});
ends.reverse().forEach(p=>{const l=limb(p);shp(c,l,'#7a1f3d',K,3.5);const s=along(curve(p.map(q=>[q[0],q[1]])),9);s.forEach((a,i)=>{const w=p[0][2]*(1-i/s.length*.4);dash(c,a[0],a[1],a[2]+Math.PI/2,Math.max(3,w*.45),2.2,i%2?'#ffd23f':WH)})});
// birds
const bird=(x,y,s,f,a,b)=>{const m=p=>mv(p,x,y,s,f);fill(m(limb([[-40,0,26],[-80,14,22],[-125,34,30]])),b,{band:8,step:9,len:6});fill(smooth(m([[62,-34],[40,-54],[14,-46],[-10,-20],[-50,-6],[-44,22],[0,34],[36,14],[48,-14]])),a,{band:8,step:10,len:6,mode:'mix',r:2});fill(petal(x-4*f*s,y-4*s,f>0?2.8:.35,70*s,34*s),b,{band:7,step:8,len:5});shp(c,m([[60,-42],[88,-30],[60,-26]]),'#ff6a13',K,3);dot(c,x+40*f*s,y-36*s,7*s,WH,K,3);dot(c,x+41*f*s,y-36*s,2.8*s,K);for(const q of[-6,12])lin(c,m([[q,30],[q+4,56]]),K,4)};
bird(300,846,1.25,1,'#e8361f','#0d7f6a');bird(1480,842,1.25,-1,'#c2185b','#1a56c8');bird(1700,850,.95,-1,'#ff6a13','#0d7f6a');
// border
for(let x=0;x<W;x+=24)for(const y of[14,H-14]){shp(c,[[x,y-9],[x+12,y+9],[x+24,y-9]],x/24%2?'#e8361f':K)}
grain(c,16,1.5);
