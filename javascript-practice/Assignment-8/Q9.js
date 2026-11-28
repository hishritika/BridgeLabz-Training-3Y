let workoutData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

class FitnessAnalytics {
    constructor(data) {
        if (!data || data.length === 0) {
            throw new Error("Workout dataset is empty!");
        }
        this.data = data;
    }

    getActiveUsers() {
        return this.data.filter(function (item) {
            return item.steps > 7000;
        });
    }

    getAverageCalories() {
        let totalCalories = this.data.reduce(function (sum, item) {
            return sum + item.calories;
        }, 0);

        return totalCalories / this.data.length;
    }

    getUserSummary() {
        return this.data.map(function (item) {
            return "User " + item.user + " walked " + item.steps + " steps and burned " + item.calories + " calories.";
        });
    }
}

try {
    let analytics = new FitnessAnalytics(workoutData);

    console.log("Active Users:", analytics.getActiveUsers());
    console.log("Average Calories:", analytics.getAverageCalories());
    console.log("User Summary:", analytics.getUserSummary());
} catch (error) {
    console.log("Error:", error.message);
}

// Testing with empty dataset
try {
    let emptyAnalytics = new FitnessAnalytics([]);
    console.log(emptyAnalytics.getActiveUsers());
} catch (error) {
    console.log("Empty Data Error:", error.message);
}