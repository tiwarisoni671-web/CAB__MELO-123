import React, { useState, useEffect, useRef } from 'react';

// Curated locations with coordinate grid mappings for simulation
const locations = {
  'Connaught Place, Delhi': { x: 180, y: 120, code: 'CP' },
  'Indira Gandhi Int Airport (T3), Delhi': { x: 50, y: 320, code: 'DEL' },
  'New Delhi Railway Station': { x: 200, y: 80, code: 'NDLS' },
  'Noida Sector 62': { x: 340, y: 240, code: 'NOIDA' },
  'Gurugram Cyber City': { x: 40, y: 400, code: 'GGN' },
  'Dwarka Sector 21': { x: 30, y: 220, code: 'DWK' }
};

const cabTiers = [
  { id: 'mini', name: 'Eco Mini', pricePerKm: 12, baseFare: 50, capacity: 4, type: 'Electric Hatchback', eta: 2, icon: '🚗' },
  { id: 'sedan', name: 'Prime Sedan', pricePerKm: 18, baseFare: 80, capacity: 4, type: 'EV Sedan (Silent)', eta: 3, icon: '🚙' },
  { id: 'suv', name: 'Premium SUV', pricePerKm: 25, baseFare: 120, capacity: 6, type: 'EV SUV (Spacious)', eta: 5, icon: '🚐' },
  { id: 'luxury', name: 'Luxury Gold', pricePerKm: 38, baseFare: 200, capacity: 4, type: 'Luxury EV Sedan', eta: 4, icon: '🌟' }
];

const liveFleet = [
  { id: 'fleet-1', plate: 'DL 1CA 4882', model: 'Tata Nexon EV', category: 'sedan', zone: 'Connaught Place, Delhi', battery: 85, status: 'Available', icon: '🚙' },
  { id: 'fleet-2', plate: 'DL 3CB 9091', model: 'Tata Tigor EV', category: 'mini', zone: 'New Delhi Railway Station', battery: 42, status: 'Charging', icon: '🚗' },
  { id: 'fleet-3', plate: 'MH 02 EV 5521', model: 'BYD E6 Premium', category: 'luxury', zone: 'Indira Gandhi Int Airport (T3), Delhi', battery: 92, status: 'Available', icon: '🌟' },
  { id: 'fleet-4', plate: 'KA 03 EV 9901', model: 'MG ZS EV', category: 'sedan', zone: 'Gurugram Cyber City', battery: 78, status: 'On Trip', icon: '🚙' },
  { id: 'fleet-5', plate: 'DL 8CG 1120', model: 'Tata Nexon EV', category: 'suv', zone: 'Dwarka Sector 21', battery: 65, status: 'Available', icon: '🚐' }
];

