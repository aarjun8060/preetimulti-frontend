import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../../../../lib/api';
import API_ENDPOINTS from '../../../../lib/lib';
import "./component.css";

const Component = () => {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.ORDER_VIEW)
      .then(response => {
          setOrders(response.data.data);
          console.log("orders",orders);
      })
      .catch(error => console.error('Error fetching Orders:', error));
  }, []);

  const handleDelete = async (orderId) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    try {
      await API.post(API_ENDPOINTS.ADMIN.ORDER_DELETE, { id: orderId });
      alert("Order deleted successfully!");
      setOrders(prevOrders => prevOrders.filter(order => order._id !== orderId));
    } catch (error) {
      console.error("Error deleting order:", error);
      alert("Failed to delete order.");
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      // Send API request to update order status
      const response = await API.post(API_ENDPOINTS.ADMIN.ORDER_STATUSCHANGE, { 
        id: orderId, 
        status: newStatus 
      });
  
      if (response.status === 200) {
        // Update UI only if the request is successful
        setOrders(orders.map(order =>
          order._id === orderId ? { ...order, status: newStatus } : order
        ));
        alert("Order status updated successfully!");
      } else {
        alert("Failed to update order status.");
      }
    } catch (error) {
      console.error("Error updating order status:", error);
      alert("Error updating order status. Please try again.");
    }
  };
  

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value.toLowerCase());
    setCurrentPage(1);
  };
