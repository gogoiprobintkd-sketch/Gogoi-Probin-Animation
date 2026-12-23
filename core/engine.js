// One tall world per style: sky, water, deep. The same story and voice timing for all; every style supplies its own material.
const VW=1080,VH=1920,WH=3300,WL=1120,RS=2.1,FX=-30,FY=-215,FW=900,FH=420;
const vl=(w=VW,h=VH)=>layer(w,h);// DR 1 = the undone state: before the craft is made, and when she is out of water
const S=STYLE;
const seg0=(t,a,b)=>io0((t-a)/(b-a)),pick=(a,i)=>a[((i%a.length)+a.length)%a.length];
const hs=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7+(S.seed||1)*7.7)*43758.5453;return x-Math.floor(x)};
// ---- primitives every style may replace ----
S.P=Object.assign({line:'#15100f'},S.P);
S.ink=S.ink||((k,p,w,col,cl)=>{poly(k,p,cl);k.lineCap=k.lineJoin='round';k.lineWidth=w;k.strokeStyle=col;k.stroke()});
S.area=S.area||((k,p,col)=>{shp(k,p,DR?S.P.raw:col,S.P.line,S.lw||4)});
S.disc=S.disc||((k,x,y,r,col)=>S.area(k,circ(x,y,r),col));
const circ=(x,y,r,n=26)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*r,y+Math.sin(i/n*TAU)*r]);
// ---- story ----
const AIR=[[5.35,5.82,170],[7.08,7.70,285],[8.95,9.57,285],[10.83,11.35,230]],SW=[[4.5,5.35],[5.82,7.08],[7.70,8.95],[9.57,10.83]];
const REST=S.rest||[600,2030],HOME=[480,2130],HIDE=[470,2500],FIN=[600,1980],NETY=700;
function qy(t){for(const[a,b,A]of AIR)if(t>=a&&t<b)return WL-A*Math.sin(Math.PI*(t-a)/(b-a));if(t<4.5)return REST[1];if(t<5.35){const u=(t-4.5)/.85;return mix0(REST[1],WL,u*u)}for(const[a,b]of SW.slice(1))if(t>=a&&t<b)return WL+430*Math.sin(Math.PI*(t-a)/(b-a));return mix0(WL,HOME[1],1-Math.pow(1-cl0((t-11.35)/.95),2.2))}
const qx=t=>540+250*Math.sin(Math.PI*(t-5.585)/1.84);
function path(t){const a=seg0(t,4.6,5.35),b=seg0(t,11.2,12.2);return[mix0(mix0(REST[0],qx(t),a),HOME[0],b),qy(t)]}
function queen(t){
 const breathe=[6*Math.sin(t*1.1),12*Math.sin(t*2.1)];
 if(t<4.5)return{x:REST[0]+breathe[0],y:REST[1]+breathe[1]*(1-seg0(t,4,4.5)),s:.98,f:-1,r:.03*Math.sin(t*2.1+.8)*(1-seg0(t,4,4.5)),ph:t*6,wv:1,lid:t<.35?.06:t<.6?mix0(.06,1,(t-.35)/.25):blink(t,[1.35,2.9]),sm:1};
 if(t<12.3){const p=path(t),q=path(t+.012),vx=(q[0]-p[0])/.012,vy=(q[1]-p[1])/.012,d=t<5.35?1:Math.cos(Math.PI*(t-5.585)/1.84),turn=seg0(t,11.75,12.3),dir=mix0(cl0(d*5,-1,1),1,turn),amt=(1-turn)*seg0(t,4.5,4.9);let r=Math.atan2(vy,Math.max(Math.abs(vx),240))*.82*Math.sign(dir||1)*amt;if(S.flip)for(const[a,b]of AIR.slice(1,3))if(t>=a&&t<b)r+=TAU*io0((t-a)/(b-a))*Math.sign(dir);
  return{x:p[0],y:p[1],s:mix0(.98,.86,seg0(t,4.5,5.3)),f:-(Math.abs(dir)<.12?.12*Math.sign(dir||1):dir),r,ph:t*9,wv:1,b:.45*Math.sin(t*3.4)*amt,lid:1,sm:1}}
 if(t<16.75){const d=t-TOUCH,j=io0(d/.55),sq=d>0?Math.exp(-d*7)*Math.sin(d*26)*.15:0,bk=seg0(t,16.0,16.4),fl=d<0?-1:mix0(mix0(-1,1,io0((d-.05)/.28)),-1,bk),sh=d>.5?Math.sin(t*46)*3.4*(1-bk)*cl0((d-.5)*4):0,pk=Math.sin(cl0((t-15.7)/.9)*Math.PI)*0;
  return{x:mix0(HOME[0]+8*Math.sin(t*1.6),HIDE[0]-60,j)+sh,y:mix0(HOME[1]+11*Math.sin(t*2.2),HIDE[1],j)-(d>0&&d<.55?Math.sin(d/.55*Math.PI)*90:0)-120*seg0(t,15.7,16.6)-pk,s:mix0(.86,.8,j)-sq,sy:1+sq*2,f:Math.abs(fl)<.1?.1*Math.sign(fl||1):fl,r:0,ph:d>0&&d<.9?t*20:t*6,wv:d>0&&d<.7?1.5:.8,lid:d<0?blink(t,[12.9]):1,big:d>0?1.32-.2*bk:1,sm:d<0?1:-1}}
 if(t<SPL){const go=seg0(t,16.75,17.75),up=seg0(t,18.0,19.5),lim=io0((t-20.4)/1.3),f=cl0((t-23.2)/.75),a=[HIDE[0]-60,HIDE[1]-120],bx=610;
  return{x:mix0(a[0],bx,go)+(1-lim)*5*Math.sin(t*9)*go-50*f,y:mix0(a[1],1390,go)+(NETY-1390)*up+(1-lim)*7*Math.sin(t*13)*up+f*f*(WL-NETY),s:.8,f:-1,r:-.9*Math.sin(go*Math.PI)-.05*lim+f*1.0,b:-(1.0*seg0(t,17.5,19))*(1-f)-.03,ph:t<20.4?t*14:20.4*14+(1-Math.exp(-(t-20.4)*1.6))*9,wv:mix0(1.2,.1,lim),lid:mix0(1,.2,lim),sm:-1,lim}}
 const u=t-SPL,e=io0(u/1.35),g=seg0(t,24.2,25.9);
 if(S.fin=='circle'){const R=S.finR||255,th=-1.35+Math.PI*2*(1-Math.pow(1-cl0(u/6.2),1.5))*1.0+1.35-.0,c=[540,FIN[1]],s=mix0(.8,.86,e),cx=c[0]+R*Math.sin(th),cy=c[1]-R*Math.cos(th);return{x:mix0(560,cx,e),y:mix0(WL,cy,1-Math.pow(1-cl0(u/1.35),2)),s,f:-1,r:mix0(1.0,th,e),b:640/(R/s)*e,ph:t*7,wv:.8,lid:blink(t,[25.3,28.4]),sm:1}}
 return{x:mix0(560,FIN[0],e)+10*Math.sin(t*1.2)*e,y:mix0(WL,FIN[1],1-Math.pow(1-cl0(u/1.35),2))-Math.sin(g*Math.PI)*60+14*Math.sin(t*2.1)*e,s:mix0(.8,.93,g),f:-1,r:mix0(1.0,0,io0(u/1.2))-TAU*(S.spin?seg0(t,24.5,25.6):0)+.035*Math.sin(t*2.1),ph:t*7,wv:1,lid:blink(t,[25.3,28.4]),sm:1}}
