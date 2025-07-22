
// src/pages/Login.jsx
import React, { useState } from "react";
<<<<<<< HEAD
import { useNavigate,Link } from "react-router-dom";
=======
import { useNavigate } from "react-router-dom";
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
import "./Login.css"; // if needed

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Simple mock validation
    if (email=="g@gmail.com" && password=="admin") {
      // ✅ Redirect to dashboard
      navigate("/dashboard");
    } else {
      alert("Please enter both email and password.");
    }
    if (email === "admin@admin.com" && password === "admin123") {
    navigate("/admin"); // Redirect to Admin Dashboard
  } else {
    navigate("/dashboard"); // Redirect to User Dashboard
  }
  };
  

  return (
    <>

    <div className="login-container">

    <div className="login-form">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
<<<<<<< HEAD
        <label htmlFor="email">Email</label>
=======
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
<<<<<<< HEAD
        <label htmlFor="password">Password</label>
=======
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
<<<<<<< HEAD

        <div className="forgot-password">
           <center><Link to="/forgotpassword">Forgot password?</Link></center>
          </div>
=======
>>>>>>> 9225a5120e19b9aea7a75fa573e84e1a89478fc6
      </form>
    </div>
        </div>

    </>
    
  );
};

export default Login;
