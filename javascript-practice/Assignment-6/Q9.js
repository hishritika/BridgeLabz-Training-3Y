
/*
Predicted Output:

1. Script start
2. Script end
3. Promise callback
4. Timeout callback

*/

// Synchronous code
console.log("Script start");

// Macrotask
setTimeout(() => {
    console.log("Timeout callback");
}, 0);

// Microtask
Promise.resolve().then(() => {
    console.log("Promise callback");
});

// Synchronous code
console.log("Script end");
