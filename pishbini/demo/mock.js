// نسخه‌ی آزمایشی: سرور در خود مرورگر شبیه‌سازی می‌شود (داده فقط در همین مرورگر).
{
  const KEY = 'pishbini-demo-v1';
  const LEAGUE_FA = { 39: 'لیگ برتر انگلیس', 140: 'لالیگا اسپانیا', 135: 'سری آ ایتالیا', 290: 'لیگ برتر ایران' };
  const PAIRS = [[39, 'Arsenal', 'Chelsea'], [39, 'Liverpool', 'Manchester City'], [39, 'Tottenham', 'Newcastle'],
    [140, 'Real Madrid', 'Barcelona'], [140, 'Atletico Madrid', 'Sevilla'], [135, 'Inter', 'AC Milan'],
    [135, 'Juventus', 'Napoli'], [290, 'پرسپولیس', 'استقلال'], [290, 'سپاهان', 'تراکتور']];
  const OFFSETS = [-150, 20, 50, 120, 240, 1500, 1620, 2900, 3000];
  const FINAL = ['FT'];
  let S;
  const load = () => { try { S = JSON.parse(localStorage.getItem(KEY)); } catch { S = null; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const now = () => Date.now() + (S.shift || 0);
  const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tehran' }).format(new Date(now()));
  const odds = () => {
    const ph = 0.25 + Math.random() * 0.4, pd = 0.22 + Math.random() * 0.08, pa = Math.max(0.1, 1 - ph - pd);
    const o = (p) => Math.max(1.05, Math.round(100 / (p * 1.06)) / 100);
    return { home: o(ph), draw: o(pd), away: o(pa) };
  };
  function seed() {
    if (S.fixtures.filter((f) => f.kickoff > now()).length >= 4) return;
    PAIRS.forEach(([lg, home, away], k) => S.fixtures.push({
      id: S.nextId++, leagueId: lg, league: LEAGUE_FA[lg], home, away, status: 'NS', elapsed: null,
      kickoff: Math.round((now() + OFFSETS[k] * 6e4) / 3e5) * 3e5, goalsHome: null, goalsAway: null, odds: odds(),
    }));
  }
  function tick() {
    for (const f of S.fixtures) {
      if (FINAL.includes(f.status)) continue;
      const mins = Math.floor((now() - f.kickoff) / 6e4);
      if (mins < 0) continue;
      const played = Math.min(90, mins < 45 ? mins : mins < 60 ? 45 : mins - 15);
      const done = f.simMins || 0;
      f.goalsHome ??= 0; f.goalsAway ??= 0;
      for (let m = done; m < played; m++) { if (Math.random() < 0.016) f.goalsHome++; if (Math.random() < 0.013) f.goalsAway++; }
      f.simMins = Math.max(done, played);
      if (mins >= 110) { f.status = 'FT'; f.elapsed = 90; }
      else { f.status = mins < 45 ? '1H' : mins < 60 ? 'HT' : '2H'; f.elapsed = played || 1; }
    }
    for (const p of S.preds) {
      const f = S.fixtures.find((x) => x.id === p.fixture_id);
      if (p.status !== 'pending' || f.status !== 'FT') continue;
      const r = f.goalsHome > f.goalsAway ? 'home' : f.goalsHome < f.goalsAway ? 'away' : 'draw';
      p.status = r === p.pick ? 'won' : 'lost';
      p.payout = p.status === 'won' ? Math.floor(p.stake * p.odd) : 0;
      const u = S.users.find((x) => x.id === p.user_id);
      u.coins += p.payout;
    }
    seed();
  }
  load();
  if (!S) {
    S = { users: [], preds: [], fixtures: [], nextId: 1, me: null, shift: 0 };
    seed();
    // چند رقیب نمونه برای جدول برترین‌ها
    [['امیرعلی', 2140], ['سارا_فوتبالی', 1780], ['رضا۱۰', 1320], ['نیما', 960]].forEach(([n, c], i) =>
      S.users.push({ id: 100 + i, username: n, pass: '', coins: c, lastBonus: '', wins: 5 - i, settled: 8 }));
  }
  const me = () => S.users.find((u) => u.id === S.me) || null;
  const pub = (u) => ({ username: u.username, coins: u.coins, bonusAvailable: u.lastBonus !== today() });
  const view = (f) => ({ ...f, open: f.status === 'NS' && f.kickoff > now() + 60e3, live: ['1H', 'HT', '2H'].includes(f.status) });
  class E extends Error { constructor(s, m) { super(m); this.s = s; } }
  const need = () => { const u = me(); if (!u) throw new E(401, 'اول وارد حساب کاربری شو.'); return u; };
  const R = {
    'GET /api/config': () => ({ demo: true, startCoins: 1000, dailyBonus: 100, minStake: 10, maxStake: 500 }),
    'POST /api/register': (b) => {
      const username = String(b.username || '').trim();
      if (!/^[\p{L}\p{N}_]{3,20}$/u.test(username)) throw new E(400, 'نام کاربری باید ۳ تا ۲۰ حرف یا عدد باشد.');
      if (String(b.password || '').length < 6) throw new E(400, 'رمز عبور باید حداقل ۶ کاراکتر باشد.');
      if (S.users.some((u) => u.username === username)) throw new E(409, 'این نام کاربری قبلاً ثبت شده.');
      const u = { id: S.nextId++, username, pass: String(b.password), coins: 1000, lastBonus: today() };
      S.users.push(u); S.me = u.id; return pub(u);
    },
    'POST /api/login': (b) => {
      const u = S.users.find((x) => x.username === String(b.username || '').trim() && x.pass && x.pass === String(b.password));
      if (!u) throw new E(401, 'نام کاربری یا رمز عبور اشتباه است.');
      S.me = u.id; return pub(u);
    },
    'POST /api/logout': () => { S.me = null; return { ok: true }; },
    'GET /api/me': () => (me() ? pub(me()) : null),
    'POST /api/bonus': () => {
      const u = need();
      if (u.lastBonus === today()) throw new E(400, 'جایزه‌ی امروز را گرفته‌ای. فردا دوباره بیا!');
      u.coins += 100; u.lastBonus = today(); return pub(u);
    },
    'GET /api/matches': () => S.fixtures.filter((f) => f.kickoff > now() - 864e5).map(view),
    'POST /api/predict': (b) => {
      const u = need();
      const f = S.fixtures.find((x) => x.id === Number(b.fixtureId));
      const stake = Math.floor(Number(b.stake));
      if (!['home', 'draw', 'away'].includes(b.pick)) throw new E(400, 'انتخاب نامعتبر است.');
      if (!(stake >= 10 && stake <= 500)) throw new E(400, 'مقدار سکه باید بین ۱۰ و ۵۰۰ باشد.');
      if (!f || !view(f).open) throw new E(400, 'پیش‌بینی این بازی بسته است.');
      if (u.coins < stake) throw new E(400, 'سکه‌ی کافی نداری.');
      if (S.preds.some((p) => p.user_id === u.id && p.fixture_id === f.id)) throw new E(409, 'برای این بازی قبلاً پیش‌بینی ثبت کرده‌ای.');
      u.coins -= stake;
      S.preds.push({ id: S.nextId++, user_id: u.id, fixture_id: f.id, pick: b.pick, stake, odd: f.odds[b.pick], status: 'pending', payout: 0, created_at: now() });
      return pub(u);
    },
    'GET /api/my-predictions': () => {
      const u = need();
      return S.preds.filter((p) => p.user_id === u.id).reverse().map((p) => {
        const f = S.fixtures.find((x) => x.id === p.fixture_id);
        return { ...p, home: f.home, away: f.away, kickoff: f.kickoff, fstatus: f.status, goals_home: f.goalsHome, goals_away: f.goalsAway, league_name: f.league };
      });
    },
    'GET /api/leaderboard': () => S.users.map((u) => {
      const mine = S.preds.filter((p) => p.user_id === u.id);
      return { username: u.username, coins: u.coins,
        wins: (u.wins || 0) + mine.filter((p) => p.status === 'won').length,
        settled: (u.settled || 0) + mine.filter((p) => p.status !== 'pending').length };
    }).sort((a, b) => b.coins - a.coins).slice(0, 20),
  };
  window.fetch = async (path, opt = {}) => {
    const key = `${opt.method || 'GET'} ${path}`;
    tick();
    let status = 200, data;
    try { data = R[key](opt.body ? JSON.parse(opt.body) : {}); }
    catch (e) { status = e.s || 500; data = { error: e.message }; }
    save();
    return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
  };
  window.demoSkip = (mins) => { S.shift = (S.shift || 0) + mins * 6e4; save(); };
  window.demoReset = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
}
