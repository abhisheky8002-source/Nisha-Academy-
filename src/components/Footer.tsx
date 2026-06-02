import { LucideIcon } from './LucideIcon';

interface FooterProps {
  onOpenCounseling: () => void;
}

export function Footer({ onOpenCounseling }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id: string) => {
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
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-slate-800 relative z-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Brand Column (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/5 border border-brand-gold/15 flex items-center justify-center text-brand-gold">
              <LucideIcon name="GraduationCap" size={20} />
            </div>
            <div>
              <div className="font-heading font-extrabold text-base tracking-tight leading-none uppercase">
                Nisha <span className="text-brand-blue font-extrabold text-brand-blue">Academy</span>
              </div>
              <div className="text-[9px] text-slate-400 font-medium tracking-widest uppercase mt-0.5">
                Academic & Entrance Gateway
              </div>
            </div>
          </div>

          <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
            Established in 2003, Nisha Academy is Vikaspuri’s premier educational academy supporting school classes, DU syllabus commerce, and competitive entrances with stellar cooperative mentors.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Approved</div>
            <div className="flex gap-2">
              <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-slate-300 font-mono">CBSE</span>
              <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-slate-300 font-mono">DU PATTERN</span>
              <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-slate-300 font-mono">CUET</span>
            </div>
          </div>
        </div>

        {/* Categories (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-heading text-xs font-bold text-brand-gold uppercase tracking-widest">
            Core Syllabuses
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <button 
                onClick={() => handleLinkClick('courses-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                Class IX & X CBSE Foundations
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('courses-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                Class XI & XII Boards Prep
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('courses-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                BBA Semesters Tutorials (I-VI)
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('courses-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                T.Y.B.Com Costing & Accounts Masterclass
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('courses-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                CUET / BBA & MBA Entrance Coaching
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('courses-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                UPSC NDA & CMA Foundation Preparations
              </button>
            </li>
          </ul>
        </div>

        {/* Quick Links (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-heading text-xs font-bold text-brand-gold uppercase tracking-widest">
            Institute Linkages
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <button 
                onClick={() => handleLinkClick('about-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                About Academy
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('courses-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                Courses Filter
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('subjects-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                Subjects catalog
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('why-choose-us')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                Why Choose Us
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('support-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                Success System
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleLinkClick('admission-section')}
                className="hover:text-brand-blue transition-colors text-left"
              >
                Admission Journey
              </button>
            </li>
          </ul>
        </div>

        {/* Contact/Support (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-heading text-xs font-bold text-brand-gold uppercase tracking-widest">
            Vikaspuri Campus
          </h4>
          <ul className="space-y-3 text-xs text-slate-400">
            <li className="flex items-start gap-2">
              <LucideIcon name="MapPin" size={14} className="text-brand-gold shrink-0 mt-0.5" />
              <span>
                GG-1/143 B, 1st Floor, Near PVR, PVR Road, Vikaspuri, Delhi – 110018
              </span>
            </li>
            <li className="flex items-center gap-2">
              <LucideIcon name="Clock" size={14} className="text-brand-gold shrink-0" />
              <span>Daily: 10:00 AM – 8:00 PM</span>
            </li>
            <li className="flex items-center gap-2">
              <LucideIcon name="Phone" size={14} className="text-brand-gold shrink-0" />
              <a href="tel:+919811000000" className="hover:text-white transition-colors">
                +91-9811000000
              </a>
            </li>
            <li className="pt-2">
              <button
                onClick={onOpenCounseling}
                type="button"
                className="w-full py-2 bg-brand-blue hover:bg-blue-700 text-white font-heading text-[11px] font-bold rounded uppercase tracking-wider transition-colors cursor-pointer"
              >
                Instant Counseling Desk
              </button>
            </li>
          </ul>
        </div>

      </div>

      {/* Under line */}
      <div className="max-w-7xl mx-auto px-4 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center text-slate-500 text-xs">
        <div>
          © {currentYear} Nisha Academy. All Academic & Entrance Guidelines Registered.
        </div>
        <div className="flex gap-4">
          <span className="hover:text-slate-300">DU Guidelines Compliance</span>
          <span>•</span>
          <span className="hover:text-slate-300">CBSE Affiliation Groundwork</span>
          <span>•</span>
          <span className="hover:text-slate-300">Parent Transparency Mandates</span>
        </div>
      </div>
    </footer>
  );
}
