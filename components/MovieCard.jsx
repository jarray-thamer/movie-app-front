import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div className="max-w-65 bg-white rounded-xl shadow-lg overflow-hidden m-4 border border-gray-200 hover:shadow-2xl transition-shadow duration-300 transform hover:scale-105 hover:-translate-y-1 cursor-pointer ">
      <img
        src={movie.Poster}
        alt="movie poster"
        className="w-full h-70 object-cover object-center"
      />
      <div className="p-4">
        <h4 className="text-xl font-bold mb-2 text-gray-800">{movie.Title}</h4>
        <p className="text-gray-600 mb-1">
          Publish year: <span className="font-medium">{movie.Year}</span>
        </p>
        <p className="text-gray-600 mb-1">
          Type: <span className="capitalize font-medium">{movie.Type}</span>
        </p>
        <p className="text-gray-500 text-xs mt-2">
          IMDB ID: <span className="font-mono">{movie.imdbID}</span>
        </p>
      </div>
      <div className="flex justify-between px-4 pb-4">
        <Link to={`/${movie.imdbID}`}>
          <button className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition-colors">
            Learn more
          </button>
        </Link>
        <button className="bg-yellow-400 text-gray-900 px-2 py-1 rounded hover:bg-yellow-500 transition-colors">
          Add to Favorite
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
