import React from 'react';

export default function SearchBar({ value, onChange, resultCount, total }) {
  return (
    <div className="searchbar">
      <div className="searchbar__field">
        <span className="searchbar__icon" aria-hidden="true">🔍</span>
        <input
          type="search"
          className="searchbar__input"
          placeholder="Search by name, roll number, email or department..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Search students"
        />
        {value && (
          <button
            type="button"
            className="searchbar__clear"
            onClick={() => onChange('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      <p className="searchbar__count" aria-live="polite">
        Showing {resultCount} of {total}
      </p>
    </div>
  );
}
