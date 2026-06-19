import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Watchlist from "../pages/Watchlist";
import MovieDetails from "../pages/MovieDetails";
import AddDestination from "../pages/AddMovie"; 
import EditDestination from "../pages/EditMovie"; 
import Register from "../pages/Register";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import ProtectedRoute from "./ProtectedRoute"; 
import Favorites from "../pages/Favorites"; 

function AppRoutes() {
  return (
    <Routes>
      
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />

      <Route 
        path="/destinations" 
        element={
          <ProtectedRoute>
            <Watchlist />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/movies/:id" 
        element={
          <ProtectedRoute>
            <MovieDetails />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/add-destination" 
        element={
          <ProtectedRoute>
            <AddDestination />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/edit-destination/:id" 
        element={
          <ProtectedRoute>
            <EditDestination />
          </ProtectedRoute>
        } 
      />
      
      {/* 2. Add the favorites route path here */}
      <Route path="/favorites" element={<Favorites />} />

      {/* Your other existing routes (like /destinations, etc.) remain here */}
    </Routes>
  );
}

export default AppRoutes;