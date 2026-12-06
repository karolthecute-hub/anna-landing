(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#main-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      navigation.classList.toggle("is-open", !open);
      menuButton.querySelector("span").textContent = open ? "＋" : "−";
    });
    navigation.addEventListener("click", (event) => {
      if (!event.target.closest("a")) return;
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      menuButton.querySelector("span").textContent = "＋";
    });
  }

  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lines = [...document.querySelectorAll(".hero-line")];
  lines.forEach((line, index) => {
    line.classList.add("reveal", "hero-line-reveal");
    line.dataset.delay = String(index * 100);
  });

  const revealSelectors = [
    ".hero .eyebrow", ".hero-lead", ".hero-actions", ".proof-points > div",
    ".section-heading > *", ".choice-card", ".service-number", ".service-copy > *",
    ".format-card", ".team-heading > *", ".offer-row", ".team-mantra",
    ".approach-top > *", ".about-copy > *", ".credentials-grid > *",
    ".testimonial-inner > *", ".contact-grid > *", ".footer-inner > *"
  ].join(",");
  document.querySelectorAll(revealSelectors).forEach((el) => el.classList.add("reveal"));
  document.querySelectorAll("h2 em").forEach((el) => el.classList.add("accent-word"));
  document.querySelectorAll(".choice-card, .offer-row, .proof-points > div").forEach((el, i) => {
    el.dataset.delay = String((i % 3) * 120);
  });
  document.querySelectorAll(".reveal[data-delay]").forEach((el) => el.style.setProperty("--reveal-delay", `${el.dataset.delay}ms`));

  const photos = [...document.querySelectorAll(".photo-reveal")];
  photos.forEach((photo) => photo.classList.add("reveal"));
  const stepsGrid = document.querySelector(".steps-grid");
  const steps = stepsGrid ? [...stepsGrid.querySelectorAll(".step")] : [];
  const header = document.querySelector(".site-header");
  const heroPhoto = document.querySelector(".hero-visual img");
  const shapes = [...document.querySelectorAll(".shape-parallax")];

  if (reduced || !("IntersectionObserver" in window)) {
    root.classList.add("motion-skip");
    return;
  }

  root.classList.add("js-anim");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      entry.target.querySelectorAll(".accent-word").forEach((word) => word.classList.add("is-visible"));
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  if (stepsGrid) {
    const stepsObserver = new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      steps.forEach((step, index) => window.setTimeout(() => {
        step.classList.add("line-on");
        window.setTimeout(() => step.classList.add("is-active"), 700);
      }, index * 1250));
    }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });
    stepsObserver.observe(stepsGrid);
  }

  let frame = 0;
  const updateScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      const wide = window.matchMedia("(min-width: 768px)").matches;
      if (wide && heroPhoto) heroPhoto.style.setProperty("--parallax-y", `${Math.max(-20, Math.min(20, y * -0.045))}px`);
      else if (heroPhoto) heroPhoto.style.removeProperty("--parallax-y");
      shapes.forEach((shape) => {
        shape.style.setProperty("--parallax-y", wide ? `${Math.max(-20, Math.min(20, y * -0.08))}px` : "0px");
      });
    });
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
})();
