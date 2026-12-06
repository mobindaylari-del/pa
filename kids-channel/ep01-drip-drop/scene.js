// Nimbo & Friends, ep01 "Drip, Drop, Count With Me!"
// The whole picture is a pure function of time: seek(t) draws frame t.
// index.html?layout=land (1920x1080, default) or ?layout=vert (1080x1920, Shorts).

const TL = window.TL;
const LAYOUTS = {
  land: { W: 1920, H: 1080,
    nimbo: { x: 760, y: 250, s: 1 }, obj: { x: 760, y: 880, s: 1 },
    slots: { y: 590, xs: [1230, 1360, 1490, 1620, 1750], s: 1.25 },
    big: { x: 1490, y: 290, size: 220 }, lyrics: { y: 1000, size: 60, wrap: false },
    title: { x: 1490, y: 330, size: 120 },
    rainbow: { cx: 960, cy: 1120, r0: 820, step: 44 }, sun: { x: 1660, y: 190, r: 92 },
    clouds: [[200, 120, .9], [1300, 90, .7], [1750, 260, .6], [-200, 300, .5]] },
  vert: { W: 1080, H: 1920,
    nimbo: { x: 540, y: 330, s: 1.1 }, obj: { x: 540, y: 1185, s: 1.3 },
    slots: { y: 1345, xs: [180, 360, 540, 720, 900], s: 1.4 },
    big: { x: 540, y: 605, size: 210 }, lyrics: { y: 1570, size: 58, wrap: true },
    title: { x: 540, y: 660, size: 118 },
    rainbow: { cx: 540, cy: 1250, r0: 560, step: 36 }, sun: { x: 870, y: 170, r: 78 },
    clouds: [[120, 140, .8], [800, 560, .6], [300, 760, .5]] },
};
const L = LAYOUTS[new URLSearchParams(location.search).get('layout') || 'land'];
const NUMC = ['#FF5D5D', '#FF9F1C', '#F6C000', '#2EC4B6', '#8E6CF5'];
const NUMW = ['one', 'two', 'three', 'four', 'five'];
const RAINBOW = ['#FF5D5D', '#FF9F1C', '#FFD23F', '#4CD07D', '#3FA9F5', '#8E6CF5'];
const DROP = 'M0,-30 C10,-13 19,0 19,11 A19,19 0 1,1 -19,11 C-19,0 -10,-13 0,-30 Z';

// ---------- helpers
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const easeOut = k => 1 - Math.pow(1 - clamp(k), 3);
const easeInOut = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const backOut = k => { k = clamp(k); const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const pulse = (dt, len) => (dt < 0 || dt > len) ? 0 : Math.sin(Math.PI * dt / len);
const decay = (dt, tau) => dt < 0 ? 0 : Math.exp(-dt / tau);
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mixHex = (a, b, k) => {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join('');
};
const $ = id => document.getElementById(id);
const tf = (el, s) => el.setAttribute('transform', s);

// ---------- static drawings (origin at the bottom centre for objects)
function cloudShape(fill, line) {
  const C = [[-110, 0, 90], [0, -60, 115], [110, 0, 90], [-55, 55, 80], [55, 55, 80]];
  return `<g fill="${line}">${C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 8}"/>`).join('')}</g>
          <g fill="${fill}">${C.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
}
const face = (eyeY, sc = 1) => `
  <g class="eyes"><ellipse cx="${-35 * sc}" cy="${eyeY}" rx="${17 * sc}" ry="${23 * sc}" fill="#2B2D42"/>
  <ellipse cx="${35 * sc}" cy="${eyeY}" rx="${17 * sc}" ry="${23 * sc}" fill="#2B2D42"/>
  <circle cx="${-29 * sc}" cy="${eyeY - 9 * sc}" r="${6 * sc}" fill="#fff"/><circle cx="${41 * sc}" cy="${eyeY - 9 * sc}" r="${6 * sc}" fill="#fff"/></g>`;

