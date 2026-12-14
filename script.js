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

const counters = document.querySelectorAll("[data-count]");
function animateCounter(element) {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || "";
  const duration = 1400;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    element.textContent = `${Math.round(target * eased).toLocaleString()}${suffix}`;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.65 });
  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach((counter) => {
    counter.textContent = `${Number(counter.dataset.count).toLocaleString()}${counter.dataset.suffix || ""}`;
  });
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
  "community-greening": {
    category: "Nature restoration · Project concept",
    title: "Growing greener communities",
    description: "A community-led approach to tree planting and green-space care. Neighbors can identify local priorities, choose suitable native plants, and plan ongoing care so new green spaces can flourish."
  },
  "clean-energy": {
    category: "Clean energy · Project concept",
    title: "Powering a brighter tomorrow",
    description: "A learning program that makes renewable energy practical and approachable. Participants explore solar and wind basics, energy efficiency, and ways young people can bring clean-energy ideas to their communities."
  },
  "youth-leadership": {
    category: "Youth leadership · Project concept",
    title: "Young voices, bold solutions",
    description: "A space for young people to build environmental skills, exchange ideas, and take part in community action. The program centers youth perspectives and supports participants as they shape solutions that matter locally."
  },
  "community-story": {
    category: "Climate & community · 5 min read",
    title: "Small acts of care can grow into lasting change",
    description: "Local climate action often starts with people noticing what their neighborhood needs. Shared learning, regular community cleanups, and caring for nearby green spaces can build connection while making environmental stewardship part of everyday life."
  },
  "energy-story": {
    category: "Clean energy · 4 min read",
    title: "Reimagining energy with the next generation",
    description: "Young people can help make the energy transition more inclusive by bringing fresh perspectives to conversations about access, efficiency, and renewable power. Education and hands-on experimentation give those ideas room to grow."
  },
  "biodiversity-story": {
    category: "Biodiversity · 6 min read",
    title: "Why protecting nature begins right at home",
    description: "Healthy ecosystems depend on many small relationships between plants, wildlife, and people. Learning about local species, reducing waste, and protecting natural spaces are practical ways communities can help biodiversity thrive."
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

  formStatus.textContent = "Thanks for reaching out! This demo form is not connected to a mail service.";
  contactForm.reset();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 700) closeMenu();
});
