// src/pages/Dashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div style={{ padding: "40px", textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#6c63ff" }}>Welcome to NutriGen Dashboard!</h1>
      <p style={{ fontSize: "1.1rem", marginTop: "20px" }}>
        Here you can explore all your meal plans, recipes, and nutrition insights.
      </p>

      <div style={{ marginTop: "30px" }}>
        <Link 
          to="/recipe-gen" 
          style={{
            padding: "12px 25px",
            backgroundColor: "#6c63ff",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          Generate Recipe from Image
        </Link>
      </div>
    </div>
  );
}
