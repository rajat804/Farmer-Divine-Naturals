import React, { useState, useEffect } from 'react';
import { 
  FaLeaf, FaSearch, FaFilter, FaStar,
  FaArrowRight, FaCheckCircle, FaTruck, FaUndo, 
  FaShieldAlt, FaEye, FaTimes,
  FaWhatsapp, FaFacebook, FaTwitter, FaEnvelope
} from 'react-icons/fa';
import { GiWheat } from 'react-icons/gi';
import { Link } from 'react-router-dom';

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Products Data
  const products = [
    // Organic Products
    { id: 1, name: "Amaranth Seeds", category: "organic", type: "Seeds",  rating: 4.8, reviews: 124, image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&auto=format", organic: true, description: "Nutrient-rich ancient grain packed with protein and fiber, perfect for healthy meals and gluten-free diets." },
    { id: 2, name: "Flax Seeds", category: "organic", type: "Seeds",  rating: 4.7, reviews: 98, image: "https://images.unsplash.com/photo-1598977126485-7632d5b1c1f7?w=600&auto=format", organic: true, description: "Rich in omega-3 fatty acids and dietary fiber, great for heart health and digestive wellness." },
    { id: 3, name: "Natural Sesame", category: "organic", type: "Spices",  rating: 4.9, reviews: 156, image: "https://images.unsplash.com/photo-1535575209827-a15fcdbc4c2d?w=600&auto=format", organic: true, description: "Premium quality sesame seeds for oil and culinary use, rich in calcium and antioxidants." },
    { id: 4, name: "Hulled Sesame", category: "organic", type: "Spices", rating: 4.8, reviews: 87, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format", organic: true, description: "White hulled sesame seeds perfect for baking, tahini, and traditional sweets." },
    { id: 5, name: "Quinoa", category: "organic", type: "Grains", rating: 4.9, reviews: 203, image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&auto=format", organic: true, description: "Complete protein grain with all essential amino acids, perfect for salads and bowls." },
    { id: 6, name: "Chia Seeds", category: "organic", type: "Seeds", rating: 4.8, reviews: 178, image: "https://images.unsplash.com/photo-1598977126485-7632d5b1c1f7?w=600&auto=format", organic: true, description: "Superfood packed with omega-3, fiber, and antioxidants for optimal health." },
    { id: 7, name: "Brown Rice", category: "organic", type: "Grains", rating: 4.6, reviews: 145, image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&auto=format", organic: true, description: "Whole grain brown rice rich in fiber, vitamins, and minerals." },
    { id: 8, name: "Black Pepper", category: "organic", type: "Spices", rating: 4.9, reviews: 234, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format", organic: true, description: "Premium organic black pepper with intense aroma and flavor." },
    
    // Conventional Products
    { id: 9, name: "Basmati Rice", category: "conventional", type: "Grains", rating: 4.7, reviews: 189, image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&auto=format", organic: false, description: "Aromatic long-grain rice perfect for biryani and pulao." },
    { id: 10, name: "Whole Wheat", category: "conventional", type: "Grains", rating: 4.6, reviews: 112, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format", organic: false, description: "High-protein wheat for healthy rotis, breads, and baked goods." },
    { id: 11, name: "Black Rice", category: "conventional", type: "Grains",  rating: 4.8, reviews: 76, image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&auto=format", organic: false, description: "Nutrient-rich forbidden rice high in antioxidants." },
    { id: 12, name: "Barley", category: "conventional", type: "Grains",  rating: 4.5, reviews: 54, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format", organic: false, description: "Heart-healthy grain for soups, salads, and healthy drinks." },
    { id: 13, name: "Red Rice", category: "conventional", type: "Grains", rating: 4.7, reviews: 67, image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&auto=format", organic: false, description: "Nutrient-dense red rice rich in iron and fiber." },
    { id: 14, name: "Millet", category: "conventional", type: "Grains", rating: 4.6, reviews: 89, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format", organic: false, description: "Gluten-free ancient grain perfect for healthy meals." }
  ];

  // Categories
  const categories = [
    { id: 'all', name: 'All Products', icon: <FaLeaf className="w-4 h-4" /> },
    { id: 'organic', name: 'Organic', icon: <FaLeaf className="w-4 h-4" /> },
    { id: 'conventional', name: 'Conventional', icon: <GiWheat className="w-4 h-4" /> }
  ];

  // Types
  const types = [
    { id: 'all', name: 'All Types' },
    { id: 'Grains', name: 'Grains' },
    { id: 'Seeds', name: 'Seeds' },
    { id: 'Spices', name: 'Spices' }
  ];

  const [selectedType, setSelectedType] = useState('all');

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesType = selectedType === 'all' || product.type === selectedType;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesType && matchesSearch;
  });

  const openQuickView = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-emerald-800 to-teal-800 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaLeaf className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Our Collection</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Premium <span className="text-emerald-400">Organic Products</span>
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Discover our wide range of certified organic seeds, grains, spices, and herbs
            </p>
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3 pl-12 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Type Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {types.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all duration-300 ${
                selectedType === type.id
                  ? 'bg-emerald-100 text-emerald-700 font-semibold'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {type.name}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600 text-sm">
            Showing <span className="font-semibold text-emerald-600">{filteredProducts.length}</span> products
          </p>
          <div className="flex items-center gap-2">
            <FaFilter className="w-4 h-4 text-gray-400" />
            <select className="text-sm border rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:border-emerald-500">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Rating: High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden h-56 bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Organic Badge */}
                  {product.organic && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        <FaLeaf className="w-2 h-2" />
                        Organic
                      </span>
                    </div>
                  )}
                  
                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button 
                      onClick={() => openQuickView(product)}
                      className="bg-white text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-emerald-600 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <FaEye className="w-4 h-4" />
                      Quick View
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">{product.type}</span>
                    <div className="flex items-center gap-1">
                      <FaStar className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs font-semibold text-gray-700">{product.rating}</span>
                      <span className="text-xs text-gray-400">({product.reviews})</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-emerald-600">{product.price}</span>
                    <button className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-emerald-600 hover:text-white transition-colors flex items-center gap-1">
                      View Details
                      <FaArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
          </div>
        )}

        {/* Load More Button */}
        {filteredProducts.length > 0 && filteredProducts.length >= 8 && (
          <div className="text-center mt-12">
            <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-md">
              Load More Products
            </button>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 rounded-full p-3">
                <FaTruck className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Free Shipping</p>
                <p className="text-xs text-gray-500">On orders above $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 rounded-full p-3">
                <FaUndo className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Easy Returns</p>
                <p className="text-xs text-gray-500">30 days return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 rounded-full p-3">
                <FaShieldAlt className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Secure Payment</p>
                <p className="text-xs text-gray-500">100% secure transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 rounded-full p-3">
                <FaCheckCircle className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Quality Guaranteed</p>
                <p className="text-xs text-gray-500">Certified organic products</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 z-10"
              >
                <FaTimes className="w-5 h-5" />
              </button>
              <div className="grid md:grid-cols-2 gap-6 p-6">
                <div>
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full rounded-xl" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {selectedProduct.organic && (
                      <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full">Organic</span>
                    )}
                    <span className="text-gray-500 text-sm">{selectedProduct.type}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedProduct.name}</h2>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      <FaStar className="w-4 h-4 text-yellow-400" />
                      <span className="font-semibold ml-1">{selectedProduct.rating}</span>
                    </div>
                    <span className="text-gray-400">|</span>
                    <span className="text-gray-500 text-sm">{selectedProduct.reviews} reviews</span>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed">{selectedProduct.description}</p>
                  <div className="text-3xl font-bold text-emerald-600 mb-4">{selectedProduct.price}</div>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-emerald-600 text-white py-3 rounded-full font-semibold hover:bg-emerald-700 transition">
                      Enquire Now
                    </button>
                    <button className="bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition">
                      <FaWhatsapp className="w-5 h-5 text-green-600" />
                    </button>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm text-gray-500 mb-2">Share this product:</p>
                    <div className="flex gap-2">
                      <button className="bg-blue-600 p-2 rounded-full text-white"><FaFacebook className="w-4 h-4" /></button>
                      <button className="bg-sky-500 p-2 rounded-full text-white"><FaTwitter className="w-4 h-4" /></button>
                      <button className="bg-green-600 p-2 rounded-full text-white"><FaWhatsapp className="w-4 h-4" /></button>
                      <button className="bg-red-600 p-2 rounded-full text-white"><FaEnvelope className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Styles */}
      <style jsx>{`
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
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

export default ProductsPage;