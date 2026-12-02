// ===================== EPISODE 12 SCENES =====================
function bizCard(id){ return `<div id="${id}" style="position:absolute;left:250px;top:620px;width:580px;height:330px;background:#f7f4ec;border-radius:14px;box-shadow:0 30px 70px rgba(0,0,0,.55);transform:rotate(-5deg);padding:36px 44px;opacity:0">
  <div style="font-family:Lz;font-size:62px;color:#16181c">کامران سعادت</div><div style="font-weight:800;font-size:28px;color:#8a6a2a;margin-top:6px">مدیرعامل · سعادت‌سازه</div>
  <div style="height:3px;background:#c9b48a;margin:22px 0"></div><div style="font-family:Mono;font-size:30px;color:#333;direction:ltr;text-align:right">0912 ••• •• ••</div></div>`; }
function blueprint(){ return `<svg class="bg" viewBox="0 0 1080 1920"><defs><pattern id="bpg" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#1c3f6e"/><path d="M40,0 H0 V40" stroke="#2d5a92" stroke-width="2" fill="none"/></pattern></defs>
  <rect width="1080" height="1920" fill="url(#bpg)"/>
  <g transform="translate(540,880)" stroke="#e8f1ff" fill="none"><rect x="-260" y="-260" width="520" height="520" stroke-width="10"/><rect x="-220" y="-220" width="440" height="440" stroke-width="4" stroke-dasharray="18 10"/>
   ${[[-150,-150],[150,-150],[-150,0],[150,0],[-150,150],[150,150]].map(([x,y],i)=>`<g id="bp-r${i}"><circle cx="${x}" cy="${y}" r="38" fill="#e8f1ff" fill-opacity=".9"/></g>`).join('')}
   <g id="bp-x" opacity="0" stroke="#ff4a3a" stroke-width="16" stroke-linecap="round"><path d="M-185,-35 l70,70 M-115,-35 l-70,70 M115,-35 l70,70 M185,-35 l-70,70"/></g></g>
  <text x="540" y="1260" font-family="Vz" font-weight="900" font-size="60" fill="#e8f1ff" text-anchor="middle">ستونِ س-۳ · برش</text>
  <text id="bp-t" x="540" y="1350" font-family="Vz" font-weight="900" font-size="50" fill="#ffb3a8" text-anchor="middle" opacity="0">تو نقشه: ۶ میلگرد · کار شده: ۴ تا</text>
  <text x="900" y="420" font-family="Vz" font-weight="900" font-size="56" fill="#e8f1ff" text-anchor="middle" opacity=".7">۱۳۵۳</text></svg>`; }

