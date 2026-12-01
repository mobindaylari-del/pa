// ===================== EPISODE 5 SCENES =====================
function oldMan(id){ // Mansour — frail, pyjamas + cardigan
  const SK='#e2b896', SKD='#c99c7b';
  return `<g id="${id}">
  <ellipse cx="0" cy="0" rx="150" ry="22" fill="#000" opacity=".25"/>
  <rect x="-70" y="-300" width="56" height="290" rx="12" fill="#7d8aa6"/><rect x="14" y="-300" width="56" height="290" rx="12" fill="#74809b"/>
  ${Array.from({length:6},(_,i)=>`<path d="M${-70+i*24},-300 v290" stroke="#9aa6bf" stroke-width="5"/>`).join('')}
  <ellipse cx="-44" cy="-12" rx="46" ry="17" fill="#5a3b44"/><ellipse cx="44" cy="-12" rx="46" ry="17" fill="#50343c"/>
  <path d="M-128,-720 C-150,-640 -158,-460 -150,-280 L150,-280 C158,-460 150,-640 128,-720 C70,-748 -70,-748 -128,-720Z" fill="#c8b08a"/>
  <path d="M-40,-730 L-20,-290 M40,-730 L20,-290" stroke="#b39a74" stroke-width="7"/>
  <path d="M-40,-736 L0,-660 L40,-736Z" fill="#9aa6bf"/>${Array.from({length:4},(_,i)=>`<path d="M${-30+i*20},-726 v60" stroke="#7d8aa6" stroke-width="4"/>`).join('')}
  <path d="M-128,-716 C-176,-630 -180,-500 -172,-400 L-128,-400 C-128,-500 -120,-620 -104,-680Z" fill="#bfa67f"/>
  <path d="M128,-716 C176,-630 180,-500 172,-400 L128,-400 C128,-500 120,-620 104,-680Z" fill="#b39a74"/>
  <circle cx="-150" cy="-385" r="24" fill="${SK}"/><circle cx="150" cy="-385" r="24" fill="${SKD}"/>
  <rect x="-26" y="-790" width="52" height="60" fill="${SKD}"/>
  <g id="${id}-head" transform="translate(0,-860)">
    <ellipse cx="-80" cy="8" rx="14" ry="22" fill="${SKD}"/><ellipse cx="80" cy="8" rx="14" ry="22" fill="${SKD}"/>
    <ellipse cx="0" cy="0" rx="80" ry="94" fill="${SK}"/>
    <path d="M-78,-20 C-84,-70 -40,-96 0,-96 C40,-96 84,-70 78,-20 C70,-50 50,-58 40,-58 C20,-40 -20,-40 -40,-58 C-50,-58 -70,-50 -78,-20Z" fill="#d9d6d0"/>
    <path d="M-70,30 C-66,96 -30,110 0,110 C30,110 66,96 70,30 C58,70 30,80 0,80 C-30,80 -58,70 -70,30Z" fill="#e8e5e0"/>
    <path d="M-40,-40 q20,-6 40,0 M-30,-28 q30,-4 60,0" stroke="#c99c7b" stroke-width="3" fill="none"/>
    <path id="${id}-bl" d="M-58,-22 q18,-8 36,0" stroke="#d9d6d0" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path id="${id}-br" d="M22,-22 q18,-8 36,0" stroke="#d9d6d0" stroke-width="9" fill="none" stroke-linecap="round"/>
    <g transform="translate(-32,0)"><g id="${id}-el"><ellipse rx="8" ry="5" fill="#2a1d1a"/></g></g>
    <g transform="translate(32,0)"><g id="${id}-er"><ellipse rx="8" ry="5" fill="#2a1d1a"/></g></g>
    <path d="M-46,10 q14,6 28,0 M18,10 q14,6 28,0" stroke="#b98a6a" stroke-width="3" fill="none"/>
    <path d="M0,14 q-10,20 4,24" stroke="#b98a6a" stroke-width="5" fill="none"/>
    <g transform="translate(0,58)"><ellipse id="${id}-m" rx="14" ry="3" fill="#6b3a3a"/></g>
  </g></g>`;
}
function leila(id){ // neighbour — young woman, headscarf + manteau
  const SK='#efc8a8', SKD='#d9ac8b';
  return `<g id="${id}">
  <ellipse cx="0" cy="0" rx="150" ry="22" fill="#000" opacity=".25"/>
  <rect x="-66" y="-330" width="52" height="320" rx="12" fill="#2a3550"/><rect x="14" y="-330" width="52" height="320" rx="12" fill="#253049"/>
  <ellipse cx="-42" cy="-12" rx="44" ry="17" fill="#eee"/><ellipse cx="42" cy="-12" rx="44" ry="17" fill="#e4e4e4"/>
  <path d="M-120,-760 C-142,-680 -150,-500 -152,-300 L152,-300 C150,-500 142,-680 120,-760 C70,-786 -70,-786 -120,-760Z" fill="#2f8f86"/>
  <path d="M0,-740 L0,-310" stroke="#267a72" stroke-width="5"/>${[-660,-580,-500,-420].map(y=>`<circle cx="-14" cy="${y}" r="7" fill="#1f5e58"/>`).join('')}
  <path d="M-120,-756 C-166,-676 -170,-540 -164,-440 L-120,-440 C-120,-540 -112,-650 -96,-712Z" fill="#2a8279"/>
  <path d="M120,-756 C166,-676 170,-540 164,-440 L120,-440 C120,-540 112,-650 96,-712Z" fill="#267a72"/>
  <circle cx="-142" cy="-424" r="24" fill="${SK}"/><circle cx="142" cy="-424" r="24" fill="${SKD}"/>
  <g id="${id}-head" transform="translate(0,-880)">
    <path d="M-104,-10 C-110,-110 -50,-140 0,-140 C50,-140 110,-110 104,-10 C110,60 90,120 70,150 L-70,150 C-90,120 -110,60 -104,-10Z" fill="#d9a441"/>
    <ellipse cx="0" cy="10" rx="74" ry="86" fill="${SK}"/>
    <path d="M-80,-30 C-70,-90 70,-90 80,-30 C60,-60 30,-66 0,-66 C-30,-66 -60,-60 -80,-30Z" fill="#3b281d"/>
    <path d="M-86,-40 C-80,-110 80,-110 86,-40 C70,-96 -70,-96 -86,-40Z" fill="#c8922f"/>
    <path id="${id}-bl" d="M-50,-14 q16,-8 32,0" stroke="#3b281d" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path id="${id}-br" d="M18,-14 q16,-8 32,0" stroke="#3b281d" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g transform="translate(-30,10)"><g id="${id}-el"><ellipse rx="9" ry="11" fill="#1b1b1b"/><circle cx="-3" cy="-3" r="3" fill="#fff"/></g></g>
    <g transform="translate(30,10)"><g id="${id}-er"><ellipse rx="9" ry="11" fill="#1b1b1b"/><circle cx="-3" cy="-3" r="3" fill="#fff"/></g></g>
    <ellipse cx="-46" cy="40" rx="15" ry="8" fill="#ee9c8a" opacity=".45"/><ellipse cx="46" cy="40" rx="15" ry="8" fill="#ee9c8a" opacity=".45"/>
    <path d="M0,22 q-8,14 4,18" stroke="#c98d6c" stroke-width="4" fill="none"/>
    <g transform="translate(0,58)"><ellipse id="${id}-m" rx="15" ry="3" fill="#a3343f"/></g>
  </g></g>`;
}
function badgeAt(text,col='#f5a524',top=250){ return `<div class="abs bdg" style="top:${top}px;left:0;right:0;text-align:center"><span class="badge" style="border-color:${col};color:${col}">${text}</span></div>`; }
function phoneScreen(id,name,sub){
  return `<div class="phone" id="${id}" style="left:250px;top:330px;width:580px;height:1060px;background:linear-gradient(180deg,#1b2a44,#0a0d14)">
   <div class="notch"></div>
   <div style="text-align:center;margin-top:150px;font-size:30px;opacity:.7;font-weight:700">${sub}</div>
   <div style="text-align:center;margin-top:30px"><div style="width:180px;height:180px;border-radius:90px;margin:0 auto;background:#3a4a6a;display:flex;align-items:center;justify-content:center;font-family:Lz;font-size:90px">ب</div></div>
   <div style="text-align:center;font-family:Lz;font-size:66px;margin-top:20px">${name}</div>
   <div style="position:absolute;bottom:110px;left:0;right:0;display:flex;justify-content:space-around">
    <div style="width:130px;height:130px;border-radius:65px;background:#e0443e"></div><div class="ph-acc" style="width:130px;height:130px;border-radius:65px;background:#33c759"></div></div></div>`;
}

