// ===================== «۷۲ ساعتِ آخر» — قسمتِ ۱ =====================
window.HUD={from:'live',base:0,delay:0.2};
window.CAPTOP={alert:1500,live:1480};
const shake=(T,t0,dur=0.45,amp=14)=>{ const q=T-t0; if(q<0||q>dur) return [0,0]; const k=(1-q/dur)*amp; return [(hash(Math.floor(T*60))-.5)*2*k,(hash(Math.floor(T*60)+7)-.5)*2*k]; };
const bob=(T,f=2.2,a=10)=>Math.abs(Math.sin(T*f*Math.PI))*-a;

// 1. hook — corridor, 23:58, title
SC.hook={fade:0.01,build(){
  return corridor('h',{lz:520})+`<div id="h-clk" class="abs" style="top:300px;left:0;right:0;text-align:center;opacity:0"><span style="font-family:Mono;font-weight:800;font-size:120px;color:#ff4d55;text-shadow:0 0 30px #ff2d3a;background:rgba(10,4,6,.7);padding:10px 40px;border-radius:14px;border:3px solid #5a1a20">23<span id="h-col">:</span>58</span></div>`+seriesTitle('h-ttl','','');
 },
 update(T,sc,el){ const L=linesOf('hook'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('h-a')){ $('h-fig').innerHTML=adTotem(-250,560)+`<g id="h-a">${person('ha','aida')}</g>`; }
  const z=lerp(1700,1050,eio(seg(lt,0,d))); $('h-a').setAttribute('transform',at(-20,z)+` translate(0,${bob(T,1.6,14)})`);
  armRot('ha',Math.sin(T*1.6*Math.PI)*8,-Math.sin(T*1.6*Math.PI)*8); lids('ha',T,3);
  corridorLights('h',T,null,'near',0.02);
  popIn('h-clk',T,L[0].s-0.15,L[2].s-0.2); $('h-col').style.opacity=Math.floor(T*2)%2?1:.2;
  const tt=$('h-ttl'), a=seg(T,L[2].e+0.15,L[2].e+0.55); tt.style.opacity=a; tt.style.transform=`scale(${lerp(1.25,1,eo(a))})`;
  el.style.transformOrigin='540px 820px'; el.style.transform=`scale(${1+0.10*eio(seg(lt,0,d))})`;
  el.style.filter=`brightness(${1-0.45*a})`;
 }};

// 2. shop — bookshop counter, PA announcement
SC.shop={fade:0.25,build(){
  return bookshop('b')+`<div class="abs" style="top:250px;left:60px;right:60px;height:96px;background:#120607;border:3px solid #3a1418;border-radius:12px;overflow:hidden"><div id="b-tick" style="position:absolute;top:12px;white-space:nowrap;font-family:Lz;font-size:60px;color:#ff5a3a;text-shadow:0 0 18px #ff3a20">۲۳:۵۸ · پاساژ تعطیل می‌شود · لطفاً به سمت درهای خروج بروید · ۲۳:۵۸ · پاساژ تعطیل می‌شود ·</div></div>
  <svg class="abs" style="top:380px;left:840px" width="200" height="160" viewBox="0 0 200 160"><path d="M30,60 h30 l40,-34 v108 l-40,-34 h-30z" fill="#cfd6df"/><path id="b-w1" d="M120,50 q20,30 0,60" stroke="#cfd6df" stroke-width="8" fill="none" stroke-linecap="round"/><path id="b-w2" d="M140,34 q34,46 0,92" stroke="#cfd6df" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('b-a')){ $('b-fig').innerHTML=`<g id="b-a" transform="translate(500,2040) scale(1.12)">${person('ba','aida')}</g>`; }
  $('b-tick').style.left=(1000-((lt*170)%1900))+'px';
  const pa=talk(T,'pa'); $('b-w1').style.opacity=.3+pa*.7; $('b-w2').style.opacity=.2+pa*.8;
  const up=eo(seg(lt,0.5,0.9)); look('ba',lerp(0,10,up),lerp(0,-6,up)); worried('ba',up*.7); lids('ba',T,5);
  setT('ba-head',`translate(0,-920) rotate(${lerp(0,6,up)})`); armRot('ba',-10,lerp(0,-18,seg(lt,0,0.6)));
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`;
 }};

