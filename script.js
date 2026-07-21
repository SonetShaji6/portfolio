const navToggle = document.querySelector(".nav-toggle");
const siteMenu = document.querySelector(".site-menu");
const year = document.querySelector("#year");
const revealItems = document.querySelectorAll(".reveal");
const contactForm = document.querySelector(".contact-form");
const ambient = document.querySelector(".ambient");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && siteMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    siteMenu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  siteMenu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navToggle.setAttribute("aria-expanded", "false");
      siteMenu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px",
  },
);

revealItems.forEach((item) => revealObserver.observe(item));

if (ambient) {
  window.addEventListener("pointermove", (event) => {
    const x = Math.round((event.clientX / window.innerWidth) * 100);
    const y = Math.round((event.clientY / window.innerHeight) * 100);

    ambient.style.setProperty("--orb-x", `${x}%`);
    ambient.style.setProperty("--orb-y", `${y}%`);
  });
}

if (contactForm?.dataset.contactPending === "true") {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = contactForm.querySelector(".form-note");

    if (note) {
      note.textContent = "Share your email to activate direct contact.";
    }

    document.querySelector("#content-questions")?.scrollIntoView({ behavior: "smooth" });
  });
}
