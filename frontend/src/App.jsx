import React, { useState } from "react";
import "./App.css";

function App() {
  const [profilePic, setProfilePic] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bloodGroup: "",
    rollNumber: "",
    department: "",
    dob: "",
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // simple validation check
    for (const key in formData) {
      if (!formData[key]) {
        alert(`Please fill the ${key} field`);
        return;
      }
    }
    // Email and phone validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    const normalizedPhone = formData.phone.replace(/[^\d+]/g, "");
    const phoneRegex = /^\+?\d{7,15}$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }
    if (!phoneRegex.test(normalizedPhone)) {
      alert("Please enter a valid phone number (7-15 digits, optional +)");
      return;
    }
    if (!profilePic) {
      alert("Profile photo is mandatory");
      return;
    }
    alert("ID Card Generated Successfully ✅");
    
    // Auto-refresh: Reset form data and profile picture
    setFormData({
      name: "",
      email: "",
      phone: "",
      bloodGroup: "",
      rollNumber: "",
      department: "",
      dob: "",
    });
    setProfilePic(null);
    
    // Reset file input
    const fileInput = document.querySelector('.file-input');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  return (
    <div className="body-ctn">
      <div className="idCard-ctn">
        {/* Header Section */}
        <div className="header-ctn">
          <h2>Upload Profile Photo (Mandatory)</h2>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="file-input"
          />
          {profilePic && (
            <img src={profilePic} alt="Profile" className="profile-preview" />
          )}
        </div>

        {/* Content Section */}
        <div className="content-ctn">
          <form className="form-ctn" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              pattern="^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$"
              title="Enter a valid email address (e.g. name@example.com)"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              pattern="^\+?[0-9]{7,15}$"
              title="Enter 7-15 digits, optional leading +"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="bloodGroup"
              placeholder="Blood Group"
              value={formData.bloodGroup}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="rollNumber"
              placeholder="Roll Number"
              value={formData.rollNumber}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              required
            />
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
            />

            <button type="submit" className="submit-btn full-width">
              Generate ID Card
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
