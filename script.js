const themeToggle = document.getElementById("themeToggle");
const statusText = document.getElementById("statusText");
const yearEl = document.getElementById("year");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function setDarkMode(enabled) {
  document.body.classList.toggle("dark", enabled);
  document.body.classList.toggle("dark-mode", enabled);
  document.body.setAttribute("data-theme", enabled ? "dark" : "light");

  if (themeToggle) {
    themeToggle.textContent = enabled ? "Light Mode" : "Dark Mode";
  }
  if (statusText) {
    statusText.textContent = enabled ? "Dark Preview Active" : "Ready to Publish";
  }
}

themeToggle?.addEventListener("click", () => {
  const currentlyDark =
    document.body.classList.contains("dark") ||
    document.body.classList.contains("dark-mode") ||
    document.body.getAttribute("data-theme") === "dark";
  setDarkMode(!currentlyDark);
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("nameInput")?.value.trim() || "there";
  if (formFeedback) {
    formFeedback.textContent = Thanks, ${name}! Your message preview was recorded locally.;
  }
  contactForm.reset();
});