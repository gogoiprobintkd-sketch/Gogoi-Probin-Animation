// KANI SHAWL (Kashmir) motion test: 10 s, 60 fps. 640 x 360 threads; each colour zone has its own small wooden bobbin.
const c=document.getElementById('c').getContext('2d');
const FPS=60,DUR=10,U=3,GW=640,GH=360,GB=6,GM=18;
const hash=(x,y,s=0)=>{let n=Math.imul(x+1,374761393)+Math.imul(y+1,668265263)+Math.imul(s+1,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),io=t=>{t=cl(t);return t*t*t*(t*(6*t-15)+10)},mix=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>cl((t-a)/(b-a));
// 0 ground 1 ivory 2 saffron 3 rose 4 teal 5 leaf 6 indigo 7 chinar red 8 dark 9 chinar(changes) 10 bare warp
const PAL=[[126,14,38],[250,236,208],[240,166,36],[236,92,122],[18,150,150],[74,148,62],[40,62,150],[232,78,22],[44,6,20],[74,148,62]],HEX=PAL.map((p,i)=>'#'+(i==9?[1,254,1]:p).map(v=>v.toString(16).padStart(2,'0')).join('')),[GD,IV,SA,RO,TE,LE,IN,CR,DK,CH]=HEX;
const shade=(p,f)=>`rgb(${p.map(v=>cl(f>1?v+(255-v)*(f-1):v*f,0,255)|0)})`;
// ---------- Yarn tiles: weft-faced twill, 4 steps of the diagonal, 4 yarn variants ----------
function tiles(g){const k=layer(16*g,11*g);for(let q=0;q<11;q++)for(let ph=0;ph<4;ph++)for(let v=0;v<4;v++){const X=(ph*4+v)*g,Y=q*g;k.save();k.beginPath();k.rect(X,Y,g,g);k.clip();
 if(q==10){k.fillStyle='#0c1f22';k.fillRect(X,Y,g,g);const w=g*.56,x=X+g*.22;for(let i=0;i<w;i++){const u=(i+.5)/w*2-1;k.fillStyle=shade([214,196,166],(.5+.55*Math.sqrt(1-u*u*.95))*(.93+v*.03));k.fillRect(x+i,Y,1.05,g)}}
 else{const p=q==9?PAL[5]:PAL[q],f=.94+v*.035,n=Math.max(6,g);k.fillStyle=shade(p,.5);k.fillRect(X,Y,g,g);for(let i=0;i<n;i++){const u=(i+.5)/n*2-1;k.fillStyle=shade(p,f*(.74+.4*Math.sqrt(1-u*u*.93)-u*.07));k.fillRect(X,Y+g*.04+i*g/n*.94,g,g/n)}
  // the twill notch: one warp shows through and steps sideways row by row
  if(ph==0){k.strokeStyle=shade(p,.5);k.lineWidth=g*.2;k.beginPath();k.moveTo(X+g*.32,Y+g*1.02);k.lineTo(X+g*.68,Y-g*.02);k.stroke()}
  else if(ph==1||ph==3){const d=k.createLinearGradient(X,0,X+g,0),a=ph==1?0:1;d.addColorStop(a,'rgba(0,0,0,.22)');d.addColorStop(a?.55:.45,'rgba(0,0,0,0)');k.fillStyle=d;k.fillRect(X,Y,g,g)}
  if(g>10){k.lineWidth=.7;for(let i=0;i<5;i++){const h=hash(v*7+ph,q,i);k.strokeStyle=i%2?'rgba(255,255,255,.20)':'rgba(20,0,0,.16)';k.beginPath();k.moveTo(X+i*g/5+h*3-2,Y+g*.84);k.lineTo(X+i*g/5+g*.3+h*3-2,Y+g*.16);k.stroke()}}}k.restore()}return k.canvas}
const T6=tiles(GB),T18=tiles(GM);
// ---------- Drawing, sampled to threads by majority vote ----------
const Q=4,k=layer(GW*Q,GH*Q);{const n=document.createElement('canvas');n.width=GW*Q;n.height=GH*Q}k.lineCap=k.lineJoin='round';
const ink=q=>{k.fillStyle=k.strokeStyle=q},fil=(p,q)=>{ink(q);poly(k,p,1);k.fill()},lin=(p,w,q,close)=>{ink(q);poly(k,p,close);k.lineWidth=w;k.stroke()},dsc=(x,y,r,q)=>{ink(q);k.beginPath();k.arc(x,y,r,0,TAU);k.fill()};
const key={};PAL.forEach((p,i)=>{const h=parseInt(HEX[i].slice(1),16);key[h]=i});
function sample(){const d=k.getImageData(0,0,GW*Q,GH*Q).data,m=new Uint8Array(GW*GH),cnt=new Uint8Array(10);for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){cnt.fill(0);let b=0;for(let j=0;j<Q;j++)for(let i=0;i<Q;i++){const o=((y*Q+j)*GW*Q+x*Q+i)*4,q=key[d[o]<<16|d[o+1]<<8|d[o+2]];if(q!==undefined&&++cnt[q]>cnt[b])b=q}m[y*GW+x]=b}return m}
const petal=(x,y,t,l,w,q,s=0)=>{const C=Math.cos(t),S=Math.sin(t),o=[];for(let i=0;i<=20;i++){const u=i/20,h=Math.sin(Math.PI*Math.pow(u,.8))*w/2;o.push([u*l,-h+s*u*u])}for(let i=19;i>0;i--){const u=i/20,h=Math.sin(Math.PI*Math.pow(u,.8))*w/2;o.push([u*l,h+s*u*u])}fil(o.map(([a,b])=>[x+a*C-b*S,y+a*S+b*C]),q)};
function bloom(x,y,r,n,a,b,m,t){for(let i=0;i<n;i++)petal(x,y,t+i/n*TAU,r*1.1,r*3.4/n+4,DK);for(let i=0;i<n;i++)petal(x,y,t+i/n*TAU,r,r*2.9/n,a);for(let i=0;i<n;i++)petal(x,y,t+i/n*TAU,r*.62,r*1.5/n,b);dsc(x,y,r*.27,DK);dsc(x,y,r*.19,m)}
// buta: the bent-tip kairi
const BU=curve([[0,300],[95,280],[158,205],[165,105],[128,0],[86,-85],[66,-165],[84,-228],[124,-246],[116,-285],[62,-306],[0,-280],[-44,-215],[-72,-120],[-116,-20],[-160,90],[-156,200],[-95,280]],1);
const place=(p,x,y,f,s)=>p.map(([a,b])=>[x+a*f*s,y+b*s]);
const BX=[330,750,1170,1590],BY=548,BS=.98;
function buta(i,t){const x=BX[i],f=i%2?-1:1,A=i%2?[TE,IV,SA]:[IN,SA,RO],p=place(BU,x,BY,f,BS),at=(a,b)=>[x+a*f*BS,BY+b*BS];
 // small flames round the edge
 along(p,27,1).forEach(([X,Y,a],j)=>{const s=j%2?21:15;petal(X,Y,a+Math.PI/2*f,s+9,13,j%2?SA:LE)});
 // foot
 for(const s of[-1,1]){petal(...at(0,300),Math.PI/2-s*1.05,64,26,LE,s*-8);petal(...at(0,300),Math.PI/2-s*.45,46,22,SA)}
 fil(p,DK);k.save();poly(k,p,1);k.clip();fil(p,IV);lin(p,78,DK,1);lin(p,71,A[0],1);lin(p,33,DK,1);lin(p,27,A[1],1);lin(p,12,A[2],1);k.restore();
 k.save();poly(k,p,1);k.clip();const q=place(BU.map(([a,b])=>[a*1,b]),x,BY,f,BS);along(q,25,1).forEach(([X,Y,a],j)=>{const n=a-Math.PI/2*f,dx=X+Math.cos(n)*26,dy=Y+Math.sin(n)*26;j%2?dsc(dx,dy,3.6,IV):dsc(dx,dy,5.4,i%2?SA:RO)});k.restore();
 // bouquet
 const st=curve([[0,262],[8,170],[-14,80],[-6,-10],[4,-90],[2,-150]].map(q=>at(...q)));lin(st,9,DK);lin(st,5.5,LE);[[-58,150,.9],[62,170,.95],[-52,50,.85],[56,66,.85],[-26,-46,.6],[30,-30,.6]].forEach(([a,b,s],j)=>{const e=at(a,b),o=at(0,b+46),z=curve([o,at(a*.55,b+22),e]);lin(z,6,DK);lin(z,3.6,LE);const[u,v]=at(a*.42,b+46);petal(u,v,Math.atan2(e[1]-v,e[0]-u)+.9,26*s,11,LE);petal(u,v,Math.atan2(e[1]-v,e[0]-u)-.9,26*s,11,TE);bloom(e[0],e[1],29*s,j%2?6:5,[RO,CR,SA][j%3],[IV,SA,IV][j%3],[SA,IN,CR][j%3],t*(j%2?.8:-.8)+j)});
 const h=at(0,118);bloom(h[0],h[1],44,8,i%2?IN:CR,i%2?RO:SA,IV,t*.7);const g=at(2,-150);bloom(g[0],g[1],22,6,i%2?CR:RO,IV,SA,-t);}
