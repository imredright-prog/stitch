import React from 'react';

const VisualEvidenceCard = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-gray-900 text-lg font-bold leading-tight tracking-[-0.015em]">C. Visual Evidence</h2>
      </div>
      <div className="relative aspect-[2/1] bg-gray-100 rounded-lg flex items-center justify-center mb-4">
        <img alt="3D model of a shipping container with interactive points" className="max-h-full max-w-full object-contain p-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7t6R0cVXcGg1zvt4PD4GMkhWtQrig9b5onP5iNc_zc5vLXsLIfEFHWy7QIDS3ZSef5kegmPuoHptoGcH0HrrgOPOFwDUeD9ZhuzvGykwK2DZjcqgibEuR4nq8-PHcS-Yz2Nh2I0TDNeUbIJjt26-BIKI4BNvcZaQdCj6TnYftTI4e5cfYgr5BpYrn5SjZV3Ne4G01HDaBkUseRcru5flQGo-3SjKqTEji6EKXXPOrvK_JTHm3SCKsbWJ3CuSwHDZI9u_ss5a6Fhs"/>
        <button className="absolute w-4 h-4 bg-red-500 rounded-full ring-2 ring-white" style={{ top: '30%', left: '25%' }} title="Dent - Left Wall"></button>
        <button className="absolute w-4 h-4 bg-yellow-500 rounded-full ring-2 ring-white" style={{ top: '60%', left: '40%' }} title="Rust - Left Wall"></button>
        <button className="absolute w-4 h-4 bg-red-500 rounded-full ring-2 ring-white" style={{ top: '75%', left: '70%' }} title="Forklift Damage - Floor"></button>
        <button className="absolute w-4 h-4 bg-yellow-500 rounded-full ring-2 ring-white" style={{ top: '20%', right: '15%' }} title="Seal Tampering - Door"></button>
      </div>
      <div className="flex justify-center gap-4 text-sm font-medium text-gray-500 border-b border-gray-200 pb-4">
        <button className="text-gray-500 hover:text-primary">Exterior</button>
        <button className="text-primary font-bold">Door Seals</button>
        <button className="text-gray-500 hover:text-primary">Floor Structure</button>
        <button className="text-gray-500 hover:text-primary">Frame</button>
      </div>
      <div className="pt-4">
        <h3 className="text-gray-800 text-base font-semibold mb-4">Door Seals: AI-highlighted Areas of Concern</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative">
            <img className="w-full h-full object-cover" data-alt="Close-up of a container door seal with a yellow bounding box highlighting potential tampering." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfUAh5e3rGV_VPvo9F3kk9Uecll6ygRLm40Z37vPawGOGWlHTO9uWOwFfO1ZFZl8KeaRVl7_fjfRwOqwuwTPl7FcqqE9YcK5Nkp8Ewqs5W_zCgAJmEjQ5VoAdYt0I4XYVP4O216vsJM0CX67oi3Q6feIGdvE0eVItT4r67cTXfO5I-NqG2BjDxTShLqb_jCuI4yuzsO5K0ocnlcXb3E2fEsx-REHvYotL-klaGYcVlHY07prl65S4gyU8YOt-7IhC5JUmlrPAjCHw"/>
            <div className="absolute border-2 border-yellow-400" style={{ top: '25%', left: '40%', width: '20%', height: '50%' }}></div>
            <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">Seal Tampering (76% conf.)</div>
          </div>
          <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
            <img className="w-full h-full object-cover" data-alt="Another angle of the container door." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0S6o3qJQdlz7vJ_1ZF_H1HTaG_NRB6dWkpyFfy_SWyqewPtdwaTh5MZAP_Xhos3nKA_MipkhS6yWEB2_wz2oREfiBpb2RehBRriMfcJAzwIA3oQoK0U171geVPpda3Ax0uXxlgby-LxrNKIrFrwORDGe-qqse2e55TN9iRUfehjAm7wUrqbYqHHYvwzQ5RKAoZXIfd05-6guU8ERzFDQrjUFhLVrLFWrArGxA6Th5ZEIOX3cwAm-Q7XYxPMgLgTvHXcTJWJqU7lI"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualEvidenceCard;
