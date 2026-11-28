$(document).ready(function () {

    // 1. "Hide" button -> hide the specific banner whose Hide button is clicked
    $(".hide-single-btn").click(function () {
        $(this).closest(".offer-banner").hide();
    });

    // 2. "Show" button -> reveal all hidden banners
    $("#showAllBtn").click(function () {
        $(".offer-banner:hidden").show();
    });

    // 3. "Slide Up/Down" buttons -> collapse and expand banners smoothly
    $("#slideUpBtn").click(function () {
        $("#bannerList").slideUp(400);
    });

    $("#slideDownBtn").click(function () {
        $("#bannerList").slideDown(400);
    });

    // 4. "Fade In/Fade Out" buttons -> gradually hide and show banners
    $("#fadeOutBtn").click(function () {
        $("#bannerList").fadeOut(500);
    });

    $("#fadeInBtn").click(function () {
        $("#bannerList").fadeIn(500);
    });

    // 5. Automatically rotate through spotlight banners every 5 seconds using fadeOut() and fadeIn()
    const slides = $(".rotate-slide");
    let currentIndex = 0;

    setInterval(function () {
        const nextIndex = (currentIndex + 1) % slides.length;

        slides.eq(currentIndex).fadeOut(400, function () {
            slides.eq(nextIndex).fadeIn(400);
        });

        currentIndex = nextIndex;
    }, 5000);

});