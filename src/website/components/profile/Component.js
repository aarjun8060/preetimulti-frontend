import { useState, useEffect } from 'react';
import Productpage from "../productpage/Component.js";
import "./component.css";
import API from "../../../lib/api.js"; // Ensure API utility functions are properly imported
import API_ENDPOINTS from '../../../lib/lib.js';

const Comment = () => {
  const [userData, setUserData] = useState({
    name: "",
    userId: "",
    email: "",
    phone: "",
  });
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isValid, setIsValid] = useState(null);
  // const fileInputRef = useRef(null);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await API.post(API_ENDPOINTS.USER.PROFILE);
      setUserData({
        name: response.data.data.name,
        email: response.data.data.email,
        phone: response.data.data.phone,
      });
      setPhoneNumber(response.data.data.phone);
    } catch (error) {
      console.error("Error fetching User:", error);
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setUserData((prev) => ({ ...prev, [id]: value }));
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,10}$/.test(value)) { // Allow only numeric values up to 10 digits
      setPhoneNumber(value);
      setIsValid(value.length === 10);
      setUserData((prev) => ({ ...prev, phone: value }));
    }
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post(API_ENDPOINTS.USER.CHANGEPROFILE, userData);
      if (response.status === 200) {
        alert("Profile updated successfully!");
      } else {
        alert("Error updating profile");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  return (
    <>
      <Productpage mainhead='Profile' />
      <div id="my-profile2">
        <div className='container'>
          <div className='row profile-my_flx_profile_up'>
            <div className='container-fluid side_padd'>
              <div className='row my_flx_profile_up'>
                <div className='col-xl-4 col-lg-5 col-md-6 pro1'>
                  <div className='my_form_signup_profile text-center'>
                    <img src="../img/avtar.jpg" className='img-fluid avtar' alt="Profile" />
                    <h3 className='h3_head'>{userData.name}</h3>
                    <hr className='line' />
                    <p className='basic'>Basic Info:</p>
                    <p className='info1'><b>Name:</b> {userData.name}</p>
                    <p className='info1'><b>Email:</b> {userData.email}</p>
                    <p className='info1'><b>Phone:</b> +91 {userData.phone}</p>
                  </div>
                </div>

                <div className='col-xl-8 col-lg-7 col-md-6'>
                  <div className='my_profile'>
                    <form onSubmit={handleSubmit}>
                      <p className='login_head'>Edit Profile</p>
                      <div className="mb-3">
                        <label htmlFor="name" className="form-label user_label">Name</label>
                        <input type="text" className="form-control" id="name" placeholder="Enter Name" value={userData.name} onChange={handleChange} />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="email" className="form-label user_label">Email Id</label>
                        <input type="email" className="form-control" id="email" placeholder="Enter Email" value={userData.email} onChange={handleChange} />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="phone" className="form-label user_label">Phone No.</label>
                        <input type="text" className="form-control" id="phone" placeholder="Enter phone number" maxLength={10} value={phoneNumber} onChange={handlePhoneChange} />
                      </div>
                      <button type="submit" className="submit_bot1">Save</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Comment;
