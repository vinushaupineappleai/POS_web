import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/signup.css';
import SignupStepper from '../../components/stepper/SignupStepper';
import ProcessOrderButton from '../../components/buttons/ProceedOrderButton';

const Signup = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: '',
    address: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    navigate('/signup1');
  };

  return (
    <div className="signup-container">
      {/* Stepper */}
      <div className="signup-stepper">
        <SignupStepper currentStep={currentStep} />
      </div>

      {/* Form Content - Only Step 1 */}
      <div className="signup-form">
        <div className="form-card">
          <div className="input-group">
            <label className="input-label">
              Business name
            </label>
            <input
              type="text"
              name="businessName"
              value={formData.businessName}
              onChange={handleInputChange}
              placeholder="eg_John"
              className="input-field"
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">
              Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="eg_John"
              className="input-field"
              required
            />
          </div>
          <div className="form-navigation">
            <ProcessOrderButton onClick={handleNext} title="Next" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;