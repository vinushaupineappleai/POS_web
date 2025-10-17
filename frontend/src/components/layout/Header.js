// Header.js
import React, { useState } from 'react';
import '../../styles/layout.css';
import userIcon from '../../assets/icons/user.png';
import AdminUserSetting from '../../models/AdminUserSetting';

const Header = ({ 
  title = "", 
  subtitle = "", 
  adminUser = {
    name: "Admin user", // This should be passed from your auth system
    icon: userIcon
  },
  // Add these props to receive the actual logged-in user data
  loggedInUser = null // Pass the actual user object from your authentication
}) => {
  const [showAdminPopup, setShowAdminPopup] = useState(false);

  // Use the logged-in user's name if available, otherwise fall back to adminUser.name
  const displayName = loggedInUser?.name || loggedInUser?.username || adminUser.name;
  const displayIcon = loggedInUser?.profileImage || adminUser.icon;
  const titleSlug = title.toLowerCase().replace(/\s+/g, '-');

  const handleAdminClick = () => {
    setShowAdminPopup(true);
  };

  const handleClosePopup = () => {
    setShowAdminPopup(false);
  };

  const handleAddCashier = (cashierData) => {
    console.log('Add cashier clicked:', cashierData);
    // Add your logic here - you might want to call an API to save the cashier
    // The popup will automatically close after successful submission
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    // Add your logout logic here
    // Clear user session, redirect to login, etc.
    setShowAdminPopup(false);
  };

  const handleDelete = (password) => {
    console.log('Delete account clicked with password:', password);
    // Add your delete logic here
    // Call API to delete account with provided password
    setShowAdminPopup(false);
  };

  return (
    <>
      <header className="header">
        <div className="header-left">
          <h1 data-title={titleSlug}>{title}</h1>
          <h3>{subtitle}</h3>
        </div>
        <div className="header-right">
          <div className="admin-user" onClick={handleAdminClick} style={{cursor: 'pointer'}}>
            <div className="user-icon-container">
              <img src={displayIcon} alt="Admin User" className="user-icon" />
            </div>
            <span>{displayName}</span>
          </div>
        </div>
      </header>

      <AdminUserSetting
        isOpen={showAdminPopup}
        onClose={handleClosePopup}
        userName={displayName}
        userImage={displayIcon}
        onAddCashier={handleAddCashier}
        onLogout={handleLogout}
        onDelete={handleDelete}
      />
    </>
  );
};

export default Header;