const NM=S.minis||7;
function mpos(k,t){const orb=(rx,ry,cy,sp=.5)=>{const a=t*sp+k/NM*TAU;return[540+Math.cos(a)*rx,cy+Math.sin(a)*ry]},w1=seg0(t,4.7+k*.05,5.6+k*.05),w2=seg0(t,11.5+k*.04,12.5),w3=seg0(t,16.9+k*.05,18),w4=seg0(t,SPL+.1+k*.05,25.6);
 const A=orb(415,620,1990),lead=path(Math.max(4.7,t-.32-k*.17)),B=[lead[0]+((k%3)-1)*70,lead[1]+60+(k%2)*50],d=Math.max(0,t-TOUCH-k*.03),e=1-Math.exp(-d*2.2),C=[[170,1650,-260,-90],[880,1720,330,-70],[250,1880,-420,20],[900,2420,360,30],[640,1560,60,-330],[820,2560,420,60],[420,1760,-120,-380]][k%7],D=[C[0]+C[2]*e+20*Math.sin(t*1.1+k*2),C[1]+C[3]*e+10*Math.sin(t*2+k)],E=[[150,1330],[330,1420],[820,1350],[960,1440],[540,1500],[230,1560],[900,1590]][k%7],E2=[E[0]+34*Math.sin(t*.9+k),E[1]+12*Math.sin(t*2+k)],F=orb(S.fin=='circle'?430:420,S.fin=='circle'?560:540,FIN[1],.62);
 let p=A;for(const[q,w]of[[B,w1],[D,w2],[E2,w3],[F,w4]])p=[mix0(p[0],q[0],w),mix0(p[1],q[1],w)];return p}
