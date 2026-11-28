const registrationForm = document.getElementById("registrationForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMsg = document.getElementById("successMsg");

// Validate Name (required)
function validateName() {
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required.";
        return false;
    }
    nameError.textContent = "";
    return true;
}

// Validate Email (required, must contain @)
function validateEmail() {
    const emailValue = emailInput.value.trim();
    if (emailValue === "") {
        emailError.textContent = "Email is required.";
        return false;
    }
    if (!emailValue.includes("@")) {
        emailError.textContent = "Email must contain '@'.";
        return false;
    }
    emailError.textContent = "";
    return true;
}

// Validate Password (minimum 6 characters)
function validatePassword() {
    if (passwordInput.value.trim().length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        return false;
    }
    passwordError.textContent = "";
    return true;
}

// Clear inline errors automatically as the user corrects each field
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", validatePassword);

// Block form submission with preventDefault() and validate all fields
registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (isNameValid && isEmailValid && isPasswordValid) {
        successMsg.textContent = "Form Submitted Successfully";
        registrationForm.reset();
    } else {
        successMsg.textContent = "";
    }
});