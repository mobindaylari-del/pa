// ===== choice + end cards («کدوم در؟») =====
function choiceScene(title,A,B,consA,consB){ return {fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#1d1420 0%,#07070c 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:${title.length>14?96:112}px;line-height:1.2">${title}</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف',A,'#f5a524','c-a')}${doorCard('ب',B,'#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:30px">
   <div id="c-ca" style="width:400px;text-align:center;color:#f5a524">← ${consA}</div><div id="c-cb" style="width:400px;text-align:center;color:#5fa8ff">← ${consB}</div></div>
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
  $('c-ca').style.opacity=seg(T,L[1].s-0.1,L[1].s+0.2); $('c-cb').style.opacity=seg(T,L[2].s-0.1,L[2].s+0.2);
  const f=$('c-foot'), a4=seg(T,L[3].s-0.2,L[3].s+0.2); f.style.opacity=a4; f.style.transform=`translateY(${(1-eo(a4))*30}px) scale(${1+ (T>L[3].s&&T<L[3].e? .03*Math.sin(T*8):0)})`;
 }}; }
function endScene(nextLabel){ return {fade:0.5,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 35%,#1b1219 0%,#05060a 70%)"></div>
  <div id="e-main" class="abs" style="top:240px;left:0;right:0;text-align:center">
   <svg width="240" height="200" viewBox="0 0 240 200"><defs><filter id="eg"><feGaussianBlur stdDeviation="6"/></filter></defs>
    <rect x="30" y="180" width="80" height="8" fill="#f5a524" filter="url(#eg)"/><rect x="130" y="180" width="80" height="8" fill="#5fa8ff" filter="url(#eg)"/>
    <rect x="28" y="20" width="84" height="160" rx="6" fill="#f5a524"/><rect x="38" y="30" width="64" height="146" rx="4" fill="#0b0e14" stroke="#fff" stroke-width="6"/><circle cx="90" cy="105" r="5" fill="#fff"/>
    <rect x="128" y="20" width="84" height="160" rx="6" fill="#5fa8ff"/><rect x="138" y="30" width="64" height="146" rx="4" fill="#0b0e14" stroke="#fff" stroke-width="6"/><circle cx="150" cy="105" r="5" fill="#fff"/></svg>
   <div style="font-family:Lz;font-size:150px;line-height:1.1;margin-top:10px">کدوم در؟</div>
   <div class="mono" style="font-family:Mono;font-size:34px;opacity:.55">@kodoom.dar</div>
  </div>
  <div id="e-sub" class="abs" style="top:960px;left:0;right:0;text-align:center">
   <div style="width:90px;height:4px;background:#ff3b45;margin:0 auto 34px;border-radius:2px"></div>
   <div style="font-size:34px;font-weight:800;opacity:.6"><span style="color:#ff3b45">۷۲</span> ساعتِ آخر · ${nextLabel}</div>
   <div style="font-family:Lz;font-size:64px;margin-top:8px">با انتخابِ تو باز می‌شه</div>
   <div id="e-time" style="font-family:Lz;font-size:132px;color:#f5a524;line-height:1.2;text-shadow:0 0 50px rgba(245,165,36,.5)">فردا ساعت ۲۰:۰۰</div>
  </div>
  <div id="e-follow" class="abs" style="top:1450px;left:150px;right:150px;height:130px;background:#121826;border:2px solid #232b3b;border-radius:30px;display:flex;align-items:center;justify-content:space-between;padding:0 24px">
   <div style="display:flex;align-items:center;gap:18px"><div style="width:84px;height:84px;border-radius:42px;background:#0b0e14;border:3px solid #f5a524;display:flex;align-items:center;justify-content:center"><svg width="50" height="40" viewBox="0 0 44 36"><rect x="2" y="2" width="17" height="32" rx="2" fill="none" stroke="#fff" stroke-width="3"/><rect x="25" y="2" width="17" height="32" rx="2" fill="#fff"/></svg></div>
    <div><div class="mono" style="font-family:Mono;font-weight:800;font-size:28px;text-align:right">@kodoom.dar</div><div style="font-size:22px;opacity:.55;font-weight:700">کدوم در؟ · داستان‌های تعاملی</div></div></div>
   <div id="e-btn" style="background:#f5a524;color:#140c00;font-weight:900;font-size:30px;padding:16px 30px;border-radius:18px;white-space:nowrap">دنبال کن</div>
  </div>
  <svg id="e-tap" width="120" height="120" viewBox="0 0 120 120" style="position:absolute;left:150px;top:1460px;opacity:0"><circle cx="60" cy="60" r="34" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="4"/></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s;
  const m=$('e-main'), a=seg(lt,0.1,0.6); m.style.opacity=a; m.style.transform=`translateY(${(1-eo(a))*40}px)`;
  const s=$('e-sub'), b=seg(lt,0.5,1.0); s.style.opacity=b; s.style.transform=`translateY(${(1-eo(b))*40}px)`;
  const tm=$('e-time'); const c=seg(lt,0.9,1.3); tm.style.transform=`scale(${lerp(1.3,1,backOut(c))})`; tm.style.opacity=c;
  const f=$('e-follow'), g=seg(lt,1.3,1.8); f.style.opacity=g; f.style.transform=`translateY(${(1-eo(g))*60}px)`;
  const tap=CUES.tap||sc.s+2.6; const tp=$('e-tap'); const tq=T-tap;
  tp.style.opacity= tq>-0.5&&tq<0.5 ? (tq<0? seg(tq,-0.5,-0.2): 1-seg(tq,0.1,0.5)) : 0;
  tp.style.transform=`scale(${tq>0&&tq<0.2?0.8:1})`;
  const btn=$('e-btn'); if(T>=tap){ btn.textContent='دنبال شد ✓'; btn.style.background='#232b3b'; btn.style.color='#fff'; } else { btn.textContent='دنبال کن'; btn.style.background='#f5a524'; btn.style.color='#140c00'; }
  btn.style.transform=`scale(${tq>0&&tq<0.25?1-0.12*Math.sin(tq/0.25*Math.PI):1})`;
  el.style.transform=`scale(${1+0.03*seg(lt,0,d)})`;
  const fo=seg(T,TL.total-0.6,TL.total); el.style.opacity=1-fo;
 }}; }
