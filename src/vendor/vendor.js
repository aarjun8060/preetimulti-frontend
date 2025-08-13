import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import VendorLayout from "../vendor/layout/VendorLayout";
import Dashboard from "./screens/dashboard";
import Login from "./screens/login";
import AllCategory from "./screens/allcategory";
import AddCategory from "./screens/addcategory";
import EditCategory from "./screens/editcategory";
import AllProduct from "./screens/allproduct";
import AddProduct from "./screens/addproduct";
import EditProduct from "./screens/editproduct";
import AllCoupon from "./screens/allcoupon";
import AddCoupon from "./screens/addcoupon";
import EditCoupon from "./screens/editcoupon";
import ChangePassword from "./screens/changePassword";
import AllOrder from './screens/allorder';

import './css/style.css';

const VendorRoute = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Check authentication status on component mount
    useEffect(() => {
        const token = localStorage.getItem("vendorToken");
        if (token) {
            setIsAuthenticated(true);
        }
    }, []);

    console.log("isAuthenticated:", isAuthenticated);

    return (
        <Routes>
            {/* Redirect logged-in users away from login page */}
            <Route
                path="/login"
                element={isAuthenticated ? <Navigate to="/vendor/dashboard" /> : <Login setIsAuthenticated={setIsAuthenticated} />}
            />

            {/* Protected Admin Routes */}
            {isAuthenticated ? (
                <Route path="/*" element={<VendorLayout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="category" element={<AllCategory />} />
                    <Route path="add-category" element={<AddCategory />} />
                    <Route path="edit-category/:id" element={<EditCategory />} />
                    <Route path="product" element={<AllProduct />} />
                    <Route path="add-product" element={<AddProduct />} />
                    <Route path="edit-product/:id" element={<EditProduct />} />
                    <Route path="coupon" element={<AllCoupon />} />
                    <Route path="add-coupon" element={<AddCoupon />} />
                    <Route path="edit-coupon/:id" element={<EditCoupon />} />
                    <Route path="changePassword" element={<ChangePassword />} />
                    <Route path="allorder" element={<AllOrder />} />

                </Route>
            ) : (
                <Route path="/*" element={<Navigate to="/vendor/login" />} />
            )}
        </Routes>
    );
};

export default VendorRoute;
