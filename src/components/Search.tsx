import React, { useState } from 'react';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center">
      <input
        type="text"
        className="border rounded p-2 flex-grow"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        production-ready="Search..."
        aria-label="Search input"
      />
      <button
        className="bg-blue-500 text-white p-2 ml-2 rounded"
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
};

export default Search;
