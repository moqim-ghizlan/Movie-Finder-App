import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Movie } from "../types/Movie";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovie = async () => {
      const response = await fetch(
        `${API_BASE_URL}/movie/${id}?api_key=${API_KEY}`
      );
      const data = await response.json();
      setMovie(data);
    };
    fetchMovie();
  }, [id]);

  if (!movie) return <p className="text-white text-center mt-10">Loading...</p>;

  return (
    <main className="wrapper text-white">
      <button
        onClick={() => navigate(-1)}
        className="text-indigo-400 mb-4 hover:underline"
      >
        ← Back
      </button>
      <div className="mt-20 flex flex-col items-center justify-center bg-primary text-white px-5 text-center">
        <img
          src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
          alt={movie.title}
          className="rounded-lg w-full max-w-sm mb-6 shadow-lg"
        />

        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold mb-3">{movie.title}</h1>
          <p className="text-gray-300 mb-4">{movie.overview}</p>
          <p className="text-light-200">
            ⭐ {movie.vote_average?.toFixed(1)} |{" "}
            {movie.release_date?.split("-")[0]} |{" "}
            {movie.original_language?.toUpperCase()}
          </p>
        </div>
      </div>
    </main>
  );
}
