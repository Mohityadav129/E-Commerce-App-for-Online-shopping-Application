import React from "react";
import { FaArrowUp } from "react-icons/fa6";

const StatsElement = () => {
  return (
    <div className="w-80 h-32 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white flex flex-col justify-center items-center rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300 max-md:w-full relative overflow-hidden">

      {/* 🔥 Glow Effect */}
      <div className="absolute w-40 h-40 bg-white/10 blur-2xl rounded-full top-[-30px] right-[-30px]"></div>

      <h4 className="text-lg font-medium tracking-wide text-white/90">
        New Products
      </h4>

      <p className="text-3xl font-extrabold">
        2,230
      </p>

      <p className="text-green-300 flex gap-x-1 items-center text-sm font-medium">
        <FaArrowUp /> 12.5% Since last month
      </p>

    </div>
  );
};

export default StatsElement;