import React, { useState } from 'react';

function About() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <>
      <style>{`
        /* Hero Banner */
        .about-hero-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 50px;
          max-width: 100%;
          margin: 0;
          padding: 80px 8% 50px 8%;
          font-family: sans-serif;
          width: 100%;
          border-radius: 0;
          border-left: none;
          border-right: none;
          border-top: none;
          border-bottom: 2px solid #f59e0b; /* Color 3 */
          background-image: linear-gradient(90deg, #0f172a 45%, rgba(15, 23, 42, 0.8) 70%, rgba(15, 23, 42, 0.4) 100%), url('/about_bg.png');
          background-size: cover;
          background-position: right center;
          background-repeat: no-repeat;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
          min-height: auto;
          transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .about-hero-container:hover {
          box-shadow: 0 25px 50px rgba(245, 158, 11, 0.15);
        }

        .about-hero-content {
          flex: 1.1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          z-index: 2;
        }

        .about-badge {
          background-color: #1e293b; /* Color 2 */
          color: #f59e0b; /* Color 3 */
          border: 1px solid #f59e0b;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          margin-bottom: 20px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .about-title {
          color: #f8fafc; /* Color 4 */
          font-size: 2.25rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }

        .about-title span {
          color: #f59e0b; /* Color 3 */
        }

        .about-description {
          color: rgba(248, 250, 252, 0.85);
          font-size: 0.95rem;
          line-height: 1.55;
          margin-bottom: 18px;
        }

        .about-subtext {
          color: rgba(248, 250, 252, 0.65);
          font-size: 0.85rem;
          line-height: 1.5;
        }

        /* Milestone Timeline Container */
        .about-timeline {
          flex: 0.9;
          position: relative;
          padding-left: 32px;
          border-left: 2px dashed rgba(245, 158, 11, 0.35); /* Color 3 line */
          display: flex;
          flex-direction: column;
          gap: 24px;
          text-align: left;
          width: 100%;
          z-index: 2;
          box-sizing: border-box;
          margin-top: 10px;
        }

        .timeline-item {
          position: relative;
          background-color: rgba(30, 41, 59, 0.8); /* Color 2 with opacity */
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: 8px;
          padding: 16px 20px;
          backdrop-filter: blur(8px);
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .timeline-item:hover {
          transform: translateX(6px) translateY(-2px);
          border-color: #f59e0b;
          box-shadow: 0 6px 15px rgba(245, 158, 11, 0.15);
          background-color: rgba(30, 41, 59, 0.9);
        }

        /* Timeline Dot */
        .timeline-dot {
          position: absolute;
          left: -43px;
          top: 22px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background-color: #0f172a; /* Color 1 */
          border: 3px solid #f59e0b; /* Color 3 */
          box-shadow: 0 0 8px #f59e0b;
          transition: all 0.3s ease;
        }

        .timeline-item:hover .timeline-dot {
          background-color: #f59e0b;
          transform: scale(1.25);
          box-shadow: 0 0 15px #f59e0b;
        }

        .timeline-year {
          color: #f59e0b; /* Color 3 */
          font-weight: 800;
          font-size: 13px;
          margin-bottom: 4px;
          display: inline-block;
          letter-spacing: 0.5px;
        }

        .timeline-title {
          color: #f8fafc; /* Color 4 */
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .timeline-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 12.5px;
          line-height: 1.45;
        }

        /* ----------------------------------------- */
        /* Core Styling for 8 Detail Sections */
        .about-section {
          padding: 80px 8%;
          width: 100%;
          text-align: center;
          font-family: sans-serif;
          border-bottom: 1.5px solid rgba(245, 158, 11, 0.15);
          box-sizing: border-box;
        }

        .about-section-title {
          color: #f8fafc;
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }

        .about-section-title span {
          color: #f59e0b;
        }

        .about-section-subtitle {
          color: rgba(248, 250, 252, 0.7);
          font-size: 1rem;
          max-width: 700px;
          margin: 0 auto 50px auto;
          line-height: 1.5;
        }

        .about-detail-grid {
          display: grid;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          gap: 24px;
        }

        .grid-3col {
          grid-template-columns: repeat(3, 1fr);
        }

        .grid-2col {
          grid-template-columns: repeat(2, 1fr);
          align-items: center;
        }

        .grid-4col {
          grid-template-columns: repeat(4, 1fr);
        }

        /* Card Styles */
        .detail-card {
          background-color: #1e293b; /* Color 2 */
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 30px 24px;
          text-align: left;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .detail-card:hover {
          transform: translateY(-6px);
          border-color: #f59e0b;
          box-shadow: 0 10px 24px rgba(245, 158, 11, 0.15);
        }

        .detail-icon {
          font-size: 2rem;
          margin-bottom: 16px;
          display: block;
        }

        .detail-card-title {
          color: #f8fafc;
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .detail-card-text {
          color: rgba(248, 250, 252, 0.7);
          font-size: 13.5px;
          line-height: 1.5;
        }

        /* Left/Right Text Splits */
        .split-text-block {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }


        .split-text-headline {
          color: #f8fafc;
          font-size: 1.45rem;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .split-text-desc {
          color: rgba(248, 250, 252, 0.75);
          font-size: 15px;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .split-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .split-list-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #f8fafc;
          font-size: 14px;
        }

        .split-list-marker {
          color: #f59e0b;
          font-weight: bold;
        }

        /* FAQ Accordion Styling */
        .faq-accordion {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
          width: 100%;
        }

        .faq-item {
          background-color: #1e293b; /* Color 2 */
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 8px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .faq-header {
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          user-select: none;
          text-align: left;
        }

        .faq-question {
          color: #f8fafc;
          font-weight: 700;
          font-size: 15px;
        }

        .faq-toggle-icon {
          color: #f59e0b;
          font-size: 14px;
          transition: transform 0.3s ease;
        }

        .faq-header:hover .faq-question {
          color: #f59e0b;
        }

        .faq-body {
          padding: 0 20px 20px 20px;
          text-align: left;
          border-top: 1px solid rgba(245, 158, 11, 0.08);
        }

        .faq-answer {
          color: rgba(248, 250, 252, 0.75);
          font-size: 14px;
          line-height: 1.5;
        }

        /* ----------------------------------------- */
        /* Mobile Layout */
        @media (max-width: 900px) {
          .about-hero-container {
            padding: 60px 6%;
            margin: 0;
            background-image: linear-gradient(180deg, rgba(15, 23, 42, 0.92) 50%, rgba(15, 23, 42, 0.98) 100%), url('/about_bg.png');
            background-position: center center;
            min-height: auto;
            text-align: center;
            flex-direction: column;
            gap: 40px;
          }

          .about-hero-content {
            align-items: center;
            text-align: center;
            max-width: 100%;
          }

          .about-title {
            font-size: 2rem;
          }

          .about-timeline {
            max-width: 500px;
            margin: 0 auto;
            padding-left: 24px;
          }
          
          .timeline-dot {
            left: -35px;
          }

          /* General layouts wrap to 1col */
          .about-section {
            padding: 60px 6%;
          }

          .about-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 20px;
          }

          .split-text-block {
            text-align: center;
          }

          .split-text-block ul {
            align-items: center;
          }
        }
      `}</style>

      {/* Hero Banner with Timeline */}
      <div className="about-hero-container">
        {/* Left Side: About details */}
        <div className="about-hero-content">
          <div className="about-badge">Our Story</div>
          <h1 className="about-title">
            Reimagining Urban Travel Since <span>2026</span>
          </h1>
          <p className="about-description">
            MeloCab was founded with a clear vision: to establish a cleaner, safer, and 100% transparent ride-hailing experience. 
            By utilizing a fully-electric fleet, we aim to reduce urban carbon footprints while prioritizing comfort.
          </p>
          <p className="about-subtext">
            We believe that you shouldn't have to worry about dynamic surge pricing or unverified drivers. 
            That's why every MeloCab trip features fixed upfront pricing and top-rated, background-checked professional drivers.
          </p>
        </div>

        {/* Right Side: Interactive Milestones Timeline */}
        <div className="about-timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <span className="timeline-year">2024</span>
            <h3 className="timeline-title">The Foundation</h3>
            <p className="timeline-desc">MeloCab was launched in New Delhi with an initial fleet of 10 electric hatchbacks to test fare transparency.</p>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <span className="timeline-year">2025</span>
            <h3 className="timeline-title">Surge-Free Expansion</h3>
            <p className="timeline-desc">Expanded fleet services to 3 major metropolitan areas, introducing a strict permanent zero-surge policy.</p>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <span className="timeline-year">2026</span>
            <h3 className="timeline-title">100% Smart & Electric</h3>
            <p className="timeline-desc">Achieved full electric routing, crossed 10K+ riders, and built an automated smart dispatch algorithm.</p>
          </div>
        </div>
      </div>

      {/* SECTION 1: Our Core Values */}
      <div className="about-section" style={{ backgroundColor: '#0f172a' }}>
        <h2 className="about-section-title">Our Core <span>Values</span></h2>
        <p className="about-section-subtitle">The principles driving our technology, operations, and services every single day.</p>
        
        <div className="about-detail-grid grid-4col">
          <div className="detail-card">
            <span className="detail-icon">🌱</span>
            <h4 className="detail-card-title">Sustainability</h4>
            <p className="detail-card-text">Operating an all-electric fleet to provide 100% emission-free urban transportation and fight pollution.</p>
          </div>
          <div className="detail-card">
            <span className="detail-icon">🛡️</span>
            <h4 className="detail-card-title">Safety Integrity</h4>
            <p className="detail-card-text">Every system and check is designed to ensure you and your loved ones arrive safely at your destination.</p>
          </div>
          <div className="detail-card">
            <span className="detail-icon">💎</span>
            <h4 className="detail-card-title">Absolute Honesty</h4>
            <p className="detail-card-text">Upfront fares and zero hidden charges mean you always know the exact pricing before you book.</p>
          </div>
          <div className="detail-card">
            <span className="detail-icon">⚡</span>
            <h4 className="detail-card-title">Smart Dispatch</h4>
            <p className="detail-card-text">Optimizing travel routes and dispatch sequences to minimize waiting times and carbon outputs.</p>
          </div>
        </div>
      </div>

      {/* SECTION 2: Fleet & Smart Tech */}
      <div className="about-section" style={{ backgroundColor: '#1e293b' }}>
        <div className="about-detail-grid grid-2col">
          <div className="split-text-block">
            <span className="about-badge" style={{ marginBottom: '35px' }}>Technology</span>
            <h2 className="split-text-headline">Our Electric Fleet & <span>Smart IoT</span></h2>
            <p className="split-text-desc">
              Every MeloCab vehicle is equipped with modern connected diagnostics to ensure peak performance, safety, and comfort.
            </p>
            <ul className="split-list">
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Silent cabins with eco-friendly interior materials.</span>
              </li>
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Real-time battery efficiency and telemetry tracking.</span>
              </li>
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Active speed limiters set for safe city limits.</span>
              </li>
            </ul>
          </div>
          <div className="detail-card" style={{ borderStyle: 'dashed', textAlign: 'center' }}>
            <span className="detail-icon" style={{ fontSize: '3rem' }}>⚡</span>
            <h4 className="detail-card-title">Future-Ready EV Mobility</h4>
            <p className="detail-card-text" style={{ fontSize: '14px', lineHeight: '1.6' }}>
              By merging smart battery level diagnostics with city traffic routing, our central dispatch systems ensure that only vehicles with ample battery charge are assigned to long routes, preventing any mid-trip breakdowns.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3: Driver Partner Standards */}
      <div className="about-section" style={{ backgroundColor: '#0f172a' }}>
        <div className="about-detail-grid grid-2col">
          <div className="detail-card" style={{ borderStyle: 'dashed', textAlign: 'center' }}>
            <span className="detail-icon" style={{ fontSize: '3rem' }}>🤵</span>
            <h4 className="detail-card-title">Happy Drivers, Happy Rides</h4>
            <p className="detail-card-text" style={{ fontSize: '14px', lineHeight: '1.6' }}>
              We offer a industry-leading 80% revenue share split to our driver partners. We believe that caring for our drivers leads to better hospitality, cleaner cars, and overall safer journeys for our riders.
            </p>
          </div>
          <div className="split-text-block">
            <span className="about-badge">Partners</span>
            <h2 className="split-text-headline">Empowering <span>Driver Partners</span></h2>
            <p className="split-text-desc">
              Drivers are the backbone of MeloCab. We maintain high standards of entry to ensure passenger comfort.
            </p>
            <ul className="split-list">
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Rigorous background verification check and driving history audit.</span>
              </li>
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Mandatory customer hospitality and safety behavior training.</span>
              </li>
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Health check-ups and passenger communication protocols.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* SECTION 4: Surge-Free Pricing details */}
      <div className="about-section" style={{ backgroundColor: '#1e293b' }}>
        <h2 className="about-section-title">Surge-Free <span>Fare Structure</span></h2>
        <p className="about-section-subtitle">We believe in fare honesty. Here is how our transparent pricing model is calculated.</p>
        
        <div className="about-detail-grid grid-3col">
          <div className="detail-card">
            <span className="detail-icon">🏷️</span>
            <h4 className="detail-card-title">Flat Base Fare</h4>
            <p className="detail-card-text">A fixed initial charge that covers the first 2 kilometers of your ride. Rest assured, base fares never change during peak hours.</p>
          </div>
          <div className="detail-card">
            <span className="detail-icon">📏</span>
            <h4 className="detail-card-title">Per-Kilometer Pricing</h4>
            <p className="detail-card-text">A transparent flat rate added per kilometer traveled. Easily trackable on your digital invoice sent immediately post-ride.</p>
          </div>
          <div className="detail-card">
            <span className="detail-icon">⛔</span>
            <h4 className="detail-card-title">Zero Peak Surge</h4>
            <p className="detail-card-text">Whether it's heavy rain, office rush hour, or festival seasons—we promise you will never pay dynamic surge rates.</p>
          </div>
        </div>
      </div>

      {/* SECTION 5: Safety Protocols */}
      <div className="about-section" style={{ backgroundColor: '#0f172a' }}>
        <h2 className="about-section-title">The MeloCab <span>Safety Circle</span></h2>
        <p className="about-section-subtitle">Three layers of automated security designed to protect you on every trip.</p>
        
        <div className="about-detail-grid grid-3col">
          <div className="detail-card">
            <span className="detail-icon">🛰️</span>
            <h4 className="detail-card-title">Live GPS Watch</h4>
            <p className="detail-card-text">Every ride is tracked in real-time. If a vehicle takes an unplanned detour or stops for too long, our dispatch alert triggers instantly.</p>
          </div>
          <div className="detail-card">
            <span className="detail-icon">🚨</span>
            <h4 className="detail-card-title">Emergency SOS Button</h4>
            <p className="detail-card-text">Our app is linked to emergency police units. One click dials dispatch support and alerts your pre-selected contacts.</p>
          </div>
          <div className="detail-card">
            <span className="detail-icon">🔒</span>
            <h4 className="detail-card-title">Secured OTP Verification</h4>
            <p className="detail-card-text">Trips only start when you share the unique 4-digit security OTP with the driver, ensuring you enter the correct verified cab.</p>
          </div>
        </div>
      </div>

      {/* SECTION 6: Business / B2B Solutions */}
      <div className="about-section" style={{ backgroundColor: '#1e293b' }}>
        <div className="about-detail-grid grid-2col">
          <div className="split-text-block">
            <span className="about-badge">Corporate</span>
            <h2 className="split-text-headline">MeloCab for <span>Business</span></h2>
            <p className="split-text-desc">
              Simplify employee commutes, client pick-ups, and corporate travels with our custom business packages.
            </p>
            <ul className="split-list">
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Centralized corporate admin dashboard to book and track multiple rides.</span>
              </li>
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Consolidated monthly invoicing and clear GST compliance reports.</span>
              </li>
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Priority vehicle dispatch and zero cancellation fees for business accounts.</span>
              </li>
            </ul>
          </div>
          <div className="detail-card" style={{ borderStyle: 'dashed', textAlign: 'center' }}>
            <span className="detail-icon" style={{ fontSize: '3rem' }}>🏢</span>
            <h4 className="detail-card-title">Corporate Travel Portal</h4>
            <p className="detail-card-text" style={{ fontSize: '14px', lineHeight: '1.6' }}>
              Reduce your company's carbon footprint reporting. MeloCab B2B logs exact carbon emission savings for your monthly CSR and environmental sustainability filings.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 7: AI Smart Routing */}
      <div className="about-section" style={{ backgroundColor: '#0f172a' }}>
        <div className="about-detail-grid grid-2col">
          <div className="detail-card" style={{ borderStyle: 'dashed', textAlign: 'center' }}>
            <span className="detail-icon" style={{ fontSize: '3rem' }}>🧠</span>
            <h4 className="detail-card-title">AI Matching Engine</h4>
            <p className="detail-card-text" style={{ fontSize: '14px', lineHeight: '1.6' }}>
              Our dispatch engine handles over 5,000 queries per second to calculate traffic data, vehicle charging levels, driver heading directions, and pickup distances to match the best vehicle with zero delay.
            </p>
          </div>
          <div className="split-text-block">
            <span className="about-badge">Innovation</span>
            <h2 className="split-text-headline">AI-Powered <span>Smart Dispatch</span></h2>
            <p className="split-text-desc">
              Our code works silently in the background to ensure you wait less and travel faster.
            </p>
            <ul className="split-list">
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Dynamic mapping of traffic jams and road blockages.</span>
              </li>
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Predictive cab placement in high-demand zones to reduce ETAs.</span>
              </li>
              <li className="split-list-item">
                <span className="split-list-marker">✓</span>
                <span>Optimized battery health charging cycles allocation.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* SECTION 8: Frequently Asked Questions */}
      <div className="about-section" style={{ backgroundColor: '#1e293b', borderBottom: 'none' }}>
        <h2 className="about-section-title">Frequently Asked <span>Questions</span></h2>
        <p className="about-section-subtitle">Got questions about our services? We have detailed answers ready for you.</p>
        
        <div className="faq-accordion">
          {/* FAQ 1 */}
          <div className="faq-item">
            <div className="faq-header" onClick={() => toggleFaq(0)}>
              <span className="faq-question">1. How is the upfront fare calculated?</span>
              <span className="faq-toggle-icon">{activeFaq === 0 ? '▲' : '▼'}</span>
            </div>
            {activeFaq === 0 && (
              <div className="faq-body">
                <p className="faq-answer">
                  Our upfront fares are calculated based on the shortest driving distance between your pickup and drop-off points, the base fare of the selected category, and standard taxes. The price shown at the time of booking is final—there are no surges or travel time additions.
                </p>
              </div>
            )}
          </div>

          {/* FAQ 2 */}
          <div className="faq-item">
            <div className="faq-header" onClick={() => toggleFaq(1)}>
              <span className="faq-question">2. Is the MeloCab fleet entirely electric?</span>
              <span className="faq-toggle-icon">{activeFaq === 1 ? '▲' : '▼'}</span>
            </div>
            {activeFaq === 1 && (
              <div className="faq-body">
                <p className="faq-answer">
                  Yes, 100% of our fleet consists of battery-electric vehicles (EVs). We operate clean electric hatchbacks, quiet EV sedans, and spacious electric SUVs to ensure sustainable urban mobility.
                </p>
              </div>
            )}
          </div>

          {/* FAQ 3 */}
          <div className="faq-item">
            <div className="faq-header" onClick={() => toggleFaq(2)}>
              <span className="faq-question">3. How does the in-app SOS safety button work?</span>
              <span className="faq-toggle-icon">{activeFaq === 2 ? '▲' : '▼'}</span>
            </div>
            {activeFaq === 2 && (
              <div className="faq-body">
                <p className="faq-answer">
                  When pressed, the SOS button instantly notifies our security team, who will call you immediately. Simultaneously, it sends an SMS with your live tracking link to your emergency contacts and flags your trip for priority monitoring.
                </p>
              </div>
            )}
          </div>

          {/* FAQ 4 */}
          <div className="faq-item">
            <div className="faq-header" onClick={() => toggleFaq(3)}>
              <span className="faq-question">4. Can I cancel my booking after driver assignment?</span>
              <span className="faq-toggle-icon">{activeFaq === 3 ? '▲' : '▼'}</span>
            </div>
            {activeFaq === 3 && (
              <div className="faq-body">
                <p className="faq-answer">
                  Yes, you can cancel your booking. We do not charge cancellation fees if you cancel within 5 minutes of driver assignment. After 5 minutes, a nominal fee is charged to compensate the driver for fuel and travel time.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
