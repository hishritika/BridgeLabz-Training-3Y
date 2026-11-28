$(document).ready(function () {

    // 1. Click a manager -> highlight all direct reports under that manager
    $(".manager").click(function (event) {
        event.stopPropagation();
        $(this).parent().find(".direct-reports .employee-item").toggleClass("report-highlight");
    });

    // 2. Hover on an employee -> show contact info using .next()
    $(".employee-name").hover(
        function () {
            $(this).next(".contact-info").stop(true, true).slideDown(150);
        },
        function () {
            $(this).next(".contact-info").stop(true, true).slideUp(150);
        }
    );

    // 3. Click on a department -> change background of all members in that department using .children()
    $(".department").click(function () {
        $(this).children(".member-card").toggleClass("dept-highlight");
    });

    // Helper function to highlight a chosen employee and its sibling employees using .siblings()
    function highlightEmployeeAndSiblings(targetEmployee) {
        $(".employee-item").removeClass("selected-employee sibling-highlight");
        targetEmployee.addClass("selected-employee");
        targetEmployee.siblings(".employee-item").addClass("sibling-highlight");
    }

    // 4a. Click "Select Random Employee" button -> pick a random employee & highlight siblings
    $("#randomEmpBtn").click(function () {
        const allEmployees = $(".employee-item");
        const randomIndex = Math.floor(Math.random() * allEmployees.length);
        highlightEmployeeAndSiblings(allEmployees.eq(randomIndex));
    });

    // 4b. Clicking any employee directly also selects it and highlights its siblings
    $(".employee-item").click(function (event) {
        event.stopPropagation();
        highlightEmployeeAndSiblings($(this));
    });

    // 5. Collapse/expand team using .parent() and .find()
    $(".toggle-team-btn").click(function (event) {
        event.stopPropagation();
        $(this).parent().find(".direct-reports").slideToggle(200);
    });

});