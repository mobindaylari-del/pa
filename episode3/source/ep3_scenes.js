// ===================== EPISODE 3 SCENES (+ ad slots) =====================
const AD = window.ADS || {text:'محل تبلیغات شما',sub:'',bg:'#f5a524',fg:'#140c00',logo:null};
// generic ad panel (HTML). size = font scale
function adPanel(style,size=1,variant='board'){
  const logo = AD.logo ? `<img src="${AD.logo}" style="height:${70*size}px;margin-bottom:${8*size}px">` : '';
  const border = variant==='sticker' ? `border:${4*size}px dashed rgba(0,0,0,.25);` : '';
  return `<div class="adslot" style="position:absolute;${style};background:${AD.bg};color:${AD.fg};border-radius:${10*size}px;${border}display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 ${8*size}px ${30*size}px rgba(0,0,0,.35);overflow:hidden">
    ${logo}<div style="font-family:Lz;font-size:${46*size}px;line-height:1.15">${AD.text}</div>
    ${AD.sub?`<div style="font-family:Vz;font-weight:800;font-size:${17*size}px;margin-top:${6*size}px;opacity:.8;direction:rtl">${AD.sub}</div>`:''}</div>`;
}
// building notice board with an ad card (hallway)
function noticeBoard(x,y,s=1){
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${250*s}px;height:${330*s}px;background:#a9794a;border:${10*s}px solid #6e4a2a;border-radius:${6*s}px;box-shadow:0 10px 30px rgba(0,0,0,.25)">
    <div style="position:absolute;top:${6*s}px;left:0;right:0;text-align:center;font-family:Vz;font-weight:900;font-size:${20*s}px;color:#3a2410">تابلوی اعلانات</div>
    <div style="position:absolute;top:${40*s}px;right:${14*s}px;width:${90*s}px;height:${80*s}px;background:#fff;transform:rotate(3deg);font-family:Vz;font-size:${11*s}px;font-weight:700;color:#333;padding:${6*s}px;line-height:1.5">شارژ ساختمان<br>آذر ماه<br>—————</div>
    <div style="position:absolute;top:${48*s}px;left:${14*s}px;width:${100*s}px;height:${70*s}px;background:#f3ecd7;transform:rotate(-4deg);font-family:Vz;font-size:${11*s}px;font-weight:700;color:#333;padding:${6*s}px;line-height:1.5">قطعی آب<br>پنج‌شنبه</div>
    ${adPanel(`left:${14*s}px;right:${14*s}px;top:${140*s}px;height:${160*s}px;transform:rotate(-1.5deg)`,0.62*s)}
    <div style="position:absolute;top:${132*s}px;left:${50*s}%;width:${14*s}px;height:${14*s}px;border-radius:50%;background:#d23b3b"></div></div>`;
}
function man(id){ // Behrouz — mid 40s, navy suit
  const SK='#c99572', SKD='#b07f5e';
  return `<g id="${id}">
  <ellipse cx="0" cy="0" rx="190" ry="26" fill="#000" opacity=".25"/>
  <rect x="-92" y="-345" width="72" height="330" rx="14" fill="#2a2f3d"/><rect x="20" y="-345" width="72" height="330" rx="14" fill="#262a37"/>
  <ellipse cx="-58" cy="-14" rx="58" ry="22" fill="#1a1a1a"/><ellipse cx="58" cy="-14" rx="58" ry="22" fill="#141414"/>
  <path d="M-160,-800 C-182,-700 -186,-500 -180,-330 L180,-330 C186,-500 182,-700 160,-800 C100,-830 -100,-830 -160,-800Z" fill="#23304d"/>
  <path d="M-60,-810 L0,-640 L60,-810 L30,-820 L0,-760 L-30,-820Z" fill="#f2f2ee"/>
  <path d="M-60,-810 L-12,-600 L-40,-560 L-100,-790Z M60,-810 L12,-600 L40,-560 L100,-790Z" fill="#1b2640"/>
  <path d="M0,-640 L0,-330" stroke="#1b2640" stroke-width="5"/>${[-560,-470].map(y=>`<circle cx="-14" cy="${y}" r="8" fill="#111827"/>`).join('')}
  <path d="M-120,-470 h60 M60,-470 h60" stroke="#1b2640" stroke-width="10"/><path d="M90,-700 h44 v10 h-44z" fill="#e6e6e6"/>
  <path d="M-160,-796 C-210,-700 -214,-560 -208,-430 L-158,-430 C-158,-560 -148,-680 -128,-742Z" fill="#202c47"/>
  <path d="M160,-796 C210,-700 214,-560 208,-430 L158,-430 C158,-560 148,-680 128,-742Z" fill="#1d2842"/>
  <circle cx="-182" cy="-410" r="28" fill="${SK}"/><circle cx="182" cy="-410" r="28" fill="${SKD}"/>
  <rect x="-34" y="-860" width="68" height="64" fill="${SKD}"/>
  <g id="${id}-head" transform="translate(0,-940)">
    <ellipse cx="-96" cy="10" rx="16" ry="24" fill="${SKD}"/><ellipse cx="96" cy="10" rx="16" ry="24" fill="${SKD}"/>
    <ellipse cx="0" cy="4" rx="94" ry="112" fill="${SK}"/>
    <path d="M-86,40 C-80,110 -40,118 0,118 C40,118 80,110 86,40 C70,80 40,92 0,92 C-40,92 -70,80 -86,40Z" fill="#5a4334" opacity=".55"/>
    <path d="M-30,62 q30,-12 60,0 q-30,10 -60,0Z" fill="#3b2a20" opacity=".8"/>
    <path d="M-96,-40 C-100,-110 -40,-128 0,-128 C50,-128 104,-110 96,-40 C86,-70 60,-86 0,-84 C-50,-86 -84,-74 -96,-40Z" fill="#1f1713"/>
    <path id="${id}-bl" d="M-74,-40 q26,-14 50,-4" stroke="#1f1713" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path id="${id}-br" d="M24,-44 q26,-10 50,4" stroke="#1f1713" stroke-width="11" fill="none" stroke-linecap="round"/>
    <g transform="translate(-42,-6)"><g id="${id}-el"><ellipse rx="11" ry="10" fill="#fff"/><circle r="7" fill="#2a1a12"/></g></g>
    <g transform="translate(42,-6)"><g id="${id}-er"><ellipse rx="11" ry="10" fill="#fff"/><circle r="7" fill="#2a1a12"/></g></g>
    <path d="M2,8 q-12,26 6,30" stroke="#9c6c4e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g transform="translate(0,78)"><ellipse id="${id}-m" rx="20" ry="3" fill="#5a2424"/></g>
  </g></g>`;
}
function handSlipper(id,sleeve='#5d6d47',cuff=null){ // arm coming from bottom-right holding a slipper
  return `<g id="${id}"><path d="M60,40 L420,260 L420,420 L-20,140Z" fill="${sleeve}"/>${cuff?`<path d="M40,60 L-10,150 L30,170 L80,80Z" fill="${cuff}"/>`:''}
   <g transform="translate(-10,40) rotate(-35) scale(.95)">${slipper(id+'-s')}</g>
   <ellipse cx="20" cy="110" rx="56" ry="46" fill="#f2c6a2"/><path d="M-20,90 q-20,10 -16,30 M-8,120 q-24,8 -18,26" stroke="#dca784" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
}
function voteCard(id,pct,label,color){
  return `<div id="${id}" class="card" style="left:70px;right:70px;top:230px;height:250px;background:rgba(14,18,28,.9);border:2px solid ${color}44;padding:26px 42px;box-shadow:0 30px 80px rgba(0,0,0,.5)">
    <div style="font-size:30px;font-weight:800;opacity:.6;color:#fff">رأیِ دیشب</div>
    <div style="display:flex;align-items:baseline;gap:22px"><span id="${id}-n" style="font-family:Lz;font-size:130px;color:${color};line-height:1.1;text-shadow:0 0 40px ${color}66">٪۰</span><span style="font-family:Lz;font-size:54px;color:#fff">${label}</span></div>
    <div style="height:14px;border-radius:8px;overflow:hidden;background:#2a303c;margin-top:6px"><div id="${id}-b" style="height:100%;width:0;background:${color}"></div></div></div>`;
}
function hallAd(p,num){ return hallNum(p,num); }