// 1. vote — Mansour, hand on the wall
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.55)">${roomSVG('v12',true)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2650) scale(2.15)">${oldMan('mz21')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div>`+voteCard('v12c',57,'گفتن: به منصور گوش بده','#5fa8ff');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE12||57;
  const c=$('v12c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v12c-n').textContent='٪'+fa(n); $('v12c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const b=blink(T,401,3); setT('mz21-el',`scale(1,${b})`); setT('mz21-er',`scale(1,${b})`); setT('mz21-head',`translate(0,-860) rotate(${wob(T,.3,2)*3})`);
  el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 2. 07:05 — you refuse; Kamran introduces himself (AD slot #1 = sticker on the hall wall)
SC.refuse={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${hallNum('rf','۵')}</div>${stickerAd(820,560,6,0.9)}
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(250,1830) scale(.95)">${hero('y13')}</g>
    <g transform="translate(560,1800) scale(.9)">${engineer('en2')}</g><g transform="translate(850,1830) scale(.95)">${kamran('km3')}</g></svg>
   ${bizCard('rf-card')}${badgeAt('۰۷:۰۵','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const L=linesOf('refuse'), lt=T-sc.s; hallUpdate('rf',T);
  faceAnim('y13',T,'you',402,3.0); faceAnim('km3',T,'kamran',403,2.8); const b=blink(T,404,3); setT('en2-el',`scale(1,${b})`); setT('en2-er',`scale(1,${b})`);
  const cd=$('rf-card'), a=eo(seg(T,L[2].s+0.2,L[2].s+0.7)); cd.style.opacity=a; cd.style.transform=`rotate(-5deg) translateY(${(1-a)*200}px)`;
  const [x,y,s]=camTrack(T,'refuse',{you:[280,880,1.25],kamran:[830,880,1.25]},[540,1000,1.05]); cam(el,x,y,s); }};

// 3. the padlock — "tomorrow, with a court order" -> Mansour at the door, Mahin pulls him in
SC.lock={fade:0.25,build(){
  return `<div id="lk-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0;transform:scale(1.7);transform-origin:692px 1080px">${basementBG('lk')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="lk-arm"><path d="M1200,1750 L760,1180 L680,1250 L1100,1880Z" fill="#17191e"/><path d="M790,1190 L700,1260" stroke="#f2f2ee" stroke-width="24"/><ellipse cx="670" cy="1130" rx="80" ry="64" fill="#e0b48f"/></g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 60% 55%,rgba(0,0,0,0) 35%,rgba(0,0,0,.65))"></div></div>
   <div id="lk-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0">${chainDoor('lkd',380)}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><clipPath id="lkc"><rect x="350" y="440" width="380" height="1120"/></clipPath>
     <g clip-path="url(#lkc)"><g id="lk-mz" transform="translate(500,1700) scale(1.0)">${oldMan('mz22')}</g><g id="lk-mh" transform="translate(680,1720) scale(1.0)">${lady('l32')}</g></g>
     <g transform="translate(900,2480) scale(1.5)">${kamran('km4')}</g></svg></div>`;
 },
 update(T,sc,el){ const L=linesOf('lock'), lt=T-sc.s; const ph=T>=L[2].s-0.25;
  $('lk-A').style.opacity=ph?0:1; $('lk-B').style.opacity=ph?1:0; $('lkdchain').setAttribute('opacity',0);
  if(!ph){ const a=eio(seg(lt,0.1,0.8)); setT('lk-arm',`translate(${(1-a)*260},${(1-a)*200}) rotate(${Math.sin(T*6)*0.6*seg(T,L[1].s,L[1].e)} 670 1130)`);
    el.style.transformOrigin='690px 1100px'; el.style.transform=`scale(${1+0.06*seg(lt,0,L[2].s-sc.s)})`; }
  else { faceAnim('km4',T,'kamran',405,2.8); setT('km4-head','translate(0,-940) rotate(-10)'); faceAnim('l32',T,'landlady',406,3.4);
    const b=blink(T,407,2.4); setT('mz22-el',`scale(1,${b})`); setT('mz22-er',`scale(1,${b})`);
    const pull=eio(seg(T,L[3].s,L[3].e+0.3)); setT('lk-mz',`translate(${500+pull*140},${1700-pull*20}) scale(${1-pull*.08})`); $('lk-mz').style.opacity=1-pull*0.7;
    el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.02+0.04*seg(T,L[2].s,sc.e)})`; }
 }};

