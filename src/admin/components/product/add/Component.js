import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import API from "../../../../lib/api"; // API instance
import API_ENDPOINTS from "../../../../lib/lib";
import "./component.css";

const Component = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]); // Category dropdown
  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    actual_price: "",
    confirm_price: "",
    short_description: "",
    long_description: "",
    sku: "",
    slug: "",
    quantity: "",
    weight: "",
    tags: "",
    meta_title: "",
    meta_description: "",
    createdType: "admin",
    createdBy: "67b990083ffb7d1688d25a96",
    id:"1",
  });
  const [selectedImages, setSelectedImages] = useState([]); // Multiple images
  const fileInputRef = useRef(null);
  const stripTags = (html) => {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;
    return tempDiv.textContent || tempDiv.innerText || "";
  };
  
  // Fetch categories from API
  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.CATEGORYALL)
      .then((res) => setCategories(res.data.data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  // Handle file selection for multiple images
  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedImages(files);
  };

  // Handle form field changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle CKEditor change for long description
  

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const productData = new FormData();

    // Append all form fields
    Object.keys(formData).forEach((key) => {
      productData.append(key, formData[key]);
    });

    // Append multiple images
    selectedImages.forEach((image) => {
      productData.append("images", image);
    });

    try {
      const response = await API.post(API_ENDPOINTS.ADMIN.PRODUCT_ADD, productData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status === 201) {
        alert("Product added successfully!");
        navigate("/admin/product");
      }
    } catch (error) {
      console.error("Product add error:", error);
      alert(error.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div id="allproduct">
    <div className="container-fluid">
      <div className="row profile-my_flx_profile_up">
        <div className="col-xl-2 col-lg-3 col-md-2 profile-pro1 profile-admin">
          <Link to="/admin/product">
            <div className="profile-goBack">
              <button className="profile-back">
                <i className="ri-arrow-left-s-line profile-lefticon"></i>
              </button>
            </div>
          </Link>
        </div>

        <div className="col-xl-8 col-lg-6 col-md-8">
          <div className="profile-my_form_signup_profile">
            <form onSubmit={handleSubmit}>
              <p className="profile-login_head">Add Product</p>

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
                <label className="form-label">Quantity</label>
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

              <div className="mb-3">
                <label className="form-label">Meta Description</label>
                <textarea
                  name="meta_description"
                  value={formData.meta_description}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              {/* Short Description (Textarea) */}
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
    setFormData({ ...formData, long_description: data });
  }}
  config={{
    enterMode: "CKEDITOR.ENTER_DIV", // Prevents auto-wrapping text in <p>
  }}
/>
    </div>

              {/* Image Upload (Multiple) */}
              <div className="mb-3">
                <label className="form-label">Product Images *Only 5 Images*</label>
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

              <button type="submit" className="profile-submit_bot1">
                Save Product
              </button>
            </form>
          </div>
        </div>

        <div className="col-xl-2 col-lg-3 col-md-2"></div>
      </div>
    </div>
    </div>
  );
};

export default Component;