// 1. vote (Behrouz on the stairs)
SC.vote={fade:0.01,build(){
  return stairsLight('v5')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2330) scale(1.35)">${man('b5v')}</g></svg>`+voteCard('v5c',74,'گفتن: به بهروز کمک کن','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE5||74;
  const c=$('v5c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v5c-n').textContent='٪'+fa(n); $('v5c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const b=blink(T,121,2.8); setT('b5v-el',`scale(1,${b})`); setT('b5v-er',`scale(1,${b})`);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 2. rewind: two hours earlier — Mahin wakes Mansour in the basement room
SC.rewind={fade:0.2,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.55) saturate(.6)">${SC.room.build().replace(/<div class="ttl"[\s\S]*$/,'')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="rw-man" transform="translate(470,1420) scale(.62)">${oldMan('mn1')}</g>
    <g transform="translate(760,1560) scale(.72)">${lady('l10')}</g></svg>
   <div id="rw-vhs" style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 2px,rgba(0,0,0,0) 2px 6px);mix-blend-mode:overlay"></div>
   ${badgeAt('◀◀ دو ساعت قبل','#e8d9b5')}`;
 },
 update(T,sc,el){ const L=linesOf('rewind'), lt=T-sc.s, d=sc.e-sc.s;
  const ml=talk(T,'landlady'); setT('l10-m',`scale(1,${1+ml*3.2})`); setT('l10-head','translate(0,-826) rotate(-8)');
  const mm=talk(T,'mansour'); setT('mn1-m',`scale(1,${1+mm*3.2})`);
  const up=eio(seg(T,L[2].s,L[2].e+0.5)); setT('rw-man',`translate(470,${1420-up*30}) scale(.62)`); setT('mn1-head',`translate(0,-860) rotate(${lerp(-10,0,up)})`);
  const g=lt<0.4?(hash(Math.floor(T*30))-.5)*30:0; el.style.transform=`translate(${g}px,0) scale(${1.02+0.04*eio(seg(lt,0,d))})`;
  el.style.filter=lt<0.4?'hue-rotate(40deg) saturate(1.6)':'sepia(.35)'; }};

// 3. upstairs: "part 3 · that night" — Mahin leads Mansour up the dark stairs
SC.upstairs={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.35) saturate(.5)">${stairsLight('us5')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="us-a" transform="translate(500,1500) scale(.38)" style="filter:brightness(.4)">${oldMan('mn2')}</g>
    <g id="us-b" transform="translate(600,1520) scale(.36)" style="filter:brightness(.4)">${lady('l11')}</g></svg>
   ${badgeAt('قسمت ۳ · همون شب','#e8d9b5')}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const p=eio(seg(lt,0,d)); const bob=Math.abs(Math.sin(lt*5))*8;
  setT('us-a',`translate(${500},${lerp(1500,1050,p)+bob}) scale(${lerp(.38,.22,p)})`); setT('us-b',`translate(${600},${lerp(1520,1070,p)+bob}) scale(${lerp(.36,.21,p)})`);
  el.style.filter='sepia(.4)'; }};

// 4. now — hallway, you + Behrouz
SC.now={fade:0.2,build(){
  return hallNum('h5n','۸')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g transform="translate(730,1760) scale(.92)">${man('b5n')}</g><g transform="translate(300,1800) scale(.8)">${hero('y5n')}</g></svg>${badgeAt('حالا ▶▶')}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; hallUpdate('h5n',T);
  const mb=talk(T,'behrouz'); setT('b5n-m',`scale(1,${1+mb*3.4})`); const my=talk(T,'you'); setT('y5n-m',`scale(1,${1+my*3.4})`);
  const b=blink(T,123,2.9); setT('b5n-el',`scale(1,${b})`); setT('b5n-er',`scale(1,${b})`); setT('y5n-el',`translate(6,0) scale(1,${b})`); setT('y5n-er',`translate(6,0) scale(1,${b})`);
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 5. day one flashback — dark car parked in front of the building
SC.day1={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${buildingSVG()}</div>
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(260,1700)">
   <path d="M-220,-60 L-170,-150 L130,-150 L200,-60 L240,-50 L240,30 L-240,30 L-240,-50Z" fill="#20242c"/><path d="M-150,-140 L-110,-70 L110,-70 L120,-140Z" fill="#3a4a5c"/>
   <circle cx="-140" cy="30" r="44" fill="#111"/><circle cx="140" cy="30" r="44" fill="#111"/><circle cx="-30" cy="-105" r="10" fill="#e8e8e8" opacity=".4"/></g>
   <g id="d1-hero" transform="translate(980,1660) scale(.3)">${heroBack('d1h')}</g></svg>
   ${badgeAt('قسمت ۱ · روز اول','#e8d9b5')}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const p=eio(seg(lt,0,d)); const bob=Math.abs(Math.sin(lt*4.2*Math.PI/2))*8;
  setT('d1-hero',`translate(${lerp(980,640,p)},${lerp(1660,1570,p)-bob}) scale(${lerp(.3,.27,p)})`);
  el.style.filter='sepia(.45) brightness(.95)'; el.style.transformOrigin='300px 1600px'; el.style.transform=`scale(${1+0.1*p})`; }};

// 6. business card + allegiance slider
SC.bcard={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:blur(6px) brightness(.8);transform:scale(1.15)">${hallNum('h5c','۸')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2330) scale(1.4)">${man('b5c')}</g></svg>
   <div id="bc-card" style="position:absolute;left:230px;top:1160px;width:620px;height:330px;background:#f7f3ea;border-radius:18px;box-shadow:0 30px 70px rgba(0,0,0,.5);padding:36px 44px;color:#1b2640;transform:rotate(-6deg)">
     <div style="font-family:Lz;font-size:66px">بهروز صدری</div><div style="font-weight:800;font-size:28px;opacity:.65">مشاور سرمایه‌گذاری ساختمان</div>
     <div style="height:4px;background:#c9a24a;width:120px;margin:18px 0"></div><div class="mono" style="font-family:Mono;font-weight:700;font-size:34px;text-align:right">0912 ••• ••••</div></div>
   <div id="bc-meter" class="card" style="left:70px;right:70px;top:230px;height:170px;background:rgba(14,18,28,.9);padding:24px 40px">
     <div style="display:flex;justify-content:space-between;font-weight:900;font-size:32px"><span style="color:#5fa8ff">مهین خانم</span><span style="color:#f5a524">بهروز</span></div>
     <div style="position:relative;height:16px;background:linear-gradient(90deg,#f5a524,#2a303c 50%,#5fa8ff);border-radius:8px;margin-top:22px"><div id="bc-dot" style="position:absolute;top:-12px;width:40px;height:40px;border-radius:20px;background:#fff;box-shadow:0 0 20px #fff;left:50%;margin-left:-20px"></div></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('bcard'),lt=T-sc.s,d=sc.e-sc.s;
  const m=talk(T,'behrouz'); setT('b5c-m',`scale(1,${1+m*3.4})`);
  const c=$('bc-card'), a=seg(lt,0.1,0.6); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*300}px) rotate(-6deg)`;
  const mt=$('bc-meter'), b=seg(T,L[0].e-0.2,L[0].e+0.2); mt.style.opacity=b; $('bc-dot').style.left=lerp(50,22,eio(seg(T,L[0].e,L[0].e+0.8)))+'%';
  el.style.transform=`scale(${1+0.04*eio(seg(lt,0,d))})`; }};

