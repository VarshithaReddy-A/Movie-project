import { useSelector, useDispatch } from "react-redux";
import { removeFavorite } from "../features/favoriteSlice";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const dispatch = useDispatch();
  const favoriteMovies = useSelector((state) => state.favorites);

  function handleRemove(id) {
    dispatch(removeFavorite(id));
  }

  return (
    <div className="favorites-container" style={{ padding: "40px 20px" }}>
      <h2 className="favorites-title" style={{ color: "white", marginBottom: "20px" }}>
        🎬 Your Favorite Movies & Shows
      </h2>

      {favoriteMovies.length === 0 ? (
        <p className="no-favorites-text" style={{ color: "#94a3b8" }}>
          You haven't added any movies to your favorites yet.
        </p>
      ) : (
        <div 
          className="favorites-grid" 
          style={{ 
            display: "grid", 
            // Ensures cards are at least 280px, responsive, and fill the row
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
            // 🔥 This gap property physically separates the cards
            gap: "30px", 
            // Ensures the grid doesn't feel cramped
            justifyItems: "center" 
          }}
        >
          {favoriteMovies.map((movie) => (
            <div key={movie.id} style={{ width: "100%", maxWidth: "300px" }}>
              <MovieCard 
                destination={movie} 
                onDelete={handleRemove} 
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;