const OBJ = {
  flower: `<ellipse cx="0" cy="4" rx="90" ry="16" fill="#4E9E3A" opacity=".35"/>
    <g class="sway"><path d="M0,0 C-8,-60 8,-120 0,-180" fill="none" stroke="#3FA34D" stroke-width="13" stroke-linecap="round"/>
    <ellipse cx="-34" cy="-70" rx="38" ry="15" transform="rotate(-30 -34 -70)" fill="#62C46A"/>
    <ellipse cx="34" cy="-112" rx="38" ry="15" transform="rotate(30 34 -112)" fill="#62C46A"/>
    <g transform="translate(0,-215)">${[0, 60, 120, 180, 240, 300].map(a =>
      `<circle cx="${40 * Math.cos(a * Math.PI / 180)}" cy="${40 * Math.sin(a * Math.PI / 180)}" r="33" fill="#FF7FA8"/>`).join('')}
    <circle r="32" fill="#FFD93D"/><circle cx="-10" cy="-5" r="4.5" fill="#2B2D42"/><circle cx="10" cy="-5" r="4.5" fill="#2B2D42"/>
    <path d="M-10,8 Q0,17 10,8" fill="none" stroke="#2B2D42" stroke-width="4" stroke-linecap="round"/></g></g>`,
  boot: `<ellipse class="puddle" cx="0" cy="-4" rx="170" ry="30" fill="#6EC6F5"/>
    <ellipse cx="-40" cy="-10" rx="60" ry="8" fill="#BDE8FF" opacity=".8"/>
    <g class="hop"><path d="M-55,-200 H25 V-72 Q25,-56 42,-52 L82,-45 Q108,-40 108,-15 V-6 H-55 Z" fill="#FFC83D" stroke="#E0A400" stroke-width="7" stroke-linejoin="round"/>
    <rect x="-62" y="-14" width="176" height="16" rx="8" fill="#E0A400"/>
    <rect x="-64" y="-214" width="98" height="28" rx="13" fill="#FF8C42"/>
    <circle cx="-15" cy="-120" r="10" fill="#fff" opacity=".6"/></g>`,
  tree: `<ellipse cx="0" cy="4" rx="130" ry="18" fill="#4E9E3A" opacity=".35"/>
    <rect x="-24" y="-170" width="48" height="172" rx="12" fill="#8D5A3B"/>
    <g class="leaves"><circle cx="0" cy="-250" r="100" fill="#4CAF50"/><circle cx="-85" cy="-195" r="74" fill="#4CAF50"/>
    <circle cx="85" cy="-195" r="74" fill="#4CAF50"/><circle cx="0" cy="-165" r="80" fill="#4CAF50"/>
    <circle cx="-20" cy="-275" r="60" fill="#66C46B"/><circle cx="60" cy="-215" r="45" fill="#66C46B"/>
    ${[[-60, -230], [40, -280], [70, -170], [-80, -160], [5, -195]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#FF6B6B"/>`).join('')}</g>`,
  house: `<ellipse cx="0" cy="4" rx="190" ry="18" fill="#4E9E3A" opacity=".35"/>
    <rect x="-150" y="-240" width="300" height="242" rx="14" fill="#FFD6C9"/>
    <path d="M-185,-228 L0,-360 L185,-228 Z" fill="#E85D75" stroke="#E85D75" stroke-width="16" stroke-linejoin="round"/>
    <circle cx="0" cy="-275" r="26" fill="#BDE8FF" stroke="#fff" stroke-width="8"/>
    <rect x="70" y="-190" width="56" height="56" rx="8" fill="#BDE8FF" stroke="#fff" stroke-width="7"/>
    <rect x="-126" y="-190" width="56" height="56" rx="8" fill="#BDE8FF" stroke="#fff" stroke-width="7"/>
    <g class="door"><path d="M-48,0 V-120 A48,48 0 0,1 48,-120 V0 Z" fill="#7C4DFF"/>
    <circle cx="28" cy="-70" r="8" fill="#FFD93D"/></g>`,
  duck: `<ellipse class="puddle" cx="0" cy="-4" rx="180" ry="30" fill="#6EC6F5"/>
    <g class="hop"><ellipse cx="-5" cy="-62" rx="92" ry="56" fill="#FFD93D"/>
    <path d="M-95,-75 Q-125,-105 -105,-120 Q-90,-95 -80,-90 Z" fill="#FFD93D"/>
    <ellipse cx="-20" cy="-70" rx="46" ry="26" transform="rotate(-12 -20 -70)" fill="#FFC21F"/>
    <circle cx="58" cy="-138" r="50" fill="#FFD93D"/>
    <g class="beak" transform="translate(100,-130)"><ellipse class="b1" cx="12" cy="-4" rx="30" ry="12" fill="#FF8C42"/>
    <ellipse class="b2" cx="10" cy="7" rx="26" ry="9" fill="#F57A2E"/></g>
    <ellipse cx="72" cy="-150" rx="9" ry="12" fill="#2B2D42"/><circle cx="75" cy="-154" r="3.5" fill="#fff"/>
    <ellipse cx="45" cy="-118" rx="13" ry="8" fill="#FF9EB5" opacity=".8"/></g>`,
};

const star = (r = 22) => {
  let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r;
    d += (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(1) + ',' + (rr * Math.sin(a)).toFixed(1); }
  return d + 'Z';
};

// ---------- build the stage
function build() {
  const { W, H } = L, g = L.obj.y;
  const stage = $('stage'); stage.style.width = W + 'px'; stage.style.height = H + 'px';
  const svg = $('svg'); svg.setAttribute('width', W); svg.setAttribute('height', H);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const smallCloud = `<g fill="#fff" opacity=".85"><circle cx="-60" cy="0" r="45"/><circle cx="0" cy="-25" r="60"/><circle cx="60" cy="0" r="45"/><rect x="-105" y="0" width="210" height="45" rx="22"/></g>`;
  const deco = [];
  for (let i = 0; i < (W > H ? 26 : 22); i++) {
    const x = rnd(i + 3) * W, y = g + 40 + rnd(i + 9) * (H - g - 60);
    if (Math.abs(x - L.obj.x) < 230 && y < g + 90) continue;
    deco.push(`<g transform="translate(${x.toFixed(0)},${y.toFixed(0)})"><circle r="9" fill="${['#fff', '#FFD93D', '#FF9EB5'][i % 3]}"/><circle r="4" fill="#FFB020"/></g>`);
  }
  const rb = RAINBOW.map((c, i) => `<path class="rbArc" d="M${L.rainbow.cx - (L.rainbow.r0 - i * L.rainbow.step)},${L.rainbow.cy} A${L.rainbow.r0 - i * L.rainbow.step},${L.rainbow.r0 - i * L.rainbow.step} 0 0,1 ${L.rainbow.cx + (L.rainbow.r0 - i * L.rainbow.step)},${L.rainbow.cy}" fill="none" stroke="${c}" stroke-width="${L.rainbow.step + 1}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>`).join('');
  svg.innerHTML = `
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop id="sky0" offset="0"/><stop id="sky1" offset="1"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <g id="sun"><g id="rays">${Array.from({ length: 12 }, (_, i) => `<rect x="-9" y="${-L.sun.r - 48}" width="18" height="34" rx="9" fill="#FFC83D" transform="rotate(${i * 30})"/>`).join('')}</g>
    <circle r="${L.sun.r}" fill="#FFD93D" stroke="#FFC21F" stroke-width="8"/>
    <circle cx="${-L.sun.r * .3}" cy="${-L.sun.r * .12}" r="${L.sun.r * .09}" fill="#2B2D42"/><circle cx="${L.sun.r * .3}" cy="${-L.sun.r * .12}" r="${L.sun.r * .09}" fill="#2B2D42"/>
    <path d="M${-L.sun.r * .3},${L.sun.r * .2} Q0,${L.sun.r * .48} ${L.sun.r * .3},${L.sun.r * .2}" fill="none" stroke="#2B2D42" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="${-L.sun.r * .55}" cy="${L.sun.r * .18}" rx="${L.sun.r * .16}" ry="${L.sun.r * .1}" fill="#FF9EB5"/><ellipse cx="${L.sun.r * .55}" cy="${L.sun.r * .18}" rx="${L.sun.r * .16}" ry="${L.sun.r * .1}" fill="#FF9EB5"/></g>
  <g id="bgclouds">${L.clouds.map((_, i) => `<g class="bgc">${smallCloud}</g>`).join('')}</g>
  <g id="rainbow">${rb}</g>
  <path d="M0,${g - 70} Q${W * .25},${g - 170} ${W * .5},${g - 80} T${W},${g - 110} V${H} H0 Z" fill="#9BDB73"/>
  <path d="M0,${g + 30} Q${W * .3},${g - 50} ${W * .6},${g + 20} T${W},${g} V${H} H0 Z" fill="#7BCB55"/>
  <g>${deco.join('')}</g>
  <g id="tray" opacity="0">
    <rect x="${L.slots.xs[0] - 75 * L.slots.s}" y="${L.slots.y - 70 * L.slots.s}" width="${L.slots.xs[4] - L.slots.xs[0] + 150 * L.slots.s}" height="${170 * L.slots.s}" rx="${50 * L.slots.s}" fill="#fff" opacity=".55"/>
    ${L.slots.xs.map((x, k) => `<g transform="translate(${x},${L.slots.y})">
      <circle r="${38 * L.slots.s}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 9"/>
      <text class="slotN" id="slotN${k}" y="${78 * L.slots.s}" text-anchor="middle" font-size="${44 * L.slots.s}" fill="#fff" stroke="#2B2D42" stroke-width="0">${k + 1}</text></g>`).join('')}
  </g>
  <g id="objects">${Object.keys(OBJ).map(k => `<g id="o_${k}" opacity="0"><g class="inner">${OBJ[k]}</g></g>`).join('')}</g>
  <g id="shower"></g>
  <g id="slotDrops">${[0, 1, 2, 3, 4].map(k => `<g id="sd${k}" opacity="0"><g class="sdi"><path d="${DROP}" fill="#4DB7F7" stroke="#2F95DB" stroke-width="3"/>
     <circle cx="-6" cy="6" r="3.2" fill="#2B2D42"/><circle cx="6" cy="6" r="3.2" fill="#2B2D42"/>
     <path d="M-5,13 Q0,17 5,13" fill="none" stroke="#2B2D42" stroke-width="2.4" stroke-linecap="round"/>
     <ellipse cx="-8" cy="-4" rx="3.5" ry="6" fill="#fff" opacity=".7"/></g></g>`).join('')}</g>
  <g id="nimbo"><g id="nimboIn">${cloudShape('#F6F8FF', '#A9BCF5')}
    <ellipse cx="-72" cy="33" rx="21" ry="12" fill="#FFA6C1" id="ck1"/><ellipse cx="72" cy="33" rx="21" ry="12" fill="#FFA6C1" id="ck2"/>
    <g id="eyes">${face(-10)}</g>
    <g transform="translate(0,30)"><path id="smile" d="M-20,-2 Q0,22 20,-2" fill="none" stroke="#2B2D42" stroke-width="6" stroke-linecap="round"/>
      <ellipse id="mouth" cx="0" cy="6" rx="17" ry="14" fill="#E85D75" stroke="#2B2D42" stroke-width="5"/></g></g></g>
  <g id="pops"></g>
  <g id="big"></g>
  <g id="title" opacity="0"><g id="titleIn">
    <text x="0" y="${-L.title.size * .55}" text-anchor="middle" font-size="${L.title.size}" fill="#3FA9F5" stroke="#fff" stroke-width="${L.title.size * .16}">Drip, Drop,</text>
    <text x="0" y="${L.title.size * .5}" text-anchor="middle" font-size="${L.title.size * .82}" fill="#FF5D8F" stroke="#fff" stroke-width="${L.title.size * .14}">Count With Me!</text>
    <g transform="translate(0,${L.title.size * 1.15})"><rect x="-170" y="-34" width="340" height="62" rx="31" fill="#6C8EF5"/>
    <text y="10" text-anchor="middle" font-size="34" fill="#fff">Nimbo &amp; Friends</text></g></g></g>`;
  const ly = $('lyrics'); ly.style.top = L.lyrics.y + 'px'; ly.style.fontSize = L.lyrics.size + 'px';
  if (L.lyrics.wrap) { ly.classList.add('wrap'); ly.style.width = '860px'; }
}

