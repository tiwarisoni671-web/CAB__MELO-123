import React, { useState } from 'react';

const fleetVehicles = {
  auto: {
    id: 'auto',
    name: 'Smart Eco Auto',
    category: 'Electric Auto-Rickshaw',
    icon: '🛺',
    tagline: 'Beat city traffic in the ultimate zero-emission three-wheeler.',
    specs: {
      range: '120 km',
      battery: '8.2 kWh Li-Ion',
      capacity: '3 Passengers',
      charging: '3.5 Hours (15A Socket)',
      maxSpeed: '45 km/h',
      luggage: '1 Small Bag (Rear Shelf)',
      motor: '5.4 kW Peak Power'
    },
    features: ['Open-air ventilation', 'GPS-tracked security', 'Upfront flat fare', 'USB charging socket']
  },
  mini: {
    id: 'mini',
    name: 'Eco Mini',
    category: 'Compact EV Hatchback',
    icon: '🚗',
    tagline: 'Sleek, compact, and optimized for quick daily office commutes.',
    specs: {
      range: '250 km',
      battery: '24 kWh High-Density',
      capacity: '4 Passengers',
      charging: '58 Mins (DC Fast Charging)',
      maxSpeed: '85 km/h',
      luggage: '2 Medium Bags (240L Boot)',
      motor: '55 kW AC Induction'
    },
    features: ['Fully Air-Conditioned', 'Regenerative Braking', 'Touchscreen Infotainment', 'Silent Cabin']
  },
  sedan: {
    id: 'sedan',
    name: 'Prime Sedan',
    category: 'Silent EV Sedan',
    icon: '🚙',
    tagline: 'The ideal balance of business class comfort and sustainable travel.',
    specs: {
      range: '315 km',
      battery: '30.2 kWh Ziptron',
      capacity: '4 Passengers',
      charging: '60 Mins (DC Fast Charging)',
      maxSpeed: '120 km/h',
      luggage: '3 Large Bags (400L Boot)',
      motor: '74 bhp Permanent Magnet'
    },
    features: ['Harman Premium Audio', 'Plush fabric seating', 'Rear armrest with cup holders', 'Zero cabin vibration']
  },
  suv: {
    id: 'suv',
    name: 'Premium SUV',
    category: 'Spacious EV SUV',
    icon: '🚐',
    tagline: 'Power, extra legroom, and maximum utility for family trips.',
    specs: {
      range: '437 km',
      battery: '40.5 kWh Long Range',
      capacity: '6 Passengers',
      charging: '56 Mins (DC Fast Charging)',
      maxSpeed: '140 km/h',
      luggage: '4 Large Bags (450L Boot)',
      motor: '143 PS Electric Motor'
    },
    features: ['Panoramic Sunroof', 'Ventilated Front Seats', 'Wireless Phone Charger', 'Drive Modes (Eco, City, Sport)']
  },
  luxury: {
    id: 'luxury',
    name: 'Luxury Gold',
    category: 'VIP Luxury EV Sedan',
    icon: '🌟',
    tagline: 'Prestige electric travel featuring first-class passenger comfort.',
    specs: {
      range: '520 km',
      battery: '90.6 kWh Ultra-Capacity',
      capacity: '4 Passengers',
      charging: '32 Mins (DC Supercharging)',
      maxSpeed: '180 km/h',
      luggage: '4 Large Bags (510L Boot)',
      motor: '292 hp High-Performance'
    },
    features: ['Burmester 3D Surround Sound', 'Nappa Leather Massage Seats', 'Active HEPA Cabin Air Filter', 'Acoustic Comfort Package']
  },
  bike: {
    id: 'bike',
    name: 'Eco Bike',
    category: 'Electric Two-Wheeler',
    icon: '🏍️',
    tagline: 'Solo riding reimagined: fast, ultra-economic, and zero-emission.',
    specs: {
      range: '150 km',
      battery: '4 kWh Swap-Ready',
      capacity: '1 Passenger',
      charging: '2 Hours (Swap in 1 Min)',
      maxSpeed: '75 km/h',
      luggage: 'Backpack Only (No Boot)',
      motor: '3.2 kW Hub Motor'
    },
    features: ['High-quality safety helmet', 'Phone mount with USB charging', 'Zero traffic delay', 'Highly economical fares']
  }
};

