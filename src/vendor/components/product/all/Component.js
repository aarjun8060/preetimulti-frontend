import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from "../../../../lib/api"; // Use common API instance
import API_ENDPOINTS from '../../../../lib/lib';
import "./component.css";

const Component = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]); // Add filtered products state
  const [searchTerm, setSearchTerm] = useState(""); // State for search input
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const displayedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage, 
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Fetch products from API
  useEffect(() => {
    API.post(API_ENDPOINTS.VENDOR.PRODUCTS_ALL)
      .then(response => {
        setProducts(response.data.data);
        setFilteredProducts(response.data.data); // Initialize filtered list
      })
      .catch(error => console.error('Error fetching products:', error));
  }, []);

  // Handle search functionality
  const handleSearch = (e) => {
    const searchValue = e.target.value.toLowerCase();
    setSearchTerm(searchValue);
    setCurrentPage(1); // Reset to first page

    if (searchValue === "") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product => 
        product?.name.toLowerCase().includes(searchValue) ||
        product.categoryId?.name.toLowerCase().includes(searchValue) ||
        product.sku.toLowerCase().includes(searchValue) ||
        product.slug.toLowerCase().includes(searchValue)
      );
      setFilteredProducts(filtered);
    }
  };
  const handleDelete = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }
  
    try {
      await API.post(API_ENDPOINTS.VENDOR.PRODUCT_DELETE, { id: productId });
      alert("Product deleted successfully!");

      // Refresh product list after deletion
      setFilteredProducts((prevProducts) => 
        prevProducts.filter((product) => product._id !== productId)
      );
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product.");
    }
  };

  return (
    <>
      <div id='allproduct'>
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
              <p className="admin-credit_head2">Products</p>
            </div>

            <div className='admin-reportone_search'>
              <form onSubmit={(e) => e.preventDefault()}>
                <center>
                  <div className="admin-fsearch-container">
                    <input 
                      type="text" 
                      className="admin-fsearch-input" 
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={handleSearch} // Call search function
                    />
                    <span className="admin-fsearch-icon">
                      <button type="submit" className='admin-srch'>
                        <i className="ri-search-line admin-fsrch_icn"></i>
                      </button>
                    </span>
                  </div>
                </center>
              </form>

              <Link to="/vendor/add-product">
                <div className='admin-a_buton'>
                  <div className="admin-Add_icon">
                    <i className="ri-add-line"></i>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Table displaying products */}
        <div className='admin-credit_table'>
          <div className='admin-tabl'>
            <div className='table-responsive'>
              <table className="table table-bordered">
                <thead>
                  <tr className='admin-m_ain'>
                    <th>SNO</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Actual Price</th>
                    <th>Confirm Price</th>
                    <th>SKU</th>
                    <th>Slug</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedProducts.length > 0 ? (
                    displayedProducts.map((product, index) => (
                      <tr key={index}>
                      <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                        <td>{product?.name}</td>
                        <td>{product.categoryId?.name}</td>
                        <td>{product.actual_price}</td>
                        <td>{product.confirm_price}</td>
                        <td>{product.sku}</td>
                        <td>{product.slug}</td>
                        <td>
                          <div className="admin-report_editdlt">
                            <Link to={`/vendor/edit-product/${product._id}`}>
                              <button className="admin-reportedit_icon">
                                <i className="ri-pencil-line"></i>
                              </button>
                            </Link>
                            <button className="admin-reportdlt_icon" onClick={() => handleDelete(product._id)}>
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center">No products found.</td>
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
