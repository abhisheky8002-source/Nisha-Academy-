import { useState } from 'react';
import { COURSES } from '../data';
import { LucideIcon } from './LucideIcon';
import { motion, AnimatePresence } from 'motion/react';

interface CourseSectionProps {
  onSelectCourse: (courseName: string) => void;
}

export function CourseSection({ onSelectCourse }: CourseSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'school' | 'higher' | 'entrance'>('all');

  const filteredCourses = activeTab === 'all' 
    ? COURSES 
    : COURSES.filter(course => course.category === activeTab);

  const tabConfigs = [
    { key: 'all' as const, label: 'All Programs', count: COURSES.length },
    { key: 'school' as const, label: 'School Boards', count: COURSES.filter(c => c.category === 'school').length },
    { key: 'higher' as const, label: 'Higher Education', count: COURSES.filter(c => c.category === 'higher').length },
    { key: 'entrance' as const, label: 'Entrance Exams', count: COURSES.filter(c => c.category === 'entrance').length }
  ];

  return (
    <section id="courses-section" className="py-16 md:py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-sky text-brand-blue rounded-full text-xs font-bold font-heading uppercase tracking-wider mb-3">
            <LucideIcon name="School" size={13} />
            <span>Structured Academic Syllabuses</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy tracking-tight leading-tight">
            Our Premium Coaching <span className="text-brand-blue italic font-normal">Programs</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 font-sans">
            Whether preparing for CBSE Board Exams, Delhi University/College Semesters, or highly competitive national entrances, our target-oriented batches ensure maximum scores.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabConfigs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2.5 rounded-full text-xs font-heading font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                activeTab === tab.key 
                  ? 'bg-brand-navy text-white border-brand-navy shadow-md shadow-brand-navy/10' 
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-350 hover:text-brand-navy'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                activeTab === tab.key ? 'bg-brand-gold text-brand-navy' : 'bg-slate-100 text-slate-500'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Courses Cards Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                key={course.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-brand-sky duration-300 flex flex-col justify-between overflow-hidden group"
              >
                {/* Course Image Banner */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img 
                    src={course.imageUrl} 
                    alt={course.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 duration-500" 
                  />
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Course Header Banner */}
                <div className="p-6 pb-2">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-11 h-11 bg-brand-sky text-brand-blue group-hover:bg-brand-blue group-hover:text-white duration-200 rounded-xl flex items-center justify-center shadow-inner shadow-brand-blue/5">
                      <LucideIcon name={course.iconName} size={20} />
                    </div>
                    <span className="text-[10px] font-bold font-heading uppercase tracking-wider text-brand-navy bg-slate-100 px-2.5 py-1 rounded-md">
                      {course.category === 'school' ? 'School Boards' : course.category === 'higher' ? 'Higher Ed' : 'Entrance Exam'}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-brand-navy leading-snug group-hover:text-brand-blue duration-150">
                    {course.name}
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-1 font-mono">
                    <LucideIcon name="Clock" size={11} className="text-slate-400" />
                    <span>{course.duration}</span>
                    <span className="text-slate-300 mx-1">|</span>
                    <span>{course.targetAudience}</span>
                  </div>

                  <p className="text-slate-600 text-xs mt-3 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Bullet highlights */}
                <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-50 flex-grow">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Key Highlights</div>
                  <ul className="space-y-1.5">
                    {course.highlights.slice(0, 4).map((high, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs text-slate-700">
                        <LucideIcon name="CheckCircle2" size={13} className="text-[#10B981] mt-0.5 shrink-0" />
                        <span className="line-clamp-1">{high}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Drawer */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => onSelectCourse(course.name)}
                    type="button"
                    className="flex-1 py-2 bg-brand-navy hover:bg-brand-blue text-white rounded-lg text-xs font-heading font-bold text-center transition-colors cursor-pointer"
                  >
                    Enquire Today
                  </button>
                  <a
                    href={`https://wa.me/919811000000?text=Hello%20Nisha%20Academy%20Delhi%2C%20I%27m%20very%20interested%20in%20enrolling%20for%20${encodeURIComponent(course.name)}.`}
                    target="_blank"
                    rel="noreferrer referrer"
                    className="p-2 border border-slate-200 hover:border-[#25D366] text-slate-400 hover:text-[#25D366] bg-white rounded-lg transition-colors cursor-pointer"
                    title="Enquire on WhatsApp"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 .02c-6.6 0-11.96 5.38-11.96 12 0 2.1.55 4.14 1.6 5.96L0 24l6.18-1.62c1.76.96 3.75 1.47 5.8 1.47 6.6 0 11.97-5.38 11.97-12S18.6 1.1 12 .02zm5.95 16.94c-.25.7-.1 1.25-.52 1.62-.43.37-1 .55-2.28-.02-1.3-.57-2.9-1.57-4.14-2.82s-2.13-2.6-2.58-3.8c-.46-1.22-.16-1.77.22-2.12.38-.34.78-.45 1.04-.45h.58c.2 0 .42-.1.54.17.15.35.6 1.54.67 1.67.07.13.06.27-.03.4-.08.14-.2.27-.35.43-.14.16-.3.35-.13.63.4.67 1 1.25 1.76 1.75.76.5 1.4.74 1.76.9.36.14.54.07.67-.08s.6-.72.78-1c.17-.26.37-.2.62-.1.25.1 1.58.74 1.85.88.27.14.45.2.5.31.06.1.06.66-.2 1.37z"/>
                    </svg>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
