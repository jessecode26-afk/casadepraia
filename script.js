(() => {
  "use strict";

  // ---------- Reaproveitar imagens repetidas (sem duplicar dados) ----------
  try {
    document.querySelectorAll("[data-clone-of]").forEach((img) => {
      const master = document.getElementById(img.dataset.cloneOf);
      if (master && master.getAttribute("src")) {
        img.src = master.getAttribute("src");
      }
    });
  } catch (e) {
    console.error("Erro ao clonar imagens:", e);
  }

  // ---------- Ano no rodapé ----------
  const anoEl = document.getElementById("anoAtual");
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  // ---------- Header: estado ao rolar ----------
  const header = document.querySelector(".site-header");
  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  // ---------- Menu mobile ----------
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.documentElement.classList.toggle("nav-lock", isOpen);
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.documentElement.classList.remove("nav-lock");
      });
    });
  }

  // ---------- Revelar seções ao rolar ----------
  const revealTargets = document.querySelectorAll(
    ".gallery-item, .feature-card, .region-item, .testimonial, .faq-item, .split-media, .split-text, .cta-content",
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // ---------- Fechar menu mobile ao redimensionar para desktop ----------
  window.addEventListener("resize", () => {
    if (window.innerWidth > 980 && mainNav) {
      mainNav.classList.remove("nav-open");
      document.documentElement.classList.remove("nav-lock");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    }
  });
})();
