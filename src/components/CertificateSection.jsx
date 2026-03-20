import React from "react";
import { assets } from "../assets/assets";

const CertificateSection = () => {
  const certificates = [
    { img: assets.indiaOrganic, name: "India Organic" },
    { img: assets.kosher, name: "Kosher" },
    { img: assets.usda, name: "USDA Organic" },
    { img: assets.brgs, name: "BRGS" },
    { img: assets.euOrganic, name: "EU Organic" },
    { img: assets.sedex, name: "Sedex" },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-2">
            Trusted Worldwide
          </p>
          <h2 className="text-3xl font-bold text-gray-800">
            Our Certifications
          </h2>
          <p className="text-gray-500 mt-2 max-w-md mx-auto">
            Recognized by leading international organizations
          </p>
        </div>

        {/* Logos Grid - Always in Color */}
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-14">
          {certificates.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-12 sm:h-14 md:h-16 w-auto object-contain"
                />
              </div>
              <span className="text-xs font-medium text-gray-600 mt-2 group-hover:text-emerald-600 transition-colors">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="flex justify-center mt-12">
          <div className="bg-emerald-50 text-emerald-700 px-6 py-2 rounded-full text-sm font-medium">
            ✓ 100% Certified Organic Products
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateSection;