// import React from "react";

// const testimonials = [
//   {
//     name: "Amit Sharma",
//     role: "CEO, Tech Innovators",
//     message:
//       "The team delivered our project on time and exceeded our expectations. Their professionalism and expertise are unmatched!",
//     avatar: "https://randomuser.me/api/portraits/men/32.jpg",
//     rating: 5,
//   },
//   {
//     name: "Priya Desai",
//     role: "Marketing Head, FinEdge",
//     message:
//       "Working with this company was a fantastic experience. Communication was clear and the results were outstanding.",
//     avatar: "https://randomuser.me/api/portraits/women/44.jpg",
//     rating: 5,
//   },
//   {
//     name: "Rahul Verma",
//     role: "CTO, SoftSolutions",
//     message:
//       "Highly recommend! The developers are skilled, responsive, and truly care about client success.",
//     avatar: "https://randomuser.me/api/portraits/men/65.jpg",
//     rating: 4,
//   },
// //   {
// //     name: "Sana Khan",
// //     role: "Product Manager, Appify",
// //     message:
// //       "Exceptional service and support throughout our project. The results speak for themselves!",
// //     avatar: "https://randomuser.me/api/portraits/women/68.jpg",
// //     rating: 5,
// //   },
// ];

// const Testimonial = () => {
//   return (
//     <section className="review_section" style={{ background: "#f8f9fa", padding: "80px 0" }}>
//       <div className="container" style={{ maxWidth: 900, margin: "0 auto" }}>
//         <div className="heading_block" style={{ textAlign: "center", marginBottom: 40 }}>
//           <h2 className="heading_text">What Our Clients Say</h2>
//           <p className="heading_description">
//             We are proud to have worked with amazing clients. Here’s what they say about our services.
//           </p>
//         </div>
//         <div
//           className="row"
//           style={{
//             display: "flex",
//             gap: 30,
//             justifyContent: "center",
//             flexWrap: "wrap",
//             maxWidth: 1400,
//             margin: "0 auto"
//           }}
//         >
//           {testimonials.slice(0, 4).map((t, idx) => (
//             <div
//               key={idx}
//               className="review_block always-animated-border"
//               style={{
//                 background: "#fff",
//                 borderRadius: 20,
//                 boxShadow: "0 4px 23px 0 rgba(174,191,210,0.13)",
//                 padding: 32,
//                 width: "100%",
//                 maxWidth: 320,
//                 flex: "1 1 22%",
//                 margin: 10,
//                 minWidth: 220,
//                 textAlign: "center",
//                 boxSizing: "border-box",
//                 position: "relative",
//                 overflow: "hidden"
//               }}
//             >
//               <div className="animated-border" style={{
//                 pointerEvents: "none",
//                 position: "absolute",
//                 top: 0,
//                 left: 0,
//                 right: 0,
//                 bottom: 0,
//                 zIndex: 1,
//                 borderRadius: 20,
//                 border: "2px dashed #1995A2",
//                 animation: "borderDashedAnimation .5s infinite linear",
//                 boxSizing: "border-box"
//               }}></div>
//               <div className="review_admin_image" style={{ marginBottom: 18, position: "relative", zIndex: 2 }}>
//                 <img
//                   src={t.avatar}
//                   alt={t.name}
//                   style={{ width: 70, height: 70, borderRadius: "50%", objectFit: "cover", border: "3px solid #E3F0FF" }}
//                 />
//               </div>
//               <div className="review_commtent" style={{ fontSize: 16, color: "#49515B", marginBottom: 18, fontStyle: "italic", position: "relative", zIndex: 2 }}>
//                 “{t.message}”
//               </div>
//               <div className="review_admin_name" style={{ fontWeight: 700, color: "#1995A2", fontSize: 18, position: "relative", zIndex: 2 }}>{t.name}</div>
//               <div className="review_admin_designation" style={{ color: "#888", fontSize: 14, marginBottom: 10, position: "relative", zIndex: 2 }}>{t.role}</div>
//               <div className="rating_block" style={{ display: "flex", justifyContent: "center", gap: 2, position: "relative", zIndex: 2 }}>
//                 {Array.from({ length: t.rating }).map((_, i) => (
//                   <i key={i} className="fa fa-star" style={{ color: "#FCC640", fontSize: 16 }}></i>
//                 ))}
//                 {Array.from({ length: 5 - t.rating }).map((_, i) => (
//                   <i key={i} className="fa fa-star-o" style={{ color: "#E3F0FF", fontSize: 16 }}></i>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonial;
import React from "react";

