"use client";
import React, { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useSortStore } from "@/app/_zustand/sortStore";
import { usePaginationStore } from "@/app/_zustand/paginationStore";

interface InputCategory {
  inStock: { text: string, isChecked: boolean },
  outOfStock: { text: string, isChecked: boolean },
  priceFilter: { text: string, value: number },
  ratingFilter: { text: string, value: number },
}

const Filters = () => {
  const pathname = usePathname();
  const { replace } = useRouter();

  const { page } = usePaginationStore();

  const [inputCategory, setInputCategory] = useState<InputCategory>({
    inStock: { text: "instock", isChecked: true },
    outOfStock: { text: "outofstock", isChecked: true },
    priceFilter: { text: "price", value: 99999 },
    ratingFilter: { text: "rating", value: 0 },
  });

  const { sortBy } = useSortStore();

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("outOfStock", inputCategory.outOfStock.isChecked.toString());
    params.set("inStock", inputCategory.inStock.isChecked.toString());
    params.set("rating", inputCategory.ratingFilter.value.toString());
    params.set("price", inputCategory.priceFilter.value.toString());
    params.set("sort", sortBy);
    params.set("page", page.toString());
    replace(`${pathname}?${params}`);
  }, [inputCategory, sortBy, page]);

  return (
    <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-200">

      {/* 🔥 Header */}
      <h3 className="text-2xl font-bold text-gray-800 mb-3">
        Filters
      </h3>
      <div className="border-b mb-4"></div>

      {/* 🔥 Availability */}
      <div className="flex flex-col gap-y-2 mb-4">
        <h3 className="text-lg font-semibold text-gray-700">Availability</h3>

        <label className="flex items-center gap-x-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition">
          <input
            type="checkbox"
            checked={inputCategory.inStock.isChecked}
            onChange={() =>
              setInputCategory({
                ...inputCategory,
                inStock: {
                  text: "instock",
                  isChecked: !inputCategory.inStock.isChecked,
                },
              })
            }
            className="checkbox checkbox-sm"
          />
          <span className="text-gray-700">In stock</span>
        </label>

        <label className="flex items-center gap-x-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition">
          <input
            type="checkbox"
            checked={inputCategory.outOfStock.isChecked}
            onChange={() =>
              setInputCategory({
                ...inputCategory,
                outOfStock: {
                  text: "outofstock",
                  isChecked: !inputCategory.outOfStock.isChecked,
                },
              })
            }
            className="checkbox checkbox-sm"
          />
          <span className="text-gray-700">Out of stock</span>
        </label>
      </div>

      <div className="border-b mb-4"></div>

      {/* 🔥 Price */}
      <div className="flex flex-col gap-y-2 mb-4">
        <h3 className="text-lg font-semibold text-gray-700">Price</h3>

        <input
          type="range"
          min={0}
          max={99999}
          step={10}
          value={inputCategory.priceFilter.value}
          className="range range-primary"
          onChange={(e) =>
            setInputCategory({
              ...inputCategory,
              priceFilter: {
                text: "price",
                value: Number(e.target.value),
              },
            })
          }
        />

        <div className="flex justify-between text-sm text-gray-500">
          <span>₹0</span>
          <span className="font-semibold text-blue-600">
            ₹{inputCategory.priceFilter.value}
          </span>
          <span></span>
        </div>
      </div>

      <div className="border-b mb-4"></div>

      {/* 🔥 Rating */}
      <div className="flex flex-col gap-y-2">
        <h3 className="text-lg font-semibold text-gray-700">
          Minimum Rating
        </h3>

        <input
          type="range"
          min={0}
          max="5"
          value={inputCategory.ratingFilter.value}
          onChange={(e) =>
            setInputCategory({
              ...inputCategory,
              ratingFilter: { text: "rating", value: Number(e.target.value) },
            })
          }
          className="range range-info"
          step="1"
        />

        <div className="w-full flex justify-between text-xs text-gray-500 px-1">
          <span>1⭐</span>
          <span>2⭐</span>
          <span>3⭐</span>
          <span>4⭐</span>
          <span>5⭐</span>
        </div>
      </div>

    </div>
  );
};

export default Filters;