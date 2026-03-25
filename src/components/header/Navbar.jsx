import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiMail,
  FiSearch,
  FiMenu,
  FiX,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiDownload,
  FiChevronDown,
} from "react-icons/fi";
import { FaLeaf, FaSeedling } from "react-icons/fa";
import SearchModal from "../SearchModal";
import { assets } from "../../assets/assets";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  // Best color combinations for entire website
  const theme = {
    // Primary Colors
    primary: "bg-emerald-700",
    primaryLight: "bg-emerald-600",
    primaryDark: "bg-emerald-800",
    primaryGradient: "bg-gradient-to-r from-emerald-600 to-teal-500",

    // Text Colors
    textPrimary: "text-emerald-700",
    textSecondary: "text-emerald-600",
    textHover: "hover:text-emerald-600",

    // Background Colors
    bgLight: "bg-emerald-50",
    bgWhite: "bg-white",

    // Border Colors
    borderPrimary: "border-emerald-600",

    // Button Colors
    buttonPrimary: "bg-emerald-600 hover:bg-emerald-700",
    buttonSecondary: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100",

    // Navbar specific
    navbar: "bg-white shadow-lg",
    topBar: "bg-emerald-700 text-white",
    activeLink: "text-emerald-600 font-semibold",
    inactiveLink: "text-gray-700 hover:text-emerald-600",
  };

  const navItems = [
    { name: "Home", path: "/", active: location.pathname === "/" },
    {
      name: "About Us",
      path: "/about",
      active: location.pathname === "/about",
    },
    {
      name: "Products",
      path: "/products",
      active: location.pathname === "/products",
      dropdown: true,
    },
    {
      name: "Infrastructure",
      path: "/infrastructure",
      active: location.pathname === "/infrastructure",
    },
    {
      name: "Certificates",
      path: "/certificates",
      active: location.pathname === "/certificates",
    },
    {
      name: "News & Events",
      path: "/news-events",
      active: location.pathname === "/news-events",
      dropdown: true,
    },
    { name: "Blog", path: "/blog", active: location.pathname === "/blog" },
    {
      name: "Contact Us",
      path: "/contact",
      active: location.pathname === "/contact",
    },
  ];

  const dropdownItems = {
    Products: [
      { name: "Organic Seeds", path: "/products/seeds" },
      { name: "Organic Grains", path: "/products/grains" },
      { name: "Organic Spices", path: "/products/spices" },
      { name: "Organic Herbs", path: "/products/herbs" },
    ],
    "News & Events": [
      { name: "Latest News", path: "/news" },
      { name: "Upcoming Events", path: "/events" },
      { name: "Press Releases", path: "/press" },
      { name: "Media Coverage", path: "/media" },
    ],
  };

  const handleMobileMenuClose = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  return (
    <>
      {/* Top Bar */}
      <div className={theme.topBar}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center py-2 text-xs sm:text-sm">
            {/* Email with link */}
            <Link
              to="mailto:sales@viralspices.com"
              className="flex items-center space-x-2 mb-1 sm:mb-0 hover:text-emerald-200 transition-colors"
            >
              <FiMail className="w-4 h-4" />
              <span>sales@viralspices.com</span>
            </Link>

            {/* Social Icons with Links */}
            <div className="flex items-center space-x-4">
              <span className="hidden sm:inline">Follow us:</span>
              <div className="flex space-x-3">
                <Link
                  to="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-200 transition-colors"
                >
                  <FiFacebook className="w-4 h-4" />
                </Link>
                <Link
                  to="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-200 transition-colors"
                >
                  <FiInstagram className="w-4 h-4" />
                </Link>
                <Link
                  to="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-200 transition-colors"
                >
                  <FiTwitter className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`${theme.navbar} sticky top-0 z-50`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo Section with Link */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
              {/* Icon */}
              <FaSeedling
                className={`text-2xl sm:text-3xl ${theme.textPrimary} group-hover:scale-110 transition-transform duration-300`}
              />

              {/* Logo Image */}
              <div className="flex items-center">
                <img
                  src={assets.logo}
                  alt="Company Logo"
                  className="h-15 w-auto sm:h-10 md:h-20 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <div key={item.name} className="relative group">
                  {item.dropdown ? (
                    <>
                      <button
                        className={`px-3 py-2 rounded-md text-sm font-medium flex items-center space-x-1 transition-colors
                          ${item.active ? theme.activeLink : theme.inactiveLink}`}
                        onMouseEnter={() => setActiveDropdown(item.name)}
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.name ? null : item.name,
                          )
                        }
                      >
                        <span>{item.name}</span>
                        <FiChevronDown
                          className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? "rotate-180" : ""}`}
                        />
                      </button>

                      {/* Dropdown Menu */}
                      {activeDropdown === item.name && (
                        <div
                          className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-100"
                          onMouseLeave={() => setActiveDropdown(null)}
                        >
                          {dropdownItems[item.name]?.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.path}
                              to={dropdownItem.path}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                              onClick={() => setActiveDropdown(null)}
                            >
                              {dropdownItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors
                        ${item.active ? theme.activeLink : theme.inactiveLink}`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              {/* Search Link */}
              <SearchModal />
            </div>

            {/* Download Button - Desktop */}
            <Link
              to="/brochure"
              className={`hidden lg:flex items-center space-x-2 ${theme.buttonPrimary} text-white px-5 py-2 rounded-full text-sm font-medium transition-colors`}
            >
              <FiDownload className="w-4 h-4" />
              <span>Download Brochure</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden ${isOpen ? "block" : "hidden"}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t max-h-[80vh] overflow-y-auto">
            {navItems.map((item) => (
              <div key={item.name}>
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.name ? null : item.name,
                        )
                      }
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium
                        ${item.active ? "bg-emerald-50 text-emerald-700" : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"}`}
                    >
                      <span>{item.name}</span>
                      <FiChevronDown
                        className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? "rotate-180" : ""}`}
                      />
                    </button>

                    {/* Mobile Dropdown Items */}
                    {activeDropdown === item.name && (
                      <div className="pl-4 space-y-1 mt-1">
                        {dropdownItems[item.name]?.map((dropdownItem) => (
                          <Link
                            key={dropdownItem.path}
                            to={dropdownItem.path}
                            className="block px-3 py-2 text-sm text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 rounded-md transition-colors"
                            onClick={handleMobileMenuClose}
                          >
                            {dropdownItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.path}
                    className={`block px-3 py-2 rounded-md text-base font-medium
                      ${
                        item.active
                          ? "bg-emerald-50 text-emerald-700"
                          : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                      }`}
                    onClick={handleMobileMenuClose}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}

            {/* Search in Mobile */}
            <div className="px-3 py-2">
              <Link
                to="/search"
                className="flex items-center border rounded-md overflow-hidden hover:border-emerald-600 transition-colors"
                onClick={handleMobileMenuClose}
              >
                <span className="w-full px-3 py-2 text-sm text-gray-600">
                  Search...
                </span>
                <span className="px-3 py-2 bg-emerald-600 text-white">
                  <FiSearch className="w-4 h-4" />
                </span>
              </Link>
            </div>

            {/* Download Button - Mobile */}
            <Link
              to="/brochure"
              className={`flex items-center justify-center space-x-2 ${theme.buttonPrimary} text-white px-4 py-2 rounded-md text-sm font-medium mx-3 transition-colors`}
              onClick={handleMobileMenuClose}
            >
              <FiDownload className="w-4 h-4" />
              <span>Download Brochure</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Certification Badges with Links */}
      {/* <div className={`${theme.bgLight} py-8 mt-8`}>
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <Link to="/certificates/usda" className="text-center group">
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">🇺🇸</div>
              <div className={`font-bold ${theme.textPrimary} group-hover:underline`}>USDA</div>
              <div className="text-sm text-gray-600">ORGANIC</div>
            </Link>
            <Link to="/certificates/brgs" className="text-center group">
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">🌿</div>
              <div className={`font-bold ${theme.textPrimary} group-hover:underline`}>BRGS</div>
              <div className="text-sm text-gray-600">Food Safety</div>
            </Link>
            <Link to="/certificates/sedex" className="text-center group">
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">✓</div>
              <div className={`font-bold ${theme.textPrimary} group-hover:underline`}>Sedex</div>
              <div className="text-sm text-gray-600">SMETA</div>
            </Link>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default Navbar;