// ---------- timeline lookups
const V = TL.verses, O = TL.outro;
const singLines = TL.lines.filter(l => l.kind !== 'kids');
const singWords = singLines.flatMap(l => l.words.map(w => w.t)).sort((a, b) => a - b);
const inChorus = t => TL.choruses.some(([a, b]) => t >= a - .2 && t <= b + .3);
function beatPhase(t) {
  const B = TL.beats; let i = 0;
  while (i + 1 < B.length && B[i + 1] <= t) i++;
  if (t < B[0]) return ((t - B[0]) / .7 % 1 + 1) % 1;
  const len = i + 1 < B.length ? B[i + 1] - B[i] : .7;
  return clamp((t - B[i]) / len, 0, .999);
}
const nimboPos = t => {
  const k = easeOut(t / 2.2);
  return { x: lerp(-320, L.nimbo.x, k), y: L.nimbo.y };
};

// ---------- per-frame drawing
function drawSky(t) {
  const k = easeInOut((t - O.start) / 2.5);
  $('sky0').setAttribute('stop-color', mixHex('#7CC4F2', '#56BDFB', k));
  $('sky1').setAttribute('stop-color', mixHex('#DDF1FF', '#FFF1C4', k));
  L.clouds.forEach(([x0, y, v], i) => {
    const span = L.W + 500, x = ((x0 + t * 14 * v) % span + span) % span - 250;
    tf(document.querySelectorAll('.bgc')[i], `translate(${x.toFixed(1)},${y}) scale(${(.6 + v * .5).toFixed(2)})`);
  });
  const sk = easeOut((t - (O.sun - 2.2)) / 2.4);
  tf($('sun'), `translate(${L.sun.x},${lerp(L.obj.y + 200, L.sun.y, sk).toFixed(1)})`);
  tf($('rays'), `rotate(${(t * 20) % 360})`);
  document.querySelectorAll('.rbArc').forEach((p, i) => {
    p.setAttribute('stroke-dashoffset', (1 - easeInOut((t - (O.rainbow - .6) - i * .12) / 1.6)).toFixed(4));
  });
}

