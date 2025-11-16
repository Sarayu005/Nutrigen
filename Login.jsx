import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./LoginSignup.css";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", formData);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Login successful!");
      navigate("/home");
    } catch (err) {
      if (err.response?.data?.message === "User not found") {
        alert("User not found! Redirecting to Signup...");
        navigate("/signup");
      } else {
        setError(err.response?.data?.message || "Login failed");
      }
    }
  };

  return (
    <div className="split-container">
      {/* Left panel with background image */}
      <div className="info-panel">
        <div className="info-box">
  <h1>NutriGen</h1>
  <p>Your journey to a healthier, happier life starts here.</p>

  <p>We understand how overwhelming it can be to eat right in today’s fast-paced world. NutriGen is here to help you take the guesswork out of nutrition and empower you to make choices that truly nourish your body and mind.</p>

  <p>Imagine a world where every meal you eat is tailored just for you—supporting your goals, respecting your preferences, and making your life simpler. NutriGen brings that vision to life with AI-powered personalized meal plans, smart recipe suggestions, and easy-to-follow grocery lists.</p>

  
  <p>Join the NutriGen community and start making mindful, empowering choices today. Because you deserve to feel good, every single day.</p>
</div>

      </div>

      {/* Right panel with form */}
      <div className="auth-panel">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2 className="auth-title">Welcome Back</h2>

          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          {error && <p className="error-msg">{error}</p>}

          <button type="submit" className="btn-primary">Login</button>

          <p className="auth-footer">
            Don’t have an account?{" "}
            <Link to="/signup" className="auth-link">Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
