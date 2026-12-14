import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, CheckCircle2, Calendar, Sparkles, Wind, PackageCheck, Activity, ShieldAlert, ArrowRight, X } from 'lucide-react';
import Page3DStage from '../../components/Page3DStage';
import Clinic3DBox from '../../components/Clinic3DBox';

const SAFETY_STANDARDS_ITEMS = [
  {
    id: 'class-b-autoclaves',
    title: 'Class-B Vacuum Autoclaves',
    shortDesc:
      'Every non-disposable instrument undergoes 5-step ultrasonic cleaning, sealing in medical-grade sterilization pouches, and vacuum steam autoclaving at 134°C with chemical indicator strips.',
    icon: ShieldCheck,
    imageUrl: '/images/about/autoclave-sterility.jpg',
    canvasVariant: 'air-vortex',
    motionVariant: 'vortex',
    detailedDesc:
      'Uncompromising infection prevention begins with how every reusable clinical handpiece, surgical elevator, forceps, and diagnostic mirror is processed between patient visits. At Akansha Dental Clinic, surface wiping or outdated pressure boilers are never accepted. Every non-disposable stainless steel instrument passes through a strictly audited five-stage sterilization protocol modeled on European Class-B medical guidelines. Immediately after chairside use, instruments are immersed in hospital-grade enzymatic detergent baths to break down microscopic organic proteins before undergoing high-frequency ultrasonic cavitation cleaning inside hinged crevices. Following purified water rinsing and lint-free thermal drying, each instrument set is individually sealed inside tear-resistant medical sterilization pouches equipped with dual chemical process indicators. These sealed pouches then enter our vacuum-assisted Class-B autoclave chamber, which actively purges trapped air pockets prior to injecting pressurized saturated steam at one hundred thirty-four degrees Celsius. Vacuum evacuation guarantees deep steam penetration even inside hollow turbine handpiece lumens and porous surgical gauze, neutralizing bacteria, fungi, bacterial spores, and resilient viruses completely. At cycle completion, clinical staff verify every chemical indicator strip color shift and digital batch printout log before transferring unopened sterile pouches into illuminated UV-C storage cabinets. Furthermore, weekly biological spore-test monitoring and automated digital cycle memory tracking validate chamber lethality under rigorous NABH hygiene compliance benchmarks. Every cassette stays documented with sterilization batch dates so clinical accountability remains absolute. When you sit in our treatment chair, your sealed instrument kit is opened freshly right before your eyes so every routine checkup, root canal, and implant surgery proceeds with complete hospital-grade clinical peace of mind.'
  },
  {
    id: 'digital-opg-radiography',
    title: 'Low-Dose Digital OPG Radiography',
    shortDesc:
      'Our digital panoramic X-ray unit reduces patient radiation exposure by over 80% compared to traditional film while producing ultra-crisp diagnostic views in under 12 seconds.',
    icon: Sparkles,
    imageUrl: '/images/about/digital-opg-radiography.jpg',
    canvasVariant: 'scanner-grid',
    motionVariant: 'tilt-wave',
    detailedDesc:
      'Accurate diagnosis should never require unnecessary radiation exposure or uncomfortable bitewing film packets pressing against sensitive gums. Our dedicated diagnostic suite houses a calibrated low-dose Digital Orthopantomogram (OPG) panoramic unit alongside solid-state intraoral RVG digital sensors built to prioritize patient safety for children, adults, and senior citizens alike. Compared with conventional darkroom X-ray films that required higher radiation doses and toxic developer chemicals, our ultra-sensitive digital receptors lower radiation exposure by more than eighty percent while eliminating chemical waste completely. Within twelve seconds, a single quiet rotation captures high-contrast panoramic imagery encompassing every tooth root, jaw joint, maxillary sinus boundary, impacted wisdom tooth angle, and surrounding alveolar bone density. High-definition diagnostic images appear instantaneously on chairside screens, enabling our specialists to zoom into hairline root fractures, hidden interproximal cavities, or early periodontal bone loss and explain findings clearly before treatment begins. To uphold ALARA safety standards—keeping radiation levels as low as reasonably achievable—every exposure is sheltered inside lead-lined architectural walls, and patients are fitted with lightweight protective lead thyroid collars and aprons. Pediatric imaging presets automatically dial down beam intensity for smaller jaw profiles, while seamless digital archiving lets patients carry crystal-clear diagnostic records anywhere without repeat scans. Real-time digital contrast calibration and measurement calipers allow implant surgeons and endodontists to map nerve proximity accurately within sub-millimeter tolerances. Every digital scan stays safely stored inside encrypted clinical records for seamless follow-up comparison across future checkups. Thoughtful diagnostic clarity protects natural enamel, guides precision implant placement, eliminates unnecessary exploratory drilling, prevents diagnostic guesswork, and makes every single clinical decision transparent, safe, and reassuring.'
  },
  {
    id: 'comfort-sedation',
    title: 'Comfort Sedation & Anesthesia',
    shortDesc:
      'For anxious patients or lengthy procedures, we offer computerized needle-free topical analgesia and mild nitrous oxide sedation to guarantee an anxiety-free visit.',
    icon: Heart,
    imageUrl: '/images/about/comfort-sedation.jpg',
    canvasVariant: 'comfort-helix',
    motionVariant: 'float-zoom',
    detailedDesc:
      'Fear of pain causes countless patients to postpone necessary dental care until mild discomfort turns into urgent infection, which is why Comfort Sedation & Anesthesia sits at the heart of our practice. Our patient comfort protocol removes the sharp sting, rushed atmosphere, and clinical intimidation traditionally associated with dental injections or minor oral surgeries. Every procedure requiring local numbing begins with generous application of soothing berry-flavored extra-strength topical anesthetic gel along the mucosal tissue, gently desensitizing surface nerve endings before any clinical step occurs. Next, computerized micro-controlled anesthesia delivery regulates fluid pressure and flow rate drop by drop below the tissue pain threshold, avoiding sudden hydraulic distension while keeping heart rate and comfort calm. For patients experiencing severe dental phobia, strong gag reflexes, pediatric restlessness, or longer surgical implant sessions, we also offer calibrated mild nitrous oxide inhalation relaxation—often called laughing gas—supervised continuously with pulse oximetry and blood-pressure monitoring. Nitrous oxide creates a warm, tranquil sense of ease within minutes while allowing you to remain fully awake, responsive, and breathing naturally, and clears smoothly from your system with pure oxygen within minutes after completion so you can return home safely without lingering grogginess. Paired with ergonomic memory-foam chairs, soothing ambient lighting, noise-dampening electric handpieces, gentle appointment pacing, and clear patient-controlled hand signals whenever you wish to pause or rinse, even lifelong needle-phobic adults and sensitive children experience calm, dignified, respectful, and virtually painless modern dentistry from arrival through comfortable recovery, with dedicated pre-visit health screening guiding every sedation decision.'
  },
  {
    id: 'hepa-uvc-sterilization',
    title: 'HEPA-14 Air & UV-C Sterilization',
    shortDesc:
      'Medical-grade HEPA-14 filtration paired with sealed UV-C instrument storage cabinets continuously purifies operatory air and eliminates airborne aerosols between patient appointments.',
    icon: Wind,
    imageUrl: '/images/about/hepa-uvc-sterilization.jpg',
    canvasVariant: 'laser-pulse',
    motionVariant: 'sweep',
    detailedDesc:
      'True clinical safety extends well beyond sterile hand tools to encompass the very air breathed inside every dental operatory suite. Because ultrasonic scalers and high-speed dental turbines can release fine microscopic aerosols during procedures, Akansha Dental Clinic operates continuous multi-barrier environmental air sanitization across all consultation and surgical rooms. Each operatory integrates hospital-grade H14 True HEPA purification towers equipped with pre-filters, activated medical carbon beds, and enclosed germicidal UV-C light chambers engineered to trap and neutralize airborne particles down to 0.3 microns, including fine droplets, dust, allergens, bacteria, fungal spores, and viral particulates at high hourly air-exchange rates. Alongside active chairside extraoral high-volume suction evacuation that captures spray right at the source before droplets disperse into room air, scheduled between-patient sanitization intervals allow complete room air refreshment before the next guest enters. Meanwhile, all already-autoclaved and pouched surgical kits are stored inside sealed, illuminated UV-C sterilization cabinets that maintain sterile integrity continuously until unsealed chairside. Doors, armrests, dental light handles, X-ray heads, chair switches, and clinical keyboards are wiped down strictly using EPA-approved rapid-action virucidal surface disinfectants respecting full wet-contact kill times. Air filter status sensors and daily UV intensity checks are logged consistently by our hygiene team so filtration efficiency never degrades silently. By engineering surgical-grade indoor air purity and spotless surface hygiene around every visit, we create a serene, allergen-free clinical environment safe for infants, expecting mothers, senior citizens, and medically compromised surgical patients alike, with documented filter checks verifying uninterrupted indoor air cleanliness across every shift.'
  },
  {
    id: 'sealed-disposable-barriers',
    title: '100% Sealed Disposable Barriers',
    shortDesc:
      'Single-use gloves, bibs, suction tips, syringes, and chair surface barriers are unsealed fresh in front of every patient and disposed of strictly under biomedical safety norms.',
    icon: PackageCheck,
    imageUrl: '/images/hero/hero-tpl-3.jpg',
    canvasVariant: 'chrono-rings',
    motionVariant: 'pendulum',
    detailedDesc:
      'Cross-contamination prevention leaves zero room for shortcuts or assumptions, which is why our 100% Sealed Disposable Barriers policy guarantees single-patient exclusivity across every high-touch item in the operatory. Items that are intricate, porous, or intended for direct mucosal contact—including latex-free medical examination gloves, surgical N95/3-ply masks, suction saliva ejectors, high-volume surgical aspirator tips, triple-way air-water syringe sleeves, intraoral camera sheaths, irrigation needles, anesthetic cartridges, cotton rolls, polishing cups, and patient protective drapes—are never reprocessed or reused under any circumstance. Each disposable component arrives factory-sterilized inside tamper-evident individual packaging and is opened freshly right in front of you immediately before your consultation begins. Beyond handheld consumables, sticky single-use protective barrier films cover high-touch surfaces such as overhead light handles, dental bracket trays, radiographic positioning arms, curing light wands, and chair headrest cushions for every appointment. Once your session finishes, all barrier films and disposables are peeled away cleanly while gloved hands transition to thorough medical disinfectant wipe-downs before fresh sterile barriers are applied for the next visitor. Strict one-way supply inventory separation ensures sterile stock never touches used utility zones. Color-coded closed biomedical waste bins prevent contamination during disposal, backed by routine daily checklist audits signed by our clinic infection-control coordinator. Complete visual transparency is fundamental to lasting patient trust—you are always welcome to inspect fresh sealed consumables at chairside and ask our clinical team about every single hygiene safeguard protecting your smile, backed by weekly expiry tracking and sterile stock separation.'
  },
  {
    id: 'ultrasonic-enzymatic-cleaning',
    title: 'Ultrasonic Enzymatic Pre-Cleaning',
    shortDesc:
      'Prior to pouching, microsurgical instruments undergo high-frequency enzymatic ultrasonic cavitation baths to dissolve organic residue inside microscopic grooves before thermal autoclaving.',
    icon: Activity,
    imageUrl: '/images/hero/hero-tpl-4.jpg',
    canvasVariant: 'implant-spiral',
    motionVariant: 'dolly',
    detailedDesc:
      'Even the most powerful steam autoclave cannot properly sterilize an instrument if invisible microscopic organic residue remains trapped inside serrated jaws, screw threads, or hinged joints—because baked debris can shield bacteria from steam heat. At Akansha Dental Clinic, Ultrasonic Enzymatic Pre-Cleaning is an essential mandatory bridge between clinical use and thermal autoclave sterilization. Rather than hazardous hand scrubbing with wire brushes—which wears delicate surgical tips and creates accidental sharps risks for staff—every used instrument is first submerged in closed-lid puncture-resistant enzymatic soaking trays containing specialized neutral-pH multi-enzyme solutions. These medical enzymes gently digest blood proteins, saliva glycoproteins, lipids, and dental cements at the molecular level without corroding stainless steel surfaces or dulling microsurgical edges. Next, instruments are suspended cleanly inside perforated baskets within our heated digital ultrasonic cleaner. High-frequency forty-kilohertz sound waves generate millions of microscopic cavitation bubbles across the solution; as those tiny vacuum bubbles implode gently against metal surfaces, they lift hidden debris effortlessly from deep bur flutes, periodontal curette necks, endodontic files, and microsurgical hinges unreachable by manual brushing. Solutions are refreshed strictly per batch schedule to prevent bioburden accumulation, followed by filtered deionized water rinsing and forced-air drying prior to pouch inspection under illuminated magnification lamps. Furthermore, dedicated handpiece oil-purge maintenance systems flush and lubricate internal turbine gears thoroughly between cleanings. This disciplined pre-cleaning workflow, reinforced by daily ultrasonic cavitation checks, ensures every instrument enters our Class-B autoclave surgically clean, corrosion-free, razor-sharp, and impeccably safe for delicate oral and periodontal patient tissues.'
  },
  {
    id: 'zerotouch-biowaste-control',
    title: 'Zero-Touch Scans & Bio-Waste Control',
    shortDesc:
      'Contactless 3D digital scanning eliminates cross-contamination from impression trays, while color-coded BMW biomedical waste disposal protects staff, patients, and the environment.',
    icon: ShieldAlert,
    imageUrl: '/images/hero/dental-comfort-3d.jpg',
    canvasVariant: 'smile-arc',
    motionVariant: 'orbit',
    detailedDesc:
      'Modern infection safety pairs smart digital clinical workflows with responsible environmental and biomedical waste stewardship. Conventional dental putty impressions often triggered patient gagging while creating bulky, saliva-contaminated plaster molds and reusable metal trays needing heavy chemical immersion. Through Zero-Touch Digital Impressions, our clinic captures micron-precise 3D optical scans of your teeth, gums, and bite geometry using sleek intraoral wands fitted with removable, autoclave-sterilized scanner sleeves—eliminating messy impression trays, distorted casts, and unnecessary physical sample handling completely. Encrypted digital 3D models transfer directly to CAD/CAM ceramic milling labs in seconds, accelerating crown, veneer, implant abutment, and clear aligner delivery with far fewer touchpoints and zero shipping contamination risk. Equally vital, every gram of generated clinical waste follows strict Government Biomedical Waste Management (BMW) segregation rules inside foot-operated, hands-free closed containers located in dedicated utility zones away from patient reception areas. Yellow bins safely isolate soiled gauze and dressings, puncture-proof translucent sharps boxes lock disposable needles and surgical blades securely at the point of use without recapping hazards, and blue or red receptacles segregate recyclable medical plastics and glassware for authorized certified treatment transport—never mixing clinical waste with municipal garbage. Barcoded waste handover manifests maintain an unbroken ecological chain of custody every week. Together with RO-UV purified closed waterline reservoirs feeding every dental chair via anti-retraction handpiece valves that block fluid backflow completely, this end-to-end digital and clinical safety system, backed by dedicated spill-response kits and staff immunization monitoring, protects patients, our clinical team, and Bhopal’s surrounding environment cleanly and sustainably.'
  }
];

