
function getBugs() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            // Randomly decide whether API fails or succeeds
            let apiFailed = Math.random() < 0.5;

            if (apiFailed) {
                reject("API request failed!");
            } else {
                let bugs = [
                    "UI glitch",
                    "API timeout",
                    "Login failure"
                ];

                resolve(bugs);
            }

        }, 1000);
    });
}

// Call the function
getBugs()
    .then((bugs) => {
        console.log("Bugs fetched successfully:");
        console.table(bugs);
    })
    .catch((error) => {
        console.log("Error:", error);
    });
