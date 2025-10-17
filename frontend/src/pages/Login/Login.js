import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/login.css';

import eyeIcon from '../../assets/icons/eye.png';
import posLogo from '../../assets/images/POS.png';
import googleIcon from '../../assets/images/google.png';
import ProcessOrderButton from '../../components/buttons/ProceedOrderButton';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      email: '',
      password: ''
    };

    if (!formData.email.trim()) {
      newErrors.email = 'Email or username is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email) && formData.email.length < 3) {
      // Basic validation for email format or minimum username length
      newErrors.email = 'Please enter a valid email or username';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsLoading(true);
      // Handle login logic here
      console.log('Login attempted with:', formData);
      
      // Simulate API call delay
      setTimeout(() => {
        setIsLoading(false);
        
        // Check email and redirect accordingly
        if (formData.email.toLowerCase() === 'admin@gmail.com') {
          // Redirect to dashboard for admin
          navigate('/dashboard');
        } else if (formData.email.toLowerCase() === 'cashier@gmail.com') {
          // Redirect to OrderListPage (Cashier page) for cashier
          navigate('/order-list');
        } else {
          // Default redirect to dashboard for other users
          navigate('/dashboard');
        }
      }, 1500);
    }
  };

  const handleGoogleSignIn = () => {
    // Just log to console, no sign-in, no toaster, no navigation
    console.log('Google OAuth would be initiated here in production');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Logo Section */}
        <div className="logo-section">
          <img 
            src={posLogo} 
            alt="POS Logo" 
            className="logo"
          />
          <h2 className="brand-name">POS</h2>
        </div>

        {/* Welcome Message */}
        <div className="welcome-section">
          <h1 className="welcome-title">Welcome Back!</h1>
          <p className="welcome-subtitle">Please sign in to continue</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="login-form" noValidate>
          {/* Email Input */}
          <div className="input-group">
            <label htmlFor="email" className="input-label">
              Email or username
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="eg. example@email.com"
              className={`input-field ${errors.email ? 'error' : ''}`}
              required
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {/* Password Input */}
          <div className="input-group">
            <label htmlFor="password" className="input-label">
              Password
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="* * * * * * * *"
                className={`input-field password-input ${errors.password ? 'error' : ''}`}
                required
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="password-toggle"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <img 
                  src={eyeIcon} 
                  alt="Toggle password visibility"
                  className={`eye-icon ${showPassword ? 'eye-open' : 'eye-closed'}`}
                />
              </button>
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="form-options">
            <label className="checkbox-container">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="checkbox"
              />
              <span className="checkmark"></span>
              <span className="remember-text">Remember me</span>
            </label>
            <a href="#forgot" className="forgot-password">
              Forgot password?
            </a>
          </div>

          {/* Sign In Button - Using ProcessOrderButton component */}
          <div className="signin-btn-container">
            <ProcessOrderButton 
              type="submit"
              title={isLoading ? "Signing in..." : "Sign in"}
              disabled={isLoading}
            />
          </div>
        </form>

        {/* Divider */}
        <div className="divider">
          <span className="divider-text">Or continue with</span>
        </div>

        {/* Google Sign In */}
        <button 
          onClick={handleGoogleSignIn} 
          className="google-signin-btn"
        >
          <img 
            src={googleIcon} 
            alt="Google" 
            className="google-icon"
          />
          Google
        </button>

        {/* Sign Up Link */}
        <div className="signup-link">
          Don't have an account? 
          <a href="#signup" className="signup-text" onClick={() => navigate('/signup')}> Sign up</a>
        </div>
      </div>
    </div>
  );
};

export default Login;