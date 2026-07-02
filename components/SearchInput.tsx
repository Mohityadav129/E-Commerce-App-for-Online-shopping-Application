// *********************
// Role of the component: Search input element located in the header but it can be used anywhere in your application
// Name of the component: SearchInput.tsx
// Component call: <SearchInput />
// Input parameters: no input parameters
// Output: form with search input and button
// *********************

"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { sanitize } from "@/lib/sanitize";

const SearchInput = () => {
  const [searchInput, setSearchInput] =
    useState<string>("");

  const router = useRouter();

  // function for modifying URL for searching products
  const searchProducts = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    // Sanitize the search input before using it in URL
    const sanitizedSearch =
      sanitize(searchInput);

    router.push(
      `/search?search=${encodeURIComponent(
        sanitizedSearch
      )}`
    );

    setSearchInput("");
  };

  return (
    <form
      className="flex w-full justify-center items-center"
      onSubmit={searchProducts}
      suppressHydrationWarning
    >
      <div className="flex w-full max-w-3xl rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white">
        <input
          type="text"
          value={searchInput}
          onChange={(e) =>
            setSearchInput(e.target.value)
          }
          placeholder="Search products..."
          autoComplete="off"
          spellCheck={false}
          className="bg-gray-50 w-full px-5 py-4 text-gray-700 outline-none focus:bg-white transition-all duration-300"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-blue-500 to-indigo-600 px-8 text-white font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchInput;