console.log('Script starting: Global context is running.');

function third() {
    console.log('Inside third(): This is the top of the call stack.');
    // When this function finishes, its execution context is popped from the stack.
}

function second() {
    console.log('Inside second(): Calling third().');
    third(); // This pushes third()'s execution context onto the stack.
    console.log('Inside second(): third() has returned.');
    // When this function finishes, its execution context is popped from the stack.
}

function first() {
    console.log('Inside first(): Calling second().');
    second(); // This pushes second()'s execution context onto the stack.
    console.log('Inside first(): second() has returned.');
    // When this function finishes, its execution context is popped from the stack.
}

console.log('Global context: Calling first().');
first(); // This pushes first()'s execution context onto the stack.

console.log('Script finished: Global context is about to be popped.');
