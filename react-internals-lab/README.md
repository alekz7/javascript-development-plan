# React Internals Lab

This repository contains practical examples demonstrating core concepts of React's internal architecture, as outlined in Phase 2 of the Expert-Level Development Plan.

## 1. Reconciliation & Virtual DOM Diffing

**Reconciliation** is the process through which React updates the browser DOM. The core idea is to make DOM updates predictable and efficient by using a "virtual DOM" (VDOM).

When you update the state of a component, React creates a new virtual DOM tree. It then compares this new tree with the previous one, a process called **"diffing"**.

### The Diffing Algorithm (Simplified)

React's diffing algorithm is based on a set of heuristics that allow it to find differences in O(n) time:

1.  **Different Element Types:** If the root elements of the two trees have different types (e.g., an `<a>` is changed to an `<img>`), React will tear down the old tree and build the new tree from scratch.

2.  **Same Element Types (DOM Nodes):** If the root elements have the same type, React will look at the attributes of both, keep the same underlying DOM node, and only update the attributes that have changed. After handling the node itself, React recurses on the children.

3.  **Lists of Children & The Importance of Keys:** When diffing a list of children, React by default iterates over both lists at the same time and generates a mutation whenever there's a difference.

    For example, if you add a new item to the *beginning* of a list, React will see that every single child has been mutated, leading to poor performance and potential state management bugs.

    This is where `key`s are crucial. A **key** is a special string attribute you need to include when creating lists of elements. Keys give each element a stable identity.

    When children have keys, React uses the key to match children in the original tree with children in the subsequent tree.
    - If a key exists in both trees, the component is moved (and its state is preserved).
    - If a key is in the new tree but not the old one, the component is created.
    - If a key was in the old tree but not the new one, the component is destroyed.

    This allows React to efficiently reorder, add, and remove elements without unnecessarily re-rendering or losing state.

---

## 2. Fiber Architecture

Before React 16, reconciliation (the "Stack Reconciler") was a synchronous, recursive process. Once it started, it couldn't be interrupted. This could lead to dropped frames and a poor user experience in complex applications.

**React Fiber** is a complete rewrite of the core reconciliation algorithm. Its primary goal is to enable **interruptible rendering**.

A "Fiber" is a JavaScript object that represents a unit of work. It corresponds to a component instance, but it contains more information, including its type, props, and its relationship to other fibers (parent, child, sibling).

The reconciliation process is now broken down into two main phases:

### Phase 1: Render Phase (Asynchronous & Interruptible)

-   In this phase, React walks the component tree and creates a "work-in-progress" tree of fibers.
-   It can be paused, aborted, or restarted.
-   React can prioritize different updates (e.g., high-priority user input vs. low-priority data fetching).
-   This phase is where React calls `render()` methods and runs the diffing algorithm.
-   **Crucially, this phase does not produce any side effects visible to the user** (like DOM mutations).

### Phase 2: Commit Phase (Synchronous & Uninterruptible)

-   Once the "work-in-progress" tree is complete, React enters the commit phase.
-   This phase is a single, synchronous sequence of work. It cannot be interrupted.
-   React takes the finished fiber tree and applies all the necessary changes to the DOM (adding, updating, and removing nodes).
-   Lifecycle methods like `componentDidMount` and `componentDidUpdate` are executed during this phase.

This two-phase approach is what enables features like **Concurrent Rendering**, where React can work on multiple state updates at once, pausing and prioritizing rendering work to keep the UI responsive.

---

## 3. `React.memo` and Performance

`React.memo` is a higher-order component that provides a performance optimization. It "memoizes" the rendered output of a component.

-   If the component's props have not changed, React will skip re-rendering the component and reuse the last rendered result.
-   By default, it only does a shallow comparison of the `props` object. You can provide a custom comparison function as a second argument for more complex cases.

`memo` is useful for preventing unnecessary re-renders of child components when a parent component updates, but the props passed to the child remain the same. This can significantly improve performance in applications with deep component trees or frequent updates.
