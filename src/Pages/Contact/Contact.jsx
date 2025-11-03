import React from 'react';
import '../ACTP/legal.css'; // <-- (Free) This is the new, correct path

// This is a (free) functional component
function Contact() {
  return (
    <div className="legal-page-container">
      <h1>Contact Us</h1>
      <p>This is a personal portfolio project. For any inquiries, please contact the developer at:</p>
      <p>
        <strong>Email:</strong> [Your Email Address]
      </p>
      <p>
        <strong>LinkedIn:</strong> [Your LinkedIn Profile URL (optional, but professional)]
      </p>
    </div>
  );
}

export default Contact;

