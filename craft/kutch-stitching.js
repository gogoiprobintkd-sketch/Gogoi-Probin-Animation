// KUTCH motion test: 10 s, 60 fps. Every stitch is kept as data with a birth time and a body part,
// so the picture can be sewn stitch by stitch and then move while staying embroidery.
const c=document.getElementById('c').getContext('2d');
const FPS=60,DUR=10,Z0=5.2;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),io=t=>{t=cl(t);return t*t*t*(t*(6*t-15)+10)},mix=(a,b,t)=>a+(b-a)*t,back=t=>{t=cl(t)-1;return 1+2.4*t*t*t+1.4*t*t};
const C={m:'#e6186d',o:'#ff7a1a',y:'#ffc928',g:'#19a65a',t:'#16b9b4',w:'#fff4e0',r:'#d8202f',b:'#2b6fe0',v:'#8c2fb5'},cs=[C.m,C.y,C.t,C.o,C.g];
const memo={},shade=(h,f)=>{const k=h+f.toFixed(2);if(memo[k])return memo[k];const n=parseInt(h.slice(1),16);return memo[k]='rgb('+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,f>1?v+(255-v)*(f-1):v*f))|0).join()+')'};
// ---------- Stitch recorder ----------
const I=[];let part='bg',ctr=null;
function S(x,y,t,l,w,col,chase){const X=Math.cos(t)*l/2,Y=Math.sin(t)*l/2;I.push({k:0,a:x-X,b:y-Y,c:x+X,d:y+Y,w,col,f:rr(.88,1.06),p:part,o:ctr,q:chase,t:0,g:.13})}
function chain(p,col,sz=9,close=1){along(p,sz*1.05,close).forEach(([x,y,t])=>{for(const e of[-1,1])S(x-Math.sin(t)*e*sz*.24,y+Math.cos(t)*e*sz*.24,t+e*.36,sz*1.25,sz*.36,col)})}
function satin(p,ang,cols,len=17,gap=5.2){const P=new Path2D();p.forEach((q,i)=>i?P.lineTo(...q):P.moveTo(...q));P.closePath();const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);I.push({k:1,poly:p,col:shade(cols[0],.42),p:part,o:ctr,t:0,g:.7});
 const D=Math.hypot(x1-x0,y1-y0)/2+20,mx=(x0+x1)/2,my=(y0+y1)/2;let row=0;for(let v=-D;v<D;v+=gap,row++)for(let u=-D+(row%2)*len/2;u<D;u+=len*.97){const bend=Math.sin(u/90)*7,x=mx+Math.cos(ang)*u-Math.sin(ang)*(v+bend),y=my+Math.sin(ang)*u+Math.cos(ang)*(v+bend);if(c.isPointInPath(P,x,y))S(x+rr(-.6,.6),y+rr(-.6,.6),ang+Math.cos(u/90)*.08+rr(-.04,.04),len,gap*.92,cols[Math.floor(row/6)%cols.length])}}
function mirror(x,y,r,col,col2){I.push({k:2,a:x,b:y,r,n:rr(-.1,.1),h:R(),p:part,o:ctr,t:0,g:.3});const n=Math.round(TAU*r/5);for(let i=0;i<n;i++){const t=i/n*TAU;S(x+Math.cos(t)*(r+2),y+Math.sin(t)*(r+2),t,11,4.4,col)}if(col2)chain(Array.from({length:40},(_,i)=>[x+Math.cos(i/40*TAU)*(r+12),y+Math.sin(i/40*TAU)*(r+12)]),col2,7)}
function flower(x,y,r,n,cols,mr=.3){for(let i=0;i<n;i++){const t=i/n*TAU,wd=r*2.3/n;for(let k=-5;k<=5;k++){const u=k/5,l=(r*(1-mr))*(1-.42*u*u);S(x+Math.cos(t)*(r*mr+l/2+6)-Math.sin(t)*u*wd*.62,y+Math.sin(t)*(r*mr+l/2+6)+Math.cos(t)*u*wd*.62,t+u*.13,l,4.4,cols[Math.abs(k)<2?1:0])}}mirror(x,y,r*mr*.82,cols[2]||C.y)}
const tri=(x,y,t,s,i)=>{for(let k=-6;k<=6;k++){const u=k/6*s*.5,h=s*(1-Math.abs(k)/6.6),v=-h/2+s/2;S(x+u*Math.cos(t)-v*Math.sin(t),y+u*Math.sin(t)+v*Math.cos(t),t+Math.PI/2,h,4.4,cs[i%5],1+i%5)}};
// sew a group between two times: 'seq' in drawing order, or by any distance function
function sew(p,t0,t1,by,fn,o=null){part=p;ctr=o;const s=I.length;fn();const n=I.length-s;let lo=1e9,hi=-1e9;const v=[];for(let i=0;i<n;i++){const q=I[s+i],x=q.k==1?0:q.a,y=q.k==1?0:q.b;v[i]=by=='seq'?i:q.k==1?null:by(x,y);if(v[i]!=null){lo=Math.min(lo,v[i]);hi=Math.max(hi,v[i])}}
 for(let i=0;i<n;i++){const q=I[s+i];q.t=v[i]==null?t0:t0+(t1-t0)*(hi>lo?(v[i]-lo)/(hi-lo):0)+(by=='seq'?0:R()*.06);if(q.k==1){q.t=t0+(t1-t0)*.55;q.g=Math.max(.2,(t1-t0)*.45)}}}
