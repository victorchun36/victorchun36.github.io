/* ==========================================================================
   SCST1133 Data Engineering E-Portfolio — Interactive Controls
   ========================================================================== */

(function () {
  // 0. Dark / Light Theme Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");

  function syncThemeButton() {
    if (!themeToggleBtn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    themeToggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  if (themeToggleBtn) {
    syncThemeButton();
    themeToggleBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";
      if (nextTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("theme", nextTheme);
      } catch (e) {}
      syncThemeButton();
    });
  }

  // 1. Mobile Navigation Toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Scroll Spy for Active Navigation Link
  const navLinks = Array.from(document.querySelectorAll(".nav-links .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let currentId = sections[0] ? sections[0].id : "";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const target = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", target === currentId);
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 3. Selected Work Category Tabs
  const categoryBtns = document.querySelectorAll("[data-artifact-category]");
  const artifactCards = document.querySelectorAll(".artifact-card");
  let activeCategory = categoryBtns[0]
    ? categoryBtns[0].getAttribute("data-artifact-category")
    : "lifecycle-video";

  function applyArtifactFilter() {
    artifactCards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      card.classList.toggle("hidden", cat !== activeCategory);
    });
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-artifact-category");
      categoryBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyArtifactFilter();
    });
  });

  applyArtifactFilter();

  // 4. Reference Materials Accordions
  const referenceToggles = document.querySelectorAll(".reference-toggle");

  function setReferenceState(btn, open) {
    const targetId = btn.getAttribute("data-target");
    const panel = document.getElementById(targetId);
    if (!panel) return;
    panel.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    const chevron = btn.querySelector(".toggle-label");
    if (chevron) {
      chevron.textContent = open ? "▲" : "▼";
    }
  }

  referenceToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      setReferenceState(btn, !isOpen);
    });
  });

  // 5. PDF Preview Modal (View-only popup)
  const pdfModal = document.getElementById("pdf-modal");
  const pdfTitleEl = document.getElementById("pdf-modal-title");
  const pdfFrame = document.getElementById("pdf-viewer-frame");
  const pdfCloseBtn = document.getElementById("pdf-modal-close");

  function openPdfModal(url, title) {
    if (!pdfModal || !pdfFrame) return;
    if (pdfTitleEl) {
      pdfTitleEl.textContent = title || "Document Preview";
    }
    const cleanUrl = url.split("#")[0];
    pdfFrame.src = cleanUrl + "#toolbar=0&navpanes=0&view=FitH";
    pdfModal.classList.add("open");
    pdfModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (pdfCloseBtn) pdfCloseBtn.focus();
  }

  function closePdfModal() {
    if (!pdfModal || !pdfFrame) return;
    pdfModal.classList.remove("open");
    pdfModal.setAttribute("aria-hidden", "true");
    pdfFrame.src = "about:blank";
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href$=".pdf"]');
    if (!link) return;
    e.preventDefault();
    const href = link.getAttribute("href");
    const title = link.getAttribute("data-pdf-title") || link.textContent.trim();
    openPdfModal(href, title);
  });

  if (pdfCloseBtn) {
    pdfCloseBtn.addEventListener("click", closePdfModal);
  }

  if (pdfModal) {
    pdfModal.addEventListener("click", (e) => {
      if (e.target === pdfModal) {
        closePdfModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pdfModal && pdfModal.classList.contains("open")) {
      closePdfModal();
    }
  });
})();
