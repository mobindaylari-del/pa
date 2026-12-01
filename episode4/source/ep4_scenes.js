// ===================== EPISODE 4 SCENES =====================
function noticeBoardAd(x,y,s=1){
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${250*s}px;height:${330*s}px;background:#a9794a;border:${10*s}px solid #6e4a2a;border-radius:${6*s}px;box-shadow:0 10px 30px rgba(0,0,0,.25)">
    <div style="position:absolute;top:${6*s}px;left:0;right:0;text-align:center;font-family:Vz;font-weight:900;font-size:${20*s}px;color:#3a2410">تابلوی اعلانات</div>
    <div style="position:absolute;top:${40*s}px;right:${14*s}px;width:${90*s}px;height:${80*s}px;background:#fff;transform:rotate(3deg);font-family:Vz;font-size:${11*s}px;font-weight:700;color:#333;padding:${6*s}px;line-height:1.5">شارژ ساختمان<br>آذر ماه</div>
    <div style="position:absolute;top:${48*s}px;left:${14*s}px;width:${100*s}px;height:${70*s}px;background:#f3ecd7;transform:rotate(-4deg);font-family:Vz;font-size:${11*s}px;font-weight:700;color:#333;padding:${6*s}px;line-height:1.5">قطعی آب<br>پنج‌شنبه</div>
    ${adPanel(`left:${14*s}px;right:${14*s}px;top:${140*s}px;height:${160*s}px;transform:rotate(-1.5deg)`,0.62*s)}
    <div style="position:absolute;top:${132*s}px;left:${50*s}%;width:${14*s}px;height:${14*s}px;border-radius:50%;background:#d23b3b"></div></div>`;
}
function phoneInHand(x,y,s=1){ return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-26" y="-60" width="52" height="104" rx="10" fill="#111"/><rect x="-21" y="-52" width="42" height="86" rx="6" fill="#2a3f66"/><ellipse cx="0" cy="56" rx="34" ry="28" fill="#c99572"/></g>`; }
const pop4=(id,t0,T)=>{const e=$(id); if(!e) return; const k=seg(T,t0,t0+0.28); e.style.opacity=k; e.style.transform=`translateY(${(1-eo(k))*40}px) scale(${lerp(.9,1,backOut(k))})`;};