const dist=(X,Y)=>(x,y)=>Math.hypot(x-X,y-Y);
// ---------- The picture ----------
const rect=m=>[[m,m],[W-m,m],[W-m,H-m],[m,H-m]],fromBottom=(x,y)=>(H-y)+Math.abs(x-960)*.62,B0=4.25,B1=5.75;
const star=(x,y,col,r=12,l=20,w=6)=>{for(let q=0;q<8;q++)S(x+Math.cos(q/8*TAU)*r,y+Math.sin(q/8*TAU)*r,q/8*TAU,l,w,col)};
sew('bg',B0,B1,fromBottom,()=>{for(let i=0;i<44;i++){const x=62+i*(W-124)/43;tri(x,38,0,34,i);tri(x,H-38,Math.PI,34,i)}for(let i=1;i<24;i++){const y=62+i*(H-124)/24;tri(38,y,-Math.PI/2,34,i);tri(W-38,y,Math.PI/2,34,i)}
 chain(rect(16),C.o,10);chain(rect(66),C.y,10);chain(rect(78),C.m,10);chain(rect(142),C.t,9);
 for(let i=0;i<22;i++){const x=112+i*(W-224)/21;[108,H-108].forEach(y=>i%2?mirror(x,y,13,C.y,C.m):star(x,y,i%4?C.t:C.o))}
 for(let i=1;i<11;i++){const y=108+i*(H-216)/11;[112,W-112].forEach(x=>i%2?star(x,y,i%4==1?C.g:C.m):mirror(x,y,13,C.y,C.m))}});
