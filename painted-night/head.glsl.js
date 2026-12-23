// A woman's head as a distance field, lit by a small moving golden light. Shared by every frame.
const FACE=`#version 300 es
precision highp float;out vec4 o;uniform vec2 R;uniform sampler2D BG;uniform vec3 LP;uniform float LI,YAW,PIT,ROL,OPEN,SMILE,T,BR;uniform vec2 GAZE;uniform float ZM,G,AGE,MO,LOOK,HAT,RNG,MOU,GLS,SCF,STB,MOT,BIN,SHW;uniform vec3 COL,COL2,SKN;uniform vec2 PAN;
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float sx(float a,float b,float k){return -sm(-a,-b,k);}
float el(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r1,r2,h);}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
const vec3 PV=vec3(0.,-.72,-.12);
vec3 hd(vec3 p){p-=PV;p.xy=rt(ROL)*p.xy;p.xz=rt(YAW)*p.xz;p.yz=rt(PIT)*p.yz;return p+PV;}
const vec3 EC=vec3(.262,.05,.565);
float lidU(float x){return mix(-.030,.052,OPEN)*(1.-pow(abs(x)/.165,2.2))+.10*x+.004;}
float lidL(float x){return -.034*(1.-pow(abs(x)/.165,2.))+.10*x-.004+.008*SMILE;}
float skin(vec3 p){vec3 q=vec3(abs(p.x),p.yz);
 float d=el(p-vec3(0.,.30,-.14),vec3(.70,.76,.82));
 d=sm(d,el(p-vec3(0.,-.06,.16),vec3(mix(.515,.56,G),.70,.56)),.18);
 d=sm(d,el(p-vec3(0.,-.60-.035*MO,.35),vec3(mix(.155,.24,G),.17,.23)),mix(.26,.24,G));d=sm(d,el(q-vec3(.34,-.42,.08),vec3(mix(.10,.17,G),.15,.22)),mix(.02,.20,G));
 d=sm(d,el(q-vec3(.30,-.17+.02*SMILE,.42),vec3(mix(.205,.20,G),.17,.22)),.18);
 d=sm(d,cap(q,vec3(.10,.185,.625+.03*G),vec3(.40,.19,.47+.02*G),.045+.012*G,.035),.16);
 d=sx(d,-el(q-vec3(.262,.06,.80),vec3(.165,.085,.13)),.13);
 // nose
 float g1=1.+.22*G;float n=cap(p,vec3(0.,.12,.655),vec3(0.,-.17,.83+.03*G),.035*g1,.055*g1);n=sm(n,length(p-vec3(0.,-.205,.835+.02*G))-.066*g1,.05);n=sm(n,el(q-vec3(.068*g1,-.222,.765),vec3(.045,.042,.06)*g1),.045);
 d=sm(d,n,.085);
 d=sx(d,-el(q-vec3(.036,-.268,.80),vec3(.024,.018,.04)),.02);
 // mouth: soft muzzle, lips with a bow, a crease between them, corners lift with the smile
 float w=.165+.03*SMILE-.03*MO,up=q.x*q.x*(2.1*SMILE)-.045;vec3 m=vec3(q.x,p.y-up,p.z+q.x*q.x*1.1);float lo=.055*MO;
 d=sm(d,el(p-vec3(0.,-.44,.59),vec3(.18,.13,.13)),.12);
 float ul=el(m-vec3(.045,-.372,.735),vec3(w*.72,.030-.008*G,.05));ul=sx(ul,-(length(m.xy-vec2(0.,-.325))-.022),.03);
 float ll=el(m-vec3(0.,-.427-lo,.728-.015*MO),vec3(w*.74,.040-.006*G,.056));
 d=sm(d,ul,.03);d=sm(d,ll,.035);
 d=sx(d,-cap(m,vec3(0.,-.396,.80),vec3(w,-.392,.79),.012,.004),.022);d=sx(d,-(MO>.02?el(m-vec3(0.,-.396-lo*.5,.76),vec3(w*.80,.008+lo*.62,.13)):1.),.02);
 d=sx(d,-el(p-vec3(0.,-.325,.775),vec3(.018,.04,.03)),.03);if(MOU>.5){d=sm(d,el(vec3(q.x,p.y+.345+q.x*q.x*1.6,p.z+q.x*q.x*1.)-vec3(.0,0.,.755),vec3(.20,.040,.055))-.006*sin(q.x*90.),.02);}
 // eyelids
 vec3 e=q-EC;float sh=abs(length(e)-.146)-.010,ex=min(e.y-lidL(e.x),lidU(e.x)-e.y);float lid=max(sh,ex);lid=max(lid,-e.z);
 float hole=max(length(e)-.150,ex*-1.);d=max(d,-max(hole,-.0-e.z+.02));d=sm(d,lid,.030);
 // ear
 d=sm(d,el(q-vec3(.66,-.02,-.06),vec3(.06,.17,.11)),.05);
 return d;}
float neck(vec3 p,vec3 h){float g=mix(.235,.30,G);float d=cap(h,vec3(0.,-.38,-.12),vec3(0.,-.85,-.20),g+.03,g);p=(p-vec3(0.,.17,0.))/1.10;d=sm(d,cap(p,vec3(0.,-.85,-.22),vec3(0.,-1.25,-.28),g,g+.05),.15);d=sm(d,el(p-vec3(0.,-1.72,-.32),vec3(.92+.20*G,.50,.40)),.26);return d;}
float hairS(vec3 h){vec3 q=vec3(abs(h.x),h.yz);float a=atan(h.x,h.z+.1);float w=.012*sin(q.x*46.+h.y*9.+sin(h.y*5.)*2.)+.006*sin(h.y*21.+q.x*80.);
 if(G>.5){float r0=LOOK>.5?-.02:.05;w+=LOOK>.5?0.:.030*sin(h.x*9.+h.z*6.)*sin(h.y*8.+h.x*4.+1.);float d=el(h-vec3(.02,.40,-.16),vec3(.735+r0,.735+r0*1.3,.82+r0))-w;float f=el(q-vec3(0.,-.17-.0*LOOK,.66),vec3(.585+.05*LOOK,.80+.10*LOOK,.64));d=sx(d,-f,.05);d=sx(d,-(h.y+.16+.5*max(-h.z,0.)*-.6),.04);d=max(d,-el(q-vec3(.70,-.06,.0),vec3(.12,.24,.16)));
  if(LOOK<.5){d=sm(d,el(h-vec3(.16,.80,.46),vec3(.42,.17,.26))-w,.12);d=sm(d,el(h-vec3(-.28,.74,.42),vec3(.26,.15,.24))-w,.10);}return d;}
 float d=el(h-vec3(0.,.33,-.17),vec3(.755,.80,.90))-w;
 float f=el(q-vec3(.0,-.20,.70),vec3(.575,.86,.66));d=sx(d,-f,.05);d+=.028*exp(-abs(h.x)*26.)*step(.0,h.z);
 // side locks behind the cheeks, gathered low
 d=sm(d,cap(q,vec3(.57,.10,.0),vec3(.50,-.50,-.30),.13,.10)-w,.14);
 d=sm(d,el(h-vec3(0.,-.38,-.72),vec3(.44,.36,.34))-w,.15);return d;}
float braid(vec3 p){float d=9.;for(int i=0;i<13;i++){float u=float(i)/12.;vec3 c=vec3(mix(-.46,-.38,u)-.10*sin(u*3.1),mix(-.45,-2.2,u),mix(-.22,.36,min(u*2.,1.))+.02*sin(T*1.3+u*3.));float s=mod(float(i),2.)*2.-1.;vec3 q=p-c;q.xy=rt(s*.55)*q.xy;d=sm(d,el(q,vec3(.135,.12,.11)*(1.-.25*u))-.008*sin(q.x*70.+q.y*50.*s),.02);}return d;}
float cloth(vec3 p){p=(p-vec3(0.,.17,0.))/1.10;float d=el(p-vec3(0.,-1.80,-.32),vec3(1.02+.16*G,.60,.52));d=sm(d,el(p-vec3(0.,-2.75,-.30),vec3(1.10+.14*G,1.35,.55)),.2);float a=dot(p.xy,normalize(vec2(G>.5?.1:.75,.66)));float f=.012*sin(a*mix(26.,9.,G)+sin(p.y*4.+p.x*3.)*1.4)+.006*(1.-.75*G)*sin(a*61.);d-=f;
 float nk=length((p-vec3(0.,-1.02,.16))*vec3(1.,mix(.95,1.25,G),.42))-mix(.44,.36,G);d=sx(d,-nk,.03);return d;}
float scarf(vec3 p){p=(p-vec3(0.,.17,0.))/1.10;vec3 q=vec3(abs(p.x),p.yz);float d=cap(q,vec3(.33,-1.0,-.30),vec3(.34,-1.36,.12),.10,.12);d=sm(d,cap(q,vec3(.34,-1.36,.12),vec3(.30,-2.4,.26),.13,.14),.08);return d-.010*sin(p.y*40.+q.x*20.);}
float glass(vec3 h){vec3 q=vec3(abs(h.x),h.yz);vec3 e=q-vec3(.262,.03,.80);e.z+=e.x*.35;float d=length(vec2(length(e.xy*vec2(1.,1.12))-.165,e.z))-.013;d=min(d,cap(q,vec3(.0,.055,.835),vec3(.105,.05,.83),.011,.011));d=min(d,cap(q,vec3(.42,.05,.745),vec3(.66,.06,.05),.011,.011));return d;}
float hat(vec3 h){vec3 q=vec3(abs(h.x),h.yz);if(HAT<1.5||HAT>2.5){float a=atan(h.x,h.z+.15);float d=el(h-vec3(0.,.56,-.14),vec3(.87,.47,.98));float w=sin((h.y*1.0+sin(a*1.+.6)*.16)*30.);d-=.026*w*smoothstep(1.02,.7,h.y);d=sx(d,-(h.y-.30-.10*h.z+.05*sin(a*2.)),.05);d=sm(d,el(h-vec3(.50,.62,.42),vec3(.24,.15,.20))-.012*sin(h.x*40.),.10);return d;}
 float d=el(h-vec3(0.,.50,-.14),vec3(.83,.66,.95));d=sx(d,-(h.y-.27),.02);vec3 b=h-vec3(0.,.36-.10*h.z*.5,-.06);float br=max(abs(b.y+dot(b.xz,b.xz)*.09)-.022,length(b.xz*vec2(1.,.86))-1.12);d=sm(d,br,.05);d=sm(d,el(h-vec3(0.,.40,-.10),vec3(.875,.07,.985)),.02);return d;}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 map(vec3 p){vec3 h=hd(p);vec2 r=vec2(1e3,0.);float hb=length(h-vec3(0.,.02,0.))-1.25;
 float s=neck(p,h);if(hb<.25){s=sm(s,skin(h),.10);vec3 q=vec3(abs(h.x),h.yz);r=U(r,vec2(length(q-EC)-.135,2.));r=U(r,vec2(HAT>.5?max(hairS(h),h.y-.34):hairS(h),3.));if(HAT>.5)r=U(r,vec2(hat(h),7.));if(RNG>.5)r=U(r,vec2(length(vec2(length((q-vec3(.70,-.26,-.02)).xy)-.062,q.z+.02))-.014,5.));if(G>.5){if(GLS>.5)r=U(r,vec2(glass(h),5.));}else{vec3 j=q-vec3(.635,-.24,.04);r=U(r,vec2(sm(length(j)-.030,sm(el(j-vec3(0.,-.085,0.),vec3(.060,.045,.060)),length(j-vec3(0.,-.145,0.))-.018,.02),.012),5.));}}else r=U(r,vec2(hb,3.));
 r=U(r,vec2(s,1.));if(G<.5)r=U(r,vec2(braid(p),3.));if(SCF>.5)r=U(r,vec2(scarf(p),6.));r=U(r,vec2(cloth(p),4.));
 return r;}
vec3 nrm(vec3 p){vec2 e=vec2(.0025,-.0025);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float shd(vec3 p,vec3 l,float D){float r=1.,t=.03;for(int i=0;i<26;i++){float d=map(p+l*t).x;r=min(r,9.*d/t+.06);t+=clamp(d,.02,.16);if(r<.01||t>D)break;}return clamp(r,0.,1.);}
float seg2(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
void main(){vec2 fc=gl_FragCoord.xy/R,uv=(gl_FragCoord.xy-.5*R)/R.y*4.2*ZM+PAN;vec3 ro=vec3(uv*.80,9.),rd=normalize(vec3(uv*.2/9.,-1.));vec3 bg=texture(BG,fc).rgb;float t=7.4,m=0.;vec2 h;bool hit=false;for(int i=0;i<110;i++){h=map(ro+rd*t);if(h.x<.0012){hit=true;m=h.y;break;}t+=h.x*.82;if(t>11.4)break;}
 if(!hit){o=vec4(bg,1.);return;}
 vec3 p=ro+rd*t,n=nrm(p),q=hd(p);vec2 ax=vec2(abs(q.x),q.y);vec3 a=vec3(.62,.36,.22);float gl=.0,sp=22.,wr=.30;vec3 wp=p;if(m==4.||m==6.)p=(p-vec3(0.,.17,0.))/1.10;
 if(m==1.){a=mix(vec3(.70,.385,.235),vec3(.60,.315,.185),G)*SKN;float f=step(-.9,q.y);
  a=mix(a,vec3(.80,.27,.18),.50*f*(1.-.6*G)*exp(-pow(length((ax-vec2(.33,-.17))*vec2(1.,1.25))/.155,2.)));a=mix(a,vec3(.80,.29,.19),.38*f*exp(-pow(length(q-vec3(0.,-.21,.86))/.09,2.)));a=mix(a,vec3(.46,.22,.17),.45*exp(-pow(length((ax-vec2(.262,.075))*vec2(1.,1.5))/.13,2.))*step(0.,q.z));
  float w=.165+.03*SMILE-.03*MO,cy=q.y-q.x*q.x*2.1*SMILE+.045;float lo=.055*MO;float xx=clamp(ax.x/w,0.,1.);float ub=-.343-.012*exp(-pow(ax.x/.018,2.))+.006*exp(-pow((ax.x-.035)/.022,2.))-.046*xx*xx,lb=-.468-lo*1.1+(.066+lo)*xx*xx;
  if(q.z>.5){float lp=smoothstep(.007,-.004,cy-ub)*smoothstep(-.007,.005,cy-lb)*smoothstep(1.,.93,ax.x/w);a=mix(a,mix(cy>-.394?vec3(.50,.10,.10):vec3(.66,.15,.13),vec3(.52,.23,.17),G),lp*mix(.92,.75,G));gl+=lp*.35*(1.-G);float mc=-.396-lo*.5,mh=.0045+lo*.60*(1.-xx*xx);float mi=smoothstep(mh+.004,mh-.002,abs(cy-mc))*smoothstep(1.04,.90,ax.x/w);a=mix(a,vec3(.10,.015,.02),mi*.96);a=mix(a,vec3(.62,.56,.50),mi*smoothstep(.003,.010,cy-(mc+mh-.022*step(.01,lo)))*step(.012,lo)*smoothstep(.8,.6,xx));
   // brows, lash line, crease
   float bx=(ax.x-.09)/.33;float by=.182+.060*sin(clamp(bx,0.,1.)*2.35)-.030*bx+BR*.02;float bt=mix(.024,.006,clamp(bx,0.,1.))*(1.+.55*G);float b=smoothstep(bt+.010,bt-.004,abs(q.y-by))*smoothstep(-.06,.06,bx)*smoothstep(1.04,.86,bx);a=mix(a,mix(vec3(.055,.028,.025),vec3(.42,.40,.38),AGE),b*.88);
   vec2 e=ax-EC.xy;float lu=lidU(e.x);if(abs(e.x)<.178){float la=smoothstep(.017+.010*smoothstep(-.02,.15,e.x),.003,abs(e.y-lu-.006));a=mix(a,vec3(.035,.018,.02),la*smoothstep(.178,.150,abs(e.x)));a=mix(a,vec3(.34,.13,.10),.55*smoothstep(.010,.001,abs(e.y-lu-.046))*smoothstep(.17,.08,abs(e.x)));a=mix(a,vec3(.10,.04,.04),.65*smoothstep(.010,.002,abs(e.y-lidL(e.x)+.004))*smoothstep(.17,.13,abs(e.x)));}
   if(G<.5)a=mix(a,vec3(.035,.018,.02),smoothstep(.013,.004,seg2(e,vec2(.140,.024),vec2(.186,.045))));
   if(BIN>.5)a=mix(a,vec3(.78,.03,.05),smoothstep(.034,.027,length(q.xy-vec2(0.,.235))));if(G>.5){float st=(1.-smoothstep(-.50,-.22,q.y+abs(q.x)*-.35+.05))*smoothstep(-.1,.2,q.z);a=mix(a,mix(vec3(.16,.10,.09),vec3(.50,.40,.34),AGE),st*mix(.30,.25,AGE)*STB*(1.-lp));if(MOU>.5)a=mix(a,mix(vec3(.10,.055,.035),vec3(.60,.58,.55),AGE)*(.65+.35*ns(vec2(q.x*70.,q.y*12.))),smoothstep(.052,.036,abs(q.y+.345+q.x*q.x*1.6))*smoothstep(.215,.185,ax.x));a=mix(a,vec3(.36,.16,.11),AGE*.5*smoothstep(.010,.003,abs(q.y-.36-.02*sin(q.x*9.)))*smoothstep(.36,.2,ax.x));a=mix(a,vec3(.36,.16,.11),AGE*.5*smoothstep(.010,.003,abs(q.y-.43-.02*sin(q.x*8.+1.)))*smoothstep(.32,.18,ax.x));a=mix(a,vec3(.38,.16,.11),AGE*.55*smoothstep(.013,.003,seg2(ax,vec2(.135,-.25),vec2(.235,-.42))));}a=mix(a,vec3(.12,.03,.03),.85*smoothstep(.026,.012,length((ax-vec2(.036,-.262))*vec2(1.,1.5)))*step(.74,q.z));}
 }else if(m==2.){vec3 e=vec3(abs(q.x),q.yz)-EC;vec2 g=e.xy-vec2(GAZE.x*sign(q.x),GAZE.y);float r=length(g);a=mix(vec3(.80,.74,.68),vec3(.62,.36,.30),smoothstep(.07,.14,abs(e.x)));a=mix(a,mix(vec3(.30,.13,.05),vec3(.07,.03,.02),smoothstep(.03,.062,r)),smoothstep(.066,.058,r));a=mix(a,vec3(.01),smoothstep(.030,.024,r));a*=mix(.45,1.,smoothstep(.0,.045,lidU(e.x)-e.y));gl=1.2;sp=160.;wr=.1;
 }else if(m==3.){float s=ns(vec2(q.x*30.+q.y*6.,q.y*5.));a=mix(vec3(.030,.019,.022),vec3(.115,.052,.032),s*s);a=mix(a,mix(vec3(.34,.33,.33),vec3(.80,.77,.72),s),AGE);gl=.38;sp=16.;wr=.12;
 }else if(m==6.){a=vec3(.74,.68,.60);float v=fract(p.y*1.6);vec2 g=abs(fract(vec2(p.x*14.,p.y*14.))-.5);a=mix(a,vec3(.60,.04,.05),step(.72,v)*step(g.x+g.y,.42)+step(abs(v-.70),.02)+step(.975,v));gl=.1;}
 else if(m==4.&&G>.5){a=COL;a*=.85+.3*ns(p.xy*vec2(40.,9.));float pl=abs(p.x);a=mix(a,COL2,smoothstep(.012,.005,abs(pl-.055))*step(.0,p.z)*(1.-SHW));gl=.1;sp=9.;if(SHW>.5){float e=dot(p.xy-vec2(.10,-1.55),normalize(vec2(-.80,-.62)))+.02*sin(p.y*9.);if(e<0.){a=vec3(.60,.315,.185)*SKN*(.92+.16*ns(p.xy*9.));m=1.;}else{a*=.80+.20*sin(e*24.+p.y*2.);a=mix(a,COL2,smoothstep(.0,.01,e-.05)*smoothstep(.13,.12,e));a=mix(a,vec3(.1,.05,.04),smoothstep(.02,.0,e)*.6);}}}
 else if(m==4.){a=COL;float u=dot(p.xy,normalize(vec2(.75,.66))),v=dot(p.xy,normalize(vec2(-.66,.75)));float nk=length((p-vec3(0.,-1.02,.16))*vec3(1.,.95,.42))-.44;float bd=smoothstep(.150,.140,nk);vec2 c=vec2(atan(p.x,-(p.y+1.02))*9.,nk*13.);vec2 k=abs(fract(c)-.5);float dm=step(k.x+k.y,.36)-step(k.x+k.y,.17);a=mix(a,mix(COL2,vec3(.82,.55,.20),dm*MOT),bd);vec2 g=abs(fract(vec2(u,v)*3.6)-.5);float mt=step(g.x+g.y,.17)-step(g.x+g.y,.07)+step(max(abs(g.x-.0),abs(g.y-.0)),.02);a=mix(a,vec3(.58,.06,.06),clamp(mt,0.,1.)*(1.-bd)*.85*MOT);gl=.12;sp=10.;}
 else if(m==7.){if(HAT>1.5&&HAT<2.5){a=vec3(.62,.54,.38);a=mix(a,vec3(.30,.22,.12),step(abs(q.y-.40),.05)*step(.8,length(q.xz)));}else{a=HAT>2.5?vec3(.50,.05,.05):vec3(.74,.66,.52);a*=.72+.28*smoothstep(-.6,.6,sin((q.y+sin(atan(q.x,q.z+.15)+.6)*.16)*30.));}a*=.85+.3*ns(q.xy*vec2(30.,60.));gl=.1;}
 else if(m==5.){a=vec3(.85,.50,.12);gl=2.2;sp=30.;}
 p=wp;vec3 L=LP-p;float D=length(L);L/=D;float s=shd(p+n*.012,L,D);float nd=dot(n,L);float at=LI/(.35+D*D);vec3 V=-rd,H=normalize(L+V);
 vec3 warm=vec3(1.,.55,.19);float df=clamp((nd+wr)/(1.+wr),0.,1.);float sk=m==1.?1.:0.;
 vec3 lit=warm*at*(df*mix(.30,1.,s));lit+=sk*vec3(.55,.10,.03)*at*.42*smoothstep(-.35,.15,nd)*smoothstep(.5,.0,nd);
 vec3 ML=normalize(vec3(-.75,.55,-.25));float rim=pow(1.-clamp(dot(n,V),0.,1.),2.2);lit+=vec3(.16,.32,.62)*(clamp(dot(n,ML)+.10,0.,1.)*.46+rim*clamp(dot(n,ML)+.7,0.,1.)*1.5);
 float ao=clamp(map(p+n*.10).x/.10,0.,1.)*.6+clamp(map(p+n*.03).x/.03,0.,1.)*.4;lit+=vec3(.048,.074,.160)*(.6+.4*n.y)*.72;lit+=vec3(.10,.052,.03)*clamp(-n.y*.5+.5,0.,1.)*LI*.16;lit*=mix(.38,1.,ao);
 vec3 c=a*lit*2.35;c+=warm*at*gl*pow(clamp(dot(n,H),0.,1.),sp)*mix(.2,1.,s)*(m==2.?1.3:.55);if(m==1.)c+=warm*at*.10*pow(clamp(dot(n,H),0.,1.),26.)*s;
 if(m==3.)c+=warm*at*.10*pow(1.-abs(dot(normalize(cross(n,vec3(.3,1.,.1))),H)),5.)*s;
 c=c/(1.+c*.55);c=pow(max(c,0.),vec3(1./2.05));o=vec4(c,1.);}`;
