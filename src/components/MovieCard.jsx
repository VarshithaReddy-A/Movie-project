import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite } from "../features/favoriteSlice";
import { toast } from "react-toastify"; // 🔥 Import toast

function MovieCard({ destination, onDelete }) {
  const dispatch = useDispatch();
  const favoriteMovies = useSelector((state) => state.favorites) || [];
  const [isModalOpen, setIsModalOpen] = useState(false);

  // If destination is undefined, don't render anything
  if (!destination) return null;

  function handleFavorite() {
    const isAlreadyFavorite = favoriteMovies.some((fav) => fav.id === destination.id);
    if (isAlreadyFavorite) {
      // 🔥 Updated to toast
      toast.warn(`"${destination.name || "This movie"}" is already in your favorites! ❤️`);
    } else {
      dispatch(addFavorite(destination));
      // 🔥 Updated to toast
      toast.success(`Movie added successfully! 🎉`);
    }
  }

  return (
    <>
      {/* 1. Main Card */}
      <div 
        className="card" 
        onClick={() => setIsModalOpen(true)} 
        style={{ 
          cursor: 'pointer', 
          height: '400px', 
          display: 'flex', 
          flexDirection: 'column',
          backgroundColor: '#1a1a2e',
          borderRadius: '10px',
          overflow: 'hidden'
        }}
      >
        <img 
          src={destination.image} 
          alt={destination.name} 
          style={{ width: '100%', height: '220px', objectFit: 'cover' }} 
          onError={(e) => { e.target.src = 'https://via.placeholder.com/220?text=No+Image'; }}
        />
        <div style={{ padding: '15px', color: 'white' }}>
          <h3 style={{ margin: '0 0 10px 0' }}>{destination.name || "Untitled"}</h3>
          <p style={{ margin: '2px 0', fontSize: '0.9rem' }}>{destination.country}</p>
          <p style={{ margin: '2px 0', fontSize: '0.9rem' }}>{destination.category}</p>
          <p style={{ margin: '2px 0', fontSize: '0.9rem' }}>⭐ {destination.rating || "N/A"}</p>
        </div>
      </div>

      {/* 2. Modal Popup */}
      {isModalOpen && (
        <div 
          style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
            backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', 
            justifyContent: 'center', alignItems: 'center'
          }} 
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="card modal-box" 
            style={{ 
              width: '600px', 
              padding: '20px', 
              backgroundColor: '#1a1a2e', 
              color: 'white',
              position: 'relative',
              borderRadius: '12px'
            }} 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Video Trailer Section - Updated to use teaserUrl */}
            <div style={{ width: '100%', height: '300px', backgroundColor: '#000' }}>
              {destination.teaserUrl ? (
                <iframe
                  src={destination.teaserUrl.includes("watch?v=") 
                       ? destination.teaserUrl.replace("watch?v=", "embed/") + "?autoplay=1&mute=1" 
                       : destination.teaserUrl + "?autoplay=1&mute=1"}
                  title="Movie Teaser"
                  style={{ width: "100%", height: "100%", border: "none" }}
                  allow="autoplay; encrypted-media; fullscreen"
                />
              ) : (
                <div style={{ 
                  color: 'white', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  height: '100%' 
                }}>
                  Trailer Not Available
                </div>
              )}
            </div>
            
            {/* Details & Actions */}
            <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ margin: '0 0 5px 0' }}>{destination.name}</h2>
                <p style={{ margin: '0' }}>{destination.category} | {destination.country}</p>
                <p style={{ margin: '0' }}>⭐ {destination.rating}</p>
              </div>
              
              <div style={{ display: 'flex', gap: '5px' }}>
                <Link to={`/movies/${destination.id}`} className="action-item-btn view-btn-accent">View</Link>
                <Link to={`/edit-destination/${destination.id}`} className="action-item-btn edit-btn-accent">Edit</Link>
                <button className="action-item-btn delete-btn-accent" onClick={() => onDelete(destination.id)}>Delete</button>
                <button className="action-item-btn favorite-btn-accent" onClick={handleFavorite}>❤ Add to Fav</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MovieCard;