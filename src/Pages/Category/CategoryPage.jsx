import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../../Context/CartContext"; // We still need the cart
import "./CategoryPage.css"; // We still need our CSS

function CategoryPage() {
  const { slug } = useParams(); // Get the category name from the URL (e.g., "Fruits")
  const { cart, addToCart, increaseQty, decreaseQty } = useCart();

  // 1. Set up state to hold our products and category info
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Use useEffect to fetch data when the 'slug' (category name) changes
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        // Use the free, built-in browser 'fetch' API
        const response = await fetch(`http://localhost:5000/api/products/category/${slug}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        
        // 3. Save the data from our API into state
        setProducts(data.products); 
        setCategoryName(data.categoryName); // Save the proper category name
      } catch (err) {
        setError(err.message);
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug]); // This effect re-runs every time the URL 'slug' changes

  // 4. Add loading and error messages
  if (loading) {
    return <div className="text-center mt-5"><h2>Loading products...</h2></div>;
  }

  if (error) {
    return <div className="alert alert-danger" role="alert">Failed to load products: {error}</div>;
  }

  // 5. Handle "Category not found" from the API
  if (!categoryName && products.length === 0) {
    return <h2 className="not-found">Category not found</h2>;
  }

  return (
    <div className="category-page">
      <h1 className="category-title">{categoryName}</h1>
      
      {/* We no longer have a category banner image from this API, 
          so we can remove that section. Or, we could add it to the API later! */}
      
      <div className="items-grid">
        {/* 6. Map over the products from our state */}
        {products.map((item) => {
          // This cart logic is still perfect
          const cartItem = cart.find(ci => ci.id === item.id); // Use item.id from database
          const qty = cartItem ? cartItem.qty : 0;
          
          return (
            <div className="item-card" key={item.id}> {/* Use item.id from database */}
              <h2 className="item-name">{item.name}</h2>
              <p className="item-price">₹ {item.price}</p>

              {qty === 0 ? (
                <button
                  className="add-btn"
                  onClick={() => addToCart({ ...item, id: item.id })} // Pass the full item
                >
                  Add
                </button>
              ) : (
                <div className="qty-controls">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <p>{qty}</p>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              )}
              {item.description && (<p className="item-description">{item.description}</p>)}
              {item.details && (<p className="item-details">{item.details}</p>)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default CategoryPage;

