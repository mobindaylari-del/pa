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
// ===================== «۷۲ ساعتِ آخر» — قسمتِ ۲: کشیک =====================
window.HUD={from:'kemal',base:4321,delay:0};
window.CAPTOP={live:1480};
window.NOCAP=['title'];
window.TAGX={depot:{kiyan:'کیان · پشتِ در'},count:{kiyan:'کیان · پشتِ در'},radio:{kemal:'آقا کمال · بی‌سیم'},cctv:{kemal:'آقا کمال · بی‌سیم'},dark:{kemal:'آقا کمال · بی‌سیم'}};
const shake=(T,t0,dur=0.45,amp=14)=>{ const q=T-t0; if(q<0||q>dur) return [0,0]; const k=(1-q/dur)*amp; return [(hash(Math.floor(T*60))-.5)*2*k,(hash(Math.floor(T*60)+7)-.5)*2*k]; };
const bob=(T,f=2.2,a=10)=>Math.abs(Math.sin(T*f*Math.PI))*-a;

// 1. title
SC.title={fade:0.01,build(){ return `<div class="abs" style="inset:0;filter:brightness(.35) saturate(.6)">${corridor('ti',{lz:520})}</div><div class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(120,0,10,.25),rgba(0,0,0,.75))"></div>`+seriesTitle('ti-t','کشیک','قسمتِ ۲'); },
 update(T,sc,el){ const L=linesOf('title'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('ti-m')){ $('ti-fig').innerHTML=`<g id="ti-m">${person('tim','turned')}</g>`; }
  $('ti-m').setAttribute('transform',at(0,lerp(2600,2000,seg(lt,0,d)))); corridorLights('ti',T,null,'near',0.15);
  const t=$('ti-t'), a=seg(lt,0.1,0.6); t.style.opacity=a; t.style.transform=`scale(${lerp(1.3,1,eo(a))})`;
  const tg=$('ti-t-tg'); tg.innerHTML=`<div style="opacity:${seg(T,L[0].s-0.1,L[0].s+0.2)}">هر کی بخوابه، تبدیل می‌شه.</div><div style="color:#ff3b45;opacity:${seg(T,L[1].s-0.1,L[1].s+0.2)}">تبدیل‌شده حمله می‌کنه.</div>`;
  el.style.transform=`scale(${1+0.05*seg(lt,0,d)})`; }};

// 2. vote
SC.vote={fade:0.3,build(){ return `<div class="abs" style="inset:0;filter:brightness(.55)">${corridor('vo',{lz:520})}</div>`+voteCard2('vc',73,'گفتن: تو انبار حبسش کن'); },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('vo-a')){ $('vo-fig').innerHTML=`<g id="vo-a">${person('voa','aida')}</g>`; }
  const z=lerp(900,560,eio(seg(lt,0,d))); $('vo-a').setAttribute('transform',at(-30,z)+` translate(0,${bob(T,1.5,14)})`);
  armRot('voa',Math.sin(T*1.5*Math.PI)*8,-Math.sin(T*1.5*Math.PI)*8); lids('voa',T,3); worried('voa',.8); look('voa',0,3);
  voteUpdate('vc',T,sc.s+0.1,window.VOTE2||73,sc.e-0.3); corridorLights('vo',T,null,'near',0.2);
  el.style.transformOrigin='540px 820px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 3. status