const ex=915,ey=618,E=p=>p.map(([x,y])=>[ex+x*1.08,ey+y*1.02]),e1=(x,y)=>E([[x,y]])[0];
[[[190,-10],[320,-10],[330,276],[218,276]],[[-150,60],[-30,80],[-44,276],[-150,276]]].forEach((p,i)=>sew('far',3.3,4.2,(x,y)=>y,()=>{satin(E(p),Math.PI/2,['#0b7f86'],17,5.4);chain(E(p),C.y,8)}));
const body=curve(E([[-330,-150],[-230,-215],[-90,-236],[70,-215],[170,-262],[270,-262],[350,-190],[388,-70],[398,60],[420,140],[466,168],[508,140],[512,92],[548,96],[560,160],[520,232],[440,250],[362,200],[326,90],[302,24],[256,40],[250,140],[262,290],[138,290],[134,150],[50,118],[-90,118],[-156,146],[-150,290],[-282,290],[-288,130],[-346,60],[-372,-50]]),1);
sew('body',2.6,4.0,dist(...e1(230,-262)),()=>satin(body,.06,[C.t,C.t,'#27cfc4'],18,5.3));
// Outline: the needle's own path. Eight slow stitches, then a run round the whole animal.
const LK=along(body,11*1.05,1),i0=LK.findIndex(q=>q[0]>e1(96,0)[0]),U=p=>{let a=0,b=1;for(let i=0;i<30;i++){const m=(a+b)/2;.12*m+.88*Math.pow(m,1.9)<p?a=m:b=m}return a},PER=[.40,.36,.31,.27,.22,.17,.13,.10],T=[],RUN=3.42;{let t=0;for(let i=0;i<LK.length;i++){if(i<i0)T.push(-9);else if(i<i0+PER.length){T.push(t);t+=PER[i-i0]}else{const u=(i-i0-PER.length)/(LK.length-i0-PER.length),t0=t;T.push(t0+(RUN-t0)*U(u))}}}
const TF=PER.reduce((a,b)=>a+b);
part='body';ctr=null;{const s=I.length;chain(body,C.y,11);for(let i=s;i<I.length;i++){const j=(i-s)>>1;I[i].t=j<i0?-9:T[j]+(PER[j-i0]||0)*.5;I[i].g=j<i0+PER.length?.1:.05}}
sew('body',3.7,4.4,'seq',()=>chain(curve(E([[-330,-128],[-228,-192],[-90,-212],[70,-192],[172,-236],[262,-236],[330,-176],[362,-66],[374,60],[398,150]])),C.m,9,0));
sew('body',4.2,4.6,(x,y)=>x,()=>satin(curve(E([[300,10],[340,60],[410,66],[452,22],[446,12],[400,34],[356,20],[326,-14]]),1),.2,[C.w],15,4.8));
const ec=e1(186,-100);sew('ear',3.6,4.3,(x,y)=>y,()=>{const ear=curve(E([[150,-200],[230,-196],[262,-120],[244,-30],[196,28],[140,-20],[112,-110]]),1);satin(ear,1.2,[C.o,C.o,C.y],16,5.2);chain(ear,C.m,10)});sew('ear',4.3,4.75,'seq',()=>flower(...ec,56,8,[C.m,C.w,C.y]));
sew('body',4.5,4.7,'seq',()=>mirror(...e1(304,-128),15,C.w,C.r));sew('body',4.6,4.9,'seq',()=>[[262,-206],[300,-190],[330,-160]].forEach(q=>mirror(...e1(...q),8,C.y)));
const clo=E([[-222,-214],[-90,-236],[72,-216],[88,48],[-240,48]]);sew('body',3.45,4.2,(x,y)=>y,()=>satin(clo,0,[C.r],17,5.2));sew('body',3.8,4.4,'seq',()=>chain(clo,C.y,11));sew('body',4.0,4.5,'seq',()=>chain(E([[-200,-188],[-90,-208],[52,-190],[64,22],[-216,22]]),C.g,9));
for(let j=0;j<3;j++)for(let i=0;i<4;i++){const p=e1(-172+i*66,-140+j*62-(j?0:(i==1||i==2?12:0))),t=4.35+(i+j)*.1;sew('body',t,t+.3,'seq',()=>mirror(...p,16,j%2?C.y:C.w,(i+j)%2?C.o:C.g))}
sew('tas',4.4,4.9,(x,y)=>x,()=>{for(let i=0;i<14;i++){const p=e1(-232+i*24.4,54);S(p[0],p[1]+20,Math.PI/2,34,7,cs[i%5]);S(p[0]-4,p[1]+38,Math.PI/2+.2,15,4,cs[i%5]);S(p[0]+4,p[1]+38,Math.PI/2-.2,15,4,cs[i%5])}});
{const up=(x,y)=>-y;sew('can',4.1,4.6,up,()=>{satin(E([[-196,-236],[-196,-330],[46,-330],[46,-236]]),0,['#3a1c63'],17,5.4);[0,1,2,3].forEach(i=>{const x=e1(-196+i*80.6,0)[0];chain([[x,e1(0,-232)[1]],[x,e1(0,-332)[1]]],C.y,10,0)})});
 [-156,-75,6].forEach((x,i)=>sew('can',4.6+i*.1,4.95+i*.1,'seq',()=>flower(...e1(x,-284),34,8,[[C.o,C.g,C.m][i],C.y,C.w])));
 const top=curve(E([[-232,-330],[-190,-372],[-120,-398],[-75,-438],[-30,-398],[40,-372],[82,-330]]),0);sew('can',4.5,5.0,up,()=>{satin(top,Math.PI/2,[C.m],17,5.2);chain(top,C.y,11)});sew('can',4.95,5.2,'seq',()=>{mirror(...e1(-75,-368),17,C.w,C.t);const t=e1(-75,-446);mirror(t[0],t[1]-6,10,C.y)});sew('bun',4.9,5.3,(x,y)=>x,()=>{for(let i=0;i<13;i++)tri(...e1(-226+i*25.2,-326),Math.PI,22,i)})}
