import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { FaEye } from "react-icons/fa"; // Importing Eye Icon
import Productpage from "../productpage/Component.js";
import Footer from "../footer/Component.js";
import "./component.css";
import API from "../../../lib/api.js";
import API_ENDPOINTS from "../../../lib/lib.js";

const Component = () => {
  const [order, setOrder] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await API.post(API_ENDPOINTS.USER.ORDERALL);
        console.log("API Response:", response.data); // Debugging

        if (Array.isArray(response.data.data)) {
          setOrder(response.data.data);
        } else {
          setOrder([]); // Ensure it's always an array
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
        setOrder([]); // Fallback to an empty array
      }
    };

    fetchOrders();
  }, []);

  console.log("Orders:", order);

  const totalPurchased = Array.isArray(order) && order.length > 0
    ? order.reduce((sum, item) => sum + (item.totalAmount || 0), 0) 
    : 0;

  return (
    <>
      <Productpage mainhead="All Oredes"/>
      <div className="container my-top" id="checkout">
        <div className="table-responsive">
          <table className="table table-light my_table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Order Id</th>
                <th>Name</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Date</th>
                <th>Total</th>
                <th>View Order</th> {/* 🔹 New Column for View Order */}
              </tr>
            </thead>
            <tbody>
              {order.length > 0 ? (
                order.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>

                    <td>{item.order_id}</td>

                    <td>
                      {item.products?.map((prod) => (
                        <div key={prod._id}>{prod.product_id?.name || "N/A"}</div>
                      ))}
                    </td>

                    <td>
                      {item.products?.map((prod) => (
                        <div key={prod._id}>{prod.quantity || 0}</div>
                      ))}
                    </td>

                    <td>
                      <span className={item.status?.toLowerCase() || "unknown"}>
                        {item.status || "Unknown"}
                      </span>
                    </td>

                    <td>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "N/A"}</td>

                    <td>{item.totalAmount ? `${item.totalAmount}/-` : "N/A"}</td>

                    <td className="text-center">
                      <Link to={`/vieworder/${item.order_id}`} className="text-dark">
                        <FaEye size={20} />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">
                    No orders found
                  </td>
                </tr>
              )}

              <tr>
                <td colSpan={6} className="fw-bold text-end">Total</td>
                <td className="fw-bold">{totalPurchased}/-</td>
                <td></td> {/* Empty column for alignment */}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Component;
