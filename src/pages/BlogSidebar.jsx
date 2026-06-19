import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function BlogSidebar() {
  useEffect(() => {
    if (window.WOW) {
      try {
        new window.WOW().init();
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const blogPosts = [
    {
      id: 1,
      title: "Tiktok Illegally collecting data sharing",
      date: "August 31, 2026",
      category: "Marketing",
      image: "/assets/img/blog/1.jpg",
      summary: "Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit."
    },
    {
      id: 2,
      title: "How can use our latest news by Monoline",
      date: "Sep 01, 2026",
      category: "Design",
      image: "/assets/img/blog/2.jpg",
      summary: "Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit."
    }
  ];

  return (
    <>
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>Blog With Sidebar</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-md-12">
              <div className="row">
                {blogPosts.map((post) => (
                  <div key={post.id} className="col-md-12 wow fadeInUp" style={{ marginBottom: '40px' }}>
                    <div className="home_single_blog" style={{ textAlign: 'left' }}>
                      <img src={post.image} className="img-fluid" alt={post.title} style={{ width: '100%', borderRadius: '4px' }} />
                      <div className="home_blog_content" style={{ padding: '30px' }}>
                        <div className="blog_title_info">
                          <h2><Link to="/blog-single">{post.title}</Link></h2>
                          <span>{post.date}</span> | <span><Link to="/blog">{post.category}</Link></span>
                        </div>
                        <p>{post.summary}</p>
                        <Link className="home_b_btn" to="/blog-single" style={{ marginTop: '15px', display: 'inline-block' }}>Read More</Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="sidebar" style={{ background: '#f9f9f9', padding: '30px', borderRadius: '4px', border: '1px solid #eee' }}>
                <h4>Search</h4>
                <div className="input-group" style={{ margin: '20px 0 30px' }}>
                  <input type="text" className="form-control" placeholder="Search..." />
                  <div className="input-group-append">
                    <button className="btn btn-outline-secondary" type="button">Search</button>
                  </div>
                </div>
                <h4>Recent Posts</h4>
                <ul className="list-unstyled" style={{ marginTop: '20px' }}>
                  <li style={{ marginBottom: '15px' }}><Link to="/blog-single" style={{ color: '#333' }}>Tiktok Illegally collecting data...</Link><br /><span style={{ fontSize: '12px', color: '#888' }}>Aug 31, 2026</span></li>
                  <li style={{ marginBottom: '15px' }}><Link to="/blog-single" style={{ color: '#333' }}>How can use our latest news by...</Link><br /><span style={{ fontSize: '12px', color: '#888' }}>Sep 01, 2026</span></li>
                  <li><Link to="/blog-single" style={{ color: '#333' }}>Learning and growing in first year</Link><br /><span style={{ fontSize: '12px', color: '#888' }}>Sep 02, 2026</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
