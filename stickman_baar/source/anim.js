// «بار» — cinematic stickman short. Everything is a pure function of time t (seconds).
const W=1080,H=1920,FPS=30,DUR=15.4;
const TH=84,SH=84,TORSO=106,UA=54,FA=54,HR=29,ROPE_GAP=300,BW=150,BH=142;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k;
const ss=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)};
const K=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][1],k[i][1],ss((t-k[i-1][0])/(k[i][0]-k[i-1][0])));return k[k.length-1][1]};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const V0=45,P=.7;                                   // hauling speed, step period
const haul=(t,ph)=>V0*t+4*Math.sin(2*Math.PI*(t+ph)/P);

// ---------- walkers: feet are planted in world space, so they never slide ----------
function planner(hx,steps,off,rest){               // steps: {f,t0,t1,o?}
  const F=[[],[]];steps.forEach(s=>F[s.f].push({...s}));
  F.forEach((L,f)=>{L.forEach((s,i)=>{const n=L[i+1];
      s.x=s.o!==undefined?hx(s.t1)+s.o:hx(n?(s.t1+n.t0)/2:s.t1)+off(s.t1)});
    L.x0=hx(L.length?L[0].t0*.4:0)+(L.length?off(0):rest[f]);});
  return (f,t)=>{let x=F[f].x0;for(const s of F[f]){if(t<s.t0)break;
      if(t<s.t1){const k=(t-s.t0)/(s.t1-s.t0);return{x:mix(x,s.x,ss(k)*.6+k*.4),l:Math.sin(Math.PI*k)*(s.h||16),air:1}}x=s.x}
    return{x,l:0,air:0}}}
function haulSteps(ph,a,b){const r=[];for(let i=-3;i<40;i++){const t0=i*P-ph+.05,t1=t0+.36;if(t0>=a&&t1<=b)r.push({f:((i%2)+2)%2,t0,t1})}return r}

const chars=[];
// T: schedule {strain,wake,unpin,look,R(release),up,walk}
function hauler(o){const c={row:0,b:.8,ph:0,...o};chars.push(c);
  if(!c.T){c.hx=t=>c.x+haul(t,c.ph);c.foot=planner(c.hx,haulSteps(c.ph,-9,99),()=>-32,[0,0]);return c}
  const T=c.T,xs=c.x+haul(T.strain,c.ph);
  // stand-up drift, then optional walking legs
  c.base=t=>t<T.strain?c.x+haul(t,c.ph):xs+K(t,[[T.strain,0],[T.strain+.35,14],[T.wake,8],[T.look,c.drift??-34]]);
  const xw=xs-34;c.legs=T.legs||[];
  c.hx=t=>{let x=c.base(t);for(const g of c.legs){const u=cl((t-g.a)/(g.b-g.a)),r=g.r||.18,e=g.e??r; // trapezoid speed
      const A=1-r/2-e/2;let s;if(u<r)s=u*u/(2*r);else if(u<1-e||e===0)s=r/2+(u-r);else s=A-(1-u)**2/(2*e);x+=g.D*s/A}return x};
  const st=haulSteps(c.ph,-9,T.strain);
  const last=st.length?st[st.length-1].f:1;
  st.push({f:1-last,t0:T.wake+.12,t1:T.wake+.45,o:-26+c.hx(T.look)-c.hx(T.wake+.45)});
  const rel=T.look+.0;st.push({f:last,t0:T.wake+.5,t1:T.wake+.85,o:24+c.hx(T.look)-c.hx(T.wake+.85)});
  st.push({f:1-last,t0:T.R+.45,t1:T.R+.75,o:-24});
  c.legs.forEach(g=>{const n=Math.round((g.b-g.a)/g.p);let f=1-last;
    for(let i=0;i<n;i++){const t0=g.a+i*g.p*.98-.02,t1=t0+g.p*.9;const s={f,t0,t1,h:24};if(i>=n-2&&g.e!==0)s.o=(i===n-1?20:-24)+(c.hx(g.b)-c.hx(t1));st.push(s);f=1-f}});
  c.foot=planner(c.hx,st,t=>t<T.strain+.1?-32:0,[0,0]);c.steps=st;return c}

