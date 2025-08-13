
import React, { useState } from 'react';
import "./component.css";

const Component = () => {

  return (
    <>

      <div className="my-top" id="features">
        
      <center>
          <p className="stay-theam">Our Story</p>
          <hr class="stay-line" />
        </center>
        <div className="product_side">
          <div className="container-fluid">
            <div className="row ">
              <div className="col-md-6">
                <img src="img/about.png" className="img-fluid about" alt="No-image" />
              </div>
              <div className="col-md-6 flx">
                <div className="about_back">
                  {/* <img src="img/abouthut.png" className="img-fluid about_hut" alt="No-image" /> */}
                  <p className="about_txt">At preetimulti, we believe shopping should be an experience, not just a transaction. Since our founding in 2020, we've been dedicated to bringing you the finest products from around the world, carefully curated for quality, style, and value.</p>
                  <p className="about-font" >Our team of product experts travels globally to source unique items that you won't find anywhere else. From fashion and accessories to home decor and gourmet foods, every product in our collection meets our strict standards for craftsmanship and design.</p>
                  <p className="about-font" >We're more than just an online store – we're your trusted partner in discovering products that enhance your lifestyle. Our commitment to exceptional customer service means you'll always receive personalized attention, whether you're browsing online or need help with an order.</p>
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
