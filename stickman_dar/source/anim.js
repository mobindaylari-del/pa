// «در» — everybody pushes; the door opens when one of them pulls. Pure function of time t.
const W=1080,H=1920,FPS=30,DUR=16.4,TH=84,SH=84,TORSO=106,UA=54,FA=54,HR=29;
const EYE=790,HZN=555,F=900;                         // perspective: eye height, horizon, focal
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,mixp=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
const ss=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)};
const tr=(x,r=.16)=>{x=cl(x);const A=1-r;return(x<r?x*x/(2*r):x<1-r?x-r/2:A-(1-x)**2/(2*r))/A};
const K=(t,k,e=ss)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][1],k[i][1],e((t-k[i-1][0])/(k[i][0]-k[i-1][0])));return k[k.length-1][1]};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const sc=z=>1/(1+z);

// ---------- wall & door geometry (floor plane x,z; the wall runs away into depth) ----------
const X0=430,wall=q=>[X0-200*q,.08+.47*q],wallX=z=>X0-200*(z-.08)/.47,HX=X0-200,HZ=.55,DW=468,DHT=560;
const T={leave:3.55,back:5.1,wind:5.35,slam:6.05,hit:6.22,go:8.0,at:9.5,grip:9.85,pull:10.25,let:12.55,rise:12.9,walk:13.45,end:15.9};
const theta=t=>t<T.let?1.1*(.25*K(t,[[T.pull,0],[T.pull+.5,1]])*cl((t-T.pull)/2.3)+.75*tr((t-T.pull)/(T.let-T.pull),.25))*1:0;
const TH1=theta(T.let-1e-4),th=t=>t<T.let?theta(t):TH1+.24*(1-Math.exp(-(t-T.let)*3.2));
function doorPt(t,r,off=0){const a=Math.atan2(-423,200)-th(t),d=[Math.cos(a),Math.sin(a)];return[HX+d[0]*r+d[1]*off,HZ+(d[1]*r-d[0]*off)/F]}
const handle=t=>doorPt(t,456,30),HANDLE_H=196;
const HEAVES=[.8,1.7,2.6,3.6,4.5];
const heave=(t,d=0)=>{let e=0;for(const h of HEAVES){const u=t-h-d;if(u>-.25&&u<.6)e+=u<0?ss(1+u/.25):(1-ss(u/.6))}return e};

// ---------- feet planted in world space ----------
function planner(c,steps){const L=[[],[]];steps.forEach(s=>L[s.f].push(s));
  L.forEach((q,f)=>{q.forEach((s,i)=>{const n=q[i+1],tm=n?(s.t1+n.t0)/2:s.t1;s.x=(s.o!==undefined?c.hx(s.at??s.t1)+s.o:c.hx(tm));s.z=c.hz(s.o!==undefined?(s.at??s.t1):tm)});q.x0=c.hx(0)+c.rest[f];q.z0=c.hz(0)});
  return(f,t)=>{let x=L[f].x0,z=L[f].z0;for(const s of L[f]){if(t<s.t0)break;if(t<s.t1){const k=(t-s.t0)/(s.t1-s.t0),m=ss(k)*.6+k*.4;return{x:mix(x,s.x,m),z:mix(z,s.z,m),l:Math.sin(Math.PI*k)*(s.h||20),air:1}}x=s.x;z=s.z}return{x,z,l:0,air:0}}}
function gait(a,b,n,f,at){const r=[],p=(b-a)/n;for(let i=0;i<n;i++){const s={f,t0:a+i*p-.02,t1:a+i*p+p*.9,h:22};if(i>=n-2){s.o=i===n-1?22:-24;s.at=at??b}r.push(s);f=1-f}return r}

const chars=[];
function pusher(o){const c={b:.5,d:0,...o};chars.push(c);
  c.x=c.on?c.on.x-138:wallX(c.z)-184;c.rest=[-78,-44];const h=T.hit+c.d;
  c.hx=t=>c.x+10*heave(t,c.d*.5)+K(t,[[T.wind,0],[T.slam-.05,-46],[T.hit,16],[T.hit+.01,16]])+(t>h?(c.end-c.x-16)*(1-(1-cl((t-h)/.85))**2.2):0)+(c.sit?K(t,[[T.rise+c.d*3,0],[T.rise+c.d*3+.9,92]]):0);
  c.hz=t=>mix(c.z,c.zEnd??c.z,ss((t-h)/.8));
  c.steps=[{f:0,t0:h+.02,t1:h+.2,h:16},{f:1,t0:h+.18,t1:h+.36,h:16},{f:0,t0:h+.34,t1:h+.52,h:16,o:c.sit?118:-22,at:h+.86},{f:1,t0:h+.5,t1:h+.7,h:14,o:c.sit?84:26,at:h+.86}];
  c.foot=planner(c,c.steps);return c}