function mini(k,t){const p=mpos(k,t),q=mpos(k,t+.03),vx=(q[0]-p[0])/.03,vy=(q[1]-p[1])/.03,f=cl0(vx/50,-1,1),F=Math.abs(f)<.18?.18*Math.sign(f||1):f;return{x:p[0],y:p[1],s:(S.miniS||.24)+.03*hs(k,3),f:-F,r:Math.atan2(vy,Math.max(Math.abs(vx),70))*.6*Math.sign(F),ph:t*(t>TOUCH&&t<TOUCH+1?20:9)+k*2,wv:1,k,lid:1,sm:1,mini:1}}
function cam(t){let y=mix0(2150,1000,seg0(t,4.55,5.6));y=mix0(y,2310,seg0(t,11.1,12.15));y=mix0(y,1050,seg0(t,16.8,17.95));y=mix0(y,2110,seg0(t,23.3,24.95));const z0=1-Math.pow(1-cl0((t-.75)/2.0),3),ez=t<.75?0:io0((t-.75)/1.9),q=queen(t),e=FG.map(q)(86,-10),z=mix0(3.05,1,ez)*mix0(1.02,1.0,ez)+.05*seg0(t,1.5,4.4)-.05*seg0(t,4.5,5.3);
 const near=.10*Math.exp(-Math.pow((t-14.15)/.5,2))+.12*seg0(t,20.6,22)*(1-seg0(t,23.1,23.6));const shake=Math.exp(-Math.max(0,t-SPL)*6)*(t>SPL?1:0);
 return{x:mix0(e[0]-20,540,ez)+shake*9*Math.sin(t*70),y:mix0(e[1]+20,y,ez)+shake*13*Math.sin(t*83)-near*900*(t>20?1:0)*.6,z:z+near}}
