// Rangoli explainer engine (from the poem film). frame(t) depends only on t.
const FPS=60,PX=2,TP=1024;W=H=TP;
const NO={a:noise(2.0,1),b:noise(5.6,2),c:noise(38,3),d:noise(150,4)};W=1920;H=1080;
const io=t=>{t=cl(t);return t*t*t*(t*(6*t-15)+10)},mix=(a,b,t)=>a+(b-a)*t,sg=(t,a,b)=>io((t-a)/(b-a)),back=t=>{t=cl(t)-1;return 1+2.4*t*t*t+1.4*t*t},eo=t=>1-Math.pow(1-cl(t),3);
const at=(p,f)=>{if(f<=0)return p[0];if(f>=1)return p[p.length-1];if(!p.L){p.L=[0];for(let i=1;i<p.length;i++)p.L.push(p.L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))}const d=f*p.L[p.length-1];let a=0,b=p.length-1;while(b-a>1){const m=a+b>>1;p.L[m]<=d?a=m:b=m}const u=(d-p.L[a])/((p.L[b]-p.L[a])||1);return[mix(p[a][0],p[b][0],u),mix(p[a][1],p[b][1],u)]};
const box=(p,w=0)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return[a-w,b-w,c+w,d+w]},uni=(a,b)=>a?[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])]:b;
const tr=(x,p,close)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));if(close)x.closePath()};
// powder over one small rectangle; returns see-through grains with their own small shadow
function dust(src,ox,oy,o){const w=src.canvas.width,h=src.canvas.height,z=1.75,b1=mk(w,h);b1.filter=`blur(${o.soft*z}px)`;b1.drawImage(src.canvas,0,0);const b2=mk(w,h);b2.filter=`blur(${o.round*z}px)`;b2.drawImage(src.canvas,0,0);const A=b1.getImageData(0,0,w,h).data,B=b2.getImageData(0,0,w,h).data,D=src.createImageData(w,h),d=D.data,g=new Float32Array(w*h),cv=new Float32Array(w*h);
 for(let y=0;y<h;y++){const Y=((y+oy)&1023)<<10;for(let x=0;x<w;x++){const i=y*w+x,a=A[i*4+3]/255;if(a<.004)continue;const n=Y|((x+ox)&1023),e=a+(NO.b[n]-.5)*.55*(1-Math.abs(a*2-1))+(NO.c[n]-.5)*o.thin,c=ss(NO.a[n]*.62+.12,NO.a[n]*.62+.34,e);cv[i]=c;g[i]=c*(B[i*4+3]/255*o.h+NO.b[n]*o.r+NO.a[n]*o.r*.8+NO.c[n]*o.r*.7)}}
 for(let y=0;y<h;y++){const Y=((y+oy)&1023)<<10;for(let x=0;x<w;x++){const i=y*w+x,j=i*4,c=cv[i],u=g[Math.max(y-5,0)*w+Math.max(x-5,0)],s=u>.3?.42*cl(u)*(1-c):0;if(c<.02){d[j+3]=s*255;continue}const n=Y|((x+ox)&1023),li=.96+(g[i]-g[Math.max(y-2,0)*w+Math.max(x-2,0)])*o.l+(NO.d[n]-.5)*.1+(NO.a[n]-.5)*o.j,sp=NO.a[n]>.93?.22:0,al=c+s,k=c/al;for(let q=0;q<3;q++){const v=A[j+q]*li;d[j+q]=cl(v+(255-v)*sp,0,255)*k}d[j+3]=al*255}}src.putImageData(D,0,0);return src.canvas}
// a drawing layer: fills bloom from a point, lines run along their path, only the changed part is redone
const LAY=[];
class Lay{constructor(o={}){this.o=o;this.it=[];this.pt=-1e9;this.lb=null;LAY.push(this)}
 f(p,c,o,R,t0,t1){this.it.push({k:0,p,c,o,R,t0,t1,b:box(p,6)});return this}
 l(p,w,c,t0,t1,u=0){const L=len(p);this.it.push({k:u?1:2,p,w,c,t0,t1,b:box(p,w/2+18),L});return this}
 d(x,y,r,c,t0){return this.l([[x,y]],r*2,c,t0,t0+.12)}
 m(p,t0){this.it.push({k:3,p,t0,t1:t0,b:box(p,4)});return this}
 ready(){let b=null;this.it.forEach((i,n)=>{b=uni(b,i.b);if(i.k==2||i.k==1){rs(n*31+7);i.s=[];const m=Math.ceil(Math.max(i.L,20)/13);for(let k=0;k<m;k++){const f=rnd(),q=at(i.p,f),a=rnd()*TAU,r=i.w*.5+Math.pow(rnd(),3)*18;i.s.push([q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r,.6+rnd()*.9,f,.4+.5*rnd()])}}});this.b=b.map((v,i)=>i<2?Math.floor(v-8):Math.ceil(v+8));this.x=mk((this.b[2]-this.b[0])*PX,(this.b[3]-this.b[1])*PX)}
 sync(t){if(!this.x)this.ready();let r=null;const p=this.pt;if(t<p){this.pt=-1e9;this.x.clearRect(0,0,1e5,1e5);return this.sync(t)}for(const i of this.it){if(i.t0>=t||i.t1<=p&&p>-1e8)continue;if((i.k==1||i.k==2)&&i.p.length>1&&p>i.t0){const a=io((p-i.t0)/(i.t1-i.t0)),b=io((t-i.t0)/(i.t1-i.t0)),q=[];for(let k=0;k<=8;k++)q.push(at(i.p,mix(a,b,k/8)));r=uni(r,box(q,i.w/2+20))}else r=uni(r,i.b)}
  this.pt=t;if(!r)return;const B=this.b;r=[Math.max(B[0],Math.floor(r[0])),Math.max(B[1],Math.floor(r[1])),Math.min(B[2],Math.ceil(r[2])),Math.min(B[3],Math.ceil(r[3]))];const P=14,ox=r[0]-P,oy=r[1]-P,w=(r[2]-r[0]+2*P)*PX,h=(r[3]-r[1]+2*P)*PX,out=mk(w,h);
  for(const[ks,o]of[[[0],FILL],[[1],FILL],[[2,3],LINE]]){const x=mk(w,h);x.setTransform(PX,0,0,PX,-ox*PX,-oy*PX);let any=0;for(const i of this.it){if(!ks.includes(i.k)||i.t0>=t)continue;if(i.b[0]>r[2]+P||i.b[2]<ox||i.b[1]>r[3]+P||i.b[3]<oy)continue;any=1;const u=cl((t-i.t0)/((i.t1-i.t0)||1));
    if(i.k==3){x.globalCompositeOperation='destination-out';x.fillStyle='#000';tr(x,i.p,1);x.fill();x.globalCompositeOperation='source-over'}
    else if(i.k==0){if(u>=1)x.fillStyle=i.c;else{const R=io(u)*(i.R+50),g=x.createRadialGradient(...i.o,Math.max(0,R-46),...i.o,R+.1);g.addColorStop(0,i.c);g.addColorStop(1,i.c+'00');x.fillStyle=g}tr(x,i.p,1);x.fill()}
    else{const f=io(u);if(i.p.length==1)stroke(x,i.p,i.w*back(u),i.c);else if(f>0){const e=f*i.p.length|0,q=u>=1?i.p:[];if(u<1){at(i.p,.5);const d=f*i.p.L[i.p.length-1];for(let k=0;k<i.p.length&&i.p.L[k]<d;k++)q.push(i.p[k]);q.push(at(i.p,f))}stroke(x,q,i.w,i.c)}}}
   if(any)out.drawImage(dust(x,ox*PX+40960,oy*PX+40960,o),0,0)}
  out.setTransform(PX,0,0,PX,-ox*PX,-oy*PX);for(const i of this.it)if(i.s&&i.t0<t){const f=io((t-i.t0)/(i.t1-i.t0));out.fillStyle=i.c;for(const s of i.s)if(s[3]<=f){out.globalAlpha=s[4];out.fillRect(s[0],s[1],s[2],s[2])}}out.globalAlpha=1;
  const sx=(r[0]-B[0])*PX,sy=(r[1]-B[1])*PX,sw=(r[2]-r[0])*PX,sh=(r[3]-r[1])*PX;this.x.clearRect(sx,sy,sw,sh);this.x.drawImage(out.canvas,P*PX,P*PX,sw,sh,sx,sy,sw,sh)}
 draw(c,t,f){const q=f||(this.o.tf?this.o.tf(t):null);if(q&&q.a===0)return;c.save();if(q){const p=this.o.pv||[0,0];c.globalAlpha*=q.a??1;c.translate(p[0]+(q.x||0),p[1]+(q.y||0));c.rotate(q.r||0);c.scale((q.s||1)*(q.sx||1),(q.s||1)*(q.sy||1));c.translate(-p[0],-p[1])}c.drawImage(this.x.canvas,this.b[0],this.b[1],this.b[2]-this.b[0],this.b[3]-this.b[1]);c.restore()}}
