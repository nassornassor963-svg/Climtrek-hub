const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const navLinks = document.querySelectorAll(".primary-nav a");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  primaryNav.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (!primaryNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const backToTop = document.querySelector(".back-to-top");
function updateBackToTop() {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelector("#year").textContent = new Date().getFullYear();

const detailContent = {
  "local-walk": {
    category: "Local experience · Sample idea",
    title: "Walk with a local guide",
    description: "Discover a landscape at a respectful pace with someone who knows its paths, seasons, and stories. A real experience should be developed with local guides and clearly describe its route, accessibility, group size, and safety details."
  },
  "clean-stay": {
    category: "Thoughtful stay · Sample idea",
    title: "Stay with a lighter footprint",
    description: "Choose accommodation that can explain its approach to energy, water, waste, and local sourcing. Climtrek Hubs has not verified or listed any operators yet, so ask providers directly before booking."
  },
  "local-culture": {
    category: "Youth & culture · Sample idea",
    title: "Learn through local stories",
    description: "Community-led cultural experiences can create a meaningful exchange when local hosts set the terms, receive fair compensation, and choose what they wish to share. Specific partners and activities are not confirmed."
  },
  "responsible-travel": {
    category: "Responsible travel · 5 min read",
    title: "How to travel thoughtfully in natural places",
    description: "Follow local guidance, keep a respectful distance from wildlife, stay on marked paths, and leave natural and cultural sites as you found them. Ask about group size and visitor guidelines before choosing an activity."
  },
  "energy-travel": {
    category: "Clean-energy stays · 4 min read",
    title: "Small choices for a lighter stay",
    description: "Travelers can ask how a stay manages energy and water, choose efficient transport where practical, and support businesses that share clear, verifiable sustainability practices. Avoid assuming that a green label alone tells the whole story."
  },
  "community-travel": {
    category: "Local communities · 6 min read",
    title: "Meet the people who make a place memorable",
    description: "Local guides, craftspeople, cooks, and hosts bring a place to life. Choose experiences where community members lead the activity, set appropriate boundaries, and share fairly in the benefits of tourism."
  }
};

const detailDialog = document.querySelector(".detail-dialog");
const detailCategory = document.querySelector("#detail-category");
const detailTitle = document.querySelector("#detail-title");
const detailDescription = document.querySelector("#detail-description");
document.querySelectorAll(".detail-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const detail = detailContent[trigger.dataset.detail];
    if (!detail) return;
    detailCategory.textContent = detail.category;
    detailTitle.textContent = detail.title;
    detailDescription.textContent = detail.description;
    detailDialog.showModal();
  });
});
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) detailDialog.close();
});
detailDialog.querySelector('a[href="#contact"]').addEventListener("click", () => detailDialog.close());

const contactForm = document.querySelector("#contact-form");
const formStatus = contactForm.querySelector(".form-status");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.classList.remove("error");

  if (!contactForm.checkValidity()) {
    const invalidField = contactForm.querySelector(":invalid");
    formStatus.textContent = "Please complete all fields with a valid email address.";
    formStatus.classList.add("error");
    invalidField.focus();
    return;
  }

  formStatus.textContent = "Your inquiry passed the demo checks. It has not been sent or saved.";
  contactForm.reset();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 700) closeMenu();
});
