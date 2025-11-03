import React, { useState, useEffect } from 'react';
import { useAuth } from '../../Context/Auth'; // (Free) context hook to get token
import './OrderHistory.css'; // (Free) CSS file we'll create next

function OrderHistory() {
  // (Free) built-in React hooks
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token } = useAuth(); // Get the token from our (free) "brain"

  // (Free) built-in React hook
  useEffect(() => {
    const fetchOrderHistory = async () => {
      if (!token) {
        setLoading(false);
        setError("You must be logged in to view order history.");
        return;
      }

      try {
        setLoading(true);
        setError(null);
        
        // (Free) built-in browser API
        const response = await fetch('http://localhost:5000/api/orders/history', {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` // Send the token for auth!
          }
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || 'Failed to fetch order history.');
        }

        const data = await response.json();
        setOrders(data); // Save the (free) orders from the API into state
      } catch (err) {
        setError(err.message);
        console.error("Fetch history error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderHistory();
  }, [token]); // Re-run if the token changes

  // --- (Free) Render Logic ---

  if (loading) {
    return <div className="order-history-page"><h2>Loading your orders...</h2></div>;
  }

  if (error) {
    return <div className="order-history-page"><div className="alert alert-danger">{error}</div></div>;
  }

  return (
    <div className="order-history-page">
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <div className="order-list">
          {/* (Free) JS map function */}
          {orders.map(order => (
            <div className="order-card" key={order.id}>
              <div className="order-card-header">
                <div>
                  <strong>Order ID:</strong> #{order.id}
                </div>
                <div>
                  <strong>Date:</strong> {new Date(order.created_at).toLocaleDateString()}
                </div>
              </div>
              <div className="order-card-body">
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Payment:</strong> {order.payment_method}</p>
                <p><strong>Total:</strong> ₹{parseFloat(order.total_price).toFixed(2)}</p>
                
                <strong>Items:</strong>
                <ul className="order-items-list">
                  {/* (Free) JS map function */}
                  {order.items.map(item => (
                    <li key={item.id}>
                      {item.quantity} x {item.product_name} (at ₹{parseFloat(item.price).toFixed(2)})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderHistory;