// series title card block (HTML)
function seriesTitle(id,sub,ep){ return `<div id="${id}" class="abs" style="top:560px;left:0;right:0;text-align:center;opacity:0">
  ${ep?`<div style="font-weight:900;font-size:40px;color:#cfd6df;letter-spacing:2px;margin-bottom:6px">${ep}</div>`:''}
  <div style="font-family:Lz;font-size:170px;line-height:1.05;text-shadow:0 8px 40px rgba(0,0,0,.7)"><span style="color:#ff3b45">۷۲</span> ساعتِ آخر</div>
  ${sub?`<div style="display:inline-block;margin-top:8px;background:#ff3b45;color:#fff;font-family:Lz;font-size:64px;padding:4px 34px 0;border-radius:8px">${sub}</div>`:''}
  <div id="${id}-tg" style="margin-top:34px;font-weight:900;font-size:46px;line-height:1.6"></div></div>`; }
function voteCard2(id,pct,label,color='#ff3b45'){
  return `<div id="${id}" class="abs" style="left:70px;right:70px;top:250px;height:250px;background:rgba(14,10,14,.9);border:2px solid ${color}66;border-radius:28px;padding:26px 42px;box-shadow:0 30px 80px rgba(0,0,0,.5);opacity:0">
    <div style="font-size:30px;font-weight:800;opacity:.6;color:#fff">رأیِ قسمتِ قبل</div>
    <div style="display:flex;align-items:baseline;gap:22px"><span id="${id}-n" style="font-family:Lz;font-size:130px;color:${color};line-height:1.1;text-shadow:0 0 40px ${color}66">٪۰</span><span style="font-family:Lz;font-size:54px;color:#fff">${label}</span></div>
    <div style="height:14px;border-radius:8px;overflow:hidden;background:#2a2430;margin-top:6px"><div id="${id}-b" style="height:100%;width:0;background:${color}"></div></div></div>`;
}
function voteUpdate(id,T,t0,V,t1){ const c=$(id), a=seg(T,t0,t0+0.4), o=t1?1-seg(T,t1,t1+0.3):1; c.style.opacity=a*o; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(T,t0+0.25,t0+1.35))*V); $(id+'-n').textContent='٪'+fa(n); $(id+'-b').style.width=(eo(seg(T,t0+0.25,t0+1.35))*V)+'%'; }
// ===================== «۷۲ ساعتِ آخر» — قسمتِ ۳: بی‌صدا =====================
window.HUD={from:'standoff',base:5040,delay:0};
window.CAPTOP={fight:1480};
window.NOCAP=['title','hook'];
window.TAGX={kiyan:{kiyan:'کیان · پشتِ در'},radio:{moradi:'آقای مرادی'}};
const shake=(T,t0,dur=0.45,amp=14)=>{ const q=T-t0; if(q<0||q>dur) return [0,0]; const k=(1-q/dur)*amp; return [(hash(Math.floor(T*60))-.5)*2*k,(hash(Math.floor(T*60)+7)-.5)*2*k]; };
const bob=(T,f=2.2,a=10)=>Math.abs(Math.sin(T*f*Math.PI))*-a;