// ---- the hand: path pieces in time, everything between them is a lifted move
const HS=33,SEG=[],HOME=[2150,1000];
const seg=(t0,t1,p,c='w',o={})=>SEG.push({t0,t1,p,c,...o});
const hold=(t0,t1,x,y,c,r=16,o={})=>seg(t0,t1,Array.from({length:40},(_,i)=>{const a=i/39*TAU*Math.max(1,Math.round((t1-t0)*2.2));return[x+Math.cos(a)*r,y+Math.sin(a)*r*.7]}),c,o);
const HX=[6.72,.64];// open palm centre from the finger tip, cm
function hd(t){let a=null,b=null;for(const s of SEG){if(t>=s.t0&&t<=s.t1){const f=s.lin?(t-s.t0)/(s.t1-s.t0):io((t-s.t0)/(s.t1-s.t0)),q=at(s.p,f);return{x:q[0],y:q[1],z:s.z??.75,c:s.c,on:!s.dry,o:s.open||0,s}}if(s.t1<t)a=s;if(s.t0>t&&!b)b=s}
 const A=a?a.p[a.p.length-1]:HOME,B=b?b.p[0]:HOME,t0=a?a.t1:0,t1=b?b.t0:t0+.6,far=!b||t1-t0>1.15;let u,P=A,Q=B;if(far&&b&&a){if(t<t0+.55){Q=HOME;u=(t-t0)/.55}else if(t>t1-.55){P=HOME;u=(t-t1+.55)/.55}else return{x:HOME[0],y:HOME[1],z:3,c:b.c,o:0}}else u=(t-t0)/(t1-t0);
 const e=io(u),d=Math.hypot(P[0]-Q[0],P[1]-Q[1]),oa=a&&a.open||0,ob=b&&b.open||0;return{x:mix(P[0],Q[0],e),y:mix(P[1],Q[1],e)-Math.sin(Math.PI*e)*Math.min(60,d*.12),z:mix(a?a.z??.75:3,b?b.z??.75:3,e)+Math.sin(Math.PI*e)*Math.min(2.6,d/150),c:u<.5?(a||b).c:(b||a).c,o:oa==ob?oa:e>.5?ob:oa}}
const IM={};const load=n=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{IM[n]=i;r()};i.onerror=()=>j(Error('no '+n));i.src='sp-'+n+'.jpg'});
let HC,hk='';
function handImg(o,c,q){if(o)return IM.hand1;const k=c+q;if(k!=hk){if(!HC){HC=mk(3800,2500);HC.drawImage(IM.hand0,0,0)}HC.clearRect(0,0,640,640);HC.drawImage(IM['f-'+c+q],0,0);hk=k}return HC.canvas}
function drawHand(x,t){const one=(h,al)=>{if(h.x>2080&&h.y>900)return;const s=HS,rot=(h.x-960)/960*.10+(h.o?.0:.018*Math.sin(t*5.1)),q=h.on&&!h.o?[0,1,2,1][Math.floor(t*11)&3]:1,k=s/52;x.save();x.globalAlpha=al*cl(.95-.10*h.z,.4,1);x.translate(h.x+.495*h.z*s,h.y+.423*h.z*s);x.rotate(rot);x.scale(k,k);x.drawImage(h.o?IM.shad1:IM.shad0,-240,-460);x.restore();x.save();x.globalAlpha=al;x.translate(h.x,h.y-.46*h.z*s);x.rotate(rot);x.scale(k,k);x.imageSmoothingQuality='medium';x.drawImage(handImg(h.o,h.c,q),-240,-460);x.restore()};
 const a=hd(t),b=hd(t-1/FPS),v=Math.hypot(a.x-b.x,a.y-b.y);if(v<34)return one(a,1);const n=Math.min(18,Math.max(6,Math.ceil(v/9))),m=mk(W,H),sv=x;const acc=mk(W,H);for(let i=0;i<n;i++){const h=hd(t-(i/n)*.55/FPS*1.6);m.clearRect(0,0,W,H);x=m;m.setTransform(sv.getTransform());one(h,1);m.setTransform(1,0,0,1,0,0);acc.globalCompositeOperation='lighter';acc.globalAlpha=1/n;acc.drawImage(m.canvas,0,0)}x=sv;x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(acc.canvas,0,0);x.restore()}
