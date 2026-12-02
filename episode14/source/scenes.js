// ================= helpers =================
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const eo=t=>1-Math.pow(1-clamp(t),3);
const eio=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;};
const backOut=t=>{t=clamp(t);const c1=1.9,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);};
const fa=s=>String(s).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const wob=(t,f=1,seed=0)=>Math.sin(t*f*6.283+seed)*.6+Math.sin(t*f*2.7*6.283+seed*2.1)*.4;
const $=id=>document.getElementById(id);
const setT=(id,tr)=>{const e=$(id);if(e)e.setAttribute('transform',tr);};
const TL=window.TL;
const sceneOf=n=>TL.scenes.find(s=>s.name===n);
const linesOf=n=>TL.lines.filter(l=>l.scene===n);
const findWord=(n,w,occ=0)=>{let c=0;for(const l of linesOf(n))for(const x of l.words){if(x.w.includes(w)){if(c===occ)return x;c++;}}return null;};
// talking amplitude for speaker at time T
function talk(T,who){
  for(const l of TL.lines){ if(l.who!==who) continue; if(T<l.s-0.02||T>l.e+0.02) continue;
    for(const w of l.words){ if(T>=w.s && T<=w.e){ const p=(T-w.s)/(w.e-w.s+1e-6);
        return clamp(.25+.75*Math.abs(Math.sin(p*Math.PI*Math.max(1,Math.round((w.e-w.s)/0.13))))) ; } }
    return 0.05; }
  return 0;
}
function blink(T,seed,period=3.4){ const ph=(T+hash(seed)*period)%period; return ph<0.12? Math.abs(1-ph/0.06)*0.9+0.1 : 1; }
const CUES=TL.cues||{knocks:[],vib:[]};
function knockAmt(T){ let a=0; for(const k of CUES.knocks){ const d=T-k; if(d>=0&&d<0.5) a=Math.max(a,Math.exp(-d*9)); } return a; }
function vibAmt(T){ for(const v of CUES.vib){ if(T>=v[0]&&T<=v[1]) return 1; } return 0; }

function dust(T,n,x0,x1,y0,y1){ let o=''; for(let i=0;i<n;i++){ const sp=6+hash(i+3)*14; const y=y1-((T*sp+hash(i)*(y1-y0))%(y1-y0)); const x=x0+hash(i+9)*(x1-x0)+Math.sin(T*.6+i)*18; const r=1.5+hash(i+5)*3; const a=.15+.35*Math.abs(Math.sin(T*.8+i*1.7)); o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#ffd9a0" opacity="${a.toFixed(2)}"/>`; } return o; }
// ================= scene builders =================
const world=$('world');
const SC={};
function mk(name,html,z){ const d=document.createElement('div'); d.className='scene'; d.id='sc-'+name; d.style.zIndex=z; d.innerHTML=html; world.appendChild(d); return d; }

// ---------- HOOK ----------
SC.hook={fade:0.01,build(){
  return basementBG('h')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="h-cat" transform="translate(540,1470) scale(1.0)">${cat('hc')}</g>
  <g id="h-dust"></g></svg>
  <div class="ttl" id="h-t1" style="top:255px;font-size:124px;color:#fff">تهران، دوخوابه</div>
  <div class="ttl box" id="h-t2" style="top:410px;font-size:124px">ماهی ۲ میلیون</div>
  <div class="ttl" id="h-t3" style="top:255px;font-size:96px;color:#cfd6dc">فقط یه شرط:</div>
  <div class="ttl" id="h-t4" style="top:375px;font-size:124px;color:#fff">درِ زیرزمین رو</div>
  <div class="ttl" id="h-t5" style="top:520px;font-size:136px;color:#f5a524;text-shadow:0 0 40px rgba(245,165,36,.45),0 6px 24px rgba(0,0,0,.6)">هرگز باز نکن.</div>`;
 },
 update(T,sc,el){
  const L=linesOf('hook'); const lt=T-sc.s;
  const pop=(id,t0,t1)=>{const e=$(id); const a=seg(T,t0,t0+0.28); const o=t1?1-seg(T,t1,t1+0.2):1; e.style.opacity=a*o; e.style.transform=`translateY(${(1-eo(a))*40}px) scale(${lerp(.9,1,backOut(a))})`;};
  pop('h-t1',0.0,L[2].s-0.05); pop('h-t2',L[1].s-0.05,L[2].s-0.05); pop('h-t3',L[2].s-0.08); pop('h-t4',L[3].s-0.08); pop('h-t5',L[4].s-0.06);
  const st=T-(L[4].s); const sh=st>0&&st<0.35?(1-st/0.35)*10:0;
  el.style.transform=`scale(${1.0+0.08*eio(seg(T,sc.s,sc.e))}) translate(${hash(Math.floor(T*30))*sh-sh/2}px,${-25*eio(seg(T,sc.s,sc.e))}px)`;
  // cat
  const b=blink(T,1,2.6); setT('hc-el',`scale(1,${b})`); setT('hc-er',`scale(1,${Math.min(b, lt<1.2?0.35:1)})`);
  setT('hc-tail',`rotate(${wob(T,.35)*8} 70 -18)`); setT('hc-head',`translate(0,-262) rotate(${wob(T,.18,2)*3})`);
  // flicker light
  const fl=.75+.25*Math.abs(wob(T,3.3,1)) - (st>0&&st<0.5?0.6*(1-st/0.5):0);
  $('hcrack').style.opacity=fl; $('hcrack2').style.opacity=fl; $('hpoolE').style.opacity=fl;
  $('h-dust').innerHTML=dust(T,40,180,900,200,1500);
 }};

// ---------- PHONE / LISTINGS ----------
function listing(price,pct,loc,c1,c2,seed){
  let win=''; for(let r=0;r<3;r++)for(let c=0;c<6;c++) win+=`<rect x="${70+c*46}" y="${40+r*40}" width="28" height="24" fill="${(hash(seed+r*7+c)>.5)?'#f6d27a':'#3f5873'}"/>`;
  return `<div style="background:#161a22;border-radius:26px;margin:0 22px 22px;overflow:hidden">
   <svg width="456" height="170" viewBox="0 0 456 170" style="display:block"><rect width="456" height="170" fill="${c1}"/><rect x="50" y="22" width="320" height="160" fill="${c2}"/>${win}<circle cx="410" cy="120" r="30" fill="#4f7d4a"/><rect x="406" y="140" width="8" height="30" fill="#5a3d2b"/>
   <circle cx="420" cy="30" r="20" fill="rgba(0,0,0,.35)"/><path d="M420,40 l-10,-10 a6,6 0 0 1 10,-6 a6,6 0 0 1 10,6z" fill="#fff"/></svg>
   <div style="padding:14px 22px 18px;display:flex;justify-content:space-between;align-items:center">
    <div><div style="font-weight:900;font-size:34px">${price} <span style="font-size:22px;opacity:.7;font-weight:500">تومان/ماه</span></div>
    <div style="font-size:22px;opacity:.65;margin-top:4px"><svg width="16" height="20" viewBox="0 0 16 20" style="vertical-align:-3px;margin-left:6px"><path d="M8,20 C2,12 0,9 0,7 a8,8 0 0 1 16,0 c0,2 -2,5 -8,13z" fill="#ff6b6b"/><circle cx="8" cy="7" r="3" fill="#161a22"/></svg>${loc}</div></div>
    <div class="pct" style="background:#3a1418;color:#ff6b6b;font-weight:800;font-size:22px;padding:6px 12px;border-radius:10px">${pct}</div>
   </div></div>`;
}
SC.phone={fade:0.35,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#1a2333 0%,#0a0d13 70%)"></div>
  <div class="abs" id="p-badge" style="top:190px;left:0;right:0;text-align:center"><span class="badge">۳ روز قبل</span></div>
  <div class="phone" id="p-phone" style="left:270px;top:330px;width:540px;height:1040px">
   <div class="notch"></div>
   <div style="display:flex;justify-content:space-between;padding:28px 46px 0;font-size:24px;font-weight:800"><span class="mono">22:47</span><svg width="70" height="22" viewBox="0 0 70 22"><rect x="0" y="14" width="6" height="8" fill="#fff"/><rect x="9" y="9" width="6" height="13" fill="#fff"/><rect x="18" y="4" width="6" height="18" fill="#fff"/><rect x="36" y="4" width="30" height="16" rx="4" fill="none" stroke="#fff" stroke-width="2"/><rect x="39" y="7" width="20" height="10" rx="2" fill="#fff"/></svg></div>
   <div style="padding:22px 30px 8px"><div style="font-size:22px;opacity:.6">تهران ▾</div><div style="font-size:40px;font-weight:900">اجاره‌ی آپارتمان</div>
    <div style="margin-top:14px;background:#1b2029;border-radius:16px;padding:12px 18px;font-size:22px;opacity:.75"><svg width="22" height="22" viewBox="0 0 22 22" style="vertical-align:-4px;margin-left:8px"><circle cx="9" cy="9" r="7" stroke="#fff" stroke-width="3" fill="none"/><path d="M14,14 l6,6" stroke="#fff" stroke-width="3"/></svg>ونک، سعادت‌آباد، پونک...</div>
    <div style="display:flex;gap:10px;margin-top:14px;font-size:20px;font-weight:700"><span style="background:#1b2029;padding:6px 14px;border-radius:12px">دوخوابه</span><span style="background:#1b2029;padding:6px 14px;border-radius:12px">بدون مبلمان</span><span style="border:2px solid #f5a524;color:#f5a524;padding:4px 12px;border-radius:12px">تا ۴۰ میلیون</span></div></div>
   <div style="position:absolute;top:330px;left:0;right:0;bottom:130px;overflow:hidden"><div id="p-list">
    ${listing('۳۸ میلیون','۱۵۲٪ حقوقت','ونک · دوخوابه · ۸۵ متر','#e8b4a8','#cfd6dd',1)}
    ${listing('۴۶ میلیون','۱۸۴٪ حقوقت','سعادت‌آباد · دوخوابه · ۹۰ متر','#b9d3e8','#f0d9a8',2)}
    ${listing('۳۲ میلیون','۱۲۸٪ حقوقت','پونک · دوخوابه · ۷۵ متر','#d6c8e8','#c8d8c0',3)}
    ${listing('۵۲ میلیون','۲۰۸٪ حقوقت','یوسف‌آباد · دوخوابه · ۹۵ متر','#f0cfa0','#d0dbe6',4)}
    ${listing('۴۱ میلیون','۱۶۴٪ حقوقت','شهرک غرب · دوخوابه · ۸۰ متر','#c2dccd','#ead2c0',5)}
   </div></div>
   <div style="position:absolute;left:0;right:0;bottom:0;height:130px;background:#12161d;border-top:2px solid #232935;display:flex;justify-content:space-between;align-items:center;padding:0 34px">
    <div><div style="font-size:18px;opacity:.55;font-weight:700">حقوقِ تو</div><div style="font-size:36px;font-weight:900">۲۵ میلیون</div></div>
    <div style="text-align:left"><div style="font-size:18px;opacity:.55;font-weight:700">ارزون‌ترین آگهی</div><div id="p-red" style="font-size:36px;font-weight:900;color:#ff5a5a">۱۲۸٪</div></div>
   </div>
  </div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s, d=sc.e-sc.s;
  const b=$('p-badge'); const a=seg(lt,0.05,0.35); b.style.opacity=a; b.style.transform=`scale(${lerp(1.3,1,eo(a))})`;
  const ph=$('p-phone'); const pa=seg(lt,0.1,0.6); ph.style.opacity=pa; ph.style.transform=`translateY(${(1-eo(pa))*120}px) rotate(${(1-eo(pa))*-4}deg)`;
  $('p-list').style.transform=`translateY(${-eio(seg(lt,0.5,d-0.2))*640}px)`;
  const w=findWord('phone','غیرممکن'); const k=w?seg(T,w.s,w.s+0.3):0;
  const pulse=w&&T>w.s?Math.sin(seg(T,w.s,w.s+0.5)*Math.PI):0;
  $('p-red').style.transform=`scale(${1+pulse*.35})`;
  document.querySelectorAll('#sc-phone .pct').forEach(e=>e.style.transform=`scale(${1+pulse*.2})`);
  el.style.transform=`scale(${1+0.04*seg(lt,0,d)})`;
 }};

// ---------- BUILDING ----------
function buildingSVG(){
  let s=`<svg class="bg" viewBox="0 0 1080 1920"><defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9c99a"/><stop offset="1" stop-color="#f3e0bd"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="url(#bsky)"/>
  <rect x="-40" y="0" width="1160" height="1520" fill="#c99d73"/>
  <path d="M-40,0 h1160 v40 h-1160z" fill="#b38660"/>`;
  // brick texture
  for(let y=60;y<1500;y+=34){ s+=`<path d="M-40,${y} h1160" stroke="#b98d63" stroke-width="3" opacity=".55"/>`; }
  const floors=[120,470,820];
  for(const fy of floors){
    s+=`<rect x="-40" y="${fy+290}" width="1160" height="26" fill="#a87b55"/>`;
    for(const wx of [40,300,640,900]){
      s+=`<rect x="${wx}" y="${fy}" width="150" height="230" fill="#efe6d6"/><rect x="${wx+12}" y="${fy+12}" width="126" height="206" fill="#6f95b6"/>
      <path d="M${wx+75},${fy+12} v206 M${wx+12},${fy+100} h126" stroke="#efe6d6" stroke-width="8"/>
      <rect x="${wx+12}" y="${fy+12}" width="126" height="${40+hash(wx+fy)*90}" fill="#d8cdb8" opacity=".9"/>
      <path d="M${wx+12},${fy+30} h126 M${wx+12},${fy+48} h126 M${wx+12},${fy+66} h126" stroke="#c3b79f" stroke-width="3"/>
      <rect x="${wx-14}" y="${fy+230}" width="178" height="16" fill="#e0d4c0"/>`;
      if(hash(wx*3+fy)>.45){ // balcony railing
        s+=`<g opacity=".95"><rect x="${wx-20}" y="${fy+150}" width="190" height="8" fill="#2d2d2d"/>${Array.from({length:10},(_,i)=>`<rect x="${wx-16+i*19}" y="${fy+150}" width="5" height="90" fill="#2d2d2d"/>`).join('')}<rect x="${wx-20}" y="${fy+236}" width="190" height="8" fill="#2d2d2d"/></g>`;
      }
      if(hash(wx+fy*5)>.6){ // evaporative cooler
        s+=`<g transform="translate(${wx+18},${fy-70})"><rect width="110" height="70" rx="6" fill="#b7bcc0"/><path d="M10,12 h90 M10,26 h90 M10,40 h90 M10,54 h90" stroke="#959ba0" stroke-width="5"/></g>`;
      }
    }
  }
  // entrance
  s+=`<rect x="380" y="1110" width="320" height="410" fill="#8a6a4e"/><rect x="400" y="1130" width="280" height="390" fill="#1f2a33"/>
  <rect x="420" y="1150" width="240" height="370" fill="#3a5366"/><path d="M420,1150 l240,200 v-60 l-170,-140z" fill="#fff" opacity=".12"/>
  ${Array.from({length:6},(_,i)=>`<rect x="${440+i*40}" y="1150" width="6" height="370" fill="#16202a"/>`).join('')}
  <rect x="512" y="1060" width="56" height="40" rx="6" fill="#2b5aa0"/><text x="540" y="1090" font-family="Vz" font-weight="800" font-size="28" fill="#fff" text-anchor="middle">۱۷</text>
  <rect x="470" y="1300" width="90" height="120" fill="#f8f4ea" transform="rotate(-3 515 1360)"/>
  <rect x="720" y="1280" width="60" height="110" rx="6" fill="#c9c2b4"/>${Array.from({length:5},(_,i)=>`<circle cx="750" cy="${1296+i*20}" r="6" fill="#6b6b6b"/>`).join('')}
  <rect x="-40" y="1520" width="1160" height="80" fill="#9d9488"/><rect x="-40" y="1600" width="1160" height="320" fill="#7d766c"/>
  ${Array.from({length:12},(_,i)=>`<path d="M${i*100},1520 v80" stroke="#8a8277" stroke-width="4"/>`).join('')}
  <rect x="80" y="1160" width="14" height="360" fill="#3d3d3d"/><circle cx="87" cy="1150" r="26" fill="#f6d27a" opacity=".85"/>
  <g transform="translate(900,1520)"><rect x="-8" y="-300" width="16" height="300" fill="#5a3d2b"/><circle cx="0" cy="-330" r="90" fill="#5e8a52"/><circle cx="-60" cy="-280" r="60" fill="#6b9a5c"/><circle cx="60" cy="-270" r="64" fill="#557f4a"/></g>
  </svg>`;
  return s;
}
SC.building={fade:0.3,build(){
  return buildingSVG()+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="bd-hero">${heroBack('bh')}</g></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; const p=seg(lt,0,d);
  const x=lerp(980,560,eio(seg(lt,0,d*0.85))), y=lerp(1660,1560,eio(seg(lt,0,d*0.85)));
  const step=lt*4.2; const bob=Math.abs(Math.sin(step*Math.PI))*10;
  const s=lerp(.34,.29,p);
  setT('bd-hero',`translate(${x},${y-bob}) scale(${s})`);
  setT('bh-legs',`translate(0,0)`);
  const z=1+0.25*eio(seg(lt,d*0.55,d)); el.style.transformOrigin='540px 1300px';
  el.style.transform=`scale(${z*(1+0.03*p)}) translateX(${lerp(-30,0,p)}px)`;
 }};

// ---------- SIGN ----------
SC.sign={fade:0.22,build(){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d7c92"/><stop offset=".5" stop-color="#3e5669"/><stop offset="1" stop-color="#2f4252"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="#c99d73"/>${Array.from({length:60},(_,i)=>`<path d="M0,${i*34} h1080" stroke="#b98d63" stroke-width="3" opacity=".5"/>`).join('')}
  <rect x="110" y="180" width="760" height="1740" fill="#2a2420"/><rect x="140" y="210" width="700" height="1710" fill="#1d262e"/>
  <rect x="165" y="235" width="650" height="1685" fill="url(#sg)"/>
  <path d="M165,235 l650,520 v-160 l-450,-360z" fill="#fff" opacity=".10"/><path d="M165,1100 l650,500 v-90 l-650,-500z" fill="#fff" opacity=".06"/>
  ${Array.from({length:7},(_,i)=>`<rect x="${200+i*92}" y="235" width="12" height="1685" fill="#141b22"/>`).join('')}
  <rect x="165" y="900" width="650" height="16" fill="#141b22"/>
  <rect x="780" y="980" width="26" height="160" rx="10" fill="#b9b2a4"/>
  <rect x="900" y="560" width="150" height="640" rx="10" fill="#d8d0c0"/><rect x="920" y="590" width="110" height="80" rx="8" fill="#3b3b3b"/>
  ${Array.from({length:10},(_,i)=>`<rect x="922" y="${700+i*48}" width="70" height="30" rx="4" fill="#f4efe4"/><circle cx="1012" cy="${715+i*48}" r="12" fill="#8a8a8a"/>`).join('')}
  <g transform="translate(905,1260) rotate(4)"><rect width="150" height="200" fill="#f2e36b"/><text x="75" y="60" font-family="Vz" font-weight="900" font-size="30" text-anchor="middle" fill="#c0262d">لوله‌بازکنی</text><text x="75" y="105" font-family="Vz" font-weight="700" font-size="22" text-anchor="middle" fill="#222">شبانه‌روزی</text><text x="75" y="160" font-family="Mono" font-weight="800" font-size="20" text-anchor="middle" fill="#222">0912 ••• ••••</text></g>
  </svg>
  <div id="s-paper" class="abs" style="left:250px;top:470px;width:520px;height:640px;background:#fbf8f0;box-shadow:0 20px 50px rgba(0,0,0,.45);transform:rotate(-3deg);padding:40px 34px;font-family:Hand;text-align:center;color:#1f3fa6">
   <div style="position:absolute;top:-22px;left:190px;width:140px;height:44px;background:rgba(230,225,200,.85);transform:rotate(4deg)"></div>
   <div class="hl" style="font-size:96px;font-weight:700;line-height:1.2">اجاره‌ای</div>
   <div class="hl" style="font-size:66px;font-weight:700;line-height:1.3">دوخوابه</div>
   <div class="hl" style="font-size:68px;font-weight:700;color:#c3262e;white-space:nowrap;line-height:1.35;text-decoration:underline;text-decoration-thickness:5px;text-underline-offset:14px">ماهی ۲ میلیون</div>
   <div class="hl" style="font-size:42px;font-weight:500;line-height:1.6;margin-top:14px">طبقه‌ی سوم، زنگ بزنید</div>
  </div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s;
  const hls=el.querySelectorAll('.hl');
  hls.forEach((h,i)=>{const a=seg(lt,0.1+i*0.32,0.5+i*0.32); h.style.clipPath=`inset(0 0 0 ${100-a*100}%)`;});
  el.style.transformOrigin='510px 790px';
  el.style.transform=`scale(${lerp(1.0,1.18,eio(seg(lt,0,d)))}) rotate(${lerp(-1,0.5,seg(lt,0,d))}deg)`;
 }};

// ---------- HALLWAY ----------
function hallSVG(p){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs>
   <radialGradient id="${p}lg" cx=".5" cy=".18" r=".7"><stop offset="0" stop-color="#fff3d1" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d1" stop-opacity="0"/></radialGradient></defs>
  <rect width="1080" height="1920" fill="#e7dcc4"/>
  <ellipse cx="200" cy="400" rx="160" ry="60" fill="#cfc2a4" opacity=".6"/><ellipse cx="860" cy="260" rx="180" ry="50" fill="#d3c6a8" opacity=".6"/><ellipse cx="880" cy="760" rx="110" ry="70" fill="#d1c4a5" opacity=".5"/>
  <path d="M120,880 l30,60 l-18,50 l26,70 l-10,60" stroke="#8d806a" stroke-width="3" fill="none"/>
  <rect y="1180" width="1080" height="380" fill="#3f6b5a"/><rect y="1180" width="1080" height="14" fill="#2f5446"/>
  <ellipse cx="240" cy="1300" rx="120" ry="50" fill="#355c4c" opacity=".7"/><ellipse cx="840" cy="1420" rx="160" ry="50" fill="#355c4c" opacity=".6"/>
  <rect y="1560" width="1080" height="360" fill="#b8b0a4"/>${Array.from({length:40},(_,i)=>`<circle cx="${hash(i)*1080}" cy="${1580+hash(i+50)*330}" r="${2+hash(i+9)*3}" fill="#8f877b"/>`).join('')}
  <rect x="330" y="520" width="420" height="1050" fill="#5a3520"/><rect x="350" y="540" width="380" height="1030" fill="#80502f"/>
  <rect x="390" y="600" width="300" height="380" rx="8" fill="#744628" stroke="#683e22" stroke-width="8"/><rect x="390" y="1040" width="300" height="460" rx="8" fill="#744628" stroke="#683e22" stroke-width="8"/>
  <rect x="505" y="650" width="70" height="50" rx="6" fill="#d9ad3c"/><text x="540" y="690" font-family="Vz" font-weight="900" font-size="38" fill="#4a3208" text-anchor="middle">۵</text>
  <circle cx="540" cy="760" r="9" fill="#2a1a10"/><rect x="660" y="1010" width="60" height="18" rx="8" fill="#c8a24a"/>
  <rect x="200" y="1010" width="56" height="80" rx="6" fill="#efe9dc"/><circle cx="228" cy="1040" r="9" fill="#d23b3b"/>
  <rect x="800" y="1250" width="230" height="310" rx="6" fill="#8c6a4a"/><path d="M915,1260 v290" stroke="#6f5238" stroke-width="5"/><rect x="800" y="1250" width="230" height="16" fill="#7a5a3d"/>
  <ellipse cx="860" cy="1240" rx="40" ry="14" fill="#5b2a2a"/><ellipse cx="960" cy="1238" rx="44" ry="14" fill="#b33b3b"/>
  <g id="${p}bulb"><path d="M540,0 v300" stroke="#222" stroke-width="4"/><path d="M526,300 h28 v22 h-28z" fill="#555"/><ellipse cx="540" cy="340" rx="20" ry="24" fill="#fff6cf"/></g>
  <rect width="1080" height="1920" fill="url(#${p}lg)" id="${p}glow"/>
  </svg>`;
}
function hallUpdate(p,T){ const sw=Math.sin(T*1.3)*4; setT(p+'bulb',`rotate(${sw} 540 0)`); const g=$(p+'glow'); if(g) g.style.opacity=.85+.15*Math.sin(T*9.1)*Math.sin(T*3.3); }

SC.landlady={fade:0.3,build(){
  return hallSVG('ha')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g id="ll-lady" transform="translate(640,1600) scale(.78)">${lady('l1')}</g>
   <g id="ll-hero" transform="translate(205,2080) scale(1.18)">${heroBack('hb1')}</g></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; hallUpdate('ha',T);
  const m=talk(T,'landlady'); setT('l1-m',`scale(1,${1+m*3.4})`);
  const b=blink(T,3,3.1); setT('l1-el',`scale(1,${b})`); setT('l1-er',`scale(1,${b})`);
  setT('l1-head',`translate(0,-826) rotate(${wob(T,.25,1)*2 + m*1.5})`);
  setT('hb1-head',`translate(0,-935) rotate(${wob(T,.2,4)*1.5})`);
  const w=findWord('landlady','زیرزمین'); const z=w?eio(seg(T,w.s-0.3,w.e+0.6)):0;
  el.style.transformOrigin='640px 820px'; el.style.transform=`scale(${1+0.03*seg(lt,0,d)+0.12*z})`;
 }};

SC.you={fade:0.06,build(){
  return `<div style="position:absolute;inset:0;filter:blur(7px);transform:scale(1.25);transform-origin:540px 700px">${hallSVG('hy')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="y-hero" transform="translate(540,2440) scale(1.62)">${hero('yh')}</g></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; hallUpdate('hy',T);
  const m=talk(T,'you'); setT('yh-m',`scale(1,${1+m*3.6})`);
  const b=blink(T,5,2.4); setT('yh-el',`scale(1,${b})`); setT('yh-er',`scale(1,${b})`);
  const up=eo(seg(lt,0.1,0.5))*-8; setT('yh-bl',`translate(0,${up}) rotate(-6 -50 -50)`); setT('yh-br',`translate(0,${up}) rotate(6 50 -50)`);
  setT('yh-head',`translate(0,-935) rotate(${lerp(0,-5,eio(seg(lt,0,d)))})`);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

SC.landlady2={fade:0.06,build(){
  return `<div style="position:absolute;inset:0;filter:blur(7px);transform:scale(1.25);transform-origin:540px 700px">${hallSVG('hz')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2280) scale(1.55)">${lady('l2')}</g></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; hallUpdate('hz',T);
  const m=talk(T,'landlady'); setT('l2-m',`scale(1,${1+m*3.4})`);
  const look=eio(seg(lt,0.05,0.4))*6; setT('l2-el',`translate(${look},0) scale(1,${blink(T,8,2.9)})`); setT('l2-er',`translate(${look},0) scale(1,${blink(T,8,2.9)})`);
  setT('l2-head',`translate(0,-826) rotate(${lerp(0,3,eio(seg(lt,0,d)))})`);
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`;
 }};

// ---------- ROOM (savings / clock) ----------
function roomSVG(p,night){
  const wall=night?'#1a2233':'#d8c3a0', floor=night?'#1d1a1c':'#8a5a36', box=night?'#3a3530':'#c79a63', boxD=night?'#2e2a26':'#b0844f';
  const sky=night?'#0f1a2e':'#bcd3df', city=night?'#0a1220':'#93aebe';
  let lights=''; if(night) for(let i=0;i<40;i++) lights+=`<rect x="${600+hash(i)*360}" y="${880+hash(i+3)*380}" width="6" height="8" fill="#f6d27a" opacity="${.4+hash(i+7)*.6}"/>`;
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs><linearGradient id="${p}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wall}"/><stop offset="1" stop-color="${night?'#141a27':'#cdb48d'}"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="url(#${p}w)"/>
  <rect x="560" y="620" width="440" height="700" fill="${night?'#2a3142':'#efe6d6'}"/><rect x="580" y="640" width="400" height="660" fill="${sky}"/>
  <g fill="${city}"><rect x="590" y="1000" width="60" height="300"/><rect x="660" y="940" width="50" height="360"/><rect x="720" y="1060" width="70" height="240"/><rect x="880" y="980" width="60" height="320"/><rect x="940" y="1080" width="40" height="220"/>
   <path d="M815,1300 L815,880 L808,860 L822,860 L815,880 M800,900 h30 v26 h-30z" stroke="${city}" stroke-width="10"/><rect x="809" y="760" width="12" height="160"/><ellipse cx="815" cy="905" rx="26" ry="18"/></g>
  ${lights}
  ${night?'<circle cx="900" cy="740" r="40" fill="#e8eef7"/><circle cx="916" cy="730" r="40" fill="#0f1a2e"/>':''}
  <path d="M780,640 v660 M580,960 h400" stroke="${night?'#2a3142':'#efe6d6'}" stroke-width="14"/>
  <rect x="570" y="1320" width="420" height="20" fill="${night?'#2a3142':'#e6dccb'}"/>
  <rect x="620" y="1360" width="340" height="150" rx="10" fill="${night?'#2b303c':'#ece6da'}"/>${Array.from({length:12},(_,i)=>`<rect x="${634+i*27}" y="1370" width="14" height="130" rx="6" fill="${night?'#232733':'#dcd4c6'}"/>`).join('')}
  <rect y="1520" width="1080" height="400" fill="${floor}"/>${Array.from({length:8},(_,i)=>`<path d="M0,${1560+i*48} h1080" stroke="${night?'#151214':'#7a4e2e'}" stroke-width="3"/>`).join('')}
  <g transform="translate(60,1100)"><rect width="250" height="200" fill="${box}"/><rect y="0" width="250" height="20" fill="${boxD}"/><text x="125" y="125" font-family="Hand" font-weight="700" font-size="40" fill="${night?'#151210':'#5a3a1a'}" text-anchor="middle">آشپزخونه</text>
   <rect x="20" y="200" width="270" height="220" fill="${boxD}"/><rect x="20" y="200" width="270" height="18" fill="${box}"/><text x="155" y="330" font-family="Hand" font-weight="700" font-size="44" fill="${night?'#151210':'#5a3a1a'}" text-anchor="middle">کتاب</text>
   <rect x="160" y="-130" width="150" height="130" fill="${box}"/><rect x="160" y="-130" width="150" height="16" fill="${boxD}"/></g>
  <g transform="translate(470,1520)"><rect x="-6" y="-560" width="12" height="560" fill="${night?'#1a1a1a':'#3a3a3a'}"/><path d="M-70,-560 L70,-560 L45,-660 L-45,-660Z" fill="${night?'#2a2a2a':'#f2ead8'}"/><ellipse cx="0" cy="0" rx="50" ry="10" fill="#2a2a2a"/></g>
  <g transform="translate(120,1640)"><rect width="560" height="120" rx="20" fill="${night?'#20324a':'#3f7a8c'}"/><rect y="-30" width="560" height="50" rx="20" fill="${night?'#2a2e38':'#ece6da'}"/><rect x="20" y="-40" width="140" height="44" rx="18" fill="${night?'#353a46':'#fff'}"/></g>
  </svg>`;
}
SC.savings={fade:0.3,build(){
  return roomSVG('rs',false)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g id="sv-hero" transform="translate(560,1820) scale(.74)">${hero('sh')}</g><g transform="translate(900,1790) scale(.5)">${cat('sc')}</g></svg>
   <div id="sv-card" class="card" style="left:60px;right:60px;top:220px;height:420px;background:rgba(18,22,30,.88);border:2px solid rgba(255,255,255,.08);padding:34px 44px;box-shadow:0 30px 80px rgba(0,0,0,.35)">
    <div style="font-size:30px;font-weight:800;opacity:.6">پس‌اندازِ سالانه</div>
    <div style="display:flex;align-items:baseline;gap:18px;margin-top:6px"><span id="sv-num" style="font-family:Lz;font-size:132px;color:#f5a524;line-height:1.1;text-shadow:0 0 40px rgba(245,165,36,.35)">۰</span><span style="font-family:Lz;font-size:52px;opacity:.9">تومان</span></div>
    <div style="display:flex;justify-content:space-between;font-size:30px;font-weight:700;margin-top:18px"><span style="opacity:.8">همین کوچه، دوخوابه (ماهانه)</span><span style="font-weight:900">۲۷ میلیون</span></div>
    <div style="height:12px;background:#2a303c;border-radius:8px;margin-top:10px;overflow:hidden"><div id="sv-b1" style="height:100%;width:0;background:#cfd6dc;border-radius:8px"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:30px;font-weight:700;margin-top:20px"><span style="opacity:.8">اجاره‌ی تو (ماهانه)</span><span style="font-weight:900;color:#f5a524">۲ میلیون</span></div>
    <div style="height:12px;background:#2a303c;border-radius:8px;margin-top:10px;overflow:hidden"><div id="sv-b2" style="height:100%;width:0;background:#f5a524;border-radius:8px"></div></div>
   </div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; const L=linesOf('savings');
  const c=$('sv-card'); const a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-60}px)`;
  const p=eo(seg(T,L[0].s,L[0].words[3].e)); const v=Math.round(p*300)*1000000;
  $('sv-num').textContent=fa(v.toLocaleString('en-US').replace(/,/g,'٬'));
  $('sv-b1').style.width=(eo(seg(lt,0.3,1.0))*100)+'%'; $('sv-b2').style.width=(eo(seg(lt,0.5,1.2))*7.4)+'%';
  const b=blink(T,11,2.7); const side=eio(seg(T,L[1].s-0.2,L[1].s+0.3))*10; setT('sh-el',`translate(${side},0) scale(1,${b})`); setT('sh-er',`translate(${side},0) scale(1,${b})`);
  setT('sh-m',`scale(1,1)`); setT('sc-el',`scale(1,${blink(T,12,3.3)})`); setT('sc-er',`scale(1,${blink(T,12,3.3)})`); setT('sc-tail',`rotate(${wob(T,.4)*10} 70 -18)`);
  el.style.transformOrigin='560px 1100px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`;
 }};

SC.clock={fade:0.45,build(){
  return roomSVG('rc',true)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <defs><radialGradient id="redg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff2a2a" stop-opacity=".35"/><stop offset="1" stop-color="#ff2a2a" stop-opacity="0"/></radialGradient>
   <linearGradient id="moon" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb8ff" stop-opacity=".22"/><stop offset="1" stop-color="#9fb8ff" stop-opacity="0"/></linearGradient></defs>
   <path d="M580,640 L980,640 L700,1920 L-100,1920Z" fill="url(#moon)"/>
   <g id="ck-hero" transform="translate(470,1990) scale(.74)" style="filter:brightness(.42) saturate(.7)">${hero('ch')}</g>
   <path d="M90,1560 q300,-90 760,0 L900,1920 L40,1920Z" fill="#1d2b42"/><path d="M120,1600 q260,-60 680,10" stroke="#2a3b57" stroke-width="10" fill="none"/>
   <ellipse cx="540" cy="420" rx="430" ry="230" fill="url(#redg)" id="ck-glow"/></svg>
   <div id="ck-box" class="abs" style="left:200px;width:680px;top:290px;height:250px;background:#090909;border-radius:26px;border:4px solid #1c1c1c;box-shadow:0 30px 80px rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center">
    <div class="mono" style="font-family:Mono;font-weight:800;font-size:178px;color:#ff3b30;letter-spacing:6px;text-shadow:0 0 30px rgba(255,40,30,.8),0 0 70px rgba(255,40,30,.4)"><span>03</span><span id="ck-col">:</span><span>02</span></div>
    <div class="mono" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:Mono;font-weight:800;font-size:178px;color:#ff3b30;opacity:.07;letter-spacing:6px">88:88</div>
   </div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s;
  const a=seg(lt,0.2,0.6); const bx=$('ck-box'); bx.style.opacity=a; bx.style.transform=`scale(${lerp(.92,1,eo(a))})`;
  $('ck-col').style.opacity=(Math.floor(T*2)%2)?.15:1; $('ck-glow').style.opacity=a*(.8+.2*Math.sin(T*3));
  const b=blink(T,21,2.2); setT('ch-el',`scale(1,${b})`); setT('ch-er',`scale(1,${b})`);
  setT('ch-head',`translate(0,-935) rotate(${lerp(0,-6,eio(seg(lt,1.2,d)))})`);
  el.style.transformOrigin='540px 700px'; el.style.transform=`scale(${1.04+0.05*eio(seg(lt,0,d))})`;
 }};

// ---------- CAT (knocking) ----------
SC.cat={fade:0.08,build(){
  return basementBG('k')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="k-rings"></g>
  <g id="k-dust"></g><g id="k-cat" transform="translate(330,1470) scale(.9)">${catScared('kc')}</g></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; const k=knockAmt(T);
  setT('kdoor',`translate(${(hash(Math.floor(T*60))-.5)*14*k},${(hash(Math.floor(T*60)+3)-.5)*6*k})`);
  let rings=''; for(const kt of CUES.knocks){ const dt=T-kt; if(dt<0||dt>1.1) continue; for(let r=0;r<3;r++){ const q=dt-r*0.12; if(q<0) continue; const rad=60+q*620; rings+=`<circle cx="540" cy="900" r="${rad}" fill="none" stroke="#f3c27a" stroke-width="${6*(1-q/1.1)}" opacity="${clamp(1-q/1.0)*.8}"/>`; } }
  $('k-rings').innerHTML=rings;
  const fl=.5+.5*Math.abs(wob(T,4,2)); $('kcrack').style.opacity=fl*(1-k*.7); $('kcrack2').style.opacity=fl; $('kpoolE').style.opacity=fl;
  $('k-dust').innerHTML=dust(T,30,200,880,300,1450);
  setT('kc-tail',`rotate(${wob(T,1.4)*5} -125 -150)`); setT('kc-head',`translate(175,-150) rotate(${k*-6})`);
  const br=1+Math.sin(T*14)*0.01; setT('k-cat',`translate(330,1470) scale(.9,${.9*br})`);
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.02+0.08*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*30))-.5)*10*k}px,0)`;
 }};

// ---------- STAIRS ----------
SC.stairs={fade:0.3,build(){
  let steps=''; const N=11;
  for(let i=0;i<N;i++){ const t0=i/N,t1=(i+1)/N; const y0=lerp(1920,880,Math.pow(t0,.8)), y1=lerp(1920,880,Math.pow(t1,.8)); const hw0=lerp(620,150,t0), hw1=lerp(620,150,t1);
    const c=Math.round(lerp(58,16,t0)); steps+=`<path d="M${540-hw0},${y0} L${540+hw0},${y0} L${540+hw1},${y1} L${540-hw1},${y1}Z" fill="rgb(${c},${c+4},${c+10})"/><path d="M${540-hw0},${y0} L${540+hw0},${y0}" stroke="rgb(${c+30},${c+30},${c+34})" stroke-width="${lerp(10,2,t0)}"/>`; }
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs><radialGradient id="stl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb347" stop-opacity=".7"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
  <filter id="stb"><feGaussianBlur stdDeviation="8"/></filter></defs>
  <rect width="1080" height="1920" fill="#0b0f14"/>
  <path d="M0,0 L390,700 L390,880 L0,1920Z" fill="#141b22"/><path d="M1080,0 L690,700 L690,880 L1080,1920Z" fill="#111820"/>
  <path d="M0,980 L390,700" stroke="#2a2f36" stroke-width="12"/><path d="M1080,980 L690,700" stroke="#2a2f36" stroke-width="12"/>
  <rect x="390" y="560" width="300" height="320" fill="#06080b"/><rect x="420" y="590" width="240" height="290" fill="#1e2b30"/>
  <rect x="420" y="870" width="240" height="10" fill="#ffb347" id="st-crack" filter="url(#stb)"/>
  <ellipse cx="540" cy="880" rx="300" ry="90" fill="url(#stl)" id="st-pool"/>
  ${steps}
  <rect x="300" y="420" width="30" height="40" rx="4" fill="#7c7c7c"/><circle cx="315" cy="440" r="6" fill="#d23b3b" id="st-red"/>
  <g id="st-rings"></g>
  <g id="st-hero" transform="translate(400,2560) scale(1.36)" style="filter:brightness(.55)">${heroBack('sb')}</g>
  </svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; const k=knockAmt(T);
  const fl=.55+.45*Math.abs(wob(T,5,7)); $('st-crack').style.opacity=fl; $('st-pool').style.opacity=fl*(1+k);
  let rings=''; for(const kt of CUES.knocks){ const dt=T-kt; if(dt<0||dt>1.1) continue; for(let r=0;r<2;r++){ const q=dt-r*0.14; if(q<0) continue; rings+=`<ellipse cx="540" cy="760" rx="${50+q*520}" ry="${30+q*300}" fill="none" stroke="#f3c27a" stroke-width="${5*(1-q/1.1)}" opacity="${clamp(1-q)*.7}"/>`; } }
  $('st-rings').innerHTML=rings;
  setT('sb-head',`translate(0,-935) rotate(${wob(T,.3,1)*1.5})`);
  setT('st-hero',`translate(400,${2560-eio(seg(lt,0,d))*30}) scale(${1.36+0.05*eio(seg(lt,0,d))})`);
  el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.14*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*30))-.5)*8*k}px,${(hash(Math.floor(T*30)+1)-.5)*8*k}px)`;
 }};

