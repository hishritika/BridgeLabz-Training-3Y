const dropdownContainer = document.getElementById("dropdownContainer");
const options = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

// Create dropdown toggle button
const dropdownBtn = document.createElement("button");
dropdownBtn.type = "button";
dropdownBtn.className = "dropdown-btn";
dropdownBtn.textContent = "Select a Technology ▼";

// Create options list (without using <select>)
const optionsList = document.createElement("ul");
optionsList.className = "dropdown-menu";

for (let i = 0; i < options.length; i++) {
    const listItem = document.createElement("li");
    listItem.textContent = options[i];
    optionsList.appendChild(listItem);
}

dropdownContainer.appendChild(dropdownBtn);
dropdownContainer.appendChild(optionsList);

let isOpen = false;

// Helper function to open or close the dropdown
function toggleDropdown(show) {
    isOpen = show;
    optionsList.style.display = isOpen ? "block" : "none";
}

// Button click shows/hides options
dropdownBtn.addEventListener("click", function () {
    toggleDropdown(!isOpen);
});

// Clicking an option updates the button text and closes the menu
optionsList.addEventListener("click", function (event) {
    if (event.target.tagName === "LI") {
        dropdownBtn.textContent = event.target.textContent + " ▼";
        toggleDropdown(false);
    }
});

// Close dropdown when clicking outside using the CAPTURING phase (3rd argument = true)
document.addEventListener("click", function (event) {
    if (isOpen && !dropdownContainer.contains(event.target)) {
        toggleDropdown(false);
    }
}, true);