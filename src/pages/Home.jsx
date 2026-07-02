import "./Home.css";

const Home = () => {
  return (
    <section className="home">
      <div className="overlay"></div>

      <div className="home-content">
        <span className="movie-tag">🔥 Trending Now</span>

        <h1>
          Experience the <span>World of Cinema</span>
        </h1>

        <p>
          Discover thousands of movies from every genre. Watch trailers, explore
          ratings, and find your next favorite film.
        </p>

        <div className="home-buttons">
          <button className="btn-primary">▶ Explore Movies</button>

          <button className="btn-secondary">Watch Trailer</button>
        </div>

        <div className="movie-info">
          <div>
            <h3>20K+</h3>
            <span>Movies</span>
          </div>

          <div>
            <h3>10M+</h3>
            <span>Users</span>
          </div>

          <div>
            <h3>4.9 ★</h3>
            <span>Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
