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
