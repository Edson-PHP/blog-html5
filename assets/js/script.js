const progress = document.getElementById("upload");
const live = document.createElement("div");
live.setAttribute("aria-live", "polite");
live.className = "sr-only";
document.body.appendChild(live);

setTimeout(() => {
  progress.value = 75;
  live.textContent = "Progresso atualizado para 75%";
}, 1500);

// script.js
// Rolagem suave acessível com gerenciamento de foco e atualização do histórico.
// Funciona mesmo quando browser não suporta CSS 'scroll-behavior'.
// Observações de acessibilidade:
// - After scroll we set focus to the target with tabindex="-1" so screen readers land there.
// - Links have data-target for progressive enhancement.

(function () {
  "use strict";

  function supportsSmoothScroll() {
    return "scrollBehavior" in document.documentElement.style;
  }

  // smooth scroll helper (fallback)
  function smoothScrollTo(element) {
    if (!element) return;
    // If browser supports it natively, use it — keeps native performance.
    try {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
    } catch (e) {
      // fallback simple animation
      const top = element.getBoundingClientRect().top + window.pageYOffset - 16;
      window.scrollTo(0, top);
    }
  }

  // handle clicks from TOC and footer links
  function handleAnchorClicks(ev) {
    // Only process same-page anchors
    const a = ev.currentTarget;
    const href = a.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    ev.preventDefault();

    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    // perform smooth scroll
    smoothScrollTo(target);

    // manage focus for accessibility: ensure target can receive focus
    const prevTabindex = target.getAttribute("tabindex");
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });

    // restore tabindex if it existed before after a delay
    if (prevTabindex === null) {
      // keep -1 so it remains programmatically focusable
    } else {
      target.setAttribute("tabindex", prevTabindex);
    }

    // update URL hash without scrolling again
    if (history.pushState) {
      history.pushState(null, "", "#" + id);
    } else {
      location.hash = id;
    }
  }

  // wire anchors in TOC and footer that point to IDs in the document
  function setupInternalAnchors() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach((a) => {
      // only same-page anchors (ignore empty href or '#')
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      if (document.getElementById(id)) {
        a.addEventListener("click", handleAnchorClicks);
        // keyboard: ensure Enter/Space handled by click by default on anchors
      }
    });
  }

  // enhance keyboard accessibility for details > summary (optional)
  function setupDetailsKeyboard() {
    const summaries = document.querySelectorAll("details > summary");
    summaries.forEach((s) => {
      s.setAttribute("tabindex", "0"); // ensure focusable
      s.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          s.parentElement.open = !s.parentElement.open;
        }
      });
    });
  }

  // Initialize
  document.addEventListener("DOMContentLoaded", function () {
    setupInternalAnchors();
    setupDetailsKeyboard();
  });
})();
