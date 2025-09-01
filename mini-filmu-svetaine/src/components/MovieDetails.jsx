import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => setMovie(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!movie) return <p>Kraunama...</p>;

  return (
    <div className="movie-details">
      <h2>{movie.title}</h2>
      <img className="movie-details-img" src={movie.image} alt={movie.title} />
      <p><strong>Aprašymas:</strong> {movie.description}</p>
      <p><strong>Kaina:</strong> {movie.price} €</p>
      <p><strong>Kategorija:</strong> {movie.category}</p>
    </div>
  );
}

export default MovieDetails;

