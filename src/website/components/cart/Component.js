import React,{useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCartBackend,fetchCartFromBackend  } from "../../../redux/cartSlice";
import { Link } from "react-router-dom";
import "./component.css";
import API_ENDPOINTS from "../../../lib/lib";
import API from "../../../lib/api";
import defaultImage from '../../../asset/img/gft5.png';
const OffcanvasCart = ({ isCartOpen, toggleCart }) => {
  const cartItems = useSelector(state => state.cart.cartItems);
  console.log("cartItems",cartItems);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCartFromBackend()); // Fetch cart from backend when component mounts
  }, [dispatch]);

  const handleDelete = async (id, event) => {
    event.stopPropagation();
    try {
      await dispatch(removeFromCartBackend(id)).unwrap(); // Ensure the action is completed
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };
  
  

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.product_id?.confirm_price * item?.quantity, 0);
  };

  return (
    <div className={`offcanvas-cart ${isCartOpen ? "open" : ""}`}>
      <div className="cart-header">
        <h5>Shopping Cart</h5>
        <i className="ri-close-line canvas-closee" onClick={toggleCart}></i>
      </div>
      <div className="cart-body">
        <div className="caan-bdy">
          {cartItems.length > 0 ? (
            cartItems.map((card,index) => (
              <div key={index} className="can-cardd position-relative">
                <div className="row">
                  <div className="col-4">
                    {/* <img src={`${API_ENDPOINTS.IMAGE_URL}${card.product_id?.images[0]}`} className="img-fluid" alt="Product" /> */}
                    <img 
                      src={card.product_id?.images[0] ? `${API_ENDPOINTS.IMAGE_URL}${card.product_id?.images[0]}` : defaultImage} 
                      className="img-fluid" 
                      alt="Product" 
                    />

                  </div>
                  <div className="col-8">
                    {/* <p className="mb-0 canaddress2">{card.product_id?.name}</p>
                    <p className="canvas-details2 mb-1">Price ₹{card.product_id?.confirm_price} <span className="mrp1">₹{card.product_id?.actual_price}</span></p>
                    <p className="canvas-details3">Quantity: {card.quantity}</p> */}
                    <p className="mb-0 canaddress2">{card.product_id?.name ? card.product_id.name : 'Product name not available'}</p>
                    <p className="canvas-details2 mb-1">
                      Price ₹{card.product_id?.confirm_price ? card.product_id.confirm_price : 'N/A'} &nbsp
                      <span className="mrp1">
                        ₹{card.product_id?.actual_price ? card.product_id.actual_price : 'N/A'}
                      </span>
                    </p>
                    <p className="canvas-details3">
                      Quantity: {card.quantity ? card.quantity : 'Not specified'}
                    </p>
                  </div>
                  <div className="closecanvas-icon" onClick={(e) => handleDelete(card._id, e)}><i className="ri-close-line"></i></div>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-cart">Your cart is empty.</p>
          )}
        </div>
        <div className="pcan-price">
          <table className="table table-borderless">
            <tbody>
              <tr>
                <td className="price-total">Subtotal:</td>
                <td className="price-total2">₹ {calculateSubtotal()}</td>
              </tr>
            </tbody>
          </table>
          <center>
            <Link to="/checkout" className="detail-bot1">
              <button className="buynow">Buy It Now</button>
            </Link>
          </center>
        </div>
      </div>
    </div>
  );
};

export default OffcanvasCart;
