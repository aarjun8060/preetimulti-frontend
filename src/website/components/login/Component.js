import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import "./component.css";
import API from "../../../lib/api";
import API_ENDPOINTS from "../../../lib/lib";

const Component = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordShown, setPasswordShown] = useState(false);

  // Toggle Password Visibility
  const togglePasswordVisibility = () => {
    setPasswordShown(!passwordShown);
  };

  // Handle Login API Call
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post(API_ENDPOINTS.USER.LOGIN, { email, password });

      if (response.status === 200) {
        const token = response.data.token;
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("userToken", token);
        setIsAuthenticated(true);
        navigate("/"); // Redirect on successful login
      }
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <>
      <div className="back1" id="features">
        <div className="row">
          <div className="login-form">
            <div className="col-md-5 col-11 shadow-lg innerform">
              <p className="log_in-heading">Log In</p>
              <form onSubmit={handleLogin}>
                {/* Email Input */}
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
                    required
                  />
                </div>

                {/* Password Input with Eye Icon */}
                <div className="form-group password-field">
                  <label htmlFor="pwd">Password:</label>
                  <div className="password-wrapper">
                    <input
                      type={passwordShown ? "text" : "password"}
                      className="form-control"
                      id="pwd"
                      placeholder="Enter password"
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <span onClick={togglePasswordVisibility} className="eye-icon">
                      <FontAwesomeIcon icon={passwordShown ? faEyeSlash : faEye} />
                    </span>
                  </div>
                </div>

                {/* Forgot Password & SignUp Link */}
                <div className="forgot">
                  <p className="pass_word">
                    Don't have an account?
                    <Link to="/signup" className="dop">
                      <span className="signup"> Sign Up</span>
                    </Link>
                  </p>
                    <Link to="/forgot" className="dop">
                  <p className="pass_word">Forgot Password?</p>
                    </Link>
                </div>

                {/* Submit Button */}
                <button type="submit" className="go_submit">Log in</button>
              </form>
            </div>
          </div>
        </div>

        {/* <div className="foot_rightreserved">
          <p className="foot_desc">@2024 All rights reserved </p>
        </div> */}
      </div>
    </>
  );
};

export default Component;