sew('body',4.4,4.9,(x,y)=>x,()=>[[-216,250],[200,250]].forEach(q=>{for(let j=0;j<3;j++)chain(E([[q[0]-62,q[1]-j*13],[q[0]+58,q[1]-j*13]]),[C.y,C.m,C.w][j],9,0)}));
sew('tail',4.1,4.7,'seq',()=>{const t=curve(E([[-368,-70],[-410,0],[-402,90],[-420,130]]));chain(t,C.o,12,0);const e=t[t.length-1];for(let i=-3;i<=3;i++)S(e[0]+i*3,e[1]+17,Math.PI/2-i*.12,36,4.6,C.m)});
const vine=f=>{const p=curve([[250,925],[210,800],[300,690],[240,560],[300,430],[250,310]].map(([x,y])=>[f>0?x:W-x,y]));chain(p,C.g,10,0);along(p,44).slice(1,-1).forEach(([x,y,t],i)=>{const a=t+(i%2?1:-1)*1.05;for(let k=-3;k<=3;k++)S(x+Math.cos(a)*20-Math.sin(a)*k*3.4,y+Math.sin(a)*20+Math.cos(a)*k*3.4,a+k*.1,30-Math.abs(k)*5,4.4,k%2?C.g:'#7ed348')})};
sew('vine',3.7,5.1,(x,y)=>-y,()=>{vine(1);vine(-1)});
const FL=(x,y,r,n,cols,t)=>sew('flw',t,t+.5,'seq',()=>flower(x,y,r,n,cols),[x,y]);
for(const s of[0,1]){const X=x=>s?W-x:x;FL(X(262),268,72,10,[C.m,C.y,C.w],4.9);FL(X(352),600,50,8,[C.o,C.w,C.m],4.5);FL(X(196),680,44,8,[C.y,C.m,C.t],4.4);FL(X(385),382,40,8,[C.b,C.w,C.o],4.75)}
FL(560,268,58,10,[C.o,C.y,C.m],5.0);FL(1250,268,58,10,[C.b,C.w,C.y],5.1);FL(1440,250,38,8,[C.m,C.y,C.w],5.2);FL(430,232,34,8,[C.t,C.w,C.m],5.15);
// Little stars thrown by the trunk
const THROW=8.0;[[1392,372],[1452,436],[1398,486],[1470,524],[1428,580],[1375,300],[1478,336]].forEach(([x,y],i)=>{part='thr';ctr=[x,y,THROW+i*.07];const s=I.length;star(x,y,[C.y,C.m,C.o,C.w,C.y,C.g,C.o][i],7,11,4.2);for(let j=s;j<I.length;j++){I[j].t=ctr[2];I[j].g=.01}});
// ---------- Movement ----------
const PIV=e1(370,60);
function pose(t){const A=io((t-6.3)/.9),ph=(t-6.3)*TAU/1.7;return{A,ph,t,bob:-A*Math.abs(Math.sin(ph))*7,rock:A*Math.sin(ph*2)*.004,lift:A*(.07*Math.sin(t*2.6)+.42*io((t-7.45)/.6)*(1-io((t-8.9)/.8))),ear:A*(.5+.5*Math.sin(t*5.2)),tail:A*Math.sin(t*3.6)*.3,tas:A*Math.sin(ph*2-.8)*.26,can:A*Math.sin(ph*2-.5)*.012}}
const rot=(x,y,X,Y,a)=>{const k=Math.cos(a),s=Math.sin(a);return[X+(x-X)*k-(y-Y)*s,Y+(x-X)*s+(y-Y)*k]};
const sway=(x,y,q)=>q.A*Math.sin(q.t*1.9+(x>960?.9:0))*13*Math.pow(cl((925-y)/660),1.5);
function D(p,x,y,q,o){if(!q.A||p=='bg')return[x,y];if(p=='vine')return[x+sway(x,y,q),y];
 if(p=='flw'){const s=sway(o[0],o[1],q);[x,y]=rot(x,y,o[0],o[1],q.A*.3*Math.sin(q.t*1.5+o[0]*.013));return[x+s,y]}
 if(p=='thr'){const u=cl((q.t-o[2])/.75),e=1-Math.pow(1-u,3),tp=trunkTip(q),X=mix(tp[0],o[0],e),Y=mix(tp[1],o[1],e)-Math.sin(u*Math.PI)*70,k=mix(.3,1,e);const r=rot(x,y,o[0],o[1],(1-e)*5);return[X+(r[0]-o[0])*k,Y+(r[1]-o[1])*k]}
 let u=(x-ex)/1.08,v=(y-ey)/1.02;
 if(p=='body'&&v>95&&u<285||p=='far'){const w=io((v-60)/300)*1.35,front=u>60,a=q.ph+(front?0:Math.PI)+(p=='far'?Math.PI:0);x+=q.A*Math.sin(a)*40*w;y-=q.A*Math.max(0,Math.cos(a))*24*w}
 else if(p=='body'){if(u>300&&v>40){const s=io(((u-330)+(v-40)*.6)/330+.12);[x,y]=rot(x,y,PIV[0],PIV[1],-q.lift*s)}}
 else if(p=='ear'){const h=e1(238,0)[0];x=h+(x-h)*(1-.24*q.ear);y+=(x-h)*.05*q.ear}
 else if(p=='tail'){const b=e1(-368,-70),k=cl((y-b[1])/200);[x,y]=rot(x,y,b[0],b[1],q.tail*(.45+.55*k))}
 else if(p=='tas'){const b=e1(0,54)[1];x+=(y-b)*q.tas+Math.sin(x*.03+q.t*6)*q.A*1.2}
 if(p=='can'||p=='bun'){if(p=='bun'){const b=e1(0,-338)[1];x+=(y-b)*(q.tas*.9)}const b=e1(-75,-236);[x,y]=rot(x,y,b[0],b[1],q.can)}
 [x,y]=rot(x,y,ex,ey,q.rock);return[x,y+(p=='far'?q.bob*.4:v>95&&p=='body'&&u<285?q.bob*(1-io((v-95)/180)):q.bob)]}
