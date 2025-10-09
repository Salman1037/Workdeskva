import React from "react";

const testimonials = [
  {
    name: "Amit Sharma",
    role: "CEO, Tech Innovators",
    message:
      "The team delivered our project on time and exceeded our expectations. Their professionalism and expertise are unmatched!",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
  },
  {
    name: "Priya Desai",
    role: "Marketing Head, FinEdge",
    message:
      "Working with this company was a fantastic experience. Communication was clear and the results were outstanding.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "CTO, SoftSolutions",
    message:
      "Highly recommend! The developers are skilled, responsive, and truly care about client success.",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    rating: 4,
  },
//   {
//     name: "Sana Khan",
//     role: "Product Manager, Appify",
//     message:
//       "Exceptional service and support throughout our project. The results speak for themselves!",
//     avatar: "https://randomuser.me/api/portraits/women/68.jpg",
//     rating: 5,
//   },
];

const Testimonial = () => {
  return (
    <section className="review_section" style={{ background: "#f8f9fa", padding: "80px 0" }}>
      <div className="container" style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="heading_block" style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 className="heading_text">What Our Clients Say</h2>
          <p className="heading_description">
            We are proud to have worked with amazing clients. Here’s what they say about our services.
          </p>
        </div>
        <div
          className="row"
          style={{
            display: "flex",
            gap: 30,
            justifyContent: "center",
            flexWrap: "wrap",
            maxWidth: 1400,
            margin: "0 auto"
          }}
        >
          {testimonials.slice(0, 4).map((t, idx) => (
            <div
              key={idx}
              className="review_block always-animated-border"
              style={{
                background: "#fff",
                borderRadius: 20,
                boxShadow: "0 4px 23px 0 rgba(174,191,210,0.13)",
                padding: 32,
                width: "100%",
                maxWidth: 320,
                flex: "1 1 22%",
                margin: 10,
                minWidth: 220,
                textAlign: "center",
                boxSizing: "border-box",
                position: "relative",
                overflow: "hidden"
              }}
            >
              <div className="animated-border" style={{
                pointerEvents: "none",
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 1,
                borderRadius: 20,
                border: "2px dashed #1995A2",
                animation: "borderDashedAnimation .5s infinite linear",
                boxSizing: "border-box"
              }}></div>
              <div className="review_admin_image" style={{ marginBottom: 18, position: "relative", zIndex: 2 }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  style={{ width: 70, height: 70, borderRadius: "50%", objectFit: "cover", border: "3px solid #E3F0FF" }}
                />
              </div>
              <div className="review_commtent" style={{ fontSize: 16, color: "#49515B", marginBottom: 18, fontStyle: "italic", position: "relative", zIndex: 2 }}>
                “{t.message}”
              </div>
              <div className="review_admin_name" style={{ fontWeight: 700, color: "#1995A2", fontSize: 18, position: "relative", zIndex: 2 }}>{t.name}</div>
              <div className="review_admin_designation" style={{ color: "#888", fontSize: 14, marginBottom: 10, position: "relative", zIndex: 2 }}>{t.role}</div>
              <div className="rating_block" style={{ display: "flex", justifyContent: "center", gap: 2, position: "relative", zIndex: 2 }}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <i key={i} className="fa fa-star" style={{ color: "#FCC640", fontSize: 16 }}></i>
                ))}
                {Array.from({ length: 5 - t.rating }).map((_, i) => (
                  <i key={i} className="fa fa-star-o" style={{ color: "#E3F0FF", fontSize: 16 }}></i>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
