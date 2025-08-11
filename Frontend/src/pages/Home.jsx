import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import back1 from "../assets/back.jpg";
import back2 from "../assets/back2.jpg";
import back3 from "../assets/back3.jpg";
import "./Home.css";

const Home = () => {
  const backgrounds = [back1, back2, back3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % backgrounds.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div
        className="home"
        style={{
          backgroundImage: `url(${backgrounds[current]})`,
        }}
      >
        <div className="overlay">
          <h1>Welcome to the Tea World</h1>
        </div>
      </div>

      {/* Quick Access Tiles */}
      <div className="quick-access">
        <Link
          to="/tea-varieties"
          className="tile"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <h3>Tea Varieties</h3>
          <p>Explore the diverse range of Ceylon teas.</p>
        </Link>

        {/* ✅ Farmer Guide Tile as a Link */}
        <Link to="/farmer-guide" className="tile-link">
          <div className="tile">
            <h3>Farmer Guide</h3>
            <p>Step-by-step guide to improve your plantation.</p>
          </div>
        </Link>
        <Link
                  to="/live-chat"
                  className="tile"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <h3>Live Chat</h3>
                  <p>Chat live with our tea experts for instant support.</p>
                </Link>

        
      </div>
    </>
  );
};

export default Home;
