import { useState, useEffect } from 'react';
import { LucideIcon } from './LucideIcon';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenCounselingModal: (courseName?: string) => void;
}

export function Navbar({ onOpenCounselingModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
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

  const menuItems = [
    { label: 'About', id: 'about-section' },
    { label: 'Programs', id: 'courses-section' },
    { label: 'Subjects', id: 'subjects-section' },
    { label: 'Academy Edge', id: 'support-section' },
    { label: 'Admission', id: 'admission-section' },
    { label: 'Testimonials', id: 'testimonials-section' },
    { label: 'FAQs', id: 'faq-section' },
    { label: 'Contact', id: 'contact-section' }
  ];

  return (
    <>
      {/* Top micro bar for direct trust indicators */}
      <div className="bg-brand-navy border-b border-white/10 text-white py-2 px-4 transition-all z-50 relative text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-slate-350">
            <span className="flex items-center gap-1">
              <LucideIcon name="History" size={13} className="text-brand-gold shrink-0" />
              <span>Established 2003 (22+ Years Legacy in Delhi)</span>
            </span>
            <span className="hidden md:flex items-center gap-1">
              <LucideIcon name="Star" size={12} className="text-brand-gold fill-brand-gold shrink-0" />
              <span>3.9★ Rating (28 Google Reviews)</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <LucideIcon name="Clock" size={13} className="text-brand-gold shrink-0" />
              <span>Hours: 10:00 AM – 8:00 PM (Daily)</span>
            </span>
            <a 
              href="https://wa.me/919811000000?text=Hello%20Nisha%20Academy%20Delhi%2C%20I%20want%20to%20enquire%20about%20your%20coaching%20programs." 
              target="_blank" 
              rel="noreferrer referrer"
              className="hover:text-brand-gold flex items-center gap-1 text-[#25D366] font-semibold transition-colors"
            >
              <span>Instant Support:</span>
              <span className="underline">+91 98110 00000</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <nav 
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100 py-3' 
            : 'bg-white py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* Brand Logo */}
          <button 
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center text-white border border-brand-gold/10 group-hover:scale-105 duration-200 shrink-0 shadow-lg shadow-brand-navy/10">
              <LucideIcon name="GraduationCap" size={22} className="text-brand-gold" />
            </div>
            <div>
              <div className="font-heading font-extrabold text-lg sm:text-xl text-brand-navy tracking-tight leading-none uppercase">
                Nisha <span className="text-brand-blue">Academy</span>
              </div>
              <div className="text-[9px] sm:text-[10px] text-slate-500 font-medium tracking-widest uppercase mt-0.5">
                Vikaspuri, West Delhi
              </div>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-3 py-1.5 text-slate-600 hover:text-brand-blue text-xs font-semibold tracking-wide transition-colors rounded-md hover:bg-slate-50 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a 
              href="tel:+919811000000"
              className="px-3 py-2 border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-brand-blue font-heading text-xs font-semibold rounded-lg flex items-center justify-center gap-2 duration-150 cursor-pointer"
            >
              <LucideIcon name="Phone" size={13} className="text-brand-blue shrink-0" />
              <span>Call +91-9811000000</span>
            </a>
            <button
              onClick={() => onOpenCounselingModal()}
              type="button"
              className="px-4 py-2 bg-brand-blue text-white hover:bg-blue-700 font-heading text-xs font-bold rounded-lg tracking-wide shadow-md shadow-brand-blue/10 duration-150 cursor-pointer"
            >
              Book Counseling
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-800 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle Navigation Drawer"
          >
            <LucideIcon name={mobileMenuOpen ? "X" : "Menu"} size={22} />
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
            >
              <div className="p-4 space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-blue rounded-lg transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <LucideIcon name="ArrowRight" size={14} className="text-slate-400" />
                  </button>
                ))}
                
                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-100">
                  <a 
                    href="tel:+919811000000"
                    className="py-2.5 border border-slate-200 text-slate-700 font-heading text-xs font-bold rounded-lg flex items-center justify-center gap-2"
                  >
                    <LucideIcon name="Phone" size={14} className="text-brand-blue" />
                    <span>Call Academy</span>
                  </a>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCounselingModal();
                    }}
                    type="button"
                    className="py-2.5 bg-brand-blue text-white font-heading text-xs font-bold rounded-lg flex items-center justify-center gap-2"
                  >
                    <span>Book Session</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
