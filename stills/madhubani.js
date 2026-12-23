// MADHUBANI, Bihar: double outline, hatching between the lines, no empty space
const K='#1a1012',P={r:'#d9202e',y:'#ffbf1f',g:'#0f8a4b',b:'#1c4fb8',p:'#e83e8c',o:'#f26a1b',w:'#fff6df'};
c.fillStyle='#ffc62e';c.fillRect(0,0,W,H);
for(let i=0;i<500;i++){const x=rr(0,W),y=rr(0,H),r=rr(60,200),g=c.createRadialGradient(x,y,0,x,y,r),k=R()<.5?'240,140,10':'255,226,110';g.addColorStop(0,`rgba(${k},.13)`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
const a=layer();a.lineJoin=a.lineCap='round';
const jit=(p,j=.8)=>p.map(q=>[q[0]+rr(-j,j),q[1]+rr(-j,j)]);
const fill=(p,col)=>{poly(a,p,1);a.fillStyle=col;a.fill()},st=(p,lw=2.4,cl=0,col=K)=>{poly(a,jit(p,.5),cl);a.strokeStyle=col;a.lineWidth=lw;a.stroke()};
// Signature line: two dark lines with small hatches between
const dbl=(p,cl=1,wd=13,gap=7)=>{st(p,wd,cl);st(p,wd-5,cl,P.w);along(p,gap,cl).forEach(([x,y,t])=>{const n=t+Math.PI/2+.35,h=(wd-3)/2;st([[x-Math.cos(n)*h,y-Math.sin(n)*h],[x+Math.cos(n)*h,y+Math.sin(n)*h]],1.5)})};
const petal=(x,y,t,l,wd)=>{const o=[];for(let i=0;i<=14;i++){const u=i/14;o.push([u*l,Math.sin(Math.PI*Math.pow(u,.8))*wd/2])}const f=[...o,...o.slice(1,-1).reverse().map(q=>[q[0],-q[1]])];return f.map(([u,v])=>[x+u*Math.cos(t)-v*Math.sin(t),y+u*Math.sin(t)+v*Math.cos(t)])};
const circ=(x,y,r,n=40)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*r,y+Math.sin(i/n*TAU)*r]);
function pet(x,y,t,l,wd,col,hat=1){const p=petal(x,y,t,l,wd);fill(p,col);st(p,2.6,1);const q=petal(x+Math.cos(t)*l*.1,y+Math.sin(t)*l*.1,t,l*.72,wd*.6);fill(q,P.w);st(q,1.6,1);if(hat)for(let i=1;i<9;i++){const u=.1+i/9*.7,h=Math.sin(Math.PI*Math.pow((u-.1)/.72,.8))*wd*.27;const X=x+Math.cos(t)*l*u,Y=y+Math.sin(t)*l*u;st([[X-Math.sin(t)*h,Y+Math.cos(t)*h],[X+Math.sin(t)*h,Y-Math.cos(t)*h]],1.3)}}
function flower(x,y,r,cols){const n=[14,10,7];n.forEach((k,j)=>{for(let i=0;i<k;i++)pet(x,y,i/k*TAU+j*.2,r*(1-j*.27),r*(2.9-j*.2)*(1-j*.27)/k*1.35,cols[j])});const q=circ(x,y,r*.2);fill(q,P.y);st(q,3,1);for(let i=0;i<16;i++){const t=i*2.4,d=r*.043*Math.sqrt(i);a.fillStyle=K;a.beginPath();a.arc(x+Math.cos(t)*d,y+Math.sin(t)*d,r*.017,0,TAU);a.fill()}}
// Fish bent around the centre
const CX=960,CY=540,RAD=292;
function fish(rot,c1,c2,c3){const Z=(x,y)=>{const t=rot+x/RAD;return[CX+Math.cos(t)*(RAD-y),CY+Math.sin(t)*(RAD-y)]},M=p=>p.map(q=>Z(...q));
 const L=640,h=u=>112*Math.pow(Math.sin(Math.PI*Math.pow(Math.min(1,u*.955+.006),.62)),.8)+4;// u: 0 nose, 1 tail joint
 const x=u=>u*L;
 // fins, tail
 const fin=(u0,u1,s,ht)=>{const o=[];const n=9;for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n,H0=h(u)*s;o.push([x(u),H0]);if(i<n)o.push([x(u+(u1-u0)*.75/n)+14,H0+s*ht*Math.sin(Math.PI*(i+1.2)/(n+1.4))])}o.push([x(u1),0],[x(u0),0]);const p=M(o);fill(p,c2);st(p,3.4,1);for(let i=0;i<n*3;i++){const u=u0+(u1-u0)*i/(n*3);st(M([[x(u),h(u)*s],[x(u)+11,h(u)*s+s*ht*.62*Math.sin(Math.PI*(i/3+1)/(n+1.4))]]),1.6)}};
 fin(.3,.82,-1,44);fin(.42,.7,1,34);
 for(const s of[-1,1]){const T=curve([[x(.95),0],[x(1.1),s*38],[x(1.24),s*108],[x(1.33),s*126],[x(1.27),s*62],[x(1.2),0]],0);const p=M(T);fill(p,s<0?c2:c3);for(let i=0;i<15;i++){const v=i/14;st(M([[x(1),s*8*v],[x(1.12),s*(8+34*v)],[x(1.2+.1*v),s*(4+108*v)]]),1.7)}dbl(p,1,11)}
 const up=[],dn=[];for(let i=0;i<=60;i++){const u=i/60;up.push([x(u),-h(u)]);dn.push([x(u),h(u)])}const body=M([...up,...dn.reverse()]);fill(body,c1);
 a.save();poly(a,body,1);a.clip();
 const cols=[c1,P.w,c3,P.w];let k=0;for(let u=1.02;u>.27;u-=.043,k++){const n=5,hh=h(Math.min(1,u))*1.04;for(let j=-n;j<=n;j++){const v0=(j+(k%2)*.5)/n*hh,sw=hh/n*.56,pt=[];for(let i=0;i<=12;i++){const q=i/12*Math.PI;pt.push([x(u)+Math.sin(q)*31,v0-Math.cos(q)*sw])}const S=M(pt);fill([...S,Z(x(u)-20,v0+sw),Z(x(u)-20,v0-sw)],cols[k%4]);st(S,2.6);st(M(pt.map(([X,Y])=>[x(u)+(X-x(u))*.6,v0+(Y-v0)*.58])),1.5);st(M([[x(u)+2,v0],[x(u)+14,v0]]),1.7)}}
 // head
 const hd=[];for(let i=0;i<=20;i++){const q=i/20*Math.PI;hd.push([x(.27)+Math.sin(q)*26,-Math.cos(q)*122])}const head=M([[x(-.05),-125],...hd,[x(-.05),125]]);fill(head,c3);dbl(M(hd),0,12);
 for(let r=0;r<4;r++)st(M(hd.map(([X,Y])=>[X-22-r*9,Y*.9])),1.6);
 a.restore();dbl(body,1,15);
 st(M(curve([[x(.0),6],[x(.05),22],[x(.1),24]])),4);
 const ex=x(.135),ey=-20,E=M(curve([[ex-44,4],[ex-14,-25],[ex+24,-22],[ex+46,2],[ex+20,22],[ex-16,22]],1));fill(E,P.w);st(E,4,1);const I=circ(...Z(ex+2,-19),14);fill(I,K);const I2=circ(...Z(ex+5,-23),4);fill(I2,P.w)}