// 4. outside — "Behrouz and the boss, together" (AD slot #2 = billboard)
SC.outside={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${buildingSVG()}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="602" y="440" width="456" height="330" fill="#1a1a1a"/><path d="M660,770 L660,860 M1000,770 L1000,860" stroke="#222" stroke-width="16"/>
    <g transform="translate(330,1860) scale(1.0)">${kamran('km5')}</g><g transform="translate(760,1860) scale(1.0)">${man('bz12')}</g></svg>
   <div style="position:absolute;left:614px;top:452px;width:432px;height:306px">${adPanel('inset:0',1.35)}</div>
   ${badgeAt('بهروز و رئیس، با هم','#f5a524',250)}`;
 },
 update(T,sc,el){ faceAnim('km5',T,'kamran',408,2.8); faceAnim('bz12',T,'behrouz',409,2.8); setT('km5-head','translate(0,-940) rotate(6)'); setT('bz12-head','translate(0,-940) rotate(-5)');
  const [x,y,s]=camTrack(T,'outside',{kamran:[360,900,1.22],behrouz:[740,900,1.22]},[540,1000,1.04]); cam(el,x,y,s); }};

// 5. 03:02 — Mansour in your room, counting the column
SC.count={fade:0.35,build(){
  return `<div style="position:absolute;inset:0">${roomSVG('cn',true)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="380" y="260" width="150" height="1260" fill="#232c3d"/><path d="M380,260 v1260 M530,260 v1260" stroke="#2c3750" stroke-width="6"/>
    <g id="cn-rip"></g><g transform="translate(560,1760) scale(1.0)">${oldMan('mz23')}</g>
    <path id="cn-arm" d="M420,1330 C410,1200 420,1100 455,980" stroke="#bfa67f" stroke-width="56" stroke-linecap="round" fill="none"/><circle id="cn-hand" cx="458" cy="968" r="30" fill="#e2b896"/>
    <g transform="translate(900,1880) scale(.85)" style="filter:brightness(.7)">${hero('y14')}</g></svg>
   ${badgeAt('۰۳:۰۲','#ff5a4a',250)}<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 45% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('count'), lt=T-sc.s; faceAnim('mz23',T,'mansour',410,3.0); setT('mz23-head',`translate(0,-860) rotate(${-8})`);
  let rip='', k=0; for(const tp of (CUES.taps||[])){ const dd=T-tp; if(dd>=0&&dd<0.18) k=Math.max(k,1-dd/0.18); if(dd>=0&&dd<0.9){ const r=20+dd*200; rip+=`<circle cx="458" cy="968" r="${r}" fill="none" stroke="#f5a524" stroke-width="${5*(1-dd/0.9)}" opacity="${1-dd/0.9}"/>`; } }
  $('cn-rip').innerHTML=rip; setT('cn-hand',`translate(${-k*8},0)`); setT('cn-arm',`translate(${-k*8},0)`);
  const b=blink(T,411,3); setT('y14-el',`scale(1,${b})`); setT('y14-er',`scale(1,${b})`);
  const [x,y,s]=camTrack(T,'count',{mansour:[520,900,1.22]},[540,1000,1.04]); cam(el,x,y,s+0.06*seg(T,L[1].s,L[2].e)); }};