// chinar leaf
const CL=[[0,1],[11,.72],[17,.8],[27,.42],[40,.7],[51,.95],[63,.66],[72,.68],[85,.35],[99,.62],[111,.72],[124,.42],[150,.24],[180,.1]],chin=(x,y,r,a)=>[...CL,...CL.slice(1,-1).reverse().map(([d,v])=>[-d,v])].map(([d,v])=>{const t=d/180*Math.PI+a-Math.PI/2;return[x+Math.cos(t)*r*v,y+Math.sin(t)*r*v]});
function chinar(x,y,r,a){const s=[[0,0],[r*.05,r*.35],[-r*.06,r*.72]].map(([u,v])=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]);lin(curve(s),7,DK);lin(curve(s),4,SA);const p=chin(x,y,r,a);lin(p,8,DK,1);fil(p,CH);lin(chin(x,y,r*.93,a),0.01,CH,1);for(const d of[0,51,-51,108,-108]){const t=d/180*Math.PI+a-Math.PI/2,l=r*(d?.62:.74);lin([[x,y],[x+Math.cos(t)*l,y+Math.sin(t)*l]],3.4,IV)}}
const LV=[[540,300,62,.1],[960,300,62,-.1],[1380,300,62,.1],[540,800,54,2.9],[960,800,54,3.3],[1380,800,54,2.9]];
function field(t){k.setTransform(Q/U,0,0,Q/U,0,0);ink(GD);k.fillRect(0,0,W,H);for(let i=0;i<4;i++)buta(i,t);LV.forEach(q=>chinar(...q));[540,960,1380].forEach((x,i)=>{const p=curve([[x,690],[x-14,620],[x+14,545],[x,470],[x,400]]);lin(p,8,DK);lin(p,5,LE);along(p,34).slice(1,-1).forEach(([X,Y,a],j)=>petal(X,Y,a+(j%2?1:-1)*1,32,13,j%3?LE:TE));bloom(x,548,40,8,i%2?SA:IV,i%2?CR:IN,i%2?IV:SA,t*.9);bloom(x,410,20,6,RO,IV,SA,-t)});for(const x of[142,1778]){const p=curve([[x,850],[x+8,700],[x-8,540],[x+8,380],[x,230]]);lin(p,7,DK);lin(p,4.4,LE);along(p,34).forEach(([X,Y,a],j)=>petal(X,Y,a+(j%2?1:-1)*1,24,11,j%3?LE:TE));[300,540,780].forEach((y,i)=>bloom(x,y,23,6,[RO,SA,CR][i],IV,IN,t*(i%2?1:-1)))}}
function hashia(t){const rc=(d,w,q)=>{ink(q);k.fillRect(d,d,W-2*d,w);k.fillRect(d,H-d-w,W-2*d,w);k.fillRect(d,d,w,H-2*d);k.fillRect(W-d-w,d,w,H-2*d)};rc(0,96,GD);rc(12,72,DK);rc(15,66,IV);rc(0,6,SA);rc(6,6,IN);rc(15,4,DK);rc(77,4,DK);rc(84,6,SA);rc(90,6,TE);
 const side=(n,x0,y0,dx,dy)=>{const L=Math.hypot(dx,dy),a=Math.atan2(dy,dx),N=(s,o)=>[x0+Math.cos(a)*s-Math.sin(a)*o,y0+Math.sin(a)*s+Math.cos(a)*o],p=[];for(let s=0;s<=L;s+=4)p.push(N(s,Math.sin(s/L*n*Math.PI)*13));lin(p,3.6,LE);for(let i=0;i<n;i++){const s=(i+.5)/n*L,o=i%2?-1:1,b=N(s,-o*7);petal(...N(s-24,o*4),a+o*.7,24,10,TE);petal(...N(s+20,o*4),a+Math.PI-o*.7,22,10,LE);for(let q=0;q<5;q++)petal(b[0],b[1],q/5*TAU+t*(i%2?1:-1)+a,15,11,[CR,IN,RO][i%3]);dsc(b[0],b[1],4.6,SA)}};
 side(30,96,48,W-192,0);side(30,W-96,H-48,-(W-192),0);side(14,W-48,96,0,H-192);side(14,48,H-96,0,-(H-192));for(const x of[48,W-48])for(const y of[48,H-48]){ink(DK);k.fillRect(x-33,y-33,66,66);bloom(x,y,28,8,SA,CR,IV,t)}}
