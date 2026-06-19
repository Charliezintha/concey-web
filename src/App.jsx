import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

// Import Pages
import Home from './pages/Home.jsx';
import HomeTwo from './pages/HomeTwo.jsx';
import HomeThree from './pages/HomeThree.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import SingleService from './pages/SingleService.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Portfolio from './pages/Portfolio.jsx';
import PortfolioGallery from './pages/PortfolioGallery.jsx';
import SingleProject from './pages/SingleProject.jsx';
import Faq from './pages/Faq.jsx';
import Team from './pages/Team.jsx';
import Pricing from './pages/Pricing.jsx';
import Blog from './pages/Blog.jsx';
import BlogSidebar from './pages/BlogSidebar.jsx';
import BlogSingle from './pages/BlogSingle.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home-two" element={<HomeTwo />} />
        <Route path="/home-three" element={<HomeThree />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/single-service" element={<SingleService />} />
        <Route path="/casestudy" element={<CaseStudy />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio-gallery" element={<PortfolioGallery />} />
        <Route path="/single-project" element={<SingleProject />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/team" element={<Team />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog-sidebar" element={<BlogSidebar />} />
        <Route path="/blog-single" element={<BlogSingle />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}
