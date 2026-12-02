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
