// import React from 'react';
// import Aihero from '../../components/Services/aihero';
import Companieswork from '../../components/Services/compineswork';
import Digitalssec from '../../components/Services/Digitalsec';
const Aisoftware = () => {
  return (
    <div>
      <section className="tech_hero_section" style={{backgroundImage: 'url("../../images/hero/bannerdig.jpg")'}}>
      <div className="hero_bg_wrapper">
        <div className="hero_pattern_overlay"></div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="tech_hero_content">
                <h3>Digital Marketing Excellence</h3>
                {/* <h2>Expert Remote Development</h2> */}
                <p>Transform your online presence with our expert digital marketing strategies. Drive growth and maximize ROI with our comprehensive marketing solutions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
      <Digitalssec />
      <Companieswork />
       <section className="calltoaction_section parallaxie" style={{backgroundImage: 'url("assets/images/backgrounds/staffing.jpg")'}}>
   <div className="container text-center text-white py-5">
    <h2 className="display-5 fw-bold mb-3" style={{color: '#fff'}}>Boost Your Digital Presence Today</h2>
    <p className="lead mb-4" style={{maxWidth: 600, margin: 'auto'}}>Let our digital marketing experts create a customized strategy to grow your business online. From SEO to social media, we've got you covered.</p>
    <a href="contact.php" className="btn btn-light btn-lg px-4 py-2 fw-semibold">Start Marketing Now</a>
  </div>
</section>

    </div>
  );
};
export default Aisoftware;