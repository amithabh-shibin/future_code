/* =====================================================================
   SITE SETTINGS + SHARED HEADER / FOOTER + HELPERS
   Loaded on every page. Plain script (no modules) so it works from file://

   >>> EDIT YOUR CONTACT DETAILS, LOGO PATH AND SOCIAL LINKS BELOW <<<
   ===================================================================== */
window.SITE = {
  name: "Future Code Education & Training Computer Software L.L.C",
  short: "Future Code",
  tagline: "Education & Training · Computer Software L.L.C",

  // LOGO: change this one path to use your real logo (SVG or PNG).
  logo: "assets/logo.svg",

  phoneDisplay: "+971 56 771 9331",
  phoneTel: "+971567719331",          // used in tel: links
  whatsappNumber: "971567719331",     // digits only, used in wa.me links
  email: "Futurecodeeducationaluae@gmail.com",
  website: "futurecodeeducation.ae",
  addressLines: [
    "Office No. D-71, Al Muhairibi Building 202,",
    "Opposite Pak Darbar, 15 2nd Street,",
    "Al Garhoud, Dubai, UAE"
  ],
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Al+Muhairibi+Building+Al+Garhoud+Dubai+UAE",

  // SOCIAL LINKS: paste your full page URLs. Icons with an empty URL are hidden.
  social: {
    facebook: "https://www.facebook.com/share/1Mq98HfpwY/",
    instagram: "https://www.instagram.com/futurecode_education?utm_source=qr&dmpr=eXVocnB6MDNlNjVl",
    linkedin: "",   // add a URL to show the LinkedIn icon
    youtube: ""     // add a URL to show the YouTube icon
  },

  // The 7 licensed activities (shown in the footer; the About page has its own cards)
  licensed: [
    "Electronic Chips Programming",
    "Social Media Applications Development & Management",
    "Web Design",
    "Computer Systems & Communication",
    "Equipment Software Design",
    "Cyber Security Architecture",
    "Education & Training Computer Software"
  ]
};

