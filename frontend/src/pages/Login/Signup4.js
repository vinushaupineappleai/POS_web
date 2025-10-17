import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/signup4.css';
import SignupStepper from '../../components/stepper/SignupStepper';
import ProcessOrderButton from '../../components/buttons/ProceedOrderButton';
import eyeIcon from '../../assets/icons/eye.png';

const Signup4 = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(5); // Step 5: Email verification
  const [showVerificationCode, setShowVerificationCode] = useState(false);
  const [formData, setFormData] = useState({
    emailVerificationCode: ''
  });
  const [timeLeft, setTimeLeft] = useState(259); // 2:59 in seconds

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

  const handleVerifyEmail = () => {
    // Add email verification logic here
    console.log('Verifying email with code:', formData.emailVerificationCode);
    // After successful verification, navigate to AccountCreated page
    navigate('/account-created');
  };

  const handleResend = () => {
    setTimeLeft(259); // Reset timer to 2:59
    // Add resend verification code logic here
    console.log('Resending email verification code...');
  };

  const toggleVerificationCodeVisibility = () => {
    setShowVerificationCode(!showVerificationCode);
  };

  return (
    <div className="signup4-container">
      {/* Stepper */}
      <div className="signup4-stepper">
        <SignupStepper currentStep={currentStep} />
      </div>

      {/* Form Content - Step 5 */}
      <div className="signup4-form">
        <div className="form-card4">
          <div className="verification-content4">
            <p className="verification-description4">
              Verification code is sent to the registered email for authentication
            </p>
            
            <div className="input-group4">
              <label className="input-label4">
                Email verification code
              </label>
              <div className="verification-input-wrapper">
                <input
                  type={showVerificationCode ? "text" : "password"}
                  name="emailVerificationCode"
                  value={formData.emailVerificationCode}
                  onChange={handleInputChange}
                  placeholder="* * * * * *"
                  className="input-field4 verification-input"
                  maxLength={10}
                  required
                />
                <button
                  type="button"
                  className="verification-toggle"
                  onClick={toggleVerificationCodeVisibility}
                >
                  <img src={eyeIcon} alt="Toggle verification code visibility" className="eye-icon4" />
                </button>
              </div>
            </div>

            <div className="timer-section4">
              <p className="timer-text4">
                Code expires in: <span className="timer-countdown4">{formatTime(timeLeft)}</span>
              </p>
              <p className="resend-text4">
                Didn't receive the code? 
                <button 
                  type="button" 
                  className="resend-link4"
                  onClick={handleResend}
                  disabled={timeLeft > 0}
                >
                  Resend
                </button>
              </p>
            </div>

            <div className="verify-button-section">
              <ProcessOrderButton onClick={handleVerifyEmail} title="Verify email" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup4;