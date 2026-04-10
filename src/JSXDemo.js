import { useState } from 'react';

function JSXDemo() {
  const [name, setName] = useState('');

  return (
    <div>
      <h3 className="box">Bonjour JSX</h3>

      <label htmlFor="name">Votre nom:</label>

      <input
        id="name"
        className="input"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p className="result">Bonjour, {name}</p>
    </div>
  );
}

export default JSXDemo;