const h1=(i,s)=>{let v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
function stream(x,t){const RT=1500,i0=Math.floor((t-.6)*RT),i1=Math.floor(t*RT);for(let i=i0;i<i1;i++){if(i<0)continue;const b=i/RT,s=SEG.find(s=>b>=s.t0&&b<=s.t1&&!s.dry&&!s.open);if(!s)continue;const h=hd(b),hp=HS*.46*(h.z+1.25),fall=.13,u=(t-b)/fall,c=C[h.c],r=h1(i,1),a=h1(i,2)*TAU;if(u<1){const w=1.6+5*u;x.globalAlpha=.9;x.fillStyle=r<.15?'#fff':c;const q=.8+h1(i,3)*1.1;x.fillRect(h.x+(h1(i,4)+h1(i,5)-1)*w,h.y-hp*(1-u*u),q,q*2)}else{if(r>.45)continue;const v=(t-b-fall)/.45,R=(6+34*h1(i,6))*eo(v);x.globalAlpha=(1-v)*.7;x.fillStyle=c;const q=.8+h1(i,3)*1.1;x.fillRect(h.x+Math.cos(a)*R,h.y+Math.sin(a)*R*.8-10*Math.sin(Math.PI*cl(v)),q,q)}}x.globalAlpha=1}
// ---- one written line; the hand runs along the letters
function line(s,y,h,w,c1,c2,t0,t1){const L=new Lay({}),k=word(s,960,y,h),b=box(k.flat()),X=b[2]-b[0],D=.2,o=k.map(p=>{const q=box(p);return t0+.02+(t1-t0)*(q[0]-b[0])/X});k.forEach((p,i)=>L.l(p,w*2.3,c2,o[i]+.05,o[i]+D+.08,1));k.forEach((p,i)=>L.l(p,p.length==1?w*1.35:w,c1,o[i],o[i]+D));const P=[];for(let i=0;i<=200;i++){const u=i/200;P.push([b[0]+X*u,y-h*(.5+.46*Math.sin(u*s.length*2.1))])}seg(t0,t1,P,'w',{lin:1});return L}
const blink=(t,a)=>{let v=1;for(const b of a)v=Math.min(v,1-Math.exp(-Math.pow((t-b)/.055,2))*.92);return v};
const mv=(p,x,y,s=1)=>p.map(q=>[q[0]*s+x,q[1]*s+y]),circ=(x,y,r,a=-90)=>arc(x,y,r,r,a,a+360,60),face=(L,x,y,s,t0)=>{for(const k of[-1,1]){L.d(x+k*46*s,y,15*s,C.w,t0+(k+1)*.09);L.d(x+k*46*s+4*s,y+1,8*s,'#1a1030',t0+.12+(k+1)*.09)}};
const BT=60/126,HIT=[22,23,24,24.5,25,26,26.5].map(n=>n*BT);const SCN=[];const scene=(t0,t1,ls)=>SCN.push({t0,t1,ls});
// Photosynthesis for small children, drawn in rangoli powder. Times follow the voice.
F.x=[.62,L([0,1],[.62,0]),L([.62,1],[0,0])];
const BL=[3.2,5.9,9.9,12.9,16.9,19.6,23.4,27.1,30.4,33.1,36.9,39.4,42.3,44.4,47.2,50.6,53.4,55.9,58.6];
const skin='#e08a3c',hair='#5a2a10',soil='#8a3f12';
// label written by the hand, centred on x; one layer per word group in cut
function txt(s,X0,y,h,w,c1,c2,t0,t1,cutAt=99){const k=word(s,X0,y,h),b=box(k.flat()),X=b[2]-b[0],D=.16,A=[],n=[];let i=0;for(const ch of s){if(ch==' ')continue;for(let j=1;j<F[ch].length;j++)n.push(i);i++}
 for(const part of[0,1]){const ids=k.map((_,i)=>i).filter(i=>(n[i]>=cutAt?1:0)==part);if(!ids.length)continue;const q=box(ids.flatMap(i=>k[i])),l=new Lay({pv:[(q[0]+q[2])/2,y-h*.5]}),o=i=>t0+.02+(t1-t0)*(box(k[i])[0]-b[0])/X;ids.forEach(i=>l.l(k[i],w*2.3,c2,o(i)+.04,o(i)+D+.08,1));ids.forEach(i=>l.l(k[i],k[i].length==1?w*1.35:w,c1,o(i),o(i)+D));A.push(l)}
 const P=[];for(let i=0;i<=200;i++){const u=i/200;P.push([b[0]+X*u,y-h*(.5+.46*Math.sin(u*s.length*2.1))])}seg(t0,t1,P,'w',{lin:1});return A}
// things that travel: copies of one small drawing along a path
function flow(l,path,o){const p0=l.o.pv;l.draw=(c,t)=>{for(let i=0;;i++){const e=o.t0+i*o.gap;if(e>t||e>o.t1)break;const f=(t-e)/o.dur;if(f>=1)continue;const q=at(path,o.ease?io(f):f),w=o.wob||0;Lay.prototype.draw.call(l,c,t,{x:q[0]-p0[0]+w*Math.sin(t*3+i*2),y:q[1]-p0[1]+w*Math.cos(t*2.3+i*1.7),s:(o.s||1)*(.35+.65*back(cl(f/.12)))*(1-.7*ss(.86,1,f)),a:cl(f/.05)*cl((1-f)/.1),r:o.spin?Math.sin(t*2+i)*.2:0})}};return l}
const pop=(pv,t0,ex)=>({pv,tf:t=>t<t0?{a:0}:{s:back((t-t0)/.4),...(ex?ex(t):{})}});
const eyes=(X,Y,s,t0,tf)=>{const E=new Lay({pv:[X,Y],tf:t=>({...(tf?tf(t):{}),sy:blink(t,BL)})});face(E,X,Y,s,t0);return E};
const N0=-.03,N1=-.02;
function heart(x,y,s){return Array.from({length:49},(_,i)=>{const a=i/48*TAU;return[x+s*16*Math.pow(Math.sin(a),3),y-s*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))]})}
const leafP=(X,Y,w,h)=>{const g=u=>w*.5*Math.sin(Math.PI*Math.pow(u,1.12)),a=[];for(let i=0;i<=60;i++){const u=i/60;a.push([X+g(u),Y-h*.56+h*1.06*u])}for(let i=59;i>=0;i--){const u=i/60;a.push([X-g(u),Y-h*.56+h*1.06*u])}return a};
// the leaf with a face: outline t0..t0+a, colour t0+a+.1
function leaf(X,Y,w,h,t0,a,tf){const l=new Lay({pv:[X,Y+h*.5],tf}),p=leafP(X,Y,w,h),b=t0+a+.05;l.f(p,C.g,[X,Y],h*.7,b,b+.7).f(leafP(X,Y+h*.02,w*.78,h*.78),C.l,[X,Y],h*.7,b+.05,b+.75);
 l.l([[X,Y-h*.40],[X,Y-h*.17]],10,C.g,b+.2,b+.5);for(const k of[-1,1])l.l([[X,Y-h*.25],[X+k*w*.12,Y-h*.32]],8,C.g,b+.3,b+.55);l.l(p,13,C.w,t0,t0+a);
 for(const k of[-1,1])l.f(circ(X+k*w*.24,Y+h*.13,w*.05),C.p,[X,Y+h*.1],w*.4,b+.6,b+.8);
 l.l(arc(X,Y+h*.07,w*.12,h*.085,165,15),10,C.w,b+.65,b+.85);const pv=[X,Y+h*.5];const E=new Lay({pv:[X,Y],tf:t=>{const q=tf?tf(t):{},r=q.r||0,d=h*.5;return{x:(q.x||0)+d*Math.sin(r),y:(q.y||0)+d*(1-Math.cos(r))-(h*.5)*((q.sy||1)-1),r,sy:blink(t,BL)}}});face(E,X,Y-h*.02,w/300,b+.6);return{l,E,p}}
