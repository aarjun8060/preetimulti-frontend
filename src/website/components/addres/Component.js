import { useState, useRef,useEffect } from 'react';
import Productpage from "../productpage/Component.js";
import "./component.css";
import { Link } from 'react-router-dom';
import API from '../../../lib/api.js';
import API_ENDPOINTS from '../../../lib/lib.js';

const Comment = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isValid, setIsValid] = useState(null);
  const fileInputRef = useRef(null);
  const [address,setAddress] = useState([]);

  const handleChange = (e) => {
    const value = e.target.value;
    setPhoneNumber(value);
    setIsValid(value.length === 10);
  };
 

  useEffect(() => {
    const fetchUserAddress = async () => {
      try {
        const response = await API.post(API_ENDPOINTS.USER.ADDRESSVIEW); // Sending ID in the URL
        setAddress(response.data.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchUserAddress();
  }, []);

  const handleDelete = async (addressId) => {
    if (!window.confirm("Are you sure you want to delete this Address?")) {
      return;
    }

    try {
      await API.post(API_ENDPOINTS.USER.ADDRESSDELETE, { address_id: addressId });
      alert("Address deleted successfully!");

      // Refresh product list after deletion
      setAddress(prevAddress =>
        prevAddress.filter(address => address._id !== addressId)
      );
    } catch (error) {
      console.error("Error deleting address:", error);
      alert("Failed to delete address.");
    }
  };

  return (
    <>
      <Productpage mainhead='Address' />

      <div id="Alladdress">
            <div className='container '>
              <div className='row my_flx_profile_up'>
              {address.length > 0 && ( 
                address.map((addr, index) => (
                <div key={index} className='col-xl-4 col-lg-5 col-md-6 pro1'>
                  <div className='my_form_signup_profile h-100'>
                    <h3 className='h3_head'>{addr.name}</h3>
                    <hr className='line' />
                    <p className='basic'>Basic Info:</p>
                    <p className='info1'><b>House No.:</b> {addr.address1} {addr.address2}</p>
                    <p className='info1'><b>PinCode:</b> {addr.postal_code}</p>
                    <p className='info1'><b>City:</b> {addr.city}</p>
                    <p className='info1'><b>State:</b> {addr.state}</p>
                    <p className='info1'><b>Country:</b> {addr.country}</p>
                    <div className="flxx">
                    <Link to={`/editaddres/${addr._id}`}> <button className="address-edit">Edit</button></Link>
                    <button className="address-dlt" onClick={() => handleDelete(addr._id)}>Delete</button>
                  </div>
                  </div>
                </div>
              ))
              )}
              </div>
            </div>
            </div>
         
    </>
  );
}

export default Comment;
