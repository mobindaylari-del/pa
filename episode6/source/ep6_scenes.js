// ===================== EPISODE 6 SCENES =====================
function chainDoor(p,open){ // Mahin's door ajar on the chain (from the hallway)
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs><linearGradient id="${p}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#e8b070"/></linearGradient></defs>
   <rect width="1080" height="1920" fill="#14120f"/><rect y="1180" width="1080" height="380" fill="#1d2a24"/><rect y="1560" width="1080" height="360" fill="#1a1714"/>
   <rect x="330" y="420" width="420" height="1150" fill="#24170f"/>
   <rect id="${p}gap" x="350" y="440" width="${open}" height="1120" fill="url(#${p}g)"/>
   <g id="${p}leaf"><rect x="${350+open}" y="440" width="380" height="1120" fill="#5a3520"/><rect x="${380+open}" y="500" width="320" height="380" rx="8" fill="none" stroke="#4a2a18" stroke-width="10"/><rect x="${380+open}" y="960" width="320" height="520" rx="8" fill="none" stroke="#4a2a18" stroke-width="10"/>
    <rect x="${400+open}" y="560" width="64" height="44" rx="6" fill="#d9ad3c"/><text x="${432+open}" y="596" font-family="Vz" font-weight="900" font-size="34" fill="#4a3208" text-anchor="middle">۵</text></g>
   <path id="${p}chain" d="M${350+open+6},760 Q${350+open/2},800 352,760" stroke="#d2ae5a" stroke-width="9" fill="none" stroke-dasharray="11 6"/>
   <path d="M350,1560 L${350+open},1560 L${350+open*2.4},1920 L300,1920Z" fill="#ffd9a0" opacity=".25" id="${p}beam"/></svg>`;
}

// 1. cold-open teaser
SC.teaser={fade:0.01,build(){
  return chainDoor('t6',150)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><clipPath id="t6c"><rect x="350" y="440" width="150" height="1120"/></clipPath>
   <g clip-path="url(#t6c)"><g transform="translate(430,1700) scale(1.05)">${lady('l12')}</g></g></svg>`;
 },
 update(T,sc,el){ const b=blink(T,131,1.6)*0.7; setT('l12-el',`translate(4,0) scale(1,${b})`); setT('l12-er',`translate(4,0) scale(1,${b})`);
  el.style.transformOrigin='430px 900px'; el.style.transform=`scale(${1.1+0.08*seg(T,0,2.2)})`; el.style.filter='brightness(.85)'; }};

