import React, { useState, useEffect } from "react"; // 1. Import hooks
import { useNavigate } from "react-router-dom";
import "./Home.css"; // We still need our CSS

function Home() {
  // 2. Set up state to hold our categories
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // 3. Use useEffect to fetch data when the component loads
  // This is a free, built-in React hook for handling "side effects" like API calls
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // Use the free, built-in browser 'fetch' API
        const response = await fetch('http://localhost:5000/api/categories');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setCategories(data); // 4. Save the data from our API into state
      } catch (err) {
        setError(err.message);
        console.error("Failed to fetch categories:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []); // The empty array [] means this effect runs only ONCE when the page loads

  // 5. Add loading and error messages for a better user experience
  if (loading) {
    return <div className="text-center mt-5"><h2>Loading categories...</h2></div>;
  }

  if (error) {
    return <div className="alert alert-danger" role="alert">Failed to load categories: {error}</div>;
  }

  return (
    <>
      <div>
        <img
          src="images/QuickMartBanner.jpeg" // You'll need to make sure this image is in your /public/images folder
          alt="QuickMart Banner"
          className="banner"
          onError={(e) => { e.target.src = 'https://placehold.co/1200x400/3498db/ffffff?text=QuickMart'; }} // A free placeholder image
        />
      </div>
      <div className=" text-center mt-4">
        <h1>Shop By Categories</h1>
      </div>
      <div className="categories-layout">
        {/* 6. Map over the categories from our state */ }
        {categories.map((category) => (
          <div
            className="each-layout"
            key={category.id}
            // We now use category.name directly from the database
            onClick={() => navigate(`/category/${encodeURIComponent(category.name)}`)}
          >
            <img
              src={category.image_url} // Use the image_url from the database
              alt={category.name}
              // Add a free placeholder in case the image link is broken
              onError={(e) => { e.target.src = 'https://placehold.co/160x160/eeeeee/333333?text=No+Image'; }}
            />
            <h1 className="text-center">{category.name}</h1>
          </div>
        ))}
      </div>
    </>
  );
}
export default Home;

