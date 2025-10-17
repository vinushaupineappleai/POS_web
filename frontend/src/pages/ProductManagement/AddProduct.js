// AddProduct.js - Updated with navigation and data passing
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import SaveButton from '../../components/buttons/SaveButton';
import AddButton from '../../components/buttons/AddButton';
import NewProduct from '../../models/NewProduct';
import SelectPopup from '../../models/SelectPopup';
import ViewProduct from '../../models/ViewProduct';
import colorIcon from '../../assets/icons/color.png';
import priceIcon from '../../assets/icons/price.png';
import sizeIcon from '../../assets/icons/size.png';
import quantityIcon from '../../assets/icons/quantity.png';
import '../../styles/addproduct.css';

const AddProduct = () => {
    const navigate = useNavigate();
    const [basicDetails, setBasicDetails] = useState({
        name: '',
        category: '',
        description: ''
    });

    const [productAttributes, setProductAttributes] = useState({
        color: '',
        sellingPrice: '',
        size: '',
        quantity: '',
        costPrice: ''
    });

    const [allCategories, setAllCategories] = useState(['Anklets', 'Body Oils', 'Belts', 'Cream']);
    
    const [productCategoryMappings] = useState({
        'earrings': ['Studs', 'Jhumka', 'Hoops', 'Danglers', 'Chandbalis'],
        'necklace': ['Choker', 'Long Chain', 'Pendant', 'Statement', 'Beaded'],
        'bracelet': ['Bangle', 'Cuff', 'Charm', 'Tennis', 'Beaded'],
        'ring': ['Solitaire', 'Cluster', 'Band', 'Cocktail', 'Statement'],
        'anklets': ['Anklets', 'Foot Chain', 'Toe Ring', 'Payal'],
        'body oils': ['Body Oils', 'Massage Oil', 'Essential Oil', 'Fragrance Oil'],
        'belts': ['Belts', 'Waist Chain', 'Leather Belt', 'Fabric Belt'],
        'cream': ['Face Cream', 'Lotion', 'Moisturizer', 'Body Butter'],
    });

    const [colors, setColors] = useState(['Red', 'Blue', 'Green', 'Black', 'White']);
    const [sizes, setSizes] = useState(['S', 'M', 'L', 'XL']);

    const [newProductModalOpen, setNewProductModalOpen] = useState(false);
    const [newProductModalType, setNewProductModalType] = useState(null);

    const [selectPopupOpen, setSelectPopupOpen] = useState(false);
    const [selectPopupType, setSelectPopupType] = useState(null);

    const [addedProducts, setAddedProducts] = useState([]);
    const [viewProductOpen, setViewProductOpen] = useState(false);

    const handleBasicDetailsChange = (field, value) => {
        setBasicDetails(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleAttributesChange = (field, value) => {
        setProductAttributes(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const getFilteredCategories = () => {
        if (!basicDetails.name) {
            return allCategories;
        }

        const productName = basicDetails.name.toLowerCase();
        
        for (const [key, categories] of Object.entries(productCategoryMappings)) {
            if (productName.includes(key.toLowerCase())) {
                return categories;
            }
        }
        
        return allCategories;
    };

    const handleAddProduct = () => {
        if (!productAttributes.color || !productAttributes.size || !productAttributes.quantity || !productAttributes.sellingPrice) {
            alert('Please fill in all required fields (Color, Size, Quantity, Selling Price)');
            return;
        }

        if (!basicDetails.name) {
            alert('Please enter product name in basic details');
            return;
        }

        const newProduct = {
            id: Date.now(),
            ...basicDetails,
            ...productAttributes,
            barcode: `PPP${Math.floor(1000 + Math.random() * 9000)}`,
            status: parseInt(productAttributes.quantity) > 100 ? 'In stock' : 
                   parseInt(productAttributes.quantity) > 20 ? 'Low stock' : 'Out of stock'
        };
        
        setAddedProducts(prev => [...prev, newProduct]);
        
        setProductAttributes({
            color: '',
            sellingPrice: '',
            size: '',
            quantity: '',
            costPrice: ''
        });
    };

    const handleFinalAdd = () => {
        if (addedProducts.length === 0) {
            alert('Please add at least one product variant');
            return;
        }
        
        setViewProductOpen(true);
    };

    const handleCancel = () => {
        if (addedProducts.length > 0) {
            if (window.confirm('Are you sure you want to cancel? All added products will be lost.')) {
                setAddedProducts([]);
                setBasicDetails({
                    name: '',
                    category: '',
                    description: ''
                });
                setProductAttributes({
                    color: '',
                    sellingPrice: '',
                    size: '',
                    quantity: '',
                    costPrice: ''
                });
            }
        }
    };

    const handleDeleteVariant = (index) => {
        setAddedProducts(prev => prev.filter((_, i) => i !== index));
    };

    // Updated handleNext to save products and navigate
    const handleNext = () => {
        // Save products to localStorage or state management
        const existingProducts = JSON.parse(localStorage.getItem('products') || '[]');
        const newProductsWithIds = addedProducts.map((product, index) => ({
            id: existingProducts.length + index + 1,
            name: product.name,
            barcode: product.barcode,
            category: product.category,
            price: `Rs ${product.sellingPrice}`,
            stock: parseInt(product.quantity),
            status: product.status,
            color: product.color,
            size: product.size,
            costPrice: product.costPrice,
            description: product.description
        }));
        
        localStorage.setItem('products', JSON.stringify([...existingProducts, ...newProductsWithIds]));
        
        // Navigate to product management page
        navigate('/product-management', { 
            state: { 
                newProducts: newProductsWithIds,
                refresh: true 
            } 
        });
    };

    const handleOpenNewProductModal = (type) => {
        setNewProductModalType(type);
        setNewProductModalOpen(true);
    };

    const handleCloseNewProductModal = () => {
        setNewProductModalOpen(false);
        setNewProductModalType(null);
    };

    const handleOpenSelectPopup = (type) => {
        setSelectPopupType(type);
        setSelectPopupOpen(true);
    };

    const handleCloseSelectPopup = () => {
        setSelectPopupOpen(false);
        setSelectPopupType(null);
    };

    const handleAddNewItem = (value) => {
        const capitalized = value.charAt(0).toUpperCase() + value.slice(1);
        switch (newProductModalType) {
            case 'category':
                setAllCategories(prev => [...prev, capitalized]);
                handleBasicDetailsChange('category', capitalized);
                break;
            case 'color':
                setColors(prev => [...prev, capitalized]);
                handleAttributesChange('color', capitalized);
                break;
            case 'size':
                setSizes(prev => [...prev, capitalized]);
                handleAttributesChange('size', capitalized);
                break;
            default:
                break;
        }
    };

    const handleSelectItem = (selectedValue) => {
        const capitalized = selectedValue.charAt(0).toUpperCase() + selectedValue.slice(1);
        
        if (selectPopupType === 'category') {
            handleBasicDetailsChange(selectPopupType, capitalized);
        } else {
            handleAttributesChange(selectPopupType, capitalized);
        }
    };

    const getExistingItems = () => {
        switch (selectPopupType) {
            case 'name':
                return ['Kishana', 'Lehenga', 'Saree', 'Dupatta'];
            case 'category':
                return getFilteredCategories();
            case 'color':
                return colors;
            case 'size':
                return sizes;
            default:
                return [];
        }
    };

    const getSelectPopupTitle = () => {
        switch (selectPopupType) {
            case 'name':
                return 'Select product name';
            case 'category':
                return 'Select category';
            case 'color':
                return 'Select colour';
            case 'size':
                return 'Select size';
            default:
                return 'Select item';
        }
    };

    const handleDashboardClick = () => {
        navigate('/dashboard');
    };

    const handleProductClick = () => {
        navigate('/product-management');
    };

    const handleSalesClick = () => {
        navigate('/sales-management');
    };

    const handleLogoClick = () => {
        navigate('/');
    };

    return (
        <div className="add-product-page">
            <Sidebar
                activeItem="product"
                onDashboardClick={handleDashboardClick}
                onProductClick={handleProductClick}
                onSalesClick={handleSalesClick}
                onLogoClick={handleLogoClick}
            />

            <style>
                {`
                    .add-product-page .header > div:last-child,
                    .add-product-page .header-content > div:last-child,
                    .add-product-page .header-right,
                    .add-product-page .user-info,
                    .add-product-page .admin-section,
                    .add-product-page [class*="user"],
                    .add-product-page [class*="admin"] {
                        display: none !important;
                    }
                `}
            </style>

            <Header
                title="Add Products"
                subtitle="Fill in the product information below"
            />

            <div className="add-product-content">
                <div className="form-containers-wrapper">
                    <div className="form-container">
                        <div className="container-header">
                            <h3 className="container-title">Basic details</h3>
                        </div>

                        <div className="container-content">
                            <div className="basic-details-grid">
                                <div className="left-section">
                                    <div className="form-group">
                                        <label>Name</label>
                                        <input
                                            type="text"
                                            placeholder="Type product name"
                                            value={basicDetails.name}
                                            onChange={(e) => handleBasicDetailsChange('name', e.target.value)}
                                            className="form-input"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Category</label>
                                        <div className="select-with-button">
                                            <div className="select-wrapper">
                                                <input
                                                    type="text"
                                                    placeholder="Search category"
                                                    value={basicDetails.category}
                                                    readOnly
                                                    className="form-input"
                                                    onClick={() => handleOpenSelectPopup('category')}
                                                    style={{ cursor: 'pointer' }}
                                                />
                                            </div>
                                            <AddButton 
                                                onClick={() => handleOpenNewProductModal('category')}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="right-section">
                                    <div className="form-group">
                                        <label>Description</label>
                                        <textarea
                                            placeholder="Type your description"
                                            value={basicDetails.description}
                                            onChange={(e) => handleBasicDetailsChange('description', e.target.value)}
                                            className="form-textarea"
                                            rows="3"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-container">
                        <div className="container-header">
                            <h3 className="container-title">Product attributes</h3>
                        </div>

                        <div className="container-content">
                            <div className="product-attributes-grid">
                                <div className="attribute-column">
                                    <div className="form-group">
                                        <label>Colour</label>
                                        <div className="select-with-button">
                                            <div className="select-wrapper">
                                                <input
                                                    type="text"
                                                    placeholder="Select colour"
                                                    value={productAttributes.color}
                                                    readOnly
                                                    className="form-input"
                                                    onClick={() => handleOpenSelectPopup('color')}
                                                    style={{ cursor: 'pointer' }}
                                                />
                                            </div>
                                            <AddButton 
                                                onClick={() => handleOpenNewProductModal('color')}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Cost price</label>
                                        <input
                                            type="number"
                                            placeholder="Type your quantity"
                                            value={productAttributes.costPrice}
                                            onChange={(e) => handleAttributesChange('costPrice', e.target.value)}
                                            className="form-input"
                                        />
                                    </div>
                                </div>

                                <div className="attribute-column">
                                    <div className="form-group">
                                        <label>Size</label>
                                        <div className="select-with-button">
                                            <div className="select-wrapper">
                                                <input
                                                    type="text"
                                                    placeholder="Select size"
                                                    value={productAttributes.size}
                                                    readOnly
                                                    className="form-input"
                                                    onClick={() => handleOpenSelectPopup('size')}
                                                    style={{ cursor: 'pointer' }}
                                                />
                                            </div>
                                            <AddButton 
                                                onClick={() => handleOpenNewProductModal('size')}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Selling price</label>
                                        <input
                                            type="number"
                                            placeholder="Type your quantity"
                                            value={productAttributes.sellingPrice}
                                            onChange={(e) => handleAttributesChange('sellingPrice', e.target.value)}
                                            className="form-input"
                                        />
                                    </div>
                                </div>

                                <div className="attribute-column">
                                    <div className="form-group">
                                        <label>Quantity</label>
                                        <input
                                            type="number"
                                            placeholder="Type your quantity"
                                            value={productAttributes.quantity}
                                            onChange={(e) => handleAttributesChange('quantity', e.target.value)}
                                            className="form-input"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-actions">
                                <SaveButton
                                    onClick={handleAddProduct}
                                    title="Add"
                                />
                            </div>
                        </div>
                    </div>

                    {addedProducts.length > 0 && (
                        <div className="form-container">
                            <div className="container-header">
                                <h3 className="container-title">Added product</h3>
                            </div>
                            <div className="container-content">
                                <div className="product-cards-grid">
                                    {addedProducts.map((product, index) => (
                                        <div key={product.id} className="product-card">
                                            <h4 className="product-card-title">Attributes {index + 1}</h4>
                                            <div className="product-card-content">
                                                <div className="product-attribute">
                                                    <img src={colorIcon} alt="Color" className="attr-icon" />
                                                    <div className="attr-details">
                                                        <span className="attr-label">Color</span>
                                                        <span className="attr-value">{product.color}</span>
                                                    </div>
                                                </div>
                                                <div className="product-attribute">
                                                    <img src={sizeIcon} alt="Size" className="attr-icon" />
                                                    <div className="attr-details">
                                                        <span className="attr-label">Size</span>
                                                        <span className="attr-value">{product.size}</span>
                                                    </div>
                                                </div>
                                                <div className="product-attribute">
                                                    <img src={quantityIcon} alt="Quantity" className="attr-icon" />
                                                    <div className="attr-details">
                                                        <span className="attr-label">Quantity</span>
                                                        <span className="attr-value">{product.quantity}</span>
                                                    </div>
                                                </div>
                                                <div className="product-attribute">
                                                    <img src={priceIcon} alt="Price" className="attr-icon" />
                                                    <div className="attr-details">
                                                        <span className="attr-label">Price</span>
                                                        <span className="attr-value">Rs {product.sellingPrice}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                
                                <div className="final-actions">
                                    <button onClick={handleCancel} className="cancel-btn">Cancel</button>
                                    <button onClick={handleFinalAdd} className="final-add-btn">Add</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <NewProduct
                isOpen={newProductModalOpen}
                onClose={handleCloseNewProductModal}
                type={newProductModalType}
                onAdd={handleAddNewItem}
            />

            <SelectPopup
                isOpen={selectPopupOpen}
                onClose={handleCloseSelectPopup}
                onSave={handleSelectItem}
                title={getSelectPopupTitle()}
                existingOptions={getExistingItems()}
                type="select"
            />

            <ViewProduct
                isOpen={viewProductOpen}
                onClose={() => setViewProductOpen(false)}
                addedProducts={addedProducts}
                basicDetails={basicDetails}
                onNext={handleNext}
                onDeleteVariant={handleDeleteVariant}
            />
        </div>
    );
};

export default AddProduct;