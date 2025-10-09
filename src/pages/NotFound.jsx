import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="py-5" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      background: 'linear-gradient(180deg, #F7FAFC 0%, #ffffff 100%)'
    }}>
      <div className="container text-center">
        <h1 className="display-1 fw-bold mb-4" style={{color: '#0066FF'}}>404</h1>
        <h2 className="mb-4">Page Not Found</h2>
        <p className="lead mb-5">
          We're sorry, the page you requested could not be found.
          <br />
          Please check the URL or return to our homepage.
        </p>
        <Link to="/" className="btn btn-primary btn-lg px-5">
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;