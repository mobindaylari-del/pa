// «نخ» — a marionette cuts its strings, collapses, and learns to stand. Pure function of time t.
const W=1080,H=1920,FPS=30,DUR=18.8,TH=84,SH=84,TORSO=106,UA=54,FA=54,HR=29,EYE=790,HZN=555,F=900;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,mixp=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
const ss=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)};
const tr=(x,r=.16)=>{x=cl(x);const A=1-r;return(x<r?x*x/(2*r):x<1-r?x-r/2:A-(1-x)**2/(2*r))/A};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const sc=z=>1/(1+z);
function ik(ax,ay,bx,by,l1,l2,dir){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1e-6,m=(l1+l2)*.999;if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;dx=bx-ax;dy=by-ay;d=m}
  const a=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*dir+Math.atan2(dy,dx);return[[ax,ay],[ax+Math.cos(a)*l1,ay+Math.sin(a)*l1],[bx,by]]}

// keyframes: [time,value,ease?] ; ease 'in' = gravity, 'out' = settle. Values may be numbers, points or functions of t.
const EZ={in:x=>x*x,out:x=>1-(1-x)**2.4};
function K(t,k){const v=q=>typeof q==='function'?q(t):q;if(t<=k[0][0])return v(k[0][1]);for(let i=1;i<k.length;i++)if(t<k[i][0]){const a=v(k[i-1][1]),b=v(k[i][1]),u=(EZ[k[i][2]]||ss)((t-k[i-1][0])/(k[i][0]-k[i-1][0]));return Array.isArray(a)?mixp(a,b,u):mix(a,b,u)}return v(k[k.length-1][1])}
const e=(t,a,b)=>ss((t-a)/(b-a));
const BEAT=.8,CUT={nh:6.15,fh:6.85,k1:7.4,k0:7.45,hd:8.25},KNEEL=8.56,FLOOR=9.02,SLAM=12.38,WALK=15.7;
// ---------- the shared dance: arms and knees jerked up in turn by the strings ----------
const sq=u=>{u=((u%1)+1)%1;return u<.5?ss(u/.26):1-ss((u-.5)/.26)};      // snappy 0..1..0
function dance(t){const u=t/(2*BEAT),a=sq(u),b=1-a,bob=Math.abs(Math.sin(2*Math.PI*u));
  return{hh:163-5*bob,lean:.03+.05*(a-b),hd:.16*(a-b),nh:[mix(48,52,a),mix(62,-80,a)],fh:[mix(44,50,b),mix(62,-80,b)],l0:46*a,l1:46*b}}
// ---------- hero feet: every move is an explicit step, otherwise they stay planted ----------
const wx=t=>t<WALK?0:640*Math.pow(cl((t-WALK)/3.2,0,1.2),1.35);
const HX=t=>K(t,[[8.25,0],[KNEEL,68,'in'],[FLOOR,152,'in'],[10.15,152],[10.95,78],[11.45,80],[11.95,98],[12.08,98],[SLAM,84,'in'],[13.0,84],[13.55,104],[14.2,113]])+wx(t);
const STEPS=[{f:1,t0:11.12,t1:11.42,x:134},{f:0,t0:13.62,t1:13.98,x:96},{f:1,t0:14.42,t1:14.62,x:122,h:10},{f:0,t0:14.72,t1:14.94,x:88,h:12}];
for(let i=0,f=1;i<8;i++,f=1-f){const t0=WALK+.05+i*.4;STEPS.push({f,t0,t1:t0+.36,x:HX(t0+.36+.2),h:22})}
function foot(f,t){let x=f?12:-8;for(const s of STEPS){if(s.f!==f)continue;if(t<s.t0)break;if(t<s.t1){const k=(t-s.t0)/(s.t1-s.t0);return{x:mix(x,s.x,ss(k)*.6+k*.4),l:Math.sin(Math.PI*k)*(s.h||20),air:1}}x=s.x}return{x,l:0,air:0}}
const near=t=>K(t,[[3.3,[46,-78]],[3.62,[46,-78]],[3.95,[62,6]],[4.12,[62,10]],[4.24,[44,-86],'out'],[4.42,[46,-78]],[4.75,[64,0]],[4.92,[64,4]],[5.04,[44,-86],'out'],[5.9,[46,-80]],[CUT.nh,[58,-6]],[6.42,[60,8]],
  [6.66,t=>add(far(t),[3,-46])],[CUT.fh,t=>add(far(t),[3,-46])],[7.12,[84,16]],[CUT.k0,[34,84],'in'],[7.62,[30,60]],[7.98,[16,-96]],[8.14,[16,-94]],[CUT.hd,[48,-40]],[KNEEL,[36,72],'in'],[FLOOR,[78,18],'in'],[9.8,[78,18]],[9.95,[84,10]],[10.1,[70,22]],[10.4,[34,48]],[10.95,[8,112]],[11.45,[8,112]],[11.7,[44,62]],[12.0,[66,10]],[SLAM,[20,112],'in'],[13.05,[20,112]],[13.35,[46,64]],[13.85,[40,72]],[14.3,[82,-12]],[14.9,[74,18]],[15.5,[0,103]]]);
