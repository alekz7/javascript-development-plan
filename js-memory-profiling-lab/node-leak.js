// ===================================================================================
// Example 3: Global References Leak (Node.js)
// ===================================================================================
// To run this, use: node --inspect node-leak.js
// Then open Chrome and go to chrome://inspect to connect to the Node process.
// Use the Memory tab to take heap snapshots.

// const http = require("http");
import http from "http";

const leakyData = [];

function createGlobalReferenceLeak() {
  const largeObject = {
    id: Math.random(),
    data: new Array(1000000).join("*"),
  };

  // THE LEAK: We are pushing the large object into a global array.
  // These objects will never be garbage collected as long as the server is running.
  leakyData.push(largeObject);
}

const server = http.createServer((req, res) => {
  if (req.url === "/leak") {
    createGlobalReferenceLeak();
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Leaky data created. Memory usage will grow with each request.");
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Server is running. Hit /leak to create a memory leak.");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000.");
  console.log(
    "Open http://localhost:3000/leak in your browser to create a leak.",
  );
  console.log(
    'Run this with "node --inspect node-leak.js" and use Chrome DevTools to profile.',
  );
});

// --- To fix the leak, you would need a strategy to manage the leakyData array. ---
// For example, you might remove old data, or not use a global array at all
// if the data is only needed for a short period.
//
// A fixed version might look like this, where data is not stored globally:
/*
function handleRequestWithoutLeak(req, res) {
    const largeObject = {
        id: Math.random(),
        data: new Array(1000000).join('*'),
    };
    // Do something with largeObject here, but don't store it in a global variable.
    // Once this function finishes, largeObject can be garbage collected.
    res.end(`Processed data for ID: ${largeObject.id}. Data is not retained.`);
}
*/
