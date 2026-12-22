'use strict';
// سایت پیش‌بینی فوتبال — سرگرمی رایگان با سکه‌ی مجازی (بدون پول واقعی)
// بدون وابستگی: فقط Node.js نسخه‌ی 22.13 یا بالاتر.

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

// ---------- تنظیمات ----------
const PORT = Number(process.env.PORT) || 3000;
const API_KEY = process.env.API_FOOTBALL_KEY || '';
const DEMO = !API_KEY;
const LEAGUES = (process.env.LEAGUES || '39,140,135,78,61,2,3,290')
  .split(',').map((s) => Number(s.trim())).filter(Boolean);
const BOOKMAKER = Number(process.env.BOOKMAKER) || 8; // 8 = Bet365
const DAYS_AHEAD = Number(process.env.DAYS_AHEAD) || 2;
const FIXTURES_REFRESH_MIN = Number(process.env.FIXTURES_REFRESH_MIN) || 120;
const ODDS_REFRESH_MIN = Number(process.env.ODDS_REFRESH_MIN) || 720;
const COOKIE_SECURE = process.env.COOKIE_SECURE === '1';
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'data.db');
const TZ = 'Asia/Tehran';

const START_COINS = 1000;
const DAILY_BONUS = 100;
const MIN_STAKE = 10;
const MAX_STAKE = 500;

const LEAGUE_FA = {
  39: 'لیگ برتر انگلیس',
  140: 'لالیگا اسپانیا',
  135: 'سری آ ایتالیا',
  78: 'بوندسلیگا آلمان',
  61: 'لوشامپیونه فرانسه',
  2: 'لیگ قهرمانان اروپا',
  3: 'لیگ اروپا',
  290: 'لیگ برتر ایران',
};

const FINAL = new Set(['FT', 'AET', 'PEN']);
const VOID = new Set(['PST', 'CANC', 'ABD', 'AWD', 'WO']);
const LIVE = new Set(['1H', 'HT', '2H', 'ET', 'BT', 'P', 'LIVE', 'INT', 'SUSP']);

// ---------- پایگاه داده ----------
const db = new DatabaseSync(DB_FILE);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL COLLATE NOCASE,
    pass TEXT NOT NULL,
    coins INTEGER NOT NULL,
    last_bonus TEXT,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS fixtures (
    id INTEGER PRIMARY KEY,
    league_id INTEGER, league_name TEXT, league_logo TEXT,
    kickoff INTEGER NOT NULL,
    status TEXT NOT NULL, elapsed INTEGER,
    home TEXT, home_logo TEXT, away TEXT, away_logo TEXT,
    goals_home INTEGER, goals_away INTEGER,
    ft_home INTEGER, ft_away INTEGER,
    odd_home REAL, odd_draw REAL, odd_away REAL,
    updated_at INTEGER
  );
  CREATE TABLE IF NOT EXISTS predictions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    fixture_id INTEGER NOT NULL,
    pick TEXT NOT NULL,
    stake INTEGER NOT NULL,
    odd REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    payout INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    UNIQUE (user_id, fixture_id)
  );
  CREATE INDEX IF NOT EXISTS idx_fix_kickoff ON fixtures(kickoff);
  CREATE INDEX IF NOT EXISTS idx_pred_status ON predictions(status);
