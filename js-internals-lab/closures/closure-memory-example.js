function createCounter() {
    // 'count' is a local variable created inside createCounter's scope.
    let count = 0;
    console.log('createCounter has been called. Initial count is 0.');

    // This inner function is a closure. It "closes over" the 'count' variable.
    // It has access to 'count' even after createCounter has returned.
    return function() {
        count++; // It can access and modify the 'count' from its parent's scope.
        console.log(`Counter is now: ${count}`);
        return count;
    };
}

console.log('Creating a counter...');
// 'counter' is now a reference to the inner function returned by createCounter.
// The 'count' variable is now "private" to this closure, preserved in memory.
const counter = createCounter();

console.log('---');

// Each call to counter() executes the inner function.
console.log('Calling the counter for the first time.');
counter(); // Logs: Counter is now: 1

console.log('Calling the counter for the second time.');
counter(); // Logs: Counter is now: 2

console.log('Calling the counter for the third time.');
counter(); // Logs: Counter is now: 3

// The 'count' variable persists between calls because of the closure.
// We cannot access 'count' directly from the global scope.
// console.log(count); // This would throw a ReferenceError.

console.log('---');
console.log('Creating a second, independent counter...');
const anotherCounter = createCounter();

console.log('Calling the second counter.');
anotherCounter(); // Logs: Counter is now: 1
// This demonstrates that each closure has its own independent "memory" or lexical environment.
