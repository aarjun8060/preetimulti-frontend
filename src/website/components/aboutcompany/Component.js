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
        <div className="container">
          <h3 className="about-head1">Fresh Groceries Delivered to Your Door</h3>
          <p className="about-desc1">
            Shopping for groceries has never been easier. From daily essentials to fresh fruits, 
            vegetables, dairy, snacks, and kitchen staples—we bring everything right to your doorstep. 
            Enjoy a seamless, convenient, and affordable grocery shopping experience every day.
          </p>
          <p className="about-desc1">
            Whether it’s weekly essentials, healthy organic produce, or last-minute snacks, 
            our online grocery store ensures fresh quality, best prices, and speed—all in one place.
          </p>

          {/* Section 1 */}
          <div className="row my_flex2">
            <div className="col-md-6">
              <center><img src="img/15481412_2011.i003.013_shopping bag basket zero waste eco illustration.jpg" className="img-fluid pre_sec1" alt="Fresh Vegetables" /></center>
            </div>
            <div className="col-md-6 innfinder">
              <p className="inn_txt">Why Shop With Us</p>
              <p className="inn_txt2">
                No more long checkout lines or carrying heavy bags. With our Grocery Store online, 
                you get farm-fresh produce, pantry staples, beverages, and household items at 
                the click of a button—delivered fast and hassle-free.
              </p>
              {/* <button className="yog_bot">Shop Now</button> */}
            </div>
          </div>

          {/* Section 2 */}
          <div className="row my_flex3">
            <div className="col-md-6 innfinder">
              <p className="inn_txt">From Farm to Table</p>
              <p className="inn_txt2">
                We partner directly with farmers and trusted suppliers to ensure high-quality, 
                fresh ingredients every time. From organic fruits and vegetables to premium staples, 
                our goal is to keep your kitchen stocked with the best.
              </p>
              {/* <button className="yog_bot">Start Shopping</button> */}
            </div>
            <div className="col-md-6">
              <center><img src="https://media.istockphoto.com/id/1224326999/photo/pepper-bag-full-of-groceries.jpg?s=612x612&w=0&k=20&c=TAiEPlrW85SMUv3tL0YB8FGKytOlxlc1OdilADMvUVM=" className="img-fluid pre_sec1" alt="Fresh Groceries" /></center>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="youtube">
          <video 
            width="100%" 
            height="auto" 
            autoPlay 
            muted 
            loop 
            controls={false} 
            style={{ WebkitTransform: 'translateZ(0)', transform: 'translateZ(0)' }} 
            id="myVideo"
          >
            <source src="img/grocerypromo.mp4" type="video/mp4" className="img-fluid" />
          </video>
        </div>

        {/* Team & Footer */}
        {/* <Team /> */}
        <Footer />
      </div>
    </>
  );
};

export default Component;
