"use strict";

const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

// Mobile navigation
const menuToggle = qs(".menu-toggle");
const navList = qs(".nav-list");

function closeMenu() {
  if (!menuToggle || !navList) return;
  menuToggle.setAttribute("aria-expanded", "false");
  navList.classList.remove("is-open");
  document.body.classList.remove("nav-open");
}

if (menuToggle && navList) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navList.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("nav-open", !isOpen);
  });

  qsa("a", navList).forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

// Sticky header style
const header = qs(".site-header");
function updateHeader() {
  header?.classList.toggle("scrolled", window.scrollY > 20);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// Menu and gallery filters
qsa("[data-filter-group]").forEach((group) => {
  const targetSelector = group.dataset.filterTarget;
  const items = qsa(targetSelector);
  const buttons = qsa("[data-filter]", group);

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((btn) => {
        btn.classList.toggle("is-active", btn === button);
        btn.setAttribute("aria-pressed", String(btn === button));
      });
      items.forEach((item) => {
        item.hidden = !(filter === "all" || item.dataset.category === filter);
      });
    });
  });
});

// Gallery lightbox
const lightbox = qs(".lightbox");
const lightboxImage = qs(".lightbox img");
const lightboxCaption = qs(".lightbox-caption");
const lightboxClose = qs(".lightbox-close");
let lastFocusedGalleryButton = null;

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocusedGalleryButton?.focus();
}

qsa(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lastFocusedGalleryButton = item;
    const image = qs("img", item);
    lightboxImage.src = item.dataset.full || image.src;
    lightboxImage.alt = image.alt;
    if (lightboxCaption) lightboxCaption.textContent = image.alt;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox?.classList.contains("is-open")) closeLightbox();
});

// Demo-only form handler. Replace this with Formspree, Netlify Forms, PHP, etc.
qsa("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = qs(".form-status", form);
    if (status) {
      status.textContent = "Demo submitted. Connect this form to your preferred form service before publishing.";
      status.classList.add("show");
      status.focus();
    }
    form.reset();
  });
});

// Reveal-on-scroll animation
const revealItems = qsa(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Current year
qsa("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
