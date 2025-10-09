import React from 'react';

const Digitalsec = () => {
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
          }}>Digital Marketing Services</h2>
          <p className="lead" style={{
            color: "#4A5568",
            maxWidth: "700px",
            margin: "0 auto 3rem",
            lineHeight: '1.8',
            fontSize: '1.125rem'
          }}>
            Boost your online presence with our comprehensive digital marketing solutions. We help you reach your target audience and drive measurable results for your business.
          </p>
        </div>
        <div className="row g-4 justify-content-center">
          {/* Email Marketing */}
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/email-marketing" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-envelope"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Email Marketing</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Create engaging email campaigns that convert. We help you build subscriber lists, design compelling newsletters, and automate your email marketing for maximum ROI.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* SEO Optimization */}
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/seo-optimization" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-search"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>SEO Optimization</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Improve your search engine rankings with our comprehensive SEO services. We optimize your website, content, and technical elements to increase organic traffic.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* E-commerce Services */}
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/ecommerce-marketing" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-shopping-cart"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>E-commerce Services</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Boost your online store's performance with our e-commerce marketing solutions. From product listings to checkout optimization, we help increase sales.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Content Writing */}
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/content-writing" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-pen"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Content Writing</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Engage your audience with compelling content. Our expert writers create SEO-friendly blog posts, articles, website copy, and marketing materials that drive results.
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Research and Reporting */}
          <div className="col-md-6 col-lg-4 d-flex align-items-stretch">
            <a href="/services/marketing-research" className="text-decoration-none w-100 h-100">
              <div className="card h-100 border-0" style={{
                ...styles.proCardModern,
                transform: 'translateY(0)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
              }}>
                <div className="card-body text-center d-flex flex-column align-items-center justify-content-center">
                  <div style={styles.icon}>
                    <i className="fas fa-chart-line"></i>
                  </div>
                  <h5 className="card-title" style={styles.cardTitle}>Research and Reporting</h5>
                  <p className="card-text" style={{color: '#4A5568', lineHeight: '1.8', fontSize: '1rem'}}>
                    Make data-driven decisions with our comprehensive analytics and reporting. We track KPIs, analyze competitors, and provide actionable marketing insights.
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

export default Digitalsec;