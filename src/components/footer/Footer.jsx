import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaLinkedin,
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
  FaLeaf, FaSeedling, FaArrowRight, FaCcVisa, FaCcMastercard,
  FaCcPaypal, FaCcAmex, FaTruck, FaShieldAlt, FaUndo
} from 'react-icons/fa';
import { assets } from '../../assets/assets';
const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Quick Links
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Infrastructure', path: '/infrastructure' },
    { name: 'Certificates', path: '/certificates' },
    { name: 'News & Events', path: '/news-events' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' }
  ];

  // Products Links
  const productLinks = [
    { name: 'Organic Seeds', path: '/products/seeds' },
    { name: 'Organic Grains', path: '/products/grains' },
    { name: 'Organic Spices', path: '/products/spices' },
    { name: 'Organic Herbs', path: '/products/herbs' },
    { name: 'Conventional Products', path: '/products/conventional' }
  ];

  // Support Links
  const supportLinks = [
    { name: 'FAQs', path: '/faqs' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'Shipping Policy', path: '/shipping-policy' },
    { name: 'Return Policy', path: '/return-policy' },
    { name: 'Track Order', path: '/track-order' }
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Column 1 - About & Contact */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaSeedling className="w-8 h-8 text-emerald-500" />
              <div className="flex items-center">
                <img
                  src={assets.logo}
                  alt="Company Logo"
                  className="h-15 w-auto sm:h-10 md:h-20 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </div>
            
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Your trusted partner in organic agriculture, delivering premium quality 
              organic seeds, grains, spices, and herbs since 1998.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <FaMapMarkerAlt className="w-4 h-4 text-emerald-500 mt-0.5" />
                <span className="text-sm text-gray-400">
                  123, Agri Complex, Pune, Maharashtra, India - 411001
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FaPhone className="w-4 h-4 text-emerald-500" />
                <a href="tel:+919876543210" className="text-sm text-gray-400 hover:text-emerald-500 transition">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="w-4 h-4 text-emerald-500" />
                <a href="mailto:sales@viralspices.com" className="text-sm text-gray-400 hover:text-emerald-500 transition">
                  sales@viralspices.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <FaClock className="w-4 h-4 text-emerald-500" />
                <span className="text-sm text-gray-400">Mon-Sat: 9:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
          
          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-emerald-500 transition flex items-center gap-1 group"
                  >
                    <FaArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                    <span className="group-hover:translate-x-1 transition">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3 - Products & Support */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Our Products</h4>
            <ul className="space-y-2">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-emerald-500 transition flex items-center gap-1 group"
                  >
                    <FaLeaf className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                    <span className="group-hover:translate-x-1 transition">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
            
            <h4 className="text-lg font-semibold text-white mt-6 mb-4">Support</h4>
            <ul className="space-y-2">
              {supportLinks.slice(0, 3).map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-emerald-500 transition flex items-center gap-1 group"
                  >
                    <FaShieldAlt className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                    <span className="group-hover:translate-x-1 transition">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 4 - Newsletter & Social */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-3">
              Subscribe to get special offers and updates
            </p>
            
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-gray-800 text-white text-sm px-4 py-2 rounded-lg border border-gray-700 focus:border-emerald-500 focus:outline-none transition"
              />
              <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition flex items-center justify-center gap-2">
                <span>Subscribe</span>
                <FaArrowRight className="w-3 h-3" />
              </button>
            </div>
            
            {/* Social Links */}
            <h4 className="text-lg font-semibold text-white mt-6 mb-3">Follow Us</h4>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-emerald-600 hover:text-white transition group">
                <FaFacebook className="w-4 h-4" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-emerald-600 hover:text-white transition group">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-emerald-600 hover:text-white transition group">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-emerald-600 hover:text-white transition group">
                <FaYoutube className="w-4 h-4" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-emerald-600 hover:text-white transition group">
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        {/* Features Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-8 border-t border-gray-800">
          <div className="flex items-center gap-3">
            <FaTruck className="w-8 h-8 text-emerald-500" />
            <div>
              <p className="text-white font-semibold text-sm">Free Shipping</p>
              <p className="text-xs text-gray-400">On orders above $50</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaLeaf className="w-8 h-8 text-emerald-500" />
            <div>
              <p className="text-white font-semibold text-sm">100% Organic</p>
              <p className="text-xs text-gray-400">Certified products</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaUndo className="w-8 h-8 text-emerald-500" />
            <div>
              <p className="text-white font-semibold text-sm">Easy Returns</p>
              <p className="text-xs text-gray-400">30 days return policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaShieldAlt className="w-8 h-8 text-emerald-500" />
            <div>
              <p className="text-white font-semibold text-sm">Secure Payment</p>
              <p className="text-xs text-gray-400">100% secure transactions</p>
            </div>
          </div>
        </div>
        
        {/* Payment Methods & Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-gray-800">
          <div className="flex gap-3 mb-4 sm:mb-0">
            <FaCcVisa className="w-8 h-8 text-gray-500" />
            <FaCcMastercard className="w-8 h-8 text-gray-500" />
            <FaCcPaypal className="w-8 h-8 text-gray-500" />
            <FaCcAmex className="w-8 h-8 text-gray-500" />
          </div>
          
          <div className="text-center">
            <p className="text-xs text-gray-500">
              © {currentYear} Kisan Agro. All rights reserved. | Designed with ❤️ for organic living
            </p>
          </div>
          
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link to="/privacy-policy" className="text-xs text-gray-500 hover:text-emerald-500 transition">
              Privacy
            </Link>
            <Link to="/terms" className="text-xs text-gray-500 hover:text-emerald-500 transition">
              Terms
            </Link>
            <Link to="/sitemap" className="text-xs text-gray-500 hover:text-emerald-500 transition">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
      {/* Scroll to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-emerald-600 text-white p-3 rounded-full shadow-lg hover:bg-emerald-700 transition-all hover:scale-110 z-40"
      >
        <FaArrowRight className="w-5 h-5 rotate-[-90deg]" />
      </button>
    </footer>
  );
};

export default Footer;