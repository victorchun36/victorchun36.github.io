/* ==========================================================================
   SCST1133 Data Engineering E-Portfolio — Interactive Controls
   ========================================================================== */

(function () {
  // 0. Dynamic Midnight Academy Background (Data Constellation & Pipeline Pulses)
  const bgCanvas = document.getElementById("bg-canvas");
  if (bgCanvas && bgCanvas.getContext) {
    const ctx = bgCanvas.getContext("2d");
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let pulses = [];
    let rafId = null;
    const pointer = { x: -9999, y: -9999, active: false };

    function getNodeCount() {
      const area = width * height;
      const count = Math.round(area / 26000);
      return Math.max(22, Math.min(64, count));
    }

    function createNodes() {
      const count = getNodeCount();
      nodes = [];
      for (let i = 0; i < count; i++) {
        const isCyan = Math.random() < 0.62;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.34,
          vy: (Math.random() - 0.5) * 0.34,
          r: 1.3 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2,
          color: isCyan ? "56, 189, 248" : "129, 140, 248"
        });
      }
      pulses = [];
    }

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    }

    function spawnPulse(a, b) {
      if (pulses.length >= 10) return;
      pulses.push({
        from: a,
        to: b,
        t: 0,
        speed: 0.008 + Math.random() * 0.01,
        color: Math.random() < 0.65 ? "125, 211, 252" : "165, 180, 252"
      });
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);
      const linkDist = width < 720 ? 125 : 165;
      const pointerDist = 185;

      // Update positions
      if (!prefersReducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -20) n.x = width + 20;
          else if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          else if (n.y > height + 20) n.y = -20;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 400 && distSq < pointerDist * pointerDist) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / pointerDist) * 0.012;
              n.x += dx * pull;
              n.y += dy * pull;
            }
          }
        }
      }

      // Draw edges & occasionally emit subtle data pulses
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDist * linkDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = "rgba(125, 211, 252, " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 0.85;
            ctx.stroke();

            if (!prefersReducedMotion && dist < linkDist * 0.85 && Math.random() < 0.00045) {
              spawnPulse(a, b);
            }
          }
        }

        // Subtle pointer filaments
        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerDist * pointerDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / pointerDist) * 0.28;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = "rgba(56, 189, 248, " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw flowing data pulses along edges
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;
        const dx = p.to.x - p.from.x;
        const dy = p.to.y - p.from.y;
        if (p.t >= 1 || dx * dx + dy * dy > linkDist * linkDist * 1.4) {
          pulses.splice(i, 1);
          continue;
        }
        const px = p.from.x + dx * p.t;
        const py = p.from.y + dy * p.t;
        const glowAlpha = Math.sin(p.t * Math.PI) * 0.85;

        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + p.color + ", " + glowAlpha.toFixed(3) + ")";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + p.color + ", " + (glowAlpha * 0.2).toFixed(3) + ")";
        ctx.fill();
      }

      // Draw luminous data nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const breathe = prefersReducedMotion ? 0.65 : 0.45 + 0.35 * Math.sin(time * 0.0014 + n.phase);

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 3.1, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + n.color + ", " + (breathe * 0.14).toFixed(3) + ")";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + n.color + ", " + (0.35 + breathe * 0.45).toFixed(3) + ")";
        ctx.fill();
      }
    }

    function animate(time) {
      drawFrame(time);
      rafId = window.requestAnimationFrame(animate);
    }

    function start() {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resizeCanvas();
    start();

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeCanvas();
        if (prefersReducedMotion) drawFrame(0);
      }, 150);
    });

    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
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

  // 4. Reflection Accordions
  const reflectionToggles = document.querySelectorAll(".reflection-toggle");

  function setReflectionState(btn, open) {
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

  reflectionToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      setReflectionState(btn, !isOpen);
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
