// ===================== EPISODE 7 SCENES =====================
// camera helper: keep point (x,y) centred at zoom s, clamped so the frame never shows edges
function cam(el,x,y,s){ let tx=540-x*s, ty=960-y*s; tx=Math.min(0,Math.max(1080-1080*s,tx)); ty=Math.min(0,Math.max(1920-1920*s,ty));
  el.style.transformOrigin='0 0'; el.style.transform=`translate(${tx}px,${ty}px) scale(${s})`; }
// camera target that follows whoever is speaking (smoothly)
function camTrack(T,name,tg,def){ const L=linesOf(name); let prev=def, cur=def, t0=-1e9;
  for(const l of L){ if(T>=l.s-0.35){ prev=cur; cur=tg[l.who]||def; t0=l.s-0.35; } }
  const k=eio(seg(T,t0,t0+0.6)); return [lerp(prev[0],cur[0],k),lerp(prev[1],cur[1],k),lerp(prev[2],cur[2],k)]; }
function faceAnim(id,T,who,seed,mul=3.2,eyeT=''){ const m=talk(T,who); setT(id+'-m',`scale(1,${1+m*mul})`); const b=blink(T,seed,3.1); setT(id+'-el',`${eyeT} scale(1,${b})`); setT(id+'-er',`${eyeT} scale(1,${b})`); }

// Mahin's living room — warm lamp, damask wallpaper, red carpet
function livingBG(p){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs>
   <radialGradient id="${p}lamp" cx=".86" cy=".33" r=".8"><stop offset="0" stop-color="#ffcf87" stop-opacity=".5"/><stop offset=".45" stop-color="#ffb35c" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
   <pattern id="${p}wp" width="90" height="120" patternUnits="userSpaceOnUse"><rect width="90" height="120" fill="#55432a"/><path d="M45,16 q18,24 0,48 q-18,-24 0,-48Z M0,76 q18,24 0,48 M90,76 q-18,24 0,48" fill="#63502f"/><circle cx="45" cy="96" r="4" fill="#6c5734"/></pattern>
   <pattern id="${p}cp" width="140" height="80" patternUnits="userSpaceOnUse"><rect width="140" height="80" fill="#541719"/><path d="M70,8 L106,40 L70,72 L34,40Z" fill="#661d20" stroke="#83402a" stroke-width="3"/><circle cx="70" cy="40" r="6" fill="#a0602e"/></pattern></defs>
  <rect width="1080" height="1330" fill="url(#${p}wp)"/>
  <rect y="1150" width="1080" height="180" fill="#3f2e1c"/><rect y="1146" width="1080" height="10" fill="#6b5130"/>
  <rect y="1330" width="1080" height="590" fill="#2a1912"/><path d="M-60,1400 L1140,1400 L1200,1920 L-120,1920Z" fill="url(#${p}cp)"/>
  <rect x="40" y="270" width="300" height="560" fill="#2c2016"/><rect x="58" y="288" width="264" height="524" fill="#0b1324"/>
  ${Array.from({length:14},(_,i)=>`<circle cx="${70+hash(i+40)*240}" cy="${300+hash(i+70)*480}" r="${1.5+hash(i+9)*2}" fill="#fff" opacity="${.3+hash(i+3)*.5}"/>`).join('')}
  <path d="M190,288 v524 M58,550 h264" stroke="#2c2016" stroke-width="14"/>
  <path d="M40,262 C80,420 70,640 110,860 L40,860Z" fill="#efe6d2" opacity=".92"/><path d="M340,262 C300,420 310,640 270,860 L340,860Z" fill="#efe6d2" opacity=".92"/>
  ${Array.from({length:10},(_,i)=>`<circle cx="${60+i*6}" cy="${330+i*52}" r="10" fill="none" stroke="#d6c9ae" stroke-width="3"/><circle cx="${320-i*6}" cy="${330+i*52}" r="10" fill="none" stroke="#d6c9ae" stroke-width="3"/>`).join('')}
  <rect x="20" y="248" width="340" height="22" rx="6" fill="#4a3420"/>
  <g transform="translate(520,330)"><rect width="150" height="190" rx="6" fill="#3a2414"/><rect x="14" y="14" width="122" height="162" fill="#b9a382"/><circle cx="75" cy="72" r="26" fill="#6f5a44"/><path d="M30,176 C40,120 110,120 120,176Z" fill="#6f5a44"/></g>
  <g transform="translate(700,380)"><rect width="120" height="150" rx="6" fill="#3a2414"/><rect x="12" y="12" width="96" height="126" fill="#a99474"/><circle cx="44" cy="60" r="16" fill="#6f5a44"/><circle cx="76" cy="64" r="15" fill="#7a654c"/><path d="M20,138 C26,96 98,96 102,138Z" fill="#6f5a44"/></g>
  <g transform="translate(965,0)"><path d="M-78,520 L78,520 L112,680 L-112,680Z" fill="#edcf8f"/><path d="M-78,520 L78,520 L112,680 L-112,680Z" fill="#fff3c8" opacity=".35"/><rect x="-7" y="680" width="14" height="660" fill="#2a2016"/><ellipse cx="0" cy="1345" rx="64" ry="15" fill="#2a2016"/></g>
  <rect width="1080" height="1920" fill="url(#${p}lamp)"/>
  </svg>`;
}
function chairBack(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-240,-600 C-250,-690 -160,-730 0,-730 C160,-730 250,-690 240,-600 L250,0 L-250,0Z" fill="#6e2622"/>
  <path d="M-195,-600 C-195,-665 -120,-690 0,-690 C120,-690 195,-665 195,-600 L195,-190 L-195,-190Z" fill="#82302a"/>
  <path d="M-150,-640 C-80,-600 80,-600 150,-640" stroke="#6a2420" stroke-width="8" fill="none"/>
  <rect x="-240" y="-210" width="480" height="130" rx="34" fill="#8c362e"/></g>`; }