const legAt=(a,b,D,p,e)=>({a,b,D,p,e});
const HT={strain:3.0,wake:3.8,unpin:4.3,look:5.0,R:5.95,up:7.0};
const NT={strain:6.7,wake:9.95,unpin:10.3,look:10.75,R:11.25,up:12.05};
const GT={strain:12.0,wake:12.7,unpin:12.95,look:13.3,R:13.7,up:14.4};
const hero={},NX=540,HX=0;
{ const nStop=NX+haul(NT.strain,.3)+14, hStart=HX+haul(HT.strain,0)-34;
  HT.legs=[legAt(7.25,9.6,nStop-38-hStart,.39),legAt(10.25,11.05,-105,.4),legAt(12.75,16.6,1010,.42,0)];
  NT.legs=[legAt(12.3,16.6,1130,.43,0)];
}
// back rows
const ROWS=[{y:1345,s:1},{y:1168,s:.8},{y:1046,s:.64},{y:958,s:.51}],BR=[.8,.40,.27,.17];
for(let r=3;r>=1;r--)for(let i=-4;i<8;i++){const x=i*500+[0,250,60,310][r]+rnd(i*7+r)*50;
  if(r===1&&i===2)hauler({row:1,b:BR[1],x,ph:.2,T:GT,id:'G'});
  else hauler({row:r,b:BR[r]*(0.92+.16*rnd(i+r*9)),x,ph:rnd(i*3+r*17)*1.4})}
const nb=hauler({b:.74,x:NX,ph:.3,T:NT,drift:-6,id:'N'}),he=hauler({b:1,x:HX,ph:0,T:HT,id:'H'});
const lit=(c,t)=>c.T?K(t,[[c.T.R+.1,0],[c.T.up+.15,1]]):0;

function ik(ax,ay,bx,by,l1,l2,dir){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1e-6,m=(l1+l2)*.999;
  if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;dx=bx-ax;dy=by-ay;d=m}
  const a=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*dir+Math.atan2(dy,dx);
  return[[ax,ay],[ax+Math.cos(a)*l1,ay+Math.sin(a)*l1],[bx,by]]}

