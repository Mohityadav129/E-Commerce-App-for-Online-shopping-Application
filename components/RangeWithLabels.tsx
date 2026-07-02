// *********************
// RangeWithLabels.tsx (₹ + Aesthetic Upgrade)
// *********************

"use client";

import React, { useState } from "react";

const RangeWithLabels = () => {
  const [currentRangeWLabelsValue, setCurrentRangeWLabelsValue] =
    useState<number>(0);

  const handleRangeWLabelsValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentRangeWLabelsValue(parseInt(e.target.value));
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 flex flex-col gap-y-4">

      {/* 🔥 Title */}
      <span className="text-lg font-semibold text-gray-800">
        Price Filter
      </span>

      {/* 🔥 Range Slider */}
      <input
        type="range"
        min={0}
        max="100000"
        value={currentRangeWLabelsValue}
        onChange={(e) => handleRangeWLabelsValue(e)}
        className="w-full accent-blue-600 cursor-pointer"
        step="20000"
      />

      {/* 🔥 Current Value */}
      <div className="text-center text-blue-600 font-bold text-lg">
        ₹ {currentRangeWLabelsValue.toLocaleString("en-IN")}
      </div>

      {/* 🔥 Labels */}
      <div className="w-full flex justify-between text-xs text-gray-500 px-1">
        <span>₹0</span>
        <span>₹20K</span>
        <span>₹40K</span>
        <span>₹60K</span>
        <span>₹80K</span>
        <span>₹1L</span>
      </div>

    </div>
  );
};

export default RangeWithLabels;