// ---- sprites ----
function mkFish(big,kind,dr){const rs=big?RS:.8,l=layer(FW*rs|0,FH*rs|0);l.scale(rs,rs);l.translate(-FX,-FY);DR=dr;S.fish(l,big,kind,dr);DR=0;l.rs=rs;return l}
const shadowOf=l=>{const s=layer(l.canvas.width,l.canvas.height);s.filter=`blur(${7*l.rs}px)`;s.drawImage(l.canvas,0,0);s.filter='none';s.globalCompositeOperation='source-in';s.fillStyle=S.shadow.col;s.fillRect(0,0,s.canvas.width,s.canvas.height);s.rs=l.rs;return s};
function drawFish(k,sp,p,dx=0,dy=0){const M=FG.map(p),B0=Math.abs(p.b||0),n=p.mini?16:B0>1?120:56,d=FW/n,rs=sp.rs,ov=p.mini?1.5:1.1+B0*2.4;k.imageSmoothingQuality='high';for(let i=n-1;i>=0;i--){const X=FX+i*d,A=M(X,0),B=M(X+d,0),C=M(X,100),a=(B[0]-A[0])/d,b=(B[1]-A[1])/d,u=(C[0]-A[0])/100,v=(C[1]-A[1])/100;k.save();k.transform(a,b,u,v,A[0]+dx,A[1]+dy);const w=Math.min(d+ov,FX+FW-X);k.drawImage(sp.canvas,(X-FX)*rs,0,w*rs,FH*rs,0,FY,w,FH);k.restore()}}
S.eye=S.eye||((k,M,p,E)=>{const[ex,ey]=FG.eye,l=p.lid??1,b=(p.big||1)*(E.size||1),q=curve([[-38,2],[-12,-26*l],[20,-24*l],[40,2],[18,24*l],[-14,24*l]].map(q=>[ex+q[0]*b,ey+q[1]*b]),1,6).map(q=>M(...q)),s=p.s;if(E.round){const R=27*b,cc=circ(0,0,1,24).map(q=>M(ex+q[0]*R,ey+q[1]*R*Math.max(.08,l)));shp(k,cc,l>.3?E.white:E.lidc||E.white,E.line,E.w*s)}else shp(k,q,l>.3?E.white:E.lidc||E.white,E.line,E.w*s);
 if(l>.3){const e=M(ex+(E.look??4),ey+(p.lim?7*p.lim:0));dot(k,e[0],e[1],13*s*Math.min(1,b)*Math.min(1,l+.25),E.pupil);const g=M(ex+(E.look??4)-5,ey-5);dot(k,g[0],g[1],4.2*s,E.glint||E.white)}else lin(k,[[ex-34*b,ey+2],[ex,ey+9],[ex+36*b,ey+2]].map(q=>M(...q)),E.line,E.w*s*1.3);
 if(p.sm!=null)lin(k,(p.sm>0?FG.smile:curve([[6,36],[32,19],[62,27]])).map(q=>M(...q)),E.line,E.w*s*1.05);if(E.cheek){const q=M(126,32);dot(k,q[0],q[1],12*s,E.cheek)}});
const SP={};function prep(){for(const dr of[0,1]){SP['q'+dr]=mkFish(1,0,dr);if(S.shadow)SP['qs'+dr]=shadowOf(SP['q'+dr]);for(let k=0;k<4;k++){SP['m'+k+dr]=mkFish(0,k,dr);if(S.shadow)SP['ms'+k+dr]=shadowOf(SP['m'+k+dr])}DR=dr;const w=layer(VW,WH);S.world(w,dr);SP['w'+dr]=w;SP['h'+dr]=sq(1100,l=>S.hand(l));SP['s'+dr]=S.sun?sq(700,l=>S.sun(l)):null;DR=0}
 SP.r0=sq(1240,l=>S.halo(l,0));SP.r1=sq(1240,l=>S.halo(l,1));if(S.frame){SP.f=vl();S.frame(SP.f)}if(S.tex){SP.t=vl();S.tex(SP.t)}}
