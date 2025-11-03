import React, { useEffect, createContext, useReducer, useCallback, useContext, useMemo } from "react";

// (Free) Built-in React feature
export const CartContext = createContext();

const initialState = {
  // (Free) Built-in browser feature
  cart: JSON.parse(localStorage.getItem("cart")) || [],
};

// (Free) Built-in React hook
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, qty: item.qty + 1 }
              : item
          ),
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, qty: 1 }],
        };
      }
    }
    case "REMOVE":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    case "INCREASE":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload ? { ...item, qty: item.qty + 1 } : item
        ),
      };
    case "DECREASE":
      const updatedCart = state.cart.map((item) =>
        item.id === action.payload
          ? { ...item, qty: item.qty - 1 }
          : item
      );
      return {
        ...state,
        cart: updatedCart.filter(item => item.qty > 0),
      };
    case "CLEAR":
      return { ...state, cart: [] };
    default:
      return state;
  }
}

export const CartProvider = ({ children }) => {
  // (Free) Built-in React hooks
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  }, [state.cart]);

  // (Free) Built-in React hooks
  const addToCart = useCallback((item) => {
    dispatch({ type: "ADD", payload: item });
  }, []);

  const removeFromCart = useCallback((id) => {
    dispatch({ type: "REMOVE", payload: id });
  }, []);

  const increaseQty = useCallback((id) => {
    dispatch({ type: "INCREASE", payload: id });
  }, []);

  const decreaseQty = useCallback((id) => {
    dispatch({ type: "DECREASE", payload: id });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR" });
  }, []);

  // This is the TOTAL QUANTITY (e.g., 5)
  const totalItems = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.qty, 0),
    [state.cart]
  );

  // This is the TOTAL PRICE
  const totalPrice = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.qty * item.price, 0),
    [state.cart]
  );
  
  // --- 1. THIS IS THE NEW (FREE) VALUE ---
  // This just counts the number of items in the cart array (e.g., 2)
  const uniqueItemCount = useMemo(
    () => state.cart.length,
    [state.cart]
  );
  // ---

  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        totalItems, // We still pass this for the Cart page
        totalPrice,
        uniqueItemCount, // <-- 2. Pass the new (free) value
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// (Free) Custom hook (a "shortcut")
export const useCart = () => useContext(CartContext);

