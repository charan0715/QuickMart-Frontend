import React from 'react';
import { Link } from 'react-router-dom'; // (Free) router component
import './Footer.css'; // (Free) CSS file

// (Free) React component
function Footer() {
  // (Free) JS Date object for dynamic year
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-content">
        
        {/* Section 1: About */}
        <div className="footer-section about">
          <h2 className="footer-logo">QuickMart</h2>
          <p>
            A (free) full-stack e-commerce project built by a recent graduate
            using (free, built-in) React, (free, open-source) Node.js, and (free) MySQL.
          </p>
        </div>

        {/* Section 2: (Free) Legal Links (Required for KYC) */}
        <div className="footer-section links">
          <h3>Information</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Section 3: Contact */}
        <div className="footer-section contact">
          <h3>Contact</h3>
          {/* TODO: Add your (free) email */}
          <p>📧 charanyadav0715@gmail.com</p>
          <p>📍 Hyderabad, India</p>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        &copy; {currentYear} QuickMart | Portfolio Project
      </div>
    </footer>
  );
}

export default Footer;

