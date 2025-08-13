import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import API from "../../../../lib/api";
import API_ENDPOINTS from "../../../../lib/lib";
import "./component.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Component = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [password, setPassword] = useState("");  // Keep password field empty
  const [passwordShown, setPasswordShown] = useState(false);

  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.USER_VIEW, { id })
      .then((response) => {
        const user = response.data.data;
        setUserData({ name: user.name, email: user.email, phone: user.phone });
      })
      .catch((error) => console.error("Error fetching User:", error));
  }, [id]);

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const togglePasswordVisibility = () => {
    setPasswordShown(!passwordShown);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedData = { ...userData };
    if (password) updatedData.password = password;  // Include password only if entered
    if (id) updatedData.id = id;  // Include password only if entered

    try {
      await API.post(API_ENDPOINTS.ADMIN.USER_UPDATE, updatedData);
      alert("User updated successfully!");
      navigate("/admin/user");
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Failed to update user.");
    }
  };

  return (
    <>
    <div id="edituser">
      <div className='container-fluid'>
        <div className='row profile-my_flx_profile_up'>
          <div className='col-xl-12 col-lg-3 col-md-2 profile-pro1 profile-admin'>
            <Link to="/admin/user">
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
                    <h3 className='h3_head'>Mr. {userData.name}</h3>
                  </center>
                  <hr className='line'/>
                  <p className='basic'>Basic Info:</p>
                  <p className='info1'><b>Name:</b> {userData.name}</p>
                  <p className='info1'><b>Email:</b> {userData.email}</p>
                  <p className='info1'><b>Phone:</b> +91 {userData.phone}</p>
                </div>
              </div>
              <div className='col-xl-8 col-lg-7 col-md-6'>
                <div className='my_profile'>
                  <form onSubmit={handleSubmit}>
                    <p className='login_head'>Profile</p>
                    
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label user_label">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={userData.name}
                        onChange={handleChange}
                        placeholder="Enter Username"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="email" className="form-label user_label">Email Id</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={userData.email}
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
                        value={userData.phone}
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
