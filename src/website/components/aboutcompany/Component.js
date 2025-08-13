import { Link } from "react-router-dom";
import React, { useState } from 'react';
import "./component.css";
import Team from "./team.js";
import Footer from "../footer/Component.js";

const Component = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState("");

  const handleSelect = (floor) => {
    setSelectedFloor(floor);
    setIsOpen(false);
  };

  return (
    <>
      <div className="about-my-top" id="features">
        <div class="container">
          <h3 className="about-head1">Gift the Future of Hospitality</h3>
          <p className="about-desc1">Not all gifts are easy to choose, and not all surprises feel personal. That’s why our Gift Cards offer a seamless, stylish, and stress-free way to give something truly special. Whether it’s for a birthday, holiday, anniversary, or just a thoughtful gesture, our gift cards provide the freedom to choose what they love—without limits..</p>
          <p className="about-desc1">Not all gifts are easy to choose, and not all surprises feel personal. That’s why our Gift Cards offer a seamless, stylish, and stress-free way to give something truly special. 
          </p>
          <div className="row my_flex2">
            <div className="col-md-6">
              <center><img src="img/gft1.png" className="img-fluid pre_sec1" /></center>
            </div>
            <div className="col-md-6 innfinder">
              <p className="inn_txt">How We Got Started</p>
              <p className="inn_txt2">Not all gifts are easy to choose, and not all surprises feel personal. That’s why our Gift Cards offer a seamless, stylish, and stress-free way to give something truly special. Whether it’s for a birthday, holiday, anniversary, or just a thoughtful gesture, our gift cards provide the freedom to choose what they love—without limits.</p>
              {/* <button className="yog_bot" data-bs-toggle="modal" data-bs-target="#free_consult">Free Consultation</button> */}
            </div>
          </div>
          <div className="row my_flex3">
            <div className="col-md-6 innfinder">
              <p className="inn_txt">How We Got Started</p>
              <p className="inn_txt2">Not all gifts are easy to choose, and not all surprises feel personal. That’s why our Gift Cards offer a seamless, stylish, and stress-free way to give something truly special. Whether it’s for a birthday, holiday, anniversary, or just a thoughtful gesture, our gift cards provide the freedom to choose what they love—without limits.</p>
              {/* <button className="yog_bot" data-bs-toggle="modal" data-bs-target="#free_consult">Free Consultation</button> */}
            </div>
            <div className="col-md-6">
              <center><img src="img/gft4.png" className="img-fluid pre_sec1" /></center>
            </div>
          </div>
        </div>
        <div class="youtube">
          <video width="100%" height="auto" autoPlay muted loop controls={false} style={{ WebkitTransform: 'translateZ(0)', transform: 'translateZ(0)' }} id="myVideo">
            <source src="img/aboutus.mp4" type="video/mp4" className="img-fluid" />
          </video>
        </div>
        <Team />
        <Footer />
      </div>
    </>
  );
};

export default Component;
