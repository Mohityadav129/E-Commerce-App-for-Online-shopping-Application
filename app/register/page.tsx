"use client";

import { CustomButton, SectionTitle } from "@/components";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, {
  useEffect,
  useState,
} from "react";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const [error, setError] =
    useState("");

  const router = useRouter();

  const {
    data: session,
    status: sessionStatus,
  } = useSession();

  useEffect(() => {
    if (
      sessionStatus ===
      "authenticated"
    ) {
      router.replace("/");
    }
  }, [sessionStatus, router]);

  const isValidEmail = (
    email: string
  ) => {
    const emailRegex =
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

    return emailRegex.test(email);
  };

  const handleSubmit = async (
    e: any
  ) => {
    e.preventDefault();

    const email =
      e.target[2].value;

    const password =
      e.target[3].value;

    const confirmPassword =
      e.target[4].value;

    if (!isValidEmail(email)) {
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
        "Password must be 8 characters long"
      );

      toast.error(
        "Password must be 8 characters long"
      );

      return;
    }

    if (
      confirmPassword !== password
    ) {
      setError(
        "Passwords are not equal"
      );

      toast.error(
        "Passwords are not equal"
      );

      return;
    }

    try {
      const res = await fetch(
        "/api/register",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data =
        await res.json();

      if (res.ok) {
        setError("");

        toast.success(
          "Registration successful"
        );

        router.push("/login");
      } else {
        if (
          data.details &&
          Array.isArray(data.details)
        ) {
          const errorMessage =
            data.details
              .map(
                (err: any) =>
                  err.message
              )
              .join(", ");

          setError(errorMessage);

          toast.error(
            errorMessage
          );
        } else if (data.error) {
          setError(data.error);

          toast.error(
            data.error
          );
        } else {
          setError(
            "Registration failed"
          );

          toast.error(
            "Registration failed"
          );
        }
      }
    } catch (error) {
      toast.error(
        "Error, try again"
      );

      setError(
        "Error, try again"
      );

      console.log(error);
    }
  };

  if (
    sessionStatus === "loading"
  ) {
    return (
      <h1 className="text-center mt-20 text-3xl font-bold text-white">
        Loading...
      </h1>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b]">

      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-pink-500 opacity-30 blur-3xl rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-blue-500 opacity-30 blur-3xl rounded-full"></div>

      <SectionTitle
        title="Register"
        path="Home | Register"
      />

      <div className="flex min-h-[90vh] items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg">

          <div className="relative rounded-[35px] border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.45)] p-8 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>

            <div className="relative z-10">

              <div className="text-center mb-8">

                <div className="w-24 h-24 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center shadow-lg backdrop-blur-md">
                  <span className="text-4xl">
                    ✨
                  </span>
                </div>

                <h2 className="mt-6 text-4xl font-extrabold text-white tracking-wide">
                  Create Account
                </h2>

                <p className="text-gray-300 mt-2 text-sm">
                  Join us and start your journey today
                </p>
              </div>

              <form
                className="space-y-5"
                onSubmit={handleSubmit}
              >

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-200 mb-2"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white placeholder:text-gray-300 outline-none backdrop-blur-md focus:border-blue-400 focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastname"
                    className="block text-sm font-medium text-gray-200 mb-2"
                  >
                    Lastname
                  </label>

                  <input
                    id="lastname"
                    name="lastname"
                    type="text"
                    required
                    placeholder="Enter your lastname"
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white placeholder:text-gray-300 outline-none backdrop-blur-md focus:border-pink-400 focus:ring-2 focus:ring-pink-500 transition-all duration-300"
                  />
                </div>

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

                <div>
                  <label
                    htmlFor="confirmpassword"
                    className="block text-sm font-medium text-gray-200 mb-2"
                  >
                    Confirm Password
                  </label>

                  <input
                    id="confirmpassword"
                    name="confirmpassword"
                    type="password"
                    autoComplete="current-password"
                    required
                    placeholder="Confirm your password"
                    className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white placeholder:text-gray-300 outline-none backdrop-blur-md focus:border-blue-400 focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-pink-500 focus:ring-pink-500"
                  />

                  <label
                    htmlFor="remember-me"
                    className="ml-3 text-sm text-gray-300"
                  >
                    Accept our terms and privacy policy
                  </label>
                </div>

                <div className="pt-2">
                  <CustomButton
                    buttonType="submit"
                    text="Create Account"
                    paddingX={3}
                    paddingY={1.5}
                    customWidth="full"
                    textSize="sm"
                  />

                  <p className="text-red-400 text-center text-sm my-4">
                    {error && error}
                  </p>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;