// 1. hook — "don't make a sound"
SC.hook={fade:0.01,build(){ return `<div class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 45%,#3a2a20,#070504 75%)"></div><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="hk-a" transform="translate(540,4300) scale(3.9)">${person('hka','aida')}</g>
  <g id="hk-f" transform="translate(540,1240)"><rect x="-34" y="-260" width="68" height="300" rx="34" fill="#e9bf9c"/><path d="M-90,40 C-90,-40 90,-40 90,40 L90,300 L-90,300Z" fill="#e9bf9c"/><path d="M-34,-200 h68" stroke="#d4a580" stroke-width="4"/></g></svg>
  <div id="hk-t" class="abs" style="top:1380px;left:0;right:0;text-align:center;font-family:Lz;font-size:180px;line-height:1;color:#fff;opacity:0;text-shadow:0 10px 40px rgba(0,0,0,.8)">صدا<br><span style="color:#ff3b45">نده.</span></div>`; },
 update(T,sc,el){ const L=linesOf('hook'), lt=T-sc.s, d=sc.e-sc.s;
  lids('hka',T,3,0); worried('hka',1); look('hka',0,0); setT('hka-m','scale(.6,1)');
  const f=eo(seg(lt,0.1,0.6)); $('hk-f').setAttribute('transform',`translate(540,${lerp(1700,1240,f)})`);
  popIn('hk-t',T,L[0].s-0.1);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.06*seg(lt,0,d)})`; }};

// 2. title
SC.title={fade:0.2,build(){ return `<div class="abs" style="inset:0;filter:brightness(.35) saturate(.6)">${corridor('ti',{lz:520})}</div><div class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(120,0,10,.25),rgba(0,0,0,.75))"></div>`+seriesTitle('ti-t','بی‌صدا','قسمتِ ۳'); },
 update(T,sc,el){ const L=linesOf('title'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('ti-m')){ $('ti-fig').innerHTML=`<g id="ti-m">${person('tim','turned')}</g>`; }
  $('ti-m').setAttribute('transform',at(0,lerp(2600,2000,seg(lt,0,d)))); corridorLights('ti',T,null,'near',0.15);
  setT('tim-head',`translate(0,-920) rotate(${Math.sin(T*2.2)*6})`);
  const t=$('ti-t'), a=seg(lt,0.1,0.6); t.style.opacity=a; t.style.transform=`scale(${lerp(1.3,1,eo(a))})`;
  $('ti-t-tg').innerHTML=`<div style="opacity:${seg(T,L[0].s-0.1,L[0].s+0.2)}">هر کی بخوابه، تبدیل می‌شه.</div><div style="color:#ff3b45;opacity:${seg(T,L[1].s-0.1,L[1].s+0.2)}">تبدیل‌شده دنبالِ صدا میاد.</div>`;
  el.style.transform=`scale(${1+0.05*seg(lt,0,d)})`; }};

