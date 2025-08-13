import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import API_ENDPOINTS from '../../../../lib/lib';
import API from '../../../../lib/api';
import "./component.css";
import { useNavigate } from 'react-router-dom';

const Component = () => {
  const navigate = useNavigate();
  const [couponData, setCouponData] = useState({
    code: '',
    percentage: '',
    maxValue: '',
    numberOfTimesUse: '',
    expirationDate: '',
    createdBy: '67b98e7c0b59ba562054135b',
    createdType: 'admin',
  });

  const handleChange = (e) => {
    setCouponData({ ...couponData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post(API_ENDPOINTS.VENDOR.COUPONADD, couponData);
      if (response.status === 201) {
        navigate('/vendor/coupon');
        alert("Coupon added successfully!");
      }
    } catch (error) {
      console.error("Error adding coupon:", error);
      alert(error.response?.data?.message || "Something went wrong.");
    }
  };

  return (
     <div className='container-fluid'>
            <div className='row profile-my_flx_profile_up'>
              <div className='col-xl-2 col-lg-3 col-md-2 profile-pro1 profile-admin'>
                <Link to="/vendor/coupon">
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
              <h3>Add Coupon</h3>

              <div className="mb-3">
                <label>Coupon Code</label>
                <input type="text" name="code" value={couponData.code} onChange={handleChange} className="form-control" required />
              </div>

              <div className="mb-3">
                <label>Discount Percentage</label>
                <input type="number" name="percentage" value={couponData.percentage} onChange={handleChange} className="form-control" required />
              </div>

              <div className="mb-3">
                <label>Max Discount Value</label>
                <input type="number" name="maxValue" value={couponData.maxValue} onChange={handleChange} className="form-control" required />
              </div>

              <div className="mb-3">
                <label>Number of Uses</label>
                <input type="number" name="numberOfTimesUse" value={couponData.numberOfTimesUse} onChange={handleChange} className="form-control" required />
              </div>

              <div className="mb-3">
                <label>Expiration Date</label>
                <input type="date" name="expirationDate" value={couponData.expirationDate} onChange={handleChange} className="form-control" required />
              </div>

              

              <button type="submit" className="btn btn-primary">Save</button>
            </form>
                </div>
              </div>
              <div className='col-xl-2 col-lg-3 col-md-2'></div>
            </div>
          </div>
  );
};

export default Component;
