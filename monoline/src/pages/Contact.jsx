import React, { useEffect } from 'react';

export default function Contact() {
  useEffect(() => {
    if (window.WOW) {
      try {
        new window.WOW().init();
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
  };

  return (
    <>
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>Contact Us</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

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
    </>
  );
}