// ---- 1. vote / show slipper
SC.vote={fade:0.01,build(){
  return hallNum('h3a','۵')+noticeBoard(40,560,1)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g id="v3-lady" transform="translate(560,1700) scale(.95)">${lady('l4')}</g>
   <g id="v3-hand" transform="translate(1200,1700)">${handSlipper('v3h')}</g></svg>`+voteCard('v3c',76,'گفتن: نشونش بده','#f5a524');
 },
 update(T,sc,el){
  const L=linesOf('vote'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('h3a',T); const V=window.VOTE3||76;
  const c=$('v3c'), a=seg(lt,0.05,0.45), o=1-seg(T,L[1].s-0.4,L[1].s-0.1); c.style.opacity=a*o; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v3c-n').textContent='٪'+fa(n); $('v3c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const h=eo(seg(T,L[1].s-0.5,L[1].s+0.1)); setT('v3-hand',`translate(${lerp(1200,800,h)},${lerp(1700,1330,h)})`);
  const m=talk(T,'landlady'); setT('l4-m',`scale(1,${1+m*3.4})`);
  const wide=T>L[1].s+0.4?1.25:1; const b=blink(T,91,3.1)*wide; setT('l4-el',`translate(6,4) scale(${wide},${b})`); setT('l4-er',`translate(6,4) scale(${wide},${b})`);
  setT('l4-head',`translate(0,-826) rotate(${lerp(0,4,eio(seg(T,L[1].s,L[1].s+0.6)))})`);
  el.style.transformOrigin='560px 1000px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`;
 }};

