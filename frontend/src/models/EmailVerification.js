import React, { useState, useEffect } from "react";

import "../styles/emailverification.css";
import ProceedOrderButton from "../components/buttons/ProceedOrderButton";
import EyeIcon from "../assets/icons/eye.png";
import CreateNewPassword from "./CreateNewPassword";

export default function EmailVerification({
  isOpen,
  onClose,
  userEmail,
  onVerificationSuccess
}) {
  const [verificationCode, setVerificationCode] = useState("");
  const [timeLeft, setTimeLeft] = useState(180);
  const [showCode, setShowCode] = useState(false);
  const [showCreatePassword, setShowCreatePassword] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  // Reset states when the popup is closed
  useEffect(() => {
    if (!isOpen) {
      setVerificationCode("");
      setTimeLeft(180);
      setShowCode(false);
      setShowCreatePassword(false);
    }
  }, [isOpen]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleResendCode = () => {
    setTimeLeft(180);
    // Add logic to resend verification code
  };

  const handleVerify = () => {
    if (verificationCode) {
      // Show the create password popup first
      setShowCreatePassword(true);
    }
  };

  const handlePasswordSuccess = () => {
    setShowCreatePassword(false);
    // Reset all states
    setVerificationCode("");
    setTimeLeft(180);
    setShowCode(false);
    
    // Call the parent success handler
    if (onVerificationSuccess) {
      onVerificationSuccess();
    }
  };

  const handleCloseCreatePassword = () => {
    setShowCreatePassword(false);
  };

  const handleCloseEmailVerification = () => {
    // Reset all states when closing email verification
    setVerificationCode("");
    setTimeLeft(180);
    setShowCode(false);
    setShowCreatePassword(false);
    onClose();
  };

  const toggleShowCode = () => {
    setShowCode(!showCode);
  };

  // Don't render email verification if create password is open
  if (!isOpen) return null;

  return (
    <>
      {/* Only show email verification when create password is not open */}
      {!showCreatePassword && (
        <div className="email-verification-overlay">
          <div className="email-verification-container">
            <div className="email-verification-header">
              <h2>Forgot password</h2>
              <button className="email-verification-close" onClick={handleCloseEmailVerification}>
                ×
              </button>
            </div>

            <div className="email-verification-content">
              <p>
                A verification code has been sent to your email{" "}
                <span className="email-highlight">{userEmail || "ki*******@gmail.com"}</span>.{" "}
                Please enter the code below to complete the verification process.
              </p>

              <div className="verification-input-group">
                <label htmlFor="verificationCode">Email verification code</label>
                <div className="code-input-container">
                  <input
                    type={showCode ? "text" : "password"}
                    id="verificationCode"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    placeholder="************"
                    maxLength="6"
                  />
                  <img
                    src={EyeIcon}
                    alt="Toggle visibility"
                    className="eye-icon"
                    onClick={toggleShowCode}
                  />
                </div>
              </div>

              <div className="verification-footer">
                <div className="timer-section">
                  <p className="timer">
                    Code expires in: <strong>{formatTime(timeLeft)}</strong>
                  </p>
                  <p className="resend-link">
                    Didn't receive the code?{" "}
                    <button onClick={handleResendCode} className="resend-button">
                      <strong>Resend</strong>
                    </button>
                  </p>
                </div>
              </div>
            </div>

            <div className="verification-action">
              <div className={`verify-button-wrapper ${!verificationCode ? 'disabled' : ''}`}>
                <ProceedOrderButton
                  onClick={!verificationCode ? null : handleVerify}
                  title="Verify email"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create New Password Popup */}
      <CreateNewPassword
        isOpen={showCreatePassword}
        onClose={handleCloseCreatePassword}
        onPasswordSuccess={handlePasswordSuccess}
      />
    </>
  );
}