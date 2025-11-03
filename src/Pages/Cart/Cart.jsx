import React, { useState } from "react"; 
import { useCart } from "../../Context/CartContext";
import { useAuth } from "../../Context/Auth"; // (Free) context hook
import "./Cart.css";

function CartPage() {
  const { cart, increaseQty, decreaseQty, removeFromCart, totalPrice, clearCart } = useCart();
  const { token } = useAuth(); // Get (free) token from our "brain"
  const [message, setMessage] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false); // (Free) state to prevent double-clicks

  const computedTotal = totalPrice; 

  const handlePlaceOrder = async (paymentMethod) => {
    setMessage("");
    setIsPlacingOrder(true); 

    if (!token) {
      setMessage("You must be logged in to place an order.");
      setIsPlacingOrder(false);
      return;
    }
    
    try {
      // (Free) built-in browser API
      const response = await fetch('http://localhost:5000/api/orders/place', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({
          cart: cart,
          totalPrice: computedTotal,
          paymentMethod: paymentMethod // <-- Send the (free) payment choice
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`Order placed successfully with ${paymentMethod}!`);
        clearCart(); // (Free) function from context

        // --- THIS IS THE NEW (FREE) LINE ---
        // (Free, built-in) browser API to save the ID for our banner
        localStorage.setItem('latestOrderId', data.orderId); 
        // ---------------------------------

      } else {
        setMessage(data.message || "Failed to place order.");
      }
    } catch (err) {
      console.error("Order error:", err);
      setMessage("An error occurred. Please try again.");
    } finally {
      setIsPlacingOrder(false); // Re-enable buttons
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2 className="empty-cart">Your cart is empty</h2>
        {message && <div className="alert alert-success mt-3">{message}</div>}
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      {message && (
        <div 
          className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} mb-3`} 
          role="alert"
        >
          {message}
        </div>
      )}
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <div className="cart-controls">
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h2>Total: ₹{computedTotal.toFixed(2)}</h2>
        
        <div className="payment-options">
          <p>Choose your payment method:</p>
          <button 
            className="place-order-btn cod-btn" 
            onClick={() => handlePlaceOrder("COD")}
            disabled={isPlacingOrder}
          >
            {isPlacingOrder ? "Placing..." : "Cash on Delivery (COD)"}
          </button>
          <button 
            className="place-order-btn online-btn" 
            onClick={() => handlePlaceOrder("Online")}
            disabled={isPlacingOrder}
          >
            {isPlacingOrder ? "Placing..." : "Pay Online"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default CartPage;