// pose in local row coordinates: x world, y up-negative with ground = 0
function pose(c,t){const T=c.T,x=c.hx(t),f0=c.foot(0,t),f1=c.foot(1,t);let lean,hh,head,nh,fh,open=0,plane=0;
  const w=Math.sin(2*Math.PI*(t+c.ph)/P);
  let q={lean:.70+.035*w,hh:130+3*w,head:.95};
  if(T){const s=T.strain,tr=Math.sin(t*61)*.012*K(t,[[s,0],[s+.4,1],[T.wake,.7],[T.wake+.3,0]]);
    const k=ss((t-s)/.35);
    q.lean=mix(q.lean,K(t,[[s+.3,.93],[T.wake,.88],[T.unpin+.15,.34],[T.look,.2],[T.R,.2],[T.R+.3,.26],[T.up,-.05],[T.up+.5,.04]]),k)+tr;
    q.hh=mix(q.hh,K(t,[[s+.3,113],[T.wake,115],[T.look,168],[T.R,167],[T.R+.3,160],[T.up,174]]),k);
    q.head=mix(q.head,K(t,[[s+.3,1.25],[T.wake,1.3],[T.unpin,.1],[T.unpin+.3,-.15],[T.look,.62],[T.R+.35,.7],[T.up,-.06],[T.up+.5,.05]]),k);
    if(t>T.up)q.lean+=.0;}
  // walking lean + heroic plane shift (passes in front of the neighbour's stone)
  let vw=0;if(T)for(const g of c.legs)vw=Math.max(vw,K(t,[[g.a-.05,0],[g.a+.3,1],[g.b-.35,1],[g.b,0]]));
  q.lean+=.07*vw;q.hh-=7*vw;
  if(c===he)plane=K(t,[[7.3,0],[8.2,30]]);
  // hip height limited by planted legs
  let hy=q.hh;for(const f of[f0,f1]){const m=(TH+SH)*.99,dx=x-f.x;hy=Math.min(hy,Math.sqrt(Math.max(400,m*m-dx*dx))+11+f.l)}
  const hip=[x,-hy],sh=[x+Math.sin(q.lean)*TORSO,-hy-Math.cos(q.lean)*TORSO];
  const hd=[sh[0]+Math.sin(q.head)*(HR+13),sh[1]-Math.cos(q.head)*(HR+13)];
  const n=(a,b)=>[sh[0]+a,sh[1]+b];
  nh=n(42,22+2*w);fh=n(56,36+2*w);
  if(T){const m=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)],e=(a,b)=>ss((t-a)/(b-a));
    const breath=Math.sin(t*5)*2.5;
    const sw=(f)=>cl((f.x-x)/75,-1,1)*.5*vw;
    const hang=a=>n(Math.sin(a)*103,Math.cos(a)*103);
    fh=m(fh,hang(.12+sw(f0)),e(T.unpin-.1,T.unpin+.5));
    nh=m(nh,n(70,14+breath),e(T.unpin-.15,T.look));
    nh=m(nh,n(80,20),e(T.R-.1,T.R+.15));
    nh=m(nh,hang(-.06+sw(f1)),e(T.R+.45,T.up+.1));
    open=K(t,[[T.R-.12,0],[T.R+.06,1],[T.up-.2,1],[T.up+.1,0]]);
    if(c===he&&t>9.3&&t<12.7){const np=pose(nb,t),g=[np.sh[0]-14,np.sh[1]-13-plane];
      const k=K(t,[[9.42,0],[9.85,1],[10.2,1],[10.75,0]]);nh=m(nh,g,k);open=Math.max(open,k*.5)}}
  return{x,hip,sh,hd,nh,fh,f0,f1,open,plane,
    L0:ik(...hip,f0.x,-11-f0.l,TH,SH,-1),L1:ik(...hip,f1.x,-11-f1.l,TH,SH,-1),
    A0:ik(...sh,...fh,UA,FA,1),A1:ik(...sh,...nh,UA,FA,1)}}
const blockX=(c,t)=>(c.T?c.x+haul(Math.min(t,c.T.strain),c.ph):c.hx(t))-ROPE_GAP;
const ring=(c,t)=>[blockX(c,t)+BW/2+9,-62];

// ---------- rope: verlet, precomputed ----------
const N=30,TAIL=4;
function ropePath(p,r){return[[p.nh[0]+6,p.nh[1]+46],p.nh,[p.sh[0]-2,p.sh[1]-15],r]}
function sim(c){const T=c.T,dt=1/240,t0=T.strain,r=ring(c,t0);let p=pose(c,t0),path=ropePath(p,r);
  const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),body=d(path[1],path[2])+d(path[2],path[3])+20,seg=body/(N-1-TAIL);
  const ks=TAIL+Math.max(1,Math.round(d(path[1],path[2])/seg));const P=[];
  for(let i=0;i<N;i++){let q;if(i<=TAIL)q=[path[1][0]+2,path[1][1]+(TAIL-i)*seg];
    else if(i<=ks){const k=(i-TAIL)/(ks-TAIL);q=[mix(path[1][0],path[2][0],k),mix(path[1][1],path[2][1],k)]}
    else{const k=(i-ks)/(N-1-ks);q=[mix(path[2][0],r[0],k),mix(path[2][1],r[1],k)]}P.push([q[0],q[1],q[0],q[1]])}
  c.rope=[];c.r0=t0;let land=0;
  for(let n=0;;n++){const t=t0+n*dt;if(t>DUR+.1)break;p=pose(c,t);
    for(const a of P){let vx=(a[0]-a[2])*.995,vy=(a[1]-a[3])*.995;if(a[1]>-6.5){vx*=.82}a[2]=a[0];a[3]=a[1];a[0]+=vx;a[1]+=vy+2300*dt*dt}
    for(let it=0;it<50;it++){
      for(let i=0;i<N-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1e-6,e=(L-seg)/L/2;a[0]+=dx*e;a[1]+=dy*e;b[0]-=dx*e;b[1]-=dy*e}
      if(t<T.R)P[TAIL][0]=p.nh[0],P[TAIL][1]=p.nh[1];
      if(t<T.unpin)P[ks][0]=p.sh[0]-2,P[ks][1]=p.sh[1]-15;
      P[N-1][0]=r[0];P[N-1][1]=r[1];for(const a of P)if(a[1]>-6)a[1]=-6}
    if(!land&&t>T.R&&P[TAIL][1]>-9){land=t}
    if(n%2===0)c.rope.push(P.map(a=>[a[0],a[1]]))}
  c.land=land||T.R+.5}
