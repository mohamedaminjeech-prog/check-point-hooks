import React, { useState } from "react";
import Navigation from "./components/Navigation";
import MovieList from "./components/MovieList";
import { Button } from "react-bootstrap";
import { FaCirclePlus } from "react-icons/fa6";
import Fillter from "./components/Fillter";
import { moviesData } from "./Data";
import AddMovie from "./components/AddMovie";
import "./App.css";
const App = () => {
  const [movies, setMovies] = useState(moviesData);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);
  const add=(newMovie)=>{
    setMovies([newMovie,...movies])
  }
  console.log(filterRate);
  return (
    <div className="app-shell">
      <div className="app-shell__glow app-shell__glow--one" />
      <div className="app-shell__glow app-shell__glow--two" />
      <Navigation />
      <main className="app-shell__content">
        <AddMovie add={add} />
        <Fillter
          setFilterTitle={setFilterTitle}
          setFilterRate={setFilterRate}
          filterRate={filterRate}
        />
        <MovieList
          movies={movies}
          filterTitle={filterTitle}
          filterRate={filterRate}
        />
      </main>
    </div>
  );
};

export default App;
