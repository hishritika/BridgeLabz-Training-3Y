
// Predicted output:
// Start
// Synchronous log
// End
// Promise callback
// Timeout callback

console.log("Start");

// setTimeout callback is a macrotask
setTimeout(() => {
    console.log("Timeout callback");
}, 0);

// Promise callback is a microtask
Promise.resolve().then(() => {
    console.log("Promise callback");
});

// Normal synchronous statement
console.log("Synchronous log");

console.log("End");
