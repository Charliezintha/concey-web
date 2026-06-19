import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  useEffect(() => {
    if (window.WOW) {
      try {
        new window.WOW().init();
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const tiers = [
    { title: "Starter", price: "$49", features: ["1 Web Design", "2 Social Profiles", "10 SEO Audits", "Email Support"] },
    { title: "Standard", price: "$99", features: ["3 Web Designs", "5 Social Profiles", "50 SEO Audits", "24/7 Phone Support"] },
    { title: "Enterprise", price: "$199", features: ["Unlimited Designs", "Unlimited Profiles", "Unlimited Audits", "Dedicated Support Manager"] }
  ];

  return (
    <>
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>Pricing Plans</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row text-center">
            {tiers.map((tier, idx) => (
              <div key={idx} className="col-lg-4 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay={`${0.1 * (idx + 1)}s`}>
                <div className="pricing-box" style={{ background: '#f9f9f9', padding: '40px 30px', borderRadius: '4px', border: '1px solid #eee', marginBottom: '30px' }}>
                  <h3 style={{ textTransform: 'uppercase', marginBottom: '20px' }}>{tier.title}</h3>
                  <h2 style={{ fontSize: '50px', fontWeight: 'bold', color: '#ff5e14', marginBottom: '30px' }}>{tier.price}<span style={{ fontSize: '16px', fontWeight: 'normal', color: '#777' }}> /mo</span></h2>
                  <ul className="list-unstyled" style={{ marginBottom: '30px', lineHeight: '2.5' }}>
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx}>{feature}</li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn_one" style={{ padding: '12px 30px', display: 'inline-block' }}>Get Started</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
