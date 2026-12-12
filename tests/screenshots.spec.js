// 5. Visual check: saves full-page screenshots of every page (mobile + desktop) to tests/screenshots/
const { test } = require('@playwright/test');
const fs = require('fs'), path = require('path');
const { PAGES, url, scrollThrough } = require('./helpers');
const OUT = path.join(__dirname, 'screenshots');
fs.mkdirSync(OUT, { recursive: true });

const VIEWS = [{ n: 'mobile', w: 360, h: 780 }, { n: 'tablet', w: 768, h: 1024 }, { n: 'desktop', w: 1280, h: 800 }, { n: 'wide', w: 1920, h: 1080 }];
for (const pg of PAGES) {
  for (const v of VIEWS) {
    test(`screenshot ${pg.name} ${v.n}`, async ({ page }) => {
      await page.setViewportSize({ width: v.w, height: v.h });
      await page.goto(url('http', pg.file), { waitUntil: 'load' });
      await scrollThrough(page);
      await page.evaluate(() => document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')));
      await page.waitForTimeout(900);
      await page.screenshot({ path: path.join(OUT, `${pg.name}-${v.n}.png`), fullPage: true });
    });
  }
}