function sunny(X,Y,R,t0,a){const S=new Lay({pv:[X,Y],tf:t=>({s:1+.02*Math.sin(t*3)})}),Ry=new Lay({pv:[X,Y],tf:t=>({r:.25*(t-t0),s:1+.04*Math.sin(t*4)})}),b=t0+a;for(let i=0;i<12;i++){const p=petal(X,Y,i*TAU/12,R*1.04,R*(i%2?1.55:1.8),R*.2);Ry.f(p,i%2?C.p:C.o,[X,Y],R*1.9,b+.15,b+.7).l(p,8,C.w,b+.05,b+.5)}
 S.f(circ(X,Y,R),C.y,[X,Y],R,b,b+.5).l(circ(X,Y,R),12,C.w,t0,b);for(const k of[-1,1])S.f(circ(X+k*R*.56,Y+R*.24,R*.14),C.o,[X,Y],R,b+.4,b+.6);S.l(arc(X,Y+R*.16,R*.34,R*.32,165,15),9,C.r,b+.45,b+.65);return[Ry,S,eyes(X,Y-R*.06,R/118,b+.4)]}
function kid(X,Y,R,t0,a,ex){const tf=t=>({r:.03*Math.sin(t*1.9),...(ex?ex(t):{})}),K=new Lay({pv:[X,Y+R],tf}),b=t0+a;for(const k of[-1,1]){const p=[X+k*R*1.12,Y+R*.12];K.f(circ(...p,R*.2),skin,[X,Y],R*1.4,b,b+.6).l(circ(...p,R*.2),9,C.w,b-.3,b)}
 const f=circ(X,Y,R);K.m(f,b-.35);K.f(f,skin,[X,Y],R*1.2,b,b+.6);const h=[...arc(X,Y,R,R,188,352,40),...sp([[X+R*.95,Y-R*.18],[X+R*.55,Y-R*.42],[X+R*.2,Y-R*.3],[X-R*.2,Y-R*.5],[X-R*.6,Y-R*.3],[X-R*.98,Y-R*.14]])];K.f(h,hair,[X,Y],R*1.2,b+.1,b+.7).l([...h,h[0]],9,C.w,b-.1,b+.3);
 K.l(f,12,C.w,t0,b);for(const k of[-1,1])K.f(circ(X+k*R*.56,Y+R*.32,R*.14),C.p,[X,Y],R,b+.5,b+.7);
 const E=new Lay({pv:[X,Y],tf:t=>({...tf(t),x:-R*Math.sin(tf(t).r)*-1,sy:blink(t,BL)})});face(E,X,Y+R*.02,R/125,b+.5);return{K,E,tf}}
