import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [dropdownOpen, setDropdownOpen] = useState({});
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    document.body.classList.remove('offcanvas-menu');
  }, [location.pathname]);

  const toggleMenu = (e) => {
    e.preventDefault();
    document.body.classList.toggle('offcanvas-menu');
  };

  const closeMenu = () => {
    document.body.classList.remove('offcanvas-menu');
  };

  // Handle click outside of mobile menu to close it
  useEffect(() => {
    const handleOutsideClick = (e) => {
      const container = document.querySelector(".site-mobile-menu");
      const toggleBtns = document.querySelectorAll(".js-menu-toggle");
      
      let clickedToggle = false;
      toggleBtns.forEach(btn => {
        if (btn.contains(e.target)) {
          clickedToggle = true;
        }
      });

      if (container && !container.contains(e.target) && !clickedToggle) {
        document.body.classList.remove('offcanvas-menu');
      }
    };

    document.addEventListener('mouseup', handleOutsideClick);
    return () => {
      document.removeEventListener('mouseup', handleOutsideClick);
    };
  }, []);

  // Sticky header initialization using jQuery if present
  useEffect(() => {
    if (window.jQuery && typeof window.jQuery.fn.sticky === 'function') {
      window.jQuery(".js-sticky-header").sticky({ topSpacing: 0 });
    }
    return () => {
      if (window.jQuery && typeof window.jQuery.fn.unstick === 'function') {
        window.jQuery(".js-sticky-header").unstick();
      }
    };
  }, []);

  const navLinks = [
    {
      title: "Home",
      path: "/",
      children: [
        { title: "Home One", path: "/" },
        { title: "Home Two", path: "/home-two" },
        { title: "Home Three", path: "/home-three" }
      ]
    },
    { title: "About", path: "/about" },
    {
      title: "Services",
      path: "/services",
      children: [
        { title: "All Services", path: "/services" },
        { title: "Single Service", path: "/single-service" }
      ]
    },
    { title: "Case Study", path: "/casestudy" },
    {
      title: "Portfolio",
      path: "/portfolio",
      children: [
        { title: "Portfolio Project", path: "/portfolio" },
        { title: "Portfolio Gallery", path: "/portfolio-gallery" },
        { title: "Single Project", path: "/single-project" }
      ]
    },
    {
      title: "Pages",
      path: "#",
      children: [
        { title: "About Us", path: "/about" },
        { title: "Faq Page", path: "/faq" },
        { title: "Team Member", path: "/team" },
        { title: "Pricing", path: "/pricing" },
        { title: "404 Page", path: "/not-found" }
      ]
    },
    {
      title: "Blog",
      path: "/blog",
      children: [
        { title: "Blog No Sidebar", path: "/blog" },
        { title: "Blog With Sidebar", path: "/blog-sidebar" },
        { title: "Single Blog", path: "/blog-single" }
      ]
    },
    { title: "Contact", path: "/contact" }
  ];

  const handleDropdownToggle = (index, e) => {
    e.preventDefault();
    setDropdownOpen(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <>
      {/* Mobile Menu Container */}
      <div className="site-mobile-menu site-navbar-target">
        <div className="site-mobile-menu-header">
          <div className="site-mobile-menu-close mt-3">
            <span className="icon-close2 js-menu-toggle" onClick={closeMenu}></span>
          </div>
        </div>
        <div className="site-mobile-menu-body">
          <ul className="site-nav-wrap">
            {navLinks.map((link, idx) => {
              if (link.children) {
                return (
                  <li key={idx} className={`has-children ${dropdownOpen[idx] ? 'active' : ''}`}>
                    <span 
                      className={`arrow-collapse ${dropdownOpen[idx] ? '' : 'collapsed'}`}
                      onClick={(e) => handleDropdownToggle(idx, e)}
                    />
                    <Link to={link.path} onClick={(e) => link.path === '#' && e.preventDefault()}>{link.title}</Link>
                    <ul className="dropdown" style={{ display: dropdownOpen[idx] ? 'block' : 'none' }}>
                      {link.children.map((child, cIdx) => (
                        <li key={cIdx}><Link to={child.path}>{child.title}</Link></li>
                      ))}
                    </ul>
                  </li>
                );
              }
              return (
                <li key={idx}><Link to={link.path}>{link.title}</Link></li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Desktop Header */}
      <header className="site-navbar js-sticky-header site-navbar-target" role="banner">
        <div className="container">
          <div className="row align-items-center">       
            <div className="col-6 col-xl-2">
              <h1 className="mb-0 site-logo">
                <Link to="/">
                  <img src="/assets/img/logo.png" alt="Logo" />
                </Link>
              </h1>
            </div>
            <div className="col-12 col-md-10 d-none d-xl-block">
              <nav className="site-navigation position-relative text-right" role="navigation">
                <ul className="site-menu main-menu js-clone-nav mr-auto d-none d-lg-block">
                  {navLinks.map((link, idx) => {
                    if (link.children) {
                      return (
                        <li key={idx} className="has-children">
                          <Link to={link.path} className="nav-link" onClick={(e) => link.path === '#' && e.preventDefault()}>
                            {link.title}
                          </Link>
                          <ul className="dropdown">
                            {link.children.map((child, cIdx) => (
                              <li key={cIdx}><Link to={child.path} className="nav-link">{child.title}</Link></li>
                            ))}
                          </ul>
                        </li>
                      );
                    }
                    return (
                      <li key={idx}>
                        <Link to={link.path} className="nav-link">{link.title}</Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
            <div className="col-6 d-inline-block d-xl-none ml-md-0 py-3" style={{ position: 'relative', top: '3px' }}>
              <a href="#" className="site-menu-toggle js-menu-toggle float-right" onClick={toggleMenu}>
                <span className="icon-menu h3"></span>
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
