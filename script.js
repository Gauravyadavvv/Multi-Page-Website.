// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== MOBILE MENU TOGGLE =====
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const navLinks = document.querySelector(".nav-links");

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const spans = mobileMenuBtn.querySelectorAll("span");
    spans.forEach((span) => span.classList.toggle("active"));
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      const spans = mobileMenuBtn.querySelectorAll("span");
      spans.forEach((span) => span.classList.remove("active"));
    });
  });
}

// ===== ACTIVE NAV LINK BASED ON CURRENT PAGE =====
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((link) => {
  const linkPage = link.getAttribute("href");
  if (linkPage === currentPage) {
    link.classList.add("active");
  }
});

// ===== CONTACT FORM VALIDATION =====
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    // Get form fields
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    // Clear previous errors
    clearError(nameInput);
    clearError(emailInput);
    clearError(messageInput);

    // Validate Name
    if (!nameInput.value.trim()) {
      showError(nameInput, "Name is required.");
      isValid = false;
    }

    // Validate Email
    if (!emailInput.value.trim()) {
      showError(emailInput, "Email is required.");
      isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim()) {
      showError(messageInput, "Message is required.");
      isValid = false;
    }

    if (isValid) {
      alert("Thank you! Your message has been sent successfully.");
      contactForm.reset();
    }
  });
}

function showError(input, message) {
  const formGroup = input.parentElement;
  formGroup.classList.add("error");
  const errorElem = formGroup.querySelector(".error-message");
  if (errorElem) {
    errorElem.textContent = message;
    errorElem.style.display = "block";
  }
}

function clearError(input) {
  const formGroup = input.parentElement;
  formGroup.classList.remove("error");
  const errorElem = formGroup.querySelector(".error-message");
  if (errorElem) {
    errorElem.style.display = "none";
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Real-time validation on input
document.querySelectorAll(".form-group input, .form-group textarea").forEach((input) => {
  input.addEventListener("input", () => {
    if (input.parentElement.classList.contains("error")) {
      clearError(input);
    }
  });
});