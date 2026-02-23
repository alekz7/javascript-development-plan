// The Event Loop is responsible for executing code, collecting and processing events,
// and executing queued sub-tasks. This example demonstrates the execution order
// of synchronous code, microtasks (like promise callbacks), and macrotasks (like
// setTimeout callbacks).

// 1. Synchronous Code: This runs first, as it's part of the initial call stack.
console.log('Start');

// 2. Macrotask: setTimeout schedules a callback to be run in the future.
// The callback is placed in the MACROTASK queue after the specified delay (even 0ms).
// The event loop will only process this queue if the call stack AND microtask queue are empty.
setTimeout(() => {
    console.log('setTimeout (Macrotask)');
}, 0);

// 3. Microtask: Promise callbacks are scheduled as microtasks.
// The MICROTASK queue is processed after the current script is finished and the
// call stack is empty, but BEFORE the event loop processes the macrotask queue.
Promise.resolve().then(() => {
    console.log('Promise (Microtask)');
});

// 4. Synchronous Code: This also runs as part of the initial call stack execution.
console.log('End');

// EXPECTED OUTPUT:
// 1. Start
// 2. End
// 3. Promise (Microtask)
// 4. setTimeout (Macrotask)
