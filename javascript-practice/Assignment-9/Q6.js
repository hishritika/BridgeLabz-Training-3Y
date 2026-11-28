$(document).ready(function () {

    // 5. Dynamically create and insert a success message element into the DOM on each action
    function showSuccessMessage(messageText) {
        $("#messageArea").empty();
        const $msgElement = $("<p></p>")
            .addClass("dynamic-success")
            .text(messageText);

        $("#messageArea").append($msgElement);
    }

    // Helper function to attach .on() click events to any subscription card (existing or dynamically added)
    function bindTopicEvents($card) {
        const topicName = $card.find("h3").text();

        // 1. Subscribe -> enable notifications
        $card.find(".subscribe-btn").on("click", function () {
            $card.find(".status-text")
                .text("Notifications: Enabled")
                .addClass("active");
            showSuccessMessage("Subscribed! Notifications enabled for '" + topicName + "'.");
        });

        // 2. Unsubscribe -> disable notifications
        $card.find(".unsubscribe-btn").on("click", function () {
            $card.find(".status-text")
                .text("Notifications: Disabled")
                .removeClass("active");
            showSuccessMessage("Unsubscribed! Notifications disabled for '" + topicName + "'.");
        });

        // 4. Remove specific subscription -> detach .off() click events and remove card
        $card.find(".remove-btn").on("click", function () {
            $card.find("button").off("click");
            $card.remove();
            showSuccessMessage("Removed '" + topicName + "' and detached its event listeners.");
        });
    }

    // Attach .on() events to all initial topic cards on page load
    $(".topic-card").each(function () {
        bindTopicEvents($(this));
    });

    // 3. Dynamically add new subscription topics -> create DOM card and attach .on() click events
    $("#addTopicBtn").on("click", function () {
        const topicTitle = $("#newTopicInput").val().trim();

        if (topicTitle === "") {
            alert("Please enter a subscription topic name.");
            return;
        }

        const $newCard = $(`
            <article class="topic-card">
                <div class="topic-info">
                    <h3></h3>
                    <span class="status-text">Notifications: Disabled</span>
                </div>
                <div class="topic-actions">
                    <button type="button" class="subscribe-btn">Subscribe</button>
                    <button type="button" class="unsubscribe-btn">Unsubscribe</button>
                    <button type="button" class="remove-btn">Remove</button>
                </div>
            </article>
        `);

        // Set topic heading safely using .text()
        $newCard.find("h3").text(topicTitle);

        // Append to list and attach .on() click handlers
        $("#topicsList").append($newCard);
        bindTopicEvents($newCard);

        $("#newTopicInput").val("");
        showSuccessMessage("New topic '" + topicTitle + "' added with active click events!");
    });

});