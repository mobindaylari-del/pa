// ===== «۷۲ ساعتِ آخر» — mall environments, props & UI =====
const VP={x:540,y:820,f:760,eye:165};
function P(X,Y,Z){ return [VP.x+X*VP.f/Z, VP.y-(Y-VP.eye)*VP.f/Z]; }
function pts(a){ return a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' '); }
function wallQ(X,Ya,Yb,Za,Zb){ return pts([P(X,Ya,Za),P(X,Yb,Za),P(X,Yb,Zb),P(X,Ya,Zb)]); }
function flatQ(Y,Xa,Xb,Za,Zb){ return pts([P(Xa,Y,Za),P(Xb,Y,Za),P(Xb,Y,Zb),P(Xa,Y,Zb)]); }
// affine map of a local box (0..w,0..h) onto a side wall; text reads left→right on screen
function wallMat(X,Ytop,Ybot,Za,Zb,w,h){
  let A,B; if(X<0){ A=P(X,Ytop,Za); B=P(X,Ytop,Zb); } else { A=P(X,Ytop,Zb); B=P(X,Ytop,Za); }
  const Zm=(Za+Zb)/2, Am=P(X,Ytop,Zm), Cm=P(X,Ybot,Zm);
  return `matrix(${((B[0]-A[0])/w).toFixed(4)},${((B[1]-A[1])/w).toFixed(4)},${((Cm[0]-Am[0])/h).toFixed(4)},${((Cm[1]-Am[1])/h).toFixed(4)},${A[0].toFixed(1)},${A[1].toFixed(1)})`;
}
// place a cast member standing at world (X,Z); height in cm
function at(X,Z,hcm=170,fig=1010){ const p=P(X,0,Z); const s=hcm*VP.f/Z/fig; return `translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${s.toFixed(4)})`; }
const SHOPS_L=['کتاب','پوشاک','کافه','عینک','ساعت','لوازم خانگی'], SHOPS_R=['اسباب‌بازی','دیجیتال','عطر','کیف و کفش','موبایل','طلا'];
const SIGNC=['#ffd27a','#8fe3ff','#ff9aa8','#b9ff9e','#e7c6ff','#ffe9a8'];