// 3. locked — lights die, she's alone
SC.locked={fade:0.2,build(){ return corridor('k',{lz:520})+`<div id="k-dk" class="abs" style="inset:0;background:#000;opacity:0"></div>`; },
 update(T,sc,el){ const L=linesOf('locked'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('k-a')){ $('k-fig').innerHTML=adTotem(-250,560)+`<g id="k-a">${person('ka','aida')}</g>`; }
  $('k-a').setAttribute('transform',at(30,430));
  corridorLights('k',T,sc.s+0.15,'far');
  $('k-dk').style.opacity=0.55*seg(lt,0.2,2.3);
  const sh=Math.sin(T*9)*(T>L[0].s&&T<L[0].e?7:0); setT('ka-head',`translate(0,-920) rotate(${sh})`);
  look('ka',Math.sin(lt*2.2)*7,0); worried('ka',1); lids('ka',T,7); mouthAnim('ka',T,'you',3);
  armRot('ka',lerp(0,25,seg(lt,1,1.4)),lerp(0,-25,seg(lt,1,1.4)));
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.0+0.18*eio(seg(lt,0,d))}) translateY(${lerp(0,-40,eio(seg(lt,0,d)))}px)`;
 }};

// 4. alert — emergency message
SC.alert={fade:0.08,build(){
  return `<div id="al-bg" style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#4a0a10 0%,#120204 60%,#050102 100%)"></div>
  <div class="abs" style="left:110px;top:380px;width:860px;height:1300px;border-radius:80px;background:#0b0d12;border:6px solid #2a2f3a;box-shadow:0 40px 120px rgba(0,0,0,.7)"></div>
  ${alertCard('al-c')}`; },
 update(T,sc,el){ const L=linesOf('alert'), lt=T-sc.s;
  const pul=.6+.4*Math.abs(Math.sin(T*4)); $('al-bg').style.opacity=pul;
  const c=$('al-c'), a=seg(lt,0.05,0.35); const [sx,sy]=shake(T,sc.s,0.7,10);
  c.style.opacity=a; c.style.transform=`translate(${sx}px,${sy}px) scale(${lerp(.85,1,backOut(a))})`;
  const s=$('al-c-sl'); const b=seg(T,L[2].s-0.05,L[2].s+0.2); s.style.fontSize=(56+30*b)+'px'; s.style.textShadow=`0 0 ${30*b}px #ff2030`;
 }};

// 5. glass — a man outside the entrance
SC.glass={fade:0.25,build(){ return entrance('g'); },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('g-m')){ $('g-out-fig').innerHTML=`<g id="g-m" transform="translate(720,1560) scale(.82)">${person('gm',Object.assign({},CAST.turned,{back:1}))}</g>`;
    $('g-fig').innerHTML=`<g transform="translate(250,2420) scale(1.45)">${person('ga',Object.assign({},CAST.aida,{back:1}))}</g>`; }
  $('g-rain').innerHTML=rain(T,90,120,960,360,1600);
  setT('gm-head',`translate(0,-920) rotate(${Math.sin(T*1.3)*2})`);
  setT('ga-head',`translate(0,-920) rotate(${lerp(0,-6,seg(lt,0.5,1.2))})`);
  el.style.transformOrigin='700px 900px'; el.style.transform=`scale(${1+0.12*eio(seg(lt,0,d))})`;
 }};

