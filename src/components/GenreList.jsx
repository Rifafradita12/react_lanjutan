export default function GenreList({ genres }) {
  return (
    <div>
      <h3>Daftar Genre</h3>
      <ul>
        {genres.map((g) => (
          <li key={g.id}>{g.name}</li>
        ))}
      </ul>
    </div>
  );
}
