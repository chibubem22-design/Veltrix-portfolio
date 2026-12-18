/* ============================================
   VELTRIX STUDIO — main.js
   Core navigation, loader, scroll progress
   ============================================ */

(function () {
  "use strict";

  // --- Loading screen ---
  const loader = document.querySelector(".loader");
  if (loader) {
    window.addEventListener("load", function () {
      setTimeout(function () {
        loader.classList.add("hidden");
      }, 600);
    });
    // Safety fallback
    setTimeout(function () {
      loader.classList.add("hidden");
    }, 2500);
  }

  // --- Scroll progress bar ---
  const progress = document.querySelector(".scroll-progress");
  if (progress) {
    const updateProgress = function () {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progress.style.width = pct + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // --- Sticky nav ---
  const nav = document.querySelector(".nav");
  if (nav) {
    const onScroll = function () {
      if (window.scrollY > 30) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // --- Mobile menu ---
  const toggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  if (toggle && mobileMenu) {
    toggle.addEventListener("click", function () {
      toggle.classList.toggle("open");
      mobileMenu.classList.toggle("open");
      document.body.style.overflow = mobileMenu.classList.contains("open") ? "hidden" : "";
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.classList.remove("open");
        mobileMenu.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  // --- Active nav link ---
  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-link, .mobile-menu a:not(.nav-cta-mobile)").forEach(function (link) {
    const href = (link.getAttribute("href") || "").toLowerCase();
    if (href === currentPage || (currentPage === "index.html" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  // --- Back to top ---
  const backTop = document.querySelector(".back-to-top");
  if (backTop) {
    backTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // --- Smooth anchor scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const target = this.getAttribute("href");
      if (target === "#" || target === "#!") return;
      const el = document.querySelector(target);
      if (el) {
        e.preventDefault();
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });
  // --- Contact Form ---
const contactForm = document.querySelector("#contact-form");

if (contactForm) {

  const formAlert = document.querySelector(".form-alert");
  const submitButton = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    // Check required fields
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    // Save original button content
    const originalButton = submitButton.innerHTML;

    // Show loading state
    submitButton.disabled = true;
    submitButton.innerHTML = `
      <span>Sending...</span>
      <i class="fa-solid fa-spinner fa-spin"></i>
    `;

    formAlert.textContent = "";

    try {

      const formData = new FormData(contactForm);

      const response = await fetch("https://formspree.io/f/xgakerza", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {

        formAlert.textContent =
          "Your inquiry has been sent successfully! We'll get back to you soon.";

        formAlert.classList.remove("error");
        formAlert.classList.add("success");

        contactForm.reset();

      } else {

        throw new Error("Message could not be sent.");

      }

    } catch (error) {

      formAlert.textContent =
        "Something went wrong. Please try again or contact us through WhatsApp.";

      formAlert.classList.remove("success");
      formAlert.classList.add("error");

    }

    // Restore button
    submitButton.disabled = false;
    submitButton.innerHTML = originalButton;

  });

}
})();
