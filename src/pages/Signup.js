import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

const Signup = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    userType: "user",
    // Lawyer specific fields
    barNumber: "",
    specialization: "",
    experience: "",
    location: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    }

    // Lawyer specific validations
    if (formData.userType === "lawyer") {
      if (!formData.barNumber) {
        newErrors.barNumber = "Bar number is required";
      }
      if (!formData.specialization) {
        newErrors.specialization = "Specialization is required";
      }
      if (!formData.experience) {
        newErrors.experience = "Experience is required";
      }
      if (!formData.location) {
        newErrors.location = "Location is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Simulate signup - in real app, this would be an API call
      const userData = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        userType: formData.userType,
        ...(formData.userType === "lawyer" && {
          barNumber: formData.barNumber,
          specialization: formData.specialization,
          experience: formData.experience,
          location: formData.location,
        }),
      };

      onLogin(userData, formData.userType);
      navigate(
        formData.userType === "user" ? "/user-dashboard" : "/lawyer-dashboard"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Join LegalKart and get started with legal consultation</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">I am a</label>
            <div className="user-type-selector">
              <label
                className={`user-type-option ${
                  formData.userType === "user" ? "active" : ""
                }`}
              >
                <input
                  type="radio"
                  name="userType"
                  value="user"
                  checked={formData.userType === "user"}
                  onChange={handleChange}
                />
                <div className="option-content">
                  <i className="fas fa-user"></i>
                  <span>Client</span>
                </div>
              </label>
              <label
                className={`user-type-option ${
                  formData.userType === "lawyer" ? "active" : ""
                }`}
              >
                <input
                  type="radio"
                  name="userType"
                  value="lawyer"
                  checked={formData.userType === "lawyer"}
                  onChange={handleChange}
                />
                <div className="option-content">
                  <i className="fas fa-gavel"></i>
                  <span>Lawyer</span>
                </div>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-input ${errors.name ? "error" : ""}`}
              placeholder="Enter your full name"
            />
            {errors.name && (
              <span className="error-message">{errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${errors.email ? "error" : ""}`}
              placeholder="Enter your email"
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`form-input ${errors.phone ? "error" : ""}`}
              placeholder="Enter your phone number"
            />
            {errors.phone && (
              <span className="error-message">{errors.phone}</span>
            )}
          </div>

          {formData.userType === "lawyer" && (
            <>
              <div className="form-group">
                <label className="form-label">Bar Number</label>
                <input
                  type="text"
                  name="barNumber"
                  value={formData.barNumber}
                  onChange={handleChange}
                  className={`form-input ${errors.barNumber ? "error" : ""}`}
                  placeholder="Enter your bar number"
                />
                {errors.barNumber && (
                  <span className="error-message">{errors.barNumber}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Specialization</label>
                <select
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  className={`form-select ${
                    errors.specialization ? "error" : ""
                  }`}
                >
                  <option value="">Select specialization</option>
                  <option value="criminal">Criminal Law</option>
                  <option value="civil">Civil Law</option>
                  <option value="corporate">Corporate Law</option>
                  <option value="family">Family Law</option>
                  <option value="property">Property Law</option>
                  <option value="tax">Tax Law</option>
                  <option value="immigration">Immigration Law</option>
                  <option value="employment">Employment Law</option>
                </select>
                {errors.specialization && (
                  <span className="error-message">{errors.specialization}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Years of Experience</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className={`form-select ${errors.experience ? "error" : ""}`}
                >
                  <option value="">Select experience</option>
                  <option value="0-2">0-2 years</option>
                  <option value="3-5">3-5 years</option>
                  <option value="6-10">6-10 years</option>
                  <option value="10+">10+ years</option>
                </select>
                {errors.experience && (
                  <span className="error-message">{errors.experience}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className={`form-input ${errors.location ? "error" : ""}`}
                  placeholder="Enter your location"
                />
                {errors.location && (
                  <span className="error-message">{errors.location}</span>
                )}
              </div>
            </>
          )}

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`form-input ${errors.password ? "error" : ""}`}
              placeholder="Create a password"
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`form-input ${errors.confirmPassword ? "error" : ""}`}
              placeholder="Confirm your password"
            />
            {errors.confirmPassword && (
              <span className="error-message">{errors.confirmPassword}</span>
            )}
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" required />
              <span>
                I agree to the <Link to="/terms">Terms of Service</Link> and{" "}
                <Link to="/privacy">Privacy Policy</Link>
              </span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary auth-btn">
            <i className="fas fa-user-plus"></i>
            Create Account
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
