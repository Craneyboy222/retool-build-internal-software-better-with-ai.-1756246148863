import React from 'react';

interface SortProps {
  options: Array<{ label: string; value: string }>;
  onSortChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <select
      className="border rounded p-2"
      onChange={(e) => onSortChange(e.target.value)}
      aria-label="Sort options"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Sort;
