import React from 'react';

const GeneralInfoCard = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-gray-900 text-lg font-bold leading-tight tracking-[-0.015em]">A. General Information</h2>
      </div>
      <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm">
        <p className="text-gray-500 font-normal">Container ID</p>
        <p className="text-gray-800 font-medium text-right">MSCU 123456 7</p>
        <p className="text-gray-500 font-normal">Container Type</p>
        <p className="text-gray-800 font-medium text-right">40' High Cube</p>
        <p className="text-gray-500 font-normal">Scan Date & Time</p>
        <p className="text-gray-800 font-medium text-right">2023-10-27 14:30 UTC</p>
        <p className="text-gray-500 font-normal">Port of Origin</p>
        <p className="text-gray-800 font-medium text-right">Port of Singapore</p>
        <p className="text-gray-500 font-normal">AI Model</p>
        <p className="text-gray-800 font-medium text-right">CI-v2.1.4</p>
      </div>
    </div>
  );
};

export default GeneralInfoCard;