function drawNimbo(t) {
  const p = nimboPos(t), ph = beatPhase(t);
  const amp = inChorus(t) ? 22 : 10;
  let bob = -amp * Math.sin(Math.PI * ph);
  let sx = 1, sy = 1, rot = 0;
  const sq = 1 - ph; sy -= .035 * sq * sq * sq; sx += .03 * sq * sq * sq;
  V.forEach(v => { const q = pulse(t - (v.comes - .75), .5); sy -= .1 * q; sx += .08 * q; }); // squeeze out a drop
  if (t > O.bye) rot = 9 * Math.sin(2 * Math.PI * (t - O.bye) / 1.1) * easeOut((t - O.bye) / .4);
  if (t < 2.2) rot = -8 * (1 - easeOut(t / 2.2)) * Math.sin(t * 6);
  const s = L.nimbo.s;
  tf($('nimbo'), `translate(${p.x.toFixed(1)},${(p.y + bob).toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${(s * sx).toFixed(4)},${(s * sy).toFixed(4)})`);
  // blink
  const bp = (t + .9) % 3.8, blink = bp < .14 ? 1 - Math.sin(Math.PI * bp / .14) * .92 : 1;
  tf($('eyes'), `translate(0,-10) scale(1,${blink.toFixed(3)}) translate(0,10)`);
  // singing mouth: opens on each word onset
  let last = -9; for (const w of singWords) { if (w <= t) last = w; else break; }
  const line = singLines.find(l => t >= l.start - .05 && t <= l.end + .1);
  const open = line ? clamp(1 - (t - last) / .45) * .85 + .15 : 0;
  $('mouth').setAttribute('ry', (4 + 16 * open).toFixed(2));
  $('mouth').setAttribute('opacity', open > .02 ? 1 : 0);
  $('smile').setAttribute('opacity', open > .02 ? 0 : 1);
  const glow = easeOut((t - O.start) / 2);
  ['ck1', 'ck2'].forEach(id => $(id).setAttribute('fill', mixHex('#FFA6C1', '#FF7FA8', glow)));
}