[he,nb,chars.find(c=>c.id==='G')].forEach(sim);
function ropePts(c,t,p){if(c.T&&t>=c.r0)return c.rope[Math.min(c.rope.length-1,Math.round((t-c.r0)*120))];
  return ropePath(p,ring(c,t))}

// ---------- camera ----------
function camera(t){const h=he.hx(t),n=nb.hx(t);
  const mid=K(t,[[7.2,0],[9.6,1]]);let x=mix(h+20,(h+n)/2+30,mid);
  const lk=12.5;if(t>lk){const x0=(he.hx(lk)+nb.hx(lk))/2+30;x=x0+((h+n)/2+30-x0)*.66}
  x+=K(t,[[0,0],[2.6,0],[3.6,-70],[4.8,20],[7,0]]);
  let z=K(t,[[0,.96],[3,1.04],[4.6,1.06],[5.5,1.2],[6.4,1.2],[7.6,1],[9.4,1.0],[10.8,1.14],[11.6,1.14],[13.2,.9]]);
  let sx=0,sy=0;for(const[a,m]of[[3.05,7],[he.land,5],[nb.land,4]]){const d=t-a;if(d>0&&d<.45){const e=m*Math.exp(-d*10);sx+=Math.sin(d*75)*e*.5;sy+=Math.cos(d*62)*e}}
  return{x,z,sx,sy,fy:K(t,[[4.4,1230],[5.5,1140],[6.6,1140],[7.6,1230]])}}

