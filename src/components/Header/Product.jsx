import { useState } from 'react';

function Product({ name, price }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(name);

  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  return (
    <div>
      {isEditing ? (
        <input
          type="text"
          value={editedName}
          onChange={(e) => setEditedName(e.target.value)}
        />
      ) : (
        <h1>{editedName}</h1>
      )}
      <p>Price: {price}</p>
      <button onClick={toggleEdit}>
        {isEditing ? 'Save' : 'Toggle Edit'}
      </button>
    </div>
  );
}

export default Product;