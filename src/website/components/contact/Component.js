// import { Link } from "react-router-dom";
import React, { useState } from 'react';
import Productpage from "../productpage/Component.js";
import API from "../../../lib/api.js";  // Ensure API is correctly defined
import API_ENDPOINTS from "../../../lib/lib.js"; // Ensure API endpoint is correct

import Footer from "../footer/Component.js";
import "./component.css";

const Component = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
  });

  const [error, setError] = useState('');

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Phone number validation (allow only numbers and limit to 10 digits)
    if (name === 'phone' && !/^\d{0,10}$/.test(value)) {
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone } = formData;

    // Validate required fields
    if (!name || !email || !phone) {
      setError("All fields except 'description' are required.");
      return;
    }

    // Validate phone number length
    if (phone.length !== 10) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    setError(""); // Clear error if validation passes

    try {
      const response = await API.post(API_ENDPOINTS.WEBSITE.CONTACTUS, formData);

      if (response.status === 201) {
        alert("Form submitted successfully!");
        setFormData({ name: "", email: "", phone: "", description: "" });
      } else {
        alert("Error submitting form. Please try again.");
      }
    } catch (error) {
      console.error("API Error:", error);
      alert("An error occurred while submitting the form.");
    }
  };

  return (
    <>
      <Productpage mainhead="Contact us" />
      <div className="container">
        <div className="row contact-top">
          <div className="col-md-5">
            <h3 className="message-head">Leave us a message</h3>
            <p className="message-txt">
              Have questions about our gift cards? Whether you need help choosing the right one, checking your balance, redeeming a card, or facing any issues—we’re just a message away!
            </p>
            <div className="social">
              <div className="social-icon"><i className="ri-whatsapp-line"></i></div>
              <div className="social-icon"><i className="ri-instagram-line"></i></div>
              <div className="social-icon"><i className="ri-mail-open-line"></i></div>
              <div className="social-icon"><i className="ri-linkedin-line"></i></div>
              <div className="social-icon"><i className="ri-youtube-line"></i></div>
            </div>
          </div>
          <div className="col-md-7">
            <form onSubmit={handleSubmit} className="form-top">
              {error && <p style={{ color: "red" }}>{error}</p>}
              <div className="row">
                <div className="col-lg-12">
                  <div className="form-group">
                    <input 
                      type="text" 
                      className="form-control mrinpp" 
                      placeholder="Enter Name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="form-group">
                    <input 
                      type="email" 
                      className="form-control mrinpp" 
                      placeholder="Enter Email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="form-group">
                    <input 
                      type="text" 
                      className="form-control mrinpp" 
                      placeholder="Enter Phone (10 digits)" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange} 
                    />
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="form-group">
                    <textarea 
                      className="form-control" 
                      rows="5" 
                      placeholder="Enter Message (optional)" 
                      name="description" 
                      value={formData.description} 
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
              </div>
              <button type="submit" className="srarch_bot">Submit</button>
            </form>
          </div>
        </div>
      </div>
      <div className="add-top">
      <div className="container ">
        <div className="row ">
          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="add-address">
            <i class="ri-map-pin-line location-map"></i>
            <p className="add-txt">Service Area</p>
            <p className="add-txt1">Whole of Greater Toronto Area</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="add-address">
            {/* <i class="ri-map-pin-line "></i> */}
            <i class="ri-phone-line location-map"></i>
            <p className="add-txt">Service Area</p>
            <p className="add-txt1">Whole of Greater Toronto Area</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="add-address">
            <i class="ri-mail-send-line location-map"></i>
            {/* <i class="ri-map-pin-line "></i> */}
            <p className="add-txt">Service Area</p>
            <p className="add-txt1">Whole of Greater Toronto Area</p>
            </div>
          </div>
        </div>
        </div>
      </div>
      <div>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3569.140218697207!2d77.31053741100317!3d28.39720029462764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdd2e7679ce6b%3A0x36927f402b606532!2s%26work%20Co-working!5e1!3m2!1sen!2sin!4v1726049314371!5m2!1sen!2sin" width="100%" height="450" ></iframe>
          </div>
      <Footer />
    </>
  );
};

export default Component;
