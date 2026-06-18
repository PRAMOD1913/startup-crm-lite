import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

/**
 * Debounced search input with icon and clear button.
 *
 * @param {Object} props
 * @param {string} props.value - Controlled search value from parent.
 * @param {Function} props.onChange - Called with debounced value (300ms).
 * @returns {JSX.Element}
 */
export default function SearchBar({ value, onChange }) {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue, onChange]);

  const handleClear = () => {
    setInputValue('');
    onChange('');
  };

  return (
    <div className="relative flex-1 max-w-md">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="text-gray-500 dark:text-gray-400 dark:text-gray-400" size={18} aria-hidden="true" />
      </div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search by name, company, or email..."
        aria-label="Search leads by name, company, or email"
        className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 transition-colors duration-200 shadow-sm transition-shadow duration-200"
      />
      {inputValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400 dark:text-gray-400 hover:text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}