/* ---------------------------------------------------------------------
   Icons (inline SVG, no external files). Use: FC.icon("phone")
   or put  <span class="ico" data-icon="phone"></span>  in any HTML.
   --------------------------------------------------------------------- */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var P = {
    "arrow-right": '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    "arrow-left": '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    "chevron-down": '<polyline points="6 9 12 15 18 9"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22 6 12 13 2 6"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    "trending-up": '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>',
    network: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><line x1="22" y1="10" x2="22" y2="16"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    pointer: '<path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="M13 13l6 6"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    whatsapp: '<path d="M3 21l1.65-4.86A9 9 0 1 1 8 19.4L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-.8.6c-.8-.4-1.5-1.1-1.9-1.9l.6-.8-1-2L9 9.5z"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    youtube: '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>'
  };

  var FC = (window.FC = window.FC || {});

  FC.icon = function (name) {
    var p = P[name] || P.check;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + p + "</svg>";
  };
  FC.ico = function (name) { return '<span class="ico">' + FC.icon(name) + "</span>"; };

  /** Fill every <span class="ico" data-icon="name"> inside root */
  FC.fillIcons = function (root) {
    (root || document).querySelectorAll("[data-icon]").forEach(function (el) {
      if (!el.firstChild) el.innerHTML = FC.icon(el.getAttribute("data-icon"));
    });
  };

  FC.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /** 9500 -> "9,500" */
  FC.num = function (n) { return Number(n).toLocaleString("en-US"); };
  /** Fee text, e.g. "AED 9,500" */
  FC.aed = function (n) { return "AED " + FC.num(n); };
  /** WhatsApp link with a prefilled message */
  FC.waLink = function (text) {
    return "https://wa.me/" + SITE.whatsappNumber + (text ? "?text=" + encodeURIComponent(text) : "");
  };
  FC.categoryName = function (id) {
    var c = (window.COURSE_CATEGORIES || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.title : id;
  };

  /** Course card HTML used on the home, courses and related-courses lists */
  FC.courseCard = function (c) {
    var url = "course.html?id=" + encodeURIComponent(c.id);
    var msg = "Hello Future Code, I would like to enroll in " + c.title + " (AED " + FC.num(c.fee) + "). Please share the next batch details.";
    return '<article class="card course-card reveal">' +
      '<div class="course-card__top"><span class="tag">' + FC.esc(FC.categoryName(c.category)) + "</span>" +
      '<h3><a href="' + url + '">' + FC.esc(c.title) + "</a></h3></div>" +
      '<div class="course-card__body"><p>' + FC.esc(c.short) + "</p>" +
      '<ul class="meta">' +
      "<li>" + FC.ico("clock") + FC.esc(c.durationLabel) + "</li>" +
      "<li>" + FC.ico("layers") + FC.esc(c.level) + "</li>" +
      "<li>" + FC.ico("monitor") + FC.esc(c.mode) + "</li></ul>" +
      '<div class="course-card__foot"><div class="fee"><small>Fee</small>' + FC.aed(c.fee) + "</div>" +
      '<div class="course-card__actions"><a class="btn btn--outline btn--sm" href="' + url + '" aria-label="View details: ' + FC.esc(c.title) + '">View Details</a>' +
      '<a class="btn btn--gold btn--sm" href="' + FC.waLink(msg) + '" target="_blank" rel="noopener" aria-label="Enroll now: ' + FC.esc(c.title) + '">Enroll Now</a></div></div>' +
      "</div></article>";
  };

  /* ------------------------- Header & footer ------------------------- */
  var page = document.body.getAttribute("data-page") || "";
  function navLink(href, label, key) {
    return '<li><a class="nav__link" href="' + href + '"' + (page === key ? ' aria-current="page"' : "") + ">" + label + "</a></li>";
  }

  var logoImg = '<img src="' + SITE.logo + '" alt="" width="50" height="50">';
  var brand = function (cls) {
    return '<a class="brand' + (cls ? " " + cls : "") + '" href="index.html">' + logoImg +
      '<span class="brand__text"><span class="brand__name">Future <span>Code</span></span>' +
      '<span class="brand__tag">' + FC.esc(SITE.tagline) + "</span></span></a>";
  };

  var headerHost = document.getElementById("site-header");
  if (headerHost) {
    headerHost.outerHTML =
      '<aside class="topbar" aria-label="Contact details"><div class="container"><div class="topbar__group">' +
      '<span>' + FC.ico("pin") + "Al Garhoud, Dubai, UAE</span>" +
      '<a href="mailto:' + SITE.email + '">' + FC.ico("mail") + SITE.email + "</a></div>" +
      '<div class="topbar__group"><a href="tel:' + SITE.phoneTel + '">' + FC.ico("phone") + SITE.phoneDisplay + "</a>" +
      '<a href="' + FC.waLink() + '" target="_blank" rel="noopener">' + FC.ico("whatsapp") + "WhatsApp</a></div></div></aside>" +
      '<header class="site-header" id="siteHeader"><div class="container">' + brand() +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mainNav" aria-label="Open menu"><span class="nav-toggle__bars"></span></button>' +
      '<nav class="nav" id="mainNav" aria-label="Main"><ul class="nav__list">' +
      navLink("index.html", "Home", "home") + navLink("courses.html", "Courses", "courses") +
      navLink("about.html", "About", "about") + navLink("contact.html", "Contact", "contact") +
      '</ul><a class="btn btn--gold btn--sm" href="contact.html#enquiry">Enroll Now</a></nav></div></header>';
  }

  var footerHost = document.getElementById("site-footer");
  if (footerHost) {
    var set = ["facebook", "instagram", "linkedin", "youtube"].filter(function (k) { return SITE.social[k]; });
    var socials = (set.length ? set : ["facebook", "instagram"]).map(function (k) {
      var label = k.charAt(0).toUpperCase() + k.slice(1);
      var url = SITE.social[k];
      return url
        ? '<a class="soc" href="' + FC.esc(url) + '" target="_blank" rel="noopener" aria-label="' + label + '">' + FC.ico(k) + "</a>"
        : '<span class="soc" role="img" aria-label="' + label + ' (link coming soon)">' + FC.ico(k) + "</span>";
    }).join("");
    footerHost.outerHTML =
      '<footer class="site-footer"><div class="container footer__grid">' +
      "<div>" + brand() +
      '<p class="footer__about">Practical, career-focused training in coding, web, cyber security, embedded systems and networking – taught in Dubai.</p>' +
      '<div class="socials">' + socials + "</div></div>" +
      '<div><h2>Quick links</h2><ul>' +
      '<li><a href="index.html">Home</a></li><li><a href="courses.html">All courses</a></li><li><a href="about.html">About us</a></li>' +
      '<li><a href="contact.html">Contact &amp; enquiry</a></li><li><a href="contact.html#enquiry">Enroll now</a></li></ul></div>' +
      '<div><h2>Licensed activities</h2><ul>' + SITE.licensed.map(function (l) { return "<li>" + FC.esc(l) + "</li>"; }).join("") + "</ul></div>" +
      '<div><h2>Visit &amp; contact</h2><ul class="contact-lines">' +
      "<li>" + FC.ico("pin") + "<address>" + SITE.addressLines.map(FC.esc).join("<br>") + '<br><a href="' + SITE.mapUrl + '" target="_blank" rel="noopener">View on map</a></address></li>' +
      '<li>' + FC.ico("phone") + '<a href="tel:' + SITE.phoneTel + '">' + SITE.phoneDisplay + "</a></li>" +
      '<li>' + FC.ico("whatsapp") + '<a href="' + FC.waLink() + '" target="_blank" rel="noopener">Chat on WhatsApp</a></li>' +
      '<li>' + FC.ico("mail") + '<a href="mailto:' + SITE.email + '">' + SITE.email + "</a></li></ul></div></div>" +
      '<div class="footer__bar"><div class="container"><span>&copy; ' + new Date().getFullYear() + " " + FC.esc(SITE.name) + ". All rights reserved.</span>" +
      "<span>" + SITE.website + "</span></div></div>" +
      '<a class="wa-float" href="' + FC.waLink("Hello Future Code, I would like to know more about your courses.") + '" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' + FC.ico("whatsapp") + "</a></footer>";
  }

  FC.fillIcons(document);
})();
