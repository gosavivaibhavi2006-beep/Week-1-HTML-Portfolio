
// ==========================================
// FEATURE 1: DARK / LIGHT MODE
// ==========================================

// Get the theme toggle button
const themeToggle = document.getElementById("themeToggle");

// Add click event to the button
themeToggle.addEventListener("click", function () {

    // Toggle dark mode class on the body
    document.body.classList.toggle("dark-mode");

    // Change button text according to the theme
    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

});


// ==========================================
// FEATURE 2: CONTACT FORM VALIDATION
// ==========================================

// Get contact form elements
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");

// Check the form when submitted
contactForm.addEventListener("submit", function (event) {

    // Prevent the form from submitting normally
    event.preventDefault();

    // Clear previous messages
    emailError.textContent = "";
    formSuccess.textContent = "";

    // Check the other required fields
    if (!contactForm.elements.name.checkValidity() ||
        !contactForm.elements.message.checkValidity()) {

        contactForm.reportValidity();
        return;

    }

    // Get email value and remove extra spaces
    const email = emailInput.value.trim();

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check whether email is empty
    if (email === "") {

        emailError.textContent = "Email is required!";
        emailInput.focus();

    }

    // Check whether email is valid
    else if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email address!";
        emailInput.focus();

    }

    // If email is valid
    else {

        emailError.textContent = "";

        formSuccess.textContent =
            "Email validation successful! Your email is valid.";

    }

});


// Remove email error when the user starts typing
emailInput.addEventListener("input", function () {

    emailError.textContent = "";
    formSuccess.textContent = "";

});


// ==========================================
// FEATURE 3: BACK TO TOP BUTTON
// ==========================================

// Get Back to Top button
const backToTop = document.getElementById("backToTop");

// Detect scrolling
window.addEventListener("scroll", function () {

    // Show button after scrolling 300 pixels
    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

}, { passive: true });


// Scroll smoothly to the top when clicked
backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});
