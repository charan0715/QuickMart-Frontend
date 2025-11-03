import "./Login.css";
import React, { useState } from "react"; // We need useContext
import { Link, useNavigate } from "react-router-dom";
import {useAuth} from "../../Context/Auth"; // <-- 1. Import the useAuth "brain"

function Login() {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth(); // <-- 2. Get the login function from the context

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!mobile || !password) {
      setMessage("Please enter both mobile and password.");
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile: mobile,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // --- THIS IS THE KEY UPDATE ---
        // 3. Call the login function to save the token to localStorage
        login(data.token); 
        
        // 4. Show success and redirect
        setMessage("Login successful! Redirecting...");
        setTimeout(() => {
          navigate("/home"); // Redirect to home page
        }, 1500);

      } else {
        setMessage(data.message || "Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error('Login fetch error:', err);
      setMessage("Failed to connect to the server. Please try again later.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Login Page</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-floating mb-3">
            <input
              type="tel"
              inputMode="numeric"
              className="form-control"
              id="floatingInput"
              placeholder="Enter your mobile number"
              pattern="[0-9]{10}"
              maxLength="10"
              onChange={(e) => setMobile(e.target.value)}
              value={mobile}
              required
            />
            <label htmlFor="floatingInput">Mobile number</label>
          </div>

          <div className="form-floating mb-4">
            <input
              type="password"
              className="form-control"
              id="floatingPassword"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
            <label htmlFor="floatingPassword">Password</label>
          </div>

          {/* Message Alert */}
          {message && (
            <div 
              className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-danger'} mb-3`} 
              role="alert"
            >
              {message}
            </div>
          )}

          <button type="submit" className="btn btn-success w-100 login-btn">
            Login
          </button>
        </form>

        <Link to="/register" className="login-link">
          Don't have an account? Register
        </Link>
      </div>
    </div>
  );
}

export default Login;

