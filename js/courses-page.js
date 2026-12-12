/* =====================================================================
   COURSES PAGE: category tabs, search, sort, results count, empty state
   ===================================================================== */
(function () {
  "use strict";
  var FC = window.FC;
  var courses = window.COURSES || [];
  var cats = window.COURSE_CATEGORIES || [];
  var grid = document.getElementById("courseGrid");
  var tabsEl = document.getElementById("tabs");
  var qEl = document.getElementById("q");
  var sortEl = document.getElementById("sort");
  var countEl = document.getElementById("resultsCount");
  var emptyEl = document.getElementById("emptyState");
  var state = { cat: "all", q: "", sort: "recommended" };

  // read ?cat=...&q=... from the URL
  var params = new URLSearchParams(location.search);
  if (params.get("cat") && (params.get("cat") === "all" || cats.some(function (c) { return c.id === params.get("cat"); }))) state.cat = params.get("cat");
  if (params.get("q")) { state.q = params.get("q"); qEl.value = state.q; }
  if (params.get("sort")) { sortEl.value = params.get("sort"); state.sort = sortEl.value || "recommended"; }

  function buildTabs() {
    var all = [{ id: "all", title: "All courses" }].concat(cats);
    tabsEl.innerHTML = all.map(function (c) {
      var n = c.id === "all" ? courses.length : courses.filter(function (x) { return x.category === c.id; }).length;
      return '<button type="button" class="tab" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + FC.esc(c.title) + '<span class="count">(' + n + ")</span></button>";
    }).join("");
  }

  function matches(c) {
    if (state.cat !== "all" && c.category !== state.cat) return false;
    var q = state.q.trim().toLowerCase();
    if (!q) return true;
    var hay = [c.title, c.short, c.level, c.mode, FC.categoryName(c.category)].concat(c.syllabus.map(function (s) { return s.title; })).join(" ").toLowerCase();
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function sorted(list) {
    var l = list.slice();
    switch (state.sort) {
      case "price-asc": l.sort(function (a, b) { return a.fee - b.fee; }); break;
      case "price-desc": l.sort(function (a, b) { return b.fee - a.fee; }); break;
      case "duration-asc": l.sort(function (a, b) { return a.hours - b.hours; }); break;
      case "duration-desc": l.sort(function (a, b) { return b.hours - a.hours; }); break;
      case "name": l.sort(function (a, b) { return a.title.localeCompare(b.title); }); break;
    }
    return l;
  }

  function syncUrl() {
    try {
      var p = new URLSearchParams();
      if (state.cat !== "all") p.set("cat", state.cat);
      if (state.q.trim()) p.set("q", state.q.trim());
      if (state.sort !== "recommended") p.set("sort", state.sort);
      var s = p.toString();
      history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
    } catch (e) { /* some browsers block this on file:// – harmless */ }
  }

  function render(initial) {
    var list = sorted(courses.filter(matches));
    grid.innerHTML = list.map(FC.courseCard).join("");
    FC.reveal(grid);
    emptyEl.hidden = list.length > 0;
    grid.hidden = list.length === 0;
    var catLabel = state.cat === "all" ? "" : " in " + FC.categoryName(state.cat);
    countEl.innerHTML = "Showing <strong>" + list.length + "</strong> of " + courses.length + " courses" + FC.esc(catLabel) + (state.q.trim() ? ' for "' + FC.esc(state.q.trim()) + '"' : "");
    tabsEl.querySelectorAll(".tab").forEach(function (t) { t.setAttribute("aria-pressed", String(t.getAttribute("data-cat") === state.cat)); });
    if (!initial) syncUrl();
  }

  tabsEl.addEventListener("click", function (e) {
    var b = e.target.closest(".tab"); if (!b) return;
    state.cat = b.getAttribute("data-cat"); render();
  });
  qEl.addEventListener("input", function () { state.q = qEl.value; render(); });
  sortEl.addEventListener("change", function () { state.sort = sortEl.value; render(); });
  document.getElementById("clearFilters").addEventListener("click", function () {
    state = { cat: "all", q: "", sort: "recommended" }; qEl.value = ""; sortEl.value = "recommended"; render(); qEl.focus();
  });

  buildTabs();
  render(true);
})();
