import { useRef } from 'react';

const colors = ['Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Orange', 'Pink', 'Brown', 'Black', 'White'];

function ColorList() {
  const itemRefs = useRef([]);

  const highlightItem = (index) => {
    if (itemRefs.current[index]) {
      itemRefs.current[index].style.fontWeight = 'bold';
    }
  };

  return (
    <div>
      <h1>Color List</h1>
      <ul>
        {colors.map((color, index) => (
          <li key={index}>
            <span ref={(el) => (itemRefs.current[index] = el)}>{color}</span>
            <button onClick={() => highlightItem(index)}>Highlight</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ColorList;