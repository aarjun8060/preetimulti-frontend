import { Link,useNavigate } from "react-router-dom";
import React, { useState, useRef } from 'react';
import "./component.css";
import API from "../../../lib/api";
import API_ENDPOINTS from "../../../lib/lib";

const Component = () => {
  const navigate=useNavigate();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [email, setEmail] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRefs = [useRef(), useRef(), useRef(), useRef()];

  // Handle OTP input field change
  const handleChange = (index, e) => {
    let value = e.target.value;
    if (isNaN(value)) return; // Allow only numeric input

    let newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move focus to the next input if current is filled
    if (value && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  // Handle backspace key navigation
  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  // Send OTP to user email
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      alert("Please enter an email");
      return;
    }
  
    setLoading(true);
    try {
      const response = await API.post(API_ENDPOINTS.USER.OTPSEND, { email });
  
      if (response.status === 200) {
        const token = response.data?.token; // Extract token from response
        if (token) {
          localStorage.setItem("forgotToken", token); // Store token in localStorage
        }
  
        alert("OTP sent successfully! Please check your email.");
        setShowOtp(true);
      } else {
        alert("Error sending OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      alert("Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };


  // Verify OTP function
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (otp.some((digit) => digit === "")) {
      alert("Please enter the complete OTP");
      return;
    }

    setLoading(true);
    try {
      const response = await API.post(API_ENDPOINTS.USER.OTPVERIFY, {
        otp: otp.join(""),
      });

      if (response.status === 200) {
        alert("OTP verified successfully!");
        const token = response.data?.update_token; // Extract token from response
        if (token) {
          localStorage.setItem("updatedOtpToken", token); // Store token in localStorage

        }
        navigate("/changepassword");
        // Redirect or allow further actions after OTP verification
      } else {
        alert("Invalid OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      alert("Failed to verify OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div id="forgot">
        <div className="back1" id="features">
          <div className="row">
            <div className="login-form">
              <div className="col-lg-3 col-md-5 col-sm-5 col-11 shadow-lg innerform">
                <p className="log_in-heading">Forgot Password</p>
                <form onSubmit={showOtp ? handleVerifyOtp : handleSendOtp}>
                  <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="email" 
                      placeholder="Enter email" 
                      name="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={showOtp} // Disable email input when OTP is shown
                    />
                  </div>
                  
                  {showOtp && (
                    <div className="form-group otp-group">
                      <label>Enter OTP:</label>
                      <div className="otp-inputs">
                        {otp.map((digit, index) => (
                          <input
                            key={index}
                            type="text"
                            maxLength="1"
                            className="otp-field"
                            value={digit}
                            onChange={(e) => handleChange(index, e)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            ref={inputRefs[index]}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <button type="submit" className="go_submit" disabled={loading}>
                    {loading ? "Processing..." : showOtp ? "Verify OTP" : "Send OTP"}
                  </button>
                </form>
              </div>
            </div>
          </div>
          {/* <div className="foot_rightreserved">
            <p className="foot_desc">@2024 All rights reserved </p>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default Component;
