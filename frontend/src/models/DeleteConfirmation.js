import React from "react";
import "../styles/deleteconfirmation.css";

export default function DeleteConfirmation({
  isOpen,
  onClose,
  onConfirm,
  title = "Delete product attribute",
  message = 'Click "yes" to delete the product attribute.',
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
    <div className="delete-overlay">
      <div className="delete-container">
        <div className="delete-header">
          <h2>{title}</h2>
          <button className="delete-close" onClick={handleCancel}>
            ×
          </button>
        </div>

        <div className="delete-body">
          <p>{message}</p>
        </div>

        <div className="delete-actions">
          <button
            className="delete-cancel-btn"
            onClick={handleCancel}
          >
            {cancelText}
          </button>
          <button
            className="delete-confirm-btn"
            onClick={handleConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}