function sq(n,f){const l=layer(n,n);l.translate(n/2,n/2);f(l);return l}
const spr=(k,l,x,y,s=1,r=0,a=1)=>{if(a<=0||s<=.001)return;k.save();k.globalAlpha*=a;k.translate(x,y);k.rotate(r);k.scale(s,s);k.drawImage(l.canvas,-l.canvas.width/2,-l.canvas.height/2);k.restore()};
// ---- shared shapes ----
const HAND={index:limb([[14,0,30],[90,-6,42],[200,-6,56]]),palm:smooth([[176,-36],[250,-60],[340,-48],[440,-40],[440,48],[340,62],[262,104],[196,96],[170,30]]),folds:[limb([[178,34,30],[250,36,44]]),limb([[184,66,28],[252,64,40]]),limb([[204,95,24],[258,90,34]])],thumb:limb([[330,30,50],[262,2,40],[206,16,28]]),nail:petal(0,0,0,26,18,1.2),wrist:[[420,-41],[540,-46],[540,50],[420,48]],sleeve:[[530,-74],[620,-92],[1100,-120],[1100,130],[620,98],[530,78]]};
S.hand=S.hand||(k=>{k.translate(-540,0);const P=S.P,s=P.skin;S.area(k,HAND.sleeve,P.sleeve);S.area(k,HAND.wrist,s);S.area(k,HAND.index,s);S.area(k,HAND.palm,s);HAND.folds.forEach(f=>S.area(k,f,s));S.area(k,HAND.thumb,s);S.area(k,HAND.nail,P.a);[446,472,498,524].forEach((x,i)=>S.area(k,limb([[x,-54,18],[x+5,0,18],[x,56,18]]),pick([P.a,P.b,P.c],i)));for(let i=0;i<8;i++)S.disc(k,574+i*7,-66+i*20,8,P.b);S.disc(k,330,-2,17,P.a)});
function handAt(t){const a=seg0(t,12.15,13.95),b=seg0(t,14.7,15.6),nose=HOME[0]+288*.86+4;return a>0&&b<1?[mix0(1210,nose,a)+b*560+3*Math.sin(t*3),HOME[1]+6+20*Math.sin(t*2.4)*(1-a)-40*(1-a)]:null}
const netAt=t=>{const q=queen(Math.min(t,23.2)),f=cl0((t-23.2)/.8);return t<17.45||f>=1?null:[545+f*f*500,Math.min(q.y,1390)+6+(t<18?(1-seg0(t,17.45,18))*330:0)-f*f*700,f*.7]};
const NG=(u,v,rx=335,ry=54,bag=215)=>{const a=(1-u)*Math.PI,k=Math.sqrt(1-v*v*.86);return[Math.cos(a)*rx*k,Math.sin(a)*ry*(1-v)+bag*v*(.55+.45*Math.sin(a))]};
S.net=S.net||((k,fr)=>{const P=S.P,arc=(a,b)=>Array.from({length:25},(_,i)=>{const q=a+(b-a)*i/24;return[Math.cos(q)*335,Math.sin(q)*54]});if(!fr){S.ink(k,curve([[325,-8],[420,-260],[520,-900],[560,-1300]]),20,P.pole||P.b);S.ink(k,arc(Math.PI,TAU),13,P.b);return}for(let i=1;i<13;i++)S.ink(k,Array.from({length:9},(_,j)=>NG(i/13,j/8)),S.netw||4,DR?P.line:P.net);for(let j=1;j<=5;j++)S.ink(k,Array.from({length:21},(_,i)=>NG(i/20,j/5)),S.netw||4,DR?P.line:P.net);S.ink(k,arc(0,Math.PI),14,P.b)});
S.drop=S.drop||((k,x,y,r,i)=>S.area(k,petal(x,y+r,-Math.PI/2,r*2.4,r*1.5,1.5),pick([S.P.w1,S.P.w2],i)));
S.bubble=S.bubble||((k,x,y,r)=>dot(k,x,y,r,null,S.P.w2,3));
S.wave=S.wave??((k,p,j)=>S.ink(k,p,j%2?4:6,j%2?S.P.w2:S.P.w1));
S.surf=S.surf||((k,p)=>{S.ink(k,p,12,S.P.line);S.ink(k,p,6,S.P.w2)});
S.weed=S.weed||((k,p,i)=>{S.ink(k,p,9,DR?S.P.line:S.P.g1);along(p,54).slice(1).forEach((q,j)=>{for(const s of[-1,1])S.area(k,petal(q[0],q[1],q[2]+s*.8,62-j*2.4,24,.9),pick([S.P.g1,S.P.g2],i+j))})});
function weeds(k,t,see,fr){if(!see(2600,560))return;for(let i=0;i<13;i++){if((i%2)!=fr)continue;const y=2990+hs(i,7)*70;const x=20+i*87+hs(i,8)*30,h=(520+hs(i,9)*260)*(S.weedH||1)*(x>720?.62:1),p=curve(Array.from({length:7},(_,j)=>{const u=j/6;return[x+Math.sin(t*1.3+i+u*2.6)*42*u*u+Math.sin(i*2+u*5)*22*u,y-h*u]}),0,8);S.weed(k,p,i)}}
// ---- the world, drawn once per state ----
function world(k,t,dr,C){DR=dr;k.save();k.transform(C.z,0,0,C.z,VW/2-C.x*C.z,VH/2-C.y*C.z);k.drawImage(SP['w'+dr].canvas,0,0);const top=C.y-VH/2/C.z-120,bot=C.y+VH/2/C.z+120,see=(y,r=300)=>y+r>top&&y-r<bot;
 const SU=S.sunAt||[770,430];if(SP['s'+dr]&&see(SU[1],350))spr(k,SP['s'+dr],SU[0],SU[1],1+.02*Math.sin(t*2),(S.sunSpin??.12)*t);
 if(see(WL,60)){const p=[];for(let x=-30;x<=VW+30;x+=15)p.push([x,WL+11*Math.sin(x/125+t*2)+6*Math.sin(x/57-t*2.7)]);S.surf(k,p,t)}
 if(S.wave!==0)for(let j=0;j<18;j++){const y=WL+80+j*(S.waveGap||108);if(!see(y,30)||y>3000)continue;const d=j%2?1:-1,p=[];const L=S.waveLen||0;if(L){for(let x=-L*2+((t*d*34+j*47)%(L*1.6));x<VW+L;x+=L*1.6)S.wave(k,curve([[x,y],[x+L*.25,y-13],[x+L*.5,y],[x+L*.75,y+11],[x+L,y]],0,5),j)}else{for(let x=-30;x<=VW+30;x+=22)p.push([x,y+(9+j%3*3)*Math.sin(x/(90+j*5)+t*1.6*d+j)]);S.wave(k,p,j)}}
 for(let i=0;i<15;i++){const T=5+hs(i)*4,u=((t+hs(i,1)*T)%T)/T,y=mix0(2980,WL+40,u),r=5+13*hs(i,2);if(see(y,30))S.bubble(k,60+hs(i,4)*960+18*Math.sin(t*2+i),y,r*Math.min(1,u*8))}
 if(S.live)S.live(k,t,see);
 weeds(k,t,see,0);
 // halo of the last scene
 const g=t>24.3?back0((t-24.3)/1.5):0,g2=t>24.7?back0((t-24.7)/1.5):0;if(g>0&&!dr){spr(k,SP.r0,540,FIN[1],g*(S.haloS||.92),t*.10*(S.haloSpin??1));spr(k,SP.r1,540,FIN[1],g2*(S.haloS||.92),-t*.14*(S.haloSpin??1));if(S.finale)S.finale(k,t)}
 const one=(p,b)=>{const kd=b?'q':'m'+(p.k%4),sh=b?'qs':'ms'+(p.k%4);if(S.shadow&&SP[sh+dr])drawFish(k,SP[sh+dr],p,S.shadow.x*p.s*1.6,S.shadow.y*p.s*1.6);drawFish(k,SP[kd+dr],p);if(b)S.eye(k,FG.map(p),p,dr?Object.assign({},S.E,S.Er||{}):S.E)};
 for(let i=0;i<NM;i++){const p=mini(i,t);if(see(p.y,140))one(p,0)}
 const q=queen(t),n=netAt(t);if(S.under)S.under(k,t,q);if(n){k.save();k.translate(n[0],n[1]);k.rotate(n[2]);S.net(k,0,t);k.restore()}
 one(q,1);if(n){k.save();k.translate(n[0],n[1]);k.rotate(n[2]);S.net(k,1,t);k.restore()}
 // water running off, the tear, splashes
 const wet=seg0(t,18.5,19)*(1-seg0(t,20.4,21.2));if(wet>0&&n)for(let j=0;j<9;j++){const u=(t*1.4+j*.37)%1;S.drop(k,320+j*56,n[1]+205+u*u*(WL-n[1]-190),9*wet,j)}
 for(const T of[21.55,22.3]){const u=(t-T)/.62;if(u>0&&u<1){const e=FG.map(q)(84,14);S.drop(k,e[0]+4,e[1]+12+u*u*330,13,0)}}
 for(const T of[5.35,5.82,7.08,7.70,8.95,9.57,10.83,11.35,18.35,SPL]){const d=t-T;if(d<0||d>1.0)continue;const X=T==SPL?560:T==18.35?545:path(T)[0],B=T==SPL?1.7:1;for(let i=0;i<(B>1?26:13);i++){const a=-Math.PI/2+(i/(B>1?25:12)-.5)*2.2,v=(260+hs(i,T)*330)*B;S.drop(k,X+Math.cos(a)*v*d,WL+Math.sin(a)*v*d*1.45+780*d*d,(8+7*hs(i,T+1))*B*(1-d*.55),i)}}
 weeds(k,t,see,1);
 const h=handAt(t);if(h)spr(k,SP['h'+dr],h[0]+540,h[1],1,.02*Math.sin(t*2.4));
 if(S.over)S.over(k,t,q,see);k.restore();DR=0}
