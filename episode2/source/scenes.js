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

// ================= build all =================
const order=TL.scenes.map(s=>s.name);
const ELS={};
order.forEach((n,i)=>{ ELS[n]=mk(n,SC[n].build(),i+1); });

// grain texture
(function(){ const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d'); const im=x.createImageData(256,256);
 let s=1; for(let i=0;i<im.data.length;i+=4){ s=(s*16807)%2147483647; const v=s%255; im.data[i]=im.data[i+1]=im.data[i+2]=v; im.data[i+3]=255; } x.putImageData(im,0,0);
 $('grain').style.backgroundImage=`url(${c.toDataURL()})`; $('grain').style.backgroundSize='512px 512px'; })();

// captions
let curLine=-1;
function capTop(n){ return {choice:1500,end:1660,reveal:1690,prints:1430,stairs2:1560,door:1430,door2:1430}[n]||1430; }
function renderCaption(T){
  let idx=-1;
  for(let i=0;i<TL.lines.length;i++){ const l=TL.lines[i]; const end=l.e+Math.min(l.gap,0.55)*0.85; const sc0=sceneOf(l.scene); const first=linesOf(l.scene)[0]===l; const cs=first?Math.max(l.s-0.1, sc0.s+SC[l.scene].fade*0.85):l.s-0.1; if(T>=cs && T<=end){ idx=i; } }
  const cap=$('cap'), line=$('capline'), tag=$('tag');
  if(idx!==curLine){ curLine=idx; line.innerHTML=''; if(idx>=0){ const l=TL.lines[idx];
      l.words.forEach((w,j)=>{ const s=document.createElement('span'); s.className='w'; s.textContent=w.w; line.appendChild(s); if(j<l.words.length-1) line.appendChild(document.createTextNode(' ')); });
      tag.className='tag '+(l.who==='narr'?'':l.who); tag.textContent=l.who==='landlady'?'مهین خانم':(l.who==='you'?'تو':''); } }
  if(idx<0){ cap.style.opacity=0; return; }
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
  const ch=sceneOf('choice'); const ho=seg(T,0.5,0.9)*(1-seg(T,ch.s-0.2,ch.s));
  $('hdr').style.opacity=ho;
  // grain shift
  const f=Math.floor(T*30); $('grain').style.transform=`translate(${-hash(f)*200}px,${-hash(f+1)*200}px)`;
  // flash before choice
  const fl=Math.max(seg(T,ch.s-0.2,ch.s)*(1-seg(T,ch.s,ch.s+0.45)), 0); $('flash').style.opacity=fl*0.95;
  // fade in from black at start
  $('black').style.opacity=1-seg(T,0,0.25);
};
window.READY=document.fonts.ready.then(()=>{ seek(0); return true; });
