import React from "react";
import { Button, Card } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

import ReactStarsModule from "react-stars";

// Safely handle both standard default exports and nested object exports
const ReactStars = ReactStarsModule.default || ReactStarsModule;

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  console.log(movie);

  return (
    <Card
      style={{
        width: "22rem",
        minHeight: "100%",
        background:
          "linear-gradient(180deg, rgba(15, 23, 42, 0.94) 0%, rgba(15, 23, 42, 0.82) 100%)",
        border: "1px solid rgba(148, 163, 184, 0.18)",
        borderRadius: "22px",
        boxShadow: "0 20px 45px rgba(2, 6, 23, 0.38)",
        overflow: "hidden",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
      className="p-0 mb-5 h-50"
    >
      <Card.Img 
        onClick={() => navigate(`/movieDescription/${movie.id}`)}
        style={{
          height: "350px",
          objectFit: "cover",
          borderBottom: "1px solid rgba(148, 163, 184, 0.18)",
          cursor: "pointer",
        }}
        variant="top"
        src={movie.posterUrl}
      />
      <Card.Body style={{ padding: "1.15rem 1.1rem 1.25rem" }}>
        <Card.Title
          style={{
            color: "#f8fafc",
            fontWeight: 800,
            fontSize: "1.2rem",
            lineHeight: 1.3,
            marginBottom: "0.85rem",
          }}
        >
          {movie.title}
        </Card.Title>
        <Card.Text
          className="movie-card__description"
          style={{
            minHeight: "110px",
            maxHeight: "110px",
            overflow: "auto",
            padding: "0.95rem 1rem",
            marginBottom: "1rem",
            borderRadius: "14px",
            backgroundColor: "rgba(30, 41, 59, 0.78)",
            border: "1px solid rgba(148, 163, 184, 0.16)",
            color: "#cbd5e1",
            lineHeight: 1.6,
            fontSize: "0.96rem",
          }}
        >
          {movie.description}
        </Card.Text>
        <Card.Text
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            marginBottom: "1rem",
            padding: "0.75rem 1rem",
            borderRadius: "14px",
            backgroundColor: "rgba(15, 23, 42, 0.62)",
            border: "1px solid rgba(148, 163, 184, 0.14)",
            fontWeight: "700",
            color: "#e2e8f0",
          }}
        >
          <span
            style={{
              fontSize: "1rem",
              letterSpacing: "0.03em",
              color: "#f8fafc",
            }}
          >
            {movie.rate}
          </span>
          <ReactStars
            value={movie.rate}
            edit={false}
            half={false}
            count={5}
            size={24}
            color1={"#475569"}
            color2={"#fbbf24"}
          />
        </Card.Text>

        <Button
        onClick={() => navigate(`/trailer/${movie.id}`)}
          variant="primary"
          style={{
            width: "100%",
            padding: "12px 24px",
            fontSize: "15px",
            fontWeight: "700",
            letterSpacing: "0.02em",
            backgroundImage:
              "linear-gradient(135deg, #2563eb 0%, #4f46e5 52%, #7c3aed 100%)",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            boxShadow: "0 12px 24px rgba(37, 99, 235, 0.28)",
          }}
        >
          Trailer
        </Button>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
