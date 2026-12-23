// PARCHIN KARI, Agra: thin slices of coloured stone set flush into carved white marble, beside pierced marble screens
R=rng(44);
// value noise
const NG=256,ng=new Float32Array(NG*NG).map(()=>R());const ns=(x,y)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(i,j)=>ng[((b+j)&255)*NG+((a+i)&255)];return(q(0,0)*(1-u)+q(1,0)*u)*(1-v)+(q(0,1)*(1-u)+q(1,1)*u)*v};
const fb=(x,y,o=4)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*ns(x*f+i*17,y*f+i*31);a*=.5;f*=2.03}return s/(1-Math.pow(.5,o))};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*Math.max(0,Math.min(1,t)));
function tex(w,h,fn){const l=layer(w,h),d=l.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=fn(x,y),i=(y*w+x)*4;d.data[i]=q[0];d.data[i+1]=q[1];d.data[i+2]=q[2];d.data[i+3]=255}l.putImageData(d,0,0);return l.canvas}
const vein=(x,y,s,p)=>Math.pow(1-Math.abs(2*fb(x*s+fb(x*s*.6,y*s*.6,3)*2.4,y*s+fb(y*s*.6+9,x*s*.6,3)*2.4,4)-1),p);
const marble=tex(W/2,H/2,(x,y)=>{const v=vein(x+y*.5,y-x*.25,.0065,17),v2=vein(x-y*.3+400,y+90,.017,26),m=fb(x*.008,y*.008);let q=mix([244,243,246],[222,226,236],m*1.3-.25);q=mix(q,[150,160,182],v*.55);return mix(q,[172,178,196],v2*.4)});
const T=360,ST={
 lapis:tex(T,T,(x,y)=>{const n=fb(x*.03,y*.03),g=ns(x*.6,y*.6),w=vein(x,y,.03,14);let q=mix([14,30,120],[38,84,196],n*1.5-.3);q=mix(q,[170,190,226],w*.45);return g>.95?[232,190,84]:q}),
 carnelian:tex(T,T,(x,y)=>{const n=fb(x*.018,y*.03),b=.5+.5*Math.sin((x*.05+y*.11)+n*9);return mix(mix([196,34,12],[255,116,34],n*1.6-.3),[255,166,80],b*.32)}),
 coral:tex(T,T,(x,y)=>{const n=fb(x*.02,y*.03);return mix([232,74,86],[255,164,150],n*1.6-.3)}),
 jasper:tex(T,T,(x,y)=>{const n=fb(x*.03,y*.02),w=vein(x+50,y,.028,18);return mix(mix([232,150,16],[255,210,70],n*1.6-.3),[160,70,10],w*.5)}),
 jade:tex(T,T,(x,y)=>{const n=fb(x*.022,y*.022),w=vein(x,y+80,.022,12);return mix(mix([22,122,78],[96,190,120],n*1.7-.35),[196,232,196],w*.4)}),
 blood:tex(T,T,(x,y)=>{const n=fb(x*.03,y*.03),g=fb(x*.11+40,y*.11);return g>.71?[170,34,24]:mix([8,62,44],[28,112,72],n*1.6-.3)}),
 agate:tex(T,T,(x,y)=>{const n=fb(x*.012,y*.012,3),b=.5+.5*Math.sin(n*52);return mix(mix([110,52,120],[196,140,206],b),[246,226,240],b>.86?.7:0)}),
 onyx:tex(T,T,(x,y)=>{const n=fb(x*.02,y*.05);return mix([18,14,24],[62,52,72],n*1.3-.35)}),
 topaz:tex(T,T,(x,y)=>{const n=fb(x*.02,y*.02),w=vein(x,y,.02,10);return mix(mix([70,170,214],[150,222,240],n*1.6-.3),[232,250,255],w*.4)})};
const MB=(k,x0=0,y0=0)=>k.drawImage(marble,x0,y0,W,H);
MB(c);
// set one stone: cut line, body, light side to dark side, polished edge
let glow=layer();
function set(p,s,o={}){const cx=p.reduce((a,q)=>a+q[0],0)/p.length,cy=p.reduce((a,q)=>a+q[1],0)/p.length;c.save();poly(c,p,1);c.clip();c.translate(cx,cy);c.rotate(o.rot??rr(0,TAU));const e=o.z||1;c.scale(e,e);c.drawImage(ST[s],-T/2+rr(-70,70),-T/2+rr(-70,70),T*1.4,T*1.4);c.restore();c.save();poly(c,p,1);c.clip();if(o.sh){const[a,b,k]=o.sh,g=c.createLinearGradient(a[0],a[1],b[0],b[1]);g.addColorStop(0,`rgba(20,0,20,${k})`);g.addColorStop(.55,'rgba(20,0,20,0)');g.addColorStop(1,`rgba(255,255,255,${k*.55})`);c.fillStyle=g;c.fill()}
 poly(c,p,1);c.lineWidth=5;c.strokeStyle='rgba(20,10,40,.20)';c.stroke();c.translate(1.2,1.6);poly(c,p,1);c.lineWidth=2.4;c.strokeStyle='rgba(255,255,255,.35)';c.stroke();c.restore();shp(c,p,null,'rgba(54,44,66,.85)',o.w||1.7);shp(glow,p,'#fff')}
