import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Sparkles, Calendar, ChevronRight, Award } from 'lucide-react';
import DentalLogo from './DentalLogo';

export default function Footer() {
  return (
    <footer className="clinic-footer">
      <div className="footer-top-glow-line" aria-hidden="true" />
      <div className="footer-ambient-orb is-left" aria-hidden="true" />
      <div className="footer-ambient-orb is-right" aria-hidden="true" />

      <div className="container footer-inner-wrap">
        {/* Global Pre-Footer Concierge Strip */}
        <div className="footer-concierge-strip">
          <div className="footer-concierge-copy">
            <span className="footer-concierge-badge">
              <Sparkles size={13} />
              <span>Instant Online Slot Reservation</span>
            </span>
            <h3>Prioritize Your Smile with Gentle, Painless Care</h3>
            <p>Mon – Sat (9:00 AM – 10:00 PM) • Minal Residency, Bhopal</p>
          </div>
          <div className="footer-concierge-actions">
            <Link to="/book-appointment" className="footer-cta-btn is-primary">
              <Calendar size={15} />
              <span>Book Consultation</span>
            </Link>
            <a href="tel:+919399354201" className="footer-cta-btn is-call" title="Click to call Akansha Dental Clinic">
              <Phone size={15} />
              <span>+91 9399354201</span>
            </a>
          </div>
        </div>

        <div className="footer-grid">
          {/* Column 1: Brand & Clinical Standards */}
          <div className="footer-col footer-brand-col">
            <Link to="/" className="footer-brand-lockup">
              <div className="footer-logo-box">
                <DentalLogo size={28} light={true} />
              </div>
              <div>
                <h4 className="footer-brand-name">Akansha Dental</h4>
                <p className="footer-brand-sub">Clinic &amp; Implant Center</p>
              </div>
            </Link>
            <p className="footer-brand-bio">
              Setting the benchmark in compassionate, microscope-guided dental healthcare—combining 3D digital planning, painless anesthesia, and hospital-grade sterilization.
            </p>
            <div className="footer-trust-pills">
              <div className="footer-trust-pill">
                <ShieldCheck size={14} color="#38F2D1" />
                <span>NABH &amp; ISO 9001:2015</span>
              </div>
              <div className="footer-trust-pill">
                <Award size={14} color="#38F2D1" />
                <span>Class-B Autoclave Sterile</span>
              </div>
            </div>
          </div>

          {/* Columns 2 & 3: Quick Links + Key Treatments (2-col on mobile, separate cols on desktop) */}
          <div className="footer-links-pair">
            <div className="footer-col footer-links-card">
              <h4 className="footer-col-title">Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/"><ChevronRight size={13} className="footer-link-chevron" /><span>Home Overview</span></Link>
                </li>
                <li>
                  <Link to="/about"><ChevronRight size={13} className="footer-link-chevron" /><span>About Practice</span></Link>
                </li>
                <li>
                  <Link to="/doctors"><ChevronRight size={13} className="footer-link-chevron" /><span>Our Specialists</span></Link>
                </li>
                <li>
                  <Link to="/services"><ChevronRight size={13} className="footer-link-chevron" /><span>All Treatments</span></Link>
                </li>
                <li>
                  <Link to="/gallery"><ChevronRight size={13} className="footer-link-chevron" /><span>Clinic Facility</span></Link>
                </li>
                <li>
                  <Link to="/book-appointment"><ChevronRight size={13} className="footer-link-chevron" /><span>Book Slot</span></Link>
                </li>
              </ul>
            </div>

            <div className="footer-col footer-links-card">
              <h4 className="footer-col-title">Key Treatments</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/services"><ChevronRight size={13} className="footer-link-chevron" /><span>Dental Implants</span></Link>
                </li>
                <li>
                  <Link to="/services"><ChevronRight size={13} className="footer-link-chevron" /><span>Root Canal Care</span></Link>
                </li>
                <li>
                  <Link to="/services"><ChevronRight size={13} className="footer-link-chevron" /><span>Clear Aligners</span></Link>
                </li>
                <li>
                  <Link to="/services"><ChevronRight size={13} className="footer-link-chevron" /><span>Laser Whitening</span></Link>
                </li>
                <li>
                  <Link to="/services"><ChevronRight size={13} className="footer-link-chevron" /><span>Ceramic Veneers</span></Link>
                </li>
                <li>
                  <Link to="/services"><ChevronRight size={13} className="footer-link-chevron" /><span>Pediatric Dentistry</span></Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="footer-col footer-contact-panel">
            <h4 className="footer-col-title">Contact &amp; OPD Hours</h4>
            <div className="footer-contact-list">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Raj+Business+Park,+RA-5,+Minal+Shopping+St,+Minal+Residency,+Bhopal,+Madhya+Pradesh+462041"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-item is-interactive"
                title="Click to get directions on Google Maps"
              >
                <span className="footer-contact-icon">
                  <MapPin size={16} color="#38F2D1" />
                </span>
                <span className="footer-contact-text">
                  Raj Business Park, RA-5, Minal Shopping St, Minal Residency, Bhopal, MP 462041
                </span>
              </a>

              <a
                href="tel:+919399354201"
                className="footer-contact-item is-interactive"
                title="Click to call Akansha Dental Clinic"
              >
                <span className="footer-contact-icon">
                  <Phone size={16} color="#38F2D1" />
                </span>
                <span className="footer-contact-text is-strong">
                  +91 9399354201 <small className="footer-emergency-tag">24/7 Helpline</small>
                </span>
              </a>

              <a
                href="mailto:care@akanshadental.com"
                className="footer-contact-item is-interactive"
              >
                <span className="footer-contact-icon">
                  <Mail size={16} color="#38F2D1" />
                </span>
                <span className="footer-contact-text">care@akanshadental.com</span>
              </a>

              <div className="footer-contact-item">
                <span className="footer-contact-icon">
                  <Clock size={16} color="#38F2D1" />
                </span>
                <div className="footer-contact-text">
                  <div className="footer-hours-primary">Mon - Sat: 9:00 AM - 10:00 PM</div>
                  <div className="footer-hours-sub">Sun: 10:00 AM - 2:00 PM (Emergency)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Utility Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Akansha Dental Clinic &amp; Implant Center. All clinical rights reserved.
          </p>
          <div className="footer-legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms of Service</Link>
            <Link to="/contact">Patient Inquiries</Link>
            <Link to="/admin/login">Staff Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
