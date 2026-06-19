import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  useEffect(() => {
    if (window.WOW) {
      try {
        new window.WOW().init();
      } catch (e) {
        console.error(e);
      }
    }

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

    if (window.jQuery && typeof window.jQuery.fn.magnificPopup === 'function') {
      window.jQuery('.video-play').magnificPopup({
        type: 'iframe'
      });
    }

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
      {/* START SECTION TOP */}
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>About us</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END SECTION TOP */}

      {/* ABOUT PAGE */}
      <section className="about_page_area">
        <div className="container">        
          <div className="row text-center">          
            <div className="offset-lg-1 col-lg-10 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_about_content">
                <h2>Prebuilt websites are designed <br /> to save you time.</h2>
                <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.</p>
              </div>
            </div>          
          </div>        
        </div>
      </section>
      {/* END ABOUT PAGE */}
      
      {/* FEATURES */}
      <section className="feature_area section-padding">
        <div className="container">        
          <div className="row text-center">          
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

      {/* START TEAM MEMBERS */}
      <section id="team" className="team_area section-padding">
        <div className="container">                
          <div className="section-title text-center">
            <h2>Brilliant team</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>  
          <div className="row text-center">
            <div className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="our-team">
                <div className="single-team">
                  <img src="/assets/img/team/1.jpg" className="img-fluid" alt="Gary Hunt" />
                  <h3>Gary Hunt</h3>
                  <p>Marketer</p>
                </div>  
                <ul className="social">
                  <li><a href="#" className="ti-facebook facebook"></a></li>
                  <li><a href="#" className="ti-twitter twitter"></a></li>
                  <li><a href="#" className="ti-google google"></a></li>
                </ul>            
              </div>  
            </div>  
            <div className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
              <div className="our-team">
                <div className="single-team">
                  <img src="/assets/img/team/2.jpg" className="img-fluid" alt="Ayoub Fennouni" />
                  <h3>Ayoub Fennouni</h3>
                  <p>Manager</p>
                </div>  
                <ul className="social">
                  <li><a href="#" className="ti-facebook facebook"></a></li>
                  <li><a href="#" className="ti-twitter twitter"></a></li>
                  <li><a href="#" className="ti-google google"></a></li>
                </ul>            
              </div>  
            </div>  
            <div className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.3s" data-wow-offset="0">
              <div className="our-team">
                <div className="single-team">
                  <img src="/assets/img/team/3.jpg" className="img-fluid" alt="Mark Linomit" />
                  <h3>Mark Linomit</h3>
                  <p>Python Developer</p>
                </div>  
                <ul className="social">
                  <li><a href="#" className="ti-facebook facebook"></a></li>
                  <li><a href="#" className="ti-twitter twitter"></a></li>
                  <li><a href="#" className="ti-google google"></a></li>
                </ul>            
              </div>  
            </div>
            <div className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.4s" data-wow-offset="0">
              <div className="our-team">
                <div className="single-team">
                  <img src="/assets/img/team/4.jpg" className="img-fluid" alt="Thompson Luis" />
                  <h3>Thompson Luis</h3>
                  <p>Developer</p>
                </div>  
                <ul className="social">
                  <li><a href="#" className="ti-facebook facebook"></a></li>
                  <li><a href="#" className="ti-twitter twitter"></a></li>
                  <li><a href="#" className="ti-google google"></a></li>
                </ul>            
              </div>  
            </div>    
          </div>      
        </div>
      </section>
      {/* END TEAM MEMBERS */}    
      
      {/* HIRE US */}
      <div className="hire_us_area section-padding">
        <div className="container">      
          <div className="row">          
            <div className="offset-lg-1 col-lg-10 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
              <div className="row">
                <div className="col-lg-4 col-sm-6 col-xs-12">
                  <div className="hire_img">
                    <img src="/assets/img/icon/search.png" className="img-fluid" alt="Hire Icon" />
                  </div>
                </div>  
                <div className="col-lg-8 col-sm-6 col-xs-12">
                  <div className="hire_content">
                    <h2>Want to work with us?</h2>
                    <p>Sed do eiusmod tempor incididunt ut labore Lorem ipsum dolor sit amet consectetur elit.</p>
                    <Link className="btn_one" to="/contact">Contact us</Link>
                  </div>
                </div>    
              </div>  
            </div>          
          </div>        
        </div>
      </div>
      {/* END HIRE US */}
      
      {/* CONTACT */}
      <div id="contact" className="contact_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2 className="section-title-white">Get in touch.</h2>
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
                      <input type="text" name="subject" className="form-control" placeholder="Subject" required />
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
