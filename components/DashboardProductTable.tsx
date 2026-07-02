"use client";

import { nanoid } from "nanoid";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import CustomButton from "./CustomButton";
import apiClient from "@/lib/api";
import { sanitize } from "@/lib/sanitize";

const DashboardProductTable = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    apiClient.get("/api/products?mode=admin", { cache: "no-store" })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setProducts(data);
      });
  }, []);

  return (
    <div className="w-full">

      <h1 className="text-3xl font-black text-center mb-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent tracking-tight">
        All Products
      </h1>

      <p className="text-center text-gray-500 text-sm mb-6">
        Manage your ecommerce products beautifully
      </p>

      <div className="flex justify-end mb-5">

        <div className="hover:scale-105 transition-all duration-300">

          <Link href="/admin/products/new">
            <CustomButton
              buttonType="button"
              customWidth="110px"
              paddingX={10}
              paddingY={5}
              textSize="base"
              text="Add new product"
            />
          </Link>

        </div>

      </div>

      <div className="xl:ml-5 w-full max-xl:mt-5 overflow-auto w-full h-[80vh] rounded-[28px] bg-white/80 backdrop-blur-2xl border border-white/50 shadow-[0_15px_60px_rgba(0,0,0,0.06)] p-5">

        <table className="table table-md table-pin-cols">

          {/* head */}
          <thead>

            <tr className="border-b border-gray-200 text-gray-700">

              <th>
                <label>
                  <input
                    type="checkbox"
                    className="checkbox checkbox-sm border-gray-400"
                  />
                </label>
              </th>

              <th className="text-sm font-bold">
                Product
              </th>

              <th className="text-sm font-bold">
                Stock Availability
              </th>

              <th className="text-sm font-bold">
                Price
              </th>

              <th></th>

            </tr>

          </thead>

          <tbody>

            {products &&
              products.map((product) => (
                <tr
                  key={nanoid()}
                  className="hover:bg-cyan-50/60 transition-all duration-300 border-b border-gray-100"
                >

                  <th>

                    <label>

                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm border-gray-400"
                      />

                    </label>

                  </th>

                  <td>

                    <div className="flex items-center gap-3">

                      <div className="avatar">

                        <div className="mask mask-squircle w-12 h-12 shadow-md border border-gray-100 bg-white">

                          <Image
                            width={48}
                            height={48}
                            src={
                              product?.mainImage
                                ? `/${product?.mainImage}`
                                : "/product_placeholder.jpg"
                            }
                            alt={
                              sanitize(product?.title) ||
                              "Product image"
                            }
                            className="w-auto h-auto object-cover"
                          />

                        </div>

                      </div>

                      <div>

                        <div className="font-bold text-sm text-gray-800">
                          {sanitize(product?.title)}
                        </div>

                        <div className="text-xs text-gray-500 mt-1">
                          {sanitize(product?.manufacturer)}
                        </div>

                      </div>

                    </div>

                  </td>

                  <td>

                    {product?.inStock ? (
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold shadow-sm">
                        In stock
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold shadow-sm">
                        Out of stock
                      </span>
                    )}

                  </td>

                  <td>

                    <p className="text-sm font-bold text-gray-800">
                      ₹{product?.price}
                    </p>

                  </td>

                  <th>

                    <Link
                      href={`/admin/products/${product.id}`}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-bold shadow-md hover:scale-105 transition-all duration-300"
                    >
                      Details
                    </Link>

                  </th>

                </tr>
              ))}

          </tbody>

          {/* foot */}
          <tfoot>

            <tr className="border-t border-gray-200 text-gray-700">

              <th></th>

              <th className="font-bold text-sm">
                Product
              </th>

              <th className="font-bold text-sm">
                Stock Availability
              </th>

              <th className="font-bold text-sm">
                Price
              </th>

              <th></th>

            </tr>

          </tfoot>

        </table>

      </div>

    </div>
  );
};

export default DashboardProductTable;