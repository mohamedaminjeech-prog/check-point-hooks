import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ movies, filterTitle, filterRate }) => {
  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = filterTitle
      ? movie.title.toLowerCase().includes(filterTitle.toLowerCase())
      : true;

    const matchesRate = filterRate ? movie.rate >= filterRate : true;

    return matchesTitle && matchesRate;
  });

  return (
    <div className="d-flex flex-wrap justify-content-center gap-5 mt-5">
      {filteredMovies.map((movie) => (
        <MovieCard movie={movie} key={movie.id} />
      ))}
    </div>
  );
};

export default MovieList;
