import React, { useState, useEffect } from 'react';
import { 
  FaShieldAlt, FaLock, FaUserSecret, FaCookie,
  FaDatabase, FaEnvelope, FaPhone, FaGlobe,
  FaCheckCircle, FaArrowRight, FaEye, FaUserCheck,
  FaFileContract, FaGavel, FaBell, FaServer
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('introduction');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Policy sections
  const sections = [
    { id: 'introduction', title: 'Introduction', icon: <FaShieldAlt className="w-4 h-4" /> },
    { id: 'information', title: 'Information We Collect', icon: <FaDatabase className="w-4 h-4" /> },
    { id: 'usage', title: 'How We Use Your Information', icon: <FaUserCheck className="w-4 h-4" /> },
    { id: 'sharing', title: 'Information Sharing', icon: <FaGlobe className="w-4 h-4" /> },
    { id: 'security', title: 'Data Security', icon: <FaLock className="w-4 h-4" /> },
    { id: 'cookies', title: 'Cookies & Tracking', icon: <FaCookie className="w-4 h-4" /> },
    { id: 'rights', title: 'Your Rights', icon: <FaGavel className="w-4 h-4" /> },
    { id: 'contact', title: 'Contact Us', icon: <FaEnvelope className="w-4 h-4" /> }
  ];

  // Last updated date
  const lastUpdated = "March 24, 2024";

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-emerald-800 to-teal-800 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className={`text-center max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaShieldAlt className="w-6 h-6 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Privacy & Security</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Privacy <span className="text-emerald-400">Policy</span>
            </h1>
            <p className="text-lg text-gray-200 mb-4">
              Your privacy matters to us. Learn how we collect, use, and protect your information.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <FaFileContract className="w-4 h-4" />
              <span>Last Updated: {lastUpdated}</span>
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
              <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b">On this page</h3>
              <nav className="space-y-1">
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

              {/* Contact Support */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="bg-emerald-50 rounded-lg p-4">
                  <FaBell className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800 text-center mb-1">Questions?</h4>
                  <p className="text-xs text-gray-500 text-center mb-3">Contact our privacy team</p>
                  <Link to="/contact" className="inline-flex items-center justify-center gap-1 w-full bg-emerald-600 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition">
                    Contact Us <FaArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Policy Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
              
              {/* Introduction Section */}
              <section id="introduction" className="mb-10 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaShieldAlt className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Introduction</h2>
                </div>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Kisan Agro ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or purchase our products.
                  </p>
                  <p>
                    We value your trust and are dedicated to maintaining the confidentiality and security of your personal information. By using our website, you consent to the practices described in this policy.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-emerald-500">
                    <p className="text-sm text-gray-700">
                      <strong>Important:</strong> This policy applies to all information collected through our website, mobile applications, and any related services.
                    </p>
                  </div>
                </div>
              </section>

              {/* Information We Collect */}
              <section id="information" className="mb-10 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaDatabase className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Information We Collect</h2>
                </div>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>We collect several types of information from and about users of our website:</p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <FaUserSecret className="w-4 h-4 text-emerald-600" />
                        Personal Information
                      </h3>
                      <ul className="space-y-1 text-sm">
                        <li>• Name and contact details</li>
                        <li>• Email address and phone number</li>
                        <li>• Billing and shipping address</li>
                        <li>• Payment information</li>
                      </ul>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <FaServer className="w-4 h-4 text-emerald-600" />
                        Technical Information
                      </h3>
                      <ul className="space-y-1 text-sm">
                        <li>• IP address and device information</li>
                        <li>• Browser type and version</li>
                        <li>• Pages visited and time spent</li>
                        <li>• Cookies and tracking data</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* How We Use Your Information */}
              <section id="usage" className="mb-10 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaUserCheck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">How We Use Your Information</h2>
                </div>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>We use the information we collect for various purposes:</p>
                  <div className="grid sm:grid-cols-2 gap-3 mt-4">
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Process and fulfill your orders</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Communicate about orders and updates</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Improve our website and services</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Send promotional offers and newsletters</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Prevent fraud and enhance security</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Comply with legal obligations</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Information Sharing */}
              <section id="sharing" className="mb-10 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaGlobe className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Information Sharing</h2>
                </div>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    We do not sell, trade, or rent your personal information to third parties. We may share information with:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Service providers who assist in our operations (payment processors, shipping carriers)</li>
                    <li>Law enforcement or regulatory authorities when required by law</li>
                    <li>Business partners with your consent or as disclosed at collection</li>
                  </ul>
                  <div className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500 mt-4">
                    <p className="text-sm text-amber-800">
                      <strong>Note:</strong> We only share information necessary for specific purposes and require all third parties to maintain confidentiality.
                    </p>
                  </div>
                </div>
              </section>

              {/* Data Security */}
              <section id="security" className="mb-10 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaLock className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Data Security</h2>
                </div>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    We implement industry-standard security measures to protect your information:
                  </p>
                  <div className="grid sm:grid-cols-3 gap-3 mt-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <FaLock className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <p className="text-xs font-semibold">SSL Encryption</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <FaEye className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <p className="text-xs font-semibold">Regular Audits</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <FaServer className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <p className="text-xs font-semibold">Secure Servers</p>
                    </div>
                  </div>
                  <p className="text-sm mt-3">
                    While we strive to protect your data, no method of transmission over the Internet is 100% secure.
                  </p>
                </div>
              </section>

              {/* Cookies & Tracking */}
              <section id="cookies" className="mb-10 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaCookie className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Cookies & Tracking</h2>
                </div>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    We use cookies and similar tracking technologies to enhance your browsing experience:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Essential cookies for website functionality</li>
                    <li>Analytics cookies to understand user behavior</li>
                    <li>Preference cookies to remember your settings</li>
                    <li>Marketing cookies for personalized advertising</li>
                  </ul>
                  <p>
                    You can manage cookie preferences through your browser settings. However, disabling cookies may affect website functionality.
                  </p>
                </div>
              </section>

              {/* Your Rights */}
              <section id="rights" className="mb-10 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaGavel className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Your Rights</h2>
                </div>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>You have the right to:</p>
                  <div className="grid sm:grid-cols-2 gap-3 mt-4">
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-4 h-4 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Access your personal information</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-4 h-4 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Correct inaccurate information</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-4 h-4 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Request deletion of your data</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <FaCheckCircle className="w-4 h-4 text-emerald-600 mt-0.5" />
                      <span className="text-sm">Opt-out of marketing communications</span>
                    </div>
                  </div>
                  <p className="mt-4">
                    To exercise these rights, please contact our privacy team at <a href="mailto:privacy@viralspices.com" className="text-emerald-600 hover:underline">privacy@viralspices.com</a>.
                  </p>
                </div>
              </section>

              {/* Contact Us */}
              <section id="contact" className="mb-4 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <FaEnvelope className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Contact Us</h2>
                </div>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    If you have questions about this Privacy Policy or our data practices, please contact us:
                  </p>
                  <div className="bg-gray-50 p-5 rounded-lg">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <FaEnvelope className="w-5 h-5 text-emerald-600" />
                        <a href="mailto:privacy@viralspices.com" className="hover:text-emerald-600">privacy@viralspices.com</a>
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

              {/* Footer Note */}
              <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                <p className="text-xs text-gray-400">
                  Kisan Agro | Committed to protecting your privacy since 1998
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  This policy may be updated periodically. Please review this page for the latest information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <FaLock className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">Secure Encryption</p>
              <p className="text-xs text-gray-500">256-bit SSL</p>
            </div>
            <div>
              <FaShieldAlt className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">Data Protection</p>
              <p className="text-xs text-gray-500">GDPR Compliant</p>
            </div>
            <div>
              <FaUserSecret className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">Privacy Shield</p>
              <p className="text-xs text-gray-500">Certified</p>
            </div>
            <div>
              <FaCheckCircle className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-800">Your Rights</p>
              <p className="text-xs text-gray-500">Respected</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;