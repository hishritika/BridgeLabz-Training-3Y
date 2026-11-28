$(document).ready(function () {

    const totalCourses = $(".course-card").length;

    // Store original plain text for each title and description so highlights can be safely reset
    $(".course-title, .course-desc").each(function () {
        $(this).attr("data-original", $(this).text());
    });

    // Helper function to escape special regex characters in user search input
    function escapeRegExp(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    // Core function to filter courses, highlight matched text with .css(), and update count
    function filterCourses() {
        const query = $("#searchInput").val().trim();
        const lowerQuery = query.toLowerCase();
        let matchedCount = 0;

        $(".course-card").each(function () {
            const $card = $(this);
            const $titleEl = $card.find(".course-title");
            const $descEl = $card.find(".course-desc");

            const originalTitle = $titleEl.attr("data-original");
            const originalDesc = $descEl.attr("data-original");

            // Always reset HTML back to plain original text before checking
            $titleEl.text(originalTitle);
            $descEl.text(originalDesc);

            // Check if search query is empty or matches title/description
            const isMatch =
                lowerQuery === "" ||
                originalTitle.toLowerCase().includes(lowerQuery) ||
                originalDesc.toLowerCase().includes(lowerQuery);

            // 3. Toggle visibility of courses based on whether they match the search
            $card.toggle(isMatch);

            if (isMatch) {
                matchedCount++;

                // 2. Highlight matched text using jQuery .css() when search text is non-empty
                if (query !== "") {
                    const regex = new RegExp("(" + escapeRegExp(query) + ")", "gi");
                    $titleEl.html(originalTitle.replace(regex, '<span class="highlight">$1</span>'));
                    $descEl.html(originalDesc.replace(regex, '<span class="highlight">$1</span>'));

                    $card.find(".highlight").css({
                        "background-color": "#fef08a",
                        "color": "#111827",
                        "font-weight": "bold",
                        "padding": "0 2px",
                        "border-radius": "2px"
                    });
                }
            }
        });

        // 4. Dynamically display the count of matched courses
        if (matchedCount === 0) {
            $("#courseCount").text("No matching courses found (0 of " + totalCourses + ")");
        } else {
            $("#courseCount").text("Showing " + matchedCount + " of " + totalCourses + " courses");
        }
    }

    // 1. Filter courses in real-time as the user types using .keyup()
    $("#searchInput").keyup(function () {
        filterCourses();
    });

    // 5. Clear search -> reset input, remove highlights, and show all courses
    $("#clearSearchBtn").click(function () {
        $("#searchInput").val("");
        filterCourses();
    });

});