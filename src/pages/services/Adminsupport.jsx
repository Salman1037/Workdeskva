// import React from 'react';
// import Aihero from '../../components/Services/aihero';
import Companieswork from '../../components/Services/compineswork';
import AdminSupportServices from '../../components/Services/AdminSupportServices';
const Adminsupport = () => {
  return (
    <div>
      <section className="tech_hero_section" style={{
        background: 'linear-gradient(to right, rgba(0,0,0,0.9), rgba(0,0,0,0.7))',
        position: 'relative',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden'
      }}>
        {/* Background overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          // backgroundImage: 'url("../../images/hero/bannersupport.jpg")',
          // backgroundSize: 'cover',
          // backgroundPosition: 'center',
          // opacity: 0.2,
          // zIndex: 1
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="row align-items-center">
            {/* Left Column - Text Content */}
            <div className="col-lg-6">
              <div className="tech_hero_content" style={{
                padding: '40px 0',
                color: '#fff'
              }}>
                <h3 style={{
                  fontSize: '3.2rem',
                  fontWeight: 'bold',
                  marginBottom: '25px',
                  lineHeight: '1.2'
                }}>24/7 Customer Support & Administrative Excellence</h3>
                <p style={{
                  fontSize: '1.2rem',
                  lineHeight: '1.8',
                  marginBottom: '30px',
                  opacity: 0.9
                }}>Enhance your business operations with our dedicated customer support and administrative professionals. Deliver exceptional service while optimizing your operational efficiency.</p>
                
                {/* Adding a CTA button */}
                <button className="btn btn-primary btn-lg" style={{
                  padding: '12px 30px',
                  fontSize: '1.1rem',
                  borderRadius: '50px',
                  boxShadow: '0 4px 15px rgba(0,123,255,0.2)'
                }}>
                  Get Started Now
                </button>
              </div>
            </div>

            {/* Right Column - Video */}
            <div className="col-lg-6">
              <div style={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                height: '500px'
              }}>
                <video
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '20px'
                  }}
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src="../../images/hero/support-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Video Overlay for better text contrast */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(45deg, rgba(0,0,0,0.2), transparent)',
                  borderRadius: '20px'
                }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <AdminSupportServices />
      <Companieswork />
       <section className="calltoaction_section parallaxie" style={{backgroundImage: 'url("assets/images/backgrounds/staffing.jpg")'}}>
   <div className="container text-center text-white py-5">
    <h2 className="display-5 fw-bold mb-3" style={{color: '#fff'}}>Elevate Your Customer Service Experience</h2>
    <p className="lead mb-4" style={{maxWidth: 600, margin: 'auto'}}>Get dedicated customer support and administrative professionals who understand your business needs. Provide round-the-clock support and streamline your operations.</p>
    <a href="contact.php" className="btn btn-light btn-lg px-4 py-2 fw-semibold">Get Started Today</a>
  </div>
</section>

    </div>
  );
};
export default Adminsupport;