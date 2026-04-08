import { useRef, useState } from 'react';

const initialUsers = [
  { id: 1, name: 'Sonali', isAdmin: true },
  { id: 2, name: 'Silpa', isAdmin: false },
  { id: 3, name: 'Prince', isAdmin: true },
  { id: 4, name: 'Sandhy', isAdmin: false },
  { id: 5, name: 'Gourav', isAdmin: true },
];

export default function ComponentX() {
  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);
  const [users] = useState(initialUsers);
  const [showAdminsOnly, setShowAdminsOnly] = useState(false);

  const handleFirstChange = (event) => {
    if (event.target.value.length >= 4) {
      secondRef.current?.focus();
    }
  };

  const handleSecondChange = (event) => {
    if (event.target.value.length >= 4) {
      thirdRef.current?.focus();
    }
  };

  const displayedUsers = showAdminsOnly ? users.filter((user) => user.isAdmin) : users;

  return (
    <div>
      <div>
        <label>
          First input:
          <input
            ref={firstRef}
            type="text"
            onChange={handleFirstChange}
            placeholder="Type 4 chars"
          />
        </label>

        <label>
          Second input:
          <input
            ref={secondRef}
            type="text"
            onChange={handleSecondChange}
            placeholder="Type 4 chars"
          />
        </label>

        <label>
          Third input:
          <input
            ref={thirdRef}
            type="text"
            placeholder="Final input"
          />
        </label>
      </div>
     {/* for 2nd part */}

      <div >
        <button type="button" onClick={() => setShowAdminsOnly((prev) => !prev)}>
          {showAdminsOnly ? 'Show All Users' : 'Show Admins Only'}
        </button>
      </div>

      <ul >
        {displayedUsers.map((user) => (
          <li key={user.id}>
            {user.name} {user.isAdmin ? '(Admin)' : '(User)'}
          </li>
        ))}
      </ul>
    </div>
  );
}