// 1. vote
SC.vote={fade:0.01,build(){
  return hallNum('h4a','۸')+noticeBoardAd(30,520,1.2)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g transform="translate(720,1760) scale(.92)">${man('b4a')}</g>
   <g transform="translate(250,2150) scale(1.15)">${heroBack('h4b')}</g></svg>`+voteCard('v4c',85,'گفتن: راستشو بگو','#5fa8ff');
 },
 update(T,sc,el){
  const L=linesOf('vote'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('h4a',T); const V=window.VOTE4||85;
  const c=$('v4c'), a=seg(lt,0.05,0.45), o=1-seg(T,L[1].s-0.4,L[1].s-0.1); c.style.opacity=a*o; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v4c-n').textContent='٪'+fa(n); $('v4c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const m=talk(T,'behrouz'); setT('b4a-m',`scale(1,${1+m*3.4})`); const b=blink(T,111,2.9); setT('b4a-el',`scale(1,${b})`); setT('b4a-er',`scale(1,${b})`);
  setT('h4b-head',`translate(0,-935) rotate(${wob(T,.3,1)*1.5+ (talk(T,'you')>0?3:0)})`);
  el.style.transformOrigin='600px 1000px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

// 2. recap (sepia memories)
SC.recap={fade:0.3,build(){
  let bricks=''; for(let r=0;r<22;r++)for(let c=0;c<8;c++) bricks+=`<rect x="${(r%2?-70:0)+c*140}" y="${r*44}" width="134" height="40" fill="${['#3a2c25','#34271f','#3f3028'][(r*3+c)%3]}"/>`;
  let bars=''; for(let i=0;i<11;i++) bars+=`<rect x="${250+i*56}" y="720" width="14" height="380" fill="#2b2b2b"/>`;
  const st=stairsLight('rc2').replace('</svg>',`${[[540,1700,180],[560,1450,180],[530,1250,180],[548,1100,180]].map(([x,y,r],i)=>footprint(x+(i%2?24:-24),y,r,lerp(1.2,.5,i/3),.85)).join('')}</svg>`);
  return `<div id="rc-a" style="position:absolute;inset:0">${roomDoorSVG('rc1')}</div>
  <div id="rc-b" style="position:absolute;inset:0;opacity:0">${st}</div>
  <div id="rc-c" style="position:absolute;inset:0;opacity:0"><svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#0d0b0a"/>${bricks}
    <rect x="0" y="1260" width="1080" height="660" fill="#2a2724"/><rect x="230" y="700" width="620" height="420" fill="#0a0806"/>
    <rect x="250" y="720" width="300" height="380" fill="#d9d3c3"/><rect x="550" y="720" width="280" height="380" fill="#b58c5a"/>${bars}
    <g transform="translate(560,1560)">${catScared('rc3c')}</g></svg></div>
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 45%,rgba(0,0,0,.7) 100%)"></div>
  <div class="abs" style="top:250px;left:0;right:0;text-align:center"><span class="badge" style="border-color:#e8d9b5;color:#e8d9b5">دیشب‌ها</span></div>`;
 },
 update(T,sc,el){
  const L=linesOf('recap'), lt=T-sc.s;
  $('rc-b').style.opacity=seg(T,L[1].s-0.3,L[1].s); $('rc-c').style.opacity=seg(T,L[2].s-0.3,L[2].s);
  doorUpdate('rc1',T,1,1);
  el.style.filter='sepia(.75) brightness(.85) contrast(1.05)';
  el.style.transform=`scale(${1.04+0.04*Math.sin(lt*0.6)})`;
 }};

// 3. dad
SC.dad={fade:0.08,build(){
  return stairsLight('d4')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2380) scale(1.5)">${man('b4d')}</g></svg>
   <div class="ttl" id="d4-t1" style="top:300px;font-size:112px;color:#fff">بابام</div>
   <div class="ttl box" id="d4-t2" style="top:440px;font-size:120px">نرفته ولایت.</div>`;
 },
 update(T,sc,el){ const L=linesOf('dad'), lt=T-sc.s, d=sc.e-sc.s;
  const m=talk(T,'behrouz'); setT('b4d-m',`scale(1.1,${1+m*3.6})`); setT('b4d-bl','translate(0,4) rotate(14 -50 -40)'); setT('b4d-br','translate(0,4) rotate(-14 50 -40)');
  const b=blink(T,113,3.2); setT('b4d-el',`scale(1,${b*.8})`); setT('b4d-er',`scale(1,${b*.8})`);
  pop4('d4-t1',L[0].s,T); pop4('d4-t2',L[0].s+0.5,T);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.08*eio(seg(lt,0,d))})`; }};

// 4. knock at the basement door
SC.knock4={fade:0.3,build(){
  return basementBG('k4')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(230,1990) scale(1.0)" style="filter:brightness(.75)">${man('b4k')}</g></svg>
   <div class="ttl" id="k4-t1" style="top:300px;font-size:120px;color:#fff">تق‌تق</div>
   <div class="ttl box" id="k4-t2" style="top:440px;font-size:124px">قطع شد.</div>`;
 },
 update(T,sc,el){ const L=linesOf('knock4'), lt=T-sc.s, d=sc.e-sc.s;
  const m=talk(T,'behrouz'); setT('b4k-m',`scale(1,${1+m*3.2})`); setT('b4k-head',`translate(0,-940) rotate(6)`);
  const fl=.6+.4*Math.abs(wob(T,3,5)); $('k4crack').style.opacity=fl; $('k4crack2').style.opacity=fl; $('k4poolE').style.opacity=fl;
  pop4('k4-t1',L[1].e+0.4,T); pop4('k4-t2',L[1].e+0.8,T);
  el.style.transformOrigin='600px 1100px'; el.style.transform=`scale(${1+0.1*eio(seg(lt,0,d))})`; }};

