import { useState } from 'react';

function Username() {
  const [username, setUsername] = useState('');

  const handleChange = (e) => {
    setUsername(e.target.value);
  };

  return (
    <>
      <label>
        Korisničko ime
        <input type="text" value={username} onChange={handleChange} />
      </label>
      <p>Zdravo, {username}!</p>
    </>
  );
}

export default Username;
