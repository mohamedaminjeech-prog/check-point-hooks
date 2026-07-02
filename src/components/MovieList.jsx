import React, { useState } from "react";
import MovieCard from "./MovieCard";
import AddMovie from "./AddMovie";
import Fillter from "./Fillter";

const MovieList = ({ movies, filterTitle, filterRate, add, setFilterTitle, setFilterRate }) => {
  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = filterTitle
      ? movie.title.toLowerCase().includes(filterTitle.toLowerCase())
      : true;

    const matchesRate = filterRate ? movie.rate >= filterRate : true;

    return matchesTitle && matchesRate;
  });

  return (
    <div>
      <AddMovie add={add} />
      <Fillter
        setFilterTitle={setFilterTitle}
        setFilterRate={setFilterRate}
        filterRate={filterRate}
      />
      <div className="d-flex flex-wrap justify-content-center gap-5 mt-5">
        {filteredMovies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
