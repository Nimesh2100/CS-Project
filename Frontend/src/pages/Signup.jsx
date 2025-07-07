import React from "react";
import "./Signup.css";

const Signup = () => {
  return (
    <div className="signup-container">
      <h2>Sign up</h2>
      <form className="signup-form">
        <label>Your name</label>
        <input type="text" placeholder="Enter your name" />
        <label>Your email</label>
        <input type="email" placeholder="Enter your email" />
        <label>Create Password</label>
        <input type="password" placeholder="Enter password" />
        <label>Confirm Password</label>
        <input type="password" placeholder="Confirm password" />
        <button type="submit">Register Now</button>
      </form>
    </div>
  );
};

export default Signup;