SC.status={fade:0.25,build(){ return `<div class="abs" style="inset:0;filter:brightness(.3) blur(6px)">${depot('st')}</div>`+statusCard('st-c',{head:'STATUS · 01:00',rows:[['بیدار','۷ / ۷'],['آب · کنسرو · باتری','۴ · ۶ · ۸۰٪'],['سرنخ','۰ / ۵']],rel:[['کمال',1],['کیان',0]]}); },
 update(T,sc,el){ const lt=T-sc.s; const c=$('st-c'), a=seg(lt,0.1,0.5); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*40}px)`;
  const r=c.querySelectorAll('div[style*="flex:1"]'); if(r[1]){ r[1].style.transform=`scale(${1+0.08*Math.max(0,Math.sin((lt-1.0)*8))*(lt>1&&lt<1.6?1:0)})`; } }};

// 4. kemal hands over the torch + radio
SC.kemal={fade:0.25,build(){ return `<div class="abs" style="inset:0;filter:brightness(.35)">${facade('km',{esc:1})}</div>`+torch('km-t')+tagBox('km-tag','چراغ‌قوه · بی‌سیم','#5dffa0',560,62); },
 update(T,sc,el){ const L=linesOf('kemal'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('km-k')){ $('km-fig').innerHTML=`<g id="km-k" transform="translate(330,1960) scale(.95)">${person('kk','kemal')}</g><g id="km-a" transform="translate(780,1960) scale(.92)">${person('ka2','aida')}</g>
   <g id="km-it" transform="translate(560,1560)"><rect x="-60" y="-26" width="120" height="52" rx="12" fill="#2a2f38"/><rect x="50" y="-30" width="26" height="60" rx="6" fill="#ffe9b0"/><g transform="translate(-10,-120) scale(.35)">${walkie('kmw')}</g></g>`; }
  armRot('kk',null,lerp(0,-60,seg(lt,0.2,0.7))); armRot('ka2',lerp(0,60,seg(lt,0.6,1.1)),null);
  mouthAnim('kk',T,'kemal',3); lids('kk',T,11); angry('kk',.4); look('kk',8,0);
  lids('ka2',T,12); worried('ka2',.6); look('ka2',-8,2);
  const ix=lerp(500,660,eio(seg(lt,0.5,1.2))); $('km-it').setAttribute('transform',`translate(${ix},1560)`);
  popIn('km-tag',T,sc.s+0.6,L[1].s-0.2);
  torchAt('km-t',560,1100,700,.75); cam(el,555,1150,lerp(1.15,1.35,eio(seg(lt,0,d)))); }};

// 5. depot door — Kiyan counts behind it
SC.depot={fade:0.3,build(){ return `<div id="dp-w" class="abs" style="inset:0;filter:brightness(.55)">${depot('dp',{ad:1})}</div>`+tagBox('dp-tag','۰۱:۱۴ · انبار','#ffcf5a',250,58); },
 update(T,sc,el){ const L=linesOf('depot'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('dp-a')){ $('dp-fig').innerHTML=`<g id="dp-a" transform="translate(870,1990) scale(.98)">${person('dpa','aida')}</g>`; }
  setT('dpa-head',`translate(0,-920) rotate(${-8+Math.sin(T*.8)*2})`); look('dpa',-9,2); worried('dpa',1); lids('dpa',T,14); mouthAnim('dpa',T,'you',2.6);
  armRot('dpa',lerp(0,58,seg(lt,0.3,0.9)),0);
  $('dp-crack').setAttribute('opacity',.2+.25*talk(T,'kiyan')+.1*Math.sin(T*3));
  popIn('dp-tag',T,sc.s+0.2,L[0].e);
  cam(el,lerp(620,700,eio(seg(lt,0,d))),1150,lerp(1.05,1.3,eio(seg(lt,0,d)))); }};

// 6. radio close-up
SC.radio={fade:0.2,build(){ return `<div class="abs" style="inset:0;filter:brightness(.25) blur(8px)">${depot('rd')}</div><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="rd-w" transform="translate(540,1240) scale(1.7)">${walkie('rdw','CH 01')}</g></svg>`; },
 update(T,sc,el){ const lt=T-sc.s; const k=talk(T,'kemal'); setT('rdw-led',''); $('rdw-led').setAttribute('r',k>0?12:0);
  $('rdw-ch').setAttribute('fill',k>0?'#9dffc4':'#5dffa0');
  setT('rd-w',`translate(${540+Math.sin(T*1.3)*6},${1240+Math.sin(T*1.9)*5}) scale(${1.7+0.08*seg(lt,0,sc.e-sc.s)})`); }};

// 7. CCTV — the sleeper in the car wakes up
SC.cctv={fade:0.05,build(){ return `<div id="cc-a" class="abs" style="inset:0;filter:grayscale(1) contrast(1.15) brightness(.85)">${parking('cp')}</div><div id="cc-b" class="abs" style="inset:0;filter:grayscale(1) contrast(1.15) brightness(.8);opacity:0">${entrance('ce')}</div>`+cctvOverlay('cco','CAM 07','پارکینگ ۲-'); },
 update(T,sc,el){ const L=linesOf('cctv'), lt=T-sc.s; const sw=L[0].s-0.2;
  if(!$('cp-m')){ $('cp-fig').innerHTML=`<g id="cp-m">${person('cpm','turned')}</g>`; $('ce-out-fig').innerHTML=`<g transform="translate(560,1560) scale(.8)">${person('cem','turned')}</g>`; }
  const w=seg(lt,0.3,sw-sc.s); $('cp-m').setAttribute('transform',`translate(${lerp(420,700,w)},${lerp(1340,1280,w)+bob(T,1.1,6)}) scale(${lerp(.5,.42,w)})`); $('cp-m').style.opacity=lt>0.3?1:0; $('cp-head').style.opacity=lt>0.3?0:1;
  const b=T>=sw; $('cc-a').style.opacity=b?0:1; $('cc-b').style.opacity=b?1:0;
  const slam=sw+0.9; $('ce-crack').innerHTML=T>=slam?crackSVG(560,980,12,260)+palm(560,980,0.9,'#d8dde0'):''; $('ce-crack').setAttribute('opacity',T>=slam?1:0);
  const ts=Math.floor((b?(1*3600+22*60+31):(1*3600+21*60+58))+(T-(b?sw:sc.s))); const p2=n=>String(n).padStart(2,'0'); $('cco-ts').textContent=`${p2(Math.floor(ts/3600))}:${p2(Math.floor(ts%3600/60))}:${p2(ts%60)}`;
  $('cco-rec').style.opacity=Math.floor(T*2)%2?1:.2;
  const lab=$('cco').querySelector('div[style*="top:1520px"]'); lab.innerHTML=b?'ورودیِ پارکینگ · <span class="mono" style="font-family:Mono">CAM 04</span>':'پارکینگ ۲- · <span class="mono" style="font-family:Mono">CAM 07</span>';
  const [sx,sy]=shake(T,slam,0.5,12); el.style.transform=`translate(${sx}px,${sy}px)`; }};

// 8. dark corridor — it's coming
SC.dark={fade:0.3,build(){ return corridor('dk',{lz:520})+torch('dk-t'); },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('dk-m')){ $('dk-fig').innerHTML=adTotem(-250,600)+`<g id="dk-m">${person('dkm','turned')}</g>`; }
  const z=lerp(1700,850,seg(lt,0,d)); $('dk-m').setAttribute('transform',at(20,z)+` translate(0,${bob(T,0.9,10)})`); armRot('dkm',8,-8);
  corridorLights('dk',T,-100,'near'); for(let i=0;i<12;i++){ const L=$('dk-L'+i); if(L) L.style.opacity=.05; }
  const fx=540+Math.sin(T*.9)*40, fy=1000+Math.sin(T*1.4)*20; torchAt('dk-t',fx,fy,420,.93);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.1*eio(seg(lt,0,d))})`; }};

