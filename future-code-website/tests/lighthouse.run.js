// Lighthouse pass (optional): node lighthouse.run.js   (needs Chrome; set CHROME_PATH if not auto-detected)
// Starts the local static server, audits each page on mobile settings, prints the four scores.
const { spawn } = require('child_process');
const path = require('path');
const chromeLauncher = require('chrome-launcher');
const PAGES = (process.env.PAGES ? process.env.PAGES.split(',') : ['index.html', 'courses.html', 'course.html?id=python-programming', 'about.html', 'contact.html']);
(async () => {
  const lighthouse = (await import('lighthouse')).default;
  const server = spawn('node', [path.join(__dirname, 'static-server.js')], { stdio: 'ignore', env: { ...process.env, PORT: '4180' } });
  await new Promise(r => setTimeout(r, 800));
  const chromePath = process.env.CHROME_PATH || require('playwright').chromium.executablePath();
  const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'] });
  const out = [];
  try {
    for (const p of PAGES) {
      const r = await lighthouse('http://localhost:4180/' + p, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] });
      if (r.lhr.runtimeError) console.log('runtimeError', p, r.lhr.runtimeError.code);
      const c = r.lhr.categories;
      const row = { page: p, performance: Math.round(c.performance.score * 100), accessibility: Math.round(c.accessibility.score * 100), bestPractices: Math.round(c['best-practices'].score * 100), seo: Math.round(c.seo.score * 100) };
      const bad = Object.values(r.lhr.audits).filter(a => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable').map(a => a.id);
      row.failing = bad; out.push(row);
      console.log(JSON.stringify(row));
    }
  } finally { await chrome.kill(); server.kill(); }
  require('fs').writeFileSync(path.join(__dirname, 'lighthouse-results.json'), JSON.stringify(out, null, 2));
})();
