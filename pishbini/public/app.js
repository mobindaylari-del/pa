'use strict';

const $ = (s) => document.querySelector(s);
const state = { me: null, config: null, matches: [], mine: [], tab: 'matches', authMode: 'login', slip: null };

const fa = (n) => Number(n).toLocaleString('fa-IR');
const faOdd = (n) => Number(n).toLocaleString('fa-IR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const timeFmt = new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' });
const dayFmt = new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', weekday: 'long', day: 'numeric', month: 'long' });
const PICK_FA = { home: 'برد میزبان', draw: 'مساوی', away: 'برد میهمان' };
const STATUS_FA = { pending: 'در انتظار', won: 'برد', lost: 'باخت', void: 'لغو (بازگشت سکه)' };

async function api(path, body) {
  const res = await fetch(path, body === undefined ? {} : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'خطا');
  return data;
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { t.hidden = true; }, 2600);
}

// ---------- حساب ----------
function renderAccount() {
  const el = $('#account');
  if (!state.me) {
    el.innerHTML = '<button class="primary" id="btn-login">ورود / ثبت‌نام</button>';
    $('#btn-login').onclick = () => openAuth('login');
    return;
  }
  el.innerHTML = `
    <span class="coins">🪙 ${fa(state.me.coins)}</span>
    <span class="user">${esc(state.me.username)}</span>
    ${state.me.bonusAvailable ? `<button class="ghost" id="btn-bonus">🎁 جایزه‌ی روزانه</button>` : ''}
    <button class="link" id="btn-logout">خروج</button>`;
  $('#btn-logout').onclick = async () => { await api('/api/logout', {}); state.me = null; state.mine = []; render(); };
  const b = $('#btn-bonus');
  if (b) b.onclick = async () => {
    try { state.me = await api('/api/bonus', {}); toast(`${fa(state.config.dailyBonus)} سکه گرفتی!`); renderAccount(); }
    catch (e) { toast(e.message); }
  };
}

function openAuth(mode) {
  state.authMode = mode;
  const login = mode === 'login';
  $('#auth-title').textContent = login ? 'ورود' : 'ثبت‌نام';
  $('#auth-submit').textContent = login ? 'ورود' : `ثبت‌نام و دریافت ${fa(state.config.startCoins)} سکه`;
  $('#auth-switch').textContent = login ? 'حساب نداری؟ ثبت‌نام کن' : 'حساب داری؟ وارد شو';
  $('#auth-error').textContent = '';
  $('#auth').showModal();
}
$('#auth-switch').onclick = () => openAuth(state.authMode === 'login' ? 'register' : 'login');
$('#auth-close').onclick = () => $('#auth').close();
$('#auth-form').onsubmit = async (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  try {
    state.me = await api(state.authMode === 'login' ? '/api/login' : '/api/register',
      { username: f.get('username'), password: f.get('password') });
    $('#auth').close();
    e.target.reset();
    toast(`خوش آمدی ${state.me.username}!`);
    await loadMine();
    render();
  } catch (err) {
    $('#auth-error').textContent = err.message;
  }
};

// ---------- بازی‌ها ----------
function scoreText(m) {
  if (m.goalsHome == null) return timeFmt.format(m.kickoff);
  return `${fa(m.goalsHome)} - ${fa(m.goalsAway)}`;
}
function statusText(m) {
  if (m.live) return `<span class="live-badge">● زنده ${m.elapsed ? fa(m.elapsed) + "'" : ''}</span>`;
  if (['FT', 'AET', 'PEN'].includes(m.status)) return 'پایان بازی';
  if (['PST', 'CANC', 'ABD'].includes(m.status)) return 'لغو یا تعویق';
  if (!m.odds) return 'ضریب هنوز اعلام نشده';
  if (!m.open) return 'پیش‌بینی بسته شد';
  return 'باز برای پیش‌بینی';
}
function team(name, logo, cls) {
  return `<div class="team ${cls}">${logo ? `<img src="${esc(logo)}" alt="" loading="lazy">` : ''}<span>${esc(name)}</span></div>`;
}

function renderMatches() {
  const el = $('#tab-matches');
  if (!state.matches.length) { el.innerHTML = '<p class="empty">فعلاً بازی‌ای در این بازه نیست.</p>'; return; }
  const myPicks = Object.fromEntries(state.mine.map((p) => [`${p.home}|${p.away}|${p.kickoff}`, p.pick]));
  // ترتیب: زنده، آینده، تمام‌شده
  const rank = (m) => (m.live ? 0 : m.goalsHome == null || m.status === 'NS' ? 1 : 2);
  const list = [...state.matches].sort((a, b) => rank(a) - rank(b) || (rank(a) === 2 ? b.kickoff - a.kickoff : a.kickoff - b.kickoff));
  let html = '';
  let lastDay = '';
  let lastLeague = '';
  for (const m of list) {
    const day = m.live ? 'در حال برگزاری' : dayFmt.format(m.kickoff);
    if (day !== lastDay) { html += `<div class="day">${day}</div>`; lastDay = day; lastLeague = ''; }
    if (m.league !== lastLeague) { html += `<div class="league">${esc(m.league)}</div>`; lastLeague = m.league; }
    const mine = myPicks[`${m.home}|${m.away}|${m.kickoff}`];
    const odd = (key, label) => `
      <button class="odd ${mine === key ? 'mine' : ''}" data-id="${m.id}" data-pick="${key}" ${m.open && !mine ? '' : 'disabled'}>
        <small>${label}</small><b>${m.odds ? faOdd(m.odds[key]) : '—'}</b>
      </button>`;
    html += `
      <div class="match">
        <div class="match-head"><span>${statusText(m)}</span><span>${mine ? '✓ ' + PICK_FA[mine] : ''}</span></div>
        <div class="teams">${team(m.home, m.homeLogo, 'home')}<div class="score">${scoreText(m)}</div>${team(m.away, m.awayLogo, 'away')}</div>
        ${m.odds ? `<div class="odds">${odd('home', '۱ · میزبان')}${odd('draw', 'X · مساوی')}${odd('away', '۲ · میهمان')}</div>` : ''}
      </div>`;
  }
  el.innerHTML = html;
  el.querySelectorAll('.odd:not(:disabled)').forEach((b) => { b.onclick = () => openSlip(Number(b.dataset.id), b.dataset.pick); });
}

