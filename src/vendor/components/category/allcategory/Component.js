import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from "../../../../lib/api"; // Use common API instance
import API_ENDPOINTS from '../../../../lib/lib';
import "./component.css";

const Component = () => {
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState(""); // State for search input

  // Fetch categories from API
  useEffect(() => {
    API.post(API_ENDPOINTS.VENDOR.CATEGORYALL)
      .then(response => {
        setCategories(response.data.data);
      })
      .catch(error => console.error('Error fetching categories:', error));
  }, []);

  // Handle search input
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset pagination on new search
  };

  // Filter categories based on search input
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);
  const displayedCategories = filteredCategories.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Delete category function
  const handleDelete = async (categoryId) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await API.post(API_ENDPOINTS.VENDOR.CATEGORY_DELETE, { id: categoryId });
      alert("Category deleted successfully!");

      // Refresh category list after deletion
      setCategories(prevCategories => prevCategories.filter(category => category._id !== categoryId));
    } catch (error) {
      console.error("Error deleting category:", error);
      alert("Failed to delete category.");
    }
  };

  return (
    <>
      <div id="allcategory">
        <div className='container'>
          <a href="/vendor/dashboard">
            <div className="admin-myback_bot">
              <button className="admin-back">
                <i className="ri-arrow-left-s-line admin-lefticon"></i> Go Back
              </button>
            </div>
          </a>

          <div className='admin-reportone_flx mt-3'>
            <div className='admin-filterData'>
              <p className="admin-credit_head2">Categories</p>
            </div>

            <div className='admin-reportone_search'>
              <center>
                <div className="admin-fsearch-container">
                  <input 
                    type="text" 
                    className="admin-fsearch-input" 
                    placeholder="Search..." 
                    value={searchTerm} 
                    onChange={handleSearch} // Added onChange handler
                  />
                  <span className="admin-fsearch-icon">
                    <button type="button" className='admin-srch'>
                      <i className="ri-search-line admin-fsrch_icn"></i>
                    </button>
                  </span>
                </div>
              </center>

              <Link to="/vendor/add-category">
                <div className='admin-a_buton'>
                  <div className="admin-Add_icon">
                    <i className="ri-add-line"></i>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Table displaying categories */}
        <div className='admin-credit_table'>
          <div className='admin-tabl'>
            <div className='table-responsive'>
              <table className="table table-bordered">
                <thead>
                  <tr className='admin-m_ain'>
                    <th>SNO</th>
                    <th>Name</th>
                    <th>Image</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedCategories.length > 0 ? (
                    displayedCategories.map((category, index) => (
                      <tr key={index}>
                        <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                        <td>{category.name}</td>
                        <td>
                          <img 
                            src={`${API_ENDPOINTS.IMAGE_URL}${category.image}`} 
                            alt={category.name} 
                            className='admin-report_profile' 
                            style={{ width: "50px", height: "50px", objectFit: "cover" }} 
                          />
                        </td>
                        <td>
                          <div className="admin-report_editdlt">
                            <Link to={`/vendor/edit-category/${category._id}`}>
                              <button className="admin-reportedit_icon">
                                <i className="ri-pencil-line"></i>
                              </button>
                            </Link>
                            <button className="admin-reportdlt_icon" onClick={() => handleDelete(category._id)}>
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">No categories found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination & Items per Page */}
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