function trunkTip(q){const p=e1(528,92);return D('body',p[0],p[1],q)}
// ---------- Ground cloth at two sizes ----------
const cells=96,mk=s=>{const n=cells*4*s,k=layer(n,n);k.fillStyle='#17142f';k.fillRect(0,0,n,n);const rw=Array.from({length:cells},R),cw=Array.from({length:cells},R);for(let y=0;y<cells;y++)for(let x=0;x<cells;x++){const X=x*4*s,Y=y*4*s,g=4*s,up=(x+y)%2,v=R();if(s<3){k.fillStyle=up?`rgba(130,120,200,${.05+v*.09})`:`rgba(0,0,10,${.12+v*.18})`;k.fillRect(X,Y,up?g:g*.75,up?g/2:g)}
 else{for(let i=0;i<g;i++){const u=(i+.5)/g*2-1,l=.55+.6*Math.sqrt(1-u*u*.95)-.12*u;const a=up?1.02:.9;k.fillStyle=`rgb(${[40,36,74].map(q=>q*l*a*(.86+(up?rw[y]:cw[x])*.2+v*.05)|0)})`;up?k.fillRect(X,Y+i,g,1):k.fillRect(X+i,Y,1,g)}k.strokeStyle='rgba(180,170,245,.16)';k.lineWidth=1;for(let i=0;i<4;i++){k.beginPath();const o=i*g/4+v*3;up?(k.moveTo(X+o,Y+g*.85),k.lineTo(X+o+4,Y+g*.15)):(k.moveTo(X+g*.15,Y+o+3),k.lineTo(X+g*.85,Y+o));k.stroke()}k.fillStyle='rgba(0,0,10,.3)';up?(k.fillRect(X,Y,1.5,g),k.fillRect(X+g-1.5,Y,1.5,g)):(k.fillRect(X,Y,g,1.5),k.fillRect(X,Y+g-1.5,g,1.5))}}return k.canvas},lo=mk(2),hi=mk(5);