// petals are two or three slivers, as the inlayers shade a flower
function pet(x,y,t,l,w,s,s2,sharp=1.1){const p=petal(x,y,t,l,w,sharp),n=13,A=p.slice(0,n),B=[p[0],...p.slice(n).reverse(),p[n-1]],m=[...Array(n)].map((_,i)=>{const u=i/(n-1),b=Math.sin(u*Math.PI)*w*.1;return[x+Math.cos(t)*u*l-Math.sin(t)*b,y+Math.sin(t)*u*l+Math.cos(t)*b]}),sh=[[x,y],[x+Math.cos(t)*l,y+Math.sin(t)*l],.5];set([...A,...m.slice().reverse()],s,{sh,rot:t});set([...B,...m.slice().reverse()],s2||s,{sh,rot:t+.4})}
const disc=(x,y,r,s,o)=>set([...Array(28)].map((_,i)=>[x+Math.cos(i/28*TAU)*r,y+Math.sin(i/28*TAU)*r]),s,o);
const bloom=(x,y,r,n,a,b,ct='jasper',t=0)=>{for(let i=0;i<n;i++)pet(x+Math.cos(t+i/n*TAU)*r*.2,y+Math.sin(t+i/n*TAU)*r*.2,t+i/n*TAU,r*.8,r*3.5/n,a,b,1.35);disc(x,y,r*.22,ct);if(r>30)for(let i=0;i<n;i++)disc(x+Math.cos(t+(i+.5)/n*TAU)*r*.36,y+Math.sin(t+(i+.5)/n*TAU)*r*.36,r*.05,'onyx',{w:1})};
const stem=(q,w=9,s='blood')=>{const p=limb(q.map((a,i)=>[a[0],a[1],w*(1-.4*i/(q.length-1))]),12),h=p.length/2|0;set(p,s,{})};
const leaf=(x,y,t,l,w)=>pet(x,y,t,l,w,'jade','blood',.95);
// carved relief: a light and a dark copy give the rounded edge
function carve(p,d=5,cl=1){c.save();c.lineJoin=c.lineCap='round';for(const[o,s,w,b]of[[d,'rgba(60,66,98,.55)',9,5],[-d*.8,'rgba(255,255,255,.95)',7,3]]){c.filter=`blur(${b}px)`;c.save();c.translate(o*.7,o);poly(c,p,cl);c.strokeStyle=s;c.lineWidth=w;c.stroke();c.restore()}c.restore()}
// ---- pierced screens with evening light behind ----
const JX=[[96,424],[1496,1824]];
for(const[a,b]of JX){const y0=96,y1=984,cx=(a+b)/2,hw=(b-a)/2,A=[];for(let i=0;i<=40;i++){const u=i/40*2-1;A.push([cx+u*hw,y0+150-150*Math.pow(1-Math.pow(Math.abs(u),1.7),.62)-(Math.abs(u)<.12?18*(1-Math.abs(u)/.12):0)])}const op=[...A,[b,y1],[a,y1]];
 c.save();poly(c,op,1);c.clip();const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#141a66');g.addColorStop(.35,'#5a2a9a');g.addColorStop(.62,'#ff5a5a');g.addColorStop(.82,'#ffb13a');g.addColorStop(1,'#ffe08a');c.fillStyle=g;c.fillRect(a,y0,b-a,y1-y0);c.restore();
 // screen: hexagons with six-petal stars
 const l=layer();l.save();poly(l,op,1);l.clip();MB(l);l.globalCompositeOperation='destination-out';const r=41,dx=r*Math.sqrt(3),dy=r*1.5;for(let j=-1;j<26;j++)for(let i=-1;i<8;i++){const x=a+i*dx+(j%2?dx/2:0)+cx%1+4,y=y0+j*dy;for(let k=0;k<6;k++){const t=k/6*TAU+Math.PI/6,m=[x+Math.cos(t)*19,y+Math.sin(t)*19];shp(l,petal(x+Math.cos(t)*7,y+Math.sin(t)*7,t,27,16.5,1.2),'#000')}for(let k=0;k<6;k+=3){const t=k/6*TAU+Math.PI/2;shp(l,[0,1,2].map(z=>[x+Math.cos(t)*r+Math.cos(t+z/3*TAU)*12,y+Math.sin(t)*r+Math.sin(t+z/3*TAU)*12]),'#000')}}l.restore();
 const e=layer();e.drawImage(l.canvas,0,0);e.globalCompositeOperation='source-in';e.fillStyle='#4a3a6e';e.fillRect(0,0,W,H);for(let i=4;i>0;i--)c.drawImage(e.canvas,i*.8,i*.9);c.drawImage(l.canvas,0,0);const wg=layer();wg.drawImage(l.canvas,0,0);wg.globalCompositeOperation='source-in';const q=wg.createLinearGradient(0,y0,0,y1);q.addColorStop(0,'rgba(60,60,160,.26)');q.addColorStop(.6,'rgba(220,90,120,.16)');q.addColorStop(1,'rgba(255,170,70,.20)');wg.fillStyle=q;wg.fillRect(0,0,W,H);c.drawImage(wg.canvas,0,0);
 carve(op,6);const off=op.map(z=>[cx+(z[0]-cx)*1.085,540+(z[1]-540)*1.026]);carve(off,4);shp(c,off,null,'rgba(40,30,60,.85)',9);const lp=along([...off,off[0]],22);lp.forEach((z,i)=>{const t=z[2];const L=11.2,w=4.6,C=Math.cos(t),Sn=Math.sin(t);set([[-L,-w],[L-4,-w],[L,0],[L-4,w],[-L,w],[-L+4,0]].map(v=>[z[0]+C*v[0]-Sn*v[1],z[1]+Sn*v[0]+C*v[1]]),i%2?'jasper':'lapis',{w:1})})}
