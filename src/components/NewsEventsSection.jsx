import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaNewspaper } from 'react-icons/fa';

const NewsEventsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // News & Events Data
  const slides = [
    {
      id: 1,
      title: "Organic Farming Workshop 2024",
      image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&auto=format",
    },
    {
      id: 2,
      title: "New Organic Spice Range Launch",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format",
    },
    {
      id: 3,
      title: "International Organic Expo 2024",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format",
    },
    {
      id: 4,
      title: "Farmer's Success Story",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&auto=format",
    },
    {
      id: 5,
      title: "Organic Certification Workshop",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format",
    },
    {
      id: 6,
      title: "Harvest Festival 2024",
      image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=600&auto=format",
    },
    {
      id: 7,
      title: "Sustainable Packaging Initiative",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format",
    },
    {
      id: 8,
      title: "Webinar: Health Benefits of Organic Food",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format",
    }
  ];

  const cardsPerSlide = 4;
  const totalSlides = Math.ceil(slides.length / cardsPerSlide);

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

  const currentCards = slides.slice(
    currentSlide * cardsPerSlide,
    (currentSlide + 1) * cardsPerSlide
  );

  return (
    <section className=" py-16 bg-gradient-to-br from-gray-50 via-white to-emerald-50/20">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-3">
            <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-2">
              <FaNewspaper className="w-3 h-3" />
              Stay Updated
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            News & <span className="text-emerald-600">Events</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto"></div>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentCards.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden h-56 bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Dark Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Heading */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 text-center group-hover:text-emerald-600 transition-colors duration-300 line-clamp-2">
                    {item.title}
                  </h3>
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
            View All News & Events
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

export default NewsEventsSection;