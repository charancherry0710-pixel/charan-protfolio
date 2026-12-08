// Update these values when your contact details or resume file change.
const portfolioConfig = {
  email: "Charancherry0710@gmail.com",
  phone: "6302086462",
  resumePath: "assets/charan-resume.pdf",
  emailSubject: "Portfolio Contact – Let's Connect",
  emailBody:
    "Hello Charan,\n\nI visited your portfolio website and I'm interested in connecting with you regarding a potential opportunity.\n\nI would love to discuss this further.\n\nBest regards,\n[Your Name]",
};
const emailHref = `mailto:${portfolioConfig.email}?subject=${encodeURIComponent(portfolioConfig.emailSubject)}&body=${encodeURIComponent(portfolioConfig.emailBody)}`;

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

function closeMenu() {
  if (!menuToggle || !navLinks) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

document.querySelectorAll("[data-email-link]").forEach((link) => {
  link.setAttribute("href", emailHref);
});
document.querySelectorAll("[data-email-text]").forEach((element) => {
  element.textContent = portfolioConfig.email;
});
document.querySelectorAll("[data-phone-link]").forEach((link) => {
  link.setAttribute("href", `tel:+91${portfolioConfig.phone}`);
});
document.querySelectorAll("[data-phone-text]").forEach((element) => {
  element.textContent = portfolioConfig.phone;
});
document.querySelectorAll("[data-resume-link]").forEach((link) => {
  link.setAttribute("href", portfolioConfig.resumePath);
});

const yearElement = document.querySelector("[data-current-year]");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