const f1=pusher({z:.25,b:.64,end:-345,zEnd:.3,sit:1,d:.02}),f2=pusher({z:.37,b:.5,end:-235,zEnd:.58,sit:0,d:.05}),f3=pusher({z:.49,b:.4,end:-430,zEnd:.74,sit:1,d:.03});
pusher({z:.19,on:f1,b:.66,end:-500,zEnd:.12,sit:0,d:.08});pusher({z:.32,on:f2,b:.5,end:-420,zEnd:.47,sit:1,d:.1});pusher({z:.45,on:f3,b:.38,end:-560,zEnd:.62,sit:0,d:.09});
pusher({z:.27,on:chars[3],b:.5,end:-660,zEnd:.3,sit:1,d:.14});pusher({z:.4,on:chars[4],b:.38,end:-690,zEnd:.78,sit:0,d:.15});
const he={hero:1,b:1,z:.12,x:wallX(.12)-184,rest:[-78,-44],d:0};chars.push(he);
{ const B=X0-505,hp=t=>handle(t)[0]-92,hz=t=>handle(t)[1]-.04;
  he.hx=t=>t<T.leave?he.x+10*heave(t):t<T.go?mix(he.x,B,tr((t-T.leave)/(T.back-T.leave))):t<T.at?mix(B,hp(0),tr((t-T.go)/(T.at-T.go))):t<T.walk?hp(Math.min(t,T.let)):mix(hp(T.let),X0+45,tr((t-T.walk)/(T.end-T.walk)));
  he.hz=t=>t<T.leave?he.z:t<T.go?mix(he.z,-.13,tr((t-T.leave)/(T.back-T.leave))):t<T.at?mix(-.13,hz(0),tr((t-T.go)/(T.at-T.go))):t<T.walk?hz(Math.min(t,T.let)):mix(hz(T.let),.25,ss((t-T.walk)/1.7));
  he.steps=[...gait(T.leave,T.back,4,1),...gait(T.go,T.at,4,1),...gait(T.pull+.12,T.let+.05,6,1,T.let+.05),...gait(T.walk,T.end,6,1)];
  he.foot=planner(he,he.steps)}

function ik(ax,ay,bx,by,l1,l2,dir){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1e-6,m=(l1+l2)*.999;if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;dx=bx-ax;dy=by-ay;d=m}
  const a=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*dir+Math.atan2(dy,dx);return[[ax,ay],[ax+Math.cos(a)*l1,ay+Math.sin(a)*l1],[bx,by]]}
// world point (x,height,depth) -> local coordinates of a figure standing at depth z
const loc=(cam,z,x,h,z2)=>{const S=sc(z2)/sc(z);return[cam.x+(x-cam.x)*S,(EYE-h)*S-EYE]};

