import React from 'react';
import './aihero.css';

const Aihero = () => {
  return (
    <section className="tech_hero_section">
      <div className="hero_bg_wrapper">
        <div className="hero_pattern_overlay"></div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="tech_hero_content">
                <h3>Expert Remote AI Teams</h3>
                {/* <h2>Expert Remote Development</h2> */}
                <p>Build your dream team with top-tier AI Engineers and Developers. Save up to 70% on hiring costs while maintaining excellence.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aihero;
