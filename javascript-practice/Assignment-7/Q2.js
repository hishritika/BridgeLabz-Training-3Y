const textBox = document.getElementById("textBox");
const charCounter = document.getElementById("charCounter");
const resetBtn = document.getElementById("resetBtn");

const maxLimit = 100;

// Function to update remaining character count and warning colors
function updateCounter() {
    const currentLength = textBox.value.length;
    const remaining = maxLimit - currentLength;

    charCounter.textContent = "Remaining characters: " + remaining;

    // Reset warning classes first
    charCounter.classList.remove("yellow-warning", "red-warning");

    if (remaining === 0) {
        charCounter.classList.add("red-warning");
    } else if (remaining <= 20) {
        charCounter.classList.add("yellow-warning");
    }
}

// Prevent typing when 0 characters are left
textBox.addEventListener("keydown", function (event) {
    const allowedKeys = [
        "Backspace",
        "Delete",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Tab"
    ];

    // Allow navigation/delete keys and Ctrl/Cmd shortcuts (like Ctrl+A, Ctrl+C)
    if (allowedKeys.includes(event.key) || event.ctrlKey || event.metaKey) {
        return;
    }

    if (textBox.value.length >= maxLimit) {
        event.preventDefault();
    }
});

// Update counter as user types (also handles pasted text)
textBox.addEventListener("input", function () {
    if (textBox.value.length > maxLimit) {
        textBox.value = textBox.value.slice(0, maxLimit);
    }
    updateCounter();
});

// Reset button clears text area and restores counter
resetBtn.addEventListener("click", function () {
    textBox.value = "";
    updateCounter();
});