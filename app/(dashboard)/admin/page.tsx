"use client";
import { DashboardSidebar, StatsElement } from "@/components";
import React from "react";
import { FaArrowUp } from "react-icons/fa6";

const AdminDashboardPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#dbeafe] flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col overflow-hidden">

      <DashboardSidebar />

      <div className="flex flex-col items-center ml-5 gap-y-6 w-full max-xl:ml-0 max-xl:px-3 max-xl:mt-5 max-md:gap-y-4 p-6">

        <div className="w-full rounded-[35px] bg-white/80 backdrop-blur-xl border border-gray-200 shadow-[0_10px_60px_rgba(0,0,0,0.08)] p-8">

          <div className="flex justify-between items-center w-full max-md:flex-col max-md:w-full max-md:gap-y-5">

            <div className="hover:scale-105 transition-all duration-300">
              <StatsElement />
            </div>

            <div className="hover:scale-105 transition-all duration-300">
              <StatsElement />
            </div>

            <div className="hover:scale-105 transition-all duration-300">
              <StatsElement />
            </div>

          </div>

        </div>

        <div className="relative overflow-hidden w-full rounded-[35px] bg-gradient-to-r from-[#6366f1] via-[#3b82f6] to-[#06b6d4] text-white h-64 flex flex-col justify-center items-center gap-y-4 shadow-[0_25px_80px_rgba(59,130,246,0.25)] border border-white/30">

          <div className="absolute top-[-80px] left-[-80px] w-[220px] h-[220px] rounded-full bg-white/20 blur-3xl"></div>

          <div className="absolute bottom-[-80px] right-[-80px] w-[220px] h-[220px] rounded-full bg-cyan-300/20 blur-3xl"></div>

          <h4 className="text-4xl font-bold tracking-wide text-white text-center max-[400px]:text-2xl relative z-10">
            Number of Visitors Today
          </h4>

          <p className="text-6xl font-black tracking-wider relative z-10">
            1200
          </p>

          <div className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 relative z-10">

            <p className="text-green-200 flex gap-x-2 items-center text-lg font-semibold">

              <FaArrowUp />

              12.5% Since last month

            </p>

          </div>

        </div>

      </div>
    </div>
  );
};

export default AdminDashboardPage;