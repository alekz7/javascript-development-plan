# Scope Chain & Closures

## What is Scope?

Scope determines the accessibility of variables. JavaScript has two types of scope:

1.  **Global Scope:** A variable declared outside any function is in the global scope and can be accessed from anywhere.
2.  **Local Scope (or Function Scope):** Variables declared inside a function are in the local scope and can only be accessed from within that function. ES6 introduced **Block Scope** with `let` and `const`, where variables are scoped to the nearest curly braces (`{}`).

## What is a Closure?

A closure is a powerful JavaScript feature that combines a function and the lexical environment (the scope) within which that function was declared. In simpler terms:

> **A closure gives you access to an outer function’s scope from an inner function, even after the outer function has finished executing.**

This means the inner function "remembers" the variables and other resources of its parent's scope.

---

### `closure-memory-example.js` Findings

The `closure-memory-example.js` file illustrates this concept:

1.  The `createCounter()` function is called. Its execution context is created. It has a local variable `count` initialized to `0`.
2.  `createCounter()` returns an *inner, anonymous function*. This inner function is a closure. It "closes over" the `count` variable from its parent's (`createCounter`) scope.
3.  The returned function is assigned to the `counter` variable in the global scope. At this point, `createCounter()` has finished executing and its execution context is popped from the call stack.
4.  **Crucially**, because the inner function (now referenced by `counter`) maintains a reference to the `count` variable, the JavaScript engine's garbage collector does **not** remove `count` from memory. It is kept alive in the heap.
5.  Each time we call `counter()`, we are executing that inner function. It has persistent access to its "remembered" `count` variable, which it can read and modify.

This demonstrates the core of closures: an inner function retaining access to its parent's scope, creating a private, stateful variable that persists across function calls.