function pose(c,t,cam){const x=c.hx(t),z=c.hz(t),fs=[c.foot(0,t),c.foot(1,t)];const e=(a,b)=>ss((t-a)/(b-a));
  const ev=heave(t,c.d*.5),br=Math.sin(t*4.6+c.d*40);
  let lean=.70+.13*ev,hh=128-7*ev,hd=.95+.12*ev,vw=0;
  if(c.hero){
    lean=mix(lean,K(t,[[T.leave,.05],[T.pull-.35,.05],[T.pull,-.24],[T.let-.35,-.20],[T.let+.15,.0]]),e(T.leave-.45,T.leave+.1));
    hh=mix(hh,K(t,[[T.leave,172],[T.pull-.35,172],[T.pull,152],[T.let-.3,156],[T.let+.2,172]]),e(T.leave-.45,T.leave+.15));
    hd=mix(hd,K(t,[[T.leave,.05],[5.3,.05],[5.6,-.16],[6.1,-.12],[6.3,.0],[7.1,.0],[7.5,.42],[T.go+.1,.1],[T.at-.2,.1],[T.at+.1,.38],[T.pull-.1,.3],[T.pull+.3,-.1],[T.let,.0]]),e(T.leave-.45,T.leave));
    for(const[a,b]of[[T.leave,T.back],[T.go,T.at],[T.pull+.1,T.let],[T.walk,T.end+9]])vw=Math.max(vw,K(t,[[a,0],[a+.3,1],[b-.3,1],[b,0]]));
    hh-=6*vw}
  else{const h=T.hit+c.d,R=T.rise+c.d*3;
    lean=mix(lean,K(t,[[T.wind,.7],[T.slam-.08,.32],[T.hit,.98],[h+.18,-.42],[h+.55,c.sit?-.1:.2],[h+1,c.sit?-.38:.72]]),e(T.wind,T.wind+.1));
    hd=mix(hd,K(t,[[T.wind,.9],[T.slam,.5],[T.hit,1.2],[h+.2,.1],[h+1,c.sit?.35:1.25],[T.pull+.9,c.sit?.35:1.25],[T.pull+1.7,c.sit?.05:.35]]),e(T.wind,T.wind+.1));
    hh=mix(hh,K(t,[[T.wind,128],[T.slam-.08,150],[T.hit,120],[h+.2,150],[h+.5,c.sit?100:140],[h+.9,c.sit?22:150]]),e(T.wind,T.wind+.1));
    if(t>h+1){lean+=.02*br*(1-e(R,R+.8));lean=mix(lean,.02,e(R+.1,R+1))+(c.sit?.55*Math.sin(Math.PI*cl((t-R)/1)):0);hh=mix(hh,171,e(R,R+1));hd=mix(hd,.0,e(R,R+1))}}
  const ft=fs.map(f=>{const p=loc(cam,z,f.x,0,f.z);return{x:p[0],y:p[1],l:f.l,air:f.air}});
  let hy=hh;for(const f of ft){const m=(TH+SH)*.99,dx=x-f.x;hy=Math.min(hy,Math.sqrt(Math.max(300,m*m-dx*dx))+11+f.l-f.y)}
  const hip=[x,-hy],sh=[x+Math.sin(lean)*TORSO,-hy-Math.cos(lean)*TORSO],head=[sh[0]+Math.sin(hd)*(HR+13),sh[1]-Math.cos(hd)*(HR+13)];
  const n=(a,b)=>[sh[0]+a,sh[1]+b],hang=a=>n(Math.sin(a)*103,Math.cos(a)*103),sw=f=>cl((f.x-x)/75,-1,1)*.5*vw;
  let nh,fh,open=.5;
  if(c.on&&t<T.hit+c.d+.4){const p=pose(c.on,Math.min(t,T.hit),cam),q=mixp(p.sh,p.hip,.22),a=(dy)=>{const S=sc(p.z)/sc(z);return[cam.x+(q[0]-17-cam.x)*S,(EYE+q[1]+dy)*S-EYE]};nh=a(4);fh=a(26)}
  else{const wx=wallX(z)-14;nh=[wx,-212];fh=[wx,-178]}
  if(c.hero){const off=e(T.leave-.45,T.leave+.1);nh=mixp(nh,hang(-.05+sw(ft[1])),off);fh=mixp(fh,hang(.1+sw(ft[0])),off);
    nh=mixp(nh,n(40,-34),K(t,[[7.05,0],[7.45,.0],[T.go,0]]));
    const hp=handle(t),g=loc(cam,z,hp[0],HANDLE_H,hp[1]),k=K(t,[[T.at-.15,0],[T.grip,1],[T.let,1],[T.let+.45,0]]),k2=K(t,[[T.pull-.35,0],[T.pull-.05,1],[T.let-.15,1],[T.let+.4,0]]);
    nh=mixp(nh,g,k);fh=mixp(fh,[g[0]-2,g[1]+17],k2);open=Math.max(.5*(1-off),K(t,[[T.at-.2,0],[T.at+.05,1],[T.grip,0],[T.let,0],[T.let+.12,1],[T.let+.5,0]]))}
  else{const h=T.hit+c.d,w=K(t,[[T.wind,0],[T.wind+.3,1],[T.slam,1],[T.hit-.03,0]]);nh=mixp(nh,n(66,-6),w);fh=mixp(fh,n(72,14),w);
    const fl=e(h,h+.25);nh=mixp(nh,n(66,-52),fl);fh=mixp(fh,n(84,-20),fl);const dn=e(h+.4,h+.9),kn=i=>{const L=ik(...hip,ft[i].x,ft[i].y-11,TH,SH,-1);return[L[1][0]+4,L[1][1]-10]};
    nh=mixp(nh,c.sit?[x-74,-13]:kn(1),dn);fh=mixp(fh,c.sit?kn(0):kn(0),dn);const R=T.rise+c.d*3,u=e(R+.1,R+.9);nh=mixp(nh,hang(-.05),u);fh=mixp(fh,hang(.1),u);open=(t>h+.5?.35:.8)*(1-u)}
  return{x,z,hip,sh,hd:head,ft,open,L0:ik(...hip,ft[0].x,ft[0].y-11-ft[0].l,TH,SH,-1),L1:ik(...hip,ft[1].x,ft[1].y-11-ft[1].l,TH,SH,-1),A0:ik(...sh,...fh,UA,FA,1),A1:ik(...sh,...nh,UA,FA,1)}}

