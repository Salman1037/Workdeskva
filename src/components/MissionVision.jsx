import React from 'react';
import './MissionVision.css';

const MissionVision = () => {
    return (
        <section className="mission-vision-section">
            <div className="container">
                <div className="row">
                    <div className="col-12 text-center">
                        <div className="our-vision">
                            <h2>Our Vision</h2>
                            <div className="vision-statement">
                                <h3>To reimagine how the world works.</h3>
                            </div>
                        </div>
                        <div className="our-mission mt-5">
                            <h2>Our Mission</h2>
                            <div className="mission-statement">
                                <h3>To connect the dots between impactful jobs and great global hires.</h3>
                            </div>
                            <div className="dot-pattern-animation">
                                {/* We'll add the animated dot pattern here */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MissionVision;