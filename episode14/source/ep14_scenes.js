// ===================== EPISODE 14 (FINALE) SCENES =====================
function shakeAmt(T,a,b,peak){ return peak*seg(T,a,a+(b-a)*0.4)*(1-seg(T,b-0.15,b)); }
function tears(id,x,y){ return `<g id="${id}"><path d="M${x},${y} q-6,18 0,26 q6,-8 0,-26Z" fill="#9fd3ff" opacity=".9"/><path d="M${x+84},${y} q-6,18 0,26 q6,-8 0,-26Z" fill="#9fd3ff" opacity=".9"/></g>`; }
function rubbleSVG(){ let o=''; for(let i=0;i<70;i++){ const x=hash(i)*1180-50, y=1180+hash(i+11)*700, w=40+hash(i+3)*160, h=20+hash(i+7)*70, r=(hash(i+5)-.5)*70;
    const c=['#7a6f66','#8d847b','#5c544d','#a59a8f','#6e5b4a','#b4523a'][i%6]; o+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" transform="rotate(${r} ${x+w/2} ${y+h/2})"/>`; }
  for(let i=0;i<10;i++){ const x=80+i*100; o+=`<path d="M${x},${1300+hash(i)*200} l${(hash(i+2)-.5)*120},${-180-hash(i+4)*160}" stroke="#7a3b22" stroke-width="10"/>`; }
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#3a3632"/><path d="M0,1250 Q300,1080 540,1150 Q800,1060 1080,1220 L1080,1920 L0,1920Z" fill="#5a524b"/>${o}</svg>`; }

// 1. vote — the building at night, calm (AD slot #1 = billboard)
SC.vote={fade:0.01,build(){
  return SC.night.build().replace('<span class="badge">همون شب</span>','<span class="badge">قسمتِ آخر</span>')+voteCard('v14c',56,'گفتن: دفتر رو قایم کن','#5fa8ff');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE14||56; $('n3-lady').setAttribute('opacity',0); $('n3-time').style.opacity=0;
  const c=$('v14c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v14c-n').textContent='٪'+fa(n); $('v14c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  $('n3-bb').style.opacity=.92+.08*Math.sin(T*13)*Math.sin(T*3);
  el.style.transformOrigin='540px 1100px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 2. 11:00 — the drill bites the column; "RISKY"; Kamran: "so it was found."
SC.drill={fade:0.25,build(){
  return `<div id="dr-A" style="position:absolute;inset:0;background:#8f8d88">
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect width="1080" height="1920" fill="#7d7b76"/>${Array.from({length:30},(_,i)=>`<circle cx="${hash(i)*1080}" cy="${hash(i+9)*1920}" r="${3+hash(i+4)*6}" fill="#6a6863"/>`).join('')}
     <circle cx="540" cy="900" r="70" fill="#1f1e1c"/><g id="dr-dust"></g>
     <g id="dr-drill" transform="translate(0,0)"><rect x="560" y="884" width="260" height="32" fill="#c9c9c9"/><path d="M560,884 l260,0 M580,900 l220,0" stroke="#999" stroke-width="4"/>
      <rect x="800" y="800" width="300" height="200" rx="30" fill="#f5b800"/><rect x="900" y="1000" width="110" height="260" rx="20" fill="#222"/><rect x="820" y="830" width="80" height="140" rx="10" fill="#333"/></g></svg></div>
   <div id="dr-B" style="position:absolute;inset:0;opacity:0;background:#25221f">
    <div id="dr-rep" style="position:absolute;left:170px;top:520px;width:740px;height:900px;background:#f6f3ea;transform:rotate(-3deg);box-shadow:0 30px 80px rgba(0,0,0,.6);padding:50px">
     <div style="font-weight:900;font-size:50px;color:#222;text-align:center">بررسیِ ایمنیِ ساختمان</div><div style="height:4px;background:#ccc;margin:20px 0 30px"></div>
     ${[90,70,84,60,88,76,66].map(w=>`<div style="height:16px;width:${w}%;background:#bbb;border-radius:8px;margin:20px 0"></div>`).join('')}
     <div id="dr-stamp" style="position:absolute;left:90px;bottom:90px;width:300px;height:140px;border:10px solid #c0392b;border-radius:16px;transform:rotate(-12deg) scale(1.6);opacity:0;display:flex;align-items:center;justify-content:center;color:#c0392b;font-family:Lz;font-size:84px">پرخطر</div></div></div>
   <div id="dr-C" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.8)">${hallNum('dr','۵')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2700) scale(2.2)">${kamran('km7')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.6))"></div></div>
   ${badgeAt('۱۱:۰۰','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const L=linesOf('drill'), lt=T-sc.s; const ph=lt<2.0?0:(T<L[0].s-0.3?1:2);
  $('dr-A').style.opacity=ph===0?1:0; $('dr-B').style.opacity=ph===1?1:0; $('dr-C').style.opacity=ph===2?1:0;
  if(ph===0){ const j=(hash(Math.floor(T*40))-.5)*10; setT('dr-drill',`translate(${-seg(lt,0.2,1.8)*80},${j})`);
    let d=''; for(let i=0;i<24;i++){ const a=hash(i)*6.28, r=(lt*300*(0.5+hash(i+3)))%220; d+=`<circle cx="${540+Math.cos(a)*r}" cy="${900+Math.sin(a)*r}" r="${3+hash(i+8)*5}" fill="#bdb9b2" opacity="${1-r/220}"/>`; } $('dr-dust').innerHTML=d;
    el.style.transformOrigin='540px 900px'; el.style.transform=`translate(${(hash(Math.floor(T*40)+5)-.5)*8}px,0) scale(${1.05+0.06*seg(lt,0,2)})`; }
  else if(ph===1){ const s=eo(seg(lt,2.5,2.8)); const st=$('dr-stamp'); st.style.opacity=s; st.style.transform=`rotate(-12deg) scale(${lerp(1.6,1,s)})`; el.style.transform=`scale(${1+0.04*seg(lt,2,3.4)})`; }
  else { faceAnim('km7',T,'kamran',601,2.8); setT('km7-head','translate(0,-940) rotate(-6)'); el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.05*seg(T,L[0].s-0.3,sc.e)})`; }
 }};

// 3. the living room — mother and son (AD slot #2 = wall calendar)
SC.talk={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${livingBG('tk')}</div>
   <div style="position:absolute;left:740px;top:560px;width:250px;height:330px;background:#f4efe4;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.45);padding:10px">
    <div style="height:150px">${adPanel('position:relative;width:100%;height:100%',0.55)}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px">${Array.from({length:28},(_,i)=>`<div style="height:22px;border-radius:3px;background:${i===24?'#c0392b':'#ddd5c4'}"></div>`).join('')}</div></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">${chairBack(540,1430,.9)}<g transform="translate(540,1500) scale(.75)">${oldMan('mz26')}</g>${chairArms(540,1430,.9)}
    <g transform="translate(250,1800) scale(.98)">${lady('l35')}</g><g transform="translate(840,1820) scale(.98)">${man('bz13')}</g>
    <g id="tk-tears" opacity="0" transform="translate(840,1820) scale(.98)">${tears('tkt',-42,-930)}</g></svg>
   ${teaTable('tkt2')}
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 55% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55))"></div>
   <div style="position:absolute;left:0;right:0;top:1300px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45) 35%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('talk'); faceAnim('l35',T,'landlady',602,3.2); faceAnim('bz13',T,'behrouz',603,2.8);
  const cry=T>L[2].s-0.2; $('tk-tears').setAttribute('opacity',cry?1:0); setT('tkt',`translate(0,${((T*40)%30)})`);
  setT('bz13-bl',`translate(0,${cry?-2:6}) rotate(${cry?-10:10} -50 -40)`); setT('bz13-br',`translate(0,${cry?-2:6}) rotate(${cry?10:-10} 50 -40)`);
  setT('bz13-head',`translate(0,-940) rotate(${cry?6:-4})`); setT('l35-head','translate(0,-826) rotate(5)');
  const b=blink(T,604,3); setT('mz26-el',`scale(1,${b})`); setT('mz26-er',`scale(1,${b})`);
  const [x,y,s]=camTrack(T,'talk',{landlady:[300,880,1.3],behrouz:[810,880,1.3]},[540,1000,1.05]); cam(el,x,y,s); }};

// 4. "you've grown up, my son" -> the hands
SC.hands={fade:0.25,build(){
  return `<div id="hd2-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0">${livingBG('hd2')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">${chairBack(540,1600,1.25)}<g transform="translate(540,1720) scale(1.05)">${oldMan('mz27')}</g>${chairArms(540,1600,1.25)}</svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div></div>
   <div id="hd2-B" style="position:absolute;inset:0;opacity:0;background:#3a1f1c">
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs><pattern id="hdtc" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#7a1d22"/><path d="M0,60 h120 M60,0 v120" stroke="#5a1418" stroke-width="10"/></pattern></defs>
     <rect width="1080" height="1920" fill="url(#hdtc)"/>
     <path d="M-60,1500 L380,1000 L470,1080 L40,1640Z" fill="#8d2438"/><ellipse cx="470" cy="990" rx="110" ry="80" fill="#efc3a6"/>
     <path d="M1140,1500 L700,1000 L610,1080 L1040,1640Z" fill="#23304d"/><ellipse cx="610" cy="1000" rx="115" ry="85" fill="#c99572"/>
     <path d="M440,950 q60,-30 120,0 M430,1000 q70,-26 140,0" stroke="#d9a687" stroke-width="10" fill="none"/></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 35%,rgba(0,0,0,.6))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('hands'), lt=T-sc.s; const ph=T>=L[1].s-0.25;
  $('hd2-A').style.opacity=ph?0:1; $('hd2-B').style.opacity=ph?1:0;
  if(!ph){ faceAnim('mz27',T,'mansour',605,3.0); setT('mz27-m',`scale(1.3,${1+talk(T,'mansour')*3})`); setT('mz27-head',`translate(0,-860) rotate(${wob(T,.2,3)*3+3})`); el.style.transformOrigin='540px 820px'; el.style.transform=`scale(${1.05+0.08*seg(lt,0,L[1].s-sc.s)})`; }
  else { el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.02+0.08*eio(seg(T,L[1].s,sc.e))})`; }
 }};

