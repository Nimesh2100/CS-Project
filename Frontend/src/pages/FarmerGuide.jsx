import React from "react";
import { Link } from "react-router-dom";
import "./FarmerGuide.css";
import bgImage from "../assets/farmer-guide/farmer-guideline.jpg"; // ✅ Use the uploaded background image

export default function FarmerGuide() {
  return (
    <div
      className="farmer-guide-container"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div className="farmer-guide-overlay">
        <h1 className="fg-title">Farmer Guideline</h1>

        <div className="farmer-guide-bars">
          <Link to="/land-preparation" className="fg-bar">
            Land Preparation
          </Link>
          <Link to="/tea-nursery" className="fg-bar">
            Tea Nursery
          </Link>
          <Link to="/tea-pruning" className="fg-bar">
            Tea Pruning
          </Link>
          <Link to="/tea-plucking" className="fg-bar">
            Tea Plucking
          </Link>
        </div>
      </div>
    </div>
  );
}
