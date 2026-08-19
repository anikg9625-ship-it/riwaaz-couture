import React from 'react'
import '../CSS/Footer.css'

const Footer = () => {
  return (
    <footer className="riwaaz-footer">

      <div className="footer-top-line"></div>

      <div className="container">

        <div className="row footer-main">

          <div className="col-lg-4 col-md-6 footer-brand">
            <h2>
              Riwaaz <span>Couture</span>
            </h2>

            <p>
              Where tradition meets timeless elegance. Discover exquisite
              lehengas crafted to make your special moments unforgettable.
            </p>
          </div>

          <div className="col-lg-2 col-md-6 footer-links">
            <h4>Explore</h4>

            <a href="#">Home</a>
            <a href="#">Shop</a>
            <a href="#">Collections</a>
            <a href="#">Bridal</a>
            <a href="#">Offers</a>
          </div>

          <div className="col-lg-2 col-md-6 footer-links">
            <h4>Company</h4>

            <a href="#">About Us</a>
            <a href="#">Contact</a>
            <a href="#">Our Story</a>
            <a href="#">Testimonials</a>
            <a href="#">FAQs</a>
          </div>

          <div className="col-lg-4 col-md-6 footer-contact">

            <h4>Get In Touch</h4>

            <div className="contact-item">
              <span>📍</span>
              <span>New Delhi, India</span>
            </div>

            <div className="contact-item">
              <span>📞</span>
              <span>+91 98765 43210</span>
            </div>

            <div className="contact-item">
              <span>✉</span>
              <span>hello@riwaazcouture.com</span>
            </div>

            <div className="newsletter">
              <p>Subscribe for exclusive collections & offers</p>

              <div className="newsletter-box">
                <input
                  type="email"
                  placeholder="Your email address"
                />

                <button>
                  →
                </button>
              </div>
            </div>

          </div>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">

          <p>
            © 2026 Riwaaz Couture.- Devloped By: ~@nik.
          </p>

          <div className="footer-policy">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Shipping Policy</a>
          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer