import React, { useState } from 'react';
import CheckBalanceButton from '../components/buttons/CheckBalanceButton';
import ConfirmationPopup from './ConfirmationPopup';
import '../styles/paymentdetails.css';

const PaymentDetails = ({ isOpen, onClose, totalAmount, customer, discountPercentage, onOrderComplete }) => {
  const [paidAmount, setPaidAmount] = useState('');
  const [balance, setBalance] = useState(null);
  const [isBalanceChecked, setIsBalanceChecked] = useState(false);
  const [error, setError] = useState('');
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [paymentData, setPaymentData] = useState(null);

  // Handle paid amount input change
  const handlePaidAmountChange = (e) => {
    const value = e.target.value;
    // Only allow numbers
    if (value === '' || /^\d+$/.test(value)) {
      setPaidAmount(value);
      setBalance(null);
      setIsBalanceChecked(false);
      setError(''); // Clear error when user types
    }
  };

  // Handle check balance
  const handleCheckBalance = () => {
    if (!paidAmount || paidAmount === '0') {
      setError('Please enter a valid paid amount');
      return;
    }

    const paid = parseFloat(paidAmount);
    const calculatedBalance = paid - totalAmount;
    setBalance(calculatedBalance);
    setIsBalanceChecked(true);
    setError(''); // Clear error when successful
  };

  // Handle confirm payment
  const handleConfirmPayment = () => {
    if (!paidAmount || paidAmount === '0') {
      setError('Please enter a valid paid amount');
      return;
    }

    if (!isBalanceChecked) {
      setError('Please check balance first');
      return;
    }

    // Prepare payment data
    const data = {
      customer,
      totalAmount,
      paidAmount: parseFloat(paidAmount),
      balance,
      discountPercentage
    };

    setPaymentData(data);
    setIsConfirmationOpen(true);
  };

  // Handle final confirmation from ConfirmationPopup
  const handleFinalConfirm = () => {
    console.log('Payment confirmed:', paymentData);
    
    // Close confirmation popup
    setIsConfirmationOpen(false);
    
    // Reset all states
    setPaidAmount('');
    setBalance(null);
    setIsBalanceChecked(false);
    setError('');
    setPaymentData(null);
    
    // Close payment modal
    onClose();
    
    // Call the onOrderComplete callback to clear order list and show success message
    if (onOrderComplete) {
      onOrderComplete();
    }
  };

  // Handle cancel from ConfirmationPopup
  const handleConfirmationCancel = () => {
    // Just close the confirmation popup and return to payment details
    setIsConfirmationOpen(false);
  };

  // Handle close
  const handleClose = () => {
    setPaidAmount('');
    setBalance(null);
    setIsBalanceChecked(false);
    setError('');
    setIsConfirmationOpen(false);
    setPaymentData(null);
    onClose();
  };

  // Don't render if not open
  if (!isOpen) return null;

  // Determine button title and behavior
  const getButtonTitle = () => {
    if (balance !== null) {
      return 'Confirm payment';
    }
    return 'Check balance';
  };

  const handleButtonClick = () => {
    if (balance !== null) {
      handleConfirmPayment();
    } else {
      handleCheckBalance();
    }
  };

  // Calculate display balance - show 0 when not calculated yet
  const displayBalance = balance !== null ? balance : 0;

  return (
    <>
      {/* Payment Details Modal - Only show when confirmation popup is not open */}
      {!isConfirmationOpen && (
        <div className="payment-overlay" onClick={handleClose}>
          <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
            <div className="payment-header">
              <h2 className="payment-title">Payment details</h2>
              <button className="payment-close-btn" onClick={handleClose}>
                ×
              </button>
            </div>

            <div className="payment-body">
              {/* Total Amount */}
              <div className="payment-amount-row">
                <span className="payment-amount-label">Total amount</span>
                <span className="payment-amount-value">RS {totalAmount.toLocaleString()}.00</span>
              </div>

              {/* Paid Amount Input */}
              <div className="payment-input-section">
                <label className="payment-input-label">Paid amount</label>
                <input
                  type="text"
                  className={`payment-input ${error ? 'payment-input-error' : ''}`}
                  placeholder="Enter amount"
                  value={paidAmount}
                  onChange={handlePaidAmountChange}
                />
                {/* Error message displayed below input */}
                {error && <div className="payment-error-message">{error}</div>}
              </div>

              {/* Balance Display - ALWAYS VISIBLE */}
              <div className="payment-balance-row">
                <span className="payment-balance-label">Balance</span>
                <span className={`payment-balance-value ${balance < 0 ? 'negative' : ''}`}>
                  Rs {Math.abs(displayBalance).toLocaleString()}.00
                </span>
              </div>
            </div>

            <div className={`payment-footer ${balance !== null ? 'confirm-mode' : ''}`}>
              <CheckBalanceButton
                onClick={handleButtonClick}
                title={getButtonTitle()}
              />
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Popup */}
      <ConfirmationPopup
        isOpen={isConfirmationOpen}
        onClose={handleConfirmationCancel}
        onConfirm={handleFinalConfirm}
        title="Confirm payment"
        message="Confirm the order by clicking yes."
        confirmText="Yes"
        cancelText="No"
      />
    </>
  );
};

export default PaymentDetails;