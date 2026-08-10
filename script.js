document.addEventListener("DOMContentLoaded", () => {
  const introOverlay = document.querySelector(".intro-overlay");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCaption = lightbox?.querySelector(".lightbox-caption");
  const closeButton = document.querySelector(".lightbox-close");
  const themeToggle = document.querySelector(".theme-toggle");
  const themeIcon = document.querySelector(".theme-icon");
  const themeLabel = document.querySelector(".theme-label");
  const slideshow = document.querySelector(".profile-slideshow");
  const slides = Array.from(document.querySelectorAll(".profile-slide"));
  const dots = Array.from(document.querySelectorAll(".dot"));
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");
  const projectModal = document.getElementById("project-modal");
  const projectModalTitle = document.getElementById("project-modal-title");
  const projectModalSummary = document.getElementById("project-modal-summary");
  const projectModalPoints = document.getElementById("project-modal-points");
  const projectModalLink = document.getElementById("project-modal-link");
  const projectModalClose = document.querySelector(".project-modal-close");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const storageKey = "portfolio-theme";
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;

  if (isTouchDevice) {
    document.body.classList.add("is-touch");
  }

  const revealItems = document.querySelectorAll(".reveal, .reveal-card");
  if (prefersReducedMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
          );
        });
      }
    });
  },
  {
    rootMargin: "-30% 0px -60% 0px",
    threshold: 0
  }
);

  sections.forEach((section) => sectionObserver.observe(section));

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        event.preventDefault();
        const top = targetSection.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });
      }

      if (window.innerWidth <= 760) {
        siteNav?.classList.remove("is-open");
        menuToggle?.setAttribute("aria-expanded", "false");
      }
    });
  });

  menuToggle?.addEventListener("click", () => {
    const isOpen = siteNav?.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  let currentSlide = 0;
  let slideshowTimer = null;
  let paused = false;

  const updateSlides = (index) => {
    currentSlide = index;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
      dot.setAttribute("aria-pressed", String(dotIndex === index));
    });
  };

  const stopAutoplay = () => {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
  };

  const startAutoplay = () => {
    if (prefersReducedMotion || slides.length <= 1 || slideshowTimer) return;
    slideshowTimer = window.setInterval(() => {
      if (!paused) {
        const nextIndex = (currentSlide + 1) % slides.length;
        updateSlides(nextIndex);
      }
    }, 4000);
  };

  if (slideshow) {
    slideshow.addEventListener("mouseenter", () => {
      paused = true;
      stopAutoplay();
    });

    slideshow.addEventListener("mouseleave", () => {
      paused = false;
      startAutoplay();
    });

    slideshow.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        updateSlides((currentSlide + 1) % slides.length);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        updateSlides((currentSlide - 1 + slides.length) % slides.length);
      }
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.slide || 0);
      updateSlides(index);
      stopAutoplay();
      startAutoplay();
    });
  });

  if (slides.length > 1) {
    updateSlides(0);
    startAutoplay();
  }

  const projectDetails = {
    rover: {
      title: "Obstacle Avoidance & Irrigation Rover",
      summary: "A hands-on embedded systems project that combined sensor-driven navigation with automation for a rover that could avoid obstacles and trigger irrigation based on soil conditions.",
      points: [
        "Built the control logic around an Arduino platform with ultrasonic sensing.",
        "Integrated soil-moisture feedback and relay-based pump control.",
        "Designed a compact hardware setup for navigation, movement, and environmental response."
      ],
      link: ""
    },
    "habit-tracker": {
      title: "Habit Tracker App (Android)",
      summary: "A mobile app for tracking daily habits and encouraging consistency through a simple, focused interface.",
      points: [
        "Implemented interface and logic for habit tracking and daily progress.",
        "Focused on usability and a clean, approachable experience for users.",
        "Built the project as a practical example of personal productivity app development."
      ],
      link: ""
    },
    "memory-book": {
      title: "BSCpE 3-G Memory Book",
      summary: "A responsive digital memory book for the class cohort, designed to document memories with a polished web experience.",
      points: [
        "Created a fully responsive website structure for browsing class memories.",
        "Used interactive design details to make the experience feel personal and inviting.",
        "Published the project for easy sharing and long-term access."
      ],
      link: "https://itsyssa.github.io/bscpectumain/"
    }
  };

  const openProjectModal = (projectKey) => {
    const details = projectDetails[projectKey];
    if (!details) return;

    projectModalTitle.textContent = details.title;
    projectModalSummary.textContent = details.summary;
    projectModalPoints.innerHTML = details.points.map((point) => `<li>${point}</li>`).join("");
    projectModalLink.href = details.link || "#";
    projectModalLink.style.display = details.link ? "inline-flex" : "none";
    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeProjectModal = () => {
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      if (!isTouchDevice) {
        document.body.classList.add("cursor-view-details");
      }
    });

    card.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-view-details");
    });

    card.addEventListener("click", (event) => {
      if (event.target.closest(".project-details-btn, .live-site-btn, a, button")) {
        return;
      }
      openProjectModal(card.dataset.project);
    });
  });

  document.querySelectorAll(".project-details-btn").forEach((button) => {
    button.addEventListener("click", () => {
      openProjectModal(button.dataset.project);
    });
  });

  projectModalClose?.addEventListener("click", closeProjectModal);
  projectModal?.addEventListener("click", (event) => {
    if (event.target.matches("[data-close-project-modal]")) {
      closeProjectModal();
    }
  });

  const introShells = document.querySelectorAll(".intro-shell");

  if (introOverlay) {
    window.setTimeout(() => {
      introOverlay.classList.add("is-hidden");
      introShells.forEach((item) => item.classList.add("is-ready"));
      document.body.classList.add("intro-complete");
    }, prefersReducedMotion ? 120 : 2800);
  } else {
    introShells.forEach((item) => item.classList.add("is-ready"));
  }

  const setTheme = (theme) => {
    const isLight = theme === "light";
    document.body.classList.toggle("theme-light", isLight);
    document.body.classList.toggle("theme-dark", !isLight);
    const icon = isLight ? "☀" : "☾";
    const label = isLight ? "Light" : "Dark";
    const ariaLabel = isLight ? "Switch to dark theme" : "Switch to light theme";
    if (themeIcon) themeIcon.textContent = icon;
    if (themeLabel) themeLabel.textContent = label;
    if (themeToggle) themeToggle.setAttribute("aria-label", ariaLabel);
    localStorage.setItem(storageKey, theme);
  };

  const getInitialTheme = () => {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    return "dark";
  };

  setTheme(getInitialTheme());

  themeToggle?.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("theme-dark") ? "light" : "dark";
    setTheme(nextTheme);
  });

  const lightboxPrev = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");

