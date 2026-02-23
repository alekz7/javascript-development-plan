import React, { useState, memo } from 'react';

// A simple component that logs when it renders
const NormalChildComponent = ({ count }) => {
  console.log('NormalChildComponent rendered');
  return <p>Normal Child: {count}</p>;
};

// A memoized component that logs when it renders
const MemoizedChildComponent = memo(({ count }) => {
  console.log('MemoizedChildComponent rendered');
  return <p>Memoized Child: {count}</p>;
});

const MemoExample = () => {
  const [parentState, setParentState] = useState(0);
  const [childState, setChildState] = useState(0);

  return (
    <div>
      <p>Open the console to see the render logs.</p>
      
      <h3>Parent Component State</h3>
      <button onClick={() => setParentState(c => c + 1)}>
        Update Parent State
      </button>
      <p>Parent renders: {parentState}</p>

      <hr />

      <h3>Child Component State</h3>
      <button onClick={() => setChildState(c => c + 1)}>
        Update Child State
      </button>

      <NormalChildComponent count={childState} />
      <MemoizedChildComponent count={childState} />

      <hr />
      
      <h4>Explanation:</h4>
      <p>When you click "Update Parent State":</p>
      <ul>
        <li>The parent component (`MemoExample`) re-renders.</li>
        <li>`NormalChildComponent` re-renders because its parent did, even though its `count` prop did not change.</li>
        <li>`MemoizedChildComponent` does **not** re-render. `React.memo` performs a shallow comparison of its props. Since the `count` prop hasn't changed, React skips the re-render and reuses the last rendered result.</li>
      </ul>
      <p>When you click "Update Child State":</p>
      <ul>
          <li>Both the normal and the memoized child components will re-render, because their `count` prop has changed.</li>
      </ul>
    </div>
  );
};

export default MemoExample;
