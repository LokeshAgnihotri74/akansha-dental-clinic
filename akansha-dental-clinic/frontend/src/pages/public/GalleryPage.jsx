import React, { useState } from 'react';
import { ZoomIn, ShieldCheck, Sparkles, Camera } from 'lucide-react';
import Modal from '../../components/Modal';
import Page3DStage from '../../components/Page3DStage';

const GALLERY_ITEMS = [
  {
    id: 1,
    title: '3D Digital Smile & Operatory Suite',
    category: 'Clinic Facilities',
    url: '/images/hero/dental-clinic-3d.jpg',
    description: 'Ergonomic treatment chairs integrated with ambient LED lighting, 3D digital treatment screens, and patient comfort architecture.'
  },
  {
    id: 2,
    title: 'Class-B Autoclave Sterilization Suite',
    category: 'Sterility & Hygiene',
    url: '/images/about/autoclave-sterility.jpg',
    description: 'Multi-stage ultrasonic cleaning and medical-grade sealed pouch vacuum steam autoclaving at 134°C adhering to international hospital norms.'
  },
  {
    id: 3,
    title: 'Low-Dose Digital OPG & 3D CBCT Bay',
    category: 'Technology',
    url: '/images/about/digital-opg-radiography.jpg',
    description: 'Ultra-low-radiation panoramic dental imaging bay delivering high-definition diagnostic scans in under 12 seconds.'
  },
  {
    id: 4,
    title: 'Patient Comfort & Sedation Lounge',
    category: 'Patient Comfort',
    url: '/images/about/comfort-sedation.jpg',
    description: 'Tranquil, private dental comfort suite thoughtfully built for pain-free procedures and stress-free consultations.'
  },
  {
    id: 5,
    title: 'HEPA-14 Air & UV-C Sanitization Zone',
    category: 'Sterility & Hygiene',
    url: '/images/about/hepa-uvc-sterilization.jpg',
    description: 'Continuous medical-grade air purification paired with sealed UV-C instrument storage chambers between every patient.'
  },
  {
    id: 6,
    title: 'Guided Implant & Surgical Suite',
    category: 'Technology',
    url: '/images/hero/dental-comfort-3d.jpg',
    description: 'Precision surgical suite engineered for computer-guided implant placement and microscopic endodontic preservation.'
  }
];

export default function GalleryPage() {
  const [activeImage, setActiveImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Clinic Facilities', 'Technology', 'Sterility & Hygiene', 'Patient Comfort'];
  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <Page3DStage
        imageUrl="/images/about/digital-opg-radiography.jpg"
        canvasVariant="gallery-aperture"
        motionVariant="tilt-wave"
        className="gallery-3d-stage"
      >
        {/* Elevated Hero Banner */}
        <section className="public-page-hero public-hero-elevated public-hero-transparent">
          <div className="container" style={{ textAlign: 'center' }}>
            <span className="public-hero-pill">
              <Camera size={14} style={{ marginRight: '5px', verticalAlign: '-2px' }} />
              Facility &amp; Technology Showcase
            </span>
            <h1 className="public-page-title" style={{ color: '#fff', fontSize: '3rem', margin: '0.65rem 0 1rem' }}>
              Clinic Infrastructure &amp; Equipment
            </h1>
            <p style={{ maxWidth: '640px', margin: '0 auto', color: '#CBD5E1', fontSize: '1.08rem', lineHeight: 1.6 }}>
              Tour our modern clinical suites, hospital-grade sterilization center, and high-precision digital dental equipment.
            </p>
            <div className="public-hero-trust-strip">
              <span><ShieldCheck size={15} color="#38F2D1" /> Class-B Sterile Bays</span>
              <span><Sparkles size={15} color="#38F2D1" /> Digital 3D Operatories</span>
            </div>
          </div>
        </section>

        {/* Architectural Gallery Grid */}
        <section className="section-padding page-3d-band gallery-showcase-section">
        <div className="container">
          <div className="services-filter-bar" role="tablist" aria-label="Filter clinic gallery">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`services-filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery-showcase-grid">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="gallery-showcase-card"
                onClick={() => setActiveImage(item)}
              >
                <div className="gallery-media-box">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="gallery-media-img"
                    loading="lazy"
                  />
                  <div className="gallery-media-scrim" />
                  <span className="gallery-category-chip">{item.category}</span>
                  <div className="gallery-zoom-pill">
                    <ZoomIn size={16} />
                    <span>View Full</span>
                  </div>
                </div>

                <div className="gallery-card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
        </section>
      </Page3DStage>

      {/* Lightbox Modal */}
      {activeImage && (
        <Modal isOpen={!!activeImage} onClose={() => setActiveImage(null)} title={activeImage.title} maxWidth="780px">
          <div>
            <img
              src={activeImage.url}
              alt={activeImage.title}
              style={{ width: '100%', maxHeight: '460px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}
            />
            <span className="gallery-modal-badge">
              {activeImage.category}
            </span>
            <p style={{ marginTop: '0.65rem', color: 'var(--color-text)', lineHeight: 1.65 }}>
              {activeImage.description}
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
}
