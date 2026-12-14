import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Shield, Sparkles, Award, Clock, ArrowRight, Star, CheckCircle2, Phone, MapPin, UserCheck, Activity, Smile, User, ShieldCheck, Microscope, Send, X, Heart, Zap } from 'lucide-react';
import doctorService from '../../services/doctorService';
import catalogService from '../../services/catalogService';
import inquiryService from '../../services/inquiryService';
import HeroFeatureCarousel from '../../components/HeroFeatureCarousel';
import Hero3DSceneLayer from '../../components/Hero3DSceneLayer';
import Clinic3DBox from '../../components/Clinic3DBox';
import { getTreatmentImage } from '../../utils/treatmentImages';

function ToothIcon({ size = 24, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 3C4.2 3 3 5.5 3 8c0 3.5 1.5 6 2.5 10 .8 3.2 2.5 3 3.5 0 .8-2.5 1.5-4 3-4s2.2 1.5 3 4c1 3 2.7 3.2 3.5 0 1-4 2.5-6.5 2.5-10 0-2.5-1.2-5-4-5-2 0-3 1.2-4.5 1.2S9 3 7 3z" />
    </svg>
  );
}

function getServiceIcon(name) {
  const n = name?.toLowerCase() || '';
  if (n.includes('cleaning') || n.includes('scaling')) {
    return <Sparkles size={24} color="var(--color-primary)" />;
  }
  if (n.includes('canal') || n.includes('endodontic')) {
    return <Activity size={24} color="var(--color-primary)" />;
  }
  if (n.includes('aligner') || n.includes('braces')) {
    return <Smile size={24} color="var(--color-primary)" />;
  }
  if (n.includes('cosmetic') || n.includes('whitening')) {
    return <Sparkles size={24} color="var(--color-primary)" />;
  }
  if (n.includes('pediatric')) {
    return <User size={24} color="var(--color-primary)" />;
  }
  if (n.includes('removal') || n.includes('extraction')) {
    return <ShieldCheck size={24} color="var(--color-primary)" />;
  }
  if (n.includes('scan') || n.includes('digital')) {
    return <Microscope size={24} color="var(--color-primary)" />;
  }
  return <ToothIcon size={24} color="var(--color-primary)" />;
}

const DEFAULT_DOCTORS = [
  {
    id: 1,
    fullName: 'Dr. Akansha Mishra',
    specialization: 'Senior Implantologist & Cosmetic Surgeon',
    qualification: 'BDS, MDS - Oral & Maxillofacial Implantology (Gold Medalist)',
    experienceYears: 14,
    consultationFee: 500,
    imageUrl: '/images/dr-akansha-mishra.jpg',
    bio: 'Specialist in immediate dental implants, full-arch restorations, and advanced bone grafting with over 14 years of surgical mastery.',
    active: true,
    is_active: true
  }
];

const DEFAULT_SERVICES = [
  {
    id: 1,
    name: 'Dental Implants',
    category: 'IMPLANTOLOGY',
    price: 32990,
    description: 'Same-day implants with surgical precision restoring natural chewing strength and lifetime aesthetics.',
    imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    name: 'Clear Aligners & Braces',
    category: 'ORTHODONTICS',
    price: 7000,
    description: 'Discreet and comfortable orthodontic alignment correcting crowding with 3D digital planning.',
    imageUrl: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    name: 'Preventive Dentistry',
    category: 'PREVENTIVE',
    price: 1499,
    description: 'Fluoride varnish, pit & fissure sealants, and gentle dental checkups for ages 0-13 & adults.',
    imageUrl: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    name: 'Root Canal Treatment',
    category: 'ENDODONTICS',
    price: 2700,
    description: 'Painless, single-sitting pulp disinfection and biological 3D root filling under magnification.',
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    name: 'Cosmetic Dentistry',
    category: 'COSMETIC',
    price: 4200,
    description: 'Smile makeover, aesthetic porcelain veneers, and photo-activated enamel shade brightening.',
    imageUrl: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 6,
    name: 'Teeth Cleaning & Scaling',
    category: 'PREVENTIVE',
    price: 900,
    description: 'Gentle ultrasonic calculus removal, plaque eradication, and enamel polishing for vibrant gums.',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 7,
    name: 'Dental Fillings',
    category: 'RESTORATIVE',
    price: 1500,
    description: 'Seamless tooth-colored composite restorations repairing cavities with natural shade durability.',
    imageUrl: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 8,
    name: 'Dental Bridges & Crowns',
    category: 'PROSTHODONTICS',
    price: 5400,
    description: 'Fixed precision-crafted prosthetic restorations bridging gaps left by missing teeth.',
    imageUrl: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 9,
    name: 'Painless Tooth Removal',
    category: 'ORAL SURGERY',
    price: 1200,
    description: 'Atraumatic simple and wisdom tooth extractions performed with localized pain-free anesthesia.',
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 10,
    name: 'Pediatric Dentistry',
    category: 'PEDIATRIC',
    price: 1000,
    description: 'Child-friendly dental checkups, sealants, and gentle treatments in a comforting care setup.',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 11,
    name: 'Advanced Laser Treatment',
    category: 'ADVANCED TECH',
    price: 3500,
    description: 'Modern laser soft-tissue contouring and sterilization accelerating patient healing.',
    imageUrl: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 12,
    name: 'Digital 3D Oral Scanning',
    category: '3D DIAGNOSTICS',
    price: 1500,
    description: 'Zero-mess optical impressions generating sub-millimeter 3D dental mapping instantly.',
    imageUrl: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800'
  }
];

