import React from "react";
import { FaTools } from "react-icons/fa";

const Todo = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">

      <div className="text-center">

        <FaTools className="text-5xl mx-auto text-cyan-400 mb-4" />

        <h1 className="text-3xl font-bold mb-2">
          Page Under Development
        </h1>

        <p className="text-gray-400">
          This page will be available soon 🚀
        </p>

      </div>

    </div>
  );
};

export default Todo;