// ---- words ----
const mm=layer(8,8),ROW=S.rows||[1455,1600],mkCaps=()=>LINES.map(l=>{const rows=l.length==5?[l.slice(0,2),l.slice(2)]:[l.slice(0,2),l.slice(2)];let i=0;return rows.flatMap((r,ri)=>{let px=S.capPx||150;const sp=()=>px*.28,wd=()=>{mm.font=`${px}px F`;return r.reduce((a,q)=>a+mm.measureText(q[0]).width,0)+sp()*(r.length-1)};while(wd()>(S.capW||850))px-=2;let x=540-wd()/2;return r.map(([s,t])=>{const w=mm.measureText(s).width,o={s,t,x,w,px,y:ROW[ri],i:i++,font:mm.font};x+=w+sp();return o})})});
S.word=S.word||((k,w,g)=>{const c=pick(S.cap.c,w.i);k.lineJoin='round';k.strokeStyle=S.cap.o;k.lineWidth=w.px*.27;k.strokeText(w.s,0,0);if(S.cap.m){k.strokeStyle=S.cap.m;k.lineWidth=w.px*.11;k.strokeText(w.s,0,0)}k.fillStyle=c;k.fillText(w.s,0,0)});
function caps(k,t){const i=t>=CUT[3]?4:t>=CUT[2]?3:t>=CUT[1]?2:t>=CUT[0]?1:0,out=i<4?1-seg0(t,CUT[i]-.28,CUT[i]-.02):1;for(const w of CAPV[i]){const g=(t-w.t+.06)/.26;if(g<=0||out<=0)continue;const e=back0(g);k.save();k.globalAlpha=Math.min(1,g*2.5)*out;k.font=w.font;k.textAlign='left';k.textBaseline='alphabetic';k.translate(w.x+w.w/2,w.y+(1-Math.min(1,g))*30);k.scale(.7+.3*e,.7+.3*e);k.translate(-w.w/2,0);S.word(k,w,g);k.restore()}}
let CAPV;
// ---- a frame ----
const O=document.getElementById('c').getContext('2d'),A2=vl();
function blob(k,x,y,r,t){k.beginPath();for(let i=0;i<=110;i++){const a=i/110*TAU,z=r*(1+.05*Math.sin(a*7+t*4)+.03*Math.sin(a*13-t*5));k.lineTo(x+Math.cos(a)*z,y+Math.sin(a)*z)}}
function picture(k,t){if(S.mirror){k.save();k.translate(VW,0);k.scale(-1,1)}scene(k,t);if(S.mirror)k.restore();if(S.air)S.air(k,t,cam(t));if(SP.f)k.drawImage(SP.f.canvas,0,0);caps(k,t)}
function scene(k,t){const C=cam(t),sc=p=>[VW/2+(p[0]-C.x)*C.z,VH/2+(p[1]-C.y)*C.z];let base=0,m=null;
 if(t<2.75){const q=queen(t),e=FG.map(q)(86,-18);base=1;m={r:t<.35?95+10*Math.sin(t*9):105+Math.pow((t-.35)/2.2,1.7)*2000,p:sc(e),d:0}}
 else if(t>20.7&&t<SPL){const q=queen(t),r=Math.pow((t-20.7)/1.5,1.6)*1500;if(r<1900)m={r,p:sc([q.x,q.y]),d:1};else base=1}
 else if(t>=SPL&&t<25.2){base=1;m={r:Math.pow((t-SPL)/1.1,1.3)*1900+20,p:sc([560,WL]),d:0}}
 world(k,t,base,C);if(m&&m.r>0){world(A2,t,m.d,C);k.save();if(S.clip){k.beginPath();S.clip(k,m,t)}else blob(k,m.p[0],m.p[1],m.r,t);k.clip();k.drawImage(A2.canvas,0,0);k.restore();if(S.edge){const e=[];for(let i=0;i<=110;i++){const a=i/110*TAU,z=m.r*(1+.05*Math.sin(a*7+t*4)+.03*Math.sin(a*13-t*5));e.push([m.p[0]+Math.cos(a)*z,m.p[1]+Math.sin(a)*z])}if(m.r<1800)S.edge(k,e,m,t)}}}
