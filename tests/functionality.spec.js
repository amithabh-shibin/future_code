// 2. Functionality: carousel, filter/search/sort, course pages, FAQ, counters, testimonials, form
const { test, expect } = require('@playwright/test');
const fs = require('fs'), path = require('path'), vm = require('vm');
const { ROOT, TARGETS, url, watch } = require('./helpers');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/courses.js'), 'utf8'), ctx);
const COURSES = ctx.window.COURSES, CATS = ctx.window.COURSE_CATEGORIES;
const activeIdx = page => page.$$eval('#heroTrack .slide', s => s.findIndex(x => x.classList.contains('is-active')));

for (const target of TARGETS) {
  test.describe(`[${target}]`, () => {
    test('hero carousel: auto-advance, pause on hover, arrows, dots, keyboard, pause button, swipe', async ({ page }) => {
      const problems = watch(page);
      await page.goto(url(target, 'index.html'));
      await page.waitForSelector('.carousel__dots .dot');
      expect(await page.locator('#heroTrack .slide').count()).toBe(4);
      expect(await page.locator('.carousel__dots .dot').count()).toBe(4);
      expect(await activeIdx(page)).toBe(0);
      // inactive slides must not be focusable
      expect(await page.$$eval('#heroTrack .slide:not(.is-active)', s => s.every(x => x.hasAttribute('inert')))).toBeTruthy();

      // auto-advance
      await page.waitForFunction(() => document.querySelectorAll('#heroTrack .slide')[1].classList.contains('is-active'), null, { timeout: 9000 });
      // transform actually moved
      expect(await page.$eval('#heroTrack', t => t.style.transform)).toBe('translateX(-100%)');

      // hover pauses (hover for longer than the interval; slide must not change)
      await page.hover('.hero .carousel__viewport');
      await page.waitForTimeout(7500);
      expect(await activeIdx(page)).toBe(1);
      await page.mouse.move(5, 5); // un-hover (header area)

      // arrows
      await page.click('[data-act="next"]'); expect(await activeIdx(page)).toBe(2);
      await page.click('[data-act="prev"]'); expect(await activeIdx(page)).toBe(1);
      await page.click('[data-act="prev"]'); await page.click('[data-act="prev"]'); expect(await activeIdx(page)).toBe(3); // wraps
      // dots
      await page.locator('.carousel__dots .dot').nth(2).click(); expect(await activeIdx(page)).toBe(2);
      await expect(page.locator('.carousel__dots .dot').nth(2)).toHaveAttribute('aria-current', 'true');
      // keyboard
      await page.locator('.carousel__dots .dot').nth(2).focus();
      await page.keyboard.press('ArrowRight'); expect(await activeIdx(page)).toBe(3);
      await page.keyboard.press('ArrowLeft'); expect(await activeIdx(page)).toBe(2);
      // swipe (touch pointer events)
      const swipe = async (dx) => page.evaluate(d => {
        const el = document.querySelector('.hero .carousel__viewport'); const r = el.getBoundingClientRect();
        const x = r.left + r.width / 2, y = r.top + 100;
        const mk = (t, cx) => new PointerEvent(t, { pointerType: 'touch', clientX: cx, clientY: y, bubbles: true });
        el.dispatchEvent(mk('pointerdown', x)); el.dispatchEvent(mk('pointerup', x + d));
      }, dx);
      await swipe(-150); expect(await activeIdx(page)).toBe(3);
      await swipe(150); expect(await activeIdx(page)).toBe(2);
      // pause button toggles
      const pb = page.locator('[data-act="pause"]');
      await expect(pb).toHaveAttribute('aria-pressed', 'false'); await pb.click(); await expect(pb).toHaveAttribute('aria-pressed', 'true');
      await page.mouse.move(5, 5); await page.waitForTimeout(7200); expect(await activeIdx(page)).toBe(2); // stays paused
      expect(problems).toEqual([]);
    });

    test('home: featured courses, categories, stats counters, FAQ, testimonials', async ({ page }) => {
      const problems = watch(page);
      await page.goto(url(target, 'index.html'));
      await expect(page.locator('#featuredGrid .course-card')).toHaveCount(COURSES.filter(c => c.featured).length);
      await expect(page.locator('#catGrid .cat-card')).toHaveCount(CATS.length);
      // card shows "AED 3,500" with thousands separator
      await expect(page.locator('#featuredGrid')).toContainText('AED 3,500');
      // counters count up on scroll
      await page.locator('#stats').scrollIntoViewIfNeeded();
      await page.waitForTimeout(2300);
      const nums = await page.$$eval('.stat__num', e => e.map(x => x.textContent));
      expect(nums).toEqual([String(COURSES.length), '7', '500+', '10+']);
      // FAQ accordion
      await page.locator('#faq').scrollIntoViewIfNeeded();
      const btns = page.locator('#faq .acc__btn');
      await expect(btns.first()).toHaveAttribute('aria-expanded', 'true');
      await btns.nth(1).click();
      await expect(btns.nth(1)).toHaveAttribute('aria-expanded', 'true');
      await page.waitForTimeout(600);
      expect(await page.locator('#faq2').evaluate(e => e.getBoundingClientRect().height)).toBeGreaterThan(30);
      await btns.nth(1).click(); await expect(btns.nth(1)).toHaveAttribute('aria-expanded', 'false');
      await page.waitForTimeout(600);
      expect(await page.locator('#faq2').evaluate(e => e.getBoundingClientRect().height)).toBeLessThan(2);
      // testimonials
      await page.locator('#testi').scrollIntoViewIfNeeded();
      const act = () => page.$$eval('.testi__item', s => s.findIndex(x => x.classList.contains('is-active')));
      expect(await act()).toBe(0);
      await page.click('#testiNext'); expect(await act()).toBe(1);
      await page.click('#testiPrev'); await page.click('#testiPrev'); expect(await act()).toBe(2);
      await page.locator('#testiDots .dot').nth(0).click(); expect(await act()).toBe(0);
      expect(problems).toEqual([]);
    });

    test('courses page: category filter, search, sort, count, empty state', async ({ page }) => {
      const problems = watch(page);
      await page.goto(url(target, 'courses.html'));
      const cards = page.locator('#courseGrid .course-card');
      await expect(cards).toHaveCount(COURSES.length);
      await expect(page.locator('#resultsCount')).toContainText(`Showing ${COURSES.length} of ${COURSES.length}`);
      // each category tab
      for (const cat of CATS) {
        await page.click(`.tab[data-cat="${cat.id}"]`);
        const n = COURSES.filter(c => c.category === cat.id).length;
        await expect(cards).toHaveCount(n);
        await expect(page.locator(`.tab[data-cat="${cat.id}"]`)).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('#resultsCount')).toContainText(`Showing ${n} of`);
      }
      await page.click('.tab[data-cat="all"]');
      // search
      await page.fill('#q', 'python'); await expect(cards).toHaveCount(1); await expect(cards.first()).toContainText('Python Programming');
      await page.fill('#q', 'security'); expect(await cards.count()).toBeGreaterThanOrEqual(3);
      await page.fill('#q', 'zzzz-no-match'); await expect(cards).toHaveCount(0);
      await expect(page.locator('#emptyState')).toBeVisible();
      await expect(page.locator('#resultsCount')).toContainText('Showing 0');
      await page.click('#clearFilters'); await expect(cards).toHaveCount(COURSES.length); await expect(page.locator('#emptyState')).toBeHidden();
      // search + category combine
      await page.click('.tab[data-cat="web"]'); await page.fill('#q', 'design'); expect(await cards.count()).toBeGreaterThanOrEqual(1);
      await page.fill('#q', ''); await page.click('.tab[data-cat="all"]');
      // sort: verify real price / duration ordering
      const fees = () => cards.evaluateAll(els => els.map(e => Number(e.querySelector('.fee').textContent.replace(/[^0-9]/g, ''))));
      await page.selectOption('#sort', 'price-asc'); let f = await fees();
      expect(f).toEqual([...f].sort((a, b) => a - b)); expect(f[0]).toBe(3000); expect(f.at(-1)).toBe(12000);
      await page.selectOption('#sort', 'price-desc'); f = await fees();
      expect(f).toEqual([...f].sort((a, b) => b - a)); expect(f[0]).toBe(12000);
      await page.selectOption('#sort', 'duration-asc');
      const hrs = async () => (await cards.evaluateAll(els => els.map(e => e.querySelector('.meta li').textContent))).map(t => Number(t.match(/(\d+) hours/)[1]));
      let h = await hrs(); expect(h).toEqual([...h].sort((a, b) => a - b));
      await page.selectOption('#sort', 'duration-desc'); h = await hrs(); expect(h).toEqual([...h].sort((a, b) => b - a));
      await page.selectOption('#sort', 'name');
      const names = await cards.evaluateAll(els => els.map(e => e.querySelector('h3').textContent));
      expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
      // deep link
      await page.goto(url(target, 'courses.html?cat=security'));
      await expect(cards).toHaveCount(COURSES.filter(c => c.category === 'security').length);
      expect(problems).toEqual([]);
    });

    test('course detail: every course id renders fully; invalid / missing id shows friendly message', async ({ page }) => {
      const problems = watch(page);
      for (const c of COURSES) {
        await page.goto(url(target, 'course.html?id=' + c.id));
        await expect(page.locator('h1')).toHaveText(c.title);
        await expect(page.locator('.facts')).toContainText('AED ' + c.fee.toLocaleString('en-US'));
        await expect(page.locator('.facts')).toContainText(c.durationLabel);
        await expect(page.locator('.facts')).toContainText(c.mode);
        await expect(page.locator('.facts')).toContainText(c.level);
        await expect(page.locator('.mods .acc__item')).toHaveCount(c.syllabus.length);
        await expect(page.locator('.side-panel input[name="batch"]')).toHaveCount(c.batches.length);
        await expect(page.locator('#relatedGrid .course-card')).toHaveCount(3);
        expect(await page.title()).toContain(c.title);
        const wa = await page.getAttribute('#enrollBtn', 'href');
        expect(wa.startsWith('https://wa.me/971567719331?text=')).toBeTruthy();
        expect(decodeURIComponent(wa)).toContain(c.title);
        await expect(page.locator('main')).toContainText('Certificate of completion by Future Code');
        await expect(page.locator('.note, .side-panel .small').first()).toContainText('Fees are indicative');
      }
      for (const bad of ['course.html?id=does-not-exist', 'course.html', 'course.html?id=']) {
        await page.goto(url(target, bad));
        await expect(page.locator('h1')).toHaveText('Course not found');
        await expect(page.locator('#courseRoot')).toContainText('Browse all courses');
        await expect(page.locator('#relatedSection')).toBeHidden();
      }
      expect(problems).toEqual([]);
    });

    test('course detail: syllabus accordion + batch choice updates enroll link + prefills enquiry form', async ({ page }) => {
      await page.goto(url(target, 'course.html?id=cyber-security-foundations'));
      const first = page.locator('.mods .acc__btn').first(), second = page.locator('.mods .acc__btn').nth(1);
      await expect(first).toHaveAttribute('aria-expanded', 'true');
      await second.click(); await expect(second).toHaveAttribute('aria-expanded', 'true');
      await page.locator('.side-panel .radio').nth(1).click();
      const href = decodeURIComponent(await page.getAttribute('#enrollBtn', 'href'));
      expect(href).toContain('Weekday evenings');
      await page.click('#enquireBtn');
      await expect(page.locator('#course')).toHaveValue('cyber-security-foundations');
      await expect(page.locator('#batch')).toHaveValue('Weekday evenings');
    });

    test('contact form: validation states and WhatsApp hand-off', async ({ page }) => {
      const problems = watch(page);
      await page.addInitScript(() => { window.__opened = []; window.open = (u, t, f) => { window.__opened.push(u); return null; }; });
      await page.goto(url(target, 'contact.html'));
      await expect(page.locator('#course option')).toHaveCount(COURSES.length + 2);

      // empty
      await page.click('#enquiryForm button[type=submit]');
      for (const k of ['name', 'phone', 'email', 'course']) await expect(page.locator(`#${k}-err`)).not.toBeEmpty();
      await expect(page.locator('#name')).toBeFocused();
      await expect(page.locator('#successWrap')).toBeHidden();

      // invalid phone numbers
      await page.fill('#name', 'Test Learner'); await page.fill('#email', 'test@example.com'); await page.selectOption('#course', 'python-programming');
      for (const bad of ['12345', 'abcdefg', '+44 7911 123456', '0567719', '+971 12 345 6789']) {
        await page.fill('#phone', bad); await page.click('#enquiryForm button[type=submit]');
        await expect(page.locator('#phone-err'), bad).toContainText('valid UAE number');
        await expect(page.locator('#phone')).toHaveAttribute('aria-invalid', 'true');
      }
      // valid phone formats
      for (const good of ['+971 56 771 9331', '056 771 9331', '0567719331', '00971567719331', '971567719331', '+971-50-123-4567', '04 123 4567']) {
        await page.fill('#phone', good); await page.locator('#phone').blur();
        await expect(page.locator('#phone-err'), good).toBeEmpty();
      }
      // invalid emails
      for (const bad of ['plain', 'a@b', 'a b@c.com', '@x.com']) {
        await page.fill('#phone', '0567719331'); await page.fill('#email', bad); await page.click('#enquiryForm button[type=submit]');
        await expect(page.locator('#email-err'), bad).toContainText('valid email');
      }
      // valid submit
      await page.fill('#email', 'test@example.com'); await page.selectOption('#batch', 'Weekends (Sat & Sun)'); await page.fill('#message', 'Please send the schedule & fee.');
      await page.fill('#phone', '+971 56 771 9331');
      const mailBefore = await page.getAttribute('#mailInstead', 'href');
      expect(mailBefore.startsWith('mailto:Futurecodeeducationaluae@gmail.com?subject=')).toBeTruthy();
      await page.click('#enquiryForm button[type=submit]');
      await expect(page.locator('#successWrap')).toBeVisible(); await expect(page.locator('#formWrap')).toBeHidden();
      await expect(page.locator('#successTitle')).toHaveText('Thank you, Test!');
      const opened = await page.evaluate(() => window.__opened);
      expect(opened.length).toBe(1);
      expect(opened[0].startsWith('https://wa.me/971567719331?text=')).toBeTruthy();
      const msg = decodeURIComponent(opened[0].split('?text=')[1]);
      for (const s of ['Test Learner', '+971 56 771 9331', 'test@example.com', 'Python Programming (AED 3,500)', 'Weekends (Sat & Sun)', 'Please send the schedule & fee.']) expect(msg).toContain(s);
      expect(await page.getAttribute('#waAgain', 'href')).toBe(opened[0]);
      expect(decodeURIComponent(await page.getAttribute('#mailAfter', 'href'))).toContain('Python Programming');
      // reset
      await page.click('#resetForm'); await expect(page.locator('#formWrap')).toBeVisible(); await expect(page.locator('#name')).toHaveValue('');
      expect(problems).toEqual([]);
    });

    test('mobile 360: hamburger menu navigates between pages', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 780 });
      await page.goto(url(target, 'index.html'));
      await page.click('.nav-toggle');
      await page.click('#mainNav >> text=Courses');
      await expect(page).toHaveURL(/courses\.html/);
      await expect(page.locator('h1')).toContainText('Upgrade Your Skills');
      await page.click('.nav-toggle'); await page.click('#mainNav >> text=About');
      await expect(page).toHaveURL(/about\.html/);
      await expect(page.locator('#licensed .lic-card')).toHaveCount(7);
    });
  });
}
