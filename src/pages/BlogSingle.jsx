import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function BlogSingle() {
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
                <h1>Blog Single</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 col-md-12">
              <div className="blog-single-details">
                <img src="/assets/img/blog/1.jpg" className="img-fluid" alt="Tiktok Article" style={{ width: '100%', borderRadius: '4px', marginBottom: '30px' }} />
                <h2>Tiktok Illegally collecting data sharing</h2>
                <div className="meta" style={{ margin: '15px 0 25px', color: '#777', fontSize: '14px' }}>
                  <span>By Admin</span> | <span>August 31, 2026</span> | <span>Marketing</span>
                </div>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                <blockquote>"It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged."</blockquote>
                <p>It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
