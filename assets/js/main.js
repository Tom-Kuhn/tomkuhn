/* ==========================================================================
   Formal Precision — Progressive Client Enhancements
   - Two-state Light/Dark toggle synced with color-scheme & theme-color metas
   - Native <dialog> mobile navigation drawer
   - Expand all / Collapse all controls for career <details> disclosures
   - Automatic full-expansion of <details> during CV printing
   - Keyboard accessibility for scrollable code blocks + Cmd/Ctrl+K shortcut
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "color-scheme";
  var colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');
  var themeToggle = document.getElementById("theme-toggle");

  function getStoredScheme() {
    try {
      var val = localStorage.getItem(STORAGE_KEY);
      return val === "light" || val === "dark" ? val : null;
    } catch (e) {
      return null;
    }
  }

  function applyColorScheme(value) {
    var scheme = value === "dark" ? "dark" : "light";
    if (colorSchemeMeta) {
      colorSchemeMeta.content = scheme;
    }
    if (themeColorMeta) {
      themeColorMeta.content = scheme === "dark" ? "#0D100F" : "#FAFBF9";
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(scheme === "dark"));
    }
  }

  /* Sync initial aria-pressed state */
  applyColorScheme(getStoredScheme() || (colorSchemeMeta ? colorSchemeMeta.content : "light"));

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = (colorSchemeMeta && colorSchemeMeta.content === "dark") ? "dark" : "light";
      var target = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch (e) {}
      applyColorScheme(target);
    });
  }

  /* Keep theme synced across open tabs */
  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) {
      applyColorScheme(event.newValue || "light");
    }
  });

  /* ── Native <dialog> mobile navigation drawer ── */
  var drawer = document.getElementById("mobile-drawer");
  var openBtn = document.getElementById("mobile-menu-open");
  var closeBtn = document.getElementById("mobile-menu-close");

  if (drawer && openBtn && typeof drawer.showModal === "function") {
    openBtn.addEventListener("click", function () {
      drawer.showModal();
      openBtn.setAttribute("aria-expanded", "true");
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        drawer.close();
      });
    }

    drawer.addEventListener("click", function (event) {
      if (event.target === drawer) {
        var rect = drawer.getBoundingClientRect();
        var outside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;
        if (outside) drawer.close();
      }
    });

    drawer.addEventListener("close", function () {
      openBtn.setAttribute("aria-expanded", "false");
    });
  }

  /* ── Career Ledger: Expand all / Collapse all per employer ── */
  document.querySelectorAll("[data-toggle-group]").forEach(function (button) {
    var groupId = button.getAttribute("data-toggle-group");
    var container = document.getElementById(groupId);
    if (!container) return;

    function syncButtonState() {
      var items = container.querySelectorAll("details.role-disclosure");
      var allOpen = items.length > 0 && Array.prototype.every.call(items, function (el) {
        return el.open;
      });
      button.setAttribute("aria-expanded", String(allOpen));
    }

    button.addEventListener("click", function () {
      var expand = button.getAttribute("aria-expanded") !== "true";
      container.querySelectorAll("details.role-disclosure").forEach(function (el) {
        el.open = expand;
      });
      syncButtonState();
    });

    container.addEventListener(
      "toggle",
      function (event) {
        if (event.target && event.target.matches("details.role-disclosure")) {
          syncButtonState();
        }
      },
      true
    );

    syncButtonState();
  });

  /* ── Print CV: ensure every career role <details> expands when printing ── */
  var printSnapshots = [];

  window.addEventListener("beforeprint", function () {
    printSnapshots = [];
    document.querySelectorAll("details.role-disclosure").forEach(function (el) {
      printSnapshots.push({ el: el, wasOpen: el.open });
      el.open = true;
    });
  });

  window.addEventListener("afterprint", function () {
    printSnapshots.forEach(function (item) {
      item.el.open = item.wasOpen;
    });
    printSnapshots = [];
  });

  document.querySelectorAll("[data-print-cv]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });

  /* ── Accessible scrollable code blocks ── */
  document.querySelectorAll(".article-prose pre").forEach(function (pre) {
    if (!pre.hasAttribute("tabindex")) {
      pre.setAttribute("tabindex", "0");
      pre.setAttribute("role", "region");
      pre.setAttribute("aria-label", "Code example");
    }
  });

  /* ── Global Cmd/Ctrl+K shortcut to open or focus Search ── */
  document.addEventListener("keydown", function (event) {
    var isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
    if (!isCmdK) return;

    var searchInput = document.getElementById("search-input");
    if (searchInput) {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else {
      event.preventDefault();
      window.location.href = "/search/";
    }
  });
})();