// 9. market — free energy drinks
SC.market={fade:0.3,build(){ return `<div class="abs" style="inset:0;filter:brightness(.75)">${aisle('mk',{banner:'ad'})}</div>`+tagBox('mk-tag','بیدار+ · مجانی','#5dffa0',820,66); },
 update(T,sc,el){ const L=linesOf('market'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('mk-m')){ $('mk-fig').innerHTML=`<g id="mk-h" transform="translate(190,1990) scale(.82)">${person('mkh','hatice')}</g><g id="mk-b" transform="translate(900,1990) scale(.86)">${person('mkb','bardia')}</g>
    <g id="mk-m" transform="translate(540,2010) scale(1.02)">${person('mkm','moradi')}<g id="mk-can" transform="translate(185,-470)">${can(0,0,1.3)}</g></g><g transform="translate(540,1880)">${drinkBox('mk-bx',1.1)}${can(-70,-100,.9)}${can(0,-104,.9)}${can(70,-100,.9)}</g>`; }
  armRot('mkm',0,lerp(0,-45,seg(lt,0.3,0.8))); setT('mk-can',`translate(${185+40*seg(lt,.3,.8)},${-470-110*eo(seg(lt,0.3,0.8))})`);
  mouthAnim('mkm',T,'moradi',2.6,1.3); lids('mkm',T,20); look('mkm',0,2); setT('mkm-br','rotate(-10 38 -32)');
  lids('mkh',T,21); worried('mkh',.7); look('mkh',8,-2); lids('mkb',T,22); look('mkb',-8,-2);
  popIn('mk-tag',T,sc.s+0.3,L[1].e);
  cam(el,540,1250,lerp(1.0,1.15,eio(seg(lt,0,d)))); }};

