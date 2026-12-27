/* ==========================================================
   Week 4-5: JavaScript Interactions (shared by all pages)
   1. Mobile navigation toggle
   2. Dark / light theme toggle (saved in localStorage)
   3. FAQ accordion
   4. Contact form validation
   ========================================================== */

/* ---------- 1. Mobile navigation ---------- */
const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

menuToggle.addEventListener("click", function () {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "Close" : "Menu";
});

// Close the menu after a link is clicked
siteNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "Menu";
  });
});

// Press Escape to close the open menu and return focus to the button
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && siteNav.classList.contains("open")) {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "Menu";
    menuToggle.focus();
  }
});

/* ---------- 2. Theme toggle ---------- */
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function updateThemeButton() {
  const isDark = root.getAttribute("data-theme") === "dark";
  themeToggle.textContent = isDark ? "Light" : "Dark";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme"
  );
}

themeToggle.addEventListener("click", function () {
  const newTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", newTheme);
  try {
    localStorage.setItem("theme", newTheme);
  } catch (e) {
    /* storage not available, theme still works for this visit */
  }
  updateThemeButton();
});

updateThemeButton();

/* ---------- 3. FAQ accordion ---------- */
document.querySelectorAll(".accordion-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;
  });
});

/* ---------- 4. Contact form validation ---------- */
const form = document.getElementById("contact-form");

// The form only exists on contact.html
if (form) {
const statusMsg = document.getElementById("form-status");
const summary = document.getElementById("form-summary");

const validators = {
  name: function (value) {
    if (value.trim() === "") return "Please enter your name.";
    if (value.trim().length < 2) return "Name must be at least 2 characters.";
    return "";
  },
  email: function (value) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value.trim() === "") return "Please enter your email.";
    if (!emailPattern.test(value.trim())) return "Please enter a valid email, like name@example.com.";
    return "";
  },
  interest: function (value) {
    if (value === "") return "Please choose a topic.";
    return "";
  },
  message: function (value) {
    if (value.trim() === "") return "Please write a message.";
    if (value.trim().length < 10) return "Message must be at least 10 characters.";
    return "";
  }
};

function validateField(field) {
  const group = field.closest(".form-group");
  const errorBox = document.getElementById(field.id + "-error");
  const error = validators[field.id](field.value);

  errorBox.textContent = error;
  group.classList.toggle("invalid", error !== "");
  group.classList.toggle("valid", error === "");
  field.setAttribute("aria-invalid", error !== "" ? "true" : "false");

  return error === "";
}

const fields = form.querySelectorAll("input, select, textarea");

fields.forEach(function (field) {
  field.addEventListener("blur", function () {
    validateField(field);
  });
  const eventName = field.tagName === "SELECT" ? "change" : "input";
  field.addEventListener(eventName, function () {
    statusMsg.textContent = "";
    summary.hidden = true;
    if (field.closest(".form-group").classList.contains("invalid")) {
      validateField(field);
    }
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let allValid = true;
  let firstInvalid = null;

  fields.forEach(function (field) {
    const ok = validateField(field);
    if (!ok && allValid) firstInvalid = field;
    allValid = allValid && ok;
  });

  if (!allValid) {
    statusMsg.textContent = "";
    firstInvalid.focus();
    return;
  }

  // Demo only: no data is sent anywhere. Show a summary and an email link instead.
  const data = {
    name: form.elements["name"].value.trim(),
    email: form.elements["email"].value.trim(),
    interest: form.elements["interest"].value,
    message: form.elements["message"].value.trim()
  };

  document.getElementById("sum-name").textContent = data.name;
  document.getElementById("sum-email").textContent = data.email;
  document.getElementById("sum-interest").textContent = data.interest;
  document.getElementById("sum-message").textContent = data.message;

  const mailBody = "Name: " + data.name + "\nEmail: " + data.email + "\n\n" + data.message;
  document.getElementById("sum-mailto").href =
    "mailto:zain.zr1405@gmail.com?subject=" + encodeURIComponent(data.interest + " from " + data.name) +
    "&body=" + encodeURIComponent(mailBody);

  summary.hidden = false;
  statusMsg.textContent = "Thank you! Your message was validated successfully (demo form).";
  form.reset();
  form.querySelectorAll(".form-group").forEach(function (group) {
    group.classList.remove("valid", "invalid");
  });
});
}
