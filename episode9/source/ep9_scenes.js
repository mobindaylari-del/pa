// ===================== EPISODE 9 SCENES =====================
function biker(id){ // motorcyclist with helmet, phone raised (side-ish, facing left)
  return `<g id="${id}"><ellipse cx="0" cy="0" rx="240" ry="24" fill="#000" opacity=".35"/>
   <circle cx="-170" cy="-70" r="70" fill="#0b0b0d"/><circle cx="-170" cy="-70" r="30" fill="#2a2a2e"/><circle cx="170" cy="-70" r="70" fill="#0b0b0d"/><circle cx="170" cy="-70" r="30" fill="#2a2a2e"/>
   <path d="M-170,-70 L-60,-200 L120,-200 L170,-70" stroke="#33363d" stroke-width="18" fill="none"/><path d="M-90,-230 L110,-230 L140,-170 L-60,-160Z" fill="#7a1d1d"/>
   <path d="M-200,-170 L-120,-260" stroke="#555" stroke-width="12"/><circle cx="-210" cy="-170" r="20" fill="#ffe9a8"/>
   <path d="M20,-240 L-10,-420 L90,-430 L110,-240Z" fill="#141416"/><path d="M40,-250 L20,-160 L70,-150 L90,-250Z" fill="#1d1d20"/>
   <path id="${id}-arm" d="M10,-400 L-80,-470" stroke="#141416" stroke-width="36" stroke-linecap="round"/>
   <g id="${id}-ph" transform="translate(-100,-490)"><rect x="-26" y="-44" width="52" height="88" rx="8" fill="#222"/><rect x="-20" y="-36" width="40" height="70" fill="#3a6aa8"/><circle id="${id}-fl" cx="0" cy="-30" r="10" fill="#fff" opacity="0"/></g>
   <g transform="translate(40,-480)"><ellipse rx="72" ry="78" fill="#0d0d0f"/><path d="M-66,-6 C-60,-40 40,-48 64,-10 L60,26 L-60,26Z" fill="#20354a" opacity=".9"/><path d="M-50,-10 L40,-24" stroke="#5a7fa8" stroke-width="6" opacity=".6"/></g></g>`;
}

