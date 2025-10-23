import React, { useState } from "react";
import GenreForm from "./GenreForm";

export default function GenreList({ genres, fetchGenres }) {
  const [editGenre, setEditGenre] = useState(null);

  const handleDelete = async (id) => {
    try {
      await fetch(`/api/genres/${id}`, { method: "DELETE" });
      fetchGenres();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Daftar Genre</h3>

      {/* Form untuk Create / Update */}
      <GenreForm
        editGenre={editGenre}
        fetchGenres={fetchGenres}
        setEditGenre={setEditGenre}
      />

      <ul>
        {genres.map((g) => (
          <li key={g.id}>
            {g.name}{" "}
            <button onClick={() => setEditGenre(g)}>Edit</button>{" "}
            <button onClick={() => handleDelete(g.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