// 5. 03:02 — the clock, the glass of water trembling, the lamp swinging, the crack
SC.quake={fade:0.35,build(){
  return `<div id="qk-A" style="position:absolute;inset:0">${SC.clock.build().replace(/id="([a-z])/g,'id="qk$1')}</div>
   <div id="qk-B" style="position:absolute;inset:0;opacity:0;background:#141821">
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect y="1200" width="1080" height="720" fill="#2a2420"/>
     <g id="qk-glass" transform="translate(540,1200)"><path d="M-110,-420 L110,-420 L90,0 L-90,0Z" fill="#cfe3ef" opacity=".35" stroke="#e8f4fb" stroke-width="6"/><path id="qk-water" d="M-104,-280 Q0,-280 104,-280 L90,0 L-90,0Z" fill="#7fb8dc" opacity=".55"/><g id="qk-rip"></g></g></svg></div>
   <div id="qk-C" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.6)">${roomSVG('qkr',true)}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="qk-lamp"><path d="M540,0 V420" stroke="#222" stroke-width="6"/><path d="M470,420 L610,420 L640,500 L440,500Z" fill="#e8c98a"/><ellipse cx="540" cy="510" rx="24" ry="16" fill="#fff6cf"/></g>
     <path id="qk-crack" d="M300,0 L340,200 L310,380 L370,560 L330,760 L400,980 L360,1200" stroke="#0a0a0a" stroke-width="10" fill="none" stroke-dasharray="1400" stroke-dashoffset="1400"/></svg></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const ph=lt<1.6?0:(lt<3.4?1:2);
  $('qk-A').style.opacity=ph===0?1:0; $('qk-B').style.opacity=ph===1?1:0; $('qk-C').style.opacity=ph===2?1:0;
  const amp=seg(lt,1.6,d)*1;
  if(ph===1){ let r=''; for(let i=0;i<3;i++){ const q=((lt*2.2)+i/3)%1; r+=`<ellipse cx="0" cy="-280" rx="${q*100}" ry="${q*12}" fill="none" stroke="#e8f4fb" stroke-width="3" opacity="${1-q}"/>`; } $('qk-rip').innerHTML=r;
    const w=Math.sin(T*30)*8*amp; $('qk-water').setAttribute('d',`M-104,${-280+w} Q0,${-280-w} 104,${-280+w} L90,0 L-90,0Z`); setT('qk-glass',`translate(${540+(hash(Math.floor(T*40))-.5)*12*amp},1200)`); }
  if(ph===2){ setT('qk-lamp',`rotate(${Math.sin(T*5)*14*amp} 540 0)`); $('qk-crack').setAttribute('stroke-dashoffset',1400*(1-seg(lt,3.6,d-0.3))); }
  const k=0.15+amp*0.85; el.style.transform=`translate(${(hash(Math.floor(T*40))-.5)*26*k*seg(lt,1.6,d)}px,${(hash(Math.floor(T*40)+9)-.5)*20*k*seg(lt,1.6,d)}px)`; }};

// 6. "Earthquake!" — running down the shaking stairs
SC.run={fade:0.15,build(){ return SC.stairs.build().replace(/id="st-/g,'id="rn-').replace(/id="sb/g,'id="rnb'); },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const bob=Math.abs(Math.sin(lt*9))*24; setT('rn-hero',`translate(${400+Math.sin(lt*7)*20},${2560-eio(seg(lt,0,d))*100+bob}) scale(1.36)`);
  $('rn-crack').style.opacity=Math.random()>.5?.9:.3; el.style.transformOrigin='540px 800px';
  el.style.transform=`translate(${(hash(Math.floor(T*40))-.5)*40}px,${(hash(Math.floor(T*40)+3)-.5)*30}px) scale(${1.05+0.1*eio(seg(lt,0,d))}) rotate(${(hash(Math.floor(T*20))-.5)*3}deg)`; }};

// 7. outside — the building comes down
SC.collapse={fade:0.2,build(){
  return `<div id="cl-sky" style="position:absolute;inset:0;background:#0b1020"></div>
   <div id="cl-bld" style="position:absolute;inset:0;filter:brightness(.42) saturate(.75) hue-rotate(-12deg);transform-origin:540px 1560px">${buildingSVG()}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect y="1560" width="1080" height="360" fill="#1a1714"/><g id="cl-chunks"></g><g transform="translate(540,2050) scale(.75)" style="filter:brightness(.4)">${heroBack('h14c')}</g></svg>
   <div id="cl-dust" style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 80%,#d8d2c8 0%,#bfb8ad 40%,rgba(190,183,173,0) 75%);opacity:0"></div>
   <div id="cl-white" style="position:absolute;inset:0;background:#d6d0c6;opacity:0"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const fall=eio(seg(lt,1.2,3.0)); const sh=seg(lt,0,1.2);
  const b=$('cl-bld'); b.style.transform=`translate(${(hash(Math.floor(T*40))-.5)*30*(sh+fall)}px,${fall*200}px) scale(1,${1-fall*0.72}) skewX(${Math.sin(T*9)*2*sh}deg)`;
  let c=''; if(lt>1.2){ for(let i=0;i<26;i++){ const t0=1.2+hash(i)*1.2, q=seg(lt,t0,t0+1.0); if(q<=0) continue; const x=200+hash(i+3)*680, y=500+hash(i+5)*500+q*q*900; c+=`<rect x="${x}" y="${y}" width="${30+hash(i+7)*60}" height="${20+hash(i+9)*40}" fill="#5a524b" transform="rotate(${q*200*(hash(i+1)-.5)} ${x} ${y})"/>`; } }
  $('cl-chunks').innerHTML=c; $('cl-dust').style.opacity=seg(lt,1.6,3.2); $('cl-white').style.opacity=seg(lt,3.0,d)*0.95;
  el.style.transform=`translate(${(hash(Math.floor(T*40)+1)-.5)*30*(sh+fall)*(1-seg(lt,3,d))}px,0)`; }};

