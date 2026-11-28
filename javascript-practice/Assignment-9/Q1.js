// Run jQuery code only after the HTML document is fully loaded
$(document).ready(function () {

    // 1. Display personalized greeting on page load based on current time of day
    const currentHour = new Date().getHours();
    let timeGreeting = "";

    if (currentHour < 12) {
        timeGreeting = "Good Morning, Visitor!";
    } else if (currentHour < 18) {
        timeGreeting = "Good Afternoon, Visitor!";
    } else {
        timeGreeting = "Good Evening, Visitor!";
    }

    // Use jQuery .text() to set the greeting inside the heading element
    $("#greetingText").text(timeGreeting);

    // List of motivational quotes
    const quotes = [
        "Believe you can and you're halfway there.",
        "Success is the sum of small efforts repeated day in and day out.",
        "Code is like humor. When you have to explain it, it’s bad.",
        "Every expert was once a beginner. Keep practicing!",
        "Focus on progress, not perfection."
    ];
    let quoteIndex = 0;

    // 2. Change greeting text to a motivational quote when button is clicked
    $("#changeGreetingBtn").click(function () {
        $("#greetingText").text(quotes[quoteIndex]);
        quoteIndex = (quoteIndex + 1) % quotes.length;
    });

    // 3. Toggle visibility (show/hide) of the welcome message using jQuery .toggle()
    $("#toggleWelcomeBtn").click(function () {
        $("#welcomeMsg").toggle();
    });

    // 4. Show an alert displaying the current text when the greeting is clicked
    $("#greetingText").click(function () {
        alert("Greeting Clicked: " + $(this).text());
    });

});