const CLINICAL_EXCELLENCE_ITEMS = [
  {
    id: 'digital-diagnostics',
    title: 'Digital Diagnostics',
    shortDesc: 'Ultra-low-dose full mouth digital OPG and high-resolution intraoral cameras for accurate diagnosis.',
    icon: Activity,
    imageUrl: '/images/about/digital-opg-radiography.jpg',
    canvasVariant: 'scanner-grid',
    motionVariant: 'tilt-wave',
    detailedDesc:
      'At Akansha Dental Clinic, Digital Diagnostics forms the foundation of safe, accurate, and conservative dental treatment planning. Instead of relying on guesswork or uncomfortable conventional film X-rays, our diagnostic suite utilizes ultra-low-dose full-mouth Digital OPG radiography paired with high-magnification intraoral optical cameras and digital RVG sensors. Within seconds, your dentist captures crystal-clear three-dimensional views of your teeth, hidden interdental decay, root canal morphology, sinus anatomy, and underlying jawbone density while reducing patient radiation exposure by over eighty percent compared to older radiography systems. Patients can immediately view live magnified high-definition images of their teeth on chairside screens alongside our specialist, making every diagnosis completely transparent and easy to understand before any procedure starts. Whether you are visiting for a routine preventive screening, complex wisdom tooth evaluation, pediatric growth monitoring, or full-arch implant planning, early digital detection helps catch microscopic cracks, gum bone loss, and silent infections years before pain begins. This commitment to measurable clinical imaging avoids unnecessary drilling, preserves natural enamel structure, shortens overall chair time, and ensures that every restorative crown, veneer, filling, or root canal treatment achieves predictable long-term success.'
  },
  {
    id: 'painless-procedures',
    title: 'Painless Procedures',
    shortDesc: 'Computerized local anesthesia and laser soft-tissue treatments minimize discomfort and accelerate healing.',
    icon: Sparkles,
    imageUrl: '/images/about/comfort-sedation.jpg',
    canvasVariant: 'laser-pulse',
    motionVariant: 'float-zoom',
    detailedDesc:
      'Dental anxiety is one of the biggest reasons patients delay essential oral care, which is why Painless Procedures remain a cornerstone of our clinical philosophy. We replace rushed, uncomfortable dental visits with calm, scientifically designed pain-free techniques starting from the very first step of numbing. Before any anesthesia is delivered, specialized extra-strength topical numbing gels desensitize the gum tissue completely, followed by slow, computerized micro-regulated anesthesia delivery that eliminates the sharp pressure sting commonly associated with traditional dental syringes. For endodontic root canals, we use quiet, precision-calibrated rotary endomotors and apex locators so infected canals can often be gently cleaned and sealed comfortably in a single sitting. For gum sculpting, periodontal pocket therapy, and minor soft-tissue surgeries, our soft-tissue dental diode laser seals microscopic nerve endings and capillaries instantly without scalpels or stitches, resulting in virtually zero bleeding, minimal post-visit swelling, and dramatically faster biological healing. Paired with ergonomic memory-foam treatment chairs, soothing lighting, and unhurried specialist communication, even children and needle-phobic adults experience deeply reassuring, anxiety-free care from start to finish.'
  },
  {
    id: 'certified-specialists',
    title: 'Certified Specialists',
    shortDesc: 'Every procedure is carried out by MDS specialists holding advanced prosthodontic and endodontic credentials.',
    icon: Award,
    imageUrl: '/images/hero/hero-tpl-1.jpg',
    canvasVariant: 'doctors-atom',
    motionVariant: 'pendulum',
    detailedDesc:
      'True clinical quality depends on the skill, judgement, and ongoing training of the specialist treating your smile. At Akansha Dental Clinic, every diagnosis and specialized procedure is led by qualified MDS dental surgeons holding advanced postgraduate credentials across oral implantology, prosthodontics, microscopic endodontics, orthodontics, and periodontal laser surgery. Rather than taking a rushed general approach to complex dental problems, our multidisciplinary clinical team collaborates closely so each treatment phase—from root preservation and bone grafting to bite alignment and porcelain aesthetics—receives focused specialist mastery. Our team follows internationally benchmarked evidence-based protocols, using proven medical-grade titanium implants, biocompatible ceramic crowns, and documented sterilization checklists rather than unverified shortcuts. During your consultation, specialists walk you through multiple treatment options, expected longevity, transparent pricing, and clear recovery timelines in plain everyday language so you never feel pressured or confused. Continuous clinical audits, digital case reviews, and over twelve years of dedicated surgical and restorative practice in Bhopal ensure consistent excellence whether you require a straightforward composite restoration or a complete full-mouth smile rehabilitation.'
  },
  {
    id: 'punctual-scheduling',
    title: 'Punctual Scheduling',
    shortDesc: 'Real-time automated slot reservation ensures you are attended on time with zero crowded waiting room delays.',
    icon: Clock,
    imageUrl: '/images/hero/hero-tpl-3.jpg',
    canvasVariant: 'chrono-rings',
    motionVariant: 'spiral',
    detailedDesc:
      'Your time and comfort deserve complete respect, which is why Punctual Scheduling is built directly into how Akansha Dental Clinic operates every single day. Unlike overcrowded clinics that double-book appointments and leave patients waiting anxiously for hours in packed reception areas, our real-time online slot reservation engine synchronizes strictly with each doctor’s verified morning and evening OPD calendar. Once you choose your preferred date, doctor, and thirty-minute consultation window, that slot is transactionally locked exclusively for your visit, preventing accidental overlaps or double bookings. Each procedure category is thoughtfully allocated realistic clinical chair time—allowing room for detailed imaging, calm patient counseling, painless anesthesia, and unhurried surface sanitization between patients without rushing anyone in the chair. Patients receive clear booking references and structured confirmation updates so working professionals, elderly patients, and families with school-going children can plan their day smoothly. On arrival, your digital case chart and diagnostic records are already prepared for your specialist, minimizing front-desk paperwork and getting you comfortably into your treatment suite right on schedule with minimal waiting room delay.'
  },
  {
    id: 'hospital-grade-sterility',
    title: 'Hospital-Grade Sterilization',
    shortDesc: 'Class-B vacuum autoclaving, UV-C storage, HEPA-14 air filtration, and sealed disposable barriers.',
    icon: ShieldCheck,
    imageUrl: '/images/about/autoclave-sterility.jpg',
    canvasVariant: 'air-vortex',
    motionVariant: 'vortex',
    detailedDesc:
      'Uncompromising infection control protects every patient who walks into our clinic, which is why Hospital-Grade Sterilization is treated as an absolute clinical rule rather than an optional extra. Every reusable dental instrument passes through a disciplined multi-stage sterilization workflow immediately after use: enzymatic ultrasonic cleaning to remove microscopic debris, thorough rinsing and drying, individual sealing inside medical-grade indicator pouches, and pressurized Class-B vacuum steam autoclaving at 134 degrees Celsius to eliminate bacteria, spores, and viruses completely. Color-changing chemical indicator strips verify each autoclave cycle before instruments are transferred into illuminated UV-C sterile storage cabinets until needed. In front of every patient, fresh single-use disposables—including sterile gloves, suction tips, irrigation syringes, patient drapes, and headrest covers—are unsealed straight from factory packaging and safely discarded after the appointment under biomedical protocols. Beyond instruments, continuous HEPA-14 operatory air purification and hospital-grade surface disinfectants refresh each treatment room between visits. This disciplined NABH-aligned hygiene protocol ensures complete peace of mind for every child, senior citizen, and surgical implant patient.'
  },
  {
    id: 'digital-smile-design',
    title: '3D Digital Smile Design',
    shortDesc: 'AI-assisted facial harmony mapping, digital veneers, clear aligners, and predictable aesthetic previews.',
    icon: Smile,
    imageUrl: '/images/hero/hero-tpl-4.jpg',
    canvasVariant: 'smile-arc',
    motionVariant: 'sweep',
    detailedDesc:
      'Modern cosmetic dentistry blends medical precision with artistic facial harmony, and our 3D Digital Smile Design protocol lets you visualize your future smile before any enamel is touched. Using mess-free optical 3D intraoral scanners instead of uncomfortable putty impressions, we capture micron-accurate digital models of your teeth, gum contours, and natural bite dynamics in minutes. Combined with high-resolution studio facial photography, our cosmetic team maps tooth proportions, midline symmetry, smile arc curvature, and natural enamel translucency customized specifically to your lip movement and facial features. Whether your goals involve ultra-thin porcelain veneers, subtle composite edge bonding, laser gum depigmentation, invisible clear aligners, or full smile makeovers, digital mock-ups allow you to preview and refine the final outcome collaboratively. Computer-aided CAD/CAM ceramic milling crafts restorations with natural lifelike shade gradients and seamless margins that resist staining and blend effortlessly alongside neighboring teeth. By replacing trial-and-error guesswork with repeatable digital engineering, 3D Digital Smile Design gives patients genuine confidence, natural aesthetics, and balanced bite function that looks effortless in person and in photographs.'
  },
  {
    id: 'guided-implantology',
    title: 'Guided Dental Implantology',
    shortDesc: '3D CBCT-guided titanium implants and natural ceramic crowns for permanent missing-tooth restoration.',
    icon: Microscope,
    imageUrl: '/images/hero/hero-tpl-5.jpg',
    canvasVariant: 'implant-spiral',
    motionVariant: 'dolly',
    detailedDesc:
      'Missing teeth affect far more than your smile—they gradually compromise chewing efficiency, speech clarity, jawbone volume, and neighboring tooth stability. Our Guided Dental Implantology unit restores permanent fixed teeth with surgical precision, safety, and natural aesthetics. Using preoperative 3D CBCT bone scans merged with digital intraoral impressions, our implantologist maps exact bone density, nerve pathways, and sinus boundaries virtually before your procedure day. Custom 3D-printed surgical guides allow biocompatible medical-grade titanium implants to be placed gently at the ideal angle and depth through tiny minimally invasive openings, significantly reducing discomfort, sutures, and healing time compared to traditional freehand surgery. Depending on bone health and clinical stability, patients benefit from single-tooth ceramic implant crowns, multi-tooth fixed bridges, or full-arch All-on-4 and All-on-6 rehabilitations—including immediate-load options where clinically suitable. Each implant prosthetic is precision-milled from high-strength zirconia or layered porcelain so chewing force feels solid and natural like real roots. Supported by structured follow-up checks and digital X-ray verification, our implant solutions protect jawbone health and restore lifelong confidence while eating and smiling.'
  },
  {
    id: 'microscopic-endodontics',
    title: 'Microscopic Endodontics',
    shortDesc: 'High-magnification rotary root canal therapy and apex precision to save natural teeth in one sitting.',
    icon: Shield,
    imageUrl: '/images/hero/dental-comfort-3d.jpg',
    canvasVariant: 'scanner-grid',
    motionVariant: 'glide',
    detailedDesc:
      'Natural teeth should always be preserved whenever clinically viable, and Microscopic Endodontics allows us to save severely decayed or infected teeth with unmatched precision. Traditional root canal procedures relied heavily on tactile estimation, occasionally missing narrow accessory canals or hairline root fractures. At Akansha Dental Clinic, our endodontic specialists utilize high-magnification optical loupes, electronic digital apex locators, and whisper-quiet flexible titanium rotary files to clean microscopic canal branches thoroughly without disturbing surrounding healthy tooth structure. Ultrasonic irrigation protocols disinfect deep bacterial biofilms effectively while biocompatible warm gutta-percha obturation seals the root tip hermetically to prevent reinfection. Most uncomplicated cases are comfortably completed in a single 45-to-60-minute pain-free sitting under computerized local anesthesia. Following canal preservation, customized digital zirconia or E-max crowns reinforce tooth strength against biting fracture for decades of dependable natural chewing function.'
  },
  {
    id: 'gentle-pediatric-care',
    title: 'Gentle Pediatric Care',
    shortDesc: 'Calm, child-friendly preventive sealants, fluoride care, and painless treatment designed for young smiles.',
    icon: Heart,
    imageUrl: '/images/hero/dental-clinic-3d.jpg',
    canvasVariant: 'smile-arc',
    motionVariant: 'orbit',
    detailedDesc:
      'Early dental visits shape how a child views oral healthcare for life, which is why our Gentle Pediatric Care unit focuses on patience, warmth, and positive trust-building from the very first appointment. Rather than rushing young children into bright instruments, our pediatric dentists use tell-show-do communication, cheerful distraction techniques, and gentle topical numbing before any treatment begins. Preventive care includes painless pit-and-fissure molar sealants that block decay-causing food traps, remineralizing fluoride varnishes that strengthen developing enamel, and regular jaw-growth screenings to catch early crowding or bite habits such as thumb sucking before permanent teeth erupt improperly. When cavities do occur, tooth-colored fluoride-releasing glass ionomer or composite fillings restore milk teeth smoothly without metallic discoloration or unnecessary anxiety. Parents receive clear, practical brushing guidance and nutrition counseling tailored to each stage of childhood growth.'
  },
  {
    id: 'laser-periodontal-care',
    title: 'Laser Periodontal Care',
    shortDesc: 'Bloodless diode-laser gum sculpting, painless pocket disinfection, and rapid biological healing.',
    icon: Zap,
    imageUrl: '/images/hero/hero-tpl-2.jpg',
    canvasVariant: 'services-holomatrix',
    motionVariant: 'gyro',
    detailedDesc:
      'Healthy gums form the essential foundation supporting every natural tooth and dental implant. Our Laser Periodontal Care program replaces traditional scalpel-and-suture gum surgeries with targeted medical diode laser precision for bleeding gums, deep periodontal pockets, gummy smiles, and peri-implant inflammation. The focused light beam selectively removes diseased bacterial granulation tissue and sterilizes deep gum pockets in milliseconds while simultaneously sealing tiny capillaries and nerve endings. As a result, patients experience minimal or zero bleeding during treatment, virtually no post-procedure swelling, and significantly faster natural tissue regeneration without uncomfortable stitches. For cosmetic smile makeovers, laser gum recontouring gently sculpts uneven gum margins to reveal balanced, harmonious tooth proportions in a single short visit. Paired with ultrasonic subgingival scaling and personalized periodontal maintenance plans, laser therapy restores pink, firm, infection-free gum health comfortably.'
  }
];

