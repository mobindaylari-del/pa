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
function cam(el,x,y,s){ let tx=540-x*s, ty=960-y*s; tx=Math.min(0,Math.max(1080-1080*s,tx)); ty=Math.min(0,Math.max(1920-1920*s,ty));
  el.style.transformOrigin='0 0'; el.style.transform=`translate(${tx}px,${ty}px) scale(${s})`; }
// camera target that follows whoever is speaking (smoothly)
function camTrack(T,name,tg,def){ const L=linesOf(name); let prev=def, cur=def, t0=-1e9;
  for(const l of L){ if(T>=l.s-0.35){ prev=cur; cur=tg[l.who]||def; t0=l.s-0.35; } }
  const k=eio(seg(T,t0,t0+0.6)); return [lerp(prev[0],cur[0],k),lerp(prev[1],cur[1],k),lerp(prev[2],cur[2],k)]; }
function faceAnim(id,T,who,seed,mul=3.2,eyeT=''){ const m=talk(T,who); setT(id+'-m',`scale(1,${1+m*mul})`); const b=blink(T,seed,3.1); setT(id+'-el',`${eyeT} scale(1,${b})`); setT(id+'-er',`${eyeT} scale(1,${b})`); }
function badgeAt(text,col='#f5a524',top=250){ return `<div class="abs bdg" style="top:${top}px;left:0;right:0;text-align:center"><span class="badge" style="border-color:${col};color:${col}">${text}</span></div>`; }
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

