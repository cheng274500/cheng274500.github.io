(function () {
  // 1. Theme persistence (default: dark, matches clean academic charcoal aesthetic)
  var STORAGE_KEY = "sc_academic_theme";
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {}

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
      btn.title = theme === "light" ? "Switch to dark mode" : "Switch to light mode";
      btn.innerHTML = theme === "light"
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    }
  }

  applyTheme(saved || "dark");

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(saved || "dark");

    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (e) {}
      });
    }

    // 2. Publications filter pills (if present on publications.html)
    var filterBtns = document.querySelectorAll(".filter-btn");
    if (filterBtns.length) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-filter");
          filterBtns.forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");

          document.querySelectorAll(".pub-item").forEach(function (item) {
            var cats = (item.getAttribute("data-cat") || "").split(" ");
            if (target === "all" || cats.indexOf(target) !== -1) {
              item.classList.remove("hidden");
            } else {
              item.classList.add("hidden");
            }
          });

          // Hide empty subsections when filtering
          document.querySelectorAll(".pub-group").forEach(function (grp) {
            var visible = grp.querySelectorAll(".pub-item:not(.hidden)").length;
            grp.style.display = visible > 0 ? "" : "none";
          });
        });
      });
    }
  });
})();