function chairArms(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-240" y="-110" width="480" height="110" rx="10" fill="#6a2420"/>
  <rect x="-310" y="-350" width="120" height="350" rx="44" fill="#6a2420"/><rect x="190" y="-350" width="120" height="350" rx="44" fill="#64221e"/>
  <ellipse cx="-250" cy="-350" rx="66" ry="32" fill="#7e2e28"/><ellipse cx="250" cy="-350" rx="66" ry="32" fill="#792c26"/>
  <path d="M-290,0 l-10,40 M290,0 l10,40 M-120,0 l-6,30 M120,0 l6,30" stroke="#24160d" stroke-width="16" stroke-linecap="round"/></g>`; }
function teaGlass(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="6" rx="50" ry="13" fill="#e9e3d4"/><ellipse cx="0" cy="6" rx="34" ry="8" fill="#d7cfbe"/>
  <path d="M-24,-78 C-34,-44 -16,-22 -22,0 L22,0 C16,-22 34,-44 24,-78Z" fill="#a8321b" opacity=".9"/><path d="M-24,-78 C-34,-44 -16,-22 -22,0 L22,0 C16,-22 34,-44 24,-78Z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>
  <path d="M-12,-66 C-18,-44 -8,-26 -12,-10" stroke="#fff" stroke-opacity=".45" stroke-width="5" fill="none"/></g>`; }
