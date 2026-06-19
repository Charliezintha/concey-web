import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function CaseStudy() {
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
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>Case Studies</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-sm-12 wow fadeInLeft">
              <img src="/assets/img/home-office.png" className="img-fluid" alt="Case study" style={{ borderRadius: '4px' }} />
            </div>
            <div className="col-md-6 col-sm-12 wow fadeInRight" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h2>Building the Future of Digital Design</h2>
              <p style={{ margin: '20px 0' }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              <p style={{ marginBottom: '30px' }}>It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software.</p>
              <Link to="/contact" className="btn_one" style={{ padding: '12px 30px', alignSelf: 'flex-start' }}>Start Your Case Study</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
