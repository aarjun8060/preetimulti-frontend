import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../../../../lib/api"; // Use common API instance
import API_ENDPOINTS from "../../../../lib/lib";
import "./component.css";

const Component = () => {
  const [banners, setBanners] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Fetch banners from API
  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.BANNERS_ALL)
      .then((response) => {
        setBanners(response.data.data); // Ensure API returns an array of objects with 'name' and 'image'
      })
      .catch((error) => console.error("Error fetching banners:", error));
  }, []);

  // Handle search
  const filteredBanners = banners.filter((banner) =>
    banner.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredBanners.length / itemsPerPage);
  const displayedBanners = filteredBanners.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  const handleDelete = async (bannerId) => {
    if (!window.confirm("Are you sure you want to delete this banner?")) {
      return;
    }

    try {
      await API.post(API_ENDPOINTS.ADMIN.BANNER_DELETE, { id: bannerId });
      alert("Banner deleted successfully!");

      // Refresh banner list after deletion
      setBanners((prevBanners) =>
        prevBanners.filter((banner) => banner._id !== bannerId)
      );
    } catch (error) {
      console.error("Error deleting banner:", error);
      alert("Failed to delete banner.");
    }
  };

  return (
    <>
      <div id="allbanner">
        <div className="container">
          <Link to="/admin/dashboard">
            <div className="admin-myback_bot">
              <button className="admin-back">
                <i className="ri-arrow-left-s-line admin-lefticon"></i> Go Back
              </button>
            </div>
          </Link>

          <div className="admin-reportone_flx mt-3">
            <div className="admin-filterData">
              <p className="admin-credit_head2">Banners</p>
            </div>

            <div className="admin-reportone_search">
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
                      <button type="submit" className="admin-srch">
                        <i className="ri-search-line admin-fsrch_icn"></i>
                      </button>
                    </span>
                  </div>
                </center>
              </form>

              <Link to="/admin/add-banner">
                <div className="admin-a_buton">
                  <div className="admin-Add_icon">
                    <i className="ri-add-line"></i>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Table displaying banners */}
        <div className="admin-credit_table">
          <div className="admin-tabl">
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr className="admin-m_ain">
                    <th>SNO</th>
                    <th>Name</th>
                    <th>Image</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedBanners.length > 0 ? (
                    displayedBanners.map((banner, index) => (
                      <tr key={banner._id}>
                        <td>{index + 1}</td>
                        <td>{banner.name}</td>
                        <td>
                          <img
                            src={`${API_ENDPOINTS.IMAGE_URL}${banner.image}`}
                            alt={banner.name}
                            className="admin-report_profile"
                            style={{ width: "50px", height: "50px", objectFit: "cover" }}
                          />
                        </td>
                        <td>
                          <div className="admin-report_editdlt">
                            <Link to={`/admin/edit-banner/${banner._id}`}>
                              <button className="admin-reportedit_icon">
                                <i className="ri-pencil-line"></i>
                              </button>
                            </Link>
                            <button
                              className="admin-reportdlt_icon"
                              onClick={() => handleDelete(banner._id)}
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No banners found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination and Items per Page */}
            <div className="admin-under_filters">
              <div className="admin-under_head">
                <p className="admin-items1 mb-0">
                  Items per page:{" "}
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
              <div className="under_pagination">
                <nav aria-label="Page navigation">
                  <ul className="pagination mb-0">
                    <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                      <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                        &laquo;
                      </button>
                    </li>
                    {Array.from({ length: totalPages }, (_, i) => (
                      <li key={i} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                        <button className="page-link" onClick={() => handlePageChange(i + 1)}>
                          {i + 1}
                        </button>
                      </li>
                    ))}
                    <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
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
};

export default Component;
