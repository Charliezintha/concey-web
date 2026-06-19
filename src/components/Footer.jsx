import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
  };

  return (
    <div className="footer" style={{ backgroundImage: 'url(/assets/img/bg/footer.png)', backgroundSize: 'cover' }}>
      <div className="container">    
        <div className="row footer_bg">            
          <div className="col-lg-3 col-sm-6 col-xs-12">
            <div className="footer_logo">
              <img src="/assets/img/logo.png" alt="Logo" />
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae risus nec dui venenatis dignissim.</p>
            </div>
            <div className="social_profile">
              <ul>
                <li><a href="#" className="f_facebook"><i className="fa fa-facebook" title="Facebook"></i></a></li>
                <li><a href="#" className="f_twitter"><i className="fa fa-youtube" title="Twitter"></i></a></li>
                <li><a href="#" className="f_instagram"><i className="fa fa-instagram" title="Instagram"></i></a></li>
                <li><a href="#" className="f_linkedin"><i className="fa fa-linkedin" title="LinkedIn"></i></a></li>
              </ul>
            </div>              
          </div>            
          <div className="col-lg-3 col-sm-6 col-xs-12">
            <div className="single_footer">
              <h4>Frequently Asked Questions</h4>
              <ul>
                <li><Link to="/faq">Privacy & Security</Link></li>
                <li><Link to="/faq">Terms of Service</Link></li>
                <li><Link to="/faq">Communications</Link></li>
                <li><Link to="/faq">Referral Terms</Link></li>
                <li><Link to="/faq">Disclaimers</Link></li>
              </ul>
            </div>
          </div>  
          <div className="col-lg-3 col-sm-6 col-xs-12">
            <div className="single_footer">
              <h4>Company</h4>
              <ul>
                <li><Link to="/about">Licenses</Link></li>
                <li><Link to="/services">Market API</Link></li>
                <li><Link to="/team">Careers and Job</Link></li>
                <li><Link to="/about">Emplois en France</Link></li>
                <li><Link to="/about">Jobs in Deutschland</Link></li>            
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6 col-xs-12">
            <div className="newsletter-form">
              <h4>Subscribe for get updates</h4>
              <form id="mc-embedded-subscribe-form" name="mc-embedded-subscribe-form" className="validate" onSubmit={handleSubscribe}>
                <div className="input-group input-group-lg newsletter">
                  <input type="email" name="EMAIL" className="subscribe__input" placeholder="Email Address" required />
                  <button type="submit" className="subs_btn">Subscribe</button>
                </div>
              </form>
            </div>
          </div>    
        </div>    
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="footer_copyright">
              <p>&copy; {new Date().getFullYear()} Monoline. All Rights Reserved by <a href="https://bestwpware.com/" target="_blank" rel="noopener noreferrer">Bestwpware</a></p>
              <p>Distributed by <a href="https://themewagon.com" target="_blank" rel="noopener noreferrer">ThemeWagon</a></p>
            </div>
          </div>
        </div>        
      </div>
    </div>
  );
}