// ---------- camera ----------
function camera(t){let sx=0,sy=0;for(const[a,m]of[...HEAVES.map(h=>[h,3]),[T.hit,17],[T.hit+.8,4],[T.pull+.05,3]]){const d=t-a;if(d>0&&d<.6){const e=m*Math.exp(-d*8);sx+=Math.sin(d*78)*e*.7;sy+=Math.cos(d*63)*e}}
  return{x:K(t,[[0,95],[3.4,110],[5.2,-20],[6.1,-20],[7.2,-75],[8.1,-75],[9.8,60],[10.4,60],[12.6,-95],[13.6,-95],[16,-20]]),z:K(t,[[0,1.1],[3.3,1.15],[5.2,1.04],[7.2,.95],[8.2,.96],[9.8,1.17],[10.4,1.17],[12.6,.93],[14,.93],[16.2,1.03]]),fx:K(t,[[8.2,540],[9.8,640],[10.4,640],[12,540]]),fy:1130,sx,sy}}
const PX=(cam,x,h,z)=>{const s=sc(z);return[cam.fx+cam.sx+(540+(x-cam.x)*s-cam.fx)*cam.z,cam.fy+cam.sy+(HZN+(EYE-h)*s-cam.fy)*cam.z]};

// ---------- drawing ----------
const cv=document.getElementById('c'),X=cv.getContext('2d',{willReadFrequently:true});
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
const FG=mk(),B1=mk(W/2,H/2),B2=mk(W/4,H/4);let WARM=0;
const g=(v,w=WARM)=>{v=cl(v)*255;return`rgb(${v|0},${v*(1-.13*w)|0},${v*(1-.38*w)|0})`};
const amber=a=>`rgba(255,196,112,${cl(a)})`;
function line(c,p,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function limb(c,p,w,col,out){for(let i=0;i<p.length-1;i++){const s=[p[i],p[i+1]];line(c,s,w+7,out);line(c,s,w,col)}}
function leg(c,L,air,col,out){const a=L[2],toe=[a[0]+(air?20:23),a[1]+(air?7:1)];limb(c,[a,toe],19,col,out);limb(c,[L[1],L[2]],21,col,out);limb(c,[L[0],L[1]],23,col,out);line(c,[mixp(L[1],L[2],.6),a,toe],18,col)}
function hand(c,A,open,col,out){const h=A[2],a=Math.atan2(h[1]-A[1][1],h[0]-A[1][0]);if(open>.02)for(const[d,l]of[[-.95,15],[-.32,20],[.08,21],[.46,18]]){const an=a+d*open,p=[h[0]+Math.cos(an)*(4+l*open),h[1]+Math.sin(an)*(4+l*open)];line(c,[h,p],10,out);line(c,[h,p],6,col)}
  c.fillStyle=out;c.beginPath();c.arc(...h,13.5,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(...h,10.5,0,7);c.fill()}
function figure(c,p,b){const col=g(b),far=g(b*.74),out=g(.035);
  limb(c,p.A0,18,far,out);leg(c,p.L0,p.ft[0].air,far,out);leg(c,p.L1,p.ft[1].air,col,out);limb(c,[p.hip,p.sh],29,col,out);
  c.fillStyle=out;c.beginPath();c.arc(...p.hd,HR+3.5,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(...p.hd,HR,0,7);c.fill();
  limb(c,p.A1,19,col,out);hand(c,p.A1,p.open,col,out)}
function setT(c,cam,z){const s=sc(z)*cam.z,o=PX(cam,0,0,z);c.setTransform(s,0,0,s,o[0],o[1])}
function poly(c,p,fill,stroke,w){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w||3;c.stroke()}}
function lin(c,a,b,st){const q=c.createLinearGradient(...a,...b);st.forEach(s=>q.addColorStop(...s));return q}
function pool(x,y,rx,ry,a,rgb='214,218,226'){X.save();X.setTransform(rx,0,0,ry,x,y);const q=X.createRadialGradient(0,0,0,0,0,1);for(let i=0;i<=8;i++){const k=i/8;q.addColorStop(k,`rgba(${rgb},${cl(a*(1-k)**2*(1+k*1.2))})`)}X.fillStyle=q;X.fillRect(-1,-1,2,2);X.restore()}
function shadow(x,y,w,a){X.save();X.translate(x,y);X.scale(1,.2);const q=X.createRadialGradient(0,0,0,0,0,w);q.addColorStop(0,`rgba(0,0,0,${a})`);q.addColorStop(.55,`rgba(0,0,0,${a*.55})`);q.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=q;X.fillRect(-w,-w,2*w,2*w);X.restore()}
function dust(cam,x,z,h,t0,t,n,sp,a,warm){const d=t-t0;if(d<0||d>1.4)return;setT(X,cam,z);for(let i=0;i<n;i++){const q=rnd(i*3+t0),u=rnd(i*5+t0*2)-.5,k=1-Math.exp(-d*4);X.fillStyle=`rgba(${warm?'235,205,160':'200,203,210'},${a*(1-d/1.4)**2*(.4+.6*q)})`;X.beginPath();X.arc(x+u*sp*(1+k*1.6)-q*30*k,Math.min(-4,-h*rnd(i+9)-5-q*46*k+(h?120:18)*d*d),2.5+q*6*(.6+d),0,7);X.fill()}}

function wallSeg(cam,q0,q1,o){ // stone wall section, fades upward into the dark
  const HT=980,a=wall(q0),b=wall(q1);const p=(q,h)=>{const w=wall(q);return PX(cam,w[0],h,w[1])};
  const f=q=>.17*cl(1.1-Math.abs(q-.4)*.42,.12,1);
  const base=lin(X,p(q0,0),p(q1,0),[[0,g(f(q0),0)],[.5,g(f((q0+q1)/2),0)],[1,g(f(q1),0)]]);
  poly(X,[p(q0,0),p(q1,0),p(q1,HT),p(q0,HT)],base);
  X.strokeStyle='rgba(0,0,0,.42)';for(let r=0;r<10;r++){const h=r*98;X.lineWidth=2.2;X.beginPath();X.moveTo(...p(q0,h));X.lineTo(...p(q1,h));X.stroke();
    for(let q=Math.ceil(q0/.36)*.36+(r%2)*.18;q<q1;q+=.36){if(q<q0)continue;X.beginPath();X.moveTo(...p(q,h));X.lineTo(...p(q,h+98));X.stroke()}}
  const y0=p(Math.max(q0,-.2),330)[1],y1=p(Math.max(q0,-.2),900)[1];X.save();X.beginPath();[p(q0-.012,-4),p(q1+.012,-4),p(q1+.012,HT+9),p(q0-.012,HT+9)].forEach((v,i)=>i?X.lineTo(...v):X.moveTo(...v));X.clip();X.fillStyle=lin(X,[0,y0],[0,y1],[[0,'rgba(3,3,4,0)'],[1,'rgba(3,3,4,1)']]);X.fillRect(0,0,W,H);X.restore()}
function door(cam,t,o){const P=(r,h,off=0)=>{const d=doorPt(t,r,off);return PX(cam,d[0],h,d[1])};
  const flip=P(DW,200)[0]<P(0,200)[0],lit=flip?1:0;       // which face the camera sees
  const c0=lit?`rgb(${150+70*o|0},${104+48*o|0},${54+22*o|0})`:g(.44,0),c1=lit?`rgb(${92+30*o|0},${60+22*o|0},${30+10*o|0})`:g(.24,0);
  if(flip){poly(X,[P(DW,0,0),P(DW,0,18),P(DW,DHT,18),P(DW,DHT,0)],g(.2,0),g(.03,0),3)}
  poly(X,[P(0,0),P(DW,0),P(DW,DHT),P(0,DHT)],lin(X,P(0,0),P(DW,0),[[0,lit?c0:c1],[1,lit?c1:c0]]),g(.03,0),4);
  X.strokeStyle='rgba(0,0,0,.45)';X.lineWidth=2.4;for(let i=1;i<6;i++){X.beginPath();X.moveTo(...P(DW*i/6,4));X.lineTo(...P(DW*i/6,DHT-4));X.stroke()}
  for(const h of[70,DHT-110])poly(X,[P(6,h),P(DW-6,h),P(DW-6,h+34),P(6,h+34)],lit?`rgb(${70+20*o|0},46,24)`:g(.12,0),g(.03,0),2.5);
  if(!flip){const y0=P(DW,300)[1],y1=P(DW,DHT+60)[1];poly(X,[P(0,0),P(DW,0),P(DW,DHT),P(0,DHT)],lin(X,[0,y0],[0,y1],[[0,'rgba(3,3,4,0)'],[1,'rgba(3,3,4,.6)']]))}
}
function handleDraw(cam,t,o){const a=doorPt(t,456,2),b=doorPt(t,456,30),q=(d,h)=>PX(cam,d[0],h,d[1]),z=cam.z*sc(b[1]);X.lineCap='round';
  for(const[w,col]of[[17,g(.03,0)],[10,g(.62+.3*K(t,[[T.go,0],[T.at,1]]),o)]])line(X,[q(a,HANDLE_H-46),q(b,HANDLE_H-46),q(b,HANDLE_H+46),q(a,HANDLE_H+46)],w*z,col)}

const src=[X0+520,.33];                                   // light source beyond the doorway
function scene(t){const cam=camera(t),o=cl(th(t)/1.2),P=(x,h,z)=>PX(cam,x,h,z);X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.lineCap=FG.lineCap='round';X.lineJoin=FG.lineJoin='round';WARM=0;
  X.fillStyle='#030304';X.fillRect(0,0,W,H);
  // floor
  const hz=P(0,0,3)[1];X.fillStyle=lin(X,[0,hz],[0,H],[[0,'rgba(20,21,24,0)'],[.25,'rgba(26,27,30,.9)'],[.5,'rgba(30,31,34,1)'],[.85,'rgba(6,6,8,1)'],[1,'rgba(2,2,3,1)']]);X.fillRect(0,hz,W,H-hz);
  X.strokeStyle='rgba(0,0,0,.35)';for(let i=-14;i<10;i++){X.lineWidth=2;X.beginPath();X.moveTo(...P(i*190,0,-.55));X.lineTo(...P(i*190,0,2.4));X.stroke()}for(let k=0;k<11;k++){const z=-.5+k*.24;X.lineWidth=2;X.beginPath();X.moveTo(...P(-2400,0,z));X.lineTo(...P(2000,0,z));X.stroke()}
  const hp=pose(he,t,cam),hs=P(hp.x,0,hp.z),solo=K(t,[[T.leave,0],[T.back,1]]);
  const cr=P(140,0,.3);pool(cr[0],cr[1]-20,560*cam.z,230*cam.z,.13*(1-.45*o));pool(hs[0],hs[1]-15,380*cam.z,130*cam.z,(.10+.13*solo)*(1-.6*o));pool(hs[0],hs[1]-190,330,400,.035+.03*solo);
  wallSeg(cam,.999,3.4,o);
  // lintel above the door
  {const p=(q,h)=>{const w=wall(q);return P(w[0],h,w[1])};X.save();X.beginPath();[p(-.002,DHT),p(1.002,DHT),p(1.002,1000),p(-.002,1000)].forEach((v,i)=>i?X.lineTo(...v):X.moveTo(...v));X.clip();wallSeg(cam,-.01,1.01,o);X.restore()}
  const jam=[[0,0],[1,0],[1,DHT],[0,DHT]].map(([q,h])=>{const w=wall(q);return P(w[0],h,w[1])});
  if(o>0){ // doorway full of light
    const c=P(X0-100,240,.31);const q=X.createRadialGradient(...c,10,...c,520);q.addColorStop(0,'#fff6e2');q.addColorStop(.45,'#ffdca0');q.addColorStop(1,'#f0a850');poly(X,jam,q);
    // light fan on the floor, bounded by the near jamb and the moving door edge
    const E=doorPt(t,DW),A=wall(0),ray=p=>{const dx=p[0]-src[0],dz=(p[1]-src[1])*F,L=Math.hypot(dx,dz);return[p[0]+dx/L*1900,Math.max(-.62,p[1]+dz/L*1900/F)]};
    const a2=ray(A),e2=ray(E),hin=wall(1);const fl=[A,a2,...(e2[1]>-.6?[[a2[0],Math.min(e2[1],3)]]:[]),e2,E,hin].map(v=>P(v[0],0,Math.min(v[1],3)));
    const m=P(X0-90,0,.28);X.save();X.filter=`blur(${7+5*o}px)`;X.globalCompositeOperation='lighter';const f=X.createRadialGradient(...m,20,...m,1050);const s=Math.min(1,o*2.2);f.addColorStop(0,amber(.72*s));f.addColorStop(.35,amber(.34*s));f.addColorStop(1,amber(.02));poly(X,fl,f);X.restore();
  }
  const list=chars.map(c=>({c,p:c.hero?hp:pose(c,t,cam)})).sort((a,b)=>b.p.z-a.p.z);
  const expo=p=>{if(!o)return 0;const d=Math.hypot(p.x-(X0-100),(p.z-.3)*F);return cl(o*1.5)*cl(1.12-d/1250,.12,1)};
  const E0=doorPt(t,DW),behind=p=>o>.3&&p.x>-330&&p.z>E0[1]+(p.x-E0[0])/(HX-E0[0])*(HZ-E0[1]);
  const fig=(c,p)=>{const L=expo(p)*(behind(p)?.25:1);WARM=L;setT(X,cam,p.z);figure(X,p,cl(c.b+(.95-c.b)*L*.75));X.setTransform(1,0,0,1,0,0);WARM=0};
  for(const{c,p}of list)if(!c.hero&&behind(p)){const b=PX(cam,p.x,0,p.z);shadow(b[0],b[1],100,.6);fig(c,p)}
  const flipped=PX(cam,...(d=>[d[0],0,d[1]])(doorPt(t,DW)))[0]<jam[1][0];if(flipped)handleDraw(cam,t,o);
  door(cam,t,o);
  // light leaking around the closed door
  {const lk=(.5+.35*heave(t)+.1*Math.sin(t*2.1))*(1-cl(o*4))+(t>T.at?.35*(1-cl(o*4)):0);if(lk>0){X.save();X.globalCompositeOperation='lighter';for(const[w,a]of[[22,.10],[9,.24],[2.6,.95]]){X.filter=w>5?`blur(${w/3}px)`:'none';line(X,[jam[3],jam[0]],w,amber(a*lk));line(X,[jam[1],jam[0]],w,amber(a*lk*.9))}X.restore();const b=P(X0-20,0,.1);pool(b[0]-20,b[1],210,42,.26*lk,'255,196,112')}}
  // long shadows thrown by the light
  for(const{c,p}of list){if(!c.hero&&behind(p))continue;const L=expo(p);if(L>.02&&p.x<X0-120){const dx=p.x-src[0],dz=(p.z-src[1])*F,l=Math.hypot(dx,dz),len=(c.sit&&t<T.rise?230:430),e=P(p.x+dx/l*len,0,Math.max(-.6,p.z+dz/l*len/F)),s=P(p.x+4,0,p.z),k=sc(p.z)*cam.z;X.save();X.filter='blur(6px)';const q=lin(X,s,e,[[0,`rgba(0,0,0,${.62*L})`],[1,'rgba(0,0,0,0)']]);line(X,[s,e],34*k,q);X.restore()}
    const k=sc(p.z)*cam.z;for(const f of c.foot?[c.foot(0,t),c.foot(1,t)]:[]){const s=P(f.x+9,0,f.z);shadow(s[0],s[1],46*k,.75*(1-cl(f.l/40)))}const b=P(p.x,0,p.z);shadow(b[0],b[1],(p.hip[1]>-60?120:90)*k,p.hip[1]>-60?.7:.35)}
  FG.setTransform(1,0,0,1,0,0);FG.clearRect(0,0,W,H);
  let handled=flipped;const H0=()=>{if(!handled){handled=true;X.setTransform(1,0,0,1,0,0);handleDraw(cam,t,o)}};if(t<T.hit+.3)H0();
  for(const{c,p}of list)if(!c.hero&&!behind(p))fig(c,p);
  H0();
  // impact dust
  for(const h of HEAVES)dust(cam,X0-60,.2,380,h,t,9,130,.16);dust(cam,X0-70,.2,520,T.hit,t,46,230,.4);for(const c of chars)if(c.sit)dust(cam,c.end-30,c.zEnd,0,T.hit+c.d+.85,t,14,110,.32);dust(cam,X0-60,.12,DHT,T.pull,t,30,120,.4,1);
  WARM=.9*expo(hp);const gone=K(t,[[T.end-.75,0],[T.end+.05,1]]);
  X.setTransform(1,0,0,1,0,0);
  setT(FG,cam,hp.z);FG.globalAlpha=1-gone;figure(FG,hp,mix(.93,1,solo));FG.globalAlpha=1;WARM=0;flushFG(mix(.42,1,solo));
  wallSeg(cam,-1.6,.0,o);
  if(o>0){ // near jamb rim + volumetric glow
    X.save();X.globalCompositeOperation='lighter';X.filter='blur(2px)';line(X,[jam[0],jam[3]],5,amber(.8*Math.min(1,o*3)));X.restore();
    const c=P(X0-110,250,.3);X.globalCompositeOperation='lighter';pool(c[0],c[1],470*cam.z,560*cam.z,.26*o,'255,196,128');pool(c[0]-190,c[1]+130,900*cam.z,560*cam.z,.13*o,'255,190,104');X.globalCompositeOperation='source-over'}
  for(let i=0;i<46;i++){const z=.4+rnd(i)*.9,x=((rnd(i+3)*1500-cam.x*z*.5-t*(9+30*o)*z)%1300+1300)%1300-110,y=560+rnd(i+11)*900+Math.sin(t*.7+i)*14,a=(.05+.11*rnd(i+5))*(.5+.5*Math.sin(t*.9+i*2))*(1+1.6*o);X.fillStyle=o>.05?`rgba(255,214,150,${a})`:`rgba(225,228,235,${a})`;X.beginPath();X.arc(x,y,1.2+z*1.3,0,7);X.fill()}
  const vg=X.createRadialGradient(560,1080,560,540,1080,1240);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');X.fillStyle=vg;X.fillRect(0,0,W,H)}
function flushFG(a){B1.clearRect(0,0,W,H);B1.filter='blur(5.5px)';B1.drawImage(FG.canvas,0,0,W/2,H/2);B1.filter='none';B2.clearRect(0,0,W,H);B2.filter='blur(9px)';B2.drawImage(FG.canvas,0,0,W/4,H/4);B2.filter='none';
  X.globalCompositeOperation='lighter';X.globalAlpha=.42*a;X.drawImage(B2.canvas,0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.drawImage(FG.canvas,0,0);X.globalCompositeOperation='lighter';X.globalAlpha=.34*a;X.drawImage(B1.canvas,0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1}

const TXT=[{t:1.3,y:362,r:[['همیشه با ',300],['زور',700],[' درست نمی‌شه؛',300]]},{t:7.2,y:446,r:[['گاهی باید ',300],['یه قدم عقب',700],[' بری.',300]]}];
function text(t){X.setTransform(1,0,0,1,0,0);X.direction='rtl';X.textAlign='right';X.textBaseline='alphabetic';
  for(const l of TXT){const k=ss((t-l.t)/.6);if(k<=0)continue;const f=w=>`${w} 62px Rubik`;let w=0;const ws=l.r.map(([s,wt])=>{X.font=f(wt);const m=X.measureText(s).width;w+=m;return m});
    let x=540+w/2;l.r.forEach(([s,wt],i)=>{X.font=f(wt);X.fillStyle=`rgba(255,255,255,${k*(wt===700?1:.88)})`;X.shadowColor=`rgba(255,255,255,${.3*k})`;X.shadowBlur=12;X.fillText(s,x,l.y+(1-k)*12);x-=ws[i]});X.shadowBlur=0}}
const GR=mk(512,512);{const d=GR.createImageData(512,512);let s=12345;for(let i=0;i<d.data.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const v=(s>>16)&255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=6}GR.putImageData(d,0,0)}
const AC=mk();
function render(t){t=Math.min(t,DUR);const n=t>T.slam-.05&&t<T.hit+.55?4:1;
  for(let i=0;i<n;i++){scene(t+(n>1?i/n*.5/FPS:0));if(n>1){AC.globalAlpha=1/(i+1);AC.drawImage(cv,0,0)}}
  X.setTransform(1,0,0,1,0,0);if(n>1)X.drawImage(AC.canvas,0,0);text(t);
  const fr=Math.round(t*FPS),ox=-(rnd(fr)*500|0),oy=-(rnd(fr+.5)*500|0);for(let y=oy;y<H;y+=512)for(let x=ox;x<W;x+=512)X.drawImage(GR.canvas,x,y);
  const fade=Math.max(1-ss(t/.35),ss((t-(DUR-.45))/.45));if(fade>0){X.fillStyle=`rgba(0,0,0,${fade})`;X.fillRect(0,0,W,H)}}
function events(){return{dur:DUR,T,heaves:HEAVES,hero:he.steps.map(s=>s.t1),crowd:chars.filter(c=>!c.hero).flatMap(c=>c.steps.map(s=>s.t1)),falls:chars.filter(c=>c.sit).map(c=>T.hit+c.d+.85),
  door:Array.from({length:Math.ceil(DUR*50)},(_,i)=>(th(i/50+.01)-th(i/50-.01))/.02)}}
window.ready=Promise.all([document.fonts.load('300 62px Rubik','کسی'),document.fonts.load('700 62px Rubik','زور')]);