// ---- 2. sole close-up
SC.sole={fade:0.1,build(){
  let lugs=''; for(let i=0;i<7;i++)for(let j=0;j<3;j++) lugs+=`<rect x="${-58+j*42}" y="${-130+i*36}" width="30" height="20" rx="6" fill="#4a3018"/>`;
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#2a241f 0%,#0b0908 70%)"></div>
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="so-g" transform="translate(500,920) rotate(-20) scale(2.6)">
   <path d="M0,-170 C60,-170 76,-112 72,-44 C68,22 80,90 64,136 C50,170 -50,170 -64,136 C-80,90 -68,22 -72,-44 C-76,-112 -60,-170 0,-170Z" fill="#5c3f24"/>
   ${lugs}
   <circle cx="0" cy="110" r="30" fill="#6b4a2a" stroke="#3e2a17" stroke-width="4"/><text x="0" y="122" font-family="Vz" font-weight="900" font-size="34" fill="#2c1c0e" text-anchor="middle">۴۳</text>
   <path d="M-50,-60 q30,-20 60,8 q22,18 40,-6 M-40,30 q40,24 80,2" stroke="#7a5532" stroke-width="16" fill="none" opacity=".9"/>
   <circle cx="30" cy="-120" r="14" fill="#7a5532"/><circle cx="-34" cy="70" r="11" fill="#7a5532"/></g>
   <g transform="translate(860,1480) rotate(-30)"><path d="M0,0 L520,120 L520,400 L-60,200Z" fill="#5d6d47"/><ellipse cx="-20" cy="90" rx="80" ry="64" fill="#f2c6a2"/></g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; setT('so-g',`translate(500,920) rotate(${-20+lt*3}) scale(${2.6+0.15*eio(seg(lt,0,d))})`); }};

