import React from 'react';

const AdminSupportServices = () => {
  const styles = {
    proCardModern: {
      borderRadius: '20px',
      transition: 'all 0.3s ease-in-out',
      background: '#fff',
      padding: '2rem',
      border: 'none',
      height: '100%',
      cursor: 'pointer'
    },
    icon: {
      fontSize: '48px',
      color: '#0066FF',
      marginBottom: '25px',
      background: 'rgba(0, 102, 255, 0.1)',
      width: '90px',
      height: '90px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease'
    },
    cardTitle: {
      color: '#1a2a33',
      fontSize: '22px',
      fontWeight: '700',
      marginBottom: '1rem'
    }
  };

  return (
    <section className="section_space position-relative" style={{
      overflow: "hidden",
      background: 'linear-gradient(180deg, #F7FAFC 0%, #ffffff 100%)',
      padding: '100px 0 120px'
    }}>
      <div className="container position-relative" style={{zIndex: 1}}>
        <div className="text-center mb-5">
          <h2 className="mb-4 fw-bold" style={{
            color: "#1a2a33",
            fontSize: '2.5rem',
            marginBottom: '1.5rem'
          }}>Our Support Services</h2>
          <p className="lead" style={{
            color: "#4A5568",
            maxWidth: "700px",
            margin: "0 auto 3rem",
            lineHeight: '1.8',
            fontSize: '1.125rem'
          }}>
            Comprehensive customer support and administrative solutions to enhance your business operations
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Admin Support */}
          <div className="col-md-6 col-lg-6 d-flex align-items-stretch">
            <a href="/admin-support" style={{textDecoration: 'none', width: '100%'}}>
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-tasks"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Admin Support</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Comprehensive administrative assistance including data entry, document management, scheduling, email management, and day-to-day operational tasks to keep your business running smoothly.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Customer Support */}
          <div className="col-md-6 col-lg-6 d-flex align-items-stretch">
            <a href="/customer-support" style={{textDecoration: 'none', width: '100%'}}>
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-headset"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Customer Support</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    24/7 customer service excellence with dedicated support representatives handling inquiries, resolving issues, and ensuring highest levels of customer satisfaction across all time zones.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Live Chat Support */}
          <div className="col-md-6 col-lg-6 d-flex align-items-stretch">
            <a href="/live-chat-support" style={{textDecoration: 'none', width: '100%'}}>
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-comments"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Live Chat Support</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Real-time chat support services with quick response times, personalized assistance, and professional communication to engage with your customers instantly and resolve their queries effectively.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Technical Support */}
          <div className="col-md-6 col-lg-6 d-flex align-items-stretch">
            <a href="/technical-support" style={{textDecoration: 'none', width: '100%'}}>
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-tools"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Technical Support</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Expert technical assistance for troubleshooting, product support, and system maintenance. Our skilled team ensures smooth operation of your technical infrastructure and swift resolution of technical issues.
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminSupportServices;