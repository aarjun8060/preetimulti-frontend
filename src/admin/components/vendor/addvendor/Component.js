import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaTimesCircle, FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import API_ENDPOINTS from "../../../../lib/lib";
import API from '../../../../lib/api';
import "./component.css";
import { useNavigate } from 'react-router-dom';

const Component = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [isValid, setIsValid] = useState(null);
  const [password, setPassword] = useState('');
  const [passwordShown, setPasswordShown] = useState(false); // Toggle password visibility
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const value = e.target.value;
    setPhone(value);
    setIsValid(value.length === 10);
  };

  const togglePasswordVisibility = () => {
    setPasswordShown(!passwordShown);
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log('File selected:', file.name);
      // Handle file upload here
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const storeName = e.target.storeName.value;
    const upiCode = e.target.upiCode.value;
    const email = e.target.email.value;

    try {
      const response = await API.post(API_ENDPOINTS.ADMIN.VENDORADD, {
        name,
        storeName,
        upiCode,
        email,
        phone,
        password,
      });

      if (response.status === 201) {
        navigate('/admin/vendor');
        alert("Vendor updated successfully!");
      }
    } catch (error) {
      console.error("Vendor update error:", error);
      alert(error.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <>
      <div id='addvendor'>
        <div className='container-fluid'>
          <div className='row profile-my_flx_profile_up'>
            <div className='col-xl-2 col-lg-3 col-md-2 profile-pro1 profile-admin'>
              <Link to="/admin/vendor">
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
                  <p className='profile-login_head'>Add Vendor</p>
                  <div className='row'>
                    <div className='col-xl-6'>
                      <div className="mb-3">
                        <label className="form-label profile-user_label">Name</label>
                        <input type="text" name="name" className="form-control" placeholder="Enter Username" required />
                      </div>
                    </div>
                    <div className='col-xl-6'>
                      <div className="mb-3">
                        <label className="form-label profile-user_label">Store Name</label>
                        <input type="text" name="storeName" className="form-control" placeholder="Enter storeName" required />
                      </div>
                    </div>
                    <div className='col-xl-6'>
                      <div className="mb-3">
                        <label className="form-label profile-user_label">Upi Id</label>
                        <input type="text" name="upiCode" className="form-control" placeholder="Enter Upi Id" required />
                      </div>
                    </div>
                    <div className='col-xl-6'>
                      <div className="mb-3">
                        <label className="form-label profile-user_label">Email Id</label>
                        <input type="email" name="email" className="form-control" placeholder="Enter Email" required />
                      </div>
                    </div>
                    <div className='col-xl-6'>
                      <div className="mb-3">
                        <label className="form-label profile-user_label">Phone No.</label>
                        <div className="profile-inputContainer">
                          <input
                            type="text"
                            value={phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                            maxLength={10}
                            className="form-control profile-inputField"
                            required
                          />
                          {isValid ? <FaCheckCircle className="profile-icon" color="green" /> : <FaTimesCircle className="profile-icon" color="red" />}
                        </div>
                      </div>

                    </div>
                    <div className='col-xl-6'>

                      <div className="mb-3">
                        <label className="form-label profile-user_label">Password</label>
                        <div className="profile-inputContainer">
                          <input
                            type={passwordShown ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="form-control"
                            placeholder="Enter Password"
                            required
                          />
                          <span onClick={togglePasswordVisibility} className="eye-icon">
                            {passwordShown ? <FaEyeSlash /> : <FaEye />}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="profile-submit_bot1">Save</button>
                </form>
              </div>
            </div>
            <div className='col-xl-2 col-lg-3 col-md-2'></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Component;