// ---- camera: keys of time, zoom, centre
const CAM=[[0,1.62,640,430],[1.2,1.62,640,430],[2.8,1.12,860,520],[4.1,1.12,900,520],[5.4,1,960,540],[7.9,1,960,540],[8.7,1.22,800,470],[10.4,1.22,800,470],[11.6,1.0,960,540],[14.5,1.0,960,540],[15.5,1.25,960,480],[16.2,1.25,960,480],[17.4,1.0,960,540],[31.4,1.0,960,540],[32.6,1.07,960,500],[34.2,1.07,960,500],[35.2,1.0,960,540],[45.6,1.0,960,540],[46.4,1.06,960,400],[48.8,1.06,960,400],[49.9,1,960,540],[56.8,1,960,540],[60,1.03,960,560]];
function cam(t){let i=0;while(i<CAM.length-2&&CAM[i+1][0]<=t)i++;const a=CAM[i],b=CAM[i+1],u=io((t-a[0])/(b[0]-a[0]));return[1,2,3].map(k=>mix(a[k],b[k],u))}
// ================= 1 we eat roti, what does a plant eat?
{const X=560,Y=430,R=300,o=[X,Y],Th=new Lay({pv:o,tf:t=>({s:1+.012*Math.sin(t*3)*sg(t,3,3.5)})});
 Th.f(circ(X,Y,R),C.b,o,R,1.75,2.4).f(circ(X,Y,R*.82),C.n,o,R,1.75,2.4);
 for(const[dx,dy,r]of[[-60,58,140],[-20,96,140]]){const q=circ(X+dx,Y+dy,r);Th.m(q,1.0);Th.f(q,C.y,o,R,1.85,2.45);for(let i=0;i<9;i++){const a=i*2.4,d=r*.24*Math.sqrt(i+.4);Th.f(circ(X+dx+Math.cos(a)*d,Y+dy+Math.sin(a)*d,8+i%3*5),C.o,o,R,2.1,2.6)}Th.l(q,10,C.w,1.05,1.7)}
 for(const[dx,dy,c]of[[-86,-150,C.o],[104,-140,C.g]]){const q=circ(X+dx,Y+dy,72);Th.m(q,1.2);Th.f(q,C.p,o,R,1.9,2.5).f(circ(X+dx,Y+dy,50),c,o,R,1.9,2.5).l(q,9,C.w,1.25,1.7).l(circ(X+dx,Y+dy,50),6,C.w,1.4,1.8)}
 Th.l(circ(X,Y,R),14,C.w,-.9,1.3);for(let i=0;i<24;i++){const a=i*TAU/24;Th.d(X+Math.cos(a)*R*.91,Y+Math.sin(a)*R*.91,8,C.y,1.8+i*.02)}
 seg(0,1.3,circ(X,Y,R));hold(1.75,2.5,X-40,Y+60,'o',60);
 const PX0=1400,PY=800,tf=t=>({r:.03*Math.sin(t*2.2)*sg(t,5.4,6)}),Pt=new Lay({pv:[PX0,PY],tf}),op=[PX0,560];
 const pot=[[PX0-150,600],[PX0+150,600],[PX0+108,PY],[PX0-108,PY]],st=sp([[PX0,560],[PX0-10,470],[PX0,370]]);
 for(const k of[-1,1]){const q=petal(PX0-4,440,k>0?-.45:Math.PI+.45,8,210,62);Pt.f(q,C.g,op,420,5.0,5.6).l(q,11,C.w,4.65,5.05).l([[PX0-4+k*30,428],[PX0-4+k*140,378]],7,C.l,5.3,5.6)}
 const top=petal(PX0,380,-Math.PI/2,0,190,52);Pt.f(top,C.l,op,420,5.0,5.6).l(top,11,C.w,4.65,5.05);Pt.l(st,34,C.g,4.9,5.3,1).l(st,10,C.w,4.6,4.9);Pt.m(pot,4.4);Pt.f(pot,C.r,op,300,4.95,5.5).l([...pot,pot[0]],13,C.w,4.0,4.6);const rim=[[PX0-172,545],[PX0+172,545],[PX0+172,610],[PX0-172,610]];Pt.m(rim,4.5);Pt.f(rim,C.o,op,300,4.95,5.5).l([...rim,rim[0]],12,C.w,4.3,4.8);
 Pt.l(arc(PX0,752,28,20,200,340),10,C.w,5.5,5.7);const PE=eyes(PX0,690,1.0,5.4,t=>({x:110*Math.sin(tf(t).r)}));
 const Qm=k=>{const k0=word('?',PX0+(k?k*250:0)+(k?0:0),k?330:215,k?84:92),c=box(k0.flat()),l=new Lay(pop([(c[0]+c[2])/2,c[3]],6.75+Math.abs(k)*.18+(k>0?.12:0),t=>({r:.1*Math.sin(t*4+k)})));k0.forEach(p=>l.l(p,46,[C.p,C.y,C.s][k+1],0,.1,1));k0.forEach(p=>l.l(p,p.length==1?26:19,C.w,0,.1));return l};
 seg(3.95,4.6,[...pot,pot[0]]);seg(4.68,4.95,petal(PX0-4,440,-.45,8,210,62));hold(5.05,5.4,PX0,520,'b',40);
 const T=txt('paudha kya khata hai?',960,1000,62,17,C.y,C.r,5.65,7.55);scene(0,9.6,[Th,Pt,PE,Qm(-1),Qm(1),...T]);SCN[0].w=[7.86,8.74]}
// ================= 2 the leaf is a kitchen
{const X=720,Y=500,w=430,h=560,tf=t=>({r:.035*Math.sin(t*2.6)*sg(t,10.7,11.4)}),A=leaf(X,Y,w,h,8.85,.95,tf),q=t=>{const r=tf(t).r;return{r,x:h*.5*0}};
 // chef's hat
 const hy=Y-h*.42,hat=new Lay({pv:[X,Y+h*.5],tf:t=>t<12.15?{a:0}:{r:tf(t).r,y:-60*(1-back((t-12.15)/.35))}}),puff=[...arc(X-78,hy-108,66,60,120,275,20),...arc(X,hy-150,72,62,200,340,20),...arc(X+78,hy-108,66,60,265,420,20)],band=[[X-104,hy-66],[X+104,hy-66],[X+96,hy+8],[X-96,hy+8]];
 hat.f(puff,C.w,[X,hy],300,0,.1).f(band,C.w,[X,hy],300,0,.1).f([[X-104,hy-42],[X+104,hy-42],[X+100,hy-16],[X-100,hy-16]],C.p,[X,hy],300,0,.1).l([[X-40,hy-78],[X-44,hy-120]],6,C.s,0,.1).l([[X+40,hy-78],[X+44,hy-120]],6,C.s,0,.1).l([[X,hy-78],[X,hy-124]],6,C.s,0,.1);
 // pot on the fire, spoon
 const PXx=1330,PYy=640,o=[PXx,PYy],H=new Lay({pv:[PXx,PYy+130],tf:t=>({r:.012*Math.sin(t*9)*sg(t,12.7,13.2)})}),bd=sp([[PXx-150,PYy-70],[PXx-205,PYy+20],[PXx-150,PYy+110],[PXx,PYy+140],[PXx+150,PYy+110],[PXx+205,PYy+20],[PXx+150,PYy-70]]);
 H.f([...bd],C.v,o,240,12.35,12.9).f(arc(PXx,PYy-74,166,34,0,360),C.y,o,240,12.35,12.9);for(let i=0;i<7;i++)H.f(circ(PXx+(i-3)*50,PYy+30+10*Math.cos((i-3)*.9),16),i%2?C.y:C.p,o,240,12.4,12.95);H.l(bd,13,C.w,11.5,12.1).l(arc(PXx,PYy-74,166,34,-180,180),12,C.w,11.9,12.25);
 const Fl=[];for(let i=-1;i<=1;i++){const fx=PXx+i*92,fy=PYy+212,l=new Lay({pv:[fx,fy+36],tf:t=>t<12.6?{a:0}:{s:back((t-12.6)/.35),sy:1+.14*Math.sin(t*13+i*2),r:.07*Math.sin(t*9+i)}});l.f(drop(fx,fy,104),C.r,[fx,fy],100,0,.1).f(drop(fx,fy+14,66),C.y,[fx,fy],100,0,.1).l(drop(fx,fy,104),8,C.w,0,.1);Fl.push(l)}
 const spn=new Lay({pv:[PXx,PYy-80],tf:t=>t<12.75?{a:0}:{r:.28*Math.sin(t*4.2),x:34*Math.sin(t*4.2+1),s:back((t-12.75)/.3)}});spn.l([[PXx+10,PYy-84],[PXx+70,PYy-300]],30,C.o,0,.1,1).l([[PXx+10,PYy-84],[PXx+70,PYy-300]],11,C.w,0,.1);
 const St=[];for(const k of[-1,0,1]){const l=new Lay({pv:[0,0]});l.l(Array.from({length:41},(_,i)=>[16*Math.sin(i/40*TAU),-i*2.6]),12,[C.s,C.w,C.p][k+1],0,.1);St.push(flow(l,[[PXx+k*96,PYy-120],[PXx+k*110,PYy-420]],{t0:12.9+k*.25,t1:99,gap:.95,dur:1.7}))}
 seg(8.85,9.8,A.p);hold(10.0,10.5,X,Y+40,'b',46);seg(11.45,12.1,bd);seg(12.3,12.45,[[X+30,hy-40],[X+30,hy-40]]);
 const T=txt('patti ki rasoi',960,1010,70,18,C.y,C.r,12.85,14.2);scene(8.0,16.0,[A.l,A.E,hat,...St,...Fl,H,spn,...T]);SCN[1].w=[14.4,15.24]}
