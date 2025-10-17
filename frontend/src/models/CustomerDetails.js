import React, { useState, useEffect } from 'react';
import Search from '../components/Search';
import ProcessOrderButton from '../components/buttons/ProceedOrderButton';
import AddCustomer from './AddCustomer';
import Discount from './Discount';
import '../styles/customerdetails.css';
import customerIcon from '../assets/icons/customer.png';

// Shared customer data - same as in Discount.js
const sharedCustomers = [
  { id: 1, name: 'Kishana', phone: '0776612445', email: 'example@gmail.com', lastPurchaseAmount: 10540.00 },
  { id: 2, name: 'Kasun Perera', phone: '0771234567', email: 'kasun@email.com', lastPurchaseAmount: 8500.00 },
  { id: 3, name: 'Nimal Silva', phone: '0772345678', email: 'nimal@email.com', lastPurchaseAmount: 12000.00 },
  { id: 4, name: 'Saman Fernando', phone: '0773456789', email: 'saman@email.com', lastPurchaseAmount: 7500.00 },
  { id: 5, name: 'Kamala Jayasinghe', phone: '0774567890', email: 'kamala@email.com', lastPurchaseAmount: 9500.00 }
];

const CustomerDetails = ({ isOpen, onClose, totalAmount, onProceedOrder, onCustomerSelect, selectedCustomer }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [localSelectedCustomer, setLocalSelectedCustomer] = useState(selectedCustomer);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showDiscount, setShowDiscount] = useState(false);

  const [customers] = useState(sharedCustomers);
  const [searchResults, setSearchResults] = useState([]);

  // Update local selected customer when prop changes
  useEffect(() => {
    setLocalSelectedCustomer(selectedCustomer);
  }, [selectedCustomer]);

  // Handle search functionality
  const handleSearch = (term) => {
    setSearchTerm(term);
    
    if (term.trim() === '') {
      setSearchResults([]);
      return;
    }

    const filtered = customers.filter(customer =>
      customer.name.toLowerCase().includes(term.toLowerCase()) ||
      customer.phone.includes(term) ||
      customer.email.toLowerCase().includes(term.toLowerCase())
    );
    
    setSearchResults(filtered);
  };

  // Handle customer selection
  const handleCustomerSelect = (customer) => {
    setLocalSelectedCustomer(customer);
    if (onCustomerSelect) {
      onCustomerSelect(customer);
    }
    setSearchTerm(customer.name);
    setSearchResults([]);
  };

  // Handle customer icon click - open AddCustomer modal and close current modal
  const handleCustomerIconClick = () => {
    setShowAddCustomer(true);
  };

  // Handle proceed order - Open Discount popup
  const handleProceedOrder = () => {
    if (!localSelectedCustomer) {
      alert('Please select a customer');
      return;
    }

    // Open discount popup
    setShowDiscount(true);
  };

  // Handle customer from AddCustomer modal
  const handleAddCustomerProceed = (customer) => {
    setLocalSelectedCustomer(customer);
    if (onCustomerSelect) {
      onCustomerSelect(customer);
    }
    setShowAddCustomer(false);
    
    // Open discount popup after customer creation
    setShowDiscount(true);
  };

  // Handle close AddCustomer modal without proceeding
  const handleAddCustomerClose = () => {
    setShowAddCustomer(false);
  };

  // Handle close Discount modal
  const handleDiscountClose = () => {
    setShowDiscount(false);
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
    setSearchTerm('');
    setSearchResults([]);
    setLocalSelectedCustomer(null);
    onClose();
  };

  // Don't render anything if neither modal should be open
  if (!isOpen && !showAddCustomer && !showDiscount) return null;

  return (
    <>
      {/* Customer Details Modal - Hide when AddCustomer or Discount is open */}
      {isOpen && !showAddCustomer && !showDiscount && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="customer-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Customer details</h2>
              <button className="close-btn" onClick={handleClose}>
                ×
              </button>
            </div>

            <div className="modal-body">
              <div className="search-section">
                <div className="customer-icon-wrapper" onClick={handleCustomerIconClick}>
                  <img src={customerIcon} alt="Customer" className="customer-icon" />
                </div>
                <Search onSearch={handleSearch} />
              </div>

              {/* Search Results Dropdown */}
              {searchResults.length > 0 && (
                <div className="search-results-dropdown">
                  {searchResults.map((customer) => (
                    <div
                      key={customer.id}
                      className={`search-result-item ${localSelectedCustomer?.id === customer.id ? 'selected' : ''}`}
                      onClick={() => handleCustomerSelect(customer)}
                    >
                      <div className="customer-info">
                        <div className="customer-name">{customer.name}</div>
                        <div className="customer-details">{customer.phone}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Selected Customer Display - ONLY NAME AND PHONE */}
              {localSelectedCustomer && (
                <div className="selected-customer">
                  <div className="customer-card">
                    <div className="customer-name-large">{localSelectedCustomer.name}</div>
                    <div className="customer-contact">
                      <span>{localSelectedCustomer.phone}</span>
                      {/* Email and last purchase amount removed from CustomerDetails */}
                    </div>
                  </div>
                </div>
              )}

              <div className="total-amount-section">
                <span className="total-label">Total amount</span>
                <span className="total-amount">Rs {totalAmount.toLocaleString()}.00</span>
              </div>
            </div>

            <div className="modal-footer">
              <ProcessOrderButton 
                onClick={handleProceedOrder}
                title="Proceed order"
              />
            </div>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      <AddCustomer
        isOpen={showAddCustomer}
        onClose={handleAddCustomerClose}
        totalAmount={totalAmount}
        onProceedOrder={handleAddCustomerProceed}
      />

      {/* Discount Modal */}
      <Discount
        isOpen={showDiscount}
        onClose={handleDiscountClose}
        totalAmount={totalAmount}
        customer={localSelectedCustomer} // Pass the correct selected customer
        onProceedOrder={handleDiscountProceedOrder}
      />
    </>
  );
};

export default CustomerDetails;