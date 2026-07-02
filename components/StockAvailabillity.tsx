import React from 'react'
import { FaCheck } from 'react-icons/fa6'
import { FaXmark } from "react-icons/fa6";

const StockAvailabillity = ({ stock, inStock } : { stock: number, inStock: number }) => {
  return (
    <p className='text-lg flex items-center gap-x-3 max-[500px]:justify-center'>

      {/* 🔥 Label */}
      <span className="text-gray-700 font-medium">
        Availability:
      </span>

      {/* 🔥 Status */}
      { inStock === 1 ? (
        <span className='flex items-center gap-x-2 px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold text-sm shadow-sm'>
          <FaCheck className="text-green-600" />
          In Stock
        </span>
      ) : (
        <span className='flex items-center gap-x-2 px-3 py-1 rounded-full bg-red-100 text-red-600 font-semibold text-sm shadow-sm'>
          <FaXmark className="text-red-600" />
          Out of Stock
        </span>
      )}

    </p>
  )
}

export default StockAvailabillity