// ================= 3 sun, water, air -> sweet food and oxygen
{const X=960,GY=800,LY=350,grow=t=>1+.05*sg(t,35.0,36.2),tf=t=>{const m=sg(t,32.0,32.3)*(1-sg(t,33.9,34.4));return{r:.022*Math.sin(t*1.8)+.06*Math.sin(t*8)*m,s:grow(t)}},A=leaf(X,LY,330,430,15.35,.75,t=>({r:tf(t).r,y:-10*sg(t,35,36.2)}));
 const o=[X,700],P=new Lay({pv:[X,GY]}),st=[[X,LY+215],[X-8,680],[X,GY]];
 for(const k of[-1,1]){const q=petal(X,705,k>0?-.32:Math.PI+.32,14,230,60);P.f(q,C.g,o,420,16.55,17.2).l(q,11,C.w,16.2,16.6).l([[X+k*50,690],[X+k*160,653]],7,C.l,16.9,17.2)}P.l(sp(st),36,C.g,16.5,17.0,1).l(sp(st),10,C.w,16.15,16.5);
 const G=new Lay({});G.f([[-60,GY],[1980,GY],[1980,1140],[-60,1140]],soil,[X,GY],1100,16.5,17.5).l([[-60,GY],[1980,GY]],13,C.w,16.3,17.0);for(let i=0;i<30;i++){const x=(i*397)%1900+10,y=850+(i*83)%210;if(Math.abs(x-X)<330||Math.abs(x-420)<260&&Math.abs(y-930)<80)continue;G.d(x,y,7+i%3*2,i%2?C.o:C.y,17.0+i*.01)}
 const RT=[[[X,GY],[X-70,850],[X-190,890],[X-300,960]],[[X,GY],[X-30,880],[X-110,960],[X-130,1030]],[[X,GY],[X+30,880],[X+100,960],[X+130,1030]],[[X,GY],[X+70,850],[X+190,890],[X+300,960]]].map(p=>sp(p)),Ro=new Lay({});RT.forEach(p=>Ro.l(p,24,C.o,16.7,17.3,1).l(p,9,C.w,16.7,17.3));
 // 1 sunlight
 const S=sunny(280,250,118,18.35,.7),ray=new Lay({pv:[0,0]});ray.l([[-34,0],[34,0]],30,C.o,0,.1,1).l([[-34,0],[34,0]],14,C.y,0,.1);const Rs=[[[450,240],[800,290]],[[430,340],[800,385]],[[455,170],[850,205]]].map((p,i)=>{const l=new Lay({pv:[0,0]}),a=Math.atan2(p[1][1]-p[0][1],p[1][0]-p[0][0]),c=Math.cos(a)*36,s=Math.sin(a)*36;l.l([[-c,-s],[c,s]],30,C.o,0,.1,1).l([[-c,-s],[c,s]],14,C.y,0,.1);return flow(l,p,{t0:19.5+i*.17,t1:44,gap:.62,dur:1.25})});
 const T1=txt('roshni',280,560,56,15,C.y,C.r,19.95,20.8);
 // 2 water
 const wd=()=>{const l=new Lay({pv:[0,0]});l.f(drop(0,0,62),C.s,[0,0],60,0,.1).l(drop(0,0,62),7,C.w,0,.1).l([[-6,6],[-3,14]],5,C.w,0,.1);return l},up=sp([[X,GY],[X-8,680],[X,LY+250]]),W1=RT.map((p,i)=>flow(wd(),[...p.slice().reverse(),...up],{t0:22.6+i*.33,t1:43.5,gap:1.5,dur:2.5,s:.85}));
 const Dp=[[640,900],[700,1010],[1290,1010],[1240,880]].map(([x,y],i)=>{const t0=21.5+i*.17,l=new Lay(pop([x,y],t0,t=>({y:6*Math.sin(t*3+i)})));l.f(drop(x,y,70),C.s,[x,y],60,0,.1).l(drop(x,y,70),8,C.w,0,.1);return l});
 const T2=txt('paani',420,960,64,16,C.s,C.n,22.45,23.3);
 // 3 the child breathes out
 const br=t=>t>27.6&&t<31||t>41&&t<44.8?1:0,K=kid(1610,330,128,24.75,.7,t=>({s:1+(t>41.6&&t<44.8?.045*Math.sin((t-41.6)*2.9):0)}));const mo=new Lay({tf:t=>({...K.tf(t),a:t>27.7&&t<31?0:1}),pv:[1610,458]});mo.l(arc(1610,372,40,34,165,15),10,C.w,25.95,26.15);const oo=new Lay({pv:[1610,398],tf:t=>({a:t>27.7&&t<31?1:0,s:1+.18*Math.sin(t*9)})});oo.f(circ(1610,398,20),C.r,[1610,398],20,0,.1).l(circ(1610,398,20),8,C.w,0,.1);
 const bub=(c1,c2,r)=>{const l=new Lay({pv:[0,0]});l.f(circ(0,0,r),c1,[0,0],r,0,.1).f(circ(-r*.3,-r*.3,r*.3),c2,[0,0],r,0,.1).l(circ(0,0,r),8,C.w,0,.1);return l};
 const CO=flow(bub(C.v,C.p,27),sp([[1560,412],[1420,470],[1270,440],[1090,390]]),{t0:27.8,t1:43.5,gap:.52,dur:2.0,wob:9});
 const T3=txt('carbon dioxide',1560,600,44,13,C.w,C.v,26.0,27.5);
 // the leaf mixes, food comes out
 const lad=()=>{const l=new Lay({pv:[0,0]});l.f(circ(0,0,27),C.y,[0,0],30,0,.1);for(const[a,b]of[[-9,-8],[9,-6],[0,9]])l.f(circ(a,b,5),C.o,[0,0],30,0,.1);l.l(circ(0,0,27),8,C.w,0,.1);return l},Fd=[[[X,LY+60],[X+60,LY+150],[X,LY+260],[X-6,690],[X+110,668],[X+190,640]],[[X,LY+60],[X-60,LY+150],[X,LY+260],[X-6,690],[X-110,668],[X-190,640]]].map((p,i)=>flow(lad(),sp(p),{t0:34.6+i*.35,t1:43.6,gap:.95,dur:2.0,s:.95}));
 const T4=txt('meetha khana',1530,738,46,14,C.y,C.r,34.95,36.15);
 const Fw=[[X+232,628,36.0],[X-232,628,36.2]].map(([x,y,t0],n)=>{const l=new Lay(pop([x,y],t0,t=>({r:.12*Math.sin(t*2+n)})));for(let i=0;i<7;i++){const p=petal(x,y,i*TAU/7,8,58,17);l.f(p,n?C.o:C.p,[x,y],60,0,.1).l(p,6,C.w,0,.1)}l.f(circ(x,y,16),C.y,[x,y],20,0,.1).l(circ(x,y,16),6,C.w,0,.1);return l});
 const mixR=[0,1,2].map(i=>{const rr=250+i*26,l=new Lay({pv:[X,LY],tf:t=>{const a=sg(t,31.9,32.3)*(1-sg(t,33.9,34.4));return a<=0?{a:0}:{a,r:t*(3.4-i*.5)+i*2}}});l.l(arc(X,LY,rr,rr,0,96),13,[C.y,C.s,C.p][i],0,.1);return l});
 // oxygen back to the child
 const OX=flow(bub(C.t,C.w,28),sp([[1075,290],[1210,200],[1370,180],[1500,240],[1585,360]]),{t0:39.7,t1:43.6,gap:.42,dur:1.9,wob:8});const T5=txt('oxygen',1240,84,48,14,C.w,C.t,40.0,40.95);
 seg(15.35,16.1,A.p);seg(16.2,16.5,sp(st));hold(16.65,17.15,X,690,'b',40);seg(18.35,19.05,circ(280,250,118));hold(19.15,19.6,280,260,'o',40);seg(21.5,21.6,[[640,900],[640,900]],'b');seg(21.75,21.85,[[700,1010],[700,1010]],'b');seg(24.75,25.45,circ(1610,330,128));
 hold(32.1,33.9,X+10,LY+90,'o',70);
 scene(14.6,46.2,[G,...Rs,Ro,P,...W1,...Dp,...Fw,...mixR,A.l,A.E,...Fd,...S,K.K,K.E,mo,oo,CO,OX,...T1,...T2,...T3,...T4,...T5]);SCN[2].w=[44.6,45.6]}
