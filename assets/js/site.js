/* =========================================================
   Sri Siganduru Chowdeshwari Devi Astrology — page behaviour
   Text for all 5 languages lives in i18n.js (loaded first).
   No inline scripts: the page CSP only allows these files.
   ========================================================= */
(function () {
  "use strict";

  var WA = "917026555667";                       // Guruji's WhatsApp (country code + number)
  var BASE_MSG = "Hello Guruji, I need help with my problem";
  var waLink = function (text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); };
  var LANG_KEYS = Object.keys(window.LANGS);     // en, kn, te, ml, hi
  var lang = "en";
  var T = function (k) { return (window.I18N[lang] && window.I18N[lang][k]) || window.I18N.en[k] || ""; };

  // stop other sites from showing this page inside a frame
  if (window.top !== window.self) { window.top.location = window.self.location; }

  /* ---------- icons for the 16 problem cards (same order as LISTS.problems) ---------- */
  var ICONS = [
    "M24 40S8 30 8 18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22z",
    "M17 30a9 9 0 1 0 0-.1M31 30a9 9 0 1 0 0-.1M24 6l3 5h-6z",
    "M24 8a16 16 0 1 0 0 32 16 16 0 0 0 0-32zm0 7v9l6 4",
    "M16 18a5 5 0 1 0 0-.1M32 18a5 5 0 1 0 0-.1M8 38c0-6 3.6-10 8-10s8 4 8 10M24 38c0-6 3.6-10 8-10s8 4 8 10",
    "M24 40S8 30 8 18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22zM24 16l-3 8 6 4-3 8",
    "M10 24h28M18 16l-8 8 8 8M30 16l8 8-8 8",
    "M8 18h32v20H8zM18 18v-5h12v5M8 27h32",
    "M8 38h32M12 38V26m8 12V20m8 18V28m8 10V14",
    "M24 8a16 16 0 1 0 0 32 16 16 0 0 0 0-32zm5 10h-8a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6h-9M24 14v4m0 12v4",
    "M8 22 24 9l16 13M12 19v19h24V19M20 38v-9h8v9",
    "M24 40S8 30 8 18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22zM14 24h6l2-4 4 8 2-4h6",
    "M24 14a5 5 0 1 0 0-.1M16 40c0-7 3.6-12 8-12s8 5 8 12M12 26l6-2m18 2-6-2",
    "M24 10a14 14 0 1 0 0 28 14 14 0 0 0 0-28zM6 30c8 4 28 4 36-6",
    "M24 6 10 12v10c0 9 6 16 14 20 8-4 14-11 14-20V12z",
    "M24 6v36M6 24h36M24 6l4 8h-8zM12 12l24 24M36 12 12 36",
    "M24 8a16 16 0 1 0 0 32 16 16 0 0 0 0-32zM24 8v32M8 24h32M13 13l22 22M35 13 13 35"
  ];
  var SIGNS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var SIGN_EN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];

  /* ---------- build the language-dependent lists ---------- */
  var io;                                         // reveal observer (set below)
  var watch = function (el) { if (io) io.observe(el); else el.classList.add("is-in"); };

  function buildLists() {
    var L = window.LISTS;

    // ticker (text twice for a seamless loop)
    var tk = document.getElementById("ticker");
    var items = L.ticker[lang] || L.ticker.en;
    tk.innerHTML = "";
    items.concat(items).forEach(function (t) { var s = document.createElement("span"); s.textContent = t; tk.appendChild(s); });

    // concern dropdown (value stays English)
    var sel = document.getElementById("fConcern"), keep = sel.value;
    var col = 1 + LANG_KEYS.indexOf(lang);
    sel.innerHTML = "";
    var first = document.createElement("option"); first.value = ""; first.textContent = T("f_select"); sel.appendChild(first);
    L.concerns.forEach(function (c) { var o = document.createElement("option"); o.value = c[0]; o.textContent = c[col] || c[1]; sel.appendChild(o); });
    sel.value = keep;

    // problem cards
    var grid = document.getElementById("probGrid");
    grid.innerHTML = "";
    L.problems.forEach(function (p, i) {
      var txt = p[1][lang] || p[1].en;
      var a = document.createElement("a");
      a.className = "reveal";
      a.style.transitionDelay = (i % 4) * 70 + "ms";
      a.href = waLink(BASE_MSG + ": " + p[0]);
      a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="' + ICONS[i] + '"/></svg><span><b></b><small></small></span>';
      a.querySelector("b").textContent = txt[0];
      a.querySelector("small").textContent = txt[1];
      grid.appendChild(a); watch(a);
    });

    // rashi tiles
    var zod = document.getElementById("zodGrid");
    zod.innerHTML = "";
    SIGNS.forEach(function (sym, i) {
      var a = document.createElement("a");
      a.className = "reveal";
      a.style.transitionDelay = (i % 6) * 60 + "ms";
      a.href = waLink(BASE_MSG + ". My rashi is " + L.rashi.en[i] + " (" + SIGN_EN[i] + ").");
      a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = "<i>" + sym + "︎</i><b></b><small></small>";
      a.querySelector("b").textContent = (L.rashi[lang] || L.rashi.en)[i];
      a.querySelector("small").textContent = lang === "en" ? SIGN_EN[i] : L.rashi.en[i];
      zod.appendChild(a); watch(a);
    });
  }

  /* ---------- apply a language to the whole page ---------- */
  function setLang(l) {
    lang = LANG_KEYS.indexOf(l) > -1 ? l : "en";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = T(el.dataset.i18n);
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.placeholder = T(el.dataset.i18nPh); });
    document.getElementById("langNow").textContent = window.LANGS[lang];
    document.querySelectorAll("#langMenu [data-lang]").forEach(function (b) { b.classList.toggle("is-on", b.dataset.lang === lang); });
    buildLists();
    try { localStorage.setItem("ssc-lang", lang); } catch (e) { /* private mode */ }
  }

  /* ---------- language menu ---------- */
  var langBox = document.getElementById("lang"), langBtn = document.getElementById("langBtn");
  var closeLang = function () { langBox.classList.remove("is-open"); langBtn.setAttribute("aria-expanded", "false"); };
  langBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = langBox.classList.toggle("is-open");
    langBtn.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll("#langMenu [data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      setLang(b.dataset.lang); closeLang();
      var u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u);
    });
  });
  document.addEventListener("click", closeLang);

  /* ---------- header + mobile menu ---------- */
  var hdr = document.getElementById("hdr");
  var onScroll = function () { hdr.classList.toggle("is-solid", window.scrollY > 10); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var burger = document.getElementById("burger"), nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- reveal on scroll + counters ---------- */
  var countUp = function (el) {
    var end = +el.dataset.count, t0 = null;
    var step = function (t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      var c = en.target.querySelector("[data-count]");
      if (c) countUp(c);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  /* ---------- start in the saved / requested language ---------- */
  var saved = null;
  try { saved = localStorage.getItem("ssc-lang"); } catch (e) { /* ignore */ }
  setLang(new URLSearchParams(location.search).get("lang") || saved || "en");

  /* ---------- service "Book now" pre-selects the concern ---------- */
  var form = document.getElementById("bookForm");
  document.querySelectorAll("[data-concern]").forEach(function (a) {
    a.addEventListener("click", function () { form.elements.concern.value = a.dataset.concern; });
  });

  /* ---------- booking form -> WhatsApp (message in English) ---------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ["name", "phone", "concern"].forEach(function (k) {
      var bad = !f[k].value.trim() || (k === "phone" && f[k].value.replace(/\D/g, "").length < 10);
      f[k].classList.toggle("is-bad", bad);
      if (bad) ok = false;
    });
    var note = document.getElementById("formNote");
    if (!ok) { note.textContent = T("f_err"); return; }
    var lines = [
      BASE_MSG + ".",
      "Name: " + f.name.value.trim(),
      "Mobile: " + f.phone.value.trim(),
      "Concern: " + f.concern.value,
      "Consult by: " + form.querySelector("input[name=mode]:checked").value,
      "Nearest office: " + f.office.value,
      "Language: " + window.LANGS[lang]
    ];
    if (f.dob.value) lines.push("Date of birth: " + f.dob.value);
    if (f.tob.value) lines.push("Time of birth: " + f.tob.value);
    note.textContent = T("f_open");
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });

  /* ---------- certificate viewer ---------- */
  var lb = document.getElementById("lb"), lbImg = document.getElementById("lbImg");
  var close = function () { lb.hidden = true; lbImg.removeAttribute("src"); };
  document.querySelectorAll(".cert").forEach(function (b) {
    b.addEventListener("click", function () {
      lbImg.src = b.dataset.full; lbImg.alt = b.querySelector("img").alt; lb.hidden = false;
      document.getElementById("lbX").focus();
    });
  });
  lb.addEventListener("click", function (e) { if (e.target !== lbImg) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) { close(); closeLang(); } });

  document.getElementById("yr").textContent = new Date().getFullYear();
})();
