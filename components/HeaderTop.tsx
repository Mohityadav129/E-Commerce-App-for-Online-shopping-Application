"use client";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import React from "react";
import toast from "react-hot-toast";
import { FaHeadphones } from "react-icons/fa6";
import { FaRegEnvelope } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa6";

const HeaderTop = () => {
  const { data: session }: any = useSession();

  const handleLogout = () => {
    setTimeout(() => signOut(), 1000);
    toast.success("Logout successful!");
  }

  return (
    <div className="h-10 text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-500 max-lg:px-5 max-lg:h-16 max-[573px]:px-0 shadow-md">
      <div className="flex justify-between h-full max-lg:flex-col max-lg:justify-center max-lg:items-center max-w-screen-2xl mx-auto px-12 max-[573px]:px-0">

        {/* Left Section */}
        <ul className="flex items-center h-full gap-x-5 max-[370px]:text-sm max-[370px]:gap-x-2">
          
          {/* 🔥 UPDATED PHONE */}
          <li className="flex items-center gap-x-2 font-semibold hover:scale-105 transition duration-200">
            <FaHeadphones className="text-white" />
            <span
              onClick={() => {
                navigator.clipboard.writeText("+91 9585397181");
                toast.success("Phone number copied!");
              }}
              className="hover:underline cursor-pointer"
            >
              +91 9585397181
            </span> <br></br> <br></br>
          </li>

          {/* 🔥 UPDATED EMAIL */}
          <li className="flex items-center gap-x-2 font-semibold hover:scale-105 transition duration-200">
            <FaRegEnvelope className="text-white text-xl" />
            <span
              onClick={() => {
                window.location.href = "mailto:mohityadav896@gmail.com";
                navigator.clipboard.writeText("mohityadav896@gmail.com");
                toast.success("Email copied & opening mail...");
              }}
              className="hover:underline cursor-pointer"
            >
              mohityadav896@gmail.com
            </span>
          </li>

        </ul>

        {/* Right Section */}
        <ul className="flex items-center gap-x-5 h-full max-[370px]:text-sm max-[370px]:gap-x-2 font-semibold">

          {!session ? ( 
          <>
            <li className="flex items-center">
              <Link 
                href="/login" 
                className="flex items-center gap-x-2 px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md hover:bg-white/20 transition duration-200"
              >
                <FaRegUser className="text-white" />
                <span>Login</span>
              </Link>
            </li>

            <li className="flex items-center">
              <Link 
                href="/register" 
                className="flex items-center gap-x-2 px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md hover:bg-white/20 transition duration-200"
              >
                <FaRegUser className="text-white" />
                <span>Register</span>
              </Link>
            </li>
          </>
          ) : (
          <>
            <span className="ml-10 text-base bg-white/10 px-3 py-1 rounded-lg backdrop-blur-md">
              {session.user?.email}
            </span>

            <li className="flex items-center">
              <button 
                onClick={() => handleLogout()} 
                className="flex items-center gap-x-2 px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md hover:bg-red-500/70 transition duration-200"
              >
                <FaRegUser className="text-white" />
                <span>Log out</span>
              </button>
            </li>
          </>
          )}

        </ul>
      </div>
    </div>
  );
};

export default HeaderTop;