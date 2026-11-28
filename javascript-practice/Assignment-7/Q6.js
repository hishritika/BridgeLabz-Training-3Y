const searchInput = document.getElementById("searchInput");
const studentTableBody = document.getElementById("studentTableBody");
const noResultsMsg = document.getElementById("noResultsMsg");

// Filter table rows in real time as user types
searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase().trim();
    const rows = studentTableBody.getElementsByTagName("tr");
    let visibleCount = 0;

    for (let i = 0; i < rows.length; i++) {
        const rowText = rows[i].textContent.toLowerCase();

        // Show row if it matches the search text, otherwise hide it
        if (rowText.includes(searchText)) {
            rows[i].style.display = "";
            visibleCount++;
        } else {
            rows[i].style.display = "none";
        }
    }

    // Show "No results found" message if no rows match
    if (visibleCount === 0) {
        noResultsMsg.style.display = "block";
    } else {
        noResultsMsg.style.display = "none";
    }
});