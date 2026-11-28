// 5. Verify that jQuery.noConflict(true) isolated both jQuery instances cleanly
jq1(document).ready(function () {
    jq1("#versionStatus").text(
        "Loaded Versions -> Version 1 (jq1): v" + jq1.fn.jquery +
        " | Version 2 (jq2): v" + jq2.fn.jquery
    );
});

// ==========================================
// jQuery Version 1 (jq1): Carousel & Active Widget
// ==========================================
jq1(document).ready(function () {

    // 1. Version 1 -> handles carousel slider rotation (manual buttons + auto-rotation)
    const $slides = jq1(".carousel-slide");
    let currentSlideIndex = 0;

    function showSlide(index) {
        $slides.removeClass("current-slide").hide();
        $slides.eq(index).addClass("current-slide").fadeIn(250);
    }

    jq1("#nextSlideBtn").click(function () {
        currentSlideIndex = (currentSlideIndex + 1) % $slides.length;
        showSlide(currentSlideIndex);
    });

    jq1("#prevSlideBtn").click(function () {
        currentSlideIndex = (currentSlideIndex - 1 + $slides.length) % $slides.length;
        showSlide(currentSlideIndex);
    });

    // Automatically rotate carousel slides every 4 seconds using Version 1
    setInterval(function () {
        currentSlideIndex = (currentSlideIndex + 1) % $slides.length;
        showSlide(currentSlideIndex);
    }, 4000);

    // 3. Version 1 -> highlights the clicked active widget
    jq1(".widget-card").click(function () {
        jq1(".widget-card").removeClass("active-widget");
        jq1(this).addClass("active-widget");

        const widgetTitle = jq1(this).find("h3").text();
        jq1("#activeWidgetLabel").html("<strong>Active Widget:</strong> " + widgetTitle);
    });

});

// ==========================================
// jQuery Version 2 (jq2): Modal Popups & Hover Tooltips
// ==========================================
jq2(document).ready(function () {

    // 2. Version 2 -> manages modal popups for notifications
    jq2("#openModalBtn").on("click", function () {
        jq2("#notificationModal").fadeIn(200);
    });

    jq2("#closeModalBtn").on("click", function () {
        jq2("#notificationModal").fadeOut(200);
    });

    // Also close modal when clicking outside the modal box
    jq2("#notificationModal").on("click", function (event) {
        if (event.target === this) {
            jq2(this).fadeOut(200);
        }
    });

    // 4. Version 2 -> attaches dynamic tooltips when hovering over widgets
    const $tooltip = jq2('<div class="custom-tooltip"></div>').appendTo("body");

    jq2(".widget-card").on("mouseenter", function (event) {
        const tooltipText = jq2(this).attr("data-tooltip");
        $tooltip
            .text(tooltipText)
            .css({
                top: event.pageY + 12 + "px",
                left: event.pageX + 12 + "px"
            })
            .stop(true, true)
            .fadeIn(150);
    });

    jq2(".widget-card").on("mousemove", function (event) {
        $tooltip.css({
            top: event.pageY + 12 + "px",
            left: event.pageX + 12 + "px"
        });
    });

    jq2(".widget-card").on("mouseleave", function () {
        $tooltip.stop(true, true).fadeOut(100);
    });

});