const far=t=>K(t,[[3.3,[42,60]],[5.25,[42,60]],[5.75,t=>add(near(t),[2,-48])],[CUT.nh,t=>add(near(t),[2,-48])],[6.4,[56,-34]],[6.66,[56,-34]],[CUT.fh,[60,30]],[7.1,[40,66]],[7.62,[30,60]],[7.98,[22,-104]],[8.14,[22,-102]],[CUT.hd,[56,-48]],[KNEEL,[44,70],'in'],[FLOOR,[96,16],'in'],[10.1,[96,16]],[10.4,[40,50]],[10.95,[24,110]],[11.5,[24,110]],[11.75,[60,40]],[12.0,[-40,60]],[SLAM,[36,108],'in'],[13.3,[36,108]],[13.8,[-30,84]],[14.3,[-80,6]],[14.9,[-70,34]],[15.5,[10,102]]]);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
function build(x,hh,lean,hd,nr,fr,ft,open){const hip=[x,-hh],sh=[x+Math.sin(lean)*TORSO,-hh-Math.cos(lean)*TORSO],head=[sh[0]+Math.sin(hd)*(HR+13),sh[1]-Math.cos(hd)*(HR+13)];
  const lo=q=>[q[0],Math.min(q[1],-12)],nh=lo(add(sh,nr)),fh=lo(add(sh,fr));
  const p={x,z:0,hip,sh,hd:head,ft,open,L0:ik(...hip,ft[0].x,-11-ft[0].l,TH,SH,-1),L1:ik(...hip,ft[1].x,-11-ft[1].l,TH,SH,-1),A0:ik(...sh,...fh,UA,FA,1),A1:ik(...sh,...nh,UA,FA,1)};
  p.at={hd:[head[0]+Math.sin(hd)*HR,head[1]-Math.cos(hd)*HR],nh:p.A1[2],fh:p.A0[2],k1:[p.L1[1][0]+5,p.L1[1][1]-6],k0:[p.L0[1][0]+5,p.L0[1][1]-6]};return p}
