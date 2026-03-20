import { useState } from "react";
import { FaLeaf, FaStar, FaEye } from 'react-icons/fa';

const products = {
  organic: [
    {
      id: 1,
      name: "Amaranth",
      category: "Grains",
      img: "/p1.jpg",
      rating: 4.8,
      organic: true,
      description: "Nutrient-rich ancient grain packed with protein and fiber, perfect for healthy meals"
    },
    {
      id: 2,
      name: "Flax Seeds",
      category: "Seeds",
      img: "/p2.jpg",
      rating: 4.7,
      organic: true,
      description: "Rich in omega-3 fatty acids and dietary fiber, great for heart health"
    },
    {
      id: 3,
      name: "Natural Sesame",
      category: "Seeds",
      img: "/p3.jpg",
      rating: 4.9,
      organic: true,
      description: "Premium quality sesame seeds for oil and culinary use, rich in calcium"
    },
    {
      id: 4,
      name: "Hulled Sesame",
      category: "Seeds",
      img: "/p3.jpg",
      rating: 4.8,
      organic: true,
      description: "White hulled sesame seeds perfect for baking and traditional sweets"
    },
    {
      id: 5,
      name: "Quinoa",
      category: "Grains",
      img: "/p5.jpg",
      rating: 4.9,
      organic: true,
      description: "Complete protein grain with all essential amino acids"
    },
    {
      id: 6,
      name: "Chia Seeds",
      category: "Seeds",
      img: "/p6.jpg",
      rating: 4.8,
      organic: true,
      description: "Superfood packed with omega-3 and antioxidants"
    }
  ],
  conventional: [
    {
      id: 7,
      name: "Basmati Rice",
      category: "Grains",
      img: "/p4.jpg",
      rating: 4.7,
      organic: false,
      description: "Aromatic long-grain rice for perfect biryani and pulao"
    },
    {
      id: 8,
      name: "Whole Wheat",
      category: "Grains",
      img: "/p5.jpg",
      rating: 4.6,
      organic: false,
      description: "High-protein wheat for healthy rotis and breads"
    },
    {
      id: 9,
      name: "Black Rice",
      category: "Grains",
      img: "/p6.jpg",
      rating: 4.8,
      organic: false,
      description: "Nutrient-rich forbidden rice high in antioxidants"
    },
    {
      id: 10,
      name: "Barley",
      category: "Grains",
      img: "/p7.jpg",
      rating: 4.5,
      organic: false,
      description: "Heart-healthy grain for soups, salads and healthy drinks"
    }
  ]
};

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("organic");
  const [hoveredCard, setHoveredCard] = useState(null);

  const currentProducts = products[activeTab];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-3">
            <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
              Premium Quality
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Our <span className="text-emerald-600">Products</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We promote a healthy lifestyle by offering a wide range of organic
            products sourced ethically and sustainably across the globe.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-gray-100 rounded-full p-1 shadow-md">
            <button
              onClick={() => setActiveTab("organic")}
              className={`px-6 md:px-8 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                activeTab === "organic"
                  ? "bg-emerald-600 text-white shadow-lg transform scale-105"
                  : "text-gray-600 hover:text-emerald-600"
              }`}
            >
              <FaLeaf className="w-4 h-4" />
              <span>Organic Products</span>
            </button>

            <button
              onClick={() => setActiveTab("conventional")}
              className={`px-6 md:px-8 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                activeTab === "conventional"
                  ? "bg-emerald-600 text-white shadow-lg transform scale-105"
                  : "text-gray-600 hover:text-emerald-600"
              }`}
            >
              <FaLeaf className="w-4 h-4" />
              <span>Conventional Products</span>
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {currentProducts.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Organic Badge */}
              {item.organic && (
                <div className="absolute top-2 left-2 z-10">
                  <span className="bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                    <FaLeaf className="w-2 h-2" />
                    Organic
                  </span>
                </div>
              )}
              
              {/* Rating Badge */}
              <div className="absolute top-2 right-2 z-10">
                <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded-full text-xs">
                  <FaStar className="w-2.5 h-2.5 text-yellow-400 fill-current" />
                  <span className="font-semibold text-gray-700">{item.rating}</span>
                </div>
              </div>

              {/* Image Container */}
              <div className="relative overflow-hidden bg-gray-100 aspect-square">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Hover Overlay with Description */}
                <div className={`absolute inset-0 bg-emerald-600/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 transition-all duration-300 ${
                  hoveredCard === item.id ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}>
                  <FaEye className="w-8 h-8 text-white mb-2" />
                  <h3 className="text-white font-bold text-center text-sm mb-1">
                    {item.name}
                  </h3>
                  <p className="text-white/90 text-xs text-center line-clamp-3">
                    {item.description}
                  </p>
                  <div className="mt-2 text-white/80 text-xs">
                    {item.category}
                  </div>
                </div>
              </div>

              {/* Product Name */}
              <div className="p-3 text-center">
                <h3 className="font-semibold text-sm md:text-base text-gray-800 group-hover:text-emerald-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-md hover:shadow-xl">
            View All Products
          </button>
        </div>

        {/* Features */}
        
      </div>

      {/* Custom styles */}
      <style jsx>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}