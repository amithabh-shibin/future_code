/* =====================================================================
   SHARED BEHAVIOURS: sticky header, mobile menu, scroll-reveal,
   counters, accordions. Works on every page (no modules, file:// safe).
   ===================================================================== */
(function () {
  "use strict";
  var FC = (window.FC = window.FC || {});
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  FC.reduceMotion = reduceMotion;

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById("siteHeader");
  if (header) {
    var ticking = false;
    var update = function () { header.classList.toggle("scrolled", window.scrollY > 8); ticking = false; };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 920) setOpen(false); });
  }

  /* ---------- Scroll reveal (fade + slide up, staggered) ---------- */
  var io = null;
  if ("IntersectionObserver" in window && !reduceMotion) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  }
  /** Call again after injecting new .reveal elements with JS */
  FC.reveal = function (root) {
    var items = (root || document).querySelectorAll(".reveal:not(.in)");
    items.forEach(function (el) {
      if (!el.hasAttribute("data-rv")) {
        el.setAttribute("data-rv", "1");
        var idx = 0, sib = el.previousElementSibling;
        while (sib && idx < 8) { if (sib.classList.contains("reveal")) idx++; sib = sib.previousElementSibling; }
        el.style.setProperty("--i", Math.min(idx, 6));
      }
      if (io) io.observe(el); else el.classList.add("in");
    });
  };

  /* ---------- Counters (count up when scrolled into view) ---------- */
  FC.initCounters = function () {
    var els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    var run = function (el) {
      var target = parseFloat(el.getAttribute("data-count")) || 0;
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduceMotion) { el.textContent = FC.num(target) + suffix; return; }
      var start = null, dur = 1600;
      var step = function (t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = FC.num(Math.round(target * eased)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); cio.unobserve(en.target); } });
      }, { threshold: 0.4 });
      els.forEach(function (el) { cio.observe(el); });
    } else {
      els.forEach(run);
    }
  };

  /* ---------- Accordions (FAQ, syllabus) ---------- */
  FC.accordion = function (root) {
    (root || document).querySelectorAll(".acc__item").forEach(function (item) {
      if (item.__accReady) return;
      item.__accReady = true;
      var btn = item.querySelector(".acc__btn");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var open = !item.classList.contains("open");
        item.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  };
  /** Build one accordion item (used for the syllabus) */
  FC.accItem = function (uid, titleHtml, contentHtml, open) {
    return '<div class="acc__item' + (open ? " open" : "") + '">' +
      '<h3 class="acc__h"><button class="acc__btn" type="button" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="' + uid + '-p" id="' + uid + '-b">' +
      "<span>" + titleHtml + "</span>" + FC.ico("chevron-down") + "</button></h3>" +
      '<div class="acc__panel" id="' + uid + '-p" role="region" aria-labelledby="' + uid + '-b"><div><div class="acc__content">' + contentHtml + "</div></div></div></div>";
  };

  /* ---------- Init ---------- */
  FC.fillIcons(document);
  FC.reveal(document);
  FC.accordion(document);
  FC.initCounters();
})();