// little sprigs fill the ground
const bits=[];{field(0);hashia(0);const d=k.getImageData(0,0,GW*Q,GH*Q).data,g0=parseInt(GD.slice(1),16),g1=parseInt(IV.slice(1),16),px=(x,y)=>{const o=((y*Q/U|0)*GW*Q+(x*Q/U|0))*4;return d[o]<<16|d[o+1]<<8|d[o+2]};let want=g0;const free=(x,y)=>px(x,y)==want;for(const r of[21,14,8,4.5])for(let i=0;i<9000;i++){const x=rr(104,W-104),y=rr(104,H-104);if(bits.some(b=>Math.hypot(b.x-x,b.y-y)<b.r+r+(r<8?5:3)))continue;want=px(x,y)==g1?g1:g0;const iv=want==g1;if(iv&&r>17)continue;let ok=free(x,y);for(let j=0;j<14&&ok;j++)ok=free(x+Math.cos(j/14*TAU)*(r+4),y+Math.sin(j/14*TAU)*(r+4))&&free(x+Math.cos(j/14*TAU)*r*.5,y+Math.sin(j/14*TAU)*r*.5);if(ok)bits.push({x,y,r,iv,q:(iv?[IN,RO,CR,TE,SA]:[SA,RO,IV,TE,CR])[R()*5|0],a:rr(0,TAU)})}}
function fillers(t){for(const b of bits){if(b.r>18){for(let i=0;i<6;i++)petal(b.x,b.y,b.a+t*.8+i/6*TAU,b.r,12,b.q);dsc(b.x,b.y,5,b.q==SA?IN:SA)}else if(b.r>10&&b.iv){for(let i=0;i<5;i++)petal(b.x,b.y,b.a-t*.8+i/5*TAU,13,10,b.q);dsc(b.x,b.y,3.4,b.q==SA?CR:SA)}else if(b.r>10){for(const s of[-1,0,1])petal(b.x-Math.cos(b.a)*11,b.y-Math.sin(b.a)*11,b.a+s*.65,24-Math.abs(s)*4,8,s?LE:b.q)}else if(b.r>5)petal(b.x-Math.cos(b.a)*9,b.y-Math.sin(b.a)*9,b.a,18,9,b.q);else dsc(b.x,b.y,3.6,b.q==CR?SA:b.q)}}
let sC=-1,sM;const ALIVE0=5.0,ALIVE1=7.0,turn=t=>{const u=seg(t,ALIVE0,ALIVE1);return u*u*(3-2*u)*TAU/5*1.0};
function art(t){const n=Math.floor(cl(t-ALIVE0,0,ALIVE1-ALIVE0)*20);if(n!=sC){const a=turn(ALIVE0+n/20);field(a);fillers(a);hashia(a);sM=sample();sC=n}return sM}
// ---------- Weaving ----------
const SL=9,NS=Math.ceil(GW/SL),R0=92,PR=[.24,.22,.2,.19,.18,.17,.16,.15,.14,.13],T0=PR.reduce((a,b)=>a+b),END=4.95;// rows are counted from the bottom
function rowAt(t){if(t<T0){let s=0;for(let i=0;i<PR.length;i++){if(t<s+PR[i])return R0+i+cl((t-s)/PR[i]/.88);s+=PR[i]}}const u=seg(t,T0,END);return R0+PR.length+(GH-R0-PR.length)*(.05*u+.95*Math.pow(u,2.1)/(1)*(1-.0*u))}
const bare=(x,y,t)=>{const r=rowAt(t),f=r|0,n=GH-1-y;if(n<f)return 0;if(n>f)return 1;const p=(r-f)*SL,s=x%SL;return f%2?(SL-1-s)>=p:s>=p};
const base=layer(GW*GB,GH*GB),cb=new Uint8Array(GW*GH).fill(99),MX=112,MY=188,MW=218,MH=150,mac=layer(MW*GM,MH*GM),cm=new Uint8Array(MW*MH).fill(99);
const BUF=new Uint8Array(GW*GH);
function compose(t){const m=art(t),w=(t-5.15)/1.35;for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const i=y*GW+x;let q=m[i];if(q==9){const e=w*1.5-(x/GW)*.5-hash(x>>1,y>>1,4)*.22;q=e<0?5:e<.42?2:7}BUF[i]=t<END+.05&&bare(x,y,t)?10:q}
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const i=y*GW+x,q=BUF[i];if(q!=cb[i]){base.drawImage(T6,(((x+y)%4)*4+(hash(x>>2,y)*4|0))*GB,q*GB,GB,GB,x*GB,y*GB,GB,GB);cb[i]=q}}
 if(t<3.4)for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const q=BUF[(y+MY)*GW+x+MX],i=y*MW+x;if(q!=cm[i]){const X=x+MX,Y=y+MY;mac.drawImage(T18,(((X+Y)%4)*4+(hash(X>>2,Y)*4|0))*GM,q*GM,GM,GM,x*GM,y*GM,GM,GM);cm[i]=q}}}