// Border first, so the fish sit inside
function border(){const m=16,B=78;a.fillStyle=P.r;a.fillRect(m,m,W-2*m,H-2*m);a.clearRect(m+B,m+B,W-2*(m+B),H-2*(m+B));
 const side=(n,f)=>{for(let i=0;i<n;i++)f((i+.5)/n,i)};
 const motif=(x,y,t,i)=>{for(let k=-2;k<=2;k++)pet(x-Math.sin(t)*0+Math.cos(t+Math.PI/2)*-24,y+Math.sin(t+Math.PI/2)*-24,t+Math.PI/2+k*.5,47,18,[P.y,P.p,P.w,P.p,P.y][k+2],0);const q=circ(x-Math.cos(t+Math.PI/2)*24,y-Math.sin(t+Math.PI/2)*24,10);fill(q,i%2?P.g:P.b);st(q,2.4,1)};
 const o=m+B/2;side(20,(u,i)=>{const X=m+B+u*(W-2*m-2*B);motif(X,o,0,i);motif(X,H-o,Math.PI,i)});side(9,(u,i)=>{const Y=m+B+u*(H-2*m-2*B);motif(o,Y,-Math.PI/2,i);motif(W-o,Y,Math.PI/2,i)});
 [[o,o],[W-o,o],[o,H-o],[W-o,H-o]].forEach(([x,y])=>{a.fillStyle=P.b;a.fillRect(x-B/2,y-B/2,B,B);for(let k=0;k<8;k++)pet(x,y,k/8*TAU,34,20,P.y,0);const q=circ(x,y,9,16);fill(q,P.r);st(q,2.4,1)});
 const rc=d=>[[d,d],[W-d,d],[W-d,H-d],[d,H-d]];dbl(rc(m),1,14);dbl(rc(m+B),1,14)}
