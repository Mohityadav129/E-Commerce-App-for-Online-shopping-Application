"use client";

import { CustomButton, DashboardSidebar } from "@/components";
import apiClient from "@/lib/api";
import { nanoid } from "nanoid";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const DashboardUsers = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    // sending API request for all users
    apiClient.get("/api/users")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setUsers(data);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#eef2ff] to-[#dbeafe] flex justify-start max-w-screen-2xl mx-auto h-full max-xl:flex-col max-xl:h-fit max-xl:gap-y-4 overflow-hidden">

      <DashboardSidebar />

      <div className="w-full p-6">

        <div className="rounded-[35px] bg-white/80 backdrop-blur-xl border border-white/30 shadow-[0_10px_60px_rgba(0,0,0,0.08)] p-8">

          <div className="flex flex-col items-center justify-center mb-8">

            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-xl text-white text-4xl">
              👤
            </div>

            <h1 className="text-5xl font-black text-gray-800 mt-6 tracking-wide text-center">
              All Users
            </h1>

            <p className="text-gray-500 mt-2 text-lg text-center">
              Manage all registered ecommerce users
            </p>

          </div>

          <div className="flex justify-end mb-6">

            <Link href="/admin/users/new">

              <div className="hover:scale-105 transition-all duration-300">

                <CustomButton
                  buttonType="button"
                  customWidth="170px"
                  paddingX={10}
                  paddingY={5}
                  textSize="base"
                  text="Add new user"
                />

              </div>

            </Link>

          </div>

          <div className="xl:ml-5 w-full max-xl:mt-5 overflow-auto w-full h-[80vh] rounded-[30px] bg-white/70 backdrop-blur-2xl border border-gray-200 shadow-[0_10px_50px_rgba(0,0,0,0.05)] p-5">

            <table className="table table-md table-pin-cols">

              {/* head */}
              <thead>

                <tr className="border-b border-gray-200 text-gray-700">

                  <th>
                    <label>
                      <input
                        type="checkbox"
                        className="checkbox border-gray-400"
                      />
                    </label>
                  </th>

                  <th className="text-lg font-bold">
                    Email
                  </th>

                  <th className="text-lg font-bold">
                    Role
                  </th>

                  <th></th>

                </tr>

              </thead>

              <tbody>

                {/* row 1 */}
                {users &&
                  users.map((user) => (
                    <tr
                      key={nanoid()}
                      className="hover:bg-blue-50 transition-all duration-300 border-b border-gray-100"
                    >

                      <th>

                        <label>

                          <input
                            type="checkbox"
                            className="checkbox border-gray-400"
                          />

                        </label>

                      </th>

                      <td>

                        <div className="flex items-center gap-4">

                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">

                            {user?.email
                              ?.charAt(0)
                              .toUpperCase()}

                          </div>

                          <p className="font-semibold text-gray-700 text-base">
                            {user?.email}
                          </p>

                        </div>

                      </td>

                      <td>

                        <span className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold shadow-md">

                          {user?.role}

                        </span>

                      </td>

                      <th>

                        <Link
                          href={`/admin/users/${user?.id}`}
                          className="px-5 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold shadow-lg hover:scale-105 transition-all duration-300"
                        >
                          Details
                        </Link>

                      </th>

                    </tr>
                  ))}

              </tbody>

              {/* foot */}
              <tfoot>

                <tr className="border-t border-gray-200 text-gray-700">

                  <th></th>

                  <th className="font-bold">
                    Email
                  </th>

                  <th className="font-bold">
                    Role
                  </th>

                  <th></th>

                </tr>

              </tfoot>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
};

export default DashboardUsers;