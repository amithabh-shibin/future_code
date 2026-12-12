/* =====================================================================
   CONTACT PAGE: enquiry form validation -> opens WhatsApp with a prefilled
   message (no backend needed) + "email instead" fallback.
   ===================================================================== */
(function () {
  "use strict";
  var FC = window.FC;
  var form = document.getElementById("enquiryForm");
  if (!form) return;
  var f = {
    name: document.getElementById("name"), phone: document.getElementById("phone"), email: document.getElementById("email"),
    course: document.getElementById("course"), batch: document.getElementById("batch"), message: document.getElementById("message")
  };

  /* Course dropdown comes from js/courses.js */
  var opts = '<option value="">Select a course…</option>';
  (window.COURSE_CATEGORIES || []).forEach(function (cat) {
    opts += '<optgroup label="' + FC.esc(cat.title) + '">' +
      (window.COURSES || []).filter(function (c) { return c.category === cat.id; })
        .map(function (c) { return '<option value="' + FC.esc(c.id) + '">' + FC.esc(c.title) + " (" + FC.aed(c.fee) + ")</option>"; }).join("") + "</optgroup>";
  });
  opts += '<option value="guidance">Not sure yet – I need guidance</option>';
  f.course.innerHTML = opts;

  /* Prefill from course page: contact.html?course=ID&batch=TEXT */
  var qs = new URLSearchParams(location.search);
  if (qs.get("course")) f.course.value = qs.get("course");
  if (f.course.value !== qs.get("course")) f.course.value = "";
  var wantBatch = (qs.get("batch") || "").split("·")[0].trim();
  if (wantBatch) Array.prototype.forEach.call(f.batch.options, function (o) { if (o.value === wantBatch) f.batch.value = o.value; });

  /* ---------- validation ---------- */
  // UAE numbers: optional +971 / 00971 / 971 / 0, then mobile 50,52,54,55,56,58 + 7 digits, or landline area code 2,3,4,6,7,9 + 7 digits
  var UAE_PHONE = /^(?:\+971|00971|971|0)?(?:5[024568]\d{7}|[234679]\d{7})$/;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function cleanPhone(v) { return v.replace(/[\s\-().]/g, ""); }

  var rules = {
    name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your full name."; },
    phone: function (v) {
      if (!v.trim()) return "Please enter your phone number.";
      return UAE_PHONE.test(cleanPhone(v)) ? "" : "Enter a valid UAE number, for example +971 56 771 9331 or 056 771 9331.";
    },
    email: function (v) {
      if (!v.trim()) return "Please enter your email address.";
      return EMAIL.test(v.trim()) ? "" : "Enter a valid email address, for example name@example.com.";
    },
    course: function (v) { return v ? "" : "Please choose a course or select “Not sure yet”."; }
  };
  function check(key) {
    var el = f[key], msg = rules[key](el.value);
    document.getElementById(key + "-err").textContent = msg;
    if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
    return !msg;
  }
  Object.keys(rules).forEach(function (k) {
    f[k].addEventListener("blur", function () { check(k); });
    f[k].addEventListener("input", function () { if (f[k].getAttribute("aria-invalid")) check(k); });
  });

  /* ---------- message builders ---------- */
  function courseLabel() {
    if (f.course.value === "guidance") return "Not sure yet – need guidance";
    var c = (window.COURSES || []).filter(function (x) { return x.id === f.course.value; })[0];
    return c ? c.title + " (" + FC.aed(c.fee) + ")" : "Not selected";
  }
  function bodyText() {
    return "Hello Future Code, I would like to enquire about a course.\n" +
      "Name: " + f.name.value.trim() + "\n" +
      "Phone: " + f.phone.value.trim() + "\n" +
      "Email: " + f.email.value.trim() + "\n" +
      "Course: " + courseLabel() + "\n" +
      "Preferred batch: " + f.batch.value + "\n" +
      "Message: " + (f.message.value.trim() || "-");
  }
  function mailHref() {
    var subject = "Course enquiry – " + courseLabel();
    return "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyText());
  }
  var mailLink = document.getElementById("mailInstead");
  function refreshMail() { mailLink.href = mailHref(); }
  form.addEventListener("input", refreshMail);
  form.addEventListener("change", refreshMail);
  refreshMail();

  /* ---------- submit ---------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true, firstBad = null;
    Object.keys(rules).forEach(function (k) { if (!check(k)) { ok = false; if (!firstBad) firstBad = f[k]; } });
    if (!ok) { firstBad.focus(); return; }

    var url = FC.waLink(bodyText());
    document.getElementById("waAgain").href = url;
    document.getElementById("mailAfter").href = mailHref();
    document.getElementById("successTitle").textContent = "Thank you, " + f.name.value.trim().split(/\s+/)[0] + "!";
    document.getElementById("formWrap").hidden = true;
    var sw = document.getElementById("successWrap");
    sw.hidden = false;
    document.getElementById("successTitle").focus();
    try { window.open(url, "_blank", "noopener"); } catch (err) { /* user can use the button */ }
  });

  document.getElementById("resetForm").addEventListener("click", function () {
    form.reset(); refreshMail();
    Object.keys(rules).forEach(function (k) { f[k].removeAttribute("aria-invalid"); document.getElementById(k + "-err").textContent = ""; });
    document.getElementById("successWrap").hidden = true;
    document.getElementById("formWrap").hidden = false;
    f.name.focus();
  });
})();
