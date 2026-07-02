"use client";

import { CustomButton, SectionTitle } from "@/components";
import { isValidEmailAddressFormat } from "@/lib/utils";
import { signIn, useSession } from "next-auth/react";
import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import React, {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";

const LoginPage = () => {
  const router = useRouter();

  const searchParams =
    useSearchParams();

  const [error, setError] =
    useState("");

  const {
    data: session,
    status: sessionStatus,
  } = useSession();

  useEffect(() => {
    const expired =
      searchParams.get("expired");

    if (expired === "true") {
      setError(
        "Your session has expired. Please log in again."
      );

      toast.error(
        "Your session has expired. Please log in again."
      );
    }

    if (
      sessionStatus ===
      "authenticated"
    ) {
      router.replace("/");
    }
  }, [
    sessionStatus,
    router,
    searchParams,
  ]);

  const handleSubmit = async (
    e: any
  ) => {
    e.preventDefault();

    const email =
      e.target[0].value;

    const password =
      e.target[1].value;

    if (
      !isValidEmailAddressFormat(
        email
      )
    ) {
      setError("Email is invalid");

      toast.error(
        "Email is invalid"
      );

      return;
    }

    if (
      !password ||
      password.length < 8
    ) {
      setError(
        "Password is invalid"
      );

      toast.error(
        "Password is invalid"
      );

      return;
    }

    const res = await signIn(
      "credentials",
      {
        redirect: false,
        email,
        password,
      }
    );

    if (res?.error) {
      setError(
        "Invalid email or password"
      );

      toast.error(
        "Invalid email or password"
      );

      if (res?.url)
        router.replace("/");
    } else {
      setError("");

      toast.success(
        "Successful login"
      );
    }
  };

  if (
    sessionStatus === "loading"
  ) {
    return (
      <h1 className="text-center mt-20 text-3xl font-bold text-gray-700">
        Loading...
      </h1>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b]">
      <div className="absolute top-[-100px] left-[-100px] w-[350px] h-[350px] bg-pink-500 opacity-30 blur-3xl rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[350px] h-[350px] bg-blue-500 opacity-30 blur-3xl rounded-full"></div>

      <SectionTitle
        title="Login"
        path="Home | Login"
      />

      <div className="flex min-h-[90vh] items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="relative rounded-[35px] border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.45)] p-8 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>

            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center shadow-lg backdrop-blur-md">
                  <span className="text-3xl">
                    🔐
                  </span>
                </div>

                <h2 className="mt-5 text-4xl font-extrabold text-white tracking-wide">
                  Welcome Back
                </h2>

                <p className="text-gray-300 mt-2 text-sm">
                  Sign in to continue your journey
                </p>
              </div>

              <form
                className="space-y-6"
                onSubmit={handleSubmit}
              >
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-200 mb-2"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="Enter your email"
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white placeholder:text-gray-300 outline-none backdrop-blur-md focus:border-blue-400 focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-200 mb-2"
                  >
                    Password
                  </label>

                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white placeholder:text-gray-300 outline-none backdrop-blur-md focus:border-pink-400 focus:ring-2 focus:ring-pink-500 transition-all duration-300"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-pink-500 focus:ring-pink-500"
                    />

                    <label
                      htmlFor="remember-me"
                      className="ml-2 text-sm text-gray-300"
                    >
                      Remember me
                    </label>
                  </div>

                  <a
                    href="#"
                    className="text-sm font-medium text-pink-300 hover:text-pink-200 transition"
                  >
                    Forgot password?
                  </a>
                </div>

                <div className="pt-2">
                  <CustomButton
                    buttonType="submit"
                    text="Sign In"
                    paddingX={3}
                    paddingY={1.5}
                    customWidth="full"
                    textSize="sm"
                  />
                </div>
              </form>

              <div className="relative mt-10">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20"></div>
                </div>

                <div className="relative flex justify-center text-sm">
                  <span className="bg-transparent px-4 text-gray-300 backdrop-blur-md">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <button
                  className="flex items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 py-4 text-white font-medium backdrop-blur-md hover:bg-white/20 transition-all duration-300"
                  onClick={() => {
                    signIn("google");
                  }}
                >
                  <FcGoogle className="text-2xl" />

                  <span>Google</span>
                </button>

                <button
                  className="flex items-center justify-center gap-3 rounded-2xl border border-white/20 bg-black/40 py-4 text-white font-medium backdrop-blur-md hover:bg-black/60 transition-all duration-300"
                  onClick={() => {
                    signIn("github");
                  }}
                >
                  <svg
                    className="h-5 w-5"
                    aria-hidden="true"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                      clipRule="evenodd"
                    />
                  </svg>

                  <span>GitHub</span>
                </button>
              </div>

              <p className="text-red-400 text-center text-sm mt-6">
                {error && error}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;