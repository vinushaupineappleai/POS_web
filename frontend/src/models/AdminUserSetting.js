import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";
import AddCashier from "./AddCashier";
import AccountDelete from "./AccountDelete";
import NeedHelp from "./NeedHelp"; 

// Import icons
import termsIcon from "../assets/icons/terms.png";
import notificationIcon from "../assets/icons/notification.png";
import paymentIcon from "../assets/icons/payment.png";
import helpIcon from "../assets/icons/help.png";
import deleteIcon from "../assets/icons/delete.png";
import userIcon from "../assets/icons/user.png";
import addIcon from "../assets/icons/add.png";
import logoutIcon from "../assets/icons/logout.png";

export default function AdminUserSetting({
  isOpen,
  onClose,
  userName = "Admin User",
  userImage,
  onAddCashier,
  onLogout,
  onDelete
}) {
  const navigate = useNavigate();
  const [showAddCashier, setShowAddCashier] = useState(false);
  const [showAccountDelete, setShowAccountDelete] = useState(false);
  const [showNeedHelp, setShowNeedHelp] = useState(false); 

  if (!isOpen && !showAddCashier && !showAccountDelete && !showNeedHelp) return null;

  const handleNavigation = (path) => {
    navigate(path);
    onClose();
  };

  const handleAddCashierClick = () => {
    setShowAddCashier(true);
  };

  const handleCashierClose = () => {
    setShowAddCashier(false);
  };

  const handleCashierSubmit = (cashierData) => {
    console.log("New cashier:", cashierData);

    if (onAddCashier) {
      onAddCashier(cashierData);
    }

    setShowAddCashier(false);
  };

  const handleLogout = () => {
    // Navigate to login page
    navigate('/login');
    
    // Call the onLogout callback if provided
    if (onLogout) onLogout();
    
    // Close the admin popup
    onClose();
  };

  const handleDeleteAccount = (password) => {
    console.log("Deleting account with password:", password);
    if (onDelete) onDelete(password);
    setShowAccountDelete(false);
  };

  const handleAccountDeleteClose = () => {
    setShowAccountDelete(false);
  };

  const handleNeedHelpClick = () => {
    setShowNeedHelp(true);
  };

  const handleNeedHelpClose = () => {
    setShowNeedHelp(false);
  };

  return (
    <>
      {/* Admin User Popup - Only show when not showing other modals */}
      {isOpen && !showAddCashier && !showAccountDelete && !showNeedHelp && (
        <div className="admin-popup-overlay">
          <div className="admin-popup-container">
            {/* Header with Close button only */}
            <div className="admin-popup-header">
              <h2>Admin user</h2>
              <div className="admin-header-actions">
                <button className="admin-popup-close" onClick={onClose}>
                  ×
                </button>
              </div>
            </div>

            {/* User Profile Section */}
            <div className="admin-user-profile">
              <div className="admin-user-avatar">
                {userImage ? (
                  <img src={userImage} alt="User" />
                ) : (
                  <img src={userIcon} alt="User" className="admin-user-icon" />
                )}
              </div>
              <h3 className="admin-username">{userName}</h3>
            </div>

            {/* Action Buttons Container - Add Cashier and Logout side by side */}
            <div className="admin-action-buttons">
              {/* Add Cashier Button */}
              <button className="add-cashier-button" onClick={handleAddCashierClick}>
                <img src={addIcon} alt="Add Cashier" className="add-cashier-icon" />
                <span>Add cashier</span>
              </button>

              {/* Logout Button */}
              <button className="logout-button" onClick={handleLogout}>
                <img src={logoutIcon} alt="Logout" className="logout-icon" />
                <span>Logout</span>
              </button>
            </div>

            {/* Navigation Menu */}
            <div className="admin-nav-menu">
              <div
                className="admin-nav-item"
                onClick={() => handleNavigation('/notification')}
              >
                <img src={notificationIcon} alt="Notification" className="admin-nav-icon" />
                <div className="admin-nav-content">
                  <span className="admin-nav-title">Notification</span>
                  <span className="admin-nav-subtitle">Customize your notification settings</span>
                </div>
              </div>

              <div
                className="admin-nav-item"
                onClick={() => handleNavigation('/payment-gateway')}
              >
                <img src={paymentIcon} alt="Payment" className="admin-nav-icon" />
                <div className="admin-nav-content">
                  <span className="admin-nav-title">Payment gateway</span>
                  <span className="admin-nav-subtitle">Manage your payment methods and security</span>
                </div>
              </div>

              <div
                className="admin-nav-item"
                onClick={() => handleNavigation('/terms-conditions')}
              >
                <img src={termsIcon} alt="Terms" className="admin-nav-icon" />
                <div className="admin-nav-content">
                  <span className="admin-nav-title">Terms & conditions</span>
                  <span className="admin-nav-subtitle">View our terms of service and conditions</span>
                </div>
              </div>

              <div
                className="admin-nav-item"
                onClick={handleNeedHelpClick} 
              >
                <img src={helpIcon} alt="Help" className="admin-nav-icon" />
                <div className="admin-nav-content">
                  <span className="admin-nav-title">Need help</span>
                  <span className="admin-nav-subtitle">Get the help you need here</span>
                </div>
              </div>

              <div
                className="admin-nav-item"
                onClick={() => setShowAccountDelete(true)}
              >
                <img src={deleteIcon} alt="Deletion" className="admin-nav-icon" />
                <div className="admin-nav-content">
                  <span className="admin-nav-title">Deletion</span>
                  <span className="admin-nav-subtitle">Permanently delete your account and data</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Cashier Modal */}
      {showAddCashier && (
        <AddCashier
          isOpen={showAddCashier}
          onClose={handleCashierClose}
          onSubmit={handleCashierSubmit}
        />
      )}

      {/* Account Delete Modal */}
      {showAccountDelete && (
        <AccountDelete
          isOpen={showAccountDelete}
          onClose={handleAccountDeleteClose}
          onDeleteAccount={handleDeleteAccount}
        />
      )}

      {/* Need Help Modal */}
      {showNeedHelp && (
        <NeedHelp
          isOpen={showNeedHelp}
          onClose={handleNeedHelpClose}
        />
      )}
    </>
  );
}