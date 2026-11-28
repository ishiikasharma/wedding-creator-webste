
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.textContent = navLinks.classList.contains("active")
    ? "✕"
    : "☰";
});

// Close mobile menu after clicking a navigation link
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// Contact form demo
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = contactForm.elements["name"].value.trim();
  const email = contactForm.elements["email"].value.trim();

  if (!name || !email) {
    formMessage.textContent = "Please fill in your name and email.";
    return;
  }

  const subject = encodeURIComponent("Wedding Content Enquiry");
  const body = encodeURIComponent(
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Wedding Date: " + contactForm.elements["date"].value + "\n" +
    "Service: " + contactForm.elements["service"].value + "\n" +
    "Message: " + contactForm.elements["message"].value
  );

  // Replace this email with your actual business email
  window.location.href =
    `mailto:hello@example.com?subject=${subject}&body=${body}`;

  formMessage.textContent = "Your email app will open with your enquiry.";
});
