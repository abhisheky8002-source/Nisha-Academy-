import { SUBJECTS } from '../data';
import { LucideIcon } from './LucideIcon';

interface SubjectSectionProps {
  onSelectSubject: (subjectName: string) => void;
}

export function SubjectSection({ onSelectSubject }: SubjectSectionProps) {
  return (
    <section id="subjects-section" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-2xl text-left">
            <span className="text-xs font-bold font-heading text-brand-blue uppercase tracking-wider bg-brand-sky px-3 py-1 rounded-full">
              Syllabus Competency Fields
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy tracking-tight leading-tight mt-3">
              Core Specialties <span className="text-brand-blue font-normal italic">We Teach</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              From foundational school concepts to complex collegiate research formulas, our teachers build absolute subject clarity.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="tel:+919811000000"
              className="inline-flex items-center gap-2 px-5 py-3 border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white rounded-xl text-xs font-heading font-bold tracking-wide duration-200"
            >
              <LucideIcon name="Phone" size={14} />
              <span>Discuss Subject Fees</span>
            </a>
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUBJECTS.map((subject) => (
            <div
              key={subject.id}
              className="rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-brand-gold/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-350 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Subject Image Banner */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img 
                    src={subject.imageUrl} 
                    alt={subject.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 duration-500" 
                  />
                  {/* Absolute overlay gradient for text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />
                  
                  {/* Floating Icon badge inside the image banner */}
                  <div className="absolute bottom-4 left-5 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/95 backdrop-blur-xs text-brand-navy group-hover:bg-brand-blue group-hover:text-white duration-250 flex items-center justify-center shadow-md">
                      <LucideIcon name={subject.iconName} size={16} />
                    </div>
                    <span className="text-white text-base font-heading font-bold tracking-wide drop-shadow-sm">
                      {subject.name}
                    </span>
                  </div>
                </div>

                <div className="p-6 pb-2">
                  <p className="text-slate-600 text-xs leading-relaxed mb-4 font-sans">
                    {subject.description}
                  </p>
                </div>
              </div>

              {/* Targets */}
              <div className="p-6 pt-0">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Taught In classes</div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {subject.classes.map((cls, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-white border border-slate-150 rounded text-[10px] font-medium text-slate-600 font-sans group-hover:bg-slate-50"
                    >
                      {cls}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onSelectSubject(subject.name)}
                  type="button"
                  className="w-full py-2 bg-white hover:bg-brand-blue border border-slate-200 group-hover:border-brand-blue text-brand-navy hover:text-white rounded-lg text-xs font-heading font-black tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Request Counselling
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
