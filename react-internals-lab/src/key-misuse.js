import React, { useState } from 'react';

const initialItems = [
  { id: 'a', text: 'First' },
  { id: 'b', text: 'Second' },
  { id: 'c', text: 'Third' },
];

const KeyMisuse = () => {
  const [itemsWithIndexKey, setItemsWithIndexKey] = useState(initialItems);
  const [itemsWithIdKey, setItemsWithIdKey] = useState(initialItems);

  const handleReverseIndexKey = () => {
    setItemsWithIndexKey([...itemsWithIndexKey].reverse());
  };

  const handleReverseIdKey = () => {
    setItemsWithIdKey([...itemsWithIdKey].reverse());
  };

  return (
    <div>
      <h3>Problem: Using Array Index as Key</h3>
      <p>
        When you use the array index as a key, React only sees that the element at a certain position has changed its text content. It does not reorder the elements. If the element contains state (like a focused input), the state will remain while the content changes, leading to unexpected behavior.
      </p>
      <button onClick={handleReverseIndexKey}>Reverse List (Index as Key)</button>
      <ul>
        {itemsWithIndexKey.map((item, index) => (
          <li key={index}>
            {item.text} <input placeholder="Type here..." />
          </li>
        ))}
      </ul>
      <hr />
      <h3>Solution: Using a Stable, Unique ID as Key</h3>
      <p>
        When you use a stable and unique ID (like `item.id`), React correctly identifies which element moved, was added, or was removed. It preserves the state of the component (the input field) and moves it along with its associated data.
      </p>
      <button onClick={handleReverseIdKey}>Reverse List (ID as Key)</button>
      <ul>
        {itemsWithIdKey.map(item => (
          <li key={item.id}>
            {item.text} <input placeholder="Type here..." />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default KeyMisuse;
