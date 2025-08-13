import { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../../../../lib/api"; // Use common API instance
import API_ENDPOINTS from "../../../../lib/lib";
import "./component.css";
import { useNavigate } from "react-router-dom";

const Component = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Get the category ID from the URL
  const [name, setName] = useState(""); // Store category name
  const [selectedImage, setSelectedImage] = useState(null); // Store image file
  const [existingImage, setExistingImage] = useState(""); // Store existing image URL
  const fileInputRef = useRef(null);

  // Fetch category details by ID
  useEffect(() => {
    API.post(API_ENDPOINTS.VENDOR.CATEGORY_VIEW, { id })
      .then((response) => {
        const category = response.data.data;
        setName(category.name);
        setExistingImage(`${API_ENDPOINTS.IMAGE_URL}${category.image}` ); // Set existing image
      })
      .catch((error) => console.error("Error fetching category:", error));
  }, [id]);
  
  // Handle Image Upload Click
  const handleClick = () => {
    fileInputRef.current.click();
  };

  // Handle Image File Selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      setExistingImage(URL.createObjectURL(file)); // Show preview of new image
    }
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append("id", id);  // Ensure id is included in formData
    formData.append("name", name);
    
    if (selectedImage) {
      formData.append("image", selectedImage);
    }
  
    console.log("FormData Entries:");
    for (let [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
    }
  
    try {
      await API.post(API_ENDPOINTS.VENDOR.CATEGORY_UPDATE, formData, {
        headers: { "Content-Type": "multipart/form-data" }, // Important for file uploads
      });
  
      alert("Category updated successfully!");
      navigate("/vendor/category");
    } catch (error) {
      console.error("Error updating category:", error);
      alert("Failed to update category.");
    }
  };
  

  return (
    <>
      <div className="container-fluid">
        <div className="row profile-my_flx_profile_up">
          <div className="col-xl-12 col-lg-3 col-md-2 profile-pro1 profile-admin">
            <Link to="/vendor/category">
              <div className="profile-goBack">
                <button className="profile-back">
                  <i className="ri-arrow-left-s-line profile-lefticon"></i>
                </button>
              </div>
            </Link>
          </div>
          <div className="container-fluid side_padd">
            <div className="row my_flx_profile_up">
              <div className="col-xl-4 col-lg-5 col-md-6 pro1">
                <div className="my_form_signup_profile">
                  <center>
                    <img src={existingImage || "../img/avtar.jpg"} className="img-fluid avtar" alt="Category" />
                    <h3 className="h3_head">{name}</h3>
                  </center>
                  <hr className="line" />
                  <p className="basic">Basic Info:</p>
                  <p className="info1"><b>Category Name:</b> {name}</p>
                </div>
              </div>
              <div className="col-xl-8 col-lg-7 col-md-6">
                <div className="my_profile">
                  <form onSubmit={handleSubmit}>
                    <p className="login_head">Edit Category</p>
                    <div>
                      <div className="profile-profile_img" onClick={handleClick}>
                        <div className="profile-inner_circle">
                          <i className="ri-user-add-line"></i>
                        </div>
                      </div>
                      <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: "none" }}
                        onChange={handleFileChange}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label profile-user_label">Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="form-control"
                        placeholder="Enter Category Name"
                        required
                      />
                    </div>
                    <button type="submit" className="submit_bot1">Update</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Component;
