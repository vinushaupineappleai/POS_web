import React, { useState, useEffect } from 'react';
import '../styles/search.css';
import searchIcon from '../assets/icons/search.png';

const Search = ({ onSearch, value = '', placeholder = 'Search' }) => {
  const [searchTerm, setSearchTerm] = useState(value);

  // Update local state when value prop changes
  useEffect(() => {
    setSearchTerm(value);
  }, [value]);

  const handleSearch = (e) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);
    
    if (onSearch) {
      onSearch(newValue);
    }
  };

  return (
    <div className="search-input-container">
      <img src={searchIcon} alt="Search" className="search-icon" />
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />
    </div>
  );
};

export default Search;