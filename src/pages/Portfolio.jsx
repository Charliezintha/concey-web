import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Portfolio() {
  useEffect(() => {
    if (window.WOW) {
      try {
        new window.WOW().init();
      } catch (e) {
        console.error(e);
      }
    }

    if (window.jQuery && typeof window.jQuery.fn.magnificPopup === 'function') {
      window.jQuery('.gallery_enlarge_icon').magnificPopup({
        type: 'image',
        gallery: { enabled: true }
      });
    }

    if (window.jQuery && typeof window.jQuery.fn.mixItUp === 'function') {
      try {
        window.jQuery('.portfolio-grid').mixItUp();
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  return (
    <>
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>Our Portfolio</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="portfolio_area section-padding">
        <div className="container-fluid">
          <div className="col-lg-12 text-center">
            <div className="portfolio_filter">
              <ul>
                <li className="active filter" data-filter="all">All</li>
                <li className="filter" data-filter=".branding">Branding</li>
                <li className="filter" data-filter=".webtemplate">Web Template</li>
                <li className="filter" data-filter=".seo">SEO</li>
                <li className="filter" data-filter=".digital">Digital Marketing</li>
              </ul>
            </div>
          </div>          
          <div className="portfolio-grid">                  
            <div className="row">                  
              <div className="col-lg-4 col-sm-6 col-xs-12 portfolio-item mix webtemplate seo">
                <div className="single-gallery">
                  <img src="/assets/img/portfolio/1.jpg" className="img-fluid" alt="gallery" />
                  <a href="/assets/img/portfolio/1.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 col-xs-12 portfolio-item mix branding">
                <div className="single-gallery">
                  <img src="/assets/img/portfolio/2.jpg" className="img-fluid" alt="gallery" />
                  <a href="/assets/img/portfolio/2.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>  
              <div className="col-lg-4 col-sm-6 col-xs-12 portfolio-item mix webtemplate digital">
                <div className="single-gallery">
                  <img src="/assets/img/portfolio/3.jpg" className="img-fluid" alt="gallery" />
                  <a href="/assets/img/portfolio/3.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>
              <div className="col-lg-6 col-sm-6 col-xs-12 portfolio-item mix digital seo">
                <div className="single-gallery">
                  <img src="/assets/img/portfolio/4.jpg" className="img-fluid" alt="gallery" />
                  <a href="/assets/img/portfolio/4.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>    
              <div className="col-lg-6 col-sm-6 col-xs-12 portfolio-item mix webtemplate seo">
                <div className="single-gallery">
                  <img src="/assets/img/portfolio/5.jpg" className="img-fluid" alt="gallery" />
                  <a href="/assets/img/portfolio/5.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>                  
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
