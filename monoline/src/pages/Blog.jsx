import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Blog() {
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
    },
    {
      id: 3,
      title: "Learning and growing in the first year",
      date: "Sep 02, 2026",
      category: "Agency",
      image: "/assets/img/blog/3.jpg",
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
                <h1>Blog Posts</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog_area section-padding">
        <div className="container">
          <div className="row text-center">          
            {blogPosts.map((post) => (
              <div key={post.id} className="col-lg-4 col-sm-4 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
                <div className="home_single_blog">
                  <img src={post.image} className="img-fluid" alt={post.title} />
                  <div className="home_blog_content">
                    <div className="blog_title_info">
                      <h2><Link to="/blog-single">{post.title}</Link></h2>
                      <span>{post.date}</span>
                      <span><Link to="/blog">{post.category}</Link></span>
                    </div>
                    <p>{post.summary}</p>
                    <Link className="home_b_btn" to="/blog-single">Read More</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>        
        </div>
      </section>
    </>
  );
}
