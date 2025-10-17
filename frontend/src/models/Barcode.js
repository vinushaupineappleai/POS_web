import React, { useRef } from 'react';
import downloadIcon from '../assets/icons/download.png';
import printIcon from '../assets/icons/print.png';
import '../styles/barcode.css';

const Barcode = ({ isOpen, onClose, barcodeData = '11111' }) => {
    const barcodeRef = useRef(null);

    if (!isOpen) return null;

    const handleCloseBarcode = () => {
        onClose();
    };

    const handleDownload = () => {
        console.log('Downloading barcode:', barcodeData);
        
        // Create a canvas element
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas dimensions
        canvas.width = 400;
        canvas.height = 200;
        
        // White background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw the exact same barcode visual as shown in popup
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 48px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('▌▌ ▌▌▌▌ ▌▌▌', canvas.width / 2, 100);
        
        // Draw barcode number below
        ctx.font = 'bold 24px Arial';
        ctx.fillText(barcodeData, canvas.width / 2, 150);
        
        // Convert to data URL and trigger download
        const dataURL = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `barcode-${barcodeData}.png`;
        link.href = dataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handlePrint = () => {
        console.log('Printing barcode:', barcodeData);
        
        // Create print content using your existing CSS classes
        const printContent = `
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Barcode - ${barcodeData}</title>
                    <link rel="stylesheet" href="../styles/barcode.css">
                </head>
                <body>
                    <div class="barcode-display">
                        <div class="barcode-visual">
                            ▌▌ ▌▌▌▌ ▌▌▌
                        </div>
                        <div class="barcode-number">${barcodeData}</div>
                    </div>
                    <script>
                        window.onload = function() {
                            window.print();
                            setTimeout(() => window.close(), 500);
                        }
                    </script>
                </body>
            </html>
        `;
        
        const printWindow = window.open('', '_blank');
        printWindow.document.write(printContent);
        printWindow.document.close();
    };

    return (
        <div className="barcode-overlay" onClick={handleCloseBarcode}>
            <div className="barcode-content" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="barcode-header">
                    <h2 className="barcode-title">Barcode</h2>
                    <button className="barcode-close" onClick={handleCloseBarcode}>
                        ×
                    </button>
                </div>

                {/* Body */}
                <div className="barcode-body">
                    {/* Barcode Display */}
                    <div className="barcode-display" ref={barcodeRef}>
                        <div className="barcode-visual">
                            ▌▌ ▌▌▌▌ ▌▌▌
                        </div>
                        <div className="barcode-number">{barcodeData}</div>
                    </div>

                    {/* Action Buttons */}
                    <div className="barcode-actions">
                        <button 
                            className="barcode-btn barcode-btn-download"
                            onClick={handleDownload}
                        >
                            <img src={downloadIcon} alt="Download" className="btn-icon" />
                            Download
                        </button>
                        <button 
                            className="barcode-btn barcode-btn-print"
                            onClick={handlePrint}
                        >
                            <img src={printIcon} alt="Print" className="btn-icon" />
                            Print
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Barcode;