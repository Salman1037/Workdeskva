import React from 'react';
// import GetToKnowEdge from '../components/GetToKnowEdge';
import Ourteam from '../components/Ourteam';
import CountUpStats from '../components/CountUpStats';
import Testimonial from '../components/Testimonial';
import MissionVision from '../components/MissionVision';
import TrustSection from '../components/TrustSection';
import CeoMessage from '../components/CeoMessage';


const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        position: 'relative', 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        color: '#fff',
        textAlign: 'center',
        overflow: 'hidden',
        marginTop: '-90px' // Compensate for header height
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.4)', // Slightly lighter overlay
          zIndex: 1
        }}></div>
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            marginTop: '80px',
            position: 'absolute',
            top: '50%',
            left: '50%',
            minWidth: '100%',
            minHeight: '100%',
            width: 'auto',
            height: 'auto',
            transform: 'translate(-50%, -50%)',
            objectFit: 'cover',
            zIndex: 0
          }}
        >
          <source src="/images/hero/hero-background.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="container" style={{
          position: 'relative',
          zIndex: 2,
          padding: '120px 20px',
          marginTop: '60px' // Add space from top
        }}>
          <div className="row">
            <div className="col-lg-12">
              <h1 style={{
                color: '#fff',
                fontSize: '4rem',
                fontWeight: 'bold',
                marginBottom: '25px',
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                marginTop: '40px' // Add more space above title
              }}>About Us</h1>
              <p style={{
                fontSize: '1.2rem',
                maxWidth: '800px',
                margin: '0 auto',
                lineHeight: '1.6',
                textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
              }}>Discover Our Story, Mission, and the Team Behind Our Success</p>
            </div>
          </div>
        </div>
      </section>

      {/* Get To Know Edge Section */}
      {/* <GetToKnowEdge /> */}

      {/* Mission & Vision Section */}
      <MissionVision />
          {/* CEO Message Section */}
      <CeoMessage />

      {/* Trust Section */}
      <TrustSection />

      {/* Statistics Section */}
      <CountUpStats />

      {/* Our Team Section */}
      <Ourteam />

  

      {/* Testimonials Section */}
      <Testimonial />
    </div>
  );
};

export default About;