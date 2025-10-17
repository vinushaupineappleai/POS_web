import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header2 from '../../components/layout/Header2';
import Search from '../../components/Search';
import AddButton from '../../components/buttons/AddButton';
import DeleteButton from '../../components/buttons/DeleteButton';
import RemoveButton from '../../components/buttons/RemoveButton';
import ProcessOrderButton from '../../components/buttons/ProceedOrderButton';
import CustomerDetails from '../../models/CustomerDetails';
import PaymentDetails from '../../models/PaymentDetails';
import DeleteConfirmation from '../../models/DeleteConfirmation';
import limitIcon from '../../assets/icons/limit.png';
import '../../styles/orderlistpage.css';

const OrderListPage = () => {
  const navigate = useNavigate();
  
  // Sample products data
  const [products] = useState([
    { sku: 'b12234', name: 'Saree with jems', price: 1500, stock: 123 },
    { sku: 'b12235', name: 'Silk Saree', price: 3500, stock: 45 },
    { sku: 'b12236', name: 'Cotton Saree', price: 1800, stock: 67 },
    { sku: 'b12237', name: 'Designer Saree', price: 5000, stock: 23 },
    { sku: 'b12238', name: 'Wedding Saree', price: 7500, stock: 15 },
    { sku: 'b12239', name: 'Printed Saree', price: 2200, stock: 89 },
    { sku: 'b12240', name: 'Georgette Saree', price: 2800, stock: 34 },
    { sku: 'b12241', name: 'Chiffon Saree', price: 3200, stock: 56 },
    { sku: 'b12242', name: 'Bandhani Saree', price: 4500, stock: 27 },
    { sku: 'b12243', name: 'Banarasi Saree', price: 6500, stock: 18 }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [orderList, setOrderList] = useState([]);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isDeleteConfirmationOpen, setIsDeleteConfirmationOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [finalAmount, setFinalAmount] = useState(0);

  // Handle search functionality
  const handleSearch = (term) => {
    setSearchTerm(term);
    
    if (term.trim() === '') {
      setSearchResults([]);
      return;
    }

    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(term.toLowerCase()) ||
      product.sku.toLowerCase().includes(term.toLowerCase())
    );
    setSearchResults(filtered);
  };

  // Add product to order list (ONLY for new products)
  const addToOrder = (product) => {
    const existingItem = orderList.find(item => item.sku === product.sku);
    
    if (existingItem) {
      alert('This product is already in the order list. Use the + button in the order list to increase quantity.');
      return;
    } else {
      setOrderList([...orderList, {
        ...product,
        quantity: 1,
        total: product.price
      }]);
    }
  };

  // Increase quantity (ONLY for existing items in order list)
  const increaseQuantity = (sku) => {
    setOrderList(orderList.map(item =>
      item.sku === sku
        ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
        : item
    ));
  };

  // Decrease quantity
  const decreaseQuantity = (sku) => {
    setOrderList(orderList.map(item =>
      item.sku === sku && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1, total: (item.quantity - 1) * item.price }
        : item
    ).filter(item => item.quantity > 0));
  };

  // Remove item from order list
  const removeFromOrder = (sku) => {
    setItemToDelete(sku);
    setIsDeleteConfirmationOpen(true);
  };

  // Handle delete confirmation
  const handleDeleteConfirm = () => {
    if (itemToDelete) {
      setOrderList(orderList.filter(item => item.sku !== itemToDelete));
      setItemToDelete(null);
    }
    setIsDeleteConfirmationOpen(false);
  };

  // Handle delete cancellation
  const handleDeleteCancel = () => {
    setItemToDelete(null);
    setIsDeleteConfirmationOpen(false);
  };

  // Calculate total amount
  const totalAmount = orderList.reduce((sum, item) => sum + item.total, 0);

  // Handle process order button click - opens customer modal
  const handleProcessOrderClick = () => {
    if (orderList.length === 0) {
      alert('Please add items to the order list');
      return;
    }
    setIsCustomerModalOpen(true);
  };

  // Handle proceed from Discount modal (inside CustomerDetails) - opens PaymentDetails modal
  const handleProceedFromCustomerDetails = (customer, discount = 0, finalAmt = totalAmount) => {
    console.log('Proceeding to payment:', { customer, discount, finalAmt });
    
    // Store customer and discount info
    setSelectedCustomer(customer);
    setDiscountPercentage(discount);
    setFinalAmount(finalAmt);
    
    // CustomerDetails is already closed by Discount component
    // Just open payment modal
    setIsPaymentModalOpen(true);
  };

  // Handle order completion after payment confirmation
  const handleOrderComplete = () => {
    // Show success message
    alert('Order completed successfully!');
    
    // Clear order list and search
    setOrderList([]);
    setSearchResults([]);
    setSearchTerm(''); // Reset search term
    setSelectedCustomer(null);
    setDiscountPercentage(0);
    setFinalAmount(0);
    
    // Close payment modal
    setIsPaymentModalOpen(false);
  };

  // Handle customer selection from CustomerDetails modal
  const handleCustomerSelect = (customer) => {
    setSelectedCustomer(customer);
  };

  // Close customer modal
  const handleCloseCustomerModal = () => {
    setIsCustomerModalOpen(false);
    setSelectedCustomer(null);
  };

  // Close payment modal
  const handleClosePaymentModal = () => {
    setIsPaymentModalOpen(false);
  };

  return (
    <div className="orderlist-page">
      <Header2 
        title="Cashier" 
        subtitle="Scan barcodes, add products, and complete sales quickly." 
      />
      
      <div className="orderlist-container">
        <div className="left-panel">
          <Search onSearch={handleSearch} value={searchTerm} />
          
          {searchResults.length > 0 && (
            <div className="products-section">
              <div className="products-table-container">
                <table className="products-table">
                  <thead>
                    <tr>
                      <th>SKU</th>
                      <th>
                        <div className="product-header">
                          <span>Product</span>
                          <img src={limitIcon} alt="Product" className="product-icon" />
                        </div>
                      </th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {searchResults.map((product) => (
                      <tr key={product.sku}>
                        <td>{product.sku}</td>
                        <td className="product-name-cell">{product.name}</td>
                        <td className="product-price-cell">Rs {product.price.toLocaleString()}.00</td>
                        <td>{product.stock}</td>
                        <td>
                          <AddButton onClick={() => addToOrder(product)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="right-panel">
          <div className="order-section">
            <h3 className="order-title">Order list</h3>
            
            <div className="order-items-container">
              {orderList.length === 0 ? (
                <div className="no-items">No items in order</div>
              ) : (
                orderList.map((item) => (
                  <div key={item.sku} className="order-item">
                    <div className="item-details">
                      <div className="item-name">{item.name}</div>
                      <div className="item-price">Rs {item.price.toLocaleString()}.00</div>
                    </div>
                    
                    <div className="quantity-controls">
                      <RemoveButton onClick={() => decreaseQuantity(item.sku)} />
                      <span className="qty-display">{item.quantity}</span>
                      <AddButton onClick={() => increaseQuantity(item.sku)} />
                    </div>
                    
                    <div className="item-total-price">
                      Rs {item.total.toLocaleString()}.00
                    </div>
                    
                    <div className="delete-action">
                      <DeleteButton onClick={() => removeFromOrder(item.sku)} />
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className="order-footer">
              <div className="total-section">
                <div className="total-label">Total amount</div>
                <div className="total-value">Rs {totalAmount.toLocaleString()}.00</div>
              </div>
              
              <ProcessOrderButton 
                onClick={handleProcessOrderClick}
                title="Proceed order"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Customer Details Modal */}
      <CustomerDetails
        isOpen={isCustomerModalOpen}
        onClose={handleCloseCustomerModal}
        totalAmount={totalAmount}
        onProceedOrder={handleProceedFromCustomerDetails}
        onCustomerSelect={handleCustomerSelect}
        selectedCustomer={selectedCustomer}
      />

      {/* Payment Details Modal */}
      <PaymentDetails
        isOpen={isPaymentModalOpen}
        onClose={handleClosePaymentModal}
        totalAmount={finalAmount}
        customer={selectedCustomer}
        discountPercentage={discountPercentage}
        onOrderComplete={handleOrderComplete}
      />

      {/* Delete Confirmation Popup */}
      <DeleteConfirmation
        isOpen={isDeleteConfirmationOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Confirm Deletion"
        message='Click "yes" to delete the product.'
        confirmText="Yes"
        cancelText="No"
      />
    </div>
  );
};

export default OrderListPage;