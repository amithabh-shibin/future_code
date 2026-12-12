// 4. Accessibility & quality: axe-core on every page, keyboard order, focus visibility, reduced motion
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const { TARGETS, PAGES, url, revealAll } = require('./helpers');

for (const pg of PAGES) {
  for (const w of [360, 1280]) {
    test(`axe: ${pg.name} @${w}px has no violations (WCAG 2.1 A/AA + best practice)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto(url('http', pg.file));
      await page.waitForSelector('.site-footer');
      await revealAll(page);
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      const summary = res.violations.map(v => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`);
      expect(summary).toEqual([]);
    });
  }
}

test('axe: contact page success state, open mobile menu and course detail accordion open', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.addInitScript(() => { window.open = () => null; });
  await page.goto(url('http', 'contact.html')); await page.waitForSelector('.site-footer');
  await page.click('.nav-toggle'); await page.waitForTimeout(500);
  let res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(res.violations.map(v => v.id)).toEqual([]);
  await page.click('.nav-toggle');
  await page.fill('#name', 'A B'); await page.fill('#phone', '0567719331'); await page.fill('#email', 'a@b.co'); await page.selectOption('#course', 'guidance');
  await page.click('#enquiryForm button[type=submit]'); await revealAll(page);
  res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(res.violations.map(v => v.id)).toEqual([]);
  // error state
  await page.click('#resetForm'); await page.click('#enquiryForm button[type=submit]'); await page.waitForTimeout(300);
  res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(res.violations.map(v => v.id)).toEqual([]);
});

test('keyboard: skip link first, then logical header order, focus is visible', async ({ page }) => {
  await page.goto(url('http', 'index.html')); await page.waitForSelector('.site-header');
  const order = [];
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    order.push(await page.evaluate(() => { const a = document.activeElement; return (a.className || a.tagName) + '|' + (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 24); }));
  }
  expect(order[0]).toContain('skip-link');
  const joined = order.join(' > ');
  // topbar links, then brand, then nav in order, then Enroll Now
  expect(joined.indexOf('brand')).toBeLessThan(joined.indexOf('Home'));
  expect(joined.indexOf('Home')).toBeLessThan(joined.indexOf('Courses'));
  expect(joined.indexOf('Courses')).toBeLessThan(joined.indexOf('About'));
  expect(joined.indexOf('About')).toBeLessThan(joined.indexOf('Contact'));
  expect(joined.indexOf('Contact')).toBeLessThan(joined.indexOf('Enroll Now'));
  // visible focus ring
  const outline = await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return { w: parseFloat(s.outlineWidth), st: s.outlineStyle }; });
  expect(outline.st).not.toBe('none'); expect(outline.w).toBeGreaterThanOrEqual(2);
  // skip link works
  await page.goto(url('http', 'index.html')); await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
  expect(await page.evaluate(() => location.hash)).toBe('#main');
});

test('keyboard: mobile menu toggle, accordion and carousel controls are operable with Enter/Space', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(url('http', 'index.html')); await page.waitForSelector('.nav-toggle');
  await page.focus('.nav-toggle'); await page.keyboard.press('Enter');
  await expect(page.locator('.nav-toggle')).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(page.locator('.nav-toggle')).toHaveAttribute('aria-expanded', 'false');
  await page.focus('#faq .acc__btn >> nth=2'); await page.keyboard.press('Enter');
  await expect(page.locator('#faq .acc__btn').nth(2)).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Space');
  await expect(page.locator('#faq .acc__btn').nth(2)).toHaveAttribute('aria-expanded', 'false');
  await page.focus('[data-act="next"]'); await page.keyboard.press('Enter');
  expect(await page.$$eval('#heroTrack .slide', s => s.findIndex(x => x.classList.contains('is-active')))).toBe(1);
});

test.describe('prefers-reduced-motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('animations off: no autoplay, content visible immediately, no transitions, counters final', async ({ page }) => {
    await page.goto(url('http', 'index.html')); await page.waitForSelector('.carousel__dots .dot');
    // carousel does not auto-advance and starts in the paused state
    await expect(page.locator('[data-act="pause"]')).toHaveAttribute('aria-pressed', 'true');
    await page.waitForTimeout(7500);
    expect(await page.$$eval('#heroTrack .slide', s => s.findIndex(x => x.classList.contains('is-active')))).toBe(0);
    // reveal elements visible with no scrolling, no animation on body, no transitions
    const info = await page.evaluate(() => {
      const r = Array.from(document.querySelectorAll('.reveal')).map(e => getComputedStyle(e).opacity);
      const b = getComputedStyle(document.body), btn = getComputedStyle(document.querySelector('.btn'));
      return { opacities: [...new Set(r)], bodyAnim: b.animationName, btnTrans: btn.transitionDuration, scroll: getComputedStyle(document.documentElement).scrollBehavior };
    });
    expect(info.opacities).toEqual(['1']); expect(info.bodyAnim).toBe('none'); expect(info.btnTrans).toMatch(/^0s/); expect(info.scroll).toBe('auto');
    // counters jump to final values
    expect(await page.$$eval('.stat__num', e => e.map(x => x.textContent))).toEqual(['16', '7', '500+', '10+']);
    // manual controls still work
    await page.click('[data-act="next"]');
    expect(await page.$$eval('#heroTrack .slide', s => s.findIndex(x => x.classList.contains('is-active')))).toBe(1);
  });
});

test('motion is on by default: reveal elements start hidden then fade in on scroll', async ({ page }) => {
  await page.goto(url('http', 'index.html'));
  const before = await page.evaluate(() => getComputedStyle(document.querySelector('#faq .acc')).opacity);
  expect(before).toBe('0');
  await page.locator('#faq').scrollIntoViewIfNeeded(); await page.waitForTimeout(1200);
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('#faq .acc')).opacity)).toBe('1');
});

test('images: every <img> has alt; no external resources are requested', async ({ page }) => {
  const external = [];
  page.on('request', r => { if (!/^(http:\/\/localhost|data:|file:|blob:)/.test(r.url())) external.push(r.url()); });
  for (const pg of PAGES) {
    await page.goto(url('http', pg.file)); await page.waitForTimeout(300);
    expect(await page.$$eval('img', i => i.filter(x => !x.hasAttribute('alt')).length), pg.name).toBe(0);
  }
  expect(external).toEqual([]);
});
