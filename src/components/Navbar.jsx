import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
function Navbar() {
  const favoriteCount = useSelector((state) => state.favorites.length);

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  return (
    <nav>

      <Link to="/">
        Home
      </Link>

      <Link to="/destinations">
        Watchlist
      </Link>

      
      {user && (
        <Link to="/favorites" style={{ marginLeft: "10px" }}>
          ❤️ Favorites ({favoriteCount})
        </Link>
      )}

      {!user && (
        <>
          <Link to="/register">
            Register
          </Link>

          <Link to="/login">
            Login
          </Link>
        </>
      )}

      {user && (
        <Link to="/logout">
          Logout
        </Link>
      )}

    </nav>
  );
}

export default Navbar;