import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/header/Navbar';
import Home from './pages/Home';
import Footer from './components/footer/Footer';


// Import your page components

// ... import other pages

function App() {
  return (
    <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/seeds" element={<Products category="seeds" />} />
          <Route path="/products/grains" element={<Products category="grains" />} />
          <Route path="/products/spices" element={<Products category="spices" />} />
          <Route path="/products/herbs" element={<Products category="herbs" />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/kisanagro" element={<KisanAgro />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/certificates/usda" element={<CertificateDetail type="usda" />} />
          <Route path="/certificates/brgs" element={<CertificateDetail type="brgs" />} />
          <Route path="/certificates/sedex" element={<CertificateDetail type="sedex" />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/news" element={<News />} />
          <Route path="/events" element={<Events />} />
          <Route path="/press" element={<Press />} />
          <Route path="/media" element={<Media />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<Search />} />
          <Route path="/brochure" element={<Brochure />} />
          <Route path="/enquire" element={<Enquire />} /> */}
        </Routes>
        <Footer />
    </Router>
  );
}

export default App;