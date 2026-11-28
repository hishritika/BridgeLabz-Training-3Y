
function loadProfile() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Profile Loaded");
        }, 2000);
    });
}

function loadPosts() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Randomly simulate failure
            if (Math.random() < 0.5) {
                reject("Posts Failed");
            } else {
                resolve("Posts Loaded");
            }
        }, 1500);
    });
}

function loadMessages() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Messages Loaded");
        }, 1000);
    });
}

async function loadDashboard() {
    let startTime = Date.now();

    // Run all three tasks together
    let results = await Promise.allSettled([
        loadProfile(),
        loadPosts(),
        loadMessages()
    ]);

    console.log("Dashboard Loading Results:");

    results.forEach((result, index) => {
        let modules = ["Profile", "Posts", "Messages"];

        if (result.status === "fulfilled") {
            console.log(modules[index] + ": Success - " + result.value);
        } else {
            console.log(modules[index] + ": Failed - " + result.reason);
        }
    });

    let endTime = Date.now();
    console.log("Total time:", (endTime - startTime) / 1000, "seconds");
}

loadDashboard();