const testimonials = [
  { name: "James Dixon", message: "Fantastically professional! Will use again and would absolutely recommend!", avatar: "https://randomuser.me/api/portraits/men/75.jpg" },
  { name: "Danny Binson", message: "Talha did an outstanding job on our project. He quickly understood complex requirements, optimized performance, and delivered advanced features with clean, scalable code. Communication was clear and proactive. Highly recommended for any AI, web, or full-stack project.", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Jenny Mustazza", message: "Talha is extremely talented and delivered the project on time and on budget. I would definitely recommend Talha for any machine learning project you need help with!", avatar: "https://randomuser.me/api/portraits/women/68.jpg" },
  { name: "Chris Allen", message: "Talha was a pleasure to work with. He submitted a strong application and clearly explained his approach to the task from the outset. The quality of his work was excellent, and his communication throughout the project was reliable and clear.", avatar: "https://randomuser.me/api/portraits/men/65.jpg" },
  { name: "James Stinson, Full Potential", message: "Great contractor, will work with again. Thank you!", avatar: "https://randomuser.me/api/portraits/men/44.jpg" },
  { name: "Enid Crooks", message: "Thank you for your hard work.", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Samantha De Ceco", message: "Talha did a fantastic job with creating an AI ML Model, highly recommended.", avatar: "https://randomuser.me/api/portraits/women/65.jpg" },
  { name: "David York", message: "Another great job completed, we highly recommend Talha. 5-stars!", avatar: "https://randomuser.me/api/portraits/men/13.jpg" },
  { name: "David York", message: "Talha did a great job, he's very easy to work with, and a true professional. 5-stars!", avatar: "https://randomuser.me/api/portraits/men/13.jpg" },
   { name: "Lauren Stevens", message: "Talha's skills in AI and ChatBot are exceptional. He delivered quick and great results. If you are looking for someone with AI skills, he is the one. HIGHLY RECOMMENDED!", avatar: "https://randomuser.me/api/portraits/women/26.jpg" },
  { name: "Lauren Stevens", message: "Tallha delivered good work on this AI Chatbot development project and I enjoyed working with him. His communication was top-notch, he met all deadlines, and his skills were strong. I’ll likely have more jobs for him in the future.", avatar: "https://randomuser.me/api/portraits/women/26.jpg" },
  { name: "Jack Stevens", message: "Tallha is exceptional. His skills in Angular and NodeJS are great. He did a quick job and delivered us quality work. HIGHLY RECOMMENDED!", avatar: "https://randomuser.me/api/portraits/men/22.jpg" },
  // { name: "Lauren Stevens", message: "Talha's skills in AI and ChatBot are exceptional. He delivered quick and great results. If you are looking for someone with AI skills, he is the one. HIGHLY RECOMMENDED!", avatar: "https://randomuser.me/api/portraits/women/22.jpg" },
  { name: "Ahmad Mughal", message: "Talha did an exceptional job. His expertise in AI and NLP are excellent. He understood all requirements and delivered the work before deadline. HIGHLY RECOMMENDED!", avatar: "https://randomuser.me/api/portraits/men/67.jpg" },
];

const Testimonial = () => {
  return (
    <section className="review_section">
      <div className="container">
        <div className="heading_block">
          <h2 className="heading_text">What Our Clients Say</h2>
          <p className="heading_description">
            Hear directly from our satisfied clients about their experience working with Talha.
          </p>
        </div>

        <div className="grid">
          {testimonials.map((t, idx) => (
            <article className="card" key={idx}>
              <div className="card-inner">
                <div className="avatar-block" style={{ marginBottom: 10 }}>
                  <img
                    src={t.avatar}
                    alt={t.name}
                    style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover", border: "2px solid #E3F0FF" }}
                  />
                </div>
                <p className="message">“{t.message}”</p>
                <div className="author">{t.name}</div>
              </div>
              <div className="dashed-border" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .avatar-block img {
          box-shadow: 0 2px 8px rgba(174,191,210,0.13);
        }
        :root{
          --teal: #1995A2;
          --card-bg: #fff;
          --page-bg: #f8f9fa;
          --card-radius: 16px;
          --card-height: 260px; /* same height for every card */
        }

        *{box-sizing: border-box}

        .review_section{
          background: var(--page-bg);
          padding: 64px 20px;
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }

        .container{
          max-width: 1200px;
          margin: 0 auto;
        }

        .heading_block{ text-align: center; margin-bottom: 32px; }
        .heading_text{ margin: 0; font-size: 28px; font-weight: 700; color: #222; }
        .heading_description{ margin: 10px 0 0; color: #555; }

        /* Responsive grid: auto-fit with min width 280px */
        .grid{
          display: grid;
          gap: 28px;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          align-items: start;
        }

        .card{
          position: relative;
          height: var(--card-height);
          display: flex;
          align-items: center; /* center vertically */
          justify-content: center;
          border-radius: var(--card-radius);
          background: transparent; /* inner content has white bg to allow border outside */
          padding: 0;
        }

        /* inner white box keeps consistent padding */
        .card-inner{
          width: 100%;
          height: calc(var(--card-height) - 10px); /* leave slight gap for border */
          margin: 0 auto;
          background: var(--card-bg);
          border-radius: calc(var(--card-radius) - 4px);
          box-shadow: 0 4px 23px rgba(174,191,210,0.13);
          padding: 26px 22px;
          display: flex;
          flex-direction: column;
          justify-content: center; /* vertical centering of text */
          align-items: center;
          text-align: center;
          gap: 14px;
          position: relative;
          z-index: 2;
        }

        .message{
          margin: 0;
          font-size: clamp(14px, 1.6vw, 15.5px);
          line-height: 1.6;
          color: #49515B;
          font-style: italic;
          overflow: hidden;
          max-height: calc(var(--card-height) - 110px); /* prevent one message blowing up card */
        }

        .author{
          margin-top: 6px;
          font-weight: 700;
          color: var(--teal);
          font-size: 15px;
        }

        /* dashed border drawn outside the inner white box so it does not overlap text */
        .dashed-border{
          position: absolute;
          inset: 0;
          border-radius: var(--card-radius);
          pointer-events: none;
          z-index: 1;
          margin: 0;
          border: 2px dashed var(--teal);
          /* subtle animation: dash offset */
          animation: dashMove 6s linear infinite;
        }

        @keyframes dashMove {
          to { stroke-dashoffset: -100; }
        }

        /* Make sure longer messages wrap nicely and cards remain identical height on smaller screens */
        @media (max-width: 420px){
          :root{ --card-height: 300px; } /* allow a bit more vertical space on very small devices */
        }
      `}</style>
    </section>
  );
};

export default Testimonial;
