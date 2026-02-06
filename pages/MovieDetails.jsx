import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMovieDetails = async () => {
      setLoading(true);
      const response = await fetch(
        `https://www.omdbapi.com/?i=${id}&apikey=8d2a9162`,
      );
      const data = await response.json();
      setMovie(data);
      setLoading(false);
    };
    getMovieDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96 text-gray-500">
        Loading...
      </div>
    );
  }

  if (!movie || movie.Response === "False") {
    return (
      <div className="flex justify-center items-center h-96 text-red-500">
        Movie not found.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow mt-8 flex flex-col md:flex-row gap-6">
      <img
        src={movie.Poster}
        alt={movie.Title}
        className="w-48 h-72 object-cover rounded-lg shadow-md mx-auto md:mx-0"
      />
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-2 text-gray-800">
            {movie.Title}
          </h1>
          <div className="text-sm text-gray-500 mb-2">
            {movie.Year} &bull; {movie.Genre}
          </div>
          <div className="text-gray-700 mb-4">{movie.Plot}</div>
          <div className="flex flex-wrap gap-4 mb-4">
            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
              Director: {movie.Director}
            </span>
            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
              Actors: {movie.Actors}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-4">
          <span className="text-yellow-500 font-semibold text-lg">
            ⭐ {movie.imdbRating}
          </span>
          <span className="text-gray-400 text-sm">
            ({movie.imdbVotes} votes)
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
