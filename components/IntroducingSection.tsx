// *********************
// IntroducingSection.tsx (Aesthetic + Brand Upgrade)
// *********************

import Link from "next/link";
import React from "react";

const IntroducingSection = () => {
  return (
    <div className="py-20 pt-24 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] relative overflow-hidden">

      {/* 🔥 Glow Background */}
      <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[160px] top-[-150px] left-[-100px]"></div>
      <div className="absolute w-[400px] h-[400px] bg-cyan-400/20 blur-[140px] bottom-[-120px] right-[-100px]"></div>

      <div className="text-center flex flex-col gap-y-6 items-center relative z-10 px-5">

        {/* 🔥 Badge */}
        <span className="px-5 py-2 text-sm bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-gray-300 tracking-wide">
          🛍️ Smart Shopping Experience
        </span>

        {/* 🔥 Heading */}
        <h2 className="text-8xl font-extrabold text-center mb-2 max-md:text-6xl max-[480px]:text-4xl leading-tight">
          
          {/* Introducing */}
          <span className="bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 text-transparent bg-clip-text tracking-wide">
            INTRODUCING
          </span>

          <br />

          {/* 🔥 Brand Name */}
          <span className="block text-white tracking-[6px] font-black">
            NEX
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text drop-shadow-[0_0_20px_rgba(34,211,238,0.7)]">
              ORA
            </span>
          </span>

        </h2>

        {/* 🔥 Description */}
        <div className="flex flex-col gap-y-2 max-w-2xl">

          <p className="text-gray-300 text-xl font-medium max-md:text-lg max-[480px]:text-base">
            Shop smarter with the latest electronics and trending tech.
          </p>

          <p className="text-gray-400 text-lg max-md:text-base max-[480px]:text-sm">
            Explore premium gadgets, unbeatable deals, and a seamless shopping 
            experience — all designed for modern tech lovers.
          </p>

        </div>

        {/* 🔥 Buttons */}
        <div className="flex gap-x-4 mt-4 max-md:flex-col max-md:gap-y-3">

          <Link
            href="/shop"
            className="block text-center w-72 mx-auto 
            bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold px-10 py-3 text-lg 
            rounded-xl shadow-xl hover:scale-105 hover:brightness-110 transition duration-300"
          >
            SHOP NOW
          </Link>

          <Link
            href="/shop"
            className="block text-center w-72 mx-auto 
            bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold px-10 py-3 text-lg 
            rounded-xl hover:bg-white/20 hover:scale-105 transition duration-300"
          >
            EXPLORE PRODUCTS
          </Link>

        </div>

        {/* 🔥 Decorative Line */}
        <div className="mt-10 w-40 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>

      </div>
    </div>
  );
};

export default IntroducingSection;