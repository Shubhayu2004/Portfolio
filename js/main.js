/**
 * Shubhayu Sarkar Portfolio — Interactions
 */

(function () {
  "use strict";

  // Mobile navigation
  const menuBtn = document.getElementById("menuBtn");
  const navDrawer = document.getElementById("navDrawer");

  if (menuBtn && navDrawer) {
    const closeNav = () => {
      navDrawer.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    const openNav = () => {
      navDrawer.classList.add("is-open");
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };

    menuBtn.addEventListener("click", () => {
      const open = navDrawer.classList.contains("is-open");
      if (open) closeNav();
      else openNav();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });

    document.addEventListener("click", (e) => {
      if (!navDrawer.classList.contains("is-open")) return;
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      const clickedInsideDrawer = navDrawer.contains(target);
      const clickedMenu = menuBtn.contains(target);
      if (!clickedInsideDrawer && !clickedMenu) closeNav();
    });

    navDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeNav();
      });
    });
  }

  // GitHub contribution heatmap
  const heatmapEl = document.getElementById("heatmap");
  if (heatmapEl) {
    const weeks = 52;
    const days = 7;
    const fragment = document.createDocumentFragment();

    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < days; d++) {
        const cell = document.createElement("span");
        const rand = Math.random();
        let level = 0;
        if (rand > 0.55) level = 1;
        if (rand > 0.72) level = 2;
        if (rand > 0.85) level = 3;
        if (rand > 0.93) level = 4;
        cell.className = `heat-${level}`;
        fragment.appendChild(cell);
      }
    }
    heatmapEl.appendChild(fragment);
  }

  // Animated stat counters
  const animateCounter = (el, target, duration = 1800) => {
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        if (!isNaN(target) && !el.dataset.animated) {
          el.dataset.animated = "true";
          animateCounter(el, target);
        }
        statObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll(".stat-card__value[data-count]").forEach((el) => {
    statObserver.observe(el);
  });

  // Skill bar animation
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          const fill = entry.target.querySelector(".skill-bar__fill");
          if (fill) {
            const level = entry.target.dataset.level || "0";
            fill.style.width = `${level}%`;
          }
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll(".skill-bar").forEach((bar) => {
    skillObserver.observe(bar);
  });

  // Scroll reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  document
    .querySelectorAll(
      ".project-card, .work-card, .timeline__item, .about-card, .github-panel"
    )
    .forEach((el, idx) => {
      el.classList.add("reveal");
      // Subtle stagger for cinematic pacing (kept small to stay premium)
      el.style.setProperty("--reveal-delay", `${Math.min(idx * 38, 240)}ms`);
      revealObserver.observe(el);
    });

  // Terminal typing effect
  const cursor = document.querySelector(".t-cursor");
  if (cursor) {
    setInterval(() => {
      cursor.style.opacity = cursor.style.opacity === "0" ? "1" : "0";
    }, 530);
  }
})();