function Booking() {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [selectedCab, setSelectedCab] = useState('sedan');
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  
  // Booking status state machine: 'idle' | 'searching' | 'assigned' | 'riding' | 'completed'
  const [bookingState, setBookingState] = useState('idle');
  const [searchProgress, setSearchProgress] = useState(0);
  const [driverInfo, setDriverInfo] = useState(null);
  const [rideCompletedInfo, setRideCompletedInfo] = useState(null);
  const [rating, setRating] = useState(5);
  const [tip, setTip] = useState(0);
  const [showFleetMonitor, setShowFleetMonitor] = useState(false);

  // Animation ticks
  const [carProgress, setCarProgress] = useState(0);
  const animRef = useRef(null);

  // Calculate distance & pricing
  const distance = pickup && dropoff ? parseFloat((Math.sqrt(
    Math.pow(locations[dropoff].x - locations[pickup].x, 2) +
    Math.pow(locations[dropoff].y - locations[pickup].y, 2)
  ) / 10).toFixed(1)) : 0;

  const currentCab = cabTiers.find(c => c.id === selectedCab);
  const subtotal = distance && currentCab ? currentCab.baseFare + (distance * currentCab.pricePerKm) : 0;
  
  let discount = 0;
  if (appliedPromo === 'MELOCAB20') discount = subtotal * 0.2;
  else if (appliedPromo === 'GREENRIDE') discount = Math.min(subtotal, 50);

  const totalFare = Math.max(subtotal - discount, 0);

  // Handle Driver Search Animation
  useEffect(() => {
    let timer;
    if (bookingState === 'searching') {
      setSearchProgress(0);
      timer = setInterval(() => {
        setSearchProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            // Assign driver
            setDriverInfo({
              name: 'Amit Sharma',
              rating: '4.9 ★',
              trips: '1,420+ trips',
              car: 'Tata Nexon EV (Green Plate)',
              plate: 'DL 1CA 4882',
              phone: '+91 98765 43210',
              otp: Math.floor(1000 + Math.random() * 9000),
              avatar: '🤵'
            });
            setBookingState('assigned');
            return 100;
          }
          return prev + 10;
        });
      }, 300);
    }
    return () => clearInterval(timer);
  }, [bookingState]);

  // Handle Ride Progression Animation
  useEffect(() => {
    let timer;
    if (bookingState === 'riding') {
      setCarProgress(0);
      timer = setInterval(() => {
        setCarProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            // Ride complete
            setRideCompletedInfo({
              fare: totalFare,
              distance: distance,
              cab: currentCab.name,
              driver: driverInfo.name
            });
            setBookingState('completed');
            return 100;
          }
          return prev + 2;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [bookingState]);

  const applyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    if (promoCode.toUpperCase() === 'MELOCAB20') {
      setAppliedPromo('MELOCAB20');
    } else if (promoCode.toUpperCase() === 'GREENRIDE') {
      setAppliedPromo('GREENRIDE');
    } else {
      setPromoError('Invalid promo code!');
    }
  };

  const startBooking = () => {
    if (!pickup || !dropoff) return;
    setBookingState('searching');
  };

  const startRide = () => {
    setBookingState('riding');
  };

  const resetBooking = () => {
    setBookingState('idle');
    setPickup('');
    setDropoff('');
    setSelectedCab('sedan');
    setAppliedPromo(null);
    setPromoCode('');
    setDriverInfo(null);
    setRideCompletedInfo(null);
  };

  // Get current position of car on simulated map
  const getCarPos = () => {
    if (!pickup || !dropoff) return { x: 0, y: 0 };
    const p1 = locations[pickup];
    const p2 = locations[dropoff];
    const progress = carProgress / 100;
    return {
      x: p1.x + (p2.x - p1.x) * progress,
      y: p1.y + (p2.y - p1.y) * progress
    };
  };

  const carPos = getCarPos();

  return (
    <>
      <style>{`
        /* Booking Hero */
        .booking-hero-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 50px;
          max-width: 100%;
          margin: 0;
          padding: 110px 8% 80px 8%;
          font-family: sans-serif;
          width: 100%;
          border-bottom: 2.5px solid #f59e0b; /* Color 3 */
          background-image: linear-gradient(90deg, #0f172a 50%, rgba(15, 23, 42, 0.82) 75%, rgba(15, 23, 42, 0.45) 100%), url('/booking_bg.png');
          background-size: cover;
          background-position: center right;
          background-repeat: no-repeat;
          box-shadow: 0 25px 45px rgba(0, 0, 0, 0.6);
          box-sizing: border-box;
          transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .booking-hero-container:hover {
          box-shadow: 0 25px 50px rgba(245, 158, 11, 0.12);
        }

        .booking-hero-content {
          flex: 1.2;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          z-index: 2;
        }

        .booking-hero-image-container {
          flex: 0.5; /* Reduced size container */
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .booking-hero-image {
          max-width: 280px; /* Force image to be smaller on desktop */
          height: auto;
          filter: drop-shadow(0 15px 25px rgba(0, 0, 0, 0.6)) drop-shadow(0 0 10px rgba(245, 158, 11, 0.25));
          animation: cabFloat 4s infinite ease-in-out;
          border-radius: 8px;
          mix-blend-mode: screen; /* Blends the black background away! */
        }

        @keyframes cabFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(-1.5deg); }
        }

        .booking-badge {
          background-color: #1e293b; /* Color 2 */
          color: #f59e0b; /* Color 3 */
          border: 1px solid #f59e0b;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          margin-bottom: 24px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .booking-title {
          color: #f8fafc; /* Color 4 */
          font-size: 2.25rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }

        .booking-title span {
          color: #f59e0b; /* Color 3 */
        }

        .booking-description {
          color: rgba(248, 250, 252, 0.85);
          font-size: 0.95rem;
          line-height: 1.6;
          max-width: 600px;
          margin-bottom: 20px;
        }

        /* ----------------------------------------- */
        /* Booking Engine Main Layout */
        .booking-main-section {
          padding: 60px 8%;
          background-color: #0f172a; /* Color 1 */
          font-family: sans-serif;
          box-sizing: border-box;
          width: 100%;
        }

        .booking-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 40px;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Dispatch Panels */
        .booking-panel-container {
          background-color: #1e293b; /* Color 2 */
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 30px;
          min-height: 500px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          position: relative;
        }

        .panel-header {
          color: #f8fafc;
          font-size: 1.45rem;
          font-weight: 800;
          margin-bottom: 8px;
          text-align: left;
        }

        .panel-subheader {
          color: rgba(248, 250, 252, 0.6);
          font-size: 13px;
          margin-bottom: 24px;
          text-align: left;
        }

        /* Forms */
        .location-select-box {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 24px;
        }

        .select-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          text-align: left;
        }

        .select-label {
          color: rgba(248, 250, 252, 0.85);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .select-input {
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.2);
          color: #f8fafc;
          padding: 12px 14px;
          border-radius: 6px;
          font-size: 13.5px;
          outline: none;
          cursor: pointer;
        }

        .select-input:focus {
          border-color: #f59e0b;
        }

        /* Cab List */
        .cab-options-title {
          color: #f8fafc;
          font-size: 13.5px;
          font-weight: 700;
          margin-bottom: 12px;
          text-align: left;
        }

        .cab-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        .cab-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.12);
          border-radius: 8px;
          padding: 14px 18px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .cab-item:hover {
          border-color: rgba(245, 158, 11, 0.5);
          transform: translateY(-2px);
        }

        .cab-item.selected {
          border-color: #f59e0b;
          background-color: rgba(245, 158, 11, 0.05);
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.1);
        }

        .cab-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .cab-icon-box {
          font-size: 1.8rem;
        }

        .cab-meta {
          text-align: left;
        }

        .cab-name {
          color: #f8fafc;
          font-weight: 700;
          font-size: 14px;
          margin-bottom: 3px;
        }

        .cab-desc {
          color: rgba(248, 250, 252, 0.5);
          font-size: 11.5px;
        }

        .cab-right {
          text-align: right;
        }

        .cab-fare {
          color: #f59e0b;
          font-weight: 800;
          font-size: 15px;
          margin-bottom: 3px;
        }

        .cab-eta {
          color: rgba(248, 250, 252, 0.6);
          font-size: 11px;
        }

        /* Promo input */
        .promo-form {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }

        .promo-input {
          flex: 1;
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.2);
          color: #f8fafc;
          padding: 10px 14px;
          border-radius: 6px;
          font-size: 13px;
          outline: none;
        }

        .promo-input:focus {
          border-color: #f59e0b;
        }

        .promo-btn {
          background-color: #1e293b;
          color: #f59e0b;
          border: 1px solid #f59e0b;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 700;
          transition: all 0.3s ease;
        }

        .promo-btn:hover {
          background-color: #f59e0b;
          color: #0f172a !important;
        }

        .booking-summary {
          border-top: 1px solid rgba(245, 158, 11, 0.15);
          padding-top: 20px;
          margin-bottom: 24px;
          text-align: left;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          font-size: 13.5px;
          color: rgba(248, 250, 252, 0.7);
        }

        .summary-row.total {
          border-top: 1px dashed rgba(245, 158, 11, 0.15);
          padding-top: 12px;
          font-size: 16px;
          font-weight: 800;
          color: #f8fafc;
        }

        .summary-row.total span {
          color: #f59e0b;
        }

        /* Interactive Radar searching */
        .searching-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
          padding: 40px 0;
        }

        .radar-box {
          position: relative;
          width: 140px;
          height: 140px;
          margin-bottom: 30px;
          border-radius: 50%;
          border: 1.5px solid rgba(245, 158, 11, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .radar-pulse-1, .radar-pulse-2 {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 1.5px solid #f59e0b;
          animation: radarWave 2s infinite linear;
          opacity: 0;
        }

        .radar-pulse-2 {
          animation-delay: 1s;
        }

        @keyframes radarWave {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(1.6); opacity: 0; }
        }

        .radar-car {
          font-size: 2.5rem;
          z-index: 2;
          animation: radarCarFloat 2s infinite ease-in-out;
        }

        @keyframes radarCarFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .search-percentage {
          color: #f59e0b;
          font-size: 14px;
          font-weight: bold;
          margin-bottom: 12px;
        }

        .search-log {
          color: rgba(248, 250, 252, 0.6);
          font-size: 12.5px;
          max-width: 300px;
          height: 40px;
        }

        /* Driver Assigned Card */
        .driver-assigned-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex: 1;
        }

        .driver-avatar-circle {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background-color: rgba(245, 158, 11, 0.1);
          border: 2px solid #f59e0b;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          margin-bottom: 16px;
          box-shadow: 0 0 15px rgba(245, 158, 11, 0.2);
        }

        .driver-name {
          color: #f8fafc;
          font-size: 1.2rem;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .driver-meta {
          color: rgba(248, 250, 252, 0.5);
          font-size: 12px;
          margin-bottom: 16px;
        }

        .driver-details-grid {
          width: 100%;
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.12);
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 24px;
          text-align: left;
        }

        .driver-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 13px;
        }

        .driver-row:last-child {
          margin-bottom: 0;
        }

        .driver-lbl {
          color: rgba(248, 250, 252, 0.5);
        }

        .driver-val {
          color: #f8fafc;
          font-weight: 700;
        }

        .otp-box {
          background-color: rgba(245, 158, 11, 0.1);
          border: 1px dashed #f59e0b;
          padding: 10px 20px;
          border-radius: 6px;
          margin-bottom: 24px;
          text-align: center;
        }

        .otp-lbl {
          color: #f59e0b;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 4px;
        }

        .otp-val {
          color: #f8fafc;
          font-size: 1.4rem;
          font-weight: 800;
          letter-spacing: 2px;
        }

        /* Receipt view */
        .receipt-card {
          text-align: center;
          padding: 20px 0;
          flex: 1;
        }

        .receipt-icon {
          font-size: 3rem;
          margin-bottom: 12px;
          color: #f59e0b;
        }

        .tip-selector {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin: 16px 0 24px 0;
        }

        .tip-btn {
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.2);
          color: #f8fafc;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 12.5px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .tip-btn:hover, .tip-btn.active {
          border-color: #f59e0b;
          background-color: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
        }

        /* ----------------------------------------- */
        /* Simulated Map Container */
        .sim-map-container {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          height: 100%;
          min-height: 500px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          display: flex;
          flex-direction: column;
        }

        .map-bar {
          background-color: rgba(15, 23, 42, 0.85);
          border-bottom: 1px solid rgba(245, 158, 11, 0.15);
          padding: 12px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 3;
        }

        .map-bar-title {
          color: #f59e0b;
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .map-bar-status {
          color: #f8fafc;
          font-size: 11px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .map-bar-status span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #22c55e;
          display: inline-block;
        }

        .map-svg-wrapper {
          flex: 1;
          width: 100%;
          height: 100%;
          position: relative;
          background-color: #0f172a;
        }

        .map-svg {
          width: 100%;
          height: 100%;
          min-height: 440px;
        }

        /* Simulated route details overlay */
        .map-route-card {
          position: absolute;
          bottom: 16px;
          left: 16px;
          right: 16px;
          background-color: rgba(15, 23, 42, 0.9);
          border: 1px solid rgba(245, 158, 11, 0.3);
          border-radius: 8px;
          padding: 14px 18px;
          z-index: 3;
          backdrop-filter: blur(6px);
          display: flex;
          justify-content: space-between;
          align-items: center;
          text-align: left;
        }

        .route-card-col h4 {
          color: rgba(248, 250, 252, 0.5);
          font-size: 10.5px;
          text-transform: uppercase;
          margin: 0 0 3px 0;
          letter-spacing: 0.5px;
        }

        .route-card-col p {
          color: #f8fafc;
          font-size: 13.5px;
          font-weight: 700;
          margin: 0;
        }

        .route-card-col p span {
          color: #f59e0b;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .booking-hero-container {
            flex-direction: column;
            gap: 40px;
            padding: 60px 6%;
            text-align: center;
            background-image: linear-gradient(180deg, rgba(15, 23, 42, 0.94) 50%, rgba(15, 23, 42, 0.98) 100%), url('/booking_bg.png');
            background-position: center center;
          }

          .booking-hero-content {
            align-items: center;
            text-align: center;
            max-width: 100%;
          }

          .booking-title {
            font-size: 1.8rem;
          }

          .booking-hero-image-container {
            width: 100%;
            max-width: 200px; /* Much smaller on mobile */
            margin: 0 auto;
          }

          .booking-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }

        /* Fleet Telemetry Modal */
        .fleet-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 20px;
        }

        .fleet-modal-content {
          background-color: #1e293b;
          border: 1.5px solid #f59e0b;
          border-radius: 12px;
          width: 100%;
          max-width: 800px;
          max-height: 90vh;
          overflow-y: auto;
          padding: 30px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.5);
          font-family: sans-serif;
        }

        .fleet-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(245, 158, 11, 0.2);
          padding-bottom: 16px;
          margin-bottom: 16px;
        }

        .fleet-modal-header h3 {
          color: #f8fafc;
          font-size: 1.45rem;
          font-weight: 800;
          margin: 0;
        }

        .fleet-close-btn {
          background: none;
          border: none;
          color: rgba(248, 250, 252, 0.6);
          font-size: 1.2rem;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .fleet-close-btn:hover {
          color: #f59e0b;
        }

        .fleet-modal-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 13.5px;
          line-height: 1.5;
          margin-bottom: 24px;
          text-align: left;
        }

        .fleet-list-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .fleet-row-item {
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 8px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          transition: all 0.3s ease;
        }

        .fleet-row-item:hover {
          border-color: #f59e0b;
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.1);
        }

        .fleet-row-left {
          display: flex;
          align-items: center;
          gap: 14px;
          text-align: left;
          flex: 1;
        }

        .fleet-row-icon {
          font-size: 1.8rem;
        }

        .fleet-row-plate {
          color: #f8fafc;
          font-weight: 700;
          font-size: 14px;
        }

        .fleet-row-model {
          color: rgba(248, 250, 252, 0.5);
          font-size: 11.5px;
        }

        .fleet-row-center {
          flex: 1.5;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .fleet-row-zone {
          color: #f8fafc;
          font-size: 13px;
          font-weight: 600;
        }

        .fleet-battery-container {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .fleet-battery-lbl {
          color: rgba(248, 250, 252, 0.6);
          font-size: 11px;
          min-width: 70px;
        }

        .fleet-battery-bar-bg {
          background-color: #1e293b;
          width: 100px;
          height: 6px;
          border-radius: 3px;
          overflow: hidden;
        }

        .fleet-battery-bar-fill {
          height: 100%;
          border-radius: 3px;
        }

        .fleet-row-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
          flex: 1;
        }

        .fleet-status-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11.5px;
          color: #f8fafc;
          font-weight: 600;
        }

        .fleet-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          display: inline-block;
        }

        .fleet-select-btn {
          background-color: #f59e0b;
          color: #0f172a !important;
          border: none;
          padding: 6px 16px;
          font-size: 12px;
          font-weight: 700;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s ease;
          text-transform: uppercase;
        }

        .fleet-select-btn:hover:not(.disabled) {
          background-color: #f8fafc;
          transform: translateY(-2px);
        }

        .fleet-select-btn.disabled {
          background-color: #1e293b;
          border: 1px solid rgba(248, 250, 252, 0.1);
          color: rgba(248, 250, 252, 0.3) !important;
          cursor: not-allowed;
        }

        /* Hero Action Buttons */
        .hero-action-buttons {
          display: flex;
          gap: 16px;
          margin-top: 10px;
          flex-wrap: wrap;
        }

        .hero-btn-outline {
          background: none;
          border: 1.5px solid #f59e0b;
          color: #f59e0b;
          padding: 12px 24px;
          font-size: 13.5px;
          font-weight: 700;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hero-btn-outline:hover {
          background-color: #f59e0b;
          color: #0f172a !important;
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(245, 158, 11, 0.35);
        }

        /* Safety section on booking page */
        .booking-safety-section {
          padding: 80px 8%;
          background-color: #0f172a;
          border-top: 1px solid rgba(245, 158, 11, 0.15);
          text-align: center;
          width: 100%;
          box-sizing: border-box;
        }

        .safety-section-title {
          color: #f8fafc;
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }

        .safety-section-title span {
          color: #f59e0b;
        }

        .safety-section-subtitle {
          color: rgba(248, 250, 252, 0.7);
          font-size: 1rem;
          max-width: 700px;
          margin: 0 auto 50px auto;
          line-height: 1.5;
        }

        .safety-cards-container {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 20px;
          max-width: 1250px;
          margin: 0 auto;
          width: 100%;
        }

        .safety-step-card {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 30px 20px;
          position: relative;
          text-align: left;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .safety-step-card:hover {
          transform: translateY(-8px);
          border-color: #f59e0b;
          box-shadow: 0 12px 24px rgba(245, 158, 11, 0.15);
        }

        .safety-step-num {
          position: absolute;
          top: 15px;
          right: 20px;
          font-size: 2rem;
          font-weight: 900;
          color: rgba(245, 158, 11, 0.08);
          line-height: 1;
          transition: color 0.3s ease;
        }

        .safety-step-card:hover .safety-step-num {
          color: rgba(245, 158, 11, 0.2);
        }

        .safety-step-icon {
          font-size: 2rem;
          margin-bottom: 20px;
          display: block;
        }

        .safety-step-title {
          color: #f8fafc;
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 12px;
          line-height: 1.3;
        }

        .safety-step-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 13px;
          line-height: 1.5;
          flex-grow: 1;
        }

        @media (max-width: 1200px) {
          .safety-cards-container {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .safety-cards-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .safety-cards-container {
            grid-template-columns: 1fr;
          }
          .booking-safety-section {
            padding: 60px 6%;
          }
        }

        /* Ride Info/Policies section on booking page */
        .booking-info-section {
          padding: 80px 8%;
          background-color: #1e293b;
          border-top: 1px solid rgba(245, 158, 11, 0.15);
          text-align: center;
          width: 100%;
          box-sizing: border-box;
        }

        .info-section-title {
          color: #f8fafc;
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }

        .info-section-title span {
          color: #f59e0b;
        }

        .info-section-subtitle {
          color: rgba(248, 250, 252, 0.7);
          font-size: 1rem;
          max-width: 700px;
          margin: 0 auto 50px auto;
          line-height: 1.5;
        }

        .info-cards-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .info-policy-card {
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 35px 24px;
          text-align: left;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          display: flex;
          flex-direction: column;
        }

        .info-policy-card:hover {
          transform: translateY(-6px);
          border-color: #f59e0b;
          box-shadow: 0 10px 24px rgba(245, 158, 11, 0.15);
        }

        .info-policy-icon {
          font-size: 2.25rem;
          margin-bottom: 20px;
          display: block;
        }

        .info-policy-title {
          color: #f8fafc;
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 12px;
          line-height: 1.35;
        }

        .info-policy-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 13px;
          line-height: 1.55;
          flex-grow: 1;
        }

        @media (max-width: 1024px) {
          .info-cards-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .info-cards-container {
            grid-template-columns: 1fr;
          }
          .booking-info-section {
            padding: 60px 6%;
          }
        }

        /* Ride Features section on booking page */
        .booking-features-section {
          padding: 80px 8%;
          background-color: #0f172a;
          border-top: 1px solid rgba(245, 158, 11, 0.15);
          text-align: center;
          width: 100%;
          box-sizing: border-box;
        }

        .features-section-title {
          color: #f8fafc;
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }

        .features-section-title span {
          color: #f59e0b;
        }

        .features-section-subtitle {
          color: rgba(248, 250, 252, 0.7);
          font-size: 1rem;
          max-width: 700px;
          margin: 0 auto 50px auto;
          line-height: 1.5;
        }

        .features-cards-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .feature-option-card {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 35px 24px;
          text-align: left;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          display: flex;
          flex-direction: column;
        }

        .feature-option-card:hover {
          transform: translateY(-6px);
          border-color: #f59e0b;
          box-shadow: 0 10px 24px rgba(245, 158, 11, 0.15);
        }

        .feature-option-icon {
          font-size: 2.25rem;
          margin-bottom: 20px;
          display: block;
        }

        .feature-option-title {
          color: #f8fafc;
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 12px;
          line-height: 1.35;
        }

        .feature-option-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 13px;
          line-height: 1.55;
          flex-grow: 1;
        }

        @media (max-width: 1024px) {
          .features-cards-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .features-cards-container {
            grid-template-columns: 1fr;
          }
          .booking-features-section {
            padding: 60px 6%;
          }
        }

        /* Perks & extras section on booking page */
        .booking-perks-section {
          padding: 80px 8%;
          background-color: #1e293b;
          border-top: 1px solid rgba(245, 158, 11, 0.15);
          text-align: center;
          width: 100%;
          box-sizing: border-box;
        }

        .perks-section-title {
          color: #f8fafc;
          font-size: 2.25rem;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }

        .perks-section-title span {
          color: #f59e0b;
        }

        .perks-section-subtitle {
          color: rgba(248, 250, 252, 0.7);
          font-size: 1rem;
          max-width: 700px;
          margin: 0 auto 50px auto;
          line-height: 1.5;
        }

        .perks-cards-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .perk-option-card {
          background-color: #0f172a;
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 12px;
          padding: 35px 24px;
          text-align: left;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          display: flex;
          flex-direction: column;
        }

        .perk-option-card:hover {
          transform: translateY(-6px);
          border-color: #f59e0b;
          box-shadow: 0 10px 24px rgba(245, 158, 11, 0.15);
        }

        .perk-option-icon {
          font-size: 2.25rem;
          margin-bottom: 20px;
          display: block;
        }

        .perk-option-title {
          color: #f8fafc;
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 12px;
          line-height: 1.35;
        }

        .perk-option-desc {
          color: rgba(248, 250, 252, 0.7);
          font-size: 13px;
          line-height: 1.55;
          flex-grow: 1;
        }

        @media (max-width: 1024px) {
          .perks-cards-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .perks-cards-container {
            grid-template-columns: 1fr;
          }
          .booking-perks-section {
            padding: 60px 6%;
          }
        }
      `}</style>

      {/* Hero Banner Section */}
      <div className="booking-hero-container">
        <div className="booking-hero-content">
          <div className="booking-badge">SGDP: Smart-Grid Dispatch Protocol v2.8</div>
          <h1 className="booking-title" style={{ fontSize: '2rem' }}>
            Next-Gen <span>EV Fleet Dispatch</span>
          </h1>
          <p className="booking-description" style={{ fontSize: '0.95rem', lineHeight: '1.6', maxWidth: '650px' }}>
            MeloCab's telemetry-guided dispatch system operates on real-time neural network pathfinding models. 
            By calculating localized traffic density clusters, battery State-of-Charge (SoC) profiles, and urban grid loads, 
            we optimize vehicle positioning to eliminate wait times and deliver 100% fixed, surge-free pricing.
          </p>
          <div className="hero-action-buttons">
            <button className="hero-btn-outline" onClick={() => setShowFleetMonitor(true)}>
              <span>📊</span> Launch Live Telemetry Monitor
            </button>
          </div>
        </div>
        <div className="booking-hero-image-container">
          <img src="/booking_cab_dark.png" alt="MeloCab EV" className="booking-hero-image" />
        </div>
      </div>

      {/* Booking Engine Section */}
      <div className="booking-main-section">
        <div className="booking-grid">
          
          {/* Left Column: Dispatch Panel */}
          <div className="booking-panel-container">
            
            {/* STATE: IDLE */}
            {bookingState === 'idle' && (
              <>
                <h3 id="booking-dispatcher-title" className="panel-header">Ride Dispatcher</h3>
                <p className="panel-subheader">Select locations to calculate silent route coordinates and transparent rates.</p>

                <div className="location-select-box">
                  {/* Pickup Selection */}
                  <div className="select-group">
                    <label className="select-label" htmlFor="pickup">
                      <span style={{ color: '#22c55e' }}>🟢</span> Pickup Spot
                    </label>
                    <select
                      id="pickup"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      className="select-input"
                    >
                      <option value="">Choose pickup point...</option>
                      {Object.keys(locations).map(loc => (
                        <option key={loc} value={loc} disabled={loc === dropoff}>{loc}</option>
                      ))}
                    </select>
                  </div>

                  {/* Dropoff Selection */}
                  <div className="select-group">
                    <label className="select-label" htmlFor="dropoff">
                      <span style={{ color: '#ef4444' }}>🔴</span> Destination
                    </label>
                    <select
                      id="dropoff"
                      value={dropoff}
                      onChange={(e) => setDropoff(e.target.value)}
                      className="select-input"
                    >
                      <option value="">Choose drop-off destination...</option>
                      {Object.keys(locations).map(loc => (
                        <option key={loc} value={loc} disabled={loc === pickup}>{loc}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {pickup && dropoff && (
                  <>
                    <h4 className="cab-options-title">Select Cab Category</h4>
                    <div className="cab-list">
                      {cabTiers.map((tier) => {
                        const fare = tier.baseFare + (distance * tier.pricePerKm);
                        return (
                          <div
                            key={tier.id}
                            className={`cab-item ${selectedCab === tier.id ? 'selected' : ''}`}
                            onClick={() => setSelectedCab(tier.id)}
                          >
                            <div className="cab-left">
                              <span className="cab-icon-box">{tier.icon}</span>
                              <div className="cab-meta">
                                <span className="cab-name">{tier.name}</span>
                                <span className="cab-desc"> • {tier.type} • {tier.capacity} Seats</span>
                              </div>
                            </div>
                            <div className="cab-right">
                              <span className="cab-fare">₹{fare.toFixed(0)}</span>
                              <span className="cab-eta">ETA: {tier.eta} min</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Promo Codes */}
                    <div className="select-group" style={{ marginBottom: '16px' }}>
                      <label className="select-label">Do you have a promo code?</label>
                      <form onSubmit={applyPromo} className="promo-form">
                        <input
                          type="text"
                          className="promo-input"
                          placeholder="e.g. MELOCAB20 or GREENRIDE"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                        />
                        <button type="submit" className="promo-btn">Apply</button>
                      </form>
                      {promoError && <p style={{ color: '#ef4444', fontSize: '11.5px', margin: '0 0 10px 0', textAlign: 'left' }}>{promoError}</p>}
                      {appliedPromo && (
                        <p style={{ color: '#f59e0b', fontSize: '12px', margin: '0 0 10px 0', textAlign: 'left', fontWeight: 'bold' }}>
                          ✓ Code {appliedPromo} applied successfully!
                        </p>
                      )}
                    </div>

                    {/* Pricing Summary */}
                    <div className="booking-summary">
                      <div className="summary-row">
                        <span>Distance</span>
                        <span>{distance} km</span>
                      </div>
                      <div className="summary-row">
                        <span>Base Fare</span>
                        <span>₹{currentCab.baseFare}</span>
                      </div>
                      <div className="summary-row">
                        <span>Distance Charges</span>
                        <span>₹{(distance * currentCab.pricePerKm).toFixed(0)}</span>
                      </div>
                      {appliedPromo && (
                        <div className="summary-row" style={{ color: '#f59e0b' }}>
                          <span>Promo Discount</span>
                          <span>-₹{discount.toFixed(0)}</span>
                        </div>
                      )}
                      <div className="summary-row total">
                        <span>Estimated Total Fare</span>
                        <span>₹{totalFare.toFixed(0)}</span>
                      </div>
                    </div>

                    <button
                      className="submit-btn"
                      onClick={startBooking}
                    >
                      Book {currentCab.name} Now
                    </button>
                  </>
                )}
              </>
            )}

            {/* STATE: SEARCHING */}
            {bookingState === 'searching' && (
              <div className="searching-container">
                <h3 className="panel-header" style={{ textAlign: 'center' }}>Searching Nearest Cab</h3>
                <p className="panel-subheader" style={{ textAlign: 'center' }}>Assigning optimized electric vehicle matching your route coordinates.</p>
                
                <div className="radar-box">
                  <div className="radar-pulse-1"></div>
                  <div className="radar-pulse-2"></div>
                  <span className="radar-car">🚕</span>
                </div>

                <div className="search-percentage">{searchProgress}% Completed</div>
                <div className="search-log">
                  {searchProgress < 30 && 'Contacting local satellites...'}
                  {searchProgress >= 30 && searchProgress < 60 && 'Matching telemetry route records...'}
                  {searchProgress >= 60 && searchProgress < 90 && 'Verifying battery diagnostics...'}
                  {searchProgress >= 90 && 'Assigning nearby professional driver...'}
                </div>
              </div>
            )}

            {/* STATE: ASSIGNED */}
            {bookingState === 'assigned' && driverInfo && (
              <div className="driver-assigned-container">
                <h3 className="panel-header" style={{ textAlign: 'center' }}>Driver Partner Assigned</h3>
                <p className="panel-subheader" style={{ textAlign: 'center' }}>Your zero-surge electric cab is en route.</p>

                <div className="driver-avatar-circle">{driverInfo.avatar}</div>
                <div className="driver-name">{driverInfo.name}</div>
                <div className="driver-meta">{driverInfo.rating} • {driverInfo.trips}</div>

                <div className="driver-details-grid">
                  <div className="driver-row">
                    <span className="driver-lbl">Vehicle Model</span>
                    <span className="driver-val">{driverInfo.car}</span>
                  </div>
                  <div className="driver-row">
                    <span className="driver-lbl">License Plate</span>
                    <span className="driver-val" style={{ color: '#f59e0b' }}>{driverInfo.plate}</span>
                  </div>
                  <div className="driver-row">
                    <span className="driver-lbl">Contact Number</span>
                    <span className="driver-val">{driverInfo.phone}</span>
                  </div>
                  <div className="driver-row">
                    <span className="driver-lbl">Cab Type</span>
                    <span className="driver-val">{currentCab.name}</span>
                  </div>
                </div>

                <div className="otp-box">
                  <div className="otp-lbl">Verify OTP with Driver</div>
                  <div className="otp-val">{driverInfo.otp}</div>
                </div>

                <button
                  className="submit-btn"
                  onClick={startRide}
                >
                  Start Trip Simulation
                </button>
              </div>
            )}

            {/* STATE: RIDING */}
            {bookingState === 'riding' && (
              <div className="searching-container">
                <h3 className="panel-header" style={{ textAlign: 'center' }}>Trip In Progress</h3>
                <p className="panel-subheader" style={{ textAlign: 'center' }}>You are safely travelling in a silent electric environment.</p>

                <div style={{ fontSize: '4rem', margin: '20px 0 30px 0', animation: 'radarCarFloat 1.5s infinite ease' }}>
                  ⚡🚗⚡
                </div>

                <div style={{ width: '100%', backgroundColor: '#0f172a', borderRadius: '10px', height: '10px', overflow: 'hidden', marginBottom: '20px' }}>
                  <div style={{ width: `${carProgress}%`, height: '100%', backgroundColor: '#f59e0b', transition: 'width 0.1s linear' }}></div>
                </div>

                <div className="search-percentage">{carProgress}% of Route Traveled</div>
                <p style={{ color: 'rgba(248, 250, 252, 0.6)', fontSize: '13px' }}>
                  Estimated Distance: <strong>{distance} km</strong> | Speed: 45 km/h (Safe City Speed)
                </p>
              </div>
            )}

            {/* STATE: COMPLETED */}
            {bookingState === 'completed' && rideCompletedInfo && (
              <div className="receipt-card">
                <div className="receipt-icon">🏁</div>
                <h3 className="panel-header" style={{ textAlign: 'center', margin: '0 0 6px 0' }}>Ride Completed!</h3>
                <p className="panel-subheader" style={{ textAlign: 'center', marginBottom: '20px' }}>Thank you for riding with MeloCab.</p>

                <div className="driver-details-grid">
                  <div className="driver-row">
                    <span className="driver-lbl">Cab Category</span>
                    <span className="driver-val">{rideCompletedInfo.cab}</span>
                  </div>
                  <div className="driver-row">
                    <span className="driver-lbl">Driver Partner</span>
                    <span className="driver-val">{rideCompletedInfo.driver}</span>
                  </div>
                  <div className="driver-row">
                    <span className="driver-lbl">Distance Covered</span>
                    <span className="driver-val">{rideCompletedInfo.distance} km</span>
                  </div>
                  <div className="driver-row" style={{ borderTop: '1px dashed rgba(245, 158, 11, 0.2)', paddingTop: '8px', marginTop: '8px' }}>
                    <span className="driver-lbl" style={{ fontWeight: 'bold' }}>Total Amount Paid</span>
                    <span className="driver-val" style={{ color: '#f59e0b', fontSize: '16px' }}>₹{(rideCompletedInfo.fare + tip).toFixed(0)}</span>
                  </div>
                </div>

                {/* Rating selection */}
                <div style={{ textAlign: 'left', marginBottom: '20px' }}>
                  <label className="select-label" style={{ marginBottom: '10px' }}>Rate Your Driver</label>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        style={{
                          background: 'none',
                          border: 'none',
                          fontSize: '1.8rem',
                          cursor: 'pointer',
                          color: star <= rating ? '#f59e0b' : 'rgba(248,250,252,0.25)',
                          transition: 'transform 0.2s ease'
                        }}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tip Driver */}
                <div style={{ textAlign: 'left', marginBottom: '24px' }}>
                  <label className="select-label">Add a Tip for clean EV maintenance?</label>
                  <div className="tip-selector">
                    {[0, 10, 20, 50].map((tVal) => (
                      <button
                        key={tVal}
                        className={`tip-btn ${tip === tVal ? 'active' : ''}`}
                        onClick={() => setTip(tVal)}
                      >
                        {tVal === 0 ? 'No Tip' : `₹${tVal}`}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  className="submit-btn"
                  onClick={resetBooking}
                >
                  Book Another Ride
                </button>
              </div>
            )}

          </div>

          {/* Right Column: Simulated Map Display */}
          <div className="sim-map-container">
            <div className="map-bar">
              <span className="map-bar-title">MeloCab Live Routing Telemetry</span>
              <div className="map-bar-status">
                <span></span> Online Dispatch
              </div>
            </div>

            <div className="map-svg-wrapper">
              <svg className="map-svg">
                {/* City street grid lines */}
                <line x1="20" y1="50" x2="380" y2="50" stroke="rgba(245, 158, 11, 0.08)" strokeWidth="4" />
                <line x1="20" y1="120" x2="380" y2="120" stroke="rgba(245, 158, 11, 0.08)" strokeWidth="4" />
                <line x1="20" y1="240" x2="380" y2="240" stroke="rgba(245, 158, 11, 0.08)" strokeWidth="4" />
                <line x1="20" y1="320" x2="380" y2="320" stroke="rgba(245, 158, 11, 0.08)" strokeWidth="4" />
                <line x1="20" y1="400" x2="380" y2="400" stroke="rgba(245, 158, 11, 0.08)" strokeWidth="4" />
                
                <line x1="50" y1="20" x2="50" y2="440" stroke="rgba(245, 158, 11, 0.08)" strokeWidth="4" />
                <line x1="180" y1="20" x2="180" y2="440" stroke="rgba(245, 158, 11, 0.08)" strokeWidth="4" />
                <line x1="300" y1="20" x2="300" y2="440" stroke="rgba(245, 158, 11, 0.08)" strokeWidth="4" />
                <line x1="340" y1="20" x2="340" y2="440" stroke="rgba(245, 158, 11, 0.08)" strokeWidth="4" />

                {/* Diagonal roads */}
                <line x1="50" y1="320" x2="180" y2="120" stroke="rgba(245, 158, 11, 0.05)" strokeWidth="6" strokeDasharray="5, 5" />
                <line x1="180" y1="120" x2="340" y2="240" stroke="rgba(245, 158, 11, 0.05)" strokeWidth="6" strokeDasharray="5, 5" />
                <line x1="50" y1="320" x2="40" y2="400" stroke="rgba(245, 158, 11, 0.05)" strokeWidth="6" />

                {/* Plot inactive nodes */}
                {Object.keys(locations).map(loc => {
                  const isPickup = loc === pickup;
                  const isDropoff = loc === dropoff;
                  const pt = locations[loc];
                  if (isPickup || isDropoff) return null;
                  return (
                    <g key={loc}>
                      <circle cx={pt.x} cy={pt.y} r="6" fill="#1e293b" stroke="rgba(248, 250, 252, 0.2)" strokeWidth="1.5" />
                      <text x={pt.x + 10} y={pt.y + 4} fill="rgba(248, 250, 252, 0.35)" fontSize="8px" fontFamily="monospace">{locations[loc].code}</text>
                    </g>
                  );
                })}

                {/* Active Route Draw */}
                {pickup && dropoff && (
                  <>
                    <line
                      x1={locations[pickup].x}
                      y1={locations[pickup].y}
                      x2={locations[dropoff].x}
                      y2={locations[dropoff].y}
                      stroke="#f59e0b"
                      strokeWidth="3.5"
                      strokeDasharray="6, 4"
                    />

                    {/* Pickup Pin */}
                    <g>
                      <circle cx={locations[pickup].x} cy={locations[pickup].y} r="18" fill="rgba(34, 197, 94, 0.15)" stroke="#22c55e" strokeWidth="1.5" />
                      <circle cx={locations[pickup].x} cy={locations[pickup].y} r="6" fill="#22c55e" />
                      <text x={locations[pickup].x - 12} y={locations[pickup].y - 22} fill="#22c55e" fontSize="10px" fontWeight="bold" fontFamily="monospace">PICKUP</text>
                    </g>

                    {/* Dropoff Pin */}
                    <g>
                      <circle cx={locations[dropoff].x} cy={locations[dropoff].y} r="18" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1.5" />
                      <circle cx={locations[dropoff].x} cy={locations[dropoff].y} r="6" fill="#ef4444" />
                      <text x={locations[dropoff].x - 15} y={locations[dropoff].y - 22} fill="#ef4444" fontSize="10px" fontWeight="bold" fontFamily="monospace">DROP-OFF</text>
                    </g>
                  </>
                )}

                {/* Animated Simulated Cab Vehicle */}
                {(bookingState === 'riding' || bookingState === 'completed') && pickup && dropoff && (
                  <g transform={`translate(${carPos.x - 10}, ${carPos.y - 10})`}>
                    <circle cx="10" cy="10" r="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 6px #f59e0b)' }} />
                    <text x="5.5" y="14" fontSize="10px">🚕</text>
                  </g>
                )}
              </svg>

              {/* Bottom Route Card HUD */}
              {pickup && dropoff ? (
                <div className="map-route-card">
                  <div className="route-card-col">
                    <h4>Direct Distance</h4>
                    <p>{distance} km</p>
                  </div>
                  <div className="route-card-col">
                    <h4>Est. Upfront Fare</h4>
                    <p><span>₹</span>{totalFare.toFixed(0)}</p>
                  </div>
                  <div className="route-card-col">
                    <h4>Cab Selected</h4>
                    <p>{currentCab.name}</p>
                  </div>
                </div>
              ) : (
                <div className="map-route-card" style={{ justifyContent: 'center' }}>
                  <p style={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: '12.5px', margin: 0, textAlign: 'center' }}>
                    Select locations to begin telemetry simulation
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Safety & Precaution Guidelines Section */}
      <div className="booking-safety-section">
        <h2 className="safety-section-title">Ride Booking <span>Safety Guidelines</span></h2>
        <p className="safety-section-subtitle">Ensure a secure travel experience by following these 5 critical safety protocols during booking and travel.</p>
        
        <div className="safety-cards-container">
          {/* Step 1 */}
          <div className="safety-step-card">
            <div className="safety-step-num">01</div>
            <span className="safety-step-icon">📱</span>
            <h3 className="safety-step-title">Cab & Driver Match<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Verify Profile & Vehicle</span></h3>
            <p className="safety-step-desc">Verify the vehicle registration plate, driver photo, and name before boarding. Make sure they match the details shown in your booking panel.</p>
          </div>

          {/* Step 2 */}
          <div className="safety-step-card">
            <div className="safety-step-num">02</div>
            <span className="safety-step-icon">🔒</span>
            <h3 className="safety-step-title">Share OTP Safely<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>OTP Verification</span></h3>
            <p className="safety-step-desc">Only share the unique 4-digit verification OTP with the driver after boarding the cab. Never share credentials before the vehicle arrives.</p>
          </div>

          {/* Step 3 */}
          <div className="safety-step-card">
            <div className="safety-step-num">03</div>
            <span className="safety-step-icon">🛰️</span>
            <h3 className="safety-step-title">Share Live Route<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Live Location Sharing</span></h3>
            <p className="safety-step-desc">Always use the 'Share Ride' option to send your live GPS route and estimated time of arrival (ETA) with family or friends during the trip.</p>
          </div>

          {/* Step 4 */}
          <div className="safety-step-card">
            <div className="safety-step-num">04</div>
            <span className="safety-step-icon">🚨</span>
            <h3 className="safety-step-title">Emergency SOS Button<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Emergency SOS Support</span></h3>
            <p className="safety-step-desc">Familiarize yourself with the in-app SOS Emergency Button. It directly alerts the local police units and contacts our 24/7 priority safety response team.</p>
          </div>

          {/* Step 5 */}
          <div className="safety-step-card">
            <div className="safety-step-num">05</div>
            <span className="safety-step-icon">🏡</span>
            <h3 className="safety-step-title">Safe Drop Guidelines<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Safe Night Drops</span></h3>
            <p className="safety-step-desc">Request drops in well-lit areas at night. Confirm payment contactless mode, and rate your trip honestly to maintain our premium safety standards.</p>
          </div>
        </div>
      </div>

      {/* Ride Info/Policies Section */}
      <div className="booking-info-section">
        <h2 className="info-section-title">Ride <span>Information & Policies</span></h2>
        <p className="info-section-subtitle">Important details about our transparent pricing, green mobility, cancellation window, and lost item support.</p>
        
        <div className="info-cards-container">
          {/* Policy Card 1 */}
          <div className="info-policy-card">
            <span className="info-policy-icon">🏷️</span>
            <h3 className="info-policy-title">Fare Transparency<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Upfront Flat Pricing</span></h3>
            <p className="info-policy-desc">We charge a flat base fare plus a fixed distance fee per kilometer. No traffic-delay charges, no peak-hour multipliers, and absolutely zero surprise surges.</p>
          </div>

          {/* Policy Card 2 */}
          <div className="info-policy-card">
            <span className="info-policy-icon">🌱</span>
            <h3 className="info-policy-title">Green EV Footprint<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Eco-Friendly Mobility</span></h3>
            <p className="info-policy-desc">By riding with MeloCab's 100% electric fleet, you save an average of 140g of CO2 emissions per kilometer compared to conventional fossil-fuel vehicles.</p>
          </div>

          {/* Policy Card 3 */}
          <div className="info-policy-card">
            <span className="info-policy-icon">🔄</span>
            <h3 className="info-policy-title">Flexible Cancellations<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Flexible Cancellation Window</span></h3>
            <p className="info-policy-desc">Cancel for free within 5 minutes of driver assignment. After 5 minutes, a nominal cancellation fee is applied to compensate driver transit time and battery load.</p>
          </div>

          {/* Policy Card 4 */}
          <div className="info-policy-card">
            <span className="info-policy-icon">🔍</span>
            <h3 className="info-policy-title">Lost & Found Assistance<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Lost Luggage Retrieval</span></h3>
            <p className="info-policy-desc">Left something behind? Access your trip history to contact the driver directly within 24 hours, or report the item via our 24/7 in-app customer support desk.</p>
          </div>
        </div>
      </div>

      {/* Ride Features Section */}
      <div className="booking-features-section">
        <h2 className="features-section-title">Premium <span>Ride Features</span></h2>
        <p className="features-section-subtitle">Experience the ultimate convenience and smart electric ride-hailing with our key platform services.</p>
        
        <div className="features-cards-container">
          {/* Feature Card 1 */}
          <div className="feature-option-card">
            <span className="feature-option-icon">⚡</span>
            <h3 className="feature-option-title">Tailored Ride Tiers<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Multiple Vehicle Options</span></h3>
            <p className="feature-option-desc">From daily budget commutes in Eco Hatchbacks to silent rides in Prime EV Sedans, spacious Premium SUVs, or VIP travel in Luxury Gold EVs—we fit all your travel sizes.</p>
          </div>

          {/* Feature Card 2 */}
          <div className="feature-option-card">
            <span className="feature-option-icon">🤵</span>
            <h3 className="feature-option-title">Verified Professional Drivers<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Top-Rated Drivers</span></h3>
            <p className="feature-option-desc">Every MeloCab driver undergoes a rigorous background audit, driving safety record check, and mandatory customer hospitality training to ensure a polite and safe journey.</p>
          </div>

          {/* Feature Card 3 */}
          <div className="feature-option-card">
            <span className="feature-option-icon">🧠</span>
            <h3 className="feature-option-title">AI Smart Dispatch<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Predictive AI Dispatch</span></h3>
            <p className="feature-option-desc">Our intelligent routing engine evaluates local traffic blocks and vehicle battery health to match you with the optimal nearby cab, keeping ETAs under 5 minutes.</p>
          </div>

          {/* Feature Card 4 */}
          <div className="feature-option-card">
            <span className="feature-option-icon">🏢</span>
            <h3 className="feature-option-title">Corporate Travel Portal<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>B2B Travel Solutions</span></h3>
            <p className="feature-option-desc">Simplify employee commutes and business travels. Get centralized monthly invoicing, priority dispatch support, and detailed carbon emission offset compliance reports.</p>
          </div>
        </div>
      </div>

      {/* Ride Perks & FAQ Section */}
      <div className="booking-perks-section">
        <h2 className="perks-section-title">Exclusive <span>Rider Perks & FAQs</span></h2>
        <p className="perks-section-subtitle">Unlock reward programs, premium wallet convenience, and get quick answers to booking queries.</p>
        
        <div className="perks-cards-container">
          {/* Perk Card 1 */}
          <div className="perk-option-card">
            <span className="perk-option-icon">👑</span>
            <h3 className="perk-option-title">MeloCab VIP Club<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Loyalty Membership Benefits</span></h3>
            <p className="perk-option-desc">Earn 5% cashback points on every ride. VIP members receive complimentary ride upgrades, zero cancellation charges, and priority match dispatches during peak office hours.</p>
          </div>

          {/* Perk Card 2 */}
          <div className="perk-option-card">
            <span className="perk-option-icon">🎁</span>
            <h3 className="perk-option-title">Referral Rewards<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Refer & Earn Cashback</span></h3>
            <p className="perk-option-desc">Share your personal booking invite link. When your friend takes their first silent ride, they get ₹100 discount, and ₹100 credit is instantly added to your wallet.</p>
          </div>

          {/* Perk Card 3 */}
          <div className="perk-option-card">
            <span className="perk-option-icon">💳</span>
            <h3 className="perk-option-title">Secure Digital Wallet<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Instant Digital Checkouts</span></h3>
            <p className="perk-option-desc">Preload funds in your MeloCab Wallet using secure UPI or credit cards. Experience seamless auto-deductions, instant refunds, and one-tap zero-auth checkout.</p>
          </div>

          {/* Perk Card 4 */}
          <div className="perk-option-card">
            <span className="perk-option-icon">❓</span>
            <h3 className="perk-option-title">Quick Booking Help<br/><span style={{ fontSize: '12px', fontWeight: '500', color: 'rgba(248, 250, 252, 0.5)' }}>Common Inquiries & Support</span></h3>
            <p className="perk-option-desc">Need a ride receipt? It's emailed automatically post-trip. Traveling with heavy baggage? All SUV and Sedan tiers accommodate up to 3 large suitcases. For refunds, disputes are resolved in 24 hours.</p>
          </div>
        </div>
      </div>

      {/* Live Fleet Telemetry Overlay Modal */}
      {showFleetMonitor && (
        <div className="fleet-modal-overlay">
          <div className="fleet-modal-content">
            <div className="fleet-modal-header">
              <h3>Live Telemetry: Active Fleet Status</h3>
              <button className="fleet-close-btn" onClick={() => setShowFleetMonitor(false)}>✕</button>
            </div>
            <p className="fleet-modal-desc">
              Currently monitoring 5 active electric vehicles in the Delhi NCR quadrant. Select any "Available" vehicle to automatically configure your pickup station.
            </p>
            <div className="fleet-list-container">
              {liveFleet.map(cab => (
                <div key={cab.id} className="fleet-row-item">
                  <div className="fleet-row-left">
                    <span className="fleet-row-icon">{cab.icon}</span>
                    <div>
                      <div className="fleet-row-plate">{cab.plate}</div>
                      <div className="fleet-row-model">{cab.model} • <span style={{ textTransform: 'capitalize' }}>{cab.category}</span></div>
                    </div>
                  </div>
                  <div className="fleet-row-center">
                    <div className="fleet-row-zone">📍 {cab.zone}</div>
                    <div className="fleet-battery-container">
                      <span className="fleet-battery-lbl">Battery: {cab.battery}%</span>
                      <div className="fleet-battery-bar-bg">
                        <div 
                          className="fleet-battery-bar-fill" 
                          style={{ 
                            width: `${cab.battery}%`, 
                            backgroundColor: cab.battery > 50 ? '#22c55e' : cab.battery > 20 ? '#f59e0b' : '#ef4444' 
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="fleet-row-right">
                    <div className="fleet-status-badge">
                      <span 
                        className="fleet-status-dot" 
                        style={{ 
                          backgroundColor: cab.status === 'Available' ? '#22c55e' : cab.status === 'On Trip' ? '#f59e0b' : '#3b82f6',
                          boxShadow: `0 0 8px ${cab.status === 'Available' ? '#22c55e' : cab.status === 'On Trip' ? '#f59e0b' : '#3b82f6'}`
                        }}
                      ></span>
                      {cab.status}
                    </div>
                    {cab.status === 'Available' ? (
                      <button 
                        className="fleet-select-btn"
                        onClick={() => {
                          setPickup(cab.zone);
                          setSelectedCab(cab.category);
                          setShowFleetMonitor(false);
                          // Scroll to dispatcher
                          setTimeout(() => {
                            const element = document.getElementById('booking-dispatcher-title');
                            if (element) {
                              element.scrollIntoView({ behavior: 'smooth' });
                            }
                          }, 100);
                        }}
                      >
                        Request Cab
                      </button>
                    ) : (
                      <button className="fleet-select-btn disabled" disabled>Busy</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Booking;