// 2. vote — street, day, Behrouz's car + BILLBOARD ad
SC.vote={fade:0.15,build(){
  return `<div style="position:absolute;inset:0">${buildingSVG()}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="602" y="440" width="456" height="330" fill="#1a1a1a"/><path d="M660,770 L660,860 M1000,770 L1000,860" stroke="#222" stroke-width="16"/>
    <g transform="translate(330,1720)"><path d="M-220,-60 L-170,-150 L130,-150 L200,-60 L240,-50 L240,30 L-240,30 L-240,-50Z" fill="#20242c"/><path d="M-150,-140 L-110,-70 L110,-70 L120,-140Z" fill="#3a4a5c"/><circle cx="-140" cy="30" r="44" fill="#111"/><circle cx="140" cy="30" r="44" fill="#111"/></g></svg>
   <div style="position:absolute;left:614px;top:452px;width:432px;height:306px">${adPanel('inset:0',1.35)}</div>`+voteCard('v6c',56,'گفتن: بگو نشنیدم','#5fa8ff');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE6||56;
  const c=$('v6c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v6c-n').textContent='٪'+fa(n); $('v6c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  el.style.transformOrigin='400px 1500px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 3. phone call in the room (broken window taped)
SC.phone6={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${roomSVG('rp6',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">${Array.from({length:8},(_,i)=>{const a=i/8*6.28;return `<path d="M780,820 L${780+Math.cos(a)*160},${820+Math.sin(a)*160}" stroke="#fff" stroke-width="4" opacity=".8"/>`;}).join('')}
    <rect x="700" y="760" width="160" height="40" fill="#d9c9a0" transform="rotate(30 780 780)"/><rect x="700" y="820" width="160" height="40" fill="#d9c9a0" transform="rotate(-30 780 840)"/>
    <g transform="translate(470,2280) scale(1.3)">${hero('y6p')}${phoneInHand(122,-930,1.2)}</g></svg>`;
 },
 update(T,sc,el){ const L=linesOf('phone6'), lt=T-sc.s, d=sc.e-sc.s; const m=talk(T,'you'); setT('y6p-m',`scale(1,${1+m*3.4})`);
  const b=blink(T,133,2.5); const sus=T>L[3].s-0.2?1:0;
  setT('y6p-el',`scale(1,${b*(sus?.7:1)})`); setT('y6p-er',`scale(1,${b*(sus?.7:1)})`);
  setT('y6p-bl',`translate(0,${sus?4:0}) rotate(${sus?10:0} -50 -50)`); setT('y6p-br',`translate(0,${sus?4:0}) rotate(${sus?-10:0} 50 -50)`);
  setT('y6p-head',`translate(0,-935) rotate(${3+ (talk(T,'bphone')>0?2:0)})`);
  el.style.transformOrigin='470px 900px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))+0.06*eio(seg(T,L[3].s,L[3].e))})`; }};

// 4. the plate of koloocheh + apology note (+ bakery-box AD)
SC.plate={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:#7a1f24"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <rect x="90" y="300" width="900" height="1320" rx="30" fill="#8f2a30"/><path d="M130,340 h820 M130,1580 h820" stroke="#c9a24a" stroke-width="10" stroke-dasharray="26 16"/>
    <ellipse cx="420" cy="1050" rx="290" ry="200" fill="#f3efe6"/><ellipse cx="420" cy="1050" rx="230" ry="150" fill="#e8e2d6"/>
    ${[[330,1000],[460,980],[390,1090],[520,1080]].map(([x,y])=>`<g transform="translate(${x},${y})"><ellipse rx="70" ry="40" fill="#c98a3c"/><ellipse rx="52" ry="28" fill="#dba35a"/><path d="M-30,0 h60 M0,-18 v36 M-22,-14 l44,28 M22,-14 l-44,28" stroke="#b5732c" stroke-width="4"/></g>`).join('')}</svg>
   <div id="pl-note" style="position:absolute;left:560px;top:620px;width:420px;height:380px;background:#fbf8f0;transform:rotate(6deg);box-shadow:0 20px 50px rgba(0,0,0,.4);padding:40px 36px;font-family:Hand;font-weight:700;color:#1f3fa6;font-size:44px;line-height:1.55">بابت شیشه‌ت متأسفم.<br>شب چایی دم می‌کنم.<br><span style="float:left">— م.</span></div>
   <div id="pl-box" style="position:absolute;left:150px;top:1320px;width:470px;height:250px;background:#f3e3c3;border-radius:14px;transform:rotate(-4deg);box-shadow:0 20px 40px rgba(0,0,0,.4);padding:20px">${adPanel('position:relative;width:100%;height:100%',0.9)}</div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const n=$('pl-note'), a=seg(lt,0.4,0.9); n.style.opacity=a; n.style.transform=`rotate(6deg) translateY(${(1-eo(a))*-60}px)`;
  el.style.transformOrigin='560px 900px'; el.style.transform=`scale(${1.08-0.06*eio(seg(lt,0,d))})`; }};

// 5. 23:40
SC.clock6={fade:0.35,build(){ return SC.clock.build().replace('<span>03</span>','<span>23</span>').replace('<span>02</span>','<span>40</span>').replace('>88:88<','>88:88<'); },
 update(T,sc,el){ SC.clock.update(T,sc,el); }};

// 6. going downstairs
SC.down6={fade:0.3,build(){ return SC.stairs.build(); },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; setT('sb-head',`translate(0,-935) rotate(${wob(T,.3,1)*1.5})`);
  const bob=Math.abs(Math.sin(lt*4.2))*12; setT('st-hero',`translate(400,${2560-eio(seg(lt,0,d))*60+bob}) scale(${1.36-0.06*eio(seg(lt,0,d))})`);
  $('st-crack').style.opacity=.8; $('st-pool').style.opacity=.8;
  el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.14*eio(seg(lt,0,d))})`; }};

// 7. Mahin's door on the chain
SC.door6={fade:0.3,build(){
  return `<div id="d6-wrap" style="position:absolute;inset:0">${chainDoor('d6',150)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><clipPath id="d6c"><rect id="d6cr" x="350" y="440" width="150" height="1120"/></clipPath>
    <g clip-path="url(#d6c)"><g transform="translate(430,1700) scale(1.05)">${lady('l13')}</g></g>
    <g transform="translate(860,2250) scale(1.2)" style="filter:brightness(.55)">${heroBack('h6d')}</g></svg>`;
 },
 update(T,sc,el){ const L=linesOf('door6'), lt=T-sc.s, d=sc.e-sc.s;
  const m=talk(T,'landlady'); setT('l13-m',`scale(1,${1+m*3.2})`); const b=blink(T,135,3.0)*0.75; setT('l13-el',`translate(6,0) scale(1,${b})`); setT('l13-er',`translate(6,0) scale(1,${b})`);
  const look=T>L[2].s-0.1&&T<L[3].s?-12:0; setT('l13-head',`translate(0,-826) rotate(${look})`);
  const op=eio(seg(T,L[3].s-0.3,L[3].s+0.6)); const w=lerp(150,360,op);
  $('d6gap').setAttribute('width',w); $('d6cr').setAttribute('width',w); setT('d6leaf',`translate(${w-150},0)`);
  $('d6chain').setAttribute('opacity',1-op); $('d6beam').setAttribute('d',`M350,1560 L${350+w},1560 L${350+w*2.4},1920 L300,1920Z`);
  el.style.transformOrigin='450px 900px'; el.style.transform=`scale(${1+0.08*eio(seg(lt,0,d))})`; }};

// 8. SMS from Behrouz — 23:52
SC.sms={fade:0.3,build(){
  const msg=(t,i)=>`<div class="sm" style="margin:${i?14:40}px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:18px 24px;opacity:0">
     <div style="display:flex;justify-content:space-between;font-size:20px;opacity:.7;font-weight:700"><span>بهروز صدری</span><span>الان</span></div><div style="font-size:31px;font-weight:800;margin-top:6px">${t}</div></div>`;
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#18202e 0%,#06080c 70%)"></div>
  <div class="phone" id="sm-ph" style="left:240px;top:280px;width:600px;height:1100px;background:linear-gradient(180deg,#141a26,#0a0d14)"><div class="notch"></div>
   <div style="text-align:center;margin-top:110px"><div class="mono" style="font-family:Mono;font-weight:700;font-size:116px">23:52</div><div style="font-size:28px;opacity:.7;font-weight:700">پنج‌شنبه، ۲۳ آبان</div></div>
   ${msg('از اون در رد نشو.',0)}${msg('بابام مریض نیست.',1)}${msg('مامانم سال‌هاست با دارو خوابش می‌کنه.',2)}</div>`;
 },
 update(T,sc,el){ const lt=T-sc.s; const ms=el.querySelectorAll('.sm');
  ms.forEach((m,i)=>{ const a=seg(lt,0.6+i*1.5,0.9+i*1.5); m.style.opacity=a; m.style.transform=`translateY(${(1-backOut(a))*-60}px)`; });
  let v=0; for(let i=0;i<3;i++){ const q=lt-(0.6+i*1.5); if(q>0&&q<0.4) v=1; }
  $('sm-ph').style.transform=`translate(${v?(hash(Math.floor(T*60))-.5)*14:0}px,0)`;
  el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 9. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:104px;line-height:1.2">حرفِ کی رو باور می‌کنی؟</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','برو<br>تو','#f5a524','c-a')}${doorCard('ب','برگرد','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← اگه بهروز راست بگه، راه برگشتی نیست</div><div style="width:400px;text-align:center;color:#5fa8ff">← این در دیگه باز نمی‌شه</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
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
  const f=$('c-foot'), a4=seg(T,L[4].s-0.2,L[4].s+0.2); f.style.opacity=a4; f.style.transform=`translateY(${(1-eo(a4))*30}px)`;
 }};

// 10. end → part 7
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۶','درِ زیرزمین · قسمت ۷'); }, update:base.update}; })();
