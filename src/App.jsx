import { useState, useEffect } from 'react';
import GenreForm from './components/GenreForm';
import GenreList from './components/GenreList';
import AuthorForm from './components/AuthorForm';
import AuthorList from './components/AuthorList';

function App() {
  const [genres, setGenres] = useState(() => JSON.parse(localStorage.getItem('genres')) || []);
  const [authors, setAuthors] = useState(() => JSON.parse(localStorage.getItem('authors')) || []);

  const [editGenre, setEditGenre] = useState(null);
  const [editAuthor, setEditAuthor] = useState(null);

  useEffect(() => {
    localStorage.setItem('genres', JSON.stringify(genres));
    localStorage.setItem('authors', JSON.stringify(authors));
  }, [genres, authors]);

  // === CRUD GENRE ===
  const handleAddGenre = (genre) => {
    setGenres([...genres, { id: Date.now(), name: genre }]);
  };

  const handleUpdateGenre = (id, newName) => {
    setGenres(genres.map((g) => (g.id === id ? { ...g, name: newName } : g)));
    setEditGenre(null);
  };

  const handleDeleteGenre = (id) => {
    setGenres(genres.filter((g) => g.id !== id));
  };

  // === CRUD AUTHOR ===
  const handleAddAuthor = (author) => {
    setAuthors([...authors, { id: Date.now(), name: author }]);
  };

  const handleUpdateAuthor = (id, newName) => {
    setAuthors(authors.map((a) => (a.id === id ? { ...a, name: newName } : a)));
    setEditAuthor(null);
  };

  const handleDeleteAuthor = (id) => {
    setAuthors(authors.filter((a) => a.id !== id));
  };

  // === STYLE ===
  const containerStyle = {
    padding: '2rem',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f0f4f8',
    minHeight: '100vh',
  };

  const sectionStyle = {
    backgroundColor: '#ffffff',
    padding: '1rem',
    borderRadius: '8px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  };

  const titleStyle = {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: '2rem',
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>🎯 Genre & Author</h1>

      <div style={sectionStyle}>
        <h2>Genre</h2>
        <GenreForm
          onAdd={handleAddGenre}
          onUpdate={handleUpdateGenre}
          editGenre={editGenre}
          setEditGenre={setEditGenre}
        />
        <GenreList
          genres={genres}
          onEdit={setEditGenre}
          onDelete={handleDeleteGenre}
        />
      </div>

      <div style={sectionStyle}>
        <h2>Author</h2>
        <AuthorForm
          onAdd={handleAddAuthor}
          onUpdate={handleUpdateAuthor}
          editAuthor={editAuthor}
          setEditAuthor={setEditAuthor}
        />
        <AuthorList
          authors={authors}
          onEdit={setEditAuthor}
          onDelete={handleDeleteAuthor}
        />
      </div>
    </div>
  );
}

export default App;
