import { navigation } from "@/lib/utils";
import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="relative overflow-hidden text-white cursor-default"
      aria-labelledby="footer-heading"
    >

      {/* 🔥 Split Background Design */}
      <div className="absolute inset-0">
        {/* Top Gradient */}
        <div className="h-1/2 bg-gradient-to-r from-[#101935] via-[#1d3b73] to-[#2563eb]"></div>

        {/* Bottom Gradient */}
        <div className="h-1/2 bg-gradient-to-r from-[#0b1020] via-[#111827] to-[#1e293b]"></div>
      </div>

      {/* 🔥 Glow Effects */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-cyan-400/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="relative z-10">
        <h2 id="footer-heading" className="sr-only">
          Footer
        </h2>

        <div className="mx-auto max-w-screen-2xl px-6 lg:px-12 pt-24 pb-14">

          {/* 🔥 Top Branding */}
          <div className="flex flex-col items-center justify-center text-center mb-24">

            <div className="bg-white/5 backdrop-blur-2xl border border-white/10 px-10 py-8 rounded-[32px] shadow-[0_10px_60px_rgba(0,0,0,0.4)] hover:scale-[1.02] transition-all duration-500">

              <h1 className="text-5xl font-extrabold tracking-wide leading-tight">
                <span className="text-white">E-Commerce</span>{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                  App
                </span>
              </h1>

              <p className="text-lg tracking-[0.25em] text-blue-100 mt-4 uppercase">
                Online Shopping Platform
              </p>

              <p className="text-sm text-blue-100/70 mt-5 max-w-2xl leading-7">
                A modern and user-friendly ecommerce application designed for
                seamless shopping experiences, secure payments, premium products,
                and fast delivery services.
              </p>

              {/* 🔥 Social Icons */}
              <div className="flex items-center justify-center gap-4 mt-8">

                <a
                  href="https://instagram.com"
                  target="_blank"
                  className="group w-10 h-10 rounded-full bg-white/10 backdrop-blur-lg flex items-center justify-center text-base text-white hover:bg-pink-500 hover:rotate-12 hover:scale-110 transition-all duration-300 shadow-lg cursor-pointer"
                >
                  <FaInstagram className="group-hover:scale-110 transition" />
                </a>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  className="group w-10 h-10 rounded-full bg-white/10 backdrop-blur-lg flex items-center justify-center text-base text-white hover:bg-blue-500 hover:rotate-12 hover:scale-110 transition-all duration-300 shadow-lg cursor-pointer"
                >
                  <FaFacebookF className="group-hover:scale-110 transition" />
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  className="group w-10 h-10 rounded-full bg-white/10 backdrop-blur-lg flex items-center justify-center text-base text-white hover:bg-cyan-400 hover:rotate-12 hover:scale-110 transition-all duration-300 shadow-lg cursor-pointer"
                >
                  <FaLinkedinIn className="group-hover:scale-110 transition" />
                </a>

              </div>

            </div>

          </div>

          {/* 🔥 Footer Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-14">

            {/* Sale */}
            <div>
              <h3 className="text-2xl font-bold mb-8 relative inline-block">
                Sale
                <span className="absolute left-0 -bottom-2 w-14 h-[3px] bg-cyan-300 rounded-full"></span>
              </h3>

              <ul role="list" className="space-y-4">
                {navigation.sale.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-blue-100/90 hover:text-cyan-300 transition-all duration-300 hover:translate-x-2 inline-block cursor-pointer"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* About */}
            <div>
              <h3 className="text-2xl font-bold mb-8 relative inline-block">
                About Us
                <span className="absolute left-0 -bottom-2 w-14 h-[3px] bg-cyan-300 rounded-full"></span>
              </h3>

              <ul role="list" className="space-y-4">
                {navigation.about.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-blue-100/90 hover:text-cyan-300 transition-all duration-300 hover:translate-x-2 inline-block cursor-pointer"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Buying */}
            <div>
              <h3 className="text-2xl font-bold mb-8 relative inline-block">
                Buying
                <span className="absolute left-0 -bottom-2 w-14 h-[3px] bg-cyan-300 rounded-full"></span>
              </h3>

              <ul role="list" className="space-y-4">
                {navigation.buy.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-blue-100/90 hover:text-cyan-300 transition-all duration-300 hover:translate-x-2 inline-block cursor-pointer"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-2xl font-bold mb-8 relative inline-block">
                Support
                <span className="absolute left-0 -bottom-2 w-14 h-[3px] bg-cyan-300 rounded-full"></span>
              </h3>

              <ul role="list" className="space-y-4">
                {navigation.help.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-blue-100/90 hover:text-cyan-300 transition-all duration-300 hover:translate-x-2 inline-block cursor-pointer"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* 🔥 Bottom Section */}
          <div className="mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-y-5">

            <p className="text-sm text-blue-100/60 text-center md:text-left">
              © 2026 E-Commerce App. Crafted for modern online shopping experiences.
            </p>

            <div className="flex gap-x-8 text-sm text-blue-100/80">
              <a
                href="/privacy"
                className="hover:text-cyan-300 transition duration-300 cursor-pointer"
              >
                Privacy Policy
              </a>

              <a
                href="/terms"
                className="hover:text-cyan-300 transition duration-300 cursor-pointer"
              >
                Terms & Conditions
              </a>

              <a
                href="/contact"
                className="hover:text-cyan-300 transition duration-300 cursor-pointer"
              >
                Contact
              </a>
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;