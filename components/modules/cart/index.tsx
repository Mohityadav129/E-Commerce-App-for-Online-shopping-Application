
"use client";

import { useProductStore } from "@/app/_zustand/store";
import toast from "react-hot-toast";
import Image from "next/image";
import Link from "next/link";
import {
  FaCheck,
  FaCircleQuestion,
  FaClock,
  FaXmark,
} from "react-icons/fa6";
import QuantityInputCart from "@/components/QuantityInputCart";
import { sanitize } from "@/lib/sanitize";

export const CartModule = () => {
  const { products, removeFromCart, calculateTotals, total } =
    useProductStore();

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
    calculateTotals();
    toast.success("Product removed from the cart");
  };

  return (
    <form className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16">

      {/* 🔥 Cart Products */}
      <section aria-labelledby="cart-heading" className="lg:col-span-7">
        <h2 id="cart-heading" className="sr-only">
          Items in your shopping cart
        </h2>

        <ul
          role="list"
          className="divide-y divide-white/10 border border-white/10 rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b] backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          {products.map((product) => (
            <li
              key={product.id}
              className="flex py-6 px-5 sm:py-10 hover:bg-white/5 transition-all duration-300"
            >
              <div className="flex-shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-lg">
                <Image
                  width={192}
                  height={192}
                  src={
                    product?.image
                      ? `/${product.image}`
                      : "/product_placeholder.jpg"
                  }
                  alt="product image"
                  className="h-24 w-24 sm:h-40 sm:w-40 object-cover object-center hover:scale-105 transition duration-300"
                />
              </div>

              <div className="ml-5 flex flex-1 flex-col justify-between sm:ml-6">
                <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">

                  <div>
                    <div className="flex justify-between">
                      <h3 className="text-lg font-semibold">
                        <Link
                          href={`#`}
                          className="text-white hover:text-cyan-300 transition"
                        >
                          {sanitize(product.title)}
                        </Link>
                      </h3>
                    </div>

                    <p className="mt-3 text-xl font-bold text-cyan-300">
                      ₹{product.price}
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-0 sm:pr-9">
                    <QuantityInputCart product={product} />

                    <div className="absolute right-0 top-0">
                      <button
                        onClick={() => handleRemoveItem(product.id)}
                        type="button"
                        className="group bg-red-500/10 hover:bg-red-500 p-2 rounded-full transition-all duration-300"
                      >
                        <span className="sr-only">Remove</span>

                        <FaXmark
                          className="h-5 w-5 text-red-400 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-x-2 text-sm text-gray-300">
                  {1 ? (
                    <FaCheck
                      className="h-5 w-5 flex-shrink-0 text-green-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <FaClock
                      className="h-5 w-5 flex-shrink-0 text-gray-400"
                      aria-hidden="true"
                    />
                  )}

                  <span className="text-green-300 font-medium">
                    {1 ? "In stock" : `Ships in 3 days`}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="summary-heading"
        className="mt-16 rounded-3xl bg-gradient-to-br from-[#111827] via-[#1e293b] to-[#0f172a] border border-white/10 shadow-2xl px-6 py-8 sm:p-8 lg:col-span-5 lg:mt-0 backdrop-blur-xl"
      >
        <h2
          id="summary-heading"
          className="text-3xl font-bold text-white mb-2"
        >
          Order Summary
        </h2>

        <p className="text-gray-400 text-sm mb-8">
          Secure checkout & fast delivery 🚀
        </p>

        <dl className="space-y-5">

          {/* Subtotal */}
          <div className="flex items-center justify-between">
            <dt className="text-base text-gray-300">Subtotal</dt>

            <dd className="text-lg font-bold text-cyan-300">
              ₹{total}
            </dd>
          </div>

          {/* Shipping */}
          <div className="flex items-center justify-between border-t border-white/10 pt-5">
            <dt className="flex items-center text-base text-gray-300">
              <span>Shipping</span>

              <a
                href="#"
                className="ml-2 text-gray-400 hover:text-cyan-300 transition"
              >
                <span className="sr-only">
                  Learn more about shipping
                </span>

                <FaCircleQuestion
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </a>
            </dt>

            <dd className="text-lg font-semibold text-white">
              ₹99
            </dd>
          </div>

          {/* Tax */}
          <div className="flex items-center justify-between border-t border-white/10 pt-5">
            <dt className="flex text-base text-gray-300">
              <span>GST Tax</span>

              <a
                href="#"
                className="ml-2 text-gray-400 hover:text-cyan-300 transition"
              >
                <span className="sr-only">
                  Learn more about tax
                </span>

                <FaCircleQuestion
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </a>
            </dt>

            <dd className="text-lg font-semibold text-white">
              ₹{Math.round(total / 5)}
            </dd>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between border-t border-white/10 pt-6">
            <dt className="text-xl font-bold text-white">
              Total
            </dt>

            <dd className="text-2xl font-extrabold text-cyan-300">
              ₹
              {total === 0
                ? 0
                : Math.round(total + total / 5 + 99)}
            </dd>
          </div>

        </dl>

        {/* Checkout Button */}
        {products.length > 0 && (
          <div className="mt-10">
            <Link
              href="/checkout"
              className="group flex justify-center items-center w-full rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 px-5 py-4 text-lg font-bold uppercase text-white shadow-xl hover:scale-[1.02] hover:shadow-cyan-500/30 transition-all duration-300"
            >
              <span className="tracking-wide">
                Proceed To Checkout
              </span>
            </Link>
          </div>
        )}
      </section>
    </form>
  );
};