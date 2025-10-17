import React from 'react';
import '../styles/orderlist.css';
import ProcessOrderButton from './buttons/ProceedOrderButton';

// Import the download icon (update the path as needed)
import DownloadIcon from '../assets/icons/download.png';

const OrderList = () => {
  // Sample data - replace with your actual data source
  const orders = [
    {
      id: 'PPP 1111',
      date: 'Mar 21, 2025',
      customerName: 'Kishana kishana',
      totalItems: 123,
      totalAmount: 'Rs 12,500'
    },
    {
      id: 'PPP 1111',
      date: 'Mar 21, 2025',
      customerName: 'Kishana kishana',
      totalItems: 123,
      totalAmount: 'Rs 12,500'
    },
    {
      id: 'PPP 1111',
      date: 'Mar 21, 2025',
      customerName: 'Kishana kishana',
      totalItems: 123,
      totalAmount: 'Rs 12,500'
    },
    {
      id: 'PPP 1111',
      date: 'Mar 21, 2025',
      customerName: 'Kishana kishana',
      totalItems: 123,
      totalAmount: 'Rs 12,500'
    },
    {
      id: 'PPP 1111',
      date: 'Mar 21, 2025',
      customerName: 'Kishana kishana',
      totalItems: 123,
      totalAmount: 'Rs 12,500'
    }
  ];
  
  const handleDownloadCSV = () => {
    // CSV download functionality
    console.log('Download CSV clicked');
  };

  return (
    <div className="order-details">
      <div className="order-details-header">
        <h3>Order details</h3>
      </div>
      
      <div className="table-container">
        <table className="orders-table">
          <thead>
            <tr className="table-header-row">
              <th className="column-gap">Order ID</th>
              <th className="column-gap">Date</th>
              <th className="column-gap">Customer name</th>
              <th className="column-gap">Total items</th>
              <th>Total amount</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index} className="table-data-row">
                <td>{order.id}</td>
                <td>{order.date}</td>
                <td>{order.customerName}</td>
                <td>{order.totalItems}</td>
                <td>{order.totalAmount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="table-footer">
        <ProcessOrderButton 
          onClick={handleDownloadCSV} 
          title={
            <span className="download-btn-content">
              <img src={DownloadIcon} alt="Download" className="download-btn-icon" />
              Download CSV
            </span>
          }
        />
      </div>
    </div>
  );
};

export default OrderList;