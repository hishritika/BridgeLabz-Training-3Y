
// This function handles one delivery step
function deliveryStep(stepName, successMessage) {
    return new Promise((resolve, reject) => {

        // Random delay between 1 and 2 seconds
        let delay = 1000 + Math.random() * 1000;

        setTimeout(() => {

            // 20% chance of failure
            if (Math.random() < 0.2) {
                reject(stepName + " failed!");
            } else {
                console.log(successMessage);
                resolve();
            }

        }, delay);
    });
}

// Delivery pipeline using async/await
async function runPipeline() {
    console.log("Start Pipeline");

    try {
        // Each step waits for the previous step to finish
        await deliveryStep("takeOrder", "Step 1: Order taken");

        await deliveryStep("prepare", "Step 2: Food prepared");

        await deliveryStep("pack", "Step 3: Package ready");

        await deliveryStep("dispatch", "Step 4: Out for delivery");

        await deliveryStep("deliver", "Delivery completed!");

    } catch (error) {
        // If any step fails, execution comes here
        console.log("Pipeline failed!");
        console.log("Error:", error);
    }
}

runPipeline();
