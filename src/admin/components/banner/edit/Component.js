import { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../../../../lib/api"; // Use common API instance
import API_ENDPOINTS from "../../../../lib/lib";
import "./component.css";
import { useNavigate } from "react-router-dom";

const EditBanner = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Get the banner ID from the URL
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedImage, setSelectedImage] = useState(null); // Store image file
  const [existingImage, setExistingImage] = useState(""); // Store existing image URL
  const fileInputRef = useRef(null);

  // Fetch banner details by ID
  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.BANNER_VIEW, { id })
      .then((response) => {
        const banner = response.data.data;
        setName(banner.name);
        setDescription(banner.description);
        setExistingImage(`${API_ENDPOINTS.IMAGE_URL}${banner.image}`); // Set existing image
      })
      .catch((error) => console.error("Error fetching banner:", error));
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
    formData.append("id", id);
    formData.append("name", name);
    formData.append("description", description);
    
    if (selectedImage) {
      formData.append("image", selectedImage);
    }
  
    try {
      await API.post(API_ENDPOINTS.ADMIN.BANNER_UPDATE, formData, {
        headers: { "Content-Type": "multipart/form-data" }, // Important for file uploads
      });
  
      alert("Banner updated successfully!");
      navigate("/admin/banner");
    } catch (error) {
      console.error("Error updating banner:", error);
      alert("Failed to update banner.");
    }
  };
  
  return (
    <>
      <div className="container-fluid">
        <div className="row profile-my_flx_profile_up">
          <div className="col-xl-12 col-lg-3 col-md-2 profile-pro1 profile-admin">
            <Link to="/admin/banner">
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
                    <img src={existingImage || "../img/placeholder.jpg"} className="img-fluid banner-img" alt="Banner" />
                    <h3 className="h3_head">{name}</h3>
                  </center>
                  <hr className="line" />
                  <p className="basic">Basic Info:</p>
                  <p className="info1"><b>name:</b> {name}</p>
                  <p className="info1"><b>Description:</b> {description}</p>
                </div>
              </div>
              <div className="col-xl-8 col-lg-7 col-md-6">
                <div className="my_profile">
                  <form onSubmit={handleSubmit}>
                    <p className="login_head">Edit Banner</p>
                    <div>
                      <div className="profile-profile_img" onClick={handleClick}>
                        <div className="profile-inner_circle">
                          <i className="ri-image-edit-line"></i>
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
                      <label className="form-label profile-user_label">name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="form-control"
                        placeholder="Enter Banner name"
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label profile-user_label">Description</label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="form-control"
                        placeholder="Enter Banner Description"
                        required
                      ></textarea>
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

export default EditBanner;