function frame(i){const t=i/FPS;if(S.pixel)S.pixel(O,t,picture);else picture(O,t);if(SP.t){O.save();O.globalCompositeOperation=S.texMode||'source-over';O.drawImage(SP.t.canvas,0,0);O.restore()}if(S.post)S.post(O,t)}
function vign(k,a,col='0,0,0'){const g=k.createRadialGradient(540,900,620,540,960,1250);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(1,`rgba(${col},${a})`);k.fillStyle=g;k.fillRect(0,0,VW,VH)}
function speck(k,a,n=260){const g=layer(n,n),d=g.createImageData(n,n);for(let i=0;i<d.data.length;i+=4){const v=R()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=R()*a}g.putImageData(d,0,0);k.fillStyle=k.createPattern(g.canvas,'repeat');k.fillRect(0,0,k.canvas.width,k.canvas.height)}
(async()=>{try{await Promise.all([(async()=>{const f=new FontFace("F",`url(${S.font})`);await f.load();document.fonts.add(f)})()]);CAPV=mkCaps();prep();const p=new URLSearchParams(location.search);if(!p.has('list')){const s=performance.now(),l=()=>{frame(Math.floor((performance.now()-s)/1000*FPS)%(FPS*DUR));requestAnimationFrame(l)};return l()}
 for(const i of p.get('list').split(',').map(Number)){frame(i);const b=await new Promise(r=>O.canvas.toBlob(r,'image/jpeg',.94));await fetch('/f/'+i,{method:'POST',body:b})}}catch(e){await fetch('/err',{method:'POST',body:String(e.stack)})}await fetch('/done',{method:'POST'})})();
