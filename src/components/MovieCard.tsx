import { Link } from "react-router-dom";
import type { Movie } from "../types/Movie";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
            : `/no-movie.png`
        }
        alt={movie.title}
      />
      <div className="mt-4">
        <h3>{movie.title}</h3>
      </div>
    </Link>
  );
};

export default MovieCard;
