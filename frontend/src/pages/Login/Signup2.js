import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/signup2.css';
import SignupStepper from '../../components/stepper/SignupStepper';
import ProcessOrderButton from '../../components/buttons/ProceedOrderButton';
import eyeIcon from '../../assets/icons/eye.png'; // Import the eye icon

const Signup2 = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(3);
  const [formData, setFormData] = useState({
    verificationCode: ''
  });
  const [timeLeft, setTimeLeft] = useState(259); // 2:59 in seconds
  const [showVerificationCode, setShowVerificationCode] = useState(false); // State for showing verification code

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    navigate('/signup3');
  };

  const handlePrevious = () => {
    navigate('/signup1');
  };

  const handleResend = () => {
    setTimeLeft(259); // Reset timer to 2:59
    // Add resend verification code logic here
  };

  const toggleVerificationCodeVisibility = () => {
    setShowVerificationCode(!showVerificationCode);
  };

  return (
    <div className="signup2-container">
      {/* Stepper */}
      <div className="signup2-stepper">
        <SignupStepper currentStep={currentStep} />
      </div>

      {/* Form Content - Step 3 */}
      <div className="signup2-form">
        <div className="form-card2">
          <div className="verification-content">
            <p className="verification-description">
              Verification code is sent to the registered Phone number for <br/> authentication
            </p> 
            
            <div className="input-group2">
              <label className="input-label2">
                Phone number verification code
              </label>
              <div className="verification-input-wrapper">
                <input
                  type={showVerificationCode ? 'text' : 'password'}
                  name="verificationCode"
                  value={formData.verificationCode}
                  onChange={handleInputChange}
                  placeholder="Enter verification code"
                  className="input-field2 verification-input"
                  maxLength={6}
                  required
                />
                <button
                  type="button"
                  onClick={toggleVerificationCodeVisibility}
                  className="verification-toggle"
                  aria-label={showVerificationCode ? 'Hide verification code' : 'Show verification code'}
                >
                  <img 
                    src={eyeIcon} 
                    alt="Toggle verification code visibility"
                    className={`eye-icon ${showVerificationCode ? 'eye-open' : 'eye-closed'}`}
                  />
                </button>
              </div>
            </div>

            <div className="timer-section">
              <p className="timer-text">
                Code expires in: <span className="timer-countdown">{formatTime(timeLeft)}</span>
              </p>
              <p className="resend-text">
                Didn't receive the code? 
                <button 
                  type="button" 
                  className="resend-link"
                  onClick={handleResend}
                  disabled={timeLeft > 0}
                >
                  Resend
                </button>
              </p>
            </div>
          </div>

          <div className="form-navigation2">
            <button 
              type="button" 
              onClick={handlePrevious}
              className="previous-btn2"
            >
              Previous
            </button>
            <ProcessOrderButton onClick={handleNext} title="Next" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup2;