// 7. night — 03:02, sound from below
SC.night5={fade:0.4,build(){
  return SC.clock.build()+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="n5-rings"></g></svg>`;
 },
 update(T,sc,el){ SC.clock.update(T,sc,el); const lt=T-sc.s; let r='';
  for(const k of [0.6,1.6,2.6,3.6,4.6]){ const dt=lt-k; if(dt<0||dt>1.2) continue; r+=`<ellipse cx="540" cy="1820" rx="${60+dt*520}" ry="${20+dt*140}" fill="none" stroke="#f3c27a" stroke-width="${5*(1-dt/1.2)}" opacity="${(1-dt/1.2)*.7}"/>`; }
  $('n5-rings').innerHTML=r; }};

// 8. at Mahin's door
SC.mdoor={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.4) saturate(.7)">${hallNum('h5d','۵')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="350" y="1556" width="380" height="10" fill="#ffcf8a" opacity=".8"/>
    <g transform="translate(540,2300) scale(1.3)" style="filter:brightness(.6)">${heroBack('h5m')}</g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1+0.08*eio(seg(lt,0,d))})`; }};

// 9. phone rings — then the window shatters
SC.stone={fade:0.3,build(){
  let cracks=''; for(let i=0;i<14;i++){ const a=i/14*Math.PI*2+hash(i)*.3; const r=200+hash(i+3)*300; cracks+=`<path d="M780,820 L${780+Math.cos(a)*r*.5},${820+Math.sin(a)*r*.5} L${780+Math.cos(a+.1)*r},${820+Math.sin(a+.1)*r}" stroke="#e8f0ff" stroke-width="4" fill="none"/>`; }
  return `<div style="position:absolute;inset:0">${roomSVG('rs5',true)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="st5-cr" opacity="0">${cracks}<circle cx="780" cy="820" r="40" fill="#0a0f1a"/></g>
    <g id="st5-rock" opacity="0" transform="translate(540,1600)"><ellipse rx="60" ry="44" fill="#6b6b6b"/><path d="M-50,-10 C-20,-60 40,-50 56,0 C40,40 -30,44 -50,-10Z" fill="#f2ede0"/><text x="2" y="10" font-family="Hand" font-weight="700" font-size="22" fill="#c0262d" text-anchor="middle">اسباب‌کشی کن!</text></g></svg>
   ${phoneScreen('st5-ph','بهروز صدری','تماس ورودی…')}
   <div id="st5-note" style="position:absolute;left:190px;top:700px;width:700px;height:420px;background:#f2ede0;transform:rotate(-5deg);opacity:0;box-shadow:0 30px 80px rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;font-family:Hand;font-weight:700;font-size:118px;color:#c0262d">اسباب‌کشی کن!</div>`;
 },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s; const ph=$('st5-ph'); const k=1.6;
  const pa=seg(lt,0.05,0.35)*(1-seg(lt,k,k+0.15)); ph.style.opacity=pa; ph.style.transform=`translate(${lt<k?(hash(Math.floor(T*60))-.5)*14:0}px,0)`;
  $('st5-cr').setAttribute('opacity',lt>k?1:0); $('st5-rock').setAttribute('opacity',lt>k+0.1?1:0);
  const n=$('st5-note'), na=seg(lt,k+1.0,k+1.4); n.style.opacity=na; n.style.transform=`rotate(-5deg) scale(${lerp(1.4,1,eo(na))})`;
  const sh=lt-k; const s2=sh>0&&sh<0.4?(1-sh/0.4)*24:0;
  el.style.transform=`translate(${(hash(Math.floor(T*30))-.5)*s2}px,${(hash(Math.floor(T*30)+1)-.5)*s2}px)`; }};