// ---------- drawing ----------
const cv=document.getElementById('c'),X=cv.getContext('2d',{willReadFrequently:true});
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
const FG=mk(),B1=mk(W/2,H/2),B2=mk(W/4,H/4),RF=mk();
const g=v=>{v=Math.round(cl(v)*255);return`rgb(${v},${v},${Math.min(255,v+2)})`};
function line(c,p,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function limb(c,p,w,col,out){for(let i=0;i<p.length-1;i++){const s=[p[i],p[i+1]];line(c,s,w+7,out);line(c,s,w,col)}}
function leg(c,L,air,col,out){const a=L[2],toe=[a[0]+(air?20:23),a[1]+(air?7:1)];
  limb(c,[a,toe],19,col,out);limb(c,[L[1],L[2]],21,col,out);limb(c,[L[0],L[1]],23,col,out);line(c,[mixp(L[1],L[2],.6),a,toe],18,col)}
const mixp=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
function hand(c,A,open,col,out){const h=A[2],a=Math.atan2(h[1]-A[1][1],h[0]-A[1][0]);
  if(open>.02)for(const[d,l]of[[-.95,15],[-.32,20],[.08,21],[.46,18]]){const an=a+d*open,p=[h[0]+Math.cos(an)*(4+l*open),h[1]+Math.sin(an)*(4+l*open)];line(c,[h,p],10,out);line(c,[h,p],6,col)}
  c.fillStyle=out;c.beginPath();c.arc(...h,13.5,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(...h,10.5,0,7);c.fill()}
function rope(c,pts,b){const path=()=>{c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length-1;i++){const m=mixp(pts[i],pts[i+1],.5);pts.length>8?c.quadraticCurveTo(...pts[i],...m):c.lineTo(...pts[i])}c.lineTo(...pts[pts.length-1]);c.stroke()};
  const k=.3+.7*b;c.strokeStyle='rgba(8,0,0,.9)';c.lineWidth=13;path();c.strokeStyle=`rgb(${222*k|0},${26*k|0},${30*k|0})`;c.lineWidth=7.5;path();
  c.strokeStyle=`rgba(255,120,110,${.38*b})`;c.lineWidth=2;c.setLineDash([5,6]);path();c.setLineDash([])}
function figure(c,ch,t,p,b,withRope){const col=g(b),far=g(b*.74),out=g(.035);
  limb(c,[p.A0[0],p.A0[1],p.A0[2]],18,far,out);leg(c,p.L0,p.f0.air,far,out);
  leg(c,p.L1,p.f1.air,col,out);
  limb(c,[p.hip,p.sh],29,col,out);
  c.fillStyle=out;c.beginPath();c.arc(...p.hd,HR+3.5,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(...p.hd,HR,0,7);c.fill();
  if(withRope)rope(c,ropePts(ch,t,p),Math.max(b,.0));
  limb(c,[p.A1[0],p.A1[1],p.A1[2]],19,col,out);hand(c,p.A1,p.open,col,out)}
function stone(c,x,b,seed,face){const d=26,l=x-BW/2,r=x+BW/2,v=b*.34;
  c.lineJoin='round';const j=i=>(rnd(seed*5+i)-.5)*13;
  const A=[l+j(1),-BH+j(2)],B=[r+j(3),-BH+j(4)],C=[r+j(5)*.4,0],D=[l+j(6)*.4,0];
  const poly=(p,f,s)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=4;c.stroke()}};
  const gr=c.createLinearGradient(l,0,r,0);gr.addColorStop(0,g(v*.45));gr.addColorStop(1,g(v*1.05));
  poly([A,[A[0]+d,A[1]-d],[B[0]+d*.7,B[1]-d],B],g(v*1.45),g(.03));poly([A,B,C,D],gr,g(.03));
  c.strokeStyle=g(v*.35);c.lineWidth=2.5;c.beginPath();c.moveTo(l+40+j(7),-BH+6);c.lineTo(l+58+j(8),-BH*.66);c.lineTo(l+44,-BH*.42);c.moveTo(l+58+j(8),-BH*.66);c.lineTo(l+88,-BH*.55);c.stroke();
  c.strokeStyle=g(v*2.1);c.lineWidth=2;c.beginPath();c.moveTo(...A);c.lineTo(...B);c.lineTo(C[0],C[1]-6);c.stroke();
  c.strokeStyle=g(.03);c.lineWidth=11;c.beginPath();c.arc(r+2,-62,10,0,7);c.stroke();c.strokeStyle=g(v*2.2);c.lineWidth=5;c.stroke()}
function shadow(c,x,w,a,y=0){c.save();c.translate(x,y);c.scale(1,.17);const q=c.createRadialGradient(0,0,0,0,0,w);q.addColorStop(0,`rgba(0,0,0,${a})`);q.addColorStop(.55,`rgba(0,0,0,${a*.55})`);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(-w,-w,2*w,2*w);c.restore()}

