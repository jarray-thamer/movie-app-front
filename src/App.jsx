import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import MovieDetails from "../pages/MovieDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:id" element={<MovieDetails />} />
    </Routes>
  );
}

export default App;
