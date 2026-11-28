$(document).ready(function () {

    // 4. Apply distinct styling to discounted products using jQuery attribute selector
    $(".product-card[data-discount='true']").css({
        "border": "2px solid #16a34a",
        "box-shadow": "0 2px 6px rgba(22, 163, 74, 0.2)"
    });

    // 1 & 5. Handle click on a product card: highlight background & alert if out of stock
    $(".product-card").click(function () {
        // Toggle background highlight class on clicked product
        $(this).toggleClass("highlighted");

        // Check custom data-stock attribute to detect out-of-stock items
        const stockStatus = $(this).attr("data-stock");
        if (stockStatus === "out-of-stock") {
            const productName = $(this).find("h3").text();
            alert(productName + " is currently out of stock!");
        }
    });

    // 2. Show additional product details on mouse hover and hide on mouse leave
    $(".product-card").hover(
        function () {
            $(this).find(".extra-details").stop(true, true).slideDown(150);
        },
        function () {
            $(this).find(".extra-details").stop(true, true).slideUp(150);
        }
    );

    // 3. Toggle "selected" class when the Favorite button is clicked
    $(".fav-btn").click(function (event) {
        // Prevent card click event from firing when clicking Favorite
        event.stopPropagation();
        $(this).toggleClass("selected");
    });

});