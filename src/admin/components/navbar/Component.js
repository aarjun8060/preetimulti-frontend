import { useState, useEffect } from 'react';
import './component.css';
import { Link,useLocation } from 'react-router-dom';
import Avtar from '../../../asset/img/avtar.jpg';
import API from '../../../lib/api';
import API_ENDPOINTS from '../../../lib/lib';

const Component = () => {
  const location=useLocation();
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };
  const callNow = () => {
    window.location.href = `tel:${9632587410}`;
  };
  const handleLogout = async () => {
    try {
        // Remove token & authentication status
        localStorage.removeItem("isAuthenticated");
        localStorage.removeItem("adminToken");

        // Force a page reload to apply interceptor changes
        window.location.href = "/admin/login"; 
    } catch (error) {
        console.error("Logout Error:", error);
    }
};

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest("dropbtn")) {
        setDropdownVisible(false);
      }
    };

    window.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div className="container1">
      <form className="navbarForm" action="#">
        <div className="search-container">
          {/* <input type="text" className="search-input" placeholder="Search..." />
          <i className="ri-search-line search-icon"></i> */}
        </div>
      </form>
      <div className="icons">
        {/* <a className="qq"><i className="ri-notification-line not_icon "></i></a> */}
        {/* <a className="qq"><i className="ri-settings-4-line not_icon "></i></a> */}
        <div className="dropdown">
          <img src={Avtar} onclick="myFunction()" className="img-fluid user1 drop1" />
          <div id="myDropdown" className="dropdown-content">

            {/* <a href="#home">Profile</a> */}
            <Link to="/admin/changePassword" style={{width:"180px"}} className={`pages ${location.pathname === "/admin/changePassword" ? "active" : ""}`}> Change Password</Link>
            <a href="#contact"  onClick={handleLogout}>Log Out</a>
          </div>
        </div>


      </div>

    </div>
  );
};

export default Component;
