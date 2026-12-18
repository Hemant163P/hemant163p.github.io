// Responsive navigation
const mobileMenu = document.getElementById("mobileMenu");
const navMenu = document.getElementById("navMenu");

mobileMenu.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  mobileMenu.setAttribute("aria-expanded", String(isOpen));
  mobileMenu.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
  });
});

// Dark / light theme with saved preference
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");
const rootElement = document.documentElement;

function applyTheme(theme) {
  rootElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeIcon.textContent = isDark ? "☼" : "☾";
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", isDark ? "#090b12" : "#f3f5fa");
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("hemantPortfolioTheme") || "dark";
} catch (error) {
  // Local storage may be unavailable in strict browser modes; the page still works.
}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("hemantPortfolioTheme", nextTheme);
  } catch (error) {
    // Theme switching still works for this page view.
  }
});

// Scroll reveal animations
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Add a small stagger to project cards when they enter the page.
document.querySelectorAll(".project-card").forEach((card, index) => {
  card.style.transitionDelay = `${index * 70}ms`;
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Copy email interaction
const emailAddress = "hemant.pkha@gmail.com";
const copyEmailButton = document.getElementById("copyEmail");
const copyFeedback = document.getElementById("copyFeedback");

copyEmailButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailAddress);
    copyFeedback.textContent = "Email address copied to clipboard.";
  } catch (error) {
    copyFeedback.textContent = `Email: ${emailAddress}`;
  }
});
