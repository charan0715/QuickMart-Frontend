import React from 'react';
import '../ACTP/legal.css'; // <-- (Free) This is the new, correct path

// This is a (free) functional component
function Terms() {
  return (
    <div className="legal-page-container">
      <h1>Terms & Conditions</h1>
      <p>Last updated: [Today's Date]</p>
      <p>
        This website ("fquickmart") is a demonstration portfolio project. By using this site, you acknowledge that this is not a real e-commerce store and no real products or services are being sold.
      </p>
      <p>
        All data entered, including user information and orders, is for demonstration purposes only. While (free) payment integration with Razorpay is implemented for demonstration, users are advised not to use real financial information. The developer assumes no liability for any data provided.
      </p>
    </div>
  );
}

export default Terms;

