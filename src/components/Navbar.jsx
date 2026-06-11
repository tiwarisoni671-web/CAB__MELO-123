import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileLoginOpen, setMobileLoginOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search-ride?query=${encodeURIComponent(searchQuery)}`);
      setMobileMenuOpen(false);
    }
  };

  const isLoginActive = location.pathname === '/login';
  const isSearchActive = location.pathname === '/search-ride';

  return (
    <>
      <style>{`
        /* Desktop & Mobile Responsive Utilities */
        @media (max-width: 1024px) {
          .desktop-links {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: flex !important;
          }
        }
        @media (min-width: 1025px) {
          .desktop-links {
            display: flex !important;
          }
          .mobile-menu-toggle {
            display: none !important;
          }
          .mobile-menu-panel {
            display: none !important;
          }
        }

        /* Navlink styles with hover lift and active stay lift */
        .melo-nav-link {
          color: #f8fafc !important; /* Color 4 */
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          padding: 8px 12px;
          border-radius: 4px;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          display: inline-flex;
          align-items: center;
          cursor: pointer;
        }

        .melo-nav-link:hover {
          color: #f59e0b !important; /* Color 3 */
          transform: translateY(-4px); /* Lift upwards */
        }

        .melo-nav-link.active {
          color: #0f172a !important; /* Color 1 */
          background-color: #f59e0b !important; /* Color 3 */
          transform: translateY(-4px); /* Stays lifted */
          box-shadow: 0 4px 10px rgba(245, 158, 11, 0.4);
          font-weight: 600;
        }

        /* Register button special state */
        .melo-register-btn {
          color: #0f172a !important; /* Color 1 */
          background-color: #f59e0b !important; /* Color 3 */
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          padding: 8px 16px;
          border-radius: 4px;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          display: inline-flex;
          align-items: center;
        }

        .melo-register-btn:hover {
          transform: translateY(-4px); /* Lift upwards */
          box-shadow: 0 4px 10px rgba(245, 158, 11, 0.4);
        }
        
        .melo-register-btn.active {
          transform: translateY(-4px); /* Stays lifted */
          box-shadow: 0 6px 15px rgba(245, 158, 11, 0.6);
          border: 1px solid #f8fafc;
        }

        /* Search Button hover effect */
        .nav-right-container {
          display: flex;
          align-items: center;
          gap: 15px;
          position: relative;
        }

        .search-container {
          position: relative;
          display: flex;
          align-items: center;
          height: 38px;
        }

        .search-input {
          background-color: #1e293b;
          border: 1px solid rgba(245, 158, 11, 0.3);
          color: #f8fafc;
          padding: 8px 38px 8px 12px;
          border-radius: 20px;
          font-size: 13.5px;
          outline: none;
          width: 180px;
          height: 38px;
          box-sizing: border-box;
          transition: all 0.3s ease;
          font-family: sans-serif;
        }

        .search-input:focus {
          border-color: #f59e0b;
          width: 240px;
          box-shadow: 0 0 10px rgba(245, 158, 11, 0.25);
        }

        .search-button {
          position: absolute;
          right: 0;
          top: 0;
          background: none;
          border: none;
          color: #f59e0b;
          width: 38px;
          height: 38px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          border-radius: 50%;
        }

        .search-button:hover {
          color: #f8fafc;
          background-color: rgba(245, 158, 11, 0.1);
        }

        /* Brand logo hover effect */
        .melo-logo-container {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          transition: transform 0.3s ease;
        }
        .melo-logo-container:hover {
          transform: translateY(-2px);
        }

        /* Dropdown Link style */
        .melo-dropdown-link {
          display: block;
          color: #f8fafc; /* Color 4 */
          text-decoration: none;
          font-size: 13px;
          padding: 8px 12px;
          transition: all 0.2s ease;
        }

        .melo-dropdown-link:hover {
          background-color: #0f172a; /* Color 1 */
          color: #f59e0b; /* Color 3 */
          padding-left: 16px; /* Micro transition */
        }
      `}</style>

      <nav style={{
        backgroundColor: '#1e293b',       /* Color 2 */
        borderBottom: '2px solid #f59e0b', /* Color 3 */
        padding: '0.75rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: 'sans-serif',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        {/* Left Corner: Logo & Name */}
        <Link to="/" className="melo-logo-container" onClick={() => setMobileMenuOpen(false)}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
            <circle cx="7" cy="17" r="2" fill="#f59e0b" />
            <path d="M9 17h6" />
            <circle cx="17" cy="17" r="2" fill="#f59e0b" />
          </svg>
          <span style={{
            color: '#f8fafc', /* Color 4 */
            fontSize: '1.5rem',
            fontWeight: 'bold',
            letterSpacing: '0.5px'
          }}>
            Melo<span style={{ color: '#f59e0b' }}>Cab</span>
          </span>
        </Link>

        {/* Desktop Links (Hidden on Mobile) */}
        <div className="desktop-links" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px'
        }}>
          <NavLink to="/" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"}>Contact</NavLink>
          <NavLink to="/booking" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"}>Booking Ride</NavLink>
          <NavLink to="/cab-details" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"}>Cab Details</NavLink>
          
          {/* Login Dropdown */}
          <div 
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
            style={{ position: 'relative' }}
          >
            <button className={`melo-nav-link ${isLoginActive ? 'active' : ''}`} style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontFamily: 'sans-serif'
            }}>
              Login <span style={{ fontSize: '10px' }}>▼</span>
            </button>
            
            {dropdownOpen && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                backgroundColor: '#1e293b', /* Color 2 */
                border: '1px solid #f59e0b', /* Color 3 */
                borderRadius: '4px',
                padding: '6px 0',
                minWidth: '135px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.5)',
                zIndex: 100
              }}>
                <Link to="/login?role=admin" className="melo-dropdown-link">Admin Login</Link>
                <Link to="/login?role=user" className="melo-dropdown-link">User Login</Link>
              </div>
            )}
          </div>

          <NavLink to="/register" className={({ isActive }) => isActive ? "melo-register-btn active" : "melo-register-btn"}>Register</NavLink>

          {/* Search Input Bar (Extreme Right) */}
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', position: 'relative', marginLeft: '6px' }}>
            <input 
              type="text" 
              placeholder="Search rides..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                backgroundColor: '#0f172a', /* Color 1 */
                border: '1px solid #f59e0b', /* Color 3 */
                borderRadius: '20px',
                padding: '6px 36px 6px 12px',
                color: '#f8fafc', /* Color 4 */
                fontSize: '13px',
                width: '180px',
                outline: 'none',
                fontFamily: 'sans-serif',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => {
                e.target.style.width = '240px';
                e.target.style.boxShadow = '0 0 8px rgba(245, 158, 11, 0.4)';
              }}
              onBlur={(e) => {
                setTimeout(() => {
                  e.target.style.width = '180px';
                  e.target.style.boxShadow = 'none';
                }, 100);
              }}
            />
            <button type="submit" style={{
              position: 'absolute',
              right: '10px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              display: 'flex',
              alignItems: 'center'
            }} aria-label="Submit Search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </form>
        </div>

        {/* Mobile Header Controls (Visible on Mobile) */}
        <div className="mobile-menu-toggle" style={{
          display: 'none',
          alignItems: 'center',
          gap: '14px'
        }}>
          {/* Search Button on Mobile Header */}
          <NavLink to="/search-ride" className={({ isActive }) => isActive ? "melo-search-icon-btn active" : "melo-search-icon-btn"} title="Search Rides" aria-label="Search Rides" onClick={() => setMobileMenuOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </NavLink>

          {/* Hamburger Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#f59e0b',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              transition: 'transform 0.2s ease'
            }}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              /* Close Icon */
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(90deg)', transition: 'transform 0.2s' }}>
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              /* Hamburger Icon */
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer/Panel */}
      {mobileMenuOpen && (
        <div className="mobile-menu-panel" style={{
          backgroundColor: '#1e293b',       /* Color 2 */
          borderBottom: '2px solid #f59e0b', /* Color 3 */
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          fontFamily: 'sans-serif',
          position: 'absolute',
          width: '100%',
          left: 0,
          zIndex: 999,
          boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)'
        }}>
          {/* Mobile Search input bar */}
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', position: 'relative', margin: '4px 0 10px 0' }}>
            <input 
              type="text" 
              placeholder="Search rides..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                backgroundColor: '#0f172a', /* Color 1 */
                border: '1px solid #f59e0b', /* Color 3 */
                borderRadius: '20px',
                padding: '10px 40px 10px 14px',
                color: '#f8fafc', /* Color 4 */
                fontSize: '14px',
                width: '100%',
                outline: 'none',
                fontFamily: 'sans-serif'
              }}
            />
            <button type="submit" style={{
              position: 'absolute',
              right: '12px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              display: 'flex',
              alignItems: 'center'
            }} aria-label="Submit Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </form>

          <NavLink to="/" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"} onClick={() => setMobileMenuOpen(false)}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"} onClick={() => setMobileMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"} onClick={() => setMobileMenuOpen(false)}>Contact</NavLink>
          <NavLink to="/booking" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"} onClick={() => setMobileMenuOpen(false)}>Booking Ride</NavLink>
          <NavLink to="/cab-details" className={({ isActive }) => isActive ? "melo-nav-link active" : "melo-nav-link"} onClick={() => setMobileMenuOpen(false)}>Cab Details</NavLink>
          
          {/* Mobile Login Dropdown / Submenu */}
          <div>
            <button 
              onClick={() => setMobileLoginOpen(!mobileLoginOpen)}
              className={`melo-nav-link ${isLoginActive ? 'active' : ''}`}
              style={{
                background: 'none',
                border: 'none',
                width: '100%',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 12px'
              }}
            >
              <span>Login</span>
              <span style={{ fontSize: '10px' }}>{mobileLoginOpen ? '▲' : '▼'}</span>
            </button>
            {mobileLoginOpen && (
              <div style={{
                paddingLeft: '16px',
                borderLeft: '1px solid #f59e0b',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                marginTop: '4px'
              }}>
                <Link to="/login?role=admin" className="melo-dropdown-link" onClick={() => setMobileMenuOpen(false)}>Admin Login</Link>
                <Link to="/login?role=user" className="melo-dropdown-link" onClick={() => setMobileMenuOpen(false)}>User Login</Link>
              </div>
            )}
          </div>

          <NavLink to="/register" className={({ isActive }) => isActive ? "melo-register-btn active" : "melo-register-btn"} onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', textAlign: 'center', marginTop: '8px' }}>Register</NavLink>
        </div>
      )}
    </>
  );
}

export default Navbar;
