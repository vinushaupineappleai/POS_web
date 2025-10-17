// src/components/Pagination.js
import React from 'react';
import '../styles/pagination.css';

const Pagination = ({ 
  currentPage = 1, 
  totalPages = 5,
  totalEntries = 50,
  entriesPerPage = 10,
  onPageChange = () => {},
  showPrevNext = true,
  maxVisiblePages = 5
}) => {
  
  // If no totalPages provided or invalid, show a default pagination
  if (!totalPages || totalPages <= 0) {
    return null;
  }

  // Calculate the range of entries being shown
  const startEntry = Math.min((currentPage - 1) * entriesPerPage + 1, totalEntries);
  const endEntry = Math.min(currentPage * entriesPerPage, totalEntries);

  // Generate array of page numbers to display
  const getVisiblePages = () => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const half = Math.floor(maxVisiblePages / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, start + maxVisiblePages - 1);

    if (end - start + 1 < maxVisiblePages) {
      start = Math.max(1, end - maxVisiblePages + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  const handlePageClick = (page) => {
    if (page !== currentPage && page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const handlePrevClick = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="pagination-container">
      <div className="pagination-info">
        Showing {startEntry} - {endEntry} of {totalEntries} entries
      </div>
      
      <div className="pagination-controls">
        {showPrevNext && (
          <button
            className={`pagination-nav ${currentPage === 1 ? 'pagination-nav--disabled' : ''}`}
            onClick={handlePrevClick}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            ‹
          </button>
        )}

        {visiblePages.map((page) => (
          <button
            key={page}
            className={`pagination-page ${page === currentPage ? 'pagination-page--active' : ''}`}
            onClick={() => handlePageClick(page)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        ))}

        {showPrevNext && (
          <button
            className={`pagination-nav ${currentPage === totalPages ? 'pagination-nav--disabled' : ''}`}
            onClick={handleNextClick}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            ›
          </button>
        )}
      </div>
    </div>
  );
};

export default Pagination;