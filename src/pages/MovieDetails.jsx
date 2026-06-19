import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function MovieDetails() { 
  const { id } = useParams();
  const [movie, setMovie] = useState(null); 

  useEffect(() => {
    getMovieDetails();
  }, [id]); 

  async function getMovieDetails() {
    try {
      
      const response = await api.get(`/movies/${id}`);
      setMovie(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!movie) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">
      <img
        src={movie.image}
        alt={movie.name}
      />

      <h1>{movie.name}</h1>

      <p>{movie.description}</p>

      <h3>Streaming Platform</h3>
      <p>{movie.country}</p>

      <h3>Category / Genre</h3>
      <p>{movie.category}</p>

      <h3>Release Date / Year</h3>
      <p>{movie.bestTimeToVisit}</p>

      <h3>Runtime / Total Seasons</h3>
      <p>{movie.duration}</p>

      <h3>Content Rating</h3>
      <p>{movie.weather}</p>

      <h3>Original Language</h3>
      <p>{movie.language}</p>

      <h3>Original Currency</h3>
      <p>{movie.currency}</p>

      <h3>Production Cost / Budget</h3>
      <p>₹ {movie.price}</p>

      <h3>Rating</h3>
      <p>⭐ {movie.rating}</p>

      <h3>Starring / Main Cast</h3>
      <p>{movie.famousFor}</p>

      <h3>Top Scenes / Highlights</h3>
      <ul>
        {movie.attractions.map((scene, index) => (
          <li key={index}>{scene}</li>
        ))}
      </ul>
    </div>
  );
}

export default MovieDetails;