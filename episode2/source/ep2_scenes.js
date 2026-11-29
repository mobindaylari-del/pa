// ===================== EPISODE 2 SCENES =====================
function slipper(id){ // top view, origin = center
  return `<g id="${id}">
   <ellipse cx="4" cy="10" rx="70" ry="150" fill="#000" opacity=".25"/>
   <path d="M0,-150 C52,-150 66,-100 62,-40 C58,20 70,80 56,120 C44,150 -44,150 -56,120 C-70,80 -58,20 -62,-40 C-66,-100 -52,-150 0,-150Z" fill="#6b4a2a"/>
   <path d="M0,-136 C40,-136 52,-96 48,-40 C45,20 55,78 44,108 C34,132 -34,132 -44,108 C-55,78 -45,20 -48,-40 C-52,-96 -40,-136 0,-136Z" fill="#7d5733"/>
   <path d="M-64,-70 C-30,-40 30,-40 64,-70 L66,-10 C30,6 -30,6 -66,-10Z" fill="#3e2a17"/>
   <path d="M-58,-60 C-26,-34 26,-34 58,-60" stroke="#5a3d22" stroke-width="4" fill="none"/>
   <path d="M-40,40 q20,-14 40,4 q16,14 40,-2 M-30,80 q30,18 60,0" stroke="#4a3018" stroke-width="10" fill="none" opacity=".8"/>
   <circle cx="-30" cy="100" r="12" fill="#4a3018" opacity=".8"/><circle cx="20" cy="-110" r="9" fill="#4a3018" opacity=".7"/>
  </g>`;
}
function footprint(x,y,rot,s=1,a=.8){
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" opacity="${a}">
   <path d="M0,-58 C20,-58 26,-38 24,-14 C22,8 27,30 21,46 C16,58 -16,58 -21,46 C-27,30 -22,8 -24,-14 C-26,-38 -20,-58 0,-58Z" fill="#5a3b22"/>
   <path d="M-18,-30 h36 M-19,-16 h38 M-20,24 h40 M-18,38 h36" stroke="#3f2914" stroke-width="4"/>
   <circle cx="${16}" cy="${-62}" r="4" fill="#5a3b22"/><circle cx="${-22}" cy="${60}" r="3" fill="#5a3b22"/></g>`;
}
function trail(pts,s,a){ let o=''; pts.forEach((p,i)=>{ o+=footprint(p[0]+(i%2?14:-14)*s,p[1],p[2],s,a); }); return o; }

function roomDoorSVG(p){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs>
   <linearGradient id="${p}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f141d"/><stop offset="1" stop-color="#171d28"/></linearGradient>
   <linearGradient id="${p}d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a301f"/><stop offset="1" stop-color="#5b3b26"/></linearGradient>
   <radialGradient id="${p}pool" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffc27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc27a" stop-opacity="0"/></radialGradient>
   <linearGradient id="${p}moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fa9e8" stop-opacity=".14"/><stop offset="1" stop-color="#8fa9e8" stop-opacity="0"/></linearGradient>
   <filter id="${p}bl"><feGaussianBlur stdDeviation="9"/></filter></defs>
  <rect width="1080" height="1920" fill="url(#${p}w)"/>
  <rect y="1530" width="1080" height="390" fill="#15110e"/>${Array.from({length:7},(_,i)=>`<path d="M0,${1570+i*52} h1080" stroke="#0e0b09" stroke-width="4"/>`).join('')}
  <rect x="296" y="356" width="488" height="1176" fill="#24170f"/>
  <rect x="320" y="380" width="440" height="1150" fill="url(#${p}d)"/>
  <rect x="360" y="430" width="360" height="430" rx="6" fill="none" stroke="#3e281a" stroke-width="10"/>
  <rect x="360" y="920" width="360" height="540" rx="6" fill="none" stroke="#3e281a" stroke-width="10"/>
  <circle cx="540" cy="660" r="9" fill="#1b120c"/><circle cx="540" cy="660" r="4" fill="#d9b25b" opacity=".6"/>
  <rect x="690" y="960" width="18" height="70" rx="6" fill="#b9a27a"/><rect x="630" y="988" width="78" height="16" rx="8" fill="#cdb889"/>
  <circle cx="699" cy="900" r="16" fill="#b9a27a"/><rect id="${p}bolt" x="693" y="886" width="12" height="28" rx="3" fill="#7a6644"/>
  <rect x="640" y="690" width="96" height="22" rx="5" fill="#b08a3a"/><rect x="650" y="697" width="78" height="8" rx="4" fill="#5a4218"/>
  <rect x="766" y="696" width="22" height="34" rx="4" fill="#b08a3a"/>
  <path id="${p}chain" d="M777,712 Q790,780 760,800" stroke="#d2ae5a" stroke-width="9" fill="none" stroke-dasharray="11 6" stroke-linecap="round"/>
  <rect x="320" y="1520" width="440" height="14" fill="#ffcf8a" filter="url(#${p}bl)" id="${p}glow"/>
  <rect x="322" y="1524" width="436" height="7" fill="#ffe2b0" id="${p}line"/>
  <path d="M322,1532 L758,1532 L960,1920 L120,1920Z" fill="url(#${p}pool)" id="${p}beam"/>
  <g id="${p}feet" opacity="0"><rect x="462" y="1522" width="58" height="12" fill="#0c0806"/><rect x="566" y="1522" width="58" height="12" fill="#0c0806"/>
   <path d="M462,1534 L520,1534 L560,1920 L400,1920Z" fill="#0c0806" opacity=".55"/><path d="M566,1534 L624,1534 L700,1920 L560,1920Z" fill="#0c0806" opacity=".55"/></g>
  <rect width="1080" height="1920" fill="url(#${p}moon)"/>
  </svg>`;
}
function doorUpdate(p,T,lock,feet,fx=0){
  const ex=lerp(760,684,lock), ey=lerp(800,701,lock), cx=lerp(792,730,lock), cy=lerp(780,716,lock);
  $(p+'chain').setAttribute('d',`M777,712 Q${cx},${cy} ${ex},${ey}`);
  setT(p+'bolt',`rotate(${lock*90} 699 900)`);
  const fl=.85+.15*Math.sin(T*7.3)*Math.sin(T*2.1);
  $(p+'glow').style.opacity=fl; $(p+'line').style.opacity=fl; $(p+'beam').style.opacity=fl;
  const f=$(p+'feet'); f.setAttribute('opacity',feet); setT(p+'feet',`translate(${fx},0)`);
}

