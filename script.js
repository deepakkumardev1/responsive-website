// ===== Mobile menu toggle =====
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });
}

// ===== Active link on scroll (Improved) =====
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(item => {
    item.classList.remove("active");
    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("active");
    }
  });
});

// ===== Reveal animation =====
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 80) {
      el.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ===== Footer year =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.innerText = new Date().getFullYear();

// ===== Hire Me scroll (Safe) =====
const hireBtn = document.getElementById("hireBtn");
const contactSection = document.getElementById("contact");

if (hireBtn && contactSection) {
  hireBtn.addEventListener("click", () => {
    contactSection.scrollIntoView({ behavior: "smooth" });
  });
}

// ===== Typing Animation (Fixed) =====
const typingText = document.getElementById("typingText");

const roles = [
  "Frontend Web Developer",
  "HTML • CSS Developer",
  "JavaScript Learner",
  "UI Designer (Beginner)"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingText) return;

  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingText.textContent = currentRole.substring(0, charIndex++);
    if (charIndex > currentRole.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else {
    typingText.textContent = currentRole.substring(0, charIndex--);

    if (charIndex <= 0) {
      isDeleting = false;
      charIndex = 0;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 90);
}

typeEffect();

// ===== Dark/Light Mode Toggle (with localStorage) =====
const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
  const themeIcon = themeBtn.querySelector("i");

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light");
    if (themeIcon) themeIcon.className = "fa-solid fa-sun";
  }

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");

    if (themeIcon) {
      themeIcon.className = isLight ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
  });
}
