// ===================== EPISODE 10 SCENES =====================
function polaroid(id){ return `<div id="${id}" style="position:absolute;left:250px;top:430px;width:580px;height:680px;background:#f4f1e8;padding:30px 30px 110px;box-shadow:0 30px 70px rgba(0,0,0,.6);transform:rotate(-5deg)">
  <div style="position:relative;width:100%;height:100%;background:#0b1220;overflow:hidden">${Array.from({length:12},(_,i)=>`<div style="position:absolute;left:${28+(i%4)*128}px;top:${30+Math.floor(i/4)*160}px;width:80px;height:110px;background:${i===6?'#ffd27a':'#18233a'};box-shadow:${i===6?'0 0 40px #ffcf7a':'none'}"></div>`).join('')}
  <div style="position:absolute;right:14px;bottom:10px;font-family:Mono;font-size:26px;color:#ff9a3a">24.08 01:38</div></div></div>`; }
function leilaRoom(p){ return `<svg class="bg" viewBox="0 0 1080 1920"><defs><pattern id="${p}st" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="60" height="10" fill="#3d5a4b"/><rect width="30" height="10" fill="#365244"/></pattern></defs>
  <rect width="1080" height="1340" fill="url(#${p}st)"/><rect y="1320" width="1080" height="600" fill="#2a2420"/><ellipse cx="540" cy="1640" rx="520" ry="140" fill="#3a2e28"/>
  <rect x="80" y="300" width="300" height="420" fill="#1b2430"/>${Array.from({length:12},(_,i)=>`<rect x="80" y="${300+i*35}" width="300" height="20" fill="#cfd5d8" opacity=".85"/>`).join('')}
  <g transform="translate(540,1330)"><rect x="-420" y="-260" width="840" height="200" rx="40" fill="#2f5d8a"/><rect x="-440" y="-90" width="880" height="150" rx="30" fill="#356899"/><rect x="-470" y="-220" width="90" height="280" rx="30" fill="#2b5580"/><rect x="380" y="-220" width="90" height="280" rx="30" fill="#2b5580"/>
   <ellipse cx="-260" cy="-120" rx="80" ry="40" fill="#e9e2d0" opacity=".9"/></g>
  <rect width="1080" height="1920" fill="#000" opacity=".12"/></svg>`; }
function lowTable(p){ return `<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><path d="M120,1560 L960,1560 L1000,1920 L80,1920Z" fill="#5a4030"/><rect x="100" y="1540" width="880" height="34" rx="8" fill="#6b4c38"/>
  ${teaGlass(300,1545,.9)}${teaGlass(390,1555,.9)}<g transform="translate(560,1550)"><rect x="-30" y="-110" width="60" height="110" rx="8" fill="#cfe3ef" opacity=".7"/><rect x="-30" y="-60" width="60" height="60" fill="#9ec6dc" opacity=".6"/></g>
  <g id="${p}pen" transform="translate(760,1535) rotate(-12)"><rect x="-90" y="-14" width="180" height="28" rx="14" fill="#e8eef2"/><rect x="40" y="-14" width="50" height="28" rx="10" fill="#2f6fd6"/><rect x="-110" y="-5" width="24" height="10" fill="#bbb"/></g></svg>`; }

// 1. vote — "they saw us": envelope slipped under the door
SC.vote={fade:0.01,build(){
  return roomDoorSVG('v10')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="v10-env" transform="translate(540,1560)"><rect x="-170" y="-10" width="340" height="190" rx="8" fill="#efe9dc"/><path d="M-170,-10 L0,90 L170,-10" stroke="#cfc6b2" stroke-width="6" fill="none"/></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 40%,rgba(0,0,0,.6))"></div>`+voteCard('v10c',73,'گفتن: ببرش خونه‌ی لیلا','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE10||73; doorUpdate('v10',T,1,0,0);
  const c=$('v10c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v10c-n').textContent='٪'+fa(n); $('v10c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const s=eo(seg(lt,1.4,2.2)); setT('v10-env',`translate(${540},${lerp(1530,1640,s)}) rotate(${-4*s})`);
  el.style.transformOrigin='540px 1500px'; el.style.transform=`scale(${1.02+0.1*eio(seg(lt,0,d))})`; }};

