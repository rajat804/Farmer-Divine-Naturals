import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaBlog, FaUser, FaCalendarAlt } from 'react-icons/fa';

const BlogsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Blogs Data
  const blogs = [
    {
      id: 1,
      title: "10 Benefits of Organic Farming",
      image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&auto=format",
      author: "Dr. Sharma",
      date: "March 10, 2024"
    },
    {
      id: 2,
      title: "How to Start Organic Kitchen Garden",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format",
      author: "Priya Patel",
      date: "March 8, 2024"
    },
    {
      id: 3,
      title: "Understanding Organic Certification",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format",
      author: "Rajesh Kumar",
      date: "March 5, 2024"
    },
    {
      id: 4,
      title: "Health Benefits of Organic Spices",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format",
      author: "Dr. Mehta",
      date: "March 3, 2024"
    },
    {
      id: 5,
      title: "Sustainable Agriculture Practices",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&auto=format",
      author: "Amit Singh",
      date: "February 28, 2024"
    },
    {
      id: 6,
      title: "Organic vs Conventional: Which is Better?",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format",
      author: "Dr. Gupta",
      date: "February 25, 2024"
    },
    {
      id: 7,
      title: "Seasonal Organic Vegetables Guide",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&auto=format",
      author: "Neha Sharma",
      date: "February 20, 2024"
    },
    {
      id: 8,
      title: "Tips for Organic Grain Storage",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format",
      author: "Suresh Verma",
      date: "February 18, 2024"
    }
  ];

  const cardsPerSlide = 4;
  const totalSlides = Math.ceil(blogs.length / cardsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Auto-play functionality
  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const currentBlogs = blogs.slice(
    currentSlide * cardsPerSlide,
    (currentSlide + 1) * cardsPerSlide
  );

  return (
    <section className="py-16 bg-gradient-to-br from-emerald-50/20 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-3">
            <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-2">
              <FaBlog className="w-3 h-3" />
              Our Blog
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Latest <span className="text-emerald-600">Stories & Tips</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover insights, tips, and stories about organic farming and healthy living
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Blogs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentBlogs.map((blog) => (
              <div
                key={blog.id}
                className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden h-56 bg-gray-100">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Dark Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      Read More
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Title */}
                  <h3 className="font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors duration-300 line-clamp-2">
                    {blog.title}
                  </h3>
                  
                  {/* Author and Date */}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <FaUser className="w-3 h-3" />
                      <span>{blog.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaCalendarAlt className="w-3 h-3" />
                      <span>{blog.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 bg-white rounded-full p-2 shadow-lg hover:bg-emerald-600 hover:text-white transition-all duration-300 z-10"
              >
                <FaChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6 bg-white rounded-full p-2 shadow-lg hover:bg-emerald-600 hover:text-white transition-all duration-300 z-10"
              >
                <FaChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Dots Indicators */}
          {totalSlides > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: totalSlides }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === idx
                      ? 'w-8 bg-emerald-600'
                      : 'w-2 bg-gray-300 hover:bg-emerald-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10">
          <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-md">
            View All Blogs
          </button>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default BlogsSection;