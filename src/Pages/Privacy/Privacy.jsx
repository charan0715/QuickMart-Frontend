import React from 'react';
import '../ACTP/legal.css'; // <-- (Free) This is the new, correct path

// This is a (free) functional component
function Privacy() {
  return (
    <div className="legal-page-container">
      <h1>Privacy Policy</h1>
      <p>Last updated: [Today's Date]</p>
      <p>
        This website is a personal portfolio project and does not collect or store any personal information for commercial purposes.
      </p>
      <p>
        Any user data collected (such as name, email, and mobile number during registration) is in a (free, self-hosted) private database (MySQL) solely for the purpose of demonstrating the application's functionality (e.g., login, order history). This data will not be sold or shared with any third parties.
      </p>
    </div>
  );
}

export default Privacy;