// console.log("orders",orders);
const filteredOrders = orders.filter(order => {
    if (!order.user_id) return false; // Skip orders without user_id
  
    const orderId = order.order_id ? order.order_id.toLowerCase() : "";
    const userName = order.user_id?.name?.toLowerCase() || "";
    // console.log('userName',userName);
    const userEmail = order.user_id.email?.toLowerCase() || "";
    const userPhone = order.user_id.phone || "";
  
    return (
      orderId.includes(searchTerm) ||
      userName.includes(searchTerm) ||
      userEmail.includes(searchTerm) ||
      userPhone.includes(searchTerm)
    );
  });
  
  

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const displayedOrders = filteredOrders.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
console.log("displayedOrders",displayedOrders);
  return (
    <div id="allorders">
      <div className='container'>
        <Link to="/admin/dashboard">
        <div className="admin-myback_bot">
          <button className="admin-back">
            <i className="ri-arrow-left-s-line admin-lefticon"></i> Go Back
          </button>
          </div>
        </Link>

        <div className='admin-reportone_flx mt-3'>
        <div className='admin-filterData'>
          <p className="admin-credit_head2">Orders</p>
          </div>
          <div className='admin-reportone_search'>
            <form action="#" onSubmit={(e) => e.preventDefault()}>
              <center>
                <div className="admin-fsearch-container">
                  <input 
                    type="text" 
                    className="admin-fsearch-input" 
                    placeholder="Search..." 
                    value={searchTerm} 
                    onChange={handleSearchChange}
                  />
                  <span className="admin-fsearch-icon">
                    <button type="submit" className='admin-srch'>
                      <i className="ri-search-line admin-fsrch_icn"></i>
                    </button>
                  </span>
                </div>
              </center>
            </form>
          </div>
        </div>
      </div>

      <div className='admin-credit_table'>
      <div className='admin-tabl '>
        <div className='table-responsive'>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>S. No</th>
                <th>Order ID</th>
                <th>User Details</th>
                <th>Products</th>
                <th>Amount Paid</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
            {displayedOrders.length > 0 ? (
  displayedOrders.map((order, index) => (
    <tr key={order._id}>
      <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
      <td>{order.order_id}</td>
      <td>
        <strong>Name:</strong> {order.user_id.name} <br />
        <strong>Email:</strong> {order.user_id.email} <br />
        <strong>Mobile:</strong> {order.user_id.phone} <br />
        {/* <strong>Address:</strong> {order.delivery_address.address1}, {order.delivery_address.address2}, {order.delivery_address.city}, {order.delivery_address.state}, {order.delivery_address.country}, {order.delivery_address.postal_code} <br /> */}
        <strong>Address:</strong> {order.delivery_address.address1}, <br /> {order.delivery_address.address2}, <br /> {order.delivery_address.city}, {order.delivery_address.state}, {order.delivery_address.country}, {order.delivery_address.postal_code} <br />
        <strong>Type:</strong> {order.delivery_address.type}
      </td>
      <td>
        {order.products.map((product, idx) => (
          <div key={idx} className="product-item">
            <strong>Name:</strong> {product.product_id ? product.product_id.name : "N/A"} <br />
            <strong>Actual Price:</strong>₹ {product.product_id ? product.product_id.actual_price : "N/A"} <br />
            <strong>Confirmed Price:</strong>₹ {product.product_id ? product.product_id.confirm_price : "N/A"} <br />
            <strong>SKU:</strong> {product.product_id ? product.product_id.sku : "N/A"} <br />
            <strong>Quantity:</strong> {product.quantity} <br />
            <td>
  {product.status && (
    <>
      <strong>Order Status:</strong> {product.status}
    </>
  )}
</td>
            <button 
                        className="view-icon admin-reportedit_icon" 
                        onClick={() => openModal(product.product_id)}
                      >
                        <i className="ri-eye-line"></i>
                      </button>
            <hr />
          </div>
        ))}
      </td>
      <td>₹{order.totalAmount}</td>
      <td>
        <select 
          value={order.status} 
          onChange={(e) => handleStatusChange(order._id, e.target.value)}
          className="form-select"
        >
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Completed">Completed</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </td>
      <td>
        <button className="delete-icon admin-reportedit_icon" onClick={() => handleDelete(order._id)}>
          <i className="ri-delete-bin-line"></i>
        </button>
      </td>
    </tr>
  ))
) : (
  <tr>
    <td colSpan="7" className="text-center">No orders found.</td>
  </tr>
)}

            </tbody>
          </table>
        </div>
        </div>

        {/* Pagination Controls */}
        <div className='admin-under_filters'>
            <div className='admin-under_head'>
              <p className='admin-items1 mb-0'>
                Items per page: 
                <select
                  value={itemsPerPage}
                  onChange={(e) => setItemsPerPage(Number(e.target.value))}
                  className="form-select"
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                </select>
              </p>
            </div>
            <div className='under_pagination'>
              <nav aria-label="Page navigation">
                <ul className="pagination mb-0">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                      &laquo;
                    </button>
                  </li>
                  {Array.from({ length: totalPages }, (_, i) => (
                    <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                      <button className="page-link" onClick={() => handlePageChange(i + 1)}>
                        {i + 1}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                      &raquo;
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>

      </div>

      {/* Product Modal */}
      {isModalOpen && selectedProduct && (
        <div className="modal fade show" id="edit-report" style={{ display: 'block' }}>
          
          <div className="modal-dialog modal-md">
            <div className="modal-content">
              <div className="modal-header">
                <h4 className="modal-title">Product Details</h4>
                <button type="button" className="btn-close" onClick={() => setIsModalOpen(false)}></button>
              </div>
              <div className="modal-body">
                <div className="container">
                  {selectedProduct.images?.length > 0 && (
                    <img 
                      src={`${API_ENDPOINTS.IMAGE_URL}${selectedProduct.images[0]}`} 
                      alt={selectedProduct.name} 
                      style={{ width: "100%", maxHeight: "200px", objectFit: "cover", borderRadius: "8px" }}
                    />
                  )}
                  <p className='mt-3'><strong>Name:</strong> {selectedProduct.name}</p>
                  <p><strong>Confirmed Price:</strong> {selectedProduct.confirm_price}</p>
                  <p><strong>Actual Price:</strong> {selectedProduct.actual_price}</p>
                  <p><strong>SKU:</strong> {selectedProduct.sku}</p>
                  <p><strong>Weight:</strong> {selectedProduct.weight} kg</p>
                  <p><strong>Short Description:</strong> {selectedProduct.short_description}</p>
                  <p><strong>Long Description:</strong> <span dangerouslySetInnerHTML={{ __html: selectedProduct.long_description }} /></p>
                  <p><strong>Tags:</strong> {selectedProduct.tags.join(", ")}</p>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="profile-save_bot1" onClick={() => setIsModalOpen(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Component;
