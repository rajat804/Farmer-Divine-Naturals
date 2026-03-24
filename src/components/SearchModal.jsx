import React, { useState, useEffect } from 'react';
import { FiSearch, FiX, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const SearchModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);

  // Sample products data for search
  const allProducts = [
    { id: 1, name: "Amaranth Seeds", category: "Organic Seeds", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=100&auto=format", link: "/products/amaranth-seeds" },
    { id: 2, name: "Flax Seeds", category: "Organic Seeds", image: "https://images.unsplash.com/photo-1598977126485-7632d5b1c1f7?w=100&auto=format", link: "/products/flax-seeds" },
    { id: 3, name: "Natural Sesame", category: "Organic Spices", image: "https://images.unsplash.com/photo-1535575209827-a15fcdbc4c2d?w=100&auto=format", link: "/products/natural-sesame" },
    { id: 4, name: "Hulled Sesame", category: "Organic Spices", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=100&auto=format", link: "/products/hulled-sesame" },
    { id: 5, name: "Quinoa", category: "Organic Grains", image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=100&auto=format", link: "/products/quinoa" },
    { id: 6, name: "Chia Seeds", category: "Organic Seeds", image: "https://images.unsplash.com/photo-1598977126485-7632d5b1c1f7?w=100&auto=format", link: "/products/chia-seeds" },
    { id: 7, name: "Basmati Rice", category: "Conventional Grains", image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=100&auto=format", link: "/products/basmati-rice" },
    { id: 8, name: "Whole Wheat", category: "Conventional Grains", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=100&auto=format", link: "/products/whole-wheat" },
    { id: 9, name: "Black Pepper", category: "Organic Spices", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=100&auto=format", link: "/products/black-pepper" },
    { id: 10, name: "Turmeric Powder", category: "Organic Spices", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=100&auto=format", link: "/products/turmeric" }
  ];

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Save recent searches to localStorage
  const saveRecentSearch = (term) => {
    if (!term.trim()) return;
    const updated = [term, ...recentSearches.filter(s => s !== term)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  // Handle search
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
      return;
    }
    const results = allProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSearchResults(results);
  }, [searchTerm]);

  // Open modal
  const openModal = () => {
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Close modal
  const closeModal = () => {
    setIsOpen(false);
    setSearchTerm('');
    setSearchResults([]);
    document.body.style.overflow = 'auto';
  };

  // Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      saveRecentSearch(searchTerm);
      // You can navigate to search results page here
      console.log('Searching for:', searchTerm);
    }
  };

  // Handle recent search click
  const handleRecentClick = (term) => {
    setSearchTerm(term);
    saveRecentSearch(term);
  };

  // Clear recent searches
  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  return (
    <>
      {/* Search Icon Link */}
      <button
        onClick={openModal}
        className="p-2 text-gray-600 hover:text-emerald-600 transition-colors focus:outline-none"
        aria-label="Search"
      >
        <FiSearch className="w-5 h-5" />
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          {/* Modal Container */}
          <div className="relative w-full max-w-3xl mt-20 animate-slideDown">
            {/* Modal Content */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <FiSearch className="w-5 h-5 text-emerald-600" />
                  Search Products
                </h2>
                <button
                  onClick={closeModal}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Close"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* Search Input */}
              <div className="p-4">
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search for organic seeds, grains, spices..."
                    className="w-full px-5 py-3 pl-12 pr-12 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                    autoFocus
                  />
                  <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <FiX className="w-4 h-4" />
                    </button>
                  )}
                </form>
              </div>

              {/* Search Results */}
              <div className="max-h-[60vh] overflow-y-auto px-4 pb-4">
                {searchTerm.trim() === '' ? (
                  // Recent Searches
                  <div>
                    {recentSearches.length > 0 && (
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold text-gray-500">Recent Searches</h3>
                        <button
                          onClick={clearRecentSearches}
                          className="text-xs text-gray-400 hover:text-red-500 transition"
                        >
                          Clear All
                        </button>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {recentSearches.map((term, index) => (
                        <button
                          key={index}
                          onClick={() => handleRecentClick(term)}
                          className="px-3 py-1.5 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-emerald-100 hover:text-emerald-600 transition"
                        >
                          {term}
                        </button>
                      ))}
                    </div>

                    {/* Popular Categories */}
                    <h3 className="text-sm font-semibold text-gray-500 mb-3">Popular Categories</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {['Organic Seeds', 'Organic Grains', 'Organic Spices', 'Conventional Grains'].map((cat, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSearchTerm(cat)}
                          className="px-3 py-1.5 bg-emerald-50 text-emerald-600 text-sm rounded-full hover:bg-emerald-100 transition"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Featured Products */}
                    <h3 className="text-sm font-semibold text-gray-500 mb-3">Featured Products</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {allProducts.slice(0, 4).map((product) => (
                        <Link
                          key={product.id}
                          to={product.link}
                          onClick={closeModal}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition group"
                        >
                          <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                          <div className="flex-1">
                            <p className="font-medium text-gray-800 group-hover:text-emerald-600 transition line-clamp-1">{product.name}</p>
                            <p className="text-xs text-gray-500">{product.category}</p>
                          </div>
                          <FiArrowRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  // Search Results
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold text-gray-500">
                        Found {searchResults.length} results for "{searchTerm}"
                      </h3>
                    </div>
                    {searchResults.length > 0 ? (
                      <div className="space-y-2">
                        {searchResults.map((product) => (
                          <Link
                            key={product.id}
                            to={product.link}
                            onClick={closeModal}
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition group"
                          >
                            <img src={product.image} alt={product.name} className="w-14 h-14 rounded-lg object-cover" />
                            <div className="flex-1">
                              <p className="font-semibold text-gray-800 group-hover:text-emerald-600 transition">{product.name}</p>
                              <p className="text-sm text-gray-500">{product.category}</p>
                            </div>
                            <FiArrowRight className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition" />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-6xl mb-4">🔍</div>
                        <p className="text-gray-500">No products found matching "{searchTerm}"</p>
                        <p className="text-sm text-gray-400 mt-1">Try searching with different keywords</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-gray-100 bg-gray-50">
                <p className="text-xs text-gray-400 text-center">
                  Press <kbd className="px-2 py-0.5 bg-gray-200 rounded text-xs">ESC</kbd> to close
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add global styles for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.4s ease-out;
        }
        
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

      {/* ESC key handler */}
      <script dangerouslySetInnerHTML={{
        __html: `
          document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
              const modal = document.querySelector('.fixed.inset-0');
              if (modal) {
                const closeButton = modal.querySelector('button[aria-label="Close"]');
                if (closeButton) closeButton.click();
              }
            }
          });
        `
      }} />
    </>
  );
};

export default SearchModal;