// 6. the confession — blueprint 1353, 6 bars drawn, 4 built; the shaking; "in a notebook... in the column"
SC.confess={fade:0.3,build(){
  return `<div id="cf-A" style="position:absolute;inset:0;filter:sepia(.25)">${blueprint()}</div>
   <div id="cf-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0">${roomSVG('cf',true)}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="380" y="260" width="150" height="1260" fill="#232c3d"/>
     <g id="cf-xray" opacity="0"><rect x="392" y="700" width="126" height="260" fill="#9ad1ff" opacity=".25"/><rect x="415" y="760" width="80" height="120" rx="6" fill="#3f7a52" stroke="#bfe8ff" stroke-width="4"/><text x="455" y="830" font-family="Vz" font-weight="900" font-size="20" fill="#e8f1ff" text-anchor="middle">دفتر</text></g>
     <g transform="translate(720,2650) scale(2.1)">${oldMan('mz24')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.6))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('confess'), lt=T-sc.s; const ph=T<L[2].s-0.2?0:1;
  $('cf-A').style.opacity=ph?0:1; $('cf-B').style.opacity=ph?1:0;
  if(!ph){ const x=eo(seg(T,L[1].s-0.2,L[1].s+0.4)); $('bp-x').setAttribute('opacity',x); $('bp-t').setAttribute('opacity',x);
    for(const i of [2,3]){ $('bp-r'+i).setAttribute('opacity',1-x*0.75); }
    el.style.transformOrigin='540px 880px'; el.style.transform=`scale(${1+0.06*seg(lt,0,L[2].s-sc.s)})`; }
  else { faceAnim('mz24',T,'mansour',412,3.0); const shake=seg(T,L[2].s,L[2].s+0.5)*(1-seg(T,L[2].e-0.6,L[2].e));
    $('cf-xray').setAttribute('opacity',seg(T,L[3].s,L[3].s+0.6)*(1-seg(T,L[4].s,L[4].s+0.3)));
    setT('mz24-head',`translate(0,-860) rotate(${T>L[4].s-0.2?6:-3})`);
    el.style.transformOrigin='540px 760px'; el.style.transform=`translate(${(hash(Math.floor(T*30))-.5)*16*shake}px,${(hash(Math.floor(T*30)+3)-.5)*12*shake}px) scale(${1.02+0.04*seg(T,L[2].s,sc.e)})`; }
 }};

// 7. "I'm late home, aren't I?" — Mahin comes for him
SC.mahin12={fade:0.25,build(){
  return `<div style="position:absolute;inset:0">${roomDoorSVG('mh12')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="320" y="380" width="440" height="1150" fill="#ffd9a0" opacity=".75"/>
    <g transform="translate(560,1700) scale(1.0)">${lady('l33')}</g><g transform="translate(170,2300) scale(1.3)">${oldMan('mz25')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>`;
 },
 update(T,sc,el){ doorUpdate('mh12',T,0,0,0); faceAnim('l33',T,'landlady',413,3.2); faceAnim('mz25',T,'mansour',414,3.0); setT('mz25-head','translate(0,-860) rotate(8)');
  const [x,y,s]=camTrack(T,'mahin12',{mansour:[300,1000,1.12],landlady:[560,880,1.22]},[540,1000,1.04]); cam(el,x,y,s); }};

// 8. 03:31 — unknown number: tomorrow 9:00, drill, column. — K.S.
SC.sms12={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#18202e 0%,#06080c 70%)"></div>
  <div class="phone" id="s12-ph" style="left:240px;top:280px;width:600px;height:1100px;background:linear-gradient(180deg,#141a26,#0a0d14)"><div class="notch"></div>
   <div style="text-align:center;margin-top:110px"><div class="mono" style="font-family:Mono;font-weight:700;font-size:116px">03:31</div><div style="font-size:28px;opacity:.7;font-weight:700">شنبه، ۲۵ آبان</div></div>
   <div id="s12-m" style="margin:40px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:18px 24px;opacity:0">
    <div style="display:flex;justify-content:space-between;font-size:20px;opacity:.7;font-weight:700"><span>شماره‌ی ناشناس</span><span>الان</span></div>
    <div style="font-size:34px;font-weight:900;margin-top:6px;line-height:1.5">فردا ساعت ۹.<br>با دریل میایم.<br>از ستون شروع می‌کنیم.<br><span style="opacity:.7">— ک.س</span></div></div></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s; const m=$('s12-m'), a=seg(lt,0.6,0.9); m.style.opacity=a; m.style.transform=`translateY(${(1-backOut(a))*-60}px)`;
  const v=(lt>0.6&&lt<1.0); $('s12-ph').style.transform=`translate(${v?(hash(Math.floor(T*60))-.5)*14:0}px,0)`;
  el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 9. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:110px;line-height:1.2">صبح دریل میاد.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','کلید رو بردار،<br>امشب برو پایین','#f5a524','c-a')}${doorCard('ب','صبر کن، به<br>کارشناس نشون بده','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← مهین خانم بفهمه، بیرونت می‌کنه</div><div style="width:400px;text-align:center;color:#5fa8ff">← دفتر ممکنه بیفته دستِ رئیس</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 10. end → part 13
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۱۲','درِ زیرزمین · قسمت ۱۳'); }, update:base.update}; })();
