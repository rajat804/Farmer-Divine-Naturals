import React, { useState, useEffect } from 'react';
import { 
  FaQuestionCircle, FaSearch, FaChevronDown, FaChevronUp,
  FaShoppingCart, FaTruck, FaUndo, FaCreditCard,
  FaLeaf, FaCertificate, FaUser, FaEnvelope,
  FaPhone, FaGlobe, FaStar, FaHeart, FaArrowRight
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openFaqs, setOpenFaqs] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // FAQ Categories
  const categories = [
    { id: 'all', name: 'All Questions', icon: <FaQuestionCircle className="w-4 h-4" />, count: 24 },
    { id: 'orders', name: 'Orders & Payments', icon: <FaShoppingCart className="w-4 h-4" />, count: 6 },
    { id: 'shipping', name: 'Shipping & Delivery', icon: <FaTruck className="w-4 h-4" />, count: 5 },
    { id: 'returns', name: 'Returns & Refunds', icon: <FaUndo className="w-4 h-4" />, count: 4 },
    { id: 'products', name: 'Products', icon: <FaLeaf className="w-4 h-4" />, count: 5 },
    { id: 'certification', name: 'Certification', icon: <FaCertificate className="w-4 h-4" />, count: 4 }
  ];

  // FAQ Data
  const faqs = [
    // Orders & Payments
    {
      id: 1,
      category: 'orders',
      question: 'How can I place an order?',
      answer: 'You can place an order through our website by browsing products, adding them to cart, and proceeding to checkout. You can also contact our sales team directly via phone or email for assistance with bulk orders.'
    },
    {
      id: 2,
      category: 'orders',
      question: 'What payment methods do you accept?',
      answer: 'We accept various payment methods including credit/debit cards (Visa, MasterCard, American Express), net banking, UPI, PayPal, and bank transfers. All payments are processed securely.'
    },
    {
      id: 3,
      category: 'orders',
      question: 'Is it safe to use my credit card on your website?',
      answer: 'Yes, we use industry-standard SSL encryption to protect your personal and payment information. All transactions are processed through secure payment gateways.'
    },
    {
      id: 4,
      category: 'orders',
      question: 'Can I modify or cancel my order after placing it?',
      answer: 'Orders can be modified or cancelled within 2 hours of placement. Please contact our customer support immediately for any changes to your order.'
    },
    {
      id: 5,
      category: 'orders',
      question: 'Do you offer bulk order discounts?',
      answer: 'Yes, we offer special pricing for bulk orders. Please contact our sales team at sales@viralspices.com for a customized quote.'
    },
    {
      id: 6,
      category: 'orders',
      question: 'How do I track my order?',
      answer: 'Once your order is shipped, you will receive a tracking number via email. You can track your order on our website under "Track Order" section.'
    },

    // Shipping & Delivery
    {
      id: 7,
      category: 'shipping',
      question: 'What are the shipping charges?',
      answer: 'We offer free shipping on orders above $50. For orders below $50, shipping charges are calculated based on your location and order weight at checkout.'
    },
    {
      id: 8,
      category: 'shipping',
      question: 'How long does delivery take?',
      answer: 'Domestic orders typically take 3-7 business days. International orders take 7-14 business days depending on the destination country and customs clearance.'
    },
    {
      id: 9,
      category: 'shipping',
      question: 'Do you ship internationally?',
      answer: 'Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by destination. You can check shipping availability during checkout.'
    },
    {
      id: 10,
      category: 'shipping',
      question: 'What if my package is lost or damaged?',
      answer: 'If your package is lost or damaged during transit, please contact our customer support within 7 days of delivery. We will arrange a replacement or refund.'
    },
    {
      id: 11,
      category: 'shipping',
      question: 'Do you offer express shipping?',
      answer: 'Yes, express shipping options are available at checkout for faster delivery. Additional charges apply for express shipping.'
    },

    // Returns & Refunds
    {
      id: 12,
      category: 'returns',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy on all products. If you are not satisfied with your purchase, you can return the product within 30 days of delivery for a full refund.'
    },
    {
      id: 13,
      category: 'returns',
      question: 'How do I initiate a return?',
      answer: 'To initiate a return, log into your account, go to Orders, select the product you wish to return, and follow the return instructions. You can also contact our customer support.'
    },
    {
      id: 14,
      category: 'returns',
      question: 'How long does it take to process a refund?',
      answer: 'Refunds are processed within 7-10 business days after we receive and inspect the returned product. The refund will be credited to your original payment method.'
    },
    {
      id: 15,
      category: 'returns',
      question: 'Are there any items that cannot be returned?',
      answer: 'Perishable items like fresh spices and opened food products cannot be returned due to health and safety regulations. Please check product descriptions for details.'
    },

    // Products
    {
      id: 16,
      category: 'products',
      question: 'Are all your products organic?',
      answer: 'We offer both organic and conventional products. All organic products are clearly labeled and certified by recognized organic certification bodies like USDA, EU Organic, etc.'
    },
    {
      id: 17,
      category: 'products',
      question: 'Where do you source your products from?',
      answer: 'We source our products directly from certified organic farmers across India. We work with over 1000 partner farmers who follow sustainable farming practices.'
    },
    {
      id: 18,
      category: 'products',
      question: 'Are your products gluten-free?',
      answer: 'Many of our products are naturally gluten-free. Please check product descriptions or contact us for specific dietary requirements.'
    },
    {
      id: 19,
      category: 'products',
      question: 'What is the shelf life of your products?',
      answer: 'Most of our products have a shelf life of 12-24 months when stored properly in a cool, dry place. Specific expiry dates are printed on each product package.'
    },
    {
      id: 20,
      category: 'products',
      question: 'Do you offer samples?',
      answer: 'Yes, we offer sample packs for bulk orders. Please contact our sales team for sample requests and bulk pricing.'
    },

    // Certification
    {
      id: 21,
      category: 'certification',
      question: 'What certifications do your products have?',
      answer: 'Our organic products are certified by USDA Organic, EU Organic, India Organic, and other international certification bodies. We also have BRC, Sedex, ISO 22000, and Fair Trade certifications.'
    },
    {
      id: 22,
      category: 'certification',
      question: 'How can I verify your organic certification?',
      answer: 'You can view our certificates on our Certificates page. All certificates are authentic and verified by respective certification bodies. You can also request copies via email.'
    },
    {
      id: 23,
      category: 'certification',
      question: 'Are your products Halal/Kosher certified?',
      answer: 'Yes, we have both Halal and Kosher certifications for select products. Please check product details or contact us for specific certification information.'
    },
    {
      id: 24,
      category: 'certification',
      question: 'What is the validity of your certifications?',
      answer: 'All our certifications are current and regularly renewed. We undergo annual audits to maintain our certifications and ensure continued compliance with standards.'
    }
  ];

  // Filter FAQs based on search and category
  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = searchTerm === '' || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Toggle FAQ open/close
  const toggleFaq = (id) => {
    setOpenFaqs(prev => 
      prev.includes(id) ? prev.filter(faqId => faqId !== id) : [...prev, id]
    );
  };

  // Get category count
  const getCategoryCount = (categoryId) => {
    if (categoryId === 'all') return filteredFaqs.length;
    return faqs.filter(f => f.category === categoryId).length;
  };

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-emerald-800 to-teal-800 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaQuestionCircle className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Got Questions?</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Frequently Asked <span className="text-emerald-400">Questions</span>
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Find answers to common questions about our products, orders, shipping, and more
            </p>
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search your question..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3 pl-12 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar - Categories */}
          <div className="lg:w-1/4">
            <div className="sticky top-24 bg-white rounded-xl shadow-md p-4">
              <h3 className="text-lg font-bold text-gray-800 mb-3 px-2">Categories</h3>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-300 ${
                      activeCategory === cat.id
                        ? 'bg-emerald-50 text-emerald-600 font-semibold'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {cat.icon}
                      <span className="text-sm">{cat.name}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      activeCategory === cat.id ? 'bg-emerald-200 text-emerald-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {getCategoryCount(cat.id)}
                    </span>
                  </button>
                ))}
              </div>

              {/* Help Contact */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="bg-emerald-50 rounded-lg p-4 text-center">
                  <FaHeart className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800 mb-1">Still have questions?</h4>
                  <p className="text-xs text-gray-500 mb-3">We're here to help you</p>
                  <Link to="/contact" className="inline-flex items-center gap-1 text-emerald-600 text-sm font-semibold hover:gap-2 transition">
                    Contact Support <FaArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:w-3/4">
            {filteredFaqs.length > 0 ? (
              <div className="space-y-4">
                {filteredFaqs.map((faq, index) => (
                  <div
                    key={faq.id}
                    className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start gap-3 pr-4">
                        <div className="mt-0.5">
                          <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                            <FaQuestionCircle className="w-3 h-3 text-emerald-600" />
                          </div>
                        </div>
                        <span className="font-semibold text-gray-800">{faq.question}</span>
                      </div>
                      <div className="flex-shrink-0">
                        {openFaqs.includes(faq.id) ? (
                          <FaChevronUp className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <FaChevronDown className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                    </button>
                    
                    <div className={`overflow-hidden transition-all duration-300 ${
                      openFaqs.includes(faq.id) ? 'max-h-96' : 'max-h-0'
                    }`}>
                      <div className="p-5 pt-0 pl-11 pr-5 pb-5 border-t border-gray-100">
                        <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-xl">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No questions found</h3>
                <p className="text-gray-500">Try adjusting your search to find what you're looking for.</p>
              </div>
            )}

            {/* Still Need Help */}
            {filteredFaqs.length > 0 && (
              <div className="mt-10 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Still Need Help?</h3>
                <p className="text-gray-600 mb-4">Our support team is available 24/7 to assist you</p>
                <div className="flex flex-wrap justify-center gap-3">
                  <a href="tel:+919876543210" className="inline-flex items-center gap-2 bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-700 transition">
                    <FaPhone className="w-3 h-3" /> Call Us
                  </a>
                  <a href="mailto:support@viralspices.com" className="inline-flex items-center gap-2 border border-emerald-600 text-emerald-600 px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-50 transition">
                    <FaEnvelope className="w-3 h-3" /> Email Us
                  </a>
                  <Link to="/contact" className="inline-flex items-center gap-2 border border-emerald-600 text-emerald-600 px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-50 transition">
                    <FaUser className="w-3 h-3" /> Contact Form
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Helpful Resources */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Helpful Resources</h2>
            <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/shipping-policy" className="bg-white rounded-xl p-5 text-center shadow-md hover:shadow-lg transition hover:-translate-y-1">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaTruck className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Shipping Policy</h3>
              <p className="text-xs text-gray-500">Learn about our shipping options</p>
            </Link>
            <Link to="/return-policy" className="bg-white rounded-xl p-5 text-center shadow-md hover:shadow-lg transition hover:-translate-y-1">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaUndo className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Return Policy</h3>
              <p className="text-xs text-gray-500">Easy returns and refunds</p>
            </Link>
            <Link to="/privacy-policy" className="bg-white rounded-xl p-5 text-center shadow-md hover:shadow-lg transition hover:-translate-y-1">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaCreditCard className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Privacy Policy</h3>
              <p className="text-xs text-gray-500">How we protect your data</p>
            </Link>
            <Link to="/terms" className="bg-white rounded-xl p-5 text-center shadow-md hover:shadow-lg transition hover:-translate-y-1">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaGlobe className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Terms & Conditions</h3>
              <p className="text-xs text-gray-500">Our terms of service</p>
            </Link>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Can't find what you're looking for?</h2>
          <p className="text-lg mb-4">Our customer support team is ready to help you</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-emerald-700 px-6 py-2 rounded-full font-semibold hover:bg-emerald-50 transition transform hover:scale-105">
            Contact Us <FaArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;