const steps = document.querySelectorAll(".step");
const stepIndicator = document.getElementById("stepIndicator");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");

const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const formContainer = document.getElementById("formContainer");
const summaryBox = document.getElementById("summaryBox");

let currentStep = 0;

// Update visible step and navigation buttons
function showStep(stepIndex) {
    for (let i = 0; i < steps.length; i++) {
        steps[i].classList.remove("active");
    }
    steps[stepIndex].classList.add("active");

    stepIndicator.textContent = "Step " + (stepIndex + 1) + " of " + steps.length;

    // Hide Back button on the first step
    if (stepIndex === 0) {
        backBtn.style.visibility = "hidden";
    } else {
        backBtn.style.visibility = "visible";
    }

    // Change Next button text on the last step
    if (stepIndex === steps.length - 1) {
        nextBtn.textContent = "Submit";
    } else {
        nextBtn.textContent = "Next";
    }
}

// Validate input of the current step
function validateCurrentStep() {
    if (currentStep === 0) {
        const nameValue = nameInput.value.trim();
        if (nameValue === "") {
            nameError.textContent = "Name cannot be empty.";
            return false;
        }
        nameError.textContent = "";
        return true;
    }

    if (currentStep === 1) {
        const emailValue = emailInput.value.trim();
        if (emailValue === "" || !emailValue.includes("@") || !emailValue.includes(".")) {
            emailError.textContent = "Please enter a valid email address.";
            return false;
        }
        emailError.textContent = "";
        return true;
    }

    if (currentStep === 2) {
        const passwordValue = passwordInput.value.trim();
        if (passwordValue.length < 6) {
            passwordError.textContent = "Password must be at least 6 characters.";
            return false;
        }
        passwordError.textContent = "";
        return true;
    }

    return false;
}

// Next / Submit button click handler
nextBtn.addEventListener("click", function () {
    if (!validateCurrentStep()) {
        return;
    }

    if (currentStep < steps.length - 1) {
        currentStep++;
        showStep(currentStep);
    } else {
        // Show final summary when all 3 steps are complete
        document.getElementById("summaryName").textContent = nameInput.value.trim();
        document.getElementById("summaryEmail").textContent = emailInput.value.trim();
        document.getElementById("summaryPassword").textContent = passwordInput.value.trim();

        formContainer.style.display = "none";
        summaryBox.style.display = "block";
    }
});

// Back button click handler
backBtn.addEventListener("click", function () {
    if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
    }
});