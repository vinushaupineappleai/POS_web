import React, { useState, useEffect } from 'react';
import Search from '../components/Search';
import ProcessOrderButton from '../components/buttons/ProceedOrderButton';
import AddCustomer from './AddCustomer';
import '../styles/discount.css';
import customerIcon from '../assets/icons/customer.png';

// Shared customer data - same as in other components
const sharedCustomers = [
  { id: 1, name: 'Kishana', phone: '0776612445', email: 'example@gmail.com', lastPurchaseAmount: 10540.00 },
  { id: 2, name: 'Kasun Perera', phone: '0771234567', email: 'kasun@email.com', lastPurchaseAmount: 8500.00 },
  { id: 3, name: 'Nimal Silva', phone: '0772345678', email: 'nimal@email.com', lastPurchaseAmount: 12000.00 },
  { id: 4, name: 'Saman Fernando', phone: '0773456789', email: 'saman@email.com', lastPurchaseAmount: 7500.00 },
  { id: 5, name: 'Kamala Jayasinghe', phone: '0774567890', email: 'kamala@email.com', lastPurchaseAmount: 9500.00 }
];

const Discount = ({ isOpen, onClose, totalAmount, customer, onProceedOrder }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(customer);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [discountPercentage, setDiscountPercentage] = useState(0);

  const [customers] = useState(sharedCustomers);
  const [searchResults, setSearchResults] = useState([]);

  // Update selected customer when prop changes
  useEffect(() => {
    if (customer) {
      setSelectedCustomer(customer);
    }
  }, [customer]);

  // Calculate discounted amount
  const discountAmount = (totalAmount * discountPercentage) / 100;
  const finalAmount = totalAmount - discountAmount;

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
    setSelectedCustomer(customer);
    setSearchTerm(customer.name);
    setSearchResults([]);
  };

  // Handle customer icon click - open AddCustomer modal
  const handleCustomerIconClick = () => {
    setShowAddCustomer(true);
  };

  // Handle discount percentage change
  const handleDiscountChange = (e) => {
    setDiscountPercentage(parseInt(e.target.value));
  };

  // Handle proceed order - Pass data to parent (OrderListPage)
  const handleProceedOrder = () => {
    if (!selectedCustomer) {
      alert('Please select a customer');
      return;
    }

    // Call parent's onProceedOrder with customer, discount, and final amount
    if (onProceedOrder) {
      onProceedOrder(selectedCustomer, discountPercentage, finalAmount);
    }

    // Close discount modal
    handleClose();
  };

  // Handle customer from AddCustomer modal
  const handleAddCustomerProceed = (customer) => {
    // For new customers, set a default lastPurchaseAmount of 0
    const customerWithLastPurchase = {
      ...customer,
      lastPurchaseAmount: 0 // Default value for new customers
    };
    setSelectedCustomer(customerWithLastPurchase);
    setShowAddCustomer(false);
  };

  // Handle close AddCustomer modal without proceeding
  const handleAddCustomerClose = () => {
    setShowAddCustomer(false);
  };

  // Handle close discount modal
  const handleClose = () => {
    setSearchTerm('');
    setSearchResults([]);
    setDiscountPercentage(0);
    onClose();
  };

  // Don't render if not open
  if (!isOpen && !showAddCustomer) return null;

  return (
    <>
      {/* Discount Modal */}
      {isOpen && (
        <div className="discount-overlay" onClick={handleClose}>
          <div className="discount-modal" onClick={(e) => e.stopPropagation()}>
            <div className="discount-header">
              <h2 className="discount-title">Customer Details</h2>
              <button className="discount-close-btn" onClick={handleClose}>
                ×
              </button>
            </div>

            <div className="discount-body">
              {/* Search Section */}
              <div className="discount-search-section">
                <div className="discount-search-input-container">
                  <Search onSearch={handleSearch} placeholder="Search customer" />
                </div>
                <div className="discount-customer-icon-wrapper" onClick={handleCustomerIconClick}>
                  <img src={customerIcon} alt="Add Customer" className="discount-customer-icon" />
                </div>
              </div>

              {/* Search Results Dropdown */}
              {searchResults.length > 0 && (
                <div className="discount-search-results">
                  {searchResults.map((customer) => (
                    <div
                      key={customer.id}
                      className={`discount-search-result ${selectedCustomer?.id === customer.id ? 'selected' : ''}`}
                      onClick={() => handleCustomerSelect(customer)}
                    >
                      <div className="discount-customer-info">
                        <div className="discount-customer-name">{customer.name}</div>
                        <div className="discount-customer-details">{customer.phone}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Selected Customer Display - SHOW ALL DETAILS */}
              {selectedCustomer && (
                <div className="discount-selected-customer">
                  <div className="discount-customer-card">
                    <div className="discount-customer-name-large">{selectedCustomer.name}</div>
                    <div className="discount-customer-contact">
                      <span>{selectedCustomer.phone}</span>
                      {selectedCustomer.email && (
                        <span>{selectedCustomer.email}</span>
                      )}
                    </div>
                    {/* Always display last purchase amount */}
                    <div className="discount-last-purchase">
                      Last purchase amount: Rs {(selectedCustomer.lastPurchaseAmount || 0).toLocaleString()}.00
                    </div>
                  </div>
                </div>
              )}

              {/* Amount Sections */}
              <div className="discount-amount-sections">
                <div className="discount-amount-row">
                  <span className="discount-amount-label">Initial amount</span>
                  <span className="discount-amount-value">Rs {totalAmount.toLocaleString()}.00</span>
                </div>

                {/* Discount Slider Section */}
                <div className="discount-slider-section">
                  <div className="discount-slider-header">
                    <span className="discount-amount-label">Discount</span>
                    <span className="discount-percentage-value">{discountPercentage}%</span>
                  </div>

                  <div className="discount-slider-container">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={discountPercentage}
                      onChange={handleDiscountChange}
                      className="discount-slider"
                    />
                    <div className="discount-slider-labels">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {discountPercentage > 0 && (
                    <div className="discount-amount-display">
                      <span className="discount-amount-label">Discount amount:</span>
                      <span className="discount-amount-value">- Rs {discountAmount.toLocaleString()}.00</span>
                    </div>
                  )}
                </div>

                <div className="discount-amount-row discount-total-row">
                  <span className="discount-amount-label">Total amount</span>
                  <span className="discount-amount-value">Rs {finalAmount.toLocaleString()}.00</span>
                </div>
              </div>
            </div>

            <div className="discount-footer">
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
    </>
  );
};

export default Discount;