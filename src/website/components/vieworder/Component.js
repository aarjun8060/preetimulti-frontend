import React, { useEffect, useState } from 'react';
import Productpage from "../productpage/Component.js";
import './component.css';
import API from '../../../lib/api.js';
import API_ENDPOINTS from '../../../lib/lib.js';
// import LazyImage from '../../../lib/LazyImage.js';
import { useParams } from 'react-router-dom';

const Component = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await API.post(API_ENDPOINTS.USER.ORDERVIEW, { order_id: id });
                console.log("API Response:", response.data);
                setOrder(response.data.data);
            } catch (error) {
                console.error("Error fetching orders:", error);
                setOrder(null);
            }
        };

        fetchOrders();
    }, []);

    return (
        <>
            <Productpage mainhead="All Orders" />
            <div id="vieworder">
                <div className="container">
                    <div className="cart-container">
                        {order ? (
                            <div className='row flex-res'>
                                {/* Order Details */}
                                <div className='col-lg-8'>
                                    <div className="cart-items">
                                        {order.products.map((item) => (
                                            <div className="cart-item" key={item._id}>
                                                <div className="product-image">
                                                    {/* <LazyImage
               src={
              product.images && product.images.length > 0
                ? `${API_ENDPOINTS.IMAGE_URL}${product.images[0]}` // Use the first image
                : `img/gft${(index % 3) + 1}.png` // Fallback default image
            } alt={product.name}
              fallback={`img/gft${(index % 3) + 1}.png`}
            /> */}
                                                    <img src={`${API_ENDPOINTS.IMAGE_URL}${item.product_id.images[0]}`} alt={item.product_id.name} />
                                                </div>
                                                <div className="product-details">
                                                    <h3>{item.product_id.name}</h3>
                                                    <p className='mb-0'>SKU: {item.product_id.sku}</p>
                                                    <div className="price-details">
                                                        <span className="mrp">Price per item: ₹{item.price_per_item}</span>
                                                        <span className="price-view">Subtotal: ₹{item.subtotal}</span>
                                                    </div>
                                                    <p><b>Quantity:</b> {item.quantity}</p>
                                                </div>
                                                <div className='dilevery-date'>
                                                    <p className='date1'>Status: {order.status}</p>
                                                    <p className='date1'>Ordered on: {new Date(order.createdAt).toDateString()}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* User & Delivery Details */}
                                <div className='col-lg-4'>
                                    <div className='addss_profile'>
                                        <h3 className='h3_head'>Delivery Address</h3>
                                        <hr className='line' />
                                        <p className='info1'><b>Address:</b> {order.delivery_address.address1}, {order.delivery_address.address2}</p>
                                        <p className='info1'><b>City:</b> {order.delivery_address.city}</p>
                                        <p className='info1'><b>State:</b> {order.delivery_address.state}</p>
                                        <p className='info1'><b>Country:</b> {order.delivery_address.country}</p>
                                        <p className='info1'><b>Postal Code:</b> {order.delivery_address.postal_code}</p>
                                        <p className='info1'><b>Mobile:</b> {order.delivery_address.mobile}</p>
                                        <hr />
                                        <h3 className='h3_head'>Order Summary</h3>
                                        <p className='info1'><b>Subtotal:</b> ₹{order.subtotalAmount}</p>
                                        <p className='info1'><b>Total:</b> ₹{order.totalAmount}</p>
                                        <p className='info1'><b>Discount:</b> ₹{order.discount}</p>
                                        <p className='info1'><b>Coupon Applied:</b> {order.coupon ? order.coupon : "None"}</p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p>Loading orders...</p>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Component;