function heroPose(t){const d=dance(t),k=e(t,2.9,3.3),x=HX(t);let f=[foot(0,t),foot(1,t)];
  if(t<3.3){f[0]={x:-8+14*d.l0/46,l:d.l0*(1-k),air:d.l0>4&&k<.8};f[1]={x:12+14*d.l1/46,l:d.l1*(1-k),air:d.l1>4&&k<.8};f[0].x=mix(f[0].x,-8,k);f[1].x=mix(f[1].x,12,k)}
  const wob=e(t,13.9,14.3)*(1-e(t,14.7,15.5)),w=Math.sin((t-13.9)*7.2),tr=e(t,11.45,11.7)*(1-e(t,12.05,12.1))+.6*e(t,13.1,13.4)*(1-e(t,14.1,14.6)),tm=Math.sin(t*57)*tr,br=Math.sin(t*4.4)*(e(t,12.4,12.6)*(1-e(t,13,13.2))+.5*e(t,9.3,9.6)*(1-e(t,10,10.2)));
  const vw=e(t,WALK,WALK+.5);
  let hh=mix(d.hh,K(t,[[3.3,166],[5.9,166],[CUT.nh,155],[6.4,165],[6.66,165],[CUT.fh,157],[7.1,163],[CUT.k0,160],[7.68,143],[7.98,150],[8.14,150],[CUT.hd,140],[KNEEL,88,'in'],[FLOOR,27,'in'],[10.2,27],[10.95,90],[11.45,88],[11.95,142],[12.08,138],[SLAM,84,'in'],[13.05,88],[13.5,112],[14.25,166],[15.4,172],[WALK+.4,166]]),k)+2*br+1.4*tm;
  let lean=mix(d.lean,K(t,[[3.3,.02],[5.9,.0],[CUT.nh,.2],[6.4,.02],[CUT.fh,.16],[7.1,.08],[CUT.k0,.3],[7.75,-.04],[8.14,-.02],[CUT.hd,.24],[KNEEL,.42,'in'],[FLOOR,1.46,'in'],[10.2,1.46],[10.95,1.2],[11.45,1.12],[11.95,.52],[12.08,.6],[SLAM,1.24,'in'],[13.05,1.16],[13.55,.74],[14.25,.05],[15.4,-.03],[WALK+.4,.07]]),k)+.13*wob*w+.02*br+.012*tm;
  let hd=mix(d.hd,K(t,[[3.3,-.1],[3.5,.35],[4.12,.4],[4.24,-.3],[4.75,.35],[5.04,-.3],[5.6,-.2],[CUT.nh,.2],[6.5,.3],[CUT.fh,.45],[7.2,.6],[CUT.k0,.7],[7.8,-.34],[8.14,-.36],[CUT.hd,.2],[KNEEL,.9,'in'],[FLOOR,1.62,'in'],[10.0,1.62],[10.5,1.7],[10.95,1.45],[11.95,.6],[12.08,.8],[SLAM,1.75,'in'],[12.85,1.7],[13.15,.75],[14.25,.0],[15.1,.12],[15.4,-.08],[16.2,.02]]),k)-.1*wob*w;
  for(const q of f){const m=(TH+SH)*.99,dx=x-q.x;hh=Math.min(hh,Math.sqrt(Math.max(260,m*m-dx*dx))+11+q.l)}
  let nr=mixp(d.nh,near(t),k),fr=mixp(d.fh,far(t),k);const sw=q=>cl((q.x-x)/75,-1,1)*.5*vw,hang=a=>[Math.sin(a)*103,Math.cos(a)*103];
  nr=mixp(nr,hang(-.03+sw(f[0])),vw);fr=mixp(fr,hang(.08+sw(f[1])),vw);nr=add(nr,[0,14*wob*w]);fr=add(fr,[0,-14*wob*w]);
  const open=Math.max(e(t,8.25,8.4)*(1-e(t,15.2,15.6)),e(t,6.15,6.25)*(1-e(t,6.45,6.6)))*.8+.12*(1-k);return build(x,hh,lean,hd,nr,fr,f,open)}
const crowd=[];[[.42,[-1010,-345,345,1010],.46],[.85,[-1240,-700,-215,215,700,1240],.29],[1.4,[-1500,-930,-480,0,480,930,1500],.18]].forEach(([z,xs,b],r)=>xs.forEach((x,i)=>crowd.push({x:x+(r===0?0:20*(rnd(i+r)-.5)),z,b,d:.02*r+.03*rnd(i*3+r),wake:r===0&&i===3})));
crowd.sort((a,b)=>b.z-a.z);
function puppet(c,t){const s=t-c.d,d=dance(s),k=c.wake?e(t,16.6,17.0):0,b=build(c.x,mix(d.hh,165,k),mix(d.lean,.02,k),mix(d.hd,-.02,k)+(c.wake?.42*e(t,17.05,17.45):0),mixp(d.nh,[62,-22],k),mixp(d.fh,[38,62],k),[{x:c.x-8+14*d.l0/46*(1-k),l:d.l0*(1-k),air:d.l0*(1-k)>4},{x:c.x+12+14*d.l1/46*(1-k),l:d.l1*(1-k),air:d.l1*(1-k)>4}],.12);b.z=c.z;return b}

