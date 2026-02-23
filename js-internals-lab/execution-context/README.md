# Execution Context and the Call Stack

## What is an Execution Context?

An Execution Context is an abstract concept that holds all the necessary information for a piece of code to be executed. Every time a function is called, a new execution context is created and added to the call stack.

There are two types of execution contexts:

1.  **Global Execution Context (GEC):** This is the default or base context. It's created when the script is first loaded. All code that is not inside any function is executed in the GEC. There can only be one GEC.
2.  **Function Execution Context (FEC):** This is created every time a function is invoked. Each function has its own execution context.

## The Call Stack

The Call Stack is a LIFO (Last-In, First-Out) stack that keeps track of the execution contexts. When a script runs, the GEC is pushed onto the stack. When a function is called, its FEC is pushed on top of the GEC. When the function returns, its FEC is popped off the stack.

---

### `call-stack-demo.js` Findings

The `call-stack-demo.js` file demonstrates this process:

1.  The script starts, and the Global Execution Context is pushed onto the call stack.
2.  `first()` is called, its execution context is pushed onto the stack.
    - `Call Stack: [GEC, first]`
3.  Inside `first()`, `second()` is called. Its execution context is pushed on top.
    - `Call Stack: [GEC, first, second]`
4.  Inside `second()`, `third()` is called. Its execution context is pushed on top.
    - `Call Stack: [GEC, first, second, third]`
5.  `third()` logs a message and then finishes. Its context is popped off the stack.
    - `Call Stack: [GEC, first, second]`
6.  `second()` finishes and is popped off.
    - `Call Stack: [GEC, first]`
7.  `first()` finishes and is popped off.
    - `Call Stack: [GEC]`
8.  The script finishes, and the GEC is popped off.
    - `Call Stack: []`

This LIFO behavior is fundamental to how JavaScript executes code in a synchronous manner.
