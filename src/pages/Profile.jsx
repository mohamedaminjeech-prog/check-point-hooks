import "./Profile.css";
const Profile = () => {
  return (
    <div className="profile-page">
      <div className="profile-header">
        <img
          src="https://i.pravatar.cc/200?img=12"
          alt="Profile"
          className="profile-avatar"
        />

        <h1>Mohamed Amine</h1>
        <p>Movie Lover • Action • Sci-Fi • Horror</p>

        <button>Edit Profile</button>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <h2>132</h2>
          <span>Movies Watched</span>
        </div>

        <div className="stat-card">
          <h2>48</h2>
          <span>Favorites</span>
        </div>

        <div className="stat-card">
          <h2>21</h2>
          <span>Watchlist</span>
        </div>
      </div>

      <div className="favorite-section">
        <h2>Favorite Movies</h2>

        <div className="favorite-grid">
          <div className="movie-card">
            <img
              src="https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
              alt="Movie"
            />
            <h3>The Dark Knight</h3>
          </div>

          <div className="movie-card">
            <img
              src="https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg"
              alt="Movie"
            />
            <h3>Wonder Woman</h3>
          </div>

          <div className="movie-card">
            <img
              src="https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
              alt="Movie"
            />
            <h3>Parasite</h3>
          </div>

          <div className="movie-card">
            <img
              src="https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"
              alt="Movie"
            />
            <h3>Interstellar</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
