import { Link } from "react-router-dom";
import React, { useState } from 'react';
import "./component.css";

const services = [
  {
    icon: "🚚",
    title: "Fast & Free Shipping",
    description: "Get your orders delivered within 24-48 hours with our premium delivery service"
  },
  {
    icon: "🔄",
    title: "30-Day Easy Returns",
    description: "Not satisfied? Return any item within 30 days for a full refund, no questions asked"
  },
  {
    icon: "🛍️",
    title: "Curated Collection",
    description: "Thousands of premium products carefully selected for quality and style"
  },
  {
    icon: "💬",
    title: "Personal Shopping Assistant",
    description: "Get expert advice and personalized recommendations from our style consultants"
  },
  {
    icon: "🔒",
    title: "Secure Checkout",
    description: "Shop with confidence using our encrypted payment system and fraud protection"
  },
  {
    icon: "📞",
    title: "24/7 Customer Care",
    description: "Our friendly support team is always ready to help with any questions or concerns"
  }
];

const Component = () => {
  return (
    <>
      <div className="my-top" id="features">
        <center>
          <p className="stay-theam">Why Choose Us?</p>
          <hr className="stay-line" />
        </center>
        <div className="back-color">
          <div className="container-fluid">
            <div className="row">
              <div className="col-xl-3 col-lg-6">
                <img src="img/fes1.png" className="img-fluid calling" alt="No-image" />
              </div>
              <div className="col-xl-9 col-lg-6">
                <div className="row right-side_image">
                  <img src="img/logohut2.png" className="sidehut" alt="no-image" />
                  {services.map((service, idx) => (
                    <div className="col-xl-4 col-lg-12 col-md-6 col-sm-6" key={idx}>
                      <div className="facilities-card">
                        <span className="service-icon" style={{ fontSize: "2rem" }}>{service.icon}</span>
                        <p className="faci_txt">{service.title}</p>
                        <p className="faci_txt2">{service.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Component;
