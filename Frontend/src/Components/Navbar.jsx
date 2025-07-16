import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">🍃 tea</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><a href="#">Our Journey</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
      <div className="auth-buttons">
        <Link to="/signup"><button className="signup">Sign up</button></Link>
        <Link to="/login"><button className="login">Login</button></Link>
        

      </div>
    </nav>
  );
};

export default Navbar;
