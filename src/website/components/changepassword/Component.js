import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import "./component.css";
import API from "../../../lib/api";
import API_ENDPOINTS from "../../../lib/lib";

const Component = () => {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newPasswordShown, setNewPasswordShown] = useState(false);
  const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);

  // Toggle Password Visibility
  const toggleNewPasswordVisibility = () => {
    setNewPasswordShown(!newPasswordShown);
  };

  const toggleConfirmPasswordVisibility = () => {
    setConfirmPasswordShown(!confirmPasswordShown);
  };

  // Handle Change Password API Call
  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    const updatedOtpToken = localStorage.getItem("updatedOtpToken");

    if (!updatedOtpToken) {
      alert("Token not found. Please resend OTP.");
      return;
    }

    const headers = {
      "Authorization": `Bearer ${updatedOtpToken}`,  // Attach token in the Authorization header
      "Content-Type": "application/json",
    };
    try {
      const response = await API.post(API_ENDPOINTS.USER.CHANGE_PASSWORD, {
        password:newPassword,
      },{headers});

      if (response.status === 200) {
        alert("Password changed successfully");
        navigate("/login"); // Redirect on success
        localStorage.removeItem("updatedOtpToken");
      }
    } catch (error) {
      console.error("Error changing password:", error);
      alert(error.response?.data?.message || "Failed to change password");
    }
  };

  return (
    <div className="back1" id="features">
      <div className="row">
        <div className="login-form">
          <div className="col-md-5 col-11 shadow-lg innerform">
            <p className="log_in-heading">Change Password</p>
            <form onSubmit={handleChangePassword}>
              {/* New Password Input */}
              <div className="form-group password-field">
                <label htmlFor="new-password">New Password:</label>
                <div className="password-wrapper">
                  <input
                    type={newPasswordShown ? "text" : "password"}
                    className="form-control"
                    id="new-password"
                    placeholder="Enter new password"
                    name="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                  <span onClick={toggleNewPasswordVisibility} className="eye-icon">
                    <FontAwesomeIcon icon={newPasswordShown ? faEyeSlash : faEye} />
                  </span>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="form-group password-field">
                <label htmlFor="confirm-password">Confirm Password:</label>
                <div className="password-wrapper">
                  <input
                    type={confirmPasswordShown ? "text" : "password"}
                    className="form-control"
                    id="confirm-password"
                    placeholder="Confirm new password"
                    name="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <span onClick={toggleConfirmPasswordVisibility} className="eye-icon">
                    <FontAwesomeIcon icon={confirmPasswordShown ? faEyeSlash : faEye} />
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="go_submit">Change Password</button>
            </form>
          </div>
        </div>
      </div>

      <div className="foot_rightreserved">
        <p className="foot_desc">@2024 All rights reserved </p>
      </div>
    </div>
  );
};

export default Component;
