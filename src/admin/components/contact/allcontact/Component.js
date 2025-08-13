import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../../../../lib/api';
import API_ENDPOINTS from '../../../../lib/lib';
import "./component.css";

const Component = () => {
  const [coupons, setCoupons] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState(""); // Added search state

  // Fetch coupons from API
  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.CONTACT_ALL)
      .then(response => {
        setCoupons(response.data.data);
      })
      .catch(error => console.error('Error fetching contact:', error));
  }, []);

  // Filter coupons based on search query
  const filteredCoupons = coupons.filter(coupon =>
    coupon.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredCoupons.length / itemsPerPage);
  const displayedCoupons = filteredCoupons.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleDelete = async (couponId) => {
    if (!window.confirm("Are you sure you want to delete this contact data?")) {
      return;
    }

    try {
      await API.post(API_ENDPOINTS.ADMIN.CONTACT_DELETE, { id: couponId });
      alert("Contact deleted successfully!");
      setCoupons((prevCoupons) => prevCoupons.filter((coupon) => coupon._id !== couponId));
    } catch (error) {
      console.error("Error deleting contact:", error);
      alert("Failed to delete contact.");
    }
  };

  return (
    <>
      <div id="allcoupon">
        <div className='container'>
          <a href="/admin/dashboard">
            <div className="admin-myback_bot">
              <button className="admin-back"><i className="ri-arrow-left-s-line admin-lefticon"></i>  Go Back</button>
            </div>
          </a>
          <div className='admin-reportone_flx mt-3'>
            <div className='admin-filterData'>
              <p className="admin-credit_head2">Contact</p>
            </div>
            <div className='admin-reportone_search'>
              <form onSubmit={(e) => e.preventDefault()}>
                <center>
                  <div className="admin-fsearch-container">
                    <input 
                      type="text" 
                      className="admin-fsearch-input" 
                      placeholder="Search by contact code..." 
                      value={searchQuery} 
                      onChange={(e) => setSearchQuery(e.target.value)}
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
            <div className='table-responsive '>
              <table className="table table-bordered">
                <thead>
                  <tr className='admin-m_ain'>
                    <th>Sr. no.</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Description</th>
                    <th>Insert Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedCoupons.length > 0 ? (
                    displayedCoupons.map((contact, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{contact.name}</td>
                        <td>{contact.email}</td>
                        <td>{contact.phone}</td>
                        <td>{contact.description}</td>
                        {/* <td>{contact.createdAt}</td> */}
                        <td>{new Date(contact.createdAt).toLocaleDateString('en-GB')}</td>
                        <td>
                          <div className="admin-report_editdlt">
                            <button className="admin-reportdlt_icon" onClick={() => handleDelete(contact._id)}>
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="text-center">No contact found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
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
        </div>
      </div>
    </>
  );
}

export default Component;
