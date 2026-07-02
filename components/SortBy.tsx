"use client";
import React from "react";
import { useSortStore } from "@/app/_zustand/sortStore";

const SortBy = () => {
  const { sortBy, changeSortBy } = useSortStore();

  return (
    <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl shadow-sm border border-gray-200 max-lg:flex-col max-lg:items-start max-lg:gap-y-3 w-full">

      {/* 🔥 Title */}
      <h3 className="text-lg font-semibold text-gray-700">
        Sort Products
      </h3>

      {/* 🔥 Select Box */}
      <div className="relative w-56 max-lg:w-full">
        <select
          defaultValue={sortBy}
          onChange={(e) => changeSortBy(e.target.value)}
          name="sort"
          className="w-full appearance-none bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
          <option value="defaultSort">Default</option>
          <option value="titleAsc">A → Z</option>
          <option value="titleDesc">Z → A</option>
          <option value="lowPrice">Price: Low to High</option>
          <option value="highPrice">Price: High to Low</option>
        </select>

        {/* 🔥 Custom Arrow */}
        <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
          ▼
        </div>
      </div>

    </div>
  );
};

export default SortBy;