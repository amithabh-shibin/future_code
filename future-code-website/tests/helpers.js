const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const TARGETS = ['file', 'http'];
const WIDTHS = [360, 768, 1280, 1920];
const PAGES = [
  { name: 'home', file: 'index.html' },
  { name: 'courses', file: 'courses.html' },
  { name: 'course-detail', file: 'course.html?id=python-programming' },
  { name: 'about', file: 'about.html' },
  { name: 'contact', file: 'contact.html' },
  { name: '404', file: '404.html' },
];
const url = (target, file) => (target === 'file' ? `file://${ROOT}/${file}` : `http://localhost:4173/${file}`);

/** Collect console errors, page errors, failed requests and 4xx/5xx responses */
function watch(page) {
  const problems = [];
  page.on('console', m => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('requestfailed', r => problems.push('requestfailed: ' + r.url() + ' ' + (r.failure() || {}).errorText));
  page.on('response', r => { if (r.status() >= 400) problems.push('http ' + r.status() + ': ' + r.url()); });
  return problems;
}
/** Make all scroll-reveal elements visible and wait for transitions to finish */
async function revealAll(page) {
  await page.evaluate(() => document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')));
  await page.waitForTimeout(1000);
}
/** Scroll down the page in steps (so IntersectionObserver fires), then back to the top */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}
module.exports = { ROOT, TARGETS, WIDTHS, PAGES, url, watch, revealAll, scrollThrough };
