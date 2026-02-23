// This file is best understood by running it in a browser environment
// and using the browser's DevTools to inspect memory snapshots.
// However, the code and comments explain the concept.

function createLeakyElement() {
    const leakyData = new Array(1000000).join('*'); // A large string to simulate data
    const element = document.createElement('div');
    element.textContent = 'I am a leaky element!';
    document.body.appendChild(element);

    // ===================================================================================
    // CONCEPT: Creating a potential memory leak
    // ===================================================================================
    // The event listener closure holds references to:
    // 1. The 'element' it is attached to.
    // 2. The 'leakyData' from its parent scope.
    const leakyListener = () => {
        console.log('Leaky listener called. Data:', leakyData.substring(0, 10) + '...');
        // The listener itself keeps 'leakyData' alive.
    };
    
    element.addEventListener('click', leakyListener);

    // Return a function that allows us to remove the element, but *not* the listener
    return {
        removeElement: () => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
                console.log('Element removed from DOM.');
                // !!! --- THE LEAK --- !!!
                // We have removed the element from the DOM, but we never called
                // element.removeEventListener('click', leakyListener).
                //
                // Because 'leakyListener' is still active and attached to the now-detached
                // 'element', the garbage collector cannot reclaim the memory for:
                // - The 'element' itself (a detached DOM tree).
                // - The 'leakyListener' function.
                // - The large 'leakyData' string, because the listener has a closure over it.
            }
        },
        // This is the correct way to clean up
        cleanup: () => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
            element.removeEventListener('click', leakyListener);
            console.log('Cleanup complete: Element removed and listener detached.');
            // Now, there are no more references to 'leakyListener' or 'element'.
            // The garbage collector can reclaim the memory for the element, the
            // listener, and the 'leakyData'.
        }
    };
}


// --- DEMONSTRATION ---
// To see this in action in a browser:
// 1. Open DevTools -> Memory tab.
// 2. Take a Heap Snapshot (Snapshot 1).
// 3. In the console, run: `const myLeakyElement = createLeakyElement();`
// 4. In the console, run: `myLeakyElement.removeElement();`
// 5. Take another Heap Snapshot (Snapshot 2).
// 6. Compare Snapshot 2 to Snapshot 1. You will see that the detached DOM element
//    and the large string ('leakyData') are still in memory.
// 7. If you were to run `myLeakyElement.cleanup()` instead, a subsequent snapshot
//    would show that the memory has been successfully reclaimed.

console.log("See comments and run in a browser's DevTools to demonstrate the memory leak.");

// Example of how you would use it in the browser console:
// const myLeakyElement = createLeakyElement();
// myLeakyElement.removeElement(); // This causes the leak.
//
// const myCleanElement = createLeakyElement();
// myCleanElement.cleanup(); // This cleans up properly.
