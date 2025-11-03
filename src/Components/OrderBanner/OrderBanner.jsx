import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // (Free) component from react-router
import './OrderBanner.css'; // (Free) CSS file we'll create next

// This is a (free) custom component
function OrderBanner() {
  // (Free, built-in) React hook
  const [orderId, setOrderId] = useState(null);

  // (Free, built-in) React hook
  useEffect(() => {
    // (Free, built-in) browser API
    const storedOrderId = localStorage.getItem('latestOrderId');
    if (storedOrderId) {
      setOrderId(storedOrderId);
    }
  }, []); // Empty array means this runs once when the component loads

  // (Free) JS function
  const handleCloseBanner = () => {
    // (Free, built-in) browser API
    localStorage.removeItem('latestOrderId'); // Clear the ID from storage
    setOrderId(null); // Hide the banner
  };

  // If there is no orderId, render nothing (null is free!)
  if (!orderId) {
    return null;
  }

  // If there IS an orderId, render the (free) banner
  return (
    <div className="order-banner-container">
      <div className="order-banner-content">
        <p>
          <strong>Your order (ID: #{orderId}) has been placed successfully!</strong>
        </p>
        <Link to="/orders" className="view-orders-btn">
          View My Orders
        </Link>
      </div>
      <button onClick={handleCloseBanner} className="close-banner-btn">
        &times; 
      </button>
    </div>
  );
}

export default OrderBanner;
