import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/header/Navbar";
import Footer from "./components/footer/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import ProductsPage from "./pages/ProductsPage";
import InfrastructurePage from "./pages/InfrastructurePage";
import Certificates from "./pages/Certificates";
import Blog from "./pages/Blog";
import NewsEvents from "./pages/NewsEvents";
import ContactUs from "./pages/ContactUs";
import FAQPage from "./pages/FAQPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/admin/Dashboard";
import WebsiteLayout from "./layouts/WebsiteLayout";
import AdminLayout from "./layouts/AdminLayout";
import Todo from "./pages/admin/Todo";
import ProductForm from "./pages/admin/ProductForm";
import ProductList from "./pages/admin/ProductList";
import EditProduct from "./pages/admin/EditProduct";

function App() {
  return (
    <Router>
      <ScrollToTop />

      <Routes>
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route
            path="/products/seeds"
            element={<ProductsPage category="seeds" />}
          />
          <Route
            path="/products/grains"
            element={<ProductsPage category="grains" />}
          />
          <Route
            path="/products/spices"
            element={<ProductsPage category="spices" />}
          />
          <Route
            path="/products/herbs"
            element={<ProductsPage category="herbs" />}
          />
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

          {/* Login */}
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Admin layout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<ProductForm />} />
          <Route path="show-products" element={<ProductList/>} />
          <Route path="products/edit/:id" element={<EditProduct/>} />
          <Route path="orders" element={<Todo />} />
          <Route path="users" element={<Todo />} />
          <Route path="analytics" element={<Todo />} />
          <Route path="settings" element={<Todo />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
