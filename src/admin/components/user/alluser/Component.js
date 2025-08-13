import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API from '../../../../lib/api';
import API_ENDPOINTS from '../../../../lib/lib';
import "./component.css";

const Component = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.USERS_ALL)
      .then(response => {
        setUsers(response.data.data);
      })
      .catch(error => console.error('Error fetching users:', error));
  }, []);

  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await API.post(API_ENDPOINTS.ADMIN.USER_DELETE, { id: userId });
      alert("User deleted successfully!");
      setUsers(prevUsers => prevUsers.filter(user => user._id !== userId));
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user.");
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value.toLowerCase());
    setCurrentPage(1); // Reset to first page on search
  };

  // Filter users based on search term
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm) || 
    user.email.toLowerCase().includes(searchTerm) ||
    user.phone.includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const displayedUsers = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div id="alluser">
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
            <p className="admin-credit_head2">Users</p>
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
            <Link to="/admin/add-user">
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
        <div className='admin-tabl '>
          <div className='table-responsive '>
            <table className="table table-bordered">
              <thead>
                <tr className='admin-m_ain'>
                  <th>Sr. no.</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {displayedUsers.length > 0 ? (
                  displayedUsers.map((user, index) => (
                    <tr key={user._id}>
                      <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>
                        <div className="admin-report_editdlt">
                          <Link to={`/admin/edit-user/${user._id}`}>
                            <button className="admin-reportedit_icon">
                              <i className="ri-pencil-line"></i>
                            </button>
                          </Link>
                          <button className="admin-reportdlt_icon" onClick={() => handleDelete(user._id)}>
                            <i className="ri-delete-bin-line"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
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
      </div>
    </div>
  );
}

export default Component;
