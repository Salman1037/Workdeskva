import  { useState } from "react";
import {  FaCalendarAlt, FaUser, FaArrowRight } from "react-icons/fa";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";

const BlogPage = () => {
  // Mock data to simulate PHP backend
  const mockPosts = [
    {
      slug: "how-to-work-efficiently",
      title: "How to Work Efficiently",
      excerpt:
        "Discover the top productivity tips to improve your workflow and achieve more in less time.",
      author: "Admin",
      date: "2025-10-01",
      image: "/images/blog/admin-support-service.jpg",
      categories: ["Productivity"],
      tags: ["Efficiency", "Work", "Tips"],
    },
    {
      slug: "remote-team-collaboration",
      title: "Remote Team Collaboration",
      excerpt:
        "Learn the best tools and strategies for seamless remote team collaboration in 2025.",
      author: "Work Desk Team",
      date: "2025-09-20",
      image: "/assets/images/blog/custom-support.jpg",
      categories: ["Remote Work"],
      tags: ["Teamwork", "Remote", "Communication"],
    },
    {
      slug: "boost-your-creativity",
      title: "Boost Your Creativity",
      excerpt:
        "Explore techniques to enhance creativity and bring innovative ideas to life.",
      author: "John Doe",
      date: "2025-08-15",
      image: "/assets/images/blog/virtual-assistants-work-desk-setup.jpg",
      categories: ["Inspiration"],
      tags: ["Creativity", "Ideas", "Innovation"],
    },
  ];

  const categories = {
    Productivity: 3,
    "Remote Work": 2,
    Inspiration: 4,
  };

  const tags = {
    Work: 3,
    Creativity: 2,
    Innovation: 1,
    Teamwork: 1,
  };

  // Pagination setup
  const postsPerPage = 2;
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(mockPosts.length / postsPerPage);
  const paginatedPosts = mockPosts.slice((page - 1) * postsPerPage, page * postsPerPage);

  // Swiper setup: use modules via the `modules` prop on the Swiper component

  return (
    <div className="page_wrapper bg-light" style={{ fontFamily: "sans-serif" }}>
      {/* Header */}
      <header className="text-center py-4 bg-dark text-white">
        <h1>Work Desk VA</h1>
        <p className="mb-0">Latest Blogs</p>
      </header>

      {/* Hero Section */}
      <section
        className="page_banner_section text-center text-white py-5"
        style={{
          backgroundImage: `url("/assets/images/shapes/bg_pattern_3.svg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <div className="heading_focus_text">
            Our <span className="badge bg-secondary">Blogs</span>
          </div>
          <h1 className="page_title mb-0">Our Latest Blog</h1>
        </div>
      </section>

      {/* Hero Carousel */}
      <section className="py-5">
        <div className="container">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: ".b1cc-swiper-button-next",
              prevEl: ".b1cc-swiper-button-prev",
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000 }}
            loop
          >
            {mockPosts.map((post, index) => (
              <SwiperSlide key={index}>
                <div className="card border-0 shadow overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-100" />
                  <div className="card-body">
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <ul className="list-inline text-muted small">
                      <li className="list-inline-item me-3">
                        <FaCalendarAlt /> {post.date}
                      </li>
                      <li className="list-inline-item">
                        <FaUser /> {post.author}
                      </li>
                    </ul>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* <div className="d-flex justify-content-between align-items-center mt-3">
            <button className="b1cc-swiper-button-prev btn btn-outline-dark">
              <FaAngleLeft />
            </button>
            <button className="b1cc-swiper-button-next btn btn-outline-dark">
              <FaAngleRight />
            </button>
          </div> */}
        </div>
      </section>

      {/* Blog Listing and Sidebar */}
      <section className="section_space">
        <div className="container">
          <div className="row">
            {/* Blog Posts */}
            <div className="col-lg-8">
              {paginatedPosts.length === 0 ? (
                <p>No posts found.</p>
              ) : (
                paginatedPosts.map((post, index) => (
                  <div
                    className="d-flex flex-column flex-md-row mb-4 p-3 bg-white shadow-sm rounded"
                    key={index}
                  >
                    <div className="flex-shrink-0 me-md-4 mb-3 mb-md-0">
                      <a href={`post/${post.slug}`}>
                        <img
                          src={post.image}
                          alt={post.title}
                          className="rounded"
                          style={{ width: 250, height: "auto" }}
                        />
                      </a>
                    </div>
                    <div className="flex-grow-1">
                      <h4>
                        <a href={`post/${post.slug}`} className="text-dark">
                          {post.title}
                        </a>
                      </h4>
                      <p>{post.excerpt}</p>
                      <ul className="list-inline small text-muted">
                        <li className="list-inline-item me-3">
                          <FaCalendarAlt /> {post.date}
                        </li>
                        <li className="list-inline-item">
                          <FaUser /> {post.author}
                        </li>
                      </ul>
                      <a
                        className="btn btn-dark mt-2"
                        href={`post/${post.slug}`}
                      >
                        <span className="me-2">Read More</span>
                        <FaArrowRight />
                      </a>
                    </div>
                  </div>
                ))
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                  <button
                    className="btn btn-outline-dark me-2"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                  >
                    Prev
                  </button>
                  <span className="align-self-center">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    className="btn btn-outline-dark ms-2"
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="col-lg-4 mt-5 mt-lg-0">
              {/* Search */}
              <div className="p-4 bg-white shadow-sm rounded mb-4">
                <h5>Search</h5>
                <input
                  type="text"
                  className="form-control mt-2"
                  placeholder="Search..."
                />
              </div>

              {/* Latest Posts */}
              <div className="p-4 bg-white shadow-sm rounded mb-4">
                <h5>Latest</h5>
                <ul className="list-unstyled mt-3">
                  {mockPosts.slice(0, 3).map((p, i) => (
                    <li key={i} className="mb-3">
                      <h6 className="mb-1">
                        <a href={`post/${p.slug}`} className="text-dark">
                          {p.title}
                        </a>
                      </h6>
                      <small className="text-muted">
                        <FaCalendarAlt /> {p.date}
                      </small>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Categories */}
              <div className="p-4 bg-white shadow-sm rounded mb-4">
                <h5>Categories</h5>
                <ul className="list-unstyled mt-3">
                  {Object.entries(categories).map(([name, count]) => (
                    <li key={name} className="mb-2">
                      <a href={`?cat=${name}`} className="text-dark">
                        <FaArrowRight className="me-1" />
                        {name} ({count})
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="p-4 bg-white shadow-sm rounded mb-4">
                <h5>Popular Tags</h5>
                <div className="d-flex flex-wrap gap-2 mt-3">
                  {Object.keys(tags).map((tag, i) => (
                    <a
                      href={`?tag=${tag}`}
                      key={i}
                      className="badge bg-secondary text-white text-decoration-none"
                    >
                      {tag}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


  
    </div>
  );
};

export default BlogPage;
