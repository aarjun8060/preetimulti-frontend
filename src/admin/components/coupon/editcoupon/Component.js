import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import API from "../../../../lib/api";
import API_ENDPOINTS from "../../../../lib/lib";
import "./component.css";

const EditCoupon = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [couponData, setCouponData] = useState({
    code: "",
    percentage: "",
    maxValue: "",
    numberOfTimesUse: "",
    expirationDate: "",
    createdBy: "67b98e7c0b59ba562054135b",
    createdType: "admin",
  });

  useEffect(() => {
    API.post(API_ENDPOINTS.ADMIN.COUPON_VIEW, { id })
      .then((response) => {
        const coupon = response.data.data;
        setCouponData({
          code: coupon.code,
          percentage: coupon.percentage,
          maxValue: coupon.maxValue,
          numberOfTimesUse: coupon.numberOfTimesUse,
          expirationDate: coupon.expirationDate.split("T")[0],
          createdBy: coupon.createdBy,
          createdType: coupon.createdType,
        });
      })
      .catch((error) => console.error("Error fetching Coupon:", error));
  }, [id]);

  const handleChange = (e) => {
    setCouponData({ ...couponData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await API.post(API_ENDPOINTS.ADMIN.COUPON_UPDATE, { ...couponData, id });
      alert("Coupon updated successfully!");
      navigate("/admin/coupon");
    } catch (error) {
      console.error("Error updating coupon:", error);
      alert("Failed to update coupon.");
    }
  };

  return (
    <>
    <div id="editcoupon">
      <div className='container-fluid'>
        <div className='row profile-my_flx_profile_up'>
          <div className='col-xl-12 col-lg-3 col-md-2 profile-pro1 profile-admin'>
            <Link to="/admin/coupon">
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
                    <h3 className='h3_head'>{couponData.code}</h3>
                  </center>
                  <hr className='line'/>
                  <p className='basic'>Basic Info:</p>
                  <p className='info1'><b>Percentage:</b> {couponData.percentage}</p>
                  <p className='info1'><b>MaxValue:</b> {couponData.maxValue}</p>
                  <p className='info1'><b>Number Of Time Use:</b>{couponData.numberOfTimesUse}</p>
                  <p className='info1'><b>Expiration Date:</b>{couponData.expirationDate}</p>
                  <p className='info1'><b>Created By:</b>{couponData.createdBy}</p>
                </div>
              </div>
              <div className='col-xl-8 col-lg-7 col-md-6'>
                <div className='my_profile'>
                  <form onSubmit={handleSubmit}>
                    <h3>Edit Coupon</h3>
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
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default EditCoupon;