function CabCard() {
  const [activeTab, setActiveTab] = useState('auto');
  const vehicle = fleetVehicles[activeTab];

  return (
    <>
      <style>{`
        .showroom-container {
          display: flex;
          gap: 30px;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          font-family: sans-serif;
          box-sizing: border-box;
          text-align: left;
        }

        /* Sidebar Tabs */
        .showroom-tabs {
          flex: 0.9;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .showroom-tab-btn {
          background-color: var(--bg-card, #1e293b);
          border: 1px solid rgba(245, 158, 11, 0.15);
          border-radius: 8px;
          padding: 18px 20px;
          color: #f8fafc;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          display: flex;
          align-items: center;
          gap: 16px;
          text-align: left;
          width: 100%;
          outline: none;
        }

        .showroom-tab-btn:hover {
          border-color: var(--accent, #f59e0b);
          transform: translateX(5px);
          box-shadow: 0 4px 15px rgba(245, 158, 11, 0.08);
        }

        .showroom-tab-btn.active {
          border-color: var(--accent, #f59e0b);
          background-color: rgba(245, 158, 11, 0.06);
          box-shadow: 0 4px 15px rgba(245, 158, 11, 0.15);
          transform: translateX(5px);
        }

        .tab-icon-box {
          font-size: 2rem;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: rgba(245, 158, 11, 0.08);
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: 50%;
        }

        .showroom-tab-btn.active .tab-icon-box {
          background-color: var(--accent, #f59e0b);
          color: var(--bg-main, #0f172a);
          border-color: var(--accent, #f59e0b);
        }

        .tab-meta-box {
          display: flex;
          flex-direction: column;
        }

        .tab-name {
          font-size: 13px;
          font-weight: 700;
          color: #f8fafc;
        }

        .tab-cat {
          font-size: 11.5px;
          color: rgba(248, 250, 252, 0.5);
          margin-top: 2px;
        }

        /* Spec Sheet Panel */
        .showroom-detail-sheet {
          flex: 1.6;
          background-color: var(--bg-card, #1e293b);
          border: 1.5px solid rgba(245, 158, 11, 0.18);
          border-radius: 12px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          transition: all 0.4s ease;
          position: relative;
        }

        .showroom-detail-sheet::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background-color: var(--accent, #f59e0b);
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
        }

        .sheet-header {
          display: flex;
          align-items: center;
          gap: 20px;
          border-bottom: 1px dashed rgba(248, 250, 252, 0.1);
          padding-bottom: 24px;
          margin-bottom: 28px;
        }

        .sheet-icon-large {
          font-size: 3rem;
          background-color: rgba(245, 158, 11, 0.08);
          border: 1.5px solid var(--accent, #f59e0b);
          border-radius: 50%;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px rgba(245, 158, 11, 0.15);
        }

        .sheet-title-box h2 {
          color: #f8fafc;
          font-size: 1.65rem;
          font-weight: 800;
          margin: 0 0 4px 0;
        }

        .sheet-title-box p {
          color: var(--accent, #f59e0b);
          font-size: 12.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin: 0;
        }

        .sheet-tagline {
          color: rgba(248, 250, 252, 0.85);
          font-size: 14px;
          line-height: 1.5;
          font-style: italic;
          margin-bottom: 28px;
          border-left: 3px solid var(--accent, #f59e0b);
          padding-left: 14px;
        }

        /* Specifications Grid */
        .specs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 35px;
        }

        .spec-item {
          background-color: var(--bg-main, #0f172a);
          border: 1px solid rgba(245, 158, 11, 0.1);
          border-radius: 8px;
          padding: 14px 18px;
          display: flex;
          align-items: center;
          gap: 14px;
          transition: border-color 0.3s ease;
        }

        .spec-item:hover {
          border-color: rgba(245, 158, 11, 0.3);
        }

        .spec-lbl-box {
          display: flex;
          flex-direction: column;
        }

        .spec-param-icon {
          font-size: 1.5rem;
          color: var(--accent, #f59e0b);
        }

        .spec-param-lbl {
          color: rgba(248, 250, 252, 0.45);
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .spec-param-val {
          color: #f8fafc;
          font-size: 13.5px;
          font-weight: 700;
          margin-top: 2px;
        }

        /* Checklist Highlights */
        .features-checklist-title {
          font-size: 13px;
          font-weight: 700;
          color: #f8fafc;
          margin-bottom: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .features-checklist {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .checklist-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          color: rgba(248, 250, 252, 0.8);
        }

        .checklist-bullet {
          color: var(--accent, #f59e0b);
          font-weight: bold;
          font-size: 14px;
        }

        /* Responsive Mobile Showroom */
        @media (max-width: 900px) {
          .showroom-container {
            flex-direction: column;
            gap: 20px;
          }

          .showroom-tabs {
            flex-direction: row;
            overflow-x: auto;
            padding-bottom: 8px;
            gap: 10px;
          }

          .showroom-tab-btn {
            min-width: 190px;
            flex-shrink: 0;
            padding: 12px 14px;
          }

          .tab-icon-box {
            width: 36px;
            height: 36px;
            font-size: 1.4rem;
          }

          .showroom-detail-sheet {
            padding: 24px;
          }

          .specs-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .features-checklist {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }
      `}</style>

      <div className="showroom-container">
        {/* Left Side Navigation Sidebar */}
        <div className="showroom-tabs">
          {Object.keys(fleetVehicles).map(key => {
            const item = fleetVehicles[key];
            return (
              <button
                key={item.id}
                className={`showroom-tab-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <div className="tab-icon-box">{item.icon}</div>
                <div className="tab-meta-box">
                  <span className="tab-name">{item.name}</span>
                  <span className="tab-cat">{item.category}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side Vehicle Details Sheet */}
        <div className="showroom-detail-sheet">
          <div className="sheet-header">
            <div className="sheet-icon-large">{vehicle.icon}</div>
            <div className="sheet-title-box">
              <h2>{vehicle.name}</h2>
              <p>{vehicle.category}</p>
            </div>
          </div>

          <div className="sheet-tagline">"{vehicle.tagline}"</div>

          <div className="specs-grid">
            {/* Battery spec */}
            <div className="spec-item">
              <span className="spec-param-icon">🔋</span>
              <div className="spec-lbl-box">
                <span className="spec-param-lbl">Battery Pack</span>
                <span className="spec-param-val">{vehicle.specs.battery}</span>
              </div>
            </div>

            {/* Range spec */}
            <div className="spec-item">
              <span className="spec-param-icon">🛣️</span>
              <div className="spec-lbl-box">
                <span className="spec-param-lbl">Certified Range</span>
                <span className="spec-param-val">{vehicle.specs.range}</span>
              </div>
            </div>

            {/* Capacity spec */}
            <div className="spec-item">
              <span className="spec-param-icon">👥</span>
              <div className="spec-lbl-box">
                <span className="spec-param-lbl">Seating Capacity</span>
                <span className="spec-param-val">{vehicle.specs.capacity}</span>
              </div>
            </div>

            {/* Charging speed */}
            <div className="spec-item">
              <span className="spec-param-icon">⚡</span>
              <div className="spec-lbl-box">
                <span className="spec-param-lbl">Charging Velocity</span>
                <span className="spec-param-val">{vehicle.specs.charging}</span>
              </div>
            </div>

            {/* Max speed */}
            <div className="spec-item">
              <span className="spec-param-icon">🏎️</span>
              <div className="spec-lbl-box">
                <span className="spec-param-lbl">Maximum Speed</span>
                <span className="spec-param-val">{vehicle.specs.maxSpeed}</span>
              </div>
            </div>

            {/* Luggage space */}
            <div className="spec-item">
              <span className="spec-param-icon">💼</span>
              <div className="spec-lbl-box">
                <span className="spec-param-lbl">Luggage Volume</span>
                <span className="spec-param-val">{vehicle.specs.luggage}</span>
              </div>
            </div>

            {/* Motor spec */}
            <div className="spec-item" style={{ gridColumn: 'span 2' }}>
              <span className="spec-param-icon">⚙️</span>
              <div className="spec-lbl-box">
                <span className="spec-param-lbl">Electric Powertrain</span>
                <span className="spec-param-val">{vehicle.specs.motor}</span>
              </div>
            </div>
          </div>

          <div className="features-checklist-title">Premium Cabin Features</div>
          <div className="features-checklist">
            {vehicle.features.map((feat, index) => (
              <div key={index} className="checklist-item">
                <span className="checklist-bullet">✓</span>
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default CabCard;