function objWindow(i) {
  const v = V[i];
  const a = v.drip - .5;
  const b = i < 4 ? V[i + 1].drip - .7 : O.start + .6;
  return [a, b];
}

function drawObjects(t) {
  V.forEach((v, i) => {
    const el = $('o_' + v.obj), [a, b] = objWindow(i);
    const kin = backOut((t - a) / .55), kout = 1 - easeInOut((t - b) / .45);
    const k = Math.min(kin, kout);
    const vis = t >= a && t <= b + .45;
    el.setAttribute('opacity', vis ? 1 : 0);
    if (!vis) return;
    const s = L.obj.s * Math.max(0, k);
    tf(el, `translate(${L.obj.x},${L.obj.y}) scale(${s.toFixed(4)})`);
    // reactions to the shower and the sound words
    let hit = 0; v.pops.forEach(p => hit += decay(t - p.t, .22));
    const rain = clamp((t - v.splish) / .4) * (1 - clamp((t - v.splish - 2.8) / .5));
    const wig = Math.sin(t * 18) * (hit * .9 + rain * .25);
    const inner = el.querySelector('.inner');
    if (v.obj === 'flower') tf(el.querySelector('.sway'), `rotate(${(wig * 9 + Math.sin(t * 2.2) * 2).toFixed(2)})`);
    if (v.obj === 'tree') tf(el.querySelector('.leaves'), `translate(${(wig * 10).toFixed(2)},0)`);
    if (v.obj === 'house') tf(el.querySelector('.door'), `translate(${(Math.sin(t * 60) * hit * 7).toFixed(2)},0)`);
    if (v.obj === 'boot' || v.obj === 'duck') {
      tf(el.querySelector('.hop'), `translate(0,${(-Math.min(1, hit) * 26).toFixed(1)})`);
      const pd = el.querySelector('.puddle'); pd.setAttribute('rx', (v.obj === 'boot' ? 170 : 180) * (1 + .06 * Math.sin(t * 7) * rain));
    }
    if (v.obj === 'duck') tf(el.querySelector('.b2'), `translate(0,${(Math.min(1, hit) * 12).toFixed(1)})`);
    tf(inner, `scale(${(1 + .03 * Math.sin(Math.PI * beatPhase(t)) * (inChorus(t) ? 1 : 0)).toFixed(4)})`);
  });
}

