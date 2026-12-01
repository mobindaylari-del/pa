// ===================== EPISODE 11 SCENES =====================
// Kamran Saadat — the developer's son: an older man in a black suit, grey hair
function kamran(id){ return man(id).replace(/#23304d/g,'#17191e').replace(/#202c47/g,'#141619').replace(/#1d2842/g,'#121417').replace(/#1b2640/g,'#0f1114')
  .replace(/#1f1713/g,'#cfcfcf').replace(/#c99572/g,'#e0b48f').replace(/#b07f5e/g,'#c99b78').replace(/#5a4334/g,'#bdbdbd').replace(/#3b2a20/g,'#a8a8a8'); }
// building inspector — white hard hat, orange hi-vis vest, clipboard
function engineer(id){ const SK='#d9a77f', SKD='#c18f69';
  return `<g id="${id}"><ellipse cx="0" cy="0" rx="170" ry="24" fill="#000" opacity=".25"/>
  <rect x="-80" y="-330" width="64" height="318" rx="14" fill="#2f3a4c"/><rect x="16" y="-330" width="64" height="318" rx="14" fill="#2a3445"/>
  <ellipse cx="-50" cy="-12" rx="52" ry="20" fill="#3a2a1a"/><ellipse cx="50" cy="-12" rx="52" ry="20" fill="#33251a"/>
  <path d="M-150,-780 C-170,-690 -176,-500 -170,-320 L170,-320 C176,-500 170,-690 150,-780 C90,-806 -90,-806 -150,-780Z" fill="#5b7fa6"/>
  <path d="M-130,-770 L-150,-330 L-40,-330 L-50,-770Z M130,-770 L150,-330 L40,-330 L50,-770Z" fill="#ff7a1a"/>
  <path d="M-146,-520 L-44,-520 M-150,-440 L-42,-440 M146,-520 L44,-520 M150,-440 L42,-440" stroke="#e9edf0" stroke-width="16"/>
  <path d="M-150,-776 C-196,-690 -200,-560 -194,-430 L-146,-430 C-146,-560 -136,-676 -118,-736Z" fill="#53759a"/><path d="M150,-776 C196,-690 200,-560 194,-430 L146,-430 C146,-560 136,-676 118,-736Z" fill="#4c6c8f"/>
  <circle cx="-172" cy="-410" r="26" fill="${SK}"/><circle cx="172" cy="-410" r="26" fill="${SKD}"/>
  <g transform="translate(150,-470) rotate(-8)"><rect x="-60" y="-80" width="120" height="160" rx="8" fill="#8a6a44"/><rect x="-50" y="-66" width="100" height="136" fill="#f4f1e8"/><rect x="-20" y="-88" width="40" height="18" rx="4" fill="#bbb"/>${[0,1,2,3].map(i=>`<rect x="-38" y="${-50+i*28}" width="${60+(i%2)*14}" height="7" fill="#bdb6a6"/>`).join('')}</g>
  <rect x="-30" y="-850" width="60" height="66" fill="${SKD}"/>
  <g id="${id}-head" transform="translate(0,-930)">
   <ellipse cx="-90" cy="10" rx="15" ry="22" fill="${SKD}"/><ellipse cx="90" cy="10" rx="15" ry="22" fill="${SKD}"/><ellipse cx="0" cy="4" rx="88" ry="104" fill="${SK}"/>
   <path d="M-84,40 C-78,100 -40,110 0,110 C40,110 78,100 84,40 C66,76 36,86 0,86 C-36,86 -66,76 -84,40Z" fill="#6b5546" opacity=".5"/>
   <path id="${id}-bl" d="M-66,-34 q22,-10 44,0" stroke="#3b2a20" stroke-width="9" fill="none" stroke-linecap="round"/><path id="${id}-br" d="M22,-34 q22,-10 44,0" stroke="#3b2a20" stroke-width="9" fill="none" stroke-linecap="round"/>
   <g transform="translate(-40,0)"><g id="${id}-el"><ellipse rx="9" ry="10" fill="#1b1b1b"/></g></g><g transform="translate(40,0)"><g id="${id}-er"><ellipse rx="9" ry="10" fill="#1b1b1b"/></g></g>
   <circle cx="-40" cy="0" r="30" fill="#fff" fill-opacity=".06" stroke="#333" stroke-width="6"/><circle cx="40" cy="0" r="30" fill="#fff" fill-opacity=".06" stroke="#333" stroke-width="6"/><path d="M-10,-2 q10,-8 20,0" stroke="#333" stroke-width="5" fill="none"/>
   <path d="M2,12 q-10,22 6,26" stroke="#a8714e" stroke-width="5" fill="none"/>
   <g transform="translate(0,66)"><ellipse id="${id}-m" rx="18" ry="3" fill="#6b2a2a"/></g>
   <path d="M-104,-46 C-104,-140 104,-140 104,-46 Z" fill="#f2f2ef"/><rect x="-124" y="-56" width="248" height="22" rx="10" fill="#e4e4e0"/><path d="M-10,-136 h20 v84 h-20z" fill="#dcdcd8"/></g></g>`; }
function keyIcon(){ return `<g><circle r="26" fill="none" stroke="#d9b25b" stroke-width="12"/><rect x="20" y="-7" width="90" height="14" rx="5" fill="#d9b25b"/><rect x="84" y="4" width="12" height="26" fill="#d9b25b"/><rect x="66" y="4" width="10" height="18" fill="#d9b25b"/></g>`; }
function inspectVan(){ return `<g><path d="M-330,-40 L-330,-260 Q-330,-290 -300,-290 L170,-290 L280,-170 L330,-150 L330,-40Z" fill="#f4f4f2"/><path d="M180,-280 L270,-175 L180,-175Z" fill="#7da2c2"/><rect x="-330" y="-150" width="660" height="30" fill="#ff7a1a"/>
  <text x="-80" y="-190" font-family="Vz" font-weight="900" font-size="46" fill="#1f3a5a" text-anchor="middle">بازرسیِ ساختمان</text>
  <circle cx="-200" cy="-40" r="56" fill="#111"/><circle cx="-200" cy="-40" r="24" fill="#555"/><circle cx="200" cy="-40" r="56" fill="#111"/><circle cx="200" cy="-40" r="24" fill="#555"/></g>`; }

// 1. vote — Mahin, furious
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.55) saturate(.8)">${leilaRoom('v11')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2650) scale(2.2)">${lady('l29')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div>`+voteCard('v11c',65,'گفتن: به مهین خانم بگو','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE11||65;
  const c=$('v11c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v11c-n').textContent='٪'+fa(n); $('v11c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const b=blink(T,301,3.2); setT('l29-el',`scale(1,${b*.8})`); setT('l29-er',`scale(1,${b*.8})`); setT('l29-head','translate(0,-826) rotate(-5)');
  el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 2. 02:45 — at Leila's door
SC.door11={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.55) saturate(.75)">${hallNum('d11','۲')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect id="d11-gap" x="350" y="540" width="70" height="1030" fill="#ffd9a0" opacity=".85"/>
    <path id="d11-ch" d="M356,800 Q392,836 424,800" stroke="#d2ae5a" stroke-width="8" fill="none" stroke-dasharray="10 6"/>
    <g transform="translate(220,1880) scale(1.05)">${lady('l30')}</g><g transform="translate(860,2330) scale(1.3)">${heroBack('h11d')}</g></svg>
   ${badgeAt('۰۲:۴۵','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('l30',T,'landlady',302,3.4); setT('l30-head','translate(0,-826) rotate(6)');
  const o=eio(seg(lt,d-0.9,d-0.2)); $('d11-gap').setAttribute('width',70+o*240); $('d11-ch').style.opacity=1-o;
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 3. Leila's flat — the confrontation (AD slot #1 = wall calendar)
SC.leila11={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${leilaRoom('l11r')}</div>
   <div style="position:absolute;left:700px;top:330px;width:250px;height:330px;background:#f4efe4;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.45);padding:10px">
    <div style="height:150px">${adPanel('position:relative;width:100%;height:100%',0.55)}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px">${Array.from({length:28},(_,i)=>`<div style="height:22px;border-radius:3px;background:${i===23?'#c0392b':'#ddd5c4'}"></div>`).join('')}</div></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,1480) scale(.8)">${oldMan('mz19')}</g>
    <g transform="translate(285,1800) scale(.98)">${lady('l31')}</g><g transform="translate(790,1800) scale(.98)">${leila('ly4')}</g>
    <g id="l11-key" transform="translate(420,1020) scale(1.2)" opacity="0">${keyIcon()}</g></svg>
   ${lowTable('l11t')}
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>
   <div style="position:absolute;left:0;right:0;top:1300px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45) 35%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('leila11');
  faceAnim('l31',T,'landlady',303,3.4); faceAnim('ly4',T,'leila',304,3.4);
  const awake=T>L[8].s-0.6; const b=blink(T,305,2.2); setT('mz19-el',`scale(1,${awake?b:0.1})`); setT('mz19-er',`scale(1,${awake?b:0.1})`); setT('mz19-m',`scale(1,${1+talk(T,'mansour')*3})`);
  setT('mz19-head',`translate(0,-860) rotate(${awake?-4:10})`);
  const k=seg(T,L[2].s-0.2,L[2].s+0.3)*(1-seg(T,L[4].s,L[4].s+0.4)); $('l11-key').setAttribute('opacity',k); setT('l11-key',`translate(420,${1060-k*40}) scale(1.2) rotate(${Math.sin(T*3)*6})`);
  const angry=(T>L[4].s-0.2&&T<L[5].s)||(T>L[7].s-0.2&&T<L[8].s); setT('l31-head',`translate(0,-826) rotate(${angry?8:4})`);
  setT('ly4-head',`translate(0,-880) rotate(${T>L[5].s-0.2&&T<L[7].s?-10:-4})`);
  const tg={landlady:[300,880,1.3],leila:[800,880,1.3],mansour:[540,820,1.35]}; let [x,y,s]=camTrack(T,'leila11',tg,[540,1000,1.05]);
  if(k>0.3){ x=lerp(x,420,0.5); }
  cam(el,x,y,s); }};

// 4. 05:40 — Leila leaves with a suitcase (AD slot #2 = sticker on the stair wall)
SC.suitcase={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.6) saturate(.8)">${stairsLight('sc11')}</div>
   ${stickerAd(90,700,-6,1.0)}
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(470,1830) scale(1.05)">${leila('ly5')}</g>
    <g transform="translate(700,1840)"><rect x="-90" y="-300" width="180" height="290" rx="20" fill="#7a2f3a"/><rect x="-40" y="-340" width="80" height="50" rx="12" fill="none" stroke="#3a1a20" stroke-width="12"/><path d="M-90,-160 h180" stroke="#5a1f28" stroke-width="8"/><circle cx="-60" cy="0" r="14" fill="#222"/><circle cx="60" cy="0" r="14" fill="#222"/></g>
    <g transform="translate(940,2330) scale(1.3)">${heroBack('h11s')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 45% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>${badgeAt('۰۵:۴۰','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('ly5',T,'leila',306,2.8); setT('ly5-head','translate(0,-880) rotate(4)');
  el.style.transformOrigin='480px 900px'; el.style.transform=`scale(${1.04+0.12*eio(seg(lt,0,d))})`; }};

// 5. 07:00 — the inspection van outside, notice on the front door
SC.van={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${buildingSVG()}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="vn-van" transform="translate(560,1820)">${inspectVan()}</g></svg>
   <div id="vn-note" style="position:absolute;left:470px;top:1060px;width:150px;height:190px;background:#fbf8f0;box-shadow:0 8px 20px rgba(0,0,0,.4);padding:10px;font-weight:900;font-size:17px;color:#a11;line-height:1.3;text-align:center">اطلاعیه<div style="color:#333;font-size:14px;font-weight:700;margin-top:6px">بررسیِ ایمنیِ ساختمان</div>${[0,1,2,3].map(()=>'<div style="height:6px;background:#ccc;margin:8px 0"></div>').join('')}</div>
   ${badgeAt('۰۷:۰۰','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const v=eo(seg(lt,0,1.2)); setT('vn-van',`translate(${lerp(1500,560,v)},1820)`);
  el.style.transformOrigin='560px 1200px'; el.style.transform=`scale(${1.02+0.08*eio(seg(lt,0,d))})`; }};

// 6. hallway — the inspector and Kamran Saadat at door 5
SC.inspect={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${hallNum('ip','۵')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(330,1840) scale(1.0)">${engineer('en1')}</g><g transform="translate(770,1850) scale(1.0)">${kamran('km1')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.45))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('en1',T,'eng',307,3.0); const b=blink(T,308,3.5); setT('km1-el',`scale(1,${b})`); setT('km1-er',`scale(1,${b})`);
  setT('km1-m','scale(1.4,1.4)'); hallUpdate('ip',T);
  const [x,y,s]=camTrack(T,'inspect',{eng:[360,860,1.22]},[540,1000,1.05]); cam(el,lerp(x,640,seg(lt,d-1.2,d)),y,s); }};

// 7. Mansour recognises him — "Rahim! Rahim's son!"  -> Kamran's smile
SC.recognize={fade:0.2,build(){
  return `<div id="rc-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0;filter:brightness(.85)">${hallNum('rc','۵')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2600) scale(2.1)">${oldMan('mz20')}</g>
     <path id="rc-arm" d="M760,1780 L980,1200" stroke="#bfa67f" stroke-width="90" stroke-linecap="round"/><circle id="rc-hand" cx="990" cy="1170" r="46" fill="#e2b896"/></svg></div>
   <div id="rc-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.7)">${hallNum('rc2','۵')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2700) scale(2.2)">${kamran('km2')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.6))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('recognize'), lt=T-sc.s; const flip=T>L[1].e+0.2;
  $('rc-A').style.opacity=flip?0:1; $('rc-B').style.opacity=flip?1:0;
  if(!flip){ faceAnim('mz20',T,'mansour',309,3.4); setT('mz20-bl','translate(0,-8) rotate(-12 -40 -20)'); setT('mz20-br','translate(0,-8) rotate(12 40 -20)');
    setT('mz20-head',`translate(0,-860) rotate(${wob(T,2,3)*3})`); const sh=Math.sin(T*18)*4; setT('rc-arm',`translate(${sh},0)`); setT('rc-hand',`translate(${sh},0)`);
    el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.05*seg(lt,0,L[1].e-sc.s)})`; }
  else { const b=blink(T,310,4); setT('km2-el',`scale(1,${b*.7})`); setT('km2-er',`scale(1,${b*.7})`); setT('km2-m','scale(2.2,1.2)'); setT('km2-bl','translate(0,4) rotate(8 -50 -40)'); setT('km2-br','translate(0,-4) rotate(-4 50 -40)');
    el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.06*seg(T,L[1].e,sc.e)})`; }
 }};

// 8. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:86px;line-height:1.2">جلوی درِ زیرزمین وایسادن.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','درِ زیرزمین<br>رو باز کن','#f5a524','c-a')}${doorCard('ب','باز نکن،<br>گوش بده','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← هر چی اونجاست، اونا هم می‌بینن</div><div style="width:400px;text-align:center;color:#5fa8ff">← فردا با پلیس میان</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 9. end → part 12
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۱۱','درِ زیرزمین · قسمت ۱۲'); }, update:base.update}; })();
