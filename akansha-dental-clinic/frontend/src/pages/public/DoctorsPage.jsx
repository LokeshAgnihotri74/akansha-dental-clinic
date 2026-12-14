import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Calendar,
  Award,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  Stethoscope,
  MapPin,
  X,
  FileText,
  UserCheck,
  Shield,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import doctorService from '../../services/doctorService';
import Spinner from '../../components/Spinner';
import Page3DStage from '../../components/Page3DStage';

const DEFAULT_DOCTORS = [
  {
    id: 1,
    name: 'Dr. Akansha Mishra',
    fullName: 'Dr. Akansha Mishra',
    qualification: 'BDS, MDS - Oral & Maxillofacial Implantology (Gold Medalist)',
    specialization: 'Senior Implantologist & Cosmetic Surgeon',
    experienceYears: 14,
    consultationFee: 500,
    department: 'Department of Oral Implantology & Aesthetics',
    roomNo: 'Executive Suite 101',
    languages: 'English, Hindi',
    email: 'dr.akansha@akanshadental.com',
    phone: '+91 8130 406 405',
    imageUrl: '/images/dr-akansha-mishra.jpg',
    active: true,
    is_active: true,
    bio: 'Specialist in immediate dental implants, full-arch restorations, and advanced bone grafting with over 14 years of surgical mastery.',
    detailedBio: 'Dr. Akansha Mishra is the Chief Medical Director and Senior Implantologist at Akansha Dental Clinic. With over 14 years of clinical excellence and international fellowship in computer-guided implantology, she has successfully performed more than 4,500 dental implant surgeries and full-mouth rehabilitations. Her clinical practice focuses on immediate-load implants, sinus lifts, piezo-bone surgery, and smile redesigning. She believes in empathetic, evidence-based dentistry, ensuring that every patient receives minimally invasive surgical care within an ultra-sterile, Class-B autoclave operating room.',
    procedures: ['Immediate Dental Implants', 'Full-Arch All-on-4 / All-on-6', 'Sinus Lift & Bone Grafting', 'Digital Smile Design (DSD)', 'Cosmetic Gum Contouring'],
    scheduleText: 'Monday to Saturday (Morning: 10:00 AM - 01:30 PM | Evening: 05:00 PM - 08:30 PM). Sunday by prior appointment.',
    schedules: [
      { dayOfWeek: 'MONDAY', startTime: '10:00 AM', endTime: '01:30 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'MONDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'TUESDAY', startTime: '10:00 AM', endTime: '01:30 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'TUESDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'WEDNESDAY', startTime: '10:00 AM', endTime: '01:30 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'WEDNESDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'THURSDAY', startTime: '10:00 AM', endTime: '01:30 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'THURSDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'FRIDAY', startTime: '10:00 AM', endTime: '01:30 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'FRIDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'SATURDAY', startTime: '10:00 AM', endTime: '01:30 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'SATURDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' }
    ]
  },
  {
    id: 2,
    name: 'Dr. Rajesh Deshmukh',
    fullName: 'Dr. Rajesh Deshmukh',
    qualification: 'BDS, MDS - Endodontics & Conservative Dentistry',
    specialization: 'Chief Endodontist & Microscopic RCT Specialist',
    experienceYears: 12,
    consultationFee: 400,
    department: 'Department of Microscopic Endodontics',
    roomNo: 'Suite 102',
    languages: 'English, Hindi, Marathi',
    email: 'dr.rajesh@akanshadental.com',
    phone: '+91 8130 406 405',
    imageUrl: '',
    active: false,
    is_active: false,
    bio: 'Expert in painless single-sitting root canal treatments, smile redesigns, and tooth-colored composite restorations.',
    detailedBio: 'Dr. Rajesh Deshmukh is our Senior Endodontist recognized for his delicate touch and expertise in high-magnification dental microscopy. Having treated over 6,000 complex root canal cases, he specializes in single-visit painless RCTs, re-treatments of failed canals, separated instrument retrieval, and vital pulp therapy. His clinical philosophy centers on tooth conservation, avoiding unnecessary extractions wherever natural dentition can be biologically preserved.',
    procedures: ['Single-Sitting Microscopic RCT', 'Rotary Endodontics & Apex Locators', 'Bio-Ceramic Root Canal Sealing', 'Tooth Colored Nano-Hybrid Fillings', 'Inlays & Onlays Restorations'],
    scheduleText: 'Monday to Saturday (Morning: 10:30 AM - 02:00 PM | Evening: 05:30 PM - 08:30 PM)',
    schedules: [
      { dayOfWeek: 'MONDAY', startTime: '10:30 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'MONDAY', startTime: '05:30 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'TUESDAY', startTime: '10:30 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'TUESDAY', startTime: '05:30 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'WEDNESDAY', startTime: '10:30 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'WEDNESDAY', startTime: '05:30 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'THURSDAY', startTime: '10:30 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'THURSDAY', startTime: '05:30 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'FRIDAY', startTime: '10:30 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'FRIDAY', startTime: '05:30 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'SATURDAY', startTime: '10:30 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'SATURDAY', startTime: '05:30 PM', endTime: '08:30 PM', shift: 'Evening OPD' }
    ]
  },
  {
    id: 3,
    name: 'Dr. Neha Kapoor',
    fullName: 'Dr. Neha Kapoor',
    qualification: 'BDS, MDS - Orthodontics & Dentofacial Orthopedics',
    specialization: 'Chief Orthodontist & Clear Aligner Specialist',
    experienceYears: 9,
    consultationFee: 450,
    department: 'Department of Orthodontics & Smile Alignment',
    roomNo: 'Suite 103',
    languages: 'English, Hindi, Punjabi',
    email: 'dr.neha@akanshadental.com',
    phone: '+91 8130 406 405',
    imageUrl: '',
    active: false,
    is_active: false,
    bio: 'Certified invisalign and self-ligating braces specialist transforming patient smiles with discreet modern aligners.',
    detailedBio: 'Dr. Neha Kapoor is a certified invisible aligner practitioner and specialist in dentofacial orthopedics. Over the past 9 years, she has corrected hundreds of complex malocclusions, deep bites, and open bites in teens and adults. Utilizing advanced 3D intraoral digital scanners, she provides patients with simulated before-and-after smile projections before treatment even starts, achieving discreet and predictable teeth alignment.',
    procedures: ['Invisible Clear Aligners', 'Damon Self-Ligating Metal/Ceramic Braces', 'Lingual Braces', 'Child Habit Breaking Appliances', 'Orthognathic Surgical Planning'],
    scheduleText: 'Monday to Saturday (Morning: 11:00 AM - 02:00 PM | Evening: 04:30 PM - 08:00 PM)',
    schedules: [
      { dayOfWeek: 'MONDAY', startTime: '11:00 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'MONDAY', startTime: '04:30 PM', endTime: '08:00 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'TUESDAY', startTime: '11:00 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'TUESDAY', startTime: '04:30 PM', endTime: '08:00 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'WEDNESDAY', startTime: '11:00 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'WEDNESDAY', startTime: '04:30 PM', endTime: '08:00 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'THURSDAY', startTime: '11:00 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'THURSDAY', startTime: '04:30 PM', endTime: '08:00 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'FRIDAY', startTime: '11:00 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'FRIDAY', startTime: '04:30 PM', endTime: '08:00 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'SATURDAY', startTime: '11:00 AM', endTime: '02:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'SATURDAY', startTime: '04:30 PM', endTime: '08:00 PM', shift: 'Evening OPD' }
    ]
  },
  {
    id: 4,
    name: 'Dr. Amit Patel',
    fullName: 'Dr. Amit Patel',
    qualification: 'BDS, MDS - Periodontics & Oral Implantology',
    specialization: 'Periodontist & Gum Laser Surgeon',
    experienceYears: 10,
    consultationFee: 350,
    department: 'Department of Periodontics & Laser Gum Care',
    roomNo: 'Suite 104',
    languages: 'English, Hindi, Gujarati',
    email: 'dr.amit@akanshadental.com',
    phone: '+91 8130 406 405',
    imageUrl: '',
    active: false,
    is_active: false,
    bio: 'Laser gum surgery, dental bone regeneration, deep periodontal therapy, and aesthetic crown lengthening.',
    detailedBio: 'Dr. Amit Patel is an accomplished Periodontist specializing in minimally invasive diode laser surgery and bone regenerative therapy. He treats bleeding gums, severe pyorrhea, tooth mobility, and peri-implantitis. He emphasizes preventive periodontal therapy and uses fine ultrasonic piezo scalers and dental lasers that eliminate bacteria without requiring painful traditional gum incisions.',
    procedures: ['Laser Flap Surgery (LANAP)', 'Aesthetic Crown Lengthening', 'Gum Depigmentation for Dark Gums', 'Guided Bone Regeneration (GBR)', 'Deep Subgingival Scaling & Root Planing'],
    scheduleText: 'Monday to Saturday (Morning: 09:30 AM - 01:00 PM | Evening: 05:00 PM - 08:30 PM)',
    schedules: [
      { dayOfWeek: 'MONDAY', startTime: '09:30 AM', endTime: '01:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'MONDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'TUESDAY', startTime: '09:30 AM', endTime: '01:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'TUESDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'WEDNESDAY', startTime: '09:30 AM', endTime: '01:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'WEDNESDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'THURSDAY', startTime: '09:30 AM', endTime: '01:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'THURSDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'FRIDAY', startTime: '09:30 AM', endTime: '01:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'FRIDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' },
      { dayOfWeek: 'SATURDAY', startTime: '09:30 AM', endTime: '01:00 PM', shift: 'Morning OPD' },
      { dayOfWeek: 'SATURDAY', startTime: '05:00 PM', endTime: '08:30 PM', shift: 'Evening OPD' }
    ]
  }
];

const WEEK_DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

function formatScheduleTime(value) {
  if (!value) return '';
  const match = String(value).match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (!match) return value;

  const hour = Number(match[1]);
  const period = hour >= 12 ? 'PM' : 'AM';
  return `${String(hour % 12 || 12).padStart(2, '0')}:${match[2]} ${period}`;
}

function getWeeklySchedule(doctor) {
  const schedules = Array.isArray(doctor?.schedules) ? doctor.schedules : [];

  return WEEK_DAYS.map((day) => ({
    day,
    shifts: schedules
      .filter((schedule) => {
        const scheduleDay = String(schedule.dayOfWeek || schedule.day_of_week || '').toUpperCase();
        return scheduleDay === day && schedule.is_available !== false && schedule.available !== false;
      })
      .map((schedule) => {
        const startTime = schedule.startTime || schedule.start_time;
        const startHour = Number(String(startTime).match(/^(\d{1,2}):/)?.[1]);
        return {
          label: schedule.shift || schedule.shiftName || (startHour < 12 ? 'Morning OPD' : 'Evening OPD'),
          time: [formatScheduleTime(startTime), formatScheduleTime(schedule.endTime || schedule.end_time)]
            .filter(Boolean)
            .join(' - ')
        };
      })
      .filter((shift) => shift.time)
  })).filter((schedule) => schedule.shifts.length > 0);
}

function addDoctorProfileDetails(doctor) {
  const profile = DEFAULT_DOCTORS.find((defaultDoctor) => String(defaultDoctor.id) === String(doctor.id));
  if (!profile) return doctor;

  return {
    ...profile,
    ...doctor,
    imageUrl: doctor.imageUrl !== undefined ? doctor.imageUrl : (doctor.image_url !== undefined ? doctor.image_url : profile.imageUrl),
    image_url: doctor.image_url !== undefined ? doctor.image_url : (doctor.imageUrl !== undefined ? doctor.imageUrl : profile.imageUrl),
    active: doctor.active !== undefined ? doctor.active : (doctor.is_active !== undefined ? doctor.is_active : profile.active),
    is_active: doctor.is_active !== undefined ? doctor.is_active : (doctor.active !== undefined ? doctor.active : profile.is_active),
    detailedBio: doctor.detailedBio || profile.detailedBio,
    department: doctor.department || profile.department,
    roomNo: doctor.roomNo || profile.roomNo,
    languages: doctor.languages || profile.languages,
    procedures: Array.isArray(doctor.procedures) && doctor.procedures.length > 0
      ? doctor.procedures
      : profile.procedures
  };
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState(DEFAULT_DOCTORS);
  const [loading, setLoading] = useState(false);
  const [selectedDoctorModal, setSelectedDoctorModal] = useState(null);
  const [expandedSchedules, setExpandedSchedules] = useState({});
  const [availabilityFilter, setAvailabilityFilter] = useState('ALL');
  const location = useLocation();

  const toggleSchedule = (docId) => {
    setExpandedSchedules((prev) => ({ ...prev, [docId]: !prev[docId] }));
  };

  const visibleDoctors = doctors.filter((doc) => {
    if (!doc) return false;
    if (availabilityFilter === 'AVAILABLE') {
      return doc.active !== false && doc.is_active !== false;
    }
    return true;
  });

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const res = await doctorService.getDoctors(false);
        if (res?.data && res.data.length > 0) {
          const enriched = res.data.map(addDoctorProfileDetails);
          enriched.sort((a, b) => Number(b.active !== false && b.is_active !== false) - Number(a.active !== false && a.is_active !== false));
          setDoctors(enriched);
        }
      } catch (err) {
        console.warn('Backend API warming up, using default roster:', err);
      }
    }
    fetchDoctors();
  }, []);

  // Handle auto-scroll to doctor hash e.g. #doctor-1
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const elem = document.getElementById(targetId);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth', block: 'center' });
          elem.style.boxShadow = '0 0 0 3px #00d4b2, 0 10px 25px rgba(0, 212, 178, 0.2)';
          setTimeout(() => {
            if (elem) elem.style.boxShadow = '';
          }, 2500);
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [location.hash, doctors]);

  return (
    <div>
      <Page3DStage
        imageUrl="/images/hero/dental-comfort-3d.jpg"
        canvasVariant="doctors-constellation"
        motionVariant="float-zoom"
        className="doctors-3d-stage"
      >
        {/* Banner */}
        <section className="public-page-hero public-hero-elevated public-hero-transparent">
          <div className="container" style={{ textAlign: 'center' }}>
            <span className="public-hero-pill">
              <Stethoscope size={14} style={{ marginRight: '5px', verticalAlign: '-2px' }} />
              Dental Specialist Faculty &amp; OPD Schedules
            </span>
            <h1 className="public-page-title" style={{ color: '#fff', fontSize: '3rem', margin: '0.65rem 0 1rem' }}>
              Meet Our Certified Dental Specialists
            </h1>
            <p style={{ maxWidth: '660px', margin: '0 auto', color: '#CBD5E1', fontSize: '1.05rem', lineHeight: 1.6 }}>
              Browse verified clinical qualifications, background profiles, surgical specializations, and daily morning &amp; evening OPD timings.
            </p>
            <div className="public-hero-trust-strip">
              <span><Award size={15} color="#38F2D1" /> MDS Specialist Faculty</span>
              <span><Clock size={15} color="#38F2D1" /> Daily Morning &amp; Evening OPD</span>
            </div>
          </div>
        </section>

        {/* Main Directory */}
        <section className="section-padding page-3d-band doctors-directory-section">
        <div className="container">
          <div className="doctors-filter-toolbar">
            <div className="doctors-filter-pills" role="tablist" aria-label="Filter specialists by availability">
              <button
                type="button"
                role="tab"
                aria-selected={availabilityFilter === 'ALL'}
                onClick={() => setAvailabilityFilter('ALL')}
                className={`services-filter-pill ${availabilityFilter === 'ALL' ? 'is-active' : ''}`}
              >
                All Specialists ({doctors.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={availabilityFilter === 'AVAILABLE'}
                onClick={() => setAvailabilityFilter('AVAILABLE')}
                className={`services-filter-pill ${availabilityFilter === 'AVAILABLE' ? 'is-active' : ''}`}
              >
                Available Today ({doctors.filter((d) => d && d.active !== false && d.is_active !== false).length})
              </button>
            </div>
            <span className="doctors-directory-note">
              <Shield size={14} color="#0D766E" />
              <span>NABH &amp; DCI Verified Faculty</span>
            </span>
          </div>

          {loading ? (
            <Spinner message="Loading dental specialist profiles & clinical schedules..." />
          ) : (
            <div className="doctors-directory-list">
              {visibleDoctors.map((doctor) => {
                const docName = String(doctor?.fullName || doctor?.name || 'Doctor');
                const docSpecialization = doctor?.specialization || 'Dental Specialist';
                const docQual = doctor?.qualification || 'BDS, MDS';
                const docExp = doctor?.experienceYears || doctor?.experience_years || 5;
                const docFee = doctor?.consultationFee !== undefined ? doctor.consultationFee : (doctor?.consultation_fee || 500);
                const docImg = doctor?.imageUrl || doctor?.image_url || '';
                const isDoctorAvailable = doctor?.active !== false && doctor?.is_active !== false;
                const firstName = docName.includes(' ') ? (docName.split(' ')[1] || docName) : docName;
                const department = doctor?.department || 'Department of General Dentistry';
                const roomNo = doctor?.roomNo || 'Consultation Suite';
                const fullBioParagraph = doctor?.detailedBio || doctor?.bio || 'Experienced dental specialist committed to providing gentle, high-standard oral care with computerized planning and compassionate patient attention.';
                const proceduresList = doctor?.procedures || ['Dental Consultation', 'Preventative Care', 'Oral Examination', 'Aesthetic Smile Design'];
                const weeklySchedule = getWeeklySchedule(doctor);
                const scheduleText = doctor?.scheduleText;
                const isScheduleOpen = Boolean(expandedSchedules[doctor.id]);

                return (
                  <div
                    key={doctor.id}
                    id={`doctor-${doctor.id}`}
                    className={`card doctor-profile-card ${isDoctorAvailable ? '' : 'doctor-profile-unavailable'}`}
                  >
                    {/* Doctor Image and Quick Badges */}
                    <div className="doctor-media-column">
                      <div className="doctor-profile-image">
                        {docImg ? (
                          <img
                            src={docImg}
                            alt={docName}
                            style={{ objectPosition: 'top center' }}
                            loading="lazy"
                          />
                        ) : (
                          <div className="doctor-avatar-placeholder" aria-label={`${docName} photo not uploaded`}>
                            <Stethoscope size={36} />
                            <span>{docName}</span>
                            <small>{isDoctorAvailable ? 'Clinic Specialist' : 'Unavailable'}</small>
                          </div>
                        )}
                      </div>

                      <div
                        className={`doctor-availability-chip ${isDoctorAvailable ? 'is-available' : 'is-unavailable'}`}
                      >
                        <div className="doctor-avail-title">
                          {isDoctorAvailable ? 'Available for OPD' : 'Currently Unavailable'}
                        </div>
                        <div className="doctor-avail-sub">
                          {isDoctorAvailable ? `${docExp}+ Yrs Clinical Mastery` : 'Will be enabled by Clinic Admin'}
                        </div>
                      </div>

                      {/* Desktop-only placement below photo to eliminate vertical whitespace */}
                      <div className="doctor-left-clinical-desktop">
                        <div className="doctor-clinical-background">
                          <h4>
                            <FileText size={15} color="#00875a" />
                            Clinical Background &amp; Profile:
                          </h4>
                          <p>{fullBioParagraph}</p>
                        </div>

                        <div className="doctor-procedures-block">
                          <div className="doctor-procedures-label">
                            Key Clinical Procedures:
                          </div>
                          <div className="doctor-procedures-list">
                            {proceduresList.map((proc, pIdx) => (
                              <span key={pIdx} className="doctor-procedure-chip">
                                <CheckCircle2 size={13} color="#00875a" />
                                {proc}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Detailed Doctor Information */}
                    <div className="doctor-profile-content">
                      <div className="doctor-header-bar">
                        <div className="doctor-header-info">
                          <span className="doctor-spec-label">
                            {docSpecialization}
                          </span>
                          <h2>{docName}</h2>
                          <div className="doctor-qual-line">
                            {docQual} • {department}
                          </div>
                          <div className="doctor-location-line">
                            <MapPin size={13} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                            {roomNo} • {doctor.languages || 'English, Hindi'}
                          </div>
                        </div>

                        <div className="doctor-fee-badge">
                          <div className="doctor-fee-amount">₹{docFee}</div>
                          <span>OPD Consultation</span>
                        </div>
                      </div>

                      {/* Mobile-only placement in main column (hidden on desktop >= 769px) */}
                      <div className="doctor-right-clinical-mobile">
                        <div className="doctor-clinical-background">
                          <h4>
                            <FileText size={15} color="#00875a" />
                            Clinical Background &amp; Profile:
                          </h4>
                          <p>{fullBioParagraph}</p>
                        </div>

                        <div className="doctor-procedures-block">
                          <div className="doctor-procedures-label">
                            Key Clinical Procedures:
                          </div>
                          <div className="doctor-procedures-list">
                            {proceduresList.map((proc, pIdx) => (
                              <span key={pIdx} className="doctor-procedure-chip">
                                <CheckCircle2 size={13} color="#00875a" />
                                {proc}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Schedule and Timings Block */}
                      <div className="doctor-schedule-card">
                        <div className="doctor-schedule-header">
                          <div className="doctor-schedule-title">
                            <Clock size={15} color="#00875a" />
                            <span>OPD Timings & Shifts</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {weeklySchedule.length > 0 && (
                              <span className="doctor-schedule-badge">
                                {weeklySchedule.length} Days
                              </span>
                            )}
                            {weeklySchedule.length > 0 && (
                              <button
                                type="button"
                                className="doctor-schedule-toggle-btn"
                                onClick={() => toggleSchedule(doctor.id)}
                                aria-expanded={isScheduleOpen}
                              >
                                <span>{isScheduleOpen ? 'Hide' : 'Daily Slots'}</span>
                                {isScheduleOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                              </button>
                            )}
                          </div>
                        </div>

                        {weeklySchedule.length > 0 ? (
                          <div className={`doctor-schedule-list-wrap ${isScheduleOpen ? 'is-open' : ''}`}>
                            <div className="doctor-schedule-list">
                              {weeklySchedule.map(({ day, shifts }) => (
                                <div className="doctor-schedule-row" key={day}>
                                  <strong>{day.charAt(0) + day.slice(1).toLowerCase()}</strong>
                                  <div className="doctor-schedule-shifts">
                                    {shifts.map((shift, index) => (
                                      <span key={`${day}-${index}`}>
                                        {shift.label}: {shift.time}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <p className="doctor-schedule-fallback">
                            {scheduleText || 'Please call the clinic to confirm this doctor’s OPD timings.'}
                          </p>
                        )}
                        {weeklySchedule.length > 0 && scheduleText && (
                          <p className="doctor-schedule-note">{scheduleText}</p>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="doctor-actions">
                        {isDoctorAvailable ? (
                          <Link
                            to={`/book-appointment?doctorId=${doctor.id}`}
                            className="btn btn-primary doctor-btn-primary"
                          >
                            <Calendar size={16} />
                            <span>Book with {firstName}</span>
                          </Link>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="btn btn-disabled doctor-btn-primary"
                          >
                            <Clock size={16} />
                            <span>Unavailable</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedDoctorModal(doctor)}
                          className="btn btn-outline doctor-btn-secondary"
                        >
                          <UserCheck size={15} />
                          <span>Full Profile</span>
                        </button>

                        {doctor.phone && (
                          <a
                            href={`tel:${doctor.phone.replace(/\s+/g, '')}`}
                            className="btn btn-secondary doctor-btn-call"
                          >
                            <Phone size={15} />
                            <span>Call Desk</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          </div>
        </section>
      </Page3DStage>

      {/* Modal: Complete Doctor Profile & Schedule Details */}
      {selectedDoctorModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 37, 64, 0.75)',
            backdropFilter: 'blur(5px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
          onClick={() => setSelectedDoctorModal(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              width: '100%',
              maxWidth: '680px',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              style={{
                backgroundColor: '#0a2540',
                color: '#ffffff',
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '3px solid #00d4b2',
                position: 'sticky',
                top: 0,
                zIndex: 10
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700, color: '#fff' }}>
                  {selectedDoctorModal.fullName || selectedDoctorModal.name}
                </h3>
                <span style={{ fontSize: '0.85rem', color: '#00d4b2', fontWeight: 600 }}>
                  {selectedDoctorModal.specialization}
                </span>
              </div>
              <button
                onClick={() => setSelectedDoctorModal(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  padding: '6px',
                  borderRadius: '6px'
                }}
              >
                <X size={22} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                {(selectedDoctorModal.imageUrl || selectedDoctorModal.image_url) ? (
                  <img
                    src={selectedDoctorModal.imageUrl || selectedDoctorModal.image_url}
                    alt={selectedDoctorModal.fullName}
                    style={{ width: '96px', height: '96px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'top center', border: '3px solid #00d4b2', flexShrink: 0 }}
                  />
                ) : (
                  <div
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '50%',
                      backgroundColor: '#E2E8F0',
                      color: '#475569',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '3px solid #CBD5E1',
                      flexShrink: 0
                    }}
                  >
                    <Stethoscope size={36} />
                  </div>
                )}
                <div>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '1.25rem', color: '#0a2540' }}>
                    {selectedDoctorModal.fullName}
                  </h4>
                  <div style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 600 }}>
                    {selectedDoctorModal.qualification}
                  </div>
                  <div style={{ color: '#00875a', fontSize: '0.85rem', fontWeight: 700, marginTop: '4px' }}>
                    Experience: {selectedDoctorModal.experienceYears || selectedDoctorModal.experience_years} Years • Consultation Fee: ₹{selectedDoctorModal.consultationFee || selectedDoctorModal.consultation_fee}
                  </div>
                </div>
              </div>

              {/* Comprehensive Paragraph Bio */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '1rem', color: '#0a2540', marginBottom: '0.5rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.4rem' }}>
                  Professional Biography & Clinical Mastery
                </h4>
                <p style={{ color: '#334155', lineHeight: 1.8, fontSize: '0.95rem' }}>
                  {selectedDoctorModal.detailedBio || selectedDoctorModal.bio}
                </p>
              </div>

              {/* OPD Schedule Table */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '1rem', color: '#0a2540', marginBottom: '0.75rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.4rem' }}>
                  Daily Clinical OPD Consultation Timings
                </h4>
                <div className="doctor-schedule-list doctor-modal-schedule-list">
                  {getWeeklySchedule(selectedDoctorModal).map(({ day, shifts }) => (
                    <div className="doctor-schedule-row" key={day}>
                      <strong>{day.charAt(0) + day.slice(1).toLowerCase()}</strong>
                      <div className="doctor-schedule-shifts">
                        {shifts.map((shift, index) => (
                          <span key={`${day}-${index}`}>
                            {shift.label}: {shift.time}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                  {getWeeklySchedule(selectedDoctorModal).length === 0 && (
                    <p className="doctor-schedule-fallback">
                      {selectedDoctorModal.scheduleText || 'Please call the clinic to confirm OPD timings.'}
                    </p>
                  )}
                </div>
              </div>

              {/* Modal Actions */}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setSelectedDoctorModal(null)}
                  className="btn btn-outline"
                >
                  Close
                </button>
                {(selectedDoctorModal.active !== false && selectedDoctorModal.is_active !== false) ? (
                  <Link
                    to={`/book-appointment?doctorId=${selectedDoctorModal.id}`}
                    className="btn btn-primary"
                    onClick={() => setSelectedDoctorModal(null)}
                  >
                    <Calendar size={16} style={{ marginRight: '6px' }} />
                    Proceed to Book Appointment
                  </Link>
                ) : (
                  <button type="button" disabled className="btn btn-disabled">
                    <Clock size={16} style={{ marginRight: '6px' }} />
                    Currently Unavailable
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
