import React, { useState } from "react";
import teapicking from '../assets/TeaPicking.jpg';
import forgetpasswordicon from '../assets/ForgetPasswordIcon.jpg';
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleContinue = () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
    } else {
      alert("Password reset successful.");
    }
  };

  const handleCancel = () => {
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div
      className="forgot-password-page"
      style={{
        backgroundImage: `url(${teapicking})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="overlay-box">
        <div className="icon-container">
          <img src={forgetpasswordicon} alt="Forget Password" />
          <p>FORGOT PASSWORD</p>
        </div>
        <form>
          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
          />

          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
          />

          <div className="button-group">
            <button type="button" className="btn-continue" onClick={handleContinue}>
              Continue
            </button>
            <span className="divider">|</span>
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