function drawShower(t) {
  let html = '';
  const np = nimboPos(t), ns = L.nimbo.s, os = L.obj.s;
  V.forEach((v, vi) => {
    if (t < v.splish - .1 || t > v.splish + 3.6) return;
    for (let i = 0; i < 30; i++) {
      const t0 = v.splish + i * .09, dt = t - t0, dur = .6;
      const seed = vi * 100 + i;
      const x0 = np.x + (rnd(seed) - .5) * 230 * ns, y0 = np.y + 105 * ns;
      const x1 = L.obj.x + (rnd(seed + .5) - .5) * 240 * os, y1 = L.obj.y - (40 + rnd(seed + .7) * 170) * os;
      if (dt >= 0 && dt < dur) {
        const k = dt / dur, x = lerp(x0, x1, k), y = lerp(y0, y1, k * k);
        html += `<path d="${DROP}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(.7 * ns).toFixed(2)})" fill="#5BC0F8"/>`;
      } else if (dt >= dur && dt < dur + .4) {
        const k = (dt - dur) / .4;
        html += `<ellipse cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" rx="${(8 + 34 * k).toFixed(1)}" ry="${(3 + 10 * k).toFixed(1)}" fill="none" stroke="#9ADBFF" stroke-width="5" opacity="${(1 - k).toFixed(2)}"/>`;
        for (let j = 0; j < 3; j++) {
          const ang = -Math.PI / 2 + (j - 1) * .7, d = 30 * k;
          html += `<circle cx="${(x1 + Math.cos(ang) * d).toFixed(1)}" cy="${(y1 + Math.sin(ang) * d + 40 * k * k).toFixed(1)}" r="${(5 * (1 - k)).toFixed(1)}" fill="#5BC0F8"/>`;
        }
      }
    }
  });
  // the counted raindrop: drips from Nimbo into its slot, landing on "here comes N"
  V.forEach((v, k) => {
    const t0 = v.comes - .75, dt = t - t0, dur = .75;
    if (dt < 0 || dt > dur) return;
    const e = easeInOut(dt / dur);
    const x0 = np.x, y0 = np.y + 120 * ns, x1 = L.slots.xs[k], y1 = L.slots.y;
    const cx = lerp(x0, x1, .5), cy = Math.min(y0, y1) - (L.W > L.H ? 260 : 120);
    const x = (1 - e) * (1 - e) * x0 + 2 * (1 - e) * e * cx + e * e * x1;
    const y = (1 - e) * (1 - e) * y0 + 2 * (1 - e) * e * cy + e * e * y1;
    html += `<path d="${DROP}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${lerp(.7, L.slots.s, e).toFixed(2)})" fill="#4DB7F7" stroke="#2F95DB" stroke-width="3"/>`;
  });
  $('shower').innerHTML = html;
}

