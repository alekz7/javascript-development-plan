// ===================================================================================
// Part 1: Event Loop Execution Order Simulation
// ===================================================================================

console.log('--- Event Loop Execution Order ---');

// 1. Synchronous Code
console.log('1. [Sync] Start of script');

// 2. Macrotask - setTimeout
// This gets sent to the Timer phase of the event loop.
// Its callback will be placed in the macrotask queue.
setTimeout(() => {
  console.log('4. [Macrotask] setTimeout callback (0ms)');
}, 0);

// 3. Microtask - Promise
// The promise resolves immediately. Its .then() callback is placed in the microtask queue.
Promise.resolve().then(() => {
  console.log('3. [Microtask] Promise.resolve().then() callback');
});

// 4. Synchronous Code
console.log('2. [Sync] End of script');


// ===================================================================================
// Part 2: Streams and Backpressure Simulation
// ===================================================================================

// We need the 'stream' and 'fs' modules.
import { Readable, Writable } from 'stream';
import { stat } from 'fs'; // Just to have an async I/O operation

console.log('\n--- Streams and Backpressure Simulation ---');

// A high-resolution timer to see the timing of events
import { performance } from 'perf_hooks';

// 1. Create a fast Readable stream that produces a lot of data
let i = 0;
const fastReadable = new Readable({
  highWaterMark: 16, // A small buffer to demonstrate backpressure quickly
  read() {
    // Keep pushing data until the buffer is full
    // The .push() method will return false when the buffer is full
    while (this.push(String(i++))) {
        // In a real scenario, this would be reading from a file or network
    }
  }
});

// 2. Create a slow Writable stream
const slowWritable = new Writable({
    highWaterMark: 16,
    write(chunk, encoding, callback) {
        console.log(`Writable: Writing chunk - ${chunk.toString()}`);
        // Simulate a slow I/O operation (e.g., writing to a slow disk or network)
        setTimeout(() => {
            console.log("Writable: Finished writing chunk.");
            callback();
        }, 100); // This 100ms delay makes the writable stream slower than the readable one
    }
});


// 3. The Backpressure mechanism
let isDrained = true;

fastReadable.on('data', (chunk) => {
    console.log(`Readable: Got chunk - ${chunk.toString()}`);
    isDrained = slowWritable.write(chunk);

    if (!isDrained) {
        console.log('!!! Backpressure applied! Pausing readable stream. !!!');
        fastReadable.pause();
    }
});

slowWritable.on('drain', () => {
    console.log('--- Writable has drained. Resuming readable stream. ---');
    isDrained = true;
    fastReadable.resume();
});

fastReadable.on('end', () => {
    slowWritable.end();
});

slowWritable.on('finish', () => {
    console.log("--- All data has been written. ---");
});

// Let the simulation run for a short period
setTimeout(() => {
    fastReadable.destroy();
    slowWritable.destroy();
    console.log("\n--- Simulation finished after a short duration. ---");
}, 1000);