// 8. the rubble — dust, Pasha alive, "they were inside."
SC.rubble={fade:0.4,build(){
  return `<div style="position:absolute;inset:0">${rubbleSVG()}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(780,1330) scale(.5)">${cat('ct14')}</g><g transform="translate(470,2350) scale(1.4)">${hero('y15')}</g>
    ${Array.from({length:40},(_,i)=>`<circle class="rb-d" cx="${hash(i)*1080}" cy="${hash(i+20)*1920}" r="${2+hash(i+4)*4}" fill="#e8e2d8" opacity=".5"/>`).join('')}</svg>
   <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(214,208,198,.55),rgba(120,112,104,.2) 50%,rgba(0,0,0,.45))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('y15',T,'you',606,2.6); setT('y15-bl','translate(0,-4) rotate(-12 -50 -50)'); setT('y15-br','translate(0,-4) rotate(12 50 -50)');
  setT('ct14-head',`rotate(${Math.sin(T*1.5)*6})`); el.querySelectorAll('.rb-d').forEach((c,i)=>{ c.setAttribute('transform',`translate(${Math.sin(T*0.5+i)*30},${(T*20*(1+hash(i)))%200})`); });
  el.style.transformOrigin='470px 900px'; el.style.transform=`scale(${1.02+0.1*eio(seg(lt,0,d))})`; }};

// 9. the facts — text on black, line by line
SC.facts={fade:0.6,build(){
  const rows=[['سالِ ۱۳۵۳، توی هر ستون','به جای <b>۶</b> میلگرد، <b>۴</b> تا گذاشتن.'],['ساختمون <b>۵۲</b> سال دووم آورد.'],['<b>منصور و مهین</b>','اون شب خونه بودن.'],['کسی که میلگرد رو کم گذاشت،','هیچ‌وقت توی اون ساختمون زندگی نکرد.'],['<b>تاوانش رو کسایی دادن</b>','<b>که توش خواب بودن.</b>']];
  return `<div style="position:absolute;inset:0;background:#07080b"></div>
   <div class="abs" style="top:360px;left:50px;right:50px;text-align:center">${rows.map((r,i)=>`<div id="fc-${i}" style="opacity:0;margin-bottom:46px;font-weight:800;font-size:${i===4?64:58}px;line-height:1.45;color:${i===4?'#f5a524':'#f1efe9'}">${r.join('<br>')}</div>`).join('')}</div>
   <style>#fc-0 b,#fc-1 b,#fc-2 b,#fc-3 b{color:#f5a524}</style>`;
 },
 update(T,sc,el){ const L=linesOf('facts'); L.forEach((l,i)=>{ const a=eo(seg(T,l.s-0.2,l.s+0.5)); const e=$('fc-'+i); e.style.opacity=a; e.style.transform=`translateY(${(1-a)*24}px)`; }); }};

