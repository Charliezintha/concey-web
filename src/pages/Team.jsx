import React, { useEffect } from 'react';

export default function Team() {
  useEffect(() => {
    if (window.WOW) {
      try {
        new window.WOW().init();
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const team = [
    { name: "Gary Hunt", role: "Marketer", img: "/assets/img/team/1.jpg" },
    { name: "Ayoub Fennouni", role: "Manager", img: "/assets/img/team/2.jpg" },
    { name: "Mark Linomit", role: "Python Developer", img: "/assets/img/team/3.jpg" },
    { name: "Thompson Luis", role: "Developer", img: "/assets/img/team/4.jpg" }
  ];

  return (
    <>
      <section className="section-top" style={{ backgroundImage: 'url(/assets/img/bg/section-top.png)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>Our Team</h1>    
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="team_area section-padding">
        <div className="container">                
          <div className="section-title text-center">
            <h2>Brilliant team members</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>  
          <div className="row text-center">
            {team.map((member, idx) => (
              <div key={idx} className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay={`${0.1 * (idx + 1)}s`} data-wow-offset="0">
                <div className="our-team">
                  <div className="single-team">
                    <img src={member.img} className="img-fluid" alt={member.name} />
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>  
                  <ul className="social">
                    <li><a href="#" className="ti-facebook facebook"></a></li>
                    <li><a href="#" className="ti-twitter twitter"></a></li>
                    <li><a href="#" className="ti-google google"></a></li>
                  </ul>            
                </div>  
              </div>
            ))}
          </div>      
        </div>
      </section>
    </>
  );
}
