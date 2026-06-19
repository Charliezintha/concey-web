import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function SingleService() {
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
                <h1>Web Development</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-sm-12 col-xs-12">
              <div className="single_service_details">
                <img src="/assets/img/team-image.jpg" className="img-fluid" alt="Web Development" style={{ marginBottom: '30px', borderRadius: '4px' }} />
                <h2>Expert Web Development Solutions</h2>
                <p style={{ margin: '20px 0' }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                <p>It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
              </div>
            </div>
            <div className="col-lg-4 col-sm-12 col-xs-12">
              <div className="sidebar" style={{ background: '#f9f9f9', padding: '30px', borderRadius: '4px', border: '1px solid #eee' }}>
                <h4>Our Services List</h4>
                <ul className="list-unstyled" style={{ marginTop: '20px' }}>
                  <li style={{ padding: '10px 0', borderBottom: '1px solid #ddd' }}><Link to="/single-service" style={{ color: '#333' }}>UX Research</Link></li>
                  <li style={{ padding: '10px 0', borderBottom: '1px solid #ddd' }}><Link to="/single-service" style={{ color: '#333' }}>Brand Identity</Link></li>
                  <li style={{ padding: '10px 0', borderBottom: '1px solid #ddd' }}><Link to="/single-service" style={{ color: '#ff5e14', fontWeight: 'bold' }}>Web Development</Link></li>
                  <li style={{ padding: '10px 0', borderBottom: '1px solid #ddd' }}><Link to="/single-service" style={{ color: '#333' }}>Business Strategy</Link></li>
                  <li style={{ padding: '10px 0', borderBottom: '1px solid #ddd' }}><Link to="/single-service" style={{ color: '#333' }}>Web Design</Link></li>
                  <li style={{ padding: '10px 0' }}><Link to="/single-service" style={{ color: '#333' }}>Photography</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
