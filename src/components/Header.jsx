import React from 'react';

const Header = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 px-6 lg:px-10 py-3 bg-white">
      <div className="flex items-center gap-4 text-gray-800">
        <button className="lg:hidden">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h2 className="text-gray-800 text-lg font-bold leading-tight tracking-[-0.015em]">Inspection Queue</h2>
      </div>
      <div className="flex flex-1 justify-end items-center gap-2">
        <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full text-gray-600 hover:bg-gray-100">
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
        <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full text-gray-600 hover:bg-gray-100">
          <span className="material-symbols-outlined text-xl">crop_din</span>
        </button>
        <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full text-gray-600 hover:bg-gray-100">
          <span className="material-symbols-outlined text-xl">remove</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
