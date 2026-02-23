// ===================================================================================
// Example 1: Detached DOM Leak
// ===================================================================================

const createDetachedNodesBtn = document.getElementById('create-detached-nodes');
const clearLeakyContainerBtn = document.getElementById('clear-leaky-container');
const leakyContainer = document.getElementById('leaky-container');

let detachedNodes = []; // This array will hold references to the DOM nodes

function createLeakyDOMNodes() {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 10000; i++) {
        const div = document.createElement('div');
        div.textContent = `Node ${i}`;
        fragment.appendChild(div);
        detachedNodes.push(div); // <--- THE LEAK: We are keeping a reference
    }
    leakyContainer.appendChild(fragment);
}

function clearLeakyContainer() {
    // This removes the nodes from the DOM, but not from the `detachedNodes` array.
    // The Garbage Collector cannot reclaim the memory because the array still holds a reference.
    leakyContainer.innerHTML = '';
}

// --- To fix the leak, you would also clear the array: ---
// function clearLeakyContainer_FIXED() {
//     leakyContainer.innerHTML = '';
//     detachedNodes = []; // By clearing the array, the references are gone.
// }

createDetachedNodesBtn.addEventListener('click', createLeakyDOMNodes);
clearLeakyContainerBtn.addEventListener('click', clearLeakyContainer);


// ===================================================================================
// Example 2: Long-Living Closure Leak
// ===================================================================================

const createClosureLeakBtn = document.getElementById('create-closure-leak');

function createClosureLeak() {
    // This is a large object that we want to be garbage collected.
    const theLeakyObject = {
        data: new Array(1000000).join('*'),
        // some other properties
    };

    // This closure "captures" theLeakyObject.
    const leakyClosure = () => {
        // If this closure lives on, so does theLeakyObject.
        // In a real app, this might be an event listener or a callback.
        console.log(theLeakyObject.data.length);
    };

    // For this demo, we'll just keep a reference to the closure in a global array.
    // This simulates a scenario where the closure is kept alive indefinitely.
    window.leakyClosures = window.leakyClosures || [];
    window.leakyClosures.push(leakyClosure);

    console.log("Leaky closure created. The large 'theLeakyObject' is now held in memory.");
}

// --- To fix the leak, you need to ensure the closure can be garbage collected ---
// For example, if it were an event listener, you would remove it:
//
// someElement.addEventListener('click', leakyClosure);
//
// ... later ...
//
// someElement.removeEventListener('click', leakyClosure); // This allows the closure to be collected.


createClosureLeakBtn.addEventListener('click', createClosureLeak);
