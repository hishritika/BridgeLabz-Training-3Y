$(document).ready(function () {

    const API_URL = "http://localhost:3001/products";

    // Helper function to render product cards or "No products found"
    function renderProducts(products) {
        const $container = $("#resultsContainer");
        $container.empty();

        if (products.length === 0) {
            $container.removeClass("products-grid");
            $container.html('<p class="empty-message">No products found</p>');
            return;
        }

        $container.addClass("products-grid");

        products.forEach(function (product) {
            const $card = $(`
                <article class="product-card">
                    <img src="" alt="">
                    <h3></h3>
                    <p class="product-price"></p>
                </article>
            `);

            $card.find("img").attr("src", product.image).attr("alt", product.name);
            $card.find("h3").text(product.name);
            $card.find(".product-price").text("₹" + product.price);

            $container.append($card);
        });
    }

    // Function to send GET request with ?q=value and update results
    function fetchProducts(searchQuery) {
        const requestData = searchQuery !== "" ? { q: searchQuery } : {};

        $.ajax({
            url: API_URL,
            method: "GET",
            data: requestData,
            beforeSend: function () {
                $("#loadingIndicator").show();
            },
            success: function (response) {
                // Filter client-side as fallback if newer json-server ignores ?q=
                const lowerQuery = searchQuery.toLowerCase();
                const filtered = lowerQuery === ""
                    ? response
                    : response.filter(function (item) {
                        return item.name.toLowerCase().includes(lowerQuery);
                    });

                renderProducts(filtered);
            },
            error: function () {
                $("#resultsContainer").removeClass("products-grid")
                    .html('<p class="empty-message">Error connecting to JSON Server on port 3001. Make sure db1.json is running.</p>');
            },
            complete: function () {
                $("#loadingIndicator").hide();
            }
        });
    }

    // Load all products initially when page opens
    fetchProducts("");

    // Send live GET request as the user types inside the search box
    $("#searchInput").on("keyup", function () {
        const query = $(this).val().trim();
        fetchProducts(query);
    });

});