// 10. live — "it saves lives" (and something behind him)
SC.live={fade:0.2,build(){ return `<div class="abs" style="inset:0;filter:brightness(.6) blur(2px)">${aisle('lv',{banner:'ad'})}</div><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="lv-b" transform="translate(540,2700) scale(2.0)">${person('lvb','bardia')}<g transform="translate(-170,-430)">${can(0,0,1.1)}</g></g></svg>`+liveUI('lv-ui','۱۳٫۸ هزار'); },
 update(T,sc,el){ const lt=T-sc.s;
  if(!$('lv-m')){ $('lv-fig').innerHTML=`<g id="lv-m">${person('lvm','turned')}</g>`; }
  $('lv-m').setAttribute('transform',at(-60,lerp(1900,1500,seg(lt,0,sc.e-sc.s)))); $('lv-m').style.opacity=seg(lt,1.0,1.8)*0.9;
  setT('lv-b',`translate(${540+Math.sin(T*2.1)*14},${2700+Math.sin(T*3.3)*10}) scale(2.0) rotate(${Math.sin(T*1.7)*1.5})`);
  armRot('lvb',-50,null); mouthAnim('lvb',T,'bardia',3.2); lids('lvb',T,40); look('lvb',0,4);
  const t0=sc.s+0.2; chatUpdate('lv-ui',T,[[t0,'بخور بخور 🔥','sina.k'],[t0+0.7,'اسپانسرش کیه داداش؟','mahsa_96','#ffb0d0'],[t0+1.4,'چرا یواش حرف می‌زنه؟','arash.tv','#b9ffb0'],[t0+2.2,'پشتت یکی هست!!','nazi.r','#ff6b6b']]);
  $('lv-ui-v').textContent='👁 '+fa((13.8+lt*0.4).toFixed(1)).replace('.','٫')+' هزار'; }};

// 11. sugar — Hatice refuses
SC.sugar={fade:0.25,build(){ return `<div class="abs" style="inset:0;filter:brightness(.6)">${aisle('sg',{banner:'ad'})}</div>`; },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('sg-h')){ $('sg-fig').innerHTML=`<g id="sg-a" transform="translate(830,2000) scale(.95)">${person('sga','aida')}</g><g id="sg-h" transform="translate(400,2020) scale(1.05)">${person('sgh','hatice')}</g>`; }
  armRot('sgh',null,lerp(0,-75,seg(lt,0.3,0.7))); mouthAnim('sgh',T,'hatice',2.8); lids('sgh',T,24); worried('sgh',.8); look('sgh',6,0);
  lids('sga',T,25); look('sga',-8,0); worried('sga',.5);
  cam(el,lerp(450,420,eio(seg(lt,0,d))),1100,lerp(1.2,1.45,eio(seg(lt,0,d)))); }};

