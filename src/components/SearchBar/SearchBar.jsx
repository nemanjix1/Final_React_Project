import React, { useState } from 'react';
import './SearchBar.scss';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Funkciju definišemo izvan JSX
  const handleChange = (e) => {
    setSearchTerm(e.target.value);
    onSearch(e.target.value);
   
  };

  return (
    <div className="searchBar">
      <input
        className="search"
        type="search"
        placeholder="Pretraga po autorima, knjigama, oblastima..."
        value={searchTerm}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBar;

