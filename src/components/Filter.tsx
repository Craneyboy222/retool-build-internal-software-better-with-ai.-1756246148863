import React from 'react';

interface FilterProps {
  options: Array<{ label: string; value: string }>;
  onFilterChange: (value: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  return (
    <select
      className="border rounded p-2"
      onChange={(e) => onFilterChange(e.target.value)}
      aria-label="Filter options"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Filter;
