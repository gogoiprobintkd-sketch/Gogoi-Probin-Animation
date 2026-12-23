// Hand, brass bowl and diya, modelled as distance fields and lit in a shader. Draws a transparent layer with its own floor shadow.
const H3=(()=>{let gl,pr,cv,U={};
const FS=`#version 300 es
precision highp float;out vec4 o;uniform vec2 R,C;uniform float S,A,Z,K,F,P,Q,M;uniform vec3 PC;
mat3 X;
float cap(vec3 p,vec3 a,vec3 b,float r,float q){vec3 e=p-a,d=b-a;float h=clamp(dot(e,d)/dot(d,d),0.,1.);return length(e-d*h)-mix(r,q,h);}
float smn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float nail(vec3 p,vec3 c,vec3 a,vec3 n,vec3 r){n=normalize(n-a*dot(n,a));vec3 s=cross(a,n);p-=c;vec3 q=vec3(dot(p,s),dot(p,a),dot(p,n));q.z+=q.x*q.x*.75+q.y*q.y*.12;q=abs(q)-r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.1;}
vec3 I0,I1,I2,I3,M0,M1,M2,M3,G0,G1,G2,G3,L0,L1,L2,L3,T0,T1,T2,T3,W;
void joints(){W=mix(vec3(2.7,-16.2,5.2),vec3(2.7,-16.,2.9),P);I0=mix(vec3(.9,-7.4,5.3),vec3(1.0,-7.4,2.5),P);I1=mix(vec3(.75,-3.7,5.75),vec3(.55,-3.4,2.2),P);I2=mix(vec3(.4,-1.55,3.7),vec3(.35,-1.0,1.55),P);I3=mix(vec3(.12,-.3,1.65),vec3(.25,1.0,1.05),P);M0=mix(vec3(2.85,-7.5,5.55),vec3(2.9,-7.4,2.7),P);M1=mix(vec3(2.55,-3.3,5.65),vec3(2.85,-2.9,2.35),P);M2=mix(vec3(1.9,-1.35,3.6),vec3(2.85,-.3,1.6),P);M3=mix(vec3(1.15,-.55,1.7),vec3(2.85,1.9,1.05),P);G0=mix(vec3(4.7,-8.1,5.1),vec3(4.7,-7.9,2.5),P);G1=mix(vec3(4.75,-4.5,4.9),vec3(5.1,-3.9,2.15),P);G2=mix(vec3(4.35,-3.1,2.9),vec3(5.3,-1.6,1.5),P);G3=mix(vec3(3.6,-3.6,1.5),vec3(5.4,.4,1.0),P);L0=mix(vec3(6.3,-9.2,4.5),vec3(6.3,-9.0,2.2),P);L1=mix(vec3(6.75,-6.2,4.3),vec3(7.1,-5.9,1.85),P);L2=mix(vec3(6.45,-5.,2.7),vec3(7.6,-4.1,1.3),P);L3=mix(vec3(5.7,-5.3,1.7),vec3(7.95,-2.5,.9),P);T0=mix(vec3(.9,-13.6,4.6),vec3(.7,-13.4,2.4),P);T1=mix(vec3(-1.7,-9.2,3.9),vec3(-1.9,-9.7,1.8),P);T2=mix(vec3(-1.95,-4.9,3.3),vec3(-3.6,-6.6,1.4),P);T3=mix(vec3(-.62,-.95,1.65),vec3(-4.5,-3.9,1.1),P);}
float skin(vec3 p){
 float i=smn(cap(p,I0,I1,.98,.84),cap(p,I1,I2,.82,.7),.25);i=smn(i,cap(p,I2,I3,.7,.55),.25);
 float m=smn(cap(p,M0,M1,1.,.86),cap(p,M1,M2,.84,.72),.25);m=smn(m,cap(p,M2,M3,.72,.56),.25);
 float g=smn(cap(p,G0,G1,.95,.82),cap(p,G1,G2,.8,.7),.25);g=smn(g,cap(p,G2,G3,.7,.55),.25);
 float l=smn(cap(p,L0,L1,.82,.68),cap(p,L1,L2,.66,.58),.22);l=smn(l,cap(p,L2,L3,.58,.46),.22);
 float t=smn(cap(p,T0,T1,1.55,1.12),cap(p,T1,T2,1.05,.86),.5);t=smn(t,cap(p,T2,T3,.9,.6),.3);
 float b=cap(p,W+vec3(-1.,1.,-.2),I0+vec3(0,-.2,-.4),1.5,1.02);b=smn(b,cap(p,W+vec3(0,1.,0),M0+vec3(0,-.2,-.45),1.6,1.05),1.1);b=smn(b,cap(p,W+vec3(.4,1.,-.1),G0+vec3(0,-.2,-.4),1.6,1.),1.1);b=smn(b,cap(p,W+vec3(1.,1.,-.4),L0+vec3(-.1,-.2,-.4),1.45,.9),1.1);
 vec3 q=p;q.z=(q.z-W.z)*1.25+W.z;float f=cap(q,W,vec3(3.3,-84.,W.z+.8),2.05,5.2)*.85;f=min(f,1e3);b=smn(b,f,1.8);
 float te=min(min(cap(p,I0+vec3(.05,-.3,.85),W+vec3(-.6,1.5,1.35),.12,.05),cap(p,M0+vec3(0,-.3,.85),W+vec3(0,1.5,1.45),.12,.05)),cap(p,G0+vec3(-.1,-.3,.85),W+vec3(.6,1.5,1.35),.1,.05));b=smn(b,te+.3,.9);
 float d=smn(b,t,1.5);d=smn(d,i,.75);d=smn(d,m,.75);d=smn(d,g,.75);d=smn(d,l,.7);
 return d;}
vec2 un(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 hand(vec3 p){vec2 r=vec2(skin(p),1.);
 vec3 a=normalize(I3-I2),n=mix(vec3(-.05,.86,.5),vec3(0,.3,1),P);r=un(r,vec2(nail(p,I3-a*.3+n*.52,a,n,vec3(.3,.42,.01)),2.));
 a=normalize(T3-T2);n=mix(vec3(-.55,.1,.8),vec3(-.2,.1,1),P);r=un(r,vec2(nail(p,mix(vec3(-1.12,-1.75,2.62),T3-a*.35+n*.5,P),a,n,vec3(.38,.55,.01)),2.));
 a=normalize(M3-M2);n=mix(vec3(-.05,.86,.5),vec3(0,.3,1),P);r=un(r,vec2(nail(p,M3-a*.3+n*.52,a,n,vec3(.3,.42,.01)),2.));
 if(P>.3){a=normalize(G3-G2);r=un(r,vec2(nail(p,G3-a*.3+n*.5,a,n,vec3(.28,.4,.01)),2.));a=normalize(L3-L2);r=un(r,vec2(nail(p,L3-a*.25+n*.42,a,n,vec3(.23,.33,.01)),2.));}
 for(int k=0;k<9;k++){float y=-18.3-float(k)*.62;bool G=k==0||k==4||k==8;vec3 q=p-vec3(2.75,y-(G?.0:.0),W.z+.05);q.y+=q.x*.05*sin(float(k)*2.1);q.z*=1.18;float R0=2.62+float(k)*.055,w=G?.27:.19;float an=atan(q.z,q.x);if(G)w+=.05*sin(an*26.);
  r=un(r,vec2((length(vec2(length(q.xz)-R0,q.y))-w)*.82,G?4.:(k%2==1?5.:6.)));}
 vec3 q=p-mix(vec3(4.73,-6.4,5.02),vec3(4.9,-6.1,2.35),P);r=un(r,vec2(length(vec2(length(q.xz)-.93,q.y))-.13,4.));r=un(r,vec2(length(q-vec3(0,0,1.05))-.3,7.));
 return r;}
vec2 bowl(vec3 p){float r=length(p.xy);float s=abs(length(p-vec3(0,0,4.6))-4.6)-.16;s=max(s,p.z-3.7);float an=atan(p.y,p.x);float rim=length(vec2(r-4.5,p.z-3.7))-.24-.035*sin(an*40.);vec2 b=vec2(min(s,rim),4.);
 float h=3.05+1.5*exp(-r*r*.16)+.16*(ns(p.xy*1.7)-.5)+.05*ns(p.xy*9.)-.75*exp(-dot(p.xy-vec2(1.6,-1.3),p.xy-vec2(1.6,-1.3))*1.1);return un(b,vec2(max((p.z-h)*.6,length(p-vec3(0,0,4.6))-4.5),8.));}
vec2 diya(vec3 p){float r=length(p.xy),an=atan(p.y,p.x);vec3 q=p;q.x*=1.-.17*smoothstep(0.,3.,p.x);r=length(q.xy);float s=abs(length(vec3(q.xy,p.z-3.)*vec3(1,1,1.15))-3.05)-.2;s=max(s,p.z-2.)*.8;float d=length(vec2(r-2.86,p.z-2.))-.27;vec2 b=vec2(min(s,d*.8),9.);
 b=un(b,vec2(max(p.z-1.55,length(vec3(q.xy,p.z-3.)*vec3(1,1,1.15))-3.)*.8,10.));b=un(b,vec2(cap(p,vec3(.3,0,1.6),vec3(3.1,0,2.35),.18,.14),11.));return b;}
vec2 map(vec3 p){p.z-=Z;p=X*p;return K<.5?hand(p):K<1.5?bowl(p):diya(p);}
vec3 nor(vec3 p){vec2 e=vec2(.012,-.012);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float shd(vec3 p,vec3 l,float k){float r=1.,t=.12;for(int i=0;i<44;i++){float d=map(p+l*t).x;r=min(r,k*d/t);t+=clamp(d,.08,1.2);if(r<.005||t>22.)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float s=0.,w=1.;for(int i=1;i<6;i++){float h=.22*float(i);s+=(h-map(p+n*h).x)*w;w*=.72;}return clamp(1.-.42*s,0.,1.);}
vec3 env(vec3 r){float s=smoothstep(-.2,1.,r.z);vec3 c=mix(vec3(.10,.05,.04),vec3(.95,.86,.72),s*s);c+=vec3(1.3,1.1,.85)*smoothstep(.86,.97,dot(r,normalize(vec3(-.5,.55,.95))));c*=.75+.5*ns(r.xy*3.+4.);return c;}
void main(){joints();T3+=vec3(.05,.22,.02)*Q;T2+=vec3(-.08,.10,.05)*Q;I3-=vec3(.03,.16,.0)*Q;I2+=vec3(0,-.06,.09)*Q;M3-=vec3(.02,.1,0)*Q;X=mat3(cos(A),-sin(A),0,sin(A),cos(A),0,0,0,1);
 const float s=.46,c=.888;vec3 rt=vec3(1,0,0),f=vec3(0,s,-c),u=vec3(0,c,s);vec2 q=vec2(gl_FragCoord.x-C.x,gl_FragCoord.y-(R.y-C.y))/S;
 vec3 fl=vec3(q.x,q.y/c,0);vec3 ro=fl-f*24.;float t=0.;vec2 m;bool hit=false;float mx=24./1.;
 for(int i=0;i<150&&M<1.5;i++){m=map(ro+f*t);if(m.x<.006){hit=true;break;}t+=m.x*.88;if(t>mx)break;}
 vec3 L=normalize(vec3(-.52,.5,1.05));
 if(!hit){if(M>.5&&M<1.5){o=vec4(0);return;}float h=shd(fl+vec3(0,0,.02),L,5.);float a=ao(fl,vec3(0,0,1));o=vec4(0,0,0,clamp((1.-h)*.62+(1.-a)*.3,0.,.86));return;}
 vec3 p=ro+f*t,n=nor(p),v=-f,l=p;l.z-=Z;l=X*l;float id=m.y;vec3 al,nn=n;float sp=.25,gl=24.;
 if(id<1.5){al=vec3(.43,.205,.105);al*=.93+.16*ns(l.xy*1.3);
  float kn=exp(-pow(length(l-(I1+vec3(0,0,.75)))/.75,2.))+exp(-pow(length(l-(M1+vec3(0,0,.75)))/.75,2.))+exp(-pow(length(l-(G1+vec3(0,0,.7)))/.7,2.))+exp(-pow(length(l-(L1+vec3(0,0,.6)))/.6,2.))+exp(-pow(length(l-(T2+vec3(-.25,0,.8)))/.8,2.));
  al*=1.-kn*(.16+.3*smoothstep(.55,.95,sin(l.y*13.+sin(l.x*3.)*.7)));
  float pk=0.;pk+=smoothstep(3.2,1.4,l.z)*smoothstep(-3.,0.,l.y);al=mix(al,vec3(.74,.36,.24),.45*clamp(pk,0.,1.));
  // alta and mehndi
  vec2 b=l.xy-vec2(3.05,-10.9);float rb=length(b),ab=atan(b.y,b.x);float me=smoothstep(.03,-.03,rb-.8);me=max(me,smoothstep(.05,-.03,abs(rb-1.18)-.06));me=max(me,smoothstep(.05,-.03,length(vec2(rb-1.62,(fract(ab/6.2832*12.)-.5)*.848))-.17));me=max(me,smoothstep(.05,-.03,length(vec2(rb-2.1,(fract(ab/6.2832*12.+.5)-.5)*1.1))-.09));
  me*=smoothstep(.2,.5,n.z);float tp=mix(smoothstep(3.55,3.35,l.z+.12*sin(l.x*9.))*smoothstep(-3.9,-3.4,l.y)*step(-.9,l.x)*step(l.x,2.9),smoothstep(.06,-.06,min(min(length(l-I3),length(l-M3)),min(length(l-G3),length(l-L3)))-1.35),step(.5,P));
  al=mix(al,vec3(.36,.075,.04),clamp(max(me*.85,tp*.78),0.,1.));
  float dst=smoothstep(2.1,.9,l.z+.7*ns(l.xy*6.))*smoothstep(-2.2,-.6,l.y)*(1.-P*.5);al=mix(al,PC,dst*.8);
  nn=normalize(n+.05*(vec3(ns(l.xy*14.),ns(l.yz*14.+7.),ns(l.xz*14.+3.))-.5));sp=.2;gl=18.;}
 else if(id<2.5){al=vec3(.55,.01,.05);sp=.75;gl=70.;}
 else if(id<4.5){al=vec3(.95,.62,.16);}
 else if(id<5.5){al=vec3(.0,.30,.09);sp=1.1;gl=90.;}
 else if(id<6.5){al=vec3(.60,.0,.06);sp=1.1;gl=90.;}
 else if(id<7.5){al=vec3(.85,.02,.12);sp=1.2;gl=90.;}
 else if(id<8.5){al=PC*(.86+.28*hs(floor(l.xy*26.)));nn=normalize(n+.5*(vec3(hs(floor(l.xy*26.)),hs(floor(l.xy*26.)+9.),.5)-.5));sp=0.;}
 else if(id<9.5){al=vec3(.50,.14,.05)*(.85+.3*ns(l.xy*4.));float an=atan(l.y,l.x);al=mix(al,vec3(1.,.86,.5),smoothstep(.35,.2,length(vec2(sin(an*9.)*.9,(l.z-2.25)*3.)))*.0);sp=.12;}
 else if(id<10.5){al=vec3(.62,.25,.005);sp=.35;gl=60.;}
 else al=vec3(.95,.88,.7);
 float df=dot(nn,L),sh=shd(p+n*.05,L,7.),a=ao(p,n);vec3 h=normalize(L+v);float sc=pow(max(dot(nn,h),0.),gl)*sp*sh;vec3 col;
 if(abs(id-4.)<.4){vec3 r=reflect(f,nn);col=al*env(r)*(.45+.55*a)*(.6+.4*sh)+al*al*max(df,0.)*sh*.5+vec3(1.,.9,.6)*pow(max(dot(nn,h),0.),60.)*sh;}
 else if(id<1.5){float w=clamp((df+.28)/1.28,0.,1.);vec3 d=mix(vec3(.55,.16,.07),vec3(1.),smoothstep(0.,.55,w*mix(.55,1.,sh)))*w*mix(.42,1.,sh);col=al*(d*1.55*vec3(1.05,1.,.93)+vec3(.27,.25,.30)*a*(.6+.4*n.z));float fr=pow(1.-max(dot(n,v),0.),3.);col+=vec3(.5,.26,.16)*fr*.28*a;col*=.45+.55*a;col+=sc*vec3(1.,.9,.8);}
 else{col=al*(max(df,0.)*sh*1.35+.34*a)*(.5+.5*a)+sc*vec3(1.,.95,.9);if(id>1.5&&id<7.6)col+=env(reflect(f,nn))*.10*al*2.;}
 if(K>1.5)col+=al*vec3(1.,.6,.2)*F*.5*max(0.,1.-length(l.xy-vec2(3.1,0))/6.);
 col=col/(1.+col*.18);o=vec4(pow(clamp(col,0.,1.),vec3(.4545*1.12)),1.);}`;
const init=(w,h)=>{cv=document.createElement('canvas');cv.width=w;cv.height=h;gl=cv.getContext('webgl2',{premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}'],[gl.FRAGMENT_SHADER,FS]]){const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));gl.attachShader(pr,q)}gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);for(const n of['R','C','S','A','Z','K','F','P','Q','M','PC'])U[n]=gl.getUniformLocation(pr,n)};
// k 0 hand, 1 bowl, 2 diya. (x,y) floor point on screen, s pixels per cm, a turn, z lift, pc powder colour (linear rgb)
let AA=2;
return{aa(v){AA=v},canvas:()=>cv,draw(ctx,o){const W=ctx.canvas.width,H=ctx.canvas.height,r=o.r||0,x0=r?Math.floor(o.x-r):0,y0=r?Math.floor(o.y-r):0,w=r?2*r:W,h=r?2*r:H;if(!cv)init(w*AA,h*AA);if(cv.width!=w*AA||cv.height!=h*AA){cv.width=w*AA;cv.height=h*AA}
 gl.viewport(0,0,w*AA,h*AA);gl.uniform2f(U.R,w*AA,h*AA);gl.uniform2f(U.C,(o.x-x0)*AA,(o.y-y0)*AA);gl.uniform1f(U.S,o.s*AA);gl.uniform1f(U.A,o.a||0);gl.uniform1f(U.Z,o.z||0);gl.uniform1f(U.K,o.k||0);gl.uniform1f(U.F,o.f||0);gl.uniform1f(U.P,o.p||0);gl.uniform1f(U.Q,o.q||0);gl.uniform1f(U.M,o.m||0);gl.uniform3f(U.PC,...(o.pc||[.9,.9,.88]));
 gl.enable(gl.SCISSOR_TEST);const T=180;for(let y=0;y<h*AA;y+=T)for(let x=0;x<w*AA;x+=T){gl.scissor(x,y,T,T);gl.drawArrays(gl.TRIANGLES,0,3);if(x%720==0)gl.finish()}
 ctx.drawImage(cv,x0,y0,w,h)}}})();
