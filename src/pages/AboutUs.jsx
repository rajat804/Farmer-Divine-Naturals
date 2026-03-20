import React, { useState, useEffect } from 'react';
import { 
  FaLeaf, FaEye, FaHeart, FaBullseye, FaStar, 
  FaSeedling, FaTractor, FaGlobe, FaUsers, 
  FaTrophy, FaArrowRight, FaCheckCircle, FaChartLine,
  FaHandsHelping, FaTree, FaWater, FaSun, FaAward,
  FaQuoteLeft, FaPlay, FaPause, FaCalendarAlt
} from 'react-icons/fa';
import { GiFarmTractor, GiWheat, GiPlantSeed, GiFarmer, GiHotSpices  } from 'react-icons/gi';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStat, setActiveStat] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Values Data
  const values = [
    {
      icon: <FaLeaf className="w-8 h-8" />,
      title: "Sustainability",
      description: "Committed to eco-friendly practices that protect our planet for future generations",
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50",
      textColor: "text-green-600"
    },
    {
      icon: <FaHeart className="w-8 h-8" />,
      title: "Integrity",
      description: "Honest and transparent dealings with farmers, customers, and partners",
      color: "from-red-500 to-pink-600",
      bgColor: "bg-red-50",
      textColor: "text-red-600"
    },
    {
      icon: <FaStar className="w-8 h-8" />,
      title: "Quality First",
      description: "Uncompromising commitment to delivering premium organic products",
      color: "from-amber-500 to-orange-600",
      bgColor: "bg-amber-50",
      textColor: "text-amber-600"
    },
    {
      icon: <FaUsers className="w-8 h-8" />,
      title: "Community",
      description: "Empowering local farming communities through fair trade practices",
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600"
    }
  ];

  // Why Choose Us Data
  const whyUs = [
    {
      icon: <GiPlantSeed className="w-8 h-8" />,
      title: "100% Certified Organic",
      description: "All our products are certified by international organic certification bodies",
      stat: "25+ Certifications",
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600"
    },
    {
      icon: <GiFarmTractor className="w-8 h-8" />,
      title: "Direct Farm Sourcing",
      description: "We source directly from farmers, ensuring freshness and fair prices",
      stat: "1000+ Partner Farmers",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: <FaChartLine className="w-8 h-8" />,
      title: "Global Presence",
      description: "Exporting to over 50 countries with a strong distribution network",
      stat: "50+ Countries",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    },
    {
      icon: <FaHandsHelping className="w-8 h-8" />,
      title: "Quality Assurance",
      description: "State-of-the-art testing lab ensuring highest quality standards",
      stat: "100% Quality Tested",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600"
    }
  ];

  // Growing Stats
  const growingStats = [
    { icon: <GiFarmer className="w-8 h-8" />, number: "1000+", label: "Partner Farmers", color: "from-emerald-500 to-teal-500", delay: 0 },
    { icon: <FaTractor className="w-8 h-8" />, number: "500+", label: "Expert Staff", color: "from-blue-500 to-cyan-500", delay: 100 },
    { icon: <FaGlobe className="w-8 h-8" />, number: "50+", label: "Countries Served", color: "from-purple-500 to-pink-500", delay: 200 },
    { icon: <FaTrophy className="w-8 h-8" />, number: "25+", label: "Years Experience", color: "from-amber-500 to-orange-500", delay: 300 },
    { icon: <GiWheat className="w-8 h-8" />, number: "150+", label: "Product Varieties", color: "from-green-500 to-emerald-500", delay: 400 },
    { icon: <FaLeaf className="w-8 h-8" />, number: "100%", label: "Organic Certified", color: "from-teal-500 to-green-500", delay: 500 }
  ];

  return (
    <div className="bg-white overflow-hidden">
      
      {/* Hero Banner with Video Background Effect */}
      <div className="relative bg-gradient-to-r from-emerald-900 to-teal-800 text-white">
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&auto=format')] bg-cover bg-center opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 py-28 md:py-36 relative z-10">
          <div className={`max-w-3xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-12 h-0.5 bg-emerald-400"></div>
              <span className="text-emerald-400 font-semibold tracking-wide">EST. 1998</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Growing Naturally,
              <span className="text-emerald-400 block">Feeding the World</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              Your trusted partner in organic agriculture, delivering premium quality 
              organic seeds, grains, spices, and herbs across the globe.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-emerald-600 hover:bg-emerald-700 px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg">
                Discover Our Story <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-emerald-700 px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105">
                View Products
              </button>
            </div>
          </div>
        </div>
        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Who Are We Section with Counter Animation */}
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`order-2 md:order-1 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-0.5 bg-emerald-600"></div>
              <span className="text-emerald-600 font-semibold">Who Are We</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Leading the Way in <span className="text-emerald-600">Organic Agriculture</span>
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Kisan Agro is a premier name in the organic agriculture industry, established in 1998 
              with a vision to promote healthy living through 100% certified organic products. We 
              work directly with thousands of farmers across India, ensuring fair trade practices 
              and sustainable farming methods.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our state-of-the-art processing facilities, quality testing labs, and global supply 
              chain ensure that our products meet the highest international standards of purity 
              and freshness.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {['25+ Years Experience', '100% Certified Organic', 'Direct Farm Sourcing', 'Global Export Network'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 group">
                  <div className="bg-emerald-100 rounded-full p-1 group-hover:bg-emerald-600 transition-colors">
                    <FaCheckCircle className="w-4 h-4 text-emerald-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-sm text-gray-700 group-hover:text-emerald-600 transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`order-1 md:order-2 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition"></div>
              <img 
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format" 
                alt="Organic Farming" 
                className="rounded-2xl shadow-2xl w-full relative z-10 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-2xl p-4 z-20 animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full p-3">
                    <FaSeedling className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">1000+</p>
                    <p className="text-xs text-gray-500">Partner Farmers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Mission with Quote */}
      <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 py-20 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200 rounded-full filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-200 rounded-full filter blur-3xl opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full p-3">
                    <FaEye className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-emerald-600 font-semibold">Our Vision</span>
                </div>
                <FaQuoteLeft className="w-8 h-8 text-emerald-200 mb-3" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">To Be the Global Leader in Organic Agriculture</h2>
                <p className="text-gray-600 leading-relaxed">
                  We envision a world where healthy, organic food is accessible to everyone. 
                  Our goal is to become the most trusted name in organic products worldwide, 
                  promoting sustainable farming and healthy living.
                </p>
              </div>
            </div>
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full p-3">
                    <FaBullseye className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-emerald-600 font-semibold">Our Mission</span>
                </div>
                <FaQuoteLeft className="w-8 h-8 text-emerald-200 mb-3" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Empower Farmers, Enrich Lives</h2>
                <p className="text-gray-600 leading-relaxed">
                  To empower local farmers through fair trade practices while delivering 
                  premium quality organic products that promote health, sustainability, 
                  and environmental responsibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section with Interactive Cards */}
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-28">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaHeart className="w-6 h-6 text-emerald-600 animate-pulse" />
            <span className="text-emerald-600 font-semibold">Our Core Values</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            What Drives Us Every Day
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-600 to-teal-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Our values guide everything we do, from farm to table
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 group hover:-translate-y-3 cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setActiveStat(index)}
              onMouseLeave={() => setActiveStat(null)}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors">{value.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              {activeStat === index && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <span className="text-emerald-600 text-xs font-semibold">Learn more →</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Why Us Section with Stats */}
      <div className="bg-gradient-to-br from-gray-50 to-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <FaStar className="w-6 h-6 text-emerald-600" />
              <span className="text-emerald-600 font-semibold">Why Choose Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              What Makes Us Different
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-emerald-600 to-teal-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`${item.bgColor} w-14 h-14 rounded-xl flex items-center justify-center ${item.iconColor} mb-4 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`${item.iconColor} font-bold text-lg`}>{item.stat}</span>
                  <FaArrowRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* The Growing Section with Animated Stats */}
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-28">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaChartLine className="w-6 h-6 text-emerald-600" />
            <span className="text-emerald-600 font-semibold">Our Growth Journey</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Growing Stronger Every Year
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-600 to-teal-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From a small farming collective to a global organic products leader, our journey has been 
            driven by passion, quality, and commitment.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {growingStats.map((stat, index) => (
            <div 
              key={index} 
              className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-500 group hover:-translate-y-3 cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${stat.delay}ms` }}
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center text-white mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {stat.icon}
              </div>
              <div className="text-4xl font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors">{stat.number}</div>
              <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
              <div className="w-12 h-0.5 bg-emerald-200 mx-auto mt-3 group-hover:w-20 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section with Parallax Effect */}
      <div className="relative bg-gradient-to-r from-emerald-800 to-teal-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&auto=format')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-teal-900/90"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <FaAward className="w-12 h-12 text-emerald-400 mx-auto mb-6 animate-bounce" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Join Our Organic Journey</h2>
            <p className="text-lg md:text-xl mb-8 text-gray-200">
              Be part of our mission to promote healthy living through organic agriculture
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/products" className="bg-white text-emerald-700 px-8 py-3 rounded-full font-semibold hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2 group">
                Explore Products <FaArrowRight className="group-hover:translate-x-1 transition" />
              </Link>
              <Link to="/contact" className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-emerald-700 transition-all transform hover:scale-105">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;