function pharmBag(x,y,s){ return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-80,0 L-68,-200 L68,-200 L80,0Z" fill="#f4f3ee"/><path d="M-68,-200 L-48,-228 L48,-228 L68,-200Z" fill="#e1dfd6"/>
  <rect x="-20" y="-150" width="40" height="13" fill="#1f9d55"/><rect x="-6.5" y="-163" width="13" height="40" fill="#1f9d55"/><rect x="-50" y="-100" width="100" height="10" rx="4" fill="#cfcabd"/><rect x="-40" y="-80" width="80" height="8" rx="4" fill="#cfcabd"/></g>`; }
function teaTable(p){ return `<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs>
   <pattern id="${p}tc" width="110" height="70" patternUnits="userSpaceOnUse"><rect width="110" height="70" fill="#8a1d22"/><path d="M55,6 L84,35 L55,64 L26,35Z" fill="none" stroke="#c9a24a" stroke-width="4"/></pattern></defs>
  <path d="M-20,1490 L1100,1490 L1100,1920 L-20,1920Z" fill="url(#${p}tc)"/><path d="M-20,1490 h1120" stroke="#e0b95a" stroke-width="7"/><rect x="-20" y="1497" width="1120" height="40" fill="#000" opacity=".18"/>
  ${teaGlass(230,1500,1)}${teaGlass(330,1520,1)}${teaGlass(745,1505,1)}
  <ellipse cx="530" cy="1525" rx="170" ry="46" fill="#f3efe6"/><ellipse cx="530" cy="1522" rx="132" ry="32" fill="#e5dfd2"/>
  ${[[470,1505],[560,1500],[510,1530],[600,1528]].map(([x,y])=>`<g transform="translate(${x},${y})"><ellipse rx="52" ry="22" fill="#c98a3c"/><ellipse rx="38" ry="14" fill="#dba35a"/><path d="M-22,0 h44 M0,-10 v20" stroke="#b5732c" stroke-width="3"/></g>`).join('')}
  ${pharmBag(905,1530,1)}</svg>`; }
function quoteCard(id,text,top=300){ return `<div id="${id}" class="abs" style="top:${top}px;left:0;right:0;text-align:center"><span style="display:inline-block;background:rgba(10,10,12,.82);border:3px solid #f5a524;border-radius:14px;padding:18px 34px;font-weight:800;font-size:48px;color:#ffe6b0;letter-spacing:.5px">${text}</span></div>`; }

// 1. vote — chain comes off, the door opens
SC.vote={fade:0.01,build(){
  return `<div id="v7-door" style="position:absolute;inset:0">${chainDoor('v7',150)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><clipPath id="v7c"><rect id="v7cr" x="350" y="440" width="150" height="1120"/></clipPath>
    <g clip-path="url(#v7c)"><g transform="translate(470,1700) scale(1.05)">${lady('l15')}</g></g>
    <g transform="translate(860,2250) scale(1.2)" style="filter:brightness(.55)">${heroBack('h7v')}</g></svg>`+voteCard('v7c',72,'گفتن: برو تو','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE7||72;
  const c=$('v7c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v7c-n').textContent='٪'+fa(n); $('v7c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const op=eio(seg(lt,1.2,2.6)); const w=lerp(150,380,op);
  $('v7gap').setAttribute('width',w); $('v7cr').setAttribute('width',w); setT('v7leaf',`translate(${w-150},0)`);
  $('v7chain').setAttribute('opacity',1-seg(lt,0.9,1.3)); $('v7beam').setAttribute('d',`M350,1560 L${350+w},1560 L${350+w*2.4},1920 L300,1920Z`);
  const b=blink(T,151,2.8); setT('l15-el',`translate(0,0) scale(1,${b})`); setT('l15-er',`translate(0,0) scale(1,${b})`);
  el.style.transformOrigin='450px 1000px'; el.style.transform=`scale(${1+0.07*eio(seg(lt,0,d))})`; }};

// 2. living room — Mansour in the armchair, tea + koloocheh, pharmacy bag
SC.living={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${livingBG('lv')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    ${chairBack(430,1430,1)}<g transform="translate(430,1520) scale(.84)">${oldMan('mz7')}</g>${chairArms(430,1430,1)}
    <g id="lv-mh" transform="translate(830,1700) scale(.96)">${lady('l16')}</g></svg>
   ${teaTable('lt')}
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="lv-h" transform="translate(120,2380) scale(1.32)">${heroBack('h7l')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 55% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55))"></div>
   <div style="position:absolute;left:0;right:0;top:1300px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45) 35%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('living'), lt=T-sc.s;
  faceAnim('mz7',T,'mansour',161,3.0); faceAnim('l16',T,'landlady',162,3.2);
  const conf=T>L[1].s&&T<L[1].e+0.4?1:0; setT('mz7-head',`translate(0,-860) rotate(${conf?-6:wob(T,.2,3)*2})`);
  setT('l16-head',`translate(0,-826) rotate(${T>L[2].s&&T<L[3].s?-8:(T>L[4].s?4:0)})`);
  setT('h7l-head',`translate(0,-935) rotate(${T>L[3].s-0.2&&T<L[3].e+0.3?-6:0})`);
  const [x,y,s]=camTrack(T,'living',{mansour:[440,900,1.32],landlady:[800,880,1.28],you:[420,1150,1.06]},[540,1050,1.04]);
  cam(el,x,y,s+0.02*seg(lt,0,sc.e-sc.s)); }};

// 3. the pharmacy bag (AD slot #1 = pharmacy brand) + Behrouz's line from last night
SC.bag7={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:#6a1a1f"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs><pattern id="b7cp" width="220" height="140" patternUnits="userSpaceOnUse"><rect width="220" height="140" fill="#8a1d22"/><path d="M110,12 L168,70 L110,128 L52,70Z" fill="none" stroke="#c9a24a" stroke-width="7"/></pattern></defs>
    <rect width="1080" height="1920" fill="url(#b7cp)"/>
    <g transform="translate(230,1480) rotate(-14)"><rect x="-170" y="-90" width="340" height="180" rx="18" fill="#d3d9de"/>${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${-120+(i%4)*80}" cy="${i<4?-36:36}" r="26" fill="${i===2||i===5?'#bfc5ca':'#f4f6f8'}" stroke="#aab2b8" stroke-width="3"/>`).join('')}</g>
    <g transform="translate(250,1120)"><rect x="-66" y="-190" width="132" height="230" rx="18" fill="#c4701f" opacity=".92"/><rect x="-72" y="-236" width="144" height="56" rx="12" fill="#efefef"/><rect x="-54" y="-130" width="108" height="100" fill="#f6f2e8"/><path d="M-36,-100 h72 M-36,-76 h50" stroke="#999" stroke-width="6"/></g>
    <g transform="translate(680,1640)"><path d="M-300,0 L-262,-900 L262,-900 L300,0Z" fill="#f5f4ef"/><path d="M-262,-900 L-205,-980 L205,-980 L262,-900Z" fill="#e2e0d7"/><path d="M-300,0 L-262,-900" stroke="#dcd9cf" stroke-width="10"/>
     <rect x="-55" y="-860" width="110" height="34" fill="#1f9d55"/><rect x="-17" y="-898" width="34" height="110" fill="#1f9d55"/>
     <text x="0" y="-735" font-family="Vz" font-weight="900" font-size="46" fill="#1f9d55" text-anchor="middle">داروخانه</text></g></svg>
   <div id="b7-ad" style="position:absolute;left:470px;top:1000px;width:420px;height:330px;transform:rotate(-2deg)">${adPanel('inset:0',1.25)}</div>
   ${quoteCard('b7-q','«...با دارو خوابش می‌کنه.»',360)}
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 55% 50%,rgba(0,0,0,0) 50%,rgba(0,0,0,.6))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const q=$('b7-q'), a=seg(lt,0.5,1.6); q.style.clipPath=`inset(0 0 0 ${100-a*100}%)`;
  el.style.transformOrigin='640px 1100px'; el.style.transform=`scale(${1.12-0.08*eio(seg(lt,0,d))}) rotate(${-1+eio(seg(lt,0,d))}deg)`; }};

// 4. Mansour knocking on the wall -> you recognise the sound -> Mahin pulls him away
SC.tap={fade:0.3,build(){
  return `<div id="tp-A" style="position:absolute;inset:0"><svg class="bg" viewBox="0 0 1080 1920"><defs><pattern id="tpwp" width="180" height="240" patternUnits="userSpaceOnUse"><rect width="180" height="240" fill="#55432a"/><path d="M90,32 q36,48 0,96 q-36,-48 0,-96Z M0,152 q36,48 0,96 M180,152 q-36,48 0,96" fill="#63502f"/></pattern>
     <radialGradient id="tplg" cx=".75" cy=".3" r=".8"><stop offset="0" stop-color="#ffcf87" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>
     <rect width="1080" height="1920" fill="url(#tpwp)"/><rect y="1500" width="1080" height="70" fill="#3f2e1c"/><rect y="1570" width="1080" height="350" fill="#2a1912"/>
     <path d="M560,380 L540,700 L575,1010 L555,1330" stroke="#3a2c1a" stroke-width="5" fill="none" opacity=".8"/>
     <g id="tp-rip"></g>
     <g id="tp-fist" transform="translate(610,860)"><path d="M-760,520 L-90,40 L-20,130 L-700,640Z" fill="#c8b08a"/><path d="M-120,60 L-60,150" stroke="#b39a74" stroke-width="26"/>
      <ellipse cx="0" cy="50" rx="78" ry="64" fill="#e2b896"/><path d="M-34,8 q22,-12 44,0 M-38,40 q22,-12 44,0 M-34,72 q22,-12 44,0" stroke="#c99c7b" stroke-width="7" fill="none"/><path d="M40,20 q22,30 0,60" stroke="#c99c7b" stroke-width="7" fill="none"/></g>
     <rect width="1080" height="1920" fill="url(#tplg)"/></svg></div>
   <div id="tp-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.8)">${livingBG('tpb')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2330) scale(1.45)">${hero('y7')}</g></svg></div>
   <div id="tp-C" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0">${livingBG('tpc')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(360,1800) scale(1.02)">${oldMan('mz8')}</g>
     <g transform="translate(750,1810) scale(1.02)">${lady('l17')}</g>
     <path id="tp-arm" d="M640,1170 C590,1180 560,1200 520,1230" stroke="#8d2438" stroke-width="54" stroke-linecap="round" fill="none"/><circle id="tp-hand" cx="512" cy="1236" r="30" fill="#efc3a6"/></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('tap'), lt=T-sc.s; const taps=CUES.taps||[];
  const ph=T<L[0].s-0.25?0:(T<L[1].s-0.3?1:2);
  $('tp-A').style.opacity=ph===0?1:0; $('tp-B').style.opacity=ph===1?1:0; $('tp-C').style.opacity=ph===2?1:0;
  if(ph===0){ let k=0, rip=''; for(const tp of taps){ const dd=T-tp; if(dd>=0&&dd<0.18) k=Math.max(k,1-dd/0.18); if(dd>=0&&dd<0.9){ const r=30+dd*260; rip+=`<circle cx="610" cy="900" r="${r}" fill="none" stroke="#f5a524" stroke-width="${6*(1-dd/0.9)}" opacity="${1-dd/0.9}"/>`; } }
    $('tp-rip').innerHTML=rip; const pre=(()=>{ for(const tp of taps){ const dd=tp-T; if(dd>0&&dd<0.16) return 1-dd/0.16; } return 0; })();
    setT('tp-fist',`translate(${610-pre*40+k*6},${860+pre*30-k*4}) scale(${1+pre*0.12-k*0.05})`);
    el.style.transformOrigin='610px 900px'; el.style.transform=`scale(${1.02+0.05*seg(lt,0,L[0].s-sc.s)})`; }
  else if(ph===1){ faceAnim('y7',T,'you',171,3.0); setT('y7-bl','translate(0,-6)'); setT('y7-br','translate(0,-6)');
    let k=0; for(const tp of taps){ const dd=T-tp; if(dd>=0&&dd<0.12) k=1-dd/0.12; }
    setT('y7-head',`translate(${k*3},-935) rotate(${-4+wob(T,.4,2)*2})`); el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.06*seg(T,L[0].s-0.25,L[1].s)})`; }
  else { faceAnim('l17',T,'landlady',172,3.4); faceAnim('mz8',T,'mansour',173,3.0);
    const angry=T<L[2].s?1:0; setT('l17-head',`translate(0,-826) rotate(${angry?-7:3})`); setT('mz8-head',`translate(0,-860) rotate(${T>L[2].s-0.2&&T<L[3].s?8:2})`);
    const pull=eio(seg(T,L[1].s-0.3,L[1].s+0.2)); setT('tp-arm',`translate(${-pull*0},0)`);
    const [x,y,s]=camTrack(T,'tap',{landlady:[720,900,1.22],mansour:[380,920,1.25]},[540,1000,1.08]); cam(el,x,y,s); }
 }};