// 3. vote — it is standing at the door
SC.vote={fade:0.3,build(){ return `<div class="abs" style="inset:0;filter:brightness(.5)">${depot('vo',{ad:1})}</div>`+voteCard2('vc',57,'گفتن: در رو باز نکن'); },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('vo-m')){ $('vo-fig').innerHTML=`<g id="vo-m" transform="translate(540,1990) scale(.95)">${person('vom',Object.assign({},CAST.turned,{back:1}))}</g>`; }
  setT('vom-head',`translate(0,-920) rotate(${Math.sin(T*1.4)*5})`);
  voteUpdate('vc',T,sc.s+0.1,window.VOTE3||57,sc.e-0.3);
  cam(el,540,1100,lerp(1.0,1.1,eio(seg(lt,0,d)))); }};

// 4. standoff — silence
SC.standoff={fade:0.2,build(){ return `<div class="abs" style="inset:0;filter:brightness(.42)">${depot('so',{ad:1})}</div>`+torch('so-t'); },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('so-m')){ $('so-fig').innerHTML=`<g id="so-m" transform="translate(500,1990) scale(.95)">${person('som','turned')}</g><g id="so-a" transform="translate(980,2050) scale(.92)">${person('soa','aida')}</g>`; }
  setT('som-head',`translate(0,-920) rotate(${lt<1.4?lerp(0,14,seg(lt,0.3,1.0)):lerp(14,-4,seg(lt,1.4,2.2))})`);
  const g=.8+.2*Math.sin(T*14); setT('som-el',`scale(${1+0.1*g},1)`); setT('som-er',`scale(${1+0.1*g},1)`);
  armRot('soa',null,-150); lids('soa',T,8); worried('soa',1); look('soa',-9,0); setT('soa-m','scale(.4,1)');
  $('so-crack').setAttribute('opacity',.25+.08*Math.sin(T*3));
  torchAt('so-t',600,1100,720,.75); cam(el,640,1100,lerp(1.05,1.22,eio(seg(lt,0,d)))); }};

// 5. gone — "it left"
SC.gone={fade:0.25,build(){ return `<div class="abs" style="inset:0;filter:brightness(.5)">${depot('gn',{ad:1})}</div>`; },
 update(T,sc,el){ const L=linesOf('gone'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('gn-k')){ $('gn-fig').innerHTML=`<g id="gn-m">${person('gnm',Object.assign({},CAST.turned,{back:1}))}</g><g id="gn-k" transform="translate(820,2000) scale(.95)">${person('gnk','kemal')}</g><g id="gn-a" transform="translate(1040,2060) scale(.9)">${person('gna','aida')}</g>`; }
  const x=lerp(480,-260,eio(seg(lt,0,1.6))); setT('gn-m',`translate(${x},${1990+bob(T,0.9,8)}) scale(.92)`);
  mouthAnim('gnk',T,'kemal',2.4); lids('gnk',T,9); look('gnk',T<L[1].s-0.3?-9:-12,T<L[1].s-0.3?0:4); worried('gnk',.5);
  setT('gnk-head',`translate(0,-920) rotate(${T>L[1].s-0.3?-8:0})`);
  lids('gna',T,10); look('gna',-9,0); worried('gna',.8);
  cam(el,lerp(600,700,eio(seg(lt,0,d))),1150,lerp(1.05,1.2,eio(seg(lt,0,d)))); }};

