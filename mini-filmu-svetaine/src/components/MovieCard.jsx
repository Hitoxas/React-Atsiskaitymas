import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const shortDesc =
    movie.description.length > 100
      ? movie.description.substring(0, 100) + "..."
      : movie.description;

  return (
    <div className="movie-card">
      <img className="movie-img" src={movie.image} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>{shortDesc}</p>
      <Link to={`/movies/${movie.id}`}>Skaityti daugiau</Link>
    </div>
  );
}

export default MovieCard;

