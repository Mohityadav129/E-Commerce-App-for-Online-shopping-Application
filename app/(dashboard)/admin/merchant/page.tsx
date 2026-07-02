"use client";

import React, { useEffect, useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import Link from "next/link";
import apiClient from "@/lib/api";
import { toast } from "react-hot-toast";

interface Merchant {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  description: string | null;
  status: string;
  products: any[];
}

export default function MerchantPage() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMerchants = async () => {
    try {
      setLoading(true);

      const response = await apiClient.get("/api/merchants");

      if (!response.ok) {
        throw new Error("Failed to fetch merchants");
      }

      const data = await response.json();

      setMerchants(data);

    } catch (error) {

      console.error("Error fetching merchants:", error);

      toast.error("Failed to load merchants");

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchMerchants();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ecfeff] via-[#eff6ff] to-[#f5f3ff] flex overflow-hidden">

      <DashboardSidebar />

      <div className="flex-1 p-8 overflow-y-auto">

        <div className="relative overflow-hidden rounded-[40px] bg-white/70 backdrop-blur-2xl border border-white/40 shadow-[0_20px_80px_rgba(0,0,0,0.08)] p-10">

          <div className="absolute top-[-100px] right-[-100px] w-[250px] h-[250px] bg-cyan-300/30 blur-3xl rounded-full"></div>

          <div className="absolute bottom-[-120px] left-[-100px] w-[250px] h-[250px] bg-blue-300/20 blur-3xl rounded-full"></div>

          <div className="relative z-10">

            <div className="flex justify-between items-center max-md:flex-col max-md:gap-6 mb-12">

              <div className="flex items-center gap-5">

                <div className="w-24 h-24 rounded-[30px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center text-white text-5xl shadow-[0_15px_40px_rgba(59,130,246,0.35)]">
                  🏪
                </div>

                <div>

                  <h1 className="text-5xl font-black text-gray-800 tracking-tight">
                    Merchants
                  </h1>

                  <p className="text-gray-500 mt-2 text-lg">
                    Premium ecommerce merchant management
                  </p>

                </div>

              </div>

              <Link
                href="/admin/merchant/new"
                className="px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white font-bold text-base shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:scale-105 transition-all duration-300"
              >
                + Add Merchant
              </Link>

            </div>

            <div className="grid grid-cols-3 gap-6 mb-10 max-lg:grid-cols-1">

              <div className="rounded-3xl bg-white/80 border border-white/50 shadow-lg p-6">

                <p className="text-gray-500 text-lg">
                  Total Merchants
                </p>

                <h2 className="text-5xl font-black text-gray-800 mt-3">
                  {merchants.length}
                </h2>

              </div>

              <div className="rounded-3xl bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-lg p-6">

                <p className="text-lg opacity-90">
                  Active Merchants
                </p>

                <h2 className="text-5xl font-black mt-3">
                  {
                    merchants.filter(
                      (m) => m.status === "ACTIVE"
                    ).length
                  }
                </h2>

              </div>

              <div className="rounded-3xl bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg p-6">

                <p className="text-lg opacity-90">
                  Total Products
                </p>

                <h2 className="text-5xl font-black mt-3">
                  {
                    merchants.reduce(
                      (acc, curr) =>
                        acc + curr.products.length,
                      0
                    )
                  }
                </h2>

              </div>

            </div>

            <div className="rounded-[35px] bg-white/80 backdrop-blur-xl border border-white/50 shadow-[0_10px_60px_rgba(0,0,0,0.05)] p-6 overflow-x-auto">

              {loading ? (

                <div className="text-center py-20 text-2xl font-bold text-gray-500">
                  Loading merchants...
                </div>

              ) : merchants.length > 0 ? (

                <table className="w-full">

                  <thead>

                    <tr className="border-b border-gray-200 text-gray-700">

                      <th className="py-5 text-left text-lg font-bold">
                        Merchant
                      </th>

                      <th className="py-5 text-left text-lg font-bold">
                        Email
                      </th>

                      <th className="py-5 text-left text-lg font-bold">
                        Status
                      </th>

                      <th className="py-5 text-left text-lg font-bold">
                        Products
                      </th>

                      <th className="py-5 text-left text-lg font-bold">
                        Actions
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {merchants.map((merchant) => (

                      <tr
                        key={merchant.id}
                        className="border-b border-gray-100 hover:bg-cyan-50/50 transition-all duration-300"
                      >

                        <td className="py-6">

                          <div className="flex items-center gap-4">

                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center text-white font-black text-xl shadow-lg">

                              {merchant.name
                                ?.charAt(0)
                                .toUpperCase()}

                            </div>

                            <div>

                              <p className="font-bold text-gray-800 text-lg">
                                {merchant.name}
                              </p>

                              <p className="text-gray-500 text-sm">
                                Ecommerce Merchant
                              </p>

                            </div>

                          </div>

                        </td>

                        <td className="py-6 text-gray-700 font-medium">
                          {merchant.email || "N/A"}
                        </td>

                        <td className="py-6">

                          <span
                            className={`px-5 py-2 rounded-full text-sm font-bold shadow-md ${
                              merchant.status === "ACTIVE"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >

                            {merchant.status}

                          </span>

                        </td>

                        <td className="py-6">

                          <div className="w-fit px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold shadow-md">

                            {merchant.products.length}

                          </div>

                        </td>

                        <td className="py-6">

                          <div className="flex gap-3">

                            <Link
                              href={`/admin/merchant/${merchant.id}`}
                              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-bold shadow-lg hover:scale-105 transition-all duration-300"
                            >
                              View
                            </Link>

                            <Link
                              href={`/admin/merchant/${merchant.id}`}
                              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-bold shadow-lg hover:scale-105 transition-all duration-300"
                            >
                              Edit
                            </Link>

                          </div>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              ) : (

                <div className="text-center py-20 text-2xl font-bold text-gray-500">
                  No merchants found
                </div>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}