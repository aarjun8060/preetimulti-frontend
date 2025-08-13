import { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../../../../lib/api"; // Import API instance
import API_ENDPOINTS from "../../../../lib/lib"; // API Endpoints
import { useNavigate } from "react-router-dom";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import "./component.css";

const Component = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Get Product ID from URL params
  const fileInputRef = useRef(null);

  // State to store product details
  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    actual_price: "",
    confirm_price: "",
    sku: "",
    slug: "",
    quantity: "",
    weight: "",
    tags: "",
    meta_title: "",
    meta_description: "",
    short_description: "",
    long_description: "",
  });

  const [categories, setCategories] = useState([]); // Store categories
  const [existingImages, setExistingImages] = useState([]); // Existing images
  const [selectedImages, setSelectedImages] = useState([]); // New images

  // Fetch categories (if required)
  useEffect(() => {
    API.post(API_ENDPOINTS.VENDOR.CATEGORYALL)
      .then((response) => setCategories(response.data.data))
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

  // Fetch product details by ID
  useEffect(() => {
    API.post(API_ENDPOINTS.VENDOR.PRODUCT_VIEW, { id })
      .then((response) => {
        const product = response.data.data;
        console.log(product);
        setFormData({
          name: product.name ||'',
          categoryId: product.categoryId|| '',
          actual_price: product.actual_price ||'',  
          confirm_price: product.confirm_price ||'',
          sku: product.sku ||'',
          slug: product.slug ||'',
          quantity: product.quantity ||'',
          weight: product.weight ||'',
          tags: product.tags ||'',
          meta_title: product.meta_title ||'',
          meta_description: product.meta_description ||'',
          short_description: product.short_description ||'',
          long_description: product.long_description ||'',
        });
        setExistingImages(product.images || []);
      })
      .catch((error) => console.error("Error fetching product:", error));
  }, [id]);

  const handleDeleteImage = async (productId, imageName, index) => {
    console.log("productId",productId);
    if (!window.confirm("Are you sure you want to delete this image?")) {
      return;
    }
  
    try {
      await API.post(API_ENDPOINTS.VENDOR.PRODUCT_IMAGE_DELETE, { id: productId, images: imageName });
  
      alert("Image deleted successfully!");
  
      // Refresh image list after deletion
      setExistingImages((prevImages) => prevImages.filter((_, i) => i !== index));
    } catch (error) {
      console.error("Error deleting image:", error);
      alert("Failed to delete image.");
    }
  };
  

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Image Selection
  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedImages(files);
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedData = new FormData();
    updatedData.append("id", id);
    Object.keys(formData).forEach((key) => {
      updatedData.append(key, formData[key]);
    });

    // Append new images
    selectedImages.forEach((image) => {
      updatedData.append("images", image);
    });

    try {
      await API.post(API_ENDPOINTS.VENDOR.PRODUCT_UPDATE, updatedData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Product updated successfully!");
      navigate("/vendor/product");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Failed to update product.");
    }
  };

  return (
    <div id="ediproduct">
    <div className="container-fluid">
      <div className="row profile-my_flx_profile_up">
        <div className="col-xl-12 profile-admin">
          <Link to="/vendor/product">
            <button className="profile-back">
              <i className="ri-arrow-left-s-line profile-lefticon"></i>
            </button>
          </Link>
        </div>
        <div className="container-fluid side_padd">
          <div className="row my_flx_profile_up">
          <div className="col-xl-4 col-lg-5 col-md-6 pro1">
                <div className="my_form_signup_profile">
                  <hr className="line" />
                  <p className="basic">Basic Info:</p>
                  <p className="info1"><b>Product Name:</b>{formData.name}</p>
                  <p className="info1"><b>Category Name:</b>{formData.categoryId.name}</p>
                  <p className="info1"><b>Actual Price:</b>{formData.actual_price}</p>
                  <p className="info1"><b>Confirm Price:</b>{formData.confirm_price}</p>
                  <p className="info1"><b>Sku:</b>{formData.sku}</p>
                  <p className="info1"><b>Slug:</b>{formData.slug}</p>
                  <p className="info1"><b>Weight(in Kg):</b>{formData.name}</p>
                  <p className="info1"><b>Tags:</b>{formData.tags}</p>
                  <p className="info1"><b>Meta Title:</b>{formData.meta_title}</p>
                  <p className="info1"><b>Meta Description:</b>{formData.meta_description}</p>
                  <p className="info1"><b>Short Description:</b>{formData.name}</p>
                  <p className="info1"><b>Long Description:</b>{formData.name}</p>
                  {existingImages.map((image, index) => (
  <div key={index} className="image-container">
    <img src={`${API_ENDPOINTS.IMAGE_URL}${image}`} alt={`Product ${index}`} className="product-preview-img" />
    <button className="delete-btn" onClick={() => handleDeleteImage(id, image, index)}>
      <i className="ri-delete-bin-line"></i> {/* Delete Icon */}
    </button>
  </div>
))}

                </div>
              </div>
            <div className="col-xl-8 col-lg-7 col-md-6">
              <div className="my_profile">
                <form onSubmit={handleSubmit}>
                  <p className="login_head">Edit Product</p>

                 {/* Category Dropdown */}
                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                  
                {/* Name */}
                <div className="mb-3">
                  <label className="form-label">Product Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                  
                {/* Price Fields */}
                <div className="mb-3">
                  <label className="form-label">Actual Price</label>
                  <input
                    type="number"
                    name="actual_price"
                    value={formData.actual_price}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                  
                <div className="mb-3">
                  <label className="form-label">Confirm Price</label>
                  <input
                    type="number"
                    name="confirm_price"
                    value={formData.confirm_price}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                  
                {/* SKU */}
                <div className="mb-3">
                  <label className="form-label">SKU</label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                  
                {/* Slug */}
                <div className="mb-3">
                  <label className="form-label">Slug</label>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                  
                {/* Weight */}
                <div className="mb-3">
                  <label className="form-label">Quantity (kg)</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Weight (kg)</label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                  
                {/* Tags */}
                <div className="mb-3">
                  <label className="form-label">Tags (comma-separated)</label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                  
                {/* Meta Title */}
                <div className="mb-3">
                  <label className="form-label">Meta Title</label>
                  <input
                    type="text"
                    name="meta_title"
                    value={formData.meta_title}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                  
                {/* Meta Description */}
                <div className="mb-3">
                  <label className="form-label">Meta Description</label>
                  <textarea
                    name="meta_description"
                    value={formData.meta_description}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                  
                {/* Short Description */}
                <div className="mb-3">
                  <label className="form-label">Short Description</label>
                  <textarea
                    name="short_description"
                    value={formData.short_description}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                    required
                  ></textarea>
                </div>
                  
                {/* Long Description (CKEditor) */}
                <div className="mb-3">
                  <label className="form-label">Long Description</label>
                  <CKEditor
                   editor={ClassicEditor}
                   data={formData.long_description || ""}
                   onChange={(event, editor) => {
                     const data = editor.getData();
                     
                     setFormData((prevFormData) => {
                       
                       const updatedData = { ...prevFormData, long_description: data };
                       
                       return updatedData;
                     });
                     
                   }}
                   
                 />
                </div>
                  
                {/* Image Upload */}
                <div className="mb-3">
                  <label className="form-label">Product Images</label>
                  <input
                    type="file"
                    ref={fileInputRef}
                    multiple
                    onChange={handleFileChange}
                    className="form-control"
                    accept="image/*"
                  />
                </div>
                  
                {/* Preview Images */}
                <div className="mb-3">
                  {selectedImages.map((image, index) => (
                    <img
                      key={index}
                      src={URL.createObjectURL(image)}
                      alt={`Product ${index}`}
                      className="product-preview-img"
                    />
                  ))}
                </div>


                  <button type="submit" className="submit_bot1">Update</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Component;
