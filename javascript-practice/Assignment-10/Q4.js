document.addEventListener("DOMContentLoaded", function () {

    const BASE_URL = "http://localhost:3004";
    const warningBanner = document.getElementById("warningBanner");

    const usersSkeleton = document.getElementById("usersSkeleton");
    const ordersSkeleton = document.getElementById("ordersSkeleton");
    const productsSkeleton = document.getElementById("productsSkeleton");

    const usersCount = document.getElementById("usersCount");
    const ordersCount = document.getElementById("ordersCount");
    const productsCount = document.getElementById("productsCount");

    // Show placeholder skeletons while APIs are loading
    function showSkeletons() {
        warningBanner.style.display = "none";

        usersSkeleton.style.display = "block";
        ordersSkeleton.style.display = "block";
        productsSkeleton.style.display = "block";

        usersCount.style.display = "none";
        ordersCount.style.display = "none";
        productsCount.style.display = "none";
    }

    // Hide skeletons and reveal metric values
    function hideSkeletons() {
        usersSkeleton.style.display = "none";
        ordersSkeleton.style.display = "none";
        productsSkeleton.style.display = "none";

        usersCount.style.display = "block";
        ordersCount.style.display = "block";
        productsCount.style.display = "block";
    }

    // Fetch a single endpoint and capture success/failure without aborting Promise.all
    function fetchEndpoint(url) {
        return fetch(url)
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP error: " + response.status);
                }
                return response.json();
            })
            .then(function (data) {
                return { ok: true, data: data };
            })
            .catch(function () {
                return { ok: false, data: null };
            });
    }

    // Load all 3 endpoints simultaneously using Fetch + Promise.all
    function loadDashboard(simulatePartialFailure) {
        showSkeletons();

        const usersUrl = BASE_URL + "/users";
        const ordersUrl = BASE_URL + "/orders";
        const productsUrl = simulatePartialFailure
            ? BASE_URL + "/invalid-products-endpoint"
            : BASE_URL + "/products";

        Promise.all([
            fetchEndpoint(usersUrl),
            fetchEndpoint(ordersUrl),
            fetchEndpoint(productsUrl)
        ]).then(function (results) {
            const usersResult = results[0];
            const ordersResult = results[1];
            const productsResult = results[2];

            // Short delay so skeleton placeholders are clearly visible on localhost
            setTimeout(function () {
                hideSkeletons();

                // If ANY API fails, display the warning message while still showing the dashboard
                if (!usersResult.ok || !ordersResult.ok || !productsResult.ok) {
                    warningBanner.textContent = "Some data could not be loaded.";
                    warningBanner.style.display = "block";
                }

                usersCount.textContent = usersResult.ok ? usersResult.data.length : "N/A";
                ordersCount.textContent = ordersResult.ok ? ordersResult.data.length : "N/A";
                productsCount.textContent = productsResult.ok ? productsResult.data.length : "N/A";
            }, 450);
        });
    }

    // Initial dashboard load
    loadDashboard(false);

    // Button handlers for testing reload and partial API failure
    document.getElementById("reloadBtn").addEventListener("click", function () {
        loadDashboard(false);
    });

    document.getElementById("simulateFailBtn").addEventListener("click", function () {
        loadDashboard(true);
    });

});