// 10. the car outside (night exterior + BILLBOARD ad)
SC.car={fade:0.3,build(){
  return SC.night.build().replace('<span class="badge">همون شب</span>','<span class="badge">ساعت ۴ صبح</span>')+`
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(300,1720)">
    <path d="M-220,-60 L-170,-150 L130,-150 L200,-60 L240,-50 L240,30 L-240,30 L-240,-50Z" fill="#14171d"/><path d="M-150,-140 L-110,-70 L110,-70 L120,-140Z" fill="#20303f"/>
    <circle cx="-140" cy="30" r="44" fill="#000"/><circle cx="140" cy="30" r="44" fill="#000"/>
    <rect id="car-tl" x="-236" y="-46" width="20" height="16" fill="#ff2a2a"/><circle id="car-glow" cx="-226" cy="-38" r="40" fill="#ff2a2a" opacity=".3"/>
    <circle cx="-40" cy="-100" r="8" fill="#ffb347" id="car-cig" opacity=".0"/></g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; $('n3-lady').setAttribute('opacity',0);
  const tm=$('n3-time'); tm.style.clipPath=`inset(0 0 0 ${100-seg(lt,0.1,0.7)*100}%)`; $('n3-bb').style.opacity=.92+.08*Math.sin(T*13)*Math.sin(T*3);
  const g=.6+.4*Math.sin(T*2); $('car-glow').setAttribute('opacity',.25*g); $('car-cig').setAttribute('opacity',(Math.sin(T*1.3)>.6)?.9:.15);
  el.style.transformOrigin='300px 1650px'; el.style.transform=`scale(${1.05+0.12*eio(seg(lt,0,d))})`; }};

// 11. morning lobby — Leila (+ lobby ad poster)
SC.leila={fade:0.4,build(){
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#e7dcc4"/><rect y="1180" width="1080" height="380" fill="#3f6b5a"/><rect y="1560" width="1080" height="360" fill="#b8b0a4"/>
   <rect x="60" y="300" width="380" height="1260" fill="#3a2c22"/><rect x="80" y="320" width="340" height="1240" fill="#7fa3c0" opacity=".7"/>${Array.from({length:5},(_,i)=>`<rect x="${100+i*64}" y="320" width="10" height="1240" fill="#2b221b"/>`).join('')}
   <g transform="translate(760,560)"><rect x="-140" y="0" width="280" height="420" rx="8" fill="#8c6a4a"/>${Array.from({length:12},(_,i)=>`<rect x="${-124+(i%3)*84}" y="${16+Math.floor(i/3)*100}" width="76" height="88" rx="4" fill="#b89470"/><circle cx="${-86+(i%3)*84}" cy="${70+Math.floor(i/3)*100}" r="5" fill="#5a3d2b"/>`).join('')}</g>
   <g transform="translate(860,1080) rotate(3)"><rect x="-80" y="-60" width="170" height="120" fill="#fff"/><text x="5" y="-20" font-family="Lz" font-size="20" fill="#222" text-anchor="middle">گزارش بازدید</text><rect x="-40" y="0" width="90" height="30" fill="none" stroke="#c0262d" stroke-width="4"/><text x="5" y="22" font-family="Lz" font-size="18" fill="#c0262d" text-anchor="middle">پرخطر</text></g></svg>
   ${adPanel('left:520px;top:250px;width:250px;height:250px;transform:rotate(-2deg)',0.85)}
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(720,1840) scale(.95)">${leila('le')}</g><g transform="translate(250,2150) scale(1.15)">${heroBack('h5l')}</g></svg>
   ${badgeAt('صبح')}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const m=talk(T,'leila'); setT('le-m',`scale(1,${1+m*3.4})`);
  const b=blink(T,125,2.6); setT('le-el',`scale(1,${b})`); setT('le-er',`scale(1,${b})`); setT('le-head',`translate(0,-880) rotate(${wob(T,.3,2)*2})`);
  el.style.transformOrigin='700px 1000px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 12. Behrouz calls
SC.call5={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.7)">${roomSVG('rc5',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">${Array.from({length:8},(_,i)=>{const a=i/8*6.28;return `<path d="M780,820 L${780+Math.cos(a)*160},${820+Math.sin(a)*160}" stroke="#fff" stroke-width="4" opacity=".8"/>`;}).join('')}
    <rect x="700" y="760" width="160" height="40" fill="#d9c9a0" transform="rotate(30 780 780)"/><rect x="700" y="820" width="160" height="40" fill="#d9c9a0" transform="rotate(-30 780 840)"/></svg>
   ${phoneScreen('c5-ph','بهروز صدری','در حال تماس · ۰۰:۰۷')}`;
 },
 update(T,sc,el){ const lt=T-sc.s; const ph=$('c5-ph'); ph.style.opacity=seg(lt,0.05,0.4); }};