// soft pashmina down
const down=layer(1500,1500);{const g=down;g.lineCap='round';for(let i=0;i<5200;i++){const x=rr(0,1500),y=rr(0,1500),l=rr(10,46),a=rr(0,TAU),b=a+rr(-1.4,1.4);g.strokeStyle=R()<.62?`rgba(255,240,225,${rr(.05,.17)})`:`rgba(30,0,10,${rr(.04,.12)})`;g.lineWidth=rr(.5,1.3);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.6,y+Math.sin(a)*l*.6,x+Math.cos(b)*l,y+Math.sin(b)*l);g.stroke()}}
// ---------- Bobbins (tujis) ----------
const slotCol=(i,row,m)=>{const n=new Uint8Array(10),r0=row<R0+10?R0+3:row,x0=i*SL;for(let y=r0;y<r0+5;y++)for(let x=0;x<SL;x++){const Y=GH-1-Math.min(GH-1,y);if(x0+x<GW)n[m[Y*GW+x0+x]]++}let b=0;for(let q=0;q<10;q++)if(n[q]>n[b])b=q;return b==9?5:b};
function bobbins(t){if(t>END+.5)return;const m=art(t),r=rowAt(t),f=r|0,p=cl(r-f),off=t>END-.12?Math.pow((t-END+.12)/.5,2)*760:0,y0=(GH-r)*U-1,v=t<T0+.4;for(let i=0;i<NS;i++){const col=PAL[slotCol(i,f,m)],sx=(i*SL+(f%2?1-p:p)*SL)*U,lag=Math.sin(p*Math.PI)*(f%2?-1:1)*(v?1:.3),L=i%2?26:9,wb=hash(i,3)*.3-.15,an=-Math.PI/2+wb+lag*-.16,bx=sx+wb*30+lag*-4,by=y0-L-off-Math.sin(p*Math.PI)*2;
  // yarn from cloth edge to bobbin
  if(!off){const e=[bx,by+3],q=[[sx,y0+2.4],[sx+(bx-sx)*.35+Math.sin(i*2)*1.6*(L/26),y0-L*.45],[bx,by-1]],z=curve(q,0,12);c.lineCap='round';for(const[w,s,d]of[[2.6,0,1.1],[2.2,.62,0],[1.4,1,-.2],[.5,1.35,-.5]]){c.strokeStyle=s?shade(col,s):'rgba(0,0,0,.35)';c.lineWidth=w;poly(c,z.map(P=>[P[0]+d*.6,P[1]+d]));c.stroke()}}
  c.save();c.translate(bx,by);c.rotate(an);const wood=[[0,0],[5,-1.7],[13,-2.5],[42,-2.9],[50,-4.3],[56,-3.8],[58,0],[56,3.8],[50,4.3],[42,2.9],[13,2.5],[5,1.7]];c.fillStyle='rgba(0,0,0,.42)';c.save();c.translate(-3,2.6);poly(c,curve(wood,1,5),1);c.fill();c.restore();const g=c.createLinearGradient(0,-4,0,4);g.addColorStop(0,'#f3cf93');g.addColorStop(.35,'#cf9049');g.addColorStop(1,'#6b3813');c.fillStyle=g;poly(c,curve(wood,1,5),1);c.fill();c.strokeStyle='rgba(90,45,10,.45)';c.lineWidth=.35;for(let j=0;j<3;j++){poly(c,[[8,-1+j],[54,-1.6+j*1.6]]);c.stroke()}
  for(let j=0;j<15;j++){const X=13+j*1.75,h=4.3+Math.sin(j/14*Math.PI)*1.1,q=c.createLinearGradient(0,-h,0,h);q.addColorStop(0,shade(col,.75));q.addColorStop(.35,shade(col,1.2));q.addColorStop(1,shade(col,.45));c.strokeStyle=q;c.lineWidth=1.65;c.beginPath();c.moveTo(X-.5,-h);c.lineTo(X+.6,h);c.stroke()}c.restore()}}
