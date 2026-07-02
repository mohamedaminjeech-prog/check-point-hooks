import React, { useState } from "react";
import Navigation from "./components/Navigation";
import MovieList from "./components/MovieList";
import { Button } from "react-bootstrap";
import { FaCirclePlus } from "react-icons/fa6";
import Fillter from "./components/Fillter";
import { moviesData } from "./Data";
import AddMovie from "./components/AddMovie";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Setting from "./pages/Setting";
import Movie from "./pages/Movie";
import Trailer from "./pages/Trailer";
import MovieDescription from "./pages/MovieDescription";
const App = () => {
  const [movies, setMovies] = useState(moviesData);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);
  const add = (newMovie) => {
    setMovies([newMovie, ...movies]);
  };
  console.log(filterRate);
  return (
    <div className="app-shell">
      <div className="app-shell__glow app-shell__glow--one" />
      <div className="app-shell__glow app-shell__glow--two" />
      <Navigation />
      <main className="app-shell__content">
       
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/Movies"
            element={
              <MovieList
                add={add}
                movies={movies}
                filterTitle={filterTitle}
                filterRate={filterRate}
                setFilterTitle={setFilterTitle}
                setFilterRate={setFilterRate}
                filterRate={filterRate}
              />
            }
          />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Setting />} />
          <Route path="/trailer/:id" element={<Trailer />} />
          <Route path="/movieDescription/:id" element={<MovieDescription />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
