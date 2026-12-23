/* TKB Dev site scripts: navigation, filters, modal, changelog, support form. */

(function () {
  "use strict";

  const APP_DETAILS = {
    "pocket-pt": {
      name: "Pocket PT",
      platform: "Android (Kotlin / Jetpack Compose)",
      version: "v2.5.4 (Staging) · v2.5.3 (Play Closed Alpha)",
      packageId: "com.pts.fitness",
      privacyAnchor: "/privacy/pocket-pt",
      summary:
        "Local-first strength training and nutrition coach for lifters who want deterministic progression without cloud subscriptions or ad tracking.",
      highlights: [
        "Straight-set progression engine with RIR (2–3) and rest-cap verification.",
        "5-way live meal portion scaling (S 0.85×, M 1.0×, ML 1.15×, L 1.20×, XL 1.45×) with macro totals.",
        "1-click offline PDF export for training routines, daily meal plans, and grocery lists.",
        "2-month full free trial, then read-only plus export mode, with unlock passes via Google Play Billing.",
        "Health and workout storage stays on the device. No TKB Dev cloud sync or ad SDKs."
      ]
    },
    "super-notepad": {
      name: "Super Notepad",
      platform: "Windows 10 / 11 (.NET 8 WPF)",
      version: "Desktop Wave 3",
      packageId: "TKB.SuperNotepad",
      privacyAnchor: "/privacy#super-notepad",
      summary:
        "Multi-window note compiler and structured offline workspace for technical notes, checklists, tables, and local voice dictation.",
      highlights: [
        "Multi-pane tabbed editing with local full-text search and no cloud lock-in.",
        "Offline document compilation, structured sheet/table views, and dark-studio visual comfort.",
        "Optional local voice dictation with no external audio transmission.",
        "Plain-file local persistence so notes remain portable without proprietary servers."
      ]
    },
    "apex-deck": {
      name: "Apex Deck",
      platform: "Android (Reverse-Landscape Controller UI)",
      version: "Phase 2 (10-Core Bundle)",
      packageId: "com.tkbdev.apexdeck",
      privacyAnchor: "/privacy#apex-deck",
      summary:
        "Controller-first reverse-landscape emulation frontend and 10-core libretro host for USB-C handheld controllers and high-refresh Android displays.",
      highlights: [
        "10 bundled ARM64 libretro cores (PSP, PS2, N64, NES, GBA, PS1, SNES, NDS, Dreamcast) plus standalone Dolphin routing for GC/Wii.",
        "120Hz frame pacing with Android Dynamic Performance Framework (ADPF), 120Hz Black Frame Insertion (BFI), GLES 3.2 shaders, and HD texture support.",
        "Positional controller mapping, analog L2/R2 triggers, stick deadzone calibration, and auto-hiding touch overlays.",
        "Bring-your-own legally owned game backups. Ships with no copyrighted ROMs or BIOS files and full GPLv2/GPLv3 NOTICE attribution."
      ]
    },
    "wallpaper-matrix": {
      name: "Wallpaper Matrix",
      platform: "Windows 10 / 11 (Native Desktop)",
      version: "Desktop Release",
      packageId: "TKB.WallpaperMatrix",
      privacyAnchor: "/privacy#wallpaper-matrix",
      summary:
        "Low-overhead multi-monitor wallpaper manager for dark-mode workstations and high-resolution displays.",
      highlights: [
        "Per-monitor wallpaper assignment, aspect scaling, and scheduled rotation.",
        "No background telemetry, no browser-engine bloat, and a small idle GPU/RAM footprint.",
        "Supports local high-resolution PNG/WebP packs with dark-studio framing."
      ]
    },
    "file-sort": {
      name: "File Sort",
      platform: "Windows 10 / 11 (Smart Automation)",
      version: "Smart File Sort",
      packageId: "TKB.FileSort",
      privacyAnchor: "/privacy#file-sort",
      summary:
        "Local file-sorting utility with engineering guardrails that organize downloads and project drops without disturbing active codebases.",
      highlights: [
        "Rule-based categorization for documents, media, archives, installers, and CAD/Revit files.",
        "Exclusion guards protect hidden system files (desktop.ini), active Git repositories, and build/APK output directories.",
        "Dry-run preview and local audit logging before moving files."
      ]
    },
    "hk12-watch-bridge": {
      name: "HK12 Watch Companion",
      platform: "Android (BLE Companion)",
      version: "Commercial UI Release",
      packageId: "com.tkb.hk12",
      privacyAnchor: "/privacy/hk12",
      summary:
        "Ad-free, account-free Bluetooth Low Energy companion for HK12 Ultra smartwatches (410×494 display) with hardware write guards.",
      highlights: [
        "Direct phone-to-watch BLE data link (Nordic UART) without vendor cloud accounts or ad trackers.",
        "On-device step and heart-rate dashboard, local notification relay, weather sync, and watchface layout previews.",
        "Offline QuickJS micro-app packaging with CRC32-MPEG2 and MD5 verification and locked SifliWriteGuard controls.",
        "No firmware flashing. Built for companion telemetry and micro-app workflows."
      ]
    },
    "book-studio": {
      name: "Book Studio",
      platform: "Windows 10 / 11 (.NET 8 WPF)",
      version: "Desktop Studio",
      packageId: "TKB.BookStudio",
      privacyAnchor: "/privacy#book-studio",
      summary:
        "Offline manuscript and chapter studio for long-form writing, structured outlines, and local revision safety.",
      highlights: [
        "Chapter tree navigation, scene metadata, and word-count tracking stored in local project files.",
        "Dark-studio typography for extended writing sessions with no cloud subscription.",
        "Export pipelines for local archival and publication formatting."
      ]
    },
    "lu-tkb-hub": {
      name: "LU-TKB Hub",
      platform: "Windows and Android (Local AI Workspace)",
      version: "2026-12-22 Build",
      packageId: "com.tkb.lu / LU-TKB",
      privacyAnchor: "/privacy#lu-tkb-hub",
      summary:
        "Local-first AI workspace with 1-click Connect/Disconnect, VRAM handoff, task presets, and optional PIN/QR LAN pairing.",
      highlights: [
        "1-click Connect manages local model endpoints and GPU VRAM handoff with no manual port pickers.",
        "Three workflow presets: Quick Local, Spec and Build, and Full Review.",
        "Optional LAN Pair PIN/QR code (default off) links Android companion devices over the private local network.",
        "No paid API keys required. Runs against local inference servers on your own hardware."
      ]
    }
  };

  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
      });
    });
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const appCards = document.querySelectorAll("[data-app-card]");
  const appSearch = document.querySelector("[data-app-search]");
  const emptyState = document.querySelector("[data-empty-state]");

  let activeFilter = "all";

  function applyAppFilters() {
    if (!appCards.length) return;
    const query = appSearch ? appSearch.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    appCards.forEach(function (card) {
      const categories = (card.getAttribute("data-categories") || "").toLowerCase().split(/\s+/);
      const haystack = (card.getAttribute("data-search") || card.textContent || "").toLowerCase();
      const matchesCategory = activeFilter === "all" || categories.includes(activeFilter);
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCategory && matchesQuery;
      card.classList.toggle("is-hidden", !show);
      if (show) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle("is-visible", visibleCount === 0);
    }
  }

  if (filterButtons.length && appCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-filter") || "all";
        filterButtons.forEach(function (b) {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-pressed", String(isCurrent));
        });
        applyAppFilters();
      });
    });
  }

  if (appSearch) {
    appSearch.addEventListener("input", applyAppFilters);
  }

  const modalBackdrop = document.querySelector("[data-app-modal]");
  const modalTitle = document.querySelector("[data-modal-title]");
  const modalMeta = document.querySelector("[data-modal-meta]");
  const modalSummary = document.querySelector("[data-modal-summary]");
  const modalList = document.querySelector("[data-modal-list]");
  const modalPrivacyLink = document.querySelector("[data-modal-privacy]");
  const modalCloseButtons = document.querySelectorAll("[data-modal-close]");
  let lastFocusedTrigger = null;

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function openAppModal(appId, triggerEl) {
    const data = APP_DETAILS[appId];
    if (!data || !modalBackdrop) return;
    lastFocusedTrigger = triggerEl || null;
    modalTitle.textContent = data.name;
    modalMeta.textContent = data.platform + " · " + data.version + " · " + data.packageId;
    modalSummary.textContent = data.summary;
    modalList.innerHTML = "";
    data.highlights.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      modalList.appendChild(li);
    });
    if (modalPrivacyLink) {
      modalPrivacyLink.setAttribute("href", data.privacyAnchor);
    }
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modalBackdrop.querySelector("[data-modal-close]");
    if (closeBtn) closeBtn.focus();
  }

  document.querySelectorAll("[data-open-app]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openAppModal(btn.getAttribute("data-open-app"), btn);
    });
  });

  modalCloseButtons.forEach(function (btn) {
    btn.addEventListener("click", closeModal);
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (event) {
      if (event.target === modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modalBackdrop.hidden) {
        closeModal();
      }
    });
  }

  const releaseFilterBtns = document.querySelectorAll("[data-release-filter]");
  const releaseEntries = document.querySelectorAll("[data-release-entry]");
  if (releaseFilterBtns.length && releaseEntries.length) {
    releaseFilterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-release-filter") || "all";
        releaseFilterBtns.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        releaseEntries.forEach(function (entry) {
          const appSlug = entry.getAttribute("data-app") || "";
          const platform = entry.getAttribute("data-platform") || "";
          const show = target === "all" || appSlug === target || platform === target;
          entry.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  document.querySelectorAll("[data-accordion-trigger]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  const supportForm = document.querySelector("[data-support-form]");
  if (supportForm) {
    const previewEl = document.querySelector("[data-report-preview]");
    const copyBtn = document.querySelector("[data-copy-report]");
    const mailtoBtn = document.querySelector("[data-mailto-report]");
    const toastEl = document.querySelector("[data-support-toast]");

    function buildReportText() {
      const app = supportForm.querySelector("#support-app").value;
      const platform = supportForm.querySelector("#support-platform").value;
      const version = supportForm.querySelector("#support-version").value.trim() || "Not specified";
      const category = supportForm.querySelector("#support-category").value;
      const summary = supportForm.querySelector("#support-summary").value.trim() || "No summary provided";
      const details = supportForm.querySelector("#support-details").value.trim() || "No steps provided";

      return [
        "TKB Dev Support Request",
        "=======================",
        "App: " + app,
        "Platform / OS: " + platform,
        "App Version: " + version,
        "Category: " + category,
        "Summary: " + summary,
        "",
        "Details / Steps to Reproduce:",
        details,
        "",
        "Privacy Note: Do not attach passwords, API keys, or private credentials."
      ].join("\n");
    }

    function refreshPreview() {
      const text = buildReportText();
      if (previewEl) previewEl.textContent = text;
      if (mailtoBtn) {
        const app = supportForm.querySelector("#support-app").value;
        const summary = supportForm.querySelector("#support-summary").value.trim() || "Support Request";
        const subject = encodeURIComponent("[TKB Dev Support] " + app + " — " + summary);
        const body = encodeURIComponent(text);
        mailtoBtn.setAttribute("href", "mailto:support@tkbdev.com?subject=" + subject + "&body=" + body);
      }
    }

    supportForm.addEventListener("input", refreshPreview);
    supportForm.addEventListener("change", refreshPreview);
    refreshPreview();

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const text = buildReportText();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (toastEl) toastEl.textContent = "Formatted report copied to clipboard.";
          }).catch(function () {
            if (toastEl) toastEl.textContent = "Copy blocked by browser — select the preview text manually.";
          });
        } else if (toastEl) {
          toastEl.textContent = "Select and copy the formatted report box above.";
        }
      });
    }
  }
})();