`);

function tx(fn) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const r = fn();
    db.exec('COMMIT');
    return r;
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

const tehranDate = (d = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(d); // YYYY-MM-DD

// ---------- API-Football ----------
async function api(endpoint, params) {
  const url = new URL('https://v3.football.api-sports.io/' + endpoint);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers: { 'x-apisports-key': API_KEY } });
  const json = await res.json();
  const errs = json.errors;
  if (errs && (Array.isArray(errs) ? errs.length : Object.keys(errs).length)) {
    throw new Error('API-Football: ' + JSON.stringify(errs));
  }
  return json;
}

const upsertFixture = db.prepare(`
  INSERT INTO fixtures (id, league_id, league_name, league_logo, kickoff, status, elapsed,
    home, home_logo, away, away_logo, goals_home, goals_away, ft_home, ft_away, updated_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    kickoff = excluded.kickoff, status = excluded.status, elapsed = excluded.elapsed,
    goals_home = excluded.goals_home, goals_away = excluded.goals_away,
    ft_home = excluded.ft_home, ft_away = excluded.ft_away, updated_at = excluded.updated_at
`);

function saveApiFixture(f) {
  const ft = (f.score && f.score.fulltime) || {};
  upsertFixture.run(
    f.fixture.id, f.league.id, LEAGUE_FA[f.league.id] || f.league.name, f.league.logo,
    new Date(f.fixture.date).getTime(), f.fixture.status.short, f.fixture.status.elapsed ?? null,
    f.teams.home.name, f.teams.home.logo, f.teams.away.name, f.teams.away.logo,
    f.goals.home ?? null, f.goals.away ?? null, ft.home ?? null, ft.away ?? null, Date.now(),
  );
}

async function refreshFixtures() {
  const dates = [];
  for (let i = -1; i < DAYS_AHEAD; i++) dates.push(tehranDate(new Date(Date.now() + i * 864e5)));
  for (const date of dates) {
    const json = await api('fixtures', { date, timezone: TZ });
    for (const f of json.response) if (LEAGUES.includes(f.league.id)) saveApiFixture(f);
  }
  // بازی‌های قدیمی‌تری که پیش‌بینیِ تسویه‌نشده دارند
  const stale = db.prepare(`
    SELECT DISTINCT f.id FROM fixtures f JOIN predictions p ON p.fixture_id = f.id
    WHERE p.status = 'pending' AND f.kickoff < ? LIMIT 20
  `).all(Date.now() - 2 * 864e5).map((r) => r.id);
  if (stale.length) {
    const json = await api('fixtures', { ids: stale.join('-'), timezone: TZ });
    for (const f of json.response) saveApiFixture(f);
  }
}

const setOdds = db.prepare('UPDATE fixtures SET odd_home = ?, odd_draw = ?, odd_away = ? WHERE id = ?');

async function refreshOdds() {
  for (let i = 0; i < DAYS_AHEAD; i++) {
    const date = tehranDate(new Date(Date.now() + i * 864e5));
    let page = 1;
    let total = 1;
    do {
      const json = await api('odds', { date, bookmaker: BOOKMAKER, timezone: TZ, page });
      total = Math.min(json.paging?.total || 1, 10);
      for (const o of json.response) {
        if (!LEAGUES.includes(o.league.id)) continue;
        const bet = o.bookmakers?.[0]?.bets?.find((b) => b.id === 1); // Match Winner
        if (!bet) continue;
        const v = Object.fromEntries(bet.values.map((x) => [x.value, Number(x.odd)]));
        if (v.Home && v.Draw && v.Away) setOdds.run(v.Home, v.Draw, v.Away, o.fixture.id);
      }
      page++;
    } while (page <= total);
  }
}

// ---------- حالت نمایشی (بدون کلید API) ----------
const DEMO_TEAMS = [
  [39, ['Arsenal', 'Chelsea'], ['Liverpool', 'Manchester City'], ['Tottenham', 'Newcastle']],
  [140, ['Real Madrid', 'Barcelona'], ['Atletico Madrid', 'Sevilla']],
  [135, ['Inter', 'AC Milan'], ['Juventus', 'Napoli']],
  [290, ['Persepolis', 'Esteghlal'], ['Sepahan', 'Tractor']],
];

function randomOdds() {
  const ph = 0.25 + Math.random() * 0.4;
  const pd = 0.22 + Math.random() * 0.08;
  const pa = Math.max(0.1, 1 - ph - pd);
  const m = 1.06; // حاشیه
  const o = (p) => Math.max(1.05, Math.round((1 / (p * m)) * 100) / 100);
  return [o(ph), o(pd), o(pa)];
}

function seedDemo() {
  if (db.prepare('SELECT COUNT(*) AS n FROM fixtures WHERE kickoff > ?').get(Date.now()).n >= 4) return;
  const offsets = [-150, 15, 60, 180, 300, 1500, 1620, 2900, 3000];
  let k = 0;
  const base = Math.floor(Date.now() / 6e4);
  for (const [league, ...pairs] of DEMO_TEAMS) {
    for (const [home, away] of pairs) {
      const id = 900000000 + (base % 1e6) * 100 + k;
      const kickoff = Math.round((Date.now() + offsets[k % offsets.length] * 6e4) / 3e5) * 3e5;
      upsertFixture.run(id, league, LEAGUE_FA[league], null, kickoff, 'NS', null,
        home, null, away, null, null, null, null, null, Date.now());
      setOdds.run(...randomOdds(), id);
      k++;
    }
  }
}

function tickDemo() {
  const now = Date.now();
  for (const f of db.prepare("SELECT * FROM fixtures WHERE status NOT IN ('FT','AET','PEN')").all()) {
    const mins = Math.floor((now - f.kickoff) / 6e4);
    if (mins < 0) continue;
    let gh = f.goals_home ?? 0;
    let ga = f.goals_away ?? 0;
    if (Math.random() < 0.03) gh++;
    if (Math.random() < 0.025) ga++;
    if (mins >= 110) {
      db.prepare("UPDATE fixtures SET status='FT', elapsed=90, goals_home=?, goals_away=?, ft_home=?, ft_away=? WHERE id=?")
        .run(gh, ga, gh, ga, f.id);
    } else {
      const status = mins < 45 ? '1H' : mins < 60 ? 'HT' : '2H';
      const elapsed = mins < 45 ? mins + 1 : mins < 60 ? 45 : Math.min(90, mins - 14);
      db.prepare('UPDATE fixtures SET status=?, elapsed=?, goals_home=?, goals_away=? WHERE id=?')
        .run(status, elapsed, gh, ga, f.id);
    }
  }
  seedDemo();
}

// ---------- تسویه ----------
function settle() {
  const rows = db.prepare(`
    SELECT p.*, f.status AS fstatus, f.ft_home, f.ft_away, f.goals_home, f.goals_away
    FROM predictions p JOIN fixtures f ON f.id = p.fixture_id
    WHERE p.status = 'pending'
  `).all();
  for (const p of rows) {
    if (VOID.has(p.fstatus)) {
      tx(() => {
        db.prepare("UPDATE predictions SET status='void', payout=? WHERE id=? AND status='pending'").run(p.stake, p.id);
        db.prepare('UPDATE users SET coins = coins + ? WHERE id = ?').run(p.stake, p.user_id);
      });
    } else if (FINAL.has(p.fstatus)) {
      const h = p.ft_home ?? p.goals_home;
      const a = p.ft_away ?? p.goals_away;
      if (h == null || a == null) continue;
      const result = h > a ? 'home' : h < a ? 'away' : 'draw';
      const won = result === p.pick;
      const payout = won ? Math.floor(p.stake * p.odd) : 0;
      tx(() => {
        db.prepare('UPDATE predictions SET status=?, payout=? WHERE id=? AND status=\'pending\'')
          .run(won ? 'won' : 'lost', payout, p.id);
        if (payout) db.prepare('UPDATE users SET coins = coins + ? WHERE id = ?').run(payout, p.user_id);
      });
    }
  }
}

// ---------- زمان‌بندی ----------
function safe(name, fn) {
  return async () => {
    try {
      await fn();
      settle();
    } catch (e) {
      console.error(`[${name}]`, e.message);
    }
  };
}

if (DEMO) {
  console.log('حالت نمایشی: API_FOOTBALL_KEY تنظیم نشده، داده‌ی نمونه استفاده می‌شود.');
  seedDemo();
  tickDemo();
  setInterval(safe('demo', tickDemo), 6e4);
} else {
  const fx = safe('fixtures', refreshFixtures);
  const od = safe('odds', refreshOdds);
  fx().then(od);
  setInterval(fx, FIXTURES_REFRESH_MIN * 6e4);
  setInterval(od, ODDS_REFRESH_MIN * 6e4);
}

// ---------- احراز هویت ----------
function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  return salt + ':' + crypto.scryptSync(pw, salt, 64).toString('hex');
}
function checkPassword(pw, stored) {
  const [salt, hash] = stored.split(':');
  const a = Buffer.from(hash, 'hex');
  const b = crypto.scryptSync(pw, salt, 64);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function parseCookies(req) {
  const out = {};
  for (const part of (req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
function currentUser(req) {
  const token = parseCookies(req).sid;
  if (!token) return null;
  return db.prepare(`
    SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?
  `).get(token) || null;
}
function sessionCookie(token, maxAge) {
  return `sid=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${COOKIE_SECURE ? '; Secure' : ''}`;
}
function startSession(res, userId) {
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)').run(token, userId, Date.now());
  res.setHeader('Set-Cookie', sessionCookie(token, 30 * 86400));
}
const publicUser = (u) => ({
  username: u.username,
  coins: u.coins,
  bonusAvailable: u.last_bonus !== tehranDate(),
});

// ---------- API سایت ----------
class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

function fixtureView(f) {
  return {
    id: f.id, league: f.league_name, leagueId: f.league_id, leagueLogo: f.league_logo,
    kickoff: f.kickoff, status: f.status, elapsed: f.elapsed,
    home: f.home, homeLogo: f.home_logo, away: f.away, awayLogo: f.away_logo,
    goalsHome: f.goals_home, goalsAway: f.goals_away,
    odds: f.odd_home ? { home: f.odd_home, draw: f.odd_draw, away: f.odd_away } : null,
    open: f.status === 'NS' && f.kickoff > Date.now() + 60e3 && !!f.odd_home,
    live: LIVE.has(f.status),
  };
}

const routes = {
  'GET /api/config': () => ({ demo: DEMO, startCoins: START_COINS, dailyBonus: DAILY_BONUS, minStake: MIN_STAKE, maxStake: MAX_STAKE }),

  'POST /api/register': (req, res, body) => {
    const username = String(body.username || '').trim();
    const password = String(body.password || '');
    if (!/^[\p{L}\p{N}_]{3,20}$/u.test(username)) throw new HttpError(400, 'نام کاربری باید ۳ تا ۲۰ حرف یا عدد باشد.');
    if (password.length < 6) throw new HttpError(400, 'رمز عبور باید حداقل ۶ کاراکتر باشد.');
    if (db.prepare('SELECT 1 FROM users WHERE username = ?').get(username)) throw new HttpError(409, 'این نام کاربری قبلاً ثبت شده.');
    const r = db.prepare('INSERT INTO users (username, pass, coins, last_bonus, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(username, hashPassword(password), START_COINS, tehranDate(), Date.now());
    startSession(res, Number(r.lastInsertRowid));
    return publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(r.lastInsertRowid));
  },

  'POST /api/login': (req, res, body) => {
    const u = db.prepare('SELECT * FROM users WHERE username = ?').get(String(body.username || '').trim());
    if (!u || !checkPassword(String(body.password || ''), u.pass)) throw new HttpError(401, 'نام کاربری یا رمز عبور اشتباه است.');
    startSession(res, u.id);
    return publicUser(u);
  },

  'POST /api/logout': (req, res) => {
    const token = parseCookies(req).sid;
    if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    res.setHeader('Set-Cookie', sessionCookie('', 0));
    return { ok: true };
  },

  'GET /api/me': (req) => {
    const u = currentUser(req);
    return u ? publicUser(u) : null;
  },

  'POST /api/bonus': (req) => {
    const u = requireUser(req);
    const today = tehranDate();
    if (u.last_bonus === today) throw new HttpError(400, 'جایزه‌ی امروز را گرفته‌ای. فردا دوباره بیا!');
    db.prepare('UPDATE users SET coins = coins + ?, last_bonus = ? WHERE id = ?').run(DAILY_BONUS, today, u.id);
    return publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(u.id));
  },

  'GET /api/matches': () => {
    const from = Date.now() - 864e5;
    const to = Date.now() + (DAYS_AHEAD + 1) * 864e5;
    return db.prepare('SELECT * FROM fixtures WHERE kickoff BETWEEN ? AND ? ORDER BY kickoff, league_id')
      .all(from, to).map(fixtureView);
  },

  'POST /api/predict': (req, res, body) => {
    const u = requireUser(req);
    const fixtureId = Number(body.fixtureId);
    const pick = String(body.pick);
    const stake = Math.floor(Number(body.stake));
    if (!['home', 'draw', 'away'].includes(pick)) throw new HttpError(400, 'انتخاب نامعتبر است.');
    if (!(stake >= MIN_STAKE && stake <= MAX_STAKE)) throw new HttpError(400, `مقدار سکه باید بین ${MIN_STAKE} و ${MAX_STAKE} باشد.`);
    return tx(() => {
      const f = db.prepare('SELECT * FROM fixtures WHERE id = ?').get(fixtureId);
      if (!f || !fixtureView(f).open) throw new HttpError(400, 'پیش‌بینی این بازی بسته است.');
      const fresh = db.prepare('SELECT coins FROM users WHERE id = ?').get(u.id);
      if (fresh.coins < stake) throw new HttpError(400, 'سکه‌ی کافی نداری.');
      if (db.prepare('SELECT 1 FROM predictions WHERE user_id = ? AND fixture_id = ?').get(u.id, fixtureId)) {
        throw new HttpError(409, 'برای این بازی قبلاً پیش‌بینی ثبت کرده‌ای.');
      }
      const odd = { home: f.odd_home, draw: f.odd_draw, away: f.odd_away }[pick];
      db.prepare('UPDATE users SET coins = coins - ? WHERE id = ?').run(stake, u.id);
      db.prepare('INSERT INTO predictions (user_id, fixture_id, pick, stake, odd, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(u.id, fixtureId, pick, stake, odd, Date.now());
      return publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(u.id));
    });
  },

  'GET /api/my-predictions': (req) => {
    const u = requireUser(req);
    return db.prepare(`
      SELECT p.id, p.pick, p.stake, p.odd, p.status, p.payout, p.created_at,
             f.home, f.away, f.kickoff, f.status AS fstatus, f.goals_home, f.goals_away, f.league_name
      FROM predictions p JOIN fixtures f ON f.id = p.fixture_id
      WHERE p.user_id = ? ORDER BY p.created_at DESC LIMIT 100
    `).all(u.id);
  },

  'GET /api/leaderboard': () => db.prepare(`
    SELECT u.username, u.coins,
      (SELECT COUNT(*) FROM predictions p WHERE p.user_id = u.id AND p.status = 'won') AS wins,
      (SELECT COUNT(*) FROM predictions p WHERE p.user_id = u.id AND p.status IN ('won','lost')) AS settled
    FROM users u ORDER BY u.coins DESC, u.id LIMIT 20
  `).all(),
};

function requireUser(req) {
  const u = currentUser(req);
  if (!u) throw new HttpError(401, 'اول وارد حساب کاربری شو.');
  return u;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => {
      data += c;
      if (data.length > 1e4) { reject(new HttpError(413, 'درخواست خیلی بزرگ است.')); req.destroy(); }
    });
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); } catch { reject(new HttpError(400, 'JSON نامعتبر')); }
    });
    req.on('error', reject);
  });
}

// ---------- فایل‌های ثابت ----------
const PUBLIC = path.join(__dirname, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

function serveStatic(req, res) {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/') p = '/index.html';
  const file = path.normalize(path.join(PUBLIC, p));
  if (!file.startsWith(PUBLIC + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, buf) => {
    if (err) {
      fs.readFile(path.join(PUBLIC, 'index.html'), (e2, html) => {
        res.writeHead(e2 ? 404 : 200, { 'Content-Type': MIME['.html'] }).end(e2 ? 'Not found' : html);
      });
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' }).end(buf);
  });
}

// ---------- سرور ----------
const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://x').pathname;
  if (!pathname.startsWith('/api/')) return serveStatic(req, res);
  const handler = routes[`${req.method} ${pathname}`];
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (!handler) { res.writeHead(404).end(JSON.stringify({ error: 'یافت نشد' })); return; }
  try {
    const body = req.method === 'POST' ? await readBody(req) : {};
    const result = await handler(req, res, body);
    res.writeHead(200).end(JSON.stringify(result));
  } catch (e) {
    const status = e.status || 500;
    if (status === 500) console.error(e);
    res.writeHead(status).end(JSON.stringify({ error: status === 500 ? 'خطای سرور' : e.message }));
  }
});

server.listen(PORT, () => console.log(`سایت روی http://localhost:${PORT} اجرا شد${DEMO ? ' (حالت نمایشی)' : ''}`));