function ground(v){const n=cells*4;for(const[im,a]of[[lo,1],[hi,cl((v.z-1.5)/1.6)]])if(a>0){c.globalAlpha=a;const x0=v.x-960/v.z,y0=v.y-540/v.z;for(let y=Math.floor(y0/n)*n;y<y0+H/v.z;y+=n)for(let x=Math.floor(x0/n)*n;x<x0+W/v.z;x+=n)c.drawImage(im,x,y,n+.3,n+.3)}c.globalAlpha=1}
// ---------- Draw ----------
const ln=(ax,ay,bx,by,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()};
function thread(a,b,x,y,w,col,f,z){ln(a+1.5,b+2.6,x+1.5,y+2.6,w+1,'rgba(0,0,8,.5)');if(z<2){ln(a,b,x,y,w,shade(col,f*.8));ln(a-.4,b-.7,x-.4,y-.7,w*.62,shade(col,f));ln(a-.7,b-1.2,x-.7,y-1.2,w*.2,shade(col,1.5));return}
 [[1,.52],[.86,.68],[.7,.84],[.52,.97],[.34,1.1],[.16,1.28]].forEach(([k,s],i)=>ln(a-i*.1,b-i*.17,x-i*.1,y-i*.17,w*k,shade(col,s*(s<1?f:1))));
 const l=Math.hypot(x-a,y-b),X=(x-a)/l,Y=(y-b)/l,h=w*.36;for(let i=.8;i<l;i+=1.25){const p=a+X*i,q=b+Y*i;ln(p-Y*h-X*.7,q+X*h-Y*.7,p+Y*h+X*.7,q-X*h+Y*.7,.26,'rgba(60,20,0,.30)');ln(p-Y*h*.6-X*.1,q+X*h*.6-Y*.1,p+Y*h*.8+X*1,q-X*h*.8+Y*1,.17,'rgba(255,255,235,.38)')}}
const GL=[];
function shine(x,y,q){const u=(x+y*.45)/2700,s=1-Math.abs((q.t-6.0)/.95-u)/.085;return Math.max(0,s)}
function draw(t){const v=cam(t),z=v.z,q=pose(t),x0=v.x-960/z-60,x1=v.x+960/z+60,y0=v.y-540/z-60,y1=v.y+540/z+60;GL.length=0;c.setTransform(z,0,0,z,960-v.x*z,540-v.y*z);ground(v);c.lineCap='round';c.lineJoin='round';
 for(const s of I){if(t<s.t)continue;const g=cl((t-s.t)/s.g);if(s.k==0){let A=D(s.p,s.a,s.b,q,s.o),B=D(s.p,s.c,s.d,q,s.o);if(Math.max(A[0],B[0])<x0||Math.min(A[0],B[0])>x1||Math.max(A[1],B[1])<y0||Math.min(A[1],B[1])>y1)continue;if(g<1){const e=1-(1-g)*(1-g);B=[mix(A[0],B[0],e),mix(A[1],B[1],e)]}
   const col=s.q&&t>6.6?cs[(s.q-1+Math.floor((t-6.6)*3))%5]:s.col;thread(A[0],A[1],B[0],B[1],s.w,col,s.f,z)}
  else if(s.k==1){c.globalAlpha=g*g;c.fillStyle=s.col;poly(c,s.poly.map(p=>D(s.p,p[0],p[1],q,s.o)),1);c.fill();c.globalAlpha=1}
  else{const[x,y]=D(s.p,s.a,s.b,q,s.o),r=s.r*back(g),pop=g<1?(1-g):0;if(r<=0)continue;c.save();c.translate(x,y);c.beginPath();c.arc(0,0,r,0,TAU);c.clip();const o=s.n+(q.A?.16*Math.sin(t*2.2+s.h*TAU):0)+(t-5)*.02,G=c.createLinearGradient(-r,-r,r,r),st=k=>cl(k+o,.01,.99);G.addColorStop(0,'#f7fbff');G.addColorStop(st(.32),'#9fb6cf');G.addColorStop(st(.36),'#eef6ff');G.addColorStop(st(.58),'#dbe9f7');G.addColorStop(st(.62),'#5f7796');G.addColorStop(1,'#c9d8ea');c.fillStyle=G;c.fillRect(-r,-r,2*r,2*r);c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(-r*.32,-r*.36,r*.32,r*.15,-.8,0,TAU);c.fill();c.restore();
   const tw=q.A*Math.pow(Math.max(0,Math.sin(t*2.1+s.h*TAU*3)),40)*.8,k=Math.max(shine(x,y,q),pop*.7,tw);if(k>.03&&s.r>7)GL.push([x,y,s.r,k])}}
 needle(t,z);
 c.save();c.globalCompositeOperation='lighter';for(const[x,y,r,k]of GL){const g=c.createRadialGradient(x,y,0,x,y,r*2.6);g.addColorStop(0,`rgba(255,246,220,${.75*k})`);g.addColorStop(1,'rgba(255,220,160,0)');c.fillStyle=g;c.fillRect(x-r*3,y-r*3,r*6,r*6);c.fillStyle=`rgba(255,252,240,${k})`;for(const a of[0,Math.PI/2]){const L=r*2.7*k,w=r*.13;poly(c,[[x+Math.cos(a)*L,y+Math.sin(a)*L],[x-Math.sin(a)*w,y+Math.cos(a)*w],[x-Math.cos(a)*L,y-Math.sin(a)*L],[x+Math.sin(a)*w,y-Math.cos(a)*w]],1);c.fill()}}c.restore();c.setTransform(1,0,0,1,0,0)}