// 6. elnaz — threat
SC.elnaz={fade:0.2,build(){ return `<div class="abs" style="inset:0;filter:brightness(.35)">${depot('ez')}</div><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="ez-e" transform="translate(540,2650) scale(1.85)">${person('eze','elnaz')}</g></svg>`; },
 update(T,sc,el){ const lt=T-sc.s; angry('eze',1); lids('eze',T,11); mouthAnim('eze',T,'elnaz',3.4); look('eze',0,2);
  armRot('eze',null,lerp(0,-40,seg(lt,0.4,0.8))); setT('ez-e',`translate(540,2650) scale(${1.85+0.12*eio(seg(lt,0,sc.e-sc.s))})`); }};

// 7. phone — a message from Dorsa
SC.phone={fade:0.15,build(){ return `<div class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 45%,#141a2a,#05060a 70%)"></div>`+lockScreen('ph','01:31','شنبه','دُرسا','آبجی کجایی؟ دوباره آژیر زدن 😟'); },
 update(T,sc,el){ const lt=T-sc.s; const p=$('ph'), a=seg(lt,0,0.35); p.style.opacity=a; p.style.transform=`translateY(${(1-eo(a))*80}px)`;
  const n=$('ph-n'), b=seg(lt,0.6,0.9); n.style.opacity=b; n.style.transform=`translateY(${(1-eo(b))*-30}px) translateX(${lt>0.6&&lt<1.2?Math.sin(lt*60)*4:0}px)`; }};

// 8. kiyan — green boxes in the storage room (clue 1/5)
SC.kiyan={fade:0.3,build(){ return depotInside('ki')+tagBox('ki-tag','سرنخ ۱/۵ · جعبه‌های سبز','#5dffa0',560,56); },
 update(T,sc,el){ const L=linesOf('kiyan'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('ki-k')){ $('ki-fig').innerHTML=`<g id="ki-k" transform="translate(540,1560) scale(1.15)">${kidP('kik')}</g>`; }
  mouthAnim('kik',T,'kiyan',2.6); lids('kik',T,12,.25); worried('kik',1); look('kik',T<L[3].s?0:-8,T<L[3].s?2:-2);
  armRot('kik',T>L[3].s?lerp(0,60,seg(T,L[3].s,L[3].s+0.4)):0,null);
  $('ki-glow').setAttribute('opacity',.6+.4*Math.sin(T*2.4)); popIn('ki-tag',T,L[4].s-0.1);
  cam(el,540,lerp(1150,1050,eio(seg(lt,0,d))),lerp(1.0,1.15,eio(seg(lt,0,d)))); }};

// 9. hatice — a child doesn't make it up
SC.hatice={fade:0.25,build(){ return `<div class="abs" style="inset:0;filter:brightness(.55)">${aisle('ha',{banner:'ad'})}</div>`; },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('ha-h')){ $('ha-fig').innerHTML=`<g id="ha-m" transform="translate(880,1960) scale(.85)">${person('ham','moradi')}</g><g id="ha-h" transform="translate(420,2060) scale(1.1)">${person('hah','hatice')}</g>`; }
  mouthAnim('hah',T,'hatice',2.6); lids('hah',T,13); look('hah',8,0); angry('hah',.3);
  lids('ham',T,14); look('ham',-6,4); worried('ham',.6); setT('ham-head',`translate(0,-920) rotate(${Math.sin(T*.9)*2-4})`);
  cam(el,lerp(520,600,eio(seg(lt,0,d))),1080,lerp(1.15,1.3,eio(seg(lt,0,d)))); }};

