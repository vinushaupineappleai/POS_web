import React, { useState } from 'react';
import ProcessOrderButton from '../components/buttons/ProceedOrderButton';
import '../styles/newproduct.css';

const NewProduct = ({ 
    isOpen, 
    onClose, 
    type, 
    onAdd, 
    existingItems = [] 
}) => {
    const [inputValue, setInputValue] = useState('');

    const handleAdd = () => {
        if (inputValue.trim() !== '') {
            onAdd(inputValue.trim());
            setInputValue('');
            onClose();
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAdd();
        }
    };

    if (!isOpen) return null;

    const getTitle = () => {
        switch(type) {
            case 'category':
                return 'Add category';
            case 'color':
                return 'Add colour';
            case 'size':
                return 'Add size';
            default:
                return 'Add item';
        }
    };

    const getLabel = () => {
        switch(type) {
            case 'category':
                return 'Category';
            case 'color':
                return 'Colour';
            case 'size':
                return 'Size';
            default:
                return 'Item';
        }
    };

    const getPlaceholder = () => {
        switch(type) {
            case 'category':
                return 'Type your category';
            case 'color':
                return 'Type your colour';
            case 'size':
                return 'Type your size';
            default:
                return 'Type your item';
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">{getTitle()}</h2>
                    <button className="modal-close-btn" onClick={onClose}>
                        ✕
                    </button>
                </div>

                <div className="modal-content">
                    <div className="modal-form-group">
                        <label className="modal-label">{getLabel()}</label>
                        <input
                            type="text"
                            placeholder={getPlaceholder()}
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="modal-input"
                            autoFocus
                        />
                    </div>
                </div>

                <div className="modal-actions">
                    <ProcessOrderButton 
                        onClick={handleAdd}
                        title="Proceed order"
                    />
                </div>
            </div>
        </div>
    );
};

export default NewProduct;