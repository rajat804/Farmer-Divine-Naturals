import React, { useState, useEffect } from 'react';
import { 
  FaFileContract, FaGavel, FaShoppingCart, FaTruck,
  FaCreditCard, FaUndo, FaUserCheck, FaGlobe,
  FaCheckCircle, FaArrowRight, FaShieldAlt, FaLock,
  FaBalanceScale, FaClipboardList, FaPhone, FaEnvelope,
  FaExclamationTriangle, FaHandshake
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const TermsConditions = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('acceptance');
  const [agreeChecked, setAgreeChecked] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Sections data
  const sections = [
    { id: 'acceptance', title: 'Acceptance of Terms', icon: <FaFileContract className="w-4 h-4" /> },
    { id: 'products', title: 'Products & Pricing', icon: <FaShoppingCart className="w-4 h-4" /> },
    { id: 'orders', title: 'Orders & Payments', icon: <FaCreditCard className="w-4 h-4" /> },
    { id: 'shipping', title: 'Shipping & Delivery', icon: <FaTruck className="w-4 h-4" /> },
    { id: 'returns', title: 'Returns & Refunds', icon: <FaUndo className="w-4 h-4" /> },
    { id: 'account', title: 'Account Registration', icon: <FaUserCheck className="w-4 h-4" /> },
    { id: 'privacy', title: 'Privacy & Security', icon: <FaLock className="w-4 h-4" /> },
    { id: 'liability', title: 'Limitation of Liability', icon: <FaBalanceScale className="w-4 h-4" /> },
    { id: 'governing', title: 'Governing Law', icon: <FaGavel className="w-4 h-4" /> },
    { id: 'contact', title: 'Contact Us', icon: <FaEnvelope className="w-4 h-4" /> }
  ];

  const lastUpdated = "March 24, 2024";
  const effectiveDate = "March 24, 2024";

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-emerald-800 to-teal-800 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaGavel className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Legal Information</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Terms & <span className="text-emerald-400">Conditions</span>
            </h1>
            <p className="text-lg text-gray-200 mb-4">
              Please read these terms carefully before using our website or purchasing our products
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                <FaFileContract className="w-4 h-4" />
                <span>Last Updated: {lastUpdated}</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                <FaClipboardList className="w-4 h-4" />
                <span>Effective: {effectiveDate}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="sticky top-24 bg-white rounded-xl shadow-md p-4">
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b">Quick Navigation</h3>
              <nav className="space-y-1 max-h-[60vh] overflow-y-auto">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => {
                      setActiveSection(section.id);
                      document.getElementById(section.id).scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-300 ${
                      activeSection === section.id
                        ? 'bg-emerald-50 text-emerald-600 font-semibold'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {section.icon}
                    <span>{section.title}</span>
                  </button>
                ))}
              </nav>

              {/* Agreement Checkbox */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeChecked}
                    onChange={(e) => setAgreeChecked(e.target.checked)}
                    className="mt-0.5 w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                  />
                  <span className="text-xs text-gray-600">
                    I have read and agree to the Terms & Conditions
                  </span>
                </label>
              </div>

              {/* Download Button */}
              <button className="mt-4 w-full bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition flex items-center justify-center gap-2">
                <FaFileContract className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>

          {/* Terms Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
              
              {/* Acceptance of Terms */}
              <section id="acceptance" className="mb-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaFileContract className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">1. Acceptance of Terms</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    By accessing or using the Kisan Agro website, purchasing our products, or engaging with our services, 
                    you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, 
                    you may not use our website or services.
                  </p>
                  <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
                    <p className="text-sm text-amber-800 flex items-start gap-2">
                      <FaExclamationTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>These terms constitute a legally binding agreement between you and Kisan Agro.</span>
                    </p>
                  </div>
                </div>
              </section>

              {/* Products & Pricing */}
              <section id="products" className="mb-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaShoppingCart className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">2. Products & Pricing</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    All products displayed on our website are subject to availability. We reserve the right to modify or 
                    discontinue any product without prior notice. Prices are subject to change without notice.
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Product descriptions are accurate to the best of our knowledge</li>
                    <li>Images are for illustration purposes only</li>
                    <li>Weights and measurements are approximate</li>
                    <li>All prices are in USD unless otherwise specified</li>
                  </ul>
                </div>
              </section>

              {/* Orders & Payments */}
              <section id="orders" className="mb-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaCreditCard className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">3. Orders & Payments</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    By placing an order, you agree to provide accurate and complete information. We reserve the right to 
                    refuse or cancel any order for any reason including product availability, pricing errors, or suspected fraud.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 mt-3">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="font-semibold text-gray-800 text-sm">Accepted Payment Methods:</p>
                      <ul className="text-xs text-gray-600 mt-1 space-y-1">
                        <li>• Credit/Debit Cards (Visa, MasterCard, Amex)</li>
                        <li>• Net Banking & UPI</li>
                        <li>• PayPal</li>
                        <li>• Bank Transfer</li>
                      </ul>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="font-semibold text-gray-800 text-sm">Order Confirmation:</p>
                      <ul className="text-xs text-gray-600 mt-1 space-y-1">
                        <li>• Email confirmation sent after order</li>
                        <li>• Tracking information provided</li>
                        <li>• Order status updates available</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Shipping & Delivery */}
              <section id="shipping" className="mb-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaTruck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">4. Shipping & Delivery</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    We ship to locations within India and internationally. Shipping costs and delivery times vary based on 
                    destination and shipping method selected at checkout.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">Domestic Shipping:</p>
                        <p className="text-xs text-gray-600 mt-1">3-7 business days • Free over $50</p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">International Shipping:</p>
                        <p className="text-xs text-gray-600 mt-1">7-14 business days • Rates vary by location</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Returns & Refunds */}
              <section id="returns" className="mb-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaUndo className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">5. Returns & Refunds</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    We offer a 30-day return policy for most products. To be eligible for a return, items must be unused, 
                    in original packaging, and accompanied by proof of purchase.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 mt-3">
                    <div className="bg-green-50 p-3 rounded-lg border-l-2 border-green-500">
                      <p className="font-semibold text-green-800 text-sm">Eligible for Return:</p>
                      <ul className="text-xs text-green-700 mt-1 space-y-1">
                        <li>• Unopened products within 30 days</li>
                        <li>• Damaged or defective items</li>
                        <li>• Incorrect items received</li>
                      </ul>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg border-l-2 border-red-500">
                      <p className="font-semibold text-red-800 text-sm">Not Eligible for Return:</p>
                      <ul className="text-xs text-red-700 mt-1 space-y-1">
                        <li>• Perishable food items</li>
                        <li>• Opened or used products</li>
                        <li>• Clearance items</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Account Registration */}
              <section id="account" className="mb-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaUserCheck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">6. Account Registration</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    To access certain features, you may need to create an account. You are responsible for maintaining the 
                    confidentiality of your account credentials and for all activities under your account.
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Provide accurate and complete information</li>
                    <li>Keep your login credentials secure</li>
                    <li>Notify us immediately of unauthorized use</li>
                    <li>We reserve the right to suspend or terminate accounts</li>
                  </ul>
                </div>
              </section>

              {/* Privacy & Security */}
              <section id="privacy" className="mb-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaLock className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">7. Privacy & Security</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    We are committed to protecting your privacy. Our Privacy Policy explains how we collect, use, and safeguard 
                    your personal information. By using our website, you consent to our privacy practices.
                  </p>
                  <Link to="/privacy-policy" className="inline-flex items-center gap-1 text-emerald-600 text-sm font-semibold hover:gap-2 transition">
                    Read our Privacy Policy <FaArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </section>

              {/* Limitation of Liability */}
              <section id="liability" className="mb-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaBalanceScale className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">8. Limitation of Liability</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    To the fullest extent permitted by law, Kisan Agro shall not be liable for any indirect, incidental, 
                    special, or consequential damages arising from your use of our website or products.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">
                      Our total liability shall not exceed the amount paid by you for the products in question.
                    </p>
                  </div>
                </div>
              </section>

              {/* Governing Law */}
              <section id="governing" className="mb-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaGavel className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">9. Governing Law</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    These Terms shall be governed by and construed in accordance with the laws of India. Any disputes 
                    arising from these terms shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra.
                  </p>
                </div>
              </section>

              {/* Contact Us */}
              <section id="contact" className="mb-4 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaEnvelope className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">10. Contact Us</h2>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed">
                  <p>
                    If you have any questions about these Terms & Conditions, please contact us:
                  </p>
                  <div className="bg-gray-50 p-5 rounded-lg">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <FaEnvelope className="w-5 h-5 text-emerald-600" />
                        <a href="mailto:legal@viralspices.com" className="hover:text-emerald-600">legal@viralspices.com</a>
                      </div>
                      <div className="flex items-center gap-3">
                        <FaPhone className="w-5 h-5 text-emerald-600" />
                        <a href="tel:+919876543210" className="hover:text-emerald-600">+91 98765 43210</a>
                      </div>
                      <div className="flex items-start gap-3">
                        <FaGlobe className="w-5 h-5 text-emerald-600 mt-0.5" />
                        <span>123, Agri Complex, Pune, Maharashtra, India - 411001</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Acknowledgment */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="bg-emerald-50 p-4 rounded-lg text-center">
                  <FaHandshake className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-700">
                    By using our website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <FaShieldAlt className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">Secure Transactions</p>
              <p className="text-xs text-gray-500">256-bit SSL encryption</p>
            </div>
            <div>
              <FaHandshake className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">Trusted Since 1998</p>
              <p className="text-xs text-gray-500">25+ years of excellence</p>
            </div>
            <div>
              <FaGavel className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">Legal Compliance</p>
              <p className="text-xs text-gray-500">Fully compliant with laws</p>
            </div>
            <div>
              <FaUserCheck className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">Customer Protection</p>
              <p className="text-xs text-gray-500">Your rights protected</p>
            </div>
          </div>
        </div>
      </div>

      
    </div>
  );
};

export default TermsConditions;