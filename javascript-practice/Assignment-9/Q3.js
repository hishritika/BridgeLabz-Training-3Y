$(document).ready(function () {

    // 1. Click on a question -> toggle its corresponding answer visibility
    $(".faq-question").click(function () {
        $(this).next(".faq-answer").toggle();
    });

    // 2. Hover over a question -> change text color on mouseenter and reset on mouseleave
    $(".faq-question").hover(
        function () {
            $(this).css("color", "#2563eb");
        },
        function () {
            $(this).css("color", "#111827");
        }
    );

    // 3. Double-click any question -> collapse all open answers
    $(".faq-question").dblclick(function () {
        $(".faq-answer").hide();
    });

    // 4. Focus on answer input -> highlight the parent question's background color
    $(".answer-input").focus(function () {
        $(this).closest(".faq-item").find(".faq-question").css("background-color", "#fef08a");
    });

    // 5. Blur from answer input -> reset the parent question's background color
    $(".answer-input").blur(function () {
        $(this).closest(".faq-item").find(".faq-question").css("background-color", "#f3f4f6");
    });

});