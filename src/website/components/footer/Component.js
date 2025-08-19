import { Link } from "react-router-dom";
import React, { useState } from "react";
import "./component.css";
import API from "../../../lib/api";
import API_ENDPOINTS from "../../../lib/lib";
import newsletter from "../../../asset/img/newsletter.png";

const Component = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();

    // Validate email input
    if (!email) {
      setError("Email is required.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError(""); // Clear any previous errors

    try {
      const response = await API.post(API_ENDPOINTS.WEBSITE.SUBSCRIBE, {
        email,
      });

      if (response.status === 201) {
        alert("Subscription successful!");
        setEmail(""); // Clear input after successful submission
      } else {
        alert("Error subscribing. Please try again.");
      }
    } catch (error) {
      console.error("API Error:", error);
      alert("An error occurred while subscribing.");
    }
  };

  return (
    <>
      <div className="my-top" id="features">
        <div className="footer">
          <div className="container">
            <div className="my_newsletter">
              <div className="row">
                <div className="col-md-9 foot">
                  <p className="txt">Subscribe to Our Newsletter</p>
                  <p className="foot-txt2">The Travel</p>
                  <p className="foot-txt3">
                    Get exclusive deals, new arrivals, product launches, tips,
                    and behind-the-scenes stories delivered straight to your
                    inbox.
                  </p>
                  <form onSubmit={handleSubscribe} className="form1">
                    {error && <p style={{ color: "red" }}>{error}</p>}
                    <div className="form-group form_box">
                      <input
                        type="email"
                        className="form-control input_feild"
                        placeholder="Your E-mail Address"
                        value={email}
                        onChange={handleEmailChange}
                      />
                      <button
                        type="submit"
                        className="btn btn-primary submit_bot"
                      >
                        Subscribe
                      </button>
                    </div>
                  </form>
                </div>
                <div className="col-md-3">
                  <img
                    src={newsletter}
                    className="img-fluid footer_image"
                    alt="Clients"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="container-fluid footer1">
            <div className="row inner_footer">
              <div className="col-xl-1"></div>
              <div className="col-xl-3 col-lg-3 col-md-6">
                            <Link to="/" className="my_link">
                                <img src="/img/logo.png" alt="logo" placeholder="logo"  className="logo_stay"/>
                            </Link>
      <p>Preeti multimillenium private limited</p>
                <p className="foot-descc">
                  Your trusted online destination for premium products and
                  exceptional shopping experiences. We're committed to quality,
                  customer satisfaction, and making your shopping journey
                  memorable.
                </p>
                {/* <div className="social_media">
                  <i className="ri-instagram-line"></i>
                  <i className="ri-facebook-circle-fill"></i>
                  <i className="ri-twitter-line"></i>
                  <i className="ri-linkedin-line"></i>
                </div> */}
              </div>
              <div className="col-xl-2 col-lg-3 col-md-6 col-6 ab">
                <h4>Quick Links</h4>
                {/* <p className="mt-4 foot-desc">Our Story</p>
                <p className="foot-descc">Shipping Info</p>
                <p className="mt-4 foot-desc">Size Guide</p>
                <p className="foot-descc">Return Policy</p> */}
                <Link to={"/terms"}>
                  <p className="foot-descc">Terms of Service</p>
                </Link>
                <Link to="/privacy">  
                <p className="foot-descc">Privacy Policy</p>
                </Link>
                <Link to="/contact">
                  <p className="foot-descc">Contact Us</p>
                </Link>
                {/* <p className="foot-descc">Contact Us</p> */}
              </div>
              <div className="col-xl-2 col-lg-3 col-md-6 col-6 ab">
                <h4>Links</h4>
                <p className="mt-4 foot-desc">
                  <Link to="/contact" className="dop2">
                    Our Location
                  </Link>
                </p>
                <p className="foot-descc">Career</p>
                <p className="foot-descc">Customer support</p>
                {/* <p className="foot-descc">Blog</p> */}
              </div>
              <div className="col-xl-3 col-lg-3 col-md-6 col-12 ab">
                <h4>Contact</h4>
                <p className="mt-4 foot-desc">
                  Om shiv Colony, P.no 22, jhotwara Jaipur, Rajasthan 302012
                </p>
                <p className="foot-descc">India</p>
                {/* <p className="foot-descc">1-800-123-4567</p> */}
              </div>
              <div className="col-xl-1 "></div>
            </div>
          </div>

          
        </div>
      </div>
    </>
  );
};

export default Component;