// ---------- Air: dusk, soft snow ----------
const bg=layer();{const g=bg.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a2a3a');g.addColorStop(.55,'#125064');g.addColorStop(1,'#0a2431');bg.fillStyle=g;bg.fillRect(0,0,W,H);const r=bg.createRadialGradient(960,480,40,960,540,980);r.addColorStop(0,'rgba(120,214,214,.32)');r.addColorStop(1,'rgba(4,14,24,.45)');bg.fillStyle=r;bg.fillRect(0,0,W,H);grain(bg,9,1)}
function snow(t,near){for(let i=0;i<70;i++){const n=i%5==0;if(n!=near)continue;const s=near?rr2(i,5,9):rr2(i,1.4,3.4),y=((hash(i,2)*1240+t*(near?95:46)*(.7+hash(i,6)*.6))%1240)-80,x=hash(i,1)*W+Math.sin(t*.8+i)*38;c.fillStyle=`rgba(235,248,255,${near?.20:.5})`;c.beginPath();c.arc(x,y,s,0,TAU);c.fill()}}const rr2=(i,a,b)=>a+(b-a)*hash(i,9);
// ---------- Shawl as cloth, and the ring ----------
const pleat=layer(8,1024);{for(let y=0;y<1024;y++){const u=y/1024,s=Math.sin(u*TAU*5.5+1.1*Math.sin(u*9))+.45*Math.sin(u*TAU*11+2);pleat.fillStyle=s>0?`rgba(255,236,214,${Math.min(.34,s*.24)})`:`rgba(24,0,10,${Math.min(.78,-s*.66)})`;pleat.fillRect(0,y,8,1)}}
const ringX=t=>mix(2330,960,io((t-6.75)/1.75));
function shawl(t){const Z=mix(1,.66,io((t-6.05)/1.0)),A=io((t-6.05)/1.0),rx=ringX(t),flow=io((t-8.3)/1.7)*70,cx=960+flow,hw=960*Z,x0=cx-hw,x1=cx+hw,sp=360;
 const K=x=>{const d=Math.abs(x-rx)/sp,b=1-Math.exp(-Math.pow(d,1.55));return mix(1,mix(.135,1+.07*Math.exp(-Math.pow(d-1.75,2)*3)*io((2100-rx)/500),b),io((t-6.1)/1.1))},pr=x=>{const k=K(x),h=1080*Z*k,d=(x-rx)/900,y=540-8*A+io((2000-rx)/700)*(86*Math.min(1,d*d*1.15)-34)+A*(9*Math.sin(x/170-t*2.6)+4*Math.sin(x/74-t*3.7))*cl(k*1.2-.2);return[y-h/2,h,k]};
 c.save();c.filter='blur(26px)';c.fillStyle=`rgba(0,8,14,${.55*A})`;c.beginPath();for(let x=x0;x<=x1;x+=20){const p=pr(x);c.lineTo(x+16,p[0]+36)}for(let x=x1;x>=x0;x-=20){const p=pr(x);c.lineTo(x+16,p[0]+p[1]+36)}c.fill();c.restore();
 ring(rx,pr(rx),0,t);
 // fringe
 c.lineCap='round';for(const s of[0,1]){const X=s?x1:x0,p=pr(X),o=s?1:-1;for(let i=0;i<150;i++){const v=(i+.5)/150,y=p[0]+v*p[1],l=(38+hash(i,s)*13)*Z*1.1,w=Math.sin(t*4.2-i*.09+s*2)*6*A;c.strokeStyle=['#7e0e26','#a31a36','#f0c98a','#5e0a1c'][i%4];c.lineWidth=2.5*Z;c.beginPath();c.moveTo(X-o*2,y);c.quadraticCurveTo(X+o*l*.5,y+w*.3,X+o*l,y+w+5*A);c.stroke()}}
 const st=2;for(let X=Math.max(0,Math.floor(x0));X<Math.min(W,x1);X+=st){const p=pr(X),u=(X-x0)/(x1-x0)*GW*GB,w=Math.min(st/(x1-x0)*GW*GB*1.6,GW*GB-u);if(w<=0)break;c.drawImage(base.canvas,u,0,w,GH*GB,X,p[0],st,p[1]);
  const q=cl((1-p[2])*1.25);if(q>.01){c.globalAlpha=Math.min(1,q*1.15);c.drawImage(pleat.canvas,2,0,2,1024,X,p[0],st,p[1])}c.globalAlpha=1;const s=Math.cos(X/170-t*2.6)*.6+Math.cos(X/74-t*3.7)*.45;const a=A*cl(p[2]*1.2-.2)*.24*s;c.fillStyle=a>0?`rgba(20,0,16,${a})`:`rgba(255,240,220,${-a*.55})`;c.fillRect(X,p[0],st,p[1])}
 // roundness where the cloth is gathered
 for(let X=Math.max(0,x0|0);X<Math.min(W,x1);X+=st){const p=pr(X),q=cl((.8-p[2])*1.5);if(q<=0)continue;const g=c.createLinearGradient(0,p[0],0,p[0]+p[1]);g.addColorStop(0,`rgba(20,0,10,${.5*q})`);g.addColorStop(.28,`rgba(255,235,210,${.16*q})`);g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(14,0,10,${.72*q})`);c.fillStyle=g;c.fillRect(X,p[0],st,p[1])}
 ring(rx,pr(rx),1,t)}
function ring(x,p,front,t){if(x>W+200)return;const y=p[0]+p[1]/2,ry=p[1]/2+15,rx=27;c.save();c.translate(x,y);c.rotate(.06);const a0=front?Math.PI/2:-Math.PI/2,arc=(w,col,dx=0)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(dx,0,rx,ry,0,a0,a0+Math.PI);c.stroke()};c.lineCap='butt';if(front){c.save();c.filter='blur(7px)';arc(20,'rgba(20,0,8,.55)',9);c.restore()}
 const g=c.createLinearGradient(0,-ry,0,ry);[[0,'#fff3c0'],[.12,'#e9b03c'],[.3,'#8a5210'],[.42,'#ffdf83'],[.5,'#fffbe6'],[.6,'#e3a02c'],[.8,'#7a430a'],[.93,'#f2c050'],[1,'#a8690f']].forEach(q=>g.addColorStop(...q));arc(19,'#4c2805');arc(16.5,g);arc(3,front?'rgba(255,250,220,.75)':'rgba(255,240,190,.3)',front?-4:4);if(front)for(let i=1;i<18;i++){const a=a0+i/18*Math.PI;c.fillStyle='rgba(90,44,4,.75)';c.beginPath();c.arc(Math.cos(a)*(rx+2.5),Math.sin(a)*ry,1.9,0,TAU);c.fill()}
 // one garnet on top
 if(front){c.translate(-2,-ry-7);const q=c.createRadialGradient(-4,-5,1,0,0,15);q.addColorStop(0,'#ffd2dc');q.addColorStop(.3,'#ee2350');q.addColorStop(1,'#5a0018');c.fillStyle='#8a5210';c.beginPath();c.ellipse(0,3,17,12,0,0,TAU);c.fill();c.fillStyle='#ffdf83';c.beginPath();c.ellipse(0,2,15.5,11,0,0,TAU);c.fill();c.fillStyle=q;c.beginPath();c.ellipse(0,-1,12,10.5,0,0,TAU);c.fill();const s=Math.pow(Math.max(0,Math.sin(t*2.4+.4)),14);if(s>.02){c.globalCompositeOperation='lighter';c.fillStyle=`rgba(255,245,230,${s})`;for(const a of[0,Math.PI/2]){const L=46*s;poly(c,[[Math.cos(a)*L-4,Math.sin(a)*L-5],[-4-Math.sin(a)*2.6,-5+Math.cos(a)*2.6],[-4-Math.cos(a)*L,-5-Math.sin(a)*L],[-4+Math.sin(a)*2.6,-5-Math.cos(a)*2.6]],1);c.fill()}}}c.restore()}
// ---------- Camera ----------
const Z0=5.5;function cam(t){const k0=io((t-1.35)/2.75),z=Math.pow(Z0*(1+.05*(1-t/2)),1-k0),r=(1/z-1)/(1/Z0-1),fx=218*U+t*5,fy=(GH-R0)*U-24-t*9;return k0<1?{z,x:960+(fx-960)*cl(r,0,1.05),y:540+(fy-540)*cl(r,0,1.05)}:{z:1,x:960,y:540}}
function draw(t){if(t>=6.05){c.drawImage(bg.canvas,0,0);snow(t,false);shawl(t);snow(t,true);return}
 const v=cam(t),z=v.z;c.setTransform(z,0,0,z,960-v.x*z,540-v.y*z);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(base.canvas,0,0,W,H);
 if(t<3.4){const a=cl((z-3.55)/.6);if(a>0){c.globalAlpha=a;c.drawImage(mac.canvas,MX*U,MY*U,MW*U,MH*U);c.globalAlpha=1}}
 const y0=(GH-rowAt(t))*U;if(t<END+.3){const g=c.createLinearGradient(0,y0-14,0,y0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.5)');c.fillStyle=g;c.fillRect(0,y0-14,W,14)}
 const f=cl((z-1.6)/2);if(f>0){c.globalAlpha=f;for(let y=0;y<H;y+=300)for(let x=0;x<W;x+=300)if(Math.abs(x+150-v.x)<960/z+150&&Math.abs(y+150-v.y)<540/z+150&&y+300>y0)c.drawImage(down.canvas,0,Math.max(0,(y0-y)*5),1500,1500-Math.max(0,(y0-y)*5),x,Math.max(y,y0),300,300-Math.max(0,y0-y));c.globalAlpha=1}
 bobbins(t);c.setTransform(1,0,0,1,0,0)}
const vig=layer();{const g=vig.createRadialGradient(900,480,380,960,540,1200);g.addColorStop(0,'rgba(10,0,8,0)');g.addColorStop(1,'rgba(10,0,8,.3)');vig.fillStyle=g;vig.fillRect(0,0,W,H)}
const acc=layer();
function frame(i){const t=i/FPS;compose(t);const n=t<4.2?6:t<5.4?3:1;if(n==1)draw(t);else{for(let q=0;q<n;q++){draw(Math.max(0,t+(q/n-.5)*.5/FPS));acc.globalAlpha=1/(q+1);acc.drawImage(c.canvas,0,0)}c.drawImage(acc.canvas,0,0)}c.drawImage(vig.canvas,0,0)}
(async()=>{const p=new URLSearchParams(location.search);if(!p.has('list')){const s=performance.now(),l=()=>{frame(Math.floor((performance.now()-s)/1000*FPS)%(FPS*DUR));requestAnimationFrame(l)};return l()}
 try{for(const i of p.get('list').split(',').map(Number)){frame(i);const b=await new Promise(r=>c.canvas.toBlob(r,'image/jpeg',.96));await fetch('/f/'+i,{method:'POST',body:b})}}catch(e){await fetch('/err',{method:'POST',body:String(e.stack)})}await fetch('/done',{method:'POST'})})();
