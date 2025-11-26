import React, { useEffect, useRef } from 'react';
import CompanyInfo from '../../components/CompanyInfo';

const It_and_software = () => {
 const canvasRef = useRef(null);
     const mousePosRef = useRef(null);
     const pointsRef = useRef([]);
     const animationRef = useRef(null);
   
     const maxDist = 200;
     const colour = "#FFFFFF";
   
     useEffect(() => {
       const canvas = canvasRef.current;
       const ctx = canvas.getContext("2d");
   
       // Point constructor
       class Point {
         constructor() {
           this.x = (Math.random() * (canvas.width + maxDist)) - (maxDist / 2);
           this.y = (Math.random() * (canvas.height + maxDist)) - (maxDist / 2);
           this.vx = (Math.random() * 2) - 1;
           this.vy = (Math.random() * 2) - 1;
           this.dia = Math.random() * 3 + 1;
         }
       }
   
       // Generate points
       const generatePoints = (amount) => {
         pointsRef.current = [];
         for (let i = 0; i < amount; i++) {
           pointsRef.current.push(new Point());
         }
       };
   
       // Draw function
       const draw = (obj) => {
         ctx.beginPath();
         ctx.fillStyle = colour;
         if (obj.dia) {
           ctx.arc(obj.x, obj.y, obj.dia, 0, 2 * Math.PI);
         } else {
           ctx.arc(obj.x, obj.y, 2, 0, 2 * Math.PI);
         }
         ctx.closePath();
         ctx.fill();
       };
   
       // Update function
       const update = (obj) => {
         obj.x += obj.vx;
         obj.y += obj.vy;
         if (obj.x > canvas.width + (maxDist / 2)) {
           obj.x = -(maxDist / 2);
         } else if (obj.x < -(maxDist / 2)) {
           obj.x = canvas.width + (maxDist / 2);
         }
         if (obj.y > canvas.height + (maxDist / 2)) {
           obj.y = -(maxDist / 2);
         } else if (obj.y < -(maxDist / 2)) {
           obj.y = canvas.height + (maxDist / 2);
         }
       };
   
       // Collision detection and line drawing
       const collision = (obj, dist) => {
         let temp;
         for (let i = 0; i < pointsRef.current.length; i++) {
           if (obj !== pointsRef.current[i]) {
             temp = Math.sqrt(
               Math.pow((obj.x - pointsRef.current[i].x), 2) + 
               Math.pow((obj.y - pointsRef.current[i].y), 2)
             );
             if (temp < dist) {
               ctx.beginPath();
               ctx.moveTo(obj.x, obj.y);
               ctx.strokeStyle = `rgba(255,255,255,${0.8 * Math.pow((dist - temp) / dist, 5)})`;
               ctx.moveTo(obj.x, obj.y);
               ctx.lineTo(pointsRef.current[i].x, pointsRef.current[i].y);
               ctx.closePath();
               ctx.stroke();
             }
           }
         }
       };
   
       // Main animation loop
       const pointFun = () => {
         ctx.clearRect(0, 0, canvas.width, canvas.height);
         if (mousePosRef.current) {
           collision(mousePosRef.current, maxDist * 2);
           draw(mousePosRef.current);
         }
         for (let i = 0; i < pointsRef.current.length; i++) {
           collision(pointsRef.current[i], maxDist);
           draw(pointsRef.current[i]);
           update(pointsRef.current[i]);
         }
       };
   
       // Resize canvas
       const resizeCanvas = () => {
         canvas.width = document.documentElement.clientWidth;
         canvas.height = window.innerHeight;
         generatePoints(170);
         pointFun();
       };
   
       // Mouse move handler
       const handleMouseMove = (evt) => {
         const rect = canvas.getBoundingClientRect();
         mousePosRef.current = {
           x: evt.clientX - rect.left,
           y: evt.clientY - rect.top
         };
       };
   
       // Initialize
       resizeCanvas();
       pointFun();
   
       // Start animation
       const interval = setInterval(pointFun, 16);
       animationRef.current = interval;
   
       // Event listeners
       window.addEventListener('resize', resizeCanvas);
       canvas.addEventListener('mousemove', handleMouseMove);
   
       // Cleanup
       return () => {
         clearInterval(interval);
         window.removeEventListener('resize', resizeCanvas);
         canvas.removeEventListener('mousemove', handleMouseMove);
       };
     }, []);
   
     return (
       <div style={{ 
         overflow: 'hidden',
         width: '100%',
         maxWidth: '100vw',
         position: 'relative',
            paddingTop: '130px'
       }}>
         <div style={{ 
           margin: 0, 
           padding: 0, 
           overflow: 'hidden',
           width: '100%',
           height: '60vh',
           position: 'relative'
         }}>
           <canvas
             ref={canvasRef}
             id="canvas"
             style={{
               overflow: 'hidden',
               cursor: 'none',
               position: 'absolute',
               top: 0,
               left: 0,
               width: '100%',
               height: '100%',
               background: 'linear-gradient(to bottom, #306873, #52A7B0)'
             }}
           />
           <div style={{
             position: 'absolute',
             top: '50%',
             left: '50%',
             transform: 'translate(-50%, -50%)',
             textAlign: 'center',
             zIndex: 1
           }}>
             <h2 style={{
               color: '#ffffff',
               fontSize: '3rem',
               fontWeight: 'bold',
               textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
               maxWidth: '800px',
               margin: '0 auto'
             }}>
               <span className="workdeskva-brand"><span className="workdeskva-bold">Work</span> <span className="workdeskva-light">Desk</span> <span className="workdeskva-va">VA</span></span> — Remote Staffing for IT & Software Teams
             </h2>
             <p style={{
               color: '#ffffff',
               fontSize: '1.25rem',
               marginTop: '1rem',
               textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
               maxWidth: '600px',
               margin: '1rem auto 0'
             }}>
               Scale engineering capacity with vetted remote developers, DevOps/SRE, QA engineers, and product specialists who plug into your stack and processes.
             </p>
           </div>
         </div>
         
    
       <section className="section_space bg-white">
         <div className="container">
           {/* Service Description */}
           <div className="row justify-content-center mb-5">
             <div className="col-lg-10">
               <div className="heading_block">
                 <h2 className="heading_text mb-4">Remote Teams for IT & Software Development</h2>
                 <p className="heading_description mb-4">
                   <span className="workdeskva-brand"><span className="workdeskva-bold">Work</span><span className="workdeskva-light">Desk</span><span className="workdeskva-va">VA</span></span> provides vetted remote engineers and technical teams to accelerate product development, support platform reliability, and augment your in-house capabilities without long hiring cycles.
                 </p>
                 <p className="heading_description mb-4">
                   Our talent spans frontend and backend development, DevOps/SRE, QA and test automation, and technical product support. We integrate with your CI/CD, code review, and project workflows to deliver results fast and securely.
                 </p>
                 <div className="row mt-5">
                   <div className="col-md-6">
                     <div className="iconbox_block layout_icon_left mb-4">
                       <div className="iconbox_content">
                        <h4 className="iconbox_title">Engineering Excellence</h4>
                        <p>Experienced developers and engineers who deliver clean, maintainable code and reliable feature delivery aligned with your architecture.
                        </p>
                       </div>
                     </div>
                   </div>
                   <div className="col-md-6">
                     <div className="iconbox_block layout_icon_left mb-4">
                       <div className="iconbox_content">
                        <h4 className="iconbox_title">DevOps & Reliability</h4>
                        <p>DevOps and SRE specialists who improve deployment pipelines, monitoring and incident response to keep systems up and performant.</p>
                       </div>
                     </div>
                   </div>
                   <div className="col-md-6">
                     <div className="iconbox_block layout_icon_left mb-4">
                       <div className="iconbox_content">
                        <h4 className="iconbox_title">Scalable Engineering Teams</h4>
                        <p>Flexible resourcing to ramp up for sprints, launches, or ongoing platform maintenance, delivered by skilled remote teams.</p>
                       </div>
                     </div>
                   </div>
                   <div className="col-md-6">
                     <div className="iconbox_block layout_icon_left mb-4">
                       <div className="iconbox_content">
                        <h4 className="iconbox_title">Quality Assurance</h4>
                        <p>Dedicated QA and automation engineers who enforce testing standards and help reduce regressions and production incidents.</p>
                       </div>
                     </div>
                   </div>
                 </div>
                 <div className="mt-4">
                   <p className="heading_description">
                     <span className="workdeskva-brand"><span className="workdeskva-bold">Work</span><span className="workdeskva-light">Desk</span><span className="workdeskva-va">VA</span></span> has partnered with startups and enterprises across industries to build and maintain robust software platforms. We provide secure, compliant remote staffing solutions that adapt to your tech stack and delivery model.
                   </p>
                 </div>
                 <div className="row mt-4">
                   <div className="col-md-6">
                     <ul className="icon_list unordered_list_block">
                       <li>
                         <i className="fas fa-check icon_list_icon"></i>
                        <span>Experienced in working with complex codebases and secure development workflows</span>
                      </li>
                      <li>
                        <i className="fas fa-check icon_list_icon"></i>
                        <span>On-call and follow-the-sun support options for production systems</span>
                      </li>
                      <li>
                        <i className="fas fa-check icon_list_icon"></i>
                        <span>Custom workflows that integrate with your CI/CD and code review processes</span>
                       </li>
                     </ul>
                   </div>
                   <div className="col-md-6">
                     <ul className="icon_list unordered_list_block">
                       <li>
                         <i className="fas fa-check icon_list_icon"></i>
                        <span>Regular engineering reports, sprint metrics, and uptime dashboards</span>
                       </li>
                       <li>
                         <i className="fas fa-check icon_list_icon"></i>
                        <span>Secure development practices and access controls</span>
                       </li>
                       <li>
                         <i className="fas fa-check icon_list_icon"></i>
                        <span>Continuous delivery improvements and performance tuning</span>
                       </li>
                     </ul>
                   </div>
                 </div>
               </div>
             </div>
           </div>
           <CompanyInfo/>
           <div className="row mt-5">
             <div className="col-lg-12">
               <div className="heading_block mb-5">
                 <h2 className="heading_text">Benefits of <span className="workdeskva-brand"><span className="workdeskva-bold">Work</span><span className="workdeskva-light">Desk</span> <span className="workdeskva-va">VA</span></span> IT & Software Talent</h2>
               </div>
             </div>
           </div>
           <div className="row g-4 mb-5">
             <div className="col-lg-4 d-flex">
               <div className="iconbox_block" style={{
                 border: '1px solid var(--bs-border-color)', 
                 borderRadius: 'var(--bs-border-radius)',
                 height: '100%',
                 padding: '40px 30px',
                 width: '100%',
                 display: 'flex',
                 flexDirection: 'column',
                 alignItems: 'flex-start'
               }}>
                 <div style={{
                   width: '80px',
                   height: '80px',
                   borderRadius: '50%',
                   backgroundColor: 'rgba(135, 206, 235, 0.2)',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                   marginBottom: '25px'
                 }}>
                   <i className="fas fa-chart-line" style={{ color: '#1995A2', fontSize: '24px' }}></i>
                 </div>
                 <h3 className="iconbox_title" style={{ fontSize: '24px', marginBottom: '20px', color: '#0C5660' }}>Faster Feature Delivery</h3>
                 <p style={{ fontSize: '16px', lineHeight: '1.6', margin: 0 }}>Remote engineering teams that accelerate development cycles, reduce technical debt, and speed up time-to-market.</p>
               </div>
             </div>
             <div className="col-lg-4 d-flex">
               <div className="iconbox_block" style={{
                 border: '1px solid var(--bs-border-color)', 
                 borderRadius: 'var(--bs-border-radius)',
                 height: '100%',
                 padding: '40px 30px',
                 width: '100%',
                 display: 'flex',
                 flexDirection: 'column',
                 alignItems: 'flex-start'
               }}>
                 <div style={{
                   width: '80px',
                   height: '80px',
                   borderRadius: '50%',
                   backgroundColor: 'rgba(135, 206, 235, 0.2)',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                   marginBottom: '25px'
                 }}>
                   <i className="fas fa-shield-alt" style={{ color: '#1995A2', fontSize: '24px' }}></i>
                 </div>
                 <h3 className="iconbox_title" style={{ fontSize: '24px', marginBottom: '20px', color: '#0C5660' }}>Robust QA & Testing</h3>
                 <p style={{ fontSize: '16px', lineHeight: '1.6', margin: 0 }}>Automation and manual testing resources to maintain release quality and reduce post-release defects.</p>
               </div>
             </div>
             <div className="col-lg-4 d-flex">
               <div className="iconbox_block" style={{
                 border: '1px solid var(--bs-border-color)', 
                 borderRadius: 'var(--bs-border-radius)',
                 height: '100%',
                 padding: '40px 30px',
                 width: '100%',
                 display: 'flex',
                 flexDirection: 'column',
                 alignItems: 'flex-start'
               }}>
                 <div style={{
                   width: '80px',
                   height: '80px',
                   borderRadius: '50%',
                   backgroundColor: 'rgba(135, 206, 235, 0.2)',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                   marginBottom: '25px'
                 }}>
                   <i className="fas fa-coins" style={{ color: '#1995A2', fontSize: '24px' }}></i>
                 </div>
                 <h3 className="iconbox_title" style={{ fontSize: '24px', marginBottom: '20px', color: '#0C5660' }}>Cost Efficiency</h3>
                 <p style={{ fontSize: '16px', lineHeight: '1.6', margin: 0 }}>Optimize engineering costs by hiring vetted remote specialists for specific roles or projects instead of full-time hires.</p>
               </div>
             </div>
           </div>
         </div>
      </section>
     </div>
   );
 };

export default It_and_software;