// 2. the photo + "7 a.m."
SC.envelope={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:#15110d"></div>${polaroid('ev-p')}
   <div id="ev-n" style="position:absolute;left:300px;top:1180px;width:480px;height:260px;background:#fbf8f0;transform:rotate(4deg);box-shadow:0 20px 50px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font-family:Hand;font-weight:700;color:#1d1d1d;font-size:96px;opacity:0">ساعت ۷ صبح.</div>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.65))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const p=$('ev-p'), a=eo(seg(lt,0.1,0.7)); p.style.transform=`rotate(-5deg) translateY(${(1-a)*300}px)`; p.style.opacity=a;
  const n=$('ev-n'), b=eo(seg(lt,1.6,2.2)); n.style.opacity=b; n.style.transform=`rotate(4deg) translateY(${(1-b)*120}px)`;
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 3. Mahin at her door: "now, before the stair light goes out"
SC.go={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${chainDoor('go',380)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><clipPath id="goc"><rect x="350" y="440" width="380" height="1120"/></clipPath>
    <g clip-path="url(#goc)"><g transform="translate(540,1700) scale(1.05)">${lady('l26')}</g></g>
    <g transform="translate(900,2300) scale(1.25)" style="filter:brightness(.55)">${heroBack('h10g')}</g></svg>
   ${badgeAt('۰۱:۴۰','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; $('gochain').setAttribute('opacity',0); faceAnim('l26',T,'landlady',241,3.0);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.02+0.08*eio(seg(lt,0,d))})`; }};

// 4. down the dark stairs (+ AD slot #1 = flyer on the stair wall) -> Leila at her door
SC.stairs10={fade:0.3,build(){
  return `<div id="s10-A" style="position:absolute;inset:0">${SC.stairs.build()}
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
     <g id="s10-mh" transform="translate(470,1250) scale(.42)">${lady('l27')}</g><g id="s10-mz" transform="translate(600,1230) scale(.42)">${oldMan('mz17')}</g>
     <g id="s10-y" transform="translate(540,1500) scale(.5)">${hero('y11')}</g></svg>
    ${stickerAd(110,760,-6,1.0)}
    <div id="s10-light" style="position:absolute;inset:0;background:#000;opacity:0"></div></div>
   <div id="s10-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.55)">${hallNum('lh','۲')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="350" y="540" width="380" height="1030" fill="#ffd9a0" opacity=".85"/><g transform="translate(540,1720) scale(1.0)">${leila('ly2')}</g></svg></div>`;
 },
 update(T,sc,el){ const L=linesOf('stairs10'), lt=T-sc.s; const ph=T<L[3].s-0.25?0:1;
  $('s10-A').style.opacity=ph?0:1; $('s10-B').style.opacity=ph?1:0;
  if(!ph){ $('st-hero').style.opacity=0; const fl=.55+.45*Math.abs(wob(T,5,7)); $('st-crack').style.opacity=fl; $('st-pool').style.opacity=fl;
    const w=eio(seg(lt,0,L[3].s-sc.s)); const bob=Math.abs(Math.sin(lt*5))*6;
    setT('s10-mh',`translate(${470-w*30},${1250+w*260-bob}) scale(${.42+w*.22})`); setT('s10-mz',`translate(${600+w*20},${1230+w*260-bob}) scale(${.42+w*.22})`); setT('s10-y',`translate(540,${1500+w*300-bob}) scale(${.5+w*.25})`);
    faceAnim('l27',T,'landlady',242,3.4); faceAnim('mz17',T,'mansour',243,3.4); faceAnim('y11',T,'you',244,3.0);
    el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.05+0.06*w})`; }
  else { faceAnim('ly2',T,'leila',245,3.2); setT('ly2-head','translate(0,-880) rotate(-6)'); el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.04+0.05*seg(T,L[3].s,sc.e)})`; }
 }};

// 5. Leila's flat (AD slot #2 = wall calendar)
SC.leilahome={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${leilaRoom('lr')}</div>
   <div style="position:absolute;left:700px;top:330px;width:250px;height:330px;background:#f4efe4;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.45);padding:10px">
    <div style="height:150px">${adPanel('position:relative;width:100%;height:100%',0.55)}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px">${Array.from({length:28},(_,i)=>`<div style="height:22px;border-radius:3px;background:${i===23?'#c0392b':'#ddd5c4'}"></div>`).join('')}</div></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,1480) scale(.8)">${oldMan('mz18')}</g>
    <g transform="translate(260,1800) scale(.98)">${lady('l28')}</g><g transform="translate(830,1800) scale(.98)">${leila('ly3')}</g></svg>
   ${lowTable('lt10')}
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>
   <div style="position:absolute;left:0;right:0;top:1300px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45) 35%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ faceAnim('l28',T,'landlady',246,3.2); faceAnim('ly3',T,'leila',247,3.2); const b=blink(T,248,2.2); setT('mz18-el',`scale(1,${b*.5})`); setT('mz18-er',`scale(1,${b*.5})`);
  setT('ly3-head','translate(0,-880) rotate(-5)'); setT('l28-head','translate(0,-826) rotate(5)');
  const [x,y,s]=camTrack(T,'leilahome',{landlady:[300,880,1.28],leila:[800,880,1.28]},[540,1000,1.05]); cam(el,x,y,s); }};

// 6. the injector pen
SC.pen={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;background:#2a2420"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="0" y="700" width="1080" height="1220" fill="#5a4030"/>
    ${teaGlass(240,1060,2.0)}<g transform="translate(520,1080) scale(2)"><rect x="-30" y="-110" width="60" height="110" rx="8" fill="#cfe3ef" opacity=".7"/></g>
    <g id="pn-pen" transform="translate(720,1180) rotate(-12) scale(2)"><rect x="-90" y="-14" width="180" height="28" rx="14" fill="#e8eef2"/><rect x="40" y="-14" width="50" height="28" rx="10" fill="#2f6fd6"/><rect x="-110" y="-5" width="24" height="10" fill="#bbb"/></g>
    <g id="pn-hand"><path d="M1300,-200 L860,980 L980,1030 L1400,-100Z" fill="#2f8f86"/><ellipse cx="900" cy="1060" rx="90" ry="70" fill="#efc8a8"/></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 60% 55%,rgba(0,0,0,0) 35%,rgba(0,0,0,.7))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const a=eio(seg(lt,0.3,1.2)), up=eio(seg(lt,1.4,2.2));
  setT('pn-hand',`translate(${(1-a)*300-60*up},${(1-a)*-500+ -40*0-up*300})`); setT('pn-pen',`translate(${720+0},${1180-up*300}) rotate(-12) scale(2)`);
  el.style.transformOrigin='760px 1100px'; el.style.transform=`scale(${1.04+0.1*eio(seg(lt,0,d))})`; }};

