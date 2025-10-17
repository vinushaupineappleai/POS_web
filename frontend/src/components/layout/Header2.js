import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/header2.css';
import LogoutButton from '../buttons/LogoutButton';

const Header2 = ({ 
  title = "", 
  subtitle = "", 
  loggedInUser = null
}) => {
  const navigate = useNavigate();
  const titleSlug = title.toLowerCase().replace(/\s+/g, '-');

  const handleLogout = () => {
    console.log('Logout clicked');
    // Add your logout logic here
    // Clear user session, redirect to login, etc.
    
    // Clear any stored user data (if exists)
    localStorage.removeItem('userToken');
    localStorage.removeItem('userEmail');
    
    // Redirect to login page
    navigate('/login');
  };

  return (
    <header className="header2">
      <div className="header2-left">
        <h1 data-title={titleSlug}>{title}</h1>
        <h3>{subtitle}</h3>
      </div>
      <div className="header2-right">
        <LogoutButton onClick={handleLogout} title="Logout" />
      </div>
    </header>
  );
};

export default Header2;