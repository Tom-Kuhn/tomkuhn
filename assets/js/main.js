/* ==========================================================================
   Formal Precision — Progressive Client Enhancements
   - Two-state WCAG AAA theme toggle synced with <meta name="color-scheme">
   - Native <dialog> mobile navigation drawer
   - Expand all / Collapse all controls for career <details> disclosures
   - Automatic full-expansion of <details> during CV printing
   - Keyboard accessibility for scrollable code blocks + '/' search shortcut
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "color-scheme";
  var colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');

  function getSystemScheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getStoredScheme() {
    try {
      var val = localStorage.getItem(STORAGE_KEY);
      return val === "light" || val === "dark" ? val : null;
    } catch (e) {
      return null;
    }
  }

  function applyColorScheme(value) {
    if (!colorSchemeMeta) return;
    colorSchemeMeta.content = value === "light" || value === "dark" ? value : "light dark";
  }

  /* Two-state toggle: switches to opposite of currently rendered scheme;
     removes stored override when returning to current system preference. */
  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var system = getSystemScheme();
      var current = getStoredScheme() || system;
      var target = current === "dark" ? "light" : "dark";

      if (target === system) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (e) {}
        applyColorScheme("light dark");
      } else {
        try {
          localStorage.setItem(STORAGE_KEY, target);
        } catch (e) {}
        applyColorScheme(target);
      }
    });
  }

  /* Keep theme synced across open tabs */
  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) {
      applyColorScheme(event.newValue);
    }
  });

  /* ── Native <dialog> mobile navigation drawer ── */
  var drawer = document.getElementById("mobile-drawer");
  var openBtn = document.getElementById("mobile-menu-open");
  var closeBtn = document.getElementById("mobile-menu-close");
  var drawerPanel = drawer ? drawer.querySelector(".mobile-drawer-panel") : null;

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

  /* ── Keyboard shortcut: '/' or Cmd/Ctrl+K to open or focus Search ── */
  document.addEventListener("keydown", function (event) {
    var active = document.activeElement;
    var inEditable =
      active &&
      (active.tagName === "INPUT" ||
        active.tagName === "TEXTAREA" ||
        active.tagName === "SELECT" ||
        active.isContentEditable);

    var isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
    var isSlash = !event.metaKey && !event.ctrlKey && !event.altKey && event.key === "/";

    if (!isCmdK && !(isSlash && !inEditable)) return;

    var searchInput = document.getElementById("search-input");
    if (searchInput) {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if (isCmdK) {
      event.preventDefault();
      window.location.href = "/search/";
    }
  });
})();
