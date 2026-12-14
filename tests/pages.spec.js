// 1. Page-level checks: loads cleanly, no overflow, menu works, links/contact values correct.
const { test, expect } = require('@playwright/test');
const fs = require('fs'), path = require('path');
const { ROOT, TARGETS, WIDTHS, PAGES, url, watch, revealAll } = require('./helpers');

for (const target of TARGETS) {
  for (const pg of PAGES) {
    for (const w of WIDTHS) {
      test(`[${target}] ${pg.name} @${w}px loads cleanly, no overflow, header works`, async ({ page }) => {
        const problems = watch(page);
        await page.setViewportSize({ width: w, height: 900 });
        await page.goto(url(target, pg.file), { waitUntil: 'load' });
        await page.waitForSelector('.site-header');
        await page.waitForSelector('.site-footer');
        await revealAll(page);

        // no horizontal overflow (document level and any element sticking out of the viewport)
        const overflow = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const out = [];
          document.querySelectorAll('body *').forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.right <= vw + 1) return;
            // ignore content clipped by an ancestor with overflow hidden (carousels)
            for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
              const o = getComputedStyle(p).overflowX; if (o === 'hidden' || o === 'clip' || o === 'auto' || o === 'scroll') return;
            }
            if (getComputedStyle(el).position === 'fixed') return;
            out.push(el.tagName + '.' + el.className + ' right=' + Math.round(r.right));
          });
          return { doc: document.documentElement.scrollWidth - vw, bodyScroll: document.body.scrollWidth - vw, out: out.slice(0, 5) };
        });
        expect(overflow.doc, 'document scrollWidth exceeds viewport').toBeLessThanOrEqual(0);
        expect(overflow.bodyScroll, 'body scrollWidth exceeds viewport').toBeLessThanOrEqual(0);
        expect(overflow.out, 'elements sticking out of viewport').toEqual([]);

        // header: hamburger on small screens, inline nav on large ones
        const toggle = page.locator('.nav-toggle');
        const navLinks = page.locator('#mainNav .nav__link');
        if (w <= 920) {
          await expect(toggle).toBeVisible();
          await expect(navLinks.first()).toBeHidden();
          await toggle.click();
          await expect(toggle).toHaveAttribute('aria-expanded', 'true');
          await expect(navLinks.first()).toBeVisible();
          expect(await navLinks.count()).toBe(4);
          await page.keyboard.press('Escape');
          await expect(toggle).toHaveAttribute('aria-expanded', 'false');
          await expect(navLinks.first()).toBeHidden();
        } else {
          await expect(toggle).toBeHidden();
          await expect(navLinks.first()).toBeVisible();
        }

        // sticky header shadow appears after scrolling
        await page.evaluate(() => window.scrollTo(0, 600));
        await page.waitForTimeout(200);
        const long = await page.evaluate(() => document.documentElement.scrollHeight > 1500);
        if (long) await expect(page.locator('#siteHeader')).toHaveClass(/scrolled/);

        expect(problems, 'console errors / failed requests').toEqual([]);
      });
    }

    test(`[${target}] ${pg.name}: links, tel/mailto/WhatsApp values, images`, async ({ page }) => {
      const problems = watch(page);
      await page.goto(url(target, pg.file), { waitUntil: 'load' });
      await page.waitForSelector('.site-footer');
      await page.waitForTimeout(300);

      const data = await page.evaluate(() => ({
        hrefs: Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href')),
        ids: Array.from(document.querySelectorAll('[id]')).map(e => e.id),
        imgs: Array.from(document.images).map(i => ({ src: i.getAttribute('src'), alt: i.getAttribute('alt'), ok: i.complete && i.naturalWidth > 0, lazy: i.loading })),
        title: document.title, desc: (document.querySelector('meta[name="description"]') || {}).content,
        h1: document.querySelectorAll('h1').length,
      }));

      // internal links resolve to real files; same-page anchors exist
      for (const h of data.hrefs) {
        if (/^(https?:|tel:|mailto:|javascript:)/.test(h)) continue;
        if (h.startsWith('#')) { if (h.length > 1) expect(data.ids, `anchor ${h}`).toContain(h.slice(1)); continue; }
        const [filePart, hash] = h.split('#'); const file = filePart.split('?')[0];
        expect(fs.existsSync(path.join(ROOT, file)), `internal link target exists: ${h}`).toBeTruthy();
        void hash;
      }
      // tel: / mailto: / WhatsApp
      const tel = data.hrefs.filter(h => h.startsWith('tel:'));
      const mail = data.hrefs.filter(h => h.startsWith('mailto:'));
      const wa = data.hrefs.filter(h => h.includes('wa.me'));
      expect(tel.length).toBeGreaterThan(0); expect(mail.length).toBeGreaterThan(0); expect(wa.length).toBeGreaterThan(0);
      tel.forEach(h => expect(h).toBe('tel:+971567719331'));
      mail.forEach(h => expect(h.startsWith('mailto:Futurecodeeducationaluae@gmail.com')).toBeTruthy());
      wa.forEach(h => expect(h.startsWith('https://wa.me/971567719331')).toBeTruthy());

      // images: have alt attribute, load, local only
      for (const i of data.imgs) {
        expect(i.alt, `alt attribute missing on ${i.src}`).not.toBeNull();
        expect(/^https?:/.test(i.src), `external image ${i.src}`).toBeFalsy();
        if (i.lazy !== 'lazy') expect(i.ok, `image failed ${i.src}`).toBeTruthy();
      }
      // content images (not decorative logo) must have non-empty alt
      const slideAlts = await page.$$eval('.slide__art img, .visual-panel img', els => els.map(e => e.alt));
      slideAlts.forEach(a => expect(a.length).toBeGreaterThan(5));

      expect(data.h1, 'exactly one h1').toBe(1);
      expect(data.title.length).toBeGreaterThan(10);
      expect(data.desc && data.desc.length).toBeGreaterThan(50);
      expect(problems).toEqual([]);
    });
  }
}