// ---------- strings: taut line until the cut, then two verlet pieces ----------
const UPH=900,LOWER={nh:50,fh:48,k1:56,k0:52,hd:44};
const anchor=(p,k)=>{const a=p.at[k];return[a[0]+({nh:62,fh:-78,k1:150,k0:-165,hd:-8})[k],Math.min(a[1]-420,-UPH)]};
const strands={};
function verlet(pts,seg,fix,t0,kick){const P=pts.map((q,i)=>{const v=kick(i);return[q[0],q[1],q[0]-v[0]/240,q[1]-v[1]/240]}),out=[];
  for(let n=0;;n++){const t=t0+n/240;if(t>DUR+.1)break;const f=fix(t);for(const a of P){const g=a[1]>-6.5?.8:.996,vx=(a[0]-a[2])*g,vy=(a[1]-a[3])*g;a[2]=a[0];a[3]=a[1];a[0]+=vx;a[1]+=vy+2000/57600}
    for(let it=0;it<30;it++){P[0][0]=f[0];P[0][1]=f[1];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1e-6,q=(L-seg)/L/2;a[0]+=dx*q;a[1]+=dy*q;b[0]-=dx*q;b[1]-=dy*q}for(const a of P)if(a[1]>-5)a[1]=-5}
    P[0][0]=f[0];P[0][1]=f[1];if(n%2===0)out.push(P.map(a=>[a[0],a[1]]))}return out}
for(const k in CUT){const t0=CUT[k],p=heroPose(t0),a=p.at[k],b=anchor(p,k),L=Math.hypot(b[0]-a[0],b[1]-a[1]),lo=LOWER[k],m=(d)=>mixp(a,b,d/L),n1=7,n2=26;
  strands[k]={lower:verlet(Array.from({length:n1},(_,i)=>m(lo*i/(n1-1))),lo/(n1-1),t=>heroPose(t).at[k],t0,i=>[0,-30*i]),
    upper:verlet(Array.from({length:n2},(_,i)=>m(L-(L-lo)*i/(n2-1))),(L-lo)/(n2-1),()=>b,t0,i=>[(k==='nh'||k==='k1'?90:-70)*i/n2,-900*(i/n2)**2]),at:m(lo)}}

function camera(t){let sx=0,sy=0;for(const[a,m]of[[CUT.nh,4],[CUT.fh,4],[CUT.k1,5],[CUT.hd,6],[KNEEL,6],[FLOOR,14],[SLAM,9]]){const d=t-a;if(d>0&&d<.6){const q=m*Math.exp(-d*9);sx+=Math.sin(d*78)*q*.6;sy+=Math.cos(d*63)*q}}
  const f=e(t,WALK-.2,WALK+1.6);return{x:K(t,[[0,0],[8.3,0],[9.3,95],[15.4,95]])*(1-f)+f*(HX(t)*.74+40),z:K(t,[[0,1.0],[3,1.05],[5.7,1.24],[7.0,1.24],[8.2,1.2],[8.9,1.1],[10.6,1.24],[12.9,1.24],[14.3,1.12],[WALK,1.1],[17.6,.92]]),fx:540,fy:K(t,[[3,1200],[5.7,1080],[8.2,1080],[9,1260],[12.9,1260],[14.4,1180]]),sx,sy}}
const PX=(cam,x,h,z)=>{const s=1/(1+z);return[cam.fx+cam.sx+(540+(x-cam.x)*s-cam.fx)*cam.z,cam.fy+cam.sy+(HZN+(EYE-h)*s-cam.fy)*cam.z]};

