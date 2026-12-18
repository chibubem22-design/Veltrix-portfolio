/* ============================================
   VELTRIX STUDIO — animations.js
   Scroll reveal, hero entrance, interactions
   ============================================ */

(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Intersection Observer scroll reveal ---
  const revealEls = document.querySelectorAll(".reveal");

  if (prefersReduced) {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // --- Stagger children ---
  document.querySelectorAll("[data-stagger]").forEach(function (container) {
    const children = container.children;
    for (let i = 0; i < children.length; i++) {
      children[i].style.transitionDelay = i * 0.08 + "s";
      children[i].classList.add("reveal");
      if ("IntersectionObserver" in window && !prefersReduced) {
        const obs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        obs.observe(children[i]);
      } else {
        children[i].classList.add("visible");
      }
    }
  });

  // --- Parallax glow on hero ---
  if (!prefersReduced) {
    const glows = document.querySelectorAll(".hero-bg .glow, .hero-bg .glow-2");
    if (glows.length) {
      window.addEventListener(
        "scroll",
        function () {
          const y = window.scrollY;
          glows.forEach(function (g, i) {
            const speed = (i + 1) * 0.15;
            g.style.transform = "translateY(" + y * speed + "px)";
          });
        },
        { passive: true }
      );
    }
  }

  // --- Mouse-follow accent on hero visual ---
  if (!prefersReduced) {
    const heroVisual = document.querySelector(".hero-visual");
    if (heroVisual) {
      heroVisual.addEventListener("mousemove", function (e) {
        const rect = heroVisual.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
        const img = heroVisual.querySelector(".hero-visual-img");
        if (img) {
          img.style.transform = "scale(1.04) translate(" + x + "px, " + y + "px)";
        }
      });
      heroVisual.addEventListener("mouseleave", function () {
        const img = heroVisual.querySelector(".hero-visual-img");
        if (img) {
          img.style.transform = "";
        }
      });
    }
  }
})();