export default function AboutUsPage() {
  const [activeSafety, setActiveSafety] = useState(null);

  useEffect(() => {
    if (!activeSafety) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveSafety(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeSafety]);

  return (
    <div>
      <Page3DStage
        imageUrl="/images/hero/hero-tpl-1.jpg"
        canvasVariant="philosophy-prism"
        motionVariant="pendulum"
        className="about-3d-stage"
      >
        {/* Banner */}
        <section className="public-page-hero public-hero-elevated public-hero-transparent">
          <div className="container" style={{ textAlign: 'center' }}>
            <span className="public-hero-pill">
              <Sparkles size={14} style={{ marginRight: '5px', verticalAlign: '-2px' }} />
              About Our Practice
            </span>
            <h1 className="public-page-title" style={{ color: '#fff', fontSize: '3rem', margin: '0.65rem 0 1rem' }}>
              Elevating Dental Care Standards
            </h1>
            <p style={{ maxWidth: '640px', margin: '0 auto', color: '#CBD5E1', fontSize: '1.08rem', lineHeight: 1.6 }}>
              Founded on the core principles of clinical excellence, painless procedures, and compassionate care.
            </p>
            <div className="public-hero-trust-strip">
              <span><ShieldCheck size={15} color="#38F2D1" /> NABH Hygiene Protocols</span>
              <span><CheckCircle2 size={15} color="#38F2D1" /> 12+ Years Clinical Mastery</span>
            </div>
          </div>
        </section>

        {/* Founder & Clinic Story */}
        <section className="section-padding page-3d-band about-philosophy-3d-section">
          <div className="container">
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
          </div>
        </section>

        {/* Hospital-Grade Safety & Technology (Heading-Matched Background Templates over Continuous 3D Stage) */}
        <section className="section-padding page-3d-band sterility-grand-section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Sterility & Safety</span>
              <h2 className="section-title">Zero-Compromise Hygiene Standards</h2>
              <p>Your health and peace of mind are non-negotiable. Click any standard below to read our complete multi-barrier infection control protocol.</p>
            </div>

            <div className="grid-3 sterility-grid-5">
              {SAFETY_STANDARDS_ITEMS.map((item) => {
                const IconComp = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="card sterility-template-card sterility-card-interactive"
                    style={{ '--card-bg': `url(${item.imageUrl})` }}
                    onClick={() => setActiveSafety(item)}
                  >
                    <div className="sterility-template-content">
                      <div className="sterility-template-icon">
                        <IconComp size={26} color="#0D766E" />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.shortDesc}</p>
                      <span className="sterility-read-more">
                        <span>Read Details</span>
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </Page3DStage>

      {/* Interactive Safety & Sterility Pop-up Detail Modal with Dedicated 3D Background */}
      {activeSafety && (
        <div
          className="excellence-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="safety-modal-title"
          onClick={() => setActiveSafety(null)}
        >
          <div className="excellence-modal-shell" onClick={(e) => e.stopPropagation()}>
            <Clinic3DBox
              imageUrl={activeSafety.imageUrl}
              canvasVariant={activeSafety.canvasVariant}
              motionVariant={activeSafety.motionVariant}
              className="excellence-modal-3d-box"
            >
              <div className="excellence-modal-header">
                <div className="excellence-modal-title-row">
                  <div className="excellence-modal-icon">
                    {React.createElement(activeSafety.icon, { size: 24, color: '#0A2540' })}
                  </div>
                  <div>
                    <span className="excellence-modal-tag">Sterility &amp; Safety Standard</span>
                    <h3 id="safety-modal-title" className="excellence-modal-title">
                      {activeSafety.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  className="excellence-modal-close"
                  aria-label="Close safety details"
                  onClick={() => setActiveSafety(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="excellence-modal-body">
                <p>{activeSafety.detailedDesc}</p>
              </div>

              <div className="excellence-modal-footer">
                <button
                  type="button"
                  className="btn btn-outline excellence-modal-btn"
                  onClick={() => setActiveSafety(null)}
                >
                  Close Window
                </button>
                <Link
                  to="/book-appointment"
                  className="btn btn-accent excellence-modal-btn"
                  onClick={() => setActiveSafety(null)}
                >
                  <Calendar size={15} />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </Clinic3DBox>
          </div>
        </div>
      )}
    </div>
  );
}