// ---------- BASEMENT (phone buzz) ----------
SC.basement={fade:0.3,build(){
  return basementBG('m')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
  <defs><radialGradient id="mgl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#bfe0ff" stop-opacity=".9"/><stop offset="1" stop-color="#bfe0ff" stop-opacity="0"/></radialGradient></defs>
  <g transform="translate(870,1580) scale(.5)">${cat('mc')}</g>
  <g id="m-hero" transform="translate(250,1980) scale(1.0)" style="filter:brightness(.7)">${heroBack('mb')}</g>
  <g id="m-buzz" opacity="0"><ellipse cx="370" cy="1590" rx="60" ry="60" fill="url(#mgl)"/><path d="M420,1550 q14,20 0,40 M440,1535 q24,35 0,70 M320,1550 q-14,20 0,40 M300,1535 q-24,35 0,70" stroke="#d8ecff" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  </svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; const v=vibAmt(T);
  const jit=v?(hash(Math.floor(T*60))-.5)*8:0;
  $('m-buzz').setAttribute('opacity',v?(.6+.4*Math.sin(T*60)):0); setT('m-buzz',`translate(${jit},0)`);
  setT('mb-head',`translate(0,-935) rotate(${v? -4 : wob(T,.3)*1.5})`);
  setT('mc-el',`scale(1,${blink(T,31,2.2)})`); setT('mc-er',`scale(1,${blink(T,31,2.2)})`);
  const fl=.6+.4*Math.abs(wob(T,3,5)); $('mcrack').style.opacity=fl; $('mcrack2').style.opacity=fl; $('mpoolE').style.opacity=fl;
  el.style.transformOrigin='400px 1300px'; el.style.transform=`scale(${1.0+0.08*eio(seg(lt,0,d))})`;
 }};

// ---------- MESSAGE ----------
SC.message={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#18202e 0%,#06080c 70%)"></div>
  <div id="ms-red" style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(180,20,30,.35),rgba(0,0,0,0) 70%);opacity:0"></div>
  <div class="phone" id="ms-phone" style="left:250px;top:300px;width:580px;height:1060px;background:linear-gradient(180deg,#141a26,#0a0d14)">
   <div class="notch"></div>
   <div style="text-align:center;margin-top:120px"><div class="mono" style="font-family:Mono;font-weight:700;font-size:116px;letter-spacing:2px">03:03</div>
   <div style="font-size:28px;opacity:.7;font-weight:700;margin-top:-4px">سه‌شنبه، ۲۱ آبان</div></div>
   <div id="ms-note" style="margin:60px 28px 0;background:rgba(60,66,80,.78);border-radius:30px;padding:22px 26px;backdrop-filter:blur(6px)">
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:21px;opacity:.75;font-weight:700"><span style="display:flex;gap:10px;align-items:center"><span style="width:34px;height:34px;border-radius:9px;background:#33c759;display:inline-block"></span>پیام‌ها</span><span>الان</span></div>
    <div style="font-size:28px;font-weight:900;margin-top:12px">مهین خانم (صاحبخونه)</div>
    <div style="font-size:38px;font-weight:700;margin-top:6px">بخواب، مادر.</div>
   </div>
  </div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; const v=vibAmt(T);
  const ph=$('ms-phone'); const a=seg(lt,0,0.4);
  ph.style.opacity=a; ph.style.transform=`translate(${v?(hash(Math.floor(T*60))-.5)*16:0}px,${(1-eo(a))*80}px) rotate(${v?(hash(Math.floor(T*60)+5)-.5)*2.5:0}deg)`;
  const L=linesOf('message')[0]; const n=$('ms-note'); const na=seg(T,L.s-0.45,L.s-0.1);
  n.style.opacity=na; n.style.transform=`translateY(${(1-backOut(na))*-120}px) scale(${lerp(.9,1,eo(na))})`;
  $('ms-red').style.opacity=seg(T,L.s,L.e+0.4)*(.7+.3*Math.sin(T*5));
  el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`;
 }};

// ---------- CHOICE ----------
function doorCard(letter,label,color,id){
  return `<div id="${id}" style="position:relative;width:400px;height:640px">
   <div class="dglow" style="position:absolute;inset:-30px;border-radius:40px;background:radial-gradient(ellipse at 50% 60%,${color}55,transparent 70%)"></div>
   <svg width="400" height="640" viewBox="0 0 400 640" style="position:absolute;inset:0">
    <rect x="10" y="10" width="380" height="620" rx="18" fill="#0c1018" stroke="${color}" stroke-width="8"/>
    <rect x="40" y="40" width="320" height="560" rx="8" fill="${color}" opacity=".9"/>
    <path class="dleaf" d="M40,40 L300,70 L300,580 L40,600Z" fill="#141a26" stroke="#0b0e14" stroke-width="4"/>
    <circle cx="270" cy="340" r="9" fill="${color}"/>
    <rect x="40" y="610" width="320" height="16" rx="8" fill="${color}" opacity=".8"/>
   </svg>
   <div style="position:absolute;top:70px;left:0;right:0;display:flex;justify-content:center"><div style="width:110px;height:110px;border-radius:55px;background:${color};color:#0b0e14;font-weight:900;font-size:${letter.length>1?44:62}px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 30px ${color}">${letter}</div></div>
   <div style="position:absolute;top:250px;left:40px;right:60px;text-align:center;font-family:Lz;font-size:66px;line-height:1.15;text-shadow:0 4px 12px rgba(0,0,0,.6)">${label}</div>
  </div>`;
}
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:118px;line-height:1.2">چی‌کار می‌کنی؟</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','گوش<br>بده','#f5a524','c-a')}${doorCard('ب','برگرد<br>اتاقت','#5fa8ff','c-b')}
  </div>
  <div id="c-foot" class="abs" style="top:1190px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; const L=linesOf('choice');
  const h=$('c-head'), a1=seg(lt,0.05,0.4); h.style.opacity=a1; h.style.transform=`scale(${lerp(1.25,1,eo(a1))})`;
  const da=$('c-a'), db=$('c-b');
  const a2=seg(lt,0.2,0.6), a3=seg(lt,0.3,0.7);
  const hiA = T>=L[1].s-0.1 && T<L[2].s-0.1 ? 1 : 0, hiB = T>=L[2].s-0.1 && T<L[3].s-0.1 ? 1:0, both=T>=L[3].s-0.1?1:0;
  const pul=.5+.5*Math.sin(T*5);
  const fA=hiA?1:(hiB?0.35:(both?0.75+.25*pul:0.7)), fB=hiB?1:(hiA?0.35:(both?0.75+.25*(1-pul):0.7));
  da.style.opacity=a2*lerp(.55,1,fA); db.style.opacity=a3*lerp(.55,1,fB);
  da.style.transform=`translateY(${(1-eo(a2))*120}px) scale(${1+hiA*.06})`; db.style.transform=`translateY(${(1-eo(a3))*120}px) scale(${1+hiB*.06})`;
  da.querySelector('.dglow').style.opacity=fA; db.querySelector('.dglow').style.opacity=fB;
  da.querySelector('.dleaf').setAttribute('d',`M40,40 L${300-hiA*60},${70+hiA*20} L${300-hiA*60},${580-hiA*20} L40,600Z`);
  db.querySelector('.dleaf').setAttribute('d',`M40,40 L${300-hiB*60},${70+hiB*20} L${300-hiB*60},${580-hiB*20} L40,600Z`);
  const f=$('c-foot'), a4=seg(T,L[3].s-0.2,L[3].s+0.2); f.style.opacity=a4; f.style.transform=`translateY(${(1-eo(a4))*30}px) scale(${1+ (T>L[3].s&&T<L[3].e? .03*Math.sin(T*8):0)})`;
 }};

// ---------- END CARD ----------
SC.end={fade:0.5,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 35%,#141c30 0%,#05070c 70%)"></div>
  <div id="e-main" class="abs" style="top:240px;left:0;right:0;text-align:center">
   <svg width="240" height="200" viewBox="0 0 240 200"><defs><filter id="eg"><feGaussianBlur stdDeviation="6"/></filter></defs>
    <rect x="30" y="180" width="80" height="8" fill="#f5a524" filter="url(#eg)"/><rect x="130" y="180" width="80" height="8" fill="#5fa8ff" filter="url(#eg)"/>
    <rect x="28" y="20" width="84" height="160" rx="6" fill="#f5a524"/><rect x="38" y="30" width="64" height="146" rx="4" fill="#0b0e14" stroke="#fff" stroke-width="6"/><circle cx="90" cy="105" r="5" fill="#fff"/>
    <rect x="128" y="20" width="84" height="160" rx="6" fill="#5fa8ff"/><rect x="138" y="30" width="64" height="146" rx="4" fill="#0b0e14" stroke="#fff" stroke-width="6"/><circle cx="150" cy="105" r="5" fill="#fff"/></svg>
   <div style="font-family:Lz;font-size:150px;line-height:1.1;margin-top:10px">کدوم در؟</div>
   <div class="mono" style="font-family:Mono;font-size:34px;opacity:.55">@kodoom.dar</div>
  </div>
  <div id="e-sub" class="abs" style="top:960px;left:0;right:0;text-align:center">
   <div style="width:90px;height:4px;background:#f5a524;margin:0 auto 34px;border-radius:2px"></div>
   <div style="font-size:34px;font-weight:800;opacity:.6">درِ زیرزمین · قسمت ۳</div>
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
 }};

// ===================== EPISODE 2 SCENES =====================
function slipper(id){ // top view, origin = center
  return `<g id="${id}">
   <ellipse cx="4" cy="10" rx="70" ry="150" fill="#000" opacity=".25"/>
   <path d="M0,-150 C52,-150 66,-100 62,-40 C58,20 70,80 56,120 C44,150 -44,150 -56,120 C-70,80 -58,20 -62,-40 C-66,-100 -52,-150 0,-150Z" fill="#6b4a2a"/>
   <path d="M0,-136 C40,-136 52,-96 48,-40 C45,20 55,78 44,108 C34,132 -34,132 -44,108 C-55,78 -45,20 -48,-40 C-52,-96 -40,-136 0,-136Z" fill="#7d5733"/>
   <path d="M-64,-70 C-30,-40 30,-40 64,-70 L66,-10 C30,6 -30,6 -66,-10Z" fill="#3e2a17"/>
   <path d="M-58,-60 C-26,-34 26,-34 58,-60" stroke="#5a3d22" stroke-width="4" fill="none"/>
   <path d="M-40,40 q20,-14 40,4 q16,14 40,-2 M-30,80 q30,18 60,0" stroke="#4a3018" stroke-width="10" fill="none" opacity=".8"/>
   <circle cx="-30" cy="100" r="12" fill="#4a3018" opacity=".8"/><circle cx="20" cy="-110" r="9" fill="#4a3018" opacity=".7"/>
  </g>`;
}
function footprint(x,y,rot,s=1,a=.8){
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" opacity="${a}">
   <path d="M0,-58 C20,-58 26,-38 24,-14 C22,8 27,30 21,46 C16,58 -16,58 -21,46 C-27,30 -22,8 -24,-14 C-26,-38 -20,-58 0,-58Z" fill="#5a3b22"/>
   <path d="M-18,-30 h36 M-19,-16 h38 M-20,24 h40 M-18,38 h36" stroke="#3f2914" stroke-width="4"/>
   <circle cx="${16}" cy="${-62}" r="4" fill="#5a3b22"/><circle cx="${-22}" cy="${60}" r="3" fill="#5a3b22"/></g>`;
}
function trail(pts,s,a){ let o=''; pts.forEach((p,i)=>{ o+=footprint(p[0]+(i%2?14:-14)*s,p[1],p[2],s,a); }); return o; }

function roomDoorSVG(p){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs>
   <linearGradient id="${p}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f141d"/><stop offset="1" stop-color="#171d28"/></linearGradient>
   <linearGradient id="${p}d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a301f"/><stop offset="1" stop-color="#5b3b26"/></linearGradient>
   <radialGradient id="${p}pool" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffc27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc27a" stop-opacity="0"/></radialGradient>
   <linearGradient id="${p}moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fa9e8" stop-opacity=".14"/><stop offset="1" stop-color="#8fa9e8" stop-opacity="0"/></linearGradient>
   <filter id="${p}bl"><feGaussianBlur stdDeviation="9"/></filter></defs>
  <rect width="1080" height="1920" fill="url(#${p}w)"/>
  <rect y="1530" width="1080" height="390" fill="#15110e"/>${Array.from({length:7},(_,i)=>`<path d="M0,${1570+i*52} h1080" stroke="#0e0b09" stroke-width="4"/>`).join('')}
  <rect x="296" y="356" width="488" height="1176" fill="#24170f"/>
  <rect x="320" y="380" width="440" height="1150" fill="url(#${p}d)"/>
  <rect x="360" y="430" width="360" height="430" rx="6" fill="none" stroke="#3e281a" stroke-width="10"/>
  <rect x="360" y="920" width="360" height="540" rx="6" fill="none" stroke="#3e281a" stroke-width="10"/>
  <circle cx="540" cy="660" r="9" fill="#1b120c"/><circle cx="540" cy="660" r="4" fill="#d9b25b" opacity=".6"/>
  <rect x="690" y="960" width="18" height="70" rx="6" fill="#b9a27a"/><rect x="630" y="988" width="78" height="16" rx="8" fill="#cdb889"/>
  <circle cx="699" cy="900" r="16" fill="#b9a27a"/><rect id="${p}bolt" x="693" y="886" width="12" height="28" rx="3" fill="#7a6644"/>
  <rect x="640" y="690" width="96" height="22" rx="5" fill="#b08a3a"/><rect x="650" y="697" width="78" height="8" rx="4" fill="#5a4218"/>
  <rect x="766" y="696" width="22" height="34" rx="4" fill="#b08a3a"/>
  <path id="${p}chain" d="M777,712 Q790,780 760,800" stroke="#d2ae5a" stroke-width="9" fill="none" stroke-dasharray="11 6" stroke-linecap="round"/>
  <rect x="320" y="1520" width="440" height="14" fill="#ffcf8a" filter="url(#${p}bl)" id="${p}glow"/>
  <rect x="322" y="1524" width="436" height="7" fill="#ffe2b0" id="${p}line"/>
  <path d="M322,1532 L758,1532 L960,1920 L120,1920Z" fill="url(#${p}pool)" id="${p}beam"/>
  <g id="${p}feet" opacity="0"><rect x="462" y="1522" width="58" height="12" fill="#0c0806"/><rect x="566" y="1522" width="58" height="12" fill="#0c0806"/>
   <path d="M462,1534 L520,1534 L560,1920 L400,1920Z" fill="#0c0806" opacity=".55"/><path d="M566,1534 L624,1534 L700,1920 L560,1920Z" fill="#0c0806" opacity=".55"/></g>
  <rect width="1080" height="1920" fill="url(#${p}moon)"/>
  </svg>`;
}
function doorUpdate(p,T,lock,feet,fx=0){
  const ex=lerp(760,684,lock), ey=lerp(800,701,lock), cx=lerp(792,730,lock), cy=lerp(780,716,lock);
  $(p+'chain').setAttribute('d',`M777,712 Q${cx},${cy} ${ex},${ey}`);
  setT(p+'bolt',`rotate(${lock*90} 699 900)`);
  const fl=.85+.15*Math.sin(T*7.3)*Math.sin(T*2.1);
  $(p+'glow').style.opacity=fl; $(p+'line').style.opacity=fl; $(p+'beam').style.opacity=fl;
  const f=$(p+'feet'); f.setAttribute('opacity',feet); setT(p+'feet',`translate(${fx},0)`);
}

SC.door={fade:0.01,build(){
  return roomDoorSVG('dr')+`
  <div id="dr-card" class="card" style="left:70px;right:70px;top:230px;height:330px;background:rgba(14,18,28,.9);border:2px solid rgba(95,168,255,.25);padding:30px 42px;box-shadow:0 30px 80px rgba(0,0,0,.5)">
    <div style="font-size:30px;font-weight:800;opacity:.6">رأیِ دیشب</div>
    <div style="display:flex;align-items:baseline;gap:22px;margin-top:2px"><span id="dr-num" style="font-family:Lz;font-size:140px;color:#5fa8ff;line-height:1.1;text-shadow:0 0 40px rgba(95,168,255,.4)">٪۰</span><span style="font-family:Lz;font-size:56px">گفتن: برگرد اتاقت</span></div>
    <div style="display:flex;height:16px;border-radius:9px;overflow:hidden;margin-top:14px;background:#2a303c"><div id="dr-bb" style="width:0;background:#5fa8ff"></div><div id="dr-ba" style="flex:1;background:#f5a524;opacity:.85"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:26px;font-weight:800;margin-top:10px"><span style="color:#5fa8ff">ب · برگرد اتاقت</span><span style="color:#f5a524" id="dr-pa">الف · گوش بده</span></div>
  </div>
  <div class="ttl" id="dr-t1" style="top:300px;font-size:120px;color:#fff">یکی پشتِ درت</div>
  <div class="ttl box" id="dr-t2" style="top:450px;font-size:124px">وایساد.</div>`;
 },
 update(T,sc,el){
  const L=linesOf('door'), lt=T-sc.s, d=sc.e-sc.s; const V=window.VOTE||53;
  const c=$('dr-card'), a=seg(lt,0.05,0.45), o=1-seg(T,L[1].s-0.3,L[1].s); c.style.opacity=a*o; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('dr-num').textContent='٪'+fa(n); $('dr-bb').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const pop=(id,t0)=>{const e=$(id); const k=seg(T,t0,t0+0.28); e.style.opacity=k; e.style.transform=`translateY(${(1-eo(k))*40}px) scale(${lerp(.9,1,backOut(k))})`;};
  pop('dr-t1',L[4].s-0.05); pop('dr-t2',L[4].s+0.35);
  doorUpdate('dr',T,eio(seg(T,L[2].s+0.1,L[2].s+0.6)),seg(T,L[4].s-0.5,L[4].s+0.1));
  el.style.transformOrigin='540px 1450px'; el.style.transform=`scale(${1+0.07*eio(seg(lt,1.0,d))})`;
 }};

SC.bed={fade:0.06,build(){
  return roomSVG('rbd',true)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <defs><linearGradient id="bdl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffc27a" stop-opacity=".22"/><stop offset="1" stop-color="#ffc27a" stop-opacity="0"/></linearGradient></defs>
   <rect x="0" y="0" width="380" height="1920" fill="url(#bdl)"/>
   <g id="bd-hero" transform="translate(560,2240) scale(1.05)" style="filter:brightness(.55) saturate(.8)">${hero('bh2')}</g>
   <path d="M60,1640 q420,-110 960,0 L1080,1920 L0,1920Z" fill="#1d2b42"/><path d="M90,1690 q380,-80 880,10" stroke="#2a3b57" stroke-width="12" fill="none"/></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; const m=talk(T,'you'); setT('bh2-m',`scale(1,${1+m*3.2})`);
  const b=blink(T,41,2.5); setT('bh2-el',`translate(-4,0) scale(1.1,${1.1*b})`); setT('bh2-er',`translate(-4,0) scale(1.1,${1.1*b})`);
  setT('bh2-bl','translate(0,-8) rotate(-8 -50 -50)'); setT('bh2-br','translate(0,-8) rotate(8 50 -50)');
  setT('bh2-head',`translate(0,-935) rotate(${lerp(0,-7,eio(seg(lt,0,0.6)))})`);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`;
 }};

