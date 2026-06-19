import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function SingleProject() {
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
                <h1>Project Details</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-md-12">
              <img src="/assets/img/portfolio/4.jpg" className="img-fluid" alt="Project Details" style={{ width: '100%', borderRadius: '4px', marginBottom: '30px' }} />
              <h2>Modern Office Space Identity</h2>
              <p style={{ margin: '20px 0' }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              <p>It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="project-info" style={{ background: '#f9f9f9', padding: '30px', borderRadius: '4px', border: '1px solid #eee' }}>
                <h4>Project Information</h4>
                <ul className="list-unstyled" style={{ marginTop: '20px', lineHeight: '2.2' }}>
                  <li><strong>Client:</strong> Bestwpware Inc</li>
                  <li><strong>Date:</strong> August 12, 2026</li>
                  <li><strong>Category:</strong> Branding / Web Design</li>
                  <li><strong>Status:</strong> Completed</li>
                  <li><strong>Live Url:</strong> <a href="https://bestwpware.com" target="_blank" rel="noopener noreferrer" style={{ color: '#ff5e14' }}>Visit Website</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
