/* =====================================================================
   COURSE DETAIL PAGE  (course.html?id=python-programming)
   ===================================================================== */
(function () {
  "use strict";
  var FC = window.FC;
  var courses = window.COURSES || [];
  var id = new URLSearchParams(location.search).get("id");
  var course = courses.filter(function (c) { return c.id === id; })[0];
  var hero = document.getElementById("courseHero");
  var root = document.getElementById("courseRoot");

  function setMeta(title, desc) {
    document.title = title;
    var m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute("content", desc);
    var og = document.querySelector('meta[property="og:title"]'); if (og) og.setAttribute("content", title);
  }

  /* ---------- Invalid or missing id: friendly message ---------- */
  if (!course) {
    setMeta("Course not found | Future Code", "This course could not be found. Browse all Future Code courses.");
    hero.innerHTML = '<div class="container"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="courses.html">Courses</a></nav><h1>Course not found</h1></div>';
    root.innerHTML = '<div class="not-found"><div class="big" aria-hidden="true">?</div><h2>Sorry, we could not find that course</h2>' +
      "<p>The link may be old or mistyped. You can browse all of our courses, or message us and we will help you find the right one.</p>" +
      '<p><a class="btn btn--blue" href="courses.html">Browse all courses</a> <a class="btn btn--gold" href="contact.html#enquiry">Contact us</a></p></div>';
    return;
  }

  /* ---------- Page title, hero ---------- */
  setMeta(course.title + " | Future Code, Dubai", course.short + " Fee: " + FC.aed(course.fee) + ", " + course.durationLabel + ".");
  hero.innerHTML = '<div class="container">' +
    '<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="courses.html">Courses</a><span aria-hidden="true">/</span><span>' + FC.esc(course.title) + "</span></nav>" +
    '<span class="eyebrow">' + FC.esc(FC.categoryName(course.category)) + "</span>" +
    "<h1>" + FC.esc(course.title) + "</h1><p>" + FC.esc(course.short) + "</p>" +
    '<dl class="facts">' +
    '<div class="fact"><dt>Fee</dt><dd>' + FC.aed(course.fee) + "</dd></div>" +
    '<div class="fact"><dt>Duration</dt><dd>' + FC.esc(course.durationLabel) + "</dd></div>" +
    '<div class="fact"><dt>Level</dt><dd>' + FC.esc(course.level) + "</dd></div>" +
    '<div class="fact"><dt>Mode</dt><dd>' + FC.esc(course.mode) + "</dd></div></dl></div>";

  /* ---------- Structured data for this course ---------- */
  var ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "Course", name: course.title, description: course.long,
    provider: { "@type": "EducationalOrganization", name: SITE.name, sameAs: "https://" + SITE.website + "/" },
    offers: { "@type": "Offer", price: course.fee, priceCurrency: "AED", category: "Paid" }
  });
  document.head.appendChild(ld);

  /* ---------- Body ---------- */
  var tick = function (arr) { return '<ul class="tick-list">' + arr.map(function (t) { return "<li>" + FC.ico("check-circle") + "<span>" + FC.esc(t) + "</span></li>"; }).join("") + "</ul>"; };
  var syllabus = course.syllabus.map(function (mod, i) {
    var title = '<span class="mod-n">' + (i + 1) + "</span>" + FC.esc(mod.title);
    var body = "<ul>" + mod.topics.map(function (t) { return "<li>" + FC.esc(t) + "</li>"; }).join("") + "</ul>";
    return FC.accItem("mod" + i, title, body, i === 0);
  }).join("");

  var batchRadios = course.batches.map(function (b, i) {
    return '<label class="radio"><input type="radio" name="batch" value="' + FC.esc(b) + '"' + (i === 0 ? " checked" : "") + "><span>" + FC.esc(b) + "</span></label>";
  }).join("");

  root.innerHTML = '<div class="detail">' +
    "<div>" +
    "<h2>Overview</h2><p>" + FC.esc(course.long) + "</p>" +
    "<h2>What you will learn</h2>" + tick(course.outcomes) +
    "<h2>Syllabus</h2><p>" + course.syllabus.length + " modules · " + FC.esc(course.durationLabel) + '</p><div class="acc acc--left mods">' + syllabus + "</div>" +
    "<h2>Requirements</h2>" + tick(course.prerequisites) +
    "<h2>Certificate</h2>" + '<div class="cert">' + FC.ico("award") + "<p>" + FC.esc(course.certificate) + "</p></div>" +
    "</div>" +
    '<aside class="side-panel" aria-label="Enroll or enquire">' +
    '<div class="fee"><small>Course fee</small>' + FC.aed(course.fee) + "</div>" +
    '<form id="batchForm" onsubmit="return false"><fieldset><legend>Choose a batch</legend>' + batchRadios + "</fieldset></form>" +
    '<a class="btn btn--gold btn--block" id="enrollBtn" href="#" target="_blank" rel="noopener">Enroll Now on WhatsApp</a>' +
    '<a class="btn btn--blue btn--block" id="enquireBtn" href="#">Send an enquiry</a>' +
    '<a class="btn btn--outline btn--block" href="tel:' + SITE.phoneTel + '">' + FC.ico("phone") + " Call " + SITE.phoneDisplay + "</a>" +
    '<p class="small">Fees are indicative. Contact us for the latest fee, batches and group discounts.</p>' +
    "</aside></div>";

  FC.accordion(root);

  /* enroll / enquire links follow the selected batch */
  function updateLinks() {
    var sel = root.querySelector('input[name="batch"]:checked');
    var batch = sel ? sel.value : course.batches[0];
    var msg = "Hello Future Code, I would like to enroll in " + course.title + " (" + FC.aed(course.fee) + "). Preferred batch: " + batch + ". Please share the next start date.";
    document.getElementById("enrollBtn").href = FC.waLink(msg);
    document.getElementById("enquireBtn").href = "contact.html?course=" + encodeURIComponent(course.id) + "&batch=" + encodeURIComponent(batch) + "#enquiry";
  }
  root.addEventListener("change", function (e) { if (e.target.name === "batch") updateLinks(); });
  updateLinks();

  /* ---------- Related courses (same category first, then others) ---------- */
  var same = courses.filter(function (c) { return c.category === course.category && c.id !== course.id; });
  var others = courses.filter(function (c) { return c.category !== course.category; });
  var related = same.concat(others).slice(0, 3);
  var rg = document.getElementById("relatedGrid");
  rg.innerHTML = related.map(FC.courseCard).join("");
  document.getElementById("relatedSection").hidden = false;
  FC.reveal(rg);
})();
