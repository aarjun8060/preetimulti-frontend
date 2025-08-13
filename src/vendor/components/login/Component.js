import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import "./component.css";
import API_ENDPOINTS from "../../../lib/lib";
import API from "../../../lib/api";

const Component = ({ setIsAuthenticated }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState(""); 
    const [password, setPassword] = useState("");
    const [passwordShown, setPasswordShown] = useState(false);

    const togglePasswordVisibility = () => {
        setPasswordShown(!passwordShown);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
    
        try {
            const response = await API.post(API_ENDPOINTS.VENDOR.LOGIN, { email, password });
    
            if (response.status === 200) {
                const token = response.data.token; // Extract token from response
                localStorage.setItem("isAuthenticated", "true"); // Store authentication status
                localStorage.setItem("vendorToken", token); // Store token
                setIsAuthenticated(true);
                navigate("/vendor/dashboard"); // Redirect on successful login
            }
        } catch (error) {
            console.error("Login error:", error);
            if (error.response) {
                alert(error.response.data.message || "Invalid email or password");
            } else {
                alert("Something went wrong. Please try again later.");
            }
        }
    };

    return (
        <div className="login-frm" style={{ backgroundImage: "url('/img/c1back3.jpg')" }}>
            <div className="wrapper">
                <div className="title-text">
                    <div className="title login">Login Form</div>
                </div>
                <div className="form-container">
                    <div className="form-inner">
                        <form className="login" onSubmit={handleLogin}>
                            <div className="field">
                                <input
                                    type="text"
                                    placeholder="Email Address"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="field password-field">
                                <input
                                    type={passwordShown ? "text" : "password"}
                                    placeholder="Password"
                                    name="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <span onClick={togglePasswordVisibility} className="eye-icon">
                                    <FontAwesomeIcon icon={passwordShown ? faEyeSlash : faEye} />
                                </span>
                            </div>
                            <div className="field">
                                <input type="submit" value="Login" />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Component;
