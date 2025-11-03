import React from 'react';
import { useAuth } from '../../Context/Auth';  // This path assumes this file is in 'src/Components' and AuthContext is in 'src/Context'
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // 1. Get the authentication state and loading state from our "brain"
  //    All these resources (useAuth, Navigate, Outlet) are free, built-in parts of React and React Router
  const { isAuthenticated, loading } = useAuth(); 

  // 2. Wait for the AuthContext to finish loading the token from localStorage
  if (loading) {
    // You can show a loading spinner here if you want
    return <div>Loading...</div>;
  }

  // 3. Check if the user is authenticated
  if (!isAuthenticated) {
    // 4. If NOT authenticated, redirect them to the login page
    return <Navigate to="/login" replace />;
  }

  // 5. If they ARE authenticated, show the page they originally asked for.
  // <Outlet /> is a free component from react-router-dom that renders
  // the child route (e.g., <Home /> or <CartPage />)
  return <Outlet />;
};

export default ProtectedRoute;

