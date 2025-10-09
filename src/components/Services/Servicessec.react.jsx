import React from 'react';

const Servicessec = () => {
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
    <section className=" bg-light position-relative" style={{
        overflow: "hidden",
        // background: 'linear-gradient(180deg, #F7FAFC 0%, #ffffff 100%)',
        padding: '100px 0 70px'
      }}>
      <div className="container position-relative" style={{zIndex: 1}}>
        <div className="text-center mb-5">
          <h2 className="mb-4 fw-bold" style={{
            color: "#1a2a33",
            fontSize: '2.5rem',
            marginBottom: '1.5rem'
          }}>What We Offer</h2>
          <p className="lead" style={{
            color: "#4A5568",
            maxWidth: "700px",
            margin: "0 auto 3rem",
            lineHeight: '1.8',
            fontSize: '1.125rem'
          }}>
            Our Software & AI Services connect you with top-tier remote professionals, each specializing in a critical area of modern technology. Explore our offerings below to see how we can help you innovate, automate, and accelerate your business growth.
          </p>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/ai-ml" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                ':hover': {
                  transform: 'translateY(-10px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.12)'
                }
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-robot"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>AI / Machine Learning Engineers</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Our AI/ML experts design, build, and deploy intelligent systems tailored to your business needs. From predictive analytics to natural language processing and computer vision, we help you unlock new insights and automate complex tasks for greater efficiency and innovation.
                  </p>
                </div>
              </div>
            </a>
          </div>
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/dedicated-developer" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0 shadow" style={styles.proCardModern}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <i className="fas fa-code" style={styles.icon}></i>
                  <h5 className="card-title mb-2" style={styles.cardTitle}>Dedicated Developers</h5>
                  <p className="card-text mb-0">Hire experienced web, mobile, and backend developers who work as an extension of your team. We deliver robust, scalable, and secure software solutions—customized to your requirements and delivered on time.</p>
                </div>
              </div>
            </a>
          </div>
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/devops-cloud" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0 shadow" style={styles.proCardModern}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <i className="fas fa-cloud" style={styles.icon}></i>
                  <h5 className="card-title mb-2" style={styles.cardTitle}>DevOps & Cloud Engineers</h5>
                  <p className="card-text mb-0">Our DevOps and cloud specialists streamline your development pipeline, automate deployments, and manage cloud infrastructure. We ensure your systems are secure, scalable, and always available—so you can focus on growth.</p>
                </div>
              </div>
            </a>
          </div>
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/qa-testing" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0 shadow" style={styles.proCardModern}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <i className="fas fa-vial" style={styles.icon}></i>
                  <h5 className="card-title mb-2" style={styles.cardTitle}>QA & Testing Engineers</h5>
                  <p className="card-text mb-0">Our QA professionals provide comprehensive manual and automated testing services. We help you deliver flawless products by identifying bugs early, ensuring security, and maintaining the highest quality standards.</p>
                </div>
              </div>
            </a>
          </div>
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/project-management" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0 shadow" style={styles.proCardModern}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <i className="fas fa-tasks" style={styles.icon}></i>
                  <h5 className="card-title mb-2" style={styles.cardTitle}>Project Management</h5>
                  <p className="card-text mb-0">Our certified project managers use agile and proven methodologies to keep your software and AI projects on track. We handle planning, communication, and delivery—so you get results on time and within budget, every time.</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicessec;