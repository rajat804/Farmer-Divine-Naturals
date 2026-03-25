import React, { useState } from "react";
import {
  FaTachometerAlt,
  FaBoxes,
  FaShoppingCart,
  FaUsers,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaSeedling,
  FaUserCircle,
} from "react-icons/fa";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import axios from "axios";

const AdminLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/admin/admin-logout`,
        {},
        { withCredentials: true },
      );

      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const menuItems = [
    { path: "/admin/dashboard", name: "Dashboard", icon: <FaTachometerAlt /> },
    { path: "/admin/products", name: "Products", icon: <FaBoxes /> },
    { path: "/admin/orders", name: "Orders", icon: <FaShoppingCart /> },
    { path: "/admin/users", name: "Users", icon: <FaUsers /> },
    { path: "/admin/analytics", name: "Analytics", icon: <FaChartLine /> },
    { path: "/admin/settings", name: "Settings", icon: <FaCog /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-emerald-600 text-white rounded-lg shadow-lg hover:bg-emerald-700 transition"
      >
        {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-gradient-to-b from-slate-900 to-slate-800 text-white z-40 transition-all duration-300 ${isOpen ? "w-64" : "w-0 lg:w-64"} overflow-hidden shadow-2xl`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-5 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                <FaSeedling className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Farmer Divine</h1>
                <p className="text-xs text-emerald-400">Admin Panel</p>
              </div>
            </div>
          </div>

          {/* Admin Profile */}
          <div className="p-4 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <FaUserCircle className="w-10 h-10 text-emerald-400" />
              <div>
                {/* <p className="text-sm font-semibold">Rajesh Sharma</p> */}
                <p className="text-xs text-gray-400">admin@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-4">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 mx-3 px-3 py-2.5 my-1 rounded-lg transition-all duration-300 group ${
                  isActive(item.path)
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg"
                    : "text-gray-300 hover:bg-slate-700 hover:text-white"
                }`}
              >
                <span
                  className={`text-lg transition-transform duration-300 group-hover:scale-110 ${isActive(item.path) ? "text-white" : ""}`}
                >
                  {item.icon}
                </span>
                <span className="text-sm font-medium">{item.name}</span>
                {isActive(item.path) && (
                  <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-slate-700">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-slate-700 hover:text-white transition-all duration-300 group"
            >
              <FaSignOutAlt className="text-lg group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">Logout</span>
            </button>
            <p className="text-xs text-gray-500 text-center mt-3">
              © 2024 Farmer Divine
            </p>
          </div>
        </div>
      </aside>

      <div className="lg:ml-64 min-h-screen bg-gray-100">
        <Outlet />
      </div>
    </>
  );
};

export default AdminLayout;
