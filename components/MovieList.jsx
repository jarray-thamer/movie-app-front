import MoviesContainer from "./MoviesContainer";

const MovieList = ({ searchMovies, setSearchMovies, movies }) => {
  return (
    <>
      <div className="flex justify-between">
        <h1 className="text-2xl font-medium">Search Movie List</h1>
        <div>
          <label className="mr-2">Search:</label>
          <input
            value={searchMovies}
            onChange={(event) => setSearchMovies(event.target.value)}
            className="border border-black/80 rounded-md px-4 py-2"
          />
        </div>
      </div>
      <MoviesContainer movies={movies} />
    </>
  );
};

export default MovieList;
