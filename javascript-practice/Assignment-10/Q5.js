document.addEventListener("DOMContentLoaded", function () {

    const BASE_URL = "http://localhost:3005/timetable";
    const daySelect = document.getElementById("daySelect");
    const timetableContainer = document.getElementById("timetableContainer");
    const errorBox = document.getElementById("errorBox");

    function showError(message) {
        errorBox.textContent = message;
        errorBox.style.display = "block";
    }

    function hideError() {
        errorBox.textContent = "";
        errorBox.style.display = "none";
    }

    // Dynamically render schedule table or "No classes today." message
    function renderTimetable(classes) {
        timetableContainer.innerHTML = "";

        if (classes.length === 0) {
            const emptyDiv = document.createElement("div");
            emptyDiv.className = "no-classes-msg";
            emptyDiv.textContent = "No classes today.";
            timetableContainer.appendChild(emptyDiv);
            return;
        }

        const table = document.createElement("table");

        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");

        const headers = ["Subject Name", "Faculty", "Time"];
        headers.forEach(function (headingText) {
            const th = document.createElement("th");
            th.textContent = headingText;
            headerRow.appendChild(th);
        });

        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");

        classes.forEach(function (item) {
            const row = document.createElement("tr");

            const subjectCell = document.createElement("td");
            subjectCell.textContent = item.subject;

            const facultyCell = document.createElement("td");
            facultyCell.textContent = item.faculty;

            const timeCell = document.createElement("td");
            timeCell.textContent = item.time;

            row.appendChild(subjectCell);
            row.appendChild(facultyCell);
            row.appendChild(timeCell);
            tbody.appendChild(row);
        });

        table.appendChild(tbody);
        timetableContainer.appendChild(table);
    }

    // Fetch timetable for selected weekday using Fetch API
    function fetchTimetable(selectedDay) {
        const url = BASE_URL + "?day=" + encodeURIComponent(selectedDay);

        fetch(url)
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP error: " + response.status);
                }
                return response.json();
            })
            .then(function (data) {
                hideError();
                renderTimetable(data);
            })
            .catch(function () {
                timetableContainer.innerHTML = "";
                showError("Error connecting to JSON Server on port 3005. Make sure db5.json is running.");
            });
    }

    // Load Monday's timetable initially
    fetchTimetable(daySelect.value);

    // Fetch and render timetable whenever weekday dropdown changes
    daySelect.addEventListener("change", function () {
        fetchTimetable(daySelect.value);
    });

});