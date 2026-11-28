$(document).ready(function () {

    // Existing registered emails list to verify email uniqueness
    const registeredEmails = [
        "admin@example.com",
        "student@college.edu",
        "user1@test.com",
        "demo@domain.com",
        "info@portal.org"
    ];

    function updateRegisteredEmailsDisplay() {
        $("#existingEmailsDisplay").text(registeredEmails.join(", "));
    }
    updateRegisteredEmailsDisplay();

    // Helper functions to highlight invalid/valid fields dynamically using jQuery .css()
    function setInvalid($input, $errorSpan, message) {
        $input.css("border", "2px solid #dc2626");
        $errorSpan.text(message);
    }

    function setValid($input, $errorSpan) {
        $input.css("border", "2px solid #16a34a");
        $errorSpan.text("");
    }

    // 1. Validate Name field -> must not be empty
    function validateName() {
        const nameVal = $("#nameInput").val().trim();
        if (nameVal === "") {
            setInvalid($("#nameInput"), $("#nameError"), "Name is required and cannot be empty.");
            return false;
        }
        setValid($("#nameInput"), $("#nameError"));
        return true;
    }

    // 2. Validate Email field -> valid format AND uniqueness
    function validateEmail() {
        const emailVal = $("#emailInput").val().trim().toLowerCase();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailVal === "") {
            setInvalid($("#emailInput"), $("#emailError"), "Email address is required.");
            return false;
        }
        if (!emailPattern.test(emailVal)) {
            setInvalid($("#emailInput"), $("#emailError"), "Please enter a valid email format (e.g., name@domain.com).");
            return false;
        }
        if (registeredEmails.includes(emailVal)) {
            setInvalid($("#emailInput"), $("#emailError"), "This email is already registered. Please use a unique email.");
            return false;
        }

        setValid($("#emailInput"), $("#emailError"));
        return true;
    }

    // 3. Validate Password field -> minimum 8 characters
    function validatePassword() {
        const passwordVal = $("#passwordInput").val();
        if (passwordVal.length < 8) {
            setInvalid($("#passwordInput"), $("#passwordError"), "Password must be at least 8 characters long.");
            return false;
        }
        setValid($("#passwordInput"), $("#passwordError"));
        return true;
    }

    // 5. Real-time field validation & red border highlighting as user types or leaves a field
    $("#nameInput").on("keyup blur", validateName);
    $("#emailInput").on("keyup blur", validateEmail);
    $("#passwordInput").on("keyup blur", validatePassword);

    // 4. Form submission check -> show success message only if all fields are valid
    $("#registrationForm").on("submit", function (event) {
        event.preventDefault();
        $("#successBox").hide();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();

        if (isNameValid && isEmailValid && isPasswordValid) {
            const userName = $("#nameInput").val().trim();
            const userEmail = $("#emailInput").val().trim().toLowerCase();

            // Store newly registered email so duplicate submission is caught immediately
            registeredEmails.push(userEmail);
            updateRegisteredEmailsDisplay();

            $("#successBox")
                .text("Registration successful! Welcome, " + userName + " (" + userEmail + ").")
                .fadeIn(200);

            // Reset inputs and restore default border styling
            $("#registrationForm")[0].reset();
            $("#nameInput, #emailInput, #passwordInput").css("border", "1px solid #94a3b8");
        }
    });

});