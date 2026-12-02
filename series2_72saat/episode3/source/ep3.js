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
