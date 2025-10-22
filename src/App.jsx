import { useState, useEffect } from 'react';
import GenreForm from './components/GenreForm';
import GenreList from './components/GenreList';
import AuthorForm from './components/AuthorForm';
import AuthorList from './components/AuthorList';

function App() {
  const [genres, setGenres] = useState(() => JSON.parse(localStorage.getItem('genres')) || []);
  const [authors, setAuthors] = useState(() => JSON.parse(localStorage.getItem('authors')) || []);

  useEffect(() => {
    localStorage.setItem('genres', JSON.stringify(genres));
    localStorage.setItem('authors', JSON.stringify(authors));
  }, [genres, authors]);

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
        <GenreForm onAdd={(g) => setGenres([...genres, g])} />
        <GenreList genres={genres} />
      </div>

      <div style={sectionStyle}>
        <AuthorForm onAdd={(a) => setAuthors([...authors, a])} />
        <AuthorList authors={authors} />
      </div>
    </div>
  );
}

export default App;
