import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import "./component.css";
import API from "../../../lib/api";
import API_ENDPOINTS from "../../../lib/lib";

const Signup = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [passwordShown, setPasswordShown] = useState(false);
    const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);
    const [passwordError, setPasswordError] = useState("");
    const [isValid, setIsValid] = useState(false);

    const togglePasswordVisibility = () => {
        setPasswordShown(!passwordShown);
    };

    const toggleConfirmPasswordVisibility = () => {
        setConfirmPasswordShown(!confirmPasswordShown);
    };

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
        checkPasswordMatch(e.target.value, confirmPassword);
    };

    const handleConfirmPasswordChange = (e) => {
        setConfirmPassword(e.target.value);
        checkPasswordMatch(password, e.target.value);
    };

    const checkPasswordMatch = (pwd, confirmPwd) => {
        if (pwd && confirmPwd && pwd !== confirmPwd) {
            setPasswordError("Passwords do not match");
        } else {
            setPasswordError("");
        }
    };

    const handlePhoneChange = (e) => {
        const value = e.target.value;
        const phoneRegex = /^[0-9]{10}$/;
        setPhone(value);
        setIsValid(phoneRegex.test(value));
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        if (!isValid) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const response = await API.post(API_ENDPOINTS.USER.REGISTER, { name, email, phone, password });

            if (response.status === 201) {
                alert("Signup successful! Please log in.");
                navigate("/login");
            }
        } catch (error) {
            console.error("Signup error:", error);
            if (error.response) {
                alert(error.response.data.message || "Signup failed. Try again.");
            } else {
                alert("Something went wrong. Please try again later.");
            }
        }
    };

    return (
        <div id="sign1up">
        <div className="back1" id="features">
            <div className="row">
                <div className="login-form">
                    <div className="col-md-5 col-11 shadow-lg innerform">
                        <p className="log_in-heading">Sign Up</p>
                        <form onSubmit={handleSignup}>
                            <div className="form-group">
                                <label htmlFor="name">Full Name:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="name"
                                    placeholder="Enter your full name"
                                    name="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label htmlFor="email">Email:</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="email"
                                            placeholder="Enter email"
                                            name="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label className="form-label profile-user_label">Phone No.</label>
                                        <div className="profile-inputContainer">
                                            <input
                                                type="text"
                                                value={phone}
                                                onChange={handlePhoneChange}
                                                placeholder="Enter phone number"
                                                maxLength={10}
                                                className="form-control profile-inputField"
                                                required
                                            />
                                            {isValid ? <FaCheckCircle className="profile-icon" color="green" /> : <FaTimesCircle className="profile-icon" color="red" />}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-6">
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
                                                onChange={handlePasswordChange}
                                                required
                                            />
                                            <span onClick={togglePasswordVisibility} className="eye-icon">
                                                <FontAwesomeIcon icon={passwordShown ? faEyeSlash : faEye} />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">

                                    <div className="form-group password-field">
                                        <label htmlFor="confirmPassword">Confirm Password:</label>
                                        <div className="password-wrapper">
                                            <input
                                                type={confirmPasswordShown ? "text" : "password"}
                                                className="form-control"
                                                id="confirmPassword"
                                                placeholder="Enter password again"
                                                name="confirmPassword"
                                                value={confirmPassword}
                                                onChange={handleConfirmPasswordChange}
                                                required
                                            />
                                            <span onClick={toggleConfirmPasswordVisibility} className="eye-icon">
                                                <FontAwesomeIcon icon={confirmPasswordShown ? faEyeSlash : faEye} />
                                            </span>
                                        </div>
                                        {passwordError && <p className="error-message">{passwordError}</p>}
                                    </div>
                                </div>
                            </div>

                            <div className="forgot">
                                <p className="pass_word">
                                    I have an account {" "}
                                    <Link to="/login" className="dop">
                                        <span className="signup">Log In</span>
                                    </Link>
                                </p>
                            </div>
                            <button type="submit" className="go_submit" disabled={passwordError}>Sign Up</button>
                        </form>
                    </div>
                </div>
            </div>
            {/* <div className="foot_rightreserved">
                <p className="foot_desc">@2024 All rights reserved</p>
            </div> */}
        </div>
        </div>
    );
};

export default Signup;
