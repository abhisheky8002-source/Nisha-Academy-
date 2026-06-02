import { useState, useEffect } from 'react';
import { 
  HERO_IMAGE, 
  ABOUT_IMAGE, 
  GALLERY_IMAGES, 
  COUNSELING_IMAGE, 
  ADMISSION_STEPS, 
  FAQS 
} from './data';
import { Navbar } from './components/Navbar';
import { CourseSection } from './components/CourseSection';
import { SubjectSection } from './components/SubjectSection';
import { SuccessEcosystem } from './components/SuccessEcosystem';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LucideIcon } from './components/LucideIcon';
import { InquiryForm } from './components/InquiryForm';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [inquiryCount, setInquiryCount] = useState(0);

  // Read inquiries from localStorage on mount to show live conversion signals
  useEffect(() => {
    try {
      const existing = localStorage.getItem('nisha_academy_inquiries');
      if (existing) {
        setInquiryCount(JSON.parse(existing).length);
      }
    } catch (_) {}
  }, [modalOpen]);

  const handleOpenModal = (courseName: string = '') => {
    setSelectedCourse(courseName);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedCourse('');
    setModalOpen(false);
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased overflow-x-hidden selection:bg-brand-blue selection:text-white">
      {/* Header Utilities + Main Nav */}
      <Navbar onOpenCounselingModal={handleOpenModal} />

      {/* 1. PREMIUM HERO SECTION */}
      <section className="relative bg-white pt-8 pb-16 md:py-24 xl:py-32 overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Credentials Layout (7 Columns on large screens) */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            
            {/* Urgent Trust Banner */}
            <div className="inline-flex flex-wrap items-center gap-2 bg-brand-sky px-3 py-1.5 rounded-full border border-brand-blue/15">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
              </span>
              <span className="text-[11px] font-bold font-heading uppercase text-brand-blue tracking-wider flex items-center gap-1.5">
                <LucideIcon name="History" size={12} className="text-brand-blue" />
                <span>Admission Active for 2026 batches</span>
              </span>
            </div>

            {/* Display Headings */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-navy tracking-tight leading-[1.1]">
                Preparing Students For Academic & <span className="text-brand-blue italic font-normal hover:underline cursor-pointer">Entrance Success</span>
              </h1>
              <p className="text-slate-600 text-sm sm:text-base md:text-lg font-sans max-w-xl leading-relaxed">
                Nisha Academy delivers professional coaching with highly cooperative teachers, structured boards preparation, and competitive entrance coaching designed specifically for West Delhi candidates.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-center gap-3">
                <LucideIcon name="History" className="text-brand-gold shrink-0" size={18} />
                <div>
                  <div className="text-xs font-heading font-extrabold text-brand-navy">Since 2003</div>
                  <div className="text-[10px] text-slate-500">22+ Years Legacy</div>
                </div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-center gap-3">
                <LucideIcon name="Star" className="text-brand-gold fill-brand-gold shrink-0" size={16} />
                <div>
                  <div className="text-xs font-heading font-extrabold text-brand-navy">3.9 / 5★ Rating</div>
                  <div className="text-[10px] text-slate-500">28 Google Reviews</div>
                </div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-center gap-3">
                <LucideIcon name="Users" className="text-brand-blue shrink-0" size={18} />
                <div>
                  <div className="text-xs font-heading font-extrabold text-brand-navy">Expert Faculty</div>
                  <div className="text-[10px] text-slate-500">Subject Specialists</div>
                </div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex items-center gap-3">
                <LucideIcon name="Target" className="text-brand-blue shrink-0" size={18} />
                <div>
                  <div className="text-xs font-heading font-extrabold text-brand-navy">Personalized</div>
                  <div className="text-[10px] text-slate-500">Focused Batches</div>
                </div>
              </div>
            </div>

            {/* Core Action triggers */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => handleOpenModal()}
                type="button"
                className="px-6 py-3.5 bg-brand-blue hover:bg-blue-700 text-white font-heading text-xs font-bold rounded-xl tracking-wider uppercase shadow-lg shadow-brand-blue/15 hover:shadow-xl hover:translate-y-[-1px] duration-150 text-center cursor-pointer"
              >
                Book Counseling Session
              </button>
              
              <button
                onClick={() => handleScrollToSection('courses-section')}
                type="button"
                className="px-6 py-3.5 border-2 border-slate-200 hover:border-brand-navy text-slate-700 hover:text-brand-navy font-heading text-xs font-bold rounded-xl tracking-wider uppercase transition-colors text-center cursor-pointer bg-white"
              >
                Browse Syllabus Fit
              </button>
              
              <a 
                href="https://wa.me/919811000000?text=Hello%20Nisha%20Academy%2C%20I%20saw%20your%20website%20and%20want%20to%20know%20more%20about%20Class%2011%20and%2012%20coaching."
                target="_blank"
                rel="noreferrer referrer"
                className="px-4 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 duration-150"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .02c-6.6 0-11.96 5.38-11.96 12 0 2.1.55 4.14 1.6 5.96L0 24l6.18-1.62c1.76.96 3.75 1.47 5.8 1.47 6.6 0 11.97-5.38 11.97-12S18.6 1.1 12 .02zm5.95 16.94c-.25.7-.1 1.25-.52 1.62-.43.37-1 .55-2.28-.02-1.3-.57-2.9-1.57-4.14-2.82s-2.13-2.6-2.58-3.8c-.46-1.22-.16-1.77.22-2.12.38-.34.78-.45 1.04-.45h.58c.2 0 .42-.1.54.17.15.35.6 1.54.67 1.67.07.13.06.27-.03.4-.08.14-.2.27-.35.43-.14.16-.3.35-.13.63.4.67 1 1.25 1.76 1.75.76.5 1.4.74 1.76.9.36.14.54.07.67-.08s.6-.72.78-1c.17-.26.37-.2.62-.1.25.1 1.58.74 1.85.88.27.14.45.2.5.31.06.1.06.66-.2 1.37z"/>
                </svg>
                <span>WhatsApp Core Desk</span>
              </a>
            </div>

            {/* Live conversion signals */}
            {inquiryCount > 0 && (
              <div className="text-[11px] text-slate-500 font-mono flex items-center gap-2 pt-2 bg-slate-50/50 p-2.5 rounded-lg border border-slate-100 inline-block">
                <LucideIcon name="CheckSquare" size={13} className="text-emerald-500 shrink-0" />
                <span>Live Status: <strong>{inquiryCount}</strong> parents booked sessions at Vikaspuri today.</span>
              </div>
            )}
          </div>

          {/* Large Education Stock Photo Column (5 Columns on Large screens) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Visual design frame to build quality atmosphere */}
            <div className="absolute inset-0 bg-brand-gold/10 rounded-3xl transform rotate-3 scale-102"></div>
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src={HERO_IMAGE} 
                alt="Nisha Academy Coaching Classroom Study" 
                className="w-full h-[380px] sm:h-[450px] object-cover hover:scale-103 duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Overlaid credentials tag */}
              <div className="absolute bottom-4 left-4 right-4 bg-brand-navy/95 backdrop-blur-md p-4 rounded-xl border border-white/15 text-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-gold/20 flex items-center justify-center text-brand-gold shrink-0">
                  <LucideIcon name="GraduationCap" size={20} />
                </div>
                <div className="text-left">
                  <div className="text-xs font-heading font-black tracking-widest text-brand-gold uppercase">Established 2003</div>
                  <p className="text-[10px] text-slate-300 leading-normal">West Delhi’s leading center for Board Exams, BBA & MBA Entrance Prep.</p>
                </div>
              </div>
            </div>
            
            {/* Subtle decor dots */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-brand-blue/5 rounded-full z-0"></div>
          </div>

        </div>
      </section>

      {/* 2. ABOUT NISHA ACADEMY */}
      <section id="about-section" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* About Graphics Timeline Segment (5 cols) */}
          <div className="lg:col-span-5 space-y-6 relative">
            <div className="absolute inset-0 bg-brand-blue/5 rounded-3xl transform -rotate-3 scale-102"></div>
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100">
              <img 
                src={ABOUT_IMAGE} 
                alt="Cooperative Teacher mentoring student" 
                className="w-full h-[320px] sm:h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Overlaid Statistics indicator */}
            <div className="absolute top-4 -right-4 bg-white p-4 rounded-xl shadow-lg border border-slate-100 max-w-[200px] text-left hidden sm:block">
              <div className="flex items-center gap-1 text-[#25D366] font-extrabold text-sm font-heading">
                <LucideIcon name="CheckCircle2" size={16} />
                <span>100% Verified</span>
              </div>
              <p className="text-[10px] text-slate-600 leading-tight mt-1">
                Our cooperative and helpful teachers are known across Vikaspuri for patience and doubt clearing.
              </p>
            </div>

            {/* Mini Photo Strip */}
            <div className="grid grid-cols-4 gap-2 pt-2">
              {GALLERY_IMAGES.map((imgUrl, i) => (
                <img 
                  key={i}
                  src={imgUrl} 
                  alt="Coaching facility study" 
                  className="w-full h-16 object-cover rounded-md border border-slate-200"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
          </div>

          {/* About Professional Narrative Story (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-xs font-bold font-heading text-brand-blue bg-brand-sky px-3 py-1 rounded-full uppercase tracking-wider">
                Our Professional Narrative
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-navy leading-tight">
                An Established Legacy Built On <span className="text-brand-blue font-normal italic">Student Trust</span>
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              For over two decades, Nisha Academy has successfully operated in Vikaspuri, Delhi. We have built professional competencies, parent trust, and student authority through our unwavering focus on conceptual preparation and real doubt reduction.
            </p>

            {/* Core differentiators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded bg-brand-sky text-brand-blue flex items-center justify-center shrink-0">
                  <LucideIcon name="Users" size={16} />
                </div>
                <div>
                  <h4 className="font-heading text-xs font-extrabold text-brand-navy uppercase tracking-wider">Cooperative Teachers</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Our subject mentors are friendly, cooperative, and highly attentive to slow learners.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded bg-brand-sky text-brand-blue flex items-center justify-center shrink-0">
                  <LucideIcon name="CheckSquare" size={16} />
                </div>
                <div>
                  <h4 className="font-heading text-xs font-extrabold text-brand-navy uppercase tracking-wider">Exam-Oriented teaching</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Systematic mock papers solved before examinations ensure high levels of scoring readiness.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded bg-brand-sky text-brand-blue flex items-center justify-center shrink-0">
                  <LucideIcon name="HelpCircle" size={16} />
                </div>
                <div>
                  <h4 className="font-heading text-xs font-extrabold text-brand-navy uppercase tracking-wider">Continuous Doubt Counter</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Dedicated faculty available daily from 10 AM to 8 PM for custom student questions.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded bg-brand-sky text-brand-blue flex items-center justify-center shrink-0">
                  <LucideIcon name="Award" size={16} />
                </div>
                <div>
                  <h4 className="font-heading text-xs font-extrabold text-brand-navy uppercase tracking-wider">Academic Mentorship</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">One-on-one counseling that clarifies national college admissions, CUET routes, and NDA written formats.</p>
                </div>
              </div>
            </div>

            {/* Core legacy timelines */}
            <div className="pt-4 border-t border-slate-100">
              <div className="text-xs text-brand-navy font-bold font-heading uppercase tracking-widest mb-3">Milestone Timeline</div>
              <div className="relative pl-4 border-l border-slate-200 space-y-4 text-xs">
                <div>
                  <div className="absolute -left-[5px] w-2.5 h-2.5 bg-brand-gold rounded-full border-2 border-white"></div>
                  <strong className="text-brand-navy">2003: Foundation Year</strong> ‒ Started small coaching groups in West Delhi for CBSE Board Accounts, Economics, and DU pattern business courses.
                </div>
                <div>
                  <div className="absolute -left-[5px] w-2.5 h-2.5 bg-slate-300 rounded-full border-2 border-white font-serif"></div>
                  <strong className="text-brand-navy">2012: College Tutorials Integration</strong> ‒ Expanded core faculties to deliver customized semesters coaching for BBA, MBA, and T.Y.B.Com Costing.
                </div>
                <div>
                  <div className="absolute -left-[5px] w-2.5 h-2.5 bg-slate-300 rounded-full border-2 border-white"></div>
                  <strong className="text-brand-navy">2020-Present: High-End Prep System</strong> ‒ Blended UPSC NDA written coaching, digital test banks, quiet study zones/libraries, and dedicated daily doubt clinics.
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. COURSES & PROGRAMS CATALOGUE (CourseSection) */}
      <CourseSection onSelectCourse={handleOpenModal} />

      {/* 4. SUBJECTS TAUGHT GRID (SubjectSection) */}
      <SubjectSection onSelectSubject={handleOpenModal} />

      {/* 5. WHY CHOOSE US & ECOSYSTEM BENTO (SuccessEcosystem) */}
      <SuccessEcosystem />

      {/* 6. TESTIMONIALS SECTION (TestimonialsSection) */}
      <TestimonialsSection />

      {/* 7. ADMISSION PROCESS SECTION */}
      <section id="admission-section" className="py-16 md:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 z-10 relative">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold font-heading text-brand-blue bg-brand-sky px-3 py-1 rounded-full uppercase tracking-wider">
              Enrolment Guidelines
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy tracking-tight leading-tight mt-3">
              The Professional <span className="text-brand-blue font-normal italic">Admission Process</span>
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              We make enrollment structured and direct. We ensure complete transparency about batches, faculties, and fee plans before joining.
            </p>
          </div>

          {/* Three-step visual timeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Background connection vector line for desktop */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-slate-100 z-0"></div>

            {ADMISSION_STEPS.map((step, index) => (
              <div 
                key={index}
                className="p-6 md:p-8 rounded-2xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-brand-sky hover:shadow-lg duration-300 relative z-10 text-left flex flex-col justify-between"
              >
                <div>
                  {/* Number bubble */}
                  <div className="w-12 h-12 bg-brand-blue hover:scale-105 duration-150 text-white rounded-full flex items-center justify-center font-heading font-extrabold text-sm shadow-md shadow-brand-blue/15 mb-6">
                    {step.step}
                  </div>
                  <h3 className="font-heading text-base font-bold text-brand-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-200/50 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-mono">Phase {index + 1}</span>
                  <LucideIcon name="CheckCircle2" size={14} className="text-[#10B981]" />
                </div>
              </div>
            ))}
          </div>

          {/* Core admission guidelines strip */}
          <div className="mt-12 bg-brand-sky/50 p-6 rounded-2xl border border-brand-sky max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-brand-blue/15 text-brand-blue flex items-center justify-center shrink-0 mt-1">
                <LucideIcon name="CalendarCheck" size={18} />
              </div>
              <div>
                <h4 className="font-heading text-sm font-bold text-brand-navy">Want to attend a free counseling or demo session?</h4>
                <p className="text-slate-600 text-xs mt-0.5">We host daily interactive maps for batches of accounts, statistics, costing, economics, and CUET.</p>
              </div>
            </div>
            
            <button
              onClick={() => handleOpenModal()}
              type="button"
              className="px-5 py-3 bg-brand-blue hover:bg-blue-700 text-white rounded-xl text-xs font-heading font-bold uppercase tracking-wider shrink-0 duration-150 cursor-pointer"
            >
              Request Free Demo Slât
            </button>
          </div>

        </div>
      </section>

      {/* 8. INTERACTIVE FAQ SECTION */}
      <section id="faq-section" className="py-16 md:py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          
          <span className="text-xs font-bold font-heading text-brand-blue bg-brand-sky px-3 py-1 rounded-full uppercase tracking-wider">
            Quick Queries
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy tracking-tight leading-tight mt-3 mb-12">
            Frequently Asked <span className="text-brand-blue font-normal italic">Questions</span>
          </h2>

          <div className="space-y-3 text-left">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden duration-300 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex justify-between items-center gap-4 focus:outline-none cursor-pointer hover:bg-slate-50 duration-150"
                  >
                    <span className="font-heading text-sm font-bold text-brand-navy">
                      {faq.question}
                    </span>
                    <div className="p-1 rounded-full bg-slate-100 text-brand-navy shrink-0">
                      <LucideIcon 
                        name="ArrowRight" 
                        size={12} 
                        className={`transform transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} 
                      />
                    </div>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-5 pb-5 pt-1 text-slate-650 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-10 bg-white p-5 rounded-xl border border-slate-150 inline-flex items-center gap-2 text-xs">
            <span className="text-slate-500">Still have unanswered school or college fee questions?</span>
            <button
              onClick={() => handleScrollToSection('contact-section')}
              className="text-brand-blue font-bold hover:underline cursor-pointer"
            >
              Ask our coordinator directly &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 9. CONTACT & CAMPUS LOCATION (ContactSection) */}
      <ContactSection />

      {/* 10. HIGH-END EDUCATION FOOTER (Footer) */}
      <Footer onOpenCounseling={() => handleOpenModal()} />

      {/* 11. CENTRAL ENROLMENT DIALOG MODAL (Slide-up overlay) */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto" id="counseling-modal-overlay">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
            ></motion.div>

            {/* Modal Box */}
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.95 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10"
              >
                {/* Close absolute btn */}
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="absolute top-4 right-4 z-20 p-2 text-white/80 hover:text-white bg-black/10 hover:bg-black/25 rounded-full transition-colors cursor-pointer"
                  aria-label="Close counseling booking overlay"
                >
                  <LucideIcon name="X" size={16} />
                </button>

                <InquiryForm 
                  initialCourseId={selectedCourse} 
                  onSuccessClose={() => {
                    setTimeout(() => {
                      handleCloseModal();
                    }, 3000);
                  }} 
                />
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
