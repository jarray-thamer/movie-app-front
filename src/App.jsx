import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import Navbar from "../components/Navbar";

function App() {
  const [searchMovies, setSearchMovies] = useState("");
  const [movies, setMovies] = useState([]);
  const getMovies = async () => {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${searchMovies}&apikey=8d2a9162`,
    );

    const data = await response.json();
    setMovies(data.Search);
  };
  useEffect(() => {
    getMovies();
  }, [searchMovies]);

  return (
    <>
      <Navbar />
      <main className="p-6">
        <MovieList
          searchMovies={searchMovies}
          setSearchMovies={setSearchMovies}
          movies={movies}
        />
      </main>
    </>
  );
}

export default App;
