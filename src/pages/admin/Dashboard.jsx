import React from "react";
import {
  FaShoppingCart,
  FaBoxes,
  FaUsers,
  FaRupeeSign,
} from "react-icons/fa";

const Dashboard = () => {
  return (
    <div className="bg-slate-950 min-h-screen text-white">

      {/* Top Bar */}

      <div className="bg-slate-900 px-6 py-4 shadow flex justify-center lg:justify-start">
        <h1 className="text-lg md:text-xl font-semibold">
          Welcome, <span className="text-cyan-400">Admin</span> 👋
        </h1>
      </div>

      <div className="p-4 md:p-6">

        {/* Dashboard Title */}

        <h2 className="text-xl font-semibold mb-6 text-gray-200">
          Dashboard Overview
        </h2>

        {/* Stats Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          <div className="bg-slate-800 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">Total Sales</p>
            <h2 className="text-2xl font-bold text-green-400 flex items-center gap-2">
              <FaRupeeSign /> 1,20,000
            </h2>
          </div>

          <div className="bg-slate-800 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">Total Orders</p>
            <h2 className="text-2xl font-bold text-blue-400">
              320
            </h2>
          </div>

          <div className="bg-slate-800 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">Products</p>
            <h2 className="text-2xl font-bold text-yellow-400">
              85
            </h2>
          </div>

          <div className="bg-slate-800 p-5 rounded-xl">
            <p className="text-gray-400 text-sm">Users</p>
            <h2 className="text-2xl font-bold text-pink-400">
              540
            </h2>
          </div>

        </div>

        {/* Action Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Show Products */}

          <div className="bg-gradient-to-r from-indigo-500 to-blue-500 rounded-2xl p-6 hover:scale-[1.02] transition cursor-pointer shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              Show Products
            </h3>
            <p className="text-sm text-gray-100">
              View, manage and edit all products
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;