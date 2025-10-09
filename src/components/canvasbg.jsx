// import React, { useEffect, useRef, useState } from 'react';

// export default function ParticleNetwork() {
//   const canvasRef = useRef(null);
//   const mousePosRef = useRef(null);
//   const pointsRef = useRef([]);
//   const animationRef = useRef(null);

//   const maxDist = 200;
//   const colour = "#FFFFFF";

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");

//     // Point constructor
//     class Point {
//       constructor() {
//         this.x = (Math.random() * (canvas.width + maxDist)) - (maxDist / 2);
//         this.y = (Math.random() * (canvas.height + maxDist)) - (maxDist / 2);
//         this.vx = (Math.random() * 1) - 0.5;
//         this.vy = (Math.random() * 1) - 0.5;
//         this.dia = Math.random() * 3 + 1;
//       }
//     }

//     // Generate points
//     const generatePoints = (amount) => {
//       pointsRef.current = [];
//       for (let i = 0; i < amount; i++) {
//         pointsRef.current.push(new Point());
//       }
//       console.log(pointsRef.current);
//     };

//     // Draw function with glow effect
//     const draw = (obj) => {
//       // Main particle
//       ctx.beginPath();
//       ctx.fillStyle = colour;
//       if (obj.dia) {
//         ctx.arc(obj.x, obj.y, obj.dia, 0, 2 * Math.PI);
//       } else {
//         ctx.arc(obj.x, obj.y, 2, 0, 2 * Math.PI);
//       }
//       ctx.closePath();
//       ctx.fill();

//       // Add glow effect
//       if (obj === mousePosRef.current) {
//         const gradient = ctx.createRadialGradient(
//           obj.x, obj.y, 0,
//           obj.x, obj.y, 20
//         );
//         gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
//         gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
//         ctx.beginPath();
//         ctx.fillStyle = gradient;
//         ctx.arc(obj.x, obj.y, 20, 0, 2 * Math.PI);
//         ctx.fill();
//       }
//     };

//     // Update function
//     const update = (obj) => {
//       obj.x += obj.vx;
//       obj.y += obj.vy;
//       if (obj.x > canvas.width + (maxDist / 2)) {
//         obj.x = -(maxDist / 2);
//       } else if (obj.xpos < -(maxDist / 2)) {
//         obj.x = canvas.width + (maxDist / 2);
//       }
//       if (obj.y > canvas.height + (maxDist / 2)) {
//         obj.y = -(maxDist / 2);
//       } else if (obj.y < -(maxDist / 2)) {
//         obj.y = canvas.height + (maxDist / 2);
//       }
//     };

//     // Optimized collision detection and line drawing
//     const collision = (obj, dist) => {
//       let temp;
//       const isMouseObj = obj === mousePosRef.current;
//       const maxOpacity = isMouseObj ? 0.9 : 0.6; // Brighter lines for mouse connections
      
//       ctx.beginPath(); // Start a single path for all lines
//       for (let i = 0; i < pointsRef.current.length; i++) {
//         if (obj !== pointsRef.current[i]) {
//           // Use squared distance for performance
//           const dx = obj.x - pointsRef.current[i].x;
//           const dy = obj.y - pointsRef.current[i].y;
//           temp = dx * dx + dy * dy;
          
//           if (temp < dist * dist) {
//             temp = Math.sqrt(temp); // Only calculate square root when needed
//             const opacity = maxOpacity * Math.pow((dist - temp) / dist, 3);
//             ctx.strokeStyle = `rgba(255,255,255,${opacity})`;
//             ctx.moveTo(obj.x, obj.y);
//             ctx.lineTo(pointsRef.current[i].x, pointsRef.current[i].y);
//             ctx.stroke(); // Stroke each line individually for different opacities
//             ctx.beginPath(); // Start new path for next line
//           }
//         }
//       }
//     };

//     // Main animation loop
//     const pointFun = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);
//       if (mousePosRef.current) {
//         collision(mousePosRef.current, maxDist * 2);
//         draw(mousePosRef.current);
//       }
//       for (let i = 0; i < pointsRef.current.length; i++) {
//         collision(pointsRef.current[i], maxDist);
//         draw(pointsRef.current[i]);
//         update(pointsRef.current[i]);
//       }
//     };

//     // Resize canvas
//     const resizeCanvas = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//       pointFun();
//     };

//     // Mouse move handler
//     const handleMouseMove = (evt) => {
//       const rect = canvas.getBoundingClientRect();
//       mousePosRef.current = {
//         x: evt.clientX - rect.left,
//         y: evt.clientY - rect.top
//       };
//     };

//     // Initialize
//     resizeCanvas();
//     generatePoints(80);
//     pointFun();

//     // Start animation
//     const interval = setInterval(pointFun, 16);
//     animationRef.current = interval;

//     // Event listeners
//     window.addEventListener('resize', resizeCanvas);
//     canvas.addEventListener('mousemove', handleMouseMove);

//     // Cleanup
//     return () => {
//       clearInterval(interval);
//       window.removeEventListener('resize', resizeCanvas);
//       canvas.removeEventListener('mousemove', handleMouseMove);
//     };
//   }, []);

//   return (
//     <div style={{ 
//       margin: 0, 
//       padding: 0, 
//       overflow: 'hidden',
//       width: '100vw',
//       height: '100vh'
//     }}>
//       <canvas
//         ref={canvasRef}
//         id="canvas"
//         style={{
//           cursor: 'none',
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           background: 'linear-gradient(to bottom, #1a1f2c, #2c3347)'
//         }}
//       />
//     </div>
//   );
// }