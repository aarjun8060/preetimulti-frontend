import { Link, useParams } from "react-router-dom";
import React, { useState, useEffect } from 'react';
import "./component.css";
import { useDispatch } from "react-redux";
import { addToCartBackend } from "../../../redux/cartSlice";
import Tab from "./tab/Component.js";
// import Similerproduct from "../../components/similerproduct/Component.js";
import Footer from "../../components/footer/Component.js";
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Minus, Plus } from "lucide-react";
import OffcanvasCart from "../cart/Component.js";
import API from "../../../lib/api";
import API_ENDPOINTS from "../../../lib/lib";
import gft5 from '../../../asset/img/gft5.png';


const Component = () => {
  const { productId, categoryId } = useParams();
  console.log("Product ID:", productId);
  console.log("Category ID:", categoryId);
  const dispatch = useDispatch(); // Redux dispatch hook
  const [product, setProduct] = useState(null);
  const [similarProduct, setSimilarProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);


  const toggleCart = () => setIsCartOpen(!isCartOpen);

  useEffect(() => {
    if (isCartOpen) {
      document.body.classList.add("dark-overlay");
    } else {
      document.body.classList.remove("dark-overlay");
    }
  }, [isCartOpen]);

  useEffect(() => {
    const closeMenuOnClickOutside = (e) => {
      if (isCartOpen && !e.target.closest(".offcanvas-cart") && !e.target.closest(".addtocart")) {
        setIsCartOpen(false);
      }
    };

    document.body.addEventListener("click", closeMenuOnClickOutside);
    return () => {
      document.body.removeEventListener("click", closeMenuOnClickOutside);
    };
  }, [isCartOpen]);

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`${API_ENDPOINTS.WEBSITE.PRODUCTFETCH}/${productId}`);
        setProduct(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setError("Failed to load product");
        setLoading(false);
      }
    };

    const fetchSimilarProduct = async () => {
      try {
        const response = await API.post(API_ENDPOINTS.WEBSITE.SIMILAR, { categoryId, productId });
        setSimilarProduct(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching similar products:", error);
        setError("Failed to load product");
        setLoading(false);
      }
    };

    fetchProduct();
    fetchSimilarProduct();
  }, [productId, categoryId]);


  const increaseQuantity = () => {
    if (quantity < product?.quantity) {
      setQuantity((prevQuantity) => prevQuantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prevQuantity) => prevQuantity - 1);
    }
  };
  const handleAddToCart = (e) => {
    e.stopPropagation();

    const userToken = localStorage.getItem("userToken");
    if (userToken) {
      if (!product) return;

      const cartItem = {
        product_id: product._id, // Send product ID to backend
        quantity: quantity,
      };

      console.log("Adding to Cart:", cartItem);
      dispatch(addToCartBackend(cartItem)); // Dispatch API call action
      toggleCart();
    } else {
      window.location.href = "/login"; // Redirect to login page
    }
  };


  const phoneNumber = '9876543210'; // Replace with your WhatsApp number
  const message = 'Hello, I\'m interested in your services'; // Optional pre-filled message
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;


  if (loading) return <p>Loading product...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <div className="all-my-top" id="features">
        <div className="single-color">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-8 col-md-7">
                <div className="more_img">
                  <img
                    src={product && product.images && product.images.length > 0 ? `${API_ENDPOINTS.IMAGE_URL}${product.images[0]}` : gft5}
                    className="img-fluid pt-2 single-img1" alt={product?.name}
                  />

                  {/* <img src={gft5} className="img-fluid pt-2" alt={product.name} /> */}
                  <button className="moore-imgbot" data-bs-toggle="modal" data-bs-target="#myModal">More Images</button>
                </div>
                <div className="c">
                  <div className="location">
                    <p className="mb-0 address">{product?.name}</p>
                    <p className="price-details mb-1">Gofig Price ₹ {product?.confirm_price} <span className="mrp1">₹{product?.actual_price} </span> <span className="off50"> 50% off</span></p>
                    <p className="price-details2 mb-1">Quantity</p>
                    <div className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg w-max quantityyy">
                      <button onClick={decreaseQuantity} className="p-2 bg-gray-300 rounded-full hover:bg-gray-400 transition">
                        <Minus size={16} color="white" />
                      </button>
                      <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                      <button onClick={increaseQuantity} className="p-2 bg-gray-300 rounded-full hover:bg-gray-400 transition">
                        <Plus size={16} color="white" />
                      </button>
                    </div>
                  </div>
                  <Tab product={product} />
                </div>
              </div>
              <div className="col-lg-4 col-md-5">
                <div className="our_form singlep">
                  <div className="form_inner">
                    <p className="mb-0 address2">{product?.name}</p>
                    <p className="price-details2">Gofig Price ₹ {product?.confirm_price} <span className="mrp1">₹{product?.actual_price}</span> <button className="off-disount">50% off</button></p>
                    {product?.vendor_id && product?.vendor_id?.upiCode && (
                      <p className="price-details2 mb-1">UPI ID:- {product?.vendor_id?.upiCode}</p>
                    )}

                    <p className="price-details2">Quantity</p>
                    <div className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg w-max quantityyy mb-4">
                      <button onClick={decreaseQuantity} className=" p-2 bg-gray-300 rounded-full hover:bg-gray-400 transition color-white">
                        <Minus size={16} color="white" />
                      </button>
                      <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                      <button onClick={increaseQuantity} className=" p-2 bg-gray-300 rounded-full hover:bg-gray-400 transition">
                        <Plus size={16} color="white" />
                      </button>
                    </div>
                    <button className="hvr-float-shadow addtocart" onClick={handleAddToCart}>Add to Cart</button>
                    <br />
                    {/* <Link to="/checkout" className='detail-bot1'>
                      <button className="hvr-float-shadow addto-buynow">Buy It Now</button>
                    </Link> */}
                   
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      <button className="hvr-float-shadow addto-whatsaap">
                        Chat on WhatsApp
                      </button>
                    </a><br />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modal for More Images */}
          <div className="single1">
            <div className="modal fade" id="myModal">
              <div className="modal-dialog modal-lg mymodl">
                <div className="modal-content made-f">
                  <div className="modal-header bkk">
                    <h4 className="modal-title">Related Images</h4>
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                  </div>
                  <div className="modal-body p-0 pb-2">
                    <div className="carousel">
                      <Slider dots={true} infinite={true} speed={500} slidesToShow={1} slidesToScroll={1}>
                        {product?.images.map((img, index) => (
                          <div key={index + 1}>
                            <img src={img ? `${API_ENDPOINTS.IMAGE_URL}${img}` : `img/gft${(index % 3) + 1}.png`} className="img-fluid single-pro11" alt={`Slide ${index + 1}`} />
                            {/* <img src={img} alt={`Slide ${index + 1}`} className="img-fluid single-pro11" /> */}
                          </div>
                        ))}
                      </Slider>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <OffcanvasCart isCartOpen={isCartOpen} toggleCart={toggleCart} />
        </div>

        <div className="my-top" id="features">
          <center>
            <p className="stay-theam">Similar Products</p>
            <hr className="stay-line" />
          </center>
          <div className="product_side">
            <div className="container-fluid">
              <div className="row">
                {similarProduct.length > 0 ? (
                  similarProduct.map((product, index) => (
                    <div key={index} className="col-xl-3 col-lg-4 col-md-6 col-sm-6 col-6 m-side">
                      <div className="product_card">
                        <img src={
                          product.images && product.images.length > 0
                            ? `${API_ENDPOINTS.IMAGE_URL}${product.images[0]}` // Use the first image
                            : gft5 // Fallback default image
                        } className="img-fluid hut-image2" alt={product.name}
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
                            {/* <div className="big_icn">
                              <i className="ri-star-fill star_icn"></i>
                            </div> */}
                            <div className="big_txt">
                              <p className="product_txt1 m-0">
                              {product.short_description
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
                              <p className="product_txt1 m-0">₹{product.confirm_price}/-</p>
                            </div>
                            <div className="price_txt">
                              <Link to={`/Singleproduct/${product._id}/${product.categoryId._id}`} className="detail-bot1">
                                <p className="product_txt1 m-0">View Details</p>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))) : (
                  <p className="text-center w-100">No Product...</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Component;