// 6. turn — jump scare: he turns, slams the glass
SC.turn={fade:0.01,build(){ return entrance('t')+`<div id="t-red" class="abs" style="inset:0;background:#c3101e;mix-blend-mode:multiply;opacity:0"></div>`; },
 update(T,sc,el){ const lt=T-sc.s;
  if(!$('t-m')){ $('t-out-fig').innerHTML=`<g id="t-m" transform="translate(720,1560) scale(.82)">${person('tm','turned')}</g>`; }
  $('t-rain').innerHTML=rain(T,90,120,960,360,1600,4);
  const slam=sc.s+0.55;
  const hit=T>=slam; $('t-crack').innerHTML= hit? crackSVG(560,1010,13,300)+palm(560,1010,1.0,'#c8d1d6') : '';
  $('t-crack').setAttribute('opacity', hit?1:0);
  const g=.8+.2*Math.sin(T*20); setT('tm-el',`scale(${1+0.15*g},${1})`); setT('tm-er',`scale(${1+0.15*g},${1})`);
  setT('tm-m',`scale(1.2,${1+1.5*seg(lt,0.3,0.6)})`); setT('tm-head',`translate(0,-920) rotate(${hit?-4:0})`);
  const [sx,sy]=shake(T,slam,0.6,26);
  const z=lerp(1.0,2.5,eo(seg(lt,0,0.35)));
  cam(el,720,820,z); el.style.transform+=` translate(${sx}px,${sy}px)`;
  $('t-red').style.opacity=hit?0.55*(1-seg(T,slam,slam+0.8)):0;
 }};

// 7. panic — alarm, everyone runs
SC.panic={fade:0.01,build(){ return facade('p',{esc:1,adSign:1})+tagBox('p-tag','آژیر!','#ff3b45',300,90)+`<div id="p-red" class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 30%,rgba(255,20,40,.55),rgba(120,0,10,.35));mix-blend-mode:screen"></div>`; },
 update(T,sc,el){ const lt=T-sc.s;
  if(!$('p-b')){ $('p-fig').innerHTML=`<g id="p-h">${person('ph','hatice')}</g><g id="p-e">${person('pe','elnaz')}</g><g id="p-b">${person('pb','bardia')}</g>`; }
  const run=(id,x0,x1,y,s,sp,ph)=>{ const x=lerp(x0,x1,seg(lt,0,2.6)); setT(id,`translate(${x},${y+bob(T*sp,1.5,22)}) scale(${s}) rotate(${6})`); armRot(id.replace('p-','p'),Math.sin(T*9+ph)*35,-Math.sin(T*9+ph)*35); };
  run('p-b',-150,1300,1820,.62,1.6,0); run('p-e',-420,1150,1760,.58,1.5,1); run('p-h',-120,720,1700,.52,1.0,2);
  ['pb','pe','ph'].forEach((k,i)=>{ worried(k,1); lids(k,T,i+20); setT(k+'-m','scale(1.3,4)'); });
  const st=Math.floor(T*5)%2; $('p-red').style.opacity=st?0.85:0.2;
  popIn('p-tag',T,sc.s+0.05); $('p-tag').style.filter=`brightness(${st?1.3:.7})`;
  const [sx,sy]=shake(T,sc.s,0.5,10); el.style.transform=`translate(${sx}px,${sy}px)`;
 }};

// 8. power — the lights die
SC.power={fade:0.01,build(){ return `<div id="q-w" class="abs" style="inset:0">${facade('q',{esc:1,adSign:1})}</div>`+tagBox('q-tag','برق قطع شد','#ffcf5a',300,84)+`<div id="q-g" class="abs" style="left:60px;top:420px;width:240px;height:200px;background:radial-gradient(ellipse,rgba(40,255,130,.35),rgba(0,0,0,0) 70%)"></div>`; },
 update(T,sc,el){ const lt=T-sc.s; const off=lt>0.35; const fl=lt>0.15&&lt<0.35?(Math.floor(T*30)%2):1;
  $('q-w').style.filter=`brightness(${off?0.16:(fl?1:.4)})`; $('q-g').style.opacity=off?1:0;
  popIn('q-tag',T,sc.s+0.45);
 }};

