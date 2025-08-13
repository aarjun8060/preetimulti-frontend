import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Select from 'react-select'; // Multi-select dropdown
import API from "../../../../lib/api";
import API_ENDPOINTS from '../../../../lib/lib';
import './component.css';

const Component = () => {
    
    const navigate = useNavigate();
    const { id } = useParams(); // Get the product ID from the URL
    const [name, setName] = useState('');
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [productOptions, setProductOptions] = useState([]);

    useEffect(() => {
        // Fetch all products for selection
        const fetchProducts = async () => {
            try {
                const response = await API.post(API_ENDPOINTS.ADMIN.PRODUCTS_ALL);
                if (response.status === 200) {
                    const options = response.data.data.map(product => ({
                        value: product._id,
                        label: product.name
                    }));
                    setProductOptions(options);
                }
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };

        // Fetch existing home page product details by ID
        const fetchHomePageProduct = async () => {
            try {
                const response = await API.post(API_ENDPOINTS.ADMIN.HOMEPRODUCT_VIEW, { id });
                if (response.status === 200) {
                    const productData = response.data.data;
                    setName(productData.name);

                    // Pre-select products based on response
                    const selected = productData.productIds.map(prod => ({
                        value: prod._id,
                        label: prod.name
                    }));
                    setSelectedProducts(selected);
                }
            } catch (error) {
                console.error("Error fetching home page product:", error);
            }
        };

        fetchProducts();
        fetchHomePageProduct();
    }, [id]);

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        

        const requestData = {
          id:id,
          name: name,
          status: "active",
          productIds: selectedProducts.map(p => p.value) // Ensures correct JSON array format
      };

        try {
            const response = await API.post(API_ENDPOINTS.ADMIN.HOMEPRODUCT_UPDATE, requestData);
            if (response.status === 200) {
                alert("Home Page Product updated successfully!");
                navigate("/admin/homeproduct");
            }
        } catch (error) {
            console.error("Error updating home page product:", error);
            alert(error.response?.data?.message || "Something went wrong.");
        }
    };

    return (
        <div className='container-fluid'>
            <div className='row profile-my_flx_profile_up'>
                <div className='col-xl-2 col-lg-3 col-md-2 profile-pro1 profile-admin'>
                    <Link to="/admin/home-products">
                        <div className='profile-goBack'>
                            <button className='profile-back'>
                                <i className="ri-arrow-left-s-line profile-lefticon"></i>
                            </button>
                        </div>
                    </Link>
                </div>
                
                <div className='col-xl-8 col-lg-6 col-md-8'>
                    <div className='profile-my_form_signup_profile'>
                        <form onSubmit={handleSubmit}>
                            <p className='profile-login_head'>Edit Home Page Product</p>

                            {/* Name Field */}
                            <div className="mb-3">
                                <label className="form-label profile-user_label">Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="form-control"
                                    placeholder="Enter name"
                                    required
                                />
                            </div>

                            {/* Product Selection */}
                            <div className="mb-3">
                                <label className="form-label profile-user_label">Select Products</label>
                                <Select
                                    options={productOptions}
                                    isMulti
                                    value={selectedProducts}
                                    onChange={setSelectedProducts}
                                    placeholder="Select Products"
                                />
                            </div>

                            <button type="submit" className="profile-submit_bot1">Update</button>
                        </form>
                    </div>
                </div>

                <div className='col-xl-2 col-lg-3 col-md-2'></div>
            </div>
        </div>
    );
};

export default Component;