// ================= 4 its name, and thank you
{const X=960,t3=[51.3,52.2],bump=(t,a)=>{const n=t-a;return n>0?1+.16*Math.exp(-n*4)*Math.sin(Math.min(n*9,Math.PI)):1};
 const T=txt('photosynthesis',960,252,104,26,C.y,C.r,46.0,48.6,5);T.forEach((l,i)=>l.o.tf=t=>({s:bump(t,[t3[0],t3[1]][i])*bump(t,[47.4,47.9][i])}));
 const S=sunny(370,690,120,48.75,.5);S.forEach(l=>{const f=l.o.tf;l.o.tf=t=>{const q=f(t);return{...q,s:(q.s||1)*bump(t,t3[0])}}});
 const PY=850,o=[X,640],tf=t=>({r:.045*Math.sin((t-50)*3.1)*sg(t,50.2,51),y:-14*Math.abs(Math.sin((t-56.8)*5))*sg(t,56.8,57.1)*(1-sg(t,58.6,59.2))}),Pt=new Lay({pv:[X,PY],tf}),pot=[[X-140,690],[X+140,690],[X+104,PY],[X-104,PY]],rim=[[X-162,640],[X+162,640],[X+162,700],[X-162,700]];
 for(const k of[-1,1]){const q=petal(X,560,k>0?-.4:Math.PI+.4,8,210,60);Pt.f(q,C.g,o,340,49.7,50.3).l(q,11,C.w,49.5,49.9).l([[X+k*40,543],[X+k*140,500]],7,C.l,50,50.3)}const tp=petal(X,520,-Math.PI/2,0,150,46);Pt.f(tp,C.l,o,340,49.7,50.3).l(tp,11,C.w,49.5,49.9);Pt.l([[X,640],[X,510]],34,C.g,49.6,50.1,1).l([[X,640],[X,510]],10,C.w,49.45,49.8);Pt.m(pot,49.3);Pt.f(pot,C.r,o,300,49.7,50.3).l([...pot,pot[0]],13,C.w,49.3,49.75).m(rim,49.4);Pt.f(rim,C.o,o,300,49.7,50.3).l([...rim,rim[0]],12,C.w,49.45,49.8).l(arc(X,790,34,28,165,15),10,C.w,50.3,50.5);
 const PE=new Lay({pv:[X,770],tf:t=>({x:85*Math.sin(tf(t).r),y:tf(t).y,sy:blink(t,BL)})});face(PE,X,765,.95,50.2);
 const K=kid(1550,690,130,53.3,.6,t=>({y:-16*Math.abs(Math.sin((t-56.8)*5))*sg(t,56.8,57.1)*(1-sg(t,58.6,59.2))})),mo=new Lay({pv:[1550,820],tf:K.tf});mo.l(arc(1550,734,42,38,165,15),10,C.w,54.4,54.6);
 const Hs=[[1262,640,2.4],[660,640,2.4],[1300,480,2.9],[620,480,2.9],[1450,430,1.9],[470,420,1.9]].map(([x,y,s],i)=>{const l=new Lay(pop([x,y],56.85+i*.12,t=>({y:9*Math.sin(t*2.6+i),r:.12*Math.sin(t*3+i),s:back((t-56.85-i*.12)/.4)*(1+.06*Math.sin(t*7+i))})));l.f(heart(x,y,s),i%2?C.p:C.r,[x,y],50,0,.1).l(heart(x,y,s),8,C.w,0,.1);return l});
 seg(48.75,49.2,circ(370,690,120));seg(49.3,49.7,[...pot,pot[0]]);hold(49.85,50.2,X,600,'b',36);seg(53.3,53.9,circ(1550,690,130));hold(54.05,54.4,1550,700,'o',36);
 const T2=txt('thank you paudhe',960,1010,68,18,C.w,C.p,55.5,57.4);scene(45.5,99,[...S,Pt,PE,K.K,K.E,mo,...Hs,...T,...T2])}
