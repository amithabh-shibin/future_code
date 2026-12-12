/* =====================================================================
   HOME PAGE: category grid, featured courses, hero carousel, testimonials
   ===================================================================== */
(function () {
  "use strict";
  var FC = window.FC;
  var courses = window.COURSES || [];
  var cats = window.COURSE_CATEGORIES || [];

  /* ---------- Category grid ---------- */
  var catGrid = document.getElementById("catGrid");
  if (catGrid) {
    catGrid.innerHTML = cats.map(function (c) {
      var n = courses.filter(function (x) { return x.category === c.id; }).length;
      return '<a class="card cat-card reveal" href="courses.html?cat=' + encodeURIComponent(c.id) + '">' +
        '<span class="cat-card__icon">' + FC.ico(c.icon) + "</span>" +
        "<h3>" + FC.esc(c.title) + "</h3><p>" + FC.esc(c.blurb) + "</p>" +
        '<span class="cat-card__more">' + n + (n === 1 ? " course" : " courses") + " " + FC.ico("arrow-right") + "</span></a>";
    }).join("");
    FC.reveal(catGrid);
  }

  /* ---------- Featured courses ---------- */
  var fg = document.getElementById("featuredGrid");
  if (fg) {
    fg.innerHTML = courses.filter(function (c) { return c.featured; }).map(FC.courseCard).join("");
    FC.reveal(fg);
  }

  /* ---------- Stats: course count comes from the data file ---------- */
  var sc = document.getElementById("statCourses");
  if (sc && courses.length) { sc.setAttribute("data-count", courses.length); sc.textContent = courses.length; }

  /* ---------- Generic slider (used for hero and testimonials) ---------- */
  function Slider(o) {
    var n = o.slides.length, index = 0, timer = null;
    var state = { userPaused: !!FC.reduceMotion, hover: false, focus: false, hidden: false };
    var dots = [];

    function playing() { return o.interval && !state.userPaused && !state.hover && !state.focus && !state.hidden; }
    function schedule() {
      clearTimeout(timer);
      if (playing()) timer = setTimeout(function () { go(index + 1); }, o.interval);
    }
    function go(i) {
      index = (i + n) % n;
      o.track.style.transform = "translateX(" + (-index * 100) + "%)";
      o.slides.forEach(function (s, k) {
        var active = k === index;
        s.classList.toggle("is-active", active);
        if (active) s.removeAttribute("inert"); else s.setAttribute("inert", "");
        s.setAttribute("aria-hidden", active ? "false" : "true");
      });
      dots.forEach(function (d, k) { if (k === index) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
      schedule();
    }

    // dots
    if (o.dotsEl) {
      o.slides.forEach(function (_, k) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "dot"; b.setAttribute("aria-label", "Go to " + o.noun + " " + (k + 1));
        b.addEventListener("click", function () { go(k); });
        o.dotsEl.appendChild(b); dots.push(b);
      });
    }
    if (o.prev) o.prev.addEventListener("click", function () { go(index - 1); });
    if (o.next) o.next.addEventListener("click", function () { go(index + 1); });

    // pause / play button
    if (o.pauseBtn) {
      var setPauseUi = function () {
        o.pauseBtn.innerHTML = FC.ico(state.userPaused ? "play" : "pause");
        o.pauseBtn.setAttribute("aria-label", state.userPaused ? "Start automatic slide show" : "Pause automatic slide show");
        o.pauseBtn.setAttribute("aria-pressed", state.userPaused ? "true" : "false");
        o.track.setAttribute("aria-live", state.userPaused ? "polite" : "off");
      };
      o.pauseBtn.addEventListener("click", function () { state.userPaused = !state.userPaused; setPauseUi(); schedule(); });
      setPauseUi();
    }

    // pause on hover / keyboard focus / hidden tab
    o.root.addEventListener("mouseenter", function () { state.hover = true; schedule(); });
    o.root.addEventListener("mouseleave", function () { state.hover = false; schedule(); });
    o.root.addEventListener("focusin", function () { state.focus = true; schedule(); });
    o.root.addEventListener("focusout", function () { state.focus = false; schedule(); });
    document.addEventListener("visibilitychange", function () { state.hidden = document.hidden; schedule(); });

    // keyboard arrows
    o.root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { go(index - 1); } else if (e.key === "ArrowRight") { go(index + 1); }
    });

    // swipe (touch / pen pointer events)
    var sx = 0, sy = 0, tracking = false;
    var swipeEl = o.swipeEl || o.root;
    swipeEl.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse") return;
      tracking = true; sx = e.clientX; sy = e.clientY;
    });
    swipeEl.addEventListener("pointerup", function (e) {
      if (!tracking) return; tracking = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
    });
    swipeEl.addEventListener("pointercancel", function () { tracking = false; });

    go(0);
    return { go: go };
  }

  /* ---------- Hero carousel ---------- */
  var hero = document.getElementById("heroCarousel");
  if (hero) {
    var controls = document.createElement("div");
    controls.className = "carousel__controls";
    controls.innerHTML = '<div class="container"><div class="carousel__dots" role="group" aria-label="Choose slide"></div>' +
      '<div class="carousel__btns">' +
      '<button class="icon-btn" type="button" data-act="prev" aria-label="Previous slide">' + FC.ico("arrow-left") + "</button>" +
      '<button class="icon-btn" type="button" data-act="pause"></button>' +
      '<button class="icon-btn" type="button" data-act="next" aria-label="Next slide">' + FC.ico("arrow-right") + "</button></div></div>";
    hero.appendChild(controls);
    Slider({
      root: hero, swipeEl: hero.querySelector(".carousel__viewport"),
      track: document.getElementById("heroTrack"),
      slides: Array.prototype.slice.call(hero.querySelectorAll(".slide")),
      dotsEl: controls.querySelector(".carousel__dots"),
      prev: controls.querySelector('[data-act="prev"]'),
      next: controls.querySelector('[data-act="next"]'),
      pauseBtn: controls.querySelector('[data-act="pause"]'),
      interval: 6500, noun: "slide"
    });
  }

  /* ---------- Testimonials slider ---------- */
  var testi = document.getElementById("testi");
  if (testi) {
    Slider({
      root: testi, track: document.getElementById("testiTrack"),
      slides: Array.prototype.slice.call(testi.querySelectorAll(".testi__item")),
      dotsEl: document.getElementById("testiDots"),
      prev: document.getElementById("testiPrev"), next: document.getElementById("testiNext"),
      interval: FC.reduceMotion ? 0 : 7000, noun: "testimonial"
    });
  }
})();
