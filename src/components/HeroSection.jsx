import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaLeaf, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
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

  // Slide data
  const slides = [
    {
      id: 1,
      title: "Kisan Agro",
      subtitle: "A brand you can trust!",
      description: "Choose from an array of 100% organic seeds, grains, spices & herbs",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bgColor: "bg-gradient-to-r from-emerald-50 to-teal-50"
    },
    {
      id: 2,
      title: "Organic Seeds",
      subtitle: "100% Pesticide Free",
      description: "Premium quality organic seeds for better yield and healthy crops",
      image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bgColor: "bg-gradient-to-r from-amber-50 to-orange-50"
    },
    {
      id: 3,
      title: "Pure Spices",
      subtitle: "Authentic Indian Flavors",
      description: "Hand-picked organic spices to add authentic taste to your cuisine",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bgColor: "bg-gradient-to-r from-red-50 to-rose-50"
    },
    {
      id: 4,
      title: "Healthy Grains",
      subtitle: "Nutritious & Organic",
      description: "Farm-fresh organic grains packed with essential nutrients",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bgColor: "bg-gradient-to-r from-yellow-50 to-amber-50"
    }
  ];

  // Automatic slide change
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [slides.length]);

  // Manual navigation
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <>
      {/* Hero Section with Slider */}
      <div className={`relative overflow-hidden ${slides[currentSlide].bgColor} transition-colors duration-1000`}>
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8">
            
            {/* Left Content - Text */}
            <div className="md:w-1/2 animate-fadeIn">
              <div className="max-w-xl">
                {/* Slide indicators */}
                <div className="flex space-x-2 mb-4">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentSlide === index 
                          ? `w-8 ${theme.primary}` 
                          : 'w-4 bg-gray-300 hover:bg-gray-400'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>

                <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-slideUp">
                  <span className="block text-gray-800">{slides[currentSlide].title}</span>
                  <span className={`${theme.textPrimary} text-3xl md:text-4xl block mt-2`}>
                    {slides[currentSlide].subtitle}
                  </span>
                </h1>
                
                <p className="text-gray-600 text-lg mb-6 animate-slideUp animation-delay-200">
                  {slides[currentSlide].description}
                </p>
                
                <div className="flex flex-wrap gap-4 animate-slideUp animation-delay-400">
                  <Link
                    to="/enquire"
                    className={`inline-flex items-center space-x-2 ${theme.buttonPrimary} text-white px-8 py-3 rounded-full text-lg font-medium transition-all transform hover:scale-105`}
                  >
                    <FaLeaf className="w-5 h-5" />
                    <span>ENQUIRE NOW</span>
                  </Link>
                  
                  <Link
                    to="/products"
                    className={`inline-flex items-center space-x-2 ${theme.buttonSecondary} px-8 py-3 rounded-full text-lg font-medium transition-all transform hover:scale-105 border ${theme.borderPrimary}`}
                  >
                    <span>VIEW PRODUCTS</span>
                  </Link>
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="text-center">
                    <div className="text-2xl mb-1">🌱</div>
                    <div className="text-xs md:text-sm font-semibold text-gray-700">100% Organic</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">🏆</div>
                    <div className="text-xs md:text-sm font-semibold text-gray-700">Certified</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">🚚</div>
                    <div className="text-xs md:text-sm font-semibold text-gray-700">Free Shipping</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Image */}
            <div className="md:w-1/2 relative animate-zoomIn">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  className="w-full h-64 md:h-96 object-cover transition-transform duration-1000 transform group-hover:scale-110"
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
                  aria-label="Previous slide"
                >
                  <FaChevronLeft className="w-5 h-5" />
                </button>
                
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
                  aria-label="Next slide"
                >
                  <FaChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-4 shadow-xl animate-bounce">
                <div className={`${theme.primary} text-white rounded-full w-16 h-16 flex flex-col items-center justify-center`}>
                  <span className="text-xs">SALE</span>
                  <span className="text-lg font-bold">20%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200 rounded-full filter blur-3xl opacity-20 -translate-y-32 translate-x-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-200 rounded-full filter blur-3xl opacity-20 translate-y-32 -translate-x-32" />
      </div>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.8s ease-out;
        }
        
        .animate-zoomIn {
          animation: zoomIn 0.8s ease-out;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </>
  );
};

export default HeroSection;