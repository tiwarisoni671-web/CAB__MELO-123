import React, { useState } from 'react';
import CabCard from '../components/CabCard';

function CabDetails() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <>
      <style>{`
        .cab-details-hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 50px;
          max-width: 100%;
          margin: 0;
          padding: 100px 8% 70px 8%;
          font-family: sans-serif;
          width: 100%;
          border-bottom: 2.5px solid #f59e0b;
          background-image: linear-gradient(90deg, #0f172a 45%, rgba(15, 23, 42, 0.8) 70%, rgba(15, 23, 42, 0.4) 100%), url('/fleet_bg.png');
          background-size: cover;
          background-position: center right;
          background-repeat: no-repeat;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
          box-sizing: border-box;
          min-height: 480px;
        }

        .cab-details-hero-content {
          flex: 1.2;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          z-index: 2;
        }

        .cab-details-badge {
          background-color: #1e293b;
          color: #f59e0b;
          border: 1px solid #f59e0b;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          margin-bottom: 24px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .cab-details-hero-title {
          color: #f8fafc;
          font-size: 1.85rem;
          font-weight: 800;
          line-height: 1.25;
          margin-bottom: 20px;
          letter-spacing: -0.5px;
        }

        .cab-details-hero-title span {
          color: #f59e0b;
        }

        .cab-details-hero-subtitle {
          color: rgba(248, 250, 252, 0.8);
          font-size: 1.1rem;
          line-height: 1.6;
          max-width: 600px;
          margin: 0;
        }

        .cab-details-hero-visual {
          flex: 0.8;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2;
        }

        .details-hero-svg {
          width: 100%;
          max-width: 320px;
          height: auto;
          filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5));
        }

        /* Micro-animations */
        @keyframes pulseCell {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }

        .cell-1 { animation: pulseCell 2s infinite ease-in-out; }
        .cell-2 { animation: pulseCell 2s infinite ease-in-out 0.6s; }
        .cell-3 { animation: pulseCell 2s infinite ease-in-out 1.2s; }

        .details-main-section {
          padding: 60px 8%;
          background-color: #0f172a;
          font-family: sans-serif;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        @media (max-width: 1024px) {
          .cab-details-hero {
            flex-direction: column;
            gap: 40px;
            padding: 70px 6%;
            text-align: center;
            background-image: linear-gradient(180deg, rgba(15, 23, 42, 0.94) 50%, rgba(15, 23, 42, 0.98) 100%), url('/fleet_bg.png');
            background-position: center center;
          }

          .cab-details-hero-content {
            align-items: center;
            text-align: center;
            max-width: 100%;
          }

          .cab-details-hero-title {
            font-size: 2rem;
          }

          .cab-details-hero-visual {
            max-width: 240px;
          }
        }

        /* Call To Action & Stats Section styling */
        .details-cta-section {
          position: relative;
          padding: 80px 8%;
          background-color: #1e293b;
          border-top: 1px solid rgba(245, 158, 11, 0.15);
          text-align: center;
          width: 100%;
          box-sizing: border-box;
          overflow: hidden;
        }

        .cta-overlay-grid {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(245, 158, 11, 0.06) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(245, 158, 11, 0.06) 0%, transparent 50%),
            linear-gradient(rgba(245, 158, 11, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245, 158, 11, 0.02) 1px, transparent 1px);
          background-size: 100% 100%, 100% 100%, 25px 25px, 25px 25px;
          pointer-events: none;
          z-index: 1;
        }

        .cta-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          font-family: sans-serif;
        }

        .cta-title {
          color: #f8fafc;
          font-size: 1.75rem;
          font-weight: 800;
          line-height: 1.25;
          margin: 0 0 16px 0;
          letter-spacing: -0.5px;
        }

        .cta-title span {
          color: #f59e0b;
        }

        .cta-subtitle {
          color: rgba(248, 250, 252, 0.75);
          font-size: 1.05rem;
          line-height: 1.5;
          margin: 0 0 40px 0;
        }

        .cta-stats-row {
          display: flex;
          justify-content: center;
          gap: 50px;
          margin-bottom: 45px;
          width: 100%;
        }

        .cta-stat-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          border-left: 3px solid #f59e0b;
          padding-left: 16px;
        }

        .cta-stat-num {
          color: #f59e0b;
          font-size: 1.8rem;
          font-weight: 800;
        }

        .cta-stat-lbl {
          color: rgba(248, 250, 252, 0.55);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 4px;
        }

        .cta-btn-primary {
          background-color: #f59e0b;
          color: #0f172a;
          padding: 15px 32px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 15px;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          box-shadow: 0 4px 14px rgba(245, 158, 11, 0.3);
          border: none;
          cursor: pointer;
        }

        .cta-btn-primary:hover {
          color: #0f172a !important;
          transform: translateY(-4px);
          box-shadow: 0 6px 20px rgba(245, 158, 11, 0.5);
        }

        .details-faq-section {
          padding: 80px 8%;
          background-color: #0f172a;
          border-top: 1px solid rgba(245, 158, 11, 0.15);
          width: 100%;
          box-sizing: border-box;
          font-family: sans-serif;
        }

        .faq-container {
          max-width: 800px;
          margin: 0 auto;
          text-align: left;
        }

        .faq-title {
          color: #f8fafc;
          font-size: 1.85rem;
          font-weight: 800;
          text-align: center;
          margin-bottom: 45px;
          letter-spacing: -0.5px;
          line-height: 1.25;
        }

        .faq-title span {
          color: #f59e0b;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.1);
          border-radius: 8px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .faq-item.active {
          border-color: rgba(245, 158, 11, 0.4);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .faq-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
          cursor: pointer;
          user-select: none;
          background-color: #1e293b;
          transition: background-color 0.2s ease;
        }

        .faq-header:hover {
          background-color: #243147;
        }

        .faq-question {
          color: #f8fafc;
          font-size: 1.05rem;
          font-weight: 600;
          margin: 0;
          padding-right: 20px;
        }

        .faq-icon {
          color: #f59e0b;
          font-size: 1.4rem;
          font-weight: 400;
          transition: transform 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
        }

        .faq-item.active .faq-icon {
          transform: rotate(45deg);
        }

        .faq-body {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background-color: #161f30;
        }

        .faq-item.active .faq-body {
          max-height: 200px;
        }

        .faq-answer {
          color: rgba(248, 250, 252, 0.8);
          font-size: 0.95rem;
          line-height: 1.6;
          padding: 20px 24px;
          margin: 0;
        }

        @media (max-width: 768px) {
          .cta-stats-row {
            flex-direction: column;
            gap: 24px;
            align-items: center;
          }
          .cta-stat-box {
            border-left: none;
            border-top: 2px solid #f59e0b;
            padding-left: 0;
            padding-top: 8px;
            width: 150px;
          }
          .cta-title {
            font-size: 1.8rem;
          }
          .details-cta-section {
            padding: 60px 6%;
          }
          .details-faq-section {
            padding: 60px 6%;
          }
          .faq-title {
            font-size: 1.6rem;
            margin-bottom: 30px;
          }
          .faq-question {
            font-size: 0.95rem;
          }
          .faq-answer {
            font-size: 0.9rem;
            padding: 16px 20px;
          }
          .faq-header {
            padding: 16px 20px;
          }
        }
      `}</style>

      {/* Hero Section */}
      <div className="cab-details-hero">
        <div className="cab-details-hero-content">
          <div className="cab-details-badge">Next-Gen Eco-Mobility</div>
          <h1 className="cab-details-hero-title">Rethink Your Ride: <span>Zero Emissions. Premium Comfort.</span></h1>
          <p className="cab-details-hero-subtitle">
            Explore our highly optimized, silent electric fleet designed to eliminate both city pollution and travel stress, one green kilometer at a time.
          </p>
        </div>
        <div className="cab-details-hero-visual">
          <svg viewBox="0 0 200 200" className="details-hero-svg">
            <defs>
              <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="80" fill="url(#glow)" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(245, 158, 11, 0.2)" strokeWidth="1.5" strokeDasharray="5, 3" />

            {/* Battery outline */}
            <rect x="75" y="65" width="50" height="80" rx="6" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
            <rect x="90" y="58" width="20" height="7" rx="2" fill="#f59e0b" />

            {/* Battery cells */}
            <rect x="81" y="117" width="38" height="20" rx="3" fill="#22c55e" className="cell-1" />
            <rect x="81" y="93" width="38" height="20" rx="3" fill="#22c55e" className="cell-2" />
            <rect x="81" y="71" width="38" height="20" rx="3" fill="#22c55e" className="cell-3" />

            {/* Telemetry wave */}
            <path d="M 40 160 Q 70 140 100 160 T 160 160" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3, 3" />
          </svg>
        </div>
      </div>

      {/* Main Section */}
      <div className="details-main-section">
        <CabCard />
      </div>

      {/* FAQ Section */}
      <div className="details-faq-section">
        <div className="faq-container">
          <h2 className="faq-title">Frequently Asked <span>Questions</span></h2>
          <div className="faq-list">
            <div className={`faq-item ${activeFaq === 0 ? 'active' : ''}`}>
              <div className="faq-header" onClick={() => toggleFaq(0)}>
                <h3 className="faq-question">Which category fits my daily commute?</h3>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-body" style={{ maxHeight: activeFaq === 0 ? '200px' : '0px' }}>
                <p className="faq-answer">
                  For solo passenger trips under 5km, <strong>Eco Bike</strong> or <strong>Smart Eco Auto</strong> offers the fastest and most cost-effective option. For premium daily travel with extra comfort or business needs, we recommend <strong>Luxury Gold</strong> or <strong>Eco Luxury Suite</strong>.
                </p>
              </div>
            </div>

            <div className={`faq-item ${activeFaq === 1 ? 'active' : ''}`}>
              <div className="faq-header" onClick={() => toggleFaq(1)}>
                <h3 className="faq-question">What are the luggage limitations per vehicle type?</h3>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-body" style={{ maxHeight: activeFaq === 1 ? '200px' : '0px' }}>
                <p className="faq-answer">
                  Eco Bikes and Smart Eco Autos support up to 5kg of light hand luggage. Premium sedans like <strong>Eco Luxury Suite</strong> and SUVs like <strong>Green Comfort Cruiser</strong> support multiple full-sized suitcases (up to 40kg total weight).
                </p>
              </div>
            </div>

            <div className={`faq-item ${activeFaq === 2 ? 'active' : ''}`}>
              <div className="faq-header" onClick={() => toggleFaq(2)}>
                <h3 className="faq-question">How does MeloCab guarantee safety and diagnostic compliance?</h3>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-body" style={{ maxHeight: activeFaq === 2 ? '200px' : '0px' }}>
                <p className="faq-answer">
                  Every electric vehicle in our fleet is integrated with real-time IoT diagnostic tracking. Battery health, tire pressure, and motor efficiency are checked automatically before every dispatch to ensure maximum passenger safety.
                </p>
              </div>
            </div>

            <div className={`faq-item ${activeFaq === 3 ? 'active' : ''}`}>
              <div className="faq-header" onClick={() => toggleFaq(3)}>
                <h3 className="faq-question">Will my fare increase if the vehicle needs mid-trip charging?</h3>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-body" style={{ maxHeight: activeFaq === 3 ? '200px' : '0px' }}>
                <p className="faq-answer">
                  No. All MeloCab rides operate on a fixed-fare basis. In the rare event that a vehicle requires a charge during your trip, the charging time is not billed, and your fare remains exactly as quoted at booking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call To Action & Green Stats Section */}
      <div className="details-cta-section">
        <div className="cta-overlay-grid"></div>
        <div className="cta-content">
          <h2 className="cta-title">Ready to Experience the <span>Silent EV Revolution?</span></h2>
          <p className="cta-subtitle">Book your zero-emission, fixed-fare MeloCab ride in just a few taps.</p>
          
          <div className="cta-stats-row">
            <div className="cta-stat-box">
              <span className="cta-stat-num">100K+</span>
              <span className="cta-stat-lbl">Green Kilometers</span>
            </div>
            <div className="cta-stat-box">
              <span className="cta-stat-num">14,000 kg</span>
              <span className="cta-stat-lbl">CO2 Emissions Saved</span>
            </div>
            <div className="cta-stat-box">
              <span className="cta-stat-num">4.9 ★</span>
              <span className="cta-stat-lbl">Driver Rating</span>
            </div>
          </div>

          <a href="/booking" className="cta-btn-primary">Book Your Ride Now</a>
        </div>
      </div>
    </>
  );
}

export default CabDetails;