SC.door={fade:0.01,build(){
  return roomDoorSVG('dr')+`
  <div id="dr-card" class="card" style="left:70px;right:70px;top:230px;height:330px;background:rgba(14,18,28,.9);border:2px solid rgba(95,168,255,.25);padding:30px 42px;box-shadow:0 30px 80px rgba(0,0,0,.5)">
    <div style="font-size:30px;font-weight:800;opacity:.6">رأیِ دیشب</div>
    <div style="display:flex;align-items:baseline;gap:22px;margin-top:2px"><span id="dr-num" style="font-family:Lz;font-size:140px;color:#5fa8ff;line-height:1.1;text-shadow:0 0 40px rgba(95,168,255,.4)">٪۰</span><span style="font-family:Lz;font-size:56px">گفتن: برگرد اتاقت</span></div>
    <div style="display:flex;height:16px;border-radius:9px;overflow:hidden;margin-top:14px;background:#2a303c"><div id="dr-bb" style="width:0;background:#5fa8ff"></div><div id="dr-ba" style="flex:1;background:#f5a524;opacity:.85"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:26px;font-weight:800;margin-top:10px"><span style="color:#5fa8ff">ب · برگرد اتاقت</span><span style="color:#f5a524" id="dr-pa">الف · گوش بده</span></div>
  </div>
  <div class="ttl" id="dr-t1" style="top:300px;font-size:120px;color:#fff">یکی پشتِ درت</div>
  <div class="ttl box" id="dr-t2" style="top:450px;font-size:124px">وایساد.</div>`;
 },
 update(T,sc,el){
  const L=linesOf('door'), lt=T-sc.s, d=sc.e-sc.s; const V=window.VOTE||53;
  const c=$('dr-card'), a=seg(lt,0.05,0.45), o=1-seg(T,L[1].s-0.3,L[1].s); c.style.opacity=a*o; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('dr-num').textContent='٪'+fa(n); $('dr-bb').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const pop=(id,t0)=>{const e=$(id); const k=seg(T,t0,t0+0.28); e.style.opacity=k; e.style.transform=`translateY(${(1-eo(k))*40}px) scale(${lerp(.9,1,backOut(k))})`;};
  pop('dr-t1',L[4].s-0.05); pop('dr-t2',L[4].s+0.35);
  doorUpdate('dr',T,eio(seg(T,L[2].s+0.1,L[2].s+0.6)),seg(T,L[4].s-0.5,L[4].s+0.1));
  el.style.transformOrigin='540px 1450px'; el.style.transform=`scale(${1+0.07*eio(seg(lt,1.0,d))})`;
 }};

