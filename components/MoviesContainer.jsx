import React from "react";
import MovieCard from "./MovieCard";

const MoviesContainer = ({ movies }) => {
  if (!movies) {
    return (
      <div>
        <h1>There is no movies search for one</h1>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-12">
      {movies.map((movie) => (
        <MovieCard movie={movie} />
      ))}
    </div>
  );
};

export default MoviesContainer;
