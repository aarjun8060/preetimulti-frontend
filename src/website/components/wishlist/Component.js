import { Link } from "react-router-dom";
// import React, { useState } from 'react';
import Productpage from "../productpage/Component.js";
import "./component.css";

const Component = () => {
 

  return (
    <>
     <Productpage mainhead='WishList'/>

     <div id="wishh">
      <div className="my-top" id="features">
        
         <div className="product_side">
                  <div className="container-fluid">
                    <div className="row">
                      <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                        <div className="product_card">
                          <img src="img/gft1.png" className="img-fluid hut-image2" alt="Clients" />
                          <div className="product_text">
                            <p className="product_head">Store Gift Cards</p>
                            
                            <div className="big">
                              <div className="big_icn">
                                <i class="ri-star-fill star_icn"></i>
                              </div>
                              <div className="big_txt">
                                <p className="product_txt1 m-0">12 roses & butterscotch cake with same-day delivery.</p>
                              </div>
                            </div>
                            <hr className="line2"/>
                            <div className="price">
                              <div className="price_icn">
                                {/* <i class="ri-star-fill star_icn"></i> */}
                                <p className="product_txt1 m-0">₹400/</p>
                              </div>
                              <div className="price_txt">
                                <Link to="/singleproduct" className="detail-bot1">
                                  <p className="product_txt1 m-0">View Details</p>
                                  </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                        <div className="product_card">
                          <img src="img/gft2.png" className="img-fluid hut-image2" alt="Clients" />
                          <div className="product_text">
                            <p className="product_head">Retail & Shopping</p>
                            <div className="big">
                              <div className="big_icn">
                                <i class="ri-star-fill star_icn"></i>
                              </div>
                              <div className="big_txt">
                                <p className="product_txt1 m-0">12 roses & butterscotch cake with same-day delivery.</p>
                              </div>
                            </div>
                            <hr className="line2"/>
                            <div className="price">
                              <div className="price_icn">
                                {/* <i class="ri-star-fill star_icn"></i> */}
                                <p className="product_txt1 m-0">₹500/- </p>
                              </div>
                              <div className="price_txt">
                                <p className="product_txt1 m-0">View Details</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                        <div className="product_card">
                          <img src="img/gft3.png" className="img-fluid hut-image2" alt="Clients" />
                          <div className="product_text">
                            <p className="product_head">Birthday Gift Card</p>
                            <div className="big">
                              <div className="big_icn">
                                <i class="ri-star-fill star_icn"></i>
                              </div>
                              <div className="big_txt">
                                <p className="product_txt1 m-0">12 roses & butterscotch cake with same-day delivery.</p>
                              </div>
                            </div>
                            <hr className="line2"/>
                            <div className="price">
                              <div className="price_icn">
                                {/* <i class="ri-star-fill star_icn"></i> */}
                                <p className="product_txt1 m-0">₹500/- </p>
                              </div>
                              <div className="price_txt">
                                <p className="product_txt1 m-0">View Details</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                        <div className="product_card">
                          <img src="img/gft4.png" className="img-fluid hut-image2" alt="Clients" />
                          <div className="product_text">
                            <p className="product_head">Wedding Gift Cards</p>
                            <div className="big">
                              <div className="big_icn">
                                <i class="ri-star-fill star_icn"></i>
                              </div>
                              <div className="big_txt">
                                <p className="product_txt1 m-0">12 roses & butterscotch cake with same-day delivery.</p>
                              </div>
                            </div>
                            <hr className="line2"/>
                            <div className="price">
                              <div className="price_icn">
                                {/* <i class="ri-star-fill star_icn"></i> */}
                                <p className="product_txt1 m-0">₹500/- </p>
                              </div>
                              <div className="price_txt">
                                <p className="product_txt1 m-0">View Details</p>
                              </div>
                            </div>
                          </div>
                        </div>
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
