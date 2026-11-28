
function submitOrder() {
    return new Promise((resolve, reject) => {

        // 50% chance of success or failure
        let success = Math.random() >= 0.5;

        setTimeout(() => {
            if (success) {
                resolve("Order submitted successfully!");
            } else {
                reject("Order submission failed!");
            }
        }, 1000);

    });
}

async function processOrder() {

    // Try submitting the order maximum 3 times
    for (let attempt = 1; attempt <= 3; attempt++) {

        try {
            let result = await submitOrder();

            console.log("Attempt " + attempt + ": Success");
            console.log(result);

            return; // Stop if order is successful

        } catch (error) {
            console.log("Attempt " + attempt + ": Failed");
        }
    }

    // Runs only if all 3 attempts fail
    throw new Error("Order could not be processed");
}

// Handle the final error
processOrder()
    .catch((error) => {
        console.log(error.message);
    });