// 9. kemal — the guard takes charge
SC.kemal={fade:0.2,build(){ return `<div id="m-w" class="abs" style="inset:0;filter:brightness(.3)">${facade('m',{esc:1,adSign:1})}</div>`+torch('m-t')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><path id="m-beam" d="M0,0" fill="rgba(255,240,200,.16)"/></svg>`; },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('m-k')){ $('m-fig').innerHTML=`<g id="m-k" transform="translate(560,1960) scale(1.08)">${person('mk','kemal')}<g transform="translate(-180,-420)"><rect x="-22" y="-60" width="44" height="90" rx="10" fill="#2a2f38"/><rect x="-26" y="-74" width="52" height="20" rx="6" fill="#ffe9b0"/></g></g>`; }
  armRot('mk',lerp(0,-62,seg(lt,0,.4)),0); angry('mk',1); lids('mk',T,9); mouthAnim('mk',T,'kemal',3.4);
  setT('mk-head',`translate(0,-920) rotate(${Math.sin(T*1.1)*2})`);
  torchAt('m-t',560,960,520,.88);
  const sw=Math.sin(T*.9)*120; $('m-beam').setAttribute('d',`M${560-180*1.08+30},${1960-494*1.08} L${-200+sw},${300} L${240+sw},${200}Z`);
  const [cx,cy,cz]=[560,1000,lerp(1.0,1.25,eio(seg(lt,0,d)))]; cam(el,cx,cy,cz);
 }};

// 10. group — six people inside
SC.group={fade:0.25,build(){ return `<div class="abs" style="inset:0;filter:brightness(.42) saturate(.8)">${facade('g2',{esc:0,adSign:1})}</div>`+tagBox('g2-tag','داخل: ۶ نفر','#ffcf5a',250,72)+`<div class="abs" style="inset:0;background:radial-gradient(ellipse at 50% 70%,rgba(0,0,0,0) 30%,rgba(0,0,0,.6))"></div>`; },
 update(T,sc,el){ const L=linesOf('group'), lt=T-sc.s;
  const C=[['moradi',120],['elnaz',290],['aida',460],['kemal',630],['bardia',800],['hatice',965]];
  if(!$('g2-p0')){ $('g2-fig').innerHTML=C.map((c,i)=>`<g id="g2-p${i}" transform="translate(${c[1]},${1830+(i%2)*25}) scale(.5)">${person('gp'+i,c[0])}</g>`).join(''); }
  C.forEach((c,i)=>{ lids('gp'+i,T,30+i); worried('gp'+i,c[0]==='moradi'?0:0.8); look('gp'+i,c[0]==='hatice'?0:(i<5?6:-6),0); });
  mouthAnim('gp5',T,'hatice',3);
  popIn('g2-tag',T,sc.s+0.2,L[0].s-0.2);
  const k=eio(seg(T,L[0].s-0.5,L[0].s+0.4)); cam(el,lerp(540,900,k),lerp(1400,1480,k),lerp(1.0,2.1,k));
 }};

// 11. live — Bardia streams
SC.live={fade:0.15,build(){ return `<div class="abs" style="inset:0;filter:brightness(.35) blur(3px)">${facade('l',{esc:1,adSign:1})}</div><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="l-b" transform="translate(540,2700) scale(2.0)">${person('lb','bardia')}</g></svg>`+liveUI('l-ui','۳٫۴ هزار'); },
 update(T,sc,el){ const lt=T-sc.s;
  setT('l-b',`translate(${540+Math.sin(T*2.1)*14},${2700+Math.sin(T*3.3)*10}) scale(2.0) rotate(${Math.sin(T*1.7)*1.5})`);
  mouthAnim('lb',T,'bardia',3.6); lids('lb',T,40); worried('lb',.6); look('lb',0,4);
  const t0=sc.s+0.3; chatUpdate('l-ui',T,[[t0,'شوخیه؟؟','sina.k'],[t0+0.8,'کجایین داداش؟','mahsa_96','#ffb0d0'],[t0+1.6,'اخبار داره کرکره‌ها رو نشون می‌ده 😨','arash.tv','#b9ffb0'],[t0+2.4,'نخوابیدددد!!','nazi.r','#ff9a9a']]);
  $('l-ui-v').textContent='👁 '+fa((3.4+lt*0.21).toFixed(1)).replace('.','٫')+' هزار';
 }};

// 12. moradi — the man with the box
function drinkBox(id,s=1){ return `<g id="${id}" transform="scale(${s})"><rect x="-120" y="-90" width="240" height="180" rx="8" fill="#a0723f"/><path d="M-120,-90 L-100,-120 H100 L120,-90Z" fill="#b8854c"/><rect x="-90" y="-40" width="180" height="70" rx="6" fill="#0d1a12"/><text x="0" y="10" text-anchor="middle" font-family="Lz" font-size="46" fill="#3dff8a" style="filter:drop-shadow(0 0 8px #3dff8a)">بیدار+</text><path d="M-120,-20 h240" stroke="#7a5530" stroke-width="6" opacity=".5"/></g>`; }
SC.moradi={fade:0.2,build(){ return `<div class="abs" style="inset:0;filter:brightness(.42)">${facade('o',{esc:1,adSign:1})}</div>`+torch('o-t'); },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('o-m')){ $('o-fig').innerHTML=`<g id="o-m">${person('om','moradi')}<g transform="translate(-200,-430)">${drinkBox('o-bx',.9)}</g></g>`; }
  const x=lerp(820,560,eo(seg(lt,0,1.1))); setT('o-m',`translate(${x},${1980+bob(T*(lt<1.1?1:0),1.4,12)}) scale(1.08)`);
  armRot('om',-40,0); lids('om',T,44); mouthAnim('om',T,'moradi',2.6,1.3); setT('om-bl','translate(0,-4)'); setT('om-br','rotate(-10 38 -32)');
  setT('om-head',`translate(0,-920) rotate(${lerp(0,-5,seg(lt,0.8,1.3))})`); look('om',-4,0);
  torchAt('o-t',x,1000,640,.78);
  cam(el,x,1050,lerp(1.05,1.3,eio(seg(lt,0,d))));
 }};

// 13. toy — there's a child here
SC.toy={fade:0.2,build(){ return `<div class="abs" style="inset:0;filter:brightness(.62)">${toyshop('y',{ad:1})}</div>`+torch('y-t'); },
 update(T,sc,el){ const L=linesOf('toy'), lt=T-sc.s, d=sc.e-sc.s;
  if(!$('y-k')){ $('y-front').innerHTML=`<g id="y-k" transform="translate(540,1450) scale(.9)">${kidSleep('yk')}</g>`;
    $('y-fig').innerHTML=`<g id="y-e" transform="translate(930,1980) scale(.95)">${person('ye','elnaz')}</g>`; }
  setT('yk-head',`translate(0,${Math.sin(T*1.3)*4})`);
  const pt=eo(seg(T,L[0].s-0.3,L[0].s)); armRot('ye',0,lerp(0,95,pt)); worried('ye',1); lids('ye',T,50); mouthAnim('ye',T,'elnaz',3.4); look('ye',-8,4);
  torchAt('y-t',lerp(900,540,eo(seg(lt,0,1))),lerp(900,1250,eo(seg(lt,0,1))),520,.8);
  const k=eio(seg(T,L[0].e,sc.e)); cam(el,lerp(600,540,k),lerp(1150,1250,k),lerp(1.0,1.9,k));
 }};

// 14. risk — Kemal decides
SC.risk={fade:0.25,build(){ return `<div class="abs" style="inset:0;filter:brightness(.25)">${facade('r',{esc:0,adSign:1})}</div>`+torch('r-t'); },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s;
  if(!$('r-k')){ $('r-fig').innerHTML=`<g id="r-k" transform="translate(540,2000) scale(1.1)">${person('rk','kemal')}<g transform="translate(180,-400)" id="r-keys"><circle r="22" fill="none" stroke="#c9b26a" stroke-width="7"/><rect x="-6" y="16" width="12" height="60" rx="4" fill="#c9b26a"/><rect x="14" y="10" width="10" height="50" rx="4" fill="#a8a8a8" transform="rotate(20)"/></g></g>`; }
  angry('rk',.6); lids('rk',T,60); mouthAnim('rk',T,'kemal',2.6); look('rk',-6,2);
  setT('r-keys',`translate(180,-400) rotate(${Math.sin(T*6)*8})`);
  torchAt('r-t',540,960,480,.9);
  cam(el,540,1000,lerp(1.4,1.9,eio(seg(lt,0,d))));
 }};

// 15–16. choice + end
SC.choice=choiceScene('بچه خوابیده.','پیشش<br>بمون','تو انبار<br>حبسش کن','از گروه جدا می‌شی','دیگه بهت اعتماد نمی‌کنه');
SC.end=endScene('قسمتِ ۲');
