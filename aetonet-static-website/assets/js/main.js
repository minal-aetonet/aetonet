/* =========================================================
   GLOBAL JAVASCRIPT
   Mobile menu, active navigation, scroll progress, reveal
   animations, pointer card effects and current year.
   ========================================================= */
function initializeNavigation() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNavigation");
  const progress = document.getElementById("scrollProgress");
  if (!header || !toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  const page = document.body.dataset.page;
  const active = page ? nav.querySelector(`[data-nav="${page}"]`) : null;
  active?.classList.add("is-active");
  active?.setAttribute("aria-current", "page");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 16);
    const available = document.documentElement.scrollHeight - innerHeight;
    const value = available > 0 ? (scrollY / available) * 100 : 0;
    if (progress) progress.style.width = `${Math.min(value, 100)}%`;
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initializeRevealAnimations() {
  const items = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!items.length) return;
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      instance.unobserve(entry.target);
    });
  }, { threshold: .14, rootMargin: "0px 0px -40px" });
  items.forEach((item) => observer.observe(item));
}

function initializeCardEffects() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });
  });
}

function initializeCurrentYear() {
  document.querySelectorAll("[data-current-year]").forEach((item) => {
    item.textContent = new Date().getFullYear();
  });
}

function initializeAll() {
  initializeNavigation();
  initializeRevealAnimations();
  initializeCardEffects();
  initializeCurrentYear();
}

document.addEventListener("components:loaded", initializeAll);
document.addEventListener("DOMContentLoaded", () => {
  initializeRevealAnimations();
  initializeCardEffects();
});
