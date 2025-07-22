import React from "react";
import "./Signup.css";

const Signup = () => {
  return (
    <div className="signup-container">
      <form className="signup-form">
         <h1>Sign up</h1>
       
<<<<<<< HEAD
         <label htmlFor="text">Name</label>
        <input type="text" placeholder="Enter your name" />
        
        <label htmlFor="email">Email</label>
        <input type="email" placeholder="Enter your email" />
       
        <label htmlFor="password">Password</label>
        <input type="password" placeholder="Enter password" />
       
         <label htmlFor="passwod">Confirm Password</label>
=======
        <input type="text" placeholder="Enter your name" />
        
        <input type="email" placeholder="Enter your email" />
       
        <input type="password" placeholder="Enter password" />
       
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
        <input type="password" placeholder="Confirm password" />
        <button type="submit">Register Now</button>
      </form>
    </div>
  );
};

export default Signup;