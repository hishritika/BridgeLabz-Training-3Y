const productInput = document.getElementById("productInput");
const addBtn = document.getElementById("addBtn");
const productList = document.getElementById("productList");

// Tracks the <li> currently in inline edit mode
let activeEditItem = null;

// Function to add a new product to the list
function addProduct() {
    const productName = productInput.value.trim();

    if (productName === "") {
        alert("Please enter a product name.");
        return;
    }

    const listItem = document.createElement("li");

    const nameSpan = document.createElement("span");
    nameSpan.textContent = productName;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    listItem.appendChild(nameSpan);
    listItem.appendChild(editBtn);
    listItem.appendChild(deleteBtn);

    productList.appendChild(listItem);
    productInput.value = "";
}

// Helper function to save the edited text and exit edit mode
function saveEditedItem(listItem) {
    const editInput = listItem.querySelector(".edit-input");
    if (!editInput) return;

    const updatedName = editInput.value.trim();
    const nameSpan = document.createElement("span");

    // Keep old text if input was left empty, otherwise save new text
    if (updatedName !== "") {
        nameSpan.textContent = updatedName;
    } else {
        nameSpan.textContent = editInput.defaultValue;
    }

    listItem.replaceChild(nameSpan, editInput);
    activeEditItem = null;
}

// Add button click event
addBtn.addEventListener("click", addProduct);

// Event delegation on parent <ul> for Edit and Delete buttons
productList.addEventListener("click", function (event) {
    const clickedElement = event.target;
    const listItem = clickedElement.parentElement;

    // Handle Delete button
    if (clickedElement.classList.contains("delete-btn")) {
        if (activeEditItem === listItem) {
            activeEditItem = null;
        }
        productList.removeChild(listItem);
    }

    // Handle Edit button
    if (clickedElement.classList.contains("edit-btn")) {
        // If another item is already being edited, auto-save it first
        if (activeEditItem && activeEditItem !== listItem) {
            saveEditedItem(activeEditItem);
        }

        // If this item is already in edit mode, save it
        if (activeEditItem === listItem) {
            saveEditedItem(listItem);
            return;
        }

        // Switch span to an inline text input
        const nameSpan = listItem.querySelector("span");
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.className = "edit-input";
        editInput.value = nameSpan.textContent;

        listItem.replaceChild(editInput, nameSpan);
        editInput.focus();

        activeEditItem = listItem;
    }
});

// Auto-save when user clicks anywhere outside the edited <li>
document.addEventListener("click", function (event) {
    if (activeEditItem && !activeEditItem.contains(event.target)) {
        saveEditedItem(activeEditItem);
    }
});