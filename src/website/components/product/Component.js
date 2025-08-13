import { Link } from "react-router-dom";
import React, { useState, useEffect } from 'react';
import API from "../../../lib/api";
import API_ENDPOINTS from "../../../lib/lib";
import LazyImage from "../../../lib/LazyImage";
import gft1 from "../../../asset/img/gft1.png";
import gft2 from "../../../asset/img/gft2.png";
import gft3 from "../../../asset/img/gft3.png";




import "./component.css";

const Component = () => {
      const fallbackImages = [gft1, gft2, gft3];
  
  const [homePageProducts, setHomePageProducts] = useState([]);

  useEffect(() => {
    API.get(API_ENDPOINTS.WEBSITE.HOMEPAGE)
      .then(response => {
        setHomePageProducts(response.data.data.homeProducts); // Ensure API returns an array of objects
      })
      .catch(error => console.error('Error fetching home page products:', error));
  }, []);


  return (
    <>
      {homePageProducts.length > 0 ? (
        homePageProducts.map((homePageProduct, index) => (
          <div key={index} className="my-top" id="features">
            <center>
              <p className="stay-theam">{homePageProduct.name}</p>
              <hr class="stay-line" />
            </center>
            <div className="product_side" id="pro1">
              <div className="container-fluid">
                <div className="row">
                  {homePageProduct.productIds.length > 0 ? (
                    homePageProduct.productIds.slice(0, 4).map((product, index) => (
                      <div key={index} className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 col-sm-6 col-6 m-side">
                        <div className="product_card">
                          <LazyImage
                            src={
                              product.images && product.images.length > 0
                                ? `${API_ENDPOINTS.IMAGE_URL}${product.images[0]}` // Use the first image
                                : `img/gft${(index % 3) + 1}.png` // Fallback default image
                            }
                            className="img-fluid hut-image2"
                            alt={product.name}
                            fallback={fallbackImages[index % 3]} // Dynamically selects fallback image
                            />
                          <div className="product_text">
                            <p className="product_head">
                              {product.name
                                ? product.name.length > 16
                                  ? product.name.substring(0, 16) + "..."
                                  : product.name
                                : ""}
                            </p>
                            <div className="big">
                              <span className="big_icn">
                              </span>
                              <div className="big_txt">
                                <i className="ri-star-fill star_icn"></i>
                                <p className="product_txt1 m-0">  {product.short_description
                                  ? product.short_description.length > 21
                                    ? product.short_description.substring(0, 21) + "..."
                                    : product.short_description
                                  : ""}
                                </p>
                              </div>
                            </div>
                            <hr className="line2" />
                            <div className="price">
                              <div className="price_icn">
                                <p className="product_txt1 m-0">₹{product.actual_price}/-</p>
                              </div>
                              <div className="price_txt">
                                <Link to={`/Singleproduct/${product._id}/${product.categoryId}`} className="detail-bot1">
                                  <p className="product_txt1 m-0">View Details</p>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center w-100">Loading ...</p>
                  )}

                </div>
              </div>
            </div>
            <center><Link to="/product"><button className="Moreproduct_bot">More Products</button></Link></center>
          </div>
        ))
      ) : (
        <p className="text-center w-100">No Product</p>
      )}

    </>

  );
};

export default Component;
