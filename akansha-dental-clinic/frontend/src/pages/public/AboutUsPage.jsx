import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, CheckCircle2, Calendar, Sparkles, Wind, PackageCheck } from 'lucide-react';
import Clinic3DBox from '../../components/Clinic3DBox';

export default function AboutUsPage() {
  return (
    <div>
      {/* Banner */}
      <section className="public-page-hero" style={{ backgroundColor: 'var(--color-primary)', color: '#fff', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span style={{ color: 'var(--color-accent)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            About Our Practice
          </span>
          <h1 className="public-page-title" style={{ color: '#fff', fontSize: '3rem', margin: '0.5rem 0 1rem' }}>
            Elevating Dental Care Standards
          </h1>
          <p style={{ maxWidth: '620px', margin: '0 auto', color: '#CBD5E1', fontSize: '1.1rem' }}>
            Founded on the core principles of clinical excellence, painless procedures, and compassionate care.
          </p>
        </div>
      </section>

      {/* Founder & Clinic Story (With Unique 3D Prism Animation Background) */}
      <section className="section-padding">
        <div className="container">
          <Clinic3DBox
            imageUrl="/images/hero/hero-tpl-1.jpg"
            canvasVariant="philosophy-prism"
            motionVariant="pendulum"
            className="about-philosophy-3d-box"
          >
            <div className="about-story-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }}>
              <div>
                <span className="section-tag">Our Philosophy</span>
                <h2 className="section-title">A New Era in Gentle, Modern Dentistry</h2>
                <p style={{ marginBottom: '1.25rem', lineHeight: 1.7 }}>
                  Established in Bhopal, Madhya Pradesh, <strong>Akansha Dental Clinic</strong> was created to transform the conventional dental visit into a stress-free, empowering healthcare journey. Led by <strong>Dr. Akansha Mishra</strong> (BDS, MDS - Prosthodontics & Implantology), our team brings more than 12 years of specialized clinical experience to every treatment.
                </p>
                <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>
                  We refuse to adopt one-size-fits-all treatments. Whether performing single-visit root canal preservation or multi-stage full-mouth implant restorations, every procedure begins with 3D digital visualization so you understand each step before treatment begins.
                </p>

                <div className="about-highlights-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                  <div className="about-highlight-pill">
                    <CheckCircle2 size={18} color="#38F2D1" />
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>NABH Sterilization Protocols</span>
                  </div>
                  <div className="about-highlight-pill">
                    <CheckCircle2 size={18} color="#38F2D1" />
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Computerized Local Anesthesia</span>
                  </div>
                  <div className="about-highlight-pill">
                    <CheckCircle2 size={18} color="#38F2D1" />
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Transparent Pricing with No Hidden Fees</span>
                  </div>
                  <div className="about-highlight-pill">
                    <CheckCircle2 size={18} color="#38F2D1" />
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Digital 3D Intraoral Impressions</span>
                  </div>
                </div>

                <Link to="/book-appointment" className="btn btn-accent">
                  <Calendar size={18} />
                  Schedule a Consultation
                </Link>
              </div>

              <div>
                <img
                  src="/images/dr-akansha-mishra.jpg"
                  alt="Dr. Akansha Mishra - Chief Dental Surgeon & Implantologist"
                  style={{ width: '100%', height: '480px', objectFit: 'cover', objectPosition: 'top center', borderRadius: 'var(--radius-lg)', boxShadow: '0 22px 45px rgba(6, 22, 40, 0.45)', border: '3px solid rgba(56, 242, 209, 0.55)' }}
                  loading="lazy"
                />
              </div>
            </div>
          </Clinic3DBox>
        </div>
      </section>

      {/* Hospital-Grade Safety & Technology (Heading-Matched Background Templates) */}
      <section className="section-padding bg-subtle">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Sterility & Safety</span>
            <h2 className="section-title">Zero-Compromise Hygiene Standards</h2>
            <p>Your health and peace of mind are non-negotiable. We adhere to multi-barrier infection control protocols.</p>
          </div>

          <div className="grid-3 sterility-grid-5">
            <div
              className="card sterility-template-card"
              style={{ '--card-bg': 'url(/images/about/autoclave-sterility.jpg)' }}
            >
              <div className="sterility-template-content">
                <div className="sterility-template-icon">
                  <ShieldCheck size={26} color="#0D766E" />
                </div>
                <h3>Class-B Vacuum Autoclaves</h3>
                <p>
                  Every non-disposable instrument undergoes 5-step ultrasonic cleaning, sealing in medical-grade sterilization pouches, and vacuum steam autoclaving at 134°C with chemical indicator strips.
                </p>
              </div>
            </div>

            <div
              className="card sterility-template-card"
              style={{ '--card-bg': 'url(/images/about/digital-opg-radiography.jpg)' }}
            >
              <div className="sterility-template-content">
                <div className="sterility-template-icon">
                  <Sparkles size={26} color="#0D766E" />
                </div>
                <h3>Low-Dose Digital OPG Radiography</h3>
                <p>
                  Our digital panoramic X-ray unit reduces patient radiation exposure by over 80% compared to traditional film while producing ultra-crisp diagnostic views in under 12 seconds.
                </p>
              </div>
            </div>

            <div
              className="card sterility-template-card"
              style={{ '--card-bg': 'url(/images/about/comfort-sedation.jpg)' }}
            >
              <div className="sterility-template-content">
                <div className="sterility-template-icon">
                  <Heart size={26} color="#0D766E" />
                </div>
                <h3>Comfort Sedation & Anesthesia</h3>
                <p>
                  For anxious patients or lengthy procedures, we offer computerized needle-free topical analgesia and mild nitrous oxide sedation to guarantee an anxiety-free visit.
                </p>
              </div>
            </div>

            <div
              className="card sterility-template-card"
              style={{ '--card-bg': 'url(/images/about/hepa-uvc-sterilization.jpg)' }}
            >
              <div className="sterility-template-content">
                <div className="sterility-template-icon">
                  <Wind size={26} color="#0D766E" />
                </div>
                <h3>HEPA-14 Air & UV-C Sterilization</h3>
                <p>
                  Medical-grade HEPA-14 filtration paired with sealed UV-C instrument storage cabinets continuously purifies operatory air and eliminates airborne aerosols between patient appointments.
                </p>
              </div>
            </div>

            <div
              className="card sterility-template-card"
              style={{ '--card-bg': 'url(/images/hero/hero-tpl-3.jpg)' }}
            >
              <div className="sterility-template-content">
                <div className="sterility-template-icon">
                  <PackageCheck size={26} color="#0D766E" />
                </div>
                <h3>100% Sealed Disposable Barriers</h3>
                <p>
                  Single-use gloves, bibs, suction tips, syringes, and chair surface barriers are unsealed fresh in front of every patient and disposed of strictly under biomedical safety norms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