// ---- central panel ----
const PX=[520,1400],PY=[52,1028],cx=960;
// scroll border
const bx=(d)=>[[PX[0]+d,PY[0]+d],[PX[1]-d,PY[0]+d],[PX[1]-d,PY[1]-d],[PX[0]+d,PY[1]-d]];carve(bx(-6),6);
for(const d of[8,92]){along(bx(d),17,1).forEach((z,i)=>{const C=Math.cos(z[2]),Sn=Math.sin(z[2]);set([[-7.6,-4],[7.6,-4],[7.6,4],[-7.6,4]].map(v=>[z[0]+C*v[0]-Sn*v[1],z[1]+Sn*v[0]+C*v[1]]),i%2?'onyx':'carnelian',{w:.9})})}
const run=(x0,y0,ux,uy,L,n)=>{const st=L/n,pt=(s,o)=>[x0+ux*s-uy*o,y0+uy*s+ux*o],a0=Math.atan2(uy,ux);for(let i=0;i<n;i++){const f=i%2?-1:1,q=[];for(let j=0;j<=8;j++)q.push([...pt((i+j/8)*st,Math.sin(j/8*Math.PI)*19*f),5]);set(limb(q,4),'blood',{w:1.2});const s=(i+.5)*st;for(const d of[-1,1])leaf(...pt(s+d*st*.32,f*13),a0+(d>0?-.9*f:Math.PI+.9*f),27,12);const K=i%3;bloom(...pt(s,-f*9),21,6,['carnelian','lapis','coral'][K],['jasper','topaz','carnelian'][K],K?'jasper':'lapis',i)}};
{const x0=PX[0]+50,x1=PX[1]-50,y0=PY[0]+50,y1=PY[1]-50;run(x0+34,y0,1,0,x1-x0-68,12);run(x0+34,y1,1,0,x1-x0-68,12);run(x0,y0+34,0,1,y1-y0-68,13);run(x1,y0+34,0,1,y1-y0-68,13);for(const x of[x0,x1])for(const y of[y0,y1])bloom(x,y,32,8,'lapis','topaz')}
// cusped arch in relief with a stone line
const ar=[];{const n=9,X=300,Yb=918,Ys=430,Yt=190;ar.push([cx-X,Yb]);const base=[];for(let i=0;i<=n;i++){const u=i/n*2-1;base.push([cx+u*X,Ys-(Ys-Yt)*Math.pow(1-Math.pow(Math.abs(u),2.1),.6)-(Math.abs(u)<.12?0:0)])}for(let i=0;i<n;i++){const[a,b]=[base[i],base[i+1]],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let j=0;j<=10;j++){const v=j/10,h=Math.sin(v*Math.PI)*L*.33*(i==4?1.5:1);ar.push([a[0]+(b[0]-a[0])*v+Math.sin(t)*h,a[1]+(b[1]-a[1])*v-Math.cos(t)*h])}}ar.push([cx+X,Yb])}
carve(ar,8);{const p=ar.map(z=>[cx+(z[0]-cx)*.955,560+(z[1]-560)*.965]);shp(c,p,null,'rgba(40,30,60,.8)',8);shp(c,p,null,'#b3300f',5)}
for(const s of[-1,1]){const x=cx+s*268,y=200;bloom(x,y,42,8,'lapis','topaz','jasper',.2);for(const t of[.12,1.45])leaf(x+Math.cos(s>0?Math.PI-t:t)*42,y+Math.sin(t)*42,s>0?Math.PI-t:t,50,20)}
// ---- the flowering plant ----
stem([[960,850],[952,700],[968,540],[960,372]],15);
for(const s of[-1,1]){const X=x=>960+s*x;stem([[X(0),760],[X(70),690],[X(120),580],[X(150),500]],11);stem([[X(2),640],[X(50),560],[X(80),470],[X(112),376]],9);stem([[X(0),815],[X(90),790],[X(170),730],[X(205),660]],9);
 for(const[x,y,t,l]of[[30,728,-.25,82],[86,662,.12,78],[108,602,-2.5,62],[134,542,.05,62],[24,600,-2.75+3.0,60],[62,528,-.1,60],[72,494,-2.6,54],[95,425,.1,50],[80,794,.65,72],[140,756,.42,72],[178,718,-2.4,56],[199,682,.25,50]])leaf(X(x),y,s>0?t:Math.PI-t,l,l*.36);
 bloom(X(154),476,56,7,'carnelian','jasper','lapis',.2*s);bloom(X(116),350,44,6,'agate','coral','jasper',.5);bloom(X(210),634,46,8,'coral','carnelian','jasper',.1);
 // long base leaves
 for(const[t,l]of[[-.42,150],[-.82,128]])leaf(X(8),862,s>0?t:Math.PI-t,l,34);bloom(X(196),838,30,6,'topaz','lapis','jasper',.3)}