border();
// Lotus sprays at each side
function spray(x,y,f){const T=(u,v)=>[x+u*f,y+v];
 [[[0,0],[18,-120],[-14,-250],[8,-390]],[[4,-60],[70,-150],[104,-240],[104,-300]],[[4,-20],[-64,-110],[-92,-190],[-90,-240]]].forEach((s,j)=>{const p=curve(s.map(q=>T(...q)));st(p,11);st(p,6,0,P.g);const e=p[p.length-1];
  along(p,46).slice(1,-1).forEach(([X,Y,t],i)=>pet(X,Y,t+(i%2?1:-1)*.95,j?40:54,j?19:25,i%2?P.g:'#58b947'));
  const s2=j?.78:1.15;for(const k of[-2,2,-1,1,0])pet(e[0],e[1]+14,-Math.PI/2+k*.44,82*s2,38*s2,k%2?P.r:P.p);const q=circ(e[0],e[1]+14,12*s2);fill(q,P.y);st(q,2.5,1)})}
spray(300,930,1);spray(1620,930,-1);
fish(-2.95,P.r,P.b,P.o);fish(-2.95+Math.PI,P.b,P.p,P.g);
flower(CX,CY,148,[P.p,P.y,P.r]);
// Big suns / birds on the upper sides
function bird(x,y,f){const T=p=>p.map(([u,v])=>[x+u*f,y+v]);for(let i=0;i<7;i++)pet(x-46*f,y+8,(f>0?Math.PI:0)-f*(.75-i*.24),128,30,[P.b,P.g,P.p][i%3]);const b=T(curve([[-60,4],[-20,-34],[26,-40],[44,-84],[72,-96],[88,-76],[74,-54],[70,-10],[30,34],[-24,34]],1));fill(b,P.o);dbl(b,1,10,6);a.save();poly(a,b,1);a.clip();for(let i=0;i<6;i++)for(let j=0;j<4;j++){const q=circ(x+(-34+i*16+(j%2)*8)*f,y-18+j*13,4.6,14);fill(q,P.y);st(q,1.4,1)}a.restore();dbl(b,1,10,6);const bk=T([[86,-84],[114,-72],[84,-66]]);fill(bk,P.r);st(bk,2.4,1);const e=circ(x+70*f,y-78,8);fill(e,P.w);st(e,2,1);fill(circ(x+71*f,y-78,3.6),K);[0,1,2].forEach(i=>{st(T([[66,-96],[58+i*9,-122]]),2);fill(circ(x+(58+i*9)*f,y-124,4.5,14),P.r)});[[0],[24]].forEach(([u])=>st(T([[u,34],[u+3,60],[u+16,62]]),4))}
bird(372,270,1);bird(1548,270,-1);
// Fill what is left: no gap stays empty
const mask=a.getImageData(0,0,W,H).data,busy=(x,y)=>x<108||y<108||x>W-108||y>H-108||mask[((y|0)*W+(x|0))*4+3]>20,placed=[];
for(const r of[30,22,15,10,6,3.6])for(let i=0;i<(r>14?9000:26000);i++){const x=rr(112,W-112),y=rr(112,H-112);if(placed.some(q=>Math.hypot(q[0]-x,q[1]-y)<q[2]+r+3))continue;let ok=!busy(x,y);for(let k=0;k<16&&ok;k++)ok=!busy(x+Math.cos(k/16*TAU)*(r+4),y+Math.sin(k/16*TAU)*(r+4))&&!busy(x+Math.cos(k/16*TAU)*r*.5,y+Math.sin(k/16*TAU)*r*.5);if(!ok)continue;placed.push([x,y,r]);
 const col=[P.r,P.p,P.b,P.g,P.o][R()*5|0];if(r>14){const n=r>25?8:6,t0=R();for(let k=0;k<n;k++)pet(x,y,t0+k/n*TAU,r,r*.62,col,0);const q=circ(x,y,r*.24,16);fill(q,P.y);st(q,2,1)}else if(r>8){pet(x-r*.9,y,0,r*1.8,r*1.1,col,0)}else{const q=circ(x,y,r*.8,14);fill(q,r>5?col:K);if(r>5)st(q,1.6,1)}}
c.drawImage(a.canvas,0,0);grain(c,16,1);document.title='ok';