SC.bed={fade:0.06,build(){
  return roomSVG('rbd',true)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <defs><linearGradient id="bdl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffc27a" stop-opacity=".22"/><stop offset="1" stop-color="#ffc27a" stop-opacity="0"/></linearGradient></defs>
   <rect x="0" y="0" width="380" height="1920" fill="url(#bdl)"/>
   <g id="bd-hero" transform="translate(560,2240) scale(1.05)" style="filter:brightness(.55) saturate(.8)">${hero('bh2')}</g>
   <path d="M60,1640 q420,-110 960,0 L1080,1920 L0,1920Z" fill="#1d2b42"/><path d="M90,1690 q380,-80 880,10" stroke="#2a3b57" stroke-width="12" fill="none"/></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; const m=talk(T,'you'); setT('bh2-m',`scale(1,${1+m*3.2})`);
  const b=blink(T,41,2.5); setT('bh2-el',`translate(-4,0) scale(1.1,${1.1*b})`); setT('bh2-er',`translate(-4,0) scale(1.1,${1.1*b})`);
  setT('bh2-bl','translate(0,-8) rotate(-8 -50 -50)'); setT('bh2-br','translate(0,-8) rotate(8 50 -50)');
  setT('bh2-head',`translate(0,-935) rotate(${lerp(0,-7,eio(seg(lt,0,0.6)))})`);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`;
 }};

SC.door2={fade:0.06,build(){ return roomDoorSVG('d2'); },
 update(T,sc,el){
  const L=linesOf('door2'), lt=T-sc.s, d=sc.e-sc.s;
  const go=eio(seg(T,L[1].s,L[1].e+0.3));
  doorUpdate('d2',T,1,1-go*0.95,-go*260);
  el.style.transformOrigin='540px 1500px'; el.style.transform=`scale(${1.12+0.06*eio(seg(lt,0,d))})`;
 }};

function hallNum(p,num){ return hallSVG(p).replace('text-anchor="middle">۵</text>',`text-anchor="middle">${num}</text>`); }
const MORNING_TRAIL=[[610,1600,-62],[540,1640,-66],[470,1675,-70],[400,1705,-72],[330,1740,-74],[255,1770,-75],[180,1805,-76],[100,1840,-78],[20,1875,-80]];
SC.morning={fade:0.4,build(){
  return hallNum('hm','۸')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g>${trail(MORNING_TRAIL,0.8,.85)}</g>
   <g id="mo-hero" transform="translate(810,1900) scale(.62)">${hero('mh')}</g></svg>
   <div id="mo-time" class="abs" style="top:250px;left:0;right:0;text-align:center"><span class="badge" style="font-size:46px">صبح · ساعت ۷:۴۰</span></div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; hallUpdate('hm',T);
  const tm=$('mo-time'); const a=seg(lt,0.15,0.9); tm.style.clipPath=`inset(0 0 0 ${100-a*100}%)`; tm.style.opacity=a>0?1:0;
  setT('mh-head',`translate(0,-935) rotate(${lerp(0,12,eio(seg(lt,0.6,1.4)))})`);
  const b=blink(T,51,2.8); setT('mh-el',`translate(-6,8) scale(1,${b})`); setT('mh-er',`translate(-6,8) scale(1,${b})`);
  el.style.transformOrigin='420px 1700px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

SC.prints={fade:0.25,build(){
  let dots=''; for(let i=0;i<120;i++) dots+=`<circle cx="${hash(i)*1080}" cy="${600+hash(i+50)*1320}" r="${2+hash(i+9)*4}" fill="#8f877b"/>`;
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#b8b0a4"/>${dots}
   <rect x="0" y="0" width="1080" height="560" fill="#3f6b5a"/><rect x="230" y="0" width="620" height="560" fill="#80502f"/><rect x="260" y="0" width="560" height="530" fill="#744628" stroke="#683e22" stroke-width="8"/>
   <rect x="230" y="548" width="620" height="16" fill="#3a2414"/><rect x="0" y="560" width="1080" height="20" fill="#9e968a"/>
   <g>${footprint(620,820,-58,3.0,.9)}${footprint(410,1130,-66,3.0,.9)}${footprint(640,1440,-70,3.0,.85)}${footprint(400,1760,-74,3.0,.85)}</g></svg>
   <div id="pr-card" class="card" style="left:70px;right:70px;top:640px;height:250px;background:rgba(14,18,28,.88);padding:28px 42px">
    <div style="font-size:30px;font-weight:800;opacity:.6">جای پا</div>
    <div style="display:flex;align-items:baseline;gap:20px"><span style="font-family:Lz;font-size:60px">سایز</span><span id="pr-num" style="font-family:Lz;font-size:140px;color:#f5a524;line-height:1.1;text-shadow:0 0 40px rgba(245,165,36,.4)">۳۵</span><span id="pr-man" style="font-family:Lz;font-size:60px;opacity:0">· مردونه</span></div>
   </div>
   <div class="ttl" id="pr-t1" style="top:1000px;font-size:96px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.9)">مردی که اینجا زندگی کنه:</div>
   <div class="ttl box" id="pr-t2" style="top:1140px;font-size:140px">هیچ‌کس</div>`;
 },
 update(T,sc,el){
  const L=linesOf('prints'), lt=T-sc.s, d=sc.e-sc.s;
  const c=$('pr-card'), a=seg(lt,0.05,0.4), o=1-seg(T,L[2].s-0.2,L[2].s+0.1); c.style.opacity=a*o; c.style.transform=`translateY(${(1-eo(a))*-40}px)`;
  const n=Math.round(lerp(35,43,eo(seg(T,L[0].s-0.2,L[0].e)))); $('pr-num').textContent=fa(n);
  $('pr-man').style.opacity=seg(T,L[1].s,L[1].s+0.25);
  const pop=(id,t0)=>{const e=$(id); const k=seg(T,t0,t0+0.28); e.style.opacity=k; e.style.transform=`translateY(${(1-eo(k))*40}px) scale(${lerp(.9,1,backOut(k))})`;};
  pop('pr-t1',L[2].s); pop('pr-t2',L[3].e-0.08);
  const sh=T-(L[3].e-0.08); const s2=sh>0&&sh<0.35?(1-sh/0.35)*12:0;
  el.style.transformOrigin='540px 1200px'; el.style.transform=`scale(${1.02+0.08*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*30))-.5)*s2}px,0)`;
 }};