function getInitials(name) {
  const parts = String(name || 'P').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function HomePage() {
  const [featuredDoctors, setFeaturedDoctors] = useState(DEFAULT_DOCTORS);
  const [featuredServices, setFeaturedServices] = useState(DEFAULT_SERVICES.slice(0, 6));
  const [loading, setLoading] = useState(true);
  const [patientReviews, setPatientReviews] = useState([]);
  const [reviewsLoaded, setReviewsLoaded] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({ fullName: '', treatment: '', rating: 5, message: '' });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewFeedback, setReviewFeedback] = useState({ type: '', text: '' });
  const [activeExcellence, setActiveExcellence] = useState(null);
  const grandStageRef = useRef(null);
  const grandPointerRef = useRef({ x: 0, y: 0 });

  const handleGrandPointerMove = (e) => {
    const el = grandStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(window.innerHeight || 800, 1)) * 2 - 1;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    grandPointerRef.current = { x: clampedX, y: clampedY };
    el.style.setProperty('--hero-tilt-x', clampedX.toFixed(3));
    el.style.setProperty('--hero-tilt-y', clampedY.toFixed(3));
  };

  const handleGrandPointerLeave = () => {
    const el = grandStageRef.current;
    grandPointerRef.current = { x: 0, y: 0 };
    if (el) {
      el.style.setProperty('--hero-tilt-x', '0');
      el.style.setProperty('--hero-tilt-y', '0');
    }
  };

  useEffect(() => {
    if (!activeExcellence) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveExcellence(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeExcellence]);

  useEffect(() => {
    async function loadData() {
      try {
        const [docRes, srvRes, revRes] = await Promise.allSettled([
          doctorService.getDoctors(true),
          catalogService.getServices(true),
          inquiryService.getPatientReviews()
        ]);
        if (docRes.status === 'fulfilled' && docRes.value?.data && docRes.value.data.length > 0) {
          setFeaturedDoctors(docRes.value.data.slice(0, 4));
        }
        if (srvRes.status === 'fulfilled' && srvRes.value?.data && srvRes.value.data.length > 0) {
          setFeaturedServices(srvRes.value.data.slice(0, 6));
        }
        if (revRes.status === 'fulfilled' && Array.isArray(revRes.value?.data)) {
          setPatientReviews(revRes.value.data);
        }
      } catch (err) {
        console.warn('Backend API warming up, using default catalog values:', err);
      } finally {
        setLoading(false);
        setReviewsLoaded(true);
      }
    }
    loadData();
  }, []);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewFeedback({ type: '', text: '' });
    if (reviewForm.fullName.trim().length < 2 || reviewForm.message.trim().length < 5) {
      setReviewFeedback({ type: 'error', text: 'Please enter your name and experience (at least 5 characters).' });
      return;
    }
    setReviewSubmitting(true);
    try {
      const res = await inquiryService.submitPatientReview(reviewForm);
      if (res?.data) {
        setPatientReviews((prev) => [res.data, ...prev]);
      }
      setReviewForm({ fullName: '', treatment: '', rating: 5, message: '' });
      setReviewFeedback({ type: 'success', text: 'Thank you! Your experience is now live.' });
      setShowReviewForm(false);
    } catch (err) {
      setReviewFeedback({ type: 'error', text: err?.message || 'Unable to submit review right now. Please try again.' });
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div>
      {/* Single Unified Grand 3D Stage Spanning Hero, Clinical Excellence, Treatments & Medical Team */}
      <div
        ref={grandStageRef}
        className="home-grand-3d-stage"
        onPointerMove={handleGrandPointerMove}
        onPointerLeave={handleGrandPointerLeave}
      >
        <div className="home-grand-3d-clip" aria-hidden="true">
          <div className="home-grand-3d-sticky">
            <div className="hero-3d-tilt-layer">
              <img
                src="/images/hero/dental-clinic-3d.jpg"
                alt=""
                className="hero-bg-3d-clinic motion-orbit"
              />
            </div>
            <div className="hero-bg-scrim home-grand-3d-scrim" />
            <div className="hero-3d-sweep-glow" />
            <Hero3DSceneLayer pointerRef={grandPointerRef} variant="grand-dental-3d" />
          </div>
        </div>

        <div className="home-grand-3d-content">
          {/* 1. Hero Section */}
          <section className="hero-section hero-fullbleed">
            <div className="container">
              <div className="hero-grid">
                <div className="hero-text-content hero-editorial-left">
                  <span className="public-hero-pill" style={{ marginBottom: '1.1rem' }}>
                    <Sparkles size={14} style={{ marginRight: '5px', verticalAlign: '-2px' }} />
                    Next-Generation Digital Dental Care
                  </span>
                  <h1 className="hero-title">
                    Exceptional Smiles Crafted with <span className="text-teal">Gentle Precision</span>.
                  </h1>
                  <p className="hero-subtitle">
                    At Akansha Dental Clinic, we merge certified specialist expertise with microscopic endodontics, painless laser dentistry, and 3D digital smile design in a tranquil, sterile setting.
                  </p>

                  <div className="hero-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.15rem', flexWrap: 'wrap' }}>
                    {/* 100% Hospital Sterility */}
                    <div className="hero-sterility-left-card" style={{ margin: 0 }}>
                      <div className="sterility-icon-box">
                        <Shield size={18} />
                      </div>
                      <div>
                        <div className="sterility-title">100% Hospital Sterility</div>
                        <div className="sterility-sub">Class-B Autoclave &amp; UV Sanitized Protocol</div>
                      </div>
                    </div>

                    <Link to="/services" className="btn btn-outline btn-lg hero-explore-btn">
                      Explore Treatments
                      <ArrowRight size={18} />
                    </Link>
                  </div>

                  <div className="hero-stats-ribbon">
                    <div className="stat-item">
                      <h4>12+</h4>
                      <p>Years Clinical Mastery</p>
                    </div>
                    <div className="stat-item">
                      <h4>15,000+</h4>
                      <p>Patients Restored</p>
                    </div>
                    <div className="stat-item">
                      <h4>99.4%</h4>
                      <p>Clinical Satisfaction</p>
                    </div>
                  </div>
                </div>

                <div className="hero-image-wrapper">
                  <HeroFeatureCarousel />
                </div>
              </div>
            </div>
          </section>

          {/* 2. Clinic Values & Overview */}
          <section className="section-padding home-grand-band clinical-excellence-3d-section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Clinical Excellence</span>
                <h2 className="section-title">Designed Around Patient Comfort</h2>
                <p>We believe going to the dentist should be reassuring, gentle, and transparent from first consultation to final restoration. Click any card below to read complete clinical details.</p>
              </div>

              <div className="clinical-excellence-grid mobile-horizontal-row" role="region" aria-label="Clinical excellence highlights" tabIndex={0}>
                {CLINICAL_EXCELLENCE_ITEMS.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="card feature-card feature-card-interactive"
                      style={{ '--card-bg': `url(${item.imageUrl})` }}
                      onClick={() => setActiveExcellence(item)}
                    >
                      <div className="feature-icon-box">
                        <IconComp size={24} color="var(--color-accent-hover)" />
                      </div>
                      <h3 className="feature-title">{item.title}</h3>
                      <p className="feature-desc">{item.shortDesc}</p>
                      <span className="feature-read-more">
                        Read Details <ArrowRight size={14} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Featured Dental Services */}
          <section className="section-padding home-grand-band treatments-grand-section">
            <div className="container">
              <div className="section-top-split">
                <div>
                  <span className="section-tag">Comprehensive Care</span>
                  <h2 className="section-title" style={{ marginBottom: 0 }}>Specialized Treatments</h2>
                </div>
                <Link to="/services" className="btn-view-all-green" title="Explore all dental treatments">
                  <span>View All Treatments</span>
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="grid-3 mobile-horizontal-row" role="region" aria-label="Specialized dental treatments" tabIndex={0}>
                {featuredServices.map((service, index) => {
                  const serviceImg = getTreatmentImage(service, index);
                  return (
                  <div
                    key={service.id}
                    className="service-image-card"
                  >
                    <div className="service-card-media">
                      <img
                        src={serviceImg}
                        alt={service.name}
                        className="service-card-img"
                        loading="lazy"
                      />
                    </div>
                    <div className="service-card-body">
                      <div className="service-card-num">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <h3 className="service-card-title">{service.name}</h3>
                      <p className="service-card-desc">{service.description}</p>
                      <div className="service-card-footer">
                        <div className="service-price-block">
                          <span className="service-price-label">STARTS FROM*</span>
                          <span className="service-price-value">
                            ₹{service.price?.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <Link
                          to={`/book-appointment?serviceId=${service.id}`}
                          className="btn-book-treatment"
                          title={`Book ${service.name} appointment`}
                        >
                          <Calendar size={15} />
                          <span>Book Appointment</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>

              <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <Link
                  to="/services"
                  className="btn-view-all-green"
                  title="View all 12 specialized dental treatments"
                >
                  <span>Explore All 12 Dental Specializations</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </section>

          {/* 4. Specialist Doctors Showcase */}
          <section className="section-padding home-grand-band medical-team-3d-section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Medical Team</span>
                <h2 className="section-title">Meet Our Dedicated Dentists</h2>
                <p>Our team comprises senior dental consultants, prosthodontists, and orthodontists who prioritize gentle care and long-term oral health.</p>
              </div>

              <div className={featuredDoctors.length === 1 ? 'doctor-single-showcase' : 'grid-4 mobile-horizontal-row'} role="region" aria-label="Meet our dental team" tabIndex={0}>
                {featuredDoctors.map((doc) => {
                  const docName = doc.fullName || doc.name || 'Doctor';
                  const docSpec = doc.specialization || 'Dental Specialist';
                  const docQual = doc.qualification || 'BDS, MDS';
                  const docExp = doc.experienceYears || doc.experience_years || 5;
                  const docFee = doc.consultationFee !== undefined ? doc.consultationFee : (doc.consultation_fee || 500);
                  const docImg = doc.imageUrl || doc.image_url || '';

                  return (
                    <div key={doc.id} className={`card doctor-card ${featuredDoctors.length === 1 ? 'doctor-spotlight-card' : ''}`}>
                      <div className="doctor-img-box">
                        {docImg ? (
                          <img src={docImg} alt={docName} className="doctor-img" style={{ objectPosition: 'top center' }} loading="lazy" />
                        ) : (
                          <div className="doctor-img-placeholder" aria-label={`${docName} photo unavailable`}>
                            <User size={48} />
                            <span>{docName}</span>
                          </div>
                        )}
                      </div>
                      <div className="doctor-info-box">
                        <div className="doctor-specialization">{docSpec}</div>
                        <h3 className="doctor-name">{docName}</h3>
                        <div className="doctor-qualification">{docQual} • {docExp} Yrs Exp</div>
                        <p className="doctor-bio-snippet">
                          {doc.bio || 'Compassionate oral healthcare specialist dedicated to clinical excellence.'}
                        </p>
                        <div className="doctor-card-bottom-row">
                          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-primary)' }}>Fee: ₹{docFee}</span>
                          <Link
                            to={`/doctors#doctor-${doc.id}`}
                            className="btn btn-accent btn-sm"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                            title={`View ${docName} full profile, schedule and OPD timings`}
                          >
                            <User size={14} />
                            View Profile
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <Link to="/doctors" className="btn btn-outline medical-team-cta">
                  View Doctor Schedules &amp; Qualifications
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </section>

          {/* 5. Live Patient Experiences (Zero Dummy Data — Real Patient Submissions Only) */}
          <section className="section-padding home-grand-band testimonials-grand-section" style={{ paddingTop: '2.5rem', paddingBottom: '3rem' }}>
            <div className="container">
              <div className="section-header" style={{ marginBottom: '1.5rem' }}>
                <span className="section-tag">Patient Experiences</span>
                <h2 className="section-title">What Our Patients Say</h2>
                <p>Authentic live feedback shared directly by patients treated at Akansha Dental Clinic.</p>
                <div style={{ marginTop: '1rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline testimonials-share-btn"
                    onClick={() => setShowReviewForm((prev) => !prev)}
                  >
                    <Star size={16} />
                    <span>{showReviewForm ? 'Close Feedback Form' : 'Share Your Experience'}</span>
                  </button>
                </div>
              </div>

              {reviewFeedback.text && (
                <div
                  className={`review-status-banner ${reviewFeedback.type === 'error' ? 'is-error' : 'is-success'}`}
                  role="status"
                >
                  {reviewFeedback.text}
                </div>
              )}

              {showReviewForm && (
                <form onSubmit={handleReviewSubmit} className="card live-review-form">
                  <div className="live-review-form-grid">
                    <div>
                      <label htmlFor="review-name">Your Name *</label>
                      <input
                        id="review-name"
                        type="text"
                        required
                        maxLength={100}
                        placeholder="e.g. Rajesh Verma"
                        value={reviewForm.fullName}
                        onChange={(e) => setReviewForm((f) => ({ ...f, fullName: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label htmlFor="review-treatment">Treatment / Visit</label>
                      <input
                        id="review-treatment"
                        type="text"
                        maxLength={120}
                        placeholder="e.g. Root Canal, Dental Checkup"
                        value={reviewForm.treatment}
                        onChange={(e) => setReviewForm((f) => ({ ...f, treatment: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label>Rating *</label>
                      <div className="live-review-stars-input" role="group" aria-label="Select rating out of 5">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <button
                            key={starVal}
                            type="button"
                            onClick={() => setReviewForm((f) => ({ ...f, rating: starVal }))}
                            aria-label={`Rate ${starVal} star${starVal > 1 ? 's' : ''}`}
                            className="review-star-btn"
                          >
                            <Star
                              size={22}
                              fill={starVal <= reviewForm.rating ? '#F59E0B' : 'none'}
                              color={starVal <= reviewForm.rating ? '#F59E0B' : '#94A3B8'}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: '0.85rem' }}>
                    <label htmlFor="review-message">Your Experience *</label>
                    <textarea
                      id="review-message"
                      rows={3}
                      required
                      maxLength={600}
                      placeholder="Share how your visit and treatment felt..."
                      value={reviewForm.message}
                      onChange={(e) => setReviewForm((f) => ({ ...f, message: e.target.value }))}
                    />
                  </div>

                  <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setShowReviewForm(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={reviewSubmitting}
                    >
                      <Send size={15} />
                      <span>{reviewSubmitting ? 'Submitting...' : 'Post Live Feedback'}</span>
                    </button>
                  </div>
                </form>
              )}

              {patientReviews.length > 0 ? (
                <div className="grid-3 mobile-horizontal-row" role="region" aria-label="Patient experiences" tabIndex={0}>
                  {patientReviews.map((rev) => (
                    <div key={rev.id} className="testimonial-card">
                      <div>
                        <div className="testimonial-stars">
                          {[...Array(rev.rating || 5)].map((_, i) => (
                            <Star key={i} size={18} fill="#F59E0B" color="#F59E0B" />
                          ))}
                        </div>
                        <p className="testimonial-text">"{rev.message}"</p>
                      </div>
                      <div className="testimonial-author">
                        <div className="author-avatar">{getInitials(rev.fullName)}</div>
                        <div>
                          <h4 style={{ fontSize: '0.95rem', margin: 0 }}>{rev.fullName}</h4>
                          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                            {rev.treatment || 'Dental Care Patient'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card live-reviews-empty">
                  <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
                    {reviewsLoaded
                      ? 'No patient experiences have been posted yet. Be the first to share your live feedback!'
                      : 'Loading live patient experiences...'}
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* 6. CTA Appointment Banner */}
      <section className="home-cta-banner-section">
        <div className="home-cta-banner-glow" aria-hidden="true" />
        <div className="container home-cta-banner-inner">
          <div className="home-cta-banner-card">
            <span className="home-cta-pill">
              <Sparkles size={14} />
              <span>Priority Appointment Desk</span>
            </span>
            <h2>Ready for a Healthy, Radiant Smile?</h2>
            <p>
              Reserve your consultation with our dental specialists. Real-time slot availability, instant confirmation, and personalized oral care.
            </p>
            <div className="home-cta-actions">
              <Link to="/book-appointment" className="btn btn-accent home-cta-btn">
                <Calendar size={18} />
                <span>Reserve Your Appointment Online</span>
              </Link>
              <a href="tel:+919399354201" className="btn btn-outline-light home-cta-btn" title="Click to call reception">
                <Phone size={18} />
                <span>Call Reception: +91 9399354201</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact Details & Google Maps */}
      <section className="section-padding bg-subtle" style={{ paddingTop: '2.25rem', paddingBottom: '2.75rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Convenient Location</span>
            <h2 className="section-title">Visit Our Clinic</h2>
            <p>Conveniently located at Raj Business Park, Minal Residency, Bhopal with parking and complete accessibility.</p>
          </div>

          <div className="contact-map-grid">
            <div className="card contact-info-card">
              <h3 style={{ fontSize: '1.35rem', marginBottom: '1.25rem' }}>Clinic Information</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.95rem' }}>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Raj+Business+Park,+RA-5,+Minal+Shopping+St,+Minal+Residency,+Bhopal,+Madhya+Pradesh+462041"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'inherit', textDecoration: 'none' }}
                  title="Click to get directions on Google Maps"
                >
                  <MapPin size={22} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong>Address:</strong>
                    <p style={{ margin: 0, fontSize: '0.875rem' }}>Raj Business Park, RA-5, Minal Shopping St, Minal Residency, Bhopal, Madhya Pradesh 462041</p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-accent-hover)', fontWeight: 600 }}>● Click for directions on Google Maps</span>
                  </div>
                </a>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <Clock size={22} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong>Working Hours:</strong>
                    <p style={{ margin: 0, fontSize: '0.875rem' }}>Mon - Sat: 9:00 AM - 10:00 PM</p>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-accent-hover)', fontWeight: 600 }}>Sun: 10:00 AM - 2:00 PM (Emergency)</p>
                  </div>
                </div>

                <a
                  href="tel:+919399354201"
                  style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'inherit', textDecoration: 'none' }}
                  title="Click to call Akansha Dental Clinic"
                >
                  <Phone size={22} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong>Helpline:</strong>
                    <p style={{ margin: 0, fontSize: '0.875rem' }}>+91 9399354201</p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-accent-hover)', fontWeight: 600 }}>● Click to call now</span>
                  </div>
                </a>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <Link to="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                  Send a Consultation Inquiry
                </Link>
              </div>
            </div>

            <div className="contact-map-wrapper">
              <iframe
                title="Akansha Dental Clinic Google Maps Location"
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
        </div>
      </section>

      {/* Clinical Excellence Pop-up Detail Modal with Dedicated 3D Moving Background */}
      {activeExcellence && (
        <div
          className="excellence-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="excellence-modal-title"
          onClick={() => setActiveExcellence(null)}
        >
          <div className="excellence-modal-shell" onClick={(e) => e.stopPropagation()}>
            <Clinic3DBox
              imageUrl={activeExcellence.imageUrl}
              canvasVariant={activeExcellence.canvasVariant}
              motionVariant={activeExcellence.motionVariant}
              className="excellence-modal-3d-box"
            >
              <div className="excellence-modal-header">
                <div className="excellence-modal-title-row">
                  <div className="excellence-modal-icon">
                    {React.createElement(activeExcellence.icon, { size: 24, color: '#0A2540' })}
                  </div>
                  <div>
                    <span className="excellence-modal-tag">Clinical Excellence Standard</span>
                    <h3 id="excellence-modal-title" className="excellence-modal-title">
                      {activeExcellence.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  className="excellence-modal-close"
                  aria-label="Close clinical details"
                  onClick={() => setActiveExcellence(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="excellence-modal-body">
                <p>{activeExcellence.detailedDesc}</p>
              </div>

              <div className="excellence-modal-footer">
                <button
                  type="button"
                  className="btn btn-outline excellence-modal-btn"
                  onClick={() => setActiveExcellence(null)}
                >
                  Close Window
                </button>
                <Link
                  to="/book-appointment"
                  className="btn btn-accent excellence-modal-btn"
                  onClick={() => setActiveExcellence(null)}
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
