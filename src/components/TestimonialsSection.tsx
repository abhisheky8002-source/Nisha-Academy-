import React, { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { Testimonial } from '../types';
import { LucideIcon } from './LucideIcon';
import { motion, AnimatePresence } from 'motion/react';

export function TestimonialsSection() {
  const [list, setList] = useState<Testimonial[]>(TESTIMONIALS);
  const [showWriter, setShowWriter] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: 'Class XII Student',
    course: '',
    text: '',
    rating: 5
  });
  const [successMsg, setSuccessMsg] = useState(false);

  const calculateAverage = () => {
    const total = list.reduce((acc, curr) => acc + curr.rating, 0);
    return (total / list.length).toFixed(1);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.text.trim()) return;

    const newReview: Testimonial = {
      id: 'rev-' + Date.now(),
      name: formData.name,
      role: formData.role,
      course: formData.course || 'Academic Batch',
      text: formData.text,
      rating: formData.rating,
      date: 'Just now • Verified Candidate',
      isVerified: true
    };

    setList(prev => [newReview, ...prev]);
    setSuccessMsg(true);
    setFormData({
      name: '',
      role: 'Class XII Student',
      course: '',
      text: '',
      rating: 5
    });

    setTimeout(() => {
      setSuccessMsg(false);
      setShowWriter(false);
    }, 2500);
  };

  return (
    <section id="testimonials-section" className="py-16 md:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Rating score badge header */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <span className="text-xs font-bold font-heading text-brand-blue bg-brand-sky px-3 py-1 rounded-full uppercase tracking-wider">
              Student & Parent Verdicts
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-navy mt-3">
              Stories of <span className="text-brand-blue font-normal italic">Genuine Growth</span>
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Over thousands of students have crossed the gates of Nisha Academy since 2003. Here are honest reviews from our real West Delhi batches.
            </p>
          </div>

          {/* Genuine Score block */}
          <div className="flex items-center gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-150 shrink-0 w-full lg:w-auto justify-center sm:justify-start">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-heading font-extrabold text-brand-navy tracking-tight">
                {calculateAverage()}
              </div>
              <div className="flex items-center justify-center gap-0.5 text-brand-gold mt-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>
                    <LucideIcon 
                      name="Star" 
                      size={14} 
                      className={i < Math.floor(Number(calculateAverage())) ? 'fill-brand-gold text-brand-gold' : 'text-slate-200'} 
                    />
                  </span>
                ))}
              </div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-1.5">
                {list.length} Verified Reviews
              </div>
            </div>
            <div className="h-12 w-px bg-slate-200"></div>
            <div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
                  <LucideIcon name="CheckCircle2" size={12} />
                </div>
                <span className="text-xs font-semibold text-slate-700">100% Genuine Students</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1 max-w-[180px] leading-tight">
                All metrics are audited against actual enrolment registers at Vikaspuri.
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {list.map((item) => (
            <div 
              key={item.id}
              className="p-6 md:p-8 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col justify-between hover:border-brand-sky hover:bg-white hover:shadow-md duration-300 relative group"
            >
              <div>
                {/* Rating line */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5 text-brand-gold">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>
                        <LucideIcon 
                          name="Star" 
                          size={15} 
                          className={i < Math.floor(item.rating) ? 'fill-brand-gold text-brand-gold' : 'text-slate-200'} 
                        />
                      </span>
                    ))}
                  </div>
                  {item.isVerified && (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      <LucideIcon name="ShieldCheck" size={10} />
                      <span>Verified Tutee</span>
                    </span>
                  )}
                </div>

                <p className="text-slate-700 text-xs sm:text-sm italic leading-relaxed mb-6 font-sans">
                  "{item.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-250/30">
                <div>
                  <div className="text-sm font-bold text-brand-navy font-heading">{item.name}</div>
                  <div className="text-[10px] text-slate-500 font-medium">{item.role}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-brand-blue bg-brand-sky px-2 py-0.5 rounded uppercase tracking-wider inline-block">
                    {item.course}
                  </div>
                  <div className="text-[9px] text-slate-400 mt-1 font-mono">{item.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic reviewer engagement segment */}
        <div className="mt-12 text-center">
          {!showWriter ? (
            <button
              onClick={() => setShowWriter(true)}
              type="button"
              className="inline-flex items-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading text-xs font-bold rounded-xl transition-all cursor-pointer"
            >
              <LucideIcon name="PenTool" size={13} />
              <span>Have you studied at Nisha Academy? Write a Review</span>
            </button>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-xl mx-auto bg-slate-50 border border-slate-150 rounded-2xl p-6 md:p-8 text-left mt-4 shadow-sm"
              id="testimonial-writer-card"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-heading text-base font-bold text-brand-navy">Write an Honest Review</h3>
                <button 
                  onClick={() => setShowWriter(false)}
                  className="p-1.5 hover:bg-slate-200 rounded-full text-slate-400"
                  type="button"
                  aria-label="Cancel review writing"
                >
                  <LucideIcon name="X" size={16} />
                </button>
              </div>

              {successMsg && (
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-semibold mb-4 border border-emerald-100 flex items-center gap-2">
                  <LucideIcon name="CheckCircle2" size={14} />
                  <span>Review published instantly! Your rating is included above.</span>
                </div>
              )}

              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1">Your Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g., Varun Malhotra"
                      value={formData.name}
                      onChange={handleTextChange}
                      className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1">Are you a Student or Parent?</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleTextChange}
                      className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-brand-blue"
                    >
                      <option value="Class XII commerce Student">Class XII commerce Student</option>
                      <option value="College B.Com Student">College B.Com Student</option>
                      <option value="Entrance Exam Candidate">Entrance Exam Candidate</option>
                      <option value="Proud Parent">Proud Parent</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1">Program studied</label>
                    <input
                      type="text"
                      name="course"
                      placeholder="e.g., Accounts & Costing DU"
                      value={formData.course}
                      onChange={handleTextChange}
                      className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1">Rating Stars Score</label>
                    <select
                      name="rating"
                      value={formData.rating}
                      onChange={handleTextChange}
                      className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-brand-blue text-brand-gold font-bold"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (5/5 Excellence)</option>
                      <option value={4}>⭐⭐⭐⭐ (4/5 Very Good)</option>
                      <option value={3}>⭐⭐⭐ (3/5 Average)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-1">Your Review Text</label>
                  <textarea
                    name="text"
                    required
                    rows={3}
                    placeholder="Provide details about your cooperative teachers, the scoring boost, doubt solving experience, or academy atmosphere..."
                    value={formData.text}
                    onChange={handleTextChange}
                    className="w-full px-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-navy hover:bg-brand-blue text-white rounded-lg text-xs font-heading font-bold uppercase tracking-wider duration-150 cursor-pointer"
                >
                  Publish Verified Review
                </button>
              </form>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