// 5. Mahin furious + trust meter
SC.mahin={fade:0.06,build(){
  return hallNum('h4m','۵')+`<div id="m4-red" style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 30%,rgba(140,0,10,.5) 100%);opacity:0"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(560,2080) scale(1.3)">${lady('l9')}</g></svg>
   <div id="m4-card" class="card" style="left:70px;right:70px;top:230px;height:190px;background:rgba(14,18,28,.9);border:2px solid rgba(255,80,80,.35);padding:22px 40px">
    <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:32px;font-weight:900;color:#fff">اعتمادِ مهین خانم</span><span id="m4-n" style="font-family:Lz;font-size:84px;color:#ff5a5a">▼ ٪۴۱</span></div>
    <div style="height:16px;border-radius:9px;overflow:hidden;background:#2a303c;margin-top:10px"><div id="m4-b" style="height:100%;width:41%;background:linear-gradient(90deg,#ff5a5a,#f5a524)"></div></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('mahin'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('h4m',T);
  const m=talk(T,'landlady'); setT('l9-m',`scale(1.15,${1+m*3.8})`); const b=blink(T,115,3.8)*0.5; setT('l9-el',`scale(1,${b})`); setT('l9-er',`scale(1,${b})`);
  $('m4-red').style.opacity=eio(seg(lt,0,d));
  const c=$('m4-card'), a=seg(T,L[1].s-0.2,L[1].s+0.2); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-40}px)`;
  const v=Math.round(lerp(41,18,eio(seg(T,L[1].s,L[1].e+0.3)))); $('m4-n').textContent='▼ ٪'+fa(v); $('m4-b').style.width=v+'%';
  const k=T-L[1].s; const s2=k>0&&k<0.5?(1-k/0.5)*12:0;
  el.style.transformOrigin='560px 900px'; el.style.transform=`scale(${1+0.14*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*30))-.5)*s2}px,0)`; }};