SC.door2={fade:0.06,build(){ return roomDoorSVG('d2'); },
 update(T,sc,el){
  const L=linesOf('door2'), lt=T-sc.s, d=sc.e-sc.s;
  const go=eio(seg(T,L[1].s,L[1].e+0.3));
  doorUpdate('d2',T,1,1-go*0.95,-go*260);
  el.style.transformOrigin='540px 1500px'; el.style.transform=`scale(${1.12+0.06*eio(seg(lt,0,d))})`;
 }};

function hallNum(p,num){ return hallSVG(p).replace('text-anchor="middle">۵</text>',`text-anchor="middle">${num}</text>`); }
const MORNING_TRAIL=[[610,1600,-62],[540,1640,-66],[470,1675,-70],[400,1705,-72],[330,1740,-74],[255,1770,-75],[180,1805,-76],[100,1840,-78],[20,1875,-80]];
SC.morning={fade:0.4,build(){
  return hallNum('hm','۸')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g>${trail(MORNING_TRAIL,0.8,.85)}</g>
   <g id="mo-hero" transform="translate(810,1900) scale(.62)">${hero('mh')}</g></svg>
   <div id="mo-time" class="abs" style="top:250px;left:0;right:0;text-align:center"><span class="badge" style="font-size:46px">صبح · ساعت ۷:۴۰</span></div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; hallUpdate('hm',T);
  const tm=$('mo-time'); const a=seg(lt,0.15,0.9); tm.style.clipPath=`inset(0 0 0 ${100-a*100}%)`; tm.style.opacity=a>0?1:0;
  setT('mh-head',`translate(0,-935) rotate(${lerp(0,12,eio(seg(lt,0.6,1.4)))})`);
  const b=blink(T,51,2.8); setT('mh-el',`translate(-6,8) scale(1,${b})`); setT('mh-er',`translate(-6,8) scale(1,${b})`);
  el.style.transformOrigin='420px 1700px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

SC.prints={fade:0.25,build(){
  let dots=''; for(let i=0;i<120;i++) dots+=`<circle cx="${hash(i)*1080}" cy="${600+hash(i+50)*1320}" r="${2+hash(i+9)*4}" fill="#8f877b"/>`;
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#b8b0a4"/>${dots}
   <rect x="0" y="0" width="1080" height="560" fill="#3f6b5a"/><rect x="230" y="0" width="620" height="560" fill="#80502f"/><rect x="260" y="0" width="560" height="530" fill="#744628" stroke="#683e22" stroke-width="8"/>
   <rect x="230" y="548" width="620" height="16" fill="#3a2414"/><rect x="0" y="560" width="1080" height="20" fill="#9e968a"/>
   <g>${footprint(620,820,-58,3.0,.9)}${footprint(410,1130,-66,3.0,.9)}${footprint(640,1440,-70,3.0,.85)}${footprint(400,1760,-74,3.0,.85)}</g></svg>
   <div id="pr-card" class="card" style="left:70px;right:70px;top:640px;height:250px;background:rgba(14,18,28,.88);padding:28px 42px">
    <div style="font-size:30px;font-weight:800;opacity:.6">جای پا</div>
    <div style="display:flex;align-items:baseline;gap:20px"><span style="font-family:Lz;font-size:60px">سایز</span><span id="pr-num" style="font-family:Lz;font-size:140px;color:#f5a524;line-height:1.1;text-shadow:0 0 40px rgba(245,165,36,.4)">۳۵</span><span id="pr-man" style="font-family:Lz;font-size:60px;opacity:0">· مردونه</span></div>
   </div>
   <div class="ttl" id="pr-t1" style="top:1000px;font-size:96px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.9)">مردی که اینجا زندگی کنه:</div>
   <div class="ttl box" id="pr-t2" style="top:1140px;font-size:140px">هیچ‌کس</div>`;
 },
 update(T,sc,el){
  const L=linesOf('prints'), lt=T-sc.s, d=sc.e-sc.s;
  const c=$('pr-card'), a=seg(lt,0.05,0.4), o=1-seg(T,L[2].s-0.2,L[2].s+0.1); c.style.opacity=a*o; c.style.transform=`translateY(${(1-eo(a))*-40}px)`;
  const n=Math.round(lerp(35,43,eo(seg(T,L[0].s-0.2,L[0].e)))); $('pr-num').textContent=fa(n);
  $('pr-man').style.opacity=seg(T,L[1].s,L[1].s+0.25);
  const pop=(id,t0)=>{const e=$(id); const k=seg(T,t0,t0+0.28); e.style.opacity=k; e.style.transform=`translateY(${(1-eo(k))*40}px) scale(${lerp(.9,1,backOut(k))})`;};
  pop('pr-t1',L[2].s); pop('pr-t2',L[3].e-0.08);
  const sh=T-(L[3].e-0.08); const s2=sh>0&&sh<0.35?(1-sh/0.35)*12:0;
  el.style.transformOrigin='540px 1200px'; el.style.transform=`scale(${1.02+0.08*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*30))-.5)*s2}px,0)`;
 }};

SC.stairs2={fade:0.3,build(){
  let steps=''; const N=11;
  for(let i=0;i<N;i++){ const t0=i/N,t1=(i+1)/N; const y0=lerp(1920,880,Math.pow(t0,.8)), y1=lerp(1920,880,Math.pow(t1,.8)); const hw0=lerp(620,150,t0), hw1=lerp(620,150,t1);
    const c=Math.round(lerp(196,120,t0)); steps+=`<path d="M${540-hw0},${y0} L${540+hw0},${y0} L${540+hw1},${y1} L${540-hw1},${y1}Z" fill="rgb(${c},${c-6},${c-16})"/><path d="M${540-hw0},${y0} L${540+hw0},${y0}" stroke="rgb(${c-50},${c-54},${c-60})" stroke-width="${lerp(10,2,t0)}"/>`;
    if(i>0&&i<N-1) steps+=footprint(540+(i%2?40:-40)*lerp(1,.3,t0),(y0+y1)/2,180+(i%2?-6:6),lerp(1.2,.35,t0),.85); }
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#e7dcc4"/>
  <path d="M0,0 L390,700 L390,880 L0,1920Z" fill="#d8ccb0"/><path d="M1080,0 L690,700 L690,880 L1080,1920Z" fill="#d3c6a8"/>
  <path d="M0,1180 L390,820 L390,880 L0,1920Z" fill="#3f6b5a"/><path d="M1080,1180 L690,820 L690,880 L1080,1920Z" fill="#3a6253"/>
  <rect x="390" y="560" width="300" height="320" fill="#2b2622"/><rect x="420" y="590" width="240" height="290" fill="#2c4246"/>
  ${steps}
  <path d="M60,1900 L430,760" stroke="#5a3d2b" stroke-width="14"/><path d="M1020,1900 L650,760" stroke="#5a3d2b" stroke-width="14"/>
  <g id="s2-hero" transform="translate(400,2560) scale(1.34)">${heroBack('s2b')}</g></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s,d=sc.e-sc.s; setT('s2b-head',`translate(0,-935) rotate(${wob(T,.3,2)*1.5+4})`);
  const bob=Math.abs(Math.sin(lt*4.0*Math.PI/2))*14;
  setT('s2-hero',`translate(400,${2560-eio(seg(lt,0,d))*40+bob}) scale(${1.34+0.04*eio(seg(lt,0,d))})`);
  el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.16*eio(seg(lt,0,d))})`;
 }};

SC.basement2={fade:0.3,build(){
  return basementBG('b2')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <defs><radialGradient id="b2g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
   <g>${trail([[300,1900,-100],[360,1780,-104],[420,1660,-106],[480,1560,-110]],0.75,.8)}</g>
   <g transform="translate(600,1478) rotate(-70) scale(.55)">${slipper('b2s')}</g>
   <circle id="b2-lockglow" cx="692" cy="1080" r="120" fill="url(#b2g)" opacity="0"/>
   <g transform="translate(880,1560) scale(.5)">${cat('b2c')}</g>
   <g id="b2-hero" transform="translate(210,2000) scale(1.0)" style="filter:brightness(.7)">${heroBack('b2h')}</g></svg>`;
 },
 update(T,sc,el){
  const L=linesOf('basement2'), lt=T-sc.s, d=sc.e-sc.s;
  const g=seg(T,L[1].s-0.1,L[1].s+0.3)*(.65+.35*Math.sin(T*6)); $('b2-lockglow').setAttribute('opacity',g);
  setT('b2c-el',`scale(1,${blink(T,61,2.4)})`); setT('b2c-er',`scale(1,${blink(T,61,2.4)})`); setT('b2c-tail',`rotate(${wob(T,.4)*10} 70 -18)`);
  setT('b2h-head',`translate(0,-935) rotate(${lerp(0,6,eio(seg(T,L[1].s,L[1].e)))})`);
  const fl=.6+.4*Math.abs(wob(T,3,5)); $('b2crack').style.opacity=fl; $('b2crack2').style.opacity=fl; $('b2poolE').style.opacity=fl;
  const z=eio(seg(T,L[2].s-0.2,L[2].e+0.2));
  el.style.transformOrigin='692px 1080px'; el.style.transform=`scale(${1+0.05*seg(lt,0,d)+0.35*z})`;
 }};

SC.reveal={fade:0.08,build(){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs><linearGradient id="rvd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22363a"/><stop offset="1" stop-color="#2d4448"/></linearGradient>
   <radialGradient id="rvp" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#f2a640" stop-opacity=".35"/><stop offset="1" stop-color="#f2a640" stop-opacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="#0b0f13"/>
   <rect x="0" y="0" width="1080" height="1180" fill="url(#rvd)"/><rect x="60" y="60" width="960" height="1060" rx="8" fill="none" stroke="#1e2f33" stroke-width="14"/>
   <rect x="560" y="300" width="70" height="200" rx="8" fill="#8d9196"/>
   ${padlock(700,520,3.4)}
   <rect x="0" y="1180" width="1080" height="20" fill="#ffb347" opacity=".6"/>
   <rect x="0" y="1200" width="1080" height="720" fill="#17120f"/><rect x="0" y="1200" width="1080" height="720" fill="url(#rvp)"/>
   <g transform="translate(420,1560) rotate(-62) scale(1.35)">${slipper('rvs')}</g>
   <g id="rv-cat" transform="translate(860,1820) scale(.85)">${cat('rvc')}</g></svg>
   <div class="ttl" id="rv-t1" style="top:820px;font-size:92px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.95)">کسی درو باز نکرده بود.</div>
   <div class="ttl" id="rv-t2" style="top:950px;font-size:110px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.95)">یکی از داخل</div>
   <div class="ttl box" id="rv-t3" style="top:1080px;font-size:118px">اومده بود بیرون.</div>`;
 },
 update(T,sc,el){
  const L=linesOf('reveal'), lt=T-sc.s, d=sc.e-sc.s;
  const pop=(id,t0)=>{const e=$(id); const k=seg(T,t0,t0+0.28); e.style.opacity=k; e.style.transform=`translateY(${(1-eo(k))*40}px) scale(${lerp(.9,1,backOut(k))})`;};
  pop('rv-t1',L[0].s); pop('rv-t2',L[1].s); pop('rv-t3',L[1].e-0.1);
  setT('rvc-head',`translate(0,-262) rotate(${-14+wob(T,.5)*3})`); setT('rvc-el',`scale(1,${blink(T,71,2.0)})`); setT('rvc-er',`scale(1,${blink(T,71,2.0)})`);
  const sh=T-(L[1].e-0.1); const s2=sh>0&&sh<0.4?(1-sh/0.4)*14:0;
  el.style.transformOrigin='700px 600px'; el.style.transform=`scale(${1.08-0.08*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*30))-.5)*s2}px,${(hash(Math.floor(T*30)+2)-.5)*s2}px)`;
 }};

