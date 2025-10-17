import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './contexts/ToastContext';

import Login from './pages/Login/Login';
import Signup from './pages/Login/Signup';
import Signup1 from './pages/Login/Signup1';
import Signup2 from './pages/Login/Signup2';
import Signup3 from './pages/Login/Signup3';
import Signup4 from './pages/Login/Signup4';
import AccountCreated from './pages/Login/AccountCreated';
import FAQ from './pages/Login/FAQ';
import NeedHelp from './pages/Login/NeedHelp';
import AccessKey from './pages/Login/Accesskey';
import Dashboard from './pages/ProductManagement/Dashboard';
import ProductManagement from './pages/ProductManagement/ProductManagement';
import AddProduct from './pages/ProductManagement/AddProduct';
import SalesManagement from './pages/SalesManagement/SalesManagement';
import OrderListPage from './pages/Cashier/Orederlistpage';

import './App.css';

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Login Routes */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signup1" element={<Signup1 />} />
            <Route path="/signup2" element={<Signup2 />} />
            <Route path="/signup3" element={<Signup3 />} />
            <Route path="/signup4" element={<Signup4 />} />
            <Route path="/account-created" element={<AccountCreated />} />
            <Route path="/access-key" element={<AccessKey />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/need-help" element={<NeedHelp />} />
            
            {/* Main Application Routes - Protected */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/product-management" element={<ProductManagement />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/sales-management" element={<SalesManagement />} />
            <Route path="/order-list" element={<OrderListPage />} />
            
            {/* Catch all - redirect to login */}
            <Route path="*" element={<Login />} />
          </Routes>
        </div>
      </Router>
    </ToastProvider>
  );
}

export default App;