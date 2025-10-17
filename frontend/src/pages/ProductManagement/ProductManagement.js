// ProductManagement.js
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Pagination from '../../components/Pagination';
import StatsCards2 from '../../components/StatsCards2';
import Search from '../../components/Search';
import ProcessOrderButton from '../../components/buttons/ProceedOrderButton';
import DeleteButton from '../../components/buttons/DeleteButton';
import DeleteConfirmation from '../../models/DeleteConfirmation';
import ViewProduct from '../../models/ViewProduct';
import limitIcon from '../../assets/icons/limit.png';
import viewIcon from '../../assets/icons/view.png';
import editIcon from '../../assets/icons/edit.png';
import '../../styles/productmanagement.css';

const ProductManagement = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [viewProductOpen, setViewProductOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editingProductId, setEditingProductId] = useState(null); // Track which product is being edited
  const [editedProduct, setEditedProduct] = useState(null); // Store edited product data
  const entriesPerPage = 10;

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const [allProducts, setAllProducts] = useState(() => {
    const savedProducts = localStorage.getItem('products');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  // Load new products from navigation state
  useEffect(() => {
    if (location.state?.newProducts && location.state?.refresh) {
      const savedProducts = JSON.parse(localStorage.getItem('products') || '[]');
      setAllProducts(savedProducts);

      // Calculate which page the new products are on
      const totalProducts = savedProducts.length;
      const newPage = Math.ceil(totalProducts / entriesPerPage);
      setCurrentPage(newPage);

      // Clear the navigation state
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate, location.pathname, entriesPerPage]);

  const totalProducts = allProducts.length;
  const totalPages = Math.ceil(totalProducts / entriesPerPage);

  // Get products for current page - ensure exactly 10 items max
  const getCurrentPageProducts = () => {
    const startIndex = (currentPage - 1) * entriesPerPage;
    const endIndex = startIndex + entriesPerPage;
    const pageProducts = allProducts.slice(startIndex, endIndex);
    // Force maximum 10 items per page
    return pageProducts.slice(0, entriesPerPage);
  };

  const products = getCurrentPageProducts();

  // Calculate stats
  const stats = {
    totalProducts: allProducts.length,
    lowStock: allProducts.filter(p => p.status === 'Low stock').length,
    outOfStock: allProducts.filter(p => p.status === 'Out of stock').length,
    categories: [...new Set(allProducts.map(p => p.category))].length,
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleAddProduct = () => {
    navigate('/add-product');
  };

  const handleView = (productId) => {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
      setSelectedProduct(product);
      setViewProductOpen(true);
    }
  };

  const handleEdit = (productId) => {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
      setEditingProductId(productId);
      setEditedProduct({ ...product });
    }
  };

  const handleSave = (productId) => {
    if (editedProduct) {
      const updatedProducts = allProducts.map(p =>
        p.id === productId ? editedProduct : p
      );
      setAllProducts(updatedProducts);
      localStorage.setItem('products', JSON.stringify(updatedProducts));
      setEditingProductId(null);
      setEditedProduct(null);
    }
  };

  const handleCancel = () => {
    setEditingProductId(null);
    setEditedProduct(null);
  };

  const handleFieldChange = (field, value) => {
    if (editedProduct) {
      setEditedProduct(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleDeleteClick = (productId) => {
    setProductToDelete(productId);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (productToDelete) {
      const updatedProducts = allProducts.filter(p => p.id !== productToDelete);
      setAllProducts(updatedProducts);
      localStorage.setItem('products', JSON.stringify(updatedProducts));

      // Adjust current page if needed
      const newTotalPages = Math.ceil(updatedProducts.length / entriesPerPage);
      if (currentPage > newTotalPages && newTotalPages > 0) {
        setCurrentPage(newTotalPages);
      }
    }
    setDeleteConfirmOpen(false);
    setProductToDelete(null);
  };

  const handleCancelDelete = () => {
    setDeleteConfirmOpen(false);
    setProductToDelete(null);
  };

  const handleCloseViewProduct = () => {
    setViewProductOpen(false);
    setSelectedProduct(null);
  };

  // Transform product data for ViewProduct component
  const getViewProductData = () => {
    if (!selectedProduct) return { basicDetails: null, addedProducts: [] };

    // Create basic details from selected product
    const basicDetails = {
      name: selectedProduct.name,
      category: selectedProduct.category,
      description: `High-quality ${selectedProduct.name} from our ${selectedProduct.category} collection. This product features excellent craftsmanship and durability. Currently ${selectedProduct.status.toLowerCase()}.`
    };

    // Create product variants (in your case, each product is treated as one variant)
    const addedProducts = [{
      id: selectedProduct.id,
      color: getRandomColor(),
      size: getRandomSize(),
      quantity: selectedProduct.stock,
      sellingPrice: selectedProduct.price.replace('Rs ', '').replace(',', ''),
      barcode: selectedProduct.barcode
    }];

    return { basicDetails, addedProducts };
  };

  // Helper functions for demo data
  const getRandomColor = () => {
    const colors = ['Black', 'White', 'Red', 'Blue', 'Green', 'Yellow', 'Brown', 'Gray'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const getRandomSize = () => {
    const sizes = ['S', 'M', 'L', 'XL', 'XXL', 'One Size'];
    return sizes[Math.floor(Math.random() * sizes.length)];
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'In stock': return 'status-in-stock';
      case 'Low stock': return 'status-low-stock';
      case 'Out of stock': return 'status-out-of-stock';
      default: return '';
    }
  };

  const viewProductData = getViewProductData();

  return (
    <div className="product-management-page">
      <Sidebar
        activeItem="product"
        onDashboardClick={() => navigate('/dashboard')}
        onProductClick={() => navigate('/product-management')}
        onSalesClick={() => navigate('/sales-management')}
      />

      <style>
        {`
          .product-management-page .header > div:last-child,
          .product-management-page .header-content > div:last-child,
          .product-management-page .header-right,
          .product-management-page .user-info,
          .product-management-page .admin-section,
          .product-management-page [class*="user"],
          .product-management-page [class*="admin"] {
            display: none !important;
          }
        `}
      </style>

      <Header
        title="Product management"
        subtitle="Manage products, prices, and inventory easily."
      />

      <div className="content-wrapper">
        <div className="product-stats-wrapper">
          <StatsCards2 stats={stats} />
        </div>

        <div className="product-list-section">
          <div className="product-list-header">
            <div className="search-section">
              <Search
                onSearch={handleSearch}
                value={searchTerm}
                placeholder="Search"
              />
            </div>
            <ProcessOrderButton
              onClick={handleAddProduct}
              title={isMobile ? "+" : "+ Add Product"}
              className={isMobile ? "mobile-add-btn" : ""}
            />
          </div>

          <div className="product-table-container">
            <table className="product-table" key={`page-${currentPage}`}>
              <thead>
                <tr>
                  <th>
                    <div className="th-with-icon">
                      Product
                      <img src={limitIcon} alt="limit" className="limit-icon" />
                    </div>
                  </th>
                  <th>Barcode</th>
                  <th>
                    <div className="th-with-icon">
                      Category
                      <img src={limitIcon} alt="limit" className="limit-icon" />
                    </div>
                  </th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>
                    <div className="th-with-icon">
                      Status
                      <img src={limitIcon} alt="limit" className="limit-icon" />
                    </div>
                  </th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="product-name">
                      {editingProductId === product.id ? (
                        <input
                          type="text"
                          value={editedProduct?.name || ''}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          className="edit-input"
                        />
                      ) : (
                        product.name
                      )}
                    </td>
                    <td className="product-barcode">
                      {editingProductId === product.id ? (
                        <input
                          type="text"
                          value={editedProduct?.barcode || ''}
                          onChange={(e) => handleFieldChange('barcode', e.target.value)}
                          className="edit-input"
                        />
                      ) : (
                        product.barcode
                      )}
                    </td>
                    <td className="product-category">
                      {editingProductId === product.id ? (
                        <select
                          value={editedProduct?.category || ''}
                          onChange={(e) => handleFieldChange('category', e.target.value)}
                          className="edit-select"
                        >
                          <option value="Solitaire">Solitaire</option>
                          <option value="Cluster">Cluster</option>
                          <option value="Juvenile">Juvenile</option>
                          <option value="Bangle">Bangle</option>
                          <option value="Foot Chain">Foot Chain</option>
                          <option value="Waist Chain">Waist Chain</option>
                        </select>
                      ) : (
                        product.category
                      )}
                    </td>
                    <td className="product-price">
                      {editingProductId === product.id ? (
                        <input
                          type="text"
                          value={editedProduct?.price || ''}
                          onChange={(e) => handleFieldChange('price', e.target.value)}
                          className="edit-input"
                        />
                      ) : (
                        product.price
                      )}
                    </td>
                    <td className="product-stock">
                      {editingProductId === product.id ? (
                        <input
                          type="number"
                          value={editedProduct?.stock || ''}
                          onChange={(e) => handleFieldChange('stock', parseInt(e.target.value) || 0)}
                          className="edit-input"
                        />
                      ) : (
                        product.stock
                      )}
                    </td>
                    <td className="product-status">
                      {editingProductId === product.id ? (
                        <select
                          value={editedProduct?.status || ''}
                          onChange={(e) => handleFieldChange('status', e.target.value)}
                          className="edit-select"
                        >
                          <option value="In stock">In stock</option>
                          <option value="Low stock">Low stock</option>
                          <option value="Out of stock">Out of stock</option>
                        </select>
                      ) : (
                        <span className={`status-badge ${getStatusClass(product.status)}`}>
                          {product.status}
                        </span>
                      )}
                    </td>
                    <td className="product-actions">
                      {editingProductId === product.id ? (
                        <>
                          <button
                            className="action-text-btn save-btn"
                            onClick={() => handleSave(product.id)}
                          >
                            Save
                          </button>
                          <button
                            className="action-text-btn cancel-btn"
                            onClick={handleCancel}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button className="action-icon-btn view-btn" onClick={() => handleView(product.id)}>
                            <img src={viewIcon} alt="View" />
                          </button>
                          <button className="action-icon-btn edit-btn" onClick={() => handleEdit(product.id)}>
                            <img src={editIcon} alt="Edit" />
                          </button>
                          <DeleteButton onClick={() => handleDeleteClick(product.id)} />
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalEntries={totalProducts}
          entriesPerPage={entriesPerPage}
          onPageChange={handlePageChange}
        />
      </div>

      {/* View Product Popup */}
      <ViewProduct
        isOpen={viewProductOpen}
        onClose={handleCloseViewProduct}
        addedProducts={viewProductData.addedProducts}
        basicDetails={viewProductData.basicDetails}
        showNextButton={false} // This will hide the Next button
        onNext={() => {
          // Handle next action if needed
          console.log('Next clicked in view product');
          handleCloseViewProduct();
        }}
        onDeleteVariant={(index) => {
          // Handle variant deletion if needed
          console.log('Delete variant:', index);
        }}
      />

      <DeleteConfirmation
        isOpen={deleteConfirmOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message='Click "Yes" to delete this product permanently.'
        confirmText="Yes"
        cancelText="No"
      />
    </div>
  );
};

export default ProductManagement;