SC.landlady={fade:0.05,build(){
  return hallNum('hl2','۵')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g id="l3-g" transform="translate(560,1700) scale(.95)">${lady('l3')}</g></svg>`;
 },
 update(T,sc,el){
  const L=linesOf('landlady'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('hl2',T);
  const m=talk(T,'landlady'); setT('l3-m',`scale(1,${1+m*3.4})`);
  const sq=T>L[1].s-0.1?0.55:1; const b=blink(T,81,3.3)*sq;
  setT('l3-el',`translate(4,0) scale(1,${b})`); setT('l3-er',`translate(4,0) scale(1,${b})`);
  setT('l3-head',`translate(0,-826) rotate(${lerp(0,-7,eio(seg(T,L[1].s-0.2,L[1].s+0.5)))})`);
  const jump=1-eo(seg(lt,0,0.35));
  el.style.transformOrigin='560px 900px'; el.style.transform=`scale(${1.0+0.18*jump+0.08*eio(seg(lt,0.4,d))}) translate(${(hash(Math.floor(T*30))-.5)*16*jump}px,0)`;
 }};

SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:112px;line-height:1.2">دمپایی دستِ توئه.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','نشونش<br>بده','#f5a524','c-a')}${doorCard('ب','قایمش<br>کن','#5fa8ff','c-b')}
  </div>
  <div id="c-foot" class="abs" style="top:1190px;left:0;right:0;text-align:center">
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
  const f=$('c-foot'), a4=seg(T,L[4].s-0.2,L[4].s+0.2); f.style.opacity=a4; f.style.transform=`translateY(${(1-eo(a4))*30}px) scale(${1+ (T>L[4].s&&T<L[4].e? .03*Math.sin(T*8):0)})`;
 }};

// ===================== EPISODE 3 SCENES (+ ad slots) =====================
const AD = window.ADS || {text:'محل تبلیغات شما',sub:'',bg:'#f5a524',fg:'#140c00',logo:null};
// generic ad panel (HTML). size = font scale
function adPanel(style,size=1,variant='board'){
  const logo = AD.logo ? `<img src="${AD.logo}" style="height:${70*size}px;margin-bottom:${8*size}px">` : '';
  const border = variant==='sticker' ? `border:${4*size}px dashed rgba(0,0,0,.25);` : '';
  return `<div class="adslot" style="position:absolute;${style};background:${AD.bg};color:${AD.fg};border-radius:${10*size}px;${border}display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 ${8*size}px ${30*size}px rgba(0,0,0,.35);overflow:hidden">
    ${logo}<div style="font-family:Lz;font-size:${46*size}px;line-height:1.15">${AD.text}</div>
    ${AD.sub?`<div style="font-family:Vz;font-weight:800;font-size:${17*size}px;margin-top:${6*size}px;opacity:.8;direction:rtl">${AD.sub}</div>`:''}</div>`;
}
// building notice board with an ad card (hallway)
function noticeBoard(x,y,s=1){
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${250*s}px;height:${330*s}px;background:#a9794a;border:${10*s}px solid #6e4a2a;border-radius:${6*s}px;box-shadow:0 10px 30px rgba(0,0,0,.25)">
    <div style="position:absolute;top:${6*s}px;left:0;right:0;text-align:center;font-family:Vz;font-weight:900;font-size:${20*s}px;color:#3a2410">تابلوی اعلانات</div>
    <div style="position:absolute;top:${40*s}px;right:${14*s}px;width:${90*s}px;height:${80*s}px;background:#fff;transform:rotate(3deg);font-family:Vz;font-size:${11*s}px;font-weight:700;color:#333;padding:${6*s}px;line-height:1.5">شارژ ساختمان<br>آذر ماه<br>—————</div>
    <div style="position:absolute;top:${48*s}px;left:${14*s}px;width:${100*s}px;height:${70*s}px;background:#f3ecd7;transform:rotate(-4deg);font-family:Vz;font-size:${11*s}px;font-weight:700;color:#333;padding:${6*s}px;line-height:1.5">قطعی آب<br>پنج‌شنبه</div>
    <div style="position:absolute;left:${18*s}px;right:${18*s}px;top:${142*s}px;height:${150*s}px;background:#fff;transform:rotate(-1.5deg);font-family:Vz;font-weight:800;font-size:${15*s}px;color:#333;padding:${10*s}px;line-height:1.7;text-align:center">جلسه‌ی ساکنین<br>جمعه، ساعت ۶ عصر<br><span style="font-weight:500;font-size:${12*s}px">لابی ساختمان — مدیریت</span></div>
    <div style="position:absolute;top:${132*s}px;left:${50*s}%;width:${14*s}px;height:${14*s}px;border-radius:50%;background:#d23b3b"></div></div>`;
}
function man(id){ // Behrouz — mid 40s, navy suit
  const SK='#c99572', SKD='#b07f5e';
  return `<g id="${id}">
  <ellipse cx="0" cy="0" rx="190" ry="26" fill="#000" opacity=".25"/>
  <rect x="-92" y="-345" width="72" height="330" rx="14" fill="#2a2f3d"/><rect x="20" y="-345" width="72" height="330" rx="14" fill="#262a37"/>
  <ellipse cx="-58" cy="-14" rx="58" ry="22" fill="#1a1a1a"/><ellipse cx="58" cy="-14" rx="58" ry="22" fill="#141414"/>
  <path d="M-160,-800 C-182,-700 -186,-500 -180,-330 L180,-330 C186,-500 182,-700 160,-800 C100,-830 -100,-830 -160,-800Z" fill="#23304d"/>
  <path d="M-60,-810 L0,-640 L60,-810 L30,-820 L0,-760 L-30,-820Z" fill="#f2f2ee"/>
  <path d="M-60,-810 L-12,-600 L-40,-560 L-100,-790Z M60,-810 L12,-600 L40,-560 L100,-790Z" fill="#1b2640"/>
  <path d="M0,-640 L0,-330" stroke="#1b2640" stroke-width="5"/>${[-560,-470].map(y=>`<circle cx="-14" cy="${y}" r="8" fill="#111827"/>`).join('')}
  <path d="M-120,-470 h60 M60,-470 h60" stroke="#1b2640" stroke-width="10"/><path d="M90,-700 h44 v10 h-44z" fill="#e6e6e6"/>
  <path d="M-160,-796 C-210,-700 -214,-560 -208,-430 L-158,-430 C-158,-560 -148,-680 -128,-742Z" fill="#202c47"/>
  <path d="M160,-796 C210,-700 214,-560 208,-430 L158,-430 C158,-560 148,-680 128,-742Z" fill="#1d2842"/>
  <circle cx="-182" cy="-410" r="28" fill="${SK}"/><circle cx="182" cy="-410" r="28" fill="${SKD}"/>
  <rect x="-34" y="-860" width="68" height="64" fill="${SKD}"/>
  <g id="${id}-head" transform="translate(0,-940)">
    <ellipse cx="-96" cy="10" rx="16" ry="24" fill="${SKD}"/><ellipse cx="96" cy="10" rx="16" ry="24" fill="${SKD}"/>
    <ellipse cx="0" cy="4" rx="94" ry="112" fill="${SK}"/>
    <path d="M-86,40 C-80,110 -40,118 0,118 C40,118 80,110 86,40 C70,80 40,92 0,92 C-40,92 -70,80 -86,40Z" fill="#5a4334" opacity=".55"/>
    <path d="M-30,62 q30,-12 60,0 q-30,10 -60,0Z" fill="#3b2a20" opacity=".8"/>
    <path d="M-96,-40 C-100,-110 -40,-128 0,-128 C50,-128 104,-110 96,-40 C86,-70 60,-86 0,-84 C-50,-86 -84,-74 -96,-40Z" fill="#1f1713"/>
    <path id="${id}-bl" d="M-74,-40 q26,-14 50,-4" stroke="#1f1713" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path id="${id}-br" d="M24,-44 q26,-10 50,4" stroke="#1f1713" stroke-width="11" fill="none" stroke-linecap="round"/>
    <g transform="translate(-42,-6)"><g id="${id}-el"><ellipse rx="11" ry="10" fill="#fff"/><circle r="7" fill="#2a1a12"/></g></g>
    <g transform="translate(42,-6)"><g id="${id}-er"><ellipse rx="11" ry="10" fill="#fff"/><circle r="7" fill="#2a1a12"/></g></g>
    <path d="M2,8 q-12,26 6,30" stroke="#9c6c4e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g transform="translate(0,78)"><ellipse id="${id}-m" rx="20" ry="3" fill="#5a2424"/></g>
  </g></g>`;
}
function handSlipper(id,sleeve='#5d6d47',cuff=null){ // arm coming from bottom-right holding a slipper
  return `<g id="${id}"><path d="M60,40 L420,260 L420,420 L-20,140Z" fill="${sleeve}"/>${cuff?`<path d="M40,60 L-10,150 L30,170 L80,80Z" fill="${cuff}"/>`:''}
   <g transform="translate(-10,40) rotate(-35) scale(.95)">${slipper(id+'-s')}</g>
   <ellipse cx="20" cy="110" rx="56" ry="46" fill="#f2c6a2"/><path d="M-20,90 q-20,10 -16,30 M-8,120 q-24,8 -18,26" stroke="#dca784" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
}
function voteCard(id,pct,label,color){
  return `<div id="${id}" class="card" style="left:70px;right:70px;top:230px;height:250px;background:rgba(14,18,28,.9);border:2px solid ${color}44;padding:26px 42px;box-shadow:0 30px 80px rgba(0,0,0,.5)">
    <div style="font-size:30px;font-weight:800;opacity:.6;color:#fff">رأیِ دیشب</div>
    <div style="display:flex;align-items:baseline;gap:22px"><span id="${id}-n" style="font-family:Lz;font-size:130px;color:${color};line-height:1.1;text-shadow:0 0 40px ${color}66">٪۰</span><span style="font-family:Lz;font-size:54px;color:#fff">${label}</span></div>
    <div style="height:14px;border-radius:8px;overflow:hidden;background:#2a303c;margin-top:6px"><div id="${id}-b" style="height:100%;width:0;background:${color}"></div></div></div>`;
}
function hallAd(p,num){ return hallNum(p,num); }

// ---- 1. vote / show slipper
SC.vote={fade:0.01,build(){
  return hallNum('h3a','۵')+noticeBoard(30,520,1.2)+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g id="v3-lady" transform="translate(560,1700) scale(.95)">${lady('l4')}</g>
   <g id="v3-hand" transform="translate(1200,1700)">${handSlipper('v3h')}</g></svg>`+voteCard('v3c',76,'گفتن: نشونش بده','#f5a524');
 },
 update(T,sc,el){
  const L=linesOf('vote'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('h3a',T); const V=window.VOTE3||76;
  const c=$('v3c'), a=seg(lt,0.05,0.45), o=1-seg(T,L[1].s-0.4,L[1].s-0.1); c.style.opacity=a*o; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v3c-n').textContent='٪'+fa(n); $('v3c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const h=eo(seg(T,L[1].s-0.5,L[1].s+0.1)); setT('v3-hand',`translate(${lerp(1200,800,h)},${lerp(1700,1330,h)})`);
  const m=talk(T,'landlady'); setT('l4-m',`scale(1,${1+m*3.4})`);
  const wide=T>L[1].s+0.4?1.25:1; const b=blink(T,91,3.1)*wide; setT('l4-el',`translate(6,4) scale(${wide},${b})`); setT('l4-er',`translate(6,4) scale(${wide},${b})`);
  setT('l4-head',`translate(0,-826) rotate(${lerp(0,4,eio(seg(T,L[1].s,L[1].s+0.6)))})`);
  el.style.transformOrigin='560px 1000px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`;
 }};

// ---- 2. sole close-up
SC.sole={fade:0.1,build(){
  let lugs=''; for(let i=0;i<7;i++)for(let j=0;j<3;j++) lugs+=`<rect x="${-58+j*42}" y="${-130+i*36}" width="30" height="20" rx="6" fill="#4a3018"/>`;
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#2a241f 0%,#0b0908 70%)"></div>
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="so-g" transform="translate(500,920) rotate(-20) scale(2.6)">
   <path d="M0,-170 C60,-170 76,-112 72,-44 C68,22 80,90 64,136 C50,170 -50,170 -64,136 C-80,90 -68,22 -72,-44 C-76,-112 -60,-170 0,-170Z" fill="#5c3f24"/>
   ${lugs}
   <circle cx="0" cy="110" r="30" fill="#6b4a2a" stroke="#3e2a17" stroke-width="4"/><text x="0" y="122" font-family="Vz" font-weight="900" font-size="34" fill="#2c1c0e" text-anchor="middle">۴۳</text>
   <path d="M-50,-60 q30,-20 60,8 q22,18 40,-6 M-40,30 q40,24 80,2" stroke="#7a5532" stroke-width="16" fill="none" opacity=".9"/>
   <circle cx="30" cy="-120" r="14" fill="#7a5532"/><circle cx="-34" cy="70" r="11" fill="#7a5532"/></g>
   <g transform="translate(860,1480) rotate(-30)"><path d="M0,0 L520,120 L520,400 L-60,200Z" fill="#5d6d47"/><ellipse cx="-20" cy="90" rx="80" ry="64" fill="#f2c6a2"/></g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; setT('so-g',`translate(500,920) rotate(${-20+lt*3}) scale(${2.6+0.15*eio(seg(lt,0,d))})`); }};

// ---- 3. husband (Mahin close-up)
SC.husband={fade:0.06,build(){
  return `<div style="position:absolute;inset:0;filter:blur(6px);transform:scale(1.2);transform-origin:540px 700px">${hallNum('h3b','۵')}${noticeBoard(30,520,1.2)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2280) scale(1.55)">${lady('l5')}</g></svg>`;
 },
 update(T,sc,el){
  const L=linesOf('husband'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('h3b',T);
  const m=talk(T,'landlady'); setT('l5-m',`scale(1,${1+m*3.4})`);
  const down=eio(seg(T,L[1].s-0.2,L[1].s+0.3))*8; const b=blink(T,93,2.7);
  setT('l5-el',`translate(${-4},${down}) scale(1,${b})`); setT('l5-er',`translate(${-4},${down}) scale(1,${b})`);
  setT('l5-head',`translate(0,-826) rotate(${lerp(-2,3,eio(seg(lt,0,d)))})`);
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

// ---- 4. trust meter on the stairs
function stairsLight(p,prints=false){
  let steps=''; const N=11;
  for(let i=0;i<N;i++){ const t0=i/N,t1=(i+1)/N; const y0=lerp(1920,880,Math.pow(t0,.8)), y1=lerp(1920,880,Math.pow(t1,.8)); const hw0=lerp(620,150,t0), hw1=lerp(620,150,t1);
    const c=Math.round(lerp(196,120,t0)); steps+=`<path d="M${540-hw0},${y0} L${540+hw0},${y0} L${540+hw1},${y1} L${540-hw1},${y1}Z" fill="rgb(${c},${c-6},${c-16})"/><path d="M${540-hw0},${y0} L${540+hw0},${y0}" stroke="rgb(${c-50},${c-54},${c-60})" stroke-width="${lerp(10,2,t0)}"/>`; }
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#e7dcc4"/>
  <path d="M0,0 L390,700 L390,880 L0,1920Z" fill="#d8ccb0"/><path d="M1080,0 L690,700 L690,880 L1080,1920Z" fill="#d3c6a8"/>
  <path d="M0,1180 L390,820 L390,880 L0,1920Z" fill="#3f6b5a"/><path d="M1080,1180 L690,820 L690,880 L1080,1920Z" fill="#3a6253"/>
  <rect x="390" y="560" width="300" height="320" fill="#2b2622"/><rect x="420" y="590" width="240" height="290" fill="#2c4246"/>
  ${steps}<path d="M60,1900 L430,760" stroke="#5a3d2b" stroke-width="14"/><path d="M1020,1900 L650,760" stroke="#5a3d2b" stroke-width="14"/></svg>`;
}
function stickerAd(x,y,rot,s){ return `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${rot}deg) skewY(${rot>0?-14:14}deg);transform-origin:center">${adPanel(`position:relative;width:${230*s}px;height:${150*s}px`,0.62*s,'sticker')}</div>`; }
SC.trust={fade:0.25,build(){
  return stairsLight('t3')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2330) scale(1.3)">${hero('t3h')}</g></svg>
   <div id="t3-card" class="card" style="left:70px;right:70px;top:230px;height:190px;background:rgba(14,18,28,.9);border:2px solid rgba(255,80,80,.35);padding:22px 40px">
    <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:32px;font-weight:900;color:#fff">اعتمادِ مهین خانم</span><span id="t3-n" style="font-family:Lz;font-size:84px;color:#ff5a5a">▼ ٪۶۲</span></div>
    <div style="height:16px;border-radius:9px;overflow:hidden;background:#2a303c;margin-top:10px"><div id="t3-b" style="height:100%;width:62%;background:linear-gradient(90deg,#ff5a5a,#f5a524)"></div></div></div>`;
 },
 update(T,sc,el){
  const L=linesOf('trust'), lt=T-sc.s, d=sc.e-sc.s;
  const c=$('t3-card'), a=seg(lt,0.05,0.4); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-40}px)`;
  const v=Math.round(lerp(62,41,eio(seg(T,L[0].e-0.8,L[0].e+0.4)))); $('t3-n').textContent='▼ ٪'+fa(v); $('t3-b').style.width=v+'%';
  const shk=(v<62&&v>41)?(hash(Math.floor(T*30))-.5)*6:0; c.style.marginLeft=shk+'px';
  const m=talk(T,'you'); setT('t3h-m',`scale(1,${1+m*3.4})`); const b=blink(T,95,2.6); setT('t3h-el',`scale(1,${b})`); setT('t3h-er',`scale(1,${b})`);
  setT('t3h-bl','translate(0,-4) rotate(8 -50 -50)'); setT('t3h-br','translate(0,-4) rotate(-8 50 -50)');
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

// ---- 5. warn (angry Mahin)
SC.warn={fade:0.06,build(){
  return hallNum('h3c','۵')+noticeBoard(30,520,1.2)+`<div id="w3-red" style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 30%,rgba(120,0,10,.45) 100%);opacity:0"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(600,2050) scale(1.25)">${lady('l6')}</g></svg>`;
 },
 update(T,sc,el){
  const L=linesOf('warn'), lt=T-sc.s, d=sc.e-sc.s; hallUpdate('h3c',T);
  const m=talk(T,'landlady'); setT('l6-m',`scale(1.1,${1+m*3.6})`);
  const b=blink(T,97,3.6)*0.55; setT('l6-el',`scale(1,${b})`); setT('l6-er',`scale(1,${b})`);
  setT('l6-head',`translate(0,-826) rotate(${wob(T,.3,2)*1.5})`);
  $('w3-red').style.opacity=eio(seg(lt,0,d))*0.9;
  const k=T-L[3].s; const s2=k>0&&k<0.4?(1-k/0.4)*10:0;
  el.style.transformOrigin='600px 900px'; el.style.transform=`scale(${1+0.16*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*30))-.5)*s2}px,0)`;
 }};

// ---- 6. lockdoor (Mahin beside basement door)
SC.lockdoor={fade:0.3,build(){
  return basementBG('ld')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <defs><radialGradient id="ldg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
   <circle id="ld-glow" cx="692" cy="1080" r="110" fill="url(#ldg)" opacity="0"/>
   <g transform="translate(300,1560) scale(.72)" style="filter:brightness(.8)">${lady('l7')}</g></svg>`;
 },
 update(T,sc,el){
  const lt=T-sc.s, d=sc.e-sc.s; const fl=.6+.4*Math.abs(wob(T,3,5)); $('ldcrack').style.opacity=fl; $('ldcrack2').style.opacity=fl; $('ldpoolE').style.opacity=fl;
  $('ld-glow').setAttribute('opacity',seg(lt,0.1,0.5)*(1-seg(lt,1.4,2.0))*(.7+.3*Math.sin(T*8)));
  const b=blink(T,99,3.0)*0.7; setT('l7-el',`translate(8,0) scale(1,${b})`); setT('l7-er',`translate(8,0) scale(1,${b})`);
  el.style.transformOrigin='540px 1200px'; el.style.transform=`scale(${1.05+0.06*eio(seg(lt,0,d))})`;
 }};

// ---- 7. night exterior + BILLBOARD
SC.night={fade:0.4,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.42) saturate(.75) hue-rotate(-12deg)">${buildingSVG()}</div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,30,70,.55),rgba(10,10,30,.25) 60%,rgba(0,0,0,.4))"></div>
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   ${[[120,180],[340,520],[700,180],[900,870],[120,870],[700,520]].map(([x,y])=>`<rect x="${x}" y="${y}" width="126" height="206" fill="#f6c96a" opacity=".55"/>`).join('')}
   <rect x="602" y="440" width="456" height="330" fill="#1a1a1a"/><path d="M660,770 L660,860 M1000,770 L1000,860" stroke="#222" stroke-width="16"/>
   <circle cx="87" cy="1150" r="60" fill="#ffd27a" opacity=".35"/>
   <g transform="translate(860,1520)"><rect x="-110" y="-150" width="220" height="150" rx="10" fill="#2f6b3e"/><rect x="-118" y="-170" width="236" height="30" rx="8" fill="#285c35"/><rect x="-80" y="-120" width="160" height="10" fill="#245431"/><circle cx="-80" cy="4" r="14" fill="#111"/><circle cx="80" cy="4" r="14" fill="#111"/></g>
   <g id="n3-lady" transform="translate(560,1560) scale(.34)">${lady('l8')}<g transform="translate(150,-420)"><path d="M-50,0 C-70,60 -60,160 0,170 C60,160 70,60 50,0 C30,-20 -30,-20 -50,0Z" fill="#111"/><path d="M-10,-10 q10,-26 20,0" stroke="#111" stroke-width="10" fill="none"/></g></g>
  </svg>
  <div id="n3-bb" style="position:absolute;left:614px;top:452px;width:432px;height:306px;box-shadow:0 0 60px rgba(255,210,120,.35)">${adPanel('inset:0',1.35)}</div>
  <div style="position:absolute;left:612px;top:420px;width:436px;height:16px;display:flex;justify-content:space-around">${'<div style="width:40px;height:16px;background:#ddd;border-radius:4px;box-shadow:0 10px 30px 10px rgba(255,240,200,.35)"></div>'.repeat(4)}</div>
  <div class="abs" id="n3-time" style="top:250px;left:0;right:0;text-align:center"><span class="badge">همون شب</span></div>`;
 },
 update(T,sc,el){
  const L=linesOf('night'), lt=T-sc.s, d=sc.e-sc.s;
  const tm=$('n3-time'); const a=seg(lt,0.1,0.7); tm.style.clipPath=`inset(0 0 0 ${100-a*100}%)`;
  const p=eio(seg(lt,0.2,d*0.8)); const x=lerp(560,760,p); const bob=Math.abs(Math.sin(lt*7))*6;
  setT('n3-lady',`translate(${x},${1560-bob}) scale(.34)`);
  const look=Math.sin(T*2.2)*10*seg(T,L[1].s,L[1].e); setT('l8-head',`translate(0,-826) rotate(${look})`);
  const fl=.92+.08*Math.sin(T*13)*Math.sin(T*3); $('n3-bb').style.opacity=fl;
  el.style.transformOrigin='700px 1300px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`;
 }};

// ---- 8. vent on the sidewalk (+ newspaper ad)
SC.vent={fade:0.3,build(){
  let bricks=''; for(let r=0;r<22;r++)for(let c=0;c<8;c++) bricks+=`<rect x="${(r%2?-70:0)+c*140}" y="${r*44}" width="134" height="40" fill="${['#3a2c25','#34271f','#3f3028'][(r*3+c)%3]}"/>`;
  let bars=''; for(let i=0;i<11;i++) bars+=`<rect x="${250+i*56}" y="720" width="14" height="380" fill="#2b2b2b"/>`;
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#0d0b0a"/>${bricks}
   <rect x="0" y="1260" width="1080" height="660" fill="#2a2724"/><rect x="0" y="1260" width="1080" height="18" fill="#454039"/>
   <rect x="230" y="700" width="620" height="420" fill="#0a0806"/>
   <g id="v4-paper"><rect x="250" y="720" width="300" height="380" fill="#d9d3c3"/><rect x="550" y="720" width="280" height="380" fill="#b58c5a"/>
    <path d="M560,760 L820,1080 M820,760 L560,1060" stroke="#9c774a" stroke-width="6"/></g>
   ${bars}<rect x="230" y="700" width="620" height="22" fill="#3a3a3a"/><rect x="230" y="1100" width="620" height="22" fill="#3a3a3a"/>
   <g id="v4-rings"></g>
   <g transform="translate(560,1560) scale(1.0)">${catScared('v4c')}</g></svg>
   <div class="ttl" id="v4-t1" style="top:300px;font-size:104px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.95)">از داخل</div>
   <div class="ttl box" id="v4-t2" style="top:440px;font-size:118px">جواب اومد.</div>
   <div style="position:absolute;left:256px;top:726px;width:288px;height:368px;overflow:hidden;font-family:Vz;color:#222;direction:rtl">
     <div style="font-family:Lz;font-size:40px;text-align:center;border-bottom:3px solid #222">روزنامه‌ی شهر</div>
     <div style="font-size:13px;font-weight:800;line-height:1.5;padding:6px 8px;opacity:.75">بارش برف در ارتفاعات · ترافیک سنگین در بزرگراه‌ها · افزایش قیمت اجاره‌بها در پایتخت</div>
     ${adPanel('left:10px;right:10px;top:150px;height:190px',0.78)}</div>`;
 },
 update(T,sc,el){
  const L=linesOf('vent'), lt=T-sc.s, d=sc.e-sc.s;
  let rings=''; const r0=CUES.answer; for(const kt of [r0, r0+0.5]){ const dt=T-kt; if(dt<0||dt>1.2) continue; for(let r=0;r<3;r++){ const q=dt-r*0.13; if(q<0) continue; rings+=`<rect x="${540-(300+q*300)}" y="${910-(200+q*200)}" width="${2*(300+q*300)}" height="${2*(200+q*200)}" rx="${80+q*200}" fill="none" stroke="#f3c27a" stroke-width="${5*(1-q/1.2)}" opacity="${clamp(1-q)*.7}"/>`; } }
  $('v4-rings').innerHTML=rings;
  setT('v4c-head',`translate(175,-150) rotate(${-8+Math.sin(T*3)*3})`); setT('v4c-tail',`rotate(${wob(T,1.0)*6} -125 -150)`);
  const z=eio(seg(T,L[2].s,L[3].e));
  const pop=(id,t0)=>{const e=$(id); const k=seg(T,t0,t0+0.28); e.style.opacity=k; e.style.transform=`translateY(${(1-eo(k))*40}px) scale(${lerp(.9,1,backOut(k))})`;};
  pop('v4-t1',(CUES.answer||0)+0.1); pop('v4-t2',(CUES.answer||0)+0.45);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.0+0.12*z})`;
 }};

// ---- 9. bleach (morning stairs + sticker ad)
SC.bleach={fade:0.4,build(){
  return stairsLight('b3')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   ${Array.from({length:18},(_,i)=>`<ellipse cx="${300+hash(i)*480}" cy="${1100+hash(i+7)*760}" rx="${30+hash(i+3)*60}" ry="${6+hash(i+5)*8}" fill="#fff" opacity="${.15+hash(i+9)*.25}"/>`).join('')}
   <g transform="translate(860,1780)"><rect x="-40" y="-150" width="80" height="150" rx="16" fill="#f4f4f4"/><rect x="-18" y="-178" width="36" height="32" rx="6" fill="#2b6cc4"/><rect x="-30" y="-110" width="60" height="50" rx="6" fill="#2b6cc4" opacity=".85"/></g></svg>
   <div class="abs" id="b3-time" style="top:250px;left:0;right:0;text-align:center"><span class="badge">صبح · ساعت ۷:۱۵</span></div>`;
 },
 update(T,sc,el){
  const lt=T-sc.s, d=sc.e-sc.s; const tm=$('b3-time'); const a=seg(lt,0.1,0.8); tm.style.clipPath=`inset(0 0 0 ${100-a*100}%)`;
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.1*eio(seg(lt,0,d))})`;
 }};

// ---- 10. knock (door from inside, shadows)
SC.knock={fade:0.3,build(){ return roomDoorSVG('kn'); },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const k=knockAmt(T);
  doorUpdate('kn',T,1,1); setT('kn-door',''); el.style.transformOrigin='540px 1200px';
  el.style.transform=`scale(${1.05+0.05*eio(seg(lt,0,d))}) translate(${(hash(Math.floor(T*60))-.5)*10*k}px,0)`; }};

// ---- 11. peephole (fisheye)
SC.peephole={fade:0.15,build(){
  return `<div style="position:absolute;inset:0;background:#000"></div>
  <div id="ph-eye" style="position:absolute;left:90px;top:420px;width:900px;height:900px;border-radius:50%;overflow:hidden;box-shadow:inset 0 0 120px 60px #000">
    <div style="position:absolute;left:-90px;top:-420px;width:1080px;height:1920px;transform:scale(1.15);transform-origin:540px 870px">${stairsLight('ph')}
     <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2140) scale(1.25)">${man('bz')}</g></svg></div>
    <div style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.85) 72%,#000 80%)"></div>
  </div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s;
  const m=talk(T,'behrouz'); setT('bz-m',`scale(1,${1+m*3.4})`); const b=blink(T,101,2.8); setT('bz-el',`scale(1,${b})`); setT('bz-er',`scale(1,${b})`);
  setT('bz-head',`translate(0,-940) rotate(${wob(T,.3,1)*2})`);
  $('ph-eye').style.transform=`scale(${1+0.04*eio(seg(lt,0,d))})`; }};

// ---- 12. bag with the slipper
SC.bag={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#2c2a26 0%,#0c0b0a 70%)"></div>
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="bg3" transform="translate(540,0)">
   <rect x="-70" y="-40" width="140" height="420" fill="#23304d"/><rect x="-74" y="360" width="148" height="40" fill="#f2f2ee"/>
   <ellipse cx="0" cy="440" rx="80" ry="62" fill="#c99572"/>
   <path d="M-230,470 L230,470 L250,1260 C250,1290 -250,1290 -250,1260Z" fill="#cfe3ee" opacity=".28" stroke="#e8f4fa" stroke-width="4"/>
   <rect x="-230" y="462" width="460" height="16" fill="#c0262d" opacity=".85"/>
   <g transform="translate(0,880) rotate(-8) scale(1.3)">${slipper('bgs')}</g>
   <path d="M-200,520 L-180,1220 M190,540 L170,1200" stroke="#fff" stroke-width="6" opacity=".35"/></g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; setT('bg3',`translate(540,${lerp(-60,40,eo(seg(lt,0,0.6)))}) rotate(${Math.sin(T*1.6)*2} 0 440)`);
  el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// ---- 13. ask (Behrouz on the stairs) + building report
SC.ask={fade:0.3,build(){
  return stairsLight('ak')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2360) scale(1.45)">${man('bz2')}</g></svg>
  <div id="ak-doc" style="position:absolute;left:110px;top:620px;width:860px;height:600px;transform:rotate(-8deg);opacity:0">
    <div style="position:absolute;inset:0;background:#c9a46a;border-radius:10px;box-shadow:0 30px 80px rgba(0,0,0,.6)"></div>
    <div style="position:absolute;left:60px;right:60px;top:60px;bottom:120px;background:#f6f1e4;padding:34px 40px;font-family:Vz;color:#222">
      <div style="font-family:Lz;font-size:56px">گزارش بازدید ساختمان</div>
      <div style="height:10px;background:#ccc;margin:22px 0 14px;border-radius:5px;width:90%"></div><div style="height:10px;background:#ccc;margin:14px 0;border-radius:5px;width:75%"></div><div style="height:10px;background:#ccc;margin:14px 0;border-radius:5px;width:82%"></div>
      <div style="font-weight:900;font-size:30px;margin-top:18px">وضعیت سازه‌ی زیرزمین:</div>
      <div id="ak-stamp" style="position:absolute;left:40px;bottom:40px;border:7px solid #c0262d;color:#c0262d;font-family:Lz;font-size:76px;padding:0 26px;transform:rotate(-12deg);border-radius:12px">پرخطر</div></div>
  </div>`;
 },
 update(T,sc,el){ const L=linesOf('ask'), lt=T-sc.s,d=sc.e-sc.s;
  const m=talk(T,'behrouz'); setT('bz2-m',`scale(1,${1+m*3.4})`); const b=blink(T,103,2.6); setT('bz2-el',`scale(1,${b})`); setT('bz2-er',`scale(1,${b})`);
  setT('bz2-head',`translate(0,-940) rotate(${lerp(0,-4,eio(seg(lt,0,d)))})`); setT('bz2-bl','translate(0,-6)'); setT('bz2-br','translate(0,-6)');
  const dc=$('ak-doc'), a=seg(T,L[0].e+0.25,L[0].e+0.7); dc.style.opacity=a; dc.style.transform=`translateY(${(1-eo(a))*300}px) rotate(-8deg)`;
  const st=$('ak-stamp'), s=seg(T,L[0].e+1.0,L[0].e+1.2); st.style.opacity=s; st.style.transform=`rotate(-12deg) scale(${lerp(2.2,1,eo(s))})`;
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// ---- 14. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:118px;line-height:1.2">بهروز منتظره.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','دروغ<br>بگو','#f5a524','c-a')}${doorCard('ب','راستشو<br>بگو','#5fa8ff','c-b')}
  </div>
  <div id="c-foot" class="abs" style="top:1190px;left:0;right:0;text-align:center">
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
  const f=$('c-foot'), a4=seg(T,L[3].s-0.2,L[3].s+0.2); f.style.opacity=a4; f.style.transform=`translateY(${(1-eo(a4))*30}px) scale(${1+ (T>L[3].s&&T<L[3].e? .03*Math.sin(T*8):0)})`;
 }};

// ---- 15. end card + sponsor slot
(function(){ const base=SC.end; SC.end={fade:base.fade,
  build(){ return base.build().replace('درِ زیرزمین · قسمت ۳','درِ زیرزمین · قسمت ۴')+`
   <div id="e-spon" class="abs" style="top:700px;left:150px;right:150px;height:150px;display:flex;align-items:center;gap:22px;opacity:0">
    <div style="font-size:26px;font-weight:800;opacity:.6;white-space:nowrap">حامی این قسمت</div>
    ${adPanel('position:relative;flex:1;height:120px',0.9)}</div>`; },
  update(T,sc,el){ base.update(T,sc,el); const lt=T-sc.s; const a=seg(lt,1.8,2.3); const s=$('e-spon'); s.style.opacity=a; s.style.transform=`translateY(${(1-eo(a))*40}px)`; }}; })();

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

// ===================== EPISODE 5 SCENES =====================
function oldMan(id){ // Mansour — frail, pyjamas + cardigan
  const SK='#e2b896', SKD='#c99c7b';
  return `<g id="${id}">
  <ellipse cx="0" cy="0" rx="150" ry="22" fill="#000" opacity=".25"/>
  <rect x="-70" y="-300" width="56" height="290" rx="12" fill="#7d8aa6"/><rect x="14" y="-300" width="56" height="290" rx="12" fill="#74809b"/>
  ${Array.from({length:6},(_,i)=>`<path d="M${-70+i*24},-300 v290" stroke="#9aa6bf" stroke-width="5"/>`).join('')}
  <ellipse cx="-44" cy="-12" rx="46" ry="17" fill="#5a3b44"/><ellipse cx="44" cy="-12" rx="46" ry="17" fill="#50343c"/>
  <path d="M-128,-720 C-150,-640 -158,-460 -150,-280 L150,-280 C158,-460 150,-640 128,-720 C70,-748 -70,-748 -128,-720Z" fill="#c8b08a"/>
  <path d="M-40,-730 L-20,-290 M40,-730 L20,-290" stroke="#b39a74" stroke-width="7"/>
  <path d="M-40,-736 L0,-660 L40,-736Z" fill="#9aa6bf"/>${Array.from({length:4},(_,i)=>`<path d="M${-30+i*20},-726 v60" stroke="#7d8aa6" stroke-width="4"/>`).join('')}
  <path d="M-128,-716 C-176,-630 -180,-500 -172,-400 L-128,-400 C-128,-500 -120,-620 -104,-680Z" fill="#bfa67f"/>
  <path d="M128,-716 C176,-630 180,-500 172,-400 L128,-400 C128,-500 120,-620 104,-680Z" fill="#b39a74"/>
  <circle cx="-150" cy="-385" r="24" fill="${SK}"/><circle cx="150" cy="-385" r="24" fill="${SKD}"/>
  <rect x="-26" y="-790" width="52" height="60" fill="${SKD}"/>
  <g id="${id}-head" transform="translate(0,-860)">
    <ellipse cx="-80" cy="8" rx="14" ry="22" fill="${SKD}"/><ellipse cx="80" cy="8" rx="14" ry="22" fill="${SKD}"/>
    <ellipse cx="0" cy="0" rx="80" ry="94" fill="${SK}"/>
    <path d="M-78,-20 C-84,-70 -40,-96 0,-96 C40,-96 84,-70 78,-20 C70,-50 50,-58 40,-58 C20,-40 -20,-40 -40,-58 C-50,-58 -70,-50 -78,-20Z" fill="#d9d6d0"/>
    <path d="M-70,30 C-66,96 -30,110 0,110 C30,110 66,96 70,30 C58,70 30,80 0,80 C-30,80 -58,70 -70,30Z" fill="#e8e5e0"/>
    <path d="M-40,-40 q20,-6 40,0 M-30,-28 q30,-4 60,0" stroke="#c99c7b" stroke-width="3" fill="none"/>
    <path id="${id}-bl" d="M-58,-22 q18,-8 36,0" stroke="#d9d6d0" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path id="${id}-br" d="M22,-22 q18,-8 36,0" stroke="#d9d6d0" stroke-width="9" fill="none" stroke-linecap="round"/>
    <g transform="translate(-32,0)"><g id="${id}-el"><ellipse rx="8" ry="5" fill="#2a1d1a"/></g></g>
    <g transform="translate(32,0)"><g id="${id}-er"><ellipse rx="8" ry="5" fill="#2a1d1a"/></g></g>
    <path d="M-46,10 q14,6 28,0 M18,10 q14,6 28,0" stroke="#b98a6a" stroke-width="3" fill="none"/>
    <path d="M0,14 q-10,20 4,24" stroke="#b98a6a" stroke-width="5" fill="none"/>
    <g transform="translate(0,58)"><ellipse id="${id}-m" rx="14" ry="3" fill="#6b3a3a"/></g>
  </g></g>`;
}
function leila(id){ // neighbour — young woman, headscarf + manteau
  const SK='#efc8a8', SKD='#d9ac8b';
  return `<g id="${id}">
  <ellipse cx="0" cy="0" rx="150" ry="22" fill="#000" opacity=".25"/>
  <rect x="-66" y="-330" width="52" height="320" rx="12" fill="#2a3550"/><rect x="14" y="-330" width="52" height="320" rx="12" fill="#253049"/>
  <ellipse cx="-42" cy="-12" rx="44" ry="17" fill="#eee"/><ellipse cx="42" cy="-12" rx="44" ry="17" fill="#e4e4e4"/>
  <path d="M-120,-760 C-142,-680 -150,-500 -152,-300 L152,-300 C150,-500 142,-680 120,-760 C70,-786 -70,-786 -120,-760Z" fill="#2f8f86"/>
  <path d="M0,-740 L0,-310" stroke="#267a72" stroke-width="5"/>${[-660,-580,-500,-420].map(y=>`<circle cx="-14" cy="${y}" r="7" fill="#1f5e58"/>`).join('')}
  <path d="M-120,-756 C-166,-676 -170,-540 -164,-440 L-120,-440 C-120,-540 -112,-650 -96,-712Z" fill="#2a8279"/>
  <path d="M120,-756 C166,-676 170,-540 164,-440 L120,-440 C120,-540 112,-650 96,-712Z" fill="#267a72"/>
  <circle cx="-142" cy="-424" r="24" fill="${SK}"/><circle cx="142" cy="-424" r="24" fill="${SKD}"/>
  <g id="${id}-head" transform="translate(0,-880)">
    <path d="M-104,-10 C-110,-110 -50,-140 0,-140 C50,-140 110,-110 104,-10 C110,60 90,120 70,150 L-70,150 C-90,120 -110,60 -104,-10Z" fill="#d9a441"/>
    <ellipse cx="0" cy="10" rx="74" ry="86" fill="${SK}"/>
    <path d="M-80,-30 C-70,-90 70,-90 80,-30 C60,-60 30,-66 0,-66 C-30,-66 -60,-60 -80,-30Z" fill="#3b281d"/>
    <path d="M-86,-40 C-80,-110 80,-110 86,-40 C70,-96 -70,-96 -86,-40Z" fill="#c8922f"/>
    <path id="${id}-bl" d="M-50,-14 q16,-8 32,0" stroke="#3b281d" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path id="${id}-br" d="M18,-14 q16,-8 32,0" stroke="#3b281d" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g transform="translate(-30,10)"><g id="${id}-el"><ellipse rx="9" ry="11" fill="#1b1b1b"/><circle cx="-3" cy="-3" r="3" fill="#fff"/></g></g>
    <g transform="translate(30,10)"><g id="${id}-er"><ellipse rx="9" ry="11" fill="#1b1b1b"/><circle cx="-3" cy="-3" r="3" fill="#fff"/></g></g>
    <ellipse cx="-46" cy="40" rx="15" ry="8" fill="#ee9c8a" opacity=".45"/><ellipse cx="46" cy="40" rx="15" ry="8" fill="#ee9c8a" opacity=".45"/>
    <path d="M0,22 q-8,14 4,18" stroke="#c98d6c" stroke-width="4" fill="none"/>
    <g transform="translate(0,58)"><ellipse id="${id}-m" rx="15" ry="3" fill="#a3343f"/></g>
  </g></g>`;
}
function badgeAt(text,col='#f5a524',top=250){ return `<div class="abs bdg" style="top:${top}px;left:0;right:0;text-align:center"><span class="badge" style="border-color:${col};color:${col}">${text}</span></div>`; }
function phoneScreen(id,name,sub){
  return `<div class="phone" id="${id}" style="left:250px;top:330px;width:580px;height:1060px;background:linear-gradient(180deg,#1b2a44,#0a0d14)">
   <div class="notch"></div>
   <div style="text-align:center;margin-top:150px;font-size:30px;opacity:.7;font-weight:700">${sub}</div>
   <div style="text-align:center;margin-top:30px"><div style="width:180px;height:180px;border-radius:90px;margin:0 auto;background:#3a4a6a;display:flex;align-items:center;justify-content:center;font-family:Lz;font-size:90px">ب</div></div>
   <div style="text-align:center;font-family:Lz;font-size:66px;margin-top:20px">${name}</div>
   <div style="position:absolute;bottom:110px;left:0;right:0;display:flex;justify-content:space-around">
    <div style="width:130px;height:130px;border-radius:65px;background:#e0443e"></div><div class="ph-acc" style="width:130px;height:130px;border-radius:65px;background:#33c759"></div></div></div>`;
}

// 1. vote (Behrouz on the stairs)
SC.vote={fade:0.01,build(){
  return stairsLight('v5')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2330) scale(1.35)">${man('b5v')}</g></svg>`+voteCard('v5c',74,'گفتن: به بهروز کمک کن','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE5||74;
  const c=$('v5c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v5c-n').textContent='٪'+fa(n); $('v5c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const b=blink(T,121,2.8); setT('b5v-el',`scale(1,${b})`); setT('b5v-er',`scale(1,${b})`);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 2. rewind: two hours earlier — Mahin wakes Mansour in the basement room
SC.rewind={fade:0.2,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.55) saturate(.6)">${SC.room.build().replace(/<div class="ttl"[\s\S]*$/,'')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="rw-man" transform="translate(470,1420) scale(.62)">${oldMan('mn1')}</g>
    <g transform="translate(760,1560) scale(.72)">${lady('l10')}</g></svg>
   <div id="rw-vhs" style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 2px,rgba(0,0,0,0) 2px 6px);mix-blend-mode:overlay"></div>
   ${badgeAt('◀◀ دو ساعت قبل','#e8d9b5')}`;
 },
 update(T,sc,el){ const L=linesOf('rewind'), lt=T-sc.s, d=sc.e-sc.s;
  const ml=talk(T,'landlady'); setT('l10-m',`scale(1,${1+ml*3.2})`); setT('l10-head','translate(0,-826) rotate(-8)');
  const mm=talk(T,'mansour'); setT('mn1-m',`scale(1,${1+mm*3.2})`);
  const up=eio(seg(T,L[2].s,L[2].e+0.5)); setT('rw-man',`translate(470,${1420-up*30}) scale(.62)`); setT('mn1-head',`translate(0,-860) rotate(${lerp(-10,0,up)})`);
  const g=lt<0.4?(hash(Math.floor(T*30))-.5)*30:0; el.style.transform=`translate(${g}px,0) scale(${1.02+0.04*eio(seg(lt,0,d))})`;
  el.style.filter=lt<0.4?'hue-rotate(40deg) saturate(1.6)':'sepia(.35)'; }};

// 3. upstairs: "part 3 · that night" — Mahin leads Mansour up the dark stairs
SC.upstairs={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.35) saturate(.5)">${stairsLight('us5')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="us-a" transform="translate(500,1500) scale(.38)" style="filter:brightness(.4)">${oldMan('mn2')}</g>
    <g id="us-b" transform="translate(600,1520) scale(.36)" style="filter:brightness(.4)">${lady('l11')}</g></svg>
   ${badgeAt('قسمت ۳ · همون شب','#e8d9b5')}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const p=eio(seg(lt,0,d)); const bob=Math.abs(Math.sin(lt*5))*8;
  setT('us-a',`translate(${500},${lerp(1500,1050,p)+bob}) scale(${lerp(.38,.22,p)})`); setT('us-b',`translate(${600},${lerp(1520,1070,p)+bob}) scale(${lerp(.36,.21,p)})`);
  el.style.filter='sepia(.4)'; }};

// 4. now — hallway, you + Behrouz
SC.now={fade:0.2,build(){
  return hallNum('h5n','۸')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
   <g transform="translate(730,1760) scale(.92)">${man('b5n')}</g><g transform="translate(300,1800) scale(.8)">${hero('y5n')}</g></svg>${badgeAt('حالا ▶▶')}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; hallUpdate('h5n',T);
  const mb=talk(T,'behrouz'); setT('b5n-m',`scale(1,${1+mb*3.4})`); const my=talk(T,'you'); setT('y5n-m',`scale(1,${1+my*3.4})`);
  const b=blink(T,123,2.9); setT('b5n-el',`scale(1,${b})`); setT('b5n-er',`scale(1,${b})`); setT('y5n-el',`translate(6,0) scale(1,${b})`); setT('y5n-er',`translate(6,0) scale(1,${b})`);
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 5. day one flashback — dark car parked in front of the building
SC.day1={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${buildingSVG()}</div>
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(260,1700)">
   <path d="M-220,-60 L-170,-150 L130,-150 L200,-60 L240,-50 L240,30 L-240,30 L-240,-50Z" fill="#20242c"/><path d="M-150,-140 L-110,-70 L110,-70 L120,-140Z" fill="#3a4a5c"/>
   <circle cx="-140" cy="30" r="44" fill="#111"/><circle cx="140" cy="30" r="44" fill="#111"/><circle cx="-30" cy="-105" r="10" fill="#e8e8e8" opacity=".4"/></g>
   <g id="d1-hero" transform="translate(980,1660) scale(.3)">${heroBack('d1h')}</g></svg>
   ${badgeAt('قسمت ۱ · روز اول','#e8d9b5')}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const p=eio(seg(lt,0,d)); const bob=Math.abs(Math.sin(lt*4.2*Math.PI/2))*8;
  setT('d1-hero',`translate(${lerp(980,640,p)},${lerp(1660,1570,p)-bob}) scale(${lerp(.3,.27,p)})`);
  el.style.filter='sepia(.45) brightness(.95)'; el.style.transformOrigin='300px 1600px'; el.style.transform=`scale(${1+0.1*p})`; }};

// 6. business card + allegiance slider
SC.bcard={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:blur(6px) brightness(.8);transform:scale(1.15)">${hallNum('h5c','۸')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2330) scale(1.4)">${man('b5c')}</g></svg>
   <div id="bc-card" style="position:absolute;left:230px;top:1160px;width:620px;height:330px;background:#f7f3ea;border-radius:18px;box-shadow:0 30px 70px rgba(0,0,0,.5);padding:36px 44px;color:#1b2640;transform:rotate(-6deg)">
     <div style="font-family:Lz;font-size:66px">بهروز صدری</div><div style="font-weight:800;font-size:28px;opacity:.65">مشاور سرمایه‌گذاری ساختمان</div>
     <div style="height:4px;background:#c9a24a;width:120px;margin:18px 0"></div><div class="mono" style="font-family:Mono;font-weight:700;font-size:34px;text-align:right">0912 ••• ••••</div></div>
   <div id="bc-meter" class="card" style="left:70px;right:70px;top:230px;height:170px;background:rgba(14,18,28,.9);padding:24px 40px">
     <div style="display:flex;justify-content:space-between;font-weight:900;font-size:32px"><span style="color:#5fa8ff">مهین خانم</span><span style="color:#f5a524">بهروز</span></div>
     <div style="position:relative;height:16px;background:linear-gradient(90deg,#f5a524,#2a303c 50%,#5fa8ff);border-radius:8px;margin-top:22px"><div id="bc-dot" style="position:absolute;top:-12px;width:40px;height:40px;border-radius:20px;background:#fff;box-shadow:0 0 20px #fff;left:50%;margin-left:-20px"></div></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('bcard'),lt=T-sc.s,d=sc.e-sc.s;
  const m=talk(T,'behrouz'); setT('b5c-m',`scale(1,${1+m*3.4})`);
  const c=$('bc-card'), a=seg(lt,0.1,0.6); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*300}px) rotate(-6deg)`;
  const mt=$('bc-meter'), b=seg(T,L[0].e-0.2,L[0].e+0.2); mt.style.opacity=b; $('bc-dot').style.left=lerp(50,22,eio(seg(T,L[0].e,L[0].e+0.8)))+'%';
  el.style.transform=`scale(${1+0.04*eio(seg(lt,0,d))})`; }};

// 7. night — 03:02, sound from below
SC.night5={fade:0.4,build(){
  return SC.clock.build()+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="n5-rings"></g></svg>`;
 },
 update(T,sc,el){ SC.clock.update(T,sc,el); const lt=T-sc.s; let r='';
  for(const k of [0.6,1.6,2.6,3.6,4.6]){ const dt=lt-k; if(dt<0||dt>1.2) continue; r+=`<ellipse cx="540" cy="1820" rx="${60+dt*520}" ry="${20+dt*140}" fill="none" stroke="#f3c27a" stroke-width="${5*(1-dt/1.2)}" opacity="${(1-dt/1.2)*.7}"/>`; }
  $('n5-rings').innerHTML=r; }};

// 8. at Mahin's door
SC.mdoor={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.4) saturate(.7)">${hallNum('h5d','۵')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="350" y="1556" width="380" height="10" fill="#ffcf8a" opacity=".8"/>
    <g transform="translate(540,2300) scale(1.3)" style="filter:brightness(.6)">${heroBack('h5m')}</g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1+0.08*eio(seg(lt,0,d))})`; }};

// 9. phone rings — then the window shatters
SC.stone={fade:0.3,build(){
  let cracks=''; for(let i=0;i<14;i++){ const a=i/14*Math.PI*2+hash(i)*.3; const r=200+hash(i+3)*300; cracks+=`<path d="M780,820 L${780+Math.cos(a)*r*.5},${820+Math.sin(a)*r*.5} L${780+Math.cos(a+.1)*r},${820+Math.sin(a+.1)*r}" stroke="#e8f0ff" stroke-width="4" fill="none"/>`; }
  return `<div style="position:absolute;inset:0">${roomSVG('rs5',true)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="st5-cr" opacity="0">${cracks}<circle cx="780" cy="820" r="40" fill="#0a0f1a"/></g>
    <g id="st5-rock" opacity="0" transform="translate(540,1600)"><ellipse rx="60" ry="44" fill="#6b6b6b"/><path d="M-50,-10 C-20,-60 40,-50 56,0 C40,40 -30,44 -50,-10Z" fill="#f2ede0"/><text x="2" y="10" font-family="Hand" font-weight="700" font-size="22" fill="#c0262d" text-anchor="middle">اسباب‌کشی کن!</text></g></svg>
   ${phoneScreen('st5-ph','بهروز صدری','تماس ورودی…')}
   <div id="st5-note" style="position:absolute;left:190px;top:700px;width:700px;height:420px;background:#f2ede0;transform:rotate(-5deg);opacity:0;box-shadow:0 30px 80px rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;font-family:Hand;font-weight:700;font-size:118px;color:#c0262d">اسباب‌کشی کن!</div>`;
 },
 update(T,sc,el){ const lt=T-sc.s, d=sc.e-sc.s; const ph=$('st5-ph'); const k=1.6;
  const pa=seg(lt,0.05,0.35)*(1-seg(lt,k,k+0.15)); ph.style.opacity=pa; ph.style.transform=`translate(${lt<k?(hash(Math.floor(T*60))-.5)*14:0}px,0)`;
  $('st5-cr').setAttribute('opacity',lt>k?1:0); $('st5-rock').setAttribute('opacity',lt>k+0.1?1:0);
  const n=$('st5-note'), na=seg(lt,k+1.0,k+1.4); n.style.opacity=na; n.style.transform=`rotate(-5deg) scale(${lerp(1.4,1,eo(na))})`;
  const sh=lt-k; const s2=sh>0&&sh<0.4?(1-sh/0.4)*24:0;
  el.style.transform=`translate(${(hash(Math.floor(T*30))-.5)*s2}px,${(hash(Math.floor(T*30)+1)-.5)*s2}px)`; }};

// 10. the car outside (night exterior + BILLBOARD ad)
SC.car={fade:0.3,build(){
  return SC.night.build().replace('<span class="badge">همون شب</span>','<span class="badge">ساعت ۴ صبح</span>')+`
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(300,1720)">
    <path d="M-220,-60 L-170,-150 L130,-150 L200,-60 L240,-50 L240,30 L-240,30 L-240,-50Z" fill="#14171d"/><path d="M-150,-140 L-110,-70 L110,-70 L120,-140Z" fill="#20303f"/>
    <circle cx="-140" cy="30" r="44" fill="#000"/><circle cx="140" cy="30" r="44" fill="#000"/>
    <rect id="car-tl" x="-236" y="-46" width="20" height="16" fill="#ff2a2a"/><circle id="car-glow" cx="-226" cy="-38" r="40" fill="#ff2a2a" opacity=".3"/>
    <circle cx="-40" cy="-100" r="8" fill="#ffb347" id="car-cig" opacity=".0"/></g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; $('n3-lady').setAttribute('opacity',0);
  const tm=$('n3-time'); tm.style.clipPath=`inset(0 0 0 ${100-seg(lt,0.1,0.7)*100}%)`; $('n3-bb').style.opacity=.92+.08*Math.sin(T*13)*Math.sin(T*3);
  const g=.6+.4*Math.sin(T*2); $('car-glow').setAttribute('opacity',.25*g); $('car-cig').setAttribute('opacity',(Math.sin(T*1.3)>.6)?.9:.15);
  el.style.transformOrigin='300px 1650px'; el.style.transform=`scale(${1.05+0.12*eio(seg(lt,0,d))})`; }};

// 11. morning lobby — Leila (+ lobby ad poster)
SC.leila={fade:0.4,build(){
  return `<svg class="bg" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#e7dcc4"/><rect y="1180" width="1080" height="380" fill="#3f6b5a"/><rect y="1560" width="1080" height="360" fill="#b8b0a4"/>
   <rect x="60" y="300" width="380" height="1260" fill="#3a2c22"/><rect x="80" y="320" width="340" height="1240" fill="#7fa3c0" opacity=".7"/>${Array.from({length:5},(_,i)=>`<rect x="${100+i*64}" y="320" width="10" height="1240" fill="#2b221b"/>`).join('')}
   <g transform="translate(760,560)"><rect x="-140" y="0" width="280" height="420" rx="8" fill="#8c6a4a"/>${Array.from({length:12},(_,i)=>`<rect x="${-124+(i%3)*84}" y="${16+Math.floor(i/3)*100}" width="76" height="88" rx="4" fill="#b89470"/><circle cx="${-86+(i%3)*84}" cy="${70+Math.floor(i/3)*100}" r="5" fill="#5a3d2b"/>`).join('')}</g>
   <g transform="translate(860,1080) rotate(3)"><rect x="-80" y="-60" width="170" height="120" fill="#fff"/><text x="5" y="-20" font-family="Lz" font-size="20" fill="#222" text-anchor="middle">گزارش بازدید</text><rect x="-40" y="0" width="90" height="30" fill="none" stroke="#c0262d" stroke-width="4"/><text x="5" y="22" font-family="Lz" font-size="18" fill="#c0262d" text-anchor="middle">پرخطر</text></g></svg>
   ${adPanel('left:520px;top:250px;width:250px;height:250px;transform:rotate(-2deg)',0.85)}
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(720,1840) scale(.95)">${leila('le')}</g><g transform="translate(250,2150) scale(1.15)">${heroBack('h5l')}</g></svg>
   ${badgeAt('صبح')}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const m=talk(T,'leila'); setT('le-m',`scale(1,${1+m*3.4})`);
  const b=blink(T,125,2.6); setT('le-el',`scale(1,${b})`); setT('le-er',`scale(1,${b})`); setT('le-head',`translate(0,-880) rotate(${wob(T,.3,2)*2})`);
  el.style.transformOrigin='700px 1000px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 12. Behrouz calls
SC.call5={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.7)">${roomSVG('rc5',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">${Array.from({length:8},(_,i)=>{const a=i/8*6.28;return `<path d="M780,820 L${780+Math.cos(a)*160},${820+Math.sin(a)*160}" stroke="#fff" stroke-width="4" opacity=".8"/>`;}).join('')}
    <rect x="700" y="760" width="160" height="40" fill="#d9c9a0" transform="rotate(30 780 780)"/><rect x="700" y="820" width="160" height="40" fill="#d9c9a0" transform="rotate(-30 780 840)"/></svg>
   ${phoneScreen('c5-ph','بهروز صدری','در حال تماس · ۰۰:۰۷')}`;
 },
 update(T,sc,el){ const lt=T-sc.s; const ph=$('c5-ph'); ph.style.opacity=seg(lt,0.05,0.4); }};

// 13. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:118px;line-height:1.2">بهروز می‌پرسه.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','جای صدا<br>رو بگو','#f5a524','c-a')}${doorCard('ب','بگو<br>«نشنیدم»','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← بهروز درِ مادرش رو می‌شکنه</div><div style="width:400px;text-align:center;color:#5fa8ff">← شکّت رو پنهون می‌کنی</div></div>
  <div id="c-foot" class="abs" style="top:1240px;left:0;right:0;text-align:center">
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

// 14. end → part 6
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۵','درِ زیرزمین · قسمت ۶'); }, update:base.update}; })();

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

// ================= build all =================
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
// ===================== EPISODE 8 SCENES =====================
// Mahin's bedroom — bed on the left, big wooden wardrobe (one mirror door) on the right, box on top = AD slot
function bedroomBG(p,adBox=true){
  return `<svg class="bg" viewBox="0 0 1080 1920"><defs>
   <pattern id="${p}wp" width="80" height="110" patternUnits="userSpaceOnUse"><rect width="80" height="110" fill="#4a3a33"/><path d="M40,14 q14,20 0,40 q-14,-20 0,-40Z" fill="#54423a"/><circle cx="0" cy="80" r="5" fill="#54423a"/><circle cx="80" cy="80" r="5" fill="#54423a"/></pattern>
   <linearGradient id="${p}mir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fb4c4"/><stop offset=".5" stop-color="#5f7486"/><stop offset="1" stop-color="#8aa0b2"/></linearGradient>
   <radialGradient id="${p}lt" cx=".2" cy=".25" r=".9"><stop offset="0" stop-color="#ffd59a" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs>
  <rect width="1080" height="1400" fill="url(#${p}wp)"/><rect y="1380" width="1080" height="540" fill="#2b1c14"/>${Array.from({length:8},(_,i)=>`<path d="M0,${1420+i*64} h1080" stroke="#22160f" stroke-width="5"/>`).join('')}
  <g transform="translate(40,980)"><rect x="0" y="-180" width="40" height="560" rx="10" fill="#3b2516"/><rect x="0" y="120" width="460" height="200" rx="16" fill="#efeae0"/><rect x="0" y="90" width="460" height="60" rx="16" fill="#f7f3ea"/><ellipse cx="120" cy="100" rx="90" ry="40" fill="#fbf8f2"/><path d="M0,320 h460" stroke="#d6cfc0" stroke-width="6"/></g>
  <g transform="translate(0,120) scale(1,.9)"><g id="${p}ward"><rect x="540" y="250" width="500" height="1170" rx="8" fill="#3c2414"/><rect x="530" y="230" width="520" height="40" rx="6" fill="#4a2e1a"/>
   <rect x="560" y="290" width="235" height="1100" fill="#140c07"/>
   <g id="${p}wdR"><rect x="795" y="290" width="225" height="1100" fill="#4a2c17"/><rect x="820" y="330" width="175" height="1020" rx="6" fill="none" stroke="#3a2212" stroke-width="10"/><rect x="805" y="800" width="14" height="90" rx="6" fill="#c9a45a"/></g>
   <g id="${p}wdL"><rect x="560" y="290" width="235" height="1100" fill="#4f3019"/><rect x="590" y="330" width="175" height="1020" rx="8" fill="url(#${p}mir)"/><path d="M610,380 L700,300 M620,520 L760,390" stroke="#fff" stroke-opacity=".25" stroke-width="10"/><rect x="772" y="800" width="14" height="90" rx="6" fill="#c9a45a"/></g>
   <path d="M790,290 v1100" stroke="#24150b" stroke-width="6"/>
   <rect x="560" y="1390" width="480" height="30" fill="#2e1b0e"/></g></g>
  ${adBox?`<g transform="translate(600,187)"><rect width="400" height="140" fill="#cfa56a"/><path d="M0,0 L40,-30 L440,-30 L400,0Z" fill="#dcb57c"/><path d="M400,0 L440,-30 L440,110 L400,140Z" fill="#b98f55"/></g>`:''}
  <rect x="150" y="300" width="230" height="300" fill="#2a1d18"/><rect x="166" y="316" width="198" height="268" fill="#0d1526"/><path d="M265,316 v268 M166,450 h198" stroke="#2a1d18" stroke-width="10"/>
  <rect width="1080" height="1920" fill="url(#${p}lt)"/></svg>
  ${adBox?`<div class="${p}-ad" style="position:absolute;left:612px;top:195px;width:376px;height:124px">${adPanel('inset:0',0.62)}</div>`:''}`;
}
function kid(id){ // little Behrouz, years ago
  return `<g id="${id}"><ellipse cx="0" cy="0" rx="90" ry="14" fill="#000" opacity=".25"/>
   <rect x="-40" y="-170" width="34" height="160" rx="10" fill="#3a4a6a"/><rect x="6" y="-170" width="34" height="160" rx="10" fill="#34445f"/>
   <path d="M-80,-400 C-90,-330 -92,-250 -86,-160 L86,-160 C92,-250 90,-330 80,-400 C40,-414 -40,-414 -80,-400Z" fill="#c8513a"/><path d="M-80,-330 h160 M-84,-260 h168" stroke="#e8e0d0" stroke-width="14"/>
   <circle cx="-88" cy="-220" r="18" fill="#c99572"/><circle cx="88" cy="-220" r="18" fill="#b07f5e"/>
   <g id="${id}-head" transform="translate(0,-500)"><ellipse cx="0" cy="0" rx="86" ry="94" fill="#c99572"/><path d="M-86,-20 C-90,-90 -30,-106 0,-106 C40,-106 92,-90 86,-20 C70,-60 40,-66 0,-64 C-40,-66 -70,-56 -86,-20Z" fill="#1f1713"/>
    <g transform="translate(-32,6)"><g id="${id}-el"><ellipse rx="10" ry="12" fill="#1b1b1b"/></g></g><g transform="translate(32,6)"><g id="${id}-er"><ellipse rx="10" ry="12" fill="#1b1b1b"/></g></g>
    <path d="M-30,46 q30,22 60,0" stroke="#5a2424" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>`;
}
function stampPaper(){ return `<div style="position:absolute;left:0;top:0;width:100%;height:100%;background:#f6f3ea;border-radius:8px;padding:34px 36px;box-shadow:0 20px 50px rgba(0,0,0,.45)">
  <div style="font-weight:900;font-size:40px;color:#222;text-align:center">گواهیِ پزشکی</div><div style="height:4px;background:#ccc;margin:16px 0 22px"></div>
  ${[90,76,84,60,88,70].map(w=>`<div style="height:14px;width:${w}%;background:#bbb;border-radius:7px;margin:14px 0"></div>`).join('')}
  <div style="position:absolute;left:46px;bottom:40px;width:130px;height:130px;border:7px solid #c0392b;border-radius:50%;transform:rotate(-14deg);display:flex;align-items:center;justify-content:center;color:#c0392b;font-weight:900;font-size:26px;text-align:center;line-height:1.2">عدمِ<br>صلاحیت</div></div>`; }

// 1. vote — Mansour smiling, unaware
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.75)">${livingBG('v8')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2700) scale(2.3)">${oldMan('mz10')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>`+voteCard('v8c',55,'گفتن: قایمش کن','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE8||55;
  const c=$('v8c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v8c-n').textContent='٪'+fa(n); $('v8c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const b=blink(T,201,3.0); setT('mz10-el',`scale(1,${b})`); setT('mz10-er',`scale(1,${b})`); setT('mz10-m','scale(1.4,2)'); setT('mz10-head',`translate(0,-860) rotate(${wob(T,.3,2)*3})`);
  el.style.transformOrigin='540px 700px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 2. "30 seconds" — knocking, Mahin hisses: bedroom! wardrobe!
SC.hide={fade:0.15,build(){
  return `<div style="position:absolute;inset:0">${livingBG('hd')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(560,2350) scale(1.7)">${lady('l20')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>
   ${badgeAt('<span id="hd-sec">۳۰</span> ثانیه','#ff5a4a',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('l20',T,'landlady',202,3.6); setT('l20-head',`translate(0,-826) rotate(${-6+wob(T,1.4,3)*4})`);
  $('hd-sec').textContent=fa(Math.max(0,30-Math.floor(lt*2.5))); const k=knockAmt(T);
  el.style.transformOrigin='540px 900px'; el.style.transform=`translate(${(hash(Math.floor(T*40))-.5)*12*k}px,0) scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 3. you lead Mansour into the wardrobe
SC.walk={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${bedroomBG('wk')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="wk-mz" transform="translate(420,1700) scale(.95)">${oldMan('mz11')}</g>
    <g id="wk-h" transform="translate(200,1760) scale(.98)">${hero('y8')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('walk'), lt=T-sc.s, d=sc.e-sc.s;
  faceAnim('mz11',T,'mansour',203,3.0); faceAnim('y8',T,'you',204,3.0);
  const toW=eio(seg(T,L[2].s-0.2,L[2].s+0.8)); setT('wk-mz',`translate(${lerp(420,690,toW)},${1700-toW*40}) scale(${.95-toW*.08})`);
  $('wk-mz').style.opacity=1-seg(T,L[2].s+0.7,L[2].s+0.95);
  const close=seg(T,L[2].e-0.3,L[2].e+0.25); const sx=lerp(0.12,1,close); setT('wkwdL',`translate(${560*(1-sx)},0) scale(${sx},1)`);
  setT('mz11-head',`translate(0,-860) rotate(${T<L[1].s?-5:4})`); setT('y8-head',`translate(0,-935) rotate(${T>L[1].s-0.2&&T<L[2].s?6:0})`);
  const [x,y,s]=camTrack(T,'walk',{mansour:[420,880,1.25],you:[260,900,1.2]},[540,1000,1.05]); cam(el,x,y,s); }};

// 4. the chain comes off — Behrouz bursts in
SC.door8={fade:0.15,build(){
  return `<div style="position:absolute;inset:0">${livingBG('d8')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <rect x="300" y="420" width="420" height="1100" fill="#1a120c"/><rect id="d8-gap" x="320" y="440" width="380" height="1080" fill="#e8c28a" opacity=".85"/>
    <g id="d8-bz" transform="translate(510,1700) scale(1.0)">${man('bz8d')}</g>
    <g id="d8-leaf"><rect x="320" y="440" width="380" height="1080" fill="#5a3520"/><rect x="350" y="490" width="320" height="380" rx="8" fill="none" stroke="#4a2a18" stroke-width="10"/><rect x="350" y="950" width="320" height="500" rx="8" fill="none" stroke="#4a2a18" stroke-width="10"/><rect x="640" y="960" width="18" height="70" rx="6" fill="#b9a27a"/></g>
    <g transform="translate(900,1820) scale(1.05)">${lady('l21')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('door8'), lt=T-sc.s, d=sc.e-sc.s; const op=eo(seg(lt,0.5,0.9));
  const sx=1-op*0.85; setT('d8-leaf',`translate(${320*(1-sx)},0) scale(${sx},1)`);
  const inn=eio(seg(lt,0.8,1.6)); setT('d8-bz',`translate(${lerp(510,470,inn)},${lerp(1700,1820,inn)}) scale(${lerp(1,1.12,inn)})`);
  faceAnim('l21',T,'landlady',205,3.6); setT('l21-head',`translate(0,-826) rotate(${-8})`); const bb=blink(T,206,3); setT('bz8d-el',`scale(1,${bb})`); setT('bz8d-er',`scale(1,${bb})`);
  setT('bz8d-bl','translate(0,6) rotate(12 -50 -40)'); setT('bz8d-br','translate(0,6) rotate(-12 50 -40)');
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.02+0.05*eio(seg(lt,0,d))})`; }};

// 5. Behrouz in the living room — "three glasses?" (AD slot #1 = wall calendar)
SC.living8={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${livingBG('l8b')}</div>
   <div style="position:absolute;left:740px;top:560px;width:250px;height:330px;background:#f4efe4;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.45);padding:10px">
    <div style="height:150px">${adPanel('position:relative;width:100%;height:100%',0.55)}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px">${Array.from({length:28},(_,i)=>`<div style="height:22px;border-radius:3px;background:${i===22?'#c0392b':'#ddd5c4'}"></div>`).join('')}</div></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    ${chairBack(300,1430,.95)}${chairArms(300,1430,.95)}
    <g id="l8-bz" transform="translate(540,1760) scale(1.0)">${man('bz8')}</g>
    <g transform="translate(900,1800) scale(.95)">${lady('l22')}</g></svg>
   ${teaTable('l8t')}
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(130,2380) scale(1.32)">${heroBack('h8l')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 55% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55))"></div>
   <div style="position:absolute;left:0;right:0;top:1300px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45) 35%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('living8');
  faceAnim('bz8',T,'behrouz',207,3.0); faceAnim('l22',T,'landlady',208,3.2);
  const turn=T>L[1].s-0.2&&T<L[3].s-0.2; setT('bz8-head',`translate(0,-940) rotate(${turn?-10:(T>L[3].s-0.2&&T<L[4].s?12:0)})`);
  setT('bz8-bl',`translate(0,${turn?-4:6}) rotate(${turn?0:12} -50 -40)`); setT('bz8-br',`translate(0,${turn?-4:6}) rotate(${turn?0:-12} 50 -40)`);
  setT('h8l-head',`translate(0,-935) rotate(${T>L[2].s-0.2&&T<L[2].e+0.3?-6:0})`);
  const [x,y,s]=camTrack(T,'living8',{behrouz:[540,860,1.28],you:[400,1150,1.06],landlady:[860,900,1.3]},[540,1050,1.05]);
  const gl=T>L[3].s-0.3&&T<L[3].e+0.3 ? eio(seg(T,L[3].s-0.3,L[3].s+0.3)) : 0;
  cam(el,lerp(x,330,gl),lerp(y,1490,gl),lerp(s,1.9,gl)); }};

// 6. Behrouz heads for the bedroom — Pasha by the wardrobe, Mansour in the dark
SC.search={fade:0.3,build(){
  return `<div id="se-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0">${bedroomBG('se')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(700,1640) scale(.62)">${cat('ct8')}</g>
     <g id="se-bz" transform="translate(140,1820) scale(1.05)">${man('bz9')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div></div>
   <div id="se-B" style="position:absolute;inset:0;opacity:0;background:#050403">
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="0" y="0" width="1080" height="1920" fill="#070504"/>
     ${Array.from({length:7},(_,i)=>`<path d="M${120+i*130},0 v1500" stroke="#1b130d" stroke-width="40"/>`).join('')}
     <g style="filter:brightness(.55)"><g transform="translate(540,2500) scale(2.0)">${oldMan('mz12')}</g></g>
     <rect id="se-slit" x="520" y="0" width="40" height="1920" fill="#ffd9a0" opacity=".22"/></svg></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const ph=lt<d*0.55?0:1;
  $('se-A').style.opacity=ph?0:1; $('se-B').style.opacity=ph?1:0;
  if(!ph){ const w=eio(seg(lt,0.2,d*0.55)); const bob=Math.abs(Math.sin(lt*6))*8; setT('se-bz',`translate(${lerp(140,400,w)},${1820-bob}) scale(1.05)`);
    setT('ct8-head',`rotate(${Math.sin(T*2)*6})`); el.style.transformOrigin='600px 1000px'; el.style.transform=`scale(${1.02+0.06*w})`; }
  else { const b=blink(T,209,1.8); setT('mz12-el',`scale(1,${b})`); setT('mz12-er',`scale(1,${b})`); setT('mz12-m','scale(1,1)');
    setT('mz12-bl','translate(0,-6) rotate(-10 -40 -20)'); setT('mz12-br','translate(0,-6) rotate(10 40 -20)');
    el.style.transformOrigin='540px 700px'; el.style.transform=`scale(${1+0.05*seg(lt,d*0.55,d)})`; }
 }};

// 7. flashback — years ago, hide and seek
SC.flash={fade:0.35,build(){
  return `<div style="position:absolute;inset:0;filter:sepia(.75) brightness(.8) contrast(1.05)"><div style="position:absolute;inset:0">${bedroomBG('fl',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="560" y="290" width="460" height="1100" fill="#120b06"/>
    <path d="M560,290 L1020,290 L1080,1920 L420,1920Z" fill="#ffe6b0" opacity=".12"/>
    <g transform="translate(790,1380) scale(.95)">${kid('kd')}</g>
    <g id="fl-mz" transform="translate(360,1780) scale(1.0)">${oldMan('mz13')}</g></svg></div>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 40%,rgba(0,0,0,.7))"></div>
   ${badgeAt('سال‌ها پیش','#e8d3a0',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('mz13',T,'mansour',210,3.2); setT('mz13-m',`scale(1.3,${1+talk(T,'mansour')*3})`);
  setT('mz13-head',`translate(0,-860) rotate(8)`); const b=blink(T,211,2.6); setT('kd-el',`scale(1,${b})`); setT('kd-er',`scale(1,${b})`);
  setT('kd-head',`translate(0,-500) rotate(${Math.sin(T*3)*4})`);
  el.style.transformOrigin='600px 1000px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 8. 00:07 — Behrouz's phone: the boss
SC.phone8={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#18202e 0%,#06080c 70%)"></div>
  <div class="phone" id="p8-ph" style="left:240px;top:280px;width:600px;height:1100px;background:linear-gradient(180deg,#141a26,#0a0d14)"><div class="notch"></div>
   <div style="text-align:center;margin-top:110px"><div class="mono" style="font-family:Mono;font-weight:700;font-size:116px">00:07</div><div style="font-size:28px;opacity:.7;font-weight:700">جمعه، ۲۴ آبان</div></div>
   <div id="p8-m" style="margin:40px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:18px 24px;opacity:0">
    <div style="display:flex;justify-content:space-between;font-size:20px;opacity:.7;font-weight:700"><span>رئیس</span><span>الان</span></div><div style="font-size:40px;font-weight:900;margin-top:6px">امضا چی شد؟</div></div></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s; const m=$('p8-m'), a=seg(lt,0.6,0.9); m.style.opacity=a; m.style.transform=`translateY(${(1-backOut(a))*-60}px)`;
  const v=(lt>0.6&&lt<1.0); $('p8-ph').style.transform=`translate(${v?(hash(Math.floor(T*60))-.5)*14:0}px,0)`;
  el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 9. "I'm taking him out of here. The paper's ready."
SC.paper={fade:0.25,build(){
  return `<div id="pa-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0;filter:brightness(.8)">${bedroomBG('pa')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2700) scale(2.2)">${man('bz10')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div></div>
   <div id="pa-B" style="position:absolute;inset:0;opacity:0;background:#1b2640">
    <div style="position:absolute;left:0;right:0;top:980px;bottom:0;background:#202c47;border-top:10px solid #17213a"></div>
    <div id="pa-doc" style="position:absolute;left:250px;top:520px;width:580px;height:760px;transform:rotate(-4deg)">${stampPaper()}</div>
    <div style="position:absolute;left:0;right:0;top:1100px;bottom:0;background:linear-gradient(180deg,#23304d,#1b2640)"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('paper'), lt=T-sc.s; const ph=T>=L[1].s-0.15;
  $('pa-A').style.opacity=ph?0:1; $('pa-B').style.opacity=ph?1:0;
  if(!ph){ faceAnim('bz10',T,'behrouz',212,2.8); setT('bz10-bl','translate(0,6) rotate(10 -50 -40)'); setT('bz10-br','translate(0,6) rotate(-10 50 -40)');
    el.style.transformOrigin='540px 700px'; el.style.transform=`scale(${1+0.06*seg(lt,0,L[1].s-sc.s)})`; }
  else { const a=eo(seg(T,L[1].s-0.15,L[1].s+0.6)); $('pa-doc').style.transform=`translateY(${(1-a)*420}px) rotate(-4deg)`;
    el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*seg(T,L[1].s,sc.e)})`; }
 }};

// 10. his hand on the wardrobe handle
SC.hand={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;background:#3a2213"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="0" y="0" width="560" height="1920" fill="#4f3019"/><rect x="560" y="0" width="520" height="1920" fill="#4a2c17"/>
    <rect x="60" y="120" width="420" height="1680" rx="10" fill="#7f97aa" opacity=".55"/><path d="M552,0 v1920" stroke="#1d1108" stroke-width="16"/>
    <rect id="hd-gap" x="550" y="0" width="0" height="1920" fill="#ffe0a8" opacity=".5"/>
    <rect x="600" y="820" width="40" height="260" rx="16" fill="#c9a45a"/>
    <g id="hd-arm" transform="translate(0,0)"><path d="M1200,1500 L760,1000 L690,1080 L1100,1620Z" fill="#23304d"/><path d="M790,1010 L720,1090" stroke="#f2f2ee" stroke-width="22"/>
     <ellipse cx="660" cy="960" rx="70" ry="58" fill="#c99572"/><path d="M610,930 q40,-14 80,0 M606,962 q40,-14 80,0 M612,994 q40,-14 80,0" stroke="#b07f5e" stroke-width="8" fill="none"/></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 58% 50%,rgba(0,0,0,0) 35%,rgba(0,0,0,.7))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const a=eio(seg(lt,0.1,0.9)); setT('hd-arm',`translate(${(1-a)*300},${(1-a)*200})`);
  const pull=seg(lt,d-0.9,d-0.2)*0.4; $('hd-gap').setAttribute('width',pull*30); $('hd-gap').setAttribute('x',552-pull*15);
  el.style.transformOrigin='640px 960px'; el.style.transform=`scale(${1.05+0.1*eio(seg(lt,0,d))})`; }};

// 11. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:100px;line-height:1.2">دستش روی درِ کمده.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','جلوش<br>وایسا','#f5a524','c-a')}${doorCard('ب','خودت کمد<br>رو باز کن','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← تو رو هم هدف می‌گیره</div><div style="width:400px;text-align:center;color:#5fa8ff">← مهین خانم هیچ‌وقت نمی‌بخشتت</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 12. end → part 9
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۸','درِ زیرزمین · قسمت ۹'); }, update:base.update}; })();
// ===================== EPISODE 9 SCENES =====================
function biker(id){ // motorcyclist with helmet, phone raised (side-ish, facing left)
  return `<g id="${id}"><ellipse cx="0" cy="0" rx="240" ry="24" fill="#000" opacity=".35"/>
   <circle cx="-170" cy="-70" r="70" fill="#0b0b0d"/><circle cx="-170" cy="-70" r="30" fill="#2a2a2e"/><circle cx="170" cy="-70" r="70" fill="#0b0b0d"/><circle cx="170" cy="-70" r="30" fill="#2a2a2e"/>
   <path d="M-170,-70 L-60,-200 L120,-200 L170,-70" stroke="#33363d" stroke-width="18" fill="none"/><path d="M-90,-230 L110,-230 L140,-170 L-60,-160Z" fill="#7a1d1d"/>
   <path d="M-200,-170 L-120,-260" stroke="#555" stroke-width="12"/><circle cx="-210" cy="-170" r="20" fill="#ffe9a8"/>
   <path d="M20,-240 L-10,-420 L90,-430 L110,-240Z" fill="#141416"/><path d="M40,-250 L20,-160 L70,-150 L90,-250Z" fill="#1d1d20"/>
   <path id="${id}-arm" d="M10,-400 L-80,-470" stroke="#141416" stroke-width="36" stroke-linecap="round"/>
   <g id="${id}-ph" transform="translate(-100,-490)"><rect x="-26" y="-44" width="52" height="88" rx="8" fill="#222"/><rect x="-20" y="-36" width="40" height="70" fill="#3a6aa8"/><circle id="${id}-fl" cx="0" cy="-30" r="10" fill="#fff" opacity="0"/></g>
   <g transform="translate(40,-480)"><ellipse rx="72" ry="78" fill="#0d0d0f"/><path d="M-66,-6 C-60,-40 40,-48 64,-10 L60,26 L-60,26Z" fill="#20354a" opacity=".9"/><path d="M-50,-10 L40,-24" stroke="#5a7fa8" stroke-width="6" opacity=".6"/></g></g>`;
}

// 1. vote — the wardrobe, an eye in the dark gap
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.7)">${bedroomBG('v9',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(0,120) scale(1,.9)"><rect id="v9-slit" x="788" y="700" width="10" height="300" fill="#000"/><ellipse id="v9-eye" cx="793" cy="840" rx="6" ry="10" fill="#f4f1ea" opacity="0"/></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 70% 45%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div>`+voteCard('v9c',75,'گفتن: جلوش وایسا','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE9||75;
  const c=$('v9c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v9c-n').textContent='٪'+fa(n); $('v9c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  $('v9-eye').setAttribute('opacity',seg(lt,1.4,1.8)*(blink(T,221,2.2)>.5?1:0));
  el.style.transformOrigin='790px 900px'; el.style.transform=`scale(${1.05+0.12*eio(seg(lt,0,d))})`; }};

// 2. you block the wardrobe — Behrouz threatens
SC.block={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${bedroomBG('bk',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="bk-h" transform="translate(790,1800) scale(1.0)">${hero('y9')}</g>
    <g id="bk-bz" transform="translate(300,1840) scale(1.05)">${man('bz11')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('block'), lt=T-sc.s;
  faceAnim('y9',T,'you',222,3.0); faceAnim('bz11',T,'behrouz',223,2.8);
  setT('bz11-bl','translate(0,8) rotate(14 -50 -40)'); setT('bz11-br','translate(0,8) rotate(-14 50 -40)');
  setT('bz11-head',`translate(0,-940) rotate(${T>L[3].s-0.2?-8:4})`); setT('y9-head',`translate(0,-935) rotate(${T<L[1].s?-4:-8})`);
  const step=eio(seg(T,L[0].s-0.3,L[0].s+0.2))*(1-eio(seg(T,L[1].e,L[1].e+0.4))); setT('bk-bz',`translate(${300+step*60},1840) scale(1.05)`);
  const [x,y,s]=camTrack(T,'block',{behrouz:[330,850,1.3],you:[780,860,1.28]},[540,1000,1.05]); cam(el,x,y,s); }};

// 3. Behrouz leaves -> wardrobe opens -> Mansour: "did he find me?"
SC.out={fade:0.2,build(){
  return `<div style="position:absolute;inset:0">${bedroomBG('ot',false)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g id="ot-mz" transform="translate(680,1760) scale(1.0)">${oldMan('mz14')}</g>
    <g id="ot-h" transform="translate(260,2300) scale(1.25)">${heroBack('h9o')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 55% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('out'), lt=T-sc.s; const op=eio(seg(lt,0.6,1.3)); const sx=lerp(1,0.12,op);
  setT('otwdL',`translate(${560*(1-sx)},0) scale(${sx},1)`);
  const st=eio(seg(lt,1.2,2.1)); setT('ot-mz',`translate(${lerp(690,620,st)},${lerp(1640,1760,st)}) scale(${lerp(.86,1,st)})`); $('ot-mz').style.opacity=seg(lt,1.0,1.3);
  faceAnim('mz14',T,'mansour',224,3.0); setT('mz14-head',`translate(0,-860) rotate(${T>L[1].s?-6:2})`);
  setT('mz14-bl','translate(0,-4) rotate(-8 -40 -20)'); setT('mz14-br','translate(0,-4) rotate(8 40 -20)');
  el.style.transformOrigin='640px 900px'; el.style.transform=`scale(${1.02+0.14*eio(seg(lt,1.0,sc.e-sc.s))})`; }};

// 4. Mahin's plan — Leila knew all along
SC.plan={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${livingBG('pn')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
    <g transform="translate(330,1820) scale(1.0)">${lady('l23')}</g>
    <g transform="translate(790,1800) scale(.98)">${hero('y10')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('plan');
  faceAnim('l23',T,'landlady',225,3.2); faceAnim('y10',T,'you',226,3.0);
  setT('y10-bl',`translate(0,${T>L[1].s-0.2?-6:0})`); setT('y10-br',`translate(0,${T>L[1].s-0.2?-6:0})`);
  setT('l23-head',`translate(0,-826) rotate(${T>L[2].s?6:-3})`);
  const [x,y,s]=camTrack(T,'plan',{landlady:[340,860,1.3],you:[780,860,1.28]},[540,1000,1.05]); cam(el,x,y,s); }};

// 5. flashback "last night" — Leila hands over the pharmacy bag (AD slot #1 on the bag)
SC.lastnight={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:saturate(.5) brightness(.72) hue-rotate(-10deg)">${chainDoor('ln',300)}
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(470,1700) scale(1.0)">${lady('l24')}</g>
     <g transform="translate(860,1820) scale(1.05)">${leila('ly1')}</g>
     <g id="ln-bag" transform="translate(690,1300) scale(1.6)">${pharmBag(0,0,1)}</g></svg></div>
   <div id="ln-ad" style="position:absolute;left:600px;top:1060px;width:180px;height:120px">${adPanel('inset:0',0.4)}</div>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 55% 50%,rgba(0,0,0,0) 40%,rgba(0,0,0,.7))"></div>
   ${badgeAt('دیشب','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const m=eio(seg(lt,0.3,1.6)); setT('ln-bag',`translate(${lerp(760,620,m)},1300) scale(1.6)`); $('ln-ad').style.transform=`translateX(${lerp(70,-70,m)}px)`;
  const b=blink(T,227,2.9); setT('ly1-el',`scale(1,${b})`); setT('ly1-er',`scale(1,${b})`); setT('ly1-head','translate(0,-880) rotate(-8)');
  el.style.transformOrigin='640px 1100px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 6. "shall we take Behrouz too? he'll be home from school" -> Mahin's face
SC.kid={fade:0.25,build(){
  return `<div id="kd-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0">${livingBG('kd')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">${chairBack(540,1600,1.25)}<g transform="translate(540,1720) scale(1.05)">${oldMan('mz15')}</g>${chairArms(540,1600,1.25)}</svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div></div>
   <div id="kd-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.65)">${livingBG('kd2')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2650) scale(2.2)">${lady('l25')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('kid'), lt=T-sc.s; const flip=T>L[0].e+0.15;
  $('kd-A').style.opacity=flip?0:1; $('kd-B').style.opacity=flip?1:0;
  if(!flip){ faceAnim('mz15',T,'mansour',228,3.0); setT('mz15-head',`translate(0,-860) rotate(${wob(T,.25,4)*3+4})`); el.style.transformOrigin='540px 820px'; el.style.transform=`scale(${1.05+0.1*eio(seg(lt,0,L[0].e-sc.s))})`; }
  else { const b=blink(T,229,4); setT('l25-el',`scale(1,${b*.6})`); setT('l25-er',`scale(1,${b*.6})`); setT('l25-head','translate(0,-826) rotate(-4)'); el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.05*seg(T,L[0].e,sc.e)})`; }
 }};

// 7. Mansour at the window — "are they here again?"
SC.window={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;background:#0b1020"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs><linearGradient id="wnb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1730"/><stop offset="1" stop-color="#1b2a48"/></linearGradient></defs>
    <rect x="120" y="260" width="840" height="1140" fill="#2c2016"/><rect x="150" y="290" width="780" height="1080" fill="url(#wnb)"/>
    ${Array.from({length:10},(_,i)=>`<rect x="${170+i*78}" y="${900+hash(i)*200}" width="${50+hash(i+5)*30}" height="${500}" fill="#121a2c"/>`).join('')}
    ${Array.from({length:22},(_,i)=>`<rect x="${180+hash(i+20)*720}" y="${960+hash(i+40)*360}" width="14" height="18" fill="#f6c96a" opacity="${.3+hash(i)*.5}"/>`).join('')}
    <path id="wn-beam" d="M540,1370 L300,1000 L780,1000Z" fill="#fff6c8" opacity=".0"/>
    <path d="M540,290 v1080 M150,800 h780" stroke="#2c2016" stroke-width="22"/>
    <path d="M150,280 C230,500 210,900 280,1380 L150,1380Z M930,280 C850,500 870,900 800,1380 L930,1380Z" fill="#efe6d2" opacity=".85"/>
    <g transform="translate(560,2300) scale(1.5)" style="filter:brightness(.5)"><g transform="scale(-1,1)">${oldMan('mz16')}</g></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.65))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('mz16',T,'mansour',230,3.0); $('wn-beam').setAttribute('opacity',.18*seg(lt,0.2,0.8)*(.7+.3*Math.sin(T*9)));
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 8. in the street — the motorcyclist photographs the lit window (AD slot #2 = billboard)
SC.street9={fade:0.3,build(){
  return SC.night.build().replace('<span class="badge">همون شب</span>','<span class="badge">تو کوچه</span>')+`
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect id="s9-win" x="340" y="520" width="126" height="206" fill="#ffd27a" opacity=".9"/>
    <g transform="translate(560,1760) scale(.85)">${biker('bk9')}</g></svg>
   <div id="s9-flash" style="position:absolute;inset:0;background:#fff;opacity:0"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; $('n3-lady').setAttribute('opacity',0);
  const tm=$('n3-time'); tm.style.clipPath=`inset(0 0 0 ${100-seg(lt,0.1,0.7)*100}%)`; $('n3-bb').style.opacity=.92+.08*Math.sin(T*13)*Math.sin(T*3);
  const raise=eio(seg(lt,0.5,1.1)); setT('bk9-ph',`translate(${-100-raise*20},${-490-raise*60})`);
  const fl=Math.max(0,1-Math.abs(lt-1.7)/0.08), fl2=Math.max(0,1-Math.abs(lt-2.3)/0.08); $('s9-flash').style.opacity=.55*Math.max(fl,fl2); $('bk9-fl').setAttribute('opacity',Math.max(fl,fl2));
  el.style.transformOrigin='600px 1300px'; el.style.transform=`scale(${1.04+0.08*eio(seg(lt,0,d))})`; }};

// 9. 01:38 — unknown number: their lights are on. 7 a.m. + photo
SC.sms9={fade:0.3,build(){
  const msg=(t,i)=>`<div class="sm" style="margin:${i?14:40}px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:18px 24px;opacity:0">
     <div style="display:flex;justify-content:space-between;font-size:20px;opacity:.7;font-weight:700"><span>شماره‌ی ناشناس</span><span>الان</span></div><div style="font-size:34px;font-weight:900;margin-top:6px">${t}</div></div>`;
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#18202e 0%,#06080c 70%)"></div>
  <div class="phone" id="s9-ph" style="left:240px;top:280px;width:600px;height:1100px;background:linear-gradient(180deg,#141a26,#0a0d14)"><div class="notch"></div>
   <div style="text-align:center;margin-top:110px"><div class="mono" style="font-family:Mono;font-weight:700;font-size:116px">01:38</div><div style="font-size:28px;opacity:.7;font-weight:700">جمعه، ۲۴ آبان</div></div>
   ${msg('چراغاشون روشن شد.',0)}${msg('ساعت ۷ صبح.',1)}
   <div class="sm" style="margin:14px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:14px;opacity:0"><div style="height:170px;border-radius:14px;background:#0c1424;position:relative;overflow:hidden">
    ${Array.from({length:8},(_,i)=>`<div style="position:absolute;left:${30+(i%4)*120}px;top:${20+Math.floor(i/4)*80}px;width:70px;height:55px;background:${i===5?'#ffd27a':'#1c2638'}"></div>`).join('')}</div></div></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s; const ms=el.querySelectorAll('.sm');
  ms.forEach((m,i)=>{ const a=seg(lt,0.5+i*0.8,0.8+i*0.8); m.style.opacity=a; m.style.transform=`translateY(${(1-backOut(a))*-60}px)`; });
  let v=0; for(let i=0;i<3;i++){ const q=lt-(0.5+i*0.8); if(q>0&&q<0.35) v=1; }
  $('s9-ph').style.transform=`translate(${v?(hash(Math.floor(T*60))-.5)*14:0}px,0)`; el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 10. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:108px;line-height:1.2">موتوری جلوی دره.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','منصور رو ببر<br>خونه‌ی لیلا','#f5a524','c-a')}${doorCard('ب','به پلیس<br>زنگ بزن','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← موتوری ببینه، تمومه</div><div style="width:400px;text-align:center;color:#5fa8ff">← شاید منصور رو بدن دستِ بهروز</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 11. end → part 10
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۹','درِ زیرزمین · قسمت ۱۰'); }, update:base.update}; })();
// ===================== EPISODE 10 SCENES =====================
function polaroid(id){ return `<div id="${id}" style="position:absolute;left:250px;top:430px;width:580px;height:680px;background:#f4f1e8;padding:30px 30px 110px;box-shadow:0 30px 70px rgba(0,0,0,.6);transform:rotate(-5deg)">
  <div style="position:relative;width:100%;height:100%;background:#0b1220;overflow:hidden">${Array.from({length:12},(_,i)=>`<div style="position:absolute;left:${28+(i%4)*128}px;top:${30+Math.floor(i/4)*160}px;width:80px;height:110px;background:${i===6?'#ffd27a':'#18233a'};box-shadow:${i===6?'0 0 40px #ffcf7a':'none'}"></div>`).join('')}
  <div style="position:absolute;right:14px;bottom:10px;font-family:Mono;font-size:26px;color:#ff9a3a">24.08 01:38</div></div></div>`; }
function leilaRoom(p){ return `<svg class="bg" viewBox="0 0 1080 1920"><defs><pattern id="${p}st" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="60" height="10" fill="#3d5a4b"/><rect width="30" height="10" fill="#365244"/></pattern></defs>
  <rect width="1080" height="1340" fill="url(#${p}st)"/><rect y="1320" width="1080" height="600" fill="#2a2420"/><ellipse cx="540" cy="1640" rx="520" ry="140" fill="#3a2e28"/>
  <rect x="80" y="300" width="300" height="420" fill="#1b2430"/>${Array.from({length:12},(_,i)=>`<rect x="80" y="${300+i*35}" width="300" height="20" fill="#cfd5d8" opacity=".85"/>`).join('')}
  <g transform="translate(540,1330)"><rect x="-420" y="-260" width="840" height="200" rx="40" fill="#2f5d8a"/><rect x="-440" y="-90" width="880" height="150" rx="30" fill="#356899"/><rect x="-470" y="-220" width="90" height="280" rx="30" fill="#2b5580"/><rect x="380" y="-220" width="90" height="280" rx="30" fill="#2b5580"/>
   <ellipse cx="-260" cy="-120" rx="80" ry="40" fill="#e9e2d0" opacity=".9"/></g>
  <rect width="1080" height="1920" fill="#000" opacity=".12"/></svg>`; }
function lowTable(p){ return `<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><path d="M120,1560 L960,1560 L1000,1920 L80,1920Z" fill="#5a4030"/><rect x="100" y="1540" width="880" height="34" rx="8" fill="#6b4c38"/>
  ${teaGlass(300,1545,.9)}${teaGlass(390,1555,.9)}<g transform="translate(560,1550)"><rect x="-30" y="-110" width="60" height="110" rx="8" fill="#cfe3ef" opacity=".7"/><rect x="-30" y="-60" width="60" height="60" fill="#9ec6dc" opacity=".6"/></g>
  <g id="${p}pen" transform="translate(760,1535) rotate(-12)"><rect x="-90" y="-14" width="180" height="28" rx="14" fill="#e8eef2"/><rect x="40" y="-14" width="50" height="28" rx="10" fill="#2f6fd6"/><rect x="-110" y="-5" width="24" height="10" fill="#bbb"/></g></svg>`; }

// 1. vote — "they saw us": envelope slipped under the door
SC.vote={fade:0.01,build(){
  return roomDoorSVG('v10')+`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="v10-env" transform="translate(540,1560)"><rect x="-170" y="-10" width="340" height="190" rx="8" fill="#efe9dc"/><path d="M-170,-10 L0,90 L170,-10" stroke="#cfc6b2" stroke-width="6" fill="none"/></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 40%,rgba(0,0,0,.6))"></div>`+voteCard('v10c',73,'گفتن: ببرش خونه‌ی لیلا','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE10||73; doorUpdate('v10',T,1,0,0);
  const c=$('v10c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v10c-n').textContent='٪'+fa(n); $('v10c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const s=eo(seg(lt,1.4,2.2)); setT('v10-env',`translate(${540},${lerp(1530,1640,s)}) rotate(${-4*s})`);
  el.style.transformOrigin='540px 1500px'; el.style.transform=`scale(${1.02+0.1*eio(seg(lt,0,d))})`; }};

// 2. the photo + "7 a.m."
SC.envelope={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:#15110d"></div>${polaroid('ev-p')}
   <div id="ev-n" style="position:absolute;left:300px;top:1180px;width:480px;height:260px;background:#fbf8f0;transform:rotate(4deg);box-shadow:0 20px 50px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font-family:Hand;font-weight:700;color:#1d1d1d;font-size:96px;opacity:0">ساعت ۷ صبح.</div>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.65))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const p=$('ev-p'), a=eo(seg(lt,0.1,0.7)); p.style.transform=`rotate(-5deg) translateY(${(1-a)*300}px)`; p.style.opacity=a;
  const n=$('ev-n'), b=eo(seg(lt,1.6,2.2)); n.style.opacity=b; n.style.transform=`rotate(4deg) translateY(${(1-b)*120}px)`;
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 3. Mahin at her door: "now, before the stair light goes out"
SC.go={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${chainDoor('go',380)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><clipPath id="goc"><rect x="350" y="440" width="380" height="1120"/></clipPath>
    <g clip-path="url(#goc)"><g transform="translate(540,1700) scale(1.05)">${lady('l26')}</g></g>
    <g transform="translate(900,2300) scale(1.25)" style="filter:brightness(.55)">${heroBack('h10g')}</g></svg>
   ${badgeAt('۰۱:۴۰','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; $('gochain').setAttribute('opacity',0); faceAnim('l26',T,'landlady',241,3.0);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.02+0.08*eio(seg(lt,0,d))})`; }};

// 4. down the dark stairs (+ AD slot #1 = flyer on the stair wall) -> Leila at her door
SC.stairs10={fade:0.3,build(){
  return `<div id="s10-A" style="position:absolute;inset:0">${SC.stairs.build()}
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0">
     <g id="s10-mh" transform="translate(470,1250) scale(.42)">${lady('l27')}</g><g id="s10-mz" transform="translate(600,1230) scale(.42)">${oldMan('mz17')}</g>
     <g id="s10-y" transform="translate(540,1500) scale(.5)">${hero('y11')}</g></svg>
    ${stickerAd(110,760,-6,1.0)}
    <div id="s10-light" style="position:absolute;inset:0;background:#000;opacity:0"></div></div>
   <div id="s10-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.55)">${hallNum('lh','۲')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="350" y="540" width="380" height="1030" fill="#ffd9a0" opacity=".85"/><g transform="translate(540,1720) scale(1.0)">${leila('ly2')}</g></svg></div>`;
 },
 update(T,sc,el){ const L=linesOf('stairs10'), lt=T-sc.s; const ph=T<L[3].s-0.25?0:1;
  $('s10-A').style.opacity=ph?0:1; $('s10-B').style.opacity=ph?1:0;
  if(!ph){ $('st-hero').style.opacity=0; const fl=.55+.45*Math.abs(wob(T,5,7)); $('st-crack').style.opacity=fl; $('st-pool').style.opacity=fl;
    const w=eio(seg(lt,0,L[3].s-sc.s)); const bob=Math.abs(Math.sin(lt*5))*6;
    setT('s10-mh',`translate(${470-w*30},${1250+w*260-bob}) scale(${.42+w*.22})`); setT('s10-mz',`translate(${600+w*20},${1230+w*260-bob}) scale(${.42+w*.22})`); setT('s10-y',`translate(540,${1500+w*300-bob}) scale(${.5+w*.25})`);
    faceAnim('l27',T,'landlady',242,3.4); faceAnim('mz17',T,'mansour',243,3.4); faceAnim('y11',T,'you',244,3.0);
    el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.05+0.06*w})`; }
  else { faceAnim('ly2',T,'leila',245,3.2); setT('ly2-head','translate(0,-880) rotate(-6)'); el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.04+0.05*seg(T,L[3].s,sc.e)})`; }
 }};

// 5. Leila's flat (AD slot #2 = wall calendar)
SC.leilahome={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${leilaRoom('lr')}</div>
   <div style="position:absolute;left:700px;top:330px;width:250px;height:330px;background:#f4efe4;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.45);padding:10px">
    <div style="height:150px">${adPanel('position:relative;width:100%;height:100%',0.55)}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px">${Array.from({length:28},(_,i)=>`<div style="height:22px;border-radius:3px;background:${i===23?'#c0392b':'#ddd5c4'}"></div>`).join('')}</div></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,1480) scale(.8)">${oldMan('mz18')}</g>
    <g transform="translate(260,1800) scale(.98)">${lady('l28')}</g><g transform="translate(830,1800) scale(.98)">${leila('ly3')}</g></svg>
   ${lowTable('lt10')}
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>
   <div style="position:absolute;left:0;right:0;top:1300px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45) 35%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ faceAnim('l28',T,'landlady',246,3.2); faceAnim('ly3',T,'leila',247,3.2); const b=blink(T,248,2.2); setT('mz18-el',`scale(1,${b*.5})`); setT('mz18-er',`scale(1,${b*.5})`);
  setT('ly3-head','translate(0,-880) rotate(-5)'); setT('l28-head','translate(0,-826) rotate(5)');
  const [x,y,s]=camTrack(T,'leilahome',{landlady:[300,880,1.28],leila:[800,880,1.28]},[540,1000,1.05]); cam(el,x,y,s); }};

// 6. the injector pen
SC.pen={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;background:#2a2420"></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="0" y="700" width="1080" height="1220" fill="#5a4030"/>
    ${teaGlass(240,1060,2.0)}<g transform="translate(520,1080) scale(2)"><rect x="-30" y="-110" width="60" height="110" rx="8" fill="#cfe3ef" opacity=".7"/></g>
    <g id="pn-pen" transform="translate(720,1180) rotate(-12) scale(2)"><rect x="-90" y="-14" width="180" height="28" rx="14" fill="#e8eef2"/><rect x="40" y="-14" width="50" height="28" rx="10" fill="#2f6fd6"/><rect x="-110" y="-5" width="24" height="10" fill="#bbb"/></g>
    <g id="pn-hand"><path d="M1300,-200 L860,980 L980,1030 L1400,-100Z" fill="#2f8f86"/><ellipse cx="900" cy="1060" rx="90" ry="70" fill="#efc8a8"/></g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 60% 55%,rgba(0,0,0,0) 35%,rgba(0,0,0,.7))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const a=eio(seg(lt,0.3,1.2)), up=eio(seg(lt,1.4,2.2));
  setT('pn-hand',`translate(${(1-a)*300-60*up},${(1-a)*-500+ -40*0-up*300})`); setT('pn-pen',`translate(${720+0},${1180-up*300}) rotate(-12) scale(2)`);
  el.style.transformOrigin='760px 1100px'; el.style.transform=`scale(${1.04+0.1*eio(seg(lt,0,d))})`; }};

// 7. 02:31 — you go back up
SC.up={fade:0.3,build(){ return SC.stairs.build().replace(/id="st-/g,'id="up-').replace(/id="sb/g,'id="ub')+badgeAt('۰۲:۳۱','#cfd8e8',250); },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; setT('ub-head',`translate(0,-935) rotate(${wob(T,.3,1)*1.5})`);
  const bob=Math.abs(Math.sin(lt*4.2))*12; setT('up-hero',`translate(400,${2560-eio(seg(lt,0,d))*120+bob}) scale(${1.36-0.1*eio(seg(lt,0,d))})`);
  $('up-crack').style.opacity=.8; $('up-pool').style.opacity=.8; el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.12*eio(seg(lt,0,d))})`; }};

// 8. Leila's door — she's on the phone
SC.overhear={fade:0.3,build(){
  return `<div id="oh-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0;filter:brightness(.5) saturate(.7)">${hallNum("oh","۲")}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="350" y="1556" width="380" height="14" fill="#ffd9a0" opacity=".9"/><path d="M350,1570 L730,1570 L900,1920 L180,1920Z" fill="#ffd9a0" opacity=".18"/>
     <g transform="translate(860,2330) scale(1.3)">${heroBack('h10o')}</g></svg></div>
   <div id="oh-B" style="position:absolute;inset:0;opacity:0;background:#0b0d12"><svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2650) scale(2.1)" style="filter:brightness(.75)">${hero('y12')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 35%,rgba(0,0,0,.7))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('overhear'), lt=T-sc.s; const flip=T>L[2].e+0.15;
  $('oh-A').style.opacity=flip?0:1; $('oh-B').style.opacity=flip?1:0;
  if(!flip){ setT('h10o-head',`translate(0,-935) rotate(${-8})`); el.style.transformOrigin='600px 1300px'; el.style.transform=`scale(${1.04+0.12*eio(seg(lt,0,L[2].e-sc.s))})`; }
  else { const b=blink(T,249,5); setT('y12-el',`scale(1.15,${b*1.2})`); setT('y12-er',`scale(1.15,${b*1.2})`); setT('y12-m','scale(1.2,2.6)'); setT('y12-bl','translate(0,-8)'); setT('y12-br','translate(0,-8)');
    el.style.transformOrigin='540px 800px'; el.style.transform=`scale(${1+0.06*seg(T,L[2].e,sc.e)})`; }
 }};

// 9. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:108px;line-height:1.2">لیلا پشتِ تلفنه.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','به مهین خانم<br>بگو','#f5a524','c-a')}${doorCard('ب','حواست به<br>لیلا باشه','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← لیلا می‌فهمه تو می‌دونی</div><div style="width:400px;text-align:center;color:#5fa8ff">← منصور تمومِ شب دستِ اونه</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 10. end → part 11
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۱۰','درِ زیرزمین · قسمت ۱۱'); }, update:base.update}; })();
// ===================== EPISODE 11 SCENES =====================
// Kamran Saadat — the developer's son: an older man in a black suit, grey hair
function kamran(id){ return man(id).replace(/#23304d/g,'#17191e').replace(/#202c47/g,'#141619').replace(/#1d2842/g,'#121417').replace(/#1b2640/g,'#0f1114')
  .replace(/#1f1713/g,'#cfcfcf').replace(/#c99572/g,'#e0b48f').replace(/#b07f5e/g,'#c99b78').replace(/#5a4334/g,'#bdbdbd').replace(/#3b2a20/g,'#a8a8a8'); }
// building inspector — white hard hat, orange hi-vis vest, clipboard
function engineer(id){ const SK='#d9a77f', SKD='#c18f69';
  return `<g id="${id}"><ellipse cx="0" cy="0" rx="170" ry="24" fill="#000" opacity=".25"/>
  <rect x="-80" y="-330" width="64" height="318" rx="14" fill="#2f3a4c"/><rect x="16" y="-330" width="64" height="318" rx="14" fill="#2a3445"/>
  <ellipse cx="-50" cy="-12" rx="52" ry="20" fill="#3a2a1a"/><ellipse cx="50" cy="-12" rx="52" ry="20" fill="#33251a"/>
  <path d="M-150,-780 C-170,-690 -176,-500 -170,-320 L170,-320 C176,-500 170,-690 150,-780 C90,-806 -90,-806 -150,-780Z" fill="#5b7fa6"/>
  <path d="M-130,-770 L-150,-330 L-40,-330 L-50,-770Z M130,-770 L150,-330 L40,-330 L50,-770Z" fill="#ff7a1a"/>
  <path d="M-146,-520 L-44,-520 M-150,-440 L-42,-440 M146,-520 L44,-520 M150,-440 L42,-440" stroke="#e9edf0" stroke-width="16"/>
  <path d="M-150,-776 C-196,-690 -200,-560 -194,-430 L-146,-430 C-146,-560 -136,-676 -118,-736Z" fill="#53759a"/><path d="M150,-776 C196,-690 200,-560 194,-430 L146,-430 C146,-560 136,-676 118,-736Z" fill="#4c6c8f"/>
  <circle cx="-172" cy="-410" r="26" fill="${SK}"/><circle cx="172" cy="-410" r="26" fill="${SKD}"/>
  <g transform="translate(150,-470) rotate(-8)"><rect x="-60" y="-80" width="120" height="160" rx="8" fill="#8a6a44"/><rect x="-50" y="-66" width="100" height="136" fill="#f4f1e8"/><rect x="-20" y="-88" width="40" height="18" rx="4" fill="#bbb"/>${[0,1,2,3].map(i=>`<rect x="-38" y="${-50+i*28}" width="${60+(i%2)*14}" height="7" fill="#bdb6a6"/>`).join('')}</g>
  <rect x="-30" y="-850" width="60" height="66" fill="${SKD}"/>
  <g id="${id}-head" transform="translate(0,-930)">
   <ellipse cx="-90" cy="10" rx="15" ry="22" fill="${SKD}"/><ellipse cx="90" cy="10" rx="15" ry="22" fill="${SKD}"/><ellipse cx="0" cy="4" rx="88" ry="104" fill="${SK}"/>
   <path d="M-84,40 C-78,100 -40,110 0,110 C40,110 78,100 84,40 C66,76 36,86 0,86 C-36,86 -66,76 -84,40Z" fill="#6b5546" opacity=".5"/>
   <path id="${id}-bl" d="M-66,-34 q22,-10 44,0" stroke="#3b2a20" stroke-width="9" fill="none" stroke-linecap="round"/><path id="${id}-br" d="M22,-34 q22,-10 44,0" stroke="#3b2a20" stroke-width="9" fill="none" stroke-linecap="round"/>
   <g transform="translate(-40,0)"><g id="${id}-el"><ellipse rx="9" ry="10" fill="#1b1b1b"/></g></g><g transform="translate(40,0)"><g id="${id}-er"><ellipse rx="9" ry="10" fill="#1b1b1b"/></g></g>
   <circle cx="-40" cy="0" r="30" fill="#fff" fill-opacity=".06" stroke="#333" stroke-width="6"/><circle cx="40" cy="0" r="30" fill="#fff" fill-opacity=".06" stroke="#333" stroke-width="6"/><path d="M-10,-2 q10,-8 20,0" stroke="#333" stroke-width="5" fill="none"/>
   <path d="M2,12 q-10,22 6,26" stroke="#a8714e" stroke-width="5" fill="none"/>
   <g transform="translate(0,66)"><ellipse id="${id}-m" rx="18" ry="3" fill="#6b2a2a"/></g>
   <path d="M-104,-46 C-104,-140 104,-140 104,-46 Z" fill="#f2f2ef"/><rect x="-124" y="-56" width="248" height="22" rx="10" fill="#e4e4e0"/><path d="M-10,-136 h20 v84 h-20z" fill="#dcdcd8"/></g></g>`; }
function keyIcon(){ return `<g><circle r="26" fill="none" stroke="#d9b25b" stroke-width="12"/><rect x="20" y="-7" width="90" height="14" rx="5" fill="#d9b25b"/><rect x="84" y="4" width="12" height="26" fill="#d9b25b"/><rect x="66" y="4" width="10" height="18" fill="#d9b25b"/></g>`; }
function inspectVan(){ return `<g><path d="M-330,-40 L-330,-260 Q-330,-290 -300,-290 L170,-290 L280,-170 L330,-150 L330,-40Z" fill="#f4f4f2"/><path d="M180,-280 L270,-175 L180,-175Z" fill="#7da2c2"/><rect x="-330" y="-150" width="660" height="30" fill="#ff7a1a"/>
  <text x="-80" y="-190" font-family="Vz" font-weight="900" font-size="46" fill="#1f3a5a" text-anchor="middle">بازرسیِ ساختمان</text>
  <circle cx="-200" cy="-40" r="56" fill="#111"/><circle cx="-200" cy="-40" r="24" fill="#555"/><circle cx="200" cy="-40" r="56" fill="#111"/><circle cx="200" cy="-40" r="24" fill="#555"/></g>`; }

// 1. vote — Mahin, furious
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.55) saturate(.8)">${leilaRoom('v11')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2650) scale(2.2)">${lady('l29')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div>`+voteCard('v11c',65,'گفتن: به مهین خانم بگو','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE11||65;
  const c=$('v11c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v11c-n').textContent='٪'+fa(n); $('v11c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const b=blink(T,301,3.2); setT('l29-el',`scale(1,${b*.8})`); setT('l29-er',`scale(1,${b*.8})`); setT('l29-head','translate(0,-826) rotate(-5)');
  el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 2. 02:45 — at Leila's door
SC.door11={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.55) saturate(.75)">${hallNum('d11','۲')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect id="d11-gap" x="350" y="540" width="70" height="1030" fill="#ffd9a0" opacity=".85"/>
    <path id="d11-ch" d="M356,800 Q392,836 424,800" stroke="#d2ae5a" stroke-width="8" fill="none" stroke-dasharray="10 6"/>
    <g transform="translate(220,1880) scale(1.05)">${lady('l30')}</g><g transform="translate(860,2330) scale(1.3)">${heroBack('h11d')}</g></svg>
   ${badgeAt('۰۲:۴۵','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('l30',T,'landlady',302,3.4); setT('l30-head','translate(0,-826) rotate(6)');
  const o=eio(seg(lt,d-0.9,d-0.2)); $('d11-gap').setAttribute('width',70+o*240); $('d11-ch').style.opacity=1-o;
  el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.02+0.06*eio(seg(lt,0,d))})`; }};

// 3. Leila's flat — the confrontation (AD slot #1 = wall calendar)
SC.leila11={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${leilaRoom('l11r')}</div>
   <div style="position:absolute;left:700px;top:330px;width:250px;height:330px;background:#f4efe4;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.45);padding:10px">
    <div style="height:150px">${adPanel('position:relative;width:100%;height:100%',0.55)}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px">${Array.from({length:28},(_,i)=>`<div style="height:22px;border-radius:3px;background:${i===23?'#c0392b':'#ddd5c4'}"></div>`).join('')}</div></div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,1480) scale(.8)">${oldMan('mz19')}</g>
    <g transform="translate(285,1800) scale(.98)">${lady('l31')}</g><g transform="translate(790,1800) scale(.98)">${leila('ly4')}</g>
    <g id="l11-key" transform="translate(420,1020) scale(1.2)" opacity="0">${keyIcon()}</g></svg>
   ${lowTable('l11t')}
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 50%,rgba(0,0,0,.55))"></div>
   <div style="position:absolute;left:0;right:0;top:1300px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45) 35%,rgba(0,0,0,.55))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('leila11');
  faceAnim('l31',T,'landlady',303,3.4); faceAnim('ly4',T,'leila',304,3.4);
  const awake=T>L[8].s-0.6; const b=blink(T,305,2.2); setT('mz19-el',`scale(1,${awake?b:0.1})`); setT('mz19-er',`scale(1,${awake?b:0.1})`); setT('mz19-m',`scale(1,${1+talk(T,'mansour')*3})`);
  setT('mz19-head',`translate(0,-860) rotate(${awake?-4:10})`);
  const k=seg(T,L[2].s-0.2,L[2].s+0.3)*(1-seg(T,L[4].s,L[4].s+0.4)); $('l11-key').setAttribute('opacity',k); setT('l11-key',`translate(420,${1060-k*40}) scale(1.2) rotate(${Math.sin(T*3)*6})`);
  const angry=(T>L[4].s-0.2&&T<L[5].s)||(T>L[7].s-0.2&&T<L[8].s); setT('l31-head',`translate(0,-826) rotate(${angry?8:4})`);
  setT('ly4-head',`translate(0,-880) rotate(${T>L[5].s-0.2&&T<L[7].s?-10:-4})`);
  const tg={landlady:[300,880,1.3],leila:[800,880,1.3],mansour:[540,820,1.35]}; let [x,y,s]=camTrack(T,'leila11',tg,[540,1000,1.05]);
  if(k>0.3){ x=lerp(x,420,0.5); }
  cam(el,x,y,s); }};

// 4. 05:40 — Leila leaves with a suitcase (AD slot #2 = sticker on the stair wall)
SC.suitcase={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.6) saturate(.8)">${stairsLight('sc11')}</div>
   ${stickerAd(90,700,-6,1.0)}
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(470,1830) scale(1.05)">${leila('ly5')}</g>
    <g transform="translate(700,1840)"><rect x="-90" y="-300" width="180" height="290" rx="20" fill="#7a2f3a"/><rect x="-40" y="-340" width="80" height="50" rx="12" fill="none" stroke="#3a1a20" stroke-width="12"/><path d="M-90,-160 h180" stroke="#5a1f28" stroke-width="8"/><circle cx="-60" cy="0" r="14" fill="#222"/><circle cx="60" cy="0" r="14" fill="#222"/></g>
    <g transform="translate(940,2330) scale(1.3)">${heroBack('h11s')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 45% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>${badgeAt('۰۵:۴۰','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('ly5',T,'leila',306,2.8); setT('ly5-head','translate(0,-880) rotate(4)');
  el.style.transformOrigin='480px 900px'; el.style.transform=`scale(${1.04+0.12*eio(seg(lt,0,d))})`; }};

// 5. 07:00 — the inspection van outside, notice on the front door
SC.van={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${buildingSVG()}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="vn-van" transform="translate(560,1820)">${inspectVan()}</g></svg>
   <div id="vn-note" style="position:absolute;left:470px;top:1060px;width:150px;height:190px;background:#fbf8f0;box-shadow:0 8px 20px rgba(0,0,0,.4);padding:10px;font-weight:900;font-size:17px;color:#a11;line-height:1.3;text-align:center">اطلاعیه<div style="color:#333;font-size:14px;font-weight:700;margin-top:6px">بررسیِ ایمنیِ ساختمان</div>${[0,1,2,3].map(()=>'<div style="height:6px;background:#ccc;margin:8px 0"></div>').join('')}</div>
   ${badgeAt('۰۷:۰۰','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const v=eo(seg(lt,0,1.2)); setT('vn-van',`translate(${lerp(1500,560,v)},1820)`);
  el.style.transformOrigin='560px 1200px'; el.style.transform=`scale(${1.02+0.08*eio(seg(lt,0,d))})`; }};

// 6. hallway — the inspector and Kamran Saadat at door 5
SC.inspect={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${hallNum('ip','۵')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(330,1840) scale(1.0)">${engineer('en1')}</g><g transform="translate(770,1850) scale(1.0)">${kamran('km1')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.45))"></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; faceAnim('en1',T,'eng',307,3.0); const b=blink(T,308,3.5); setT('km1-el',`scale(1,${b})`); setT('km1-er',`scale(1,${b})`);
  setT('km1-m','scale(1.4,1.4)'); hallUpdate('ip',T);
  const [x,y,s]=camTrack(T,'inspect',{eng:[360,860,1.22]},[540,1000,1.05]); cam(el,lerp(x,640,seg(lt,d-1.2,d)),y,s); }};

// 7. Mansour recognises him — "Rahim! Rahim's son!"  -> Kamran's smile
SC.recognize={fade:0.2,build(){
  return `<div id="rc-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0;filter:brightness(.85)">${hallNum('rc','۵')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2600) scale(2.1)">${oldMan('mz20')}</g>
     <path id="rc-arm" d="M760,1780 L980,1200" stroke="#bfa67f" stroke-width="90" stroke-linecap="round"/><circle id="rc-hand" cx="990" cy="1170" r="46" fill="#e2b896"/></svg></div>
   <div id="rc-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;filter:brightness(.7)">${hallNum('rc2','۵')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2700) scale(2.2)">${kamran('km2')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.6))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('recognize'), lt=T-sc.s; const flip=T>L[1].e+0.2;
  $('rc-A').style.opacity=flip?0:1; $('rc-B').style.opacity=flip?1:0;
  if(!flip){ faceAnim('mz20',T,'mansour',309,3.4); setT('mz20-bl','translate(0,-8) rotate(-12 -40 -20)'); setT('mz20-br','translate(0,-8) rotate(12 40 -20)');
    setT('mz20-head',`translate(0,-860) rotate(${wob(T,2,3)*3})`); const sh=Math.sin(T*18)*4; setT('rc-arm',`translate(${sh},0)`); setT('rc-hand',`translate(${sh},0)`);
    el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.05*seg(lt,0,L[1].e-sc.s)})`; }
  else { const b=blink(T,310,4); setT('km2-el',`scale(1,${b*.7})`); setT('km2-er',`scale(1,${b*.7})`); setT('km2-m','scale(2.2,1.2)'); setT('km2-bl','translate(0,4) rotate(8 -50 -40)'); setT('km2-br','translate(0,-4) rotate(-4 50 -40)');
    el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.06*seg(T,L[1].e,sc.e)})`; }
 }};

// 8. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:86px;line-height:1.2">جلوی درِ زیرزمین وایسادن.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','درِ زیرزمین<br>رو باز کن','#f5a524','c-a')}${doorCard('ب','باز نکن،<br>گوش بده','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← هر چی اونجاست، اونا هم می‌بینن</div><div style="width:400px;text-align:center;color:#5fa8ff">← فردا با پلیس میان</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 9. end → part 12
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۱۱','درِ زیرزمین · قسمت ۱۲'); }, update:base.update}; })();
// ===================== EPISODE 12 SCENES =====================
function bizCard(id){ return `<div id="${id}" style="position:absolute;left:250px;top:620px;width:580px;height:330px;background:#f7f4ec;border-radius:14px;box-shadow:0 30px 70px rgba(0,0,0,.55);transform:rotate(-5deg);padding:36px 44px;opacity:0">
  <div style="font-family:Lz;font-size:62px;color:#16181c">کامران سعادت</div><div style="font-weight:800;font-size:28px;color:#8a6a2a;margin-top:6px">مدیرعامل · سعادت‌سازه</div>
  <div style="height:3px;background:#c9b48a;margin:22px 0"></div><div style="font-family:Mono;font-size:30px;color:#333;direction:ltr;text-align:right">0912 ••• •• ••</div></div>`; }
function blueprint(){ return `<svg class="bg" viewBox="0 0 1080 1920"><defs><pattern id="bpg" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#1c3f6e"/><path d="M40,0 H0 V40" stroke="#2d5a92" stroke-width="2" fill="none"/></pattern></defs>
  <rect width="1080" height="1920" fill="url(#bpg)"/>
  <g transform="translate(540,880)" stroke="#e8f1ff" fill="none"><rect x="-260" y="-260" width="520" height="520" stroke-width="10"/><rect x="-220" y="-220" width="440" height="440" stroke-width="4" stroke-dasharray="18 10"/>
   ${[[-150,-150],[150,-150],[-150,0],[150,0],[-150,150],[150,150]].map(([x,y],i)=>`<g id="bp-r${i}"><circle cx="${x}" cy="${y}" r="38" fill="#e8f1ff" fill-opacity=".9"/></g>`).join('')}
   <g id="bp-x" opacity="0" stroke="#ff4a3a" stroke-width="16" stroke-linecap="round"><path d="M-185,-35 l70,70 M-115,-35 l-70,70 M115,-35 l70,70 M185,-35 l-70,70"/></g></g>
  <text x="540" y="1260" font-family="Vz" font-weight="900" font-size="60" fill="#e8f1ff" text-anchor="middle">ستونِ س-۳ · برش</text>
  <text id="bp-t" x="540" y="1350" font-family="Vz" font-weight="900" font-size="50" fill="#ffb3a8" text-anchor="middle" opacity="0">تو نقشه: ۶ میلگرد · کار شده: ۴ تا</text>
  <text x="900" y="420" font-family="Vz" font-weight="900" font-size="56" fill="#e8f1ff" text-anchor="middle" opacity=".7">۱۳۵۳</text></svg>`; }

// 1. vote — Mansour, hand on the wall
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.55)">${roomSVG('v12',true)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(540,2650) scale(2.15)">${oldMan('mz21')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div>`+voteCard('v12c',57,'گفتن: به منصور گوش بده','#5fa8ff');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE12||57;
  const c=$('v12c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v12c-n').textContent='٪'+fa(n); $('v12c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  const b=blink(T,401,3); setT('mz21-el',`scale(1,${b})`); setT('mz21-er',`scale(1,${b})`); setT('mz21-head',`translate(0,-860) rotate(${wob(T,.3,2)*3})`);
  el.style.transformOrigin='540px 760px'; el.style.transform=`scale(${1+0.05*eio(seg(lt,0,d))})`; }};

// 2. 07:05 — you refuse; Kamran introduces himself (AD slot #1 = sticker on the hall wall)
SC.refuse={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${hallNum('rf','۵')}</div>${stickerAd(820,560,6,0.9)}
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(250,1830) scale(.95)">${hero('y13')}</g>
    <g transform="translate(560,1800) scale(.9)">${engineer('en2')}</g><g transform="translate(850,1830) scale(.95)">${kamran('km3')}</g></svg>
   ${bizCard('rf-card')}${badgeAt('۰۷:۰۵','#cfd8e8',250)}`;
 },
 update(T,sc,el){ const L=linesOf('refuse'), lt=T-sc.s; hallUpdate('rf',T);
  faceAnim('y13',T,'you',402,3.0); faceAnim('km3',T,'kamran',403,2.8); const b=blink(T,404,3); setT('en2-el',`scale(1,${b})`); setT('en2-er',`scale(1,${b})`);
  const cd=$('rf-card'), a=eo(seg(T,L[2].s+0.2,L[2].s+0.7)); cd.style.opacity=a; cd.style.transform=`rotate(-5deg) translateY(${(1-a)*200}px)`;
  const [x,y,s]=camTrack(T,'refuse',{you:[280,880,1.25],kamran:[830,880,1.25]},[540,1000,1.05]); cam(el,x,y,s); }};

// 3. the padlock — "tomorrow, with a court order" -> Mansour at the door, Mahin pulls him in
SC.lock={fade:0.25,build(){
  return `<div id="lk-A" style="position:absolute;inset:0"><div style="position:absolute;inset:0;transform:scale(1.7);transform-origin:692px 1080px">${basementBG('lk')}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="lk-arm"><path d="M1200,1750 L760,1180 L680,1250 L1100,1880Z" fill="#17191e"/><path d="M790,1190 L700,1260" stroke="#f2f2ee" stroke-width="24"/><ellipse cx="670" cy="1130" rx="80" ry="64" fill="#e0b48f"/></g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 60% 55%,rgba(0,0,0,0) 35%,rgba(0,0,0,.65))"></div></div>
   <div id="lk-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0">${chainDoor('lkd',380)}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><clipPath id="lkc"><rect x="350" y="440" width="380" height="1120"/></clipPath>
     <g clip-path="url(#lkc)"><g id="lk-mz" transform="translate(500,1700) scale(1.0)">${oldMan('mz22')}</g><g id="lk-mh" transform="translate(680,1720) scale(1.0)">${lady('l32')}</g></g>
     <g transform="translate(900,2480) scale(1.5)">${kamran('km4')}</g></svg></div>`;
 },
 update(T,sc,el){ const L=linesOf('lock'), lt=T-sc.s; const ph=T>=L[2].s-0.25;
  $('lk-A').style.opacity=ph?0:1; $('lk-B').style.opacity=ph?1:0; $('lkdchain').setAttribute('opacity',0);
  if(!ph){ const a=eio(seg(lt,0.1,0.8)); setT('lk-arm',`translate(${(1-a)*260},${(1-a)*200}) rotate(${Math.sin(T*6)*0.6*seg(T,L[1].s,L[1].e)} 670 1130)`);
    el.style.transformOrigin='690px 1100px'; el.style.transform=`scale(${1+0.06*seg(lt,0,L[2].s-sc.s)})`; }
  else { faceAnim('km4',T,'kamran',405,2.8); setT('km4-head','translate(0,-940) rotate(-10)'); faceAnim('l32',T,'landlady',406,3.4);
    const b=blink(T,407,2.4); setT('mz22-el',`scale(1,${b})`); setT('mz22-er',`scale(1,${b})`);
    const pull=eio(seg(T,L[3].s,L[3].e+0.3)); setT('lk-mz',`translate(${500+pull*140},${1700-pull*20}) scale(${1-pull*.08})`); $('lk-mz').style.opacity=1-pull*0.7;
    el.style.transformOrigin='540px 1000px'; el.style.transform=`scale(${1.02+0.04*seg(T,L[2].s,sc.e)})`; }
 }};

// 4. outside — "Behrouz and the boss, together" (AD slot #2 = billboard)
SC.outside={fade:0.3,build(){
  return `<div style="position:absolute;inset:0">${buildingSVG()}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="602" y="440" width="456" height="330" fill="#1a1a1a"/><path d="M660,770 L660,860 M1000,770 L1000,860" stroke="#222" stroke-width="16"/>
    <g transform="translate(330,1860) scale(1.0)">${kamran('km5')}</g><g transform="translate(760,1860) scale(1.0)">${man('bz12')}</g></svg>
   <div style="position:absolute;left:614px;top:452px;width:432px;height:306px">${adPanel('inset:0',1.35)}</div>
   ${badgeAt('بهروز و رئیس، با هم','#f5a524',250)}`;
 },
 update(T,sc,el){ faceAnim('km5',T,'kamran',408,2.8); faceAnim('bz12',T,'behrouz',409,2.8); setT('km5-head','translate(0,-940) rotate(6)'); setT('bz12-head','translate(0,-940) rotate(-5)');
  const [x,y,s]=camTrack(T,'outside',{kamran:[360,900,1.22],behrouz:[740,900,1.22]},[540,1000,1.04]); cam(el,x,y,s); }};

// 5. 03:02 — Mansour in your room, counting the column
SC.count={fade:0.35,build(){
  return `<div style="position:absolute;inset:0">${roomSVG('cn',true)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="380" y="260" width="150" height="1260" fill="#232c3d"/><path d="M380,260 v1260 M530,260 v1260" stroke="#2c3750" stroke-width="6"/>
    <g id="cn-rip"></g><g transform="translate(560,1760) scale(1.0)">${oldMan('mz23')}</g>
    <path id="cn-arm" d="M420,1330 C410,1200 420,1100 455,980" stroke="#bfa67f" stroke-width="56" stroke-linecap="round" fill="none"/><circle id="cn-hand" cx="458" cy="968" r="30" fill="#e2b896"/>
    <g transform="translate(900,1880) scale(.85)" style="filter:brightness(.7)">${hero('y14')}</g></svg>
   ${badgeAt('۰۳:۰۲','#ff5a4a',250)}<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 45% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('count'), lt=T-sc.s; faceAnim('mz23',T,'mansour',410,3.0); setT('mz23-head',`translate(0,-860) rotate(${-8})`);
  let rip='', k=0; for(const tp of (CUES.taps||[])){ const dd=T-tp; if(dd>=0&&dd<0.18) k=Math.max(k,1-dd/0.18); if(dd>=0&&dd<0.9){ const r=20+dd*200; rip+=`<circle cx="458" cy="968" r="${r}" fill="none" stroke="#f5a524" stroke-width="${5*(1-dd/0.9)}" opacity="${1-dd/0.9}"/>`; } }
  $('cn-rip').innerHTML=rip; setT('cn-hand',`translate(${-k*8},0)`); setT('cn-arm',`translate(${-k*8},0)`);
  const b=blink(T,411,3); setT('y14-el',`scale(1,${b})`); setT('y14-er',`scale(1,${b})`);
  const [x,y,s]=camTrack(T,'count',{mansour:[520,900,1.22]},[540,1000,1.04]); cam(el,x,y,s+0.06*seg(T,L[1].s,L[2].e)); }};

// 6. the confession — blueprint 1353, 6 bars drawn, 4 built; the shaking; "in a notebook... in the column"
SC.confess={fade:0.3,build(){
  return `<div id="cf-A" style="position:absolute;inset:0;filter:sepia(.25)">${blueprint()}</div>
   <div id="cf-B" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0">${roomSVG('cf',true)}</div>
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="380" y="260" width="150" height="1260" fill="#232c3d"/>
     <g id="cf-xray" opacity="0"><rect x="392" y="700" width="126" height="260" fill="#9ad1ff" opacity=".25"/><rect x="415" y="760" width="80" height="120" rx="6" fill="#3f7a52" stroke="#bfe8ff" stroke-width="4"/><text x="455" y="830" font-family="Vz" font-weight="900" font-size="20" fill="#e8f1ff" text-anchor="middle">دفتر</text></g>
     <g transform="translate(720,2650) scale(2.1)">${oldMan('mz24')}</g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 40%,rgba(0,0,0,.6))"></div></div>`;
 },
 update(T,sc,el){ const L=linesOf('confess'), lt=T-sc.s; const ph=T<L[2].s-0.2?0:1;
  $('cf-A').style.opacity=ph?0:1; $('cf-B').style.opacity=ph?1:0;
  if(!ph){ const x=eo(seg(T,L[1].s-0.2,L[1].s+0.4)); $('bp-x').setAttribute('opacity',x); $('bp-t').setAttribute('opacity',x);
    for(const i of [2,3]){ $('bp-r'+i).setAttribute('opacity',1-x*0.75); }
    el.style.transformOrigin='540px 880px'; el.style.transform=`scale(${1+0.06*seg(lt,0,L[2].s-sc.s)})`; }
  else { faceAnim('mz24',T,'mansour',412,3.0); const shake=seg(T,L[2].s,L[2].s+0.5)*(1-seg(T,L[2].e-0.6,L[2].e));
    $('cf-xray').setAttribute('opacity',seg(T,L[3].s,L[3].s+0.6)*(1-seg(T,L[4].s,L[4].s+0.3)));
    setT('mz24-head',`translate(0,-860) rotate(${T>L[4].s-0.2?6:-3})`);
    el.style.transformOrigin='540px 760px'; el.style.transform=`translate(${(hash(Math.floor(T*30))-.5)*16*shake}px,${(hash(Math.floor(T*30)+3)-.5)*12*shake}px) scale(${1.02+0.04*seg(T,L[2].s,sc.e)})`; }
 }};

// 7. "I'm late home, aren't I?" — Mahin comes for him
SC.mahin12={fade:0.25,build(){
  return `<div style="position:absolute;inset:0">${roomDoorSVG('mh12')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="320" y="380" width="440" height="1150" fill="#ffd9a0" opacity=".75"/>
    <g transform="translate(560,1700) scale(1.0)">${lady('l33')}</g><g transform="translate(170,2300) scale(1.3)">${oldMan('mz25')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6))"></div>`;
 },
 update(T,sc,el){ doorUpdate('mh12',T,0,0,0); faceAnim('l33',T,'landlady',413,3.2); faceAnim('mz25',T,'mansour',414,3.0); setT('mz25-head','translate(0,-860) rotate(8)');
  const [x,y,s]=camTrack(T,'mahin12',{mansour:[300,1000,1.12],landlady:[560,880,1.22]},[540,1000,1.04]); cam(el,x,y,s); }};

// 8. 03:31 — unknown number: tomorrow 9:00, drill, column. — K.S.
SC.sms12={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#18202e 0%,#06080c 70%)"></div>
  <div class="phone" id="s12-ph" style="left:240px;top:280px;width:600px;height:1100px;background:linear-gradient(180deg,#141a26,#0a0d14)"><div class="notch"></div>
   <div style="text-align:center;margin-top:110px"><div class="mono" style="font-family:Mono;font-weight:700;font-size:116px">03:31</div><div style="font-size:28px;opacity:.7;font-weight:700">شنبه، ۲۵ آبان</div></div>
   <div id="s12-m" style="margin:40px 26px 0;background:rgba(60,66,80,.85);border-radius:26px;padding:18px 24px;opacity:0">
    <div style="display:flex;justify-content:space-between;font-size:20px;opacity:.7;font-weight:700"><span>شماره‌ی ناشناس</span><span>الان</span></div>
    <div style="font-size:34px;font-weight:900;margin-top:6px;line-height:1.5">فردا ساعت ۹.<br>با دریل میایم.<br>از ستون شروع می‌کنیم.<br><span style="opacity:.7">— ک.س</span></div></div></div>`;
 },
 update(T,sc,el){ const lt=T-sc.s; const m=$('s12-m'), a=seg(lt,0.6,0.9); m.style.opacity=a; m.style.transform=`translateY(${(1-backOut(a))*-60}px)`;
  const v=(lt>0.6&&lt<1.0); $('s12-ph').style.transform=`translate(${v?(hash(Math.floor(T*60))-.5)*14:0}px,0)`;
  el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 9. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:110px;line-height:1.2">صبح دریل میاد.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','کلید رو بردار،<br>امشب برو پایین','#f5a524','c-a')}${doorCard('ب','صبر کن، به<br>کارشناس نشون بده','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← مهین خانم بفهمه، بیرونت می‌کنه</div><div style="width:400px;text-align:center;color:#5fa8ff">← دفتر ممکنه بیفته دستِ رئیس</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 10. end → part 13
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۱۲','درِ زیرزمین · قسمت ۱۳'); }, update:base.update}; })();
// ===================== EPISODE 13 SCENES =====================
function column(p){ // concrete column inside the basement with an inspection hatch
  return `<g><rect x="390" y="200" width="300" height="1500" fill="#6b6a66"/><rect x="390" y="200" width="300" height="1500" fill="url(#${p}cg)"/>
   <path d="M420,520 l40,60 l-20,80 M640,980 l-30,90 l40,60" stroke="#4a4946" stroke-width="5" fill="none"/>
   <g id="${p}hatch"><rect x="450" y="760" width="180" height="230" rx="6" fill="#55544f" stroke="#3a3936" stroke-width="8"/>${[[464,774],[616,774],[464,976],[616,976]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#9a9993"/>`).join('')}</g>
   <rect id="${p}hole" x="460" y="770" width="160" height="210" fill="#0d0c0b" opacity="0"/>
   <g id="${p}book" opacity="0"><rect x="490" y="800" width="100" height="140" rx="6" fill="#2f6b45"/><rect x="498" y="830" width="84" height="26" fill="#e9e3d0"/></g></g>`;
}
function basementDark(p){ return `<svg class="bg" viewBox="0 0 1080 1920"><defs><linearGradient id="${p}cg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
   <radialGradient id="${p}fl" cx=".5" cy=".46" r=".38"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".93"/></radialGradient></defs>
  <rect width="1080" height="1920" fill="#1b1a18"/><rect y="1600" width="1080" height="320" fill="#141210"/>
  ${Array.from({length:14},(_,i)=>`<ellipse cx="${hash(i)*1080}" cy="${300+hash(i+5)*1200}" rx="${30+hash(i+2)*60}" ry="${20+hash(i+7)*30}" fill="#22201d"/>`).join('')}
  <g transform="translate(80,1380)"><rect width="230" height="200" fill="#8b6a42"/><rect width="230" height="24" fill="#7a5c38"/></g>
  ${column(p)}
  <rect id="${p}flm" width="1080" height="1920" fill="url(#${p}fl)"/></svg>`; }
function notebookPage(id,html,rot){ return `<div id="${id}" style="position:absolute;left:150px;top:420px;width:780px;height:980px;background:#f6f2e6;background-image:repeating-linear-gradient(0deg,transparent 0 58px,#cfd8e8 58px 60px);box-shadow:0 30px 80px rgba(0,0,0,.6);transform:rotate(${rot}deg);padding:60px 56px;font-family:Hand;font-weight:700;color:#23376e;opacity:0">${html}</div>`; }

// 1. vote — "inside the column"
SC.vote={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;transform:scale(1.6);transform-origin:540px 880px">${basementDark('v13')}</div>`+voteCard('v13c',54,'گفتن: امشب برو پایین','#f5a524');
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; const V=window.VOTE13||54;
  const c=$('v13c'), a=seg(lt,0.05,0.45); c.style.opacity=a; c.style.transform=`translateY(${(1-eo(a))*-50}px)`;
  const n=Math.round(eo(seg(lt,0.3,1.4))*V); $('v13c-n').textContent='٪'+fa(n); $('v13c-b').style.width=(eo(seg(lt,0.3,1.4))*V)+'%';
  setT('v13flm',`translate(${Math.sin(T*1.3)*30},${Math.cos(T*1.1)*20})`);
  el.style.transformOrigin='540px 880px'; el.style.transform=`scale(${1+0.06*eio(seg(lt,0,d))})`; }};

// 2. 02:40 — Pasha on the stairs, the key board (AD slot #1 = sticker on the stair wall); Mahin half-asleep
SC.keys13={fade:0.3,build(){
  return `<div id="k13-A" style="position:absolute;inset:0">${SC.stairs.build().replace(/id="st-/g,'id="k13-').replace(/id="sb/g,'id="k13b')}
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(560,1560) scale(.55)">${cat('ct13')}</g></svg>${stickerAd(110,760,-6,1.0)}</div>
   <div id="k13-B" style="position:absolute;inset:0;opacity:0;background:#2a2622">
    <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="300" y="500" width="480" height="140" rx="10" fill="#5a3d26"/>${[0,1,2,3].map(i=>`<circle cx="${380+i*110}" cy="560" r="12" fill="#c9a24a"/>`).join('')}
     <g transform="translate(380,700) scale(1.3)">${keyIcon()}</g><g transform="translate(600,720) scale(1.2) rotate(10)">${keyIcon()}</g>
     <g id="k13-key" transform="translate(490,690) scale(1.5)">${keyIcon()}</g>
     <g id="k13-hand"><path d="M1300,1500 L620,820 L560,900 L1180,1620Z" fill="#60714a"/><ellipse cx="560" cy="790" rx="70" ry="58" fill="#f2c6a2"/></g></svg>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(0,0,0,0) 35%,rgba(0,0,0,.7))"></div></div>
   ${badgeAt('۰۲:۴۰','#ff5a4a',250)}`;
 },
 update(T,sc,el){ const L=linesOf('keys13'), lt=T-sc.s, d=sc.e-sc.s; const ph=lt<2.2?0:1;
  $('k13-A').style.opacity=ph?0:1; $('k13-B').style.opacity=ph?1:0;
  if(!ph){ $('k13-hero').style.opacity=0; setT('ct13-head',`rotate(${Math.sin(T*2)*8})`); el.style.transformOrigin='540px 1300px'; el.style.transform=`scale(${1.05+0.05*seg(lt,0,2.2)})`; }
  else { const a=eio(seg(lt,2.3,3.2)), g=eio(seg(lt,3.6,4.4)); setT('k13-hand',`translate(${(1-a)*400-g*60},${(1-a)*400+g*120})`); setT('k13-key',`translate(${490+g*10},${690+g*140}) scale(1.5) rotate(${g*30})`);
    el.style.transformOrigin='540px 700px'; el.style.transform=`scale(${1.04+0.05*seg(lt,2.2,d)})`; }
 }};

// 3. the basement — padlock opens, flashlight, the column hatch, the green notebook
SC.base13={fade:0.25,build(){
  return `<div style="position:absolute;inset:0">${basementDark('b13')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g id="b13-sd" opacity="0"><path d="M900,1300 L640,960" stroke="#c0392b" stroke-width="34" stroke-linecap="round"/><path d="M640,960 L600,905" stroke="#bbb" stroke-width="10"/></g></svg>`;
 },
 update(T,sc,el){ const lt=T-sc.s,d=sc.e-sc.s; setT('b13flm',`translate(${Math.sin(T*1.1)*40},${Math.cos(T*0.9)*24})`);
  const sd=seg(lt,0.6,1.0)*(1-seg(lt,2.2,2.5)); $('b13-sd').setAttribute('opacity',sd); setT('b13-sd',`rotate(${Math.sin(T*14)*4} 640 960)`);
  const op=eo(seg(lt,2.1,2.6)); setT('b13hatch',`translate(${op*-170},0)`); $('b13hole').setAttribute('opacity',op); $('b13book').setAttribute('opacity',seg(lt,2.6,3.0));
  el.style.transformOrigin='540px 880px'; el.style.transform=`scale(${1.1+0.35*eio(seg(lt,0,d))})`; }};

// 4. the notebook — "6 in the plan, we put 4. Haj Rahim wanted it so."
SC.notebook={fade:0.3,build(){
  const p1=`<div style="font-size:46px;color:#7a1f1f;text-align:center">اوستا منصور · ۱۳۵۳</div>
   <div style="font-size:44px;margin-top:24px">ستونِ س-۳ · برش</div>
   <svg viewBox="0 0 300 300" style="width:330px;height:330px;margin:20px auto 10px;display:block"><rect x="20" y="20" width="260" height="260" fill="none" stroke="#23376e" stroke-width="7"/>
    ${[[80,80],[220,80],[80,150],[220,150],[80,220],[220,220]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="20" fill="#23376e"/>${i===2||i===3?`<path d="M${x-30},${y-30} l60,60 M${x+30},${y-30} l-60,60" stroke="#c0392b" stroke-width="9"/>`:''}`).join('')}</svg>
   <div style="font-size:44px;line-height:1.7">تو نقشه ۶ میلگرد.<br><span style="color:#c0392b">ما ۴ تا گذاشتیم.</span><br>حاج رحیم این‌جوری خواست.</div>`;
  const p2=`<div style="font-size:48px;line-height:2">س-۱: ۴ میلگرد<br>س-۲: ۴ میلگرد<br>س-۳: ۴ میلگرد</div><div style="font-size:56px;line-height:1.6;margin-top:30px;color:#7a1f1f">منم گذاشتم.<br>خدا ببخشه.</div><div style="font-size:46px;text-align:left;margin-top:20px">— منصور</div>`;
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#2a2622 0%,#0c0b0a 75%)"></div>
   ${notebookPage('nb-1',p1,-3)}${notebookPage('nb-2',p2,2)}
   <div style="position:absolute;left:0;right:0;top:1380px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.6))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('notebook'), lt=T-sc.s; const a=eo(seg(lt,0.1,0.7)), b=eo(seg(T,L[1].e+0.1,L[1].e+0.6));
  $('nb-1').style.opacity=a*(1-b); $('nb-1').style.transform=`rotate(-3deg) translateY(${(1-a)*200 - b*80}px)`;
  $('nb-2').style.opacity=b; $('nb-2').style.transform=`rotate(2deg) translateY(${(1-b)*200}px)`;
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1+0.05*seg(lt,0,sc.e-sc.s)})`; }};

// 5. caught — Mahin in the basement doorway
SC.caught={fade:0.25,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(.8)">${basementBG('cg13')}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect x="322" y="452" width="436" height="968" fill="#ffcf8a" opacity=".55"/><g transform="translate(540,1600) scale(1.05)">${lady('l34')}</g>
    <g transform="translate(900,2300) scale(1.3)">${heroBack('h13c')}</g></svg>
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div>`;
 },
 update(T,sc,el){ const L=linesOf('caught'); faceAnim('l34',T,'landlady',501,3.2); setT('l34-head',`translate(0,-826) rotate(${T<L[1].s?-6:(T<L[2].s?4:-2)})`);
  el.style.transformOrigin='540px 900px'; el.style.transform=`scale(${1.04+0.1*eio(seg(T,sc.s,sc.e))})`; }};

// 6. 09:00 — Kamran and the inspector at the basement (AD slot #2 = box by the door)
SC.morning13={fade:0.3,build(){
  return `<div style="position:absolute;inset:0;filter:brightness(1.15) saturate(.9)">${basementBG('m13')}</div>
   <div style="position:absolute;left:800px;top:300px;width:250px;height:180px;background:#efe6d2;box-shadow:0 10px 30px rgba(0,0,0,.45);padding:12px;transform:rotate(3deg)">${adPanel('position:relative;width:100%;height:100%',0.6)}</div>
   <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><g transform="translate(420,1840) scale(1.0)">${engineer('en3')}</g><g transform="translate(780,1860) scale(1.02)">${kamran('km6')}</g></svg>
   ${badgeAt('۰۹:۰۰','#cfd8e8',250)}`;
 },
 update(T,sc,el){ faceAnim('km6',T,'kamran',502,2.8); const b=blink(T,503,3); setT('en3-el',`scale(1,${b})`); setT('en3-er',`scale(1,${b})`);
  setT('km6-head',`translate(0,-940) rotate(-4)`);
  const [x,y,s]=camTrack(T,'morning13',{kamran:[760,880,1.28]},[560,1000,1.05]); cam(el,x,y,s); }};

// 7. choice
SC.choice={fade:0.01,build(){
  return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#16203a 0%,#070a12 70%)"></div>
  <div id="c-head" class="abs" style="top:150px;left:0;right:0;text-align:center">
   <div style="color:#f5a524;font-weight:900;font-size:36px">کدوم در؟</div>
   <div style="font-family:Lz;font-size:110px;line-height:1.2">رئیس دمِ دره.</div></div>
  <div id="c-doors" class="abs" style="top:470px;left:0;right:0;display:flex;justify-content:center;gap:60px">
   ${doorCard('الف','دفتر رو بده<br>به کارشناس','#f5a524','c-a')}${doorCard('ب','دفتر رو قایم کن،<br>بگو «هیچی»','#5fa8ff','c-b')}
  </div>
  <div class="abs" style="top:1140px;left:0;right:0;display:flex;justify-content:center;gap:60px;font-weight:900;font-size:28px">
   <div style="width:400px;text-align:center;color:#f5a524">← اسمِ منصور هم میاد توی صورت‌جلسه</div><div style="width:400px;text-align:center;color:#5fa8ff">← دستِ خالی برگرده، میاد سراغت</div></div>
  <div id="c-foot" class="abs" style="top:1270px;left:0;right:0;text-align:center">
   <div style="font-size:44px;font-weight:900">توی کامنت‌ها <span style="color:#f5a524">«الف»</span> یا <span style="color:#5fa8ff">«ب»</span> بنویس</div>
   <div style="font-size:30px;font-weight:700;opacity:.55;margin-top:12px">دری که بیشترین رأی رو بیاره، باز می‌شه</div></div>`;
 },
 update:SC.choice.update};

// 8. end → the final episode
(function(){ const base=SC.end; SC.end={fade:base.fade, build(){ return base.build().replace('درِ زیرزمین · قسمت ۱۳','درِ زیرزمین · قسمتِ آخر'); }, update:base.update}; })();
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
const order=TL.scenes.map(s=>s.name);
const ELS={};
order.forEach((n,i)=>{ ELS[n]=mk(n,SC[n].build(),i+1); });

// grain texture
(function(){ const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d'); const im=x.createImageData(256,256);
 let s=1; for(let i=0;i<im.data.length;i+=4){ s=(s*16807)%2147483647; const v=s%255; im.data[i]=im.data[i+1]=im.data[i+2]=v; im.data[i+3]=255; } x.putImageData(im,0,0);
 $('grain').style.backgroundImage=`url(${c.toDataURL()})`; $('grain').style.backgroundSize='512px 512px'; })();

// captions
let curLine=-1;
function capTop(n){ return {choice:1600,end:1690,plate:1700,sms:1600,teaser:1600,bag7:1600,sms7:1600,envelope:1650,pen:1600}[n]||1430; }
function renderCaption(T){
  let idx=-1;
  for(let i=0;i<TL.lines.length;i++){ const l=TL.lines[i]; const end=l.e+Math.min(l.gap,0.55)*0.85; const sc0=sceneOf(l.scene); const first=linesOf(l.scene)[0]===l; const cs=first?Math.max(l.s-0.1, sc0.s+SC[l.scene].fade*0.85):l.s-0.1; if(T>=cs && T<=end){ idx=i; } }
  const cap=$('cap'), line=$('capline'), tag=$('tag');
  if(idx!==curLine){ curLine=idx; line.innerHTML=''; if(idx>=0){ const l=TL.lines[idx];
      l.words.forEach((w,j)=>{ const s=document.createElement('span'); s.className='w'; s.textContent=w.w; line.appendChild(s); if(j<l.words.length-1) line.appendChild(document.createTextNode(' ')); });
      tag.className='tag '+(l.who==='narr'?'':l.who); tag.textContent=({landlady:'مهین خانم',you:'تو',behrouz:'بهروز',phone:'پشتِ تلفن',bphone:'بهروز · تلفن',mansour:'منصور',leila:'لیلا',bdoor:'بهروز · پشتِ در',lphone:'لیلا · پشتِ در',kamran:'کامران سعادت',eng:'کارشناس'})[l.who]||''; } }
  if(idx<0||['facts','final'].includes(TL.lines[idx].scene)){ cap.style.opacity=0; return; }
  const l=TL.lines[idx]; cap.style.top=capTop(l.scene)+'px';
  const end=l.e+Math.min(l.gap,0.55)*0.85; const sc0=sceneOf(l.scene); const first=linesOf(l.scene)[0]===l;
  const cs=first?Math.max(l.s-0.1, sc0.s+SC[l.scene].fade*0.85):l.s-0.1; const ap=seg(T,cs,cs+0.15), dp=1-seg(T,end-0.12,end);
  cap.style.opacity=ap*dp; cap.style.transform=`translateY(${(1-eo(ap))*14}px)`;
  tag.style.opacity=l.who==='narr'?0:1;
  const spans=line.querySelectorAll('.w');
  l.words.forEach((w,j)=>{ const s=spans[j]; const on=T>=w.s-0.02; const cur=T>=w.s-0.02&&T<w.e;
    const spoken = l.who==='landlady' ? '#ffc6cc' : (w.k?'#f5a524':'#ffffff');
    s.style.color= on? spoken : 'rgba(255,255,255,.36)';
    const pp=seg(T,w.s-0.02,w.s+0.12); s.style.transform= cur? `translateY(${-4*Math.sin(pp*Math.PI)}px) scale(${1+0.06*Math.sin(pp*Math.PI)})`:'none'; });
}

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
  // header
  const ch=sceneOf('choice')||sceneOf('facts'); const ho=seg(T,0.5,0.9)*(1-seg(T,ch.s-0.2,ch.s));
  $('hdr').style.opacity=ho;
  // grain shift
  const f=Math.floor(T*30); $('grain').style.transform=`translate(${-hash(f)*200}px,${-hash(f+1)*200}px)`;
  // flash before choice
  const fl=Math.max(seg(T,ch.s-0.2,ch.s)*(1-seg(T,ch.s,ch.s+0.45)), 0); $('flash').style.opacity=fl*0.95;
  // fade in from black at start
  $('black').style.opacity=1-seg(T,0,0.25);
};
window.READY=document.fonts.ready.then(()=>{ seek(0); return true; });
