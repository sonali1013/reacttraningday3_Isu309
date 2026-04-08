import { useState, useEffect, useRef } from 'react';

function ComponentA() {
  const [messages, setMessages] = useState([]);
  const newestMessageRef = useRef(null);

  useEffect(() => {
    newestMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMessage = () => {
    setMessages((prevMessages) => [
      ...prevMessages,
      `Hii Message ${prevMessages.length + 1}`,
    ]);
  };

  return (
    <div>
      <button type="button" onClick={addMessage}>
        Add Message
      </button>

      <ul style={{ marginTop: '1rem', maxHeight: '200px', overflowY: 'auto' }}>
        {messages.map((message, index) => (
          <li key={index}>{message}</li>
        ))}
        <div ref={newestMessageRef} />
      </ul>
    </div>
  );
}

export default ComponentA;
