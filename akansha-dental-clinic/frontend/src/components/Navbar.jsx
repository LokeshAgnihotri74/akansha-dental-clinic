import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, Clock, MapPin, Calendar, Menu, X, ShieldAlert, UserCheck, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DentalLogo from './DentalLogo';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="clinic-header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-links">
            <a
              href="tel:+919399354201"
              className="top-bar-chip"
              title="Click to call Akansha Dental Clinic"
            >
              <Phone size={13} color="var(--color-accent)" />
              <span>+91 9399354201</span>
            </a>
            <span className="top-bar-item">
              <Clock size={13} color="var(--color-accent)" />
              <span>Mon - Sat: 9:00 AM - 10:00 PM</span>
            </span>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Raj+Business+Park,+RA-5,+Minal+Shopping+St,+Minal+Residency,+Bhopal,+Madhya+Pradesh+462041"
              target="_blank"
              rel="noopener noreferrer"
              className="top-bar-item top-bar-map-link"
              title="Click to get directions on Google Maps"
            >
              <MapPin size={13} color="var(--color-accent)" />
              <span>Raj Business Park, RA-5, Minal Residency, Bhopal</span>
            </a>
          </div>

          <div className="top-bar-right">
            <a
              href="tel:+919399354201"
              className="top-bar-emergency-pill"
              title="Click to call 24/7 Dental Emergency Helpline"
            >
              <span className="top-bar-live-dot" aria-hidden="true" />
              <ShieldAlert size={13} />
              <span>24/7 Emergency: +91 9399354201</span>
            </a>
            {isAuthenticated ? (
              <Link to="/admin" className="top-bar-staff-pill is-auth">
                <UserCheck size={13} />
                <span>Console ({user?.username})</span>
              </Link>
            ) : (
              <Link to="/admin/login" className="top-bar-staff-pill">
                Staff Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container nav-container">
        <Link to="/" className="logo-brand" onClick={closeMobileMenu}>
          <div className="logo-icon-box">
            <DentalLogo size={28} light={true} />
          </div>
          <div>
            <div className="brand-text-title">Akansha Dental</div>
            <div className="brand-text-sub">Clinic & Implant Center</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'none' }} className="desktop-nav">
          <ul className="nav-links">
            <li><NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>About Us</NavLink></li>
            <li><NavLink to="/doctors" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Our Doctors</NavLink></li>
            <li><NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Services</NavLink></li>
            <li><NavLink to="/gallery" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Gallery</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Contact Us</NavLink></li>
          </ul>
        </nav>

        <div className="nav-right-actions">
          <Link
            to="/book-appointment"
            className="mobile-header-book-btn"
            onClick={closeMobileMenu}
          >
            <Calendar size={12} />
            <span>Book Appointment</span>
          </Link>

          <Link to="/book-appointment" className="btn btn-primary" style={{ display: 'none' }} id="desktop-book-btn">
            <Calendar size={16} />
            Book Appointment
          </Link>

          <button
            onClick={toggleMobileMenu}
            style={{
              display: 'flex',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-primary)',
              padding: '0.4rem',
            }}
            className="mobile-toggle"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <ul className="mobile-drawer-list">
            <li>
              <NavLink to="/" end onClick={closeMobileMenu} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'is-active' : ''}`}>
                <span>Home</span>
                <ChevronRight size={16} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={closeMobileMenu} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'is-active' : ''}`}>
                <span>About Us</span>
                <ChevronRight size={16} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/doctors" onClick={closeMobileMenu} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'is-active' : ''}`}>
                <span>Our Doctors</span>
                <ChevronRight size={16} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" onClick={closeMobileMenu} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'is-active' : ''}`}>
                <span>Dental Services</span>
                <ChevronRight size={16} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/gallery" onClick={closeMobileMenu} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'is-active' : ''}`}>
                <span>Gallery</span>
                <ChevronRight size={16} />
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={closeMobileMenu} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'is-active' : ''}`}>
                <span>Contact Us</span>
                <ChevronRight size={16} />
              </NavLink>
            </li>
            {isAuthenticated ? (
              <li>
                <NavLink to="/admin" onClick={closeMobileMenu} className={({ isActive }) => `mobile-drawer-link is-staff ${isActive ? 'is-active' : ''}`}>
                  <span>Admin Console</span>
                  <ChevronRight size={16} />
                </NavLink>
              </li>
            ) : (
              <li>
                <NavLink to="/admin/login" onClick={closeMobileMenu} className={({ isActive }) => `mobile-drawer-link is-staff ${isActive ? 'is-active' : ''}`}>
                  <span>Staff Login</span>
                  <ChevronRight size={16} />
                </NavLink>
              </li>
            )}
          </ul>

          <div className="mobile-drawer-actions">
            <Link to="/book-appointment" onClick={closeMobileMenu} className="btn btn-primary mobile-drawer-cta">
              <Calendar size={16} />
              <span>Book Appointment</span>
            </Link>
            <a href="tel:+919399354201" className="mobile-drawer-call-btn">
              <Phone size={15} />
              <span>Emergency &amp; Reception: +91 9399354201</span>
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: block !important; }
          #desktop-book-btn { display: inline-flex !important; }
          .mobile-toggle { display: none !important; }
          .mobile-header-book-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
}