// 10. the end — the message (AD slot #3 = sponsor)
SC.final={fade:0.8,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#151a26 0%,#05060a 75%)"></div>
   <div class="abs" style="top:330px;left:0;right:0;text-align:center">
    <div style="font-weight:900;font-size:34px;letter-spacing:4px;color:#8c93a3">درِ زیرزمین · پایان</div>
    <div id="fn-msg" style="opacity:0;font-family:Lz;font-size:84px;line-height:1.35;color:#fff;margin:60px 60px 0">از ایمنیِ ساختمونی که توش زندگی می‌کنی، در برابرِ <span style="color:#f5a524">زلزله</span> مطمئن شو.</div></div>
   <div id="fn-sp" class="abs" style="top:1200px;left:120px;right:120px;opacity:0"><div style="text-align:center;font-weight:800;font-size:26px;opacity:.6;margin-bottom:12px">حامی این قسمت</div><div style="position:relative;height:150px">${adPanel('position:relative;width:100%;height:100%',0.9)}</div></div>
   <div id="fn-fol" class="abs" style="top:1500px;left:0;right:0;text-align:center;opacity:0"><span style="display:inline-block;background:#1a1f2b;border-radius:24px;padding:22px 40px;font-weight:900;font-size:38px">@kodoom.dar · داستانِ بعدی به‌زودی</span></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s; const a=eo(seg(lt,0.4,1.2)); $('fn-msg').style.opacity=a; $('fn-msg').style.transform=`translateY(${(1-a)*30}px)`;
  $('fn-sp').style.opacity=eo(seg(lt,2.0,2.6)); $('fn-fol').style.opacity=eo(seg(lt,3.0,3.6)); }};
