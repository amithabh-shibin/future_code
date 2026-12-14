# Test Report – Future Code website

**Date:** 12 Dec 2026 · **Browser:** Chromium (Playwright 1.63) · **Targets:** `file://` (double-click) and a local static server (`http://localhost:4173`)

## Result summary

| Area | Result |
|---|---|
| Automated test suite | **125 / 125 passed** (final run, after the last code change, including the social-link test) |
| axe-core accessibility (WCAG 2.1 A/AA + best practices) | **0 violations** on all 6 pages at 360 px and 1280 px, plus the open mobile menu, form error state and form success state |
| Lighthouse (mobile settings, local server) | **Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100** on Home, Courses, Course detail, About and Contact (see note 3) |
| Console errors / failed requests / 404 assets | **None** on any page, at any width, on both `file://` and http |
| Horizontal overflow | **None** at 360, 768, 1280 and 1920 px |

## What was tested

1. **Page loads (`pages.spec.js`)** – 6 pages × 4 widths (360/768/1280/1920) × 2 targets: no console or page errors, no failed or 4xx requests, no horizontal overflow (document level and per-element), header correct (hamburger and open/close/Esc on ≤920 px; inline nav on wider screens), sticky-header shadow on scroll. Every internal link resolves to an existing file and every `#anchor` exists. All `tel:` links equal `tel:+971567719331`; all `mailto:` links use `Futurecodeeducationaluae@gmail.com`; all WhatsApp links use `https://wa.me/971567719331`. Every `<img>` has an `alt`, loads, and is local. Unknown URL returns the custom 404 page (HTTP 404). Titles, meta descriptions, Open Graph tags, canonical, favicon, JSON-LD, sitemap and robots exist.
2. **Functionality (`functionality.spec.js`, on both targets)** – Hero carousel: auto-advance, pause on hover, previous/next arrows, dots, wrap-around, keyboard arrows, touch swipe (both directions), pause button, inactive slides not focusable. Counters count up on scroll to 16 / 7 / 500+ / 10+. FAQ accordion open/close (height animates to and from zero). Testimonials slider (next/prev/dots). Courses page: every category tab shows the right count, search (match / no match / combined with a category), empty state and "Clear filters", results count, **sort by price (ascending, descending, exact order verified), duration, name**, and `?cat=` deep links. Course detail: **all 16 course ids** render title, fee in "AED 9,500" format, duration, level, mode, one accordion item per syllabus module, batch options, 3 related courses, WhatsApp enrol link containing the course name, certificate line and the fee note; **invalid, empty and missing ids** show the friendly "Course not found" page. Batch choice updates the enrol link and pre-fills the enquiry form. Contact form: empty submit (4 errors, focus on first), 5 bad phone numbers, 7 valid UAE formats (mobile and landline, with/without +971/00971/0), 4 bad emails, valid submit → success state, WhatsApp URL contains every field, mailto fallback contains the course, "New enquiry" resets.
3. **Data (`data.spec.js`)** – 16 courses, unique URL-safe ids, every fee a number between 3,000 and 12,000 AED and equal to the fee list in the brief, all required fields present, 5–8 syllabus modules each, valid category/level/mode, certificate line is "Certificate of completion by Future Code", no accreditation or job-guarantee wording, every course id is in `sitemap.xml`.
4. **Accessibility & quality (`a11y.spec.js`)** – axe on every page at mobile and desktop; skip link is the first tab stop and works; tab order (skip link → logo → nav in order → Enroll Now); visible focus ring; mobile menu, accordion and carousel operable by keyboard (Enter/Space/Esc); `prefers-reduced-motion`: carousel starts paused and does not auto-advance, reveal content is visible without scrolling, page/button animations and transitions are off, counters show final values; with motion on, reveal elements start hidden and fade in on scroll; **no external network requests** (site works fully offline).
5. **Visual review** – full-page screenshots of every page at 360, 768, 1280 and 1920 px were generated (`tests/screenshots/`, not included in the zip) and reviewed by eye.

## Issues found and fixed during testing

| Issue | Fix |
|---|---|
| Hero arrows/dots were overlapped by the trust strip | Moved the controls up and increased hero bottom padding |
| Seven "featured" courses left an orphan card on Home | Reduced to six |
| Stray "1." list markers in "learning journey" | Removed list styles |
| Map placeholder pin sat inline with its heading | Display fix |
| axe: logo link's accessible name did not match its visible text | Removed the conflicting `aria-label` |
| axe: top bar and floating WhatsApp button not inside landmarks | Top bar is now an `aside`; WhatsApp button lives in the footer landmark |
| axe: footer headings and course-card headings skipped levels | Footer headings are `h2`; added a hidden "Available courses" `h2` |
| axe: low contrast on decorative card numbers | Darker colour |
| Lighthouse: small carousel-dot touch targets (Accessibility 96) | Added spacing between dots |
| Lighthouse: intermittent "NO_FCP" on some pages (page-load fade started at opacity 0) | Fade now starts at 35 % opacity |
| A test expectation was wrong (3-letter category id) | Fixed the test, not the data |

## Social links

Facebook and Instagram links were added to the footer and are tested (correct URLs, open in a new tab with `rel="noopener"`, axe still clean). The test checks the link values only; the external pages themselves could not be opened from the build environment, so please click both once to confirm they open the right pages.

## Known limitations

1. **Browsers:** only Chromium was available in the test environment, so Firefox and WebKit/Safari were **not** run. The code uses standard features only (`inert`, CSS `:has()`, IntersectionObserver, pointer events – all supported in current Firefox and Safari), but please open the site once in Safari and Firefox.
2. **Reference site:** `skilltechedu.com` could not be opened from the build environment (blocked by the network policy), so the structure follows a typical training-institute layout (filters, course cards with fee/duration, detail pages, enquiry flow, footer) rather than a direct study of that site. No text, images or code were copied from it.
3. **Lighthouse** was run against a local server with simulated mobile throttling, not a live host. Scores can vary slightly run to run (one run on the course detail page dipped to Performance 77 and returned to 100 on re-run). Real-world scores depend on your hosting (enable compression and caching).
4. **Reference poster image** (`reference-posters.jpg`) was not present in the folder, so colours, logo style and tone follow the written brief (navy/bright-blue gradients, gold calls to action, your slogans).
5. **WhatsApp hand-off:** the form opens `wa.me` in a new tab; browsers with strict pop-up blocking may block it, so the success screen always offers an "Open WhatsApp" button. The tests verify the URL and message content but do not actually open WhatsApp. No enquiry is stored anywhere (there is no backend).
6. The live Google Map is a placeholder with a link (no external map embed, so the site stays offline-capable).
7. Accordion open/close animates height using a CSS grid-row transition (the only non-transform/opacity animation), and is disabled under reduced motion.

## How to re-run

```bash
cd tests
npm install
npx playwright install chromium
npx playwright test --trace off
npm run lighthouse
```
