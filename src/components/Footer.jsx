import React from 'react';


const Footer = () => {
	return (
	
      <footer className="site_footer footer_layout_1">
  <div className="content_box" style={{backgroundImage: 'url("assets/images/shapes/bg_pattern_3.svg")'}}>
    <div className="container">
      <div className="diract_contact_links text-white">
        <div className="iconbox_block layout_icon_left">
          <div className="iconbox_icon" style={{backgroundColor: '#23BABF'}}>
            <img src="assets/images/icons/icon_mail.svg" alt="Mail SVG Icon" />
          </div>
          <div className="iconbox_content">
            <h3 className="iconbox_title">Write to us</h3>
            <p className="mb-0">
              Info@workdeskva.com
            </p>
          </div>
        </div>
        <div className="iconbox_block layout_icon_left">
          <div className="iconbox_icon" style={{backgroundColor: '#23BABF'}}>
            <img src="assets/images/icons/icon_calling.svg" alt="Calling Check SVG Icon" />
          </div>
          <div className="iconbox_content">
            <h3 className="iconbox_title"> Call Us (USA)</h3>
            <p className="mb-0">
              +1 (929) 496-5469
            </p>
          </div>
        </div>
        <div className="iconbox_block layout_icon_left">
          <div className="iconbox_icon" style={{backgroundColor: '#23BABF'}}>
            <img src="assets/images/icons/icon_map_mark.svg" alt="Map Mark Check SVG Icon" />
          </div>
          <div className="iconbox_content">
            <h3 className="iconbox_title">Our Office</h3>
            <p className="mb-0">
              Boca Raton FL 33431
            </p>
          </div>
        </div>
      </div>
      <div className="footer_main_content">
        <div className="row justify-content-lg-between">
          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="footer_widget pe-md-3">
              <h2 className="footer_info_title">Newsletter</h2>
              <p>
                Sign up to Work Desk VA weekly newsletter to get the latest updates.
              </p>
              <form className="footer_newslatter" action="#">
                <label htmlFor="footer_mail_input">
                  <img src="assets/images/icons/icon_mail_2.svg" alt="Mail SVG Icon" />
                </label>
                <input id="footer_mail_input" type="email" name="email" placeholder="Enter your email" />
                <button type="submit"><i className="fa-solid fa-paper-plane" /></button>
              </form>
              <ul className="social_icons_block unordered_list" style={{marginTop: 30}} data-text="Follow Us:">
                <li>
                  <a href="#!">
                    <i className="fa-brands fa-facebook-f" />
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <i className="fa-brands fa-twitter" />
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/company/workdesk-va/">
                    <i className="fa-brands fa-linkedin-in" />
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <i className="fa-brands fa-dribbble" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="footer_widget">
              <h3 className="footer_info_title">Services</h3>
              <ul className="icon_list unordered_list_block">
                <li>
                  <a href="ai-ml.php">
                    <span className="icon_list_text">
                      AI Mechine Learning
                    </span>
                  </a>
                </li>
                <li>
                  <a href="dedicated-developer.php">
                    <span className="icon_list_text">
                      Dedicated Developer
                    </span>
                  </a>
                </li>
                <li>
                  <a href="devops-cloud.php">
                    <span className="icon_list_text">
                      DevOps &amp; Cloud Engineers
                    </span>
                  </a>
                </li>
                <li>
                  <a href="qa-testing.php">
                    <span className="icon_list_text">
                      QA &amp; Testing
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-2 col-md-6 col-sm-6">
            <div className="footer_widget">
              <h3 className="footer_info_title" />
              <ul className="icon_list unordered_list_block">
                <li>
                  <a href="email-marketing.php">
                    <span className="icon_list_text">
                      Email Marketing
                    </span>
                  </a>
                </li>
                <li>
                  <a href="e-commerce.php">
                    <span className="icon_list_text">
                      E-Commerce Services
                    </span>
                  </a>
                </li>
                <li>
                  <a href="search-engine-optimization.php">
                    <span className="icon_list_text">
                      SEO Optimization
                    </span>
                  </a>
                </li>
                <li>
                  <a href="customer-support.php">
                    <span className="icon_list_text">
                      Customer Support
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-2 col-md-6 col-sm-6">
            <div className="footer_widget">
              <h3 className="footer_info_title">Information</h3>
              <ul className="icon_list unordered_list_block">
                <li>
                  <a href="about.php">
                    <span className="icon_list_text">
                      About Work Desk VA
                    </span>
                  </a>
                </li>
                <li>
                  <a href="pricing.php">
                    <span className="icon_list_text">
                      Our Plans
                    </span>
                  </a>
                </li>
                <li>
                  <a href="contact">
                    <span className="icon_list_text">
                      Contact
                    </span>
                  </a>
                </li>
                <li>
                  <a href="blog.php">
                    <span className="icon_list_text">
                      Blogs
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          {/* <div class="col-lg-2 col-md-6 col-sm-6">
            <div class="footer_widget">
              <h3 class="footer_info_title">Product</h3>
              <ul class="icon_list unordered_list_block">
                <li>
                  <a href="#!">
                    <span class="icon_list_text">
                      Case Studies
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <span class="icon_list_text">
                      Our Pricing
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <span class="icon_list_text">
                      Features
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <span class="icon_list_text">
                      Overview
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <span class="icon_list_text">
                      New Releases
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#!">
                    <span class="icon_list_text">
                      Solutions
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  </div>
  <div className="footer_bottom ">
    <div className="container d-md-flex align-items-md-center justify-content-md-between">
      <p className="copyright_text m-0">
        Copyright © 2025 Work Desk VA, All rights reserved.
      </p>
      <p className="copyright_text m-0">
        <a href="support.php" target="_blank">Support</a> |
        <a href="privacy-policy.php" target="_blank">Privacy</a> |
        <a href="terms.php" target="_blank">Terms &amp; Condition </a> |
        <a href="refund-policy.php" target="_blank">Refund Policy </a>
      </p>
    </div>
  </div>
</footer>


	);
};

export default Footer;
