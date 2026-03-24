import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/header/Navbar';
import Home from './pages/Home';
import Footer from './components/footer/Footer';
import AboutUs from './pages/AboutUs';
import ProductsPage from './pages/ProductsPage';
import InfrastructurePage from './pages/InfrastructurePage';
import Certificates from './pages/Certificates';
import Blog from './pages/Blog';
import ScrollToTop from './components/ScrollToTop';
import NewsEvents from './pages/NewsEvents';
import ContactUs from './pages/ContactUs';
import FAQPage from './pages/FAQPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';


// Import your page components

// ... import other pages

function App() {
  return (
    <Router>
      <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/seeds" element={<ProductsPage category="seeds" />} />
          <Route path="/products/grains" element={<ProductsPage category="grains" />} />
          <Route path="/products/spices" element={<ProductsPage category="spices" />} />
          <Route path="/products/herbs" element={<ProductsPage category="herbs" />} />
          <Route path="/infrastructure" element={<InfrastructurePage />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/news" element={<NewsEvents />} />
          <Route path="/events" element={<NewsEvents />} />
          <Route path="/press" element={<NewsEvents />} />
          <Route path="/media" element={<NewsEvents />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/faqs" element={<FAQPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />

          {/* <Route path="/certificates/usda" element={<CertificateDetail type="usda" />} />
          <Route path="/certificates/brgs" element={<CertificateDetail type="brgs" />} />
          <Route path="/certificates/sedex" element={<CertificateDetail type="sedex" />} />
          <Route path="/search" element={<Search />} />
          <Route path="/brochure" element={<Brochure />} />
          <Route path="/enquire" element={<Enquire />} /> */}
        </Routes>
        <Footer />
    </Router>
  );
}

export default App;