import { Link } from "react-router-dom";
import React, { useState } from 'react';
import gft1 from '../../../asset/img/gft1.png'
import gft2 from '../../../asset/img/gft2.png'
import gft3 from '../../../asset/img/gft3.png'
import gft4 from '../../../asset/img/gft4.png'

// import gft1 from '../../../asset/img/gft1.png'
import "./component.css";

const Component = () => {

  return (
    <>
      <div className="my-top" id="features">
        <center>
          <p className="stay-theam">Similer Product</p>
          <hr class="stay-line" />
        </center>
        <div className="product_side">
          <div className="container-fluid">
            <div className="row">
              <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                <div className="product_card">
                  <img src={gft1} className="img-fluid hut-image2" alt="Clients" />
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
                    <hr className="line2" />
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
                  <img src={gft2} className="img-fluid hut-image2" alt="Clients" />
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
                    <hr className="line2" />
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
                  <img src={gft3} className="img-fluid hut-image2" alt="Clients" />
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
                    <hr className="line2" />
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
                  <img src={gft4} className="img-fluid hut-image2" alt="Clients" />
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
                    <hr className="line2" />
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

    </>

  );
};

export default Component;