// 10. radio — CH 03 crackles; turn it off
SC.radio={fade:0.15,build(){ return `<div class="abs" style="inset:0;filter:brightness(.22) blur(8px)">${aisle('rd',{banner:false})}</div><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="rd-w" transform="translate(540,1240) scale(1.7)">${walkie('rdw','CH 03')}</g>
  <g id="rd-h" transform="translate(900,700)"><ellipse cx="0" cy="0" rx="70" ry="52" fill="#cf9f7b"/>${[0,1,2].map(i=>`<rect x="${-80}" y="${-40+i*28}" width="70" height="22" rx="11" fill="#cf9f7b"/>`).join('')}<path d="M40,20 L200,140 L240,60 L80,-30Z" fill="#7a5536"/></g></svg>`; },
 update(T,sc,el){ const L=linesOf('radio'), lt=T-sc.s;
  const on=T<L[0].e; $('rdw-led').setAttribute('r',on&&Math.floor(T*10)%2?12:0); $('rdw-ch').setAttribute('opacity',on?1:0.15);
  const hp=eo(seg(T,L[0].s,L[0].e)); $('rd-h').setAttribute('transform',`translate(${lerp(900,660,hp)},${lerp(700,820,hp)}) rotate(${-20*hp})`);
  setT('rdw-knob',`translate(70,-250) rotate(${-140*seg(T,L[0].e-0.4,L[0].e)})`);
  const [sx,sy]=shake(T,sc.s,0.8,6); setT('rd-w',`translate(${540+sx},${1240+sy}) scale(1.7)`); }};

// 11. hall — it heard
SC.hall={fade:0.15,build(){ return corridor('hl',{lz:520})+torch('hl-t'); },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('hl-m')){ $('hl-fig').innerHTML=adTotem(-250,600)+`<g id="hl-m">${person('hlm','turned')}</g>`; }
  const z=lerp(1500,700,eio(seg(lt,0.6,d))); $('hl-m').setAttribute('transform',at(20,z)+` translate(0,${bob(T,1.4,10)})`);
  setT('hlm-head',`translate(0,-920) rotate(${lt<0.6?lerp(0,18,seg(lt,0,0.3)):18-18*seg(lt,0.6,1)})`); armRot('hlm',12,-12);
  for(let i=0;i<12;i++){ const L=$('hl-L'+i); if(L) L.style.opacity=.06; }
  torchAt('hl-t',540,1000,460,.9); el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.08*seg(lt,0,d)})`; }};

// 12. fight — Elnaz vs the live stream
SC.fight={fade:0.2,build(){ return `<div class="abs" style="inset:0;filter:brightness(.55) blur(1.5px)">${aisle('fg',{banner:'ad'})}</div><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="fg-e" transform="translate(300,2250) scale(1.4)">${person('fge','elnaz')}</g><g id="fg-b" transform="translate(800,2300) scale(1.45)">${person('fgb','bardia')}</g></svg>`+liveUI('fg-ui','۲۴٫۱ هزار'); },
 update(T,sc,el){ const L=linesOf('fight'), lt=T-sc.s;
  angry('fge',1); lids('fge',T,15); mouthAnim('fge',T,'elnaz',3.4); look('fge',9,0); armRot('fge',0,lerp(0,-80,seg(lt,0.2,0.5)));
  worried('fgb',1); lids('fgb',T,16); mouthAnim('fgb',T,'bardia',3.2); look('fgb',-9,0); armRot('fgb',-60,0);
  const t0=sc.s+0.3; chatUpdate('fg-ui',T,[[t0,'صداشو ببند!!','sina.k','#ff9a9a'],[t0+0.8,'پشتت صدا میاد','mahsa_96','#ffb0d0'],[t0+1.6,'فرار کن فرار کن','arash.tv','#b9ffb0'],[t0+2.6,'لایو قطع نشه داداش','pouya.x']]);
  const [sx,sy]=shake(T,L[0].s,0.3,8); el.style.transform=`translate(${sx}px,${sy}px)`; }};

// 13. shutter — "pull the shutter down!"
SC.shutter={fade:0.1,build(){ return shutterClose('sh')+`<div id="sh-red" class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(255,20,40,.25),rgba(0,0,0,0) 70%)"></div>`; },
 update(T,sc,el){ const L=linesOf('shutter'), lt=T-sc.s, d=sc.e-sc.s;
  const k=eio(seg(T,L[0].s,sc.e-0.2)); setT('sh-sh',`translate(0,${lerp(-1300,0,k)})`);
  const hk=seg(T,sc.e-0.9,sc.e-0.3); setT('sh-hand',`translate(${-160*hk},${60*hk})`);
  $('sh-red').style.opacity=.5+.5*Math.sin(T*8);
  const [sx,sy]=shake(T,sc.e-0.25,0.3,14); el.style.transform=`translate(${sx}px,${sy}px)`; }};

