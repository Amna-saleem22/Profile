import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Profile.css'; // Assuming you have a CSS file for styling
import Wishlist from "./Wishlist";


const Profile = () => {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [preview, setPreview] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    displayName: "",
    address: "",
    city: "",
    country: "",
    postalCode: "",
    about: "",
  });

  // 🔹 Load user data from localStorage on first render
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (storedUser) {
      setCurrentUser(storedUser);
      setFormData({
        fullName: storedUser.fullName || "",
        email: storedUser.email || "",
        phoneNumber: storedUser.phoneNumber || "",
        displayName: storedUser.displayName || "",
        address: storedUser.address || "",
        city: storedUser.city || "",
        country: storedUser.country || "",
        postalCode: storedUser.postalCode || "",
        about: storedUser.about || "",
      });
      setPreview(storedUser.profileImage || "");
    }
  }, []);

  // 🔹 Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Profile image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);

      const updatedUser = { ...currentUser, profileImage: imageUrl };
      setCurrentUser(updatedUser);
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    }
  };

  // 🔹 Save form data
  const handleSave = (e) => {
    e.preventDefault();
    const updatedUser = { ...currentUser, ...formData, profileImage: preview };
    setCurrentUser(updatedUser);
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    alert("✅ Profile updated successfully!");
  };

  // 🔹 Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  if (!currentUser) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning text-center">
          Please login to see your profile.
        </div>
      </div>
    );
  }
  return (

    <>
      <div className="header pb-8 pt-5 pt-lg-8 d-flex align-items-center" style={{
        "min-height": "600px", "backgroundImage": "url(./modernbackground.jpg)",
        "backgroundSize": "cover", "backgroundPosition": "center top"
      }}>
        {/* <span className="mask bg-gradient-default opacity-8"></span> */}

        <div className="container-fluid d-flex align-items-center ml-7">
          <div className="row">
            <div className="col-lg-7 col-md-10" >
              <h1 className="display-2 text-capitalize text-white" style={{marginLeft: "20px"}}>Hello {formData.fullName}</h1>
              <p className="text-white "style={{marginLeft: "20px"}} >
                Your fashion hub is here – explore your saved outfits, wishlist, 
                and order history all in one place. 
                Keep your wardrobe updated with the latest trends.
              </p>
              <Link to="/"><button className="btn btn-info">My Orders</button></Link>
             
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid mt--7">
        <div className="row">




          <div className="col-xl-4 order-xl-2 mb-5 mb-xl-0">
            <div className="card card-profile shadow">
              <div className="row justify-content-center">
                <div className="col-lg-3 order-lg-2">

                  <div className="card-profile-image">
                    <div className="text-center mb-4">
                      <img
                        src={preview || "https://via.placeholder.com/150"}
                        alt=""
                        className="img-thumbnail rounded-circle mb-3"
                        style={{ width: "150px", height: "150px", objectFit: "cover" }}
                      />

                    </div>

                      {/* Change photo button below image */}
                   <div >
                        <label htmlFor="profileUpload" className="btn btn-primary btn-sm mb-0 cursor-pointer">
                         Update Photo
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="d-none"
                          id="profileUpload"
                        />
                      </div> 
                 
                  </div>


                </div>
              </div>



              
 
              <div className="card-header text-center border-0 pt-8 pt-md-4 pb-0 pb-md-4">
                <div className="d-flex justify-content-between">

                </div>
              </div>
              <div className="card-body pt-0 pt-md-4">

                <div className="text-center">
                  <h1 className="fw-bold text-capitalize">
                    {formData.fullName}
                  </h1>
                  <div className="h5 mt-2">
                    <h4 className="fw-light font-weight-300">{currentUser.email}</h4>
                  </div>
                  <hr className="my-2  " />
                  <p>Your profile page — manage your details, orders, and account settings all in one place</p>
                  {/* <a href="#">Show more</a> */}
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-8 order-xl-1">
            <div className="card bg-secondary shadow">
              <div className="card-header bg-white border-0">
                <div className="row align-items-center">
                  <div className="col-8">
                    <h3 className="mb-0">My account</h3>
                  </div>
                  <div className="col-4 text-right">
                    <button className="btn btn-sm btn-danger" onClick={handleLogout}> Logout</button>

                  </div>
                </div>
              </div>
              <div className="card-body">
                <form />
                <h6 className="heading-small text-muted mb-4">User information</h6>
                <div className="pl-lg-4">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="form-group focused">
                        <label className="form-control-label" for="input-username">Username</label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <label className="form-control-label" for="input-email">Email address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="form-control"
                          disabled
                        />
                      </div>
                    </div>




                  </div>
                  <div clasName="row">
                    <div className="col-lg-6">
                      <div className="form-group focused">
                        <label className="form-control-label" for="input-name">Display name</label>
                        <input
                          type="text"
                          name="displayName"
                          value={formData.displayName}
                          onChange={handleChange}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group focused">
                        <label className="form-control-label" for="input-number">Phone number</label>
                        <input
                          type="text"
                          name="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={handleChange}
                          className="form-control"
                        />
                      </div>
                    </div>



                    
                  </div>
                </div>
                <hr className="my-4" />

                <h6 className="heading-small text-muted mb-4">Contact information</h6>
                <div className="pl-lg-4">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="form-group focused">
                        <label className="form-control-label" for="input-address">Address</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          className="form-control"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-4">
                      <div className="form-group focused">
                        <label className="form-control-label" for="input-city">City</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div class="col-lg-4">
                      <div class="form-group focused">
                        <label class="form-control-label" for="input-country">Country</label>
                        <input
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div className="form-group">
                        <label className="form-control-label" for="input-postalcode">Postal code</label>
                        <input
                          type="number"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleChange}
                          className="form-control"
                        />
                      </div>


                      <div className="text-center">
                        <button type="submit" onClick={handleSave} className="btn btn-success">
                          Save Changes
                        </button>
                        <Link to="/" className="btn btn-outline-info ms-2">
                          Home
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
      <Wishlist>

      </Wishlist>
    </>

  );
};

export default Profile;
