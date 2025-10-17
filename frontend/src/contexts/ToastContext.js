// src/contexts/ToastContext.js
import React, { createContext, useContext, useState } from 'react';
import '../styles/toastContext.css';

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({
    isVisible: false,
    title: '',
    message: '',
    duration: 2000,
    type: 'success'
  });

  const showToast = (title, message, type = 'success', duration = 2000) => {
    setToast({
      isVisible: true,
      title,
      message,
      duration,
      type
    });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const Toast = ({ title, message, duration, onClose, type = 'success' }) => {
    React.useEffect(() => {
      const timer = setTimeout(() => {
        if (onClose) onClose();
      }, duration);
      return () => clearTimeout(timer);
    }, [duration, onClose]);

    const getIcon = () => {
      switch (type) {
        case 'success': return '✅';
        case 'error': return '❌';
        case 'warning': return '⚠️';
        case 'info': return 'ℹ️';
        default: return '✅';
      }
    };

    return (
      <div className={`toast-container toast-${type}`}>
        <div className="toast-icon">{getIcon()}</div>
        <div className="toast-content">
          <strong className="toast-title">{title}</strong>
          <p className="toast-message">{message}</p>
        </div>
      </div>
    );
  };

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      {toast.isVisible && (
        <Toast
          title={toast.title}
          message={toast.message}
          duration={toast.duration}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </ToastContext.Provider>
  );
};