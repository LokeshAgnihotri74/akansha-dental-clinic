import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, ShieldAlert, CheckCircle2, Navigation } from 'lucide-react';
import inquiryService from '../../services/inquiryService';
import Button from '../../components/Button';
import Page3DStage from '../../components/Page3DStage';
import { useToast } from '../../context/ToastContext';

export default function ContactUsPage() {
  const { showToast } = useToast();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await inquiryService.submitInquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        subject: subject.trim(),
        message: message.trim(),
      });
      setSubmitted(true);
      showToast('Thank you! Your message has been sent to our clinical team.', 'success');
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err) {
      showToast(err.message || 'Failed to submit inquiry. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Page3DStage
        imageUrl="/images/hero/hero-tpl-5.jpg"
        canvasVariant="contact-beacon"
        motionVariant="dolly"
        className="contact-3d-stage"
      >
        {/* Banner */}
        <section className="public-page-hero public-hero-elevated public-hero-transparent">
          <div className="container" style={{ textAlign: 'center' }}>
            <span className="public-hero-pill">
              <Phone size={14} style={{ marginRight: '5px', verticalAlign: '-2px' }} />
              Get in Touch
            </span>
            <h1 className="public-page-title" style={{ color: '#fff', fontSize: '3rem', margin: '0.65rem 0 1rem' }}>
              Contact Akansha Dental Clinic
            </h1>
            <p style={{ maxWidth: '620px', margin: '0 auto', color: '#CBD5E1', fontSize: '1.08rem', lineHeight: 1.6 }}>
              Have questions regarding treatment plans, costs, or dental insurance? Our patient concierge desk is here to assist you.
            </p>
            <div className="public-hero-trust-strip">
              <span><Phone size={15} color="#38F2D1" /> 24/7 Emergency Triage</span>
              <span><Clock size={15} color="#38F2D1" /> Reply Within 2 Business Hours</span>
            </div>
          </div>
        </section>

        {/* Main Content — Direct Lines & Consultation Form */}
        <section className="section-padding page-3d-band contact-concierge-section">
        <div className="container">
          <div className="contact-page-grid">
            {/* Left Info Column — Interactive Quick Action Cards */}
            <div className="contact-left-col">
              <span className="section-tag">Direct Lines</span>
              <h2 className="section-title">We are Here to Help</h2>
              <p className="contact-lead-copy">
                Walk-ins are welcomed for dental emergencies, while scheduling an advance appointment guarantees zero waiting room delays.
              </p>

              <div className="contact-channel-list">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Raj+Business+Park,+RA-5,+Minal+Shopping+St,+Minal+Residency,+Bhopal,+Madhya+Pradesh+462041"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-card"
                  title="Click to get directions on Google Maps"
                >
                  <div className="contact-channel-icon">
                    <MapPin size={21} color="#0D766E" />
                  </div>
                  <div className="contact-channel-body">
                    <h4>Clinic Location</h4>
                    <p>Raj Business Park, RA-5, Minal Shopping St, Minal Residency, Bhopal, MP 462041</p>
                    <span className="contact-channel-cta">Open Google Maps Directions →</span>
                  </div>
                </a>

                <a
                  href="tel:+919399354201"
                  className="contact-channel-card"
                  title="Click to call Akansha Dental Clinic"
                >
                  <div className="contact-channel-icon">
                    <Phone size={21} color="#0D766E" />
                  </div>
                  <div className="contact-channel-body">
                    <h4>Reception &amp; Helpline</h4>
                    <p style={{ fontWeight: 700, color: '#0A2540' }}>+91 9399354201</p>
                    <span className="contact-channel-cta">Tap to Call Reception →</span>
                  </div>
                </a>

                <a
                  href="tel:+919399354201"
                  className="contact-channel-card is-emergency"
                  title="Click for 24/7 Dental Emergency Helpline"
                >
                  <div className="contact-channel-icon is-emergency">
                    <ShieldAlert size={21} color="#DC2626" />
                  </div>
                  <div className="contact-channel-body">
                    <h4 style={{ color: '#991B1B' }}>24/7 Dental Emergency</h4>
                    <p style={{ fontWeight: 600 }}>+91 9399354201 (Immediate triage &amp; pain relief)</p>
                    <span className="contact-channel-cta is-emergency">Emergency Helpline Call →</span>
                  </div>
                </a>

                <div className="contact-channel-card is-static">
                  <div className="contact-channel-icon">
                    <Mail size={21} color="#0D766E" />
                  </div>
                  <div className="contact-channel-body">
                    <h4>Email Support</h4>
                    <p>care@akanshadental.com</p>
                  </div>
                </div>

                <div className="contact-channel-card is-static">
                  <div className="contact-channel-icon">
                    <Clock size={21} color="#0D766E" />
                  </div>
                  <div className="contact-channel-body">
                    <h4>Operating Hours</h4>
                    <p>Mon – Sat: 9:00 AM – 10:00 PM</p>
                    <p style={{ fontSize: '0.8rem', color: '#0D766E', fontWeight: 600, marginTop: '2px' }}>Sun: 10:00 AM – 2:00 PM (Emergency &amp; Scheduled)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="card contact-form-card">
              <div className="contact-form-header">
                <h3>Send Us a Message</h3>
                <p>Fill out the form below and a clinical coordinator will contact you within 2 business hours.</p>
              </div>

              {submitted && (
                <div className="contact-success-alert">
                  <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
                  <span>Your consultation message has been submitted. Our doctor desk will reply shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="contact-form-fields">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Meera Joshi"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="meera@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="contact-form-fields">
                  <div className="form-group">
                    <label className="form-label">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Subject *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Clear Aligners EMI Inquiry"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Provide details about your query or dental requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" variant="primary" loading={submitting} style={{ width: '100%', marginTop: '0.5rem' }}>
                  <Send size={16} />
                  Submit Consultation Inquiry
                </Button>
              </form>
            </div>
          </div>
        </div>
        </section>
      </Page3DStage>

      {/* Framed Architectural Google Maps Section */}
      <section className="section-padding contact-map-band">
        <div className="container">
          <div className="contact-map-top">
            <div>
              <span className="section-tag">Find Us Easily</span>
              <h2 className="section-title" style={{ marginBottom: '0.25rem' }}>Minal Residency, Bhopal</h2>
              <p style={{ margin: 0, fontSize: '0.92rem' }}>Raj Business Park, RA-5, Ground Floor Access with Dedicated Parking</p>
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Raj+Business+Park,+RA-5,+Minal+Shopping+St,+Minal+Residency,+Bhopal,+Madhya+Pradesh+462041"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Navigation size={16} />
              <span>Get Live Directions</span>
            </a>
          </div>

          <div className="contact-map-frame">
            <iframe
              title="Akansha Dental Clinic Google Maps"
              src="https://maps.google.com/maps?q=Raj+Business+Park,+RA-5,+Minal+Shopping+St,+Minal+Residency,+Bhopal,+Madhya+Pradesh+462041&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
