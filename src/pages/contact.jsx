import React from 'react';


const Contact = () => {
  return (
    <div >
      {/* Page Header Section */}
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
              }}>Contact us</h1>
              <p style={{
                fontSize: '1.2rem',
                maxWidth: '800px',
                margin: '0 auto',
                lineHeight: '1.6',
                textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
              }}>Get in Touch with Our Expert Team for Professional Virtual Assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="contact-section" style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="row">
            {/* Left Side - Contact Information */}
            <div className="col-lg-5 mb-5 mb-lg-0">
              <div className="contact-info pe-lg-4">
                <h2 className="section-title mb-4">Contact Us</h2>
                <p className="text-muted mb-5">
                  Ready to transform your business with our expert virtual assistance? 
                  Reach out to us through any of these channels, and we'll respond within 24 hours.
                </p>

                  {/* Contact Details */}
                <div className="contact-details">
                  {/* Location */}
                  <div className="contact-item d-flex align-items-center mb-4">
                    <div className="icon-box me-3" style={{
                      background: '#f8f9fa',
                      padding: '15px',
                      borderRadius: '10px'
                    }}>
                      <i className="fas fa-map-marker-alt" style={{ color: '#23a1ab', fontSize: '24px' }}></i>
                    </div>
                    <div>
                      <h5 className="mb-1">Global Office</h5>
                      <p className="mb-0 text-muted">Remote-First Company, Serving Worldwide</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="contact-item d-flex align-items-center mb-4">
                    <div className="icon-box me-3" style={{
                      background: '#f8f9fa',
                      padding: '15px',
                      borderRadius: '10px'
                    }}>
                      <i className="fas fa-envelope" style={{ color: '#23a1ab', fontSize: '24px' }}></i>
                    </div>
                    <div>
                      <h5 className="mb-1">Email Support</h5>
                      <p className="mb-0 text-muted">info@workdeskva.com</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="contact-item d-flex align-items-center mb-4">
                    <div className="icon-box me-3" style={{
                      background: '#f8f9fa',
                      padding: '15px',
                      borderRadius: '10px'
                    }}>
                      <i className="fas fa-phone-alt" style={{ color: '#23a1ab', fontSize: '24px' }}></i>
                    </div>
                    <div>
                      <h5 className="mb-1">24/7 Support</h5>
                      <p className="mb-0 text-muted">+1 (800) WORKDESK</p>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="contact-item d-flex align-items-center">
                    <div className="icon-box me-3" style={{
                      background: '#f8f9fa',
                      padding: '15px',
                      borderRadius: '10px'
                    }}>
                      <i className="fas fa-globe" style={{ color: '#23a1ab', fontSize: '24px' }}></i>
                    </div>
                    <div>
                      <h5 className="mb-1">Global Coverage</h5>
                      <p className="mb-0 text-muted">24/7 Support Across All Time Zones</p>
                    </div>
                  </div>
                </div>               
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="col-lg-7">
              <div className="contact-form-wrapper" style={{
                background: 'white',
                borderRadius: '15px',
                padding: '40px',
                boxShadow: '0 0 10px rgba(0,0,0,0.1)'
              }}>
                <h3 className="mb-4">Send Us a Message</h3>
                <form className="contact-form">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Your Name*"
                        required
                        style={{ padding: '12px 15px' }}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Your Email*"
                        required
                        style={{ padding: '12px 15px' }}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="Phone Number"
                        style={{ padding: '12px 15px' }}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <select className="form-select" style={{ padding: '12px 15px' }}>
                        <option selected disabled>Select Service</option>
                        <option>Virtual Assistant</option>
                        <option>Web Development</option>
                        <option>Digital Marketing</option>
                        <option>Content Writing</option>
                        <option>Other Services</option>
                      </select>
                    </div>
                    <div className="col-12 mb-3">
                      <textarea
                        className="form-control"
                        rows="5"
                        placeholder="Your Message*"
                        required
                        style={{ padding: '12px 15px' }}
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        style={{
                          padding: '12px 30px',
                          background: '#23a1ab',
                          border: 'none',
                          fontWeight: '600'
                        }}
                      >
                        Send Message
                        <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section" style={{ padding: '0' }}>
        <div className="container-fluid p-0">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30596098663!2d-74.25987363344967!3d40.69714941680757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1635167158395!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
