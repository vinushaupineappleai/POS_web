import React, { useState } from "react";
import "../styles/emailverification.css";
import ProceedOrderButton from "../components/buttons/ProceedOrderButton";
import EyeIcon from "../assets/icons/eye.png";
import SuggestIcon from "../assets/icons/suggest.png";
import CopyIcon from "../assets/icons/copy.png";
import Successful from "./Successful";

export default function CreateNewPassword({
  isOpen,
  onClose,
  onPasswordSuccess
}) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const toggleShowNewPassword = () => {
    setShowNewPassword(!showNewPassword);
  };

  const toggleShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const generateRandomPassword = () => {
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    const allChars = lowercase + uppercase + numbers + symbols;
    let password = '';

    // Ensure at least one character from each category
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];

    // Fill the rest randomly to make it 12 characters total
    for (let i = 4; i < 12; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Shuffle the password
    return password.split('').sort(() => Math.random() - 0.5).join('');
  };

  const handleSuggestPassword = () => {
    const suggestedPassword = generateRandomPassword();
    setNewPassword(suggestedPassword);
    setConfirmPassword(suggestedPassword);
  };

  const handleCopyPassword = async () => {
    if (newPassword) {
      try {
        await navigator.clipboard.writeText(newPassword);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy password:", err);
      }
    }
  };

  const handleSubmit = () => {
    if (newPassword && confirmPassword && newPassword === confirmPassword) {
      // Show success popup
      setShowSuccessPopup(true);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccessPopup(false);
    if (onPasswordSuccess) {
      onPasswordSuccess(newPassword);
    }
    // Reset form and close the entire modal
    setNewPassword("");
    setConfirmPassword("");
    if (onClose) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Create New Password Popup - hide when success popup is showing */}
      {!showSuccessPopup && (
        <div className="create-password-overlay">
          <div className="create-password-container">
            <div className="create-password-header">
              <h2>Create new password</h2>
              <button className="create-password-close" onClick={onClose}>
                ×
              </button>
            </div>

            <div className="create-password-content">
              <p>
                Your new password must be different from previous used passwords.
              </p>

              <div className="password-input-group">
                <label htmlFor="newPassword">New password</label>
                <div className="password-input-container">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    id="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                  />
                  <img
                    src={EyeIcon}
                    alt="Toggle visibility"
                    className="eye-icon"
                    onClick={toggleShowNewPassword}
                  />
                </div>
              </div>

              <div className="password-input-group">
                <label htmlFor="confirmPassword">Confirm password</label>
                <div className="password-input-container">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                  />
                  <img
                    src={EyeIcon}
                    alt="Toggle visibility"
                    className="eye-icon"
                    onClick={toggleShowConfirmPassword}
                  />
                </div>
              </div>

              {/* Password Actions */}
              <div className="password-actions">
                <div className="password-action-buttons">
                  <button type="button" className="suggest-password-btn" onClick={handleSuggestPassword}>
                    <img src={SuggestIcon} alt="Suggest password" className="action-icon" />
                    <span>Suggest password</span>
                  </button>

                  <div className="copy-password-container">
                    <button type="button" className="copy-password-btn" onClick={handleCopyPassword} disabled={!newPassword}>
                      <img src={CopyIcon} alt="Copy password" className="action-icon" />
                      <span>Copy password</span>
                    </button>
                    {copied && (
                      <div className="password-copied-message">
                        Password copied!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="create-password-action">
              <div className={`create-password-button-wrapper ${!newPassword || !confirmPassword || newPassword !== confirmPassword ? 'disabled' : ''}`}>
                <ProceedOrderButton
                  onClick={(!newPassword || !confirmPassword || newPassword !== confirmPassword) ? null : handleSubmit}
                  title="Reset password"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup using Successful component */}
      <Successful
        isOpen={showSuccessPopup}
        title="Password reset is successful!"
        message="Your password has been successfully reset"
        onClose={handleSuccessClose}
      />
    </>
  );
}