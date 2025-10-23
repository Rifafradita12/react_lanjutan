import React, { useState, useEffect } from "react";

export default function AuthorForm({ editAuthor, fetchAuthors, setEditAuthor }) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (editAuthor) setName(editAuthor.name);
  }, [editAuthor]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editAuthor) {
        await fetch(`/api/authors/${editAuthor.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });
        setEditAuthor(null);
      } else {
        await fetch("/api/authors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        });
      }
      setName("");
      fetchAuthors();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        placeholder="Nama Author"
        onChange={(e) => setName(e.target.value)}
        required
      />
      <button type="submit">{editAuthor ? "Update" : "Tambah"}</button>
    </form>
  );
}
