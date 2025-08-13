import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import API from "../../../../lib/api";
import API_ENDPOINTS from "../../../../lib/lib";
import "./component.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Component = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [vendorData, setVendorData] = useState({
    name: '',
    storeName:'',
    upiCode:'',
    email: '',
    phone: '',
  });
  const [password, setPassword] = useState("");  // Keep password field empty
  const [passwordShown, setPasswordShown] = useState(false);

  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.VENDOR_VIEW, { id })
      .then((response) => {
        const vendor = response.data.data;
        setVendorData({ name: vendor.name, email: vendor.email, phone: vendor.phone, storeName: vendor.storeName ,upiCode: vendor.upiCode});
      })
      .catch((error) => console.error("Error fetching vendor:", error));
  }, [id]);

  const handleChange = (e) => {
    setVendorData({ ...vendorData, [e.target.name]: e.target.value });
  };

  const togglePasswordVisibility = () => {
    setPasswordShown(!passwordShown);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedData = { ...vendorData };
    if (password) updatedData.password = password;  // Include password only if entered
    if (id) updatedData.id = id;  // Include password only if entered

    try {
      await API.post(API_ENDPOINTS.ADMIN.VENDOR_UPDATE, updatedData);
      alert("Vendor updated successfully!");
      navigate("/admin/vendor");
    } catch (error) {
      console.error("Error updating vendor:", error);
      alert("Failed to update vendor.");
    }
  };

  return (
    <>
      <div id='editvendor'>
      <div className='container-fluid'>
        <div className='row profile-my_flx_profile_up'>
          <div className='col-xl-12 col-lg-3 col-md-2 profile-pro1 profile-admin'>
            <Link to="/admin/vendor">
              <button className='profile-back'>
                <i className="ri-arrow-left-s-line profile-lefticon"></i>
              </button>
            </Link>
          </div>
          <div className='container-fluid side_padd'>
            <div className='row my_flx_profile_up'>
              <div className='col-xl-4 col-lg-5 col-md-6 pro1'>
                <div className='my_form_signup_profile'>
                  <center>
                    <h3 className='h3_head'>Mr. {vendorData.name}</h3>
                  </center>
                  <hr className='line'/>
                  <p className='basic'>Basic Info:</p>
                  <p className='info1'><b>Name:</b> {vendorData.name}</p>
                  <p className='info1'><b>Store Name:</b> {vendorData.storeName}</p>
                  <p className='info1'><b>Upi Id:</b> {vendorData.upiCode}</p>
                  <p className='info1'><b>Email:</b> {vendorData.email}</p>
                  <p className='info1'><b>Phone:</b> +91 {vendorData.phone}</p>
                </div>
              </div>
              <div className='col-xl-8 col-lg-7 col-md-6'>
                <div className='my_profile'>
                  <form onSubmit={handleSubmit}>
                    <p className='login_head'>Vendor Profile</p>
                    
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label user_label">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={vendorData.name}
                        onChange={handleChange}
                        placeholder="Enter Username"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="name" className="form-label user_label">Store Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="storeName"
                        name="storeName"
                        value={vendorData.storeName}
                        onChange={handleChange}
                        placeholder="Enter Store Name"
                      />
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label user_label">Upi Id</label>
                      <input
                        type="text"
                        className="form-control"
                        id="upiCode"
                        name="upiCode"
                        value={vendorData.upiCode}
                        onChange={handleChange}
                        placeholder="Enter Upi Id"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="email" className="form-label user_label">Email Id</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={vendorData.email}
                        onChange={handleChange}
                        placeholder="Enter Email"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="phone" className="form-label user_label">Phone No.</label>
                      <input
                        type="text"
                        className="form-control"
                        id="phone"
                        name="phone"
                        value={vendorData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        maxLength={10}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label profile-user_label">Password</label>
                      <div className="profile-inputContainer">
                        <input
                          type={passwordShown ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="form-control"
                          placeholder="Enter new password"
                        />
                        <span onClick={togglePasswordVisibility} className="eye-icon">
                          {passwordShown ? <FaEyeSlash /> : <FaEye />}
                        </span>
                      </div>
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
};

export default Component;
