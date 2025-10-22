export default function AuthorList({ authors }) {
  return (
    <div>
      <h3>Daftar Author</h3>
      <ul>
        {authors.map((author) => (
          <li key={author.id}>{author.name}</li>
        ))}
      </ul>
    </div>
  );
}