// 12. label — "trial product, not for sale"
SC.label={fade:0.15,build(){ return `<div class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 50%,#2a1e12,#070504)"></div><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="lb-g" transform="translate(540,960) scale(3.2)">${drinkBox('lb-b',1)}
   <rect x="-100" y="40" width="200" height="34" fill="#efe6d2"/><text x="0" y="62" text-anchor="middle" font-family="Vz" font-weight="900" font-size="15" fill="#7a1d1d">نمونه‌ی آزمایشی · فروش ممنوع</text>
   <circle id="lb-c" cx="0" cy="57" r="0" fill="none" stroke="#ff3b45" stroke-width="4"/></g></svg>`+tagBox('lb-tag','!','#ff3b45',360,90); },
 update(T,sc,el){ const lt=T-sc.s; const k=eio(seg(lt,0,1.2)); setT('lb-g',`translate(540,${lerp(960,760,k)}) scale(${lerp(2.6,3.6,k)})`);
  const c=$('lb-c'); const a=seg(lt,1.0,1.5); c.setAttribute('rx',0); c.setAttribute('r',a*118); c.setAttribute('transform',`scale(1,0.3)`); c.setAttribute('cy',57/0.3);
  c.style.opacity=a; popIn('lb-tag',T,sc.s+1.3); }};

// 13. aisle — it walks toward the group
SC.aisle={fade:0.15,build(){ return `<div class="abs" style="inset:0;filter:brightness(.5)">${aisle('al',{banner:'ad'})}</div>`+torch('al-t'); },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('al-m')){ $('al-fig').innerHTML=`<g id="al-m">${person('alm','turned')}</g>`; }
  const z=lerp(1900,700,eio(seg(lt,0,d))); $('al-m').setAttribute('transform',at(0,z)+` translate(0,${bob(T,0.9,10)})`); armRot('alm',6,-6);
  for(let i=0;i<8;i++){ const L=$('al-L'+i); if(L) L.style.opacity=hash(Math.floor(T*12)+i)>.3?1:.2; }
  torchAt('al-t',540,900,700,.6); }};

// 14. count — Kiyan is falling asleep; it reaches the door
SC.count={fade:0.3,build(){ return `<div class="abs" style="inset:0;filter:brightness(.4)">${depot('ct',{ad:1})}</div>`+torch('ct-t'); },
 update(T,sc,el){ const L=linesOf('count'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('ct-m')){ $('ct-fig').innerHTML=`<g id="ct-m">${person('ctm','turned')}</g><g id="ct-a" transform="translate(960,2000) scale(.9)">${person('cta','aida')}</g>`; }
  const x=lerp(-200,420,eio(seg(lt,0,d*0.85))); setT('ct-m',`translate(${x},${1980+bob(T,0.9,8)}) scale(.95)`); armRot('ctm',6,-6);
  lids('cta',T,26); worried('cta',1); look('cta',-9,0); armRot('cta',30,-20); setT('cta-m','scale(1,2.2)');
  const fade=1-seg(T,L[2].s,L[2].e+0.3); $('ct-crack').setAttribute('opacity',(.15+.25*talk(T,'kiyan')+.1)*fade);
  torchAt('ct-t',lerp(300,600,seg(lt,0,d)),1100,760,.7);
  cam(el,560,1150,lerp(1.0,1.15,eio(seg(lt,0,d)))); }};

// 15. door — "this time, I choose"
SC.door={fade:0.25,build(){ return `<div class="abs" style="inset:0;filter:brightness(.3) saturate(.7)">${depot('dr')}</div><div class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(160,10,25,.25),rgba(0,0,0,.6))"></div>`; },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('dr-a')){ $('dr-fig').innerHTML=`<g id="dr-m" transform="translate(470,1990) scale(.95)" opacity=".85">${person('drm',Object.assign({},CAST.turned,{back:1}))}</g><g id="dr-a" transform="translate(760,2600) scale(1.75)">${person('dra','aida')}</g>`; }
  mouthAnim('dra',T,'you',2.4); lids('dra',T,27); angry('dra',.5); look('dra',-4,0);
  setT('drm-head',`translate(0,-920) rotate(${Math.sin(T*2)*3})`);
  cam(el,700,1000,lerp(1.0,1.12,eio(seg(lt,0,d)))); }};

SC.choice=choiceScene('تبدیل‌شده پشتِ دره.','در رو<br>باز نکن','بذار بره تو،<br>قفلش کن','همه به خطر می‌افتن','کیان حتماً می‌میره');
SC.end=endScene('قسمتِ ۳');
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
