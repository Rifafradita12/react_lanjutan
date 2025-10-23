import React, { useState } from "react";
import AuthorForm from "./AuthorForm";

export default function AuthorList({ authors, fetchAuthors }) {
  const [editAuthor, setEditAuthor] = useState(null);

  const handleDelete = async (id) => {
    try {
      await fetch(`/api/authors/${id}`, { method: "DELETE" });
      fetchAuthors();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Daftar Author</h3>

      {/* Form untuk Create / Update */}
      <AuthorForm
        editAuthor={editAuthor}
        fetchAuthors={fetchAuthors}
        setEditAuthor={setEditAuthor}
      />

      <ul>
        {authors.map((author) => (
          <li key={author.id}>
            {author.name}{" "}
            <button onClick={() => setEditAuthor(author)}>Edit</button>{" "}
            <button onClick={() => handleDelete(author.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
