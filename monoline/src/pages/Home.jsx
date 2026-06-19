import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  useEffect(() => {
    // 1. Initialize WOW animations
    if (window.WOW) {
      try {
        new window.WOW().init();
      } catch (e) {
        console.error(e);
      }
    }

    // 2. Initialize Stellar parallax
    if (window.jQuery && typeof window.jQuery.fn.stellar === 'function') {
      try {
        if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
          window.jQuery(window).stellar({
            horizontalScrolling: false,
            responsive: true
          });
        }
      } catch (e) {
        console.error(e);
      }
    }

    // 3. Initialize Progress Bars
    if (window.jQuery) {
      window.jQuery('.progress-bar > span').each(function() {
        const $this = window.jQuery(this);
        const width = $this.data('percent');
        $this.css({ 'transition': 'width 2s' });
        setTimeout(() => {
          if (typeof $this.appear === 'function') {
            $this.appear(() => {
              $this.css('width', width + '%');
            });
          } else {
            $this.css('width', width + '%');
          }
        }, 500);
      });
    }

    // 4. Initialize Video Play popup
    if (window.jQuery && typeof window.jQuery.fn.magnificPopup === 'function') {
      window.jQuery('.video-play').magnificPopup({
        type: 'iframe'
      });
      window.jQuery('.gallery_enlarge_icon').magnificPopup({
        type: 'image',
        gallery: { enabled: true }
      });
    }

    // 5. Initialize MixItUp Portfolio
    if (window.jQuery && typeof window.jQuery.fn.mixItUp === 'function') {
      try {
        window.jQuery('.portfolio-grid').mixItUp();
      } catch (e) {
        console.error(e);
      }
    }

    // 6. Initialize Counter with inview
    if (window.jQuery) {
      window.jQuery('.counter_feature').on('inview', function(event, visible) {
        if (visible) {
          window.jQuery(this).find('.counter-num').each(function() {
            const $this = window.jQuery(this);
            const targetVal = parseInt($this.text(), 10);
            window.jQuery({ Counter: 0 }).animate({ Counter: targetVal }, {
              duration: 2000,
              easing: 'swing',
              step: function() {
                $this.text(Math.ceil(this.Counter));
              }
            });
          });
          window.jQuery(this).unbind('inview');
        }
      });
    }

    // 7. Cleanup on unmount
    return () => {
      if (window.jQuery) {
        window.jQuery('.counter_feature').off('inview');
      }
    };
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
  };

  return (
    <>
      {/* START HOME */}
      <section 
        data-stellar-background-ratio="0.3" 
        id="home" 
        className="home_bg" 
        style={{ 
          backgroundImage: 'url(/assets/img/bg/home-bg.jpg)',  
          backgroundSize: 'cover', 
          backgroundPosition: 'center center' 
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="hero-text">
                <h2>We are a full service digital company</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
                <Link to="/about">Learn More</Link>    
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END HOME */} 

      {/* FEATURES */}
      <section className="feature_area">
        <div className="container"> 
          <div className="row feature_bg">
            <div className="section-title text-center">    
              <h2>What we do</h2>
              <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/research.png" alt="icon" />
                <h4>UX Research</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/brand.png" alt="icon" />
                <h4>Brand Identity</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/web.png" alt="icon" />
                <h4>Web Development</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.3s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/strategy.png" alt="icon" />
                <h4>Business Strategy</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.4s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/design.png" alt="icon" />
                <h4>Web Design</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
              </div>
            </div>    
            <div className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.5s" data-wow-offset="0">
              <div className="single_feature">
                <img src="/assets/img/icon/photo.png" alt="icon" />
                <h4>Photography</h4>
                <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
              </div>
            </div>        
          </div>
        </div>
      </section>
      {/* END FEATURES */}
      
      {/* START COUNTER */}
      <section data-stellar-background-ratio="0.3" className="counter_feature section-padding">
        <div className="container">
          <div className="row text-center">
            <div className="col-lg-3 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single-project">
                <img src="/assets/img/icon/counter-1.png" alt="icon" />
                <h2 className="counter-num">32652</h2>
                <h4>Happy Customers</h4>
              </div>              
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
              <div className="single-project">
                <img src="/assets/img/icon/counter-2.png" alt="icon" />
                <h2 className="counter-num">21821</h2>
                <h4>Project Done</h4>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.3s" data-wow-offset="0">
              <div className="single-project">
                <img src="/assets/img/icon/counter-3.png" alt="icon" />
                <h2 className="counter-num">5660</h2>
                <h4>In Business</h4>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.4s" data-wow-offset="0">
              <div className="single-project single-project-mrnone">
                <img src="/assets/img/icon/counter-4.png" alt="icon" />
                <h2 className="counter-num">11859</h2>
                <h4>Support Cases</h4>
              </div>          
            </div>
          </div>
          <div className="row text-center">            
            <div className="col-lg-8 offset-lg-2 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.3s" data-wow-offset="0">
              <div className="video_btn" style={{ backgroundImage: 'url(/assets/img/bg/video-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
                <a className="video-play" href="https://www.youtube.com/watch?v=alswD2tCc_Q"><i className="ti-video-clapper"></i></a>
              </div>  
            </div>            
          </div>
        </div>
      </section>
      {/* END COUNTER */}
      
      {/* START WHY CHOOSE US */}
      <section className="why_choose_area section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_why_choose">
                <h2>We create <br /> amazing digital <br /> products</h2>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book. It is a long established fact that a reader. It was popularised in the with the release.</p>
                <Link className="btn_one" to="/about">Learn More</Link>
              </div>              
            </div>
            <div className="col-lg-6 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_why_choose_img">
                <img src="/assets/img/home-office.png" className="img-fluid" alt="about-image" />
              </div>              
            </div>
          </div>
        </div>
      </section>
      {/* END WHY CHOOSE US */}

      {/* START PORTFOLIO */}
      <section id="portfolio" className="portfolio_area section-padding">
        <div className="container-fluid">
          <div className="section-title text-center">
            <h2>Latest Works</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>  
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
                  <img src="/assets/img/portfolio/1.jpg" className="img-fluid" alt="gallery Image" />
                  <a href="/assets/img/portfolio/1.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 col-xs-12 portfolio-item mix branding">
                <div className="single-gallery">
                  <img src="/assets/img/portfolio/2.jpg" className="img-fluid" alt="gallery Image" />
                  <a href="/assets/img/portfolio/2.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>  
              <div className="col-lg-4 col-sm-6 col-xs-12 portfolio-item mix webtemplate digital">
                <div className="single-gallery">
                  <img src="/assets/img/portfolio/3.jpg" className="img-fluid" alt="gallery Image" />
                  <a href="/assets/img/portfolio/3.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>
              <div className="col-lg-6 col-sm-6 col-xs-12 portfolio-item mix digital seo">
                <div className="single-gallery">
                  <img src="/assets/img/portfolio/4.jpg" className="img-fluid" alt="gallery Image" />
                  <a href="/assets/img/portfolio/4.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>    
              <div className="col-lg-6 col-sm-6 col-xs-12 portfolio-item mix webtemplate seo">
                <div className="single-gallery">
                  <img src="/assets/img/portfolio/5.jpg" className="img-fluid" alt="gallery Image" />
                  <a href="/assets/img/portfolio/5.jpg" className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                  <h4><Link to="/single-project">View Project</Link></h4>
                </div>
              </div>                  
            </div>
            <div className="col-lg-12 text-center">
              <div className="portfolio_btn">
                <Link className="btn_one" to="/portfolio">View More</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END PORTFOLIO */}    

      {/* SKILLS */}
      <section className="skills_area section-padding" style={{ backgroundImage: 'url(/assets/img/bg/skill-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>   
        <div className="container">        
          <div className="row">          
            <div className="col-lg-5 col-sm-8 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
              <div className="skill_bg">
                <div className="skill_content">
                  <h2>Generating New Ideas. Solving Big Problems</h2>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard ever since the when an unknown printer.</p>
                </div>  
                <div className="skill_bar">
                  <div className="progress-bar-linear">
                    <p className="progress-bar-text">Web Design
                      <span>85%</span>
                    </p>
                    <div className="progress-bar">
                      <span data-percent="85"></span>
                    </div>
                  </div>
                  <div className="progress-bar-linear">
                    <p className="progress-bar-text">Branding
                      <span>70%</span>
                    </p>
                    <div className="progress-bar">
                      <span data-percent="70"></span>
                    </div>
                  </div>  
                  <div className="progress-bar-linear">
                    <p className="progress-bar-text">Mobile App
                      <span>60%</span>
                    </p>
                    <div className="progress-bar">
                      <span data-percent="60"></span>
                    </div>
                  </div>            
                </div>
              </div>
            </div>
          </div>        
        </div>
      </section>
      {/* END SKILLS */}
      
      {/* PROMOTIONAL AREA */}
      <div className="promotional_area section-padding">
        <div className="container">        
          <div className="row">            
            <div className="col-lg-12 col-sm-12 col-xs-12">
              <div className="promotional_content">
                <img src="/assets/img/team-image.jpg" className="img-fluid" alt="team-image" />
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              </div>
            </div>
          </div>        
        </div>
      </div>
      {/* END PROMOTIONAL AREA */}
      
      {/* TESTIMONIALS */}
      <div className="testimonial_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>From Our client</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>        
          <div className="row">          
            <div className="col-lg-10 offset-lg-1 col-sm-12 col-xs-12">
              <div className="row">
                <div className="col-lg-6 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
                  <div className="single_testimonial">
                    <div className="testimonial_img">
                      <img src="/assets/img/testimonial/1.jpg" alt="testimonial" />
                    </div>
                    <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.</p>
                    <h4>Alex Chohan</h4>
                    <h5>Director, Accurate themes</h5>
                  </div>
                </div>    
                <div className="col-lg-6 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
                  <div className="single_testimonial">
                    <div className="testimonial_img">
                      <img src="/assets/img/testimonial/2.jpg" alt="testimonial" />
                    </div>
                    <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.</p>
                    <h4>Johnson Brown</h4>
                    <h5>Marketing Head, Spyro themes</h5>
                  </div>
                </div>    
                <div className="col-lg-6 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.3s" data-wow-offset="0">
                  <div className="single_testimonial">
                    <div className="testimonial_img">
                      <img src="/assets/img/testimonial/3.jpg" alt="testimonial" />
                    </div>
                    <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.</p>
                    <h4>Devid Miller</h4>
                    <h5>Founder, theme ocean</h5>
                  </div>
                </div>    
                <div className="col-lg-6 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.4s" data-wow-offset="0">
                  <div className="single_testimonial">
                    <div className="testimonial_img">
                      <img src="/assets/img/testimonial/4.jpg" alt="testimonial" />
                    </div>
                    <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.</p>
                    <h4>Maya Khan</h4>
                    <h5>Chairman, Web template</h5>
                  </div>
                </div>                
              </div>
            </div>
          </div>        
        </div>
      </div>
      {/* END TESTIMONIALS */}  

      {/* BLOG */}
      <section className="blog_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Latest Blog</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>        
          <div className="row text-center">          
            <div className="col-lg-4 col-sm-4 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="home_single_blog">
                <img src="/assets/img/blog/1.jpg" className="img-fluid" alt="blog" />
                <div className="home_blog_content">
                  <div className="blog_title_info">
                    <h2><Link to="/blog-single">Tiktok Illegally collecting data sharing</Link></h2>
                    <span>August 31, 2026</span>
                    <span><Link to="/blog">Marketing</Link></span>
                  </div>
                  <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                  <Link className="home_b_btn" to="/blog-single">Read More</Link>
                </div>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-4 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="home_single_blog">
                <img src="/assets/img/blog/2.jpg" className="img-fluid" alt="blog" />
                <div className="home_blog_content">
                  <div className="blog_title_info">
                    <h2><Link to="/blog-single">How can use our latest news by Monoline</Link></h2>
                    <span>Sep 01, 2026</span>
                    <span><Link to="/blog">Design</Link></span>
                  </div>
                  <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                  <Link className="home_b_btn" to="/blog-single">Read More</Link>
                </div>
              </div>
            </div>          
            <div className="col-lg-4 col-sm-4 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="home_single_blog">
                <img src="/assets/img/blog/3.jpg" className="img-fluid" alt="blog" />
                <div className="home_blog_content">
                  <div className="blog_title_info">
                    <h2><Link to="/blog-single">Learning and growing in the first year</Link></h2>
                    <span>Sep 02, 2026</span>
                    <span><Link to="/blog">Agency</Link></span>
                  </div>
                  <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                  <Link className="home_b_btn" to="/blog-single">Read More</Link>
                </div>
              </div>
            </div>              
          </div>        
        </div>
      </section>
      {/* END BLOG */}    
      
      {/* CONTACT */}
      <div id="contact" className="contact_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2 className="section-title-white">Say Hello, Let’s Start Something new</h2>
            <p className="section-title-white">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>        
          <div className="row">          
            <div className="offset-lg-1 col-lg-10 col-sm-12 col-xs-12 text-center wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
              <div className="contact">
                <form id="contact-form" onSubmit={handleContactSubmit}>
                  <div className="row">
                    <div className="form-group col-md-6">
                      <input type="text" name="name" className="form-control" placeholder="Name" required />
                    </div>
                    <div className="form-group col-md-6">
                      <input type="email" name="email" className="form-control" placeholder="Email" required />
                    </div>
                    <div className="form-group col-md-12">
                      <input type="text" name="subject" class="form-control" placeholder="Subject" required />
                    </div>
                    <div className="form-group col-md-12">
                      <textarea rows="6" name="message" className="form-control" placeholder="Type your message that on your mind..." required></textarea>
                    </div>
                    <div className="col-md-12 text-center">
                      <button type="submit" value="Send message" name="submit" id="submitButton" className="contact_btn" title="Submit Your Message!">Send Message</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>          
          </div>        
        </div>
      </div>
      {/* END CONTACT */}    
    </>
  );
}
