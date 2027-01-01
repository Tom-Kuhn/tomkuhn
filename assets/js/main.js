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

  /* Support Command Palette Print CV action navigated from subpages (/?print=cv) */
  if (window.location.search.indexOf("print=cv") !== -1) {
    var printParams = new URLSearchParams(window.location.search);
    if (printParams.get("print") === "cv") {
      if (window.history && window.history.replaceState) {
        printParams.delete("print");
        var cleanSearch = printParams.toString();
        window.history.replaceState(null, "", window.location.pathname + (cleanSearch ? "?" + cleanSearch : "") + window.location.hash);
      }
      setTimeout(function () { window.print(); }, 180);
    }
  }

  /* Auto-open collapsed role disclosure when navigated via #role-* hash */
  function openHashRoleDisclosure() {
    var hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    var target = document.getElementById(hash.slice(1));
    if (target && target.matches("details.role-disclosure") && !target.open) {
      cancelRoleAnimation(target);
      target.open = true;
      syncAllToggleButtons();
    }
  }
  openHashRoleDisclosure();
  window.addEventListener("hashchange", openHashRoleDisclosure);

  /* ── Accessible scrollable code blocks ── */
  document.querySelectorAll(".article-prose pre").forEach(function (pre) {
    if (!pre.hasAttribute("tabindex")) {
      pre.setAttribute("tabindex", "0");
      pre.setAttribute("role", "region");
      pre.setAttribute("aria-label", "Code example");
    }
  });

  /* ── Scrolled header depth cue ── */
  var siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    var syncHeaderScroll = function () {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", syncHeaderScroll, { passive: true });
    syncHeaderScroll();
  }

  /* ── Interactive Architectural Blueprints on /work/ ── */
  document.querySelectorAll(".bp-interactive").forEach(function (fig) {
    var nodeBtns = fig.querySelectorAll("[data-bp-node]");
    var svgNodes = fig.querySelectorAll(".bp-node[data-node]");
    var readoutTag = fig.querySelector(".bp-readout-tag");
    var readoutText = fig.querySelector(".bp-readout-text");

    function setActiveNode(nodeId) {
      fig.setAttribute("data-active-node", nodeId);
      nodeBtns.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-bp-node") === nodeId));
      });
      var activeBtn = fig.querySelector('[data-bp-node="' + nodeId + '"]');
      if (!activeBtn || !readoutTag || !readoutText) return;
      var code = activeBtn.getAttribute("data-node-code") || "";
      var label = activeBtn.getAttribute("data-node-label") || "";
      readoutTag.textContent = code + " · " + label;
      readoutText.textContent = activeBtn.getAttribute("data-node-detail") || "";
    }

    nodeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setActiveNode(btn.getAttribute("data-bp-node"));
      });
    });

    svgNodes.forEach(function (g) {
      g.addEventListener("click", function () {
        setActiveNode(g.getAttribute("data-node"));
      });
    });
  });

  /* ── Deterministic scroll spy helper (measures live sticky bars) ── */
  function attachScrollSpy(targets, links, attrName) {
    if (!targets.length || !links.length) return;
    var clickLockId = null;
    var clickLockTimer = null;

    function setActive(id) {
      links.forEach(function (link) {
        if (link.getAttribute(attrName) === id) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function getStickyOffset() {
      var header = document.querySelector(".site-header");
      var subnav = document.querySelector(".work-jump-bar");
      var h = header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0;
      var s = subnav && getComputedStyle(subnav).position === "sticky" ? subnav.offsetHeight : 0;
      return h + s + 52;
    }

    function syncActive() {
      if (clickLockId) {
        setActive(clickLockId);
        return;
      }
      var offsetPx = getStickyOffset();
      var activeId = targets[0].id;
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        activeId = targets[targets.length - 1].id;
      } else {
        for (var i = 0; i < targets.length; i++) {
          if (targets[i].getBoundingClientRect().top <= offsetPx) {
            activeId = targets[i].id;
          }
        }
      }
      setActive(activeId);
    }

    window.addEventListener("scroll", syncActive, { passive: true });
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        clickLockId = link.getAttribute(attrName);
        setActive(clickLockId);
        if (clickLockTimer) clearTimeout(clickLockTimer);
        clickLockTimer = setTimeout(function () { clickLockId = null; }, 650);
      });
    });
    syncActive();
  }

  /* ── Case-study & profile jump bar active scroll spy ── */
  var workJumpLinks = Array.prototype.slice.call(document.querySelectorAll(".work-jump-link[data-jump-target]"));
  if (workJumpLinks.length > 0) {
    var workTargets = workJumpLinks
      .map(function (l) { return document.getElementById(l.getAttribute("data-jump-target")); })
      .filter(Boolean);
    attachScrollSpy(workTargets, workJumpLinks, "data-jump-target");
  }

  /* ── Essay "On this page" TOC builder & active section spy ── */
  var articleToc = document.getElementById("article-toc");
  if (articleToc) {
    var proseHeadings = Array.prototype.slice.call(document.querySelectorAll(".article-prose h2[id]"));
    var tocList = articleToc.querySelector(".article-toc-list");
    if (proseHeadings.length >= 2 && tocList) {
      var tocLinks = [];
      proseHeadings.forEach(function (heading, idx) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + heading.id;
        a.className = "article-toc-link";
        a.textContent = heading.textContent.trim();
        a.setAttribute("data-toc-target", heading.id);
        if (idx === 0) a.setAttribute("aria-current", "location");
        li.appendChild(a);
        tocList.appendChild(li);
        tocLinks.push(a);
      });
      articleToc.hidden = false;
      attachScrollSpy(proseHeadings, tocLinks, "data-toc-target");
    }
  }

  /* ── Instant Cmd/Ctrl+K Command Palette (<dialog id="command-palette">, WAI-ARIA combobox) ── */
  var cmdDialog = document.getElementById("command-palette");
  var cmdInput = document.getElementById("cmd-input");
  var cmdResults = document.getElementById("cmd-results");
  var cmdEmpty = document.getElementById("cmd-empty");
  var cmdStatus = document.getElementById("cmd-status");
  var cmdClose = document.getElementById("cmd-close");
  var cmdDataEl = document.getElementById("cmd-index-data");
  var cmdItems = [];
  var cmdActiveIndex = 0;
  var cmdCurrentMatches = [];

  if (cmdDataEl) {
    try {
      cmdItems = JSON.parse(cmdDataEl.textContent || "[]");
    } catch (e) {
      cmdItems = [];
    }
  }

  function escapeCmdHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncCmdActiveDescendant() {
    if (!cmdInput) return;
    if (cmdCurrentMatches.length > 0 && cmdActiveIndex >= 0 && cmdActiveIndex < cmdCurrentMatches.length) {
      cmdInput.setAttribute("aria-activedescendant", "cmd-opt-" + cmdActiveIndex);
      cmdInput.setAttribute("aria-expanded", "true");
    } else {
      cmdInput.removeAttribute("aria-activedescendant");
      cmdInput.setAttribute("aria-expanded", "false");
    }
  }

  function renderCmdResults(rawQuery) {
    if (!cmdResults) return;
    var q = (rawQuery || "").trim().toLowerCase();
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];

    var matches;
    if (!terms.length) {
      matches = cmdItems.filter(function (it) {
        return it.group === "Quick actions" || it.group === "Selected work" || it.group === "Essays";
      });
    } else {
      matches = cmdItems
        .map(function (it) {
          var title = (it.title || "").toLowerCase();
          var meta = (it.meta || "").toLowerCase();
          var kw = (it.keywords || "").toLowerCase();
          var score = 0;
          for (var i = 0; i < terms.length; i++) {
            var t = terms[i];
            if (title.indexOf(t) === -1 && meta.indexOf(t) === -1 && kw.indexOf(t) === -1) return null;
            if (title.indexOf(t) !== -1) score += 10;
            if (meta.indexOf(t) !== -1) score += 4;
            if (kw.indexOf(t) !== -1) score += 2;
          }
          return { item: it, score: score };
        })
        .filter(Boolean)
        .sort(function (a, b) { return b.score - a.score; })
        .slice(0, 14)
        .map(function (entry) { return entry.item; });
    }

    cmdCurrentMatches = matches;
    cmdActiveIndex = 0;

    if (!matches.length) {
      cmdResults.innerHTML = "";
      cmdResults.hidden = true;
      if (cmdEmpty) {
        cmdEmpty.textContent = 'No matching pages, roles, or actions for "' + rawQuery + '".';
        cmdEmpty.hidden = false;
      }
      if (cmdStatus) cmdStatus.textContent = "No results found.";
      syncCmdActiveDescendant();
      return;
    }

    cmdResults.hidden = false;
    if (cmdEmpty) cmdEmpty.hidden = true;

    var html = "";
    var lastGroup = "";
    matches.forEach(function (item, idx) {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        html += '<li class="cmd-group-heading" role="presentation">' + escapeCmdHtml(item.group) + "</li>";
      }
      var selected = idx === 0 ? "true" : "false";
      html += '<li role="presentation"><button type="button" id="cmd-opt-' + idx + '" class="cmd-option" role="option" tabindex="-1" data-cmd-idx="' + idx + '" aria-selected="' + selected + '">';
      html += '<span class="cmd-option-title">' + escapeCmdHtml(item.title) + "</span>";
      html += '<span class="cmd-option-meta">' + escapeCmdHtml(item.meta || "") + "</span>";
      html += "</button></li>";
    });
    cmdResults.innerHTML = html;
    if (cmdStatus) {
      cmdStatus.textContent = matches.length + " option" + (matches.length === 1 ? "" : "s") + " available.";
    }
    syncCmdActiveDescendant();
  }

  function updateCmdSelection(nextIdx, scrollIntoView) {
    if (!cmdCurrentMatches.length) return;
    cmdActiveIndex = (nextIdx + cmdCurrentMatches.length) % cmdCurrentMatches.length;
    var opts = cmdResults.querySelectorAll(".cmd-option");
    opts.forEach(function (opt, idx) {
      var isSel = idx === cmdActiveIndex;
      opt.setAttribute("aria-selected", String(isSel));
      if (isSel && scrollIntoView !== false) opt.scrollIntoView({ block: "nearest" });
    });
    syncCmdActiveDescendant();
  }

  function executeCmdItem(item) {
    if (!item) return;
    if (cmdDialog && cmdDialog.open) cmdDialog.close();
    if (item.action === "toggle-theme" && themeToggle) {
      themeToggle.click();
      return;
    }
    if (item.action === "print-cv") {
      if (window.location.pathname === "/" || window.location.pathname === "/index.html") {
        setTimeout(function () { window.print(); }, 60);
      } else if (item.url) {
        window.location.href = item.url;
      }
      return;
    }
    if (item.url) {
      window.location.href = item.url;
    }
  }

  function openCmdPalette() {
    if (!cmdDialog || typeof cmdDialog.showModal !== "function") {
      window.location.href = "/search/";
      return;
    }
    if (cmdDialog.open) return;
    if (cmdInput) cmdInput.value = "";
    renderCmdResults("");
    cmdDialog.showModal();
    if (cmdInput) cmdInput.focus();
  }

  if (cmdDialog && typeof cmdDialog.showModal === "function") {
    if (cmdClose) {
      cmdClose.addEventListener("click", function () { cmdDialog.close(); });
    }

    cmdDialog.addEventListener("click", function (event) {
      if (event.target === cmdDialog) {
        var rect = cmdDialog.getBoundingClientRect();
        var outside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;
        if (outside) cmdDialog.close();
      }
    });

    if (cmdInput) {
      cmdInput.addEventListener("input", function () {
        renderCmdResults(cmdInput.value);
      });

      cmdInput.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          updateCmdSelection(cmdActiveIndex + 1, true);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          updateCmdSelection(cmdActiveIndex - 1, true);
        } else if (event.key === "Home") {
          event.preventDefault();
          updateCmdSelection(0, true);
        } else if (event.key === "End") {
          event.preventDefault();
          updateCmdSelection(cmdCurrentMatches.length - 1, true);
        } else if (event.key === "Enter") {
          event.preventDefault();
          executeCmdItem(cmdCurrentMatches[cmdActiveIndex]);
        }
      });
    }

    if (cmdResults) {
      cmdResults.addEventListener("mousemove", function (event) {
        var btn = event.target.closest(".cmd-option[data-cmd-idx]");
        if (!btn) return;
        var idx = Number(btn.getAttribute("data-cmd-idx"));
        if (idx !== cmdActiveIndex) {
          updateCmdSelection(idx, false);
        }
      });

      cmdResults.addEventListener("click", function (event) {
        var btn = event.target.closest(".cmd-option[data-cmd-idx]");
        if (!btn) return;
        executeCmdItem(cmdCurrentMatches[Number(btn.getAttribute("data-cmd-idx"))]);
      });
    }

    /* Progressive header Search icon opens Command Palette on standard left-click */
    var headerSearchLink = document.querySelector('.site-header a.header-icon-btn[href*="/search/"]');
    if (headerSearchLink) {
      if (!document.getElementById("search-input")) {
        headerSearchLink.setAttribute("aria-haspopup", "dialog");
      }
      headerSearchLink.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        var pageSearch = document.getElementById("search-input");
        if (pageSearch) {
          event.preventDefault();
          pageSearch.focus();
          pageSearch.select();
          return;
        }
        event.preventDefault();
        openCmdPalette();
      });
    }
  }

  /* ── Global Cmd/Ctrl+K shortcut to open Command Palette (or focus /search/) ── */
  document.addEventListener("keydown", function (event) {
    var isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
    if (!isCmdK) return;

    var searchInput = document.getElementById("search-input");
    if (searchInput) {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if (cmdDialog && typeof cmdDialog.showModal === "function") {
      event.preventDefault();
      if (cmdDialog.open) {
        cmdDialog.close();
      } else {
        openCmdPalette();
      }
    } else {
      event.preventDefault();
      window.location.href = "/search/";
    }
  });
})();
