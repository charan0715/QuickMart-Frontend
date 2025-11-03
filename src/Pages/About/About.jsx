import React from 'react';
import '../ACTP/legal.css'; // <-- (Free) This is the new, correct path

// This is a (free) functional component
function About() {
  return (
    <div className="legal-page-container">
      <h1>About Us</h1>
      <p>Welcome to fquickmart! This website is a full-stack e-commerce portfolio project.</p>
      <p>
        As a recent graduate, I built this application from scratch to demonstrate my skills in frontend development with React (using free, built-in hooks and context) and backend development with Node.js, Express, and MySQL (all free, open-source resources).
      </p>
      <p>
        This is a demo project and not a real store, but it showcases real-world features like (free) user authentication, (free) cart management, (free, self-hosted) a full data-driven catalog, and (free) live payment integration with Razorpay.
      </p>
    </div>
  );
}

export default About;
