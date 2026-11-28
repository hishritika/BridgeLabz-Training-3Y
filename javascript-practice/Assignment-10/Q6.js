document.addEventListener("DOMContentLoaded", function () {

    const API_URL = "http://localhost:3006/users";
    const registerForm = document.getElementById("registerForm");
    const statusMessage = document.getElementById("statusMessage");
    const registeredUsersList = document.getElementById("registeredUsersList");

    function showStatus(text, isError) {
        statusMessage.textContent = text;
        statusMessage.className = isError ? "msg-error" : "msg-success";
        statusMessage.style.display = "block";
    }

    // Load and display current users from db6.json
    function loadRegisteredUsers() {
        axios.get(API_URL)
            .then(function (response) {
                registeredUsersList.innerHTML = "";
                response.data.forEach(function (user) {
                    const li = document.createElement("li");
                    li.textContent = user.name + " (" + user.email + ")";
                    registeredUsersList.appendChild(li);
                });
            })
            .catch(function () {
                registeredUsersList.innerHTML = "<li>Error connecting to JSON Server on port 3006.</li>";
            });
    }

    loadRegisteredUsers();

    // Form submit: 1) Check duplicate email via GET  2) Submit via Axios POST if unique
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("nameInput").value.trim();
        const email = document.getElementById("emailInput").value.trim().toLowerCase();
        const password = document.getElementById("passwordInput").value.trim();

        if (!name || !email || !password) {
            showStatus("Please fill in all fields.", true);
            return;
        }

        // Step 1: Check if email already exists using GET /users?email=...
        axios.get(API_URL, {
            params: { email: email }
        })
            .then(function (getResponse) {
                const existingUsers = getResponse.data;

                if (existingUsers.length > 0) {
                    // Email already registered -> stop and show error
                    showStatus("Email already registered.", true);
                    return null;
                }

                // Step 2: Otherwise -> Submit new user using Axios POST
                return axios.post(API_URL, {
                    name: name,
                    email: email,
                    password: password
                });
            })
            .then(function (postResponse) {
                if (postResponse) {
                    showStatus("User registered successfully: " + name + " (" + email + ")", false);
                    registerForm.reset();
                    loadRegisteredUsers();
                }
            })
            .catch(function () {
                showStatus("Error connecting to JSON Server on port 3006. Make sure db6.json is running.", true);
            });
    });

});