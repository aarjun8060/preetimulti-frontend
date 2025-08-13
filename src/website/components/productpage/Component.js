// import { Link } from "react-router-dom";
// import React, { useState } from 'react';
import "./component.css";

const Component = ({mainhead="My Heading"}) => {
  
 
  return (
    <>
      <div className="container mypro-top containerP" id="features">
       
        <div class="product-line">
        <div class="product-line1"></div>
        <div class="product-line-txt">
          {mainhead}
        </div>
        <div class="product-line2"></div>
        </div>
      </div>
    </>
  );
};
export default Component;
