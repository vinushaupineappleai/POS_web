import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/signup1.css';
import SignupStepper from '../../components/stepper/SignupStepper';
import ProcessOrderButton from '../../components/buttons/ProceedOrderButton';
import calendarIcon from '../../assets/icons/calendar.png';

const Signup1 = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(2);
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    dob: '',
    phoneNumber: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGenderChange = (e) => {
    setFormData(prev => ({
      ...prev,
      gender: e.target.value
    }));
  };

  const handleNext = () => {
    navigate('/signup2');
  };

  const handlePrevious = () => {
    navigate('/signup');
  };

  return (
    <div className="signup1-container">
      {/* Stepper */}
      <div className="signup1-stepper">
        <SignupStepper currentStep={currentStep} />
      </div>

      {/* Form Content - Step 2 */}
      <div className="signup1-form">
        <div className="form-card1">
          <div className="input-group1">
            <label className="input-label1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="eg_John"
              className="input-field1"
              required
            />
          </div>

          <div className="input-group1">
            <label className="input-label1">
              Gender
            </label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={formData.gender === 'male'}
                  onChange={handleGenderChange}
                />
                <span className="radio-text">Male</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={formData.gender === 'female'}
                  onChange={handleGenderChange}
                />
                <span className="radio-text">Female</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="gender"
                  value="prefer-not-to-say"
                  checked={formData.gender === 'prefer-not-to-say'}
                  onChange={handleGenderChange}
                />
                <span className="radio-text">Prefer not to say</span>
              </label>
            </div>
          </div>

          <div className="input-group1">
            <label className="input-label1">
              DOB
            </label>
            <div className="date-input-wrapper">
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleInputChange}
                placeholder="dd/mm/yyyy"
                className="input-field1 date-input"
                required
              />
              <img src={calendarIcon} alt="Calendar" className="calendar-icon" />
            </div>
          </div>

          <div className="input-group1">
            <label className="input-label1">
              Phone number
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              placeholder="+94 xx xxx xxxx"
              className="input-field1"
              required
            />
          </div>

          <div className="form-navigation1">
            <button 
              type="button" 
              onClick={handlePrevious}
              className="previous-btn"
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

export default Signup1;