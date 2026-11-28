$(document).ready(function () {

    const API_URL = "http://localhost:3003/tasks";

    function showError(message) {
        $("#errorBox").text(message).show();
    }

    function hideError() {
        $("#errorBox").text("").hide();
    }

    // Build query parameters based on selected dropdown option
    function getQueryParams(filterValue) {
        if (filterValue === "low") {
            return { priority: "low" };
        }
        if (filterValue === "medium") {
            return { priority: "medium" };
        }
        if (filterValue === "high") {
            return { priority: "high" };
        }
        if (filterValue === "completed") {
            return { completed: true };
        }
        return {};
    }

    // Render tasks in list format with checkbox and priority badge
    function renderTasks(tasks) {
        const $list = $("#taskList");
        $list.empty();

        if (tasks.length === 0) {
            $list.html('<li class="task-item">No tasks found for this filter.</li>');
            return;
        }

        tasks.forEach(function (task) {
            const $li = $('<li class="task-item"></li>');

            const $leftDiv = $('<div class="task-left"></div>');
            const $checkbox = $('<input type="checkbox" class="task-checkbox">')
                .prop("checked", task.completed)
                .attr("data-id", task.id);

            const $title = $('<span class="task-title"></span>').text(task.title);
            if (task.completed) {
                $title.addClass("completed-text");
            }

            $leftDiv.append($checkbox, $title);

            const $badge = $('<span class="badge"></span>')
                .addClass("priority-" + task.priority)
                .text(task.priority + " Priority");

            $li.append($leftDiv, $badge);
            $list.append($li);
        });
    }

    // Fetch tasks from /tasks using jQuery AJAX + query params
    function loadTasks() {
        const selectedFilter = $("#filterSelect").val();
        const queryParams = getQueryParams(selectedFilter);

        $.ajax({
            url: API_URL,
            method: "GET",
            data: queryParams,
            success: function (response) {
                hideError();
                renderTasks(response);
            },
            error: function () {
                $("#taskList").html('<li class="task-item">Unable to load tasks.</li>');
                showError("Error connecting to JSON Server on port 3003. Make sure db3.json is running.");
            }
        });
    }

    // Initial load: GET /tasks
    loadTasks();

    // Dropdown change -> reload list using jQuery AJAX with query parameters
    $("#filterSelect").on("change", function () {
        loadTasks();
    });

    // Checkbox click -> send PATCH request to toggle completed
    $("#taskList").on("change", ".task-checkbox", function () {
        const $checkbox = $(this);
        const taskId = $checkbox.attr("data-id");
        const isCompleted = $checkbox.is(":checked");
        const $titleSpan = $checkbox.siblings(".task-title");

        $.ajax({
            url: API_URL + "/" + taskId,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: isCompleted }),
            success: function () {
                hideError();
                if (isCompleted) {
                    $titleSpan.addClass("completed-text");
                } else {
                    $titleSpan.removeClass("completed-text");
                }

                // Reload list if currently viewing "Completed" filter
                if ($("#filterSelect").val() === "completed") {
                    loadTasks();
                }
            },
            error: function () {
                // Revert checkbox state on failure
                $checkbox.prop("checked", !isCompleted);
                showError("Failed to update task #" + taskId + ". Check JSON Server on port 3003.");
            }
        });
    });

});