// 14. cold — the cold room
SC.cold={fade:0.2,build(){ return `<div class="abs" style="inset:0;filter:brightness(.8)">${coldRoom('cr')}</div>`; },
 update(T,sc,el){ const L=linesOf('cold'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('cr-e')){ $('cr-fig').innerHTML=`<g id="cr-e" transform="translate(900,2040) scale(.95)">${person('cre','elnaz')}</g><g id="cr-h" transform="translate(220,2080) scale(1.0)">${person('crh','hatice')}</g>`; }
  const op=eo(seg(lt,0.2,0.9)); setT('cr-door',`translate(${600*op},0) scale(${1-0.55*op},1)`); $('cr-in').setAttribute('opacity',op);
  $('cr-fog').innerHTML=fog(T,10,540,1300,560,3)+'';
  armRot('cre',0,lerp(0,-70,seg(lt,0.1,0.5))); mouthAnim('cre',T,'elnaz',3); lids('cre',T,17); look('cre',-8,0);
  mouthAnim('crh',T,'hatice',2.6); lids('crh',T,18); worried('crh',1); look('crh',8,0);
  cam(el,T<L[1].s-0.3?760:330,1100,1.15+0.05*seg(lt,0,d)); }};

// 15. decide — sound, or hide
SC.decide={fade:0.25,build(){ return `<div class="abs" style="inset:0;filter:brightness(.3) saturate(.7)">${coldRoom('dc')}</div><div class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(160,10,25,.2),rgba(0,0,0,.6))"></div><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="dc-a" transform="translate(540,2650) scale(1.85)">${person('dca','aida')}</g></svg>`; },
 update(T,sc,el){ const L=linesOf('decide'), lt=T-sc.s;
  mouthAnim('dca',T,'you',2.4); lids('dca',T,19); worried('dca',.7); look('dca',T<L[1].s?-10:10,0);
  setT('dca-head',`translate(0,-920) rotate(${T<L[1].s?-4:4})`); setT('dc-a',`translate(540,2650) scale(${1.85+0.1*eio(seg(lt,0,sc.e-sc.s))})`); }};

SC.choice=choiceScene('تبدیل‌شده دنبالِ صدا میاد.','گوشی رو<br>پرت کن','تو سردخونه<br>قایم شو','بردیا دشمنت می‌شه','سرما خوابت می‌کنه');
SC.end=endScene('قسمتِ ۴');
const order=TL.scenes.map(s=>s.name);
const ELS={};
order.forEach((n,i)=>{ ELS[n]=mk(n,SC[n].build(),i+1); });
(function(){ const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d'); const im=x.createImageData(256,256);
 let s=1; for(let i=0;i<im.data.length;i+=4){ s=(s*16807)%2147483647; const v=s%255; im.data[i]=im.data[i+1]=im.data[i+2]=v; im.data[i+3]=255; } x.putImageData(im,0,0);
 $('grain').style.backgroundImage=`url(${c.toDataURL()})`; $('grain').style.backgroundSize='512px 512px'; })();
