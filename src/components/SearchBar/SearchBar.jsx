import React from 'react';
import './SearchBar.scss'

const SearchBar = ({ onSearch, searchTerm}) => {
  

  // Funkciju definišemo izvan JSX
  const handleChange = (e) => {
   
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

