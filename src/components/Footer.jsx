import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <>
      <style>{`
        .footer-container {
          background-color: #1e293b; /* Color 2 */
          border-top: 2px solid #f59e0b; /* Color 3 */
          color: #f8fafc; /* Color 4 */
          padding: 60px 8% 30px 8%;
          font-family: sans-serif;
          margin-top: auto;
          width: 100%;
          box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.2);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          max-width: 1200px;
          margin: 0 auto 40px auto;
          width: 100%;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          margin-bottom: 16px;
        }

        .footer-brand {
          font-size: 1.35rem;
          color: #f8fafc;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .footer-brand span {
          color: #f59e0b;
        }

        .footer-tagline {
          color: rgba(248, 250, 252, 0.7);
          font-size: 14px;
          line-height: 1.5;
          margin-bottom: 20px;
        }

        .footer-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: #f59e0b; /* Color 3 */
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-link {
          color: rgba(248, 250, 252, 0.75);
          text-decoration: none;
          font-size: 14px;
          transition: all 0.2s ease;
        }

        .footer-link:hover {
          color: #f59e0b !important;
          padding-left: 6px;
        }

        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: rgba(248, 250, 252, 0.75);
          margin-bottom: 12px;
        }

        .footer-contact-icon {
          color: #f59e0b;
          display: flex;
          align-items: center;
        }

        .footer-socials {
          display: flex;
          gap: 12px;
          margin-top: 10px;
        }

        .footer-social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: #0f172a; /* Color 1 */
          border: 1px solid rgba(245, 158, 11, 0.3);
          color: #f59e0b;
          transition: all 0.3s ease;
        }

        .footer-social-icon:hover {
          background-color: #f59e0b;
          color: #0f172a;
          transform: translateY(-3px);
        }

        .footer-bottom {
          border-top: 1px solid rgba(245, 158, 11, 0.15);
          padding-top: 24px;
          text-align: center;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .footer-copy {
          color: rgba(248, 250, 252, 0.5);
          font-size: 13px;
        }

        /* Mobile Responsive */
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }
        }

        @media (max-width: 500px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
      `}</style>

      <footer className="footer-container">
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-col">
            <Link to="/" className="footer-logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" fill="#f59e0b" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" fill="#f59e0b" />
              </svg>
              <span className="footer-brand">Melo<span>Cab</span></span>
            </Link>
            <p className="footer-tagline">
              Premium electric fleet and verified professional drivers offering the most reliable ride-hailing experience with flat upfront fares.
            </p>
            <div className="footer-socials">
              <a href="https://twitter.com" className="footer-social-icon" target="_blank" rel="noreferrer" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a href="https://github.com" className="footer-social-icon" target="_blank" rel="noreferrer" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>
              <a href="https://discord.com" className="footer-social-icon" target="_blank" rel="noreferrer" aria-label="Discord">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8z"></path>
                  <circle cx="8" cy="12" r="1.5"></circle>
                  <circle cx="13" cy="12" r="1.5"></circle>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
              <li><Link to="/booking" className="footer-link">Booking Ride</Link></li>
              <li><Link to="/cab-details" className="footer-link">Cab Details</Link></li>
            </ul>
          </div>

          {/* Column 3: Support & Help */}
          <div className="footer-col">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              <li><Link to="/contact" className="footer-link">Help Center</Link></li>
              <li><Link to="/contact" className="footer-link">FAQs</Link></li>
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
              <li><a href="#" className="footer-link">Safety Policy</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="footer-col">
            <h4 className="footer-title">Contact MeloCab</h4>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">📍</span>
              <span>101, Tech Park, New Delhi, India</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">📞</span>
              <span>+91 98765 43210</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">✉️</span>
              <span>support@melocab.com</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 MeloCab. All Rights Reserved. Designed for premium urban transportation.
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