// 1. vote — the wardrobe, an eye in the dark gap
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.7)">${bedroomBG('v9',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(0,120) scale(1,.9)"><rect id="v9-slit" x="788" y="700" width="10" height="300" fill="#000"/><ellipse id="v9-eye" cx="793" cy="840" rx="6" ry="10" fill="#f4f1ea" opacity="0"/></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 70% 45%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div>`+voteCard('v9c',75,'گفتن: جلوش وایسا','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE9||75;
  const c=$('v9c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v9c-n').textContent='٪'+fa(n); $('v9c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  $('v9-eye').setAttribute('opacity',seg(lt,1.4,1.8)*(blink(T,221,2.2)>.5?1:0));
  el.style.transformOrigin='790px 900px'; el.style.transform=`scale(${1.05+0.12*eio(seg(lt,0,d))})`; }};

// 2. you block the wardrobe — Behrouz threatens
SC.block={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${bedroomBG('bk',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="bk-h" transform="translate(790,1800) scale(1.0)">${hero('y9')}</g>
    <g id="bk-bz" transform="translate(300,1840) scale(1.05)">${man('bz11')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('block'), lt=T-sc.s;
  faceAnim('y9',T,'you',222,3.0); faceAnim('bz11',T,'behrouz',223,2.8);
  setT('bz11-bl','translate(0,8) rotate(14 -50 -40)'); setT('bz11-br','translate(0,8) rotate(-14 50 -40)');
  setT('bz11-head',`translate(0,-940) rotate(${T>L[3].s-0.2?-8:4})`); setT('y9-head',`translate(0,-935) rotate(${T<L[1].s?-4:-8})`);
  const step=eio(seg(T,L[0].s-0.3,L[0].s+0.2))*(1-eio(seg(T,L[1].e,L[1].e+0.4))); setT('bk-bz',`translate(${300+step*60},1840) scale(1.05)`);
  const [x,y,s]=camTrack(T,'block',{behrouz:[330,850,1.3],you:[780,860,1.28]},[540,1000,1.05]); cam(el,x,y,s); }};

// 3. Behrouz leaves -> wardrobe opens -> Mansour: "did he find me?"
SC.out={fade:0.2,build(){
  return `<div style="position:absolute;inset:0">${bedroomBG('ot',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="ot-mz" transform="translate(680,1760) scale(1.0)">${oldMan('mz14')}</g>
    <g id="ot-h" transform="translate(260,2300) scale(1.25)">${heroBack('h9o')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 55% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('out'), lt=T-sc.s; const op=eio(seg(lt,0.6,1.3)); const sx=lerp(1,0.12,op);
  setT('otwdL',`translate(${560*(1-sx)},0) scale(${sx},1)`);
  const st=eio(seg(lt,1.2,2.1)); setT('ot-mz',`translate(${lerp(690,620,st)},${lerp(1640,1760,st)}) scale(${lerp(.86,1,st)})`); $('ot-mz').style.opacity=seg(lt,1.0,1.3);
  faceAnim('mz14',T,'mansour',224,3.0); setT('mz14-head',`translate(0,-860) rotate(${T>L[1].s?-6:2})`);
  setT('mz14-bl','translate(0,-4) rotate(-8 -40 -20)'); setT('mz14-br','translate(0,-4) rotate(8 40 -20)');
  el.style.transformOrigin='640px 900px'; el.style.transform=`scale(${1.02+0.14*eio(seg(lt,1.0,sc.e-sc.s))})`; }};

// 4. Mahin's plan — Leila knew all along
SC.plan={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${livingBG('pn')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g transform="translate(330,1820) scale(1.0)">${lady('l23')}</g>
    <g transform="translate(790,1800) scale(.98)">${hero('y10')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('plan');
  faceAnim('l23',T,'landlady',225,3.2); faceAnim('y10',T,'you',226,3.0);
  setT('y10-bl',`translate(0,${T>L[1].s-0.2?-6:0})`); setT('y10-br',`translate(0,${T>L[1].s-0.2?-6:0})`);
  setT('l23-head',`translate(0,-826) rotate(${T>L[2].s?6:-3})`);
  const [x,y,s]=camTrack(T,'plan',{landlady:[340,860,1.3],you:[780,860,1.28]},[540,1000,1.05]); cam(el,x,y,s); }};

// 5. flashback "last night" — Leila hands over the pharmacy bag (AD slot #1 on the bag)
SC.lastnight={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:saturate(.5) brightness(.72) hue-rotate(-10deg)">${chainDoor('ln',300)}
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(470,1700) scale(1.0)">${lady('l24')}</g>
     <g transform="translate(860,1820) scale(1.05)">${leila('ly1')}</g>
     <g id="ln-bag" transform="translate(690,1300) scale(1.6)">${pharmBag(0,0,1)}</g></svg></div>
   <div id="ln-ad" style="position:absolute;left:600px;top:1060px;width:180px;height:120px">${adPanel('inset:0',0.4)}</div>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 55% 50%,rgba(0,0,0,0) 40%,rgba(0,0,0,.7))"></div>
   ${badgeAt('دیشب','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const m=eio(seg(lt,0.3,1.6)); setT('ln-bag',`translate(${lerp(760,620,m)},1300) scale(1.6)`); $('ln-ad').style.transform=`translateX(${lerp(70,-70,m)}px)`;
  const b=blink(T,227,2.9); setT('ly1-el',`scale(1,${b})`); setT('ly1-er',`scale(1,${b})`); setT('ly1-head','translate(0,-880) rotate(-8)');
  el.style.transformOrigin='640px 1100px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 6. "shall we take Behrouz too? he'll be home from school" -> Mahin's face
SC.kid={fade:0.25,build(){
  return `<div id="kd-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0">${livingBG('kd')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">${chairBack(540,1600,1.25)}<g transform="translate(540,1720) scale(1.05)">${oldMan('mz15')}</g>${chairArms(540,1600,1.25)}</svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div></div>
   <div id="kd-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.65)">${livingBG('kd2')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2650) scale(2.2)">${lady('l25')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('kid'), lt=T-sc.s; const flip=T>L[0].e+0.15;
  $('kd-A').style.opacity=flip?0:1; $('kd-B').style.opacity=flip?1:0;
  if(!flip){ faceAnim('mz15',T,'mansour',228,3.0); setT('mz15-head',`translate(0,-860) rotate(${wob(T,.25,4)*3+4})`); el.style.transformOrigin='540px 820px'; el.style.transform=`scale(${1.05+0.1*eio(seg(lt,0,L[0].e-sc.s))})`; }
  else { const b=blink(T,229,4); setT('l25-el',`scale(1,${b*.6})`); setT('l25-er',`scale(1,${b*.6})`); setT('l25-head','translate(0,-826) rotate(-4)'); el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.05*seg(T,L[0].e,sc.e)})`; }
 }};

// 7. Mansour at the window — "are they here again?"
SC.window={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;background:#0b1020"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs><linearGradient id="wnb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1730"/><stop offset="1" stop-color="#1b2a48"/></linearGradient></defs>
    <rect x="120" y="260" width="840" height="1140" fill="#2c2016"/><rect x="150" y="290" width="780" height="1080" fill="url(#wnb)"/>
    ${Array.from({length:10},(_,i)=>`<rect x="${170+i*78}" y="${900+hash(i)*200}" width="${50+hash(i+5)*30}" height="${500}" fill="#121a2c"/>`).join('')}
    ${Array.from({length:22},(_,i)=>`<rect x="${180+hash(i+20)*720}" y="${960+hash(i+40)*360}" width="14" height="18" fill="#f6c96a" opacity="${.3+hash(i)*.5}"/>`).join('')}
    <path id="wn-beam" d="M540,1370 L300,1000 L780,1000Z" fill="#fff6c8" opacity=".0"/>
    <path d="M540,290 v1080 M150,800 h780" stroke="#2c2016" stroke-width="22"/>
    <path d="M150,280 C230,500 210,900 280,1380 L150,1380Z M930,280 C850,500 870,900 800,1380 L930,1380Z" fill="#efe6d2" opacity=".85"/>
    <g transform="translate(560,2300) scale(1.5)" style="filter:brightness(.5)"><g transform="scale(-1,1)">${oldMan('mz16')}</g></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.65))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('mz16',T,'mansour',230,3.0); $('wn-beam').setAttribute('opacity',.18*seg(lt,0.2,0.8)*(.7+.3*Math.sin(T*9)));
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 8. in the street — the motorcyclist photographs the lit window (AD slot #2 = billboard)
SC.street9={fade:0.3,build(){
  return SC.night.build().replace('<span class="badge">همون شب</span>','<span class="badge">تو کوچه</span>')+`
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect id="s9-win" x="340" y="520" width="126" height="206" fill="#ffd27a" opacity=".9"/>
    <g transform="translate(560,1760) scale(.85)">${biker('bk9')}</g></svg>
   <div id="s9-flash" style="position:absolute;inset:0;background:#fff;opacity:0"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; $('n3-lady').setAttribute('opacity',0);
  const tm=$('n3-time'); tm.style.clipPath=`inset(0 0 0 ${100-seg(lt,0.1,0.7)*100}%)`; $('n3-bb').style.opacity=.92+.08*Math.sin(T*13)*Math.sin(T*3);
  const raise=eio(seg(lt,0.5,1.1)); setT('bk9-ph',`translate(${-100-raise*20},${-490-raise*60})`);
  const fl=Math.max(0,1-Math.abs(lt-1.7)/0.08), fl2=Math.max(0,1-Math.abs(lt-2.3)/0.08); $('s9-flash').style.opacity=.55*Math.max(fl,fl2); $('bk9-fl').setAttribute('opacity',Math.max(fl,fl2));
  el.style.transformOrigin='600px 1300px'; el.style.transform=`scale(${1.04+0.08*eio(seg(lt,0,d))})`; }};

// 9. 01:38 — unknown number: their lights are on. 7 a.m. + photo
SC.sms9={fade:0.3,build(){
  const msg=(t,i)=>`<div class="sm" style="margin:${i?14:40}px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:18px 24px;opacity:0">
     <div style="display:flex;justify-content:space-between;font-size:20px;opacity:.7;font-weight:700"><span>شماره‌ی ناشناس</span><span>الان</span></div><div style="font-size:34px;font-weight:900;margin-top:6px">${t}</div></div>`;
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#18202e 0%,#06080c 70%)"></div>
  <div class="phone" id="s9-ph" style="left:240px;top:280px;width:600px;height:1100px;background:linear-gradient(180deg,#141a26,#0a0d14)"><div class="notch"></div>
   <div style="text-align:center;margin-top:110px"><div class="mono" style="font-family:Mono;font-weight:700;font-size:116px">01:38</div><div style="font-size:28px;opacity:.7;font-weight:700">جمعه، ۲۴ آبان</div></div>
   ${msg('چراغاشون روشن شد.',0)}${msg('ساعت ۷ صبح.',1)}
   <div class="sm" style="margin:14px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:14px;opacity:0"><div style="height:170px;border-radius:14px;background:#0c1424;position:relative;overflow:hidden">
    ${Array.from({length:8},(_,i)=>`<div style="position:absolute;left:${30+(i%4)*120}px;top:${20+Math.floor(i/4)*80}px;width:70px;height:55px;background:${i===5?'#ffd27a':'#1c2638'}"></div>`).join('')}</div></div></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s; const ms=el.querySelectorAll('.sm');
  ms.forEach((m,i)=>{ const a=seg(lt,0.5+i*0.8,0.8+i*0.8); m.style.opacity=a; m.style.transform=`translateY(${(1-backOut(a))*-60}px)`; });
  let v=0; for(let i=0;i<3;i++){ const q=lt-(0.5+i*0.8); if(q>0&&q<0.35) v=1; }
  $('s9-ph').style.transform=`translate(${v?(hash(Math.floor(T*60))-.5)*14:0}px,0)`; el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 10. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:108px;line-height:1.2">موتوری جلوی دره.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','منصور رو ببر<br>خونه‌ی لیلا','#f5a524','c-a')}${doorCard('ب','به پلیس<br>زنگ بزن','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← موتوری ببینه، تمومه</div><div style="width:400px;text-align:center;color:#5fa8ff">← شاید منصور رو بدن دستِ بهروز</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 11. end → part 10
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۹','درِ زیرزمین · قسمت ۱۰'); }, update:base.update}; })();