// ---- 3. husband (Mahin close-up)
SC.husband={fade:0.06,build(){
  return `<div style="position:absolute;inset:0;filter:blur(6px);transform:scale(1.2);transform-origin:540px 700px">${hallNum('h3b','۵')}${noticeBoard(40,560,1)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2280) scale(1.55)">${lady('l5')}</g></svg>`;
 },
 update(T,sc,el){
  const L=linesOf('husband'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('h3b',T);
  const m=talk(T,'landlady'); setT('l5-m',`scale(1,${1+m*3.4})`);
  const down=eio(seg(T,L[1].s-0.2,L[1].s+0.3))*8; const b=blink(T,93,2.7);
  setT('l5-el',`translate(${-4},${down}) scale(1,${b})`); setT('l5-er',`translate(${-4},${down}) scale(1,${b})`);
  setT('l5-head',`translate(0,-826) rotate(${lerp(-2,3,eio(seg(lt,0,d)))})`);
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

// ---- 4. trust meter on the stairs
function stairsLight(p,prints=false){
  let steps=''; const N=11;
  for(let i=0;i<N;i++){ const t0=i/N,t1=(i+1)/N; const y0=lerp(1920,880,Math.pow(t0,.8)), y1=lerp(1920,880,Math.pow(t1,.8)); const hw0=lerp(620,150,t0), hw1=lerp(620,150,t1);
    const c=Math.round(lerp(196,120,t0)); steps+=`<path d="M${540-hw0},${y0} L${540+hw0},${y0} L${540+hw1},${y1} L${540-hw1},${y1}Z" fill="rgb(${c},${c-6},${c-16})"/><path d="M${540-hw0},${y0} L${540+hw0},${y0}" stroke="rgb(${c-50},${c-54},${c-60})" stroke-width="${lerp(10,2,t0)}"/>`; }
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#e7dcc4"/>
  <path d="M0,0 L390,700 L390,880 L0,1920Z" fill="#d8ccb0"/><path d="M1080,0 L690,700 L690,880 L1080,1920Z" fill="#d3c6a8"/>
  <path d="M0,1180 L390,820 L390,880 L0,1920Z" fill="#3f6b5a"/><path d="M1080,1180 L690,820 L690,880 L1080,1920Z" fill="#3a6253"/>
  <rect x="390" y="560" width="300" height="320" fill="#2b2622"/><rect x="420" y="590" width="240" height="290" fill="#2c4246"/>
  ${steps}<path d="M60,1900 L430,760" stroke="#5a3d2b" stroke-width="14"/><path d="M1020,1900 L650,760" stroke="#5a3d2b" stroke-width="14"/></svg>`;
}
function stickerAd(x,y,rot,s){ return `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${rot}deg) skewY(${rot>0?-14:14}deg);transform-origin:center">${adPanel(`position:relative;width:${230*s}px;height:${150*s}px`,0.62*s,'sticker')}</div>`; }
SC.trust={fade:0.25,build(){
  return stairsLight('t3')+stickerAd(800,620,6,1.0)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2330) scale(1.3)">${hero('t3h')}</g></svg>
   <div id="t3-card" class="card" style="left:70px;right:70px;top:230px;height:190px;background:rgba(14,18,28,.9);border:2px solid rgba(255,80,80,.35);padding:22px 40px">
    <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:32px;font-weight:900;color:#fff">اعتمادِ مهین خانم</span><span id="t3-n" style="font-family:Lz;font-size:84px;color:#ff5a5a">▼ ٪۶۲</span></div>
    <div style="height:16px;border-radius:9px;overflow:hidden;background:#2a303c;margin-top:10px"><div id="t3-b" style="height:100%;width:62%;background:linear-gradient(90deg,#ff5a5a,#f5a524)"></div></div></div>`;
 },
 update(T,sc,el){
  const L=linesOf('trust'), lt=T-sc.s, d=sc.e-sc.s;
  const c=$('t3-card'), a=seg(lt,0.05,0.4); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-40}px)`;
  const v=Math.round(lerp(62,41,eio(seg(T,L[0].e-0.8,L[0].e+0.4)))); $('t3-n').textContent='▼ ٪'+fa(v); $('t3-b').style.width=v+'%';
  const shk=(v<62&&v>41)?(hash(Math.floor(T*30))-.5)*6:0; c.style.marginLeft=shk+'px';
  const m=talk(T,'you'); setT('t3h-m',`scale(1,${1+m*3.4})`); const b=blink(T,95,2.6); setT('t3h-el',`scale(1,${b})`); setT('t3h-er',`scale(1,${b})`);
  setT('t3h-bl','translate(0,-4) rotate(8 -50 -50)'); setT('t3h-br','translate(0,-4) rotate(-8 50 -50)');
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

// ---- 5. warn (angry Mahin)
SC.warn={fade:0.06,build(){
  return hallNum('h3c','۵')+noticeBoard(40,560,1)+`<div id="w3-red" style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 30%,rgba(120,0,10,.45) 100%);opacity:0"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(600,2050) scale(1.25)">${lady('l6')}</g></svg>`;
 },
 update(T,sc,el){
  const L=linesOf('warn'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('h3c',T);
  const m=talk(T,'landlady'); setT('l6-m',`scale(1.1,${1+m*3.6})`);
  const b=blink(T,97,3.6)*0.55; setT('l6-el',`scale(1,${b})`); setT('l6-er',`scale(1,${b})`);
  setT('l6-head',`translate(0,-826) rotate(${wob(T,.3,2)*1.5})`);
  $('w3-red').style.opacity=eio(seg(lt,0,d))*0.9;
  const k=T-L[3].s; const s2=k>0&&k<0.4?(1-k/0.4)*10:0;
  el.style.transformOrigin='600px 900px'; el.style.transform=`scale(${1+0.16*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*30))-.5)*s2}px,0)`;
 }};

// ---- 6. lockdoor (Mahin beside basement door)
SC.lockdoor={fade:0.3,build(){
  return basementBG('ld')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <defs><radialGradient id="ldg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
   <circle id="ld-glow" cx="692" cy="1080" r="110" fill="url(#ldg)" opacity="0"/>
   <g transform="translate(300,1560) scale(.72)" style="filter:brightness(.8)">${lady('l7')}</g></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s, d=sc.e-sc.s; const fl=.6+.4*Math.abs(wob(T,3,5)); $('ldcrack').style.opacity=fl; $('ldcrack2').style.opacity=fl; $('ldpoolE').style.opacity=fl;
  $('ld-glow').setAttribute('opacity',seg(lt,0.1,0.5)*(1-seg(lt,1.4,2.0))*(.7+.3*Math.sin(T*8)));
  const b=blink(T,99,3.0)*0.7; setT('l7-el',`translate(8,0) scale(1,${b})`); setT('l7-er',`translate(8,0) scale(1,${b})`);
  el.style.transformOrigin='540px 1200px'; el.style.transform=`scale(${1.05+0.06*eio(seg(lt,0,d))})`;
 }};

// ---- 7. night exterior + BILLBOARD
SC.night={fade:0.4,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.42) saturate(.75) hue-rotate(-12deg)">${buildingSVG()}</div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,30,70,.55),rgba(10,10,30,.25) 60%,rgba(0,0,0,.4))"></div>
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   ${[[120,180],[340,520],[700,180],[900,870],[120,870],[700,520]].map(([x,y])=>`<rect x="${x}" y="${y}" width="126" height="206" fill="#f6c96a" opacity=".55"/>`).join('')}
   <rect x="602" y="440" width="456" height="330" fill="#1a1a1a"/><path d="M660,770 L660,860 M1000,770 L1000,860" stroke="#222" stroke-width="16"/>
   <circle cx="87" cy="1150" r="60" fill="#ffd27a" opacity=".35"/>
   <g transform="translate(860,1520)"><rect x="-110" y="-150" width="220" height="150" rx="10" fill="#2f6b3e"/><rect x="-118" y="-170" width="236" height="30" rx="8" fill="#285c35"/><rect x="-80" y="-120" width="160" height="10" fill="#245431"/><circle cx="-80" cy="4" r="14" fill="#111"/><circle cx="80" cy="4" r="14" fill="#111"/></g>
   <g id="n3-lady" transform="translate(560,1560) scale(.34)">${lady('l8')}<g transform="translate(150,-420)"><path d="M-50,0 C-70,60 -60,160 0,170 C60,160 70,60 50,0 C30,-20 -30,-20 -50,0Z" fill="#111"/><path d="M-10,-10 q10,-26 20,0" stroke="#111" stroke-width="10" fill="none"/></g></g>
  </svg>
  <div id="n3-bb" style="position:absolute;left:614px;top:452px;width:432px;height:306px;box-shadow:0 0 60px rgba(255,210,120,.35)">${adPanel('inset:0',1.35)}</div>
  <div style="position:absolute;left:612px;top:420px;width:436px;height:16px;display:flex;justify-content:space-around">${'<div style="width:40px;height:16px;background:#ddd;border-radius:4px;box-shadow:0 10px 30px 10px rgba(255,240,200,.35)"></div>'.repeat(4)}</div>
  <div style="position:absolute;left:30px;top:1240px;width:210px;height:290px;background:#2a2a2a;border-radius:8px;padding:10px">${adPanel('position:relative;width:100%;height:100%',0.7)}</div>
  <div class="abs" id="n3-time" style="top:250px;left:0;right:0;text-align:center"><span class="badge">همون شب</span></div>`;
 },
 update(T,sc,el){
  const L=linesOf('night'), lt=T-sc.s, d=sc.e-sc.s;
  const tm=$('n3-time'); const a=seg(lt,0.1,0.7); tm.style.clipPath=`inset(0 0 0 ${100-a*100}%)`;
  const p=eio(seg(lt,0.2,d*0.8)); const x=lerp(560,760,p); const bob=Math.abs(Math.sin(lt*7))*6;
  setT('n3-lady',`translate(${x},${1560-bob}) scale(.34)`);
  const look=Math.sin(T*2.2)*10*seg(T,L[1].s,L[1].e); setT('l8-head',`translate(0,-826) rotate(${look})`);
  const fl=.92+.08*Math.sin(T*13)*Math.sin(T*3); $('n3-bb').style.opacity=fl;
  el.style.transformOrigin='700px 1300px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

// ---- 8. vent on the sidewalk (+ newspaper ad)
SC.vent={fade:0.3,build(){
  let bricks=''; for(let r=0;r<22;r++)for(let c=0;c<8;c++) bricks+=`<rect x="${(r%2?-70:0)+c*140}" y="${r*44}" width="134" height="40" fill="${['#3a2c25','#34271f','#3f3028'][(r*3+c)%3]}"/>`;
  let bars=''; for(let i=0;i<11;i++) bars+=`<rect x="${250+i*56}" y="720" width="14" height="380" fill="#2b2b2b"/>`;
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#0d0b0a"/>${bricks}
   <rect x="0" y="1260" width="1080" height="660" fill="#2a2724"/><rect x="0" y="1260" width="1080" height="18" fill="#454039"/>
   <rect x="230" y="700" width="620" height="420" fill="#0a0806"/>
   <g id="v4-paper"><rect x="250" y="720" width="300" height="380" fill="#d9d3c3"/><rect x="550" y="720" width="280" height="380" fill="#b58c5a"/>
    <path d="M560,760 L820,1080 M820,760 L560,1060" stroke="#9c774a" stroke-width="6"/></g>
   ${bars}<rect x="230" y="700" width="620" height="22" fill="#3a3a3a"/><rect x="230" y="1100" width="620" height="22" fill="#3a3a3a"/>
   <g id="v4-rings"></g>
   <g transform="translate(560,1560) scale(1.0)">${catScared('v4c')}</g></svg>
   <div style="position:absolute;left:256px;top:726px;width:288px;height:368px;overflow:hidden;font-family:Vz;color:#222;direction:rtl">
     <div style="font-family:Lz;font-size:40px;text-align:center;border-bottom:3px solid #222">روزنامه‌ی شهر</div>
     <div style="font-size:13px;font-weight:800;line-height:1.5;padding:6px 8px;opacity:.75">بارش برف در ارتفاعات · ترافیک سنگین در بزرگراه‌ها · افزایش قیمت اجاره‌بها در پایتخت</div>
     ${adPanel('left:10px;right:10px;top:150px;height:190px',0.78)}</div>`;
 },
 update(T,sc,el){
  const L=linesOf('vent'), lt=T-sc.s, d=sc.e-sc.s;
  let rings=''; const r0=L[2].e+0.5; for(const kt of [r0, r0+0.6]){ const dt=T-kt; if(dt<0||dt>1.2) continue; for(let r=0;r<3;r++){ const q=dt-r*0.13; if(q<0) continue; rings+=`<rect x="${540-(300+q*300)}" y="${910-(200+q*200)}" width="${2*(300+q*300)}" height="${2*(200+q*200)}" rx="${80+q*200}" fill="none" stroke="#f3c27a" stroke-width="${5*(1-q/1.2)}" opacity="${clamp(1-q)*.7}"/>`; } }
  $('v4-rings').innerHTML=rings;
  setT('v4c-head',`translate(175,-150) rotate(${-8+Math.sin(T*3)*3})`); setT('v4c-tail',`rotate(${wob(T,1.0)*6} -125 -150)`);
  const z=eio(seg(T,L[2].s,L[3].e));
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.0+0.12*z})`;
 }};

// ---- 9. bleach (morning stairs + sticker ad)
SC.bleach={fade:0.4,build(){
  return stairsLight('b3')+stickerAd(790,600,6,1.05)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   ${Array.from({length:18},(_,i)=>`<ellipse cx="${300+hash(i)*480}" cy="${1100+hash(i+7)*760}" rx="${30+hash(i+3)*60}" ry="${6+hash(i+5)*8}" fill="#fff" opacity="${.15+hash(i+9)*.25}"/>`).join('')}
   <g transform="translate(860,1780)"><rect x="-40" y="-150" width="80" height="150" rx="16" fill="#f4f4f4"/><rect x="-18" y="-178" width="36" height="32" rx="6" fill="#2b6cc4"/><rect x="-30" y="-110" width="60" height="50" rx="6" fill="#2b6cc4" opacity=".85"/></g></svg>
   <div class="abs" id="b3-time" style="top:250px;left:0;right:0;text-align:center"><span class="badge">صبح · ساعت ۷:۱۵</span></div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s, d=sc.e-sc.s; const tm=$('b3-time'); const a=seg(lt,0.1,0.8); tm.style.clipPath=`inset(0 0 0 ${100-a*100}%)`;
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.1*eio(seg(lt,0,d))})`;
 }};

// ---- 10. knock (door from inside, shadows)
SC.knock={fade:0.3,build(){ return roomDoorSVG('kn'); },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const k=knockAmt(T);
  doorUpdate('kn',T,1,1); setT('kn-door',''); el.style.transformOrigin='540px 1200px';
  el.style.transform=`scale(${1.05+0.05*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*60))-.5)*10*k}px,0)`; }};

