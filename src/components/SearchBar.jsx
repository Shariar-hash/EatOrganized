import React from "react";
import "./SearchBar.css";

function SearchBar({ value, onChange, onSearch }) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search for recipes..."
          className="search-input"
        />
        <button onClick={onSearch} className="search-btn">
          <span className="search-icon">🔍</span>
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
