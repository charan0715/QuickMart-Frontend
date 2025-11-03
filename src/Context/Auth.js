import React, { createContext, useState, useContext, useEffect } from 'react';

// 1. Create the context
const AuthContext = createContext();

// 2. Create the provider component
export const AuthProvider = ({ children }) => {
  // Initialize state from localStorage (a free, built-in browser feature)
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // Add loading state

  // Check for token in localStorage on initial app load
  useEffect(() => {
    const storedToken = localStorage.getItem('fquickmart_token');
    if (storedToken) {
      setToken(storedToken);
    }
    setLoading(false); // Finished loading
  }, []);

  // Function to set token in state and localStorage
  const login = (newToken) => {
    localStorage.setItem('fquickmart_token', newToken);
    setToken(newToken);
  };

  // Function to clear token
  const logout = () => {
    localStorage.removeItem('fquickmart_token');
    setToken(null);
  };

  // A boolean to check if the user is authenticated
  // This is a free JS trick: !! turns a value (like a token string or null) into a true/false boolean
  const isAuthenticated = !!token;

  // Provide these values to all children components
  // We also provide 'loading' so ProtectedRoute can wait before deciding
  return (
    <AuthContext.Provider value={{ isAuthenticated, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Create a custom hook to easily use the context in other components
export const useAuth = () => {
  return useContext(AuthContext);
};