SC.stairs2={fade:0.3,build(){
  let steps=''; const N=11;
  for(let i=0;i<N;i++){ const t0=i/N,t1=(i+1)/N; const y0=lerp(1920,880,Math.pow(t0,.8)), y1=lerp(1920,880,Math.pow(t1,.8)); const hw0=lerp(620,150,t0), hw1=lerp(620,150,t1);
    const c=Math.round(lerp(196,120,t0)); steps+=`<path d="M${540-hw0},${y0} L${540+hw0},${y0} L${540+hw1},${y1} L${540-hw1},${y1}Z" fill="rgb(${c},${c-6},${c-16})"/><path d="M${540-hw0},${y0} L${540+hw0},${y0}" stroke="rgb(${c-50},${c-54},${c-60})" stroke-width="${lerp(10,2,t0)}"/>`;
    if(i>0&&i<N-1) steps+=footprint(540+(i%2?40:-40)*lerp(1,.3,t0),(y0+y1)/2,180+(i%2?-6:6),lerp(1.2,.35,t0),.85); }
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#e7dcc4"/>
  <path d="M0,0 L390,700 L390,880 L0,1920Z" fill="#d8ccb0"/><path d="M1080,0 L690,700 L690,880 L1080,1920Z" fill="#d3c6a8"/>
  <path d="M0,1180 L390,820 L390,880 L0,1920Z" fill="#3f6b5a"/><path d="M1080,1180 L690,820 L690,880 L1080,1920Z" fill="#3a6253"/>
  <rect x="390" y="560" width="300" height="320" fill="#2b2622"/><rect x="420" y="590" width="240" height="290" fill="#2c4246"/>
  ${steps}
  <path d="M60,1900 L430,760" stroke="#5a3d2b" stroke-width="14"/><path d="M1020,1900 L650,760" stroke="#5a3d2b" stroke-width="14"/>
  <g id="s2-hero" transform="translate(400,2560) scale(1.34)">${heroBack('s2b')}</g></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; setT('s2b-head',`translate(0,-935) rotate(${wob(T,.3,2)*1.5+4})`);
  const bob=Math.abs(Math.sin(lt*4.0*Math.PI/2))*14;
  setT('s2-hero',`translate(400,${2560-eio(seg(lt,0,d))*40+bob}) scale(${1.34+0.04*eio(seg(lt,0,d))})`);
  el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.16*eio(seg(lt,0,d))})`;
 }};

SC.basement2={fade:0.3,build(){
  return basementBG('b2')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <defs><radialGradient id="b2g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
   <g>${trail([[300,1900,-100],[360,1780,-104],[420,1660,-106],[480,1560,-110]],0.75,.8)}</g>
   <g transform="translate(600,1478) rotate(-70) scale(.55)">${slipper('b2s')}</g>
   <circle id="b2-lockglow" cx="692" cy="1080" r="120" fill="url(#b2g)" opacity="0"/>
   <g transform="translate(880,1560) scale(.5)">${cat('b2c')}</g>
   <g id="b2-hero" transform="translate(210,2000) scale(1.0)" style="filter:brightness(.7)">${heroBack('b2h')}</g></svg>`;
 },
 update(T,sc,el){
  const L=linesOf('basement2'), lt=T-sc.s, d=sc.e-sc.s;
  const g=seg(T,L[1].s-0.1,L[1].s+0.3)*(.65+.35*Math.sin(T*6)); $('b2-lockglow').setAttribute('opacity',g);
  setT('b2c-el',`scale(1,${blink(T,61,2.4)})`); setT('b2c-er',`scale(1,${blink(T,61,2.4)})`); setT('b2c-tail',`rotate(${wob(T,.4)*10} 70 -18)`);
  setT('b2h-head',`translate(0,-935) rotate(${lerp(0,6,eio(seg(T,L[1].s,L[1].e)))})`);
  const fl=.6+.4*Math.abs(wob(T,3,5)); $('b2crack').style.opacity=fl; $('b2crack2').style.opacity=fl; $('b2poolE').style.opacity=fl;
  const z=eio(seg(T,L[2].s-0.2,L[2].e+0.2));
  el.style.transformOrigin='692px 1080px'; el.style.transform=`scale(${1+0.05*seg(lt,0,d)+0.35*z})`;
 }};