// ---------- Needle ----------
const NL=64,LS=11*1.05;
function steel(x,y,a,s0,s1,h){// part s0..s1 of the needle, tip at s=NL; h = height above cloth
 if(s1<=s0)return;const wd=s=>s>NL-20?1.75*Math.pow((NL-s)/20,.7)+.12:s<3?1.1+s*.35:2.05-.3*(s/NL),n=24;const side=k=>Array.from({length:n+1},(_,i)=>{const s=mix(s0,s1,k>0?i/n:1-i/n);return[s,k*wd(s)]});const P=[...side(1),...side(-1)];
 c.save();c.translate(x+1.5+h*.35,y+2.4+h*.8);c.rotate(a);c.translate(-NL,0);c.fillStyle=`rgba(0,0,8,${.5-h*.008})`;poly(c,P,1);c.fill();c.restore();
 c.save();c.translate(x,y);c.rotate(a);c.translate(-NL,0);poly(c,P,1);const g=c.createLinearGradient(0,-2,0,2);g.addColorStop(0,'#8c97a8');g.addColorStop(.28,'#ffffff');g.addColorStop(.5,'#cfd8e4');g.addColorStop(.8,'#566072');g.addColorStop(1,'#a9b4c4');c.fillStyle=g;c.fill();if(s0<3){c.fillStyle='#1a1530';c.beginPath();c.ellipse(6,0,3.6,.72,0,0,TAU);c.fill()}c.restore()}
function strand(P){const w=3.1;for(const[d,k,col]of[[2.4,1.1,'rgba(0,0,8,.42)'],[0,1,shade(C.y,.6)],[-.2,.74,shade(C.y,.88)],[-.45,.42,shade(C.y,1.12)],[-.6,.16,shade(C.y,1.6)]]){c.strokeStyle=col;c.lineWidth=w*k;poly(c,P.map(p=>[p[0]+(d>0?1.4:0),p[1]+d]));c.stroke()}
 along(P,1.5).forEach(([x,y,a])=>{const X=Math.cos(a),Y=Math.sin(a);ln(x-Y*1.1-X*.7,y+X*1.1-Y*.7,x+Y*1.1+X*.7,y-X*1.1+Y*.7,.26,'rgba(80,35,0,.35)')})}