let lightboxItems = [];
let lightboxIndex = 0;

const openLightbox = (src, caption, items = [], index = 0) => {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;

  lightboxItems = items.length
    ? items
    : [{ src, caption }];

  lightboxIndex = index;

  updateLightboxImage();

  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const updateLightboxImage = () => {
  if (!lightboxItems.length) return;

  const item = lightboxItems[lightboxIndex];

  lightboxImage.src = item.src;
  lightboxImage.alt = item.caption || "Portfolio preview";
  lightboxCaption.textContent = item.caption || "";

  // Hide navigation when there is only one image
  const hasMultipleImages = lightboxItems.length > 1;

  if (lightboxPrev) {
    lightboxPrev.style.display = hasMultipleImages ? "flex" : "none";
  }

  if (lightboxNext) {
    lightboxNext.style.display = hasMultipleImages ? "flex" : "none";
  }
};

const nextLightboxImage = () => {
  if (lightboxItems.length <= 1) return;

  lightboxIndex =
    (lightboxIndex + 1) % lightboxItems.length;

  updateLightboxImage();
};

const previousLightboxImage = () => {
  if (lightboxItems.length <= 1) return;

  lightboxIndex =
    (lightboxIndex - 1 + lightboxItems.length) %
    lightboxItems.length;

  updateLightboxImage();
};

const closeLightbox = () => {
  if (!lightbox) return;

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

document.querySelectorAll("[data-lightbox]").forEach((element) => {
  element.addEventListener("click", (event) => {

    if (event.target.closest(".project-dot")) {
      return;
    }

    const projectSlideshow =
      element.closest(".project-slideshow");

    if (projectSlideshow) {

      const projectImages = Array.from(
        projectSlideshow.querySelectorAll("[data-lightbox]")
      );

      const items = projectImages.map((image) => ({
        src: image.dataset.lightbox,
        caption:
          image.dataset.caption ||
          image.getAttribute("alt") ||
          "Portfolio preview"
      }));

      const index = projectImages.indexOf(element);

      openLightbox(
        element.dataset.lightbox,
        element.dataset.caption,
        items,
        index
      );

      return;
    }

    openLightbox(
      element.dataset.lightbox,
      element.dataset.caption ||
        element.getAttribute("alt") ||
        "Portfolio preview"
    );
  });
});

lightboxPrev?.addEventListener("click", (event) => {
  event.stopPropagation();
  previousLightboxImage();
});

lightboxNext?.addEventListener("click", (event) => {
  event.stopPropagation();
  nextLightboxImage();
});

closeButton?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

  document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeProjectModal();
  }

  if (
    lightbox?.classList.contains("is-open") &&
    event.key === "ArrowRight"
  ) {
    nextLightboxImage();
  }

  if (
    lightbox?.classList.contains("is-open") &&
    event.key === "ArrowLeft"
  ) {
    previousLightboxImage();
  }
});

  const contactForm = document.getElementById("contact-form");
  const formStatus = contactForm?.querySelector(".form-status");
  const formSubmitButton = contactForm?.querySelector(".form-submit");
  const formButtonLabel = formSubmitButton?.querySelector(".button-label");
  let isSubmitting = false;

  const setFormStatus = (message, type = "") => {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = `form-status${type ? ` ${type}` : ""}`;
  };

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const subject = String(formData.get("subject") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const accessKey = String(formData.get("access_key") || "").trim();

      if (!name || !email || !subject || !message) {
        setFormStatus("Please fill out all required fields.", "error");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        setFormStatus("Please enter a valid email address.", "error");
        return;
      }

      const placeholderAccessKey = "YOUR_WEB3FORMS_ACCESS_KEY";
      if (!accessKey || accessKey === placeholderAccessKey) {
        setFormStatus("Please replace the placeholder Web3Forms access key with your own key to enable delivery.", "error");
        return;
      }

      isSubmitting = true;
      formSubmitButton?.setAttribute("disabled", "true");
      formSubmitButton?.classList.add("is-loading");
      if (formButtonLabel) {
        formButtonLabel.textContent = "Sending...";
      }
      setFormStatus("Sending your message...");

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          subject: `New Portfolio Message — ${subject}`,
          message,
          from_name: name,
          replyto: email
        })
        });

        const result = await response.json();
        if (result?.success) {
          setFormStatus("Thank you! Your message has been sent successfully.", "success");
          contactForm.reset();
        } else {
          setFormStatus(result?.message || "Message could not be sent. Please try again later.", "error");
        }
      } catch (error) {
        setFormStatus("Message sending failed. Please try again later.", "error");
      } finally {
        isSubmitting = false;
        formSubmitButton?.removeAttribute("disabled");
        formSubmitButton?.classList.remove("is-loading");
        if (formButtonLabel) {
          formButtonLabel.textContent = "Send Message";
        }
      }
    });
  }

  if (!isTouchDevice) {
    window.addEventListener("mousemove", (event) => {
      const x = event.clientX;
      const y = event.clientY;
      if (cursorDot) {
        cursorDot.style.left = `${x}px`;
        cursorDot.style.top = `${y}px`;
      }
      if (cursorRing) {
        cursorRing.style.left = `${x}px`;
        cursorRing.style.top = `${y}px`;
      }
    });

    window.addEventListener("mousedown", () => {
      if (cursorDot) cursorDot.style.transform = "translate(-50%, -50%) scale(0.9)";
      if (cursorRing) cursorRing.style.transform = "translate(-50%, -50%) scale(0.94)";
    });

    window.addEventListener("mouseup", () => {
      if (cursorDot) cursorDot.style.transform = "translate(-50%, -50%) scale(1)";
      if (cursorRing) cursorRing.style.transform = "translate(-50%, -50%) scale(1)";
    });
  }

