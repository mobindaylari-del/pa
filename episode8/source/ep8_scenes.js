// ===================== EPISODE 8 SCENES =====================
// Mahin's bedroom — bed on the left, big wooden wardrobe (one mirror door) on the right, box on top = AD slot
function bedroomBG(p,adBox=true){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs>
   <pattern id="${p}wp" width="80" height="110" patternUnits="userSpaceOnUse"><rect width="80" height="110" fill="#4a3a33"/><path d="M40,14 q14,20 0,40 q-14,-20 0,-40Z" fill="#54423a"/><circle cx="0" cy="80" r="5" fill="#54423a"/><circle cx="80" cy="80" r="5" fill="#54423a"/></pattern>
   <linearGradient id="${p}mir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fb4c4"/><stop offset=".5" stop-color="#5f7486"/><stop offset="1" stop-color="#8aa0b2"/></linearGradient>
   <radialGradient id="${p}lt" cx=".2" cy=".25" r=".9"><stop offset="0" stop-color="#ffd59a" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs>
  <rect width="1080" height="1400" fill="url(#${p}wp)"/><rect y="1380" width="1080" height="540" fill="#2b1c14"/>${Array.from({length:8},(_,i)=>`<path d="M0,${1420+i*64} h1080" stroke="#22160f" stroke-width="5"/>`).join('')}
  <g transform="translate(40,980)"><rect x="0" y="-180" width="40" height="560" rx="10" fill="#3b2516"/><rect x="0" y="120" width="460" height="200" rx="16" fill="#efeae0"/><rect x="0" y="90" width="460" height="60" rx="16" fill="#f7f3ea"/><ellipse cx="120" cy="100" rx="90" ry="40" fill="#fbf8f2"/><path d="M0,320 h460" stroke="#d6cfc0" stroke-width="6"/></g>
  <g transform="translate(0,120) scale(1,.9)"><g id="${p}ward"><rect x="540" y="250" width="500" height="1170" rx="8" fill="#3c2414"/><rect x="530" y="230" width="520" height="40" rx="6" fill="#4a2e1a"/>
   <rect x="560" y="290" width="235" height="1100" fill="#140c07"/>
   <g id="${p}wdR"><rect x="795" y="290" width="225" height="1100" fill="#4a2c17"/><rect x="820" y="330" width="175" height="1020" rx="6" fill="none" stroke="#3a2212" stroke-width="10"/><rect x="805" y="800" width="14" height="90" rx="6" fill="#c9a45a"/></g>
   <g id="${p}wdL"><rect x="560" y="290" width="235" height="1100" fill="#4f3019"/><rect x="590" y="330" width="175" height="1020" rx="8" fill="url(#${p}mir)"/><path d="M610,380 L700,300 M620,520 L760,390" stroke="#fff" stroke-opacity=".25" stroke-width="10"/><rect x="772" y="800" width="14" height="90" rx="6" fill="#c9a45a"/></g>
   <path d="M790,290 v1100" stroke="#24150b" stroke-width="6"/>
   <rect x="560" y="1390" width="480" height="30" fill="#2e1b0e"/></g></g>
  ${adBox?`<g transform="translate(600,187)"><rect width="400" height="140" fill="#cfa56a"/><path d="M0,0 L40,-30 L440,-30 L400,0Z" fill="#dcb57c"/><path d="M400,0 L440,-30 L440,110 L400,140Z" fill="#b98f55"/></g>`:''}
  <rect x="150" y="300" width="230" height="300" fill="#2a1d18"/><rect x="166" y="316" width="198" height="268" fill="#0d1526"/><path d="M265,316 v268 M166,450 h198" stroke="#2a1d18" stroke-width="10"/>
  <rect width="1080" height="1920" fill="url(#${p}lt)"/></svg>
  ${adBox?`<div class="${p}-ad" style="position:absolute;left:612px;top:195px;width:376px;height:124px">${adPanel('inset:0',0.62)}</div>`:''}`;
}
function kid(id){ // little Behrouz, years ago
  return `<g id="${id}"><ellipse cx="0" cy="0" rx="90" ry="14" fill="#000" opacity=".25"/>
   <rect x="-40" y="-170" width="34" height="160" rx="10" fill="#3a4a6a"/><rect x="6" y="-170" width="34" height="160" rx="10" fill="#34445f"/>
   <path d="M-80,-400 C-90,-330 -92,-250 -86,-160 L86,-160 C92,-250 90,-330 80,-400 C40,-414 -40,-414 -80,-400Z" fill="#c8513a"/><path d="M-80,-330 h160 M-84,-260 h168" stroke="#e8e0d0" stroke-width="14"/>
   <circle cx="-88" cy="-220" r="18" fill="#c99572"/><circle cx="88" cy="-220" r="18" fill="#b07f5e"/>
   <g id="${id}-head" transform="translate(0,-500)"><ellipse cx="0" cy="0" rx="86" ry="94" fill="#c99572"/><path d="M-86,-20 C-90,-90 -30,-106 0,-106 C40,-106 92,-90 86,-20 C70,-60 40,-66 0,-64 C-40,-66 -70,-56 -86,-20Z" fill="#1f1713"/>
    <g transform="translate(-32,6)"><g id="${id}-el"><ellipse rx="10" ry="12" fill="#1b1b1b"/></g></g><g transform="translate(32,6)"><g id="${id}-er"><ellipse rx="10" ry="12" fill="#1b1b1b"/></g></g>
    <path d="M-30,46 q30,22 60,0" stroke="#5a2424" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>`;
}
function stampPaper(){ return `<div style="position:absolute;left:0;top:0;width:100%;height:100%;background:#f6f3ea;border-radius:8px;padding:34px 36px;box-shadow:0 20px 50px rgba(0,0,0,.45)">
  <div style="font-weight:900;font-size:40px;color:#222;text-align:center">گواهیِ پزشکی</div><div style="height:4px;background:#ccc;margin:16px 0 22px"></div>
  ${[90,76,84,60,88,70].map(w=>`<div style="height:14px;width:${w}%;background:#bbb;border-radius:7px;margin:14px 0"></div>`).join('')}
  <div style="position:absolute;left:46px;bottom:40px;width:130px;height:130px;border:7px solid #c0392b;border-radius:50%;transform:rotate(-14deg);display:flex;align-items:center;justify-content:center;color:#c0392b;font-weight:900;font-size:26px;text-align:center;line-height:1.2">عدمِ<br>صلاحیت</div></div>`; }

// 1. vote — Mansour smiling, unaware
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.75)">${livingBG('v8')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2700) scale(2.3)">${oldMan('mz10')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>`+voteCard('v8c',55,'گفتن: قایمش کن','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE8||55;
  const c=$('v8c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v8c-n').textContent='٪'+fa(n); $('v8c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const b=blink(T,201,3.0); setT('mz10-el',`scale(1,${b})`); setT('mz10-er',`scale(1,${b})`); setT('mz10-m','scale(1.4,2)'); setT('mz10-head',`translate(0,-860) rotate(${wob(T,.3,2)*3})`);
  el.style.transformOrigin='540px 700px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 2. "30 seconds" — knocking, Mahin hisses: bedroom! wardrobe!
SC.hide={fade:0.15,build(){
  return `<div style="position:absolute;inset:0">${livingBG('hd')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(560,2350) scale(1.7)">${lady('l20')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>
   ${badgeAt('<span id="hd-sec">۳۰</span> ثانیه','#ff5a4a',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('l20',T,'landlady',202,3.6); setT('l20-head',`translate(0,-826) rotate(${-6+wob(T,1.4,3)*4})`);
  $('hd-sec').textContent=fa(Math.max(0,30-Math.floor(lt*2.5))); const k=knockAmt(T);
  el.style.transformOrigin='540px 900px'; el.style.transform=`translate(${(hash(Math.floor(T*40))-.5)*12*k}px,0) scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 3. you lead Mansour into the wardrobe
SC.walk={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${bedroomBG('wk')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="wk-mz" transform="translate(420,1700) scale(.95)">${oldMan('mz11')}</g>
    <g id="wk-h" transform="translate(200,1760) scale(.98)">${hero('y8')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('walk'), lt=T-sc.s, d=sc.e-sc.s;
  faceAnim('mz11',T,'mansour',203,3.0); faceAnim('y8',T,'you',204,3.0);
  const toW=eio(seg(T,L[2].s-0.2,L[2].s+0.8)); setT('wk-mz',`translate(${lerp(420,690,toW)},${1700-toW*40}) scale(${.95-toW*.08})`);
  $('wk-mz').style.opacity=1-seg(T,L[2].s+0.7,L[2].s+0.95);
  const close=seg(T,L[2].e-0.3,L[2].e+0.25); const sx=lerp(0.12,1,close); setT('wkwdL',`translate(${560*(1-sx)},0) scale(${sx},1)`);
  setT('mz11-head',`translate(0,-860) rotate(${T<L[1].s?-5:4})`); setT('y8-head',`translate(0,-935) rotate(${T>L[1].s-0.2&&T<L[2].s?6:0})`);
  const [x,y,s]=camTrack(T,'walk',{mansour:[420,880,1.25],you:[260,900,1.2]},[540,1000,1.05]); cam(el,x,y,s); }};

// 4. the chain comes off — Behrouz bursts in
SC.door8={fade:0.15,build(){
  return `<div style="position:absolute;inset:0">${livingBG('d8')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <rect x="300" y="420" width="420" height="1100" fill="#1a120c"/><rect id="d8-gap" x="320" y="440" width="380" height="1080" fill="#e8c28a" opacity=".85"/>
    <g id="d8-bz" transform="translate(510,1700) scale(1.0)">${man('bz8d')}</g>
    <g id="d8-leaf"><rect x="320" y="440" width="380" height="1080" fill="#5a3520"/><rect x="350" y="490" width="320" height="380" rx="8" fill="none" stroke="#4a2a18" stroke-width="10"/><rect x="350" y="950" width="320" height="500" rx="8" fill="none" stroke="#4a2a18" stroke-width="10"/><rect x="640" y="960" width="18" height="70" rx="6" fill="#b9a27a"/></g>
    <g transform="translate(900,1820) scale(1.05)">${lady('l21')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('door8'), lt=T-sc.s, d=sc.e-sc.s; const op=eo(seg(lt,0.5,0.9));
  const sx=1-op*0.85; setT('d8-leaf',`translate(${320*(1-sx)},0) scale(${sx},1)`);
  const inn=eio(seg(lt,0.8,1.6)); setT('d8-bz',`translate(${lerp(510,470,inn)},${lerp(1700,1820,inn)}) scale(${lerp(1,1.12,inn)})`);
  faceAnim('l21',T,'landlady',205,3.6); setT('l21-head',`translate(0,-826) rotate(${-8})`); const bb=blink(T,206,3); setT('bz8d-el',`scale(1,${bb})`); setT('bz8d-er',`scale(1,${bb})`);
  setT('bz8d-bl','translate(0,6) rotate(12 -50 -40)'); setT('bz8d-br','translate(0,6) rotate(-12 50 -40)');
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.02+0.05*eio(seg(lt,0,d))})`; }};

// 5. Behrouz in the living room — "three glasses?" (AD slot #1 = wall calendar)
SC.living8={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${livingBG('l8b')}</div>
   <div style="position:absolute;left:740px;top:560px;width:250px;height:330px;background:#f4efe4;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.45);padding:10px">
    <div style="height:150px">${adPanel('position:relative;width:100%;height:100%',0.55)}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px">${Array.from({length:28},(_,i)=>`<div style="height:22px;border-radius:3px;background:${i===22?'#c0392b':'#ddd5c4'}"></div>`).join('')}</div></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    ${chairBack(300,1430,.95)}${chairArms(300,1430,.95)}
    <g id="l8-bz" transform="translate(540,1760) scale(1.0)">${man('bz8')}</g>
    <g transform="translate(900,1800) scale(.95)">${lady('l22')}</g></svg>
   ${teaTable('l8t')}
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(130,2380) scale(1.32)">${heroBack('h8l')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 55% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55))"></div>
   <div style="position:absolute;left:0;right:0;top:1300px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45) 35%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('living8');
  faceAnim('bz8',T,'behrouz',207,3.0); faceAnim('l22',T,'landlady',208,3.2);
  const turn=T>L[1].s-0.2&&T<L[3].s-0.2; setT('bz8-head',`translate(0,-940) rotate(${turn?-10:(T>L[3].s-0.2&&T<L[4].s?12:0)})`);
  setT('bz8-bl',`translate(0,${turn?-4:6}) rotate(${turn?0:12} -50 -40)`); setT('bz8-br',`translate(0,${turn?-4:6}) rotate(${turn?0:-12} 50 -40)`);
  setT('h8l-head',`translate(0,-935) rotate(${T>L[2].s-0.2&&T<L[2].e+0.3?-6:0})`);
  const [x,y,s]=camTrack(T,'living8',{behrouz:[540,860,1.28],you:[400,1150,1.06],landlady:[860,900,1.3]},[540,1050,1.05]);
  const gl=T>L[3].s-0.3&&T<L[3].e+0.3 ? eio(seg(T,L[3].s-0.3,L[3].s+0.3)) : 0;
  cam(el,lerp(x,330,gl),lerp(y,1490,gl),lerp(s,1.9,gl)); }};

// 6. Behrouz heads for the bedroom — Pasha by the wardrobe, Mansour in the dark
SC.search={fade:0.3,build(){
  return `<div id="se-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0">${bedroomBG('se')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(700,1640) scale(.62)">${cat('ct8')}</g>
     <g id="se-bz" transform="translate(140,1820) scale(1.05)">${man('bz9')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div></div>
   <div id="se-B" style="position:absolute;inset:0;opacity:0;background:#050403">
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="0" y="0" width="1080" height="1920" fill="#070504"/>
     ${Array.from({length:7},(_,i)=>`<path d="M${120+i*130},0 v1500" stroke="#1b130d" stroke-width="40"/>`).join('')}
     <g style="filter:brightness(.55)"><g transform="translate(540,2500) scale(2.0)">${oldMan('mz12')}</g></g>
     <rect id="se-slit" x="520" y="0" width="40" height="1920" fill="#ffd9a0" opacity=".22"/></svg></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const ph=lt<d*0.55?0:1;
  $('se-A').style.opacity=ph?0:1; $('se-B').style.opacity=ph?1:0;
  if(!ph){ const w=eio(seg(lt,0.2,d*0.55)); const bob=Math.abs(Math.sin(lt*6))*8; setT('se-bz',`translate(${lerp(140,400,w)},${1820-bob}) scale(1.05)`);
    setT('ct8-head',`rotate(${Math.sin(T*2)*6})`); el.style.transformOrigin='600px 1000px'; el.style.transform=`scale(${1.02+0.06*w})`; }
  else { const b=blink(T,209,1.8); setT('mz12-el',`scale(1,${b})`); setT('mz12-er',`scale(1,${b})`); setT('mz12-m','scale(1,1)');
    setT('mz12-bl','translate(0,-6) rotate(-10 -40 -20)'); setT('mz12-br','translate(0,-6) rotate(10 40 -20)');
    el.style.transformOrigin='540px 700px'; el.style.transform=`scale(${1+0.05*seg(lt,d*0.55,d)})`; }
 }};

// 7. flashback — years ago, hide and seek
SC.flash={fade:0.35,build(){
  return `<div style="position:absolute;inset:0;filter:sepia(.75) brightness(.8) contrast(1.05)"><div style="position:absolute;inset:0">${bedroomBG('fl',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="560" y="290" width="460" height="1100" fill="#120b06"/>
    <path d="M560,290 L1020,290 L1080,1920 L420,1920Z" fill="#ffe6b0" opacity=".12"/>
    <g transform="translate(790,1380) scale(.95)">${kid('kd')}</g>
    <g id="fl-mz" transform="translate(360,1780) scale(1.0)">${oldMan('mz13')}</g></svg></div>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 40%,rgba(0,0,0,.7))"></div>
   ${badgeAt('سال‌ها پیش','#e8d3a0',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('mz13',T,'mansour',210,3.2); setT('mz13-m',`scale(1.3,${1+talk(T,'mansour')*3})`);
  setT('mz13-head',`translate(0,-860) rotate(8)`); const b=blink(T,211,2.6); setT('kd-el',`scale(1,${b})`); setT('kd-er',`scale(1,${b})`);
  setT('kd-head',`translate(0,-500) rotate(${Math.sin(T*3)*4})`);
  el.style.transformOrigin='600px 1000px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 8. 00:07 — Behrouz's phone: the boss
SC.phone8={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#18202e 0%,#06080c 70%)"></div>
  <div class="phone" id="p8-ph" style="left:240px;top:280px;width:600px;height:1100px;background:linear-gradient(180deg,#141a26,#0a0d14)"><div class="notch"></div>
   <div style="text-align:center;margin-top:110px"><div class="mono" style="font-family:Mono;font-weight:700;font-size:116px">00:07</div><div style="font-size:28px;opacity:.7;font-weight:700">جمعه، ۲۴ آبان</div></div>
   <div id="p8-m" style="margin:40px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:18px 24px;opacity:0">
    <div style="display:flex;justify-content:space-between;font-size:20px;opacity:.7;font-weight:700"><span>رئیس</span><span>الان</span></div><div style="font-size:40px;font-weight:900;margin-top:6px">امضا چی شد؟</div></div></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s; const m=$('p8-m'), a=seg(lt,0.6,0.9); m.style.opacity=a; m.style.transform=`translateY(${(1-backOut(a))*-60}px)`;
  const v=(lt>0.6&&lt<1.0); $('p8-ph').style.transform=`translate(${v?(hash(Math.floor(T*60))-.5)*14:0}px,0)`;
  el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 9. "I'm taking him out of here. The paper's ready."
SC.paper={fade:0.25,build(){
  return `<div id="pa-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0;filter:brightness(.8)">${bedroomBG('pa')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2700) scale(2.2)">${man('bz10')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div></div>
   <div id="pa-B" style="position:absolute;inset:0;opacity:0;background:#1b2640">
    <div style="position:absolute;left:0;right:0;top:980px;bottom:0;background:#202c47;border-top:10px solid #17213a"></div>
    <div id="pa-doc" style="position:absolute;left:250px;top:520px;width:580px;height:760px;transform:rotate(-4deg)">${stampPaper()}</div>
    <div style="position:absolute;left:0;right:0;top:1100px;bottom:0;background:linear-gradient(180deg,#23304d,#1b2640)"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('paper'), lt=T-sc.s; const ph=T>=L[1].s-0.15;
  $('pa-A').style.opacity=ph?0:1; $('pa-B').style.opacity=ph?1:0;
  if(!ph){ faceAnim('bz10',T,'behrouz',212,2.8); setT('bz10-bl','translate(0,6) rotate(10 -50 -40)'); setT('bz10-br','translate(0,6) rotate(-10 50 -40)');
    el.style.transformOrigin='540px 700px'; el.style.transform=`scale(${1+0.06*seg(lt,0,L[1].s-sc.s)})`; }
  else { const a=eo(seg(T,L[1].s-0.15,L[1].s+0.6)); $('pa-doc').style.transform=`translateY(${(1-a)*420}px) rotate(-4deg)`;
    el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*seg(T,L[1].s,sc.e)})`; }
 }};

// 10. his hand on the wardrobe handle
SC.hand={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;background:#3a2213"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="0" y="0" width="560" height="1920" fill="#4f3019"/><rect x="560" y="0" width="520" height="1920" fill="#4a2c17"/>
    <rect x="60" y="120" width="420" height="1680" rx="10" fill="#7f97aa" opacity=".55"/><path d="M552,0 v1920" stroke="#1d1108" stroke-width="16"/>
    <rect id="hd-gap" x="550" y="0" width="0" height="1920" fill="#ffe0a8" opacity=".5"/>
    <rect x="600" y="820" width="40" height="260" rx="16" fill="#c9a45a"/>
    <g id="hd-arm" transform="translate(0,0)"><path d="M1200,1500 L760,1000 L690,1080 L1100,1620Z" fill="#23304d"/><path d="M790,1010 L720,1090" stroke="#f2f2ee" stroke-width="22"/>
     <ellipse cx="660" cy="960" rx="70" ry="58" fill="#c99572"/><path d="M610,930 q40,-14 80,0 M606,962 q40,-14 80,0 M612,994 q40,-14 80,0" stroke="#b07f5e" stroke-width="8" fill="none"/></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 58% 50%,rgba(0,0,0,0) 35%,rgba(0,0,0,.7))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const a=eio(seg(lt,0.1,0.9)); setT('hd-arm',`translate(${(1-a)*300},${(1-a)*200})`);
  const pull=seg(lt,d-0.9,d-0.2)*0.4; $('hd-gap').setAttribute('width',pull*30); $('hd-gap').setAttribute('x',552-pull*15);
  el.style.transformOrigin='640px 960px'; el.style.transform=`scale(${1.05+0.1*eio(seg(lt,0,d))})`; }};

// 11. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:100px;line-height:1.2">دستش روی درِ کمده.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','جلوش<br>وایسا','#f5a524','c-a')}${doorCard('ب','خودت کمد<br>رو باز کن','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← تو رو هم هدف می‌گیره</div><div style="width:400px;text-align:center;color:#5fa8ff">← مهین خانم هیچ‌وقت نمی‌بخشتت</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 12. end → part 9
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۸','درِ زیرزمین · قسمت ۹'); }, update:base.update}; })();
