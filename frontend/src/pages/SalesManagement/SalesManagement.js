// SalesManagement.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import DateRangeSelector from '../../components/DateRangeSelector';
import StatsCards from '../../components/StatsCards';
import OrderList from '../../components/OrderList';
import Pagination from '../../components/Pagination';
import '../../styles/salesmanagement.css';

const SalesManagement = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRange, setSelectedRange] = useState('today');
  const [selectedDate, setSelectedDate] = useState('2025-03-21');

  // Sample stats data - replace with your actual data
  const statsData = {
    monthlySales: 45234.00,
    monthlyOrders: 1500,
    newCustomers: 1500,
    monthlyProfit: 45234.00,
    currency: 'Rs'
  };

  // Pagination data
  const totalEntries = 50;
  const entriesPerPage = 10;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);

  const handleRangeChange = (range, date) => {
    setSelectedRange(range);
    setSelectedDate(date);
    console.log('Date range changed:', range, date);
    // Add your logic to fetch data based on selected range and date
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    console.log('Page changed to:', page);
    // Add your logic to fetch data for the selected page
  };

  return (
    <div className="sales-management-page">
      {/* Sidebar */}
      <Sidebar 
        activeItem="sales"
        onDashboardClick={() => navigate('/dashboard')}
        onProductClick={() => navigate('/product-management')}
        onSalesClick={() => navigate('/sales-management')}
        onLogoClick={() => navigate('/dashboard')}
      />

      {/* Header */}
      <Header 
        title="Sales management"
        subtitle="Track and analyze sales with ease."
        // Add your logged-in user data here
        // loggedInUser={yourUserObject}
      />

      {/* Main Content */}
      <div className="sales-content">
        {/* Date Range Selector */}
        <div className="date-selector-container">
          <DateRangeSelector
            selectedRange={selectedRange}
            selectedDate={selectedDate}
            onRangeChange={handleRangeChange}
          />
        </div>

        {/* Stats Cards */}
        <StatsCards stats={statsData} />

        {/* Order List */}
        <OrderList />

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalEntries={totalEntries}
          entriesPerPage={entriesPerPage}
          onPageChange={handlePageChange}
          showPrevNext={true}
          maxVisiblePages={5}
        />
      </div>
    </div>
  );
};

export default SalesManagement;