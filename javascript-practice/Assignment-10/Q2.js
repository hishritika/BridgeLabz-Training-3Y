document.addEventListener("DOMContentLoaded", function () {

    const API_URL = "http://localhost:3002/employees";
    const tableBody = document.getElementById("employeeTableBody");
    const errorBox = document.getElementById("errorBox");

    function showError(message) {
        errorBox.textContent = message;
        errorBox.style.display = "block";
    }

    function hideError() {
        errorBox.textContent = "";
        errorBox.style.display = "none";
    }

    // Helper function to update a row's badge and button label in the UI
    function applyRowStatusUI(badgeEl, buttonEl, status) {
        badgeEl.textContent = status;
        badgeEl.className = "status-badge " + (status === "active" ? "status-active" : "status-inactive");
        buttonEl.textContent = status === "active" ? "Set Inactive" : "Set Active";
        buttonEl.dataset.status = status;
    }

    // Send PATCH request using XMLHttpRequest with immediate UI update and revert on failure
    function toggleEmployeeStatus(employeeId, previousStatus, badgeEl, buttonEl) {
        hideError();

        const newStatus = previousStatus === "active" ? "inactive" : "active";

        // 1. Immediately update UI to reflect new status
        applyRowStatusUI(badgeEl, buttonEl, newStatus);

        // 2. Send PATCH request via XMLHttpRequest
        const xhr = new XMLHttpRequest();
        xhr.open("PATCH", API_URL + "/" + employeeId, true);
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.onload = function () {
            if (xhr.status < 200 || xhr.status >= 300) {
                // Revert UI and show error if server returns non-2xx status
                applyRowStatusUI(badgeEl, buttonEl, previousStatus);
                showError("Failed to update status for Employee #" + employeeId + " (HTTP " + xhr.status + "). Reverted changes.");
            }
        };

        xhr.onerror = function () {
            // Revert UI and show error if network/server request fails
            applyRowStatusUI(badgeEl, buttonEl, previousStatus);
            showError("Network error: Could not reach JSON Server on port 3002. Reverted status for Employee #" + employeeId + ".");
        };

        xhr.send(JSON.stringify({ status: newStatus }));
    }

    // Render all employees into the table
    function renderEmployees(employees) {
        tableBody.innerHTML = "";

        employees.forEach(function (emp) {
            const row = document.createElement("tr");

            const idCell = document.createElement("td");
            idCell.textContent = emp.id;

            const nameCell = document.createElement("td");
            nameCell.textContent = emp.name;

            const statusCell = document.createElement("td");
            const statusBadge = document.createElement("span");
            statusCell.appendChild(statusBadge);

            const actionCell = document.createElement("td");
            const toggleBtn = document.createElement("button");
            toggleBtn.type = "button";
            toggleBtn.className = "toggle-btn";
            actionCell.appendChild(toggleBtn);

            applyRowStatusUI(statusBadge, toggleBtn, emp.status);

            toggleBtn.addEventListener("click", function () {
                const currentStatus = toggleBtn.dataset.status;
                toggleEmployeeStatus(emp.id, currentStatus, statusBadge, toggleBtn);
            });

            row.appendChild(idCell);
            row.appendChild(nameCell);
            row.appendChild(statusCell);
            row.appendChild(actionCell);
            tableBody.appendChild(row);
        });
    }

    // Fetch all employees using XMLHttpRequest (GET)
    function fetchEmployees() {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", API_URL, true);

        xhr.onload = function () {
            if (xhr.status >= 200 && xhr.status < 300) {
                hideError();
                const employees = JSON.parse(xhr.responseText);
                renderEmployees(employees);
            } else {
                showError("Failed to load employees (HTTP " + xhr.status + ").");
            }
        };

        xhr.onerror = function () {
            tableBody.innerHTML = '<tr><td colspan="4">Unable to connect to server.</td></tr>';
            showError("Error connecting to JSON Server on port 3002. Make sure db2.json is running.");
        };

        xhr.send();
    }

    fetchEmployees();

});