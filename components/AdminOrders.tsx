"use client";

import React, {
  useEffect,
  useState,
} from "react";

import Link from "next/link";
import apiClient from "@/lib/api";

const AdminOrders = () => {
  const [orders, setOrders] =
    useState<Order[]>([]);

  useEffect(() => {
    const fetchOrders =
      async () => {
        const response =
          await apiClient.get(
            "/api/orders"
          );

        const data =
          await response.json();

        setOrders(data?.orders);
      };

    fetchOrders();
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 xl:ml-5 w-full max-xl:mt-5 p-8 rounded-[35px]">

      <div className="absolute top-[-150px] left-[-120px] w-[400px] h-[400px] bg-cyan-500/20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-[-150px] right-[-120px] w-[400px] h-[400px] bg-fuchsia-500/20 blur-3xl rounded-full"></div>

      <div className="relative z-10">

        <div className="flex flex-col items-center justify-center mb-12">

          <div className="w-28 h-28 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl shadow-2xl flex items-center justify-center">

            <span className="text-5xl">
              📦
            </span>

          </div>

          <h1 className="mt-7 text-5xl font-black tracking-wide text-white">
            All Orders
          </h1>

          <p className="text-gray-300 mt-3 text-lg text-center">
            Elegant dashboard to manage customer orders
          </p>

        </div>

        <div className="overflow-x-auto rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.55)] p-6">

          <table className="table table-md table-pin-cols text-white">

            <thead>

              <tr className="border-b border-white/10 text-gray-300">

                <th>
                  <label>
                    <input
                      type="checkbox"
                      className="checkbox checkbox-sm border-white"
                    />
                  </label>
                </th>

                <th className="font-semibold text-base">
                  Order ID
                </th>

                <th className="font-semibold text-base">
                  Name and country
                </th>

                <th className="font-semibold text-base">
                  Status
                </th>

                <th className="font-semibold text-base">
                  Subtotal
                </th>

                <th className="font-semibold text-base">
                  Date
                </th>

                <th></th>

              </tr>

            </thead>

            <tbody>

              {orders &&
                orders.length > 0 &&
                orders.map((order) => (
                  <tr
                    key={order?.id}
                    className="hover:bg-white/10 transition-all duration-300 border-b border-white/5"
                  >

                    <th>
                      <label>
                        <input
                          type="checkbox"
                          className="checkbox checkbox-sm border-white"
                        />
                      </label>
                    </th>

                    <td>

                      <div>

                        <p className="font-bold text-cyan-300 text-sm">
                          #
                          {order?.id}
                        </p>

                      </div>

                    </td>

                    <td>

                      <div className="flex items-center gap-4">

                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-xl">

                          {order?.name
                            ?.charAt(
                              0
                            )
                            .toUpperCase()}

                        </div>

                        <div>

                          <div className="font-bold text-white text-base">
                            {
                              order?.name
                            }
                          </div>

                          <div className="text-sm text-gray-300">
                            {
                              order?.country
                            }
                          </div>

                        </div>

                      </div>

                    </td>

                    <td>

                      <span className="px-4 py-2 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shadow-lg">

                        {
                          order?.status
                        }

                      </span>

                    </td>

                    <td>

                      <p className="font-bold text-pink-300 text-base">
                        ₹
                        {order?.total}
                      </p>

                    </td>

                    <td className="text-gray-300 text-sm">

                      {new Date(
                        Date.parse(
                          order?.dateTime
                        )
                      ).toDateString()}

                    </td>

                    <th>

                      <Link
                        href={`/admin/orders/${order?.id}`}
                        className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold shadow-lg hover:scale-105 hover:shadow-cyan-500/30 transition-all duration-300"
                      >

                        Details

                      </Link>

                    </th>

                  </tr>
                ))}

            </tbody>

            <tfoot>

              <tr className="text-gray-300 border-t border-white/10">

                <th></th>

                <th>Order ID</th>

                <th>
                  Name and country
                </th>

                <th>Status</th>

                <th>Subtotal</th>

                <th>Date</th>

                <th></th>

              </tr>

            </tfoot>

          </table>

        </div>

      </div>

    </div>
  );
};

export default AdminOrders;