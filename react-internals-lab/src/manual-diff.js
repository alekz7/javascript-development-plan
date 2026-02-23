import React, { useState, useEffect } from "react";

// Simplified VDOM node representation
const createVNode = (type, props, ...children) => ({
  type,
  props,
  children: children.flat(),
});

// Simplified function to render a VNode to the DOM
const renderNode = (vNode) => {
  if (typeof vNode === "string") {
    return document.createTextNode(vNode);
  }

  const el = document.createElement(vNode.type);
  for (const prop in vNode.props) {
    el.setAttribute(prop, vNode.props[prop]);
  }

  vNode.children.forEach((child) => {
    el.appendChild(renderNode(child));
  });

  return el;
};

// Simplified diffing function
const diff = (oldVNode, newVNode) => {
  // 1. If nodes are different types, replace the old one
  if (oldVNode.type !== newVNode.type) {
    return (parent) => {
      parent.replaceChild(renderNode(newVNode), parent.firstChild);
    };
  }

  // (This is a huge simplification. A real diff would handle props and children)
  // For this demo, we'll just show the concept.
  // We'll return a function that describes the update.
  return (parent) => {
    // A real implementation would diff props and children here.
    // For this demo, we just replace for simplicity to show the idea.
    parent.replaceChild(renderNode(newVNode), parent.firstChild);
  };
};

const ManualDiff = () => {
  const [vdom, setVdom] = useState(createVNode("div", {}, "Hello World"));
  const [container, setContainer] = useState(null);

  // Initial render
  useEffect(() => {
    if (container) {
      const initialNode = renderNode(vdom);
      container.appendChild(initialNode);
    }
  }, [container]);

  const handleUpdate = () => {
    const newVdom = createVNode(
      "div",
      { class: "updated" },
      "Hello, Universe!",
    );
    const patch = diff(vdom, newVdom);

    // Apply the patch
    if (container) {
      patch(container);
    }

    setVdom(newVdom);
  };

  return (
    <div ref={setContainer}>
      <p>This is a conceptual demo. The box below is rendered manually.</p>
      <button onClick={handleUpdate}>Trigger Diff & Update</button>
      <hr />
      {/* The container div is managed manually, so it is empty in React's eyes */}
    </div>
  );
};

export default ManualDiff;
