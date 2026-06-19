import React, { useEffect } from 'react';

export default function Faq() {
  useEffect(() => {
    if (window.WOW) {
      try {
        new window.WOW().init();
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const faqs = [
    { q: "What is your UX Research process?", a: "We analyze target user personas, conduct interviews, perform competitor audits, and map out workflows to build highly intuitive products." },
    { q: "How long does a website redesign typically take?", a: "Redesigns typically take 4-8 weeks depending on scope, including planning, design mockups, front-end development, and cross-browser testing." },
    { q: "Do you offer post-launch support services?", a: "Yes, we offer monthly maintenance, speed optimizations, server monitoring, security updates, and feature additions." },
    { q: "Is the final source code fully responsive and customized?", a: "Absolutely. All our deliverables are fully responsive, optimized for mobile devices, and designed to match your specific guidelines." }
  ];

  return (
    <>
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>Faq Page</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 col-md-12">
              <div className="faq-content">
                <h2 style={{ marginBottom: '30px', textAlign: 'center' }}>Frequently Asked Questions</h2>
                <div className="accordion" id="faqAccordion">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="card" style={{ marginBottom: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
                      <div className="card-header" id={`heading${idx}`} style={{ background: '#f9f9f9', padding: '15px' }}>
                        <h5 className="mb-0">
                          <button className="btn btn-link" type="button" data-toggle="collapse" data-target={`#collapse${idx}`} aria-expanded="true" aria-controls={`collapse${idx}`} style={{ color: '#333', textDecoration: 'none', fontWeight: 'bold', width: '100%', textAlign: 'left' }}>
                            {faq.q}
                          </button>
                        </h5>
                      </div>
                      <div id={`collapse${idx}`} className={`collapse ${idx === 0 ? 'show' : ''}`} aria-labelledby={`heading${idx}`} data-parent="#faqAccordion">
                        <div className="card-body" style={{ padding: '20px', fontSize: '15px', lineHeight: '1.6', borderTop: '1px solid #ddd' }}>
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
