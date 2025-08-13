import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Component";
import Sidebar from "../components/sidebar/Component";

const VendorLayout = () => {
  return (
    <div className="container-fluid side-padd layout">
      <div class="row main-parent">
        <div className="col_parent_class col-xl-2 col-lg-3 first_child_width main-container">
          <Sidebar />
          </div>
          <div className="col_parent_class col-xl-10 col-lg-9  second_child_width content">
            <Navbar />
            <Outlet /> {/* This allows Dashboard to render inside */}
          </div>
        </div>
      </div>
    
  );
};

export default VendorLayout;