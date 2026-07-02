// *********************
// Role of the component: Showing products on the shop page with applied filter and sort
// Name of the component: Products.tsx
// Version: 2.0 (UI Improved)
// *********************

import React from "react";
import ProductItem from "./ProductItem";
import apiClient from "@/lib/api";

const Products = async ({ params, searchParams }: { params: { slug?: string[] }, searchParams: { [key: string]: string | string[] | undefined } }) => {
  const inStockNum = searchParams?.inStock === "true" ? 1 : 0;
  const outOfStockNum = searchParams?.outOfStock === "true" ? 1 : 0;
  const page = searchParams?.page ? Number(searchParams?.page) : 1;

  let stockMode: string = "lte";

  if (inStockNum === 1) stockMode = "equals";
  if (outOfStockNum === 1) stockMode = "lt";
  if (inStockNum === 1 && outOfStockNum === 1) stockMode = "lte";
  if (inStockNum === 0 && outOfStockNum === 0) stockMode = "gt";

  let products = [];

  try {
    const data = await apiClient.get(`/api/products?filters[price][$lte]=₹${
        searchParams?.price || 3000
      }&filters[rating][$gte]=${
        Number(searchParams?.rating) || 0
      }&filters[inStock][$${stockMode}]=1&${
        params?.slug?.length! > 0
          ? `filters[category][$equals]=${params?.slug}&`
          : ""
      }sort=${searchParams?.sort}&page=${page}`
    );

    if (!data.ok) {
      console.error('Failed to fetch products:', data.statusText);
      products = [];
    } else {
      const result = await data.json();
      products = Array.isArray(result) ? result : [];
    }
  } catch (error) {
    console.error('Error fetching products:', error);
    products = [];
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 py-10">
      
      {/* 🔥 Product Grid */}
      <div className="grid grid-cols-3 gap-6 
        max-[1300px]:grid-cols-3 
        max-lg:grid-cols-2 
        max-[500px]:grid-cols-1">

        {products.length > 0 ? (
          products.map((product: any) => (
            <div 
              key={product.id} 
              className="w-full bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1"
            >
              <ProductItem product={product} color="black" />
            </div>
          ))
        ) : (
          <div className="col-span-full flex justify-center items-center py-20">
            <h3 className="text-2xl font-semibold text-gray-600 text-center max-[500px]:text-lg">
              No products found for your search
            </h3>
          </div>
        )}

      </div>
    </div>
  );
};

export default Products;