test('[http] unknown URL serves the custom 404 page', async ({ page }) => {
  const res = await page.goto('http://localhost:4173/does-not-exist.html');
  expect(res.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('could not be found');
});

test('SEO files exist and reference every page', async () => {
  for (const f of ['sitemap.xml', 'robots.txt', 'assets/favicon.svg', 'assets/favicon.png', 'assets/og-image.png', 'assets/logo.svg']) {
    expect(fs.existsSync(path.join(ROOT, f)), f).toBeTruthy();
  }
  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const p of ['courses.html', 'about.html', 'contact.html']) expect(sm).toContain(p);
  const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  expect(idx).toContain('application/ld+json');
  expect(idx).toContain('Al Muhairibi Building 202');
  expect(idx).toContain('+971567719331');
  for (const f of ['index.html', 'courses.html', 'course.html', 'about.html', 'contact.html', '404.html']) {
    const h = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const t of ['<title>', 'name="description"', 'og:title', 'og:description', 'og:image', 'rel="icon"', 'rel="canonical"']) expect(h, `${f} has ${t}`).toContain(t);
  }
});

test('footer social links point to the Facebook and Instagram pages and open safely', async ({ page }) => {
  await page.goto(url('http', 'index.html'));
  const links = await page.$$eval('.socials a.soc', a => a.map(x => ({ label: x.getAttribute('aria-label'), href: x.href, target: x.target, rel: x.rel })));
  expect(links.map(l => l.label)).toEqual(['Facebook', 'Instagram']);
  expect(links[0].href).toBe('https://www.facebook.com/share/1Mq98HfpwY/');
  expect(links[1].href).toBe('https://www.instagram.com/futurecode_education?utm_source=qr&dmpr=eXVocnB6MDNlNjVl');
  links.forEach(l => { expect(l.target).toBe('_blank'); expect(l.rel).toContain('noopener'); });
});
