import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Search from '../components/Search';
import SaveButton from '../components/buttons/SaveButton';
import ProcessOrderButton from '../components/buttons/ProceedOrderButton';
import Discount from './Discount';
import '../styles/addcustomer.css';
import customerIcon from '../assets/icons/customer.png';

// Shared customer data - same as in Discount.js
const sharedCustomers = [
  { id: 1, name: 'Kasun Perera', phone: '0771234567', email: 'kasun@email.com', lastPurchaseAmount: 8500.00 },
  { id: 2, name: 'Nimal Silva', phone: '0772345678', email: 'nimal@email.com', lastPurchaseAmount: 12000.00 },
  { id: 3, name: 'Saman Fernando', phone: '0773456789', email: 'saman@email.com', lastPurchaseAmount: 7500.00 },
  { id: 4, name: 'Kamala Jayasinghe', phone: '0774567890', email: 'kamala@email.com', lastPurchaseAmount: 9500.00 },
  { id: 5, name: 'Ruwan Wijesinghe', phone: '0775678901', email: 'ruwan@email.com', lastPurchaseAmount: 6500.00 }
];

const AddCustomer = ({ isOpen, onClose, totalAmount, onProceedOrder }) => {
  const navigate = useNavigate();
  const [customerData, setCustomerData] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showDiscount, setShowDiscount] = useState(false);
  const [errors, setErrors] = useState({});

  const [customers] = useState(sharedCustomers);
  const [searchResults, setSearchResults] = useState([]);

  // Email validation function
  const validateEmail = (email) => {
    if (!email) return false; // Email is required, so empty is invalid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle search functionality
  const handleSearch = (term) => {
    setSearchTerm(term);
    
    if (term.trim() === '') {
      setSearchResults([]);
      setSelectedCustomer(null);
      return;
    }

    const filtered = customers.filter(customer =>
      customer.name.toLowerCase().includes(term.toLowerCase()) ||
      customer.phone.includes(term) ||
      customer.email.toLowerCase().includes(term.toLowerCase())
    );
    
    setSearchResults(filtered);
  };

  // Handle customer selection from search
  const handleCustomerSelect = (customer) => {
    setSelectedCustomer(customer);
    // DON'T fill the form with customer data - keep form empty for new customer
    setSearchTerm(customer.name);
    setSearchResults([]);
    setErrors({}); // Clear errors when customer is selected
    
    // Clear the form data when selecting an existing customer
    setCustomerData({
      name: '',
      phone: '',
      email: ''
    });
  };

  // Handle customer icon click - Reset everything and keep popup open
  const handleCustomerIconClick = () => {
    // Reset all states to initial values
    setCustomerData({
      name: '',
      phone: '',
      email: ''
    });
    setSearchTerm('');
    setSearchResults([]);
    setSelectedCustomer(null);
    setErrors({});
    setShowDiscount(false);
    
    // The popup remains open, but all fields are cleared
    // User can now search for a different customer or add a new one
  };

  // Handle input changes for new customer
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear selected customer if user starts typing manually in the form
    if (selectedCustomer) {
      setSelectedCustomer(null);
      setSearchTerm(''); // Also clear the search term
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    // If an existing customer is selected, no need to validate the form
    if (selectedCustomer) {
      setErrors({});
      return true;
    }
    
    // Only validate form if no existing customer is selected (creating new customer)
    if (!customerData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!customerData.phone.trim()) {
      newErrors.phone = 'Contact number is required';
    }
    
    // Email validation - email is required
    if (!customerData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(customerData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle save customer
  const handleSave = () => {
    // Only allow saving if creating a new customer (form has data)
    if (selectedCustomer) {
      alert('Cannot save - an existing customer is already selected');
      return;
    }

    if (!validateForm()) {
      return;
    }

    // Here you would typically save to backend
    console.log('Saving customer:', customerData);
    
    // Set as selected customer with lastPurchaseAmount
    const newCustomer = {
      id: Date.now(), // Temporary ID
      ...customerData,
      lastPurchaseAmount: 0 // Default for new customers
    };
    setSelectedCustomer(newCustomer);
    
    // Clear errors on successful save
    setErrors({});
  };

  // Handle proceed order - Open Discount popup
  const handleProceedOrder = () => {
    if (!selectedCustomer && (!customerData.name.trim() || !customerData.phone.trim() || !customerData.email.trim())) {
      if (!validateForm()) {
        return;
      }
    }

    const customerToUse = selectedCustomer || {
      id: Date.now(),
      ...customerData,
      lastPurchaseAmount: 0 // Default for new customers
    };

    // Call the parent's proceed order function
    if (onProceedOrder) {
      onProceedOrder(customerToUse);
    }

    // Open discount popup instead of navigating directly to bill
    setShowDiscount(true);
  };

  // Handle close Discount modal
  const handleDiscountClose = () => {
    setShowDiscount(false);
    handleClose();
  };

  // Handle final order processing from Discount modal
  const handleDiscountProceedOrder = (customer, discountPercentage, finalAmount) => {
    // Call the parent's proceed order function with all details
    if (onProceedOrder) {
      onProceedOrder(customer, discountPercentage, finalAmount);
    }
    handleClose();
  };

  // Handle close
  const handleClose = () => {
    setCustomerData({
      name: '',
      phone: '',
      email: ''
    });
    setSearchTerm('');
    setSearchResults([]);
    setSelectedCustomer(null);
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="addcustomer-overlay" onClick={handleClose}>
        <div className="addcustomer-modal" onClick={(e) => e.stopPropagation()}>
          <div className="addcustomer-header">
            <h2 className="addcustomer-title">Customer details</h2>
            <button className="addcustomer-close-btn" onClick={handleClose}>
              ×
            </button>
          </div>

          <div className="addcustomer-body">
            {/* Search Section with Customer Icon */}
            <div className="addcustomer-search-section">
              <div 
                className="addcustomer-icon-wrapper" 
                onClick={handleCustomerIconClick}
                title="Clear and start over"
              >
                <img src={customerIcon} alt="Customer" className="addcustomer-icon" />
              </div>
              <Search onSearch={handleSearch} />
            </div>

            {/* Search Results Dropdown */}
            {searchResults.length > 0 && (
              <div className="addcustomer-search-results">
                {searchResults.map((customer) => (
                  <div
                    key={customer.id}
                    className={`addcustomer-search-result ${selectedCustomer?.id === customer.id ? 'selected' : ''}`}
                    onClick={() => handleCustomerSelect(customer)}
                  >
                    <div className="addcustomer-info">
                      <div className="addcustomer-name">{customer.name}</div>
                      <div className="addcustomer-details">{customer.phone}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Customer Form - Only show if no customer is selected from search */}
            <div className="addcustomer-form">
              <div className="addcustomer-form-group">
                <label className="addcustomer-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={customerData.name}
                  onChange={handleInputChange}
                  className={`addcustomer-input ${errors.name ? 'addcustomer-input-error' : ''}`}
                  placeholder="Enter customer name"
                  disabled={selectedCustomer} // Disable form when existing customer is selected
                />
                {errors.name && <div className="addcustomer-error-message">{errors.name}</div>}
              </div>

              <div className="addcustomer-form-group">
                <label className="addcustomer-label">Contact number</label>
                <input
                  type="tel"
                  name="phone"
                  value={customerData.phone}
                  onChange={handleInputChange}
                  className={`addcustomer-input ${errors.phone ? 'addcustomer-input-error' : ''}`}
                  placeholder="Enter contact number"
                  disabled={selectedCustomer} // Disable form when existing customer is selected
                />
                {errors.phone && <div className="addcustomer-error-message">{errors.phone}</div>}
              </div>

              <div className="addcustomer-form-group">
                <label className="addcustomer-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={customerData.email}
                  onChange={handleInputChange}
                  className={`addcustomer-input ${errors.email ? 'addcustomer-input-error' : ''}`}
                  placeholder="example@gmail.com"
                  disabled={selectedCustomer} // Disable form when existing customer is selected
                />
                {errors.email && <div className="addcustomer-error-message">{errors.email}</div>}
              </div>

              {/* Save Button - Only show if no customer is selected from search */}
              {!selectedCustomer && (
                <div className="addcustomer-save-section">
                  <SaveButton 
                    onClick={handleSave}
                    title="Save"
                  />
                </div>
              )}
            </div>

            {/* Selected Customer Display - Show when customer is selected from search */}
            {selectedCustomer && (
              <div className="addcustomer-selected">
                <div className="addcustomer-card">
                  <div className="addcustomer-name-large">{selectedCustomer.name}</div>
                  <div className="addcustomer-contact">
                    <span>{selectedCustomer.phone}</span>
                    {selectedCustomer.email && <span>{selectedCustomer.email}</span>}
                  </div>
                </div>
              </div>
            )}

            {/* Total Amount Section */}
            <div className="addcustomer-total-section">
              <span className="addcustomer-total-label">Total amount</span>
              <span className="addcustomer-total-amount">Rs {totalAmount.toLocaleString()}.00</span>
            </div>
          </div>

          <div className="addcustomer-footer">
            <ProcessOrderButton 
              onClick={handleProceedOrder}
              title="Proceed order"
            />
          </div>
        </div>
      </div>

      {/* Discount Modal */}
      <Discount
        isOpen={showDiscount}
        onClose={handleDiscountClose}
        totalAmount={totalAmount}
        customer={selectedCustomer}
        onProceedOrder={handleDiscountProceedOrder}
      />
    </>
  );
};

export default AddCustomer;