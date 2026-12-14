# Future Code Education & Training – Website

A complete 6-page website for **Future Code Education & Training Computer Software L.L.C**, Al Garhoud, Dubai.
Plain HTML, CSS and JavaScript – no framework, no build step, no internet connection needed.

## 1. How to open the website

**Double-click `index.html`.** It opens in your browser and everything works (menus, sliders, course filters, enquiry form).

Pages: Home (`index.html`), Courses (`courses.html`), Course details (`course.html?id=...`), About (`about.html`), Contact (`contact.html`), 404 page (`404.html`).

## 2. Folder guide

| Path | What it is |
|---|---|
| `index.html`, `courses.html`, `course.html`, `about.html`, `contact.html`, `404.html` | The pages |
| `css/styles.css` | All styling. **Brand colours are the variables at the very top.** |
| `js/courses.js` | **All course fees and details** |
| `js/site.js` | **Phone, email, address, logo path, social links**, plus the shared header and footer |
| `js/main.js`, `home.js`, `courses-page.js`, `course-detail.js`, `contact.js` | Page behaviour (you normally do not edit these) |
| `assets/` | Logo, favicon, illustrations, social-share image |
| `sitemap.xml`, `robots.txt` | For search engines |
| `tests/` | Optional automated tests (not needed to run the site) |

## 3. Edit course fees and details – `js/courses.js`

Open `js/courses.js` in any text editor (Notepad is fine). Each course is one block:

```js
{
  id: "python-programming",          // unique, lower-case, no spaces (used in the web address)
  title: "Python Programming",
  category: "programming",           // programming | web | social | embedded | systems | security
  fee: 3500,                         // AED – numbers only, no commas, no quotes
  weeks: 8, hours: 48, durationLabel: "8 weeks · 48 hours",
  level: "Beginner",                 // Beginner | Intermediate | Advanced
  mode: "Hybrid",                    // Classroom | Online | Hybrid
  batches: [BATCH_EVENING, BATCH_WEEKEND],   // batch timings (edit the times at the top of the file)
  featured: true,                    // true = shown on the Home page
  short: "...", long: "...",         // descriptions
  syllabus: [ m("Module title", "topic", "topic", "topic"), ... ],
  outcomes: [...], prerequisites: [...], certificate: CERT_LINE
}
```

* **Change a fee:** change the number after `fee:`. The website shows it as "AED 3,500" automatically.
* **Add a course:** copy a whole `{ ... },` block, paste it before the final `]`, give it a new unique `id`.
* **Remove a course:** delete its whole `{ ... },` block.
* **Batch timings:** the four sample timings are at the top of the file (`BATCH_MORNING`, `BATCH_EVENING`, `BATCH_WEEKEND`, `BATCH_ONLINE`). They are **samples – please set your real timings.**
* After adding or removing a course, also update `sitemap.xml` (one `<url>` line per course) if you want search engines to find it.
* Keep every comma and quotation mark exactly as in the examples. If a page goes blank, a comma or quote is usually missing in this file.

## 4. Change logo, phone, email, colours

* **Logo:** replace `assets/logo.svg` with your real logo file (same name), **or** save your logo in `assets/` and change `logo: "assets/logo.svg"` at the top of `js/site.js`. Also replace `assets/favicon.svg`, `assets/favicon.png` (32×32), `assets/apple-touch-icon.png` (180×180) and `assets/logo.png` if you want the browser tab icon to match. The logo mark is shown next to the text "Future Code".
* **Phone, WhatsApp, email, address, website, map link, social links:** edit the `SITE` block at the top of `js/site.js`. This updates the header, footer, floating WhatsApp button and the enquiry form messages.
  The Contact page, the Home page call-to-action and the SEO data (the `application/ld+json` block in `index.html`) also contain the phone/email as plain text – use search-and-replace for `+971 56 771 9331`, `971567719331` and `Futurecodeeducationaluae@gmail.com` across the `.html` files if they ever change.
* **Colours:** edit the variables at the top of `css/styles.css` (`--navy-900`, `--blue-600`, `--gold-500`, …). Keep dark text on the gold buttons and white text on blue ones so they stay readable.
* **Website address:** pages, sitemap and social-share tags use `https://futurecodeeducation.ae/`. If your final address differs, search-and-replace it in the `.html` files, `sitemap.xml` and `robots.txt`.

## 5. How the enquiry form works

There is no server. When someone submits the Contact form, it checks the fields (UAE phone format, email, required fields), then **opens WhatsApp with the enquiry already typed** to +971 56 771 9331 and shows a thank-you message. A "Send by email instead" link is also provided. You receive enquiries in WhatsApp / email, not in a database.

## 6. Run the tests (optional)

Requires [Node.js](https://nodejs.org) 18+. The site itself never needs this.

```bash
cd tests
npm install
npx playwright install chromium     # downloads the test browser (one time)
npx playwright test --trace off     # runs all tests on file:// and a local server
npm run lighthouse                  # optional: Lighthouse scores
```

Screenshots of every page are written to `tests/screenshots/`.

## 7. Put the website online

Upload the **contents of this folder** (everything except `tests/`) to any static host:

* **cPanel / shared hosting:** File Manager → `public_html` → Upload (or unzip there).
* **Netlify:** drag and drop the folder onto netlify.com/drop.
* **GitHub Pages, Cloudflare Pages, Vercel:** point to the folder; no build command is needed.

Then set the 404 page in your host (cPanel: *Error Pages*; Netlify: it uses `404.html` automatically).

## 8. Placeholders to replace before launch

1. **Logo** – `assets/logo.svg` (and favicon/PNG versions) is a simple placeholder mark.
2. **Testimonials** – 3 sample quotes on the Home page (`index.html`, section "testimonials"). Replace with real feedback or delete the section.
3. **Statistics** – "500+ learners trained" and "10+ expert trainers" on the Home page are sample numbers (see the comment above `id="stats"`). "16 courses" and "7 licensed activities" are real.
4. **Trainer profiles** – 3 sample cards on `about.html` ("Trainer Name"). Add real names or delete the section.
5. **Social media links** – Facebook and Instagram are set in `js/site.js` (`social: {...}`). LinkedIn and YouTube are hidden until you add a URL there.
6. **Map** – the Contact page has a map placeholder with an "Open in Google Maps" link; see the comment in `contact.html` to embed a live map.
7. **Batch timings** – sample times at the top of `js/courses.js`.
8. **Course details** – fees come from your list; syllabi, durations and outcomes are drafts written for this site, so please review them with your trainers.
9. **Share image** – `assets/og-image.png` (the picture shown when the link is shared) uses the placeholder logo.
