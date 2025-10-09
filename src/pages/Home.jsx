import React from 'react';
// import Header from '../components/Header';
import Hero from '../components/Hero';
import WhyHireWithWorkdeskVA from '../components/WhyHire';
import GetToKnowWorkDeskVA from '../components/GetToKnow';
import CountUpStats from '../components/CountUpStats';
import HireService from '../components/Hireservice';
import Casestudy from '../components/Casestudy';
import OurTechnologies from '../components/ourtechnologies';
import Clientlogos from '../components/logosloop';
import WorkProcess from '../components/Workprocess';
// import Footer from '../components/Footer';
import OurTeam from '../components/Ourteam';
import Contact from '../components/contact';
import Testimonial from '../components/Testimonial';

function Home() {
  return (
    <div>
      <Hero />
      <WhyHireWithWorkdeskVA />
      <CountUpStats />
      <GetToKnowWorkDeskVA />
      <Casestudy />
      <OurTechnologies />
      {/* <ScrollVelocity texts={['React Bits', 'Scroll Down']} velocity={100} className="custom-scroll-text" /> */}
      <WorkProcess />
      <Clientlogos />
      <HireService />
      <Testimonial />
      <OurTeam />
      <Contact />
    </div>
  );
}

export default Home;
