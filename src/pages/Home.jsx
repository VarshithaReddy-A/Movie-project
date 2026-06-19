import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">🎬 MovieBox</h1>
        <p className="hero-subtitle">
          Your ultimate destination to discover amazing movies and TV shows around the world.
        </p>
        
        <Link to="/destinations" className="explore-btn">
          Explore Watchlist 🍿
        </Link>
      </div>
    </div>
  );
}

export default Home;