// wipes: the open palm runs across in three rows
for(const s of SCN)if(s.w){const[a,b]=s.w,o=[[60,150],[1840,190],[1830,470],[90,500],[80,820],[1700,890]],p=[];const q=sp(o);s.wp=q;SEG.push({t0:a,t1:b,p:q.map(v=>[v[0]-HX[0]*HS,v[1]-HX[1]*HS]),c:'w',open:1,dry:1,z:.2,wipe:1,lin:1})}
SEG.sort((a,b)=>a.t0-b.t0);
// first stroke is already running when the film starts
{const s=SEG[0];s.p=(()=>{const f=[];for(let i=0;i<=120;i++){const t=i/120*1.3;f.push(at(s.p,io((t+.9)/2.2)))}return f})();s.lin=1;const o=s.p;s.p=o;s.raw=1}
const hd0=hd;hd=function(t){const s=SEG[0];if(t<=s.t1){const v=cl(t/1.3)*120,i=Math.floor(v),u=v-i,a=s.p[i],b=s.p[Math.min(120,i+1)];return{x:mix(a[0],b[0],u),y:mix(a[1],b[1],u),z:.75,c:'w',on:1,o:0,s}}return hd0(t)};
const LOG=[];for(let i=1;i<SEG.length;i++){const a=SEG[i-1],b=SEG[i],d=Math.hypot(a.p[a.p.length-1][0]-b.p[0][0],a.p[a.p.length-1][1]-b.p[0][1]);LOG.push([a.t1.toFixed(2),b.t0.toFixed(2),d|0,(d/(b.t0-a.t1))|0].join(' '))}let ca,cw;
function frame(t){const x=cx,[z,fx,fy]=cam(t);
 const V=[z,960-cl(fx,960/z,1920-960/z)*z,540-cl(fy,540/z,1080-540/z)*z];x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.imageSmoothingQuality='medium';x.drawImage(IM.floor,V[1],V[2],1920*z,1080*z);
 for(const s of SCN){if(t<s.t0||t>s.t1+(s.w?1.2:0))continue;const wt=s.w?(t-s.w[0])/(s.w[1]-s.w[0]):-1;if(wt>1.0&&t-s.w[1]>1)continue;for(const l of s.ls)l.sync(Math.min(t,s.w?s.w[1]:99));ca=ca||mk(W,H);ca.setTransform(1,0,0,1,0,0);ca.clearRect(0,0,W,H);ca.setTransform(z,0,0,z,V[1],V[2]);ca.imageSmoothingQuality='medium';const tt=s.w?Math.min(t,s.w[1]):t;for(const l of s.ls)l.draw(ca,tt);if(s.extra)s.extra(ca,tt);
  if(wt>0){cw=cw||mk(W,H);cw.setTransform(1,0,0,1,0,0);cw.globalCompositeOperation='source-over';cw.clearRect(0,0,W,H);const q=[];const n=Math.ceil(cl(wt)*300);for(let i=0;i<=n;i++)q.push(at(s.wp,Math.min(cl(wt),i/300)));cw.filter='blur(16px)';stroke(cw,q,400,'#fff');cw.filter='none';
   // what stays behind: a faint smear that fades
   const g=mk(W,H);g.filter='blur(7px)';g.drawImage(ca.canvas,0,0);g.filter='none';g.globalCompositeOperation='destination-in';g.drawImage(cw.canvas,0,0);ca.setTransform(1,0,0,1,0,0);ca.globalCompositeOperation='destination-out';ca.drawImage(cw.canvas,0,0);ca.globalCompositeOperation='source-over';x.globalAlpha=Math.max(0,.20*(1-sg(t,s.w[0]+.5,s.w[1]+.95)));x.drawImage(g.canvas,0,0);x.globalAlpha=1}
  if(wt<1)x.drawImage(ca.canvas,0,0);
  if(wt>0){const cs=[C.y,C.p,C.w,C.b,C.o,C.s,C.g],a=s.w[0],b=s.w[1];for(let i=0;i<2600;i++){const bt=a+(b-a)*i/2600,n=t-bt;if(n<0||n>.62)continue;const f=(bt-a)/(b-a),p=at(s.wp,f),p2=at(s.wp,Math.min(1,f+.01)),dx=p2[0]-p[0],dy=p2[1]-p[1],dl=Math.hypot(dx,dy)||1,u=n/.62,k=eo(u),r=h1(i,1);const px=p[0]+dx/dl*(60+240*r*k)+(h1(i,2)-.5)*60,py=p[1]+(h1(i,3)-.5)*420+dy/dl*50*k-26*Math.sin(Math.PI*u);x.globalAlpha=(1-u)*.85;x.fillStyle=cs[i%7];const e=1+h1(i,4)*3.2;x.fillRect(px,py,e,e)}x.globalAlpha=1}}
 x.setTransform(z,0,0,z,V[1],V[2]);stream(x,t);drawHand(x,t);x.setTransform(1,0,0,1,0,0);
 const g=x.createRadialGradient(900,460,360,960,540,1160);g.addColorStop(0,'rgba(255,236,200,.05)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,10,.5)');x.fillStyle=g;x.fillRect(0,0,W,H)}
(async()=>{const c=document.getElementById('c');c.width=1920;c.height=1080;cx=c.getContext('2d');await Promise.all(['floor','hand0','hand1','shad0','shad1',...['w','b','o','v'].flatMap(a=>[0,1,2].map(q=>`f-${a}${q}`)),...[0,1,2].map(q=>'f-p'+q)].map(n=>load(n.startsWith('f-p')?n.replace('f-p','f-v'):n).then(()=>{if(n.startsWith('f-p'))IM[n]=IM[n.replace('f-p','f-v')]})));
if(Q.get('list').startsWith('0'))await fetch('/f/log',{method:'POST',body:LOG.join('\n')});for(const i of Q.get('list').split(',').map(Number)){frame(i/FPS);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.95));await fetch('/f/'+i,{method:'POST',body:b})}await fetch('/done',{method:'POST'})})();
