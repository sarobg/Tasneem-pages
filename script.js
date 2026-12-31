const themeToggle = document.getElementById("themeToggle");
const statusText = document.getElementById("statusText");
const yearEl = document.getElementById("year");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

themeToggle?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  if (statusText) {
    statusText.textContent = isDark ? "Dark Preview Active" : "Ready to Publish";
  }
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("nameInput")?.value.trim() || "there";
  formFeedback.textContent = Thanks, ${name}! Your message preview was recorded locally.;
  contactForm.reset();
});