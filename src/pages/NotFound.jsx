import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <>
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>404 Error</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding text-center">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="error-page" style={{ padding: '80px 0' }}>
                <h2 style={{ fontSize: '100px', fontWeight: 'bold', color: '#ff5e14' }}>404</h2>
                <h3>Page Not Found</h3>
                <p style={{ margin: '20px 0 30px' }}>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
                <Link to="/" className="btn_one" style={{ padding: '12px 30px', display: 'inline-block' }}>Go to Homepage</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