function drawSlots(t) {
  const trayK = easeOut((t - (V[0].drip - .6)) / .6);
  $('tray').setAttribute('opacity', trayK.toFixed(3));
  tf($('tray'), `translate(0,${((1 - trayK) * 40).toFixed(1)})`);
  for (let k = 0; k < 5; k++) {
    const v = V[k], el = $('sd' + k), lab = $('slotN' + k);
    const landT = v.comes;
    const got = t >= landT;
    el.setAttribute('opacity', got ? 1 : 0);
    lab.setAttribute('fill', got ? NUMC[k] : '#fff');
    lab.setAttribute('stroke-width', got ? 9 : 0);
    lab.setAttribute('stroke', '#fff');
    if (!got) { tf(lab, ''); continue; }
    let jump = 0, grow = 0;
    const land = decay(t - landT, .12) * (t - landT < .5 ? 1 : 0);
    V.forEach(w => {
      if (w.n > k) {
        const q = pulse(t - w.counts[k], .5); jump += q; grow += q;
        const kq = pulse(t - w.kids - k * .06, .55); jump += kq * .8;
      }
    });
    let dance = 0;
    if (inChorus(t)) dance = Math.abs(Math.sin(Math.PI * (beatPhase(t) + k * .2))) * 16;
    if (t > O.bye) dance = Math.abs(Math.sin(Math.PI * (beatPhase(t) + k * .2))) * 12;
    const sx = L.slots.s * (1 + .4 * grow + .25 * land), sy = L.slots.s * (1 + .4 * grow - .2 * land);
    tf(el, `translate(${L.slots.xs[k]},${(L.slots.y - 46 * jump - dance).toFixed(1)}) scale(${sx.toFixed(3)},${sy.toFixed(3)})`);
    const rk = easeOut((t - (O.rainbow - .2) - k * .15) / .5);
    const path = el.querySelector('path');
    path.setAttribute('fill', mixHex('#4DB7F7', NUMC[k], rk));
    path.setAttribute('stroke', mixHex('#2F95DB', '#ffffff', rk));
    lab.setAttribute('transform', `translate(0,${78 * L.slots.s}) scale(${(1 + .5 * grow).toFixed(3)}) translate(0,${-78 * L.slots.s})`);
  }
}

function bigEvents() {
  const ev = [];
  V.forEach(v => {
    ev.push({ t: v.comes, n: v.n, dur: 1.7, kind: 'comes' });
    v.counts.forEach((c, i) => ev.push({ t: c, n: i + 1, dur: .9, kind: 'count' }));
    if (v.kids > v.counts[v.counts.length - 1] + .05) ev.push({ t: v.kids, n: v.n, dur: 1.5, kind: 'kids' });
    else ev[ev.length - 1].kind = 'kids', ev[ev.length - 1].dur = 1.5;
  });
  return ev.sort((a, b) => a.t - b.t);
}
const BIG = bigEvents();

