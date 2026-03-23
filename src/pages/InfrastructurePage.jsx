import React, { useState, useEffect } from 'react';
import { 
  FaBuilding, FaIndustry, FaWarehouse, FaMicroscope, 
  FaTractor, FaBoxes, FaShippingFast, FaCheckCircle,
  FaArrowRight, FaMapMarkerAlt, FaUsers, FaChartLine,
  FaLeaf, FaSeedling, FaTruck, FaStore, FaGlobe,
  FaSun, FaWater, FaRecycle, FaPlug, FaWifi
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const InfrastructurePage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('processing');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Infrastructure Data
  const facilities = [
    {
      id: 1,
      title: "Modern Processing Units",
      icon: <FaIndustry className="w-8 h-8" />,
      description: "State-of-the-art processing facilities with automated systems for cleaning, grading, and packaging.",
      stats: "50,000 sq. ft.",
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&auto=format"
    },
    {
      id: 2,
      title: "Quality Testing Labs",
      icon: <FaMicroscope className="w-8 h-8" />,
      description: "Advanced laboratories equipped with modern testing equipment for quality assurance and purity checks.",
      stats: "ISO 17025 Certified",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&auto=format"
    },
    {
      id: 3,
      title: "Cold Storage Warehouses",
      icon: <FaWarehouse className="w-8 h-8" />,
      description: "Temperature-controlled storage facilities to maintain freshness and extend shelf life.",
      stats: "10,000 MT Capacity",
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-50",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format"
    },
    {
      id: 4,
      title: "Packaging Units",
      icon: <FaBoxes className="w-8 h-8" />,
      description: "Automated packaging lines with eco-friendly and sustainable packaging solutions.",
      stats: "24/7 Operations",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format"
    },
    {
      id: 5,
      title: "R&D Center",
      icon: <FaSeedling className="w-8 h-8" />,
      description: "Dedicated research and development center for innovation in organic farming.",
      stats: "15+ Researchers",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&auto=format"
    },
    {
      id: 6,
      title: "Logistics Hub",
      icon: <FaTruck className="w-8 h-8" />,
      description: "Centralized logistics center for efficient distribution across India and worldwide.",
      stats: "Pan-India Network",
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-50",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format"
    }
  ];

  // Equipment & Machinery
  const equipment = [
    { name: "Automatic Cleaning Machines", count: "12 Units", icon: <FaIndustry /> },
    { name: "Grading & Sorting Systems", count: "8 Units", icon: <FaChartLine /> },
    { name: "Quality Testing Equipment", count: "25+ Types", icon: <FaMicroscope /> },
    { name: "Packaging Machines", count: "15 Units", icon: <FaBoxes /> },
    { name: "Cold Storage Units", count: "6 Units", icon: <FaWarehouse /> },
    { name: "Transport Vehicles", count: "30+ Fleet", icon: <FaTruck /> }
  ];

  // Sustainability Features
  const sustainability = [
    { icon: <FaSun />, title: "Solar Power", description: "50% energy from renewable sources" },
    { icon: <FaWater />, title: "Water Recycling", description: "Zero liquid discharge system" },
    { icon: <FaRecycle />, title: "Waste Management", description: "100% waste recycling" },
    { icon: <FaLeaf />, title: "Green Building", description: "LEED certified facilities" }
  ];

  // Infrastructure Tabs Content
  const tabContent = {
    processing: {
      title: "Processing Facilities",
      description: "Our processing units are equipped with the latest technology to ensure the highest quality standards.",
      features: [
        "Automated cleaning and sorting systems",
        "Gravity separators for precise grading",
        "Magnetic separators for metal detection",
        "Color sorters for quality control"
      ],
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&auto=format"
    },
    storage: {
      title: "Storage Infrastructure",
      description: "Modern storage facilities designed to maintain product freshness and quality.",
      features: [
        "Temperature controlled warehouses",
        "Humidity monitoring systems",
        "Pest control management",
        "First-in-first-out inventory system"
      ],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format"
    },
    quality: {
      title: "Quality Assurance",
      description: "Comprehensive quality testing at every stage of processing and packaging.",
      features: [
        "Raw material testing",
        "In-process quality checks",
        "Final product testing",
        "Microbiological analysis"
      ],
      image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&auto=format"
    }
  };

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-emerald-900 to-teal-900 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaBuilding className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Our Infrastructure</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              State-of-the-Art <span className="text-emerald-400">Facilities</span>
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              World-class infrastructure ensuring the highest quality standards from farm to fork
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            <div className="p-4">
              <div className="text-3xl md:text-4xl font-bold mb-2">50,000+</div>
              <div className="text-sm">Sq. Ft. Facility</div>
            </div>
            <div className="p-4">
              <div className="text-3xl md:text-4xl font-bold mb-2">25+</div>
              <div className="text-sm">Processing Units</div>
            </div>
            <div className="p-4">
              <div className="text-3xl md:text-4xl font-bold mb-2">100+</div>
              <div className="text-sm">Expert Staff</div>
            </div>
            <div className="p-4">
              <div className="text-3xl md:text-4xl font-bold mb-2">30+</div>
              <div className="text-sm">Countries Served</div>
            </div>
          </div>
        </div>
      </div>

      {/* Facilities Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaIndustry className="w-6 h-6 text-emerald-600" />
            <span className="text-emerald-600 font-semibold">Our Facilities</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            World-Class <span className="text-emerald-600">Infrastructure</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Equipped with modern technology and sustainable practices
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <div
              key={facility.id}
              className={`group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={facility.image} 
                  alt={facility.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className={`absolute bottom-3 left-3 bg-gradient-to-r ${facility.color} text-white text-xs px-2 py-1 rounded-full`}>
                  {facility.stats}
                </div>
              </div>
              <div className="p-5">
                <div className={`w-12 h-12 ${facility.bgColor} rounded-xl flex items-center justify-center ${facility.color.split(' ')[0].replace('from-', 'text-')} mb-3 group-hover:scale-110 transition-transform`}>
                  {facility.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors">
                  {facility.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Infrastructure Tabs Section */}
      <div className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our <span className="text-emerald-600">Process</span>
            </h2>
            <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full"></div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['processing', 'storage', 'quality'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 capitalize ${
                  activeTab === tab
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2 gap-6 p-6 md:p-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {tabContent[activeTab].title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {tabContent[activeTab].description}
                </p>
                <ul className="space-y-2">
                  {tabContent[activeTab].features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <FaCheckCircle className="w-4 h-4 text-emerald-600" />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-64 md:h-auto rounded-xl overflow-hidden">
                <img 
                  src={tabContent[activeTab].image}
                  alt={tabContent[activeTab].title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaChartLine className="w-6 h-6 text-emerald-600" />
            <span className="text-emerald-600 font-semibold">Equipment & Machinery</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Modern <span className="text-emerald-600">Machinery</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {equipment.map((item, index) => (
            <div 
              key={index}
              className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                {item.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sustainability Section */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <FaLeaf className="w-6 h-6 text-emerald-600" />
              <span className="text-emerald-600 font-semibold">Sustainability</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Eco-Friendly <span className="text-emerald-600">Initiatives</span>
            </h2>
            <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sustainability.map((item, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-2xl mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Green Initiatives */}
          <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-emerald-600 mb-1">50%</div>
                <div className="text-sm text-gray-600">Renewable Energy</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-600 mb-1">100%</div>
                <div className="text-sm text-gray-600">Waste Recycling</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-600 mb-1">Zero</div>
                <div className="text-sm text-gray-600">Water Discharge</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Visit Our Facilities</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Schedule a tour to see our world-class infrastructure and quality processes
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-emerald-700 px-8 py-3 rounded-full font-semibold hover:bg-emerald-50 transition-all transform hover:scale-105">
              Schedule a Visit
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-emerald-700 transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfrastructurePage;