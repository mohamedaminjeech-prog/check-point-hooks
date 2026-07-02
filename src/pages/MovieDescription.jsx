import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';
import { IoIosArrowBack } from 'react-icons/io';
import { useNavigate, useParams } from 'react-router-dom';
import { moviesData } from '../Data';
const MovieDescription = () => {
    const navigate = useNavigate();
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  
  useEffect(() => {
    const movie = moviesData.find((movie) => movie.id === parseInt(id));
    setMovie(movie);
  }, [id]);
  return (
    <div className=" container mt-4">
        <Button
          className="btn btn-outline-light"
          variant="outline-light"
          onClick={() => navigate(-1)}
        >
          <div className="d-flex align-items-center   gap-2">
            <IoIosArrowBack />
            <span style={{ fontFamily: "Arial, sans-serif" }}> go back</span>
          </div>
        </Button>
        <div className="d-flex flex-column align-items-center mt-4">
          <h1>{movie?.title}</h1>
          <p>{movie?.description}</p>
          <img src={movie?.posterUrl} alt={movie?.title} className="img-fluid" />
        </div>
        ;
      </div>
  )
}

export default MovieDescription