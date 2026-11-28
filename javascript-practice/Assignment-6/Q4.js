
function serverA() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.5) {
                reject("Server A failed!");
            } else {
                resolve("Server A responded in 2 seconds");
            }
        }, 2000);
    });
}

function serverB() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.5) {
                reject("Server B failed!");
            } else {
                resolve("Server B responded in 3 seconds");
            }
        }, 3000);
    });
}

// Promise.all waits for both servers
Promise.all([serverA(), serverB()])
    .then((results) => {
        console.log("Deployment completed for all servers");
        results.forEach((result) => console.log(result));
    })
    .catch((error) => {
        console.log("Deployment error:", error);
    });

// Promise.race returns the first settled result
Promise.race([serverA(), serverB()])
    .then((result) => {
        console.log("Fastest response:", result);
    })
    .catch((error) => {
        console.log("Fastest response error:", error);
    });
