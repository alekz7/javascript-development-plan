# JavaScript Memory Profiling Lab

This project demonstrates common memory leaks in JavaScript and provides instructions on how to find and fix them using browser and Node.js profiling tools.

## Introduction to Memory Leaks

A memory leak occurs when a piece of memory that is no longer needed by the application is not released, leading to a gradual increase in memory usage over time. In JavaScript, this usually happens when unintended references to objects are kept, preventing the Garbage Collector (GC) from reclaiming their memory.

---

## Part 1: Browser-Based Leaks (`leaky-app.js`)

This part covers leaks that are common in front-end JavaScript applications.

### How to Run

1.  Open a terminal in this project's root directory.
2.  Run `npm install` (if you haven't already).
3.  Run `npm start` to start the development server.
4.  Open your browser and navigate to the URL provided by the server (usually `http://127.0.0.1:8000`).

### Profiling with Chrome DevTools

1.  Open Chrome DevTools (`F12` or `Ctrl+Shift+I`).
2.  Go to the **Memory** tab.
3.  Select **Heap snapshot** and make sure the "JavaScript VM instance" is the one for your application.

### Leak 1: Detached DOM Nodes

This happens when you remove a DOM element from the page but keep a reference to it in your JavaScript code. The DOM node is "detached" but can't be garbage collected.

#### Steps to Profile:

1.  **Take a Baseline Snapshot:** With the page loaded, go to the Memory tab and click **Take snapshot**.
2.  **Perform Actions:** Click the **"Create Leaky DOM Nodes"** button, and then click the **"Clear Leaky Container"** button. This creates the leak by removing the nodes from the view but keeping them in the `detachedNodes` array.
3.  **Take a Second Snapshot:** Click **Take snapshot** again.
4.  **Compare Snapshots:**
    -   Select the second snapshot. In the dropdown below it, change from "Summary" to **"Comparison"**. This will show you only what has been allocated between the two snapshots.
    -   Sort the results by **"Size Delta"** (descending).
    -   Look for `(Detached DOM tree)` in the list. Expand it. You will see a large number of `HTMLDivElement` objects.
    -   Clicking on one of these objects will show you the "Retainers" path in the panel below. You will see that `detachedNodes` (an array) is keeping a reference to these elements, preventing them from being garbage collected.

#### The Fix

The fix is to remove the references to the DOM nodes when they are no longer needed.

```javascript
// The Leaky Code:
function clearLeakyContainer() {
    leakyContainer.innerHTML = '';
}

// The Fixed Code:
function clearLeakyContainer_FIXED() {
    leakyContainer.innerHTML = '';
    detachedNodes = []; // By clearing the array, the references are gone.
}
```

### Leak 2: Long-Living Closures

A closure that lives for a long time (e.g., an event listener or a global callback) can accidentally keep large objects in memory.

#### Steps to Profile:

1.  **Take a Baseline Snapshot:** Take a heap snapshot before interacting with the button.
2.  **Perform Action:** Click the **"Create Closure Leak"** button several times. Each click creates a large object and a closure that references it. The closure is then stored in a global array, preventing it and the large object from being collected.
3.  **Take a Second Snapshot:** Take another heap snapshot.
4.  **Compare Snapshots:**
    -   Switch to the "Comparison" view.
    -   Look for large strings or objects in the snapshot. You will find objects with a large `(string)` property.
    -   Click on one of these objects. In the Retainers view, you will see that it is being held by a `leakyClosure`, which in turn is being held by the `window.leakyClosures` array. This shows that the global reference to the closure is what's keeping the large object in memory.

#### The Fix

The fix is to ensure that closures and their captured variables are released when no longer needed. If the closure was an event listener, you would need to remove the listener.

```javascript
// The Leaky Code (simplified):
window.leakyClosures.push(leakyClosure); // Pushing to a global array

// The Fix (conceptual):
// Don't keep a permanent reference to the closure.
// If it's an event listener, clean it up:
someElement.removeEventListener('click', leakyClosure);
```

---

## Part 2: Node.js Global Reference Leak (`node-leak.js`)

This example shows a common leak pattern in long-running Node.js applications where data is added to a global object but never removed.

### How to Run

1.  Open a terminal in this project's root directory.
2.  Run the server with the inspect flag: `node --inspect node-leak.js`

### Profiling with Node Inspector

1.  Open Chrome and navigate to `chrome://inspect`.
2.  Under "Remote Target", you should see your `node-leak.js` process. Click **"inspect"**.
3.  This will open a dedicated DevTools window for your Node.js application. Go to the **Memory** tab.

#### Steps to Profile:

1.  **Take a Baseline Snapshot:** Once connected, take a heap snapshot.
2.  **Generate Leaks:** Open a new browser tab or use a tool like `curl` to visit `http://localhost:3000/leak` multiple times. Each visit creates a large object and stores it in the global `leakyData` array.
3.  **Take a Second Snapshot:** Go back to the Node.js DevTools window and take another heap snapshot.
4.  **Compare Snapshots:**
    -   Use the "Comparison" view.
    -   Sort by "Size Delta". You will see new `(object)` entries.
    -   Expand them. You'll find large string objects.
    -   Click on one. The Retainers path will show that it's being held by the `leakyData` array, which is a global variable and thus is never garbage collected.

#### The Fix

The fix is to avoid storing data in global variables indefinitely. If you need a cache, use a proper caching strategy with an eviction policy (like LRU - Least Recently Used) or weak references.

```javascript
// The Leaky Code:
const leakyData = [];
function createGlobalReferenceLeak() {
    const largeObject = { ... };
    leakyData.push(largeObject); // This array grows forever
}

// The Fixed Code (conceptual):
// Don't use a global array. Process the data and let it be collected.
function handleRequestWithoutLeak() {
    const largeObject = { ... };
    // Do something with largeObject, but don't store it globally.
}
```
