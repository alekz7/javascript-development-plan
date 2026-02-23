# The Event Loop

The Event Loop is one of the most important and misunderstood concepts in JavaScript. It's the mechanism that allows a single-threaded language like JavaScript to handle asynchronous operations without getting blocked.

The JavaScript runtime contains several key components:
- **Call Stack:** Where function execution contexts are pushed and popped. (Covered in `execution-context`)
- **Heap:** Where objects are stored. (Covered in `memory-management`)
- **Web APIs:** APIs provided by the browser (like `setTimeout`, `fetch`, DOM events) that can handle tasks in the background. Node.js has its own set of background APIs.
- **Callback Queue (or Macrotask Queue):** A queue where callbacks from Web APIs are sent when the background task is complete (e.g., after `setTimeout`'s timer finishes).
- **Microtask Queue:** A separate, high-priority queue for callbacks from promises (`.then()`, `.catch()`, `.finally()`) and other microtasks like `queueMicrotask()`.

## The Loop Explained

The Event Loop has one simple job: to monitor the Call Stack and the queues.

1.  It continuously checks if the **Call Stack is empty**.
2.  If the Call Stack is empty, it checks the **Microtask Queue**. If there are any tasks, it takes the first one, pushes it onto the Call Stack to be executed, and repeats this until the Microtask Queue is empty.
3.  Only when the Microtask Queue is empty does it check the **Callback (Macrotask) Queue**. If there's a task, it takes the first one and pushes it onto the Call Stack.
4.  The loop then repeats from step 1.

> **Key takeaway:** Microtasks (like promise callbacks) will always run before Macrotasks (like `setTimeout` callbacks) if both are ready to be executed.

---

### `execution-order.js` Findings

The `execution-order.js` file clearly demonstrates this priority system:

When the script is run, the following happens:

1.  **"Start"** is logged. (Synchronous code in the Call Stack)
2.  `setTimeout` is called. The browser's Timer API handles the 0ms timer in the background. The `() => console.log("setTimeout (Macrotask)")` callback is placed in the **Callback (Macrotask) Queue** after the timer (almost instantly) completes.
3.  `Promise.resolve().then()` is called. The promise resolves immediately, and its `.then()` callback `() => console.log("Promise (Microtask)")` is placed in the **Microtask Queue**.
4.  **"End"** is logged. (Synchronous code in the Call Stack)
5.  The main script finishes, and the Global Execution Context is popped. The Call Stack is now **empty**.
6.  The Event Loop checks the **Microtask Queue**. It finds a task and pushes it to the Call Stack. **"Promise (Microtask)"** is logged.
7.  The Event Loop checks the Microtask Queue again. It's empty.
8.  The Event Loop checks the **Callback (Macrotask) Queue**. It finds a task and pushes it to the Call Stack. **"setTimeout (Macrotask)"** is logged.

The final output is always `Start`, `End`, `Promise (Microtask)`, `setTimeout (Macrotask)`, proving that microtasks have priority over macrotasks.
