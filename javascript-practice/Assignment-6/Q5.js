
function runStage(stageName, callback) {
    setTimeout(() => {
        console.log(stageName + " completed");
        callback();
    }, 1000);
}

// 1. Nested callbacks - Callback Hell
console.log("Starting callback pipeline...");

runStage("Design", () => {
    runStage("Build", () => {
        runStage("Test", () => {
            runStage("Deploy", () => {
                runStage("Celebrate", () => {
                    console.log("Callback pipeline completed!");
                });
            });
        });
    });
});

// 2. Async/Await - Cleaner approach
function waitForStage(stageName) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(stageName + " completed");
            resolve();
        }, 1000);
    });
}

async function runPipeline() {
    console.log("\nStarting async/await pipeline...");

    await waitForStage("Design");
    await waitForStage("Build");
    await waitForStage("Test");
    await waitForStage("Deploy");
    await waitForStage("Celebrate");

    console.log("Async pipeline completed!");
}

runPipeline();
