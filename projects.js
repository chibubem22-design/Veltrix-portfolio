/* ============================================
   VELTRIX STUDIO — projects.js
   Portfolio filtering + modal
   ============================================ */

(function () {
  "use strict";

  // --- Filter buttons ---
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");

      filterBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      this.classList.add("active");

      portfolioItems.forEach(function (item) {
        const category = item.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          item.classList.remove("hidden");
          item.style.display = "";
          // Re-trigger reveal
          requestAnimationFrame(function () {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
          });
        } else {
          item.classList.add("hidden");
          item.style.display = "none";
        }
      });
    });
  });

  // --- Project modal ---
  const modalOverlay = document.querySelector(".modal-overlay");
  const modalContent = document.querySelector(".modal-content");
  const modalClose = document.querySelector(".modal-close");

  const projectData = {
    "nova-tech": {
      title: "NOVA TECH",
      category: "Technology",
      image:
        "https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      liveUrl: "https://nova-tech-e-commerce-8oc4.bolt.host",
      desc: "A modern technology-focused website built to communicate innovation, technical expertise, and product capability. The design emphasizes clarity, performance, and a forward-thinking visual identity that positions NOVA TECH as an industry leader.",
      features: [
        "Responsive landing page",
        "Product showcase sections",
        "Animated technology diagrams",
        "Performance-optimized layout",
        "SEO-friendly structure",
        "Interactive navigation",
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    },
    "golden-spoon": {
      title: "GOLDEN SPOON",
      category: "Restaurant",
      image:
        "https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      liveUrl: "https://golden-spoon.bolt.host",
      desc: "A sophisticated restaurant website designed to convey elegance and culinary excellence. The experience invites visitors to explore the menu, ambiance, and reservation flow with a refined, atmospheric visual language.",
      features: [
        "Elegant menu presentation",
        "Reservation interface",
        "Ambiance gallery",
        "Location and contact map",
        "Mobile-optimized dining view",
        "Smooth scroll storytelling",
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    },
    "jece-store": {
      title: "JECE STORE",
      category: "E-commerce",
      image:
        "https://images.pexels.com/photos/12901704/pexels-photo-12901704.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      liveUrl: "https://jece-store.netlify.app",
      desc: "An online accessories shopping experience built for conversion and visual appeal. The storefront balances product photography with a clean, navigable layout that makes browsing and checkout feel effortless.",
      features: [
        "Product catalog grid",
        "Category filtering",
        "Product detail views",
        "Shopping cart interface",
        "Checkout flow preparation",
        "Responsive product imagery",
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Supabase"],
    },
    "everest-computers": {
      title: "EVEREST-COMPUTERS",
      category: "E-commerce",
      image:
        "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      liveUrl: "https://everest-computers-e-jaaj.bolt.host/",
      desc: "A modern online electronics store offering laptops, phones, PlayStation products, and digital accessories. Everest-Computers combines clear product categories with a polished, responsive shopping experience.",
      features: [
        "Laptop and computer catalog",
        "Phone and smartphone browsing",
        "PlayStation and gaming products",
        "Digital accessories categories",
        "Responsive product experience",
        "Search and category navigation",
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    },
  };

  function openModal(key) {
    const data = projectData[key];
    if (!data || !modalOverlay) return;

    const featuresHtml = data.features
      .map(function (f) {
        return '<li><i class="fa-solid fa-check"></i><span>' + f + "</span></li>";
      })
      .join("");

    const techHtml = data.tech
      .map(function (t) {
        return '<span class="tech-tag">' + t + "</span>";
      })
      .join("");

    modalContent.innerHTML =
      '<button class="modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>' +
      '<div class="modal-visual"><img src="' + data.image + '" alt="' + data.title + '"></div>' +
      '<div class="modal-body">' +
      '<span class="category">' + data.category + "</span>" +
      "<h3>" + data.title + "</h3>" +
      '<p class="desc">' + data.desc + "</p>" +
      '<div class="modal-section">' +
      '<h5>Main Features</h5>' +
      '<ul class="modal-features">' + featuresHtml + "</ul>" +
      "</div>" +
      '<div class="modal-section">' +
      '<h5>Technologies Used</h5>' +
      '<div class="modal-tech">' + techHtml + "</div>" +
      "</div>" +
      '<div class="modal-actions">' +
      (data.liveUrl
        ? '<a href="' + data.liveUrl + '" class="btn btn-primary" target="_blank" rel="noopener noreferrer"><span>View Live Website</span><i class="fa-solid fa-arrow-up-right-from-square"></i></a>'
        : "") +
      '<button class="btn btn-outline modal-close-btn">Close</button>' +
      "</div>" +
      "</div>";

    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";

    // Bind close
    const closeBtn = modalContent.querySelector(".modal-close");
    const closeBtn2 = modalContent.querySelector(".modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (closeBtn2) closeBtn2.addEventListener("click", closeModal);
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  // View details buttons
  document.querySelectorAll("[data-project]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(this.getAttribute("data-project"));
    });
  });

  // --- Contact form validation ---
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    const alertBox = contactForm.querySelector(".form-alert");

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;

      // Clear previous errors
      contactForm.querySelectorAll(".form-group").forEach(function (g) {
        g.classList.remove("error");
      });

      const required = contactForm.querySelectorAll("[required]");
      required.forEach(function (field) {
        const group = field.closest(".form-group");
        if (!field.value.trim()) {
          group.classList.add("error");
          valid = false;
        } else if (field.type === "email") {
          const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRe.test(field.value.trim())) {
            group.classList.add("error");
            valid = false;
          }
        }
      });

      if (!valid) {
        if (alertBox) {
          alertBox.className = "form-alert error";
          alertBox.innerHTML =
            '<i class="fa-solid fa-circle-exclamation"></i><span>Please fill in all required fields correctly.</span>';
        }
        return;
      }

      // Simulated success — form is frontend-only
      if (alertBox) {
        alertBox.className = "form-alert success";
        alertBox.innerHTML =
          '<i class="fa-solid fa-circle-check"></i><span>Thank you. Your inquiry has been prepared for submission. Connect a form backend service to deliver it.</span>';
      }
      contactForm.reset();

      setTimeout(function () {
        if (alertBox) {
          alertBox.className = "form-alert";
          alertBox.innerHTML = "";
        }
      }, 6000);
    });
  }
})();
