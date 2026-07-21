/**
 * Iteration Studios LLC — site interactions
 * Smooth section nav, sticky header, form feedback, scroll reveals
 */

(() => {
  "use strict";

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const yearEl = document.getElementById("year");

  /* Copyright year */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Sticky header state */
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  /* Mobile menu */
  const closeMenu = () => {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  const openMenu = () => {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", "true");
    navMenu.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      if (expanded) closeMenu();
      else openMenu();
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  /* Active nav link by section in view */
  const setActiveLink = () => {
    const scrollPos = window.scrollY + header.offsetHeight + 48;
    let current = "home";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      const id = href.replace("#", "");
      link.classList.toggle("active", id === current);
    });
  };

  /* Scroll reveals */
  const revealEls = document.querySelectorAll(
    ".section-header, .about-narrative, .about-gallery, .vision-card, .work-card, .contact-panel, .legal-block"
  );

  revealEls.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Contact form — client-side validation + placeholder submit */
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.querySelector("#name");
      const email = form.querySelector("#email");
      const message = form.querySelector("#message");
      const fields = [name, email, message];

      let valid = true;
      fields.forEach((field) => {
        if (!field) return;
        const empty = !field.value.trim();
        const emailBad =
          field.type === "email" &&
          field.value.trim() &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());

        if (empty || emailBad) {
          field.classList.add("is-invalid");
          valid = false;
        } else {
          field.classList.remove("is-invalid");
        }
      });

      if (!valid) {
        formStatus.textContent = "Please complete all fields with a valid email.";
        formStatus.classList.add("is-error");
        return;
      }

      formStatus.classList.remove("is-error");
      formStatus.textContent =
        "Thank you. Your message is ready to send — connect a backend or email service to deliver it.";
      form.reset();
    });
  }

  /* Listeners */
  window.addEventListener(
    "scroll",
    () => {
      onScrollHeader();
      setActiveLink();
    },
    { passive: true }
  );

  onScrollHeader();
  setActiveLink();
})();
