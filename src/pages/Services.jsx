import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Services() {
  useEffect(() => {
    if (window.WOW) {
      try {
        new window.WOW().init();
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  return (
    <>
      {/* START SECTION TOP */}
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>Our Services</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END SECTION TOP */}

      {/* SERVICES */}
      <section className="feature_area section-padding">
        <div className="container"> 
          <div className="row feature_bg">
            <div className="section-title text-center">    
              <h2>Services we provide</h2>
              <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/research.png" alt="icon" />
                <h4>UX Research</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                <Link to="/single-service" style={{ marginTop: '15px', display: 'inline-block', color: '#ff5e14' }}>Read More &rarr;</Link>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/brand.png" alt="icon" />
                <h4>Brand Identity</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                <Link to="/single-service" style={{ marginTop: '15px', display: 'inline-block', color: '#ff5e14' }}>Read More &rarr;</Link>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/web.png" alt="icon" />
                <h4>Web Development</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                <Link to="/single-service" style={{ marginTop: '15px', display: 'inline-block', color: '#ff5e14' }}>Read More &rarr;</Link>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.3s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/strategy.png" alt="icon" />
                <h4>Business Strategy</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                <Link to="/single-service" style={{ marginTop: '15px', display: 'inline-block', color: '#ff5e14' }}>Read More &rarr;</Link>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.4s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/design.png" alt="icon" />
                <h4>Web Design</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                <Link to="/single-service" style={{ marginTop: '15px', display: 'inline-block', color: '#ff5e14' }}>Read More &rarr;</Link>
              </div>
            </div>    
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.5s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/photo.png" alt="icon" />
                <h4>Photography</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                <Link to="/single-service" style={{ marginTop: '15px', display: 'inline-block', color: '#ff5e14' }}>Read More &rarr;</Link>
              </div>
            </div>        
          </div>
        </div>
      </section>
      {/* END SERVICES */}
    </>
  );
}
