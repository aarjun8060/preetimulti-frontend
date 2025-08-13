import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from "../../../../lib/api"; // Use common API instance
import API_ENDPOINTS from '../../../../lib/lib';
import "./component.css";

const Component = () => {
  const [homePageProducts, setHomePageProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState(""); // New state for search

  // Fetch home page products from API
  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.HOMEPRODUCTS_ALL)
      .then(response => {
        setHomePageProducts(response.data.data); 
      })
      .catch(error => console.error('Error fetching home page products:', error));
  }, []);

  // Filter products based on search term
  const filteredProducts = homePageProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const displayedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };
  const handleDelete = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this home page product?")) {
      return;
    }

    try {
      await API.post(API_ENDPOINTS.ADMIN.HOMEPRODUCT_DELETE, { id: productId });
      alert("Home page product deleted successfully!");

      // Refresh product list after deletion
      setHomePageProducts(prevProducts =>
        prevProducts.filter(product => product._id !== productId)
      );
    } catch (error) {
      console.error("Error deleting home page product:", error);
      alert("Failed to delete home page product.");
    }
  };

  return (
    <>
      <div id="allHomePageProducts">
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
              <p className="admin-credit_head2">Home Page Products</p>
            </div>

            {/* Search Bar */}
            <div className="admin-reportone_search">
              <input 
                type="text" 
                placeholder="Search product..." 
                className="form-control" 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)}
              />
               <Link to="/admin/add-homepage-product">
                <div className='admin-a_buton'>
                  <div className="admin-Add_icon">
                    <i className="ri-add-line"></i>
                  </div>
                </div>
              </Link>
            </div>
           

           
          </div>
        </div>

        {/* Table displaying home page products */}
        <div className='admin-credit_table'>
          <div className='admin-tabl'>
            <div className='table-responsive'>
              <table className="table table-bordered">
                <thead>
                  <tr className='admin-m_ain'>
                    <th>SNO</th>
                    <th>Name</th>
                    <th>Product Name</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedProducts.length > 0 ? (
                    displayedProducts.map((product, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{product.name}</td>
                        <td>
                          {product.productIds.length > 0 ? (
                            <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                              {product.productIds.map((prod, i) => (
                                <li key={i}>{i + 1}. {prod.name}</li>
                              ))}
                            </ul>
                          ) : (
                            "No Products"
                          )}
                        </td>
                        <td>
                          <div className="admin-report_editdlt">
                            <Link to={`/admin/edit-homepage-product/${product._id}`}>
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
                      <td colSpan="4" className="text-center">No home page products found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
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