// 6. locksmith call (stair-wall sticker ad)
SC.locksmith={fade:0.3,build(){
  return stairsLight('ls4')+stickerAd(700,560,5,1.45)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(420,2300) scale(1.35)">${man('b4l')}${phoneInHand(118,-930,1.2)}</g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s; const m=talk(T,'behrouz'); setT('b4l-m',`scale(1,${1+m*3.4})`); setT('b4l-head',`translate(0,-940) rotate(4)`);
  const b=blink(T,117,2.6); setT('b4l-el',`scale(1,${b})`); setT('b4l-er',`scale(1,${b})`);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 7. two hours later — the padlock is cut
SC.cut={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#22363a 0%,#0a0f12 70%)"></div>
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <rect x="380" y="560" width="70" height="300" rx="8" fill="#8d9196"/>
   <g id="ct-shackle" transform="translate(540,900)"><path d="M-104,-40 v-104 a104,104 0 0 1 208,0 v104" stroke="#b9bcc2" stroke-width="40" fill="none"/></g>
   <g id="ct-body" transform="translate(540,900)"><rect x="-160" y="-48" width="320" height="264" rx="40" fill="#d39b2e"/><rect x="-160" y="-48" width="320" height="56" rx="24" fill="#e7b54a"/><circle cx="0" cy="72" r="32" fill="#5a3d0b"/><rect x="-12" y="80" width="24" height="72" fill="#5a3d0b"/></g>
   <g id="ct-jl"><path d="M-400,640 L620,770 L620,830 L-400,760Z" fill="#2b2b2b"/><path d="M560,770 L660,790 L640,830 L560,830Z" fill="#555"/></g>
   <g id="ct-jr"><path d="M1480,640 L460,770 L460,830 L1480,760Z" fill="#2b2b2b"/><path d="M520,770 L420,790 L440,830 L520,830Z" fill="#555"/></g>
  </svg>
  <div class="abs" style="top:250px;left:0;right:0;text-align:center"><span class="badge">دو ساعت بعد</span></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s;
  const j=eio(seg(lt,0.5,1.3)); setT('ct-jl',`translate(${lerp(-500,0,j)},0)`); setT('ct-jr',`translate(${lerp(500,0,j)},0)`);
  const snap=seg(lt,1.45,2.3);
  setT('ct-shackle',`translate(${540+snap*120},${900-snap*60+snap*snap*900}) rotate(${snap*70})`);
  setT('ct-body',`translate(540,${900+snap*snap*1300}) rotate(${-snap*25})`);
  const sh=lt-1.45; const s2=sh>0&&sh<0.3?(1-sh/0.3)*16:0;
  el.style.transform=`translate(${(hash(Math.floor(T*30))-.5)*s2}px,${(hash(Math.floor(T*30)+1)-.5)*s2}px)`; }};

// 8. the empty room
SC.room={fade:0.35,build(){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs><radialGradient id="rm4l" cx=".5" cy=".2" r=".8"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="#2a2420"/><rect y="1380" width="1080" height="540" fill="#1e1915"/>
   ${Array.from({length:30},(_,i)=>`<ellipse cx="${hash(i)*1080}" cy="${200+hash(i+3)*1100}" rx="${30+hash(i+5)*80}" ry="${10+hash(i+7)*30}" fill="#1f1a17" opacity=".5"/>`).join('')}
   <g transform="translate(620,360)"><rect x="-150" y="0" width="190" height="240" fill="#6e4a2a"/><rect x="-136" y="14" width="162" height="212" fill="#c9b08a"/><circle cx="-80" cy="90" r="26" fill="#6b5a48"/><circle cx="-30" cy="96" r="24" fill="#6b5a48"/><path d="M-110,226 q30,-80 60,-80 q30,0 50,80Z" fill="#5a4a3a"/><text x="-55" y="250" font-family="Vz" font-size="22" font-weight="800" fill="#e8d9b5" text-anchor="middle">۱۳۶۰</text></g>
   <g transform="translate(860,420) rotate(4)"><rect x="-110" y="0" width="200" height="150" fill="#6e4a2a"/><rect x="-98" y="12" width="176" height="126" fill="#bfae90"/><rect x="-80" y="40" width="140" height="90" fill="#8a7a62"/><path d="M-80,40 h140 M-40,40 v90 M0,40 v90 M40,40 v90" stroke="#bfae90" stroke-width="4"/></g>
   <rect width="1080" height="1920" fill="url(#rm4l)"/>
   <path d="M540,0 v230" stroke="#111" stroke-width="5"/><ellipse cx="540" cy="250" rx="20" ry="24" fill="#ffe6b0"/>
   <g transform="translate(540,1520)"><rect x="-560" y="-30" width="1120" height="220" fill="#7a1f24"/><path d="M-520,10 h1040 M-520,150 h1040" stroke="#c9a24a" stroke-width="8" stroke-dasharray="20 14"/></g>
   <g transform="translate(470,1330)"><rect x="-300" y="-40" width="600" height="160" rx="14" fill="#3b3f4a"/><rect x="-310" y="-200" width="22" height="330" fill="#555"/><rect x="288" y="-150" width="22" height="280" fill="#555"/>
    <rect x="-286" y="-70" width="572" height="70" rx="20" fill="#e8e2d6"/><ellipse cx="-200" cy="-80" rx="90" ry="40" fill="#fff"/>
    <path d="M-120,-70 C-40,-110 120,-40 286,-80 L286,-10 L-120,-10Z" fill="#6c7a8c"/></g>
   <g id="rm-heat" opacity="0">${[0,1,2].map(i=>`<path d="M${300+i*90},1180 q20,-40 0,-80 q-20,-40 0,-80 q20,-40 0,-80" stroke="#ffd9a0" stroke-width="6" fill="none" opacity=".5"/>`).join('')}</g>
   <g transform="translate(880,1350)"><rect x="-70" y="-120" width="140" height="120" fill="#5a3d2b"/><rect x="-40" y="-170" width="22" height="50" rx="6" fill="#d9d4c6"/><rect x="6" y="-160" width="26" height="40" rx="6" fill="#b44"/></g>
   <g transform="translate(160,1500) rotate(-20) scale(.5)">${slipper('rms')}</g></svg>
  <div class="ttl" id="rm-t1" style="top:740px;font-size:120px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.9)">اتاق</div>
  <div class="ttl box" id="rm-t2" style="top:880px;font-size:124px">خالی بود.</div>`;
 },
 update(T,sc,el){ const L=linesOf('room'), lt=T-sc.s, d=sc.e-sc.s;
  pop4('rm-t1',L[0].s,T); pop4('rm-t2',L[0].s+0.35,T);
  const h=seg(T,L[1].s,L[1].s+0.6)*(.6+.4*Math.sin(T*3)); $('rm-heat').setAttribute('opacity',h); setT('rm-heat',`translate(0,${-((T*40)%40)})`);
  const pan=eio(seg(T,L[1].e,sc.e));
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))+0.25*pan}) translate(${-pan*120}px,${pan*260}px)`; }};

// 9. the phone call
SC.call={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:blur(5px) brightness(.55);transform:scale(1.15)">${stairsLight('cl4')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2330) scale(1.45)">${man('b4c')}${phoneInHand(118,-930,1.2)}</g></svg>
   <div class="abs" style="top:250px;left:0;right:0;text-align:center"><span class="badge" style="border-color:#b9a6ff;color:#b9a6ff">تماس تلفنی</span></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s; const m=talk(T,'behrouz'); setT('b4c-m',`scale(1,${1+m*3.4})`);
  const ph=talk(T,'phone')>0; setT('b4c-head',`translate(0,-940) rotate(${ph?6:3})`);
  const b=blink(T,119,2.3); setT('b4c-el',`translate(${ph?-4:4},0) scale(1,${b})`); setT('b4c-er',`translate(${ph?-4:4},0) scale(1,${b})`);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 10. where did she take him
SC.where={fade:0.06,build(){
  return stairsLight('wh4')+`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 35%,rgba(110,0,10,.45) 100%)"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2520) scale(1.75)">${man('b4w')}</g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const m=talk(T,'behrouz'); setT('b4w-m',`scale(1.1,${1+m*3.8})`);
  setT('b4w-bl','translate(0,6) rotate(16 -50 -40)'); setT('b4w-br','translate(0,6) rotate(-16 50 -40)'); setT('b4w-el','scale(1,.75)'); setT('b4w-er','scale(1,.75)');
  el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.12*eio(seg(lt,0,d))})`; }};

// 11. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:112px;line-height:1.2">طرفِ کی هستی؟</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','کمک به<br>بهروز','#f5a524','c-a')}${doorCard('ب','محافظت از<br>مهین خانم','#5fa8ff','c-b')}
  </div>
  <div id="c-foot" class="abs" style="top:1190px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s; const L=linesOf('choice');
  const h=$('c-head'), a1=seg(lt,0.05,0.4); h.style.opacity=a1; h.style.transform=`scale(${lerp(1.25,1,eo(a1))})`;
  const da=$('c-a'), db=$('c-b'); const a2=seg(lt,0.2,0.6), a3=seg(lt,0.3,0.7);
  const hiA = T>=L[0].s-0.1 && T<L[1].s-0.1 ? 1 : 0, hiB = T>=L[1].s-0.1 && T<L[2].s-0.1 ? 1:0, both=T>=L[2].s-0.1?1:0;
  const pul=.5+.5*Math.sin(T*5);
  const fA=hiA?1:(hiB?0.35:(both?0.75+.25*pul:0.7)), fB=hiB?1:(hiA?0.35:(both?0.75+.25*(1-pul):0.7));
  da.style.opacity=a2*lerp(.55,1,fA); db.style.opacity=a3*lerp(.55,1,fB);
  da.style.transform=`translateY(${(1-eo(a2))*120}px) scale(${1+hiA*.06})`; db.style.transform=`translateY(${(1-eo(a3))*120}px) scale(${1+hiB*.06})`;
  da.querySelector('.dglow').style.opacity=fA; db.querySelector('.dglow').style.opacity=fB;
  da.querySelector('.dleaf').setAttribute('d',`M40,40 L${300-hiA*60},${70+hiA*20} L${300-hiA*60},${580-hiA*20} L40,600Z`);
  db.querySelector('.dleaf').setAttribute('d',`M40,40 L${300-hiB*60},${70+hiB*20} L${300-hiB*60},${580-hiB*20} L40,600Z`);
  const f=$('c-foot'), a4=seg(T,L[3].s-0.2,L[3].s+0.2); f.style.opacity=a4; f.style.transform=`translateY(${(1-eo(a4))*30}px) scale(${1+ (T>L[3].s&&T<L[3].e? .03*Math.sin(T*8):0)})`;
 }};

// 12. end card → part 5
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۴','درِ زیرزمین · قسمت ۵'); }, update:base.update}; })();
