import React from 'react'
import HeroSection from '../components/HeroSection'
import CertificateSection from '../components/CertificateSection'
import ProductsSection from '../components/ProductsSection'
import AboutSection from '../components/AboutSection'
import NewsEventsSection from '../components/NewsEventsSection'
import BlogsSection from '../components/BlogsSection'

const Home = () => {
  return (
    <>
      <HeroSection/>
      <CertificateSection />
      <ProductsSection />
      <AboutSection />
      <NewsEventsSection />
      <BlogsSection />
    </>
  )
}

export default Home
