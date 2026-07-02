"use client";

import { DashboardSidebar } from "@/components";
import apiClient from "@/lib/api";
import { convertCategoryNameToURLFriendly as convertSlugToURLFriendly } from "@/utils/categoryFormating";
import { sanitizeFormData } from "@/lib/form-sanitize";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const AddNewProduct = () => {
  const [product, setProduct] = useState<{
    merchantId?: string;
    title: string;
    price: number;
    manufacturer: string;
    inStock: number;
    mainImage: string;
    description: string;
    slug: string;
    categoryId: string;
  }>({
    merchantId: "",
    title: "",
    price: 0,
    manufacturer: "",
    inStock: 1,
    mainImage: "",
    description: "",
    slug: "",
    categoryId: "",
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [merchants, setMerchants] = useState<Merchant[]>([]);

  const addProduct = async () => {
    if (
      !product.merchantId ||
      product.title === "" ||
      product.manufacturer === "" ||
      product.description == "" ||
      product.slug === ""
    ) {
      toast.error("Please enter values in input fields");
      return;
    }

    try {
      const sanitizedProduct = sanitizeFormData(product);

      const response = await apiClient.post(
        `/api/products`,
        sanitizedProduct
      );

      if (response.status === 201) {
        const data = await response.json();

        toast.success("Product added successfully");

        setProduct({
          merchantId: "",
          title: "",
          price: 0,
          manufacturer: "",
          inStock: 1,
          mainImage: "",
          description: "",
          slug: "",
          categoryId: categories[0]?.id || "",
        });

      } else {

        const errorData = await response.json();

        toast.error(
          `"Error:" ${errorData.message || "Failed to add product"}`
        );
      }

    } catch (error) {

      toast.error("Network error. Please try again.");

    }
  };

  const fetchMerchants = async () => {
    try {
      const res = await apiClient.get("/api/merchants");

      const data: Merchant[] = await res.json();

      setMerchants(data || []);

      setProduct((prev) => ({
        ...prev,
        merchantId: prev.merchantId || data?.[0]?.id || "",
      }));

    } catch (e) {

      toast.error("Failed to load merchants");

    }
  };

  const uploadFile = async (file: any) => {
    const formData = new FormData();

    formData.append("uploadedFile", file);

    try {
      const response = await apiClient.post(
        "/api/main-image",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        await response.json();
      }

    } catch (error) {

      console.error(error);

    }
  };

  const fetchCategories = async () => {
    apiClient
      .get(`/api/categories`)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setCategories(data);

        setProduct({
          merchantId: product.merchantId || "",
          title: "",
          price: 0,
          manufacturer: "",
          inStock: 1,
          mainImage: "",
          description: "",
          slug: "",
          categoryId: data[0]?.id,
        });
      });
  };

  useEffect(() => {
    fetchCategories();
    fetchMerchants();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-[#eef2ff] to-[#fdf2f8] flex justify-start max-w-screen-2xl mx-auto xl:h-full max-xl:flex-col max-xl:gap-y-5 overflow-hidden">

      <DashboardSidebar />

      <div className="w-full p-6">

        <div className="relative overflow-hidden rounded-[40px] bg-white/75 backdrop-blur-2xl border border-white/40 shadow-[0_20px_80px_rgba(0,0,0,0.08)] p-10">

          <div className="absolute top-[-100px] right-[-100px] w-[250px] h-[250px] bg-cyan-300/30 blur-3xl rounded-full"></div>

          <div className="absolute bottom-[-120px] left-[-100px] w-[250px] h-[250px] bg-pink-300/20 blur-3xl rounded-full"></div>

          <div className="relative z-10">

            <div className="flex items-center gap-5 mb-10">

              <div className="w-24 h-24 rounded-[30px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center text-white text-5xl shadow-[0_15px_40px_rgba(59,130,246,0.35)]">
                🛒
              </div>

              <div>

                <h1 className="text-5xl font-black text-gray-800 tracking-tight">
                  Add New Product
                </h1>

                <p className="text-gray-500 mt-2 text-lg">
                  Create premium ecommerce products easily
                </p>

              </div>

            </div>

            <div className="grid grid-cols-2 gap-8 max-lg:grid-cols-1">

              <div className="space-y-6">

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text text-gray-700 font-semibold">
                      Merchant Info
                    </span>
                  </div>

                  <select
                    className="select select-bordered h-14 rounded-2xl bg-white/80 backdrop-blur-lg border-gray-200 focus:border-blue-400"
                    value={product?.merchantId}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        merchantId: e.target.value,
                      })
                    }
                  >
                    {merchants.map((merchant) => (
                      <option
                        key={merchant.id}
                        value={merchant.id}
                      >
                        {merchant.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text text-gray-700 font-semibold">
                      Product Name
                    </span>
                  </div>

                  <input
                    type="text"
                    className="input input-bordered h-14 rounded-2xl bg-white/80 backdrop-blur-lg border-gray-200 focus:border-blue-400"
                    value={product?.title}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        title: e.target.value,
                      })
                    }
                  />
                </label>

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text text-gray-700 font-semibold">
                      Product Slug
                    </span>
                  </div>

                  <input
                    type="text"
                    className="input input-bordered h-14 rounded-2xl bg-white/80 backdrop-blur-lg border-gray-200 focus:border-blue-400"
                    value={convertSlugToURLFriendly(product?.slug)}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        slug: convertSlugToURLFriendly(
                          e.target.value
                        ),
                      })
                    }
                  />
                </label>

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text text-gray-700 font-semibold">
                      Category
                    </span>
                  </div>

                  <select
                    className="select select-bordered h-14 rounded-2xl bg-white/80 backdrop-blur-lg border-gray-200 focus:border-blue-400"
                    value={product?.categoryId}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        categoryId: e.target.value,
                      })
                    }
                  >
                    {categories &&
                      categories.map((category: any) => (
                        <option
                          key={category?.id}
                          value={category?.id}
                        >
                          {category?.name}
                        </option>
                      ))}
                  </select>
                </label>

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text text-gray-700 font-semibold">
                      Product Price
                    </span>
                  </div>

                  <input
                    type="text"
                    className="input input-bordered h-14 rounded-2xl bg-white/80 backdrop-blur-lg border-gray-200 focus:border-blue-400"
                    value={product?.price}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        price: Number(e.target.value),
                      })
                    }
                  />
                </label>

              </div>

              <div className="space-y-6">

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text text-gray-700 font-semibold">
                      Manufacturer
                    </span>
                  </div>

                  <input
                    type="text"
                    className="input input-bordered h-14 rounded-2xl bg-white/80 backdrop-blur-lg border-gray-200 focus:border-blue-400"
                    value={product?.manufacturer}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        manufacturer: e.target.value,
                      })
                    }
                  />
                </label>

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text text-gray-700 font-semibold">
                      Product Stock
                    </span>
                  </div>

                  <select
                    className="select select-bordered h-14 rounded-2xl bg-white/80 backdrop-blur-lg border-gray-200 focus:border-blue-400"
                    value={product?.inStock}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        inStock: Number(e.target.value),
                      })
                    }
                  >
                    <option value={1}>Yes</option>
                    <option value={0}>No</option>
                  </select>
                </label>

                <div>

                  <input
                    type="file"
                    className="file-input file-input-bordered file-input-lg w-full rounded-2xl bg-white/80 backdrop-blur-lg border-gray-200"
                    onChange={(e: any) => {
                      uploadFile(e.target.files[0]);

                      setProduct({
                        ...product,
                        mainImage:
                          e.target.files[0].name,
                      });
                    }}
                  />

                  {product?.mainImage && (
                    <div className="mt-5 flex justify-center">

                      <Image
                        src={`/` + product?.mainImage}
                        alt={product?.title}
                        className="rounded-3xl shadow-2xl object-cover border border-white/30"
                        width={220}
                        height={220}
                      />

                    </div>
                  )}

                </div>

                <label className="form-control">
                  <div className="label">
                    <span className="label-text text-gray-700 font-semibold">
                      Product Description
                    </span>
                  </div>

                  <textarea
                    className="textarea textarea-bordered h-40 rounded-2xl bg-white/80 backdrop-blur-lg border-gray-200 focus:border-blue-400"
                    value={product?.description}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        description: e.target.value,
                      })
                    }
                  ></textarea>
                </label>

              </div>

            </div>

            <div className="flex gap-x-4 mt-10">

              <button
                onClick={addProduct}
                type="button"
                className="uppercase bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 px-12 py-5 text-lg rounded-2xl font-bold text-white shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:scale-105 transition-all duration-300"
              >
                Add Product
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AddNewProduct;