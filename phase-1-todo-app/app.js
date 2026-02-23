// ===================================================================================
// CONCEPT: DOMContentLoaded Event
// ===================================================================================
// The 'DOMContentLoaded' event fires when the initial HTML document has been completely
// loaded and parsed, without waiting for stylesheets, images, and subframes to finish
// loading. This is the perfect place to start running our JavaScript code that
// interacts with the DOM. It ensures that all our elements (like buttons and inputs)
// are available for us to find and use.
document.addEventListener('DOMContentLoaded', () => {

    // ===================================================================================
    // CONCEPT: DOM Manipulation - Selecting Elements & ES6+ (const/let)
    // ===================================================================================
    // We use `document.querySelector` to find the first element in the document that
    // matches a specific CSS selector. It's a fundamental part of interacting with the
    // HTML page.
    //
    // `const` and `let` are modern ES6+ ways to declare variables.
    // - `const`: Creates a read-only reference to a value. The value cannot be
    //   reassigned. We use it for elements that we select once and don't change.
    // - `let`: Declares a block-scoped variable that can be reassigned.
    const taskInput = document.querySelector('#task-input');
    const addTaskButton = document.querySelector('#add-task-button');
    const taskList = document.querySelector('#task-list');

    // ===================================================================================
    // CONCEPT: Events - addEventListener
    // ===================================================================================
    // We "listen" for user actions on elements. Here, we're waiting for a 'click'
    // on the "Add Task" button. When the click happens, the function we provide
    // (in this case, an arrow function) is executed.
    addTaskButton.addEventListener('click', () => {
        // First, get the text from the input, trimming whitespace
        const taskText = taskInput.value.trim();

        // ===============================================================================
        // CONCEPT: Core JavaScript - Control Flow (if statement)
        // ===============================================================================
        // An `if` statement lets us execute code only if a certain condition is true.
        // Here, we only want to add a task if the user has actually typed something.
        if (taskText !== '') {
            addTask(taskText);
            taskInput.value = ''; // Clear the input field after adding
            taskInput.focus(); // Move the cursor back to the input for easy multi-adding
        }
    });

    // ===================================================================================
    // CONCEPT: Events - Event Delegation
    // ===================================================================================
    // Instead of adding a separate event listener for every single delete button and
    // every task's text (which would be inefficient, especially with many tasks),
    // we add a single listener to the parent `<ul>` (the taskList).
    //
    // When an event happens on an element (like a click on a delete button), it "bubbles"
    // up through its parents. We can "catch" the event on the `<ul>` and check `event.target`
    // to see exactly which child element was clicked. This is much more efficient.
    taskList.addEventListener('click', (event) => {
        // Check if the clicked element was a delete button
        if (event.target.classList.contains('delete-button')) {
            const taskItem = event.target.parentElement;
            taskList.removeChild(taskItem);
        }
        // Check if the clicked element was the task's text span
        if (event.target.tagName === 'SPAN') {
            event.target.parentElement.classList.toggle('completed');
        }
    });


    // ===================================================================================
    // CONCEPT: Functions & DOM Manipulation (Creating and Appending)
    // ===================================================================================
    // A function is a reusable block of code. This function encapsulates all the logic
    // for creating the necessary HTML elements for a single task and adding it to the DOM.
    //
    // Here we see more DOM manipulation:
    // - `document.createElement()`: Creates a new HTML element in memory.
    // - `element.textContent`: Sets the text content of an element.
    // - `element.classList.add()`: Adds a CSS class to an element for styling.
    // - `parent.append()`: Adds the newly created element as a child to a parent element
    //   in the actual document, making it visible on the page.
    const addTask = (text) => {
        const li = document.createElement('li');

        const taskSpan = document.createElement('span');
        taskSpan.textContent = text;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.classList.add('delete-button'); // Add class for styling and event delegation

        li.append(taskSpan);
        li.append(deleteButton);
        taskList.append(li);
    };

});
