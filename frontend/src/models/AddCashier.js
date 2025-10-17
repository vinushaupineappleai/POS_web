import React, { useState } from "react";
import "../styles/cashier.css";

// Import new icons
import suggestIcon from "../assets/icons/suggest.png";
import eyeIcon from "../assets/icons/eye.png";
import copyIcon from "../assets/icons/copy.png";

// Import ProceedOrderButton instead of AddButton
import ProcessOrderButton from "../components/buttons/ProceedOrderButton";
import { useToast } from "../contexts/ToastContext"; // Add toast context

export default function AddCashier({ isOpen, onClose, onSubmit }) {
  const { showToast } = useToast(); // Initialize toast
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const generatePassword = () => {
    const length = 12;
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return password;
  };

  const handleSuggestPassword = () => {
    const suggestedPassword = generatePassword();
    setFormData({
      ...formData,
      password: suggestedPassword,
      confirmPassword: suggestedPassword
    });
    
    // Clear password errors when suggesting a password
    if (errors.password || errors.confirmPassword) {
      setErrors({
        ...errors,
        password: "",
        confirmPassword: ""
      });
    }
  };

  const handleCopyPassword = () => {
    navigator.clipboard.writeText(formData.password);
    setCopied(true);
    
    // Hide the confirmation message after 2 seconds
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    if (onSubmit) {
      onSubmit(formData);
    }

    // Show success toast
    showToast("Success", "Cashier successfully added", "success");

    // Reset form
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
    setErrors({});
    
    // Close the popup
    onClose();
  };

  const handleClose = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
    setErrors({});
    setCopied(false);
    onClose();
  };

  return (
    <div className="add-cashier-overlay">
      <div className="add-cashier-container">
        {/* Header */}
        <div className="add-cashier-header">
          <h2>Add cashier</h2>
          <button className="add-cashier-close" onClick={handleClose}>
            ×
          </button>
        </div>

        {/* Content */}
        <div className="add-cashier-content">
          <div className="add-cashier-section">
            <h3 className="add-cashier-section-title">Basic details</h3>
            <p className="add-cashier-section-description">
              Provide the cashier's full name along with their email and password.
            </p>
          </div>

          <form className="add-cashier-form" onSubmit={handleSubmit}>
            {/* Name Input */}
            <div className="add-cashier-input-group">
              <label className="add-cashier-label">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="eg. John"
                className="add-cashier-input"
              />
              {errors.name && <span style={{color: 'red', fontSize: '12px'}}>{errors.name}</span>}
            </div>

            {/* Email Input */}
            <div className="add-cashier-input-group">
              <label className="add-cashier-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="eg. example@gmail.com"
                className="add-cashier-input"
              />
              {errors.email && <span style={{color: 'red', fontSize: '12px'}}>{errors.email}</span>}
            </div>

            {/* Password Input */}
            <div className="add-cashier-input-group">
              <label className="add-cashier-label">Password</label>
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  className="add-cashier-input"
                />
                <button 
                  type="button" 
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <img src={eyeIcon} alt="Toggle visibility" className="password-toggle-icon" />
                </button>
              </div>
              {errors.password && <span style={{color: 'red', fontSize: '12px'}}>{errors.password}</span>}
              
              <div className="add-cashier-password-actions">
                <button 
                  type="button" 
                  className="add-cashier-suggest-btn"
                  onClick={handleSuggestPassword}
                >
                  <img src={suggestIcon} alt="Suggest password" className="action-icon" />
                  Suggest password
                </button>
                <div className="copy-password-container">
                  <button 
                    type="button" 
                    className="add-cashier-copy-btn"
                    onClick={handleCopyPassword}
                    disabled={!formData.password}
                  >
                    <img src={copyIcon} alt="Copy password" className="action-icon" />
                    Copy password
                  </button>
                  {copied && (
                    <div className="password-copied-message">
                      Password copied!
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div className="add-cashier-input-group">
              <label className="add-cashier-label">Confirm password</label>
              <div className="password-input-container">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  className="add-cashier-input"
                />
                <button 
                  type="button" 
                  className="password-toggle-btn"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <img src={eyeIcon} alt="Toggle visibility" className="password-toggle-icon" />
                </button>
              </div>
              {errors.confirmPassword && <span style={{color: 'red', fontSize: '12px'}}>{errors.confirmPassword}</span>}
            </div>
          </form>
        </div>

        {/* Footer - Updated to use ProcessOrderButton */}
        <div className="add-cashier-footer">
          <ProcessOrderButton onClick={handleSubmit} title="Create cashier" />
        </div>
      </div>
    </div>
  );
}