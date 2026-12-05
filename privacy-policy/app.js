(function () {
  // ---- Settings ----
  var CONTACT_EMAIL = "gamesappstudio@gmail.com";
  var LAST_UPDATED = "2026-12-05";            // YYYY-MM-DD

  var LANGS = [
    ["en", "English"], ["hi", "हिन्दी"], ["es", "Español"], ["fr", "Français"], ["de", "Deutsch"],
    ["pt-BR", "Português (Brasil)"], ["ru", "Русский"], ["zh-Hans", "简体中文"], ["zh-Hant", "繁體中文"],
    ["ja", "日本語"], ["ko", "한국어"], ["ar", "العربية"], ["it", "Italiano"], ["tr", "Türkçe"], ["id", "Bahasa Indonesia"]
  ];
  var RTL = { ar: true };
  var PARTNERS = [
    ["Google AdMob", "https://policies.google.com/privacy"],
    ["Unity Ads & Unity Analytics", "https://unity.com/legal/privacy-policy"],
    ["Google Firebase (Analytics, Authentication)", "https://firebase.google.com/support/privacy"],
    ["Apple App Store", "https://www.apple.com/legal/privacy/"],
    ["Google Play", "https://policies.google.com/privacy"]
  ];

  // Map any browser language tag to one of ours
  function match(tag) {
    if (!tag) return null;
    var t = String(tag).toLowerCase().replace("_", "-");
    if (t.indexOf("zh") === 0) {
      if (/hant|-tw|-hk|-mo/.test(t)) return "zh-Hant";
      return "zh-Hans";
    }
    if (t.indexOf("pt") === 0) return "pt-BR";
    if (t === "in" || t.indexOf("in-") === 0) return "id"; // old Indonesian code
    var base = t.split("-")[0];
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0].toLowerCase() === base) return LANGS[i][0];
    return null;
  }

  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    var m = match(q);
    if (m) return m;
    try { m = match(localStorage.getItem("pp-lang")); if (m) return m; } catch (e) {}
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
    for (var i = 0; i < list.length; i++) { m = match(list[i]); if (m) return m; }
    return "en";
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ul(items) { return "<ul>" + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }

  function render(code) {
    var T = window.PP_I18N[code] || window.PP_I18N.en;
    var date;
    try {
      date = new Intl.DateTimeFormat(code, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
        .format(new Date(LAST_UPDATED + "T00:00:00Z"));
    } catch (e) { date = LAST_UPDATED; }

    var partners = "<ul>" + PARTNERS.map(function (p) {
      return '<li><a href="' + p[1] + '" target="_blank" rel="noopener">' + esc(p[0]) + "</a></li>";
    }).join("") + "</ul>";

    var mail = '<p class="contact"><a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + "</a></p>";

    var html =
      "<h1>" + esc(T.title) + "</h1>" +
      '<p class="updated">' + esc(T.updated) + " " + esc(date) + "</p>" +
      "<p>" + esc(T.intro) + "</p>" +
      "<h2>" + esc(T.h1) + "</h2>" + ul(T.c1) +
      "<h2>" + esc(T.h2) + "</h2>" + ul(T.c2) +
      "<h2>" + esc(T.h3) + "</h2><p>" + esc(T.p3) + "</p>" + partners +
      "<h2>" + esc(T.h4) + "</h2><p>" + esc(T.p4) + "</p>" +
      "<h2>" + esc(T.h5) + "</h2><p>" + esc(T.p5) + "</p>" +
      "<h2>" + esc(T.h6) + "</h2><p>" + esc(T.p6) + "</p>" +
      "<h2>" + esc(T.h7) + "</h2><p>" + esc(T.p7) + "</p>" +
      "<h2>" + esc(T.h8) + "</h2><p>" + esc(T.p8) + "</p>" +
      "<h2>" + esc(T.h9) + "</h2><p>" + esc(T.p9) + "</p>" +
      "<h2>" + esc(T.h10) + "</h2><p>" + esc(T.p10) + "</p>" +
      "<h2>" + esc(T.h11) + "</h2><p>" + esc(T.p11) + "</p>" + mail +
      (code === "en" ? "" : '<p class="note">' + esc(T.note) + "</p>");

    document.getElementById("doc").innerHTML = html;
    document.documentElement.lang = code;
    document.documentElement.dir = RTL[code] ? "rtl" : "ltr";
    document.title = T.title + " – Games App Studio";
    document.getElementById("langLabel").textContent = T.lang;
    document.getElementById("lang").value = code;
  }

  var sel = document.getElementById("lang");
  LANGS.forEach(function (l) {
    var o = document.createElement("option"); o.value = l[0]; o.textContent = l[1]; sel.appendChild(o);
  });
  sel.addEventListener("change", function () {
    try { localStorage.setItem("pp-lang", sel.value); } catch (e) {}
    var u = new URL(location.href); u.searchParams.set("lang", sel.value); history.replaceState(null, "", u);
    render(sel.value);
  });
  render(pick());
})();
