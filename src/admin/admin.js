import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../admin/layout/AdminLayout";
import Dashboard from "./screens/dashboard";
import Login from "./screens/login";
import AddUser from "./screens/adduser";
import EditUser from "./screens/edituser";
import AllUser from "./screens/alluser";
import AddVendor from "./screens/addvendor";
import EditVendor from "./screens/editvendor";
import AllVendor from "./screens/allvendor";
import AllCategory from "./screens/allcategory";
import AddCategory from "./screens/addcategory";
import EditCategory from "./screens/editcategory";
import AllProduct from "./screens/allproduct";
import AddProduct from "./screens/addproduct";
import EditProduct from "./screens/editproduct";
import AllCoupon from "./screens/allcoupon";
import Allsubscribe from "./screens/allsubscribe";
import Allcontact from "./screens/allcontact";
import AddCoupon from "./screens/addcoupon";
import EditCoupon from "./screens/editcoupon";
import ChangePassword from "./screens/changePassword";
import AddBanner from './screens/addbanner';
import EditBanner from './screens/editbanner';
import AllBanner from './screens/allbanner';
import AddHomeProduct from './screens/addhomeproduct';
import EditHomeProduct from './screens/edithomeproduct';
import AllHomeProduct from './screens/allhomeproduct';
import AllOrder from './screens/allorder';

import './css/style.css';

const AdminRoute = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Check authentication status on component mount
    useEffect(() => {
        const token = localStorage.getItem("adminToken");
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
                element={isAuthenticated ? <Navigate to="/admin/dashboard" /> : <Login setIsAuthenticated={setIsAuthenticated} />}
            />

            {/* Protected Admin Routes */}
            {isAuthenticated ? (
                <Route path="/*" element={<AdminLayout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="add-banner" element={<AddBanner />} />
                    <Route path="edit-banner/:id" element={<EditBanner />} />
                    <Route path="banner" element={<AllBanner />} />
                    <Route path="add-user" element={<AddUser />} />
                    <Route path="edit-user/:id" element={<EditUser />} />
                    <Route path="user" element={<AllUser />} />
                    <Route path="add-vendor" element={<AddVendor />} />
                    <Route path="edit-vendor/:id" element={<EditVendor />} />
                    <Route path="vendor" element={<AllVendor />} />
                    <Route path="category" element={<AllCategory />} />
                    <Route path="add-category" element={<AddCategory />} />
                    <Route path="edit-category/:id" element={<EditCategory />} />
                    <Route path="product" element={<AllProduct />} />
                    <Route path="add-product" element={<AddProduct />} />
                    <Route path="edit-product/:id" element={<EditProduct />} />
                    <Route path="coupon" element={<AllCoupon />} />
                    <Route path="subscribe" element={<Allsubscribe />} />
                    <Route path="contact" element={<Allcontact />} />
                    <Route path="add-coupon" element={<AddCoupon />} />
                    <Route path="edit-coupon/:id" element={<EditCoupon />} />
                    <Route path="homeproduct" element={<AllHomeProduct />} />
                    <Route path="add-homepage-product" element={<AddHomeProduct />} />
                    <Route path="edit-homepage-product/:id" element={<EditHomeProduct />} />
                    <Route path="changePassword" element={<ChangePassword />} />
                    <Route path="allorder" element={<AllOrder />} />

                </Route>
            ) : (
                <Route path="/*" element={<Navigate to="/admin/login" />} />
            )}
        </Routes>
    );
};

export default AdminRoute;