// 5. 23:58 — text from Behrouz
SC.sms7={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#18202e 0%,#06080c 70%)"></div>
  <div class="phone" id="s7-ph" style="left:240px;top:280px;width:600px;height:1100px;background:linear-gradient(180deg,#141a26,#0a0d14)"><div class="notch"></div>
   <div style="text-align:center;margin-top:110px"><div class="mono" style="font-family:Mono;font-weight:700;font-size:116px">23:58</div><div style="font-size:28px;opacity:.7;font-weight:700">پنج‌شنبه، ۲۳ آبان</div></div>
   <div id="s7-m" style="margin:40px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:18px 24px;opacity:0">
    <div style="display:flex;justify-content:space-between;font-size:20px;opacity:.7;font-weight:700"><span>بهروز صدری</span><span>الان</span></div><div style="font-size:40px;font-weight:900;margin-top:6px">رفتی تو.</div></div></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s; const m=$('s7-m'), a=seg(lt,0.6,0.9); m.style.opacity=a; m.style.transform=`translateY(${(1-backOut(a))*-60}px)`;
  const v=(lt>0.6&&lt<1.0)||(lt>1.5&&lt<1.8); $('s7-ph').style.transform=`translate(${v?(hash(Math.floor(T*60))-.5)*14:0}px,0)`;
  el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 6. street — Behrouz's car, headlights on (AD slot #2 = billboard)
SC.street7={fade:0.3,build(){
  return SC.night.build().replace('<span class="badge">همون شب</span>','<span class="badge">۲۳:۵۹</span>')+`
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs><linearGradient id="s7hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3c0" stop-opacity=".55"/><stop offset="1" stop-color="#fff3c0" stop-opacity="0"/></linearGradient></defs>
    <path id="s7-beam" d="M540,1680 L1080,1560 L1080,1840Z" fill="url(#s7hb)"/>
    <g transform="translate(300,1720)"><path d="M-220,-60 L-170,-150 L130,-150 L200,-60 L240,-50 L240,30 L-240,30 L-240,-50Z" fill="#14171d"/><path d="M-150,-140 L-110,-70 L110,-70 L120,-140Z" fill="#20303f"/>
     <circle cx="-140" cy="30" r="44" fill="#000"/><circle cx="140" cy="30" r="44" fill="#000"/><rect x="222" y="-46" width="22" height="18" fill="#fff6c8"/><circle cx="233" cy="-37" r="34" fill="#fff6c8" opacity=".35"/>
     <path id="s7-cdoor" d="M-20,-140 L110,-140 L110,0 L-20,0Z" fill="#1b1f27"/></g>
    <g id="s7-bz" transform="translate(380,1660) scale(.36)" style="filter:brightness(.3)">${man('bz7s')}</g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; $('n3-lady').setAttribute('opacity',0);
  const tm=$('n3-time'); tm.style.clipPath=`inset(0 0 0 ${100-seg(lt,0.1,0.7)*100}%)`; $('n3-bb').style.opacity=.92+.08*Math.sin(T*13)*Math.sin(T*3);
  const dOpen=seg(lt,0.4,0.8)*(1-seg(lt,1.2,1.5)); setT('s7-cdoor',`translate(${dOpen*-30},0) scale(${1-dOpen*.3},1)`);
  const w=eio(seg(lt,0.9,d)); const bob=Math.abs(Math.sin(lt*7))*7; const x=lerp(400,600,w);
  setT('s7-bz',`translate(${x},${1640-w*90-bob}) scale(${.36-w*.08})`); $('s7-bz').style.opacity=seg(lt,0.6,0.9)*(1-seg(lt,d-0.5,d-0.1));
  el.style.transformOrigin='500px 1500px'; el.style.transform=`scale(${1.04+0.1*eio(seg(lt,0,d))})`; }};

// 7. Mahin's front door from inside — Behrouz banging
SC.bang={fade:0.15,build(){
  return roomDoorSVG('bg7')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="bg7-mh" transform="translate(905,1900) scale(1.05)">${lady('l18')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 45% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; doorUpdate('bg7',T,1,1,0);
  const k=knockAmt(T); const b=blink(T,181,2.4); setT('l18-el',`scale(1,${b*1.15})`); setT('l18-er',`scale(1,${b*1.15})`); setT('l18-head',`translate(0,-826) rotate(${-10+k*3})`);
  el.style.transformOrigin='540px 1000px'; el.style.transform=`translate(${(hash(Math.floor(T*40))-.5)*18*k}px,${(hash(Math.floor(T*40)+7)-.5)*10*k}px) scale(${1.02+0.05*eio(seg(lt,0,d))})`; }};

// 8. Mansour in the armchair — "is Behrouz back from school?"  -> Mahin's face
SC.chair={fade:0.25,build(){
  return `<div id="ch-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0">${livingBG('chb')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">${chairBack(470,1500,1.18)}<g transform="translate(470,1610) scale(1.0)">${oldMan('mz9')}</g>${chairArms(470,1500,1.18)}</svg>
    ${teaTable('ct').replace('<svg class="bg"','<svg class="bg" style="position:absolute;inset:0;transform:translateY(160px)"')}<div style="position:absolute;left:0;right:0;top:1350px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.5) 40%)"></div></div>
   <div id="ch-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.7)">${livingBG('chc')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2650) scale(2.2)">${lady('l19')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('chair'), lt=T-sc.s; const flip=T>L[1].e+0.25;
  $('ch-A').style.opacity=flip?0:1; $('ch-B').style.opacity=flip?1:0;
  if(!flip){ faceAnim('mz9',T,'mansour',191,3.0); setT('mz9-head',`translate(0,-860) rotate(${wob(T,.25,4)*3+3})`);
    el.style.transformOrigin='470px 820px'; el.style.transform=`scale(${1.05+0.12*eio(seg(lt,0,L[1].e-sc.s))})`; }
  else { const b=blink(T,192,3.3); setT('l19-el',`scale(1,${b*1.2})`); setT('l19-er',`scale(1,${b*1.2})`); setT('l19-m','scale(1,2.2)');
    el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.06*seg(T,L[1].e+0.25,sc.e)})`; }
 }};

// 9. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:110px;line-height:1.2">بهروز پشتِ دره.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','منصور رو<br>قایم کن','#f5a524','c-a')}${doorCard('ب','در رو<br>باز کن','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← به زور میاد تو</div><div style="width:400px;text-align:center;color:#5fa8ff">← مهین خانم رو لو دادی</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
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

// 10. end → part 8
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۷','درِ زیرزمین · قسمت ۸'); }, update:base.update}; })();
