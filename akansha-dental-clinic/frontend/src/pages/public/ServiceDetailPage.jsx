import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, ShieldCheck, HelpCircle, ChevronDown } from 'lucide-react';
import catalogService from '../../services/catalogService';
import Spinner from '../../components/Spinner';
import Clinic3DBox from '../../components/Clinic3DBox';
import { getTreatmentImage } from '../../utils/treatmentImages';

function getTreatment3DConfig(service) {
  const txt = `${service?.name || ''} ${service?.category || ''}`.toLowerCase();
  if (txt.includes('implant') || txt.includes('surgery') || txt.includes('extraction') || txt.includes('removal')) {
    return { canvasVariant: 'implant-spiral', motionVariant: 'dolly' };
  }
  if (txt.includes('aligner') || txt.includes('brace') || txt.includes('smile') || txt.includes('cosmetic') || txt.includes('veneer') || txt.includes('whitening')) {
    return { canvasVariant: 'smile-arc', motionVariant: 'sweep' };
  }
  if (txt.includes('root canal') || txt.includes('endodontic') || txt.includes('laser')) {
    return { canvasVariant: 'laser-pulse', motionVariant: 'float-zoom' };
  }
  if (txt.includes('scan') || txt.includes('3d') || txt.includes('diagnostic') || txt.includes('crown') || txt.includes('bridge')) {
    return { canvasVariant: 'scanner-grid', motionVariant: 'tilt-wave' };
  }
  if (txt.includes('cleaning') || txt.includes('scaling') || txt.includes('preventive') || txt.includes('pediatric')) {
    return { canvasVariant: 'air-vortex', motionVariant: 'vortex' };
  }
  return { canvasVariant: 'chrono-rings', motionVariant: 'spiral' };
}

