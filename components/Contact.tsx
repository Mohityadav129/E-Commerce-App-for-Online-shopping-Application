"use client";
import React from "react";

const Contact = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-md">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Contact Us
      </h2>

      <p className="text-gray-600 mb-4">
        Have questions or need support? We are here to help.
      </p>

      <div className="flex flex-col gap-y-2 text-gray-700 text-sm">
        <span>📧 support@yourstore.com</span>
        <span>📞 +91 9876543210</span>
        <span>📍 India</span>
      </div>
    </div>
  );
};

export default Contact;