/* ================================
   OTHER CERTIFICATES CAROUSEL
   ================================ */

const certTrack = document.querySelector(".cert-track");
const originalCertSlides = Array.from(
  document.querySelectorAll(".cert-slide")
);

if (certTrack && originalCertSlides.length > 0) {
  const gap = 19.2;
  let currentIndex = 0;
  let autoRotate;

  // Clone first and last certificates
  const firstClone = originalCertSlides[0].cloneNode(true);
  const lastClone =
    originalCertSlides[originalCertSlides.length - 1].cloneNode(true);

  firstClone.classList.add("cert-clone");
  lastClone.classList.add("cert-clone");

  certTrack.appendChild(firstClone);
  certTrack.insertBefore(lastClone, certTrack.firstChild);

  const certSlides = Array.from(
    certTrack.querySelectorAll(".cert-slide")
  );

  // Start at the real first certificate
  currentIndex = 1;

  function updateCarousel(animate = true) {
    const slideWidth = certSlides[0].offsetWidth + gap;
    const carouselWidth = certTrack.parentElement.offsetWidth;

    const offset =
      carouselWidth / 2 -
      slideWidth / 2 -
      currentIndex * slideWidth;

    certTrack.style.transition = animate
      ? "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)"
      : "none";

    certTrack.style.transform = `translateX(${offset}px)`;

    certSlides.forEach((slide, index) => {
      slide.classList.toggle(
        "is-center",
        index === currentIndex
      );
    });
  }

  function nextCertificate() {
    currentIndex++;
    updateCarousel();

    // If we reached the cloned first certificate
    if (currentIndex === certSlides.length - 1) {
      setTimeout(() => {
        currentIndex = 1;
        updateCarousel(false);
      }, 600);
    }
  }

  function startAutoRotate() {
    clearInterval(autoRotate);

    autoRotate = setInterval(() => {
      nextCertificate();
    }, 3000);
  }

  function stopAutoRotate() {
    clearInterval(autoRotate);
  }

  // Click certificates
certSlides.forEach((slide, index) => {
  slide.addEventListener("click", () => {
    currentIndex = index;
    updateCarousel();
    startAutoRotate();

    // Open certificate image in lightbox
    const image = slide.querySelector("img");

    if (image) {
      openLightbox(
        image.src,
        image.alt || "Certificate"
      );
    }
  });
});

  // Pause on hover
  certTrack.addEventListener("mouseenter", stopAutoRotate);
  certTrack.addEventListener("mouseleave", startAutoRotate);

  // Initial position
  updateCarousel(false);

  // Start rotation
  startAutoRotate();

  // Recalculate on resize
  window.addEventListener("resize", () => {
    updateCarousel(false);
  });
}
});

document.querySelectorAll(".project-slideshow").forEach((slideshow) => {
  const slides = slideshow.querySelectorAll(".project-slide");
  const dots = slideshow.querySelectorAll(".project-dot");

  if (slides.length <= 1) return;

  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
    });

    current = index;
  }

  function nextSlide() {
    showSlide((current + 1) % slides.length);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
    });
  });

  setInterval(nextSlide, 3000);
});