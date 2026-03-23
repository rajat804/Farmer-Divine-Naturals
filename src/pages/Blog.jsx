import React, { useState, useEffect } from 'react';
import { 
  FaBlog, FaSearch, FaUser, FaCalendarAlt, FaTag, 
  FaClock, FaComment, FaShare, FaHeart, FaEye,
  FaArrowRight, FaFacebook, FaTwitter, FaLinkedin,
  FaWhatsapp, FaEnvelope, FaTimes, FaQuoteLeft
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Blog = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [likedPosts, setLikedPosts] = useState([]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Blog Data
  const blogs = [
    {
      id: 1,
      title: "10 Amazing Benefits of Organic Farming",
      excerpt: "Discover how organic farming practices can improve soil health, reduce environmental impact, and provide healthier food options...",
      content: "Organic farming is more than just a trend—it's a sustainable approach to agriculture that benefits both people and the planet. From improving soil fertility to reducing chemical runoff, organic farming practices have numerous advantages. In this comprehensive guide, we explore the top 10 benefits of choosing organic farming methods and how they contribute to a healthier ecosystem. Learn about the impact on biodiversity, water conservation, and the nutritional value of organically grown produce.",
      image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format",
      author: "Dr. Rajesh Sharma",
      authorImage: "https://randomuser.me/api/portraits/men/1.jpg",
      date: "March 15, 2024",
      readTime: "8 min read",
      category: "Farming Tips",
      tags: ["Organic Farming", "Sustainability", "Agriculture"],
      comments: 24,
      views: 1250,
      likes: 89,
      featured: true
    },
    {
      id: 2,
      title: "How to Start Your Own Organic Kitchen Garden",
      excerpt: "A step-by-step guide to creating a thriving organic garden in your backyard or balcony...",
      content: "Starting your own organic kitchen garden is easier than you think! Whether you have a spacious backyard or a small balcony, you can grow fresh, organic vegetables and herbs at home. This guide covers everything from soil preparation to choosing the right seeds, natural pest control methods, and harvesting tips. Learn how to create a sustainable garden that provides fresh produce year-round while reducing your carbon footprint.",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&auto=format",
      author: "Priya Patel",
      authorImage: "https://randomuser.me/api/portraits/women/1.jpg",
      date: "March 12, 2024",
      readTime: "6 min read",
      category: "Gardening",
      tags: ["Kitchen Garden", "Home Gardening", "Organic"],
      comments: 42,
      views: 2100,
      likes: 156,
      featured: false
    },
    {
      id: 3,
      title: "Understanding Organic Certification Process",
      excerpt: "Everything you need to know about getting your products certified organic...",
      content: "Organic certification can seem complex, but understanding the process is crucial for farmers and producers. This article breaks down the certification process step by step, including documentation requirements, inspection procedures, and ongoing compliance. We also discuss the different certification bodies and what to expect during the audit process. Whether you're a small farmer or a large producer, this guide will help you navigate the certification journey.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format",
      author: "Amit Kumar",
      authorImage: "https://randomuser.me/api/portraits/men/2.jpg",
      date: "March 10, 2024",
      readTime: "10 min read",
      category: "Certification",
      tags: ["Certification", "Organic Standards", "Quality"],
      comments: 18,
      views: 980,
      likes: 67,
      featured: true
    },
    {
      id: 4,
      title: "Health Benefits of Organic Spices",
      excerpt: "Discover why organic spices are better for your health and how to use them...",
      content: "Spices are not just for flavor—they're packed with health benefits! Organic spices are grown without synthetic pesticides and fertilizers, making them more potent and healthier. Learn about the medicinal properties of common spices like turmeric, cumin, coriander, and black pepper. We also share tips on how to store spices properly and incorporate them into your daily diet for maximum health benefits.",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&auto=format",
      author: "Dr. Meera Gupta",
      authorImage: "https://randomuser.me/api/portraits/women/2.jpg",
      date: "March 8, 2024",
      readTime: "7 min read",
      category: "Health & Nutrition",
      tags: ["Spices", "Health", "Nutrition"],
      comments: 35,
      views: 1670,
      likes: 112,
      featured: false
    },
    {
      id: 5,
      title: "Sustainable Agriculture Practices",
      excerpt: "Learn about modern sustainable farming techniques that protect our planet...",
      content: "Sustainable agriculture is the future of farming. This article explores various sustainable practices including crop rotation, cover cropping, integrated pest management, and water conservation techniques. We also discuss how these practices contribute to climate change mitigation and why they're essential for food security. Real-world examples from successful sustainable farms are included to inspire and educate.",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&auto=format",
      author: "Vikram Singh",
      authorImage: "https://randomuser.me/api/portraits/men/3.jpg",
      date: "March 5, 2024",
      readTime: "9 min read",
      category: "Sustainability",
      tags: ["Sustainability", "Environment", "Farming"],
      comments: 29,
      views: 1430,
      likes: 98,
      featured: false
    },
    {
      id: 6,
      title: "Seasonal Organic Vegetables Guide",
      excerpt: "What to plant and when for a successful organic vegetable garden...",
      content: "Timing is everything in gardening! This comprehensive seasonal guide helps you understand what vegetables to plant in each season for optimal growth. Learn about spring planting, summer crops, fall harvest, and winter gardening tips. We also cover companion planting techniques and how to extend your growing season using simple methods. Perfect for beginners and experienced gardeners alike.",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&auto=format",
      author: "Neha Sharma",
      authorImage: "https://randomuser.me/api/portraits/women/3.jpg",
      date: "March 3, 2024",
      readTime: "8 min read",
      category: "Gardening",
      tags: ["Seasonal", "Vegetables", "Gardening"],
      comments: 45,
      views: 1890,
      likes: 134,
      featured: true
    },
    {
      id: 7,
      title: "Organic vs Conventional: Which is Better?",
      excerpt: "A detailed comparison of organic and conventional farming methods...",
      content: "The debate between organic and conventional farming continues. This article provides an unbiased comparison of both methods, examining factors like nutritional value, environmental impact, cost, and yield. We look at scientific studies and expert opinions to help you make informed decisions about the food you eat. Discover the pros and cons of each approach and what matters most for your health and the environment.",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format",
      author: "Dr. Sanjay Verma",
      authorImage: "https://randomuser.me/api/portraits/men/4.jpg",
      date: "February 28, 2024",
      readTime: "12 min read",
      category: "Education",
      tags: ["Comparison", "Organic", "Conventional"],
      comments: 56,
      views: 2450,
      likes: 178,
      featured: false
    },
    {
      id: 8,
      title: "Tips for Organic Grain Storage",
      excerpt: "Keep your organic grains fresh longer with these storage tips...",
      content: "Proper storage is essential for maintaining the quality of organic grains. Learn about the best containers, optimal temperature and humidity levels, and natural pest prevention methods. We also discuss how to identify spoilage and extend shelf life without using chemicals. These tips will help you preserve the nutritional value of your grains and reduce food waste.",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&auto=format",
      author: "Suresh Verma",
      authorImage: "https://randomuser.me/api/portraits/men/5.jpg",
      date: "February 25, 2024",
      readTime: "6 min read",
      category: "Storage Tips",
      tags: ["Storage", "Grains", "Preservation"],
      comments: 22,
      views: 890,
      likes: 54,
      featured: false
    }
  ];

  // Categories
  const categories = [
    { id: 'all', name: 'All Posts', count: blogs.length },
    { id: 'Farming Tips', name: 'Farming Tips', count: blogs.filter(b => b.category === 'Farming Tips').length },
    { id: 'Gardening', name: 'Gardening', count: blogs.filter(b => b.category === 'Gardening').length },
    { id: 'Health & Nutrition', name: 'Health & Nutrition', count: blogs.filter(b => b.category === 'Health & Nutrition').length },
    { id: 'Sustainability', name: 'Sustainability', count: blogs.filter(b => b.category === 'Sustainability').length },
    { id: 'Certification', name: 'Certification', count: blogs.filter(b => b.category === 'Certification').length }
  ];

  // Recent Posts
  const recentPosts = [...blogs].slice(0, 4);

  // Filter blogs
  const filteredBlogs = blogs.filter(blog => {
    const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          blog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredBlogs = filteredBlogs.filter(blog => blog.featured);
  const regularBlogs = filteredBlogs.filter(blog => !blog.featured);

  const handleLike = (id) => {
    if (likedPosts.includes(id)) {
      setLikedPosts(likedPosts.filter(postId => postId !== id));
    } else {
      setLikedPosts([...likedPosts, id]);
    }
  };

  const openBlogModal = (blog) => {
    setSelectedBlog(blog);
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
              <FaBlog className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Our Blog</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Insights & <span className="text-emerald-400">Stories</span>
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Discover expert insights, farming tips, and stories from the world of organic agriculture
            </p>
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3 pl-12 border border-emerald-400 rounded-full text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="lg:w-1/3 xl:w-1/4 order-2 lg:order-1">
            <div className="sticky top-24 space-y-6">
              
              {/* Categories */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-emerald-50 text-emerald-600 font-semibold'
                          : 'hover:bg-gray-50 text-gray-600'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-sm text-gray-400">({cat.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Posts */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Posts</h3>
                <div className="space-y-4">
                  {recentPosts.map((post) => (
                    <div key={post.id} className="flex gap-3 group cursor-pointer" onClick={() => openBlogModal(post)}>
                      <img src={post.image} alt={post.title} className="w-16 h-16 rounded-lg object-cover" />
                      <div>
                        <h4 className="font-semibold text-gray-800 text-sm group-hover:text-emerald-600 transition line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Tags */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {['Organic', 'Farming', 'Gardening', 'Sustainability', 'Health', 'Spices', 'Grains', 'Certification'].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-emerald-100 hover:text-emerald-600 transition cursor-pointer">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Subscribe to Newsletter</h3>
                <p className="text-sm text-gray-600 mb-4">Get the latest posts delivered to your inbox</p>
                <input type="email" placeholder="Your email" className="w-full px-4 py-2 rounded-lg mb-3 border focus:outline-none focus:border-emerald-500" />
                <button className="w-full bg-emerald-600 text-white py-2 rounded-lg font-semibold hover:bg-emerald-700 transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-2/3 xl:w-3/4 order-1 lg:order-2">
            
            {/* Featured Posts */}
            {featuredBlogs.length > 0 && selectedCategory === 'all' && !searchTerm && (
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Posts</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {featuredBlogs.slice(0, 2).map((blog) => (
                    <div
                      key={blog.id}
                      className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all overflow-hidden cursor-pointer"
                      onClick={() => openBlogModal(blog)}
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                        <div className="absolute top-3 left-3">
                          <span className="bg-emerald-600 text-white text-xs px-2 py-1 rounded-full">Featured</span>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                          <span className="flex items-center gap-1"><FaUser className="w-3 h-3" /> {blog.author}</span>
                          <span className="flex items-center gap-1"><FaCalendarAlt className="w-3 h-3" /> {blog.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition line-clamp-2">
                          {blog.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{blog.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span><FaClock className="w-3 h-3 inline mr-1" />{blog.readTime}</span>
                            <span><FaComment className="w-3 h-3 inline mr-1" />{blog.comments}</span>
                          </div>
                          <span className="text-emerald-600 text-sm font-semibold flex items-center gap-1">
                            Read More <FaArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* All Posts Grid */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {searchTerm ? 'Search Results' : 'Latest Articles'}
              </h2>
              {filteredBlogs.length > 0 ? (
                <div className="space-y-6">
                  {regularBlogs.map((blog, index) => (
                    <div
                      key={blog.id}
                      className={`group bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden cursor-pointer flex flex-col md:flex-row ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                      onClick={() => openBlogModal(blog)}
                    >
                      <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                      </div>
                      <div className="md:w-2/3 p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded-full">{blog.category}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition line-clamp-1">
                          {blog.title}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                          <span className="flex items-center gap-1"><FaUser className="w-3 h-3" /> {blog.author}</span>
                          <span className="flex items-center gap-1"><FaCalendarAlt className="w-3 h-3" /> {blog.date}</span>
                          <span className="flex items-center gap-1"><FaClock className="w-3 h-3" /> {blog.readTime}</span>
                        </div>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{blog.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleLike(blog.id); }}
                              className={`flex items-center gap-1 text-sm transition ${likedPosts.includes(blog.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                            >
                              <FaHeart className="w-4 h-4" /> {blog.likes + (likedPosts.includes(blog.id) ? 1 : 0)}
                            </button>
                            <span className="flex items-center gap-1 text-gray-400 text-sm"><FaEye className="w-4 h-4" /> {blog.views}</span>
                            <span className="flex items-center gap-1 text-gray-400 text-sm"><FaComment className="w-4 h-4" /> {blog.comments}</span>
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
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No articles found</h3>
                  <p className="text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
                </div>
              )}
            </div>

            {/* Load More */}
            {filteredBlogs.length > 6 && (
              <div className="text-center mt-10">
                <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition">
                  Load More Articles
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Blog Modal */}
      {showModal && selectedBlog && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <button onClick={closeModal} className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 z-10">
                <FaTimes className="w-5 h-5" />
              </button>
              <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-64 object-cover rounded-t-2xl" />
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full">{selectedBlog.category}</span>
                  {selectedBlog.featured && <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full">Featured</span>}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">{selectedBlog.title}</h2>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6 pb-4 border-b">
                  <span className="flex items-center gap-2"><img src={selectedBlog.authorImage} alt="" className="w-8 h-8 rounded-full" /> {selectedBlog.author}</span>
                  <span><FaCalendarAlt className="inline mr-1" /> {selectedBlog.date}</span>
                  <span><FaClock className="inline mr-1" /> {selectedBlog.readTime}</span>
                  <span><FaEye className="inline mr-1" /> {selectedBlog.views} views</span>
                </div>
                <div className="prose max-w-none">
                  <p className="text-gray-600 leading-relaxed mb-4">{selectedBlog.content}</p>
                  <div className="bg-gray-50 p-4 rounded-lg my-4">
                    <FaQuoteLeft className="w-6 h-6 text-emerald-400 mb-2" />
                    <p className="text-gray-700 italic">"Organic farming is not just about growing food; it's about nurturing the earth for future generations."</p>
                  </div>
                  <div className="flex flex-wrap gap-2 my-4">
                    {selectedBlog.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">#{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t">
                  <button onClick={() => handleLike(selectedBlog.id)} className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${likedPosts.includes(selectedBlog.id) ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'}`}>
                    <FaHeart className="w-4 h-4" /> Like ({selectedBlog.likes + (likedPosts.includes(selectedBlog.id) ? 1 : 0)})
                  </button>
                  <div className="flex gap-2">
                    <button className="p-2 bg-gray-100 rounded-full hover:bg-blue-600 hover:text-white transition"><FaFacebook className="w-4 h-4" /></button>
                    <button className="p-2 bg-gray-100 rounded-full hover:bg-sky-500 hover:text-white transition"><FaTwitter className="w-4 h-4" /></button>
                    <button className="p-2 bg-gray-100 rounded-full hover:bg-green-600 hover:text-white transition"><FaWhatsapp className="w-4 h-4" /></button>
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

export default Blog;