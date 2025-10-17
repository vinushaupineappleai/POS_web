import React, { useState } from 'react';
import DeleteButton from '../components/buttons/DeleteButton';
import NextButton from '../components/buttons/NextButton';
import DeleteConfirmation from './DeleteConfirmation';
import ConfirmationPopup from './ConfirmationPopup';
import Barcode from './Barcode';
import colorIcon from '../assets/icons/color.png';
import priceIcon from '../assets/icons/price.png';
import sizeIcon from '../assets/icons/size.png';
import quantityIcon from '../assets/icons/quantity.png';
import barcodeIcon from '../assets/icons/barcode.png';
import '../styles/viewproduct.css';

const ViewProduct = ({ isOpen, onClose, addedProducts, basicDetails, onNext, onDeleteVariant, showNextButton = true }) => {
    const [showBarcode, setShowBarcode] = useState(false);
    const [selectedBarcodeData, setSelectedBarcodeData] = useState('');
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [showNextConfirmation, setShowNextConfirmation] = useState(false);
    const [variantToDelete, setVariantToDelete] = useState(null);

    // Only show nothing if main popup is closed and no barcode
    if (!isOpen && !showBarcode && !showNextConfirmation) return null;

    const handleDeleteVariant = (index) => {
        setVariantToDelete(index);
        setShowDeleteConfirmation(true);
    };

    const handleConfirmDelete = () => {
        if (onDeleteVariant && variantToDelete !== null) {
            onDeleteVariant(variantToDelete);
        }
        setShowDeleteConfirmation(false);
        setVariantToDelete(null);
    };

    const handleCancelDelete = () => {
        setShowDeleteConfirmation(false);
        setVariantToDelete(null);
    };

    const handleNext = () => {
        // Show confirmation popup and close view product popup
        setShowNextConfirmation(true);
    };

    const handleConfirmNext = () => {
        // Close confirmation popup and proceed to next
        setShowNextConfirmation(false);
        if (onNext) {
            onNext();
        }
    };

    const handleCancelNext = () => {
        // Close confirmation popup and reopen view product popup
        setShowNextConfirmation(false);
    };

    const handleBarcodeClick = (index) => {
        const barcodeData = addedProducts[index]?.barcode || `${addedProducts[index]?.id || index}`;
        setSelectedBarcodeData(barcodeData);
        setShowBarcode(true);
    };

    const handleBarcodeClose = () => {
        setShowBarcode(false);
        setSelectedBarcodeData('');
    };

    const handleViewProductClose = () => {
        setShowBarcode(false);
        setShowNextConfirmation(false);
        setSelectedBarcodeData('');
        setShowDeleteConfirmation(false);
        setVariantToDelete(null);
        onClose();
    };

    return (
        <>
            {/* View Product Popup - Show only when main popup is open AND other popups are NOT open */}
            {isOpen && !showDeleteConfirmation && !showBarcode && !showNextConfirmation && (
                <div className="view-product-overlay" onClick={handleViewProductClose}>
                    <div className="view-product-content" onClick={(e) => e.stopPropagation()}>
                        {/* Header */}
                        <div className="view-product-header">
                            <h2 className="view-product-title">{basicDetails?.name || 'Earrings'}</h2>
                            <button className="view-product-close" onClick={handleViewProductClose}>
                                ×
                            </button>
                        </div>

                        <div className="view-product-body">
                            <div className="product-management-section">
                                <div className="basic-product-info">
                                    <div className="product-name-category">
                                        <span className="product-category">{basicDetails?.category || 'Studs'}</span>
                                    </div>

                                    <div className="product-description">
                                        <h4 className="description-title">Description</h4>
                                        <p className="description-text">
                                            {basicDetails?.description || 'Product description will appear here'}
                                        </p>
                                    </div>
                                </div>

                                <div className="product-attributes-section">
                                    <h4 className="attributes-title">Product attributes</h4>

                                    <div className="product-cards-grid">
                                        {addedProducts.map((product, index) => (
                                            <div key={product.id} className="product-card">
                                                <div className="product-card-header">
                                                    <h5 className="product-card-title">Attributes {index + 1}</h5>
                                                    <div className="product-card-actions">
                                                        <button
                                                            className="barcode-button"
                                                            onClick={() => handleBarcodeClick(index)}
                                                            title="Barcode"
                                                        >
                                                            <img src={barcodeIcon} alt="Barcode" className="barcode-icon" />
                                                        </button>
                                                        <DeleteButton onClick={() => handleDeleteVariant(index)} />
                                                    </div>
                                                </div>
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
                                </div>
                            </div>

                            {/* Conditionally render Next button - Only show if showNextButton is true */}
                            {showNextButton === true && (
                                <div className="action-section">
                                    <div className="next-button-container">
                                        <NextButton onClick={handleNext} title="Next" />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Popup */}
            <DeleteConfirmation
                isOpen={showDeleteConfirmation}
                onClose={handleCancelDelete}
                onConfirm={handleConfirmDelete}
                title="Delete product attribute"
                message='Click "yes" to delete the product attribute.'
                confirmText="Yes"
                cancelText="No"
            />

            {/* Next Confirmation Popup */}
            <ConfirmationPopup
                isOpen={showNextConfirmation}
                onClose={handleCancelNext}
                onConfirm={handleConfirmNext}
                title="Save product details"
                message="Click 'Yes' to save product details."
                confirmText="Yes"
                cancelText="No"
            />

            {/* Barcode Popup */}
            <Barcode
                isOpen={showBarcode}
                onClose={handleBarcodeClose}
                barcodeData={selectedBarcodeData}
            />
        </>
    );
};

export default ViewProduct;