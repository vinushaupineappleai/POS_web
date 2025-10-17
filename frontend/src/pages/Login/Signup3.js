import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/signup3.css';
import SignupStepper from '../../components/stepper/SignupStepper';
import ProcessOrderButton from '../../components/buttons/ProceedOrderButton';
import eyeIcon from '../../assets/icons/eye.png';

const Signup3 = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(4);
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [formData, setFormData] = useState({
    emailAddress: '',
    username: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    navigate('/signup4');
  };

  const handlePrevious = () => {
    navigate('/signup2');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleTermsChange = (e) => {
    setAgreedToTerms(e.target.checked);
  };

  return (
    <div className="signup3-container">
      {/* Stepper */}
      <div className="signup3-stepper">
        <SignupStepper currentStep={currentStep} />
      </div>

      {/* Form Content - Step 4 */}
      <div className="signup3-form">
        <div className="form-card3">
          <div className="input-group3">
            <label className="input-label3">
              Email address
            </label>
            <input
              type="email"
              name="emailAddress"
              value={formData.emailAddress}
              onChange={handleInputChange}
              placeholder="example@gmail.com"
              className="input-field3"
              required
            />
          </div>

          <div className="input-group3">
            <label className="input-label3">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="example@gmail.com"
              className="input-field3"
              required
            />
          </div>

          <div className="input-group3">
            <label className="input-label3">
              Password
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="* * * * * *"
                className="input-field3 password-input"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={togglePasswordVisibility}
              >
                <img src={eyeIcon} alt="Toggle password visibility" className="eye-icon" />
              </button>
            </div>
          </div>

          <div className="terms-section">
            <label className="terms-checkbox">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={handleTermsChange}
                className="checkbox-input"
              />
              <span className="checkmark"></span>
              <span className="terms-text">
                By checking this box, you agree to our terms of service and privacy policy.
              </span>
            </label>
          </div>

          <div className="form-navigation3">
            <button 
              type="button" 
              onClick={handlePrevious}
              className="previous-btn3"
            >
              Previous
            </button>
            <ProcessOrderButton 
              onClick={handleNext} 
              title="Next"
              disabled={!agreedToTerms}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup3;