// ---------- drawing ----------
const cv=document.getElementById('c'),X=cv.getContext('2d',{willReadFrequently:true});
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
const FG=mk(),B1=mk(W/2,H/2),B2=mk(W/4,H/4);let WARM=0;
const g=(v,w=WARM)=>{v=cl(v)*255;return`rgb(${v|0},${v*(1-.13*w)|0},${v*(1-.38*w)|0})`};
function line(c,p,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function limb(c,p,w,col,out){for(let i=0;i<p.length-1;i++){const s=[p[i],p[i+1]];line(c,s,w+7,out);line(c,s,w,col)}}
function leg(c,L,air,col,out){const a=L[2],toe=[a[0]+(air?20:23),a[1]+(air?7:1)];limb(c,[a,toe],19,col,out);limb(c,[L[1],L[2]],21,col,out);limb(c,[L[0],L[1]],23,col,out);line(c,[mixp(L[1],L[2],.6),a,toe],18,col)}
function hand(c,A,open,col,out){const h=A[2],a=Math.atan2(h[1]-A[1][1],h[0]-A[1][0]);if(open>.02)for(const[d,l]of[[-.95,15],[-.32,20],[.08,21],[.46,18]]){const an=a+d*open,p=[h[0]+Math.cos(an)*(4+l*open),h[1]+Math.sin(an)*(4+l*open)];line(c,[h,p],10,out);line(c,[h,p],6,col)}
  c.fillStyle=out;c.beginPath();c.arc(...h,13.5,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(...h,10.5,0,7);c.fill()}
function figure(c,p,b){const col=g(b),far=g(b*.74),out=g(.035);
  limb(c,p.A0,18,far,out);leg(c,p.L0,p.ft[0].air,far,out);leg(c,p.L1,p.ft[1].air,col,out);limb(c,[p.hip,p.sh],29,col,out);
  c.fillStyle=out;c.beginPath();c.arc(...p.hd,HR+3.5,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(...p.hd,HR,0,7);c.fill();
  limb(c,p.A1,19,col,out);hand(c,p.A1,p.open,col,out);
  c.fillStyle=g(b*.38);for(const q of[p.L1[1],p.L1[0],p.A1[1],p.A1[0]]){c.beginPath();c.arc(...q,4.2,0,7);c.fill()}} // marionette pins
function poly(c,p,fill,stroke,w){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w||3;c.stroke()}}
function lin(c,a,b,st){const q=c.createLinearGradient(...a,...b);st.forEach(s=>q.addColorStop(...s));return q}
function pool(x,y,rx,ry,a,rgb='214,218,226'){X.save();X.setTransform(rx,0,0,ry,x,y);const q=X.createRadialGradient(0,0,0,0,0,1);for(let i=0;i<=8;i++){const k=i/8;q.addColorStop(k,`rgba(${rgb},${cl(a*(1-k)**2*(1+k*1.2))})`)}X.fillStyle=q;X.fillRect(-1,-1,2,2);X.restore()}
function shadow(x,y,w,a){X.save();X.translate(x,y);X.scale(1,.2);const q=X.createRadialGradient(0,0,0,0,0,w);q.addColorStop(0,`rgba(0,0,0,${a})`);q.addColorStop(.55,`rgba(0,0,0,${a*.55})`);q.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=q;X.fillRect(-w,-w,2*w,2*w);X.restore()}

// strings fade out before they reach the caption
function cord(c,cam,z,pts,b,w=4.2){const q=pts.map(p=>PX(cam,p[0],-p[1],z)),k=sc(z)*cam.z,path=()=>{c.beginPath();c.moveTo(...q[0]);for(let i=1;i<q.length;i++)c.lineTo(...q[i]);c.stroke()};
  const gr=(r,g,b2,a)=>{const l=c.createLinearGradient(0,520,0,800);l.addColorStop(0,`rgba(${r},${g},${b2},0)`);l.addColorStop(1,`rgba(${r},${g},${b2},${a})`);return l};c.setTransform(1,0,0,1,0,0);c.lineCap=c.lineJoin='round';
  c.strokeStyle=gr(0,8,14,.8);c.lineWidth=(w+4)*k;path();c.strokeStyle=gr(70*b+20|0,190*b+20|0,245*b+10|0,1);c.lineWidth=w*k;path()}
function spark(cam,at,t0,t){const d=t-t0;if(d<0||d>.6)return;setT(X,cam,0);for(let i=0;i<16;i++){const a=rnd(i+t0)*6.28,v=60+190*rnd(i*3+t0),k=1-Math.exp(-d*6);X.fillStyle=`rgba(150,225,255,${(1-d/.6)**2*.9})`;X.beginPath();X.arc(at[0]+Math.cos(a)*v*k*.5,at[1]+Math.sin(a)*v*k*.5+260*d*d,1.6+2*rnd(i),0,7);X.fill()}}
function dust(cam,x,t0,t,n,sp,a){const d=t-t0;if(d<0||d>1.4)return;setT(X,cam,0);for(let i=0;i<n;i++){const q=rnd(i*3+t0),u=rnd(i*5+t0*2)-.5,k=1-Math.exp(-d*4);X.fillStyle=`rgba(200,206,214,${a*(1-d/1.4)**2*(.4+.6*q)})`;X.beginPath();X.arc(x+u*sp*(1+k*1.4),-5-q*46*k+18*d*d,2.5+q*6*(.6+d),0,7);X.fill()}}
function scene(t){const cam=camera(t),hp=heroPose(t);X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.lineCap=FG.lineCap='round';X.lineJoin=FG.lineJoin='round';
  X.fillStyle='#030304';X.fillRect(0,0,W,H);const hz=PX(cam,0,0,3)[1];
  X.fillStyle=lin(X,[0,hz],[0,H],[[0,'rgba(18,20,24,0)'],[.25,'rgba(23,25,29,.9)'],[.5,'rgba(27,29,33,1)'],[.85,'rgba(6,6,8,1)'],[1,'rgba(2,2,3,1)']]);X.fillRect(0,hz,W,H-hz);
  // stage boards
  X.strokeStyle='rgba(0,0,0,.4)';X.lineWidth=2;for(let i=-26;i<34;i++){X.beginPath();X.moveTo(...PX(cam,i*120,0,-.55));X.lineTo(...PX(cam,i*120,0,2.6));X.stroke()}
  const lum=K(t,[[0,.7],[5,.8],[8.25,.8],[9.1,.42],[10.4,.5],[12.4,.45],[14.4,1],[17,1.25]]),s0=PX(cam,hp.x+(t>8.4&&t<14?40:0),0,0),k0=cam.z;
  // soft spotlight cone
  X.save();X.globalCompositeOperation='lighter';X.filter='blur(26px)';poly(X,[[s0[0]-50,470],[s0[0]+50,470],[s0[0]+300*k0,s0[1]+20],[s0[0]-300*k0,s0[1]+20]],lin(X,[0,500],[0,s0[1]],[[0,'rgba(190,212,235,0)'],[1,`rgba(190,212,235,${.075*lum})`]]));X.restore();
  pool(s0[0],s0[1]+8,430*k0,125*k0,.34*lum,'206,218,232');
  for(const c of crowd){const c0=PX(cam,c.x,0,c.z);if(c0[0]<-260||c0[0]>W+260)continue;const p=puppet(c,t),k=sc(c.z)*cam.z,b=c.b+(c.wake?.3*e(t,16.7,17.5):0);
    pool(c0[0],c0[1],170*k,46*k,.13);for(const f of p.ft){const q=PX(cam,f.x+9,0,c.z);shadow(q[0],q[1],44*k,.7*(1-cl(f.l/60)))}
    for(const n of['fh','k0','hd','k1'])cord(X,cam,c.z,[p.at[n],anchor(p,n)],b*1.25);setT(X,cam,c.z);figure(X,p,b);cord(X,cam,c.z,[p.at.nh,anchor(p,'nh')],b*1.25)}
  X.setTransform(1,0,0,1,0,0);
  for(const f of hp.ft){const q=PX(cam,f.x+9,0,0);shadow(q[0],q[1],46*k0,.75*(1-cl(f.l/60)))}
  const low=cl((120-(-hp.hip[1]))/90);const q0=PX(cam,mix(hp.x,(hp.x+hp.sh[0])/2-20,low),0,0);shadow(q0[0],q0[1],mix(95,190,low)*k0,mix(.35,.8,low));
  if(low>.05){const q=PX(cam,hp.hd[0],0,0);shadow(q[0],q[1],70*k0,.6*low*cl(1.3+hp.hd[1]/150))}
  FG.setTransform(1,0,0,1,0,0);FG.clearRect(0,0,W,H);
  const str=(c,n)=>{if(t<CUT[n]){const a=hp.at[n],T0=n==='nh'?Math.max(e(t,3.7,3.95)*(1-e(t,4.12,4.2)),e(t,4.5,4.75)*(1-e(t,4.92,5)),e(t,5.9,6.1)):0,b=anchor(hp,n),j=Math.sin(t*170)*2.4*T0;cord(c,cam,0,[a,[mix(a[0],b[0],.3)+j,mix(a[1],b[1],.3)],b],1)}
    else{const S=strands[n],i=Math.round((t-CUT[n])*120),u=S.upper[Math.min(S.upper.length-1,i)],l=S.lower[Math.min(S.lower.length-1,i)];cord(X,cam,0,u,.8);cord(c,cam,0,l,1)}};
  for(const n of['fh','k0','hd'])str(FG,n);setT(FG,cam,0);figure(FG,hp,mix(.9,1,cl(lum)));for(const n of['k1','nh'])str(FG,n);
  flushFG(cl(.5*lum+.1,0,1));
  for(const n in CUT)spark(cam,strands[n].at,CUT[n],t);dust(cam,95,KNEEL,t,16,130,.3);dust(cam,230,FLOOR,t,44,330,.42);dust(cam,190,SLAM,t,24,190,.36);
  X.setTransform(1,0,0,1,0,0);
  for(let i=0;i<44;i++){const z=.4+rnd(i)*.9,x=((rnd(i+3)*1500-cam.x*z*.5+t*7*z)%1300+1300)%1300-110,y=560+rnd(i+11)*860+Math.sin(t*.6+i)*16;X.fillStyle=`rgba(215,228,242,${(.05+.12*rnd(i+5))*(.5+.5*Math.sin(t*.9+i*2))})`;X.beginPath();X.arc(x,y,1.2+z*1.3,0,7);X.fill()}
  const vg=X.createRadialGradient(540,1080,560,540,1080,1240);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');X.fillStyle=vg;X.fillRect(0,0,W,H)}
const setT=(c,cam,z)=>{const s=sc(z)*cam.z,o=PX(cam,0,0,z);c.setTransform(s,0,0,s,o[0],o[1])};
function flushFG(a){B1.clearRect(0,0,W,H);B1.filter='blur(5.5px)';B1.drawImage(FG.canvas,0,0,W/2,H/2);B1.filter='none';B2.clearRect(0,0,W,H);B2.filter='blur(9px)';B2.drawImage(FG.canvas,0,0,W/4,H/4);B2.filter='none';
  X.globalCompositeOperation='lighter';X.globalAlpha=.42*a;X.drawImage(B2.canvas,0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.drawImage(FG.canvas,0,0);X.globalCompositeOperation='lighter';X.globalAlpha=.34*a;X.drawImage(B1.canvas,0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1}

const TXT=[{t:1.2,y:362,r:[['آزادی',700],[' فقط بریدن نخ نیست؛',300]]},{t:12.9,y:446,r:[['باید ',300],['ایستادن',700],[' رو یاد بگیری.',300]]}];
function text(t){X.setTransform(1,0,0,1,0,0);X.direction='rtl';X.textAlign='right';X.textBaseline='alphabetic';
  for(const l of TXT){const k=ss((t-l.t)/.6);if(k<=0)continue;const f=w=>`${w} 62px Rubik`;let w=0;const ws=l.r.map(([s,wt])=>{X.font=f(wt);const m=X.measureText(s).width;w+=m;return m});
    let x=540+w/2;l.r.forEach(([s,wt],i)=>{X.font=f(wt);X.fillStyle=`rgba(255,255,255,${k*(wt===700?1:.88)})`;X.shadowColor=`rgba(255,255,255,${.3*k})`;X.shadowBlur=12;X.fillText(s,x,l.y+(1-k)*12);x-=ws[i]});X.shadowBlur=0}}
const GR=mk(512,512);{const d=GR.createImageData(512,512);let s=12345;for(let i=0;i<d.data.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const v=(s>>16)&255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=6}GR.putImageData(d,0,0)}
const AC=mk(),FAST=[[6.05,6.4],[6.78,7.05],[7.25,7.7],[8.2,9.12],[12.1,12.5]];
function render(t){t=Math.min(t,DUR);const n=FAST.some(([a,b])=>t>a&&t<b)?4:1;
  for(let i=0;i<n;i++){scene(t+(n>1?i/n*.5/FPS:0));if(n>1){AC.globalAlpha=1/(i+1);AC.drawImage(cv,0,0)}}
  X.setTransform(1,0,0,1,0,0);if(n>1)X.drawImage(AC.canvas,0,0);text(t);
  const fr=Math.round(t*FPS),ox=-(rnd(fr)*500|0),oy=-(rnd(fr+.5)*500|0);for(let y=oy;y<H;y+=512)for(let x=ox;x<W;x+=512)X.drawImage(GR.canvas,x,y);
  const fade=Math.max(1-ss(t/.35),ss((t-(DUR-.5))/.5));if(fade>0){X.fillStyle=`rgba(0,0,0,${fade})`;X.fillRect(0,0,W,H)}}
function events(){return{dur:DUR,beat:BEAT,cut:CUT,kneel:KNEEL,floor:FLOOR,slam:SLAM,walk:WALK,steps:STEPS.map(s=>s.t1)}}
window.ready=Promise.all([document.fonts.load('300 62px Rubik','کسی'),document.fonts.load('700 62px Rubik','نخ')]);
