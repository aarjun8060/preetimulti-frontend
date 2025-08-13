import { Link } from "react-router-dom";
import React, { useState,useEffect } from 'react';
import "./component.css";
import API from "../../../lib/api";
import API_ENDPOINTS from "../../../lib/lib"; 
import LazyImage from "../../../lib/LazyImage";




const Component = () => {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    // Fetch products from API
    const fetchProducts = async () => {
      try {
        const response = await API.get(API_ENDPOINTS.WEBSITE.ALLPRODUCTFETCH);
        setProducts(response.data.products); // Assuming API response contains product data
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <div className="my-top" id="features">
        <center>
          <p className="stay-theam">Fresh Deals Under 999</p>
          <hr class="stay-line" />
        </center>
        <div className="product_side">
          <div className="container-fluid">
             <div className="row">
                          {products.length > 0 ? (
                            products.map((product,index) => (
                              <div key={index} className="col-xl-3 col-lg-4 col-md-6 col-sm-6 ">
                                <div className="product_card">
                                <LazyImage
               src={
              product.images && product.images.length > 0
                ? `${API_ENDPOINTS.IMAGE_URL}${product.images[0]}` // Use the first image
                : `img/gft${(index % 3) + 1}.png` // Fallback default image
            }  className="img-fluid hut-image2" alt={product.name}
              fallback={`img/gft${(index % 3) + 1}.png`}
            />
                                  <div className="product_text">
                                    <p className="product_head">{product.name}</p>
                                    <div className="big">
                                      <div className="big_icn">
                                        <i className="ri-star-fill star_icn"></i>
                                      </div>
                                      <div className="big_txt">
                                        <p className="product_txt1 m-0">{product.short_description}</p>
                                      </div>
                                    </div>
                                    <hr className="line2" />
                                    <div className="price">
                                      <div className="price_icn">
                                        <p className="product_txt1 m-0">₹{product.actual_price}/-</p>
                                      </div>
                                      <div className="price_txt">
                                        <Link to={`/Singleproduct/${product._id}`} className="detail-bot1">
                                          <p className="product_txt1 m-0">View Details</p>
                                        </Link>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                            <p className="text-center w-100">Loading products...</p>
                          )}
                        </div>
          </div>
        </div>
        <center><Link to="/product"><button className="Moreproduct_bot">More Products</button></Link></center>
      </div>

    </>

  );
};

export default Component;
