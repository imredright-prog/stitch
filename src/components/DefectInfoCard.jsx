import React from 'react';

const DefectInfoCard = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-gray-900 text-lg font-bold leading-tight tracking-[-0.015em]">B. Defect Information</h2>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
          <span className="material-symbols-outlined text-red-600 mt-1">error</span>
          <div className="flex-1">
            <p className="font-bold text-gray-900">Dent</p>
            <p className="text-sm text-gray-600">Left Wall, Upper Section</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-200 text-red-800">High</span>
              <span className="text-xs text-gray-500">95% Confidence</span>
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
          <span className="material-symbols-outlined text-yellow-600 mt-1">water_damage</span>
          <div className="flex-1">
            <p className="font-bold text-gray-900">Rust</p>
            <p className="text-sm text-gray-600">Left Wall, Lower Section</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-yellow-200 text-yellow-800">Medium</span>
              <span className="text-xs text-gray-500">88% Confidence</span>
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
          <span className="material-symbols-outlined text-red-600 mt-1">forklift</span>
          <div className="flex-1">
            <p className="font-bold text-gray-900">Forklift Damage</p>
            <p className="text-sm text-gray-600">Floor, Section 3</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-200 text-red-800">High</span>
              <span className="text-xs text-gray-500">99% Confidence</span>
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
          <span className="material-symbols-outlined text-yellow-600 mt-1">lock_open</span>
          <div className="flex-1">
            <p className="font-bold text-gray-900">Seal Tampering</p>
            <p className="text-sm text-gray-600">Right Door</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-yellow-200 text-yellow-800">Medium</span>
              <span className="text-xs text-gray-500">76% Confidence</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DefectInfoCard;
