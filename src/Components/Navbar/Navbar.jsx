import React from "react";
import { Link, useNavigate } from "react-router-dom"; // (Free) built-in router hook
import { useAuth } from '../../Context/Auth'; // (Free) context hook - PATH FIXED
import { useCart } from '../../Context/CartContext'; // (Free) context hook - PATH FIXED

function Navbar() {
  // Get (free) values from our "brains"
  const { isAuthenticated, logout } = useAuth();
  // Get the (free) unique item count we created
  const { uniqueItemCount } = useCart(); 
  const navigate = useNavigate(); // (Free) hook for navigation

  // (Free) Logout handler
  const handleLogout = () => {
    logout(); // Clear the (free) token from our "brain"
    navigate('/login'); // Redirect to login
  };

  return (
    // (Free) Bootstrap navbar classes
    <nav className="navbar navbar-expand-lg bg-light shadow-sm py-3">
      <div className="container-fluid">
        {/* (Free) Link to home if logged in, or to login page if not */}
        <Link 
          className="navbar-brand fw-bold" 
          to={isAuthenticated ? "/home" : "/"}
        >
          QuickMart
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {/* (Free) Conditional rendering: Only show these links if logged in */}
            {isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/home">Home</Link>
                </li>
                {/* --- THIS IS THE NEW (FREE) LINK --- */}
                <li className="nav-item">
                  <Link className="nav-link" to="/orders">My Orders</Link>
                </li>
                {/* --------------------------------- */}
                <li className="nav-item">
                  <Link className="nav-link" to="/cart">
                    Cart ({uniqueItemCount})
                  </Link>
                </li>
                <li className="nav-item ms-lg-2">
                  <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              // (Free) Show these links if NOT logged in
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