export default function ServiceDetailPage() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadService() {
      try {
        const res = await catalogService.getServiceById(id);
        if (res?.data) setService(res.data);
      } catch (err) {
        console.error('Failed to load dental service details:', err);
      } finally {
        setLoading(false);
      }
    }
    loadService();
  }, [id]);

  if (loading) return <Spinner message="Loading treatment details..." />;
  if (!service) {
    return (
      <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <h2>Treatment Not Found</h2>
        <p>The requested dental treatment could not be found in our clinical catalog.</p>
        <Link to="/services" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          Back to All Treatments
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Banner */}
      <section className="public-page-hero service-detail-hero">
        <div className="container">
          <Link to="/services" className="service-detail-back-link">
            <ArrowLeft size={16} />
            <span>Back to All Treatments</span>
          </Link>
          <span className="service-detail-category-badge">
            {service.category}
          </span>
          <h1 className="public-page-title service-detail-title">
            {service.name}
          </h1>
          <div className="service-detail-hero-meta">
            <span className="service-detail-meta-pill">
              <Clock size={16} color="var(--color-accent)" />
              <span>Duration: <strong>{service.durationMinutes} Minutes</strong></span>
            </span>
            <span className="service-detail-fee-pill">
              Standard Fee: ₹{service.price?.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </section>

      {/* Main Details with Full-Bleed Treatment-Specific 3D Animation Background */}
      {(() => {
        const { canvasVariant, motionVariant } = getTreatment3DConfig(service);
        const treatmentBg = getTreatmentImage(service, Number(id) || 0);
        return (
          <Clinic3DBox
            fullBleed
            imageUrl={treatmentBg}
            canvasVariant={canvasVariant}
            motionVariant={motionVariant}
            className="section-padding service-detail-section service-detail-3d-section"
          >
            <div className="service-detail-grid">
              {/* Left Editorial Content */}
              <div className="service-detail-main">
                <div className="service-detail-overview-block">
                  <h2>Treatment Overview</h2>
                  <p className="service-detail-overview-text">
                    {service.description}
                  </p>
                </div>

                {/* Connected Vertical Clinical Timeline (No Nested Boxes) */}
                <h3 className="service-detail-subheading">Step-by-Step Clinical Procedure</h3>
                <div className="service-detail-timeline">
                  <div className="service-detail-timeline-item">
                    <div className="service-detail-step-num">1</div>
                    <div className="service-detail-timeline-copy">
                      <h4>Digital Diagnostics &amp; Clinical Examination</h4>
                      <p>Comprehensive oral assessment using high-resolution intraoral imaging and low-dose digital radiography.</p>
                    </div>
                  </div>

                  <div className="service-detail-timeline-item">
                    <div className="service-detail-step-num">2</div>
                    <div className="service-detail-timeline-copy">
                      <h4>Treatment Planning &amp; Consultation</h4>
                      <p>Review of findings, visual simulation of anticipated results, and step-by-step transparent fee discussion.</p>
                    </div>
                  </div>

                  <div className="service-detail-timeline-item">
                    <div className="service-detail-step-num">3</div>
                    <div className="service-detail-timeline-copy">
                      <h4>Painless Clinical Execution</h4>
                      <p>Procedure performed by our specialist under computerized gentle local anesthesia with sterile barrier isolation.</p>
                    </div>
                  </div>

                  <div className="service-detail-timeline-item">
                    <div className="service-detail-step-num">4</div>
                    <div className="service-detail-timeline-copy">
                      <h4>Post-Procedure Review &amp; Maintenance</h4>
                      <p>Detailed aftercare guidelines, prescription instructions, and follow-up consultation schedule.</p>
                    </div>
                  </div>
                </div>

                {/* Clean Accordion FAQs */}
                <h3 className="service-detail-subheading">Frequently Asked Questions</h3>
                <div className="service-detail-faqs">
                  <details className="service-detail-faq-accordion" open>
                    <summary>
                      <span className="faq-summary-left">
                        <HelpCircle size={17} color="#38F2D1" />
                        <span>Will I experience any pain during this procedure?</span>
                      </span>
                      <ChevronDown size={16} className="faq-chevron" />
                    </summary>
                    <p>
                      Our clinic utilizes computerized local anesthesia and advanced sedation protocols. Most patients report feeling zero pain and only gentle vibration during the treatment.
                    </p>
                  </details>

                  <details className="service-detail-faq-accordion">
                    <summary>
                      <span className="faq-summary-left">
                        <HelpCircle size={17} color="#38F2D1" />
                        <span>How many visits are typically required?</span>
                      </span>
                      <ChevronDown size={16} className="faq-chevron" />
                    </summary>
                    <p>
                      Thanks to rotary endodontics and single-sitting protocols, routine root canals and whitening are completed in a single 45-minute visit. Implant crowns or aligners involve structured multi-phase appointments.
                    </p>
                  </details>
                </div>
              </div>

              {/* Right Booking Sidebar Card */}
              <div className="card service-detail-sidebar">
                <span className="badge badge-confirmed" style={{ marginBottom: '0.85rem' }}>Available for Booking</span>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--color-primary)', marginBottom: '0.45rem' }}>Book This Treatment</h3>
                <p style={{ fontSize: '0.86rem', marginBottom: '1.25rem' }}>
                  Reserve a guaranteed time slot with our certified dental specialists.
                </p>

                <div className="service-detail-summary-box">
                  <div className="service-detail-summary-row">
                    <span>Procedure Duration:</span>
                    <strong>{service.durationMinutes} Mins</strong>
                  </div>
                  <div className="service-detail-summary-row">
                    <span>Specialist Category:</span>
                    <strong>{service.category}</strong>
                  </div>
                  <div className="service-detail-summary-total">
                    <span>Clinical Fee:</span>
                    <span>₹{service.price?.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <Link
                  to={`/book-appointment?serviceId=${service.id}`}
                  className="btn btn-primary"
                  style={{ width: '100%', marginBottom: '0.85rem' }}
                >
                  <Calendar size={18} />
                  <span>Reserve Slot Online</span>
                </Link>

                <div className="service-detail-trust-note">
                  <ShieldCheck size={16} color="var(--color-accent-hover)" />
                  <span>Zero pre-payment required to book</span>
                </div>
              </div>
            </div>
          </Clinic3DBox>
        );
      })()}
    </div>
  );
}
