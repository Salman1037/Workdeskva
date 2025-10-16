import React from 'react';

const TeamServices = () => {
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
          }}>Team Building Excellence</h2>
          <p className="lead" style={{
            color: "#4A5568",
            maxWidth: "700px",
            margin: "0 auto 3rem",
            lineHeight: '1.8',
            fontSize: '1.125rem'
          }}>
            Fast, efficient, and reliable team building solutions for your business success
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Remote Team Scaling */}
          <div className="col-md-6 col-lg-6 d-flex align-items-stretch">
            <a href="/remote-team-scaling" style={{textDecoration: 'none', width: '100%'}}>
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-chart-line"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Remote Team Scaling</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Scale your team efficiently with our flexible remote staffing solutions. Add top talent quickly and adjust team size based on your project needs, ensuring optimal resource utilization.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Hire Dedicated Team */}
          <div className="col-md-6 col-lg-6 d-flex align-items-stretch">
            <a href="/hire-dedicated-team" style={{textDecoration: 'none', width: '100%'}}>
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-users"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Hire Dedicated Team</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Get a fully committed team working exclusively on your projects. Our dedicated teams integrate seamlessly with your workflow, bringing expertise and dedication to achieve your goals.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Talent Vetting Process */}
          <div className="col-md-6 col-lg-6 d-flex align-items-stretch">
            <a href="/talent-vetting-process" style={{textDecoration: 'none', width: '100%'}}>
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Talent Vetting Process</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Rigorous screening process to ensure only the best talent joins your team. Technical assessments, communication skills evaluation, and background checks guarantee high-quality professionals.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* 48 Hours Onboarding */}
          <div className="col-md-6 col-lg-6 d-flex align-items-stretch">
            <a href="/onboarding" style={{textDecoration: 'none', width: '100%'}}>
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-clock"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>48 Hours Onboarding</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Quick and efficient team deployment within 48 hours. Our streamlined onboarding process ensures your team is ready to start contributing to your projects immediately.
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

export default TeamServices;