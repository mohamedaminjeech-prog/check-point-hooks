import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { moviesData } from "../Data";
import { IoIosArrowBack } from "react-icons/io";
const Trailer = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  useEffect(() => {
    const movie = moviesData.find((movie) => movie.id === parseInt(id));
    setMovie(movie);
  }, [id]);
  return (
    <div className=" container mt-4">
      <button
        className="btn btn-outline-light"
        variant="outline-light"
        onClick={() => navigate(-1)}
      >
        <div className="d-flex align-items-center   gap-2">
          <IoIosArrowBack />
          <span style={{fontFamily: 'Arial, sans-serif'}}> go back</span>
        </div>
      </button>
      <div className="d-flex flex-column align-items-center mt-4">
        <h1>Trailer: {movie?.title}</h1>
        <iframe
          width="1069"
          height="601"
          src={movie?.trailer}
          title={movie?.title}
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  );
};

export default Trailer;
