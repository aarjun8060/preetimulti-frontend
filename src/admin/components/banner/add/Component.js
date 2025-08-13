import { useState, useRef,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import API from "../../../../lib/api"; // Use common API instance
import API_ENDPOINTS from '../../../../lib/lib';
import './component.css';
import Toast,{showToast} from '../../../../lib/Toast';

const BannerComponent = () => {
  useEffect(() => {
    showToast("Welcome to the homepage!", "success");
  }, []);
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [selectedImage, setSelectedImage] = useState(null);
    const fileInputRef = useRef(null);

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  // Trigger file input click
  const handleClick = () => {
    fileInputRef.current.click();
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    try {
      const response = await API.post(API_ENDPOINTS.ADMIN.BANNERADD, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (response.status === 201) {
        showToast(response.data.message || "Banner added successfully!", "success"); 
        navigate("/admin/banner");
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Something went wrong.";
    
      showToast(errorMessage, "error");
    }
  };

  return (
    <div className='container-fluid'>
      <div className='row profile-my_flx_profile_up'>
        <div className='col-xl-2 col-lg-3 col-md-2 profile-pro1 profile-admin'>
          <Link to="/admin/banner">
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
              <p className='profile-login_head'>Add Banner</p>

              {/* Banner Image Upload */}
              <div>
                <div className="profile-profile_img" onClick={handleClick}>
                  <div className="profile-inner_circle">
                    {selectedImage ? (
                      <img src={URL.createObjectURL(selectedImage)} alt="Banner Preview" className="profile-preview" />
                    ) : (
                      <i className="ri-image-add-line"></i>
                    )}
                  </div>
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </div>

              {/* name Field */}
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

              {/* Description Field */}
              <div className="mb-3">
                <label className="form-label profile-user_label">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="form-control"
                  placeholder="Enter Banner Description"
                  rows="4"
                  required
                ></textarea>
              </div>

              <button type="submit" className="profile-submit_bot1">Save</button>
            </form>
          </div>
        </div>

        <div className='col-xl-2 col-lg-3 col-md-2'></div>
      </div>
    </div>
  );
};

export default BannerComponent;
