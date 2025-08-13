import { Link,useNavigate } from "react-router-dom";
import React, { useState,useEffect } from 'react';
import Productpage from "../productpage/Component.js";
import Newcustomer from "./newcustomer/Component.js";
import Footer from "../../components/footer/Component.js";
import "./component.css";
import API from "../../../lib/api.js";
import API_ENDPOINTS from "../../../lib/lib.js";
import { removeFromCartBackend } from "../../../redux/cartSlice.js";
import { useDispatch } from "react-redux";
import defaultImage from '../../../asset/img/gft5.png';

const Component = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [orderData,setOrderData] = useState({});
  const [coupons, setCoupons] = useState([]);
  const [product,setProduct]= useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [address,setAddress] = useState([]);
  const [discount, setDiscount] = useState(0); // Store discount from API
  const [totalAfterDiscount, setTotalAfterDiscount] = useState(0); // Store final total
  const [formData,setFormData] =useState({
    name: "",
    email: "",
    mobile: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    country: "",
    postal_code: "",
    type: "",
  });
  const subtotal = product.reduce(
    (acc, item) => acc + item.quantity * item.product_id.confirm_price,
    0
  );
  
  const handleApplyCoupon = async (e) => {
    e.preventDefault();

    if (!selectedCoupon) {
      alert("Please enter a coupon code!");
      return;
    }

    try {
      
      const response = await API.post(API_ENDPOINTS.USER.COUPONAPPLY, {couponCode: selectedCoupon,
        cartTotal: subtotal,});

      if (response.status === 200) {
        setDiscount(response.data.discountAmount); // Discount received from API
        setTotalAfterDiscount(response.data.finalPrice); // New total
         // Update orderData with coupon code
         setOrderData(prevState => ({
          ...prevState,
          coupon_code: selectedCoupon
      }));
      } else {
        alert("Invalid coupon code or expired.");
      }
    } catch (error) {
      console.error("Error applying coupon:", error);
    }
  };
 

  const fetchCoupons = async () => {
    try {
      const response = await API.get(`${API_ENDPOINTS.WEBSITE.ALLCOUPON}`); // Sending ID in the URL
      setCoupons(response.data.data);
    } catch (error) {
      console.error("Error fetching coupons:", error);
    }
  };

  const fetchUserAddress = async () => {
    try {
      const response = await API.post(API_ENDPOINTS.USER.ADDRESSVIEW); // Sending ID in the URL
      setAddress(response.data.data);
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  const handleSubmit = async(e) => {
    if (e) e.preventDefault();

    try {
      const response = await API.post(API_ENDPOINTS.USER.ADDRESSADD, formData);

      if (response.status === 201) {
        setRememberMe(true);
         // Update orderData with coupon code
         setOrderData(prevState => ({
          ...prevState,
          address_id: response.data.data._id
      }));
        fetchUserAddress();
      } else {
        alert("Error submitting form. Please try again.");
      }
    } catch (error) {
      console.error("API Error:", error);
      alert("An error occurred while submitting the form.");
    }
  };


  const handleChange = (e) => {
    if (!selectedAddress && !rememberMe) { // Allow editing only when address is not selected and rememberMe is false
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };
  

  useEffect(() => {
    const fetchProductFromCart = async () => {
      try {
        const response = await API.post(API_ENDPOINTS.USER.CARTVIEW); // Sending ID in the URL
        setProduct(response.data.cart);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

   


    fetchProductFromCart();
    fetchUserAddress();
  }, []);


  useEffect(() => {
    if (product.length > 0) {
        const formattedProducts = product.map(item => ({
            product_id: item.product_id._id,
            quantity: item.quantity
        }));
        console.log("formattedProducts", formattedProducts);

        setOrderData(prevState => ({
            ...prevState,
            products: formattedProducts
        }));
    }
}, [product]); // Runs whenever `product` changes


const handleDelete = (ids, event) => {
  event.stopPropagation();
  const idArray = Array.isArray(ids) ? ids : [ids]; // Ensure array format
  dispatch(removeFromCartBackend(idArray)); // Pass the array to Redux action
};



  const handleAddressSelect = (event) => {
    const selectedIndex = event.target.value;
    if (selectedIndex !== "") {
      const selected = address[selectedIndex];
      setSelectedAddress(selected);
      setRememberMe(false); // Hide checkbox when an address is selected
      setFormData({
        name: selected.name,
        email: selected.email,
        mobile: selected.mobile,
        type: selected.type || "",
        address1: selected.address1 || "",
        address2: selected.address2 || "",
        postal_code: selected.postal_code || "",
        city: selected.city || "",
        state: selected.state || "",
        country: selected.country || "",
      });
       // Update orderData with address ID
       setOrderData(prevState => ({
        ...prevState,
        address_id: selected._id // Assuming the address object has an `_id` field
    }));
    }
  };
  
  const handleViewCoupons = () => {
    fetchCoupons();
    setShowModal(true);
};

// Copy coupon code to input field and set it as readonly
const handleCopyCoupon = (code) => {
  navigator.clipboard.writeText(code);
  setSelectedCoupon(code); // Set the selected coupon
  setShowModal(false);
};

// Remove coupon and allow user input again
const handleRemoveCoupon = () => {
  setSelectedCoupon("");
  setDiscount(0); // Discount received from API
  setTotalAfterDiscount(0);
};


  const handleBuyNow = async () => {
    try {
      console.log("orderData",orderData);
        // Ensure orderData is complete before submitting
        if (!orderData.products.length || !orderData.address_id) {
            alert("Please add products and select an address before proceeding.");
            return;
        }

        const response = await API.post(API_ENDPOINTS.USER.ORDERADD, orderData);

        if (response.status === 201) {
            alert("Order placed successfully!");
            product.forEach((item) => handleDelete(item.product_id._id, new Event("click")));

            // Redirect to Order Page with order ID
            navigate(`/order`);
        } else {
            alert("Error placing order. Please try again.");
        }
    } catch (error) {
        console.error("Order API Error:", error);
        alert("An error occurred while placing the order.");
    }
};

  return (
    <>
      <Productpage mainhead='Checkout' />

      <div className="container my-top">

      </div>
      <div className="container customer_top">

        <div className="row my-reverse">
          <div className="col-xl-8 col-lg-6">
          {address.length > 0 && ( // Conditionally render if address exists
  <div className="row">
    <div className="col-lg-12">
      <p className="Customer_head">Select Your Address</p>

      <div className="form-group">
      <select className="form-select" onChange={handleAddressSelect}>
                <option value="" disabled selected>Select Address</option>
                {address.map((addr, index) => (
                  <option key={index} value={index}>
                    {`${addr.address1} ${addr.address2} (${addr.postal_code}) ${addr.city}, ${addr.state}, ${addr.country}`}
                  </option>
                ))}
              </select>
      </div>

      <Link to="/Addres">
        <span className="Customer_desc2 mb-2">All Address</span>
      </Link>
    </div>
  </div>
)}

            <p className="Customer_head">
              Customer Details
            </p>
            <form onSubmit={handleSubmit}>
            <div className="row roww_top2">
            
              <div className="col-lg-6">
                <div className="form-group">
                  <label for="name">Name</label>
                  <input type="text" className="form-control" id="name" placeholder="Enter Name" name="name" value={formData.name}
        onChange={handleChange} readOnly={!!selectedAddress || rememberMe} />
                </div>
              </div>
             
              <div className="col-lg-6">
                <div className="form-group">
                  <label for="Email">Email Address</label>
                  <input type="email" className="form-control" id="Email" placeholder="Enter Email" name="email" value={formData.email}
        onChange={handleChange} readOnly={!!selectedAddress || rememberMe} />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="form-group">
                  <label for="Number">Phone Number</label>
                  <input 
                   type="number" 
                   className="form-control" 
                   id="mobile" 
                   placeholder="Enter Phone Number" 
                   name="mobile" 
                   value={formData.mobile}
                   onChange={handleChange} 
                   maxLength="10"
                   onInput={(e) => e.target.value = e.target.value.slice(0, 10)}
                   readOnly={!!selectedAddress || rememberMe}/>
                </div>
              </div>

              <div className="col-lg-6">
          <div className="form-group">
            <label htmlFor="type">Address Type</label>
            <select
              className="form-select"
              name="type"
              value={formData.type}
              onChange={handleChange}
              disabled={!!selectedAddress || rememberMe} // Disable dropdown if address selected
            >
              <option value="" disabled>
                Select Type
              </option>
              <option value="Home">Home</option>
              <option value="Office">Office</option>
            </select>
          </div>
        </div>

              <div className="col-lg-6">
                <div className="form-group">
                  <label for="Last">Address1</label>
                  <input type="text" className="form-control" id="address1" placeholder="Enter Address" name="address1" value={formData.address1}
        onChange={handleChange} readOnly={!!selectedAddress || rememberMe} />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="form-group">
                  <label for="Last">Address2</label>
                  <input type="text" className="form-control" id="address2" placeholder="Enter Address" name="address2" value={formData.address2}
        onChange={handleChange} readOnly={!!selectedAddress || rememberMe} />
                </div>
              </div>

              <div className="col-lg-6">
                <div className="form-group">
                  <label for="code">Pin code</label>
                  <input type="number" className="form-control" id="postal_code" placeholder="Enter Pin code" name="postal_code" value={formData.postal_code}
        onChange={handleChange} readOnly={!!selectedAddress || rememberMe} />
                </div>
              </div>

              <div className="col-lg-6">
                <div className="form-group">
                  <label for="city">City</label>
                  <input type="text" className="form-control" id="city" placeholder="Enter City" name="city" value={formData.city}
        onChange={handleChange} readOnly={!!selectedAddress || rememberMe} />
                </div>
              </div>
             
              <div className="col-lg-6">
                <div className="form-group">
                  <label for="State">State</label>
                  <input type="text" className="form-control" id="state" placeholder="Enter State" name="state" value={formData.state}
        onChange={handleChange} readOnly={!!selectedAddress || rememberMe} />
                </div>
              </div>

              <div className="col-lg-6">
                <div className="form-group">
                  <label for="State">Country</label>
                  <input type="text" className="form-control" id="country" placeholder="Enter Country" name="country" value={formData.country}
        onChange={handleChange} readOnly={!!selectedAddress || rememberMe} />
                </div>
              </div>
             
              {!selectedAddress && !rememberMe && ( // Show checkbox when no address is selected and rememberMe is false
  // <div className="checkbox">
  //   <label>
  //     <input type="checkbox" onChange={handleCheckboxChange} /> Remember me
  //   </label>
  // </div>
  <button type="submit" className="Moreproduct_bot2">Save Address</button>
)}

             

            </div>
            </form>
          </div>
          <div className="col-xl-4 col-lg-6">
            <div className="can-cardd-checkout">
            {product.length > 0 ? (
              product.map((card,index) => (
              <div key={index} className="row mb-2">
                <div className="col-4">
                  {/* <img src={`${API_ENDPOINTS.IMAGE_URL}${card.product_id.images[0]}`} className="img-fluid" alt="Product" /> */}
                  <img 
                    src={card.product_id?.images[0] ? `${API_ENDPOINTS.IMAGE_URL}${card.product_id?.images[0]}` : defaultImage} 
                    className="img-fluid" 
                    alt="Product" 
                  />
                </div>
                <div className="col-8">
                  <p className="mb-0 canaddress2">{card.product_id.name ? card.product_id.name : 'Product name not available' }</p>
                  <p className="canvas-details2 mb-1">
                    Price ₹ {card.product_id.confirm_price ? card.product_id.confirm_price : 'N/A'} &nbsp;
                    <span className="mrp1">₹{card.product_id.actual_price ? card.product_id.actual_price : 'N/A'}</span>
                  </p>
                  {card.product_id.vendor_id && card.product_id.vendor_id.upiCode && ( <p className="canvas-details2 mb-1">UPI ID:- {card.product_id.vendor_id.upiCode}</p>)}
                  <p className="canvas-details3  mb-1"> {card.quantity} Items</p>
                </div>
                {/* <p className="price-details2 mb-1">UPI ID:-  rohit09090@paytm</p> */}
              </div>
            ))
          ) : (
            <p className="empty-cart">Your cart is empty.</p>
          )}

              
              <div className="coupan-card">
                  <label for="pwd">Add Coupan code</label>
                  <div className="form-group checkout_flx">
                  <input
                        type="text"
                        className="form-control checkout_inp"
                        id="coupon"
                        placeholder="Coupon Code"
                        name="coupon"
                        value={selectedCoupon}
                        onChange={(e) => setSelectedCoupon(e.target.value)} // Update state for manual input
                        readOnly={coupons.some(coupon => coupon.code === selectedCoupon)} // Readonly if selected from modal
                    />


                    {/* Submit Button */}
                    <button className="checkout_bot" onClick={handleApplyCoupon}>
                        Apply
                    </button>

                    {/* Remove Button (Only shown when a coupon is applied) */}
                    {selectedCoupon && (
                        <button
                            className="remove_coupon_button"
                            onClick={handleRemoveCoupon}
                            style={{
                                marginLeft: "10px",
                                backgroundColor: "red",
                                color: "white",
                                border: "none",
                                padding: "6px 12px",
                                borderRadius: "5px",
                                cursor: "pointer",
                            }}
                        >
                           <i className="ri-delete-bin-line"></i>
                        </button>
                    )}
                    <button type="button" className="view_coupon_button" onClick={handleViewCoupons} data-bs-toggle="modal" data-bs-target="#coup-Modal"
                      style={{ marginLeft: "10px" }}>
                      Coupons
                    </button>
                  </div>
              </div>
              <div className="pcan-priceq">
          <table className="table table-borderless">
            <tbody>
              <tr>
                <td className="price-total">Subtotal:</td>
                <td className="price-total2">₹ {subtotal.toFixed(2)}</td>
              </tr>
              {discount > 0 && (
                <>
                  <tr>
                    <td className="price-total">Discount:</td>
                    <td className="price-total2">- ₹ {discount.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td className="price-total">Total After Discount:</td>
                    <td className="price-total2">₹ {totalAfterDiscount.toFixed(2)}</td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
          <center>
              <button className="buynow" onClick={handleBuyNow}>Buy It Now</button>
          </center>
        </div>
            </div>
          </div>
        </div>

      </div>

     

      {/* // <!-- The Modal --> */}
      <div className="modal fade" id="coup-Modal">
        <div className="modal-dialog">
          <div className="modal-content">

            {/* <!-- Modal Header --> */}
            <div className="modal-header">
              <h4 className="modal-title">Available Coupons</h4>
              <button type="button" className="btn-close" data-bs-dismiss="modal" onClick={() => setShowModal(false)}></button>
            </div>

            {/* <!-- Modal body --> */}
            <div className="modal-body">
              <ul className="p-0">
                {coupons.length > 0 ? (
                  coupons.map((code, index) => (
                    <li key={index} className="coupon-item">
                      <span className="coupon-code">{code.code}</span>
                      <button
                        className="copy-button"
                        onClick={() => handleCopyCoupon(code.code)}
                      >
                        Copy Code
                      </button>
                    </li>
                  ))
                ) : (
                  <p>No Coupons Available</p>
                )}
              </ul>
            </div>



          </div>
        </div>
      </div>
      <Footer />
    </>

  );
};

export default Component;