function setT(c,cam,row){const R=ROWS[row],z=cam.z,s=R.s*z;c.setTransform(s,0,0,s,540+cam.sx-cam.x*s,cam.fy+(R.y-cam.fy)*z+cam.sy)}
const yOf=(cam,y)=>cam.fy+(y-cam.fy)*cam.z+cam.sy,xOf=(cam,x,row)=>540+cam.sx+(x-cam.x)*ROWS[row].s*cam.z;
function pool(x,y,rx,ry,a){X.save();X.setTransform(rx,0,0,ry,x,y);const q=X.createRadialGradient(0,0,0,0,0,1);for(let i=0;i<=8;i++){const k=i/8;q.addColorStop(k,`rgba(214,218,226,${a*(1-k)**2*(1+k*1.2)})`)}X.fillStyle=q;X.fillRect(-1,-1,2,2);X.restore()}
function dust(c,x,t0,t,n,sp,a){const d=t-t0;if(d<0||d>1.1)return;for(let i=0;i<n;i++){const q=rnd(i*3+t0),u=rnd(i*5+t0*2)-.5,k=1-Math.exp(-d*4);
  c.fillStyle=`rgba(200,203,210,${a*(1-d/1.1)**2*(.4+.6*q)})`;c.beginPath();c.arc(x+u*sp*(1+k*1.6),-5-q*46*k+18*d*d,2.5+q*6*(.6+d),0,7);c.fill()}}

