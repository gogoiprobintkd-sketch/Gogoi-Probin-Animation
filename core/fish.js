const cl0=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),io0=t=>{t=cl0(t);return t*t*t*(t*(6*t-15)+10)},mix0=(a,b,t)=>a+(b-a)*t,back0=t=>{t=cl0(t)-1;return 1+2.5*t*t*t+1.5*t*t};
const FG=(()=>{const L=640,hh=u=>112*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(Math.min(1,u*.955+.006),.62))),.8)+4,x=u=>u*L;
 const map=p=>{const C=Math.cos(p.r||0),S=Math.sin(p.r||0),b=p.b||0,s=p.s,f=p.f;return(X,Y)=>{const u=X/L;let y=Y+(p.wv??1)*(5+24*u*u)*Math.sin(u*4.4-p.ph),q=X-288;if(Math.abs(b)>.01){const Rr=L/b,a=q/Rr;q=(Rr-y)*Math.sin(a);y=Rr-(Rr-y)*Math.cos(a)}q*=s*f;y*=s*(p.sy||1);return[p.x+q*C-y*S,p.y+q*S+y*C]}};
 const side=(a,b,s,n=24)=>Array.from({length:n+1},(_,i)=>{const u=a+(b-a)*i/n;return[x(u),hh(u)*s]});
 const body=curve([...side(0,1,-1,40),...side(1,.02,1,40)],1,2);
 const dorsal=[...curve([[.3,-hh(.3)],[.36,-hh(.36)-40],[.47,-hh(.47)-68],[.6,-hh(.6)-56],[.72,-hh(.72)-40],[.82,-hh(.82)]].map(q=>[x(q[0]),q[1]])),...side(.82,.3,-1)],ventral=[...curve([[.42,hh(.42)],[.52,hh(.52)+34],[.63,hh(.63)+46],[.7,hh(.7)]].map(q=>[x(q[0]),q[1]])),...side(.7,.42,1)];
 const tail=s=>curve([[.96,0],[1.1,s*38],[1.24,s*108],[1.33,s*126],[1.27,s*62],[1.2,0]].map(q=>[x(q[0]),q[1]]),0),pect=curve([[.36,14],[.44,20],[.53,52],[.5,72],[.4,52]].map(q=>[x(q[0]),q[1]]),1);
 const cr=(a,b)=>{const k=-.3,C=Math.cos(k),S=Math.sin(k);return[108+a*C-b*S,-92+a*S+b*C]},crown=[[-56,12],[-70,-58],[-33,-28],[0,-84],[33,-28],[70,-58],[56,12]].map(q=>cr(...q)),gems=[[-70,-62],[0,-90],[70,-62]].map(q=>cr(...q));
 const gill=Array.from({length:21},(_,i)=>{const q=i/20*Math.PI;return[x(.27)+Math.sin(q)*26,-Math.cos(q)*hh(.27)*.98]}),head=[...side(0,.27,-1),...gill,...side(.27,.02,1)];
 const scales=(du,n,u0=.96,u1=.34)=>{const o=[];let k=0;for(let u=u0;u>u1;u-=du,k++){const H0=hh(u);for(let j=-n;j<=n;j++){const v=(j+(k%2)*.5)/n*H0;if(Math.abs(v)>H0*.94)continue;const w=H0/n*.5;o.push({k,j,p:Array.from({length:9},(_,i)=>{const q=i/8*Math.PI;return[x(u)+Math.sin(q)*L*du*.8,v-Math.cos(q)*w]})})}}return o};
 return{L,hh,map,side,body,dorsal,ventral,tails:[tail(-1),tail(1)],pect,crown,gems,cr,gill,head,scales,smile:curve([[4,12],[30,30],[62,30]]),eye:[86,-18]}})();
// ---------- Time: where each spoken line sits ----------
const CUT=[5.55,11.25,17.2,23.95],DUR=30,FPS=60;
const LINES=[[['machhli',1.75],['jal',2.32],['ki',2.66],['rani',2.96],['hai',3.5]],[['jeevan',7.0],['uska',7.69],['paani',8.09],['hai',8.57]],[['haath',12.7],['lagao,',13.04],['dar',14.9],['jayegi',15.18]],[['baahar',18.7],['nikaalo,',19.17],['mar',21.2],['jayegi',21.46]],[['machhli',25.6],['jal',26.17],['ki',26.46],['rani',26.79],['hai',27.31]]];
function blink(t,l){let v=1;for(const s of l)if(t>s&&t<s+.24)v=Math.min(v,Math.abs((t-s)/.12-1)*.94+.06);return v}
const TOUCH=13.95,SPL=CUT[3];
