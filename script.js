/* ==========================================================================
   SCST1133 Data Engineering E-Portfolio — Interactive Controls
   ========================================================================== */

(function () {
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

  // 3. Learning Journey CLO Filter
  const journeyFilterBtns = document.querySelectorAll("[data-journey-filter]");
  const journeyCards = document.querySelectorAll(".journey-card");
  journeyFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-journey-filter");
      journeyFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      journeyCards.forEach((card) => {
        const clos = (card.getAttribute("data-clos") || "").split(",");
        const show = filter === "all" || clos.includes(filter);
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // 4. Selected Work Category & CLO Filters
  let activeCategory = "all";
  let activeClo = "all";
  const categoryBtns = document.querySelectorAll("[data-artifact-category]");
  const cloBtns = document.querySelectorAll("[data-artifact-clo]");
  const artifactCards = document.querySelectorAll(".artifact-card");
  const artifactCountEl = document.getElementById("artifact-visible-count");

  function applyArtifactFilters() {
    let visible = 0;
    artifactCards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      const clos = (card.getAttribute("data-clos") || "").split(",");
      const matchCat = activeCategory === "all" || cat === activeCategory;
      const matchClo = activeClo === "all" || clos.includes(activeClo);
      const show = matchCat && matchClo;
      card.classList.toggle("hidden", !show);
      if (show) visible += 1;
    });
    if (artifactCountEl) {
      artifactCountEl.textContent = `Showing ${visible} of ${artifactCards.length} required artifacts`;
    }
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-artifact-category");
      categoryBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyArtifactFilters();
    });
  });

  cloBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeClo = btn.getAttribute("data-artifact-clo");
      cloBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyArtifactFilters();
    });
  });

  // 5. Reflection Accordions & Expand/Collapse All
  const reflectionToggles = document.querySelectorAll(".reflection-toggle");
  const toggleAllBtn = document.getElementById("toggle-all-reflections");

  function setReflectionState(btn, open) {
    const targetId = btn.getAttribute("data-target");
    const panel = document.getElementById(targetId);
    if (!panel) return;
    panel.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    const chevron = btn.querySelector(".toggle-label");
    if (chevron) {
      chevron.textContent = open ? "Hide Reflection ▲" : "Read 5-Part Reflection ▼";
    }
  }

  reflectionToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      setReflectionState(btn, !isOpen);
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      const anyClosed = Array.from(reflectionToggles).some(
        (b) => b.getAttribute("aria-expanded") !== "true"
      );
      reflectionToggles.forEach((btn) => setReflectionState(btn, anyClosed));
      toggleAllBtn.textContent = anyClosed
        ? "Collapse All Reflections"
        : "Expand All Reflections";
    });
  }
})();
