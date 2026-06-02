import { WHY_CHOOSE_US, SUPPORT_SYSTEM } from '../data';
import { LucideIcon } from './LucideIcon';

export function SuccessEcosystem() {
  return (
    <div className="bg-slate-50 border-y border-slate-100">
      {/* 1. Why Choose Us Hero Segment */}
      <section id="why-choose-us" className="py-16 md:py-24 max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold font-heading text-brand-gold uppercase tracking-wider bg-brand-gold-light border border-brand-gold/20 px-3 py-1 rounded-full">
            The Nisha Academy Heritage
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy tracking-tight leading-tight mt-3">
            22+ Years of Raising <span className="text-brand-blue font-normal italic">Delhi’s Achievers</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            We don’t just teach syllabuses. We raise classroom leaders, eliminate exam anxiety, and align student goals with parent dreams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-2xl border border-slate-100 hover:border-brand-gold/35 shadow-sm hover:shadow-lg duration-250 text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-gold-light text-brand-gold flex items-center justify-center mb-4 border border-brand-gold/10">
                <LucideIcon name={item.iconName} size={18} />
              </div>
              <h3 className="font-heading text-base font-bold text-brand-navy mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Success Ecosystem Bento Section */}
      <section id="support-section" className="py-16 md:py-24 bg-brand-navy text-white overflow-hidden relative">
        {/* Subtle decorative vector circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold font-heading text-brand-gold uppercase tracking-wider bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              Full-Suite Academic Support
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-3">
              The Academic <span className="text-brand-gold font-normal italic">Success System</span>®
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              Beyond standard textbook tutoring, we provide a holistic, physical ecosystem to secure high board and entrance percentages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUPPORT_SYSTEM.map((support) => (
              <div
                key={support.id}
                className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 duration-200 text-left flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/20 text-brand-blue flex items-center justify-center mb-5 border border-brand-blue/30">
                    <LucideIcon name={support.iconName} size={18} className="text-brand-gold" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-white mb-2">
                    {support.title}
                  </h3>
                  <p className="text-slate-450 text-xs leading-relaxed">
                    {support.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Core Support Metric Strip */}
          <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-gold">15,000+</div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1">Students Guided</div>
            </div>
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-white">96.2%</div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1">Boards Peer Topper</div>
            </div>
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-gold">100%</div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1">Doubt Counters Cleared</div>
            </div>
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-white">22+ Years</div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1">West Delhi legacy</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