const TAGN={you:'تو',kemal:'آقا کمال',hatice:'خانم معلم',bardia:'بردیا',moradi:'آقای مرادی',elnaz:'الناز',kiyan:'کیان',pa:'بلندگوی پاساژ'};
const TAGX=window.TAGX||{}, CAPTOP=Object.assign({choice:1600,end:1690},window.CAPTOP||{}), NOCAP=window.NOCAP||[];
let curLine=-1;
function capTop(n){ return CAPTOP[n]||1430; }
function lineWin(l){ const end=l.e+Math.min(l.gap,0.55)*0.85; const sc0=sceneOf(l.scene); const first=linesOf(l.scene)[0]===l; const cs=first?Math.max(l.s-0.1, sc0.s+SC[l.scene].fade*0.85):l.s-0.1; return [cs,end]; }
function renderCaption(T){
  let idx=-1; for(let i=0;i<TL.lines.length;i++){ const [cs,end]=lineWin(TL.lines[i]); if(T>=cs && T<=end) idx=i; }
  const cap=$('cap'), line=$('capline'), tag=$('tag');
  if(idx!==curLine){ curLine=idx; line.innerHTML=''; if(idx>=0){ const l=TL.lines[idx];
      l.words.forEach((w,j)=>{ const s=document.createElement('span'); s.className='w'; s.textContent=w.w; line.appendChild(s); if(j<l.words.length-1) line.appendChild(document.createTextNode(' ')); });
      tag.className='tag '+(l.who==='narr'?'':l.who); tag.textContent=(TAGX[l.scene]&&TAGX[l.scene][l.who])||TAGN[l.who]||''; } }
  if(idx<0||NOCAP.includes(TL.lines[idx].scene)){ cap.style.opacity=0; return; }
  const l=TL.lines[idx]; cap.style.top=capTop(l.scene)+'px';
  const [cs,end]=lineWin(l); const ap=seg(T,cs,cs+0.15), dp=1-seg(T,end-0.12,end);
  cap.style.opacity=ap*dp; cap.style.transform=`translateY(${(1-eo(ap))*14}px)`;
  tag.style.opacity=l.who==='narr'?0:1;
  const spans=line.querySelectorAll('.w');
  l.words.forEach((w,j)=>{ const s=spans[j]; const on=T>=w.s-0.02; const cur=T>=w.s-0.02&&T<w.e;
    s.style.color= on? (w.k?'#ffb02e':'#ffffff') : 'rgba(255,255,255,.36)';
    const pp=seg(T,w.s-0.02,w.s+0.12); s.style.transform= cur? `translateY(${-4*Math.sin(pp*Math.PI)}px) scale(${1+0.06*Math.sin(pp*Math.PI)})`:'none'; });
}
const HUD=window.HUD||null;
window.seek=function(T){
  TL.scenes.forEach((sc,i)=>{ const el=ELS[sc.name]; const f=SC[sc.name].fade;
    const next=TL.scenes[i+1]; const outEnd= next? next.s+SC[next.name].fade : TL.total+1;
    const vis = T>=sc.s-0.001 && T<outEnd;
    if(!vis){ el.style.display='none'; return; }
    el.style.display='block';
    el.style.opacity = i===0?1:eio(seg(T,sc.s,sc.s+f));
    SC[sc.name].update(T,sc,el);
  });
  renderCaption(T);
  const ch=sceneOf('choice'); const ho=seg(T,0.5,0.9)*(1-seg(T,ch.s-0.2,ch.s));
  $('hdr').style.opacity=ho*(window.HDRHIDE&&window.HDRHIDE(T)?0:1);
  if(HUD){ const h0=sceneOf(HUD.from).s+(HUD.delay||0); const a=seg(T,h0,h0+0.3)*(1-seg(T,ch.s-0.2,ch.s)); const hd=$('hud'); hd.style.opacity=a;
    const sec=Math.max(0,Math.floor((HUD.base||0)+(T-h0))); const p2=n=>String(n).padStart(2,'0'); $('hudt').textContent=`${p2(Math.floor(sec/3600))}:${p2(Math.floor(sec%3600/60))}:${p2(sec%60)}`;
    hd.querySelector('.rd').style.opacity=(Math.floor(T*2)%2)?1:.25; }
  const f=Math.floor(T*30); $('grain').style.transform=`translate(${-hash(f)*200}px,${-hash(f+1)*200}px)`;
  const fl=Math.max(seg(T,ch.s-0.2,ch.s)*(1-seg(T,ch.s,ch.s+0.45)), 0); $('flash').style.opacity=fl*0.95;
  $('black').style.opacity=1-seg(T,0,0.25);
};
window.READY=document.fonts.ready.then(()=>{ seek(0); return true; });
