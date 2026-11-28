
function boilWater() {
    return new Promise((resolve, reject) => {
        console.log("Boiling water...");

        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Failed to boil water!");
            } else {
                console.log("Water is ready!");
                resolve();
            }
        }, 1000 + Math.random() * 1000);
    });
}

function brewCoffee() {
    return new Promise((resolve, reject) => {
        console.log("Brewing coffee...");

        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Coffee brewing failed!");
            } else {
                console.log("Coffee is brewed!");
                resolve();
            }
        }, 1000 + Math.random() * 1000);
    });
}

function pourCoffee() {
    return new Promise((resolve, reject) => {
        console.log("Pouring coffee into cup...");

        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Failed to pour coffee!");
            } else {
                console.log("Coffee poured into cup!");
                resolve();
            }
        }, 1000 + Math.random() * 1000);
    });
}

// Promise chaining
boilWater()
    .then(() => {
        return brewCoffee();
    })
    .then(() => {
        return pourCoffee();
    })
    .then(() => {
        console.log("Coffee ready for the team!");
    })
    .catch((error) => {
        console.log("Error:", error);
    });
