import React, { useState, useEffect } from 'react';
import { 
  FaNewspaper, FaCalendarAlt, FaClock, FaMapMarkerAlt,
  FaUser, FaTag, FaShare, FaHeart, FaEye, FaComment,
  FaArrowRight, FaSearch, FaTimes, FaVideo, FaImage,
  FaPrint, FaFileAlt
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const NewsEvents = () => {
  const [activeTab, setActiveTab] = useState('latest');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Latest News Data
  const latestNews = [
    {
      id: 1,
      title: "Kisan Agro Launches New Organic Spice Range",
      excerpt: "Introducing a premium collection of certified organic spices sourced directly from farmers across India...",
      content: "Kisan Agro has launched a new premium organic spice range including turmeric, cumin, coriander, black pepper, and cardamom. All products are certified organic and sourced directly from partner farmers.",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&auto=format",
      date: "March 20, 2024",
      author: "Press Release Desk",
      category: "Product Launch",
      tags: ["New Launch", "Spices", "Organic"],
      views: 1250,
      likes: 89,
      comments: 24,
      featured: true
    },
    {
      id: 2,
      title: "Kisan Agro Wins Best Organic Exporter Award 2024",
      excerpt: "Company recognized for excellence in organic product exports and sustainable farming practices...",
      content: "Kisan Agro has been honored with the prestigious 'Best Organic Exporter Award 2024' at the India International Trade Fair for outstanding contribution to organic agriculture.",
      image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&auto=format",
      date: "March 15, 2024",
      author: "Awards Committee",
      category: "Awards",
      tags: ["Award", "Recognition", "Export"],
      views: 2340,
      likes: 156,
      comments: 45,
      featured: true
    },
    {
      id: 3,
      title: "Record Export of Organic Grains This Quarter",
      excerpt: "Company achieves 40% growth in organic grain exports compared to previous quarter...",
      content: "Kisan Agro achieved record-breaking exports of over 10,000 metric tons of organic rice, wheat, and millets to Europe, USA, and Middle East, marking 40% growth.",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&auto=format",
      date: "March 10, 2024",
      author: "Business Desk",
      category: "Business",
      tags: ["Export", "Growth", "Grains"],
      views: 1890,
      likes: 112,
      comments: 32,
      featured: false
    },
    {
      id: 4,
      title: "New Organic Certification Center Opens in Pune",
      excerpt: "State-of-the-art facility to help farmers get organic certification faster...",
      content: "Kisan Agro inaugurated a new organic certification center in Pune to assist farmers with the certification process, making it easier for them to get certified.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format",
      date: "March 5, 2024",
      author: "Certification Team",
      category: "Certification",
      tags: ["Certification", "Farmers", "Facility"],
      views: 980,
      likes: 67,
      comments: 18,
      featured: false
    }
  ];

  // Press Releases Data
  const pressReleases = [
    {
      id: 5,
      title: "Kisan Agro Announces Strategic Partnership with European Distributor",
      excerpt: "New partnership to expand organic product distribution across European markets...",
      content: "Kisan Agro has entered into a strategic partnership with EuroOrganic Distributors to expand its presence in European markets. The partnership will bring Kisan Agro's certified organic products to over 2,000 retail stores across Germany, France, and Italy. This marks a significant milestone in the company's global expansion strategy.",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&auto=format",
      date: "March 18, 2024",
      author: "Corporate Communications",
      category: "Partnership",
      tags: ["Partnership", "Expansion", "Europe"],
      views: 890,
      likes: 45,
      comments: 12,
      featured: true
    },
    {
      id: 6,
      title: "Kisan Agro Receives Major Investment for Sustainable Farming",
      excerpt: "Company secures ₹50 crore funding to support sustainable farming practices...",
      content: "Kisan Agro has secured ₹50 crore in funding from Green Future Fund to support sustainable farming initiatives. The investment will be used to provide training, resources, and technology to over 5,000 partner farmers across India, promoting organic farming practices and improving crop yields.",
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&auto=format",
      date: "March 12, 2024",
      author: "Investment Desk",
      category: "Investment",
      tags: ["Investment", "Sustainability", "Funding"],
      views: 1120,
      likes: 67,
      comments: 23,
      featured: true
    },
    {
      id: 7,
      title: "Kisan Agro Launches Farmer Support Program",
      excerpt: "New initiative to provide technical support and resources to small-scale farmers...",
      content: "Kisan Agro announced the launch of its Farmer Support Program, designed to provide technical assistance, quality seeds, and sustainable farming training to small-scale farmers. The program aims to reach 10,000 farmers in the first year.",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&auto=format",
      date: "March 8, 2024",
      author: "CSR Team",
      category: "Initiative",
      tags: ["Farmers", "Support", "CSR"],
      views: 750,
      likes: 89,
      comments: 34,
      featured: false
    },
    {
      id: 8,
      title: "Kisan Agro Expands to Middle East Markets",
      excerpt: "Company signs distribution agreements with leading retailers in UAE and Saudi Arabia...",
      content: "Kisan Agro has signed exclusive distribution agreements with leading retailers in the UAE and Saudi Arabia. This expansion will make Kisan Agro's organic products available to consumers across the Middle East region.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format",
      date: "March 1, 2024",
      author: "Export Team",
      category: "Expansion",
      tags: ["Middle East", "Export", "Expansion"],
      views: 980,
      likes: 56,
      comments: 18,
      featured: false
    }
  ];

  // Upcoming Events Data
  const upcomingEvents = [
    {
      id: 9,
      title: "Organic Farming Workshop 2024",
      excerpt: "Join us for a comprehensive workshop on modern organic farming techniques...",
      content: "Learn from expert farmers about soil management, pest control, crop rotation, and certification processes. Hands-on training and certification provided.",
      image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&auto=format",
      date: "April 15, 2024",
      time: "10:00 AM - 5:00 PM",
      location: "Pune, Maharashtra",
      organizer: "Kisan Agro Foundation",
      category: "Workshop",
      price: "Free",
      tags: ["Workshop", "Training", "Farming"],
      views: 2450,
      likes: 178,
      comments: 56
    },
    {
      id: 10,
      title: "International Organic Expo 2024",
      excerpt: "Visit our stall at the biggest organic products exhibition in India...",
      content: "Meet our team, explore our product range, and get exclusive show discounts. Over 200 exhibitors from 30 countries.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format",
      date: "April 5-7, 2024",
      time: "9:00 AM - 7:00 PM",
      location: "Mumbai, India",
      organizer: "Organic Trade Association",
      category: "Exhibition",
      price: "Free Entry",
      tags: ["Expo", "Exhibition", "Networking"],
      views: 3120,
      likes: 234,
      comments: 89
    },
    {
      id: 11,
      title: "Webinar: Benefits of Organic Food",
      excerpt: "Expert discussion on how organic food impacts health and wellness...",
      content: "Join health experts for an informative webinar on nutritional value, impact on chronic diseases, and tips for incorporating organic foods into daily diet.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format",
      date: "April 2, 2024",
      time: "6:00 PM - 7:30 PM",
      location: "Online (Zoom)",
      organizer: "Kisan Agro Health Team",
      category: "Webinar",
      price: "Free",
      tags: ["Webinar", "Health", "Nutrition"],
      views: 1780,
      likes: 134,
      comments: 45
    },
    {
      id: 12,
      title: "Harvest Festival Celebration",
      excerpt: "Celebrate the harvest season with traditional music, food, and activities...",
      content: "Enjoy traditional music, organic food tasting, farming demonstrations, and cultural performances. Family-friendly event with activities for children.",
      image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=800&auto=format",
      date: "April 20, 2024",
      time: "10:00 AM - 8:00 PM",
      location: "Multiple Locations",
      organizer: "Kisan Agro Community",
      category: "Festival",
      price: "Free",
      tags: ["Festival", "Celebration", "Community"],
      views: 2890,
      likes: 198,
      comments: 67
    }
  ];

  // Media Coverage Data
  const mediaCoverage = [
    {
      id: 13,
      title: "CNN International Features Kisan Agro",
      excerpt: "Global news network highlights company's impact on organic farming in India...",
      content: "CNN International featured Kisan Agro in a special segment on sustainable agriculture, highlighting innovative approach to organic farming and positive impact on rural communities.",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format",
      date: "March 10, 2024",
      media: "CNN International",
      type: "TV Coverage",
      tags: ["TV Coverage", "International", "Feature"],
      views: 5670,
      likes: 345,
      comments: 89
    },
    {
      id: 14,
      title: "Times of India: Organic Excellence",
      excerpt: "Leading Indian newspaper publishes in-depth feature on company's 25-year journey...",
      content: "The Times of India published a comprehensive feature on Kisan Agro's 25-year journey in organic agriculture, covering growth, challenges, and vision for the future.",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format",
      date: "March 5, 2024",
      media: "Times of India",
      type: "Print Article",
      tags: ["Print Media", "Feature Story"],
      views: 2340,
      likes: 156,
      comments: 45
    },
    {
      id: 15,
      title: "BBC News: India's Organic Revolution",
      excerpt: "BBC covers the growing organic movement in India featuring Kisan Agro...",
      content: "BBC News featured Kisan Agro in a documentary about India's organic farming revolution, showcasing sustainable practices and farmer success stories.",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format",
      date: "February 28, 2024",
      media: "BBC News",
      type: "Documentary",
      tags: ["Documentary", "International", "Revolution"],
      views: 8900,
      likes: 567,
      comments: 123
    },
    {
      id: 16,
      title: "Economic Times: Export Success Story",
      excerpt: "Business daily highlights Kisan Agro's remarkable export growth story...",
      content: "The Economic Times published a detailed analysis of Kisan Agro's export success, discussing strategies and future expansion plans.",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format",
      date: "February 20, 2024",
      media: "Economic Times",
      type: "Business Feature",
      tags: ["Business", "Export", "Success"],
      views: 1890,
      likes: 112,
      comments: 34
    }
  ];

  // Get current items based on active tab
  const getCurrentItems = () => {
    switch(activeTab) {
      case 'press':
        return pressReleases;
      case 'events':
        return upcomingEvents;
      case 'media':
        return mediaCoverage;
      default:
        return latestNews;
    }
  };

  const currentItems = getCurrentItems();
  const filteredItems = currentItems.filter(item => {
    return item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const openModal = (item) => {
    setSelectedItem(item);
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
              <FaNewspaper className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Stay Updated</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              News & <span className="text-emerald-400">Events</span>
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Latest updates, press releases, upcoming events, and media coverage from Kisan Agro
            </p>
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search news, events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3 pl-12 border border-emerald-400 rounded-full text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
          <div className="flex justify-start md:justify-center gap-1 min-w-max">
            <button
              onClick={() => setActiveTab('latest')}
              className={`flex items-center gap-2 px-4 md:px-5 py-3 font-semibold transition-all duration-300 border-b-2 ${
                activeTab === 'latest'
                  ? 'border-emerald-600 text-emerald-600'
                  : 'border-transparent text-gray-500 hover:text-emerald-600'
              }`}
            >
              <FaNewspaper className="w-4 h-4" />
              <span className="text-sm md:text-base">Latest News</span>
            </button>
            <button
              onClick={() => setActiveTab('press')}
              className={`flex items-center gap-2 px-4 md:px-5 py-3 font-semibold transition-all duration-300 border-b-2 ${
                activeTab === 'press'
                  ? 'border-emerald-600 text-emerald-600'
                  : 'border-transparent text-gray-500 hover:text-emerald-600'
              }`}
            >
              <FaPrint className="w-4 h-4" />
              <span className="text-sm md:text-base">Press Releases</span>
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`flex items-center gap-2 px-4 md:px-5 py-3 font-semibold transition-all duration-300 border-b-2 ${
                activeTab === 'events'
                  ? 'border-emerald-600 text-emerald-600'
                  : 'border-transparent text-gray-500 hover:text-emerald-600'
              }`}
            >
              <FaCalendarAlt className="w-4 h-4" />
              <span className="text-sm md:text-base">Upcoming Events</span>
            </button>
            <button
              onClick={() => setActiveTab('media')}
              className={`flex items-center gap-2 px-4 md:px-5 py-3 font-semibold transition-all duration-300 border-b-2 ${
                activeTab === 'media'
                  ? 'border-emerald-600 text-emerald-600'
                  : 'border-transparent text-gray-500 hover:text-emerald-600'
              }`}
            >
              <FaVideo className="w-4 h-4" />
              <span className="text-sm md:text-base">Media Coverage</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        
        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-emerald-600">{filteredItems.length}</span> items
          </p>
        </div>

        {/* Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="space-y-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all overflow-hidden cursor-pointer flex flex-col md:flex-row ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => openModal(item)}
              >
                <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <div className="md:w-2/3 p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded-full">
                      {activeTab === 'press' ? 'Press Release' : (item.category || (activeTab === 'events' ? 'Event' : activeTab === 'media' ? 'Media' : 'News'))}
                    </span>
                    {item.featured && (
                      <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">Featured</span>
                    )}
                    {activeTab === 'events' && item.time && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full flex items-center gap-1">
                        <FaClock className="w-2 h-2" /> {item.time}
                      </span>
                    )}
                    {activeTab === 'media' && item.type && (
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full flex items-center gap-1">
                        {item.type === 'TV Coverage' ? <FaVideo className="w-2 h-2" /> : <FaImage className="w-2 h-2" />}
                        {item.type}
                      </span>
                    )}
                    {activeTab === 'press' && (
                      <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full flex items-center gap-1">
                        <FaFileAlt className="w-2 h-2" /> {item.category}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.excerpt}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><FaCalendarAlt className="w-3 h-3" /> {item.date}</span>
                    {activeTab === 'events' && item.location && (
                      <span className="flex items-center gap-1"><FaMapMarkerAlt className="w-3 h-3" /> {item.location}</span>
                    )}
                    {(activeTab === 'latest' || activeTab === 'press') && item.author && (
                      <span className="flex items-center gap-1"><FaUser className="w-3 h-3" /> {item.author}</span>
                    )}
                    {activeTab === 'media' && item.media && (
                      <span className="flex items-center gap-1"><FaVideo className="w-3 h-3" /> {item.media}</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span><FaEye className="inline mr-1" /> {item.views}</span>
                      <span><FaHeart className="inline mr-1" /> {item.likes}</span>
                      <span><FaComment className="inline mr-1" /> {item.comments}</span>
                    </div>
                    <span className="text-emerald-600 text-sm font-semibold flex items-center gap-1">
                      Read More <FaArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No items found</h3>
            <p className="text-gray-500">Try adjusting your search to find what you're looking for.</p>
          </div>
        )}

        {/* Load More */}
        {filteredItems.length > 6 && (
          <div className="text-center mt-10">
            <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition">
              Load More
            </button>
          </div>
        )}
      </div>

      {/* Subscribe Section */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">Subscribe to Our Newsletter</h2>
          <p className="text-gray-600 mb-6">Get the latest news and events delivered to your inbox</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Your email address" className="flex-1 px-4 py-2 rounded-lg border focus:outline-none focus:border-emerald-500" />
            <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedItem && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <button onClick={closeModal} className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 z-10">
                <FaTimes className="w-5 h-5" />
              </button>
              <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-64 object-cover rounded-t-2xl" />
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full">
                    {activeTab === 'press' ? 'Press Release' : (selectedItem.category || (activeTab === 'events' ? 'Event' : activeTab === 'media' ? 'Media Coverage' : 'News'))}
                  </span>
                  {selectedItem.featured && <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full">Featured</span>}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">{selectedItem.title}</h2>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6 pb-4 border-b">
                  <span><FaCalendarAlt className="inline mr-1" /> {selectedItem.date}</span>
                  {selectedItem.time && <span><FaClock className="inline mr-1" /> {selectedItem.time}</span>}
                  {selectedItem.location && <span><FaMapMarkerAlt className="inline mr-1" /> {selectedItem.location}</span>}
                  {selectedItem.author && <span><FaUser className="inline mr-1" /> {selectedItem.author}</span>}
                  {selectedItem.media && <span><FaVideo className="inline mr-1" /> {selectedItem.media}</span>}
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">{selectedItem.content}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedItem.tags?.map((tag, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">#{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-red-50 hover:text-red-500 transition">
                    <FaHeart /> Like ({selectedItem.likes})
                  </button>
                  <div className="flex gap-2">
                    <button className="p-2 bg-gray-100 rounded-full hover:bg-blue-600 hover:text-white transition"><FaShare className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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

export default NewsEvents;