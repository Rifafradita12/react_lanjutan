import { useState } from 'react';

export default function AuthorForm({ onAdd }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd({ id: Date.now(), name });
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Tambah Author</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nama Author"
      />
      <button type="submit">Tambah</button>
    </form>
  );
}
