import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../../../../lib/api';
import API_ENDPOINTS from '../../../../lib/lib';
import "./component.css";

const Component = () => {
  const [vendors, setVendors] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState(""); // Search state

  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.VENDORS_ALL)
      .then(response => {
        setVendors(response.data.data);
      })
      .catch(error => console.error('Error fetching Vendor:', error));
  }, []);

  const handleDelete = async (vendorId) => {
    if (!window.confirm("Are you sure you want to delete this vendor?")) {
      return;
    }
    try {
      await API.post(API_ENDPOINTS.ADMIN.VENDOR_DELETE, { id: vendorId });
      alert("Vendor deleted successfully!");
      setVendors(prevVendors => prevVendors.filter(vendor => vendor._id !== vendorId));
    } catch (error) {
      console.error("Error deleting vendor:", error);
      alert("Failed to delete vendor.");
    }
  };

  // **Filter vendors based on search query**
  const filteredVendors = vendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vendor.storeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vendor.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vendor.phone.includes(searchQuery) // If searching by phone
  );

  // **Pagination Logic**
  const totalPages = Math.ceil(filteredVendors.length / itemsPerPage);
  const displayedVendors = filteredVendors.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <>
      <div id='allvendor'>
        <div className='container'>
          <a href="/admin/dashboard">
            <div className="admin-myback_bot">
              <button className="admin-back">
                <i className="ri-arrow-left-s-line admin-lefticon"></i> Go Back
              </button>
            </div>
          </a>

          <div className='admin-reportone_flx mt-3'>
            <div className='admin-filterData'>
              <p className="admin-credit_head2">Vendors</p>
            </div>

            {/* SEARCH BAR */}
            <div className='admin-reportone_search'>
              <form action="#">
                <center>
                  <div className="admin-fsearch-container">
                    <input
                      type="text"
                      className="admin-fsearch-input"
                      placeholder="Search by name, store, email, phone..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <span className="admin-fsearch-icon">
                      <button type="button" className='admin-srch'>
                        <i className="ri-search-line admin-fsrch_icn"></i>
                      </button>
                    </span>
                  </div>
                </center>
              </form>

              <Link to="/admin/add-vendor">
                <div className='admin-a_buton'>
                  <div className="admin-Add_icon">
                    <i className="ri-add-line"></i>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className='admin-credit_table'>
          <div className='admin-tabl'>
            <div className='table-responsive'>
              <table className="table table-bordered">
                <thead>
                  <tr className='admin-m_ain'>
                    <th>Sr. no.</th>
                    <th>Name</th>
                    <th>Store Name</th>
                    <th>Upi Id</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedVendors.length > 0 ? (
                    displayedVendors.map((vendor, index) => (
                      <tr key={vendor._id}>
                        <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                        <td>{vendor.name}</td>
                        <td>{vendor.storeName}</td>
                        <td>{vendor.upiCode}</td>
                        <td>{vendor.email}</td>
                        <td>{vendor.phone}</td>
                        <td>
                          <div className="admin-report_editdlt">
                            <Link to={`/admin/edit-vendor/${vendor._id}`}>
                              <button className="admin-reportedit_icon">
                                <i className="ri-pencil-line"></i>
                              </button>
                            </Link>
                            <button className="admin-reportdlt_icon" onClick={() => handleDelete(vendor._id)}>
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center">No vendors found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination & Items Per Page */}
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
                      <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>
                        &laquo;
                      </button>
                    </li>
                    {Array.from({ length: totalPages }, (_, i) => (
                      <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                        <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                          {i + 1}
                        </button>
                      </li>
                    ))}
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>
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
