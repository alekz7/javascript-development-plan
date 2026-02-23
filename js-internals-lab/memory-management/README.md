# Memory Management

JavaScript manages memory automatically through a process called Garbage Collection. Understanding how this works helps in writing efficient, leak-free code.

## Stack vs. Heap

The JavaScript engine manages two main areas of memory:

1.  **The Stack:** This is a static, LIFO (Last-In, First-Out) data structure used for static memory allocation. When a function is called, a "stack frame" is created containing its parameters and local variables (primitive types like numbers, strings, booleans). When the function returns, the frame is popped off the stack, and this memory is instantly freed. Memory allocation and deallocation on the stack is very fast.

2.  **The Heap:** This is a much larger, dynamic region of memory used for storing objects and functions. When you create an object (`{}`), array (`[]`), or function, it's placed on the heap. Variables on the stack will store a *reference* (or pointer) to their corresponding object in the heap. Memory allocation on the heap is more complex and is managed by the garbage collector.

## Garbage Collection (Mark-and-Sweep)

The primary job of the garbage collector is to identify and free up memory that is no longer in use. Modern JavaScript engines use an algorithm called **Mark-and-Sweep**.

1.  The process starts from a set of "roots" (like the global object).
2.  **Mark Phase:** The garbage collector follows every reference from the roots and marks every object it can reach as "in use".
3.  **Sweep Phase:** The garbage collector then scans the entire heap. Any object that was not marked (i.e., it is unreachable from the roots) is considered "garbage" and the memory it occupies is reclaimed.

## Memory Leaks & Retained Closures

A memory leak occurs when memory that is no longer needed is not released. In JavaScript, this usually happens when there are unintended references to objects, making them "reachable" to the garbage collector even though they are logically "garbage" from the program's perspective.

A common cause is a **retained closure**. As we learned in the `closures` section, a closure can keep variables from its parent scope alive. If a long-lived closure holds a reference to a large object that is no longer needed, that object cannot be garbage collected.

---

### `leak-example.js` Findings

The `leak-example.js` file provides a conceptual example of how a memory leak can occur with event listeners.

-   An event listener is a function (often a closure) that has a reference to the DOM element it's attached to.
-   If we add an event listener to a DOM element and then remove that element from the DOM *without* removing the listener, a potential leak occurs.
-   The DOM element cannot be garbage collected because the event listener *still has a reference to it*.
-   If the listener itself holds references to other large objects or data, that memory will also be leaked.

The example shows the correct pattern: always call `removeEventListener` to break the reference link before you no longer need the element or the listener. This ensures the garbage collector can reclaim the memory used by both the element and the closure.
