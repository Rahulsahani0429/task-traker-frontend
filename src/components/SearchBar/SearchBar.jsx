/**
 * SearchBar Component
 * Live search input with debouncing
 */
import React, { useState, useCallback } from 'react';
import { debounce } from '../../utils/helpers';
import './SearchBar.css';

const SearchBar = ({ onSearch, placeholder = 'Search tasks...' }) => {
  const [value, setValue] = useState('');

  const debouncedSearch = useCallback(
    debounce((term) => onSearch(term), 350),
    [onSearch]
  );

  const handleChange = (e) => {
    const term = e.target.value;
    setValue(term);
    debouncedSearch(term);
  };

  const handleClear = () => {
    setValue('');
    onSearch('');
  };

  return (
    <div className="searchbar">
      <div className="searchbar__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </div>

      <input
        id="task-search-input"
        type="text"
        className="searchbar__input"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        autoComplete="off"
        spellCheck="false"
      />

      {value && (
        <button
          className="searchbar__clear"
          onClick={handleClear}
          title="Clear search"
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      )}
    </div>
  );
};

export default SearchBar;
