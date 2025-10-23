import React, { useState, useEffect } from "react";

export default function GenreForm({ editGenre, fetchGenres, setEditGenre }) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (editGenre) setName(editGenre.name);
  }, [editGenre]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editGenre) {
        await fetch(`/api/genres/${editGenre.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });
        setEditGenre(null);
      } else {
        await fetch("/api/genres", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });
      }
      setName("");
      fetchGenres();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        placeholder="Nama Genre"
        onChange={(e) => setName(e.target.value)}
        required
      />
      <button type="submit">{editGenre ? "Update" : "Tambah"}</button>
    </form>
  );
}