const bez=(a,m,b)=>Array.from({length:31},(_,i)=>{const t=i/30,u=1-t;return[0,1].map(j=>u*u*a[j]+2*u*t*m[j]+t*t*b[j])});
function needle(t,z){if(t>RUN+.45)return;
 if(t<TF){let i=i0;while(i+1<i0+PER.length&&t>=T[i+1])i++;const u=cl((t-T[i])/PER[i-i0]),[px,py,a]=LK[i],X=Math.cos(a),Y=Math.sin(a),at=(s,n=0)=>[px+X*s+Y*n,py+Y*s-X*n];
  if(u<.52){const e=io(u/.52),s=mix(-7,LS+NL+30,e),tip=at(s),eye=s-NL+6;const off=k=>NL-(s-k);// needle coordinate of path point k
   if(eye<0)strand(bez(at(-LS*.2),at(-30,30*(1-e)+4),at(eye)));else if(eye>LS)strand([at(LS),at(eye)]);
   if(s<=0)steel(...tip,a,0,NL,3*(1-e));else{steel(...tip,a,0,Math.min(NL,off(0)),1);if(s>LS)steel(...tip,a,Math.max(0,off(LS)),NL,1)}
   // the cloth lifts a little where the needle passes under it
   if(s>0&&s-NL<LS){const m=at(LS/2);const g=c.createRadialGradient(m[0]-1,m[1]-2,0,...m,10);g.addColorStop(0,'rgba(170,160,255,.28)');g.addColorStop(1,'rgba(120,110,220,0)');c.fillStyle=g;c.fillRect(m[0]-11,m[1]-11,22,22)}}
  else{const e=io((u-.52)/.48),s=mix(LS+NL+30,LS-7,e),n=Math.sin(e*Math.PI)*24,da=Math.sin(e*Math.PI)*-.3,tip=at(s,n),ang=a+da+(i+1<LK.length?(LK[i+1][2]-a)*e:0),ey2=[tip[0]-Math.cos(ang)*(NL-6),tip[1]-Math.sin(ang)*(NL-6)];strand(bez(at(LS),at(LS+(s-LS)*.2,n*.4+30*e),ey2));steel(...tip,ang,0,NL,n*.5+2)}
 }else{let i=LK.length-1;while(i>0&&T[i]>t)i--;const nx=LK[Math.min(LK.length-1,i+1)],f=i<LK.length-1?cl((t-T[i])/(T[i+1]-T[i])):1,P=[mix(LK[i][0],nx[0],f),mix(LK[i][1],nx[1],f)];let sx=0,sy=0;for(let k=-3;k<=5;k++){const w=LK[cl(i+k,0,LK.length-1)][2];sx+=Math.cos(w);sy+=Math.sin(w)}let a=Math.atan2(sy,sx);const o=t>RUN?Math.pow((t-RUN)/.45,2)*1700:0,sm=io((t-TF)/.12);if(o)a-=.35;const X=Math.cos(a),Y=Math.sin(a),lead=mix(-7+LS*0,NL*.8,sm)+o;if(!o)strand([P,[P[0]+X*(lead-NL+6),P[1]+Y*(lead-NL+6)]]);steel(P[0]+X*lead,P[1]+Y*lead,a,0,NL,4)}}
function cam(t){const a=LK[i0],b=LK[i0+PER.length],f=cl(t/TF),fx=mix(a[0],b[0],f)+26,fy=mix(a[1],b[1],f)+4,k=io((t-1.2)/2.25),z=Math.pow(Z0*(1+.05*(1-f)),1-k),r=(1/z-1)/(1/Z0-1),p=io((t-6.4)/3.6)*.01;return k<1?{z,x:960+(fx-960)*cl(r,0,1.02),y:540+(fy-540)*cl(r,0,1.02)}:{z:1+p,x:960+p*300,y:540+p*120}}
const vig=layer();{const g=vig.createRadialGradient(840,360,200,960,540,1200);g.addColorStop(0,'rgba(0,0,12,0)');g.addColorStop(1,'rgba(0,0,12,.5)');vig.fillStyle=g;vig.fillRect(0,0,W,H)}
const acc=layer();
function frame(i){const t=i/FPS,n=t<TF-.3?5:t<4.3?7:1;if(n==1)draw(t);else{for(let k=0;k<n;k++){draw(Math.max(0,t+(k/n-.5)*.55/FPS));acc.globalAlpha=1/(k+1);acc.drawImage(c.canvas,0,0)}acc.globalAlpha=1;c.drawImage(acc.canvas,0,0)}c.drawImage(vig.canvas,0,0)}
(async()=>{const p=new URLSearchParams(location.search);if(!p.has('list')){const s=performance.now(),l=()=>{frame(Math.floor((performance.now()-s)/1000*FPS)%(FPS*DUR));requestAnimationFrame(l)};return l()}
 try{for(const i of p.get('list').split(',').map(Number)){frame(i);const b=await new Promise(r=>c.canvas.toBlob(r,'image/jpeg',.96));await fetch('/f/'+i,{method:'POST',body:b})}}catch(e){await fetch('/err',{method:'POST',body:String(e.stack)})}await fetch('/done',{method:'POST'})})();