// 7. 02:31 — you go back up
SC.up={fade:0.3,build(){ return SC.stairs.build().replace(/id="st-/g,'id="up-').replace(/id="sb/g,'id="ub')+badgeAt('۰۲:۳۱','#cfd8e8',250); },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; setT('ub-head',`translate(0,-935) rotate(${wob(T,.3,1)*1.5})`);
  const bob=Math.abs(Math.sin(lt*4.2))*12; setT('up-hero',`translate(400,${2560-eio(seg(lt,0,d))*120+bob}) scale(${1.36-0.1*eio(seg(lt,0,d))})`);
  $('up-crack').style.opacity=.8; $('up-pool').style.opacity=.8; el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.12*eio(seg(lt,0,d))})`; }};

// 8. Leila's door — she's on the phone
SC.overhear={fade:0.3,build(){
  return `<div id="oh-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0;filter:brightness(.5) saturate(.7)">${hallNum("oh","۲")}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="350" y="1556" width="380" height="14" fill="#ffd9a0" opacity=".9"/><path d="M350,1570 L730,1570 L900,1920 L180,1920Z" fill="#ffd9a0" opacity=".18"/>
     <g transform="translate(860,2330) scale(1.3)">${heroBack('h10o')}</g></svg></div>
   <div id="oh-B" style="position:absolute;inset:0;opacity:0;background:#0b0d12"><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2650) scale(2.1)" style="filter:brightness(.75)">${hero('y12')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 35%,rgba(0,0,0,.7))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('overhear'), lt=T-sc.s; const flip=T>L[2].e+0.15;
  $('oh-A').style.opacity=flip?0:1; $('oh-B').style.opacity=flip?1:0;
  if(!flip){ setT('h10o-head',`translate(0,-935) rotate(${-8})`); el.style.transformOrigin='600px 1300px'; el.style.transform=`scale(${1.04+0.12*eio(seg(lt,0,L[2].e-sc.s))})`; }
  else { const b=blink(T,249,5); setT('y12-el',`scale(1.15,${b*1.2})`); setT('y12-er',`scale(1.15,${b*1.2})`); setT('y12-m','scale(1.2,2.6)'); setT('y12-bl','translate(0,-8)'); setT('y12-br','translate(0,-8)');
    el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.06*seg(T,L[2].e,sc.e)})`; }
 }};

// 9. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:108px;line-height:1.2">لیلا پشتِ تلفنه.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','به مهین خانم<br>بگو','#f5a524','c-a')}${doorCard('ب','حواست به<br>لیلا باشه','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← لیلا می‌فهمه تو می‌دونی</div><div style="width:400px;text-align:center;color:#5fa8ff">← منصور تمومِ شب دستِ اونه</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 10. end → part 11
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۱۰','درِ زیرزمین · قسمت ۱۱'); }, update:base.update}; })();
