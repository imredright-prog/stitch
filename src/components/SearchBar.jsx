import React from 'react';

const SearchBar = () => {
  return (
    <div className="relative flex-grow w-full sm:w-auto">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
      <input className="w-full pl-10 pr-4 py-2.5 text-base text-gray-900 placeholder-gray-500 bg-white border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" placeholder="Search by Container ID (e.g., MSCU 123456 7)" type="text"/>
    </div>
  );
};

export default SearchBar;
