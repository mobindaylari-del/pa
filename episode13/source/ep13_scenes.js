// ===================== EPISODE 13 SCENES =====================
function column(p){ // concrete column inside the basement with an inspection hatch
  return `<g><rect x="390" y="200" width="300" height="1500" fill="#6b6a66"/><rect x="390" y="200" width="300" height="1500" fill="url(#${p}cg)"/>
   <path d="M420,520 l40,60 l-20,80 M640,980 l-30,90 l40,60" stroke="#4a4946" stroke-width="5" fill="none"/>
   <g id="${p}hatch"><rect x="450" y="760" width="180" height="230" rx="6" fill="#55544f" stroke="#3a3936" stroke-width="8"/>${[[464,774],[616,774],[464,976],[616,976]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#9a9993"/>`).join('')}</g>
   <rect id="${p}hole" x="460" y="770" width="160" height="210" fill="#0d0c0b" opacity="0"/>
   <g id="${p}book" opacity="0"><rect x="490" y="800" width="100" height="140" rx="6" fill="#2f6b45"/><rect x="498" y="830" width="84" height="26" fill="#e9e3d0"/></g></g>`;
}
function basementDark(p){ return `<svg class="bg" viewBox="0 0 1080 1920"><defs><linearGradient id="${p}cg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
   <radialGradient id="${p}fl" cx=".5" cy=".46" r=".38"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".93"/></radialGradient></defs>
  <rect width="1080" height="1920" fill="#1b1a18"/><rect y="1600" width="1080" height="320" fill="#141210"/>
  ${Array.from({length:14},(_,i)=>`<ellipse cx="${hash(i)*1080}" cy="${300+hash(i+5)*1200}" rx="${30+hash(i+2)*60}" ry="${20+hash(i+7)*30}" fill="#22201d"/>`).join('')}
  <g transform="translate(80,1380)"><rect width="230" height="200" fill="#8b6a42"/><rect width="230" height="24" fill="#7a5c38"/></g>
  ${column(p)}
  <rect id="${p}flm" width="1080" height="1920" fill="url(#${p}fl)"/></svg>`; }
function notebookPage(id,html,rot){ return `<div id="${id}" style="position:absolute;left:150px;top:420px;width:780px;height:980px;background:#f6f2e6;background-image:repeating-linear-gradient(0deg,transparent 0 58px,#cfd8e8 58px 60px);box-shadow:0 30px 80px rgba(0,0,0,.6);transform:rotate(${rot}deg);padding:60px 56px;font-family:Hand;font-weight:700;color:#23376e;opacity:0">${html}</div>`; }

// 1. vote — "inside the column"
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;transform:scale(1.6);transform-origin:540px 880px">${basementDark('v13')}</div>`+voteCard('v13c',54,'گفتن: امشب برو پایین','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE13||54;
  const c=$('v13c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v13c-n').textContent='٪'+fa(n); $('v13c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  setT('v13flm',`translate(${Math.sin(T*1.3)*30},${Math.cos(T*1.1)*20})`);
  el.style.transformOrigin='540px 880px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 2. 02:40 — Pasha on the stairs, the key board (AD slot #1 = sticker on the stair wall); Mahin half-asleep
SC.keys13={fade:0.3,build(){
  return `<div id="k13-A" style="position:absolute;inset:0">${SC.stairs.build().replace(/id="st-/g,'id="k13-').replace(/id="sb/g,'id="k13b')}
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(560,1560) scale(.55)">${cat('ct13')}</g></svg>${stickerAd(110,760,-6,1.0)}</div>
   <div id="k13-B" style="position:absolute;inset:0;opacity:0;background:#2a2622">
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="300" y="500" width="480" height="140" rx="10" fill="#5a3d26"/>${[0,1,2,3].map(i=>`<circle cx="${380+i*110}" cy="560" r="12" fill="#c9a24a"/>`).join('')}
     <g transform="translate(380,700) scale(1.3)">${keyIcon()}</g><g transform="translate(600,720) scale(1.2) rotate(10)">${keyIcon()}</g>
     <g id="k13-key" transform="translate(490,690) scale(1.5)">${keyIcon()}</g>
     <g id="k13-hand"><path d="M1300,1500 L620,820 L560,900 L1180,1620Z" fill="#60714a"/><ellipse cx="560" cy="790" rx="70" ry="58" fill="#f2c6a2"/></g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 35%,rgba(0,0,0,.7))"></div></div>
   ${badgeAt('۰۲:۴۰','#ff5a4a',250)}`;
 },
 update(T,sc,el){ const L=linesOf('keys13'), lt=T-sc.s, d=sc.e-sc.s; const ph=lt<2.2?0:1;
  $('k13-A').style.opacity=ph?0:1; $('k13-B').style.opacity=ph?1:0;
  if(!ph){ $('k13-hero').style.opacity=0; setT('ct13-head',`rotate(${Math.sin(T*2)*8})`); el.style.transformOrigin='540px 1300px'; el.style.transform=`scale(${1.05+0.05*seg(lt,0,2.2)})`; }
  else { const a=eio(seg(lt,2.3,3.2)), g=eio(seg(lt,3.6,4.4)); setT('k13-hand',`translate(${(1-a)*400-g*60},${(1-a)*400+g*120})`); setT('k13-key',`translate(${490+g*10},${690+g*140}) scale(1.5) rotate(${g*30})`);
    el.style.transformOrigin='540px 700px'; el.style.transform=`scale(${1.04+0.05*seg(lt,2.2,d)})`; }
 }};

// 3. the basement — padlock opens, flashlight, the column hatch, the green notebook
SC.base13={fade:0.25,build(){
  return `<div style="position:absolute;inset:0">${basementDark('b13')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="b13-sd" opacity="0"><path d="M900,1300 L640,960" stroke="#c0392b" stroke-width="34" stroke-linecap="round"/><path d="M640,960 L600,905" stroke="#bbb" stroke-width="10"/></g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; setT('b13flm',`translate(${Math.sin(T*1.1)*40},${Math.cos(T*0.9)*24})`);
  const sd=seg(lt,0.6,1.0)*(1-seg(lt,2.2,2.5)); $('b13-sd').setAttribute('opacity',sd); setT('b13-sd',`rotate(${Math.sin(T*14)*4} 640 960)`);
  const op=eo(seg(lt,2.1,2.6)); setT('b13hatch',`translate(${op*-170},0)`); $('b13hole').setAttribute('opacity',op); $('b13book').setAttribute('opacity',seg(lt,2.6,3.0));
  el.style.transformOrigin='540px 880px'; el.style.transform=`scale(${1.1+0.35*eio(seg(lt,0,d))})`; }};

// 4. the notebook — "6 in the plan, we put 4. Haj Rahim wanted it so."
SC.notebook={fade:0.3,build(){
  const p1=`<div style="font-size:46px;color:#7a1f1f;text-align:center">اوستا منصور · ۱۳۵۳</div>
   <div style="font-size:44px;margin-top:24px">ستونِ س-۳ · برش</div>
   <svg viewBox="0 0 300 300" style="width:330px;height:330px;margin:20px auto 10px;display:block"><rect x="20" y="20" width="260" height="260" fill="none" stroke="#23376e" stroke-width="7"/>
    ${[[80,80],[220,80],[80,150],[220,150],[80,220],[220,220]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="20" fill="#23376e"/>${i===2||i===3?`<path d="M${x-30},${y-30} l60,60 M${x+30},${y-30} l-60,60" stroke="#c0392b" stroke-width="9"/>`:''}`).join('')}</svg>
   <div style="font-size:44px;line-height:1.7">تو نقشه ۶ میلگرد.<br><span style="color:#c0392b">ما ۴ تا گذاشتیم.</span><br>حاج رحیم این‌جوری خواست.</div>`;
  const p2=`<div style="font-size:48px;line-height:2">س-۱: ۴ میلگرد<br>س-۲: ۴ میلگرد<br>س-۳: ۴ میلگرد</div><div style="font-size:56px;line-height:1.6;margin-top:30px;color:#7a1f1f">منم گذاشتم.<br>خدا ببخشه.</div><div style="font-size:46px;text-align:left;margin-top:20px">— منصور</div>`;
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#2a2622 0%,#0c0b0a 75%)"></div>
   ${notebookPage('nb-1',p1,-3)}${notebookPage('nb-2',p2,2)}
   <div style="position:absolute;left:0;right:0;top:1380px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.6))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('notebook'), lt=T-sc.s; const a=eo(seg(lt,0.1,0.7)), b=eo(seg(T,L[1].e+0.1,L[1].e+0.6));
  $('nb-1').style.opacity=a*(1-b); $('nb-1').style.transform=`rotate(-3deg) translateY(${(1-a)*200 - b*80}px)`;
  $('nb-2').style.opacity=b; $('nb-2').style.transform=`rotate(2deg) translateY(${(1-b)*200}px)`;
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 5. caught — Mahin in the basement doorway
SC.caught={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.8)">${basementBG('cg13')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="322" y="452" width="436" height="968" fill="#ffcf8a" opacity=".55"/><g transform="translate(540,1600) scale(1.05)">${lady('l34')}</g>
    <g transform="translate(900,2300) scale(1.3)">${heroBack('h13c')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('caught'); faceAnim('l34',T,'landlady',501,3.2); setT('l34-head',`translate(0,-826) rotate(${T<L[1].s?-6:(T<L[2].s?4:-2)})`);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.04+0.1*eio(seg(T,sc.s,sc.e))})`; }};

// 6. 09:00 — Kamran and the inspector at the basement (AD slot #2 = box by the door)
SC.morning13={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(1.15) saturate(.9)">${basementBG('m13')}</div>
   <div style="position:absolute;left:800px;top:300px;width:250px;height:180px;background:#efe6d2;box-shadow:0 10px 30px rgba(0,0,0,.45);padding:12px;transform:rotate(3deg)">${adPanel('position:relative;width:100%;height:100%',0.6)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(420,1840) scale(1.0)">${engineer('en3')}</g><g transform="translate(780,1860) scale(1.02)">${kamran('km6')}</g></svg>
   ${badgeAt('۰۹:۰۰','#cfd8e8',250)}`;
 },
 update(T,sc,el){ faceAnim('km6',T,'kamran',502,2.8); const b=blink(T,503,3); setT('en3-el',`scale(1,${b})`); setT('en3-er',`scale(1,${b})`);
  setT('km6-head',`translate(0,-940) rotate(-4)`);
  const [x,y,s]=camTrack(T,'morning13',{kamran:[760,880,1.28]},[560,1000,1.05]); cam(el,x,y,s); }};

// 7. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:110px;line-height:1.2">رئیس دمِ دره.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','دفتر رو بده<br>به کارشناس','#f5a524','c-a')}${doorCard('ب','دفتر رو قایم کن،<br>بگو «هیچی»','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← اسمِ منصور هم میاد توی صورت‌جلسه</div><div style="width:400px;text-align:center;color:#5fa8ff">← دستِ خالی برگرده، میاد سراغت</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 8. end → the final episode
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۱۳','درِ زیرزمین · قسمتِ آخر'); }, update:base.update}; })();
