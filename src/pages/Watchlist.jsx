import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 
import api from "../services/api";
// This is for a DEFAULT export (the standard way)
import MovieCard from "../components/MovieCard";
// 🔥 IMPORT TOAST TRIGGER
import { toast } from "react-toastify"; 

function Watchlist() {
  const [movies, setMovies] = useState([]); 
  // 🔥 LINE INITIALIZATION FOR LOADING SPINNER
  const [loading, setLoading] = useState(true); 

  // 1️⃣ ALL FILTER & SORT STATES
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    getMovies();
  }, []);

  async function getMovies() {
    try {
      setLoading(true); // Start the loading wheel state animation
      const response = await api.get("/movies");
      setMovies(response.data);
    } catch (error) {
      console.log(error);
      // 🔥 TOAST NOTIFICATION ON API REJECTION
      toast.error("❌ Failed to load movies from server!"); 
    } finally {
      setLoading(false); // Shut down spinner window
    }
  }

  // 🛠️ FIXED: window.confirm double pop-up removed completely!
  async function deleteDestination(id) {
    try {
      await api.delete(`/movies/${id}`);
      setMovies(movies.filter((movie) => movie.id !== id));
      // 🔥 ONLY THIS CLEAN TOAST SHOWS NOW INSTANTLY
      toast.success("🎬 Movie removed from Watchlist!"); 
    } catch (error) {
      console.log(error);
      // 🔥 TOAST NOTIFICATION IF REQUEST CRASHES
      toast.error("❌ Could not delete movie.");
    }
  }

  // 🔥 NEW ARCHITECTURE UPDATE: Split mixed genre strings into individual clean categories
  const uniqueCategories = ["All"];
  if (movies) {
    movies.forEach((movie) => {
      if (movie.category) {
        // Splits by either commas (,) or forward slashes (/)
        const splitCategories = movie.category.split(/[,/]+/);
        
        splitCategories.forEach((cat) => {
          const trimmedCat = cat.trim();
          // Avoid duplicates and add unique single-word genres to the list
          if (trimmedCat && !uniqueCategories.includes(trimmedCat)) {
            uniqueCategories.push(trimmedCat);
          }
        });
      }
    });
  }

  // 2️⃣ COMPLETE FILTER LOGIC
  const filteredDestinations = movies
    ? movies.filter((movie) => {
        // Search Matching Code Block
        const searchMatch = (movie.name || "")
          .toLowerCase()
          .includes(search.toLowerCase());

        // Category Matching Code Block (Updated to check if partial string includes selection)
        const selectedCategory = category.trim().toLowerCase();
        const movieCategory = (movie.category || "").trim().toLowerCase();

        const categoryMatch =
          selectedCategory === "all" ||
          movieCategory.includes(selectedCategory); // Works even if 'Drama' is inside 'Action, Drama'

        // Budget/Rating Matching Code Block
        let budgetMatch = true;
        const selectedBudget = budget.trim().toLowerCase();
        const movieRating = parseFloat(movie.rating || 0);

        if (selectedBudget !== "all") {
          if (selectedBudget === "high") {
            budgetMatch = movieRating >= 4.5;
          } else if (selectedBudget === "medium") {
            budgetMatch = movieRating >= 3.5 && movieRating < 4.5;
          } else if (selectedBudget === "low") {
            budgetMatch = movieRating < 3.5;
          }
        }

        return searchMatch && categoryMatch && budgetMatch;
      })
    : [];

  // 3️⃣ SORTING LOGIC
  let finalDestinations = [...filteredDestinations];

  if (sort === "high") {
    finalDestinations.sort((a, b) => parseFloat(b.rating || 0) - parseFloat(a.rating || 0));
  }

  if (sort === "low") {
    finalDestinations.sort((a, b) => parseFloat(a.rating || 0) - parseFloat(b.rating || 0));
  }

  return (
    <>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "20px",
        marginTop: "20px"
      }}>
        <h1 style={{ margin: 0 }}>🎬 Popular Movies & Shows</h1>
        
        <Link to="/add-destination" className="explore-btn" style={{ textDecoration: "none" }}>
          + Add to Watchlist
        </Link>
      </div>

      {/* COMPLETE FILTERS SECTION */}
      <div className="filters" style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {/* Search Input Box */}
        <input
          type="text"
          placeholder="Search movie name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Clean, Split Dynamic Category Selector */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {uniqueCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "All" ? "All Categories" : cat}
            </option>
          ))}
        </select>

        {/* Budget/Rating Selector */}
        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option value="All">All Ratings</option>
          <option value="High">High Rating (⭐ 4.5+)</option>
          <option value="Medium">Medium Rating (⭐ 3.5 - 4.4)</option>
          <option value="Low">Low Rating (⭐ Below 3.5)</option>
        </select>

        {/* Sort Selector */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort Rating</option>
          <option value="high">High To Low</option>
          <option value="low">Low To High</option>
        </select>
      </div>

      {/* 4️⃣ RENDER GRID OR CONDITIONAL LOADING ANIMATION */}
      {loading ? (
        <div className="spinner-container">
          <div className="loading-spinner"></div>
          <p style={{ color: '#94a3b8', marginTop: '10px' }}>Loading dashboard grid content...</p>
        </div>
      ) : finalDestinations.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#94a3b8', padding: '40px' }}>No matches found for your filter criteria.</p>
      ) : (
        <div className="destinations">
          {finalDestinations.map((movie) => (
            <MovieCard
              key={movie.id}
              destination={movie}
              onDelete={deleteDestination}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default Watchlist;