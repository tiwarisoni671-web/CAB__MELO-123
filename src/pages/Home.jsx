import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [copiedCode, setCopiedCode] = useState('');

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode('');
    }, 2500);
  };

  return (
    <>
      <style>{`
        /* Hero section styling */
        .hero-container {
          display: flex;
          align-items: center;
          max-width: 100%;
          margin: 0;
          padding: 120px 8%;
          font-family: sans-serif;
          width: 100%;
          border-radius: 0;
          border-left: none;
          border-right: none;
          border-top: none;
          border-bottom: 2px solid #f59e0b; /* Color 3 */
          background-image: linear-gradient(90deg, #0f172a 45%, rgba(15, 23, 42, 0.75) 70%, rgba(15, 23, 42, 0.35) 100%), url('/hero_cab.png');
          background-size: cover;
          background-position: right center;
          background-repeat: no-repeat;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
          min-height: 520px;
          transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .hero-container:hover {
          box-shadow: 0 25px 50px rgba(245, 158, 11, 0.15);
        }

        .hero-content {
          position: relative;
          max-width: 600px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          z-index: 2;
        }

        /* Bubbles (0.6cm = ~22px) style */
        .hero-bubble {
          position: absolute;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background-color: rgba(245, 158, 11, 0.08); /* Color 3 with low opacity */
          border: 1.5px solid rgba(245, 158, 11, 0.25); /* Color 3 */
          z-index: -1;
          pointer-events: none;
          box-shadow: 0 0 8px rgba(245, 158, 11, 0.1);
          animation: floatBubble 8s ease-in-out infinite;
        }

        .bubble-1 {
          top: -30px;
          left: 15%;
          animation-duration: 7s;
          animation-delay: 0s;
        }

        .bubble-2 {
          top: 45%;
          right: 5%;
          animation-duration: 9s;
          animation-delay: 2s;
          width: 26px; /* ~0.7cm */
          height: 26px;
        }

        .bubble-3 {
          bottom: 25%;
          left: 5%;
          animation-duration: 8s;
          animation-delay: 4s;
        }

        .bubble-4 {
          bottom: -20px;
          right: 35%;
          animation-duration: 10s;
          animation-delay: 1s;
          width: 18px; /* ~0.5cm */
          height: 18px;
        }

        @keyframes floatBubble {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) translateX(8px) scale(1.15);
            opacity: 0.7;
          }
          100% {
            transform: translateY(0) scale(1);
            opacity: 0.3;
          }
        }

        .hero-badge {
          background-color: #1e293b;
          color: #f59e0b;
          border: 1px solid #f59e0b;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 24px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          position: relative;
          z-index: 3;
        }

        .hero-title {
          color: #f8fafc;
          font-size: 2.5rem;
          line-height: 1.15;
          font-weight: 800;
          margin-bottom: 20px;
          position: relative;
          z-index: 3;
        }

        .hero-title span {
          color: #f59e0b;
        }

        .hero-subtitle {
          color: rgba(248, 250, 252, 0.8);
          font-size: 1.125rem;
          line-height: 1.6;
          margin-bottom: 35px;
          position: relative;
          z-index: 3;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          margin-bottom: 20px;
          position: relative;
          z-index: 3;
        }

        .btn-primary {
          background-color: #f59e0b;
          color: #0f172a;
          padding: 14px 28px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 15px;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          box-shadow: 0 4px 14px rgba(245, 158, 11, 0.3);
          border: none;
          cursor: pointer;
        }

        .btn-primary:hover {
          color: #0f172a !important;
          transform: translateY(-4px);
          box-shadow: 0 6px 20px rgba(245, 158, 11, 0.5);
        }

        .btn-secondary {
          background-color: transparent;
          color: #f8fafc;
          border: 2px solid #1e293b;
          padding: 12px 26px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 15px;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          cursor: pointer;
        }

        .btn-secondary:hover {
          border-color: #f59e0b;
          color: #f59e0b;
          transform: translateY(-4px);
          box-shadow: 0 4px 14px rgba(245, 158, 11, 0.15);
        }

        /* ----------------------------------------- */
        /* Section Containers */
        .section-wrapper {
          padding: 80px 8%;
          font-family: sans-serif;
          width: 100%;
          text-align: center;
          border-bottom: 1.5px solid rgba(245, 158, 11, 0.15);
        }

        .section-title {
          color: #f8fafc;
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }

        .section-title span {
          color: #f59e0b;
        }

        .section-subtitle {
          color: rgba(248, 250, 252, 0.7);
          font-size: 1rem;
          max-width: 600px;
          margin: 0 auto 50px auto;
          line-height: 1.5;
        }

        /* Fleet Grid (Cab Categories) */
        .fleet-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .fleet-card {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 35px 20px;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .fleet-card:hover {
          transform: translateY(-8px);
          border-color: #f59e0b;
          box-shadow: 0 10px 24px rgba(245, 158, 11, 0.15);
        }

        .fleet-icon {
          background-color: rgba(245, 158, 11, 0.08);
          border-radius: 50%;
          width: 70px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          border: 1.5px solid rgba(245, 158, 11, 0.3);
          color: #f59e0b;
        }

        .fleet-name {
          color: #f8fafc;
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .fleet-desc {
          color: rgba(248, 250, 252, 0.75);
          font-size: 14px;
          line-height: 1.5;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .fleet-price {
          color: #f59e0b;
          font-weight: 700;
          font-size: 1.1rem;
          margin-bottom: 16px;
        }

        .fleet-btn {
          width: 100%;
          background-color: transparent;
          border: 1.5px solid #1e293b;
          border-color: rgba(245, 158, 11, 0.4);
          color: #f8fafc;
          padding: 10px 0;
          border-radius: 6px;
          font-weight: 600;
          text-decoration: none;
          font-size: 13px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .fleet-btn:hover {
          background-color: #f59e0b;
          color: #0f172a !important;
          border-color: #f59e0b;
        }

        /* Why Choose Grid */
        .choose-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .choose-card {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 30px 20px;
          transition: all 0.3s ease;
          text-align: center;
        }

        .choose-card:hover {
          transform: translateY(-6px);
          border-color: #f59e0b;
          box-shadow: 0 8px 20px rgba(245, 158, 11, 0.1);
        }

        .choose-icon {
          font-size: 2.25rem;
          margin-bottom: 16px;
          display: block;
        }

        .choose-name {
          color: #f8fafc;
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .choose-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 14px;
          line-height: 1.45;
        }

        /* How It Works Flow */
        .how-flow {
          display: flex;
          justify-content: space-between;
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          gap: 20px;
          width: 100%;
        }

        .how-flow::before {
          content: '';
          position: absolute;
          top: 35px;
          left: 10%;
          right: 10%;
          height: 2px;
          background-image: linear-gradient(90deg, transparent 0%, rgba(245, 158, 11, 0.5) 30%, rgba(245, 158, 11, 0.5) 70%, transparent 100%);
          z-index: 0;
          display: block;
        }

        .how-step {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .step-num {
          background-color: #1e293b;
          border: 2px solid #f59e0b;
          color: #f59e0b;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.5rem;
          margin-bottom: 20px;
          box-shadow: 0 0 15px rgba(245, 158, 11, 0.2);
          transition: all 0.3s ease;
        }

        .how-step:hover .step-num {
          background-color: #f59e0b;
          color: #0f172a;
          transform: scale(1.1);
          box-shadow: 0 0 20px rgba(245, 158, 11, 0.5);
        }

        .step-title {
          color: #f8fafc;
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .step-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 14px;
          line-height: 1.4;
          max-width: 200px;
          text-align: center;
        }

        /* Reviews Grid */
        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .review-card {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 30px;
          text-align: left;
          position: relative;
          transition: all 0.3s ease;
        }

        .review-card:hover {
          transform: translateY(-6px);
          border-color: #f59e0b;
          box-shadow: 0 8px 20px rgba(245, 158, 11, 0.1);
        }

        .review-stars {
          color: #f59e0b;
          font-size: 1.1rem;
          margin-bottom: 14px;
        }

        .review-text {
          color: #f8fafc;
          font-style: italic;
          font-size: 15px;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .review-author {
          color: #f59e0b;
          font-weight: 700;
          font-size: 14px;
        }

        /* ----------------------------------------- */
        /* NEW SECTION: Safety & Security Standards */
        .safety-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .safety-card {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 35px 25px;
          text-align: left;
          transition: all 0.3s ease;
        }

        .safety-card:hover {
          transform: translateY(-6px);
          border-color: #f59e0b;
          box-shadow: 0 8px 20px rgba(245, 158, 11, 0.15);
        }

        .safety-badge-icon {
          font-size: 2.25rem;
          margin-bottom: 16px;
          display: block;
        }

        .safety-name {
          color: #f8fafc;
          font-weight: 700;
          font-size: 1.25rem;
          margin-bottom: 12px;
        }

        .safety-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 14px;
          line-height: 1.5;
        }

        /* NEW SECTION: Special Promo Offers */
        .promo-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .promo-card {
          background-color: #1e293b;
          border: 2px dashed rgba(245, 158, 11, 0.4);
          border-radius: 12px;
          padding: 30px 20px;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .promo-card:hover {
          border-color: #f59e0b;
          transform: translateY(-6px);
        }

        .promo-card::before {
          content: 'OFFER';
          position: absolute;
          top: 15px;
          right: -30px;
          background-color: #f59e0b;
          color: #0f172a;
          font-size: 10px;
          font-weight: 700;
          padding: 4px 30px;
          transform: rotate(45deg);
        }

        .promo-discount {
          font-size: 2.25rem;
          font-weight: 800;
          color: #f59e0b;
          margin-bottom: 10px;
        }

        .promo-name {
          color: #f8fafc;
          font-weight: 700;
          font-size: 1.15rem;
          margin-bottom: 8px;
        }

        .promo-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 13.5px;
          line-height: 1.45;
          margin-bottom: 24px;
          text-align: center;
          flex-grow: 1;
        }

        .promo-code-box {
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.3);
          border-radius: 6px;
          padding: 8px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 10px;
        }

        .promo-code {
          color: #f8fafc;
          font-family: monospace;
          font-weight: 700;
          font-size: 15px;
          letter-spacing: 1px;
        }

        .promo-copy-btn {
          color: #f59e0b;
          background: none;
          border: none;
          font-weight: 700;
          cursor: pointer;
          font-size: 12px;
          transition: transform 0.2s;
          padding: 4px;
        }

        .promo-copy-btn:hover {
          transform: scale(1.1);
        }

        /* NEW SECTION: Download App Banner */
        .app-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 50px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .app-content {
          flex: 1.2;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .app-badge {
          background-color: rgba(245, 158, 11, 0.08);
          color: #f59e0b;
          border: 1px solid rgba(245, 158, 11, 0.3);
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 20px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .app-headline {
          color: #f8fafc;
          font-size: 2.5rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .app-headline span {
          color: #f59e0b;
        }

        .app-desc {
          color: rgba(248, 250, 252, 0.75);
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .app-buttons {
          display: flex;
          gap: 16px;
        }

        .app-store-btn {
          background-color: #0f172a; /* Color 1 */
          border: 1.5px solid rgba(245, 158, 11, 0.4);
          border-radius: 8px;
          padding: 10px 20px;
          color: #f8fafc;
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .app-store-btn:hover {
          border-color: #f59e0b;
          transform: translateY(-4px);
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.2);
        }

        .app-store-btn-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          font-family: sans-serif;
        }

        .app-store-label {
          font-size: 9px;
          text-transform: uppercase;
          color: rgba(248, 250, 252, 0.5);
          letter-spacing: 0.5px;
        }

        .app-store-name {
          font-size: 14px;
          font-weight: 700;
        }

        /* Pure CSS Phone Mockup */
        .app-mockup {
          flex: 0.8;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .phone-frame {
          width: 260px;
          height: 500px;
          background-color: #0f172a;
          border: 10px solid #1e293b;
          border-radius: 36px;
          position: relative;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6), inset 0 0 10px rgba(245, 158, 11, 0.2);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .phone-notch {
          width: 110px;
          height: 18px;
          background-color: #1e293b;
          border-bottom-left-radius: 12px;
          border-bottom-right-radius: 12px;
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
        }

        .phone-screen {
          flex: 1;
          background: linear-gradient(135deg, #1e293b, #0f172a);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 30px 16px 20px 16px;
          position: relative;
        }

        .phone-map-icon {
          width: 100%;
          height: 65%;
          border: 1.5px solid rgba(245, 158, 11, 0.2);
          background-color: rgba(15, 23, 42, 0.7);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .phone-map-grid {
          position: absolute;
          width: 200%;
          height: 200%;
          background-size: 20px 20px;
          background-image: linear-gradient(to right, rgba(245, 158, 11, 0.04) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(245, 158, 11, 0.04) 1px, transparent 1px);
        }

        .phone-map-route {
          position: absolute;
          width: 100px;
          height: 80px;
          border-top: 3px dashed #f59e0b;
          border-right: 3px dashed #f59e0b;
          border-top-right-radius: 20px;
          top: 30px;
          left: 30px;
        }

        .phone-pin {
          position: absolute;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: #f59e0b;
          box-shadow: 0 0 8px #f59e0b;
        }

        .phone-pin-start {
          top: 105px;
          left: 25px;
        }

        .phone-pin-end {
          top: 25px;
          left: 125px;
        }

        .phone-card {
          width: 100%;
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.4);
          border-radius: 12px;
          padding: 12px;
          text-align: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .phone-card-title {
          font-size: 12px;
          font-weight: 700;
          color: #f59e0b;
          margin-bottom: 4px;
        }

        .phone-card-subtitle {
          font-size: 10px;
          color: #f8fafc;
        }

        /* ----------------------------------------- */
        /* Mobile Layout */
        @media (max-width: 1024px) {
          .fleet-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .choose-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .safety-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .promo-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 900px) {
          .hero-container {
            padding: 80px 6%;
            margin: 0;
            background-image: linear-gradient(180deg, rgba(15, 23, 42, 0.92) 50%, rgba(15, 23, 42, 0.98) 100%), url('/hero_cab.png');
            background-position: center center;
            min-height: auto;
            text-align: center;
          }

          .hero-content {
            align-items: center;
            text-align: center;
            max-width: 100%;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-actions {
            justify-content: center;
            flex-wrap: wrap;
            width: 100%;
          }
          
          .hero-actions a {
            width: 100%;
            text-align: center;
          }

          /* General layouts wrap to 1col */
          .fleet-grid, .choose-grid, .reviews-grid, .safety-grid, .promo-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .how-flow {
            flex-direction: column;
            gap: 40px;
          }

          .how-flow::before {
            display: none;
          }
          
          .section-wrapper {
            padding: 60px 6%;
          }

          .app-banner {
            flex-direction: column;
            gap: 40px;
            text-align: center;
          }

          .app-content {
            align-items: center;
            text-align: center;
            max-width: 100%;
          }

          .app-headline {
            font-size: 2rem;
          }

          .app-buttons {
            flex-direction: column;
            width: 100%;
          }

          .app-store-btn {
            justify-content: center;
          }
        }
      `}</style>

      {/* 1. Hero Section */}
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-bubble bubble-1"></div>
          <div className="hero-bubble bubble-2"></div>
          <div className="hero-bubble bubble-3"></div>
          <div className="hero-bubble bubble-4"></div>

          <div className="hero-badge">
            🚕 Premium Ride Hailing
          </div>
          <h1 className="hero-title">
            Ride in <span>Style</span>.<br />
            Arrive in <span>Comfort</span>.
          </h1>
          <p className="hero-subtitle">
            Experience the city's finest cab booking service. 
            MeloCab offers premium hatchbacks, sedans, and luxury SUVs at flat-rate pricing. 
            No surges, professional drivers, and clean electric fleets.
          </p>
          <div className="hero-actions">
            <Link to="/booking" className="btn-primary">Book a Ride Now</Link>
            <Link to="/cab-details" className="btn-secondary">Explore Cabs</Link>
          </div>
        </div>
      </div>

      {/* 2. Cab Categories Section */}
      <div className="section-wrapper">
        <h2 className="section-title">Cab <span>Categories</span></h2>
        <p className="section-subtitle">Select the perfect ride tailored for your journey comfort and budget.</p>
        
        <div className="fleet-grid">
          {/* Mini */}
          <div className="fleet-card">
            <div className="fleet-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <h3 className="fleet-name">Mini</h3>
            <p className="fleet-desc">Affordable, quick electric hatchbacks. Perfect for solo travellers or quick trips across town.</p>
            <div className="fleet-price">Starts at ₹12/km</div>
            <Link to="/booking" className="fleet-btn">Book Mini</Link>
          </div>

          {/* Sedan */}
          <div className="fleet-card">
            <div className="fleet-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 10h-4v3h4v-3z" />
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <h3 className="fleet-name">Sedan</h3>
            <p className="fleet-desc">Comfortable, silent, and spacious sedans. Great for daily office commutes and business rides.</p>
            <div className="fleet-price">Starts at ₹15/km</div>
            <Link to="/booking" className="fleet-btn">Book Sedan</Link>
          </div>

          {/* SUV */}
          <div className="fleet-card">
            <div className="fleet-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 17h20M2 13h20M5 8h14c1 0 2 1 2 2v3H3v-3c0-1 1-2 2-2z" />
                <circle cx="7" cy="17" r="2" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <h3 className="fleet-name">SUV</h3>
            <p className="fleet-desc">Spacious 6-seater premium utility vehicles. Ideal for families, weekend trips, and luggage space.</p>
            <div className="fleet-price">Starts at ₹20/km</div>
            <Link to="/booking" className="fleet-btn">Book SUV</Link>
          </div>

          {/* Luxury */}
          <div className="fleet-card">
            <div className="fleet-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="10" width="20" height="8" rx="2" />
                <path d="M6 10V6c0-1 1-2 2-2h8c1 0 2 1 2 2v4" />
                <circle cx="7" cy="18" r="2" fill="currentColor" />
                <circle cx="17" cy="18" r="2" fill="currentColor" />
              </svg>
            </div>
            <h3 className="fleet-name">Luxury</h3>
            <p className="fleet-desc">Premium high-end luxury vehicles. Professional chauffeur, free WiFi, packaged water, and top comfort.</p>
            <div className="fleet-price">Starts at ₹35/km</div>
            <Link to="/booking" className="fleet-btn">Book Luxury</Link>
          </div>
        </div>
      </div>

      {/* 3. Why Choose Us Section */}
      <div className="section-wrapper" style={{ backgroundColor: '#0f172a' }}>
        <h2 className="section-title">Why <span>Choose Us</span></h2>
        <p className="section-subtitle">We are committed to delivering the ultimate ride-hailing experience in town.</p>
        
        <div className="choose-grid">
          {/* Safe Ride */}
          <div className="choose-card">
            <span className="choose-icon">🛡️</span>
            <h3 className="choose-name">Safe Ride</h3>
            <p className="choose-desc">GPS tracked vehicles, real-time trip sharing, emergency SOS button, and verified professional drivers.</p>
          </div>

          {/* Affordable Price */}
          <div className="choose-card">
            <span className="choose-icon">💰</span>
            <h3 className="choose-name">Affordable Price</h3>
            <p className="choose-desc">Upfront pricing so you know what you pay before booking. No surge pricing, hidden fees, or surprises.</p>
          </div>

          {/* Professional Drivers */}
          <div className="choose-card">
            <span className="choose-icon">🤵</span>
            <h3 className="choose-name">Professional Drivers</h3>
            <p className="choose-desc">All drivers undergo rigorous background checks, driving tests, and behavioral training for polite service.</p>
          </div>

          {/* 24/7 Service */}
          <div className="choose-card">
            <span className="choose-icon">⚡</span>
            <h3 className="choose-name">24/7 Service</h3>
            <p className="choose-desc">Whether it's an early morning flight or a late-night ride, we've got you covered round the clock.</p>
          </div>
        </div>
      </div>

      {/* 4. How It Works Section */}
      <div className="section-wrapper">
        <h2 className="section-title">How <span>It Works</span></h2>
        <p className="section-subtitle">Book a ride in four simple and quick steps.</p>
        
        <div className="how-flow">
          {/* Step 1 */}
          <div className="how-step">
            <div className="step-num">1</div>
            <h3 className="step-title">Enter Pickup & Drop</h3>
            <p className="step-desc">Input your locations in the ride search panel to estimate routes.</p>
          </div>

          {/* Step 2 */}
          <div className="how-step">
            <div className="step-num">2</div>
            <h3 className="step-title">Select Cab</h3>
            <p className="step-desc">Choose from Mini, Sedan, SUV, or Luxury tiers based on your comfort needs.</p>
          </div>

          {/* Step 3 */}
          <div className="how-step">
            <div className="step-num">3</div>
            <h3 className="step-title">Confirm Booking</h3>
            <p className="step-desc">Choose payment mode (Cash, Card, Wallet) and dispatch closest driver.</p>
          </div>

          {/* Step 4 */}
          <div className="how-step">
            <div className="step-num">4</div>
            <h3 className="step-title">Start Journey</h3>
            <p className="step-desc">Meet your driver at pickup, verify OTP, and enjoy your comfortable ride.</p>
          </div>
        </div>
      </div>

      {/* 5. NEW SECTION: Safety & Security Standards */}
      <div className="section-wrapper" style={{ backgroundColor: '#0f172a' }}>
        <h2 className="section-title">Safety & <span>Security</span></h2>
        <p className="section-subtitle">Your safety is our top priority. We implement strict standards to ensure every ride is secure.</p>
        
        <div className="safety-grid">
          <div className="safety-card">
            <span className="safety-badge-icon">🚨</span>
            <h3 className="safety-name">In-App SOS Emergency</h3>
            <p className="safety-desc">One-click emergency assistance button in the app that instantly alerts local authorities and shares your live location with family.</p>
          </div>
          <div className="safety-card">
            <span className="safety-badge-icon">🛰️</span>
            <h3 className="safety-name">Real-Time Route Tracking</h3>
            <p className="safety-desc">Every trip is continuously monitored 24/7 by our dedicated security command center. Share your live ETA and route with anyone.</p>
          </div>
          <div className="safety-card">
            <span className="safety-badge-icon">🩺</span>
            <h3 className="safety-name">Insured & Checked Trips</h3>
            <p className="safety-desc">Every ride is backed by third-party passenger insurance coverage, with daily sanitization checks and strict hygiene logs.</p>
          </div>
        </div>
      </div>

      {/* 6. NEW SECTION: Promos & Offers */}
      <div className="section-wrapper">
        <h2 className="section-title">Promo <span>Offers</span></h2>
        <p className="section-subtitle">Save big on your daily travels with our active coupon codes and promo offers.</p>
        
        <div className="promo-grid">
          {/* Promo 1 */}
          <div className="promo-card">
            <div className="promo-discount">₹100 OFF</div>
            <h3 className="promo-name">First Ride Special</h3>
            <p className="promo-desc">Get a flat ₹100 discount on your very first ride. Applicable on all cab categories.</p>
            <div className="promo-code-box">
              <span className="promo-code">MELO100</span>
              <button className="promo-copy-btn" onClick={() => copyToClipboard('MELO100')}>
                {copiedCode === 'MELO100' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Promo 2 */}
          <div className="promo-card">
            <div className="promo-discount">15% OFF</div>
            <h3 className="promo-name">Go Green Electric</h3>
            <p className="promo-desc">Get 15% off up to ₹75 on electric Mini cabs. Safe for the city, safe for your pocket.</p>
            <div className="promo-code-box">
              <span className="promo-code">MELOEV</span>
              <button className="promo-copy-btn" onClick={() => copyToClipboard('MELOEV')}>
                {copiedCode === 'MELOEV' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Promo 3 */}
          <div className="promo-card">
            <div className="promo-discount">10% OFF</div>
            <h3 className="promo-name">Weekend Getaways</h3>
            <p className="promo-desc">Plan your weekend trips with SUV categories and get a flat 10% discount up to ₹150.</p>
            <div className="promo-code-box">
              <span className="promo-code">MELOWEEKEND</span>
              <button className="promo-copy-btn" onClick={() => copyToClipboard('MELOWEEKEND')}>
                {copiedCode === 'MELOWEEKEND' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 7. NEW SECTION: Mobile App Download Banner */}
      <div className="section-wrapper" style={{ backgroundColor: '#1e293b', borderBottom: 'none' }}>
        <div className="app-banner">
          {/* Left Side: Content */}
          <div className="app-content">
            <div className="app-badge">Mobile App</div>
            <h2 className="app-headline">Book rides in <span>seconds</span> from your phone</h2>
            <p className="app-desc">
              Download the MeloCab mobile app for a faster, more integrated booking experience. 
              Get live driver ETA, in-app safety features, paperless payments, and exclusive app-only discounts.
            </p>
            <div className="app-buttons">
              {/* App Store */}
              <a href="#" className="app-store-btn" onClick={(e) => e.preventDefault()}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ fill: 'currentColor' }}>
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.53 1.03 1.53 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.523-10-10-10z"></path>
                </svg>
                <div className="app-store-btn-text">
                  <span className="app-store-label">Download on the</span>
                  <span className="app-store-name">App Store</span>
                </div>
              </a>

              {/* Play Store */}
              <a href="#" className="app-store-btn" onClick={(e) => e.preventDefault()}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ fill: 'currentColor' }}>
                  <path d="M5 3l14 9-14 9V3z" />
                </svg>
                <div className="app-store-btn-text">
                  <span className="app-store-label">Get it on</span>
                  <span className="app-store-name">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Side: Phone mockup */}
          <div className="app-mockup">
            <div className="phone-frame">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <div className="phone-map-icon">
                  <div className="phone-map-grid"></div>
                  <div className="phone-map-route"></div>
                  <div className="phone-pin phone-pin-start"></div>
                  <div className="phone-pin phone-pin-end"></div>
                </div>
                <div className="phone-card">
                  <div className="phone-card-title">Driver Arriving</div>
                  <div className="phone-card-subtitle">Sedan • Amit • 3 mins away</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 8. Customer Reviews Section */}
      <div className="section-wrapper" style={{ borderBottom: 'none' }}>
        <h2 className="section-title">Customer <span>Reviews</span></h2>
        <p className="section-subtitle">See what our premium riders say about their travel experience with us.</p>
        
        <div className="reviews-grid">
          {/* Review 1 */}
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"MeloCab is my go-to choice for office commutes. The upfront flat rates are a lifesaver. No surprise bills!"</p>
            <div className="review-author">— Amit Sharma</div>
          </div>

          {/* Review 2 */}
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"Booked an SUV for family airport drop. Driver arrived 10 mins early, helped with bags, and car was clean."</p>
            <div className="review-author">— Priya Patel</div>
          </div>

          {/* Review 3 */}
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">"Luxury Gold rides are worth every rupee. Extremely quiet EV sedans, premium hospitality, very safe for late nights."</p>
            <div className="review-author">— Rohan Malhotra</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
