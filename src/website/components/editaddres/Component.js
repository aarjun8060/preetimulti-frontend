import { useState,useEffect } from 'react';
import Productpage from "../productpage/Component.js";
import "./component.css";
import API from '../../../lib/api.js';
import API_ENDPOINTS from '../../../lib/lib.js';
import { useParams } from 'react-router-dom';

const Comment = () => {
  const {id}=useParams();
  const [formData,setFormData] =useState({
      name: "",
      email: "",
      mobile: "",
      address1: "",
      address2: "",
      city: "",
      state: "",
      country: "",
      postal_code: "",
      type: "",
    })
    
  const handleChange = (e) => {
     // Allow editing only when address is not selected and rememberMe is false
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const formDataToSend = new FormData();
    formDataToSend.append("address_id", id); // Append address_id
    
    // Append all form data fields
    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });
  
    try {
      const response = await API.post(API_ENDPOINTS.USER.ADDRESSUPDATE, formDataToSend);
  
      if (response.status === 200) {
        alert("Form submitted successfully!");
      } else {
        alert("Error submitting form. Please try again.");
      }
    } catch (error) {
      console.error("API Error:", error);
      alert("An error occurred while submitting the form.");
    }
  };
  

  useEffect(() => {
    const fetchUserAddress = async () => {
      try {
        const response = await API.post(API_ENDPOINTS.USER.ADDRESSVIEW, { address_id:id }); // Sending ID in the URL
        setFormData({
          name: response.data.data.name|| "",
          email: response.data.data.email|| "",
          mobile: response.data.data.mobile|| "",
          address1: response.data.data.address1|| "",
          address2: response.data.data.address2|| "",
          city: response.data.data.city|| "",
          state: response.data.data.state|| "",
          country: response.data.data.country|| "",
          postal_code: response.data.data.postal_code|| "",
          type: response.data.data.type|| ""
        });
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchUserAddress();
  }, []);
  return (
    <>
      <Productpage mainhead='Edit Address' />
      <div id="edit-addres">
        <div className='container'>
          <div className='row profile-my_flx_profile_up'>
            {/* <div className= side_padd'> */}
              <form onSubmit={handleSubmit}>
                <div className="row roww_top2">

                <div className="col-lg-6">
                <div className="form-group">
                  <label for="name">Name</label>
                  <input type="text" className="form-control" id="name" placeholder="Enter Name" name="name" value={formData.name}
        onChange={handleChange}  />
                </div>
              </div>
             
              <div className="col-lg-6">
                <div className="form-group">
                  <label for="Email">Email Address</label>
                  <input type="email" className="form-control" id="Email" placeholder="Enter Email" name="email" value={formData.email}
        onChange={handleChange}  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="form-group">
                  <label for="Number">Phone Number</label>
                  <input 
                   type="number" 
                   className="form-control" 
                   id="mobile" 
                   placeholder="Enter Phone Number" 
                   name="mobile" 
                   value={formData.mobile}
                   onChange={handleChange} 
                   maxLength="10"
                   onInput={(e) => e.target.value = e.target.value.slice(0, 10)}
                   />
                </div>
              </div>

              <div className="col-lg-6">
          <div className="form-group">
            <label htmlFor="type">Address Type</label>
            <select
              className="form-select"
              name="type"
              value={formData.type}
              onChange={handleChange}
               // Disable dropdown if address selected
            >
              <option value="" disabled>
                Select Type
              </option>
              <option value="Home">Home</option>
              <option value="Office">Office</option>
            </select>
          </div>
        </div>

              <div className="col-lg-6">
                <div className="form-group">
                  <label for="Last">Address1</label>
                  <input type="text" className="form-control" id="address1" placeholder="Enter Address" name="address1" value={formData.address1}
        onChange={handleChange}  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="form-group">
                  <label for="Last">Address2</label>
                  <input type="text" className="form-control" id="address2" placeholder="Enter Address" name="address2" value={formData.address2}
        onChange={handleChange}  />
                </div>
              </div>

              <div className="col-lg-6">
                <div className="form-group">
                  <label for="code">Pin code</label>
                  <input type="number" className="form-control" id="postal_code" placeholder="Enter Pin code" name="postal_code" value={formData.postal_code}
        onChange={handleChange}  />
                </div>
              </div>

              <div className="col-lg-6">
                <div className="form-group">
                  <label for="city">City</label>
                  <input type="text" className="form-control" id="city" placeholder="Enter City" name="city" value={formData.city}
        onChange={handleChange}  />
                </div>
              </div>
             
              <div className="col-lg-6">
                <div className="form-group">
                  <label for="State">State</label>
                  <input type="text" className="form-control" id="state" placeholder="Enter State" name="state" value={formData.state}
        onChange={handleChange}  />
                </div>
              </div>

              <div className="col-lg-6">
                <div className="form-group">
                  <label for="State">Country</label>
                  <input type="text" className="form-control" id="country" placeholder="Enter Country" name="country" value={formData.country}
        onChange={handleChange}  />
                </div>
              </div>
                  <button type="submit" className="srarch_bot">Submit</button>

                </div>
              </form>
            </div>
          </div>
        {/* </div> */}
      </div>
    </>
  );
}

export default Comment;
