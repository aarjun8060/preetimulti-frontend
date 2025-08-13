import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import store from "./redux/store";
import AdminRoute from "./admin/admin.js";
import VendorRoute from "./vendor/vendor.js";
import Home from "./website/screens/Home.js";
import Login from "./website/screens/Login.js";
import Signup from "./website/screens/Signup.js";
import Checkout from "./website/screens/Checkout.js";
import Wishlist from "./website/screens/Wishlist.js";
import Profile from "./website/screens/Profile.js";
import Addres from "./website/screens/Addres.js";
import Editaddres from "./website/screens/Editaddres.js";
import Order from "./website/screens/Order.js";
import Vieworder from "./website/screens/Vieworder.js";
import Aboutus from "./website/screens/Aboutus.js";
import Forgot from "./website/screens/Forgot.js";
import Contact from "./website/screens/Contact.js";
import Privacy from "./website/screens/Privacy.js";
import Product from "./website/screens/Product.js";
import Singleproduct from "./website/screens/Singleproduct.js";
import Terms from "./website/screens/Terms.js";
import ScrollToTop from "./website/screens/ScrollToTop.js";
import Blog from "./website/screens/Blog.js";
import InnerBlog from "./website/screens/Innerblog.js";
import ChangePassword from "./website/screens/ChangePassword.js";

// Import Toast Component
import Toast from "./lib/Toast";  

const root = ReactDOM.createRoot(document.getElementById("root"));

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <Provider store={store}>
      <Router>
        <ScrollToTop />
        {/* Add Toast component here */}
        <Toast />  
        
        <Routes>
          <Route path='/admin/*' element={<AdminRoute />} />
          <Route path='/vendor/*' element={<VendorRoute />} />

          <Route
            path='/login'
            element={isAuthenticated ? <Navigate to="/" /> : <Login setIsAuthenticated={setIsAuthenticated} />}
          />
          <Route
            path='/signup'
            element={isAuthenticated ? <Navigate to="/" /> : <Signup setIsAuthenticated={setIsAuthenticated} />}
          />

          <Route exact path='/' element={<Home />} />
          <Route path='/product' element={<Product />} />
          <Route path='/product/:id' element={<Product />} />
          <Route path="/Singleproduct/:productId/:categoryId" element={<Singleproduct />} />
          <Route path='/aboutus' element={<Aboutus />} />
          <Route path='/forgot' element={<Forgot />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/privacy' element={<Privacy />} />
          <Route path='/terms' element={<Terms />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/innerblog' element={<InnerBlog />} />
          <Route path='/changepassword' element={<ChangePassword />} />

          {isAuthenticated ? (
            <>
              <Route path='/checkout' element={<Checkout />} />
              <Route path='/wishlist' element={<Wishlist />} />
              <Route path='/order' element={<Order />} />
              <Route path='/vieworder/:id' element={<Vieworder />} />
              <Route path='/profile' element={<Profile />} />
              <Route path='/Addres' element={<Addres />} />
              <Route path='/Editaddres/:id' element={<Editaddres />} />
            </>
          ) : (
            <Route path='/*' element={<Navigate to='/login' />} />
          )}
        </Routes>
      </Router>
    </Provider>
  );
}

root.render(<App />);