// ---- 11. peephole (fisheye)
SC.peephole={fade:0.15,build(){
  return `<div style="position:absolute;inset:0;background:#000"></div>
  <div id="ph-eye" style="position:absolute;left:90px;top:420px;width:900px;height:900px;border-radius:50%;overflow:hidden;box-shadow:inset 0 0 120px 60px #000">
    <div style="position:absolute;left:-90px;top:-420px;width:1080px;height:1920px;transform:scale(1.15);transform-origin:540px 870px">${stairsLight('ph')}
     <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2140) scale(1.25)">${man('bz')}</g></svg></div>
    <div style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.85) 72%,#000 80%)"></div>
  </div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s;
  const m=talk(T,'behrouz'); setT('bz-m',`scale(1,${1+m*3.4})`); const b=blink(T,101,2.8); setT('bz-el',`scale(1,${b})`); setT('bz-er',`scale(1,${b})`);
  setT('bz-head',`translate(0,-940) rotate(${wob(T,.3,1)*2})`);
  $('ph-eye').style.transform=`scale(${1+0.04*eio(seg(lt,0,d))})`; }};

// ---- 12. bag with the slipper
SC.bag={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#2c2a26 0%,#0c0b0a 70%)"></div>
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="bg3" transform="translate(540,0)">
   <rect x="-70" y="-40" width="140" height="420" fill="#23304d"/><rect x="-74" y="360" width="148" height="40" fill="#f2f2ee"/>
   <ellipse cx="0" cy="440" rx="80" ry="62" fill="#c99572"/>
   <path d="M-230,470 L230,470 L250,1260 C250,1290 -250,1290 -250,1260Z" fill="#cfe3ee" opacity=".28" stroke="#e8f4fa" stroke-width="4"/>
   <rect x="-230" y="462" width="460" height="16" fill="#c0262d" opacity=".85"/>
   <g transform="translate(0,880) rotate(-8) scale(1.3)">${slipper('bgs')}</g>
   <path d="M-200,520 L-180,1220 M190,540 L170,1200" stroke="#fff" stroke-width="6" opacity=".35"/></g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; setT('bg3',`translate(540,${lerp(-60,40,eo(seg(lt,0,0.6)))}) rotate(${Math.sin(T*1.6)*2} 0 440)`);
  el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// ---- 13. ask (Behrouz on the stairs) + building report
SC.ask={fade:0.3,build(){
  return stairsLight('ak')+stickerAd(800,620,6,1.0)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2360) scale(1.45)">${man('bz2')}</g></svg>
  <div id="ak-doc" style="position:absolute;left:110px;top:620px;width:860px;height:600px;transform:rotate(-8deg);opacity:0">
    <div style="position:absolute;inset:0;background:#c9a46a;border-radius:10px;box-shadow:0 30px 80px rgba(0,0,0,.6)"></div>
    <div style="position:absolute;left:60px;right:60px;top:60px;bottom:120px;background:#f6f1e4;padding:34px 40px;font-family:Vz;color:#222">
      <div style="font-family:Lz;font-size:56px">گزارش بازدید ساختمان</div>
      <div style="height:10px;background:#ccc;margin:22px 0 14px;border-radius:5px;width:90%"></div><div style="height:10px;background:#ccc;margin:14px 0;border-radius:5px;width:75%"></div><div style="height:10px;background:#ccc;margin:14px 0;border-radius:5px;width:82%"></div>
      <div style="font-weight:900;font-size:30px;margin-top:18px">وضعیت سازه‌ی زیرزمین:</div>
      <div id="ak-stamp" style="position:absolute;left:40px;bottom:40px;border:7px solid #c0262d;color:#c0262d;font-family:Lz;font-size:76px;padding:0 26px;transform:rotate(-12deg);border-radius:12px">پرخطر</div></div>
  </div>`;
 },
 update(T,sc,el){ const L=linesOf('ask'), lt=T-sc.s,d=sc.e-sc.s;
  const m=talk(T,'behrouz'); setT('bz2-m',`scale(1,${1+m*3.4})`); const b=blink(T,103,2.6); setT('bz2-el',`scale(1,${b})`); setT('bz2-er',`scale(1,${b})`);
  setT('bz2-head',`translate(0,-940) rotate(${lerp(0,-4,eio(seg(lt,0,d)))})`); setT('bz2-bl','translate(0,-6)'); setT('bz2-br','translate(0,-6)');
  const dc=$('ak-doc'), a=seg(T,L[0].e+0.25,L[0].e+0.7); dc.style.opacity=a; dc.style.transform=`translateY(${(1-eo(a))*300}px) rotate(-8deg)`;
  const st=$('ak-stamp'), s=seg(T,L[0].e+1.0,L[0].e+1.2); st.style.opacity=s; st.style.transform=`rotate(-12deg) scale(${lerp(2.2,1,eo(s))})`;
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// ---- 14. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:118px;line-height:1.2">بهروز منتظره.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','دروغ<br>بگو','#f5a524','c-a')}${doorCard('ب','راستشو<br>بگو','#5fa8ff','c-b')}
  </div>
  <div id="c-foot" class="abs" style="top:1190px;left:0;right:0;text-align:center">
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
  const f=$('c-foot'), a4=seg(T,L[3].s-0.2,L[3].s+0.2); f.style.opacity=a4; f.style.transform=`translateY(${(1-eo(a4))*30}px) scale(${1+ (T>L[3].s&&T<L[3].e? .03*Math.sin(T*8):0)})`;
 }};

// ---- 15. end card + sponsor slot
(function(){ const base=SC.end; SC.end={fade:base.fade,
  build(){ return base.build().replace('درِ زیرزمین · قسمت ۳','درِ زیرزمین · قسمت ۴')+`
   <div id="e-spon" class="abs" style="top:1620px;left:150px;right:150px;height:150px;display:flex;align-items:center;gap:22px;opacity:0">
    <div style="font-size:26px;font-weight:800;opacity:.6;white-space:nowrap">حامی این قسمت</div>
    ${adPanel('position:relative;flex:1;height:120px',0.9)}</div>`; },
  update(T,sc,el){ base.update(T,sc,el); const lt=T-sc.s; const a=seg(lt,1.8,2.3); const s=$('e-spon'); s.style.opacity=a; s.style.transform=`translateY(${(1-eo(a))*40}px)`; }}; })();
