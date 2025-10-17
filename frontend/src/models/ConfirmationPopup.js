import React from "react";
import "../styles/confirmation.css";
import ProceedOrderButton from "../components/buttons/ProceedOrderButton";

export default function ConfirmationPopup({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm account deletion",
  message = "Are you sure you want to delete your account? This action cannot be undone.",
  confirmText = "Yes",
  cancelText = "No"
}) {
  if (!isOpen) return null;

  const handleConfirm = () => {
    if (onConfirm) onConfirm();
  };

  const handleCancel = () => {
    if (onClose) onClose();
  };

  return (
    <div className="confirmation-overlay">
      <div className="confirmation-container">
        {/* Header */}
        <div className="confirmation-header">
          <h2>{title}</h2>
          <button className="confirmation-close" onClick={handleCancel}>
            ×
          </button>
        </div>

        {/* Body */}
        <div className="confirmation-body">
          <p>{message}</p>
        </div>

        {/* Footer / Actions */}
        <div className="confirmation-actions">
          <button
            className="confirmation-cancel-btn"
            onClick={handleCancel}
          >
            {cancelText}
          </button>
          <ProceedOrderButton
            onClick={handleConfirm}
            title={confirmText}
          />
        </div>
      </div>
    </div>
  );
}