// crown flower: an iris-like lotus in lapis
for(const[t,l,w,a,b]of[[-2.75,96,44,'topaz','lapis'],[-.39,96,44,'topaz','lapis'],[-2.3,108,52,'lapis','topaz'],[-.84,108,52,'lapis','topaz'],[-1.92,118,56,'lapis','lapis'],[-1.22,118,56,'lapis','lapis'],[-1.57,126,56,'topaz','lapis']])pet(960,376,t,l,w,a,b,1.15);disc(960,374,17,'jasper');disc(960,374,8,'carnelian');
// mound
set([[830,900],[868,872],[920,862],[960,850],[1000,862],[1052,872],[1090,900]],'jasper',{rot:0});for(let i=0;i<7;i++)disc(872+i*29,886,6,i%2?'carnelian':'lapis',{w:1});
// carved buds between frames
for(const s of[-1,1])for(const y of[300,540,780]){const x=cx+s*484;for(let k=0;k<6;k++)carve(petal(x,y,k/6*TAU+Math.PI/6,26,13),2.2)}
// ---- light: moon-white polish, stones glowing slightly from inside ----
c.save();c.globalCompositeOperation='screen';c.globalAlpha=.5;c.filter='blur(16px)';const gl=layer();gl.drawImage(c.canvas,0,0);gl.globalCompositeOperation='destination-in';gl.drawImage(glow.canvas,0,0);c.drawImage(gl.canvas,0,0);c.restore();
c.save();c.globalCompositeOperation='multiply';let g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fffaf2');g.addColorStop(.5,'#f6f3fb');g.addColorStop(1,'#ccc6e2');c.fillStyle=g;c.fillRect(0,0,W,H);c.restore();
c.save();c.globalCompositeOperation='screen';g=c.createLinearGradient(300,0,1500,1080);g.addColorStop(.18,'rgba(255,240,220,0)');g.addColorStop(.3,'rgba(255,240,220,.20)');g.addColorStop(.36,'rgba(255,240,220,.05)');g.addColorStop(.41,'rgba(255,240,220,.14)');g.addColorStop(.5,'rgba(255,240,220,0)');c.fillStyle=g;c.fillRect(0,0,W,H);c.restore();
vig(c,.46,'30,14,60');grain(c,8,1);