function scene(t){const cam=camera(t);X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-over';X.globalAlpha=1;
  X.fillStyle='#030304';X.fillRect(0,0,W,H);
  const hp=pose(he,t),hx=xOf(cam,hp.x,0),hy=yOf(cam,ROWS[0].y+hp.plane),Lh=lit(he,t),Ln=lit(nb,t);
  // floor
  const hz=yOf(cam,880),fg=X.createLinearGradient(0,hz,0,H);
  fg.addColorStop(0,'rgba(24,25,28,0)');fg.addColorStop(.2,'rgba(26,27,30,.75)');fg.addColorStop(.5,'rgba(28,29,32,1)');fg.addColorStop(.85,'rgba(6,6,8,1)');fg.addColorStop(1,'rgba(2,2,3,1)');
  X.fillStyle=fg;X.fillRect(0,hz,W,H-hz);
  // scrape grooves in the floor: give motion reference
  X.save();for(let i=0;i<70;i++){const r=i%4,yy=ROWS[r].y+(rnd(i)*150-25)*ROWS[r].s,z=(yy-700)/(1345-700),wx=(rnd(i+90)*3600-900),sx=540+cam.sx+(wx-cam.x)*z*cam.z,L=(60+rnd(i+30)*190)*z*cam.z;
    X.strokeStyle=`rgba(150,153,160,${.05+.06*rnd(i+7)})`;X.lineWidth=2*z;X.beginPath();X.moveTo(sx,yOf(cam,yy));X.lineTo(sx+L,yOf(cam,yy)+1);X.stroke()}X.restore();
  // light: hero pool, neighbour pool, destination glow
  pool(hx,hy-20,(430+130*Lh)*cam.z,(150+50*Lh)*cam.z,.17+.17*Lh);
  pool(hx,hy-190*cam.z,360*cam.z,420*cam.z,.05+.055*Lh);
  const np=pose(nb,t),nx=xOf(cam,np.x,0),ny=yOf(cam,ROWS[0].y);if(Ln>0){pool(nx,ny-20,520*cam.z,180*cam.z,.22*Ln);pool(nx,ny-190,340,400,.07*Ln)}
  const dg=K(t,[[0,.10],[7,.12],[12.4,.16],[15,.34]]);pool(1130,hz+30,620,330,dg);
  // rows back → front
  FG.setTransform(1,0,0,1,0,0);FG.clearRect(0,0,W,H);
  X.lineCap=FG.lineCap='round';X.lineJoin=FG.lineJoin='round';
  for(let r=3;r>=0;r--){const list=chars.filter(c=>c.row===r&&Math.abs(xOf(cam,c.hx(t)-(c.T?0:120),r)-540)<540+420*ROWS[r].s*cam.z||c.T&&c.row===r);
    if(r<2){ // soft matte-floor reflection, one pass per row
      const m0=(setT(X,cam,r),X.getTransform()),y0=m0.f;RF.setTransform(1,0,0,1,0,0);RF.globalCompositeOperation='source-over';RF.clearRect(0,0,W,H);RF.lineCap=RF.lineJoin='round';
      for(const c of list){const p=pose(c,t);RF.setTransform(m0.a,0,0,-m0.d*.55,m0.e,y0+p.plane*m0.d);figure(RF,c,t,p,mix(c.b,c.row?.86:1,lit(c,t)),false)}
      RF.setTransform(1,0,0,1,0,0);RF.globalCompositeOperation='destination-in';const q=RF.createLinearGradient(0,y0,0,y0+95*m0.d);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(1,'rgba(0,0,0,0)');RF.fillStyle=q;RF.fillRect(0,0,W,H);
      const h=Math.ceil(100*m0.d),yy=Math.floor(y0);X.setTransform(1,0,0,1,0,0);X.globalAlpha=.15*(r?.6:1);X.filter='blur(3.5px)';X.drawImage(RF.canvas,0,yy,W,h,0,yy,W,h);X.filter='none';X.globalAlpha=1}
    for(const c of list){const p=pose(c,t),bx=blockX(c,t),L=lit(c,t),b=mix(c.b,c.row?.86:1,L);
      setT(X,cam,r);shadow(X,bx,115,.85,2);
      const lift=f=>1-cl(f.l/40);const pl=p.plane;for(const f of[p.f0,p.f1])shadow(X,f.x+9,44,.75*lift(f),pl+1);shadow(X,p.x,95,.35,pl+4);
      stone(X,bx,r?c.b*1.15:.8,c.x,1);
      const ro=()=>rope(X,ropePts(c,t,p),r?b*.85:1);
      const hot=c===he||L>0;const tgt=hot?FG:X;
      if(c.T&&t>c.T.R){ro();if(c!==he)drawFig(tgt,cam,r,c,t,p,b,false)}else if(c!==he)drawFig(tgt===FG&&L>0?FG:X,cam,r,c,t,p,b,true);
      if(hot&&c!==he){X.save();X.setTransform(1,0,0,1,0,0);flushFG(L*(r?.5:1));X.restore()}
      setT(X,cam,r);if(c.T){dust(X,c.land?p.x*0+c.rope[Math.min(c.rope.length-1,Math.round((c.land-c.r0)*120))][TAIL][0]:0,c.land,t,22,70,.42)}
      // grit at the leading edge of a moving stone
      const ti=Math.floor((t+c.ph)/P),mv=c.T&&t>c.T.strain?0:1;if(r<2)for(let k=0;k<2;k++){const t0=(ti-k)*P-c.ph+.1;if(!c.T||t0<c.T.strain-.2)dust(X,blockX(c,t0)-70,t0,t,6,26,.2*(r?.5:1))}
    }
    if(r>0){X.setTransform(1,0,0,1,0,0);const y=yOf(cam,ROWS[r].y);const q=X.createLinearGradient(0,y-420*ROWS[r].s,0,y+40);q.addColorStop(0,'rgba(3,3,4,.06)');q.addColorStop(1,`rgba(3,3,4,.16)`);X.fillStyle=q;X.fillRect(0,0,W,y+40)}}
  // hero on top, with bloom
  drawFig(FG,cam,0,he,t,hp,mix(.93,1,Lh),t<=HT.R);X.save();X.setTransform(1,0,0,1,0,0);flushFG(mix(.42,1,Lh));X.restore();
  // rope end that dropped at the hero's own feet stays visible
  X.setTransform(1,0,0,1,0,0);
  for(let i=0;i<34;i++){const z=.4+rnd(i)*.9,x=((rnd(i+3)*1500-cam.x*z*.5+t*9*z)%1300+1300)%1300-110,y=560+rnd(i+11)*900+Math.sin(t*.7+i)*14;X.fillStyle=`rgba(225,228,235,${(.05+.11*rnd(i+5))*(.5+.5*Math.sin(t*.9+i*2))})`;X.beginPath();X.arc(x,y,1.2+z*1.3,0,7);X.fill()}
  const vg=X.createRadialGradient(540,1080,560,540,1080,1240);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');X.fillStyle=vg;X.fillRect(0,0,W,H)}
function drawFig(c,cam,r,ch,t,p,b,wr){setT(c,cam,r);if(p.plane)c.translate(0,p.plane);figure(c,ch,t,p,b,wr)}
function flushFG(a){ // two-scale bloom sourced only from the bright figure
  X.globalCompositeOperation='source-over';X.globalAlpha=1;
  B1.clearRect(0,0,W,H);B1.filter='blur(5.5px)';B1.drawImage(FG.canvas,0,0,W/2,H/2);B1.filter='none';
  B2.clearRect(0,0,W,H);B2.filter='blur(9px)';B2.drawImage(FG.canvas,0,0,W/4,H/4);B2.filter='none';
  X.globalCompositeOperation='lighter';X.globalAlpha=.42*a;X.drawImage(B2.canvas,0,0,W,H);
  X.globalCompositeOperation='source-over';X.globalAlpha=1;X.drawImage(FG.canvas,0,0);
  X.globalCompositeOperation='lighter';X.globalAlpha=.34*a;X.drawImage(B1.canvas,0,0,W,H);
  X.globalCompositeOperation='source-over';X.globalAlpha=1;FG.setTransform(1,0,0,1,0,0);FG.clearRect(0,0,W,H)}

const TXT=[{t:1.5,y:392,r:[['کسی این بار رو بهت ',300],['نبسته',700],['؛',300]]},{t:4.75,y:474,r:[['خودت ',300],['ولش نمی‌کنی',700],['.',300]]}];
function text(t){X.setTransform(1,0,0,1,0,0);X.direction='rtl';X.textAlign='right';X.textBaseline='alphabetic';
  for(const l of TXT){const k=ss((t-l.t)/.6);if(k<=0)continue;const f=w=>`${w} 62px Rubik`;let w=0;const ws=l.r.map(([s,wt])=>{X.font=f(wt);const m=X.measureText(s).width;w+=m;return m});
    let x=540+w/2;l.r.forEach(([s,wt],i)=>{X.font=f(wt);X.fillStyle=`rgba(255,255,255,${k*(wt===700?1:.88)})`;X.shadowColor=`rgba(255,255,255,${.3*k})`;X.shadowBlur=12;X.fillText(s,x,l.y+(1-k)*12);x-=ws[i]});X.shadowBlur=0}}
// grain (also dithers the dark gradients)
const GR=mk(512,512);{const d=GR.createImageData(512,512);let s=12345;for(let i=0;i<d.data.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const v=(s>>16)&255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=6}GR.putImageData(d,0,0)}
const AC=mk();
const fast=t=>[he,nb,chars.find(c=>c.id==='G')].some(c=>t>c.T.R-.05&&t<c.land+.12);
function render(t){t=Math.min(t,DUR);const n=fast(t)?5:1;
  for(let i=0;i<n;i++){scene(t+(n>1?i/n*.5/FPS:0));if(n>1){AC.globalAlpha=1/(i+1);AC.drawImage(cv,0,0)}}
  X.setTransform(1,0,0,1,0,0);if(n>1){X.globalAlpha=1;X.drawImage(AC.canvas,0,0)}
  text(t);
  const fr=Math.round(t*FPS),ox=-(rnd(fr)*500|0),oy=-(rnd(fr+.5)*500|0);for(let y=oy;y<H;y+=512)for(let x=ox;x<W;x+=512)X.drawImage(GR.canvas,x,y);
  const fade=Math.max(1-ss(t/.35),ss((t-(DUR-.45))/.45));if(fade>0){X.fillStyle=`rgba(0,0,0,${fade})`;X.fillRect(0,0,W,H)}}
// event list for the sound mix
function events(){const f=[];for(const c of[he,nb])c.steps.forEach(s=>{if(s.t1>0&&s.t1<DUR)f.push({t:s.t1,who:c.id,light:s.t1>c.T.R})});
  return{dur:DUR,P,steps:f,T:{he:HT,nb:NT,g:GT},land:{he:he.land,nb:nb.land,g:chars.find(c=>c.id==='G').land}}}
window.ready=Promise.all([document.fonts.load('300 62px Rubik','کسی'),document.fonts.load('700 62px Rubik','نبسته')]);