function drawBig(t) {
  let html = '';
  const S = L.big.size;
  let cur = null;
  for (let i = 0; i < BIG.length; i++) {
    const e = BIG[i], nx = BIG[i + 1];
    if (t >= e.t && t < e.t + e.dur && !(nx && t >= nx.t)) cur = e;
  }
  if (cur) {
    const dt = t - cur.t, k = backOut(dt / .35), out = 1 - easeInOut((dt - (cur.dur - .25)) / .25);
    const s = Math.max(0, k * out) * (cur.kind === 'kids' ? 1.15 : 1);
    const wob = cur.kind === 'kids' ? Math.sin(dt * 14) * 6 * decay(dt, .5) : 0;
    const c = NUMC[cur.n - 1];
    html += `<g transform="translate(${L.big.x},${L.big.y}) rotate(${wob.toFixed(2)}) scale(${s.toFixed(3)})">
      <text y="${S * .32}" text-anchor="middle" font-size="${S}" fill="${c}" stroke="#fff" stroke-width="${S * .09}">${cur.n}</text>
      <text y="${S * .72}" text-anchor="middle" font-size="${S * .3}" fill="#2B2D42" stroke="#fff" stroke-width="${S * .05}">${NUMW[cur.n - 1]}</text></g>`;
    if (cur.kind === 'kids') {
      for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2 + .3, d = easeOut(dt / .8) * S * 1.05, op = 1 - clamp((dt - .5) / .6);
        html += `<path d="${star(S * .1)}" transform="translate(${(L.big.x + Math.cos(a) * d).toFixed(1)},${(L.big.y + Math.sin(a) * d * .8).toFixed(1)}) rotate(${(dt * 200 + i * 30).toFixed(0)})" fill="${RAINBOW[i % 6]}" opacity="${op.toFixed(2)}"/>`;
      }
    }
  }
  // "Bye-bye!" at the end
  if (t > O.bye - .1) {
    const dt = t - O.bye + .1, s = backOut(dt / .5);
    html += `<g transform="translate(${L.big.x},${L.big.y}) rotate(${(Math.sin(dt * 5) * 4).toFixed(2)}) scale(${s.toFixed(3)})">
      <text y="${S * .1}" text-anchor="middle" font-size="${S * .56}" fill="#FF5D8F" stroke="#fff" stroke-width="${S * .07}">Bye-bye!</text></g>`;
  }
  $('big').innerHTML = html;

  // sound-word pops by the object
  let ph = '';
  V.forEach(v => v.pops.forEach((p, i) => {
    const dt = t - p.t; if (dt < 0 || dt > 1.0) return;
    const s = backOut(dt / .25) * (1 - easeInOut((dt - .75) / .25));
    const side = [-1, 1, 0][i % 3], x = L.obj.x + side * 190 * L.obj.s, y = L.obj.y - (330 + (i % 3) * 40) * L.obj.s;
    const col = p.text.startsWith('Quack') ? '#FF8C42' : p.text.startsWith('Knock') ? '#7C4DFF' : '#2F95DB';
    ph += `<text transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${side * 8}) scale(${s.toFixed(3)})" text-anchor="middle" font-size="${62 * L.obj.s}" fill="${col}" stroke="#fff" stroke-width="12">${p.text}</text>`;
  }));
  $('pops').innerHTML = ph;

  // title card
  const tin = backOut((t - .5) / .6), tout = 1 - easeInOut((t - 9.0) / .6);
  const ts = Math.max(0, Math.min(tin, tout));
  $('title').setAttribute('opacity', t < 10 ? 1 : 0);
  tf($('title'), `translate(${L.title.x},${L.title.y})`);
  tf($('titleIn'), `rotate(${(Math.sin(Math.PI * 2 * beatPhase(t) / 2) * 2).toFixed(2)}) scale(${ts.toFixed(3)})`);
}

let curLine = -1;
function drawLyrics(t) {
  const ly = $('lyrics');
  let idx = -1;
  for (let i = 0; i < singLines.length; i++) if (t >= singLines[i].start - .35) idx = i;
  const ln = singLines[idx];
  const nxt = singLines[idx + 1];
  const show = ln && (t <= ln.end + 1.4 || (nxt && t >= nxt.start - .35));
  ly.style.opacity = show ? 1 : 0;
  if (!show) return;
  if (idx !== curLine) {
    curLine = idx;
    ly.innerHTML = ln.words.map(w => `<span>${w.w}</span>`).join(' ');
  }
  const spans = ly.querySelectorAll('span');
  ln.words.forEach((w, i) => {
    const on = t >= w.t;
    spans[i].classList.toggle('on', on);
    const num = ['one', 'two', 'three', 'four', 'five'].indexOf(w.w.toLowerCase().replace(/[^a-z]/g, ''));
    spans[i].style.setProperty('--c', ln.kind === 'count' && num >= 0 ? NUMC[num] : '#2F7BEF');
    const pop = pulse(t - w.t, .35);
    spans[i].style.transform = `translateY(${(-pop * 8).toFixed(1)}px) scale(${(1 + .12 * pop).toFixed(3)})`;
  });
  const k = easeOut((t - (ln.start - .35)) / .25);
  ly.style.transform = `translate(-50%,-50%) scale(${(.92 + .08 * k).toFixed(3)})`;
}

window.seek = function (t) {
  drawSky(t); drawObjects(t); drawShower(t); drawSlots(t); drawNimbo(t); drawBig(t); drawLyrics(t);
};

build();
window.READY = document.fonts.ready.then(() => { seek(0); return true; });