SC.reveal={fade:0.08,build(){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs><linearGradient id="rvd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22363a"/><stop offset="1" stop-color="#2d4448"/></linearGradient>
   <radialGradient id="rvp" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#f2a640" stop-opacity=".35"/><stop offset="1" stop-color="#f2a640" stop-opacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="#0b0f13"/>
   <rect x="0" y="0" width="1080" height="1180" fill="url(#rvd)"/><rect x="60" y="60" width="960" height="1060" rx="8" fill="none" stroke="#1e2f33" stroke-width="14"/>
   <rect x="560" y="300" width="70" height="200" rx="8" fill="#8d9196"/>
   ${padlock(700,520,3.4)}
   <rect x="0" y="1180" width="1080" height="20" fill="#ffb347" opacity=".6"/>
   <rect x="0" y="1200" width="1080" height="720" fill="#17120f"/><rect x="0" y="1200" width="1080" height="720" fill="url(#rvp)"/>
   <g transform="translate(420,1560) rotate(-62) scale(1.35)">${slipper('rvs')}</g>
   <g id="rv-cat" transform="translate(860,1820) scale(.85)">${cat('rvc')}</g></svg>
   <div class="ttl" id="rv-t1" style="top:820px;font-size:92px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.95)">کسی درو باز نکرده بود.</div>
   <div class="ttl" id="rv-t2" style="top:950px;font-size:110px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.95)">یکی از داخل</div>
   <div class="ttl box" id="rv-t3" style="top:1080px;font-size:118px">اومده بود بیرون.</div>`;
 },
 update(T,sc,el){
  const L=linesOf('reveal'), lt=T-sc.s, d=sc.e-sc.s;
  const pop=(id,t0)=>{const e=$(id); const k=seg(T,t0,t0+0.28); e.style.opacity=k; e.style.transform=`translateY(${(1-eo(k))*40}px) scale(${lerp(.9,1,backOut(k))})`;};
  pop('rv-t1',L[0].s); pop('rv-t2',L[1].s); pop('rv-t3',L[1].e-0.1);
  setT('rvc-head',`translate(0,-262) rotate(${-14+wob(T,.5)*3})`); setT('rvc-el',`scale(1,${blink(T,71,2.0)})`); setT('rvc-er',`scale(1,${blink(T,71,2.0)})`);
  const sh=T-(L[1].e-0.1); const s2=sh>0&&sh<0.4?(1-sh/0.4)*14:0;
  el.style.transformOrigin='700px 600px'; el.style.transform=`scale(${1.08-0.08*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*30))-.5)*s2}px,${(hash(Math.floor(T*30)+2)-.5)*s2}px)`;
 }};

SC.landlady={fade:0.05,build(){
  return hallNum('hl2','۵')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g id="l3-g" transform="translate(560,1700) scale(.95)">${lady('l3')}</g></svg>`;
 },
 update(T,sc,el){
  const L=linesOf('landlady'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('hl2',T);
  const m=talk(T,'landlady'); setT('l3-m',`scale(1,${1+m*3.4})`);
  const sq=T>L[1].s-0.1?0.55:1; const b=blink(T,81,3.3)*sq;
  setT('l3-el',`translate(4,0) scale(1,${b})`); setT('l3-er',`translate(4,0) scale(1,${b})`);
  setT('l3-head',`translate(0,-826) rotate(${lerp(0,-7,eio(seg(T,L[1].s-0.2,L[1].s+0.5)))})`);
  const jump=1-eo(seg(lt,0,0.35));
  el.style.transformOrigin='560px 900px'; el.style.transform=`scale(${1.0+0.18*jump+0.08*eio(seg(lt,0.4,d))}) translate(${(hash(Math.floor(T*30))-.5)*16*jump}px,0)`;
 }};

SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:112px;line-height:1.2">دمپایی دستِ توئه.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','نشونش<br>بده','#f5a524','c-a')}${doorCard('ب','قایمش<br>کن','#5fa8ff','c-b')}
  </div>
  <div id="c-foot" class="abs" style="top:1190px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s; const L=linesOf('choice');
  const h=$('c-head'), a1=seg(lt,0.05,0.4); h.style.opacity=a1; h.style.transform=`scale(${lerp(1.25,1,eo(a1))})`;
  const da=$('c-a'), db=$('c-b'); const a2=seg(lt,0.2,0.6), a3=seg(lt,0.3,0.7);
  const hiA = T>=L[2].s-0.1 && T<L[3].s-0.1 ? 1 : 0, hiB = T>=L[3].s-0.1 && T<L[4].s-0.1 ? 1:0, both=T>=L[4].s-0.1?1:0;
  const pul=.5+.5*Math.sin(T*5);
  const fA=hiA?1:(hiB?0.35:(both?0.75+.25*pul:0.7)), fB=hiB?1:(hiA?0.35:(both?0.75+.25*(1-pul):0.7));
  da.style.opacity=a2*lerp(.55,1,fA); db.style.opacity=a3*lerp(.55,1,fB);
  da.style.transform=`translateY(${(1-eo(a2))*120}px) scale(${1+hiA*.06})`; db.style.transform=`translateY(${(1-eo(a3))*120}px) scale(${1+hiB*.06})`;
  da.querySelector('.dglow').style.opacity=fA; db.querySelector('.dglow').style.opacity=fB;
  da.querySelector('.dleaf').setAttribute('d',`M40,40 L${300-hiA*60},${70+hiA*20} L${300-hiA*60},${580-hiA*20} L40,600Z`);
  db.querySelector('.dleaf').setAttribute('d',`M40,40 L${300-hiB*60},${70+hiB*20} L${300-hiB*60},${580-hiB*20} L40,600Z`);
  const f=$('c-foot'), a4=seg(T,L[4].s-0.2,L[4].s+0.2); f.style.opacity=a4; f.style.transform=`translateY(${(1-eo(a4))*30}px) scale(${1+ (T>L[4].s&&T<L[4].e? .03*Math.sin(T*8):0)})`;
 }};
