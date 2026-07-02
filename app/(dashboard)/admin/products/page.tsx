"use client";

import {
  CustomButton,
  DashboardProductTable,
  DashboardSidebar,
} from "@/components";

import React from "react";

const DashboardProducts = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#dbeafe] flex justify-start max-w-screen-2xl mx-auto h-full max-xl:flex-col max-xl:h-fit max-xl:gap-y-4 overflow-hidden">

      <DashboardSidebar />

      <div className="w-full p-6">

        <div className="relative overflow-hidden rounded-[40px] bg-white/75 backdrop-blur-2xl border border-white/40 shadow-[0_20px_80px_rgba(0,0,0,0.08)] p-8">

          <div className="absolute top-[-120px] right-[-120px] w-[260px] h-[260px] rounded-full bg-cyan-300/30 blur-3xl"></div>

          <div className="absolute bottom-[-120px] left-[-120px] w-[260px] h-[260px] rounded-full bg-blue-300/20 blur-3xl"></div>

          <div className="relative z-10">

            <div className="flex justify-between items-center max-lg:flex-col max-lg:gap-6 mb-10">

              <div className="flex items-center gap-5">

                <div className="w-24 h-24 rounded-[30px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center text-white text-5xl shadow-[0_15px_40px_rgba(59,130,246,0.35)]">
                  🛍️
                </div>

                <div>

                  <h1 className="text-5xl font-black text-gray-800 tracking-tight">
                    Products
                  </h1>

                  <p className="text-gray-500 mt-2 text-lg">
                    Manage all ecommerce products beautifully
                  </p>

                </div>

              </div>

              <div className="flex gap-4 max-sm:flex-col">

                <div className="px-6 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg">

                  <p className="text-sm opacity-90">
                    Total Products
                  </p>

                  <h2 className="text-3xl font-black">
                    120+
                  </h2>

                </div>

                <div className="px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg">

                  <p className="text-sm opacity-90">
                    Active Sales
                  </p>

                  <h2 className="text-3xl font-black">
                    85%
                  </h2>

                </div>

              </div>

            </div>

            <div className="rounded-[35px] bg-white/80 backdrop-blur-xl border border-white/50 shadow-[0_10px_60px_rgba(0,0,0,0.05)] p-6">

              <DashboardProductTable />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default DashboardProducts;