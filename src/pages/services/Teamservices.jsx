// import React from 'react';
// import Aihero from '../../components/Services/aihero';
import Companieswork from '../../components/Services/compineswork';
import TeamServicesSection from '../../components/Services/TeamServices';
const TeamServicesPage = () => {
  return (
    <div>
      <section className="tech_hero_section" style={{backgroundImage: 'url("../../images/hero/bannerteam.jpg")'}}>
      <div className="hero_bg_wrapper">
        <div className="hero_pattern_overlay"></div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="tech_hero_content">
                <h3>Build Your Perfect Remote Team</h3>
                <p>Access top talent and build high-performing remote teams tailored to your needs. From dedicated teams to project-based solutions, we help you scale efficiently.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
      <TeamServicesSection />
      <Companieswork />
       <section className="calltoaction_section parallaxie" style={{backgroundImage: 'url("assets/images/backgrounds/staffing.jpg")'}}>
   <div className="container text-center text-white py-5">
    <h2 className="display-5 fw-bold mb-3" style={{color: '#fff'}}>Ready to Build Your Dream Team?</h2>
    <p className="lead mb-4" style={{maxWidth: 600, margin: 'auto'}}>Let's discuss your team requirements and create the perfect remote team solution for your business. Get started with expert talent today.</p>
    <a href="contact.php" className="btn btn-light btn-lg px-4 py-2 fw-semibold">Build Your Team</a>
  </div>
</section>

    </div>
  );
};
export default TeamServicesPage;