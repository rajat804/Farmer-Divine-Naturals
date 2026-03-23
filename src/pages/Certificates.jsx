import React, { useState, useEffect } from 'react';
import { 
  FaCertificate, FaCheckCircle, FaStar, FaTrophy,
  FaLeaf, FaGlobe, FaShieldAlt, FaAward,
  FaArrowRight, FaDownload, FaEye, FaTimes,
  FaCalendarAlt, FaUserCheck, FaClipboardList
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Certificates = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Certificates Data
  const certificates = [
    {
      id: 1,
      name: "USDA Organic",
      shortName: "USDA",
      issuer: "United States Department of Agriculture",
      description: "Certified 100% Organic products meeting strict USDA standards. This certification ensures that our products are grown and processed following federal guidelines addressing soil quality, pest control, and additive use.",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format",
      icon: "🇺🇸",
      validUntil: "2025",
      certifiedSince: "2010",
      scope: "All Organic Products",
      standards: [
        "No synthetic pesticides",
        "No GMO ingredients",
        "Soil quality maintenance",
        "Animal welfare standards"
      ],
      color: "from-green-600 to-emerald-600",
      bgColor: "bg-green-50",
      textColor: "text-green-700"
    },
    {
      id: 2,
      name: "BRC Global Standard",
      shortName: "BRGS",
      issuer: "BRC Global Standards",
      description: "Internationally recognized food safety certification ensuring the highest standards of quality and safety in food processing and handling.",
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=600&auto=format",
      icon: "🌿",
      validUntil: "2024",
      certifiedSince: "2012",
      scope: "Food Processing Facilities",
      standards: [
        "HACCP certified",
        "Quality management systems",
        "Traceability systems",
        "Continuous improvement"
      ],
      color: "from-blue-600 to-cyan-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-700"
    },
    {
      id: 3,
      name: "Sedex SMETA",
      shortName: "Sedex",
      issuer: "Sedex",
      description: "Supplier Ethical Data Exchange certification ensuring ethical trade practices, labor rights, health & safety, and environmental compliance.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format",
      icon: "✓",
      validUntil: "2025",
      certifiedSince: "2015",
      scope: "Supply Chain Operations",
      standards: [
        "Ethical labor practices",
        "Health & safety standards",
        "Environmental compliance",
        "Business ethics"
      ],
      color: "from-purple-600 to-pink-600",
      bgColor: "bg-purple-50",
      textColor: "text-purple-700"
    },
    {
      id: 4,
      name: "EU Organic",
      shortName: "EU Organic",
      issuer: "European Union",
      description: "European Organic Certification compliant with strict EU organic farming regulations for products exported to European markets.",
      image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&auto=format",
      icon: "🌱",
      validUntil: "2025",
      certifiedSince: "2018",
      scope: "Export Products",
      standards: [
        "EU standards compliant",
        "Eco-friendly packaging",
        "Carbon neutral practices",
        "Biodiversity protection"
      ],
      color: "from-emerald-600 to-teal-600",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-700"
    },
    {
      id: 5,
      name: "ISO 22000",
      shortName: "ISO",
      issuer: "International Organization for Standardization",
      description: "Food Safety Management System certification ensuring comprehensive food safety controls throughout the supply chain.",
      image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=600&auto=format",
      icon: "⚙️",
      validUntil: "2026",
      certifiedSince: "2019",
      scope: "All Operations",
      standards: [
        "FSMS implementation",
        "Risk assessment",
        "Process control",
        "Continuous monitoring"
      ],
      color: "from-amber-600 to-orange-600",
      bgColor: "bg-amber-50",
      textColor: "text-amber-700"
    },
    {
      id: 6,
      name: "Fair Trade Certified",
      shortName: "Fair Trade",
      issuer: "Fair Trade International",
      description: "Certification ensuring fair prices, decent working conditions, and sustainable practices for farmers and workers.",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&auto=format",
      icon: "🤝",
      validUntil: "2024",
      certifiedSince: "2016",
      scope: "Farmer Partnerships",
      standards: [
        "Fair wages",
        "Community development",
        "No child labor",
        "Environmental protection"
      ],
      color: "from-yellow-600 to-amber-600",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-700"
    },
    {
      id: 7,
      name: "Halal Certification",
      shortName: "Halal",
      issuer: "Halal Certification Authority",
      description: "Certification ensuring products are prepared according to Islamic dietary guidelines.",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format",
      icon: "☪️",
      validUntil: "2025",
      certifiedSince: "2017",
      scope: "Food Products",
      standards: [
        "Halal ingredients",
        "Clean processing",
        "No contamination",
        "Regular audits"
      ],
      color: "from-teal-600 to-emerald-600",
      bgColor: "bg-teal-50",
      textColor: "text-teal-700"
    },
    {
      id: 8,
      name: "Kosher Certification",
      shortName: "Kosher",
      issuer: "Orthodox Union",
      description: "Certification ensuring products meet Jewish dietary laws and preparation standards.",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format",
      icon: "✡️",
      validUntil: "2025",
      certifiedSince: "2018",
      scope: "Select Products",
      standards: [
        "Kosher ingredients",
        "Supervised processing",
        "Separation standards",
        "Regular inspections"
      ],
      color: "from-indigo-600 to-purple-600",
      bgColor: "bg-indigo-50",
      textColor: "text-indigo-700"
    }
  ];

  const openModal = (cert) => {
    setSelectedCert(cert);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = 'auto';
  };

  // Stats Data
  const stats = [
    { number: "8+", label: "International Certifications", icon: <FaCertificate /> },
    { number: "25+", label: "Years of Excellence", icon: <FaTrophy /> },
    { number: "100%", label: "Compliance Guaranteed", icon: <FaCheckCircle /> },
    { number: "50+", label: "Countries Accepted", icon: <FaGlobe /> }
  ];

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-emerald-800 to-teal-800 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaCertificate className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Our Certifications</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Quality <span className="text-emerald-400">Assured</span>
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Our commitment to quality is validated by prestigious international certifications
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {stats.map((stat, index) => (
              <div key={index} className="p-4">
                <div className="text-3xl mb-2 flex justify-center">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold mb-1">{stat.number}</div>
                <div className="text-xs md:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificates Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaAward className="w-6 h-6 text-emerald-600" />
            <span className="text-emerald-600 font-semibold">Accreditations</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our <span className="text-emerald-600">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            We are proud to be certified by leading international organizations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={cert.id}
              className={`group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2 cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => openModal(cert)}
            >
              <div className={`h-2 bg-gradient-to-r ${cert.color}`}></div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-16 h-16 ${cert.bgColor} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform`}>
                    {cert.icon}
                  </div>
                  <FaEye className="w-5 h-5 text-gray-300 group-hover:text-emerald-600 transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-emerald-600 transition-colors">
                  {cert.name}
                </h3>
                <p className="text-xs text-gray-500 mb-3">{cert.issuer}</p>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {cert.description}
                </p>
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">Valid till {cert.validUntil}</span>
                  </div>
                  <span className={`text-xs font-semibold ${cert.textColor}`}>View Details →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certification Standards Section */}
      <div className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <FaClipboardList className="w-6 h-6 text-emerald-600" />
              <span className="text-emerald-600 font-semibold">Our Standards</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Quality <span className="text-emerald-600">Commitment</span>
            </h2>
            <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                <FaShieldAlt className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Food Safety</h3>
              <p className="text-sm text-gray-500">HACCP certified facilities with strict hygiene protocols</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                <FaLeaf className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Organic Integrity</h3>
              <p className="text-sm text-gray-500">100% certified organic products with traceability</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                <FaUserCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Ethical Sourcing</h3>
              <p className="text-sm text-gray-500">Fair trade practices and sustainable farming</p>
            </div>
          </div>
        </div>
      </div>

      {/* Download Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 md:p-12 text-center">
          <div className="flex justify-center mb-4">
            <FaDownload className="w-12 h-12 text-emerald-600" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            Download Our Certificates
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Access our complete certification documents and quality assurance reports
          </p>
          <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition-all transform hover:scale-105 inline-flex items-center gap-2">
            <FaDownload className="w-4 h-4" />
            Download Certificate Bundle
          </button>
        </div>
      </div>

      {/* Quick View Modal */}
      {showModal && selectedCert && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 z-10"
              >
                <FaTimes className="w-5 h-5" />
              </button>
              <div className={`h-2 bg-gradient-to-r ${selectedCert.color} rounded-t-2xl`}></div>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-20 h-20 ${selectedCert.bgColor} rounded-2xl flex items-center justify-center text-4xl`}>
                    {selectedCert.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{selectedCert.name}</h2>
                    <p className="text-gray-500">{selectedCert.issuer}</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
                    <p className="text-gray-600 leading-relaxed">{selectedCert.description}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Details</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-sm">
                        <FaCalendarAlt className="w-4 h-4 text-emerald-600" />
                        <span>Certified Since: {selectedCert.certifiedSince}</span>
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <FaCheckCircle className="w-4 h-4 text-emerald-600" />
                        <span>Valid Until: {selectedCert.validUntil}</span>
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <FaGlobe className="w-4 h-4 text-emerald-600" />
                        <span>Scope: {selectedCert.scope}</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-2">Standards & Requirements</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedCert.standards.map((standard, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <FaCheckCircle className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm text-gray-600">{standard}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3 pt-4 border-t">
                  <button className="flex-1 bg-emerald-600 text-white py-2 rounded-lg font-semibold hover:bg-emerald-700 transition flex items-center justify-center gap-2">
                    <FaDownload className="w-4 h-4" />
                    Download Certificate
                  </button>
                  <button className="flex-1 border border-emerald-600 text-emerald-600 py-2 rounded-lg font-semibold hover:bg-emerald-50 transition">
                    Verify Certificate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Styles */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Certificates;