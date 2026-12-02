// ===== «۷۲ ساعتِ آخر» — cast (origin = feet, bottom-centre) =====
// parts: ID-head, ID-el/-er (eye groups), ID-pl/-pr (pupils), ID-bl/-br (brows), ID-m (mouth), ID-al/-ar (arms; pivot at shoulders)
const CAST={
  aida:  {sk:'#e9bf9c',skd:'#d4a580',hs:'scarf',scarf:'#1d2626',scarf2:'#2c3838',hair:'#3a2418',top:'#eeeae2',vest:'#2f7d4f',vest2:'#286b43',tag:1,pants:'#22262e',shoe:'#1a1a1a',brow:'#3a2418',lip:'#b4545a'},
  kemal: {sk:'#c99572',skd:'#b07f5e',hs:'short',hair:'#1c1714',grey:1,top:'#1f2b45',sleeve:'#1b263d',stripe:'#e2b33c',badge:1,pants:'#1a2133',shoe:'#0f0f0f',mus:'#2a211b',brow:'#1c1714'},
  hatice:{sk:'#efcaa9',skd:'#d9b08d',hs:'scarf',scarf:'#8a8298',scarf2:'#766e86',hair:'#cfcac4',coat:'#c4a476',coat2:'#b39466',long:1,top:'#e9e2d6',pants:'#4a4038',shoe:'#3a2a22',glasses:1,old:1,brow:'#b9b2aa',lip:'#a8676a'},
  bardia:{sk:'#d8a982',skd:'#c09068',hs:'spiky',hair:'#20160f',top:'#6a3fb5',sleeve:'#5e37a3',hood:1,pants:'#232836',shoe:'#e9e9e9',brow:'#20160f'},
  elnaz: {sk:'#efc4a0',skd:'#d9a983',hs:'scarf',scarf:'#14141a',scarf2:'#26262e',hair:'#2a1a12',coat:'#c8323a',coat2:'#ad2a31',top:'#1e1e24',pants:'#34405a',shoe:'#121212',brow:'#2a1a12',lip:'#b8434d'},
  moradi:{sk:'#cf9f7b',skd:'#b98a66',hs:'bald',hair:'#2a2420',coat:'#7a5536',coat2:'#6a4a2e',long:1,top:'#d9d2c0',tie:'#5a2a2a',pants:'#2e2a26',shoe:'#1c140e',mus:'#2a2420',brow:'#2a2420'},
  turned:{sk:'#b9c3c7',skd:'#9ea9ae',hs:'messy',hair:'#121418',coat:'#1a1d24',coat2:'#14161c',top:'#d8dde0',tie:'#0b0c10',pants:'#16181e',shoe:'#0a0a0a',brow:'#3a4246',turned:1},
};
function person(id,o){
  if(typeof o==='string') o=CAST[o];
  const SK=o.sk, SKD=o.skd, top=o.top||'#e8e6e0', sleeve=o.coat?(o.coat2||o.coat):(o.vest?top:(o.sleeve||top));
  const pants=o.pants||'#2a2f3a', shoe=o.shoe||'#15171c';
  let body='';
  // legs + shoes
  body+=`<rect x="-80" y="-345" width="64" height="335" rx="14" fill="${pants}"/><rect x="16" y="-345" width="64" height="335" rx="14" fill="${pants}" style="filter:brightness(.92)"/>
   <ellipse cx="-50" cy="-12" rx="52" ry="20" fill="${shoe}"/><ellipse cx="50" cy="-12" rx="52" ry="20" fill="${shoe}"/>`;
  // torso (shirt)
  const torso=`M-130,-760 C-150,-660 -156,-480 -150,-320 L150,-320 C156,-480 150,-660 130,-760 C80,-788 -80,-788 -130,-760Z`;
  body+=`<path d="${torso}" fill="${top}"/>`;
  if(o.hood){ body+=`<path d="M-110,-770 C-90,-820 90,-820 110,-770 C70,-740 -70,-740 -110,-770Z" fill="${o.sleeve}"/>
    <path d="M-150,-420 h300" stroke="${o.sleeve}" stroke-width="10"/><rect x="-80" y="-520" width="160" height="90" rx="20" fill="${o.sleeve}"/>
    <path d="M-26,-760 v120 M26,-760 v110" stroke="#e8e0f6" stroke-width="6" stroke-linecap="round"/>`; }
  if(o.tie){ body+=`<path d="M-34,-780 L0,-700 L34,-780Z" fill="#fff" opacity=".9"/><path d="M-12,-712 L12,-712 L18,-560 L0,-530 L-18,-560Z" fill="${o.tie}"/>`; }
  if(o.stripe){ body+=`<rect x="-152" y="-590" width="304" height="24" fill="${o.stripe}"/><path d="M-30,-790 L0,-720 L30,-790" stroke="#11182a" stroke-width="8" fill="none"/>
    <path d="M0,-720 L0,-330" stroke="#162038" stroke-width="5"/>${[-660,-520,-420].map(y=>`<circle cx="-12" cy="${y}" r="7" fill="#0d1322"/>`).join('')}
    <rect x="60" y="-700" width="56" height="40" rx="6" fill="#d9dde6"/><rect x="66" y="-694" width="44" height="8" fill="#1f2b45"/>`; }
  if(o.badge){ body+=`<path d="M-104,-700 l18,-10 l18,10 v22 c0,14 -18,22 -18,22 c0,0 -18,-8 -18,-22z" fill="#e2b33c"/>`; }
  if(o.vest){ body+=`<path d="M-130,-760 C-150,-660 -156,-480 -150,-320 L-26,-320 L-34,-700 L-70,-780Z" fill="${o.vest}"/>
    <path d="M130,-760 C150,-660 156,-480 150,-320 L26,-320 L34,-700 L70,-780Z" fill="${o.vest2||o.vest}"/>
    <path d="M-100,-470 h50 M50,-470 h50" stroke="rgba(0,0,0,.18)" stroke-width="6"/>`;
    if(o.tag) body+=`<rect x="-118" y="-660" width="66" height="30" rx="5" fill="#f4f1e8"/><rect x="-110" y="-650" width="40" height="6" rx="3" fill="#7a7a7a"/>`; }
  if(o.coat){ const L=o.long?-170:-310;
    body+=`<path d="M-130,-760 C-152,-660 -160,-480 -158,${L} L-24,${L} L-30,-690 L-64,-786Z" fill="${o.coat}"/>
    <path d="M130,-760 C152,-660 160,-480 158,${L} L24,${L} L30,-690 L64,-786Z" fill="${o.coat2||o.coat}"/>
    <path d="M-64,-786 L-30,-690 L-70,-640 L-96,-760Z M64,-786 L30,-690 L70,-640 L96,-760Z" fill="rgba(0,0,0,.18)"/>
    <path d="M-120,-430 h56 M64,-430 h56" stroke="rgba(0,0,0,.2)" stroke-width="7"/>`; }
  // arms (pivot at shoulders)
  const arm=(s,c,h)=>`<path d="M${s*150},-752 C${s*192},-650 ${s*198},-520 ${s*190},-420 L${s*144},-420 C${s*144},-520 ${s*136},-640 ${s*118},-700Z" fill="${c}" stroke="rgba(0,0,0,.28)" stroke-width="4"/><circle cx="${s*167}" cy="-404" r="27" fill="${h}"/>`;
  const armL=`<g id="${id}-al">${arm(-1,sleeve,SK)}</g>`, armR=`<g id="${id}-ar">${arm(1,o.coat?(o.coat2||o.coat):(o.vest?top:(o.sleeve||top)),SKD)}</g>`;
  // neck
  const neck=`<rect x="-30" y="-850" width="60" height="80" fill="${SKD}"/>`;
  // head
  let back='', hairF='', extra='';
  if(o.hs==='scarf'){
    back=`<path d="M-108,-10 C-114,-116 -52,-146 0,-146 C52,-146 114,-116 108,-10 C114,64 96,128 80,170 L-80,170 C-96,128 -114,64 -108,-10Z" fill="${o.scarf}"/>`;
    hairF=`<path d="M-80,-30 C-72,-92 72,-92 80,-30 C62,-62 30,-70 0,-62 C-30,-70 -60,-60 -80,-30Z" fill="${o.hair}"/>
     <path d="M-90,-36 C-84,-114 84,-114 90,-36 C72,-100 -72,-100 -90,-36Z" fill="${o.scarf2}"/>`;
    extra+=`<path d="M-84,60 C-74,120 -40,150 0,156 C40,150 74,120 84,60 C92,130 60,180 0,186 C-60,180 -92,130 -84,60Z" fill="${o.scarf2}" opacity=".9"/>`;
  } else if(o.hs==='short'){
    hairF=`<path d="M-90,-26 C-96,-104 -40,-128 0,-128 C48,-128 98,-104 90,-26 C80,-62 52,-78 0,-76 C-48,-78 -78,-64 -90,-26Z" fill="${o.hair}"/>`;
    if(o.grey) hairF+=`<path d="M-90,-26 C-92,-50 -88,-64 -80,-74 L-76,-34Z M90,-26 C92,-50 88,-64 80,-74 L76,-34Z" fill="#8a8580"/>`;
  } else if(o.hs==='spiky'){
    hairF=`<path d="M-90,-30 C-100,-100 -60,-120 -40,-124 L-30,-156 L-8,-128 L14,-162 L28,-128 L58,-150 L56,-118 C80,-110 100,-90 90,-30 C80,-66 50,-80 0,-78 C-48,-80 -78,-66 -90,-30Z" fill="${o.hair}"/>`;
  } else if(o.hs==='bald'){
    hairF=`<path d="M-90,4 C-92,-24 -86,-44 -78,-54 L-74,-8Z M90,4 C92,-24 86,-44 78,-54 L74,-8Z" fill="${o.hair}"/><ellipse cx="-26" cy="-80" rx="30" ry="12" fill="#fff" opacity=".18"/>`;
  } else if(o.hs==='messy'){
    hairF=`<path d="M-92,-10 C-104,-90 -60,-130 -10,-130 C50,-134 104,-100 92,-10 L80,-50 L64,-30 L58,-70 L34,-54 L20,-84 L0,-60 L-20,-86 L-34,-56 L-58,-74 L-64,-34 L-80,-56Z" fill="${o.hair}"/>`;
  }
  const eye=(s,idn,pid)=> o.turned
    ? `<g transform="translate(${s*34},0)"><g id="${idn}"><ellipse rx="17" ry="13" fill="#eaf6ff" style="filter:drop-shadow(0 0 6px #cfeaff)"/><g id="${pid}"></g></g></g>`
    : `<g transform="translate(${s*34},0)"><g id="${idn}"><ellipse rx="15" ry="14" fill="#fff"/><g id="${pid}"><circle r="8.5" fill="#2a1a12"/><circle cx="-3" cy="-3" r="2.6" fill="#fff"/></g></g></g>`;
  const brows=`<path id="${id}-bl" d="M-58,-32 q20,-10 40,-2" stroke="${o.brow||'#222'}" stroke-width="${o.old?7:9}" fill="none" stroke-linecap="round"/>
    <path id="${id}-br" d="M18,-34 q20,-8 40,2" stroke="${o.brow||'#222'}" stroke-width="${o.old?7:9}" fill="none" stroke-linecap="round"/>`;
  let face=`<ellipse cx="-86" cy="10" rx="14" ry="22" fill="${SKD}"/><ellipse cx="86" cy="10" rx="14" ry="22" fill="${SKD}"/>
    <ellipse cx="0" cy="6" rx="86" ry="100" fill="${SK}"/>`;
  if(o.turned) face+=`<path d="M-60,-6 q-14,22 -6,44 M-52,30 q-16,10 -14,30 M62,-4 q14,24 4,46 M50,34 q18,12 14,32 M-20,-70 q8,20 -2,34" stroke="#55606a" stroke-width="3" fill="none" opacity=".75"/>
    <ellipse cx="-34" cy="2" rx="30" ry="26" fill="#6e7a82" opacity=".45"/><ellipse cx="34" cy="2" rx="30" ry="26" fill="#6e7a82" opacity=".45"/>`;
  let mouth= o.turned ? `<g transform="translate(0,60)"><g id="${id}-m"><path d="M-26,0 L-16,-5 L-6,2 L4,-5 L14,2 L26,-2 L22,6 L-22,6Z" fill="#1c0f12"/><path d="M-14,-3 v5 M0,-4 v6 M12,-3 v5" stroke="#d9d6cc" stroke-width="3"/></g></g>`
    : `<g transform="translate(0,60)"><ellipse id="${id}-m" rx="18" ry="3.5" fill="${o.lip||'#5a2424'}"/></g>`;
  let nose=`<path d="M2,8 q-11,24 6,28" stroke="${SKD}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if(o.mus) extra+=`<path d="M-34,46 q34,-16 68,0 q-12,12 -34,8 q-22,4 -34,-8Z" fill="${o.mus}"/>`;
  if(o.old) extra+=`<path d="M-58,20 q10,6 18,0 M40,20 q10,6 18,0 M-28,84 q28,10 56,0 M-62,-56 q30,-8 54,0" stroke="${SKD}" stroke-width="3" fill="none" opacity=".8"/>`;
  if(o.glasses) extra+=`<g fill="rgba(200,230,255,.12)" stroke="#5a4a3a" stroke-width="5"><circle cx="-34" cy="0" r="25"/><circle cx="34" cy="0" r="25"/></g><path d="M-10,-2 q10,-6 20,0 M-59,-4 l-26,-8 M59,-4 l26,-8" stroke="#5a4a3a" stroke-width="5" fill="none"/>`;
  if(!o.turned&&!o.old) extra+=`<ellipse cx="-50" cy="38" rx="15" ry="8" fill="#ee8f7c" opacity=".28"/><ellipse cx="50" cy="38" rx="15" ry="8" fill="#ee8f7c" opacity=".28"/>`;
  const head=`<g id="${id}-head" transform="translate(0,-920)">${back}${face}${hairF}${brows}${eye(-1,id+'-el',id+'-pl')}${eye(1,id+'-er',id+'-pr')}${nose}${mouth}${extra}</g>`;
  if(o.back){ const bc=o.coat||o.vest||o.sleeve||top;
    const bk=`<path d="${torso}" fill="${bc}"/>${o.coat&&o.long?`<path d="M-158,-330 L158,-330 L158,-170 L-158,-170Z" fill="${bc}"/><path d="M0,-330 V-170" stroke="rgba(0,0,0,.25)" stroke-width="5"/>`:''}${o.stripe?`<rect x="-152" y="-590" width="304" height="24" fill="${o.stripe}"/>`:''}<path d="M0,-760 V-330" stroke="rgba(0,0,0,.18)" stroke-width="5"/>`;
    const hb = o.hs==='scarf' ? `<path d="M-108,-10 C-114,-116 -52,-146 0,-146 C52,-146 114,-116 108,-10 C114,64 96,128 80,170 L-80,170 C-96,128 -114,64 -108,-10Z" fill="${o.scarf}"/><path d="M-60,-120 C-20,-60 20,-60 60,-120" stroke="${o.scarf2}" stroke-width="8" fill="none"/>`
      : `<ellipse cx="-86" cy="10" rx="14" ry="22" fill="${SKD}"/><ellipse cx="86" cy="10" rx="14" ry="22" fill="${SKD}"/><ellipse cx="0" cy="6" rx="86" ry="100" fill="${o.hs==='bald'?SK:o.hair}"/>${o.hs==='bald'?`<path d="M-86,10 C-80,70 -40,96 0,98 C40,96 80,70 86,10 C70,40 40,52 0,52 C-40,52 -70,40 -86,10Z" fill="${o.hair}"/>`:`<path d="M-80,60 C-60,100 60,100 80,60 C60,80 -60,80 -80,60Z" fill="${SKD}" opacity=".6"/>`}`;
    return `<g id="${id}"><ellipse cx="0" cy="0" rx="170" ry="24" fill="#000" opacity=".3"/>${body}${bk}${neck}${armL}${armR}<g id="${id}-head" transform="translate(0,-920)">${hb}</g></g>`; }
  return `<g id="${id}"><ellipse cx="0" cy="0" rx="170" ry="24" fill="#000" opacity=".3"/>${body}${neck}${armL}${armR}${head}</g>`;
}
// child (Kiyan) — origin at feet, ~640 tall
function kidP(id,o={}){
  const SK='#e6b48f', SKD='#cf9b76', shirt=o.shirt||'#e8792f', st=o.stripe||'#3e8f5a';
  return `<g id="${id}"><ellipse cx="0" cy="0" rx="110" ry="16" fill="#000" opacity=".3"/>
   <rect x="-50" y="-200" width="42" height="190" rx="12" fill="#2f3a52"/><rect x="8" y="-200" width="42" height="190" rx="12" fill="#29334a"/>
   <ellipse cx="-30" cy="-10" rx="34" ry="14" fill="#e9e9e9"/><ellipse cx="30" cy="-10" rx="34" ry="14" fill="#dcdcdc"/>
   <path d="M-92,-470 C-104,-400 -106,-300 -100,-190 L100,-190 C106,-300 104,-400 92,-470 C50,-488 -50,-488 -92,-470Z" fill="${shirt}"/>
   <path d="M-102,-380 h204 M-104,-330 h208" stroke="${st}" stroke-width="16"/>
   <g id="${id}-al"><path d="M-96,-462 C-126,-400 -130,-330 -124,-270 L-94,-270 C-94,-330 -88,-400 -76,-440Z" fill="${shirt}"/><circle cx="-110" cy="-258" r="20" fill="${SK}"/></g>
   <g id="${id}-ar"><path d="M96,-462 C126,-400 130,-330 124,-270 L94,-270 C94,-330 88,-400 76,-440Z" fill="${shirt}"/><circle cx="110" cy="-258" r="20" fill="${SKD}"/></g>
   <rect x="-22" y="-520" width="44" height="56" fill="${SKD}"/>
   <g id="${id}-head" transform="translate(0,-600)">
    <ellipse cx="-90" cy="14" rx="14" ry="20" fill="${SKD}"/><ellipse cx="90" cy="14" rx="14" ry="20" fill="${SKD}"/>
    <ellipse cx="0" cy="8" rx="92" ry="98" fill="${SK}"/>
    <path d="M-94,-6 C-104,-90 -50,-112 0,-112 C58,-112 104,-88 94,-6 L82,-40 L70,-22 L60,-58 L40,-40 L28,-70 L8,-48 L-10,-74 L-26,-46 L-48,-66 L-58,-30 L-76,-48Z" fill="#2a1c14"/>
    <path id="${id}-bl" d="M-56,-26 q18,-8 36,0" stroke="#2a1c14" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path id="${id}-br" d="M20,-26 q18,-8 36,0" stroke="#2a1c14" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g transform="translate(-34,8)"><g id="${id}-el"><ellipse rx="16" ry="16" fill="#fff"/><g id="${id}-pl"><circle r="10" fill="#2a1a12"/><circle cx="-3" cy="-4" r="3" fill="#fff"/></g></g></g>
    <g transform="translate(34,8)"><g id="${id}-er"><ellipse rx="16" ry="16" fill="#fff"/><g id="${id}-pr"><circle r="10" fill="#2a1a12"/><circle cx="-3" cy="-4" r="3" fill="#fff"/></g></g></g>
    <path d="M0,18 q-8,16 5,19" stroke="${SKD}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="-54" cy="44" rx="16" ry="9" fill="#ee8f7c" opacity=".35"/><ellipse cx="54" cy="44" rx="16" ry="9" fill="#ee8f7c" opacity=".35"/>
    <g transform="translate(0,62)"><ellipse id="${id}-m" rx="14" ry="3.5" fill="#7a3434"/></g>
   </g></g>`;
}
// eyelid helper: e = 0 (open) .. 1 (closed) — uses blink-scale on eye groups
function lids(id,T,seed,closed=0,eyeT=''){ const b=Math.min(blink(T,seed,3.1), 1-closed*0.94); setT(id+'-el',`${eyeT} scale(1,${b})`); setT(id+'-er',`${eyeT} scale(1,${b})`); }
function look(id,dx,dy){ setT(id+'-pl',`translate(${dx},${dy})`); setT(id+'-pr',`translate(${dx},${dy})`); }
function mouthAnim(id,T,who,mul=3.2,base=1){ const m=talk(T,who); setT(id+'-m',`scale(1,${base+m*mul})`); }
function worried(id,a=1){ setT(id+'-bl',`rotate(${-14*a} -38 -32)`); setT(id+'-br',`rotate(${14*a} 38 -32)`); }
function angry(id,a=1){ setT(id+'-bl',`translate(0,${6*a}) rotate(${14*a} -38 -32)`); setT(id+'-br',`translate(0,${6*a}) rotate(${-14*a} 38 -32)`); }
function armRot(id,l,r){ if(l!=null) setT(id+'-al',`rotate(${l} -136 -735)`); if(r!=null) setT(id+'-ar',`rotate(${r} 136 -735)`); }
