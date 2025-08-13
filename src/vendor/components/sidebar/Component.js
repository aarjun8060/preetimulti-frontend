import React, { useState, useEffect,useRef } from 'react';
import { Link, useLocation } from "react-router-dom";
import './component.css';

const Component = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const sidebarRef = useRef(null);
  const location = useLocation(); // Get the current route

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 990) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target) && windowWidth <= 990) {
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [windowWidth]);

  const toggleSidebar = () => {
    setSidebarOpen(prevState => !prevState);
  };

  const toggleDropdown = () => {
    setDropdownOpen(prevState => !prevState);
  };

  const closeSidebar = () => {
    if (windowWidth <= 990) {
      setSidebarOpen(false);
    }
  };

  const handleLogout = async () => {
    try {
        // Remove token & authentication status
        localStorage.removeItem("isAuthenticated");
        localStorage.removeItem("vendorToken");

        // Force a page reload to apply interceptor changes
        window.location.href = "/vendor/login"; 
    } catch (error) {
        console.error("Logout Error:", error);
    }
};

  return (
    <>
      <div>
        <div className="logo-flx">
          <div className="logo-flx1">
            <h2 style={{ color: '#0052CC' }}>Vendor</h2>
          </div>
          <div id="hamburger" className="logoFlx2">
            <span
              className="hamburger"
              style={{ fontSize: '30px', cursor: 'pointer' }}
              onClick={toggleSidebar}
            >
              <i className="ri-menu-3-line"></i>
            </span>
          </div>
        </div>

        <div
          id="mySidenav"
          className="sidenav"
          ref={sidebarRef}
          style={{ width: sidebarOpen ? (windowWidth > 990 ? '16.7%' : '80%') : '0' }}
        >
          <a href="javascript:void(0)" className="closebtn" onClick={toggleSidebar}>&times;</a>
          <div className="desk-flx">
            <h2 className='admin-top'>Vendor</h2>
          </div>

          <div className="topMargin">
            <Link to="/vendor/dashboard" className={`pages ${location.pathname === "/vendor/dashboard" ? "active" : ""}`} onClick={closeSidebar}>
              <i className="ri-home-4-line"></i> Dashboard
            </Link>
           
           
            
            <Link to="/vendor/category" className={`pages ${location.pathname === "/vendor/category" ? "active" : ""}`} onClick={closeSidebar}>
              <i className="ri-box-3-line"></i> Category
            </Link>
            <Link to="/vendor/product" className={`pages ${location.pathname === "/vendor/product" ? "active" : ""}`} onClick={closeSidebar}>
              <i className="ri-product-hunt-line"></i> Product
            </Link>
            <Link to="/vendor/coupon" className={`pages ${location.pathname === "/vendor/coupon" ? "active" : ""}`} onClick={closeSidebar}>
              <i class="ri-coupon-line"></i> Coupon
            </Link>
            <Link to="/vendor/allorder" className={`pages ${location.pathname === "/vendor/allorder" ? "active" : ""}`} onClick={closeSidebar}>
              <i className="ri-qr-code-line"></i> Order
            </Link>

            <div className="top-marginn12">
              <a className="sidebar_flx" id="pages" onClick={toggleDropdown}>
                <div className="menu_txt">
                  <i className="ri-settings-3-line"></i> Settings
                </div>
                <div className="maenuDroparrow">
                  <i className="ri-arrow-down-s-line down_arow"></i>
                </div>
              </a>
              {dropdownOpen && (
                <div className="dropdown-menu show">
                <Link to="/vendor/changePassword" className={`pages ${location.pathname === "/vendor/changePassword" ? "active" : ""}`} onClick={closeSidebar}><i className="ri-arrow-right-s-line"></i> Change Password</Link>
                  <a href="#" className="pages" onClick={handleLogout}>
    <i className="ri-arrow-right-s-line"></i> Log Out
</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Component;
