import { useState } from 'react';



export default function GenreForm({ onAdd }) {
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
      <h3>Tambah Genre</h3>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Genre" />
      <button type="submit">Tambah</button>
    </form>
  );
}
