import React, { useState, useEffect } from 'react';
import { 
  FaLeaf, FaTrophy, FaUsers, FaGlobe, FaCheckCircle, 
  FaArrowRight, FaSeedling, FaTractor, FaStore, 
  FaShippingFast, FaMedal, FaQuoteLeft 
} from 'react-icons/fa';
import { GiFarmer, GiHotSpices , GiWheat } from 'react-icons/gi';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Stats data
  const stats = [
    {
      id: 1,
      icon: <FaTrophy className="w-6 h-6" />,
      number: "25+",
      label: "Years of Experience",
      description: "Since 1998",
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-50",
      textColor: "text-amber-600"
    },
    {
      id: 2,
      icon: <FaUsers className="w-6 h-6" />,
      number: "500+",
      label: "Expertised Staff",
      description: "Skilled Professionals",
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600"
    },
    {
      id: 3,
      icon: <FaGlobe className="w-6 h-6" />,
      number: "50+",
      label: "Overseas Clients",
      description: "Global Presence",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600"
    }
  ];

  // Features
  const features = [
    { icon: <FaCheckCircle />, text: "100% Certified Organic Products" },
    { icon: <FaCheckCircle />, text: "Direct Farm Sourcing" },
    { icon: <FaCheckCircle />, text: "Quality Testing Laboratory" },
    { icon: <FaCheckCircle />, text: "Global Supply Chain Network" },
    { icon: <FaCheckCircle />, text: "Sustainable Farming Practices" },
    { icon: <FaCheckCircle />, text: "Ethical Trade Partnership" }
  ];

  // Online images
  const images = {
    main: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format",
    farming: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format",
    harvest: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&auto=format"
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-white via-emerald-50/20 to-white overflow-hidden">
      
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-200 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-emerald-100/10 via-transparent to-emerald-100/10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-4">
            <div className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2">
              <FaLeaf className="w-4 h-4" />
              <span>About Kisan Agro</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Your Trusted Partner in
            <span className="text-emerald-600 block mt-2">Organic Agriculture</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-600 to-teal-500 mx-auto mb-5 rounded-full"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Delivering premium quality organic products with integrity, sustainability, and excellence since 1998
          </p>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Left Side - Image Gallery */}
          <div className="lg:w-1/2">
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img 
                  src={images.main} 
                  alt="Organic Farming" 
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 via-transparent to-transparent"></div>
              </div>

              {/* Floating Image Card */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-xl border-4 border-white rotate-6 hover:rotate-0 transition-transform duration-300">
                <img src={images.farming} alt="Farming" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -top-6 -right-6 w-28 h-28 md:w-36 md:h-36 rounded-xl overflow-hidden shadow-xl border-4 border-white -rotate-6 hover:rotate-0 transition-transform duration-300">
                <img src={images.harvest} alt="Harvest" className="w-full h-full object-cover" />
              </div>

              {/* Experience Badge */}
              <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white rounded-xl shadow-lg p-3 hidden lg:block">
                <div className="text-center">
                  <div className="text-emerald-600 text-2xl font-bold">25+</div>
                  <div className="text-xs text-gray-500">Years of</div>
                  <div className="text-xs font-semibold text-gray-700">Excellence</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="lg:w-1/2">
            <div className="space-y-6">
              
              {/* Quote */}
              <div className="relative">
                <FaQuoteLeft className="w-8 h-8 text-emerald-200 absolute -top-2 -left-2" />
                <p className="text-gray-600 leading-relaxed pl-6 italic">
                  "Committed to bringing nature's best to your table with uncompromised quality and purity"
                </p>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Delivering Quality <span className="text-emerald-600">Since 1998</span>
                </h3>
                <p className="text-gray-600 leading-relaxed mb-3">
                  Kisan Agro is a leading name in the organic agriculture industry, committed to 
                  providing premium quality organic seeds, grains, spices, and herbs. With over 
                  two decades of experience, we have built a reputation for excellence and trust 
                  across the globe.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our mission is to promote healthy living through 100% certified organic products 
                  while supporting sustainable farming practices and empowering local farmers.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
                {stats.map((stat, index) => (
                  <div 
                    key={stat.id}
                    className={`${stat.bgColor} rounded-xl p-4 text-center shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 cursor-pointer`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center mx-auto mb-3 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {stat.icon}
                    </div>
                    <div className={`text-2xl font-bold ${stat.textColor}`}>{stat.number}</div>
                    <div className="text-sm font-semibold text-gray-700">{stat.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.description}</div>
                  </div>
                ))}
              </div>

              {/* Features Grid */}
              <div className="bg-white rounded-xl p-5 shadow-md">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <FaMedal className="w-5 h-5 text-emerald-600" />
                  Why Choose Kisan Agro?
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 group">
                      <div className="bg-emerald-100 rounded-full p-1 group-hover:bg-emerald-600 transition-colors duration-300">
                        <div className="w-4 h-4 text-emerald-600 group-hover:text-white transition-colors duration-300">
                          {feature.icon}
                        </div>
                      </div>
                      <span className="text-sm text-gray-700 group-hover:text-emerald-600 transition-colors duration-300">
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-2">
                <button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-2 group">
                  <span>Discover Our Journey</span>
                  <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className={`mt-16 pt-8 border-t border-gray-200 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <GiFarmer className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800">1000+</p>
                <p className="text-xs text-gray-500">Partner Farmers</p>
              </div>
            </div>
            <div className="w-px h-10 bg-gray-300 hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <GiHotSpices  className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800">150+</p>
                <p className="text-xs text-gray-500">Product Varieties</p>
              </div>
            </div>
            <div className="w-px h-10 bg-gray-300 hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <FaShippingFast className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800">30+</p>
                <p className="text-xs text-gray-500">Countries Served</p>
              </div>
            </div>
            <div className="w-px h-10 bg-gray-300 hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <FaSeedling className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800">100%</p>
                <p className="text-xs text-gray-500">Organic Certified</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;