function openSlip(id, pick) {
  if (!state.me) { openAuth('register'); return; }
  const m = state.matches.find((x) => x.id === id);
  state.slip = { m, pick };
  const c = state.config;
  $('#slip-title').textContent = `${m.home} — ${m.away}`;
  $('#slip-pick').textContent = `${PICK_FA[pick]} · ضریب ${faOdd(m.odds[pick])}`;
  const input = $('#slip-form').stake;
  input.min = c.minStake;
  input.max = Math.min(c.maxStake, state.me.coins);
  input.value = Math.min(100, input.max);
  $('#slip-quick').innerHTML = [50, 100, 250, c.maxStake].filter((v) => v <= state.me.coins)
    .map((v) => `<button type="button" class="ghost" data-v="${v}">${fa(v)}</button>`).join('');
  $('#slip-quick').querySelectorAll('button').forEach((b) => { b.onclick = () => { input.value = b.dataset.v; updateWin(); }; });
  $('#slip-error').textContent = '';
  updateWin();
  $('#slip').showModal();
}
function updateWin() {
  const { m, pick } = state.slip;
  const stake = Number($('#slip-form').stake.value) || 0;
  $('#slip-win').textContent = `برد احتمالی: ${fa(Math.floor(stake * m.odds[pick]))} سکه`;
}
$('#slip-form').stake.oninput = updateWin;
$('#slip-close').onclick = () => $('#slip').close();
$('#slip-form').onsubmit = async (e) => {
  e.preventDefault();
  const { m, pick } = state.slip;
  try {
    state.me = await api('/api/predict', { fixtureId: m.id, pick, stake: Number(e.target.stake.value) });
    $('#slip').close();
    toast('پیش‌بینی ثبت شد ✓');
    await loadMine();
    render();
  } catch (err) {
    $('#slip-error').textContent = err.message;
  }
};

// ---------- پیش‌بینی‌های من ----------
function renderMine() {
  const el = $('#tab-mine');
  if (!state.me) { el.innerHTML = '<p class="empty">برای دیدن پیش‌بینی‌هایت وارد شو.</p>'; return; }
  if (!state.mine.length) { el.innerHTML = '<p class="empty">هنوز پیش‌بینی‌ای ثبت نکرده‌ای.</p>'; return; }
  el.innerHTML = `<table>
    <tr><th>بازی</th><th>انتخاب</th><th>سکه</th><th>نتیجه</th></tr>
    ${state.mine.map((p) => `
      <tr>
        <td>${esc(p.home)} — ${esc(p.away)}<br><small class="user">${p.goals_home != null ? fa(p.goals_home) + ' - ' + fa(p.goals_away) : dayFmt.format(p.kickoff) + ' ' + timeFmt.format(p.kickoff)}</small></td>
        <td>${PICK_FA[p.pick]}<br><small class="user">×${faOdd(p.odd)}</small></td>
        <td>${fa(p.stake)}</td>
        <td class="${p.status}">${STATUS_FA[p.status]}${p.status === 'won' ? `<br>+${fa(p.payout)}` : ''}</td>
      </tr>`).join('')}
  </table>`;
}

// ---------- برترین‌ها ----------
async function renderLeaders() {
  const el = $('#tab-leaders');
  const rows = await api('/api/leaderboard');
  if (!rows.length) { el.innerHTML = '<p class="empty">هنوز کسی ثبت‌نام نکرده. اولین نفر باش!</p>'; return; }
  const medal = ['🥇', '🥈', '🥉'];
  el.innerHTML = `<table>
    <tr><th>#</th><th>کاربر</th><th>سکه</th><th>درصد برد</th></tr>
    ${rows.map((r, i) => `
      <tr>
        <td>${medal[i] || fa(i + 1)}</td>
        <td>${esc(r.username)}</td>
        <td class="coins">${fa(r.coins)}</td>
        <td>${r.settled ? fa(Math.round((r.wins / r.settled) * 100)) + '٪' : '—'}</td>
      </tr>`).join('')}
  </table>`;
}

// ---------- کلی ----------
function render() {
  renderAccount();
  for (const t of ['matches', 'mine', 'leaders']) $(`#tab-${t}`).hidden = t !== state.tab;
  document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.tab));
  if (state.tab === 'matches') renderMatches();
  if (state.tab === 'mine') renderMine();
  if (state.tab === 'leaders') renderLeaders().catch((e) => toast(e.message));
}
document.querySelectorAll('.tabs button').forEach((b) => { b.onclick = () => { state.tab = b.dataset.tab; render(); }; });

async function loadMine() {
  state.mine = state.me ? await api('/api/my-predictions') : [];
}
async function refresh() {
  try {
    const [me, matches] = await Promise.all([api('/api/me'), api('/api/matches')]);
    state.me = me;
    state.matches = matches;
    await loadMine();
    if (!document.querySelector('dialog[open]')) render();
  } catch (e) {
    console.error(e);
  }
}

(async () => {
  state.config = await api('/api/config');
  $('#demo-notice').hidden = !state.config.demo;
  await refresh();
  setInterval(refresh, 60e3);
})();