// 13. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:118px;line-height:1.2">بهروز می‌پرسه.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','جای صدا<br>رو بگو','#f5a524','c-a')}${doorCard('ب','بگو<br>«نشنیدم»','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← بهروز درِ مادرش رو می‌شکنه</div><div style="width:400px;text-align:center;color:#5fa8ff">← شکّت رو پنهون می‌کنی</div></div>
  <div id="c-foot" class="abs" style="top:1240px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s; const L=linesOf('choice');
  const h=$('c-head'), a1=seg(lt,0.05,0.4); h.style.opacity=a1; h.style.transform=`scale(${lerp(1.25,1,eo(a1))})`;
  const da=$('c-a'), db=$('c-b'); const a2=seg(lt,0.2,0.6), a3=seg(lt,0.3,0.7);
  const hiA = T>=L[1].s-0.1 && T<L[2].s-0.1 ? 1 : 0, hiB = T>=L[2].s-0.1 && T<L[3].s-0.1 ? 1:0, both=T>=L[3].s-0.1?1:0;
  const pul=.5+.5*Math.sin(T*5);
  const fA=hiA?1:(hiB?0.35:(both?0.75+.25*pul:0.7)), fB=hiB?1:(hiA?0.35:(both?0.75+.25*(1-pul):0.7));
  da.style.opacity=a2*lerp(.55,1,fA); db.style.opacity=a3*lerp(.55,1,fB);
  da.style.transform=`translateY(${(1-eo(a2))*120}px) scale(${1+hiA*.06})`; db.style.transform=`translateY(${(1-eo(a3))*120}px) scale(${1+hiB*.06})`;
  da.querySelector('.dglow').style.opacity=fA; db.querySelector('.dglow').style.opacity=fB;
  da.querySelector('.dleaf').setAttribute('d',`M40,40 L${300-hiA*60},${70+hiA*20} L${300-hiA*60},${580-hiA*20} L40,600Z`);
  db.querySelector('.dleaf').setAttribute('d',`M40,40 L${300-hiB*60},${70+hiB*20} L${300-hiB*60},${580-hiB*20} L40,600Z`);
  const f=$('c-foot'), a4=seg(T,L[3].s-0.2,L[3].s+0.2); f.style.opacity=a4; f.style.transform=`translateY(${(1-eo(a4))*30}px)`;
 }};

// 14. end → part 6
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۵','درِ زیرزمین · قسمت ۶'); }, update:base.update}; })();
