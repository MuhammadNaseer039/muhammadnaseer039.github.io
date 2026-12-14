// Personalize the links and contact details in the CONFIG section before publishing.
const CONFIG = {
  email: "naseershabbir954@gmail.com",
  github: "https://github.com/MuhammadNaseer039",
  linkedin: "https://www.linkedin.com/in/muhammad-naseer-92250b223/"
};

document.getElementById("year").textContent = new Date().getFullYear();

const emailLink = document.getElementById("emailLink");
emailLink.href = `mailto:${CONFIG.email}`;
emailLink.innerHTML = `${CONFIG.email} <span>↗</span>`;
document.getElementById("githubLink").href = CONFIG.github;
document.getElementById("linkedinLink").href = CONFIG.linkedin;

// Small rotating role line.
const roleElement = document.getElementById("typedRole");
const roles = ["reliable web applications.", "clean backend APIs.", "responsive user interfaces.", "practical software solutions."];
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = false;

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    roleElement.textContent = current.slice(0, charIndex);
    if (charIndex >= current.length) {
      deleting = true;
      setTimeout(typeRole, 1700);
      return;
    }
  } else {
    charIndex--;
    roleElement.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 35 : 65);
}
setTimeout(typeRole, 1800);

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Reading progress indicator.
const progress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${percent}%`;
}, { passive: true });
