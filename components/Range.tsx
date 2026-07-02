"use client";
import React, { useState } from 'react'

interface RangeProps {
    min: number;
    max: number;
    priceValue: number;
    setInputCategory: any;
}

const Range = ({ min, max, priceValue, setInputCategory } : RangeProps) => {
    const [ currentRangeValue, setCurrentRangeValue ] = useState<number>(priceValue);

    const handleRange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setCurrentRangeValue(parseInt(e.target.value));
    }

    return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col gap-y-4">

        {/* 🔥 Title */}
        <h3 className="text-lg font-semibold text-gray-800">
            Filter by Price
        </h3>

        {/* 🔥 Range Slider */}
        <input 
            type="range" 
            min={min} 
            max={max} 
            value={currentRangeValue}
            onChange={handleRange}
            className="w-full accent-blue-600 cursor-pointer"
        />

        {/* 🔥 Price Info */}
        <div className="flex justify-between text-sm text-gray-600">
            <span>${min}</span>
            <span className="font-semibold text-blue-600">
                ${currentRangeValue}
            </span>
            <span>${max}</span>
        </div>

    </div>
  )
}

export default Range