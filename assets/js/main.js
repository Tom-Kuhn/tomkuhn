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
  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');
  var themeToggle = document.getElementById("theme-toggle");
  var themeTransitionTimer = null;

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
      themeColorMeta.content = scheme === "dark" ? "#1C1D21" : "#F8F9FB";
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
      if (!reducedMotionQuery.matches) {
        document.documentElement.classList.add("theme-transitioning");
        if (themeTransitionTimer) clearTimeout(themeTransitionTimer);
        themeTransitionTimer = setTimeout(function () {
          document.documentElement.classList.remove("theme-transitioning");
          themeTransitionTimer = null;
        }, 240);
      }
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

  /* ── Career Ledger: Smooth, interruptible <details> expand/collapse + Expand all ── */
  var ROLE_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";
  var roleStateMap = new WeakMap();

  function cancelRoleAnimation(details) {
    var st = roleStateMap.get(details);
    if (!st) return;
    if (st.boxAnim) st.boxAnim.cancel();
    if (st.contentAnim) st.contentAnim.cancel();
    roleStateMap.delete(details);
    details.classList.remove("is-animating");
    details.removeAttribute("data-state");
    details.style.height = "";
  }

  function isRoleEffectivelyOpen(details) {
    var st = roleStateMap.get(details);
    if (st) return st.targetOpen;
    return details.open;
  }

  function setRoleOpen(details, targetOpen, onDone) {
    var summary = details.querySelector(":scope > summary");
    var content = details.querySelector(":scope > .role-bullets");
    var prefersReduced = reducedMotionQuery.matches || typeof details.animate !== "function";

    if (!summary || !content || prefersReduced) {
      cancelRoleAnimation(details);
      details.open = targetOpen;
      if (onDone) onDone();
      return;
    }

    var currentHeight = details.offsetHeight;
    var borderY = details.offsetHeight - details.clientHeight;
    cancelRoleAnimation(details);

    if (targetOpen) {
      details.open = true;
      var endHeight = details.offsetHeight;
      details.style.height = currentHeight + "px";
      details.classList.add("is-animating");
      details.setAttribute("data-state", "opening");

      var boxAnim = details.animate(
        { height: [currentHeight + "px", endHeight + "px"] },
        { duration: 280, easing: ROLE_EASING }
      );
      var contentAnim = content.animate(
        [
          { opacity: 0, transform: "translateY(-4px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 240, easing: ROLE_EASING }
      );

      roleStateMap.set(details, { boxAnim: boxAnim, contentAnim: contentAnim, targetOpen: true });

      boxAnim.onfinish = function () {
        roleStateMap.delete(details);
        details.classList.remove("is-animating");
        details.removeAttribute("data-state");
        details.style.height = "";
        if (onDone) onDone();
      };
    } else {
      var closedHeight = summary.offsetHeight + borderY;
      details.classList.add("is-animating");
      details.setAttribute("data-state", "closing");

      var closeBoxAnim = details.animate(
        { height: [currentHeight + "px", closedHeight + "px"] },
        { duration: 210, easing: ROLE_EASING }
      );
      var closeContentAnim = content.animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(-4px)" }
        ],
        { duration: 150, easing: ROLE_EASING, fill: "forwards" }
      );

      roleStateMap.set(details, { boxAnim: closeBoxAnim, contentAnim: closeContentAnim, targetOpen: false });

      closeBoxAnim.onfinish = function () {
        closeContentAnim.cancel();
        roleStateMap.delete(details);
        details.open = false;
        details.classList.remove("is-animating");
        details.removeAttribute("data-state");
        details.style.height = "";
        if (onDone) onDone();
      };
    }
  }

  var toggleSyncCallbacks = [];

  function syncAllToggleButtons() {
    toggleSyncCallbacks.forEach(function (fn) { fn(); });
  }

  document.querySelectorAll("details.role-disclosure > summary.role-summary").forEach(function (summary) {
    summary.addEventListener("click", function (event) {
      if (reducedMotionQuery.matches || typeof summary.parentElement.animate !== "function") return;
      event.preventDefault();
      var details = summary.parentElement;
      var nextOpen = !isRoleEffectivelyOpen(details);
      setRoleOpen(details, nextOpen, syncAllToggleButtons);
      syncAllToggleButtons();
    });
  });

  document.querySelectorAll("[data-toggle-group]").forEach(function (button) {
    var groupId = button.getAttribute("data-toggle-group");
    var container = document.getElementById(groupId);
    if (!container) return;

    function syncButtonState() {
      var items = container.querySelectorAll("details.role-disclosure");
      var allOpen = items.length > 0 && Array.prototype.every.call(items, function (el) {
        return isRoleEffectivelyOpen(el);
      });
      button.setAttribute("aria-expanded", String(allOpen));
    }

    toggleSyncCallbacks.push(syncButtonState);

    button.addEventListener("click", function () {
      var expand = button.getAttribute("aria-expanded") !== "true";
      container.querySelectorAll("details.role-disclosure").forEach(function (el) {
        if (isRoleEffectivelyOpen(el) !== expand) {
          setRoleOpen(el, expand, syncButtonState);
        }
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

  /* ── Print CV: ensure every career role <details> expands cleanly when printing ── */
  var printSnapshots = [];

  window.addEventListener("beforeprint", function () {
    printSnapshots = [];
    document.querySelectorAll("details.role-disclosure").forEach(function (el) {
      cancelRoleAnimation(el);
      printSnapshots.push({ el: el, wasOpen: el.open });
      el.open = true;
    });
  });

  window.addEventListener("afterprint", function () {
    printSnapshots.forEach(function (item) {
      cancelRoleAnimation(item.el);
      item.el.open = item.wasOpen;
    });
    printSnapshots = [];
    syncAllToggleButtons();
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
