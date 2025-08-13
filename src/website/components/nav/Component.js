import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { Link, useNavigate, useLocation } from "react-router-dom";
import "./component.css";
import OffcanvasCart from "../cart/Component";
import { useSelector } from "react-redux";
import logo from  "../../../asset/img/logo.svg";

const Component = () => {
  const cartCount = useSelector((state) => state.cart.cartCount);
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  // const [isDropdownOpen, setIsDropdownOpen] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  // const location = useLocation();

  const hideNavbar = () => setIsMenuActive(false);
  const toggleMenu = () => setIsMenuActive(!isMenuActive);
  const toggleCart = () => setIsCartOpen(!isCartOpen);
  // const toggleSearch = () => setIsSearchOpen(!isSearchOpen);
  const [searchQuery, setSearchQuery] = useState(""); // State for search query

  // const toggleDropdown = (menu) => {
  //   setIsDropdownOpen(isDropdownOpen === menu ? null : menu);
  // };
  useEffect(() => {
    const token = localStorage.getItem("userToken");
    setIsAuthenticated(!!token); // Converts token to boolean (true if exists, false if null)
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userToken");

    window.location.href = "/login";
  };
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/product?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery(""); // Clear search input after navigation
      setIsSearchOpen(false); // Close the search bar
    }
  };
  useEffect(() => {
    if (isCartOpen) {
      document.body.classList.add("dark-overlay");
    } else {
      document.body.classList.remove("dark-overlay");
    }
  }, [isCartOpen]);

  useEffect(() => {
    const resizeWindow = () => {
      if (window.innerWidth > 992 && isMenuActive) {
        toggleMenu();
      }
    };


    const closeMenuOnClickOutside = (e) => {
      if (!e.target.closest(".header") && isMenuActive) {
        setIsMenuActive(false);
      }
      if (!e.target.closest(".offcanvas-cart") && !e.target.closest(".cart-icon")) {
        setIsCartOpen(false);
      }
      if (!e.target.closest(".search-bar") && !e.target.closest(".search2-icon")) {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener("resize", resizeWindow);
    document.body.addEventListener("click", closeMenuOnClickOutside);
    return () => {
      window.removeEventListener("resize", resizeWindow);
      document.body.removeEventListener("click", closeMenuOnClickOutside);
    };
  }, [isMenuActive, isCartOpen, isSearchOpen]);

  // canvas





  return (
    <>
      <div id="tipp">
        <header className="header" id="header">
          <section className="wrapper2">
            <Link to="/" className="my_link">
              <div className="brand">
                {/* <h3 className="logo_stay">Logo</h3> */}
                <img src={"img/logo.svg"} alt="logo" placeholder="logo" />
              </div>
            </Link>
            {/* <Link to="/" className="my_link"> */}
            <div className="search-bar">
              <form onSubmit={handleSearch}>
                <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <button type="submit"><i className="ri-search-line"></i></button>
              </form>
              {/* <input type="text" placeholder="Search..." />
            <button><i className="ri-search-line"></i></button> */}
            </div>
            {/* </Link> */}

            <div className="right-icons">
              {/* <div className="icon search2-icon" onClick={toggleSearch}>
              <i className="ri-search-line"></i>
            </div> */}

              <div className="icon cart-icon" onClick={toggleCart}>
                <i className="ri-shopping-cart-2-line reltt"></i>
                <span className="inner-cart">{cartCount}</span>
              </div>
              {/* <div className="icon wishlist-icon">
            <Link to="/wishlist">
              <i className="ri-heart-line"></i>
            </Link>
            </div> */}

              <div className="burger" id="burger" onClick={toggleMenu}>
                <span className="burger-line"></span>
                <span className="burger-line"></span>
                <span className="burger-line"></span>
              </div>
            </div>

            {isMenuActive && <span className="overlay" onClick={toggleMenu}></span>}

            <nav className={`navbar ${isMenuActive ? "active" : ""}`} id="navbar">
              <ul className="menu" id="menu">
                <li className="menu-item acc-item"><Link to="/" className="menu-link">Home</Link></li>
                <li className="menu-item acc-item"><Link to="/aboutus" className="menu-link">About</Link></li>
                <li className="menu-item acc-item"><Link to="/product" className="menu-link">Product</Link></li>
                <li className="menu-item acc-item"><Link to="/contact" className="menu-link">Contact</Link></li>
                {/* <li className="menu-item menu-dropdown acc-item">
                <span className="menu-link" onClick={() => toggleDropdown("categories")}>Categories<i className="ri-arrow-down-s-line"></i></span>
                <ul className={`submenu ${isDropdownOpen === "categories" ? "open" : ""}`}>
                  <li className="submenu-item"><a href="#" className="submenu-link">Feature Link</a></li>
                  <li className="submenu-item"><a href="#" className="submenu-link">Feature Link</a></li>
                  <li className="submenu-item"><a href="#" className="submenu-link">Feature Link</a></li>
                  <li className="submenu-item"><a href="#" className="submenu-link">Feature Link</a></li>
                </ul>
              </li> */}

                <li className="menu-item dropdown01">
                  <button className="dropbtn01">Account
                    <i className="ri-arrow-down-s-line"></i>
                    {/* <i class="fa fa-caret-down"></i> */}
                  </button>
                  <div className="dropdown-content01">
                  {!isAuthenticated ? (
                      <>
                        <a className="we">
                          <Link to="/login" onClick={hideNavbar} className=" dop">
                            Log in
                          </Link>
                        </a>
                        <a className="we">
                          <Link to="/signup" onClick={hideNavbar} className=" dop">
                            Sign Up
                          </Link>
                        </a>
                      </>
                    ) : (
                      <>
                        <a className="we">
                          <Link to="/profile" onClick={hideNavbar} className=" dop">
                            Profile
                          </Link>
                        </a>
                        <a className="we">
                          <Link to="/order" onClick={hideNavbar} className=" dop">
                            Orders
                          </Link>
                        </a>
                        <a className="we">
                          <Link to="/addres" onClick={hideNavbar} className=" dop">
                            Address
                          </Link>
                        </a>
                        <a className="we">
                          <Link onClick={handleLogout} className=" dop">
                            Logout
                          </Link>
                        </a>
                      </>
                    )}
                  </div>
                </li>


              </ul>
            </nav>

            {isSearchOpen && (
              <></>
              // <div className="search-bar open">
              //   <form onSubmit={handleSearch}>
              //     <input
              //       type="text"
              //       placeholder="Search..."
              //       value={searchQuery}
              //       onChange={(e) => setSearchQuery(e.target.value)}
              //     />
              //     <button type="submit" className="search-button">
              //       <i className="ri-search-line"></i>
              //     </button>
              //   </form>
              // </div>
            )}

            <OffcanvasCart isCartOpen={isCartOpen} toggleCart={toggleCart} />
          </section>
        </header>
      </div>
      {/* 
      <div className="mobile-search-bar">
        <input type="text" placeholder="Search..." />
        <button><i className="ri-search-line"></i></button>
      </div> 
      */}

      <form onSubmit={handleSearch}>
      <div className="mobile-search-bar">
        <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <button type="submit"><i className="ri-search-line"></i></button>
      </div>
      </form>
    </>
  );
};

export default Component;
