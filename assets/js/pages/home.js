/* =========================================================
   INTERACTIVE HOME HERO
   Controls:
   1. Mouse-following background spotlight
   2. Background parallax
   3. Magnetic hero buttons
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const hero = document.getElementById("homeHero");

  if (!hero) {
    return;
  }

  const pointerLight = document.getElementById("heroPointerLight");

  const parallaxElements = hero.querySelectorAll(
    "[data-parallax-speed]"
  );

  const magneticButtons = hero.querySelectorAll("[data-magnetic]");

  const supportsFinePointer = window.matchMedia(
    "(pointer: fine)"
  ).matches;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /*
   * Disable mouse interactions for touch devices and users
   * who prefer reduced motion.
   */
  if (!supportsFinePointer || prefersReducedMotion) {
    return;
  }

  let animationFrameId = null;
  let pointerX = 0;
  let pointerY = 0;

  function updateHeroInteraction() {
    const heroRectangle = hero.getBoundingClientRect();

    const localX = pointerX - heroRectangle.left;
    const localY = pointerY - heroRectangle.top;

    const normalizedX =
      localX / heroRectangle.width - 0.5;

    const normalizedY =
      localY / heroRectangle.height - 0.5;

    /* Move the spotlight to the pointer */
    if (pointerLight) {
      pointerLight.style.left = `${localX}px`;
      pointerLight.style.top = `${localY}px`;
    }

    /* Move each decorative object at a different speed */
    parallaxElements.forEach((element) => {
      const speed =
        Number(element.dataset.parallaxSpeed) || 10;

      const moveX = normalizedX * speed;
      const moveY = normalizedY * speed;

      element.style.translate = `${moveX}px ${moveY}px`;
    });

    animationFrameId = null;
  }

  hero.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!animationFrameId) {
      animationFrameId =
        window.requestAnimationFrame(updateHeroInteraction);
    }
  });

  hero.addEventListener("pointerenter", () => {
    if (pointerLight) {
      pointerLight.style.opacity = "0.75";
    }
  });

  hero.addEventListener("pointerleave", () => {
    if (pointerLight) {
      pointerLight.style.opacity = "0.40";
      pointerLight.style.left = "50%";
      pointerLight.style.top = "50%";
    }

    parallaxElements.forEach((element) => {
      element.style.translate = "0 0";
    });
  });

  /* =====================================================
     MAGNETIC BUTTON INTERACTION
     ===================================================== */

  magneticButtons.forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rectangle = button.getBoundingClientRect();

      const centerX = rectangle.left + rectangle.width / 2;
      const centerY = rectangle.top + rectangle.height / 2;

      const moveX = (event.clientX - centerX) * 0.16;
      const moveY = (event.clientY - centerY) * 0.16;

      button.style.transform =
        `translate3d(${moveX}px, ${moveY}px, 0)`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.transform =
        "translate3d(0, 0, 0)";
    });
  });
});