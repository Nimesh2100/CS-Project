// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import back1 from "../assets/back.jpg";
import back2 from "../assets/back2.jpg";
import back3 from "../assets/back3.jpg";
import "./Home.css"; // Create this file if not already

const Home = () => {
  const backgrounds = [back1, back2, back3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % backgrounds.length);
    }, 4000); // change every 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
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
  );
};

export default Home;
