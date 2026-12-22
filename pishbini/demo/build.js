// ساخت نسخه‌ی آزمایشی تک‌فایلی: node demo/build.js
const fs = require('fs');
const p = (f) => require('path').join(__dirname, '..', f);
let html = fs.readFileSync(p('public/index.html'), 'utf8');
const css = fs.readFileSync(p('public/style.css'), 'utf8');
const toolbar = `
  <div class="demo-bar">
    <span>کنترل آزمایشی زمان:</span>
    <button class="ghost" data-skip="30">۳۰ دقیقه جلو</button>
    <button class="ghost" data-skip="120">۲ ساعت جلو</button>
    <button class="link" id="demo-reset">شروع دوباره</button>
  </div>`;
const demoCss = `
  :root { color-scheme: dark; }
  .demo-bar { display: flex; gap: 6px; align-items: center; justify-content: center; flex-wrap: wrap;
    padding: 8px 12px; font-size: .85rem; color: var(--muted); border-bottom: 1px solid var(--line); }
  .demo-bar button { min-height: 36px; }`;
const demoJs = `
  document.querySelectorAll('[data-skip]').forEach((b) => { b.onclick = () => { demoSkip(Number(b.dataset.skip)); refresh(); toast('زمان ' + Number(b.dataset.skip).toLocaleString('fa-IR') + ' دقیقه جلو رفت'); }; });
  document.getElementById('demo-reset').onclick = () => demoReset();`;
html = html
  .replace(/<link rel="preconnect"[^>]*>\s*/, '')
  .replace(/<link rel="stylesheet" href="https:\/\/cdn\.jsdelivr[^>]*>/,
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap">')
  .replace('<link rel="stylesheet" href="/style.css">', `<style>${css}${demoCss}</style>`)
  .replace('<title>پیش‌بینی فوتبال</title>', '<title>پیش‌بینی فوتبال (نسخه‌ی آزمایشی)</title>\n  <meta name="claude:search" content="نسخه‌ی آزمایشی سایت فارسی پیش‌بینی فوتبال با سکه‌ی مجازی. کاربر ثبت‌نام می‌کند، روی برد، مساوی یا باخت بازی‌ها با ضریب پیش‌بینی می‌کند و در جدول برترین‌ها رقابت می‌کند. ظاهر تیره‌ی سبز چمنی و راست‌به‌چپ دارد. A Persian football prediction game demo with virtual coins.">')
  .replace('<div class="notice demo" id="demo-notice" hidden>حالت نمایشی: بازی‌ها و ضریب‌ها نمونه هستند.</div>',
    '<div class="notice demo" id="demo-notice">نسخه‌ی آزمایشی: بازی‌ها، ضریب‌ها و نتایج نمونه و شبیه‌سازی‌شده‌اند و داده فقط در همین مرورگر می‌ماند.</div>' + toolbar)
  .replace('<script src="/app.js"></script>',
    `<script>${fs.readFileSync(p('demo/mock.js'), 'utf8')}</script>\n<script>${fs.readFileSync(p('public/app.js'), 'utf8')}\n{${demoJs}\n}</script>`);
fs.writeFileSync(p('demo/index.html'), html);
console.log('demo/index.html', html.length, 'bytes');
