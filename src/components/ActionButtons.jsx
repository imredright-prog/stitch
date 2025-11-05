import React from 'react';

const ActionButtons = () => {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <button className="flex items-center justify-center gap-2 rounded-md h-9 px-4 text-sm font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300">
        <span className="material-symbols-outlined text-lg">download</span>
        <span>Download Report</span>
      </button>
      <button className="flex items-center justify-center gap-2 rounded-md h-9 px-4 text-sm font-semibold bg-primary text-white hover:bg-primary/90">
        <span>Proceed to Detailed Inspection</span>
        <span className="material-symbols-outlined text-lg">arrow_forward</span>
      </button>
    </div>
  );
};

export default ActionButtons;
