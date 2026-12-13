/* =========================================================
   Spring Thing — main.js
   1. Mark that JavaScript is running
   2. Mobile menu (hamburger) toggle
   3. Footer year
   4. Pre-select a product on the contact form (from ?product=)
   5. Contact form validation + thank-you message
   ========================================================= */

// 1. Add a "js" class to <html>. The CSS only hides the mobile menu
//    when this class exists, so the site still works without JavaScript.
document.documentElement.classList.add("js");

// 2. Mobile menu toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the menu after a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    });
  });
}

// 3. Always show the current year in the footer
document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// 4. If the URL looks like contact.html?product=Tulip%20Bouquet,
//    choose that product in the dropdown automatically.
const productSelect = document.getElementById("product");

if (productSelect) {
  const params = new URLSearchParams(window.location.search);
  const chosen = params.get("product");

  if (chosen) {
    const match = Array.from(productSelect.options).find(
      (option) => option.value === chosen
    );
    if (match) {
      productSelect.value = chosen;
    }
  }
}

// 5. Contact form validation
const form = document.getElementById("order-form");

if (form) {
  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      check: (value) => (value.trim().length >= 2 ? "" : "Please enter your name."),
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      check: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
          ? ""
          : "Please enter a valid email, like name@example.com.",
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      check: (value) =>
        value.trim().length >= 10 ? "" : "Please write at least 10 characters.",
    },
  };

  const successMessage = document.getElementById("form-success");

  // Check one field and show/hide its error message
  function validateField(field) {
    const message = field.check(field.input.value);
    field.error.textContent = message;
    field.input.classList.toggle("invalid", message !== "");
    field.input.setAttribute("aria-invalid", message !== "");
    return message === "";
  }

  // Re-check a field when the user leaves it
  Object.values(fields).forEach((field) => {
    field.input.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    // There is no server for this student site, so we stop the
    // real submit and show a friendly confirmation instead.
    event.preventDefault();

    const results = Object.values(fields).map(validateField);
    const allValid = results.every(Boolean);

    if (!allValid) {
      successMessage.hidden = true;
      const firstInvalid = Object.values(fields).find((f) =>
        f.input.classList.contains("invalid")
      );
      firstInvalid.input.focus();
      return;
    }

    successMessage.hidden = false;
    form.reset();
  });
}