function corridor(p,o={}){
  const W=o.w||430, H=430, Zn=60, Zf=o.zf||4200;
  let s=`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs>
   <linearGradient id="${p}-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262e38"/><stop offset=".45" stop-color="#1a2029"/><stop offset="1" stop-color="#0c1016"/></linearGradient>
   <linearGradient id="${p}-ce" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1b2129"/><stop offset="1" stop-color="#080a0e"/></linearGradient>
   <radialGradient id="${p}-glow"><stop offset="0" stop-color="#fff3d6" stop-opacity=".5"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>
   <radialGradient id="${p}-exg"><stop offset="0" stop-color="#3dff8a" stop-opacity=".55"/><stop offset="1" stop-color="#3dff8a" stop-opacity="0"/></radialGradient></defs>`;
  s+=`<rect width="1080" height="1920" fill="#07090c"/>`;
  s+=`<polygon points="${flatQ(H,-W,W,Zn,Zf)}" fill="url(#${p}-ce)"/><polygon points="${flatQ(0,-W,W,Zn,Zf)}" fill="url(#${p}-fl)"/>`;
  s+=`<polygon points="${wallQ(-W,0,H,Zn,Zf)}" fill="#171c24"/><polygon points="${wallQ(W,0,H,Zn,Zf)}" fill="#151a21"/>`;
  // floor tiles
  for(let x=-W;x<=W;x+=107){ const a=P(x,0,Zn),b=P(x,0,Zf); s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#2f3843" stroke-width="2" opacity=".55"/>`; }
  for(let z=120;z<Zf;z*=1.22){ const a=P(-W,0,z),b=P(W,0,z); s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#2f3843" stroke-width="${Math.max(.6,260/z).toFixed(2)}" opacity=".55"/>`; }
  // far wall + exit sign
  const fa=P(-W,H,Zf), fb=P(W,0,Zf); s+=`<rect x="${fa[0]}" y="${fa[1]}" width="${fb[0]-fa[0]}" height="${fb[1]-fa[1]}" fill="#0b0e13"/>`;
  const ex=P(-34,300,Zf), ey=P(34,270,Zf); s+=`<ellipse cx="${(ex[0]+ey[0])/2}" cy="${(ex[1]+ey[1])/2}" rx="60" ry="40" fill="url(#${p}-exg)" id="${p}-exg"/><rect x="${ex[0]}" y="${ex[1]}" width="${ey[0]-ex[0]}" height="${ey[1]-ex[1]}" fill="#1fd66b" rx="2"/>`;
  // shops
  let k=0;
  for(let z=160;z<Zf-200;z+=640,k++){ for(const sd of [-1,1]){ const X=sd*W, z1=Math.min(z+640,Zf);
    s+=`<polygon points="${wallQ(X,0,H,z,z+46)}" fill="#29313c"/>`;
    s+=`<polygon points="${wallQ(X,0,300,z+46,z1)}" fill="#4a5462"/>`;
    for(let y=14;y<300;y+=17){ const a=P(X,y,z+46),b=P(X,y,z1); s+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#3a4350" stroke-width="1.6"/>`; }
    const a=P(X,6,z+46),b=P(X,6,z1); s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#262d37" stroke-width="5"/>`;
    s+=`<polygon points="${wallQ(X,316,388,z+70,z1-30)}" fill="#0e131a"/>`;
    const name=(sd<0?SHOPS_L:SHOPS_R)[k%6], col=SIGNC[(k*2+(sd>0?1:0))%6], ww=600, hh=72;
    s+=`<g transform="${wallMat(X,316,388,z+70,z1-30,ww,hh)}"><text x="${ww/2}" y="54" text-anchor="middle" font-family="Vz" font-weight="900" font-size="50" fill="${col}" style="filter:drop-shadow(0 0 6px ${col})" class="${p}-sg">${name}</text></g>`;
  } }
  // ceiling light strips
  let i=0; for(let z=(o.lz||420);z<Zf-150;z+=360,i++){ s+=`<polygon id="${p}-L${i}" points="${flatQ(H,-46,46,z,z+130)}" fill="#f4f0e2"/>`;
    const g=P(0,0,z+65); const r=VP.f/(z+65); s+=`<ellipse id="${p}-G${i}" cx="${g[0].toFixed(1)}" cy="${g[1].toFixed(1)}" rx="${(260*r).toFixed(1)}" ry="${(70*r).toFixed(1)}" fill="url(#${p}-glow)"/>`; }
  s+=`<g id="${p}-fig"></g></svg>`;
  return s;
}
function corridorLights(p,T,offAt=null,order='near',flick=0){ // switch lights off one by one after offAt
  for(let i=0;i<12;i++){ const L=$(p+'-L'+i); if(!L) break; const G=$(p+'-G'+i);
    let on=1; if(offAt!=null){ const k= order==='near'? i : 11-i; on = T<offAt+k*0.18 ? 1 : 0; }
    if(flick) on*= (hash(Math.floor(T*14)+i*7)>flick?1:0.25);
    L.style.opacity=.15+.85*on; if(G) G.style.opacity=on; }
}
// free-standing ad lightbox (front-facing), in world coords
function adTotem(X,Z,w=120,h=210,lift=10){
  const a=P(X-w/2,lift+h,Z), b=P(X+w/2,lift,Z), s=VP.f/Z; const W=b[0]-a[0], H=b[1]-a[1];
  return `<g><rect x="${a[0]-6*s}" y="${a[1]-6*s}" width="${W+12*s}" height="${H+12*s}" rx="${6*s}" fill="#0d1117"/>
   <rect x="${a[0]}" y="${a[1]}" width="${W}" height="${H}" fill="${AD.bg}" style="filter:drop-shadow(0 0 ${18*s}px ${AD.bg}88)"/>
   <text x="${a[0]+W/2}" y="${a[1]+H*0.42}" text-anchor="middle" font-family="Lz" font-size="${30*s}" fill="${AD.fg}">${AD.text.split(' ').slice(0,2).join(' ')}</text>
   <text x="${a[0]+W/2}" y="${a[1]+H*0.58}" text-anchor="middle" font-family="Lz" font-size="${30*s}" fill="${AD.fg}">${AD.text.split(' ').slice(2).join(' ')}</text>
   <text x="${a[0]+W/2}" y="${a[1]+H*0.8}" text-anchor="middle" font-family="Vz" font-weight="800" font-size="${11*s}" fill="${AD.fg}" opacity=".8">${AD.sub||''}</text>
   <rect x="${b[0]-W/2-8*s}" y="${b[1]}" width="${16*s}" height="${lift*s+4}" fill="#0d1117"/></g>`;
}

// ---------- frontal shop row (facade) ----------
function facade(p,o={}){
  const names=o.names||['اسباب‌بازی','دیجیتال','کتاب'];
  let s=`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs>
   <linearGradient id="${p}-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a323d"/><stop offset="1" stop-color="#0b0e13"/></linearGradient>
   <linearGradient id="${p}-sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#56616f"/><stop offset="1" stop-color="#3a434f"/></linearGradient></defs>
   <rect width="1080" height="1920" fill="#10141a"/>
   <rect y="0" width="1080" height="420" fill="#0a0d11"/>
   <rect y="400" width="1080" height="70" fill="#1c222b"/><path d="M0,470 H1080" stroke="#2c3540" stroke-width="6"/>
   ${Array.from({length:22},(_,i)=>`<rect x="${i*50+10}" y="330" width="8" height="70" fill="#2a323c"/>`).join('')}<rect y="324" width="1080" height="12" fill="#323b46"/>
   ${[140,540,940].map((x,i)=>`<rect id="${p}-cl${i}" x="${x-90}" y="20" width="180" height="16" rx="8" fill="#f2eedf" opacity=".9"/>`).join('')}`;
  for(let i=0;i<3;i++){ const x=i*360;
    s+=`<rect x="${x}" y="520" width="360" height="1000" fill="#151a21"/>
     <rect x="${x+22}" y="600" width="316" height="80" rx="6" fill="#0d1218"/>
     ${o.adSign===i?`<rect x="${x+22}" y="600" width="316" height="80" rx="6" fill="${AD.bg}" style="filter:drop-shadow(0 0 14px ${AD.bg}aa)"/><text x="${x+180}" y="652" text-anchor="middle" font-family="Lz" font-size="44" fill="${AD.fg}">${AD.text}</text><text x="${x+180}" y="674" text-anchor="middle" font-family="Vz" font-weight="800" font-size="14" fill="${AD.fg}" opacity=".8">${AD.sub||''}</text>`:`<text x="${x+180}" y="660" text-anchor="middle" font-family="Vz" font-weight="900" font-size="48" fill="${SIGNC[i*2%6]}" class="${p}-sg" style="filter:drop-shadow(0 0 8px ${SIGNC[i*2%6]})">${names[i]}</text>`}
     <rect x="${x+22}" y="720" width="316" height="780" fill="url(#${p}-sh)"/>
     ${Array.from({length:38},(_,j)=>`<rect x="${x+22}" y="${730+j*20}" width="316" height="3" fill="#323a45"/>`).join('')}
     <rect x="${x+22}" y="1488" width="316" height="12" fill="#262d36"/><rect x="${x+160}" y="1470" width="40" height="14" rx="4" fill="#2b323c"/>`;
  }
  for(let i=0;i<=3;i++) s+=`<rect x="${i*360-11}" y="470" width="22" height="1050" fill="#262d37"/>`;
  s+=`<rect y="1500" width="1080" height="420" fill="url(#${p}-fl)"/>${Array.from({length:7},(_,i)=>`<path d="M${-200+i*240},1920 L${380+i*60},1500" stroke="#2e3742" stroke-width="2" opacity=".5"/>`).join('')}
   <path d="M0,1560 H1080 M0,1650 H1080 M0,1780 H1080" stroke="#2e3742" stroke-width="2" opacity=".45"/>`;
  if(o.exit!==false) s+=`<g id="${p}-exit" transform="translate(${o.exitX||170},470)"><rect x="-70" y="10" width="140" height="56" rx="6" fill="#16b85c"/><text x="0" y="52" text-anchor="middle" font-family="Vz" font-weight="900" font-size="34" fill="#eafff2">خروج</text><path d="M-56,38 h-0" /></g>`;
  if(o.esc){ // escalator rising to the right
    s+=`<g id="${p}-esc"><path d="M250,1590 L330,1590 L820,560 L740,560Z" fill="#1a2028"/>
     ${Array.from({length:26},(_,j)=>{const t=j/25; const x=330-80+t*(820-330)+40, y=1590-t*1030; return `<path d="M${x-40},${y} h80" stroke="#3a4552" stroke-width="5"/>`;}).join('')}
     <path d="M220,1560 L700,540 L860,540 L380,1560Z" fill="rgba(140,190,220,.10)" stroke="rgba(170,210,235,.35)" stroke-width="3"/>
     <path d="M215,1540 L705,520 L870,520" stroke="#0c0f13" stroke-width="16" fill="none" stroke-linecap="round"/>
     <path d="M370,1560 L850,560" stroke="#0c0f13" stroke-width="12"/></g>`; }
  s+=`<g id="${p}-fig"></g></svg>`;
  return s;
}

// ---------- bookshop counter ----------
const BOOKC=['#b8473c','#3f6fb0','#d9a23a','#3d8a5a','#8c4f9e','#c8643a','#2f8f9a','#9a8a6a','#c74a6e','#5a5f9e'];
function bookshop(p){
  let s=`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect width="1080" height="1920" fill="#2a1d15"/>`;
  for(let r=0;r<6;r++){ const y=190+r*200; let x=20, n=0;
    s+=`<rect x="0" y="${y+150}" width="1080" height="22" fill="#5a3d27"/><rect x="0" y="${y+172}" width="1080" height="8" fill="#1a110b"/>`;
    while(x<1060){ const w=18+Math.floor(hash(r*97+n)*20), h=96+Math.floor(hash(r*31+n*7)*50), c=BOOKC[Math.floor(hash(r*13+n*3)*10)];
      const lean = hash(n*11+r)>.93 ? 8 : 0;
      s+=`<g transform="rotate(${lean} ${x} ${y+150})"><rect x="${x}" y="${y+150-h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y+150-h+12}" width="${w}" height="5" fill="rgba(255,255,255,.25)"/><rect x="${x}" y="${y+150-22}" width="${w}" height="4" fill="rgba(0,0,0,.25)"/></g>`;
      x+=w+2; n++; if(hash(n*5+r)>.95){ x+=40; } } }
  s+=`<rect x="0" y="0" width="1080" height="1920" fill="url(#${p}-dark)"/><defs><radialGradient id="${p}-dark" cx=".5" cy=".45" r=".75"><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient></defs>`;
  s+=`<g id="${p}-fig"></g>`;
  // counter
  s+=`<rect x="-20" y="1330" width="1120" height="40" fill="#8a6142"/><rect x="0" y="1370" width="1080" height="560" fill="#5b3d28"/>
   ${[0,1,2,3].map(i=>`<rect x="${40+i*260}" y="1420" width="220" height="440" rx="8" fill="#4e3423" stroke="#3a2618" stroke-width="4"/>`).join('')}
   <g transform="translate(640,1330)"><rect x="-10" y="-40" width="40" height="40" fill="#2a2f38"/><rect x="-140" y="-260" width="300" height="200" rx="12" fill="#14181e"/><rect x="-126" y="-246" width="272" height="172" rx="6" fill="#2b6d8f" id="${p}-scr"/><text x="10" y="-150" text-anchor="middle" font-family="Mono" font-size="34" fill="#cfefff">00:00</text></g>
   <g transform="translate(260,1330)"><rect x="-70" y="-46" width="140" height="46" rx="6" fill="#20252d"/><rect x="-56" y="-70" width="112" height="26" fill="#f2efe6"/></g>`;
  s+=`</svg>`; return s;
}
// ---------- glass entrance (night, rain) ----------
function entrance(p){
  return `<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs>
   <linearGradient id="${p}-out" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1a2a"/><stop offset=".7" stop-color="#16263a"/><stop offset="1" stop-color="#0b1320"/></linearGradient>
   <radialGradient id="${p}-lamp" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffe2a6" stop-opacity=".45"/><stop offset="1" stop-color="#ffe2a6" stop-opacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="#0b0e13"/>
   <rect x="120" y="360" width="840" height="1240" fill="url(#${p}-out)"/>
   <path d="M760,360 L760,980" stroke="#1d2a3a" stroke-width="14"/><path d="M700,430 h120" stroke="#1d2a3a" stroke-width="10"/><ellipse cx="760" cy="440" rx="40" ry="14" fill="#ffe7b0"/>
   <path d="M720,450 L560,1600 L1000,1600 L800,450Z" fill="url(#${p}-lamp)"/>
   <rect x="120" y="1380" width="840" height="220" fill="#0d1622"/><ellipse cx="770" cy="1460" rx="200" ry="26" fill="#ffe2a6" opacity=".12"/>
   <g id="${p}-rain"></g>
   <g id="${p}-out-fig"></g>
   <rect x="120" y="360" width="840" height="1240" fill="rgba(150,190,220,.06)"/>
   <path d="M170,420 L330,1500 M210,420 L370,1500 M640,420 L760,1300" stroke="rgba(220,240,255,.07)" stroke-width="22"/>
   <rect x="100" y="340" width="880" height="30" fill="#2a313b"/><rect x="100" y="1590" width="880" height="30" fill="#2a313b"/>
   <rect x="100" y="340" width="30" height="1280" fill="#2a313b"/><rect x="950" y="340" width="30" height="1280" fill="#2a313b"/><rect x="525" y="340" width="30" height="1280" fill="#2a313b"/>
   <rect x="490" y="900" width="14" height="200" rx="7" fill="#8c96a3"/><rect x="576" y="900" width="14" height="200" rx="7" fill="#8c96a3"/>
   <rect x="300" y="250" width="480" height="70" rx="8" fill="#151a21"/><text x="540" y="298" text-anchor="middle" font-family="Vz" font-weight="900" font-size="38" fill="#c7d3df" letter-spacing="2">ورودی · ENTRANCE</text>
   <g id="${p}-crack" opacity="0"></g>
   <rect y="1620" width="1080" height="300" fill="#141a22"/><path d="M0,1700 H1080" stroke="#232b35" stroke-width="3"/>
   <g id="${p}-fig"></g></svg>`;
}
function rain(T,n,x0,x1,y0,y1,seed=0){ let o=''; for(let i=0;i<n;i++){ const sp=1400+hash(i+seed)*500; const L=40+hash(i*3+seed)*40; const y=y0+((T*sp+hash(i*7+seed)*(y1-y0))%(y1-y0)); const x=x0+hash(i*13+seed)*(x1-x0)-(y-y0)*0.08;
  o+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x-L*0.08).toFixed(1)}" y2="${(y+L).toFixed(1)}" stroke="#9fc3e6" stroke-width="2" opacity="${(.25+hash(i)*.3).toFixed(2)}"/>`; } return o; }
function crackSVG(cx,cy,n=12,R=260,seed=3){ let o=''; for(let i=0;i<n;i++){ const a=i/n*6.283+hash(i+seed)*0.4; let x=cx,y=cy,d=`M${cx},${cy}`; const segs=4; for(let j=1;j<=segs;j++){ const r=R*j/segs*(0.7+hash(i*9+j)*0.5); const aa=a+(hash(i*5+j)-.5)*0.35; x=cx+Math.cos(aa)*r; y=cy+Math.sin(aa)*r; d+=` L${x.toFixed(1)},${y.toFixed(1)}`; } o+=`<path d="${d}" stroke="#eef6ff" stroke-width="3" fill="none" opacity=".85"/>`; }
  for(let k=1;k<=2;k++){ o+=`<circle cx="${cx}" cy="${cy}" r="${R*k*0.32}" fill="none" stroke="#eef6ff" stroke-width="2" stroke-dasharray="18 26" opacity=".6"/>`; } return o; }
// slam hand (palm print) — front view
function palm(x,y,s=1,c='#c8d1d6'){ return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="40" rx="58" ry="66" fill="${c}"/>${[-44,-16,14,42].map((fx,i)=>`<rect x="${fx-12}" y="${-90+Math.abs(i-1.5)*14}" width="24" height="${110-Math.abs(i-1.5)*12}" rx="12" fill="${c}"/>`).join('')}<rect x="44" y="10" width="22" height="70" rx="11" fill="${c}" transform="rotate(-35 55 45)"/></g>`; }

// ---------- toy shop ----------
function bear(x,y,s,c){ return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="-34" cy="-40" r="20" fill="${c}"/><circle cx="34" cy="-40" r="20" fill="${c}"/><circle cx="-34" cy="-40" r="9" fill="rgba(0,0,0,.18)"/><circle cx="34" cy="-40" r="9" fill="rgba(0,0,0,.18)"/>
  <ellipse cx="0" cy="0" rx="52" ry="48" fill="${c}"/><ellipse cx="0" cy="16" rx="20" ry="14" fill="rgba(255,255,255,.45)"/><circle cx="-18" cy="-8" r="6" fill="#1a1a1a"/><circle cx="18" cy="-8" r="6" fill="#1a1a1a"/><ellipse cx="0" cy="10" rx="7" ry="5" fill="#1a1a1a"/></g>`; }
const TOYC=['#f2a03a','#5ab0e8','#e85a8c','#8be05a','#b07ae8','#f2d24a','#4ad0b0'];
function toyshop(p,o={}){
  let s=`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect width="1080" height="1920" fill="#241a33"/>`;
  for(let r=0;r<4;r++){ const y=180+r*250;
    s+=`<rect x="0" y="${y+190}" width="1080" height="24" fill="#3c2c52"/>`;
    for(let c=0;c<7;c++){ const x=80+c*150, k=(r*7+c);
      if(hash(k*3)>.45) s+=bear(x,y+150,.95,TOYC[k%7]);
      else s+=`<rect x="${x-55}" y="${y+60}" width="110" height="130" rx="8" fill="${TOYC[(k+3)%7]}"/><rect x="${x-40}" y="${y+80}" width="80" height="50" rx="6" fill="rgba(255,255,255,.35)"/>`; } }
  if(o.ad) s+=`<g transform="translate(70,1150)"><rect width="300" height="170" rx="10" fill="${AD.bg}"/><text x="150" y="80" text-anchor="middle" font-family="Lz" font-size="44" fill="${AD.fg}">${AD.text.split(' ').slice(0,2).join(' ')}</text><text x="150" y="130" text-anchor="middle" font-family="Lz" font-size="44" fill="${AD.fg}">${AD.text.split(' ').slice(2).join(' ')}</text><text x="150" y="158" text-anchor="middle" font-family="Vz" font-weight="800" font-size="15" fill="${AD.fg}" opacity=".8">${AD.sub||''}</text></g>`;
  s+=`<rect width="1080" height="1920" fill="url(#${p}-dk)"/><defs><radialGradient id="${p}-dk" cx=".5" cy=".55" r=".7"><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>`;
  s+=`<g id="${p}-fig"></g><rect x="60" y="1440" width="960" height="40" rx="10" fill="#c8823a"/><rect x="100" y="1480" width="40" height="440" fill="#9a6228"/><rect x="940" y="1480" width="40" height="440" fill="#9a6228"/><g id="${p}-front"></g></svg>`;
  return s;
}
// sleeping kid at a table (arms folded, head down) — origin at table edge centre
function kidSleep(id){ const SK='#e6b48f';
  return `<g id="${id}"><path d="M-150,0 C-160,-140 -120,-230 0,-236 C120,-230 160,-140 150,0Z" fill="#e8792f"/><path d="M-158,-90 h316" stroke="#3e8f5a" stroke-width="16"/>
   <g id="${id}-head"><ellipse cx="0" cy="-200" rx="104" ry="92" fill="${SK}"/><path d="M-104,-206 C-110,-290 -50,-306 0,-306 C58,-306 112,-286 104,-206 L90,-240 L74,-220 L64,-260 L40,-238 L24,-272 L4,-246 L-16,-276 L-32,-244 L-56,-266 L-66,-226 L-86,-246Z" fill="#2a1c14"/>
   <path d="M-60,-176 q22,10 44,0 M16,-176 q22,10 44,0" stroke="#2a1c14" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-130" rx="12" ry="5" fill="#7a3434"/></g>
   <path d="M-220,0 C-200,-70 -120,-90 -20,-70 L-10,0Z" fill="#e8792f"/><path d="M220,0 C200,-70 120,-90 20,-70 L10,0Z" fill="#d86e28"/><ellipse cx="-40" cy="-40" rx="40" ry="26" fill="${SK}"/><ellipse cx="40" cy="-40" rx="40" ry="26" fill="#cf9b76"/></g>`; }

// ---------- phone: emergency alert ----------
function alertCard(id){ return `<div id="${id}" class="abs" style="left:150px;right:150px;top:640px;background:rgba(40,10,14,.92);border:3px solid #ff3b45;border-radius:34px;padding:34px 40px;box-shadow:0 0 80px rgba(255,40,50,.45),0 30px 80px rgba(0,0,0,.6)">
  <div style="display:flex;align-items:center;gap:16px;color:#ff6b72;font-weight:900;font-size:32px"><div style="width:50px;height:50px;border-radius:12px;background:#ff3b45;color:#fff;display:flex;align-items:center;justify-content:center;font-size:36px">!</div>هشدارِ اضطراری</div>
  <div style="font-weight:900;font-size:56px;line-height:1.45;margin-top:20px">منطقه قرنطینه است.<br>تخلیه: <span style="color:#ffcf5a">۷۲ ساعتِ دیگر</span>.<br><span id="${id}-sl" style="color:#ff4d55">نخوابید.</span></div>
  <div style="font-size:24px;opacity:.55;margin-top:18px;font-weight:700">ستاد مدیریت بحران · الان</div></div>`; }
// ---------- live stream UI overlay ----------
function liveUI(id,viewers='۳٫۴ هزار'){ return `<div id="${id}" class="abs" style="inset:0">
  <div class="abs" style="top:170px;right:60px;display:flex;gap:12px;align-items:center;direction:rtl"><span style="background:#ff2d55;color:#fff;font-weight:900;font-size:28px;padding:4px 16px;border-radius:8px">زنده</span><span id="${id}-v" style="background:rgba(0,0,0,.5);font-weight:800;font-size:26px;padding:4px 14px;border-radius:8px">👁 ${viewers}</span></div>
  <div id="${id}-chat" class="abs" style="left:50px;width:620px;top:${window.CHATTOP||1060}px;display:flex;flex-direction:column;gap:12px;direction:rtl"></div>
  <div id="${id}-hearts" class="abs" style="right:40px;top:760px;width:120px;height:600px"></div></div>`; }
function chatUpdate(id,T,msgs){ // msgs: [[t,text,user]]
  const c=$(id+'-chat'); if(!c) return; let h='';
  const vis=msgs.filter(m=>T>=m[0]).slice(-4);
  vis.forEach(m=>{ const a=seg(T,m[0],m[0]+0.25); h+=`<div style="opacity:${a};transform:translateX(${(1-eo(a))*40}px);background:rgba(10,12,16,.62);border-radius:16px;padding:10px 18px;font-size:30px;font-weight:700;line-height:1.35"><span style="color:${m[3]||'#9ad0ff'};font-weight:900">${m[2]}</span>  ${m[1]}</div>`; });
  c.innerHTML=h;
  const hs=$(id+'-hearts'); let hh=''; for(let i=0;i<6;i++){ const ph=((T*0.7+hash(i)*3)%2.2)/2.2; hh+=`<div style="position:absolute;right:${20+Math.sin(ph*6+i)*24}px;bottom:${ph*560}px;opacity:${(1-ph)*.9};font-size:${40+i%3*8}px">${['❤️','😱','🔥'][i%3]}</div>`; } hs.innerHTML=hh;
}
// ---------- big stamp/label (Lalezar) ----------
function tagBox(id,text,col='#ffcf5a',top=300,size=64){ return `<div id="${id}" class="abs" style="top:${top}px;left:0;right:0;text-align:center;opacity:0"><span style="display:inline-block;font-family:Lz;font-size:${size}px;color:${col};border:4px solid ${col};padding:6px 34px 0;border-radius:10px;background:rgba(0,0,0,.45);text-shadow:0 0 24px ${col}88">${text}</span></div>`; }
function popIn(id,T,t0,t1=null,dy=30){ const e=$(id); if(!e) return; const a=seg(T,t0,t0+0.3), o=t1!=null?1-seg(T,t1,t1+0.25):1; e.style.opacity=a*o; e.style.transform=`translateY(${(1-eo(a))*dy}px) scale(${lerp(.9,1,backOut(a))})`; }
// darkness / flashlight mask overlay
function torch(id){ return `<div id="${id}" class="abs" style="inset:0;pointer-events:none"></div>`; }
function torchAt(id,x,y,r,dark=.93){ const e=$(id); if(e) e.style.background=`radial-gradient(circle ${r}px at ${x}px ${y}px,rgba(0,0,0,0) 0%,rgba(0,0,0,${dark*0.35}) 55%,rgba(0,0,0,${dark}) 100%)`; }

// ---------- storage-room door (depot) ----------
function cbox(x,y,w,h,label=''){ return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8a6238"/><rect x="${x}" y="${y}" width="${w}" height="${h*0.12}" fill="#9c7142"/><path d="M${x+w/2},${y} v${h*0.35}" stroke="#c8a36a" stroke-width="${w*0.08}"/>${label?`<rect x="${x+w*0.15}" y="${y+h*0.45}" width="${w*0.7}" height="${h*0.3}" fill="#0d1a12"/><text x="${x+w/2}" y="${y+h*0.67}" text-anchor="middle" font-family="Lz" font-size="${h*0.2}" fill="#3dff8a" opacity=".85">${label}</text>`:''}</g>`; }
function depot(p,o={}){
  return `<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs>
   <linearGradient id="${p}-wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262b31"/><stop offset="1" stop-color="#181b20"/></linearGradient>
   <linearGradient id="${p}-dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d969f"/><stop offset=".5" stop-color="#a9b1b9"/><stop offset="1" stop-color="#7d868f"/></linearGradient>
   <radialGradient id="${p}-lt" cx=".5" cy=".2" r=".6"><stop offset="0" stop-color="#fff2d0" stop-opacity=".22"/><stop offset="1" stop-color="#fff2d0" stop-opacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="url(#${p}-wl)"/>
   ${Array.from({length:14},(_,i)=>`<path d="M0,${140+i*110} H1080" stroke="#20242a" stroke-width="3"/>`).join('')}
   <rect x="300" y="420" width="480" height="1120" fill="#30363d"/>
   <rect id="${p}-door" x="330" y="450" width="420" height="1090" fill="url(#${p}-dr)"/>
   <rect x="330" y="450" width="420" height="1090" fill="none" stroke="#5d656e" stroke-width="8"/>
   <rect x="380" y="980" width="320" height="26" rx="10" fill="#6a737c"/><rect x="360" y="520" width="360" height="300" rx="6" fill="none" stroke="#7c858e" stroke-width="5"/>
   <rect x="800" y="900" width="90" height="140" rx="10" fill="#1b1f24"/><circle id="${p}-led" cx="845" cy="925" r="10" fill="#ff2a2a"/>${Array.from({length:9},(_,i)=>`<rect x="${815+(i%3)*22}" y="${950+Math.floor(i/3)*26}" width="16" height="18" rx="3" fill="#3a4048"/>`).join('')}
   <rect x="380" y="330" width="320" height="70" rx="6" fill="#d8d2c2"/><text x="540" y="378" text-anchor="middle" font-family="Vz" font-weight="900" font-size="36" fill="#7a1d1d">انبار · مخصوص پرسنل</text>
   <rect id="${p}-crack" x="330" y="1530" width="420" height="10" fill="#ffe7a8" opacity=".35"/>
   ${o.ad?`<g transform="translate(40,560) rotate(-2)"><rect width="230" height="320" rx="6" fill="${AD.bg}"/><text x="115" y="140" text-anchor="middle" font-family="Lz" font-size="46" fill="${AD.fg}">محل</text><text x="115" y="195" text-anchor="middle" font-family="Lz" font-size="46" fill="${AD.fg}">تبلیغات</text><text x="115" y="250" text-anchor="middle" font-family="Lz" font-size="46" fill="${AD.fg}">شما</text><text x="115" y="295" text-anchor="middle" font-family="Vz" font-weight="800" font-size="14" fill="${AD.fg}" opacity=".8">${AD.sub||''}</text><circle cx="115" cy="20" r="9" fill="#b33"/></g>`:''}
   ${cbox(860,1300,190,170,'بیدار+')}${cbox(880,1130,160,170)}${cbox(20,1340,200,190)}${cbox(60,1180,150,160)}
   <rect y="1540" width="1080" height="380" fill="#14171b"/><path d="M0,1540 H1080" stroke="#2a3038" stroke-width="5"/>
   <rect width="1080" height="1920" fill="url(#${p}-lt)"/>
   <g id="${p}-fig"></g></svg>`;
}
// ---------- parking garage (for CCTV) ----------
function parking(p){
  return `<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect width="1080" height="1920" fill="#2a2d31"/>
   <rect y="0" width="1080" height="520" fill="#1d2023"/>${[180,540,900].map(x=>`<rect x="${x-110}" y="430" width="220" height="16" rx="6" fill="#f0eddc"/>`).join('')}
   <rect y="1300" width="1080" height="620" fill="#34383d"/>${[0,1,2,3].map(i=>`<path d="M${120+i*280},1300 L${60+i*300},1920" stroke="#d8d0a0" stroke-width="8" opacity=".5"/>`).join('')}
   ${[[150,'B2'],[930,'B3']].map(([x,t])=>`<rect x="${x-70}" y="520" width="140" height="780" fill="#3d4247"/><rect x="${x-70}" y="700" width="140" height="70" fill="#d8b23a"/><text x="${x}" y="752" text-anchor="middle" font-family="Mono" font-weight="800" font-size="46" fill="#1b1b1b">${t}</text>`).join('')}
   <g id="${p}-car" transform="translate(540,1330)"><path d="M-300,0 L-300,-120 C-280,-150 -230,-160 -180,-165 L-110,-250 C-90,-270 90,-270 120,-250 L200,-165 C260,-160 300,-140 300,-100 L300,0Z" fill="#4a5058"/>
    <path d="M-95,-235 L-150,-168 L-10,-168 L-10,-240Z M10,-240 L10,-168 L170,-168 L110,-235Z" fill="#1a1d21"/><circle cx="-180" cy="0" r="62" fill="#141618"/><circle cx="180" cy="0" r="62" fill="#141618"/><circle cx="-180" cy="0" r="26" fill="#555"/><circle cx="180" cy="0" r="26" fill="#555"/>
    <circle id="${p}-head" cx="-40" cy="-195" r="26" fill="#1a1d21"/></g>
   <g id="${p}-fig"></g></svg>`;
}
function cctvOverlay(id,cam,label){ return `<div id="${id}" class="abs" style="inset:0;pointer-events:none">
  <svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><path d="M60,300 v-60 h60 M960,240 h60 v60 M60,1560 v60 h60 M1020,1560 v60 h-60" stroke="#e8e8e8" stroke-width="6" fill="none"/></svg>
  <div class="abs mono" style="top:262px;left:90px;font-family:Mono;font-weight:800;font-size:34px;color:#fff;display:flex;gap:12px;align-items:center"><span id="${id}-rec" style="width:20px;height:20px;border-radius:10px;background:#ff2a2a;display:inline-block"></span>REC</div>
  <div class="abs mono" id="${id}-ts" style="top:262px;right:90px;font-family:Mono;font-weight:700;font-size:32px;color:#fff">01:21:58</div>
  <div class="abs" style="top:1520px;left:90px;font-weight:900;font-size:34px;color:#fff;direction:rtl">${label} · <span class="mono" style="font-family:Mono">${cam}</span></div>
  <div class="abs" style="inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 2px,rgba(0,0,0,0) 2px 5px)"></div></div>`; }
// ---------- supermarket aisle (perspective) ----------
const PRODC=['#e0483c','#f2b134','#3d8fd8','#3fb36b','#9b59d0','#e8e3d6','#f07a2a','#2fb7b0','#d63c7a','#7a8a99'];
function aisle(p,o={}){
  const W=170, H=400, Zn=60, Zf=2800;
  let s=`<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs>
   <linearGradient id="${p}-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f45"/><stop offset="1" stop-color="#16191d"/></linearGradient>
   <radialGradient id="${p}-gl"><stop offset="0" stop-color="#fff6dc" stop-opacity=".35"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="#0b0d10"/><polygon points="${flatQ(0,-W,W,Zn,Zf)}" fill="url(#${p}-fl)"/><polygon points="${flatQ(H,-W-40,W+40,Zn,Zf)}" fill="#101317"/>`;
  for(const sd of [-1,1]){ const X=sd*W;
    s+=`<polygon points="${wallQ(X,0,250,Zn,Zf)}" fill="#20252b"/>`;
    for(let lv=0;lv<5;lv++){ const y0=8+lv*48; let z=Zn+20, k=0;
      while(z<Zf){ const dz=34+hash(lv*91+k*7+sd*3)*60; const c=PRODC[Math.floor(hash(lv*13+k*5+(sd>0?50:0))*10)]; const hh=26+hash(k*3+lv)*14;
        s+=`<polygon points="${wallQ(X-sd*6,y0,y0+hh,z,z+dz-6)}" fill="${c}"/>`; z+=dz; k++; }
      const a=P(X-sd*8,y0-2,Zn),b=P(X-sd*8,y0-2,Zf); s+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#d8c25a" stroke-width="3"/>`; }
    s+=`<polygon points="${wallQ(X,250,262,Zn,Zf)}" fill="#3a4048"/>`; }
  s+=`<rect x="0" y="0" width="1080" height="1920" fill="url(#${p}-dk)"/><defs><radialGradient id="${p}-dk" cx=".5" cy=".43" r=".7"><stop offset=".2" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>`;
  let i=0; for(let z=300;z<Zf;z+=420,i++){ s+=`<polygon id="${p}-L${i}" points="${flatQ(H-2,-30,30,z,z+140)}" fill="#f4f0e2"/>`; const g=P(0,0,z+70), r=VP.f/(z+70); s+=`<ellipse cx="${g[0].toFixed(1)}" cy="${g[1].toFixed(1)}" rx="${(200*r).toFixed(1)}" ry="${(50*r).toFixed(1)}" fill="url(#${p}-gl)"/>`; }
  if(o.banner!==false){ const z=o.bz||520; const a=P(-W+10,360,z), b=P(W-10,300,z); const w=b[0]-a[0], h=b[1]-a[1];
    const isAd=o.banner==='ad';
    s+=`<g id="${p}-ban"><line x1="${a[0]+20}" y1="0" x2="${a[0]+20}" y2="${a[1]}" stroke="#555" stroke-width="3"/><line x1="${b[0]-20}" y1="0" x2="${b[0]-20}" y2="${a[1]}" stroke="#555" stroke-width="3"/>
     <rect x="${a[0]}" y="${a[1]}" width="${w}" height="${h}" fill="${isAd?AD.bg:'#f2c230'}"/><rect x="${a[0]}" y="${a[1]+h-8}" width="${w}" height="8" fill="rgba(0,0,0,.25)"/>
     <text x="${a[0]+w/2}" y="${a[1]+h*0.62}" text-anchor="middle" font-family="Lz" font-size="${h*0.5}" fill="${isAd?AD.fg:'#2a1a00'}">${isAd?AD.text:(o.btext||'حراج · دوتا بخر، یکی حساب کن')}</text>
     ${isAd&&AD.sub?`<text x="${a[0]+w/2}" y="${a[1]+h*0.9}" text-anchor="middle" font-family="Vz" font-weight="800" font-size="${h*0.13}" fill="${AD.fg}" opacity=".8">${AD.sub}</text>`:''}</g>`; }
  s+=`<g id="${p}-fig"></g></svg>`; return s;
}
// energy-drink can
function can(x,y,s=1){ return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-26" y="-90" width="52" height="96" rx="8" fill="#0f2a1a"/><rect x="-26" y="-74" width="52" height="40" fill="#3dff8a"/><text x="0" y="-46" text-anchor="middle" font-family="Lz" font-size="20" fill="#0f2a1a">بیدار+</text><ellipse cx="0" cy="-90" rx="26" ry="6" fill="#9aa"/></g>`; }
// ---------- status HUD card ----------
function statusCard(id,o){ const row=(k,v)=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:16px 0;border-bottom:1px solid rgba(255,255,255,.08)"><span style="opacity:.6;font-weight:800;font-size:34px">${k}</span><span style="font-weight:900;font-size:40px">${v}</span></div>`;
  return `<div id="${id}" class="abs" style="left:110px;right:110px;top:520px;background:rgba(10,12,16,.92);border:2px solid #ff3b4566;border-radius:28px;padding:30px 44px;box-shadow:0 0 60px rgba(255,40,60,.18),0 30px 80px rgba(0,0,0,.6);opacity:0">
  <div class="mono" style="font-family:Mono;font-weight:800;font-size:28px;letter-spacing:3px;color:#ff6b72;margin-bottom:10px;direction:ltr;text-align:right">${o.head}</div>
  ${o.rows.map(r=>row(r[0],r[1])).join('')}
  <div style="display:flex;gap:18px;margin-top:22px">${o.rel.map(r=>`<div style="flex:1;text-align:center;padding:14px 0;border-radius:14px;font-weight:900;font-size:36px;background:${r[1]?'#103a22':'#3a1014'};color:${r[1]?'#5dffa0':'#ff6b72'};border:2px solid ${r[1]?'#2f8f55':'#8f2f3a'}">${r[0]} ${r[1]?'✓':'✗'}</div>`).join('')}</div></div>`; }
// walkie-talkie in a hand (front view)
function walkie(id,ch='CH 03'){ return `<g id="${id}"><rect x="-30" y="-330" width="22" height="120" rx="8" fill="#15171a"/><rect x="-120" y="-220" width="240" height="460" rx="36" fill="#202328"/><rect x="-96" y="-190" width="192" height="110" rx="12" fill="#0c1a10"/>
  <text x="0" y="-118" text-anchor="middle" font-family="Mono" font-weight="800" font-size="56" fill="#5dffa0" id="${id}-ch">${ch}</text>${Array.from({length:7},(_,i)=>`<rect x="-90" y="${-50+i*30}" width="180" height="12" rx="6" fill="#121417"/>`).join('')}
  <circle id="${id}-led" cx="80" cy="-240" r="0" fill="#ff3b3b"/><g id="${id}-knob" transform="translate(70,-250)"><circle r="34" fill="#2a2e34"/><rect x="-5" y="-30" width="10" height="24" rx="4" fill="#8a929c"/></g>
  <path d="M-150,240 C-170,120 -150,-40 -120,-80 L-120,240Z M150,240 C170,120 150,-40 120,-80 L120,240Z" fill="#d9a983"/><path d="M-160,260 C-120,190 120,190 160,260 L170,420 L-170,420Z" fill="#d9a983"/></g>`; }
function drinkBox(id,s=1){ return `<g id="${id}" transform="scale(${s})"><rect x="-120" y="-90" width="240" height="180" rx="8" fill="#a0723f"/><path d="M-120,-90 L-100,-120 H100 L120,-90Z" fill="#b8854c"/><rect x="-90" y="-40" width="180" height="70" rx="6" fill="#0d1a12"/><text x="0" y="10" text-anchor="middle" font-family="Lz" font-size="46" fill="#3dff8a" style="filter:drop-shadow(0 0 8px #3dff8a)">بیدار+</text><path d="M-120,-20 h240" stroke="#7a5530" stroke-width="6" opacity=".5"/></g>`; }

// ---------- phone lock screen ----------
function lockScreen(id,time,day,from,msg){ return `<div id="${id}" class="abs" style="left:190px;top:300px;width:700px;height:1380px;border-radius:80px;background:linear-gradient(160deg,#1b2a4a,#0b1020 60%,#1a0f2a);border:8px solid #2a2f3a;box-shadow:0 40px 120px rgba(0,0,0,.7);overflow:hidden">
  <div style="position:absolute;top:26px;left:50%;width:170px;height:44px;margin-left:-85px;background:#000;border-radius:24px"></div>
  <div style="position:absolute;top:150px;left:0;right:0;text-align:center;font-weight:800;font-size:36px;opacity:.8">${day}</div>
  <div class="mono" style="position:absolute;top:190px;left:0;right:0;text-align:center;font-family:Mono;font-weight:800;font-size:170px;letter-spacing:-4px;direction:ltr">${time}</div>
  <div id="${id}-n" style="position:absolute;top:520px;left:36px;right:36px;background:rgba(255,255,255,.16);backdrop-filter:blur(8px);border-radius:34px;padding:26px 30px;opacity:0">
   <div style="display:flex;align-items:center;gap:16px;font-weight:900;font-size:32px"><div style="width:56px;height:56px;border-radius:14px;background:#2fd16a;display:flex;align-items:center;justify-content:center;font-size:32px">💬</div>${from}<span style="margin-right:auto;opacity:.5;font-size:24px;font-weight:700">الان</span></div>
   <div style="font-weight:700;font-size:38px;margin-top:14px;line-height:1.5">${msg}</div></div>
  <div style="position:absolute;bottom:40px;left:50%;width:220px;height:10px;margin-left:-110px;background:#fff;border-radius:5px;opacity:.8"></div></div>`; }
// ---------- inside the storage room (glowing green boxes) ----------
function depotInside(p){ let b=''; const G=[[80,1180,220,200],[300,1220,200,180],[60,960,200,200],[280,1000,220,200],[720,1180,260,220],[760,940,220,220],[520,1300,170,150],[100,740,190,200],[770,720,200,200]];
  G.forEach((g,i)=>{ b+=cbox(g[0],g[1],g[2],g[3],i%2?'':'بیدار+'); });
  return `<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect width="1080" height="1920" fill="#101418"/>
   ${Array.from({length:6},(_,i)=>`<rect x="0" y="${300+i*90}" width="1080" height="6" fill="#1a2026"/>`).join('')}
   <g id="${p}-boxes">${b}</g><rect y="1420" width="1080" height="500" fill="#0c0f12"/>
   <radialGradient id="${p}-gg"><stop offset="0" stop-color="#3dff8a" stop-opacity=".35"/><stop offset="1" stop-color="#3dff8a" stop-opacity="0"/></radialGradient>
   <ellipse id="${p}-glow" cx="540" cy="1100" rx="620" ry="520" fill="url(#${p}-gg)"/>
   <g id="${p}-fig"></g></svg>`; }
// ---------- cold storage ----------
function coldRoom(p){ return `<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><defs><linearGradient id="${p}-st" x1="0" x2="1"><stop offset="0" stop-color="#9fb3c2"/><stop offset=".5" stop-color="#c9d8e2"/><stop offset="1" stop-color="#8ea2b2"/></linearGradient>
   <radialGradient id="${p}-cold" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#bfe6ff" stop-opacity=".55"/><stop offset="1" stop-color="#bfe6ff" stop-opacity="0"/></radialGradient></defs>
   <rect width="1080" height="1920" fill="#14181d"/><rect x="200" y="360" width="680" height="1200" fill="#2a3138"/>
   <g id="${p}-in" opacity="0"><rect x="240" y="400" width="600" height="1140" fill="#0d1c2a"/>${[0,1,2,3].map(i=>`<rect x="260" y="${500+i*240}" width="560" height="10" fill="#8fb0c8"/>`).join('')}
    ${[0,1,2].map(i=>`<rect x="${300+i*170}" y="${640}" width="120" height="100" fill="#c8a36a"/><rect x="${300+i*170}" y="${880}" width="120" height="100" fill="#a4b8c8"/>`).join('')}<rect x="240" y="400" width="600" height="1140" fill="url(#${p}-cold)"/></g>
   <g id="${p}-door"><rect x="240" y="400" width="600" height="1140" fill="url(#${p}-st)"/>${Array.from({length:12},(_,i)=>`<rect x="240" y="${430+i*92}" width="600" height="4" fill="rgba(255,255,255,.35)"/>`).join('')}
    <rect x="740" y="900" width="60" height="200" rx="14" fill="#5d6d7a"/><rect x="300" y="460" width="480" height="140" rx="10" fill="rgba(255,255,255,.25)"/></g>
   <rect x="380" y="250" width="320" height="80" rx="10" fill="#0d2232"/><text x="540" y="305" text-anchor="middle" font-family="Vz" font-weight="900" font-size="40" fill="#bfe6ff">❄ سردخانه</text>
   <rect x="890" y="700" width="150" height="80" rx="10" fill="#081018"/><text x="965" y="755" text-anchor="middle" font-family="Mono" font-weight="800" font-size="40" fill="#7fd8ff" direction="ltr">-18°C</text>
   <rect y="1560" width="1080" height="360" fill="#101317"/><g id="${p}-fog"></g><g id="${p}-fig"></g></svg>`; }
function fog(T,n,cx,cy,w,seed=1){ let o=''; for(let i=0;i<n;i++){ const ph=((T*0.25+hash(i+seed))%1); const x=cx+(hash(i*3+seed)-.5)*w+Math.sin(T+i)*30; const y=cy+ph*260; o+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(90+ph*120).toFixed(1)}" ry="${(30+ph*40).toFixed(1)}" fill="#dff3ff" opacity="${((1-ph)*.18).toFixed(3)}"/>`; } return o; }
// ---------- rolling shutter close-up ----------
function shutterClose(p){ return `<svg class="bg" viewBox="0 0 1080 1920" style="position:absolute;inset:0"><rect width="1080" height="1920" fill="#0d1014"/>
   <rect x="60" y="200" width="960" height="1340" fill="#05070a"/><rect x="60" y="1540" width="960" height="380" fill="#191d23"/>
   <g id="${p}-ph" transform="translate(700,1640) rotate(-12)"><rect x="-70" y="-130" width="140" height="260" rx="20" fill="#111"/><rect x="-60" y="-118" width="120" height="236" rx="12" fill="#2a1430"/><rect x="-44" y="-100" width="64" height="26" rx="6" fill="#ff2d55"/><text x="-12" y="-80" text-anchor="middle" font-family="Vz" font-weight="900" font-size="18" fill="#fff">زنده</text></g>
   <g id="${p}-hand"><path d="M300,1700 C320,1600 360,1560 420,1560 L520,1570 L520,1640 L420,1650Z" fill="#d8a982"/>${[0,1,2,3].map(i=>`<rect x="${500}" y="${1566+i*20}" width="70" height="16" rx="8" fill="#d8a982"/>`).join('')}<path d="M0,1760 L320,1650 L340,1740 L0,1860Z" fill="#6a3fb5"/></g>
   <g id="${p}-sh"><rect x="40" y="0" width="1000" height="1540" fill="#56616f"/>${Array.from({length:76},(_,j)=>`<rect x="40" y="${j*20+6}" width="1000" height="4" fill="#3a434f"/>`).join('')}<rect x="40" y="1520" width="1000" height="24" fill="#2a313b"/><rect x="480" y="1500" width="120" height="20" rx="6" fill="#2b323c"/></g>
   <rect x="0" y="0" width="1080" height="200" fill="#11151a"/><rect x="40" y="0" width="22" height="1560" fill="#2a313b"/><rect x="1018" y="0" width="22" height="1560" fill="#2a313b"/></svg>`; }
