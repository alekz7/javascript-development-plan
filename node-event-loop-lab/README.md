# Node.js Event Loop, Streams & Backpressure Lab

This project demonstrates the interaction between the Node.js event loop, timers, promises (microtasks), and streams, and explains the concept of backpressure.

## 1. The Event Loop: Microtasks vs. Macrotasks

The Node.js event loop allows a single-threaded application to perform non-blocking I/O operations. It works by offloading operations to the system kernel whenever possible.

The event loop has several phases, but for understanding async execution order, the most important concept is the distinction between **macrotasks** and **microtasks**.

-   **Macrotasks (or Task Queue):** These are callbacks from operations like `setTimeout`, `setInterval`, `setImmediate`, and I/O operations (like file reads or network requests). A new macrotask is processed only when the call stack is empty and the microtask queue is also empty.

-   **Microtasks (or NextTick/Promise Queue):** These tasks are executed after the current macrotask has finished but *before* the event loop moves on to the next macrotask. They have higher priority. The entire microtask queue is drained before the next macrotask is considered. Examples include `process.nextTick()` and promise callbacks (`.then()`, `.catch()`, `.finally()`).

### Why do Microtasks run first?

This design ensures that high-priority, short-duration tasks (like resolving a promise) can execute as soon as possible, without waiting for lower-priority, potentially longer tasks (like a `setTimeout` callback). It provides a guarantee that the application's state is consistent before the next "larger" task begins.

When you run `app.js`, you will see this order clearly:
1.  Synchronous code runs first.
2.  All promise callbacks (microtasks) that are resolved are executed.
3.  The `setTimeout` callback (a macrotask) runs last.

## 2. Streams and the Event Loop

A **stream** is a sequence of data that is made available over time. Instead of reading an entire file into memory at once, you can read it piece by piece in a stream. This is incredibly memory-efficient.

In Node.js, streams leverage the event loop. When you create a readable stream (e.g., from a large file), it doesn't load the whole file. Instead, it reads the file in "chunks".

-   The stream emits a `'data'` event when a new chunk is available.
-   The callback function for the `'data'` event is, in essence, a task that gets managed by the event loop, allowing other code to run while the file is being read from the disk.
-   This is non-blocking I/O in action: the stream initiates the read, and the event loop allows the program to continue until data is ready to be processed.

## 3. Backpressure

Backpressure is a fundamental concept in stream-based systems. It is a mechanism that regulates the flow of data between a readable stream (the source) and a writable stream (the destination).

Imagine a fast readable stream piping data to a slow writable stream. Without backpressure, the writable stream would be overwhelmed. Its internal buffer would fill up, consuming more and more memory, and potentially crashing the application.

### How it Works:

1.  **High Water Mark:** Every stream has a "high water mark"—a threshold for its internal buffer size.
2.  **`writable.write()` returns `false`:** When a writable stream's buffer exceeds the high water mark, its `.write()` method will return `false`. This is a signal to the readable stream to stop sending data.
3.  **Readable Stream Pauses:** A well-behaved readable stream will respect this signal and pause its reading.
4.  **`'drain'` Event:** When the writable stream has finished processing its buffered data and its buffer is empty again, it emits a `'drain'` event.
5.  **Readable Stream Resumes:** This `'drain'` event is the signal for the readable stream to resume sending data.

The `app.js` file contains a simulation of this. A fast-reading stream attempts to write to a slow-writing stream. You can observe the `write()` method returning `false` and the readable stream pausing and resuming based on the `'drain'` event, preventing the application from running out of memory. This cooperative signaling is the essence of backpressure in Node.js streams.
