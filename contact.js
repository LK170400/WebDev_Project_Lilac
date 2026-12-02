// contact.js - Beginner-friendly JavaScript validation for the contact form

const form = document.getElementById("contact-form");
const successBox = document.getElementById("form-success");
const messageField = document.getElementById("message");
const charCount = document.getElementById("char-count");

const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const email = document.getElementById("email");
const reason = document.getElementById("reason");

// Helper function to show or clear an error message
function setError(field, message) {
  const errorBox = document.getElementById(field.id + "-error");
  
  if (message) {
    // Show the error
    errorBox.textContent = "Error: " + message;
    field.classList.add("invalid");
    return false; // Returns false because validation failed
  } else {
    // Clear the error
    errorBox.textContent = "";
    field.classList.remove("invalid");
    return true; // Returns true because validation passed
  }
}

// 1. Validate Names (First and Last)
function validateName(field, label) {
  const value = field.value.trim();
  // Simplified pattern: allows letters, spaces, hyphens, and apostrophes
  const lettersOnly = /^[A-Za-z\s'-]+$/;

  if (value === "") {
    return setError(field, label + " is required.");
  }
  if (value.length < 2) {
    return setError(field, label + " must be at least 2 characters.");
  }
  if (!lettersOnly.test(value)) {
    return setError(field, label + " can only contain letters, spaces, hyphens and apostrophes.");
  }
  
  return setError(field, ""); // Clears error
}

// 2. Validate Email
function validateEmail(field) {
  const value = field.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (value === "") {
    return setError(field, "Email address is required.");
  }
  if (!emailPattern.test(value)) {
    return setError(field, "Please enter a valid email address.");
  }

  return setError(field, "");
}

// 3. Validate Reason Selection
function validateReason(field) {
  if (field.value === "") {
    return setError(field, "Please choose a reason for your inquiry.");
  }
  return setError(field, "");
}

// 4. Validate Message
function validateMessage(field) {
  const value = field.value.trim();
  
  if (value === "") {
    return setError(field, "Message is required.");
  }
  if (value.length < 10) {
    return setError(field, "Message must be at least 10 characters.");
  }
  if (value.length > 500) {
    return setError(field, "Message must be 500 characters or fewer.");
  }

  return setError(field, "");
}

// Live character counter for the message box
messageField.addEventListener("input", function() {
  charCount.textContent = messageField.value.length + " / 500";
});

// Run validation as soon as the user leaves a field (blur event)
firstName.addEventListener("blur", () => validateName(firstName, "First name"));
lastName.addEventListener("blur", () => validateName(lastName, "Last name"));
email.addEventListener("blur", () => validateEmail(email));
reason.addEventListener("change", () => validateReason(reason));
messageField.addEventListener("blur", () => validateMessage(messageField));

// Handle form submission
form.addEventListener("submit", function(event) {
  event.preventDefault(); // Stop the page from reloading
  successBox.hidden = true;

  // Run each check and store the results
  const isFirstValid = validateName(firstName, "First name");
  const isLastValid = validateName(lastName, "Last name");
  const isEmailValid = validateEmail(email);
  const isReasonValid = validateReason(reason);
  const isMessageValid = validateMessage(messageField);

  // Check if any field failed validation
  const formIsValid = isFirstValid && isLastValid && isEmailValid && isReasonValid && isMessageValid;

  if (!formIsValid) {
    // Focus on the first invalid field found on the form
    const firstInvalidField = form.querySelector(".invalid");
    if (firstInvalidField) {
      firstInvalidField.focus();
    }
    return;
  }

  // If everything is valid, show success message
  successBox.textContent = "Success! Thank you, " + firstName.value.trim() + ". Your message has been sent.";
  successBox.hidden = false;
  successBox.focus();
  
  form